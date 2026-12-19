# 通用工作流：ego-browser 执行、系统对照、铁律、验证清单

## 1. ego lite / ego-browser 怎么驱动后台

### 1.1 执行方式（Windows PowerShell）

1. 使用前先重读 ego-browser 的 `SKILL.md`（常见路径 `~/.agents/skills/ego-browser/SKILL.md`，WorkBuddy 为 `~/.workbuddy-ai/skills/ego-browser/SKILL.md`，以本机实际 skills 目录为准），并运行 `ego-browser skill` 看最新指南。
2. 在 PowerShell 中刷新 PATH，再用 `ego-browser nodejs` 执行 agent workspace 里的 `.mjs` 脚本（**带中文的代码一律写进 .mjs 文件**，不要塞进 `-e` 引号里）：

```powershell
$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User"); ego-browser nodejs -e "await import('file:///C:/.../<script>.mjs')" 2>&1 | Out-String -Width 300
```

3. 脚本内可直接用的全局 API：
   - `listTaskSpaces()` → 空间列表 `[{id, name, ownership}]`
   - `useTaskSpace(id)` → 拿到 task：`task.tabs()` 返回 `[{label:"p1", title, url}]`；`task.page("p1")` 拿页面对象
   - `claimTaskSpace(id)` → 重新接管用户开的 space（`useTaskSpace` 报 "no longer assigned / task has ended" 时用）
   - 页面对象：`page.evaluate(async () => {...})`、`page.screenshot({path})`、`page.reload()`、`page.goto(url)`、`page.fetch(...)`
4. 规则与经验：
   - 用户自己开的 space，标签页会标 `(user)`——**不要关闭用户标签页，不要调 `task.finish()`**。本轮结束就直接结束，下一轮用户说"继续"时若 `useTaskSpace` 失败，`await claimTaskSpace(id)` 重新接管即可。
   - 两个后台都是 SPA，登录 token 存在浏览器存储里：**所有 API 调用都在页面里 `page.evaluate(async () => { await fetch(...) })` 发出**（同源 + 每次从存储现读 token，token 可能过期，不要硬编码旧值）。
   - `evaluate` 返回值必须可 JSON 序列化；结果太大就分片或只回摘要。
   - 截图统一存到项目目录（如 `C:/Users/Admin/Doubao/chats/.../smokvera/*.png`），方便最后用 `<RichMediaCard>` 给用户看。
   - 参考站（如 us-cigdepot.com）的内容提取、图片下载都在参考站自己的标签页里做（`evaluate` 里 `fetch → arrayBuffer → base64`）。

### 1.2 两套系统一览

| | SHOPOEM | ShopCC |
|---|---|---|
| 后台地址 | `https://<店铺临时域名>/admin/...`（例 `https://smokvera2.zenshop.cn/admin/...`） | `https://admin2.shopcc.top/#/`（hash 路由 SPA） |
| 路由形态 | 路径路由，如 `/admin/card?theme_id=521972` | hash 路由，如 `#/storefront/decoration?shop=...` |
| 登录态 | `localStorage.userInfo`（JSON）→ `.token` | `sessionStorage["shopcc.workspace-v2.session"]`（JSON）→ `.token` |
| 鉴权头 | `token: <token>` | `Authorization: Bearer <token>` |
| 店铺标识 | store_id / theme_id（在 URL 或接口里） | shopId（URL 的 `?shop=` 与 API 路径） |
| 装修模型 | theme → 有序 `sections`（积木 `block_*`），每个有 `params.settings` + `params.blocks` | page → 有序 `components`（系统组件 / 自定义代码组件 `custom-inline-*`） |
| 保存 / 发布 | PUT 即写草稿，`publishments` 发布 | `ed.save()` 保存草稿 → 点「更新线上」发布 |
| 自由 HTML | `block_html` 积木的 `settings.html` | 自定义代码组件 `htmlCode` / `cssCode` |

## 2. 两套系统差异对照（速查）

| 维度 | SHOPOEM | ShopCC |
|---|---|---|
| 后台形态 | 路径路由，`/admin/...` | hash 路由 SPA，`admin2.shopcc.top/#/...` |
| Token 位置 | `localStorage.userInfo`.token | `sessionStorage["shopcc.workspace-v2.session"]`.token |
| 鉴权头 | `token` | `Authorization: Bearer ...` |
| 读装修数据 | `GET /api/themes/{id}/data?route=index%2Findex` | 编辑页 `window.__shopccEditor.editor.state` |
| 改内容 | `PUT /api/themes/{id}/sections/{sid}`（完整 params） | `ed.updateBlock / updatePage / updateCode` |
| 改头尾 | `PUT /api/themes/{id}/globaldata` `{params:{sections:{header|footer}}}` | 头/尾也是页面里的 component，改 params 或自定义 code |
| 保存 | PUT 即写草稿 | `await ed.save()` |
| 发布 | `POST /api/themes/{id}/publishments {default:1, real_time:1}` | 点 `.rd-publish-button` → 弹窗「确认更新线上」→「更新线上」 |
| 自由 HTML | `block_html` 的 `settings.html` | 自定义组件 `htmlCode` / `cssCode`（`updateCode`） |
| 图片上传 | `/api/upload/sign` → OSS Form POST → `/api/resources` | 未实测（媒体库 `#/media/images`） |
| 菜单 | `GET/PUT /api/navs/{id}` | `admin-api .../content/navigation` + UI 编辑页 `#/content/navigation/edit/{id}` |

## 3. 通用铁律（踩过的坑，务必遵守）

1. **SHOPOEM `globaldata` 必须包 `{"params":{...}}`**，裸 body 会返回假 success 但没有任何效果。
2. **SHOPOEM header/footer 的 section id 每次 GET 都会变**，不能 `PUT /sections/{id}`，必须走 `globaldata`。
3. SHOPOEM 区块 PUT 要传**完整 params**（settings + blocks 都保留，只改目标键）；改完 `publishments` 发布并 `p2.reload()` 再验证；若用 API 改过数据，编辑器页面必须刷新，避免它的内存状态回写覆盖。
4. SHOPOEM 的 `block_comment_image` 依赖真实商品评论，0 条评论自动隐藏 → 用 `block_html` 自写评论墙。
5. ShopCC `PUT .../content/home-seo` 恒 500，别再重试。
6. ShopCC 自定义代码组件的 htmlCode/cssCode 不在 `state.blocks` 里 → `getFullComponent(block)` / `codeFor(block)`。
7. ShopCC 文章 API 是 `/articles?page=1&size=50`（不带 `content` 前缀，带上是 403）。
8. 用户的 space：`(user)` 标签不要关、不要 `task.finish()`；下一轮 `useTaskSpace` 报未分配就 `claimTaskSpace(id)` 重新接管。
9. 参考站素材/文案搬运：图片在参考站标签页内 `fetch → arrayBuffer → base64` 拿回，再走本店上传链路转存；用户对"照抄参考站"的态度是直接照抄（含文案）。
10. 先确认用户约束再动手：honghepeptide 的**支付与 COA 不动**；其余内容可直接改后台。

## 4. 每轮改完后台后的验证清单

- [ ] API 返回 `code: 0` / HTTP 200，且无"假 success"（重新 GET 数据对比改动）
- [ ] 发布（SHOPOEM `publishments` / ShopCC 点「更新线上」并看到「已发布」）
- [ ] 刷新编辑器预览 iframe 或前台页面，做 DOM 检查 + 截图确认
- [ ] 记录本轮改动的 sectionId / componentId / 上传的素材 URL 到项目目录的 json
- [ ] 不要把中间产物/工作文件当交付品发给用户；最终答复给结论 + 关键截图

## 5. 实测存档位置（历史参考）

- SHOPOEM：`C:\Users\Admin\Doubao\chats\2026-12-18\new-chat-3\smokvera\`（`api\` 下：`sectionsconfig.json`、`data-built2.json`、`data-live5.json`、`theme-build.json`、`uploaded-assets*.json`、`products-all2.json`、`collections-all.json`、`ref-live.json`、`ref-blocks.json`、`nav-top-new.json`、`reviews-v2.html` 等）；素材 `smokvera\img\`
- ShopCC：`C:\Users\Admin\Doubao\chats\2026-12-18\new-chat-3\honghepeptide-review\`、`admin\`（审查截图与 state / catalog / design-save / footer-menu 等 json）
- 可参考的执行脚本：agent workspace 下 `sk-210-build.mjs`（批量建块）、`sk-216/220`（globaldata 正确载荷）、`sk-223`（菜单 PUT）、`sk-233`（上传）、`sk-238`（评论/画廊重建）、`sk-229/236/237`（参考站提取）
