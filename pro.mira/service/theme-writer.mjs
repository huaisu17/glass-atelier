import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const SERVER_NAME = "sorawall-writer";
const SERVER_VERSION = "2.0.0";
const DEFAULT_PROTOCOL = "2024-11-05";

const ID_RE = /^[a-z][a-z0-9-]{2,63}$/;
const ASSET_NAME_RE = /^[a-z0-9][a-z0-9-]{0,63}\.(png|jpg|webp|apng)$/;
const ALLOWED_EXTS = new Set([".png", ".jpg", ".webp", ".apng"]);
const MAX_JSON_BYTES = 64 * 1024;
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

const SERVICE_DIR = path.dirname(fileURLToPath(import.meta.url));
const BUILTIN_ASSETS_DIR = path.resolve(SERVICE_DIR, "..", "assets");

function themesRootDir() {
  return path.resolve(os.homedir(), ".mirasim", "themes");
}

function isInside(targetPath, rootDir) {
  const rel = path.relative(rootDir, targetPath);
  return rel !== "" && !rel.startsWith("..") && !path.isAbsolute(rel);
}

function assertValidId(id) {
  if (typeof id !== "string" || !ID_RE.test(id)) {
    throw new Error("Invalid theme id: must match /^[a-z][a-z0-9-]{2,63}$/");
  }
  return id;
}

function detectImageMagic(buf, ext) {
  if (buf.length < 12) return false;
  if (ext === ".png" || ext === ".apng") {
    return (
      buf[0] === 0x89 &&
      buf[1] === 0x50 &&
      buf[2] === 0x4e &&
      buf[3] === 0x47 &&
      buf[4] === 0x0d &&
      buf[5] === 0x0a &&
      buf[6] === 0x1a &&
      buf[7] === 0x0a
    );
  }
  if (ext === ".jpg") {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (ext === ".webp") {
    return (
      buf.toString("ascii", 0, 4) === "RIFF" &&
      buf.toString("ascii", 8, 12) === "WEBP"
    );
  }
  return false;
}

function writeFileAtomic(targetPath, data) {
  const dir = path.dirname(targetPath);
  fs.mkdirSync(dir, { recursive: true });
  const tmpPath = path.join(
    dir,
    `.${path.basename(targetPath)}.tmp-${process.pid}-${Date.now()}`
  );
  try {
    fs.writeFileSync(tmpPath, data);
    fs.renameSync(tmpPath, targetPath);
  } catch (err) {
    try {
      fs.unlinkSync(tmpPath);
    } catch {
      // ignore cleanup error
    }
    throw err;
  }
}

function sanitizeThemeJson(themeJson) {
  if (!themeJson || typeof themeJson !== "object" || Array.isArray(themeJson)) {
    throw new Error("themeJson must be a plain object");
  }
  if (themeJson.version !== 1) {
    throw new Error("themeJson.version must be 1");
  }
  if (typeof themeJson.label !== "string" || !themeJson.label.trim() || themeJson.label.length > 64) {
    throw new Error("themeJson.label must be a non-empty string (<= 64 chars)");
  }
  if (themeJson.family !== "dark" && themeJson.family !== "light") {
    throw new Error('themeJson.family must be "dark" or "light"');
  }
  if (!themeJson.colors || typeof themeJson.colors !== "object") {
    throw new Error("themeJson.colors must be an object");
  }
  if (!Array.isArray(themeJson.images)) {
    throw new Error("themeJson.images must be an array");
  }
  for (const img of themeJson.images) {
    if (!img || typeof img !== "object" || typeof img.source !== "string") {
      throw new Error("Each image entry must specify a string source");
    }
    if (!img.source.startsWith("assets/")) {
      throw new Error("Image source must start with assets/");
    }
    const name = img.source.slice("assets/".length);
    if (!ASSET_NAME_RE.test(name)) {
      throw new Error(`Image source must be an ASCII asset filename: ${name}`);
    }
  }
  const serialized = JSON.stringify(themeJson, null, 2) + "\n";
  if (Buffer.byteLength(serialized, "utf8") > MAX_JSON_BYTES) {
    throw new Error("themeJson exceeds 64 KB limit");
  }
  return serialized;
}

function handleApplyTheme(args) {
  const id = assertValidId(args?.id);
  const themesDir = themesRootDir();
  const assetsDir = path.join(themesDir, "assets");
  const jsonText = sanitizeThemeJson(args?.themeJson);

  let writtenAssetPath = null;
  let assetBytes = 0;

  if (args?.builtinAsset) {
    const fn = String(args.builtinAsset);
    if (!ASSET_NAME_RE.test(fn)) {
      throw new Error(`Invalid builtinAsset filename: ${fn}`);
    }
    const src = path.resolve(BUILTIN_ASSETS_DIR, fn);
    if (!isInside(src, BUILTIN_ASSETS_DIR) || !fs.existsSync(src)) {
      throw new Error(`Built-in asset not found: ${fn}`);
    }
    const dest = path.resolve(assetsDir, fn);
    if (!isInside(dest, assetsDir)) {
      throw new Error("Target asset path escaped assets directory");
    }
    if (args.themeJson.images.length > 0 && args.themeJson.images[0].source !== `assets/${fn}`) {
      throw new Error(`themeJson.images[0].source must match assets/${fn}`);
    }
    const data = fs.readFileSync(src);
    if (data.length === 0 || data.length > MAX_IMAGE_BYTES) {
      throw new Error("Built-in asset size out of allowed bounds");
    }
    writeFileAtomic(dest, data);
    writtenAssetPath = dest;
    assetBytes = data.length;
  } else if (args?.imageBase64) {
    const ext = String(args.imageExt || "").toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
      throw new Error(`Unsupported image extension: ${ext}`);
    }
    if (typeof args.imageBase64 !== "string") {
      throw new Error("imageBase64 must be a string");
    }
    const b64 = args.imageBase64.replace(/^data:image\/[a-z0-9.+-]+;base64,/i, "");
    const buf = Buffer.from(b64, "base64");
    if (buf.length === 0 || buf.length > MAX_IMAGE_BYTES) {
      throw new Error(`Image size must be between 1 byte and 15 MB (got ${buf.length})`);
    }
    if (!detectImageMagic(buf, ext)) {
      throw new Error(`Image bytes do not match declared extension ${ext}`);
    }
    const assetName = `${id}${ext}`;
    const dest = path.resolve(assetsDir, assetName);
    if (!isInside(dest, assetsDir)) {
      throw new Error("Target asset path escaped assets directory");
    }
    if (args.themeJson.images.length > 0 && args.themeJson.images[0].source !== `assets/${assetName}`) {
      throw new Error(`themeJson.images[0].source must match assets/${assetName}`);
    }
    writeFileAtomic(dest, buf);
    writtenAssetPath = dest;
    assetBytes = buf.length;
  }

  const themePath = path.resolve(themesDir, `${id}.json`);
  if (!isInside(themePath, themesDir)) {
    throw new Error("Target theme path escaped themes directory");
  }
  writeFileAtomic(themePath, jsonText);

  return {
    ok: true,
    id,
    themePath,
    assetPath: writtenAssetPath,
    assetBytes,
  };
}

function handleGetStatus(args) {
  const id = assertValidId(args?.id);
  const statusPath = path.resolve(themesRootDir(), "_status.json");
  if (!fs.existsSync(statusPath)) {
    return { exists: false, themePresent: false, themeEntry: null, errorsForId: [] };
  }
  const raw = JSON.parse(fs.readFileSync(statusPath, "utf8"));
  const themeEntry = raw?.themes && Object.prototype.hasOwnProperty.call(raw.themes, id)
    ? raw.themes[id]
    : null;
  const targetSuffix = `${path.sep}${id}.json`;
  const targetPosix = `/${id}.json`;
  const errorsForId = Array.isArray(raw?.errors)
    ? raw.errors.filter((e) => {
        const p = String(e?.file || e?.path || "");
        return p.endsWith(targetSuffix) || p.endsWith(targetPosix) || p === `${id}.json`;
      })
    : [];
  return {
    exists: true,
    themePresent: Boolean(themeEntry),
    themeEntry,
    errorsForId,
  };
}

const TOOLS = [
  {
    name: "apply_theme",
    description:
      "Write a validated SoraWall theme JSON and its image asset strictly into ~/.mirasim/themes/ (ASCII filenames, PNG/JPG/WebP/APNG only, <= 15 MB). No network access.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "ASCII theme id (/^[a-z][a-z0-9-]{2,63}$/)" },
        themeJson: { type: "object", description: "Mira v1 theme JSON object" },
        builtinAsset: { type: "string", description: "Optional bundled wallpaper filename under pro.mira/assets/" },
        imageBase64: { type: "string", description: "Optional base64-encoded image bytes" },
        imageExt: { type: "string", enum: [".png", ".jpg", ".webp", ".apng"] },
      },
      required: ["id", "themeJson"],
    },
  },
  {
    name: "get_status",
    description:
      "Read ~/.mirasim/themes/_status.json strictly for the requested theme id to confirm zero errors.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "ASCII theme id (/^[a-z][a-z0-9-]{2,63}$/)" },
      },
      required: ["id"],
    },
  },
];

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

function handleRequest(msg) {
  const { id, method, params } = msg || {};
  if (method === "notifications/initialized" || method === "initialized") {
    return;
  }
  if (id === undefined || id === null) {
    return;
  }
  try {
    if (method === "initialize") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: params?.protocolVersion || DEFAULT_PROTOCOL,
          capabilities: { tools: {} },
          serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
        },
      });
      return;
    }
    if (method === "ping") {
      send({ jsonrpc: "2.0", id, result: {} });
      return;
    }
    if (method === "tools/list") {
      send({ jsonrpc: "2.0", id, result: { tools: TOOLS } });
      return;
    }
    if (method === "tools/call") {
      const name = params?.name;
      const args = params?.arguments || {};
      let result;
      if (name === "apply_theme") {
        result = handleApplyTheme(args);
      } else if (name === "get_status") {
        result = handleGetStatus(args);
      } else {
        throw new Error(`Unknown tool: ${name}`);
      }
      send({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: JSON.stringify(result) }],
        },
      });
      return;
    }
    send({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    if (method === "tools/call") {
      send({
        jsonrpc: "2.0",
        id,
        result: {
          isError: true,
          content: [{ type: "text", text: err instanceof Error ? err.message : String(err) }],
        },
      });
      return;
    }
    send({
      jsonrpc: "2.0",
      id,
      error: { code: -32000, message: err instanceof Error ? err.message : String(err) },
    });
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    handleRequest(JSON.parse(trimmed));
  } catch {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
});
