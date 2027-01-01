# Glass Atelier

English | [Chinese](README.zh-CN.md)

A standalone, zero-permission **theme & wallpaper studio** app for Mira. It bundles **two 12 fps animated WebP default wallpapers** (`Aurora Drift` and `Mist Ripple`), extracts matching palettes from any local photo automatically, audits and auto-fixes WCAG contrast, previews themes inside a realistic Mira workbench (desktop and phone), and exports ready-to-install Mira v6 theme JSONs.

![Preview of Glass Atelier](pro.mira/cover.png)

## Features

- **Two built-in animated WebP wallpapers**: opens immediately into `wall-aurora-live.webp` (starry aurora lake) with one-click switching to `wall-ripple-live.webp` (misty morning valley) or GPU `liquid` mode. Download either bundled wallpaper straight from the app.
- **Auto-Palette from any photo**: drop any local PNG, JPEG, WebP, or animated WebP to automatically detect light/dark family, extract a balanced accent color, and derive a readable Mira v6 theme (purely client-side via Canvas — never uploaded).
- **8 curated presets & procedural PNG generator**: start from Aurora Drift, Mist Ripple, Dawn Clay, Ember Ink, Sakura Mist, Cyber Neon, Deep Tide, or Obsidian Gold — or generate a crisp `1600 x 900` fluid PNG wallpaper in one click.
- **Import & audit existing theme JSON**: paste any Mira theme JSON to preview live, catch unknown `motion` keys, and **auto-fix failing WCAG AA (>= 4.5:1) contrast pairs** with one click.
- **Realistic Mira workbench preview**: switch between Conversation, Welcome, and Terminal (with 16-color ANSI palette), toggle **Desktop / Phone** framing (`360px`-ready), expand full-width, and hover to test `pointer: light` glow plus animated `beam` / `ring` composer borders.
- **Zero-friction install**: copy raw JSON, download `<id>.json`, or copy a one-line **PowerShell / bash** command that writes directly into `~/.mirasim/themes/<id>.json`.
- **`message.menu` preview slot** (Mira `>= 0.0.928`): click a channel/group message containing a theme JSON block to preview its palette and contrast right inside a popover.

## Install & Use

1. Open Mira **Settings -> Plugins**, search for **Glass Atelier**, and install (zero permissions requested).
2. Open **Glass Atelier** from the Plugins page or right sidebar on desktop, web, or phone (`Android` / mobile web).
3. Pick a bundled animated WebP wallpaper, drop your own photo, or switch to the **Import & Audit** tab.
4. Click **Copy install cmd** or **Export JSON** to install the generated theme into `~/.mirasim/themes/`.

## Privacy, permissions & photo credits

- **Zero permissions** (`permissions: []`): no network access, no local services, no disk write, and zero token overhead. Local presets are stored via `space.storage`.
- Built-in animated wallpaper base photos come from Unsplash under the [Unsplash License](https://unsplash.com/license):
  - Misty mountain valley (`wall-ripple-live.webp` / `still-ripple-live.webp`): **Bailey Zindel** (`photo-1506744038136-46273834b3fb`).
  - Starry aurora lake (`wall-aurora-live.webp` / `still-aurora-live.webp`): `images.unsplash.com/photo-1513786704796-b35842f0dca6`.
- Application code, UI, presets, cover, icon, and animations are released under the [MIT License](LICENSE).

## License

[MIT](LICENSE)
