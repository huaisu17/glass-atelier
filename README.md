# SoraWall

English | [Chinese](README.zh-CN.md)

**One-click custom background images for Mira** — drop any photo or animated WebP, auto-match readable colors, preview inside a real Mira layout, and apply directly on desktop (with automatic fallback on web/phone). Also includes **12 built-in wallpapers** (7 original anime scenic girls + 3 scenic photos + 2 animated 12 fps WebPs).

![SoraWall preview](pro.mira/cover.png)

## 3 steps

1. Open **SoraWall** in Mira and **drop your own image** (PNG / JPEG / WebP / animated WebP) — or click any of the 12 built-in wallpaper cards.
2. Adjust opacity and blur (colors and contrast auto-match).
3. Click **Apply to Mira** — on desktop, SoraWall writes the validated theme JSON and image directly into `~/.mirasim/themes/` after your confirmation; on web/phone (or older hosts), it falls back to the copy-prompt modal and manual command.

## Built-in wallpapers (12)

| Theme | Style |
|---|---|
| **Starry Aurora** | Original anime (`1280x720` WebP) |
| **Sunset Pier** | Original anime (`1280x720` WebP) |
| **Sakura Window** | Original anime (`1280x720` WebP) |
| **Rainy Neon** | Original anime (`1280x720` WebP) |
| **Moonlit Shrine** | Original anime (`1280x720` WebP) |
| **Sky Train** | Original anime (`1280x720` WebP) |
| **Winter Glow** | Original anime (`1280x720` WebP) |
| **Aurora Drift** | Animated loop (`960x540`, 12 fps WebP) |
| **Mist Ripple** | Animated loop (`960x540`, 12 fps WebP) |
| **Fuji Twilight** | Scenic photo (`1280x720` WebP) |
| **Pastel Ocean** | Scenic photo (`1280x720` WebP) |
| **Sakura Sky** | Scenic photo (`1280x720` WebP) |

## Privacy & credits

- **Why the local service permission?** `pro.mira/service/theme-writer.mjs` is a small, zero-dependency local Node MCP server included solely so desktop users can apply custom backgrounds in one click instead of manually moving files. It has **no network access, no telemetry, no shell execution**, validates image magic bytes (PNG/JPEG/WebP/APNG, <= 15 MB), enforces ASCII filenames, and strictly restricts writes to `~/.mirasim/themes/` (and `get_status` is read-only for the requested theme id inside `_status.json`). Users can also decline the permission and use the copy-prompt / manual fallback.
- The 7 anime wallpapers (`wall-anime-*.webp`) and icon are original artwork generated for this plugin with MiniMax-H3-Image.
- The 5 scenic base photos are from Unsplash ([Unsplash License](https://unsplash.com/license)): Bailey Zindel (`photo-1506744038136-46273834b3fb`), `photo-1513786704796-b35842f0dca6`, `photo-1763944319725-b8cb19265781`, `photo-1756894348949-0d1aa11aa34e`, `photo-1774078454849-d87ca4c29773`.

[MIT License](LICENSE)
