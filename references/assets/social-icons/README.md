# 社媒 SVG 图标库

制作页尾（及任何需要社交媒体账号入口的组件）时**内置**这些 SVG 图标，不依赖平台 PNG 路径、外部图标库、图标字体或运行时请求。

- 全部为 24×24、`viewBox="0 0 24 24"`、`fill="currentColor"` 的单路径 SVG，颜色跟随组件文字色。
- `icons.json`：`标识 -> { label, viewBox, path, source }`，供组件在 `jsCode` 里用 `createElementNS` 渲染 `<svg><path d="..."/></svg>`，或作为 `image-select` 的 `data:image/svg+xml;base64,...` 缩略图来源。
- `<标识>.svg`：同名完整文件，可直接复制、改色或内联到 HTML。

**只做海外主流平台**：独立站面向出海营销，图标库**不含国内平台**（微信、微博、QQ、哔哩哔哩、知乎等），也不要为它们补图标或选项；海外常用平台为 Instagram、Facebook、X、YouTube、TikTok、Pinterest、LinkedIn、WhatsApp、Telegram、Threads、Discord、Vimeo、Snapchat、Reddit、LINE、Messenger。

## 标识清单（19）

| 标识 | 平台 | 来源 |
|---|---|---|
| `facebook` | Facebook | Simple Icons (CC0 1.0) |
| `instagram` | Instagram | Simple Icons (CC0 1.0) |
| `x` | X | Simple Icons (CC0 1.0) |
| `youtube` | YouTube | Simple Icons (CC0 1.0) |
| `tiktok` | TikTok | Simple Icons (CC0 1.0) |
| `linkedin` | LinkedIn | Remix Icon (Apache 2.0) |
| `messenger` | Messenger | Remix Icon (Apache 2.0) |
| `whatsapp` | WhatsApp | Simple Icons (CC0 1.0) |
| `pinterest` | Pinterest | Simple Icons (CC0 1.0) |
| `snapchat` | Snapchat | Simple Icons (CC0 1.0) |
| `reddit` | Reddit | Simple Icons (CC0 1.0) |
| `telegram` | Telegram | Simple Icons (CC0 1.0) |
| `threads` | Threads | Simple Icons (CC0 1.0) |
| `discord` | Discord | Simple Icons (CC0 1.0) |
| `vimeo` | Vimeo | Simple Icons (CC0 1.0) |
| `tumblr` | Tumblr | Simple Icons (CC0 1.0) |
| `line` | LINE | Simple Icons (CC0 1.0) |
| `share` | 分享 | Remix Icon (Apache 2.0) |
| `link` | 链接 | Remix Icon (Apache 2.0) |

## 用法约定

1. 配置字段用 `socialLinks` 数组：每项 `{ label, href, icon }`；`icon` 为 `type:"string"` + `enum` + `x-editor.control:"image-select"`，`choices` 每项 `{ label, value, image }`，`image` 为该 SVG 的 `data:image/svg+xml;base64,...`。
2. 运行时从组件内的 `ICONS` 映射取 `path`，用 `document.createElementNS('http://www.w3.org/2000/svg', 'svg')` 与 `<path>` 创建节点；`fill="currentColor"`，`aria-hidden="true"`。
3. 未知 `icon` 跳过不渲染；`href` 只接受 HTTP(S)，外链加 `target="_blank"` 与 `rel="noopener noreferrer"`；链接带 `aria-label` 或可见名称。
4. 需要新增平台时：先确认它是**海外主流社媒**（国内平台不加），再补一份 24×24 单路径 SVG、在 `icons.json` 加同结构条目，并同步 `references/ai-checklist-bundle/_shared/social-icons.mjs`（该文件的 `SOCIAL_ICON_CHOICES` 由 `SOCIAL_ICON_MAP` 自动派生，只需改 MAP）。
