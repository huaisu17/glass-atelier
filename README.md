# Palette Atelier

English | [Chinese](README.zh-CN.md)

A standalone, zero-permission **theme & wallpaper studio** app for Mira inspired by refined **DSH editorial skin palettes** (`Cobalt Night`, `Parchment`, `Forest Night`, `Dusk Violet`, `Rose Velvet`, and `Hacker Green`). Inside the preset picker, both built-in **12 fps animated WebP wallpapers** (`Aurora Drift` and `Mist Ripple`) remain preserved and ready to use or download.

![Preview of Palette Atelier](pro.mira/cover.png)

## Features

- **DSH-inspired editorial presets**: launches into **Cobalt Night** (`#4d6bfe` on warm slate `#13161d`), with one-click switching across **Parchment**, **Forest Night**, **Dusk Violet**, **Rose Velvet**, **Hacker Green**, plus the two preserved animated WebP themes (**Aurora Drift** & **Mist Ripple**).
- **Two preserved 12 fps animated WebP wallpapers**: switch to `wall-aurora-live.webp` or `wall-ripple-live.webp` anytime, and download either file straight from the studio into `~/.mirasim/themes/assets/`.
- **Auto-Palette from any photo**: drop any local PNG, JPEG, WebP, or animated WebP to detect light/dark family, extract a balanced accent, and generate a readable Mira v6 theme (purely client-side via Canvas — never uploaded).
- **Procedural 1600×900 PNG generator**: create and download crisp ambient wallpapers in one click.
- **Import & audit existing theme JSON**: paste any Mira theme JSON to preview live, catch unknown `motion` keys, and **auto-fix failing WCAG AA (>= 4.5:1) contrast pairs** with one click.
- **Realistic Mira workbench preview**: switch between Conversation, Welcome, and Terminal (16-color ANSI palette), toggle **Desktop / Phone** framing (`360px`-ready), expand full-width, and hover to preview `pointer: light` glow plus animated `beam` / `ring` composer borders.
- **Zero-friction install**: copy JSON, download `<id>.json`, or copy a one-line **PowerShell / bash** command that writes directly into `~/.mirasim/themes/<id>.json`.
- **`message.menu` preview slot** (Mira `>= 0.0.928`): click a channel/group message containing a theme JSON block to preview its palette and contrast right inside a popover.

## Install & Use

1. Open Mira **Settings -> Plugins**, search for **Palette Atelier**, and install or update to **1.1.0** (zero permissions requested).
2. Open **Palette Atelier** from the Plugins page or right sidebar on desktop, web, or phone (`Android` / mobile web).
3. Pick a DSH-inspired preset, switch to a built-in live WebP wallpaper, drop your own photo, or open the **Import & Audit** tab.
4. Click **Copy install cmd** or **Export JSON** to install the generated theme into `~/.mirasim/themes/`.

## Privacy, permissions & photo credits

- **Zero permissions** (`permissions: []`): no network access, no local services, no disk write, and zero token overhead. Local presets are stored via `space.storage`.
- Built-in animated wallpaper base photos come from Unsplash under the [Unsplash License](https://unsplash.com/license):
  - Misty mountain valley (`wall-ripple-live.webp` / `still-ripple-live.webp`): **Bailey Zindel** (`photo-1506744038136-46273834b3fb`).
  - Starry aurora lake (`wall-aurora-live.webp` / `still-aurora-live.webp`): `images.unsplash.com/photo-1513786704796-b35842f0dca6`.
- Application code, UI, presets, cover, icon, and animations are released under the [MIT License](LICENSE).

## License

[MIT](LICENSE)
