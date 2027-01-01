# 琉光主题工坊（Glass Atelier）

[English](README.md) | 中文

独立、零权限的 Mira **可视化壁纸与主题工坊**。内置 **两款 12 fps 动态 WebP 默认壁纸**（极光星湖 / 晨雾山谷），支持拖入任意本地图片**自动智能取色**、导入已有主题 JSON **体检并一键修复 WCAG 对比度**、生成 `1600×900` 流体 PNG 壁纸、在**拟真 Mira 工作台**（桌面/手机双端）实时预览，并一键复制安装命令或导出 Mira v6 主题 JSON。

![琉光主题工坊预览](pro.mira/cover.png)

## 核心功能

- **内置两款实拍动态 WebP 默认壁纸**：打开即见 `wall-aurora-live.webp`（极光星湖动态壁纸），一键切换 `wall-ripple-live.webp`（晨雾山谷动态壁纸）或 GPU `liquid` 液态模式；支持直接下载内置壁纸到本地。
- **任意壁纸智能取色（Auto-Palette）**：拖入 PNG / JPEG / WebP / 动态 WebP，纯本地 Canvas 自动判断浅/深色、提取主强调色并生成高可读 Mira v6 配色（**绝不上传图片**）。
- **8 套精选配方 + 流体 PNG 生成器**：内置极光星湖、晨雾山谷、暖纸陶墨、炭灰余烬、樱落薄雾、赛博霓虹、深海微光、黑曜金砂；没有好图也能一键生成并下载 `1600×900` PNG 壁纸。
- **导入体检 & 一键修复 WCAG 对比度**：粘贴任意现有 Mira 主题 JSON，右侧拟真界面即时渲染，自动标注拼错的 `motion` 字段与不达标的对比度，点一下**「一键修复对比度」**立即拉到 AA ≥ 4.5:1。
- **拟真 Mira 四栏工作台预览**：支持切换 **对话界面 / 新对话 / 终端配色**（含 16 色 ANSI 色带）、**桌面 / 手机双端**预览（适配 `360px` 竖屏触摸）、展开全宽预览、鼠标 `pointer: light` 边缘光与 `beam` / `ring` 动态输入框光效。
- **极简安装体验**：支持复制 JSON、导出 `<id>.json`，或**一键复制 PowerShell / bash 安装命令**直接写入 `~/.mirasim/themes/<id>.json`。
- **群消息右键预览（Mira `>= 0.0.928`）**：在频道/群聊里看到别人发的主题 JSON 消息时，点消息菜单「预览主题 JSON」即可弹窗预览与体检对比度。

## 安装与使用

1. 打开 Mira **设置 → 插件**，搜索 **Glass Atelier / 琉光主题工坊** 并安装（**零权限**）。
2. 在电脑、网页或手机（安卓 / 手机网页）打开 **琉光主题工坊**。
3. 直接试用默认动态壁纸、拖入自己的壁纸自动取色，或切换到「导入体检」检查现有主题。
4. 点击「复制安装命令」或「导出主题 JSON」放入 `~/.mirasim/themes/`，回到外观设置即热重载生效。

## 权限、隐私与素材来源

- **零权限**（`permissions: []`）：不联网、无本机服务、不写磁盘、零模型 token 开销；本地预设通过 `space.storage` 保存。
- 两款内置动态壁纸的实拍底图来自 Unsplash（[Unsplash License](https://unsplash.com/license)）：
  - 晨雾山谷（`wall-ripple-live.webp` / `still-ripple-live.webp`）：**Bailey Zindel**（`photo-1506744038136-46273834b3fb`）。
  - 极光星湖（`wall-aurora-live.webp` / `still-aurora-live.webp`）：`images.unsplash.com/photo-1513786704796-b35842f0dca6`。
- 其余代码、界面、预设、图标、封面与动效处理采用 [MIT 许可](LICENSE)。

## 许可证

[MIT](LICENSE)
