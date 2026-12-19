---
name: shopoem-shopcc-admin
description: "SHOPOEM 与 ShopCC 两套商家后台的 Agent 操作手册。当需要登录、查看、修改或发布 SHOPOEM 独立站后台（如 *.zenshop.cn/admin、theme_id、sections 积木、block_html、菜单、OSS 图片上传）或 ShopCC admin2 后台（admin2.shopcc.top、店铺装修、window.__shopccEditor.editor、updateBlock/save/更新线上、componentId、导航、文章、媒体库）时使用。含实测 API 路径、请求头、token 位置、载荷形状、踩坑铁律与验证清单。凡涉及这两个后台的装修或数据改动，读取本 skill 后再动手。"
---

# SHOPOEM / ShopCC 商家后台 · Agent 操作手册

操作两套真实商家后台的可复用知识：SHOPOEM 单店独立站（路径路由 `/admin/...`）与 ShopCC（hash 路由 SPA `admin2.shopcc.top/#/...`）。内容来自 2026-12 在 ego lite 中实测两个店铺后台，标注「实测」的接口和字段均真实调用过。所有相对路径默认相对当前后台域名。

## 何时使用

- 用户要求在 SHOPOEM 或 ShopCC 后台查看数据、装修店铺、改菜单/文章/商品、上传图片、发布上线。
- 用户提到 `theme_id`、`shopId`、`decorationId`、`block_*`、`componentId`、`__shopccEditor`、`admin2.shopcc.top`、`zenshop.cn/admin` 等关键词。
- 需要判断两套后台某操作该走哪个接口、什么鉴权头、什么载荷。

## 开工顺序（强制）

1. **先读浏览器 skill**：读 ego-browser 的 `SKILL.md`（常见路径 `~/.agents/skills/ego-browser/SKILL.md`，WorkBuddy 为 `~/.workbuddy-ai/skills/ego-browser/SKILL.md`，以本机实际 skills 目录为准），并运行 `ego-browser skill` 看最新指南。两套后台都是 SPA，登录 token 存在浏览器存储，所有 API 调用必须在登录后的页面里 `page.evaluate(async () => fetch(...))` 发出，同源 + 每次现读 token。
2. **按目标选读分册**（不要全文通读）：
   - SHOPOEM 操作 → `references/shopoem-admin.md`
   - ShopCC 操作 → `references/shopcc-admin.md`
   - 两套对照 / 铁律 / 验证清单 → `references/common-workflow.md`
3. **先确认用户约束再动手**（如某店铺支付与 COA 不改），然后按分册流程操作。
4. **每轮改完按铁律与验证清单核验**：重新 GET 对比、发布、刷新预览/前台、DOM + 截图、记录改动 ID/URL 到项目 json。

## 两套系统速查

| 维度 | SHOPOEM | ShopCC |
|---|---|---|
| 后台 | `https://<店铺域名>/admin/...`（路径路由） | `https://admin2.shopcc.top/#/...`（hash 路由） |
| Token | `localStorage.userInfo` → `.token` | `sessionStorage["shopcc.workspace-v2.session"]` → `.token` |
| 鉴权头 | `token: <token>` | `Authorization: Bearer <token>` |
| 店铺标识 | store_id / theme_id | shopId（URL `?shop=` 与 API 路径） |
| 读装修 | `GET /api/themes/{id}/data?route=index%2Findex` | 编辑页 `window.__shopccEditor.editor.state` |
| 改内容 | `PUT /api/themes/{id}/sections/{sid}`（完整 params） | `ed.updateBlock / updatePage / updateCode` |
| 改头尾 | `PUT /api/themes/{id}/globaldata`，body 必须包 `params` | 头/尾也是页面 component，改 params 或自定义 code |
| 保存 | PUT 即写草稿 | `await ed.save()` |
| 发布 | `POST /api/themes/{id}/publishments {default:1,real_time:1}` | 点 `.rd-publish-button` →「确认更新线上」→「更新线上」 |
| 自由 HTML | `block_html` 的 `settings.html` | 自定义组件 `htmlCode` / `cssCode`（`updateCode`） |
| 图片上传 | `/api/upload/sign` → OSS Form POST → `/api/resources` | 未实测（媒体库 `#/media/images`） |
| 菜单 | `GET/PUT /api/navs/{id}` | `admin-api .../content/navigation` + UI 编辑页 |

## 铁律（踩过的坑，务必遵守）

1. SHOPOEM `globaldata` 必须包 `{"params":{...}}`，裸 body 返回假 success 但什么都不改。
2. SHOPOEM header/footer 的 `section.id` 每次 GET 都变，不能 `PUT /sections/{id}`，必须走 `globaldata`。
3. SHOPOEM 区块 PUT 传完整 params（settings+blocks 保留，只改目标键）；改完 `publishments` 发布并刷新编辑器再验证。
4. SHOPOEM `block_comment_image` 依赖真实评论，0 条自动隐藏 → 评论墙用 `block_html` 自写。
5. ShopCC `PUT .../content/home-seo` 恒 500，别重试。
6. ShopCC 自定义代码组件 htmlCode/cssCode 不在 `state.blocks` → 用 `getFullComponent(block)` / `codeFor(block)`。
7. ShopCC 文章 API 是 `/articles?page=1&size=50`（不带 `content` 前缀，带上是 403）。
8. 用户的 space：`(user)` 标签不要关、不要 `task.finish()`；下一轮 `useTaskSpace` 报未分配就 `claimTaskSpace(id)`。
9. 参考站素材/文案搬运：图片在参考站标签页内 `fetch → arrayBuffer → base64` 拿回，再走本店上传链路转存。
10. 先确认用户约束再动手；改完做「重新 GET + 发布 + 刷新 DOM/截图 + 记录 ID」四步验证。

## 分册索引

| 文件 | 内容 |
|---|---|
| `references/shopoem-admin.md` | SHOPOEM：登录态、主题数据、写入接口总表、积木字段速查、菜单、图片上传、只读数据、预览核验、插件、实测 ID |
| `references/shopcc-admin.md` | ShopCC：登录态、路由地图、后台 API、前台只读 API、装修编辑器数据模型与 store、保存发布流程、底层保存请求、审查背景 |
| `references/common-workflow.md` | ego-browser 执行方式与规则、两套系统对照、通用铁律、每轮验证清单、实测存档位置 |

## 验证清单（每轮改完后台必做）

- [ ] API 返回 `code: 0` / HTTP 200，且无假 success（重新 GET 对比改动）
- [ ] 发布（SHOPOEM `publishments` / ShopCC 点「更新线上」并看到「已发布」）
- [ ] 刷新编辑器预览 iframe 或前台页面，DOM 检查 + 截图确认
- [ ] 记录本轮改动的 sectionId / componentId / 上传素材 URL 到项目 json
- [ ] 不要把中间产物/工作文件当交付品发给用户；最终答复给结论 + 关键截图

## 附：实测存档与脚本位置（历史参考）

- SHOPOEM 存档：`C:\Users\Admin\Doubao\chats\2026-12-18\new-chat-3\smokvera\`（`api\` 下 `sectionsconfig.json`、`data-built2.json`、`data-live5.json`、`theme-build.json`、`uploaded-assets*.json`、`products-all2.json`、`collections-all.json`、`ref-live.json`、`ref-blocks.json`、`nav-top-new.json`、`reviews-v2.html` 等；素材 `smokvera\img\`）
- ShopCC 存档：`C:\Users\Admin\Doubao\chats\2026-12-18\new-chat-3\honghepeptide-review\`、`admin\`（审查截图与 state / catalog / design-save / footer-menu 等 json）
- 可参考的执行脚本（agent workspace）：`sk-210-build.mjs`（批量建块）、`sk-216/220`（globaldata 正确载荷）、`sk-223`（菜单 PUT）、`sk-233`（上传）、`sk-238`（评论/画廊重建）、`sk-229/236/237`（参考站提取）
