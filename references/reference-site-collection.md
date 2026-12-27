# 参考网站完整采集流程与「基础设置」偏好基线

> **适用场景**：用户给出 Shopify 主题链接（如 `https://themes.shopify.com/themes/helix/presets/helix?...`）或任意参考网站，要求参照它制作 ShopCC V2 整套模板 / 页面 / 组件。
> **配套**：`SKILL.md` §0（开工顺序）、§1（硬约束）、§5（交付前自检）、§6.20（内联摘要）；`references/component-params-spec.md`、`references/component-editor.md`、`references/component.schema.json`、`references/product-component-config-guide.md`。
> **实证基准（2026-12-28）**：
> - Helix 主题页 + Helix preset 实店 `https://helix-theme-shoes.myshopify.com/`（桌面 1440 / 手机 390 实测）；
> - 小金工作台（`https://kimberdy.top/#tool-template-library`，脚本 `template-library-embed.js?v=2.47.4`）中的 STRIDE 模板（`template-6d9246e2-1e28-479a-a850-64dee7fa4efe`，12 页面 / 34 模块，最后更新 2026-12-27）。

---

## 0. 为什么必须按本流程采集（一次真实翻车复盘）

STRIDE 首轮做 Helix 参照时出现过以下完整失误链（来自项目复盘）：

1. 确实点了 `View demo`，也打开过实店，但只重点看了**首屏、商品详情、全部商品和页脚**；
2. 首页其余区块只记录了「**区块名 / 高度列表**」，没有逐屏截图，也没有读取计算样式；
3. 后续被**订阅弹窗**和**截断的整页长图**干扰了判断，最后按印象收尾；
4. 结果用通用骨架（公告 + 页头 + 主图 + 热榜 + 专辑 + 页脚）收尾，自创「青柠图文块」「三列图标服务」「独立深色订阅栏」，替代了实店真正存在的 **13 个营销模块**；
5. **配色判断反了**：把青柠 `#d3f285` 当成全站主强调色，而实店实际是白底 + 浅灰方图 `#f2f2f2` + 浅蓝灰大面板 `#f1f4f7` / `#edf0f2` + 黑色胶囊按钮 `#25282a` / `#1f1f1f`，青柠只用于公告栏、标题荧光底线、标签胶囊、倒计时面板等点缀；
6. 页头只做了一版，漏了「首页透明叠主图 → 滚动白底 64px」与「内页白底 84px」两版；页脚漏了订阅、大字标、支付方式图标、地区货币行；
7. 自检只看 JSON 能否解析、CSP、局部交互，没做整页连续滚动与实店并排比对；内页沿用上一版，没有逐屏对齐。

第二轮（STRIDE 线上最终版，2026-12-27）补齐后的正确形态：

- 首页 20 个位置全部落组件，其中同一个「图文商品」组件实例化两次，分别对应 Men's / Women's new arrivals（`imagePosition` 左 / 右）；
- 首页逐屏截图 + 实测 `TOKENS.md`；两版页头 + 完整页脚；
- 12 个页面（home、cart、blog、article、product、collection、collectionList、collectionDetail、account、register、orderDetail、paymentResult）共 34 个模块。

**本流程的目标：让第二轮的结果一次到位，不再靠用户返工。**

---

## 1. 规则优先级与「显式参考覆盖」

冲突时按以下顺序裁决（从高到低）：

1. **用户当次明确指令**、用户**最新确认的参考 / 验收截图**；
2. **用户长期偏好基线**（`SKILL.md` §6.0、本文件 §9「STRIDE 制作风格与基础设置偏好」）；
3. **参考实店实测证据**（双端截图、计算样式、交互状态、内页）；
4. **官方契约**（SDK 2.26.0、`component.schema.json` / `component-compact.schema.json`、Admin2 syntax-check）——**第 4 条永不可破**。

**「显式参考覆盖」原则**：
- SKILL 通用默认（「不要眉题」「专辑卡片不渲染商品数量」「不提供图片 alt 字段」等）在参考实店或用户最新截图**明确存在对应视觉**时，按参考/截图还原，并把该元素做成**可关闭的开关字段**（如 STRIDE `精选专辑` 的 `showCount` 显示专辑商品数量默认 `true` 可关、`showSubtitle` 显示专辑副标题默认 `false` 可开），开关关闭后回到通用默认。
- 绝不因为通用默认与参考冲突就擅自删掉参考站真实存在的模块或元素；反过来，也不把参考站某个模块里的局部点缀（青柠色、标签、数字）无差别套到其它组件。

---

## 2. 十条铁律（任意一条没做到，采集就不算完成）

1. **不许只看首屏 + 详情 + 全部商品 + 页脚。** 参考站首页每一个可见区块、每个内页的每一个区块都要采；纯图片/文案展示模块（媒体条、跑马灯、宣言、倒计时横幅、社区墙等）同样要采集并规划成后台可配组件，不得以「接口没提供」省掉。
2. **不许只记录区块名 / 高度列表就开工。** 每个区块必须同时具备：流式文档坐标与双端高度、逐屏截图（桌面 + 手机）、计算样式 JSON、关键交互态截图、看图确认记录。
3. **禁止 `page.screenshot({ fullPage: true })`。** ego lite 实测会在截图瞬间把视口临时改为 1×1 再还原（约 6ms 内触发 `resize` 与 `matchMedia` 变化），可能触发响应式重算、默认状态改变、弹窗弹出，且长图会被截断、固定定位元素错位。一律「CDP 固定视口 + 滚动到位置 + 视口截图」。
4. **弹窗先观察存档，再清理干净，再采正文流。** 参考站的订阅弹窗、测验弹窗、Cookie 横幅、悬浮重开按钮、购物袋抽屉，要先各截一张留作证据（记录触发方式、DOM、关闭方式），随后关闭并确认无遮罩、无滚动锁；**每张正文截图前重新检查一次**——弹窗会在延迟、滚动、切换手机视口时再次弹出（实测 Helix 切到 390×844 手机视口瞬间弹出了底部抽屉订阅弹窗）。
5. **`View demo` 不保证新开标签页。** Shopify 主题页的 View demo 是 `<button data-action="demo-store-responder#scrollAndActivate">`，点击只激活页内一个被缩放（1200px 设计宽）的预览 iframe，不会新建 tab。必须从点击后的 `iframe.src` 或页面 HTML 中的 `*.myshopify.com` 提取真实演示站 URL，在自己的 Page 里按正常视口打开实店审计。
6. **桌面和手机分别建区块清单。** 禁止用桌面端 `height > 0` 过滤后的列表代表手机端。Helix 桌面端 `header_mobile`、`menu_mobile` 高度为 0，但切到手机 390px 视口后 `header_mobile` 变为 `display:block; height:56px`。
7. **禁止用 `getBoundingClientRect().top + scrollY` 直接当文档坐标。** `position: sticky` 元素吸附后 rect 会移动（Helix 连页脚外层都出现过 `pos: sticky`、滚动 0 时 `rect.y = 111`）。要用 `offsetTop` 链，或在同一同步执行周期里临时把被测量外层设为 `position: relative` 量完立刻还原，并单独记录内部 sticky 子元素与滚动行程（runway）。
8. **截图落盘 ≠ 采集完成。** 每张截图必须用读图工具（Read）真正打开看，核对：没有弹窗/遮罩覆盖、图片已加载（不是灰块/破图）、区块内容完整未被截断、文字与状态正确，才能把该区块标记 `verified: true`。只跑脚本没打开看图 = 未采集。
9. **不许用通用骨架替代实店模块，不许凭单个颜色印象定全站色板。** 色板从实测计算样式统计（背景、卡片、面板、按钮、点缀色各司其职）；模块按实店实际存在的一一映射，不允许「自创一个差不多的」。
10. **不许只采首页就宣称完整还原。** 导航/页脚/按钮能到达的内页（全部商品、专辑列表、专辑详情、代表性商品详情、购物车抽屉、搜索、登录注册、博客/文章、404、测验页等）都要按同一标准采集；共享页头必须分清并交付两版（首页透明叠主图 → 滚动白底收起；内页白底完整展示）；页脚订阅、栏目、大字标、支付图标、地区货币行逐项核对。

---

## 3. 证据目录与完成门禁

在项目工作目录建 `reference-audit/<theme>-<preset>/`（审计截图不要塞进 skill 仓库；仅当用户要求时才整理成装配说明）：

```
reference-audit/<theme>-<preset>/
├─ audit.config.json          本审计配置（theme/preset/themeUrl/demoOrigin/spaceName/viewports…，见 toolkit/config.example.json）
├─ manifest.json              主题/preset/URL、demo origin、双端视口、页面路由、生成时间、覆盖率统计
├─ tokens.json                :root CSS 变量全量 + 字体/色板/圆角/按钮实测汇总
├─ popups.json                弹窗与浮层清单：触发条件、DOM、关闭方式、滚动锁状态、截图路径
├─ sections.desktop.json      桌面端逐区块清单（含 h=0 项、visible、flowTop、height、stickyInner、styles、shots、verified、notes、headerProbe）
├─ sections.mobile.json       手机端逐区块清单（独立生成，同上）
├─ interactions.json          hover/点击/选项卡/色卡/弹窗/抽屉/热点/轮播等交互状态记录
├─ pages/<pageKey>.desktop.json / .mobile.json   内页逐区块清单
└─ shots/
   ├─ desktop/NN-<slug>.png / NN-<slug>-part2.png / NN-<slug>-p50.png
   ├─ mobile/NN-<slug>.png ...
   ├─ popups/<slug>.png
   ├─ states/<slug>-<state>.png
   └─ pages/<pageKey>-<viewport>/NN-<slug>.png
```

> 配套可运行脚本见 `references/reference-audit-toolkit/`（2026-12-28 新增，均由 Lorenza suede 实测修正而来）：`round-01-resolve-demo.mjs`（主题页→真实 demo）、`round-02-inventory.mjs`（双端清单+弹窗审计+headerProbe）、`round-03-capture.mjs`（逐区块截图+样式+预检）、`verify-audit.mjs`（校验证据完整性与 PNG 尺寸，纯 Node）。用法：复制 `config.example.json` 为 `<auditRoot>/audit.config.json` 填写，把脚本顶部 `ROOT` 改成 `<auditRoot>`，按脚本头部注释运行；每轮写 `capture-request.json` 分批。

**采集完成门禁（全部满足才允许写第一行组件代码）：**

- [ ] `manifest.json` 已记录准确的 theme slug、preset slug、完整 URL（含 query）、真实 demo origin。
- [ ] `sections.desktop.json` 与 `sections.mobile.json` 各自覆盖本视口所有可见区块（`visible: true`）；每个区块 `shots` 非空、`styles` 非空、`verified: true`；未覆盖的区块必须写明原因（仅移动端出现 / 仅弹窗触发）并补采或经用户确认。
- [ ] 每个截图文件实际存在、PNG 宽高与视口一致，且已被读图工具逐张打开检查过。
- [ ] 弹窗/浮层已单独截图存档，正文截图里没有弹窗遮挡。
- [ ] sticky / 滚动叙事区块有滚动进度多帧截图（0 / 25 / 50 / 75 / 100%）。
- [ ] 内页路由表来自真实导航/页脚链接，每个已存在页面都有桌面 + 手机截图及主要区块记录。
- [ ] `tokens.json` 已从 `:root` 与计算样式汇总，主色/点缀色/按钮色/面板色/字体/圆角可追溯。
- [ ] 所有交互态（切换、hover、弹窗、抽屉、色卡、热点、倒计时）有对应截图与记录，或明确标注「未触发 / 无此交互」。

（自检建议：写一个 Node 脚本读取 `manifest.json`、`sections.desktop.json`、`sections.mobile.json`，断言每个 `visible` 区块都有 `shots`、`styles`、`verified === true`，缺一即退出非零；再遍历 `shots` 目录校验 PNG 宽高。）

---

## 4. 阶段 0：ego-browser 安全与操作底线

- 每次任务开始（尤其上下文被压缩/总结后）先运行 `ego-browser skill` 按输出指南操作；ego lite 不是 Playwright，没有 `locator()` / `getByRole()` / `context()` / `expect()` / `waitForTimeout()`。
- **空间使用**：默认新建自己的任务空间 `createTaskSpace("ref-audit-<theme>-<preset>")`，用 `task.page("p1")` 复用首屏 Page；只有当用户明确说「打开我 ego 窗口 space0 / 用我的工作台」时才 `claimTaskSpace(0)`（无名字空间用 `listTaskSpaces()` 的 `id`）。标题带 `(user)` / `openedBy: "unknown"` 的用户标签页**绝不关闭**；不要在用户标签页上跑重 DOM `evaluate`（可能超时无响应），需要时另开自己的 `task.newPage()`。
- 自己开的 Page 最多保留 5 个，用 `task.page(label)` 复用，换网址用 `goto()`；结束后在**新一轮**里 `await task.finish({ keep: [] })`（含用户标签的空间里只关自己的 Page 并把空间交还用户；任务已结束的空间不要再 `useTaskSpace` / `takeOverTaskSpace`，那是硬错误）。
- **脚本写法**：Git Bash / Bash 用 heredoc：
  `ego-browser nodejs <<'EOF'` … `EOF`
  PowerShell 5.1 没有 heredoc 且会吞引号/破坏中文：把脚本存成 UTF-8 `.mjs`，再运行
  `ego-browser nodejs -e "await import('file:///C:/Users/<user>/ego/round-01.mjs')"`；
  cmd 用 `ego-browser nodejs < C:\Users\<user>\ego\round-01.mjs`。每轮写新文件（`round-01.mjs`、`round-02.mjs`…），不要改旧文件重跑。
- **路径**：JS 里 Windows 绝对路径一律正斜杠（`C:/Users/.../shots/01.png`）；ego 脚本不继承 shell 环境变量、不在当前目录运行；写文件用 `const fs = await import("node:fs/promises")` 和绝对路径。Windows 下 Node 把 `/tmp` 解析成 `C:\tmp`，而 Git Bash 的 `/tmp` 是 `C:\Users\<user>\AppData\Local\Temp`，跨语言传路径时统一用 `cygpath -w` 或 `C:/...` 绝对路径；Python 用 `python -I -X utf8`。
- **等待**：不要用 `page.waitForTimeout`；条件等待用 `page.waitForFunction(fn, undefined, { timeout })` / `page.waitForSelector` / `page.waitForLoadState`，短稳定等待在 Node 脚本里 `await sleep(300)`（`const sleep = ms => new Promise(r => setTimeout(r, ms))`）。
- **不许全量清空浏览器数据**：清 Cookie/缓存/存储前必须读 `references/clearing-state.md`。`Network.clearBrowserCookies`、`Network.clearBrowserCache`、无 `browserContextId` 的 `Storage.clearCookies` 会清空整个浏览器 profile（实测该 profile 有 3478 个 Cookie / 1161 个域），会把用户的其它登录全部踢掉，除非用户明确同意否则禁止。只针对参考站单个 origin 重置时用 `page.cdp("Storage.clearDataForOrigin", { origin, storageTypes: "cookies,local_storage" })` 且先告知用户。
- **`page.evaluate` 规则**：回调只在页面内运行，读不到外部 Node 变量；参数通过第二个入参传入且必须可 JSON 序列化；没有 timeout 选项，单次回调控制在几秒内（只取需要的字段、限制条数），大循环拆多次；不要 `console.log` 数 MB 的对象（大模板/长 DOM 先筛选再打印或写文件）。`page.cdp(method, params)` 不要传 `sessionId`。
- **`goto` 超时**：Shopify 实店常有第三方脚本拖慢 `load`，可能抛 `PageNavigationTimeoutError`（约 15s）。**不要重复 `goto`**；先 `page.evaluate(() => ({ href: location.href, state: document.readyState }))` 确认已提交到目标站，再 `await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null)` 或继续在已提交的 DOM 上操作。
- **不提交真实交易 / 不骚扰参考站**：参考店只做只读浏览与本地交互（开关弹窗、切换选项卡、打开抽屉）；不下单、不付款、不用真实邮箱订阅。需要看订阅成功/失败文案时读页面脚本或 DOM 里的文案字段，不要真的提交。

---

## 5. 阶段 1：锁定参考对象（主题 → preset → 实店域名）

### 5.1 记录准确对象

- 从用户给的链接解析 theme slug / preset slug / query 参数并原样记入 `manifest.json`。例：
  `https://themes.shopify.com/themes/helix/presets/helix?surface_detail=shoes&...` → theme=`helix`, preset=`helix`。
- 主题页可能有多个 preset 兄弟（Helix 实测有 `marlow`、`selene`、`elvara`、`norda`）。**不同 preset 的配色、字体、区块可能不同**；只采集 URL 指定的 preset，不要混用其它 preset 的截图/颜色/结构。若用户要对比或多个 preset，记录清楚每个 preset 各自的 demo 域名再逐个采集。
- 实店域名通常是 `https://<slug>.myshopify.com/`（Helix 实测 `helix-theme-shoes.myshopify.com`）；不同 preset 可能对应不同 demo 域名，不要凭主题名猜。

### 5.2 解析 View demo（实测行为）

- 主题页 `View demo` 不是链接，而是：
  `<button data-action="demo-store-responder#scrollAndActivate" data-demo-store-responder-target="viewDemoButton">`。
- 点击它只会把页内已存在的 `<iframe>` 的 `src` 从空串激活为真实演示站（如 `https://helix-theme-shoes.myshopify.com/`），**不会新开标签页**（实测点击后 `task.tabs()` 无新增演示站 tab）。
- 该 iframe 被主题页按 1200px 设计宽 + CSS `scale(...)` 缩放塞进预览容器，内部 `matchMedia` / 坐标 / 截图尺寸都与真实视口不一致——**绝不要在主题页 iframe 里做审计或截图**，只把它当成获取 demo URL 的跳板。
- 定位 demo URL 的可靠方法（按优先级）：
  1) 先抓页内 `https?://[a-z0-9-]+\.myshopify\.com` 正则（点击前 `innerHTML` 里就能找到）；
  2) 点击 View demo 后读取 `iframe.src`；
  3) 若都为空，检查页面脚本/跳转地址并记录失败原因，不要猜域名。

### 5.3 打开真实 demo 并确认

- 在自己的独立 Page 直接 `goto(demoOrigin + "/")`，不要带主题页路径；若带 `?preview_theme_id=` 或 `_fd=0&pb=0` 等参数先去掉，避免触发预览条（Shopify 预览工具栏会遮住顶部并影响 sticky 定位与点击）。
- 确认页面标题/页头属于目标主题；出现国家/地区重定向、年龄门、Cookie 横幅时，按阶段 3 记录后再关。
- 记录实店基础信息（主题名、币种、语言、国家、首次打开是否有弹窗）到 `manifest.json`。

### 5.4 参考脚本：round-01-resolve-demo.mjs（主题页解析，2026-12-28 修正版）

> 修正（Lorenza 实测）：主题页 HTML 里可能混入**其它主题**的演示域名（Lorenza 页面同时出现 `lorenza-theme-modern.myshopify.com` 与 `aard-sthlm.myshopify.com`）和交叉推荐的 preset 链接（`/themes/prestige/...`、`/helix.../reviews` 等）。因此 **demo origin 必须优先取点击 View demo 后被激活的 `iframe.src`**；preset 列表要过滤为同主题 `/themes/<theme>/presets/...` 并排除 `/reviews`、`/modal_version_details`。脚本见 `references/reference-audit-toolkit/round-01-resolve-demo.mjs`（此处同款）：

```js
// round-01-resolve-demo.mjs — 从 Shopify 主题链接解析真实演示站（参考审计工具包，2026-12-28 修正版）
// 修正：① preset 链接只保留同主题（排除其它主题交叉推荐与 /reviews、/modal_version_details 子页）；
//       ② demoOrigin 优先取点击 View demo 后被激活的 iframe.src（页面 HTML 里可能混入其它主题的演示域名）；
//       ③ 保留候选列表供核对。用法：改 ROOT 后 ego-browser nodejs -e "await import('file:///.../round-01-resolve-demo.mjs')"
const ROOT = "C:/Users/<you>/ego/ref-audit/<theme>-<preset>"; // ★ 改成审计目录（需先放 audit.config.json）
const fs = await import("node:fs/promises");
const cfg = JSON.parse(await fs.readFile(`${ROOT}/audit.config.json`, "utf8"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await fs.mkdir(`${ROOT}/shots/popups`, { recursive: true });

const task = await createTaskSpace(cfg.spaceName);
const page = task.page("p1");
let themeGotoWarn = "";
try { await page.goto(cfg.themeUrl); } catch (e) { themeGotoWarn = String(e).slice(0, 180); }
await sleep(3000);

const before = await page.evaluate(() => {
  const themeMatch = location.pathname.match(/^\/themes\/([^/]+)\//);
  const themeSlug = themeMatch ? themeMatch[1] : "";
  const presets = Array.from(new Set(Array.from(document.querySelectorAll("a[href*='/presets/']")).map((a) => a.href.split("?")[0]).filter((u) => u.includes(`/themes/${themeSlug}/presets/`) && !/\/(reviews|modal_version_details)$/.test(u))));
  const demoUrls = Array.from(new Set((document.documentElement.innerHTML.match(/https?:\/\/[a-z0-9-]+\.myshopify\.com[^"'\s<>\\]*/gi) || []).map((u) => { try { return new URL(u).origin; } catch { return ""; } }).filter(Boolean)));
  const viewDemoBtn = (() => {
    const b = Array.from(document.querySelectorAll("button")).find((x) => /view demo/i.test(x.innerText || ""));
    return b ? { text: (b.innerText || "").trim(), action: b.getAttribute("data-action"), disabled: b.disabled } : null;
  })();
  return { title: document.title, themeSlug, presets, demoUrls, iframeSrc: Array.from(document.querySelectorAll("iframe")).map((f) => f.src), viewDemoBtn };
});

const clicked = await page.evaluate(() => {
  const b = Array.from(document.querySelectorAll("button")).find((x) => /view demo/i.test(x.innerText || ""));
  if (!b) return false;
  b.click();
  return true;
});
await sleep(4000);

const after = await page.evaluate(() => ({
  iframeSrc: Array.from(document.querySelectorAll("iframe")).map((f) => f.src),
  shopifyOrigins: Array.from(new Set((document.documentElement.innerHTML.match(/https?:\/\/[a-z0-9-]+\.myshopify\.com[^"'\s<>\\]*/gi) || []).map((u) => { try { return new URL(u).origin; } catch { return ""; } }).filter(Boolean))),
}));

const originOf = (u) => { try { return new URL(u).origin; } catch { return ""; } };
const fromIframe = after.iframeSrc.map(originOf).find((o) => o.includes(".myshopify.com"));
const demoOrigin = fromIframe || before.demoUrls[0] || after.shopifyOrigins[0] || "";
const manifest = {
  theme: cfg.theme || before.themeSlug,
  preset: cfg.preset,
  themeUrl: cfg.themeUrl,
  themeGotoWarn,
  before,
  clickedViewDemo: clicked,
  after,
  candidateDemoOrigins: Array.from(new Set([fromIframe, ...before.demoUrls, ...after.shopifyOrigins].filter(Boolean))),
  demoOrigin,
  demoOriginSource: fromIframe ? "iframe.src after View demo click" : (before.demoUrls[0] ? "theme page HTML regex (fallback)" : "none"),
  capturedAt: new Date().toISOString(),
};
await fs.writeFile(`${ROOT}/resolve-demo.json`, JSON.stringify(manifest, null, 2), "utf8");
console.log(JSON.stringify({ demoOrigin, demoOriginSource: manifest.demoOriginSource, candidateDemoOrigins: manifest.candidateDemoOrigins, sameThemePresets: before.presets, viewDemoBtn: before.viewDemoBtn, clicked, iframeSrcAfter: after.iframeSrc }, null, 1));
```

拿到 `demoOrigin` 后，下一轮用 `useTaskSpace("ref-audit-helix-helix")` 在同一空间打开实店。`before.presets` 会列出同主题的兄弟 preset，避免混采。

---

## 6. 阶段 2：干净视口、截图规范与弹窗治理

### 6.1 视口设定（实测通过）

- **禁用 `page.screenshot({ fullPage: true })`**：ego lite 会先把视口临时改为 1×1 再还原，触发 `resize` 与 `matchMedia` 抖动，并可能弹出弹窗/改变响应式状态；长页还会截断或把 fixed/sticky 元素画错位置。
- 用 CDP 固定视口，按标准尺寸双端审计：
  - 桌面：`width: 1440, height: 900, deviceScaleFactor: 1, mobile: false`
  - 手机：`width: 390, height: 844, deviceScaleFactor: 1, mobile: true`
- 实测结果（Helix 实店）：
  - 桌面默认 `innerWidth: 1524`, `clientWidth: 1509`（Windows 经典滚动条占约 15px），记录并核对 `document.documentElement.clientWidth` 作为布局宽；
  - 切到 `390×844, mobile:true` 后 `innerWidth = clientWidth = 390`，`matchMedia("(max-width: 749px)")` 为 `true`，桌面隐藏的 `header_mobile` 变为 `display:block, height:56px`；`page.screenshot` 输出精确 `390×844` PNG。
  - 还原：`await page.cdp("Emulation.clearDeviceMetricsOverride")` 后恢复 `innerWidth: 1524`。
- 切换视口后建议 `reload()` 或重新 `goto` 一次，让依赖 `matchMedia` / `resize` 的脚本重新初始化；同时**切换视口本身可能触发弹窗**（见 6.2）。
- 若站点用 `@media (hover: none)` / `(pointer: coarse)` 控制移动端行为（如快捷加购按钮在触摸设备上常显），记录该媒体查询是否命中，组件实现侧统一按「桌面 `(hover: hover)` 展示 hover 效果，触摸端 `@media (hover: none)` 默认可见」处理。

### 6.2 弹窗 / 浮层全生命周期（实测 Helix）

Helix 实店实测发现的弹窗与浮层类型：

| 类型 | 实测证据 |
|---|---|
| 订阅弹窗（newsletter popup） | `.shopify-section-group-overlay-group` 内 `newsletter_popup_*` 区块；内含 `custom-popup` → `dialog-component.custom-popup-content.newsletter-popup-signup-form` 及成功态 `dialog-component`；在**切到 390×844 手机视口时**自动以「底部抽屉 + 毛玻璃模糊遮罩」弹出（顶部拖动横条、右上角仅图标 `×` 关闭、青柠 `NEWSLETTER` 胶囊、`Get 20% off your first order`、Women / Men 勾选框、圆角邮箱输入框、黑色胶囊按钮 `Unlock 20% off`、底部说明文案）；桌面 8 秒 + 滚到 1800px 过程中未自动弹 |
| 悬浮重开按钮 | `.custom-popup-floating-button-group` / `#custom-popup-floating-button-...` / `CUSTOM-POPUP-BUTTON.btn.btn--primary.custom-popup-floating-button-primary` / 关闭按钮 `.custom-popup-floating-button-close`（`aria-label="Close"`）；默认带 `hidden` / `hidden-on-...`，弹窗关闭后可能出现并遮挡角落 |
| 测验弹窗 | 倒计时横幅 `Get started` 按钮（`.dialog-component.popup-link`）打开的鞋码/偏好测验弹窗 |
| 购物袋抽屉 | 页头购物袋按钮打开的侧滑抽屉（含勾选结算、优惠码、空态推荐） |
| 搜索 / 菜单 / 国家地区 / Cookie | 可能以抽屉、下拉或底部提示条出现 |

**触发方式多样，必须全阶段反复检查**：
- 时间延迟（0s 无、3s / 8s 后出现）；
- 滚动深度（滚 30% / 60% 时出现）；
- 退出意图（鼠标移向视口顶部）；
- **视口切换 / resize**（本次实测切到手机视口瞬间弹出）；
- 点击 CTA 主动打开。

**标准操作顺序**：

1. **专门观察一轮并截图存档**：分别在加载 0s、约 3s、约 8s，滚动到 30% / 60%，以及切到手机视口后，调用 `detectOverlays()`；弹出时把弹窗截图存到 `shots/popups/<slug>.png`，记录触发条件、可见文本、关闭按钮 DOM、遮罩是否锁滚动，写入 `popups.json`。
2. **用弹窗自己的关闭入口关闭**：优先点击弹窗内 `button[aria-label*="Close" i]` / `.btn--close` / 右上角 `×` 图标按钮；如果点不到再用 `page.keyboard.press("Escape")`；仍不行才在 `page.evaluate` 里对弹窗根节点调用 `close()` / `removeAttribute("open")` 并触发其关闭逻辑。**不要**用暴力 `localStorage.clear()` 或胆量全站 `display:none` 来绕过。
3. **确认关闭干净**：
   - `document.querySelectorAll("dialog[open], [role='dialog']")` 里无可见弹窗；
   - 抽屉（`[class*="drawer"]`, `[class*="cart-drawer"]`）无可见覆盖层；
   - `getComputedStyle(document.body).overflow` / `documentElement.style.overflow` 不为 `hidden`，`body.style.position !== "fixed"`（某些主题用 `body { position: fixed; top: -<scrollY>px }` 锁滚动，必须确认已还原，否则 `window.scrollTo` 无效）；
   - 点在视口中央的 `document.elementFromPoint(innerWidth/2, innerHeight/2)` 不再指向弹窗/遮罩；
   - 注意：**Helix 正文区块内部的 `.overlay` 是区块自带的装饰遮罩/渐变层（`position:absolute; pointer-events:none`），不是弹窗遮罩！** 切勿用全局 `.overlay { display:none }` 之类的规则一刀切，会破坏实店的文字渐变与卡片遮罩效果；只处理 overlay group / `dialog` / 具体弹窗容器节点。
4. **悬浮重开按钮**：若关闭弹窗后出现悬浮按钮并遮挡截图角落，点击其自带的 `.custom-popup-floating-button-close`（`aria-label="Close"`）关掉整个浮条；若仍反复出现，仅在截图前对**具体浮层节点**临时加 `style.display = "none"`（记录原内联样式并在交互测试后还原），不要改 `<style>` 全局规则。
5. **每张正文截图前跑一次预检**（`preflight()`）：若 `overlays.visible.length > 0`，先关再截；否则截图作废重拍。

通用检测与关闭代码（在 `page.evaluate` 内运行）：

```js
// 注入到 page.evaluate 的通用预检函数（示例：作为字符串传入或包成 page.evaluate(fn)）
function detectOverlays() {
  const isVisible = (el) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    return r.width > 24 && r.height > 24 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05 && (el.getAttribute("aria-hidden") !== "true");
  };
  const roots = Array.from(document.querySelectorAll("dialog, dialog-component, custom-popup, [role='dialog'], .drawer, [class*='drawer'], [class*='popup']:not(button)"));
  const seen = new Set();
  const list = [];
  for (const el of roots) {
    let node = el;
    let visible = false;
    while (node) {
      if (isVisible(node)) { visible = true; break; }
      node = node.parentElement;
    }
    if (!visible) continue;
    const key = el.id || String(el.className) + "|" + Math.round(el.getBoundingClientRect().width);
    if (seen.has(key)) continue;
    seen.add(key);
    const closeButtons = Array.from(el.querySelectorAll("button, [role='button']")).filter((b) => {
      const text = (b.getAttribute("aria-label") || "") + " " + (b.className && String(b.className)) + " " + (b.innerText || "");
      return /close|关闭|dismiss|×/i.test(text);
    }).map((b) => ({ cls: String(b.className).slice(0, 100), aria: b.getAttribute("aria-label"), text: (b.innerText || "").trim().slice(0, 20) }));
    list.push({ tag: el.tagName.toLowerCase(), id: el.id, cls: String(el.className).slice(0, 140), rect: { w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) }, closeButtons });
  }
  const center = document.elementFromPoint(innerWidth / 2, innerHeight / 2);
  return {
    overlays: list,
    scrollLocked: getComputedStyle(document.body).overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden" || getComputedStyle(document.body).position === "fixed",
    bodyInline: { overflow: document.body.style.overflow, position: document.body.style.position, top: document.body.style.top },
    centerEl: center ? center.tagName.toLowerCase() + "." + String(center.className).slice(0, 80) : null,
  };
}
```

### 6.3 进入正文采集前的实店初始化（round-02-open-shop.mjs 骨架）

```js
// round-02-open-shop.mjs（在已解析出 demoOrigin 后执行；桌面端首轮）
// 用法（PowerShell）：ego-browser nodejs -e "await import('file:///C:/Users/<user>/ego/round-02-open-shop.mjs')"
const outDir = "C:/Users/<user>/ego/ref-audit/helix-helix";
const fs = await import("node:fs/promises");
await fs.mkdir(`${outDir}/shots/desktop`, { recursive: true });
await fs.mkdir(`${outDir}/shots/mobile`, { recursive: true });
await fs.mkdir(`${outDir}/shots/popups`, { recursive: true });
await fs.mkdir(`${outDir}/shots/states`, { recursive: true });
await fs.mkdir(`${outDir}/shots/pages`, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const task = await useTaskSpace("ref-audit-helix-helix");
const page = task.page("p1");

// 1) 桌面视口（若之前切过手机视口，先覆盖回桌面并 reload）
await page.cdp("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
try {
  await page.goto("https://helix-theme-shoes.myshopify.com/");
} catch (e) {
  // 实店 load 常被第三方脚本拖慢而超时：确认已提交即可，不重复 goto
  console.log("goto warning:", String(e).slice(0, 160));
}
const state = await page.evaluate(() => ({ href: location.href, ready: document.readyState, title: document.title }));
console.log("page state:", JSON.stringify(state));
await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
await page.waitForFunction(() => document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);

// 2) 渐进滚动一遍：触发懒加载图片与入场动画（Node 侧逐步执行！）
// 不要把 await setTimeout 循环塞进单个 page.evaluate：后台标签页会节流计时器（≥1s/次），
// 14+ 步就会超过 ego 15s 的 evaluate 超时并抛 PageEvaluationTimeoutError（Lorenza 实测）。
const scrollInfo = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, step: Math.max(320, Math.round(innerHeight * 0.8)), behavior: getComputedStyle(document.documentElement).scrollBehavior }));
for (let y = 0; y <= Math.min(scrollInfo.h, 90000); y += scrollInfo.step) {
  await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
  await sleep(140);
}
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await sleep(800);

// 3) 记录页面基础信息与 :root 变量
const basics = await page.evaluate(() => {
  const cs = getComputedStyle(document.documentElement);
  const vars = {};
  for (const name of Array.from(cs)) {
    if (name.startsWith("--")) vars[name] = cs.getPropertyValue(name).trim();
  }
  const broken = Array.from(document.images).filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc || img.src).slice(0, 30);
  return {
    url: location.href,
    title: document.title,
    viewport: { innerWidth, innerHeight, clientWidth: document.documentElement.clientWidth, scrollHeight: document.documentElement.scrollHeight, dpr: devicePixelRatio },
    rootVars: vars,
    imagesTotal: document.images.length,
    brokenImages: broken,
  };
});
await fs.writeFile(`${outDir}/page-desktop.json`, JSON.stringify(basics, null, 2), "utf8");
console.log("rootVars:", Object.keys(basics.rootVars).length, "brokenImages:", basics.brokenImages.length, "scrollHeight:", basics.viewport.scrollHeight);
```

（切手机视口时用同一脚本换 `width: 390, height: 844, mobile: true`、输出 `page-mobile.json` 并存到 `shots/mobile/`；切视口后记得先执行一次弹窗检测与关闭。）

### 6.4 动态文本 / 轮播 / 悬停控件：防过渡帧与漏采（Lorenza 实测补充）

- **动态公告条 / 跑马灯 / 促销条**：同一容器里可能同时挂着多条文案（DOM 都存在，靠动画/轮播显示其一）。过渡帧截图会出现两行叠字或半透明重影（Lorenza 内页 `collections-all-desktop/00-top.png`、`04-banner.png` 抓到 `OuQuality footwear since 1987 available` 叠字；首页不同时刻分别显示 `Our new collection is now available` / `Quality footwear since 1987`，两张都是单条干净状态）。规则：截图前用 `evaluate` 检查动态文本容器内是否 ≥2 个文本子项同时 `opacity > 0.1` 且 rect 相交/重叠；重叠则 `sleep(350~500)` 重截（最多 3 次），仍重叠在 `notes` 记 `animatedTickerTransition`，**不要当成页面 bug**。同时在交互轮记录轮播条目数量与切换间隔。
- **自动轮播 vs 静态 hero**：不要假设 hero 一定自动播放。隔 6–7 秒读当前激活 slide 标题与控件数量（`.is-active/.is-selected` 或 `aria-hidden="false"` 的 slide；以及 arrows/dots 按钮），未变化且无控件 → 记为静态单图 hero（Lorenza `04-slideshow` 6.5s 未变且无控制按钮 = 单张）；Helix 主图 3 张自动切换带数字序号。
- **悬停才出现的控件**：Lorenza 桌面商品轮播的方形左右箭头平时不可见，hover/操作后才出现（`shots/states/desktop-product-card-hover.png` 才同时看到 ←/→ 按钮），手机端始终显示。所以静态整屏没看到箭头 ≠ 不可手动轮播——交互轮要 `page.hover()` 或 `page.mouse.move()` 到轮播/卡片上再扫描与截图，否则会漏记控件。
- **无文字控件先扫 DOM 再点**：先输出所有可见 `button, a, summary` 的 `tag|class|aria-label|text` 清单（Lorenza 扫出 `product-item__quick-shop-button`「Quick shop」、`carousel__navigation carousel__next-button`「Move to next carousel slide」、`.quick-search__trigger`「Open quick search」、`.quick-cart__trigger`、`.mobile-nav__trigger`（`<a>` 不是 button）、`footer__header` 折叠按钮），再按可用选择器逐个点开。主题可能用重复 ID（Lorenza 页面有 2 个 `#quick-search`）——遍历 `querySelectorAll` 并挑可见的，不要 `querySelector("#id")` 拿第一个。

### 6.5 弹窗触发频控、零高度页头外壳与平滑滚动（Pebble 实测补充）

- **滚动触发 + 频控（frequency cap）**：弹窗不一定在加载时弹。Pebble 桌面滚到约 4320px 时才弹出原生 `<dialog class="dialog dialog--modal">`（文案 `Unlock 10% OFF your order… I'll pay full price`）；展示/关闭后同一浏览器会话再次访问或切手机视口不再弹（站点写入了关闭/展示标记）。规则：**弹窗证据在第一次出现时截图存档**；之后不再出现不要反复追，记 `frequencyCapped`。若需对比双端弹窗外观，在关闭前先切视口截另一形态，或新建独立任务空间/浏览器配置再测——**不要为此清空整个浏览器 profile**。
- **原生 dialog 的关闭**：弹窗可能没有 `Close`，而是拒绝按钮（`I'll pay full price` / `No thanks` / `Maybe later` / `Not now` 等）。`closeOverlays` 的匹配正则要包含 `close|dismiss|×|关闭|pay full price|no thanks|no, thanks|maybe later|not now|decline|later|skip`，点完再 `Escape`，仍有 `dialog[open]` 就兜底 `dlg.close()`。检测按元素去重：同一个 `dialog` 同时命中 `dialog[open]` 与 `[role=dialog]/modal-like` 会被重复算成 2 个（Pebble 桌面弹窗实测）。
- **overlay-group 关闭态高度恒为 0**：`cart-drawer`、`search-drawer`、`quick-add-drawer`、`popup` 等 overlay section 关闭态 `rect.height=0` 属正常（内部是关闭的 dialog/drawer 或 `dialog-component`），不能据此判「未配置」。toolkit 记录 `children` / `htmlLen` / `textSample`（Pebble popup section 含 11KB 内容），通过交互/滚动触发确认。
- **零高度页头外壳**：Pebble 桌面 `.shopify-section.__header` 外层 `height:0`，真正 `<header>` 是内部 `position:absolute` 子元素（初始 `y=30..110`，滚动后 body 加 `header-pinned` 使其固定在 `0..80`）。只量 `.shopify-section` 会把它判成 `visible:false` 并漏采页头、`pinnedHeader=0`。规则：外层高 ≤2px 时用**直接可见子元素**（宽 ≥45% 视口、高 16px–25% 视口高）求有效 top/height 并集；`pinnedHeader` 改为在 `scrollY=300`（等 800ms）时遍历 header 组内所有 `.shopify-section` 及其 `header, [class*='header__top'], [class*='header__background-inner']` 等可见块，取 `rect.top ∈ [-6, 8]` 的最大 `bottom`（Lorenza 64/65；Pebble 桌面 80 / 手机 60）。顶部区 `isTopZone` 放宽为 `group === "header" || flowTop <= pinnedHeader + 140`，让「页头 + 首屏 hero」作为整体在 `scrollY=0` 取景。
- **JS 平滑滚动库 / 动态布局**：Pebble 的 `html.lenis` 和 `body.header-pinned` 表示主题接管滚动与页头。`scrollTo({top, behavior:"instant"})` 后仍要等 350–500ms，并把实际 `scrollY` 写入 `shotMeta` 校验（目标与实际偏差大时重设一次再截）；若发现同一页面在滚动前后 flowTop 有 ±60px 偏移，以截图/实测为准并在 `notes` 记录，不要硬信第一次清单坐标。预滚动仍用 Node 侧步进循环。

- **自定义弹窗标签 & 年龄门（Local lively 实测）**：弹窗不一定是 `dialog` 或 `.modal`——Local 用 `<modal-box id="modal-popup-age-verification" class="popup-age-verification active">`（`position:fixed` 全屏 1.0 面积、无 `role=dialog`、只有 `Enter` 按钮、无关闭按钮），并设置 `body.modal-opened` + `overflow:hidden`；Igloo 用 `<modal-opener>`（图片放大包装，relative，**不是弹窗**）与 `<quick-add-modal>`（默认 `hide-popup`）。v4 检测器：候选含 `modal-box, quick-add-modal, custom-popup, modal-dialog, dialog-component` 及 `[role=dialog],[class*=modal],[class*=popup],[id*=popup]`，但要求 `position: fixed`、可见面积 ≥18% 或高 ≥50% 视口、有子节点，且排除 `modal-opener/trigger/button/link/toggle`、`popup-title/text/__inner`、`rt-cart-popup`、`quick-add-modal__` 等包装/子件；当 `scrollLocked=true` 而 overlays 为空时记 `suspectedHiddenOverlay` 提醒复核。**年龄/地区验证门**：演示店审计可点击其确认按钮（如 `Enter` / `I am over 18` / `I'm 21+`）通过并记 `ageGateConfirmed:true`（不要填个人信息）；只有拒绝/关闭按钮则正常关闭；若不确认则记录为阻断层并停止后续截图。频控：桌面确认后同会话手机视口可能不再弹（Local/Lollipop/Pebble/Athora 均出现），不要反复追。
- **overlay / layer 分组不止一个名字（Shapes 实测）**：Shapes 把 `cart-drawer / promo-popup / age-check` 放在新的 `shopify-section-group-layer-group`（wrapper 还有 `display:contents`，rect=0，demo 中为空占位）；Local 把 `shopify-section-popups / popup-age-verification / store-selector` 以普通 `.shopify-section` 直接挂在 main（无 group class，`id="shopify-section-<name>"`）。规则：**任意 `shopify-section-group-<X>-group` 且非 header/footer 组都归 overlay/layer**；`display:contents` 的 wrapper 需检查其 fixed 子元素；关闭态 h=0 与空占位（htmlLen≈140）分开记录；section 类型解析要支持 `shopify-section-<name>` 直连 ID 与 UUID（`custom-<uuid 前 8 位>`）。
- **overlay 组里的常驻底栏不是弹窗（Athora 实测）**：Athora 的 overlay 组包含 `mobile_bottom_navbar`（手机可见，h58，`Home/Shop/Search/Account/Cart` 常驻底部）——若不排除，每次滚动检查都会误报弹窗（实测 15 次假报、close 点 0）。规则：overlay/layer 组内可见 section 若 `id/class` 匹配 `bottom-nav|navbar|bottom-bar|toolbar|sticky-(bar|atc|add|cart)|mobile-nav|announcement` 且高度 ≤140px，或可见面积 <15% 且高 <50% 视口 → 归 `persistentBars`（记录一次，不当日志弹窗、不点击关闭、不截弹窗图）。
- **自动隐藏粘性页头（Athora 实测）**：Athora 的 `<header>` 是 `position: sticky`，但下滑时 `top:-60px`（rect y=-60..0，视觉隐藏），上滑时 `top:0` 固定 0..60。只在 `scrollY=300` 向下测会得到 `pinnedHeader=0`（对「向下滚动截区块」的落点是正确的，因为截图时页头确实隐藏）；但必须再上滑到 250 测一次得到 `revealedPinned=60` 并记 `autoHideHeader:true`，同时把「上滑后页头出现」截图为 `shots/states/`；不能因下滑时 0 就断定「无粘性页头」。反之 Shapes（`data-island.site-header` absolute 高 70 随页滚出）与 Local（`main-header.site-header--absolute` 高 160 滚出）、Igloo（header 静态滚出）是真正非粘性，`pinnedHeader=0/revealedPinned=0`。
- **非 `<header>` 标签页头（Shapes/Local 实测）**：Shapes 页头是 0 高 wrapper 里的 `<data-island class="site-header absolute ...">`，Local 是 `<main-header class="site-header">`；`measureHeads` 若只查 `header` 标签会 rows 为空。v4 对每个 header 组 section 同时考虑：section 本身、**直接子元素**、以及 `header, [data-island], [class*='site-header'], [class*='header'], [class*='toolbar']`（限 24 个）的可见块。

---

## 7. 阶段 3：逐视口区块清单与计算样式

### 7.1 清单规则

- 区块候选：`document.querySelectorAll(".shopify-section")`（或主题的 `[id^='shopify-section-']`），**不要只看 `main`**：页头 `shopify-section-group-header-group`、页脚 `shopify-section-group-footer-group`、弹窗 `shopify-section-group-overlay-group` 都在 `main` 外；overlay group 单独登记为浮层，不混入正文流顺序。
- 解析区块类型：从 `id` 中 `__<type>_<hash>` 提取，如 `template--...__slideshow_xG97qx` → `slideshow`；`custom_section` / `custom_section_*` 表示商家自定义 HTML 区块。
- **桌面清单和手机清单分别生成**；清单中保留本视口 `visible: false`（`h=0` 或 `display:none`）的区块及原因，手机清单里会看到 `header_mobile` / `menu_mobile` 变为可见（`h=56` 等）。
- **流式坐标测量**：外层 `.shopify-section` 如果自身是 `position: sticky`（Helix 的页脚外层就出现过），直接用 `rect.top + scrollY` 会错。用如下同步测量法（同一 JS 任务内临时把该外层改 `relative`，量完立即还原，不触发绘制帧）：

```js
function measureFlowBox(el) {
  const prevStyle = el.getAttribute("style");
  const pos = getComputedStyle(el).position;
  if (pos === "sticky" || pos === "fixed") el.style.setProperty("position", "relative", "important");
  const r = el.getBoundingClientRect();
  const out = { flowTop: Math.round((r.top + window.scrollY) * 10) / 10, height: Math.round(r.height * 10) / 10 };
  if (prevStyle === null) el.removeAttribute("style");
  else el.setAttribute("style", prevStyle);
  return out;
}
```

- **sticky 子元素与滚动行程（runway）**：对每个区块扫描后代 `position: sticky`（取前 3 个记录 `tag/cls/height/top`）。当 `outerHeight > innerHeight * 1.5` 且存在高度远小于外层的 sticky 子元素时，标记 `isRunway: true`（如 Helix `scroll_reading_text` 外层约 3104px、内层 sticky 约 726px；`scrolling_cards` 约 2591px 含 3 个 sticky 卡；`scrolling_hotspots` 约 2381px），后续要按滚动进度多帧截图。
- **懒加载预滚**：截图前必须渐进滚动整页一遍（步长 `0.8 * innerHeight`，每步停 150–250ms），触发 `loading="lazy"` / `data-src` / IntersectionObserver 入场动画，再回到顶部。否则首轮截图会出现灰块、空白图或未淡入的透明区块（**这正是「截断/残缺截图误导判断」的主要来源之一**）。

### 7.2 清单采集脚本（round-02-inventory.mjs，toolkit v4，2026-12-28 六主题冒烟修正）

脚本已收入 `references/reference-audit-toolkit/round-02-inventory.mjs`：一次跑完 `audit.config.json` 里 `viewportsToAudit` 的全部视口，写 `sections.desktop.json` / `sections.mobile.json` / `popups.json`。v4 在 v3 基础上增加：自定义弹窗标签 `modal-box/quick-add-modal/custom-popup/modal-dialog` 识别、`modal-opener/trigger/button` 排除、`shopify-section-group-layer-group` 与 `display:contents`、常驻底栏（`mobile_bottom_navbar` 等）归 `persistentBars` 不当弹窗、年龄门（仅 `Enter`）自动确认并记 `ageGateConfirmed`、`scrollLocked` 但无 overlay 时的 `suspectedHiddenOverlay` 警告、`headerProbe` 支持 `data-island.site-header` 等非 `<header>` 标签并测量下滑(300)/上滑(250) 得到 `revealedPinned` 与 `autoHideHeader`。核心内容（与工具包一致）：

```js
// round-02-inventory.mjs — 逐视口区块清单 + 弹窗/页头审计（参考审计工具包 v4，2026-12-28 六主题冒烟修正）
// 用法：先配好 audit.config.json（theme/preset/themeUrl/demoOrigin/spaceName/viewports）；改 ROOT 后运行：
//   ego-browser nodejs -e "await import('file:///C:/.../reference-audit-toolkit/round-02-inventory.mjs')"
// v4 新增（Lorenza / Pebble / Shapes / Local / Igloo / Lollipop / Athora 冒烟实测）：
//   ① 通用弹窗识别：dialog[open] + 自定义标签 modal-box/quick-add-modal/custom-popup/modal-dialog + overlay/layer 组 section + 固定定位 modal/popup 元素（排除 modal-opener/trigger/button 等包装、排除 hide-popup）；
//   ② 弹窗按元素去重；区分常驻底栏（mobile_bottom_navbar/toolbar 等）不当作弹窗，记 persistentBars；
//   ③ 年龄验证门（如 Local lively <modal-box class="popup-age-verification active">，无关闭按钮只有 Enter）自动确认进入并记 ageGateConfirmed；
//   ④ overlay/layer 组检测支持 shopify-section-group-layer-group 及 display:contents；main 内 h0 弹窗挂载（popup-age-verification/store-selector）记录可见性/子节点；
//   ⑤ 页头探测改 descendant-aware：包含 header 组 section 的直接子元素（data-island.site-header 等）与 [class*='header'] 元素；并在 scroll 300（下滑）与再上滑到 250 分别测量，记录 revealedPinned/autoHideHeader（Athora 下滑隐藏 top:-60、上滑固定在 0..60）；
//   ⑥ section 类型解析：支持连字符、时间戳、UUID（缩短 custom-xxxxxxxx）与 shopify-section-<name> 直接 ID；任意非 header/footer 的 section-group 归为 overlay。
const ROOT = "C:/Users/<you>/ego/ref-audit/<theme>-<preset>"; // ★ 改成你的审计目录
const fs = await import("node:fs/promises");
const cfg = JSON.parse(await fs.readFile(`${ROOT}/audit.config.json`, "utf8"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DEMO = `${cfg.demoOrigin}/`;
const task = await useTaskSpace(cfg.spaceName);
const page = task.page("p1");
const CLOSE_RE_SRC = "close|dismiss|×|关闭|pay full price|no thanks|no, thanks|maybe later|not now|decline|later|skip|btn-close|modal-close|quick-add__close|drawer-menu__close";
const AGE_RE_SRC = "age verification|verify (your )?age|over the age|over 18|over 21|are you (over )?(18|21)|must be (18|21)";
const CONFIRM_RE_SRC = "enter|yes|i am|i'm over|confirm|agree|continue";
const OVERLAY_CANDS_SRC = "dialog[open], modal-box, quick-add-modal, custom-popup, modal-dialog, dialog-component, [role='dialog'], [class*='modal'], [class*='popup'], [id*='popup']";
const EXCLUDE_MODAL_SRC = "modal-opener|modal-trigger|modal-button|modal-link|modal-toggle|popup-link|popup-trigger|popup-button|quick-add-modal__|popup-title|popup-text|popup__inner|popup--inner|rt-cart-popup|modal-heading|modal-close";
const PERSISTENT_BAR_SRC = "bottom[_-]?nav|navbar|bottom[_-]?bar|toolbar|sticky[_-]?(bar|atc|add|cart)|mobile[_-]?nav|announcement";

const detectOverlays = () => page.evaluate(({ overlayCands, excludeModal, persistentBar }) => {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const rxC = new RegExp(overlayCands, "i"), rxX = new RegExp(excludeModal, "i"), rxP = new RegExp(persistentBar, "i");
  const info = (el) => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity || "1") <= 0.05) return null;
    if (el.closest('[aria-hidden="true"], [inert]')) return null;
    const ix = Math.min(r.right, vw) - Math.max(r.left, 0);
    const iy = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (ix < 8 || iy < 8) return null;
    return { cs, r, ix, iy, area: (ix * iy) / (vw * vh) };
  };
  const out = [], persistent = [], seen = new Set();
  const add = (kind, el, i, extra = {}) => {
    if (seen.has(el)) return; seen.add(el);
    out.push({ kind, tag: el.tagName.toLowerCase(), id: el.id, cls: String(el.className || "").replace(/\s+/g, " ").slice(0, 80), area: +(i ? i.area : 0).toFixed(2), text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 140), ...extra });
  };
  document.querySelectorAll("dialog[open]").forEach((d) => { const i = info(d); if (i) add("dialog", d, i); });
  document.querySelectorAll("modal-box, quick-add-modal, custom-popup, modal-dialog").forEach((el) => {
    if (seen.has(el)) return;
    const cls = String(el.className || "");
    if (/hide-popup|hidden/.test(cls)) return;
    const i = info(el); if (!i) return;
    if (i.cs.position !== "fixed" && i.cs.position !== "absolute") return;
    if (i.area < 0.18 && i.r.height < vh * 0.5) return;
    add("modal-tag", el, i);
  });
  document.querySelectorAll(".shopify-section").forEach((s) => {
    const cls = String(s.className || "");
    if (!/shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls)) return;
    if (/shopify-section-group-(header-group|footer-group)/.test(cls)) return;
    if (getComputedStyle(s).display === "contents") {
      Array.from(s.querySelectorAll("*")).slice(0, 60).forEach((ch) => {
        const i = info(ch);
        if (i && i.cs.position === "fixed" && ch.children.length > 0 && (i.area >= 0.18 || i.r.height >= vh * 0.5) && !rxX.test(ch.tagName + " " + String(ch.className || ""))) add("layer-child", ch, i);
      });
      return;
    }
    const i = info(s); if (!i || i.r.height < 24 || s.children.length === 0) return;
    if (rxP.test(s.id + " " + cls) && i.r.height <= 140) { persistent.push({ id: s.id, cls: cls.slice(0, 80), h: Math.round(i.r.height), text: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80) }); return; }
    if (i.area >= 0.15 || i.r.height >= vh * 0.5) add("overlay-section", s, i);
    else persistent.push({ id: s.id, cls: cls.slice(0, 80), h: Math.round(i.r.height), text: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80), note: "small visible overlay-group item; treated as persistent bar" });
  });
  document.querySelectorAll("[role='dialog'], [class*='modal'], [class*='popup'], [id*='popup'], dialog-component").forEach((d) => {
    if (seen.has(d) || d.closest("dialog[open]")) return;
    const tag = d.tagName.toLowerCase(); const cls = String(d.className || "");
    if (tag === "dialog-component" && !d.open && !d.hasAttribute("open") && !d.querySelector("dialog[open]")) return;
    if (rxX.test(tag + " " + cls)) return;
    if (d.children.length === 0) return;
    const i = info(d); if (!i) return;
    if (i.cs.position !== "fixed") return;
    if (i.area < 0.18 && i.r.height < vh * 0.5) return;
    add("modal-like", d, i);
  });
  const bodyCs = getComputedStyle(document.body);
  const scrollLocked = bodyCs.overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden" || bodyCs.position === "fixed";
  return { overlays: out, persistentBars: persistent, scrollLocked, bodyClasses: document.body.className.slice(0, 120), scrollY: Math.round(scrollY), suspectedHiddenOverlay: out.length === 0 && scrollLocked };
}, { overlayCands: OVERLAY_CANDS_SRC, excludeModal: EXCLUDE_MODAL_SRC, persistentBar: PERSISTENT_BAR_SRC });

const overlayGroupSummary = () => page.evaluate(() => Array.from(document.querySelectorAll(".shopify-section")).filter((s) => {
  const cls = String(s.className || "");
  return /shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls) && !/shopify-section-group-(header-group|footer-group)/.test(cls);
}).map((s) => ({
  id: s.id, cls: String(s.className).replace(/\s+/g, " ").slice(0, 90), children: s.children.length, htmlLen: s.outerHTML.length,
  textSample: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 100),
  note: "关闭态抽屉/弹窗容器高度为 0 或 display:contents 属正常；是否配置结合 textSample/children 与交互触发判断",
})));

const closeOverlays = async () => {
  const res = await page.evaluate(({ closeSrc, ageSrc, confirmSrc, overlayCands, excludeModal }) => {
    const rxClose = new RegExp(closeSrc, "i"), rxAge = new RegExp(ageSrc, "i"), rxConfirm = new RegExp(confirmSrc, "i");
    const rxC = new RegExp(overlayCands, "i"), rxX = new RegExp(excludeModal, "i");
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.right > 2 && r.left < vw - 2 && r.bottom > 2 && r.top < vh - 2 && r.width > 10 && r.height > 10 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05 && cs.pointerEvents !== "none" && !el.closest('[aria-hidden="true"]'); };
    const roots = new Set();
    document.querySelectorAll("dialog[open]").forEach((d) => roots.add(d));
    document.querySelectorAll("modal-box, quick-add-modal, custom-popup, modal-dialog").forEach((el) => { if (!/hide-popup/.test(String(el.className || "")) && vis(el)) roots.add(el); });
    document.querySelectorAll(".shopify-section").forEach((s) => {
      const cls = String(s.className || "");
      if (/shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls) && !/shopify-section-group-(header-group|footer-group)/.test(cls)) {
        if (getComputedStyle(s).display !== "contents" && vis(s) && (s.getBoundingClientRect().height >= vh * 0.5 || (s.getBoundingClientRect().width * s.getBoundingClientRect().height) / (vw * vh) >= 0.15)) roots.add(s);
        else if (getComputedStyle(s).display === "contents") s.querySelectorAll("*").forEach((ch) => { if (vis(ch) && getComputedStyle(ch).position === "fixed" && ch.children.length > 0) roots.add(ch); });
      }
    });
    document.querySelectorAll("[role='dialog'], [class*='modal'], [class*='popup'], [id*='popup'], dialog-component").forEach((d) => {
      const tag = d.tagName.toLowerCase(); const cls = String(d.className || "");
      if (d.closest("dialog[open]") || rxX.test(tag + " " + cls)) return;
      if (!vis(d)) return;
      const r = d.getBoundingClientRect(); const cs = getComputedStyle(d);
      if (cs.position === "fixed" && d.children.length > 0 && ((r.width * r.height) / (vw * vh) >= 0.18 || r.height >= vh * 0.5)) roots.add(d);
    });
    const clickable = (root) => Array.from(root.querySelectorAll("button, a, [role='button'], input[type='submit'], input[type='button']")).filter(vis);
    const desc = (b) => ({ tag: b.tagName.toLowerCase(), cls: String(b.className || "").slice(0, 50), text: (b.innerText || b.value || "").trim().slice(0, 30), aria: b.getAttribute("aria-label") });
    let clicked = 0, ageGateConfirmed = false, forceClosed = 0; const details = [];
    for (const root of roots) {
      const btns = clickable(root);
      let b = btns.find((x) => rxClose.test(String(x.className || "") + " " + (x.getAttribute("aria-label") || "") + " " + (x.innerText || "") + " " + (x.value || "")));
      if (!b && rxAge.test((root.innerText || "") + " " + String(root.className || ""))) {
        b = btns.find((x) => rxConfirm.test((x.innerText || x.value || "").trim()));
        if (b) ageGateConfirmed = true;
      }
      if (b) { details.push(desc(b)); b.click(); clicked++; }
    }
    for (const root of roots) {
      const dlg = root.tagName.toLowerCase() === "dialog" ? root : root.querySelector("dialog[open]");
      if (dlg && dlg.open && typeof dlg.close === "function") { try { dlg.close(); forceClosed++; } catch (e) {} }
    }
    return { clicked, ageGateConfirmed, forceClosed, details };
  }, { closeSrc: CLOSE_RE_SRC, ageSrc: AGE_RE_SRC, confirmSrc: CONFIRM_RE_SRC, overlayCands: OVERLAY_CANDS_SRC, excludeModal: EXCLUDE_MODAL_SRC });
  await sleep(450);
  await page.keyboard.press("Escape").catch(() => null);
  await sleep(350);
  return res;
};

const popupLogGlobal = [];
for (const vpName of (cfg.viewportsToAudit || ["desktop", "mobile"])) {
  const vpCfg = cfg.viewports[vpName] || (vpName === "mobile" ? { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: vpCfg.width, height: vpCfg.height, deviceScaleFactor: vpCfg.deviceScaleFactor || 1, mobile: Boolean(vpCfg.mobile) });
  let gotoWarn = "";
  try { await page.goto(DEMO); } catch (e) { gotoWarn = String(e).slice(0, 180); }
  await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
  await page.waitForFunction(() => document.fonts && document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);
  await sleep(1000);
  const log = (at, st) => popupLogGlobal.push({ viewport: vpName, at, ...st });
  log("load+1s", await detectOverlays());
  await sleep(3000);
  log("load+4s", await detectOverlays());
  const last = popupLogGlobal[popupLogGlobal.length - 1];
  if (last.overlays.length > 0) {
    await page.screenshot({ path: `${ROOT}/shots/popups/${vpName}-load-popup.png` }).catch(() => null);
    log("load-popup-close", { close: await closeOverlays() });
    log("load-popup-after-close", await detectOverlays());
  }
  // Node-side progressive scroll with periodic overlay checks
  const si = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, step: Math.max(320, Math.round(innerHeight * 0.8)) }));
  let stepIdx = 0;
  for (let y = 0; y <= Math.min(si.h, 90000); y += si.step) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await sleep(130);
    stepIdx++;
    if (stepIdx % 5 === 0) {
      const st = await detectOverlays();
      if (st.overlays.length > 0) {
        log(`scroll-${y}`, st);
        await page.screenshot({ path: `${ROOT}/shots/popups/${vpName}-scroll-popup-${y}.png` }).catch(() => null);
        log(`scroll-${y}-close`, { close: await closeOverlays() });
        log(`scroll-${y}-after-close`, await detectOverlays());
      }
    }
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(400);
  log("after-scroll-top", await detectOverlays());

  // header probe: descendant-aware + scroll down 300 vs scroll up to 250
  const measureHeads = () => page.evaluate(() => {
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const heads = Array.from(document.querySelectorAll(".shopify-section")).filter((x) => x.classList.contains("shopify-section-group-header-group"));
    const rows = []; let pinned = 0;
    const consider = (el) => {
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || r.width < vw * 0.35 || r.height < 16 || r.height > vh * 0.45) return;
      rows.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").replace(/\s+/g, " ").slice(0, 60), y: Math.round(r.y), bottom: Math.round(r.bottom), h: Math.round(r.height), pos: cs.position, top: cs.top });
      if (r.top >= -6 && r.top <= 8 && r.bottom > 20) pinned = Math.max(pinned, Math.round(r.bottom));
    };
    heads.forEach((h) => {
      consider(h);
      Array.from(h.children).forEach(consider);
      Array.from(h.querySelectorAll("header, [data-island], [class*='site-header'], [class*='header'], [class*='toolbar']")).slice(0, 24).forEach(consider);
    });
    const seen = new Set(); const uniq = rows.filter((x) => { const k = x.tag + "|" + x.cls + "|" + x.y + "|" + x.h; if (seen.has(k)) return false; seen.add(k); return true; });
    return { pinned, rows: uniq.slice(0, 16) };
  });
  const headerStateTop = await measureHeads();
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await sleep(900);
  const headerStateDown = await measureHeads();
  await page.evaluate(() => window.scrollTo({ top: 250, behavior: "instant" }));
  await sleep(800);
  const headerStateUp = await measureHeads();
  const pinnedHeader = headerStateDown.pinned || 0;
  const revealedPinned = headerStateUp.pinned || 0;
  const autoHideHeader = revealedPinned > pinnedHeader + 10;
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(350);

  const sections = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll(".shopify-section"));
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const list = [];
    nodes.forEach((el, index) => {
      const cs = getComputedStyle(el); const id = el.id || ""; const cls = String(el.className || "");
      let group = "main";
      if (/shopify-section-group-header-group/.test(cls)) group = "header";
      else if (/shopify-section-group-footer-group/.test(cls)) group = "footer";
      else if (/shopify-section-group-[a-z0-9-]+-group/.test(cls)) group = "overlay";
      let type = "unknown", typeRaw = "";
      const m1 = id.match(/__([a-zA-Z0-9_-]+)_([a-zA-Z0-9]+)$/);
      if (m1 && !/^[a-f0-9]{8,}$/i.test(m1[2])) { type = m1[1]; typeRaw = m1[1]; }
      else if (id.includes("__header")) type = "header";
      else if (id.includes("__footer")) type = "footer";
      else if (id.includes("__utility-bar")) type = "utility-bar";
      else if (id.includes("__popup")) type = "popup";
      else if (m1) { typeRaw = m1[1]; type = /^\d/.test(m1[1]) ? `custom-${m1[1].slice(0, 10)}` : m1[1]; }
      else {
        const m2 = id.match(/__([a-zA-Z0-9_-]+)$/) || id.match(/^shopify-section-([a-zA-Z0-9_-]+)$/);
        typeRaw = m2 ? m2[1] : "";
        if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(typeRaw)) type = `custom-${typeRaw.slice(0, 8)}`;
        else if (/^\d/.test(typeRaw)) type = `custom-${typeRaw.slice(0, 10)}`;
        else type = typeRaw || "unknown";
      }
      const prevStyle = el.getAttribute("style"); const pos = cs.position;
      if (pos === "sticky" || pos === "fixed") el.style.setProperty("position", "relative", "important");
      const rect = el.getBoundingClientRect();
      let flowTop = rect.top + scrollY, bottom = rect.bottom;
      if (rect.height < 2 && cs.display !== "contents") {
        for (const ch of Array.from(el.children)) {
          const cs2 = getComputedStyle(ch);
          if (cs2.display === "none" || cs2.visibility === "hidden") continue;
          const r2 = ch.getBoundingClientRect();
          if (r2.width >= vw * 0.45 && r2.height >= 16 && r2.height <= vh * 0.25) { flowTop = Math.min(flowTop, r2.top + scrollY); bottom = Math.max(bottom, r2.bottom); }
        }
      }
      if (prevStyle === null) el.removeAttribute("style"); else el.setAttribute("style", prevStyle);
      flowTop = Math.round(flowTop * 10) / 10;
      const height = Math.round(Math.max(rect.height, bottom - (rect.top + scrollY)) * 10) / 10;
      const visible = cs.display !== "none" && cs.visibility !== "hidden" && height > 0;
      const stickyKids = Array.from(el.querySelectorAll("*")).slice(0, 120).filter((k) => getComputedStyle(k).position === "sticky").slice(0, 3).map((k) => ({ tag: k.tagName.toLowerCase(), cls: String(k.className).slice(0, 80), h: Math.round(k.getBoundingClientRect().height) }));
      const clone = el.cloneNode(true); clone.querySelectorAll("script, style, noscript, template").forEach((n) => n.remove());
      list.push({ index: index + 1, id, type, typeRaw, group, cls: cls.slice(0, 120), visible, position: pos, wrapperHeight: Math.round(rect.height * 10) / 10, flowTop, height, hasStickyInner: stickyKids.length > 0, stickyKids, isRunway: stickyKids.length > 0 && height > vh * 1.5, textSample: String(clone.textContent || "").replace(/\s+/g, " ").trim().slice(0, 320) });
    });
    return { viewport: { innerWidth, innerHeight, clientWidth: vw, scrollHeight: document.documentElement.scrollHeight }, total: list.length, visibleCount: list.filter((s) => s.visible && s.group !== "overlay").length, sections: list };
  });
  const headerProbe = { headerStateTop, headerStateDown, headerStateUp, pinnedHeader, revealedPinned, autoHideHeader };
  const out = { ...sections, viewportName: vpName, viewportCfg: vpCfg, gotoWarn, headerProbe, popups: popupLogGlobal.filter((p) => p.viewport === vpName), capturedAt: new Date().toISOString() };
  await fs.writeFile(`${ROOT}/sections.${vpName}.json`, JSON.stringify(out, null, 2), "utf8");
  console.log(vpName, "viewport:", JSON.stringify(sections.viewport), "pinnedHeader:", pinnedHeader, "revealedPinned:", revealedPinned, "autoHide:", autoHideHeader, "gotoWarn:", gotoWarn);
  console.log("  popups:", popupLogGlobal.filter((p) => p.viewport === vpName).map((p) => `${p.at}:${p.overlays ? p.overlays.length + (p.persistentBars && p.persistentBars.length ? "(persist " + p.persistentBars.length + ")" : "") + (p.suspectedHiddenOverlay ? " SUSPECTED_LOCK" : "") : (p.close ? "clicked=" + p.close.clicked + ",ageGate=" + p.close.ageGateConfirmed + ",force=" + p.close.forceClosed : "")}`).join(" | "));
  for (const s of sections.sections) console.log(`  ${String(s.index).padStart(2, "0")} | ${s.type} | ${s.group} | vis=${s.visible} | top=${s.flowTop} h=${s.height} | sticky=${s.stickyKids.length} runway=${s.isRunway} | ${s.textSample.slice(0, 58)}`);
}
await fs.writeFile(`${ROOT}/popups.json`, JSON.stringify({ timeline: popupLogGlobal, overlayGroupSections: await overlayGroupSummary(), capturedAt: new Date().toISOString() }, null, 2), "utf8");
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" })).catch(() => null);
await page.cdp("Emulation.clearDeviceMetricsOverride").catch(() => null);
console.log("inventory done");
```

**组类名位置与 headerProbe（实测修正）**：Lorenza 与 Helix 都是把 `shopify-section-group-header-group` / `-footer-group` / `-overlay-group` **直接加在 `.shopify-section` 自身**，不是包在祖先容器上——写后代选择器 `document.querySelector(".shopify-section-group-header-group .shopify-section")` 会返回空（Lorenza 实测导致 `pinnedHeader=0`）。一律这样取组内 section：
```js
const heads = Array.from(document.querySelectorAll(".shopify-section")).filter((x) => x.classList.contains("shopify-section-group-header-group"));
```
另外每视口清单请附带 `headerProbe`（见 §8.2 脚本）：记录 scroll 0 与 scroll 300（等 650ms）后的 header 组 section 的 `y/bottom/h/position/父级 position/父级 class`，并据 scroll 300 时 `y≈0 且 bottom < vh/2` 的 header 算出 `pinnedHeader`（Lorenza：外层 `<header class="header-container">` 被主题 JS 加 `is-sticky` 变 `position:fixed; top:-40px`，使 header section 视觉固定在顶部 64px，而 section 自身 computed position 仍是 absolute——只看 section 自身 position 会漏判）。

实测参考（Helix 桌面，供核对清单形态）：`.shopify-section` 共约 28 个，其中 `document` 约 20510px 高、可见正文 19 个（公告栏 `announcement_bar` + `header` + `slideshow` + `product_list` + `collections_with_tabs` + `product_tabs` + 自定义 `Featured in:` 媒体条 + `scroll_reading_text` + `scrolling_cards` + `products_with_banner` ×2 + 社区口碑自定义块 + 可持续跑马灯自定义块 + `banner_grid` + `showcase_carousel` + `scrolling_hotspots` + `product_showcase` + 倒计时横幅自定义块 + `shop_the_feed` + `footer`，以及 `header_mobile` / `menu_mobile` 等桌面 `h=0` 项和 overlay group 弹窗）。

### 7.3 每区块计算样式（按需提取，避免整页大对象）

对每个可见正文区块，在滚动到该区块时提取：

- 区块根：`backgroundColor`、`backgroundImage`、`color`、`fontFamily`、`paddingTop/Bottom/Left/Right`、`marginTop/Bottom`、`borderRadius`、`position`、`overflow`、`display`；
- 标题（`h1,h2,h3` 前 3 个）：文本、`fontFamily`、`fontSize`、`fontWeight`、`lineHeight`、`letterSpacing`、`textTransform`、`color`；
- 正文段落（`p` 前 2 个）：文本、`fontSize`、`lineHeight`、`color`、`fontWeight`；
- 按钮 / CTA（`a,button` 中可见且带背景或 `.btn`/`.button` 类的前 3 个）：文本、`backgroundColor`、`color`、`border`、`borderRadius`、`padding`、`fontSize`、`fontWeight`、高度；
- 图片（`img` 前 4 个可见）：`currentSrc`、`naturalWidth/naturalHeight`、`objectFit`、`aspectRatio`、`borderRadius`、父容器背景色（区分 `#f2f2f2` 灰底图块与白底图）；
- 徽章 / 胶囊（`[class*="badge"],[class*="pill"],[class*="tag"],[class*="label"]` 前 4 个可见）：文本、背景、文字色、圆角；
- 价格（`[class*="price"]` 前 3 个可见）：文本、`color`、`fontSize`；
- 伪元素：标题 / 区块根的 `::before` 与 `::after`（`content`、`backgroundColor`、`width/height`、`transform`、`borderRadius`）——荧光底线、装饰线通常画在伪元素上，只看元素本体颜色会漏；
- 链接清单（区块内 `a[href]` 去重前 15 个）：`text` + `href`（用于判断静态/动态数据与内页路由）。

完整参考实现见阶段 4 脚本中的 `collectSectionStyles()`。

---

## 8. 阶段 4：逐区块逐屏截图 + 看图验收（硬门禁）

### 8.1 截图规则

- 对每个 `visible: true && height > 0 && group !== "overlay"` 的区块，**桌面清单与手机清单都要执行**。
- 滚动定位：`y = flowTop - headerOffset`（`headerOffset` 为吸顶页头高度：若区块不是首屏/页头且页面顶部存在固定定位页头，取该页头当前高度，如 64/84px；首屏和锚定到顶部的区块用 0）。`window.scrollTo(0, y)` 后 `sleep(450)` 等图片/动画稳定。
- **短区块（`height <= innerHeight * 0.98`）**：一张视口截图即可，命名 `NN-<type>.png`（`NN` 用清单序号两位，如 `04-slideshow.png`）。
- **高区块（`height > innerHeight * 0.98`，非 runway）**：按 `step = Math.round(innerHeight * 0.78)` 从 `flowTop` 滚到 `flowTop + height - innerHeight`，每一步截一张，命名 `NN-<type>-part1.png`、`-part2.png`…（相邻两张有约 22% 重叠，防内容落在两屏缝隙被误判丢失）。
- **滚动叙事 / runway 区块（`isRunway: true`）**：在行程 `run = Math.max(1, height - innerHeight)` 的 `0 / 0.25 / 0.5 / 0.75 / 1.0` 处各截一张视口图，命名 `NN-<type>-p0.png` … `-p100.png`；每一帧同时记录此刻可见的卡片标题/当前激活项/文字点亮进度，写进 `interactions.json`。
- **每张截图前**：
  1. `preflight()` 检查弹窗/遮罩，有则按 6.2 关闭后重查；
  2. 检查目标区块内图片是否已加载（`img.complete && img.naturalWidth > 0`；未加载时滚到该图位置停 300ms 再试，最多 2 次，仍失败记录到 `notes`）；
  3. 记录实际 `scrollY` 与 `flowTop`，确认视口落点正确。
- **每张截图后**：立即用读图工具（Read）打开 PNG 查看（可把一轮 4–6 张图并行 Read），确认以下再置 `verified: true`：
  - 画面是目标区块，不是弹窗、页头、下一区块或空白；
  - 区块没有被弹窗/模糊遮罩/固定条盖住关键内容；
  - 图片已加载（非灰色占位、非破图）；
  - 文案完整、无截断错位、无半个字符被切；
  - 记录 `notes`：布局形态（如「左侧 5 个专辑行 + 右侧大图 + 右上 2 张色卡托盘」）、关键颜色（与样式 JSON 对照）、轮播/标签等状态。
- **验收门禁**：`sections.desktop.json` 和 `sections.mobile.json` 里所有 `visible && group !== "overlay"` 的区块，`shots.length > 0` 且 `verified === true`，否则不允许开始写组件。

### 8.2 逐区块截图 + 样式 + 看图脚本（round-03-capture.mjs，toolkit v4，2026-12-28 六主题冒烟修正）

脚本已收入 `references/reference-audit-toolkit/round-03-capture.mjs`（改 `<auditRoot>/capture-request.json` 的 `start/end` 分批；每批立即写回 `sections.<viewport>.json`）。v4：Node 侧渐进滚动；descendant-aware 页头探测（含 header 组直接子元素与 `data-island.site-header`、`main-header` 等自定义标签；下滑/上滑双测存 `revealedPinned`/`autoHideHeader`）；顶部区 `flowTop <= pinnedHeader + 140` 从 scroll 0 截；普通区块 `flowTop - pinnedHeader` 起算并按 `usable = vh - pinnedHeader` 分段；预检/关闭与 inventory v4 同款（自定义弹窗标签/年龄门/persistentBars/modal-opener 排除/按元素去重/clientWidth 视口相交）；`shotMeta` 记录实际 `scrollY`/PNG 尺寸/预检。完整脚本（与工具包一致）：

```js
// round-03-capture.mjs — 逐区块截图 + 计算样式 + 预检（参考审计工具包，2026-12-28 修正版）
// 用法：
//   1) 将 config.example.json 复制到 <auditRoot>/audit.config.json 并填写（auditRoot 绝对路径正斜杠）
//   2) 写 <auditRoot>/capture-request.json，例如：
//      { "viewport": "desktop", "url": "https://demo.myshopify.com/", "manifestFile": "sections.desktop.json", "shotSubdir": "desktop", "start": 1, "end": 999 }
//   3) 把下面 ROOT 改成 <auditRoot>；运行：
//      ego-browser nodejs -e "await import('file:///C:/.../reference-audit-toolkit/round-03-capture.mjs')"
// 本脚本已包含 Lorenza suede 采集复盘后的修正：Node 侧渐进滚动、实测 pinnedHeader（兼容 JS sticky 祖先容器）、
// 顶部 zone 单独处理、按可用高度分段、预检用 clientWidth + 真实弹窗条件、带连字符/时间戳 section 类型解析。
const ROOT = "C:/Users/<you>/ego/ref-audit/<theme>-<preset>"; // ★ 改成你的审计目录
const fs = await import("node:fs/promises");
const cfg = JSON.parse(await fs.readFile(`${ROOT}/audit.config.json`, "utf8"));
const req = JSON.parse(await fs.readFile(`${ROOT}/capture-request.json`, "utf8"));
const OUT = ROOT;
const VIEW = req.viewport;
const URL_ = req.url || `${cfg.demoOrigin}/`;
const manifestFile = req.manifestFile;
const shotSubdir = req.shotSubdir;
const START = req.start == null ? 1 : req.start;
const END = req.end == null ? 999 : req.end;
const vp = cfg.viewports?.[VIEW] || (VIEW === "mobile" ? { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await fs.mkdir(`${OUT}/shots/${shotSubdir}`, { recursive: true });
const manifest = JSON.parse(await fs.readFile(`${OUT}/${manifestFile}`, "utf8"));
const task = await useTaskSpace(cfg.spaceName);
const page = task.page("p1");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pngSize = (buf) => ({ w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) });

await page.cdp("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
let gotoWarn = "";
try { await page.goto(URL_); } catch (e) { gotoWarn = String(e).slice(0, 200); }
await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
await page.waitForFunction(() => document.fonts && document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);
await sleep(600);

// Node-side progressive scroll (avoids 15s in-page evaluate timeout & background timer throttling)
const scrollInfo = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, step: Math.max(320, Math.round(innerHeight * 0.8)) }));
{
  const maxY = Math.min(scrollInfo.h, 90000);
  for (let y = 0; y <= maxY; y += scrollInfo.step) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await sleep(130);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}
await sleep(400);

const measureHeads = () => page.evaluate(() => {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const heads = Array.from(document.querySelectorAll(".shopify-section")).filter((x) => x.classList.contains("shopify-section-group-header-group"));
  const rows = []; let pinned = 0;
  const consider = (el) => {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || r.width < vw * 0.35 || r.height < 16 || r.height > vh * 0.45) return;
    rows.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").replace(/\s+/g, " ").slice(0, 60), y: Math.round(r.y), bottom: Math.round(r.bottom), h: Math.round(r.height), pos: cs.position, top: cs.top });
    if (r.top >= -6 && r.top <= 8 && r.bottom > 20) pinned = Math.max(pinned, Math.round(r.bottom));
  };
  heads.forEach((h) => {
    consider(h);
    Array.from(h.children).forEach(consider);
    Array.from(h.querySelectorAll("header, [data-island], [class*='site-header'], [class*='header'], [class*='toolbar']")).slice(0, 24).forEach(consider);
  });
  const seen = new Set();
  const uniq = rows.filter((x) => { const k = x.tag + "|" + x.cls + "|" + x.y + "|" + x.h; if (seen.has(k)) return false; seen.add(k); return true; });
  return { pinned, rows: uniq.slice(0, 16) };
});
const headerStateTop = await measureHeads();
await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
await sleep(900);
const headerStateDown = await measureHeads();
await page.evaluate(() => window.scrollTo({ top: 250, behavior: "instant" }));
await sleep(800);
const headerStateUp = await measureHeads();
const pinnedHeader = headerStateDown.pinned || 0;
const revealedPinned = headerStateUp.pinned || 0;
const autoHideHeader = revealedPinned > pinnedHeader + 10;
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await sleep(350);
console.log("headerProbe:", JSON.stringify({ pinnedHeader, revealedPinned, autoHideHeader, downRows: headerStateDown.rows.slice(0, 4), upRows: headerStateUp.rows.slice(0, 4) }));

async function preflightState(idx) {
  return page.evaluate((sectionIndex) => {
    const vw = document.documentElement.clientWidth;
    const vh = innerHeight;
    const rectInfo = (el) => {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity || "1") <= 0.05) return null;
      if (el.closest('[aria-hidden="true"]')) return null;
      const ix = Math.min(r.right, vw) - Math.max(r.left, 0);
      const iy = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (ix < 8 || iy < 8) return null;
      return { cs, r, ix, iy, areaRatio: (ix * iy) / (vw * vh) };
    };
    const overlays = []; const seen = new Set(); const persistentBars = [];
    document.querySelectorAll("dialog[open]").forEach((d) => { seen.add(d); const i = rectInfo(d); if (i) overlays.push({ kind: "dialog", cls: String(d.className).slice(0, 70), area: +i.areaRatio.toFixed(2) }); });
    document.querySelectorAll("modal-box, quick-add-modal, custom-popup, modal-dialog").forEach((el) => {
      if (seen.has(el) || /hide-popup|hidden/.test(String(el.className || ""))) return;
      const i = rectInfo(el); if (!i) return;
      if (i.cs.position !== "fixed" && i.cs.position !== "absolute") return;
      if (i.areaRatio < 0.18 && i.r.height < vh * 0.5) return;
      seen.add(el); overlays.push({ kind: "modal-tag", tag: el.tagName.toLowerCase(), cls: String(el.className).slice(0, 70), area: +i.areaRatio.toFixed(2) });
    });
    document.querySelectorAll(".shopify-section").forEach((s) => {
      const cls = String(s.className || "");
      if (!/shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls) || /shopify-section-group-(header-group|footer-group)/.test(cls)) return;
      if (getComputedStyle(s).display === "contents") {
        Array.from(s.querySelectorAll("*")).slice(0, 60).forEach((ch) => { if (seen.has(ch)) return; const i = rectInfo(ch); if (i && i.cs.position === "fixed" && ch.children.length > 0 && (i.areaRatio >= 0.18 || i.r.height >= vh * 0.5)) { seen.add(ch); overlays.push({ kind: "layer-child", tag: ch.tagName.toLowerCase(), cls: String(ch.className).slice(0, 70), area: +i.areaRatio.toFixed(2) }); } });
        return;
      }
      const i = rectInfo(s); if (!i || i.r.height < 24 || s.children.length === 0) return;
      if (/bottom[_-]?nav|navbar|bottom[_-]?bar|toolbar|sticky[_-]?(bar|atc|add|cart)|mobile[_-]?nav|announcement/i.test(s.id + " " + cls) && i.r.height <= 140) { persistentBars.push({ id: s.id, h: Math.round(i.r.height) }); return; }
      if (i.areaRatio >= 0.15 || i.r.height >= vh * 0.5) overlays.push({ kind: "overlay-section", id: s.id.slice(-24), area: +i.areaRatio.toFixed(2) });
      else persistentBars.push({ id: s.id, h: Math.round(i.r.height) });
    });
    document.querySelectorAll("[role='dialog'], [class*='modal'], [class*='popup'], [id*='popup'], dialog-component").forEach((d) => {
      if (seen.has(d) || d.closest("dialog[open]")) return;
      const tag = d.tagName.toLowerCase(); const cls = String(d.className || "");
      if (tag === "dialog-component" && !d.open && !d.hasAttribute("open") && !d.querySelector("dialog[open]")) return;
      if (/modal-opener|modal-trigger|modal-button|modal-link|modal-toggle|popup-link|popup-trigger|popup-button|quick-add-modal__|popup-title|popup-text|popup__inner|popup--inner|rt-cart-popup|modal-heading|modal-close/i.test(tag + " " + cls)) return;
      if (d.children.length === 0) return;
      const i = rectInfo(d); if (!i) return;
      if (i.cs.position !== "fixed") return;
      if (i.areaRatio < 0.18 && i.r.height < vh * 0.5) return;
      seen.add(d); overlays.push({ kind: "modal-like", tag, cls: cls.slice(0, 70), area: +i.areaRatio.toFixed(2) });
    });
    const bodyCs = getComputedStyle(document.body);
    const locked = bodyCs.overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden" || bodyCs.position === "fixed";
    const secs = Array.from(document.querySelectorAll(".shopify-section"));
    const target = secs[sectionIndex - 1];
    const cx = Math.round(vw / 2), cy = Math.round(vh / 2);
    const center = document.elementFromPoint(cx, cy);
    const centerInTarget = Boolean(target && center && (target === center || target.contains(center)));
    let imgsBad = 0, imgsTotal = 0;
    if (target) target.querySelectorAll("img").forEach((im) => {
      const r = im.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100 || r.width < 8) return;
      imgsTotal++;
      if (im.getAttribute("src") && !(im.complete && im.naturalWidth > 0)) imgsBad++;
    });
    return { overlays, locked, centerInTarget, centerTag: center ? center.tagName.toLowerCase() + "." + String(center.className).slice(0, 48) : null, imgsBad, imgsTotal, scrollY: Math.round(scrollY), clientW: vw };
  }, idx);
}

async function closeOverlays() {
  const res = await page.evaluate(() => {
    const rxClose = /close|dismiss|×|关闭|pay full price|no thanks|no, thanks|maybe later|not now|decline|later|skip|btn-close|modal-close|quick-add__close|drawer-menu__close/i;
    const rxAge = /age verification|verify (your )?age|over the age|over 18|over 21|are you (over )?(18|21)|must be (18|21)/i;
    const rxConfirm = /enter|yes|i am|i'm over|confirm|agree|continue/i;
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.right > 2 && r.left < vw - 2 && r.bottom > 2 && r.top < vh - 2 && r.width > 10 && r.height > 10 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05 && cs.pointerEvents !== "none" && !el.closest('[aria-hidden="true"]'); };
    const roots = new Set();
    document.querySelectorAll("dialog[open]").forEach((d) => roots.add(d));
    document.querySelectorAll("modal-box, quick-add-modal, custom-popup, modal-dialog").forEach((el) => { if (!/hide-popup/.test(String(el.className || "")) && vis(el)) roots.add(el); });
    document.querySelectorAll(".shopify-section").forEach((s) => {
      const cls = String(s.className || "");
      if (!/shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls) || /shopify-section-group-(header-group|footer-group)/.test(cls)) return;
      if (getComputedStyle(s).display === "contents") { s.querySelectorAll("*").forEach((ch) => { if (vis(ch) && getComputedStyle(ch).position === "fixed" && ch.children.length > 0) roots.add(ch); }); return; }
      if (!vis(s)) return;
      const r = s.getBoundingClientRect();
      if (r.height >= vh * 0.5 || (r.width * r.height) / (vw * vh) >= 0.15) roots.add(s);
    });
    document.querySelectorAll("[role='dialog'], [class*='modal'], [class*='popup'], [id*='popup'], dialog-component").forEach((d) => {
      const tag = d.tagName.toLowerCase(); const cls = String(d.className || "");
      if (d.closest("dialog[open]")) return;
      if (/modal-opener|modal-trigger|modal-button|modal-link|modal-toggle|popup-link|popup-trigger|popup-button|quick-add-modal__|popup-title|popup-text|popup__inner|popup--inner|rt-cart-popup|modal-heading|modal-close/i.test(tag + " " + cls)) return;
      if (!vis(d) || d.children.length === 0) return;
      const r = d.getBoundingClientRect(); const cs = getComputedStyle(d);
      if (cs.position === "fixed" && ((r.width * r.height) / (vw * vh) >= 0.18 || r.height >= vh * 0.5)) roots.add(d);
    });
    const clickable = (root) => Array.from(root.querySelectorAll("button, a, [role='button'], input[type='submit'], input[type='button']")).filter(vis);
    const desc = (b) => ({ tag: b.tagName.toLowerCase(), cls: String(b.className || "").slice(0, 50), text: (b.innerText || b.value || "").trim().slice(0, 30), aria: b.getAttribute("aria-label") });
    let clicked = 0, ageGateConfirmed = false, forceClosed = 0; const details = [];
    for (const root of roots) {
      const btns = clickable(root);
      let b = btns.find((x) => rxClose.test(String(x.className || "") + " " + (x.getAttribute("aria-label") || "") + " " + (x.innerText || "") + " " + (x.value || "")));
      if (!b && rxAge.test((root.innerText || "") + " " + String(root.className || ""))) {
        b = btns.find((x) => rxConfirm.test((x.innerText || x.value || "").trim()));
        if (b) ageGateConfirmed = true;
      }
      if (b) { details.push(desc(b)); b.click(); clicked++; }
    }
    for (const root of roots) {
      const dlg = root.tagName.toLowerCase() === "dialog" ? root : root.querySelector("dialog[open]");
      if (dlg && dlg.open && typeof dlg.close === "function") { try { dlg.close(); forceClosed++; } catch (e) {} }
    }
    return { clicked, ageGateConfirmed, forceClosed, details };
  });
  await sleep(450);
  await page.keyboard.press("Escape").catch(() => null);
  await sleep(350);
  return res;
}

async function collectStyles(idx) {
  return page.evaluate((sectionIndex) => {
    const el = Array.from(document.querySelectorAll(".shopify-section"))[sectionIndex - 1];
    if (!el) return null;
    const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
    const shown = (n) => { const r = n.getBoundingClientRect(); const cs = getComputedStyle(n); return r.width > 4 && r.height > 4 && cs.display !== "none" && cs.visibility !== "hidden"; };
    const pick = (n, props) => { const cs = getComputedStyle(n); const out = {}; for (const p of props) out[p] = cs[p]; return out; };
    const rectOf = (n) => { const r = n.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
    const rootCs = getComputedStyle(el);
    const root = pick(el, ["backgroundColor", "backgroundImage", "color", "fontFamily", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "position", "overflow"]);
    const firstChild = el.querySelector(":scope > div, :scope > section, :scope > .shopify-section__inner");
    if (firstChild && shown(firstChild)) root.innerBg = getComputedStyle(firstChild).backgroundColor;
    const headings = Array.from(el.querySelectorAll("h1,h2,h3")).filter(shown).slice(0, 4).map((n) => ({ tag: n.tagName.toLowerCase(), text: clean(n.textContent).slice(0, 140), ...pick(n, ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "textTransform", "color"]) }));
    const paras = Array.from(el.querySelectorAll("p")).filter(shown).slice(0, 3).map((n) => ({ text: clean(n.textContent).slice(0, 180), ...pick(n, ["fontFamily", "fontSize", "lineHeight", "fontWeight", "color"]) }));
    const buttons = Array.from(el.querySelectorAll("a,button")).filter(shown).filter((n) => {
      const cs = getComputedStyle(n); const cls = String(n.className || "");
      return /btn|button|link|cta/i.test(cls) || cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.borderTopWidth !== "0px";
    }).slice(0, 4).map((n) => ({ text: clean(n.textContent).slice(0, 40), ...rectOf(n), ...pick(n, ["backgroundColor", "color", "borderRadius", "fontSize", "fontWeight", "paddingTop", "paddingLeft", "borderTopWidth", "borderTopColor", "textTransform", "letterSpacing"]) }));
    const images = Array.from(el.querySelectorAll("img")).filter(shown).slice(0, 6).map((n) => ({ src: String(n.currentSrc || n.src || "").slice(0, 150), naturalWidth: n.naturalWidth, naturalHeight: n.naturalHeight, loaded: n.complete && n.naturalWidth > 0, ...rectOf(n), ...pick(n, ["objectFit", "objectPosition"]), parentBg: n.parentElement ? getComputedStyle(n.parentElement).backgroundColor : "" }));
    const badges = Array.from(el.querySelectorAll("[class*='badge'],[class*='pill'],[class*='tag'],[class*='label']")).filter(shown).slice(0, 5).map((n) => ({ text: clean(n.textContent).slice(0, 30), ...pick(n, ["backgroundColor", "color", "borderRadius", "fontSize", "textTransform", "letterSpacing"]) }));
    const prices = Array.from(el.querySelectorAll("[class*='price']")).filter(shown).slice(0, 4).map((n) => ({ text: clean(n.textContent).slice(0, 40), ...pick(n, ["color", "fontSize", "fontWeight"]) }));
    const pseudo = (n) => {
      if (!n) return null;
      const info = (cs) => cs && cs.content && cs.content !== "none" && cs.content !== "normal" ? { content: cs.content, width: cs.width, height: cs.height, backgroundColor: cs.backgroundColor, borderTopColor: cs.borderTopColor, borderRadius: cs.borderRadius } : null;
      return { before: info(getComputedStyle(n, "::before")), after: info(getComputedStyle(n, "::after")) };
    };
    const firstHeading = Array.from(el.querySelectorAll("h1,h2,h3")).find(shown) || null;
    const links = Array.from(new Set(Array.from(el.querySelectorAll("a[href]")).slice(0, 50).map((a) => clean(a.textContent).slice(0, 30) + " -> " + a.getAttribute("href")))).slice(0, 20);
    const dataComp = el.querySelector("[data-component]");
    return { root, dataComponent: dataComp ? dataComp.getAttribute("data-component") : "", pseudo: { section: pseudo(el), heading: pseudo(firstHeading) }, headings, paragraphs: paras.slice(0, 2), buttons, images, badges, prices, links };
  }, idx);
}

const vh = vp.height;
const results = [];
for (const sec of manifest.sections) {
  if (sec.index < START || sec.index > END) continue;
  if (!sec.visible || sec.height <= 0 || sec.group === "overlay") continue;
  const typeRaw = sec.type;
  const typeSlug = /^\d/.test(typeRaw) ? `custom-${String(typeRaw).slice(0, 10)}` : typeRaw.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const slug = `${String(sec.index).padStart(2, "0")}-${typeSlug}`;
  const isTopZone = sec.group === "header" || sec.flowTop <= pinnedHeader + 140;
  const planned = [];
  if (sec.isRunway) {
    const run = Math.max(1, sec.height - vh);
    for (const p of [0, 0.25, 0.5, 0.75, 1]) planned.push({ y: Math.max(0, Math.round(sec.flowTop + run * p)), suffix: `-p${Math.round(p * 100)}` });
  } else if (isTopZone) {
    if (sec.flowTop + sec.height <= vh + 16) planned.push({ y: 0, suffix: "" });
    else {
      const step = Math.round(vh * 0.78);
      const maxY = Math.max(0, Math.round(sec.flowTop + sec.height - vh));
      let part = 1;
      planned.push({ y: 0, suffix: `-part${part++}` });
      let y = 0;
      while (y < maxY) { y = Math.min(maxY, y + step); planned.push({ y, suffix: `-part${part++}` }); }
    }
  } else {
    const usable = vh - pinnedHeader;
    const startY = Math.max(0, Math.round(sec.flowTop - pinnedHeader));
    if (sec.height <= usable + 16) planned.push({ y: startY, suffix: "" });
    else {
      const step = Math.round(usable * 0.78);
      const maxY = Math.max(startY, Math.round(sec.flowTop + sec.height - vh));
      let part = 1;
      planned.push({ y: startY, suffix: `-part${part++}` });
      let y = startY;
      while (y < maxY) { y = Math.min(maxY, y + step); planned.push({ y, suffix: `-part${part++}` }); }
    }
  }
  const shots = [];
  const shotMeta = [];
  try {
    for (const plan of planned) {
      await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), plan.y);
      await sleep(480);
      for (let attempt = 0; attempt < 3; attempt++) {
        const bad = await page.evaluate((i) => {
          const el = Array.from(document.querySelectorAll(".shopify-section"))[i - 1];
          if (!el) return 0;
          return Array.from(el.querySelectorAll("img")).filter((im) => { const r = im.getBoundingClientRect(); return r.bottom > -50 && r.top < innerHeight + 50 && r.width > 8 && im.getAttribute("src") && !(im.complete && im.naturalWidth > 0); }).length;
        }, sec.index);
        if (!bad) break;
        await sleep(600);
      }
      let pf = await preflightState(sec.index);
      if (pf.overlays.length > 0) { await closeOverlays(); await sleep(350); pf = await preflightState(sec.index); }
      const file = `${OUT}/shots/${shotSubdir}/${slug}${plan.suffix}.png`;
      await page.screenshot({ path: file });
      const buf = await fs.readFile(file);
      shots.push(file);
      shotMeta.push({ file, docY: plan.y, png: pngSize(buf), isTopZone, pinnedHeader, preflight: { overlays: pf.overlays.length, overlayDetail: pf.overlays, locked: pf.locked, centerInTarget: pf.centerInTarget, imgsBad: pf.imgsBad, imgsTotal: pf.imgsTotal, scrollY: pf.scrollY, clientW: pf.clientW } });
    }
    const styles = await collectStyles(sec.index);
    Object.assign(sec, { slug, typeRaw, shots, shotMeta, styles, verified: false, notes: "" });
    console.log("captured", sec.index, typeSlug, "shots:", planned.length, "ys:", planned.map((p) => p.y).join(","), "ov:", shotMeta.map((m) => m.preflight.overlays).join("/"), "center:", shotMeta.map((m) => m.preflight.centerInTarget ? "Y" : "N").join("/"));
    results.push({ index: sec.index, ok: true });
  } catch (e) {
    Object.assign(sec, { slug, typeRaw, shots, shotMeta, error: String(e).slice(0, 240) });
    console.log("ERROR", sec.index, typeSlug, String(e).slice(0, 200));
    results.push({ index: sec.index, ok: false });
  }
  await fs.writeFile(`${OUT}/${manifestFile}`, JSON.stringify(manifest, null, 2), "utf8");
}
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
// save header state info into manifest
manifest.headerProbe = { headerStateTop, headerStateDown, headerStateUp, pinnedHeader, revealedPinned, autoHideHeader };
await fs.writeFile(`${OUT}/${manifestFile}`, JSON.stringify(manifest, null, 2), "utf8");
await page.cdp("Emulation.clearDeviceMetricsOverride").catch(() => null);
console.log("DONE", JSON.stringify(results));
```

**看图验收**：跑完一轮后，用 Read 工具打开刚刚生成的 5–8 张 PNG，逐张核对 8.1 的检查项，再把对应区块的 `verified: true` 与 `notes` 写回 `sections.<viewport>.json`（用一小段 Python/Node 脚本或 Read+Edit 更新均可）。**未经看图不得置 `verified: true`。**

### 8.3 滚动落点、分段与粘性页头规则（Lorenza 实测总结）

1. **先探测再决定落点**：top 区（`group === "header"` 或 `flowTop <= pinnedHeader + 40`，包括公告条、页头、透明叠在 hero 上的首屏主图）在 `scrollY = 0` 截图，保留透明页头叠图的真实顶部状态；其余区块滚动到 `flowTop - pinnedHeader`，让区块顶正好落在粘性页头下方。
2. **分段用「可用高度」**：可用高度 `usable = vh - pinnedHeader`；`height <= usable + 16` 单张，否则按 `step = round(usable * 0.78)` 从 startY 到 `maxY = max(startY, round(flowTop + height - vh))` 截 `-part1..N`（不得用 `vh` 代替 `usable`，否则每张图顶部 64px 被粘性页头盖住、底部 64px 丢失）。
3. **首屏/页头/公告条都需单独记录「滚动后状态」**：Lorenza 首页滚动 0 时是 40px 公告条 + 65px 透明页头叠 hero；scroll≥1px 后主题给外层 `.header-container` 加 `is-sticky`（`position: fixed; top: -40px`），公告条滚出、页头变白底深字 64px 固定条（`shots/states/desktop-header-sticky.png`）。内页则从顶部起就是白底固定页头（P0 实测 pinned=65）。请把滚动后的页头状态图存 `shots/states/` 并写入 `interactions.json`。
4. **高区块多段控制**：商品详情桌面主区可能极高（Lorenza `04-main` h≈3389：左竖排 5 张大图 + 右栏 sticky 信息列），collection 手机端单列商品网格也常达 4000px+（7 段）；这是正常的，但会显著增加截图数量与看图成本——见 §8.4 内页分层与记录要求。

### 8.4 内页分层采集（P0 / P1）与截图预算

整站逐页 × 双端 × 逐区块全量截图会轻易产生 50–100+ 张图（Lorenza：3 个核心交易页 + 7 个辅助页/404 × 双端 = 20 份页面清单、55 张内页截图）。按以下两层执行，并在交付说明里写清层级别与覆盖范围：

- **P0 核心交易页（双端全量逐区块）**：全部商品 `/collections/all`、代表专辑 `/collections/<handle>`（1–2 个）、代表商品 `/products/<handle>`（2–3 个：普通款/多规格折扣款）、购物车页与购物车抽屉、搜索页/搜索层、登录注册。每页：完整区块清单 + 每块双端截图（高块按可用高度分段）+ 关键交互态（筛选/排序/尺寸选择/图库切换/手风琴/加购后抽屉）。
- **P1 内容与辅助页（双端首屏 + 区块清单 + 关键内容区）**：博客列表/文章详情（若存在）、`/pages/about`、`/pages/contact`、政策页、404 探测页。每页至少存双端 `00-top.png`（顶部页头+首屏内容）与完整 section 清单；若用户要求整站级像素还原，升级到与 P0 同标准。
- **特别检查项**：
  - 商品详情页价格可能按视口/市场会话显示不同舍入（Lorenza 桌面 `$355.63 / $337.85`，手机 `$355.55 / $337.77`）——记录两端实际值，实现时用 ShopCC `formatMoney` 真实价格数据，不硬编码演示价；
  - 手机端商品网格列数按实店证据（Lorenza 专辑页手机为**单列大卡**，与 §6.3 通用「默认 2 列」不同 → 显式参考覆盖，参数 `columns` 需可调并在交付说明注明）；
  - 内页页头通常是白底完整版（不是首页透明叠图版）——对照 §11.4 两版页头；
  - 参考店内页底部区域若出现 hero 或其它页面内容重叠，先确认是 sticky 页头/最大滚动钳制造成的取景范围，再把 `notes` 写明；
  - 404 用一个不存在的路径探测（如 `/pages/__audit_404_probe__`），记录最终 title 与模板区块，不要写进交付链接。

---

## 9. 阶段 5：交互态与动态状态采集

静态截图只能证明「长什么样」，不能证明「怎么动、点了以后发生什么」。以下状态至少各采一张存到 `shots/states/`，并写入 `interactions.json`：

| 交互类别 | 要采集的状态（桌面 + 手机） | 判定/记录要点 |
|---|---|---|
| 页头两态 | 滚动 0（首页透明叠主图 / 内页白底）→ 滚动超过阈值（如 60–120px）后的白底收起态；手机端收起高度 | 记录顶部高度（如 84px）与收起高度（如 64px）、背景色、字色变化、过渡时长（如 260ms）、`is-solid` 类切换；手机菜单抽屉展开态（汉堡按钮 → 抽屉 + 分组折叠） |
| 搜索 / 购物袋 / 币种 | 搜索弹层或结果页；购物袋抽屉空态 + 加购后非空态；币种下拉展开 | 记录抽屉宽度/圆角/遮罩、勾选结算、优惠码试算、空态推荐链接、加购后行项目结构 |
| 轮播类 | 主图第 1 张 / 第 2 张（文案、图片、序号指示器当前项）；商品轮播左右箭头滚一屏 | 记录是否自动播放、间隔、指示器样式（Helix 主图为数字序号而非圆点） |
| 商品卡片 | 默认态；hover 态（图片微缩放、白色胶囊快捷按钮浮现、第二张 hover 图切换）；色卡缩略图点击切换主图；折扣徽章/紫色标签/划线价 | 桌面 hover 用 `page.hover(selector)` 或 `page.mouse.move(x, y)`，不要用 JS `dispatchEvent` 代替 `:hover`；手机端看 `(hover: none)` 下快捷按钮如何出现 |
| 快速加购 / SKU 弹窗 | 点击卡片 `Choose options` 打开弹窗；选中不同规格时价格/图片/库存变化；售罄/低库存提示 | 记录弹窗结构（弹窗标题、规格组、数量、加购/立即购买/详情文案）、选项选择器是按钮还是下拉 |
| 页签 / 精选专辑 | 点击页签（如 `Best sellers` / `Top picks` / `On sale`）后内容与进度线；精选专辑左侧行 hover / 点击后右侧大图 + 色卡托盘变化 | 用 `page.hover` 测 hover，再测点击锁定；记录图片切换与托盘缩略图来源（接口商品 `images`） |
| 热点（hotspots） | 点击不同编号圆点后激活说明卡/热点高亮；桌面 hover 与手机点击差异 | 手机端按用户偏好「圆点在上、文字卡在下，默认显示第 1 个，点圆点切换并高亮，再点当前圆点不收起」 |
| 测验 / 倒计时 / 订阅 | 倒计时横幅的秒数在变化（间隔 1s 读两次确认）；`Get started` 打开测验弹窗第 1 步（只观察，不提交）；订阅表单校验/聚焦态 | 记录测验步骤数（点下一步看结构即可，不要提交个人数据）；弹窗关闭方式与关闭后页面恢复 |
| 展开收起 / 更多 | 社区口碑 `Show more` / `Show less`；FAQ 展开/收起；移动筛选抽屉 | 记录初始显示数量、按钮文案、过渡方式 |
| 悬停暂停类 | 媒体条跑马灯（`Featured in:`）、可持续短语跑马灯 hover 是否暂停 | 记录动画是 CSS `translateX` 还是滚动文字 |

**交互测试顺序**：先桌面后手机；每测完一个交互恢复原状态（关弹窗、收起抽屉、滚回原位），再做下一个。对打开弹窗/抽屉的操作，关闭后必须再次核对 `body` 滚动锁已解除。

`interactions.json` 记录结构（数组元素示例）：

```json
{
  "sectionIndex": 15,
  "sectionType": "showcase_carousel",
  "viewport": "desktop",
  "state": "carousel-slide-2",
  "trigger": "click [data-carousel-next]",
  "screenshot": "shots/states/16-showcase-slide-2.png",
  "observations": "点击右箭头后中心贴图切换为 Loop core，底部圆点高亮移动；切换约 0.3s；活动圆点颜色 #131313"
}
```

---

## 10. 阶段 6：内页与完整路由采集（不止首页）

### 10.1 从真实页面收集路由

在首页和已打开页面里收集所有内页链接（导航、页脚、区块按钮、政策链接、购物车/搜索/账户入口）：

```js
// round-05-collect-routes.mjs（在实店首页执行，收集站内路由并去重）
const outDir = "C:/Users/user/ego/ref-audit/helix-helix";
const fs = await import("node:fs/promises");
const task = await useTaskSpace("ref-audit-helix-helix");
const page = task.page("p1");
const links = await page.evaluate(() => {
  const origin = location.origin;
  const seen = new Set();
  const rows = [];
  for (const a of Array.from(document.querySelectorAll("a[href]"))) {
    const raw = a.getAttribute("href") || "";
    let url;
    try { url = new URL(raw, location.href); } catch { continue; }
    if (url.origin !== origin) continue;
    if (/\/(cdn|products\/[^/]+\.(?:js|json)|cart\/add|account\/logout)/.test(url.pathname)) continue;
    const key = url.pathname + url.search;
    if (seen.has(key)) continue;
    seen.add(key);
    rows.push({ href: key, text: (a.textContent || "").replace(/\s+/g, " ").trim().slice(0, 60), where: a.closest(".shopify-section")?.id || "" });
  }
  return rows;
});
await fs.writeFile(`${outDir}/routes.json`, JSON.stringify(links, null, 2), "utf8");
const summary = links.reduce((acc, r) => {
  const key = r.href.split("?")[0].split("/").slice(0, 3).join("/") || "/";
  acc[key] = (acc[key] || 0) + 1;
  return acc;
}, {});
console.log("route groups:", JSON.stringify(summary, null, 2));
```

### 10.2 必须覆盖的页面类型与检查点

| 页面类型 | 采集内容 |
|---|---|
| 首页 `/` | 全部正文区块（阶段 4 清单，含滚动叙事多帧）+ 所有交互态 |
| 全部商品 `/collections/all` | 顶部公告/页头（内页白底版）、标题区、筛选（展开态/已选态）、排序、商品网格列数、分页或加载更多、移动端筛选抽屉、空结果态（若可构造） |
| 专辑列表 `/collections` | 专辑网格列数、封面比例、标题/副标题/数量（按实店实际是否显示）、空态 |
| 专辑详情 `/collections/<handle>`（1–2 个） | 专辑头部（标题/描述/封面/数量）、筛选排序、商品网格、分页、无商品态不要求 |
| 商品详情 `/products/<handle>`（2–3 个：普通款、多规格/多色款、折扣或低库存款） | 图库（桌面缩略图列/手机轮播）、标题、副标题/评分、现价/划线价/折扣标签、规格选择器（按钮/色卡/尺寸）、数量、库存/低库存提示、加购/立即购买/更多支付按钮、吸底购买栏（手机滚动后）、手风琴说明、物流信任条、相关推荐、评价区入口（ShopCC 评价组件是独立组件，按 §6.9 看实店样式） |
| 搜索 `/search` 与搜索弹层 | 空态、输入中、结果态（商品/文章/页面分组，若有）；移动端搜索全屏层 |
| 购物车 | 页头购物袋抽屉（空态/非空态）；`/cart` 页面（若主题提供）行项目、数量增减、优惠码、备注、升级销售/推荐 |
| 登录 / 注册 `/account/login` | 登录/注册切换、找回密码入口、输入框、按钮、错误提示样式（不要真的注册账号） |
| 个人中心 `/account` | 若参考站需登录才能进，记录登录墙即可，实际字段与交互按 ShopCC `component-account.md` 契约实现，不臆造 Shopify 专有交互 |
| 订单详情 / 支付结果 | Shopify 结账流程无法在参考站直接复现，按 ShopCC `component-account.md` / `component-payment.md` 契约实现；只参考已能看到的订单/账户页面视觉语言（字体、配色、按钮、卡片圆角） |
| 博客 / 文章 `/blogs/...`、`/articles/...` | 当导航或页脚有入口时采集：列表网格/分页/侧栏、文章头部元信息、正文排版（字号/行距/引用/图片/列表）、评论或分享区（若有） |
| 其他页面（`/pages/...`、测验页如 `Shoe quiz`） | 按导航/页脚实际表采集；测验页记录题目步骤结构（单选/复选/输入、进度、下一步/上一步/结果页） |
| 404 | 访问一个不存在的路径（如 `/pages/__audit_404_probe__`）记录 404 模板：文案、按钮、推荐区块；采集后不要把该 URL 写入交付链接 |

### 10.3 内页记录格式

每个内页桌面/手机各存一份 `pages/<pageKey>.<viewport>.json`，字段与首页 `sections.<viewport>.json` 一致（`viewport`, `url`, `sections: [{index, type, visible, height, flowTop, shots, styles, verified, notes}]`），截图放 `shots/pages/<pageKey>-<viewport>/NN-<slug>.png`。内页同样遵循阶段 3–4 的预滚懒加载、弹窗预检、看图验收规则。

**注意**：内页也必须有「页头版本」判断——首页页头透明叠在首屏，而内页通常是白底完整页头；两版都要截图并记录差异。Helix 内页还包括各自不同的顶部（专辑 banner、商品图库、列表标题等），都要逐屏采。

---

## 11. 阶段 7：从证据到 ShopCC 组件的映射与装配

### 11.1 先产出一张「区域 → 组件」映射表，再写代码

每行必须能对应到具体的截图和区块 id，禁止凭空命名组件：

| 字段 | 说明 |
|---|---|
| `order` | 首页/内页区块顺序（含公告、页头、页脚） |
| `shopifySectionId` / `type` | 证据来源（`sections.desktop.json` 的 `id`/`type`） |
| `desktopShots` / `mobileShots` | 对应的截图文件 |
| `visualSummary` | 从截图看到的内容与布局（不是猜测） |
| `interactions` | 已观察的交互态与 `interactions.json` 索引 |
| `dataSource` | `sdk`（列出接口与字段）还是 `static`（列出 `items` 字段与默认图）或混合 |
| `componentKey` / `componentName` | ShopCC 组件标识（产品化中文名 + 英文名 per §6.0 规则 10） |
| `category` / `pageType` / `functions` | 按 `component.schema.json` 枚举 |
| `instanceParams` | 本位置与组件默认值不同的实例参数（多实例时分别列出） |
| `adaptationNotes` | 实店行为 → ShopCC 能力映射、缺少的接口与替代方案、交互降级说明 |

### 11.2 数据来源划分

- **走 SDK 接口（真实店铺数据）**：
  - 公告 / 导航 / 页脚栏目：`menuNavigationId` + `sdk.navigationData.get({ id }, { signal })`；
  - 商品列表/趋势/精选/相关推荐：专辑用 `collectionRouteName`（`getCollectionRoutes`）→ `sdk.product.listPage` / `sdk.product.page` / `sdk.collection.detail({ routeName })` 等（按组件契约与 `availableTags` 选接口）；
  - 单商品橱窗：`productRouteName`（`product-picker`）→ `sdk.product.detail({ routeName }, { signal })`；
  - 订阅：`sdk.newsletter.subscribe({ email }, { signal })`；
  - 购物袋：`sdk.cart.*`（抽屉勾选、优惠码试算 `sdk.discount.apply`、快照重读）；
  - 评价：真实评价组件走 `sdk.review.*` / `sdk.review.v2.*`（§6.9），只有服务端校验过的购买评价才显示「已购买 / Verified」。
- **走商家可编辑静态数组/图片字段（参考站自定义展示模块）**：媒体字标（`Featured in:`）、品牌宣言、卖点卡片、场景卡、新色贴图、社区口碑瀑布流贴图、社媒墙图片、倒计时横幅文案、跑马灯短语等。按用户要求「接口没有的，我自己上传图片都可以」，这些模块同样必须做成后台可配的完整组件（`items` 对象数组、图片字段、文案、颜色、宽度间距），不能以「接口没提供」跳过。
- **诚实标注**：社区口碑卡片（名称/引用/评分）是商家自填 UGC 展示数组，不是服务端评价；不要伪造「Verified」徽章（`社区口碑` 用「精选精选徽章」等普通文案即可）；需要真实评分/评价时用 `sdk.review.*`。

### 11.3 多实例复用与单文件组件

- 同一结构在页面出现多次（如 Helix 的 `products_with_banner` 出现两次：Men's new arrivals 与 Women's new arrivals，仅 `imagePosition` / 文案 / 图片不同）→ **只做一个组件**（STRIDE 的 `图文商品`），在装配页里用两个实例配置不同参数（第二个 `imagePosition: "right"`），不要复制两份几乎一样的组件。
- 这类「镜像布局」参数要显式声明：`imagePosition`（`left` / `right`，中文选项「左侧」「右侧」）、`displayMode`、`columns` 等。
- 组件 `defaultParams` / 字段 `default` 保持**通用干净默认**；页面/实例特有的值（如第二个实例的 `imagePosition:"right"`、具体 `collectionRouteName`、本地图片地址）写在页面装配或实例参数里。不要把某个店铺的品牌名（如线上 STRIDE 里的 `SoleDuo`）、参考站商品 routeName（如 `best-sellers`）、预览占位菜单 ID（`mock-nav-header`）写成通用默认值（详见 §13.6）。

### 11.4 双版本页头（必须）

1. **首页版**：初始透明、白字白图标叠在主图上（`overlap` 衔接悬浮页头，主图在页头下方延伸）；滚动超过阈值后变为白底深色字、高度从常规（如 84px）收到紧凑（如 64px），带底部细线/浅阴影，滚回顶部恢复透明。手机端同理（如 64px → 56px）。
2. **内页版**：始终白底深色字、完整高度（如 84px / 手机 64px）、固定顶部、带分隔线；页面正文从页头下方开始，不被遮挡。
3. 实现方式（两种皆可，需实测）：
   - 两个组件（STRIDE 线上做法：`页头导航` 用于首页，`内页导航` 用于其它页面）；
   - 或一个 `页头` 组件通过 `overlap` / `variant` 参数切换两版。
4. 页头内购物袋抽屉、搜索、账户、币种入口在两版共享同一套逻辑与参数；参数（如 `pinHeader`、`scrollSolid`、`topHeight`、`compactHeight`、`overlap`）在面板里可调。
5. **吸顶协议注意**：页面级固定吸顶条按 SKILL §1「吸顶（宿主协议）」使用 `x-editor.sticky = { enabledField, offsetField }`，组件不要自行写 `position: fixed` + 全局滚动监听与宿主冲突；页头组件沿用现有契约与参考实现。区块内部相对父容器的局部 sticky（如左图右文区块里的图片列 `stickyTop`）属于组件内部布局，按目标宿主允许范围实现并在工作台实测。

### 11.5 色彩与 Token 纪律（Helix 实测教训）

Helix 主题页 / 实店实测核心 Token（STRIDE `TOKENS.md`，双端校准后）：

| 角色 | 值 | 用在哪里（实测） |
|---|---|---|
| 页面底色 `--paper` | `#ffffff` | 全站主体 |
| 标题/深色文字 `--ink` | `#131313` | 标题 |
| 正文 `--text` | `#323232` | 正文、公告栏文字 |
| 卡片/商品图底 `--surface` | `#f2f2f2`（并 `#f3f3f3`） | 商品图块（约 346×346 方图）、卡片 |
| 浅蓝灰大面板 `--panel` / `--panel-2` | `#f1f4f7` / `#edf0f2` | Unique、New colors、Community、Featured collections 面板 |
| 页脚碳黑 `--foot` | `#202020` / `#222222` | 页脚 |
| 主按钮 / 胶囊 `--action` | `#25282a` / `#1f1f1f` | 黑色胶囊按钮、主 CTA |
| 青柠点缀 `--lime` | `#d3f285` | **只用于**公告栏底、标题荧光底线、标签胶囊、倒计时面板等点缀，**不是全站主按钮/主强调色** |
| 促销红 `--sale` | `#e11b1b`（另有 `#c52323`） | 折扣价、`-xx%` 胶囊 |
| 紫色标签 `--tag` | `#8412b4` | `LIMITED` 类标签 |
| 橙色高亮 `--orange` | `#f5a623` | 倒计时标题局部强调线 |
| 细线 `--line` | `#e4e4e4` | 分隔线 |
| 字体 `--display` / `--body` | `Archivo, 'Helvetica Neue', Arial, sans-serif` / `Figtree, 'Helvetica Neue', Arial, sans-serif` | 标题 / 正文（必须保留系统回退栈，不依赖未授权外链字体） |
| 圆角 | 卡片 `16px`、大面板 `24px`（部分 22/28）、胶囊 `999px` | — |
| 栅格宽度 | 大面板内容宽 `1520px`（部分 1580），页头/页脚约 `1600px`，左右留白 `clamp(18px, 3.6vw, 50px)` | — |
| 卡片节奏 | 桌面 4 列、间距约 20px；手机默认 2 列；区块上下间距约 42–54px，大面板内边距 `clamp(28px, 4vw, 56px)` | — |

**纪律**：① 颜色先看 `tokens.json` + 每个区块 `styles` 的实测分布，再确定语义变量，不要凭「公告栏是青柠色」推断全站主色；② 不要给商品图/专辑封面套统一色调或去色滤镜（§6.5）；③ 文字遮罩只用于保障对比度，做成 `scrimOpacity` / `overlayOpacity` 参数并默认取实测值；④ 字体、字号、行高、字距、圆角按实测值落地，不要用通用 CSS 变量随意覆盖。

### 11.6 Helix → STRIDE 首页 20 位置映射（已验证案例）

STRIDE 线上首页顺序（2026-12-27 版本）与 Helix 实店区块的对应关系：

| # | STRIDE 首页模块 | 分类 | 对应 Helix 实店区块 | 关键参数与制作要点 |
|---|---|---|---|---|
| 1 | 通知 | 公告栏 | `announcement_bar`（约 38px，`#d3f285`） | `items`（公告文案+链接）对象数组；`enabled`、`dismissible`、`showArrows`、`rotateSeconds` 6 秒、`fontSize` 14px、三色 |
| 2 | 页头导航 | 页头 | `header`（透明叠主图→滚动白底 64px；手机另有 `header_mobile` / `menu_mobile`） | `menuNavigationId`（`getMenuNavigations`）排第一；`brandName`、`logoUrl`、`showLogo`、双端 Logo 尺寸、`manualLinks` 备用导航、搜索/账户/币种开关、购物袋抽屉全套参数、`pinHeader`/`scrollSolid`/`topHeight` 84/`compactHeight` 64；内页另有白底版页头 |
| 3 | 主图 | 主图 | `slideshow`（桌面 762px 高，文案 `MOVE WITH EASE` 等 3 张，数字序号） | `slides`（标题/双端图/主次按钮文案与链接）；`overlap` 衔接悬浮页头；`align` 左下/居中；`titleSize`、`scrimOpacity` 46%、`desktopHeight` 860、`mobileHeight` 660、`autoplaySeconds` 5、`showDots`（序号指示） |
| 4 | 趋势商品 | 商品 | `product_list`（`Top 10 trending`，约 707px） | `heading`、`highlight` 荧光底线、`collectionRouteName`（`getCollectionRoutes`）、`count` 10、`perView` 2/3/4、`displayMode` 轮播/平铺、`showRank` 排名数字、`showArrows`、`autoplaySeconds`、快捷加购/立即购买/数量/低库存等业务开关、商品卡片四开关、`contentWidth` 1580、`spaceY` 54 |
| 5 | 精选专辑 | 专辑 | `collections_with_tabs`（`FEATURED COLLECTIONS`，左行 Running/Hiking/Tennis/Training/Lifestyle + 右大图预览 + 右上色卡托盘） | 多专辑对象数组 `collections`（`collectionRouteName` 用 `getCollectionRoutes` + `coverImage` 自定义封面覆盖，留空回退接口封面）；`limit` 5、`panelColor` `#edf0f2`、`imageRadius` 22、`showTray`、`trayCount` 2、**`showCount` 按实店默认 `true` 可关**（显式参考覆盖 §1 规则，用户已验收）、`showSubtitle` 默认 `false`；左侧行 hover/点击切换右侧预览与托盘 |
| 6 | 精选商品 | 商品 | `product_tabs`（`Best sellers` / `Top picks` / `On sale` + `View all` + 促销卡 + 进度线） | 页签数组 `tabs`（专辑 + 自定义封面 + 选项卡名称 + 促销卡标题/文案/链接）；`pageSize` 3、`displayMode`、`promoLinkLabel`、`showProgress`、卡片四开关、颜色/宽/间距 |
| 7 | 合作品牌 | 文本 | 自定义 `Featured in:` 深色媒体条（约 101px） | `title` + `items`（媒体名称 + 字形样式 `style` 选择衬线/粗体等，避免伪造媒体 Logo 图）；`speedSeconds` 28、`logoSize` 26、`showDivider`、`pauseOnHover`、深色底 `#202020`、青柠点缀 |
| 8 | 品牌宣言 | 多媒体 | `scroll_reading_text`（`HELIX VISION`，外层约 3104px 滚动行程，内层 sticky 约 726px，文字按滚动进度点亮） | `statement`、`backgroundImage`、按钮显隐/文案/链接、`textSize` 46、`scrollHeight` 滚动高度倍数（`unit:"倍"`，默认 2）、`scrimOpacity` 42%、深色底 `#161a1d`；rAF 合并滚动按进度点亮文字，`prefers-reduced-motion` 直接全亮；手机端按倍数缩短行程 |
| 9 | 独特卖点 | 多媒体 | `scrolling_cards`（`What makes HELIX unique`，外层约 2591px，3 张 sticky 卡片叠放：ADAPTIVE FIT / STRONG GRIP / ENERGY RETURN） | `heading`、`items`（标签 `tag`/标题/说明/配图）、`showDots`、`cardHeight` 640、`cardRadius` 28、`overlayOpacity` 54%、`backdropBlur` 18、外层 `background` `#f1f4f7`、宽/间距 |
| 10 | 图文商品（Men's） | 商品 | `products_with_banner`（Men's new arrivals，左侧 sticky 海报 690×694 + 右侧 2×2 商品） | 左图右文/右图左文参数 `imagePosition`（左/右）；`heading`/`subheading`/`bannerImage`/`buttonLabel`/`buttonLink`；`collectionRouteName`；`productLimit`；`displayMode` grid/carousel；`stickyTop` 吸顶偏移；`slotName` 插件插槽名；`showSubtitle`；快捷加购/弹窗/数量/低库存文案；卡片四开关；色/宽/间距 |
| 11 | 图文商品（Women's） | 商品 | `products_with_banner`（Women's new arrivals，镜像：右侧 sticky 海报 + 左侧商品） | 同一个组件第二个实例：`imagePosition:"right"`，其余独立配置（标题/副标题/海报/专辑）；**不新建重复组件** |
| 12 | 社区口碑 | 店铺信任 | 自定义 `Loved by our community`（约 1115px 瀑布流：评价卡 + 社媒照片卡混排，11 条） | 卡片数组 `items`（类型 `type` 评价/照片、姓名、内容/引用、评分 1–5、精选徽章、评价图片及位置、社媒图片/视频、关联商品）；`collapsedCount` 6、`showMoreText`/`showLessText`、`columns` 3/4、`mediaRatio`、`showRule` 荧光底线、`showStars`、`cardRadius` 16；**仅作为商家自填 UGC 展示数组，不伪造 Verified 购买标** |
| 13 | 可持续跑马灯 | 多媒体 | 自定义全宽跑马灯（`Sustainable design — Recycled materials — Everyday performance —`，约 544px，背景图 + 大号短语循环） | `image`、`phrases`（建议对象数组 `{ label }` 避免小金出现「值」标签）、`speedSeconds` 36、`textSize` 74、`scrimOpacity` 24%、`height` 560、`pauseOnHover`、深色底、青柠点缀 |
| 14 | 场景卡片 | 多媒体 | `banner_grid`（3 张场景卡：Urban move / Trail ready / Court active，各含主/次按钮与产品预览） | 卡片数组 `items`（标题/副标题/背景图/专辑绑定/主次按钮文案与链接）；`columns` 2/3、`cardHeight` 540、`cardRadius` 20、`overlayOpacity` 30%、`showPlus` 商品预览、色/宽/间距 |
| 15 | 新色展示 | 多媒体 | `showcase_carousel`（`New colors 2026`，约 872px：圆形舞台 + 中央平拍贴图 + 两侧贴图 + 虚线环 + 标题局部高亮词 + 底部按钮） | `heading`、`highlightText`/`highlightColor`、`items`（名称/描述/自定义贴图/内置 cutout 选择/圆形底色/链接）、`panelColor` `#edf0f2`、`ringColor`、`panelRadius`、`orbitSize` 450、`showSides`、`showShadow`、`showDots`、`autoSeconds`、`showButton`/`buttonLabel`/`buttonLink`、三色、`contentWidth` 2200、`spaceY` 0（全宽面板） |
| 16 | 地形热点 | 多媒体 | `scrolling_hotspots`（`ALL TERRAIN`，外层约 2381px：背景地形图 + 前景鞋图 + 3 个编号热点 + `Scroll to hotspot`） | `backgroundImage`、`foregroundImage`、`tag`、`title`、`description`、`hotspots`（x/y 位置百分比 + 标题 + 说明）、`buttonLabel`/`buttonLink`、`minHeight` 720、`overlayOpacity` 38%、三色；**手机端按用户偏好：圆点在上、文字卡在下，默认显示第 1 个，点圆点切换并高亮，再点当前圆点不收起** |
| 17 | 单品橱窗 | 商品 | `product_showcase`（`Origin one`，约 980px：场景图 + 悬浮平拍商品图 + 自动轮播） | `showcases` 数组（每项：关联商品 `productRouteName` 用 `product-picker`/`getProducts`、场景图 `lifestyleImage`、自定义商品图 `productImage` 留空回退接口商品图）；`autoSeconds` 5、`panelColor` `#edf0f2`、`cardRadius` 24、`productImageWidth` 440、`fadeProductEdges`；三色/宽/间距 |
| 18 | 优惠横幅 | 文本 | 自定义 `Find your fit – get 20% OFF` 倒计时横幅（约 221px，`Get started` 打开测验弹窗） | `heading`、`subtitle`、`highlightWord`（如 `get`）+ `highlightColor`（橙线 `#f5a623`）、`buttonLabel`/`buttonLink`、`panelColor` `#d3f285`、`durationHours` 45（`unit:"时"`）、`showCountdown`、`panelRadius` 24；若参考站按钮打开测验弹窗，交互与弹窗按实店设计实现或在装配说明中说明替代；三色/宽/间距 |
| 19 | 社媒墙 | 多媒体 | `shop_the_feed`（`@helixstore Follow us`，约 940px，方形图网格） | `handle`、`followLabel`、`followLink`（仅海外社媒链接）、`images`（对象数组 `{ image }`）、`columns` 3/4、`imageRadius` 16、`gap` 16、`ratio` 方形/竖图/横图、`showFollow`、`showHandle`、三色/宽/间距 |
| 20 | 品牌页脚 | 页脚 | `footer`（约 711px 碳黑：订阅 + 多列栏目 + 超大字标 + 地区货币行 + 支付图标 + 政策链接） | `menuNavigationId` 排第一；订阅全套文案；`socialLinks`（19 个海外平台 `image-select`，`icon` 用 `references/assets/social-icons/`）；`brandName`；Logo 开关与双端尺寸；`showWordmark` 品牌大字标（JS 自适应整行满宽）；`showPayments` 支付图标；`showLocaleRow` + `languageLabel`；`policyLinks`；`copyrightSuffix`（`Powered by ShopCC`）；三色 `#222222` 底 |

**内页与共享组件（STRIDE 线上参考）**：`cart`（内页导航 + 购物车页面）、`collection`（全部商品页，32 字段）、`collectionDetail`（专辑详情页，29 字段）、`product`（商品详情页 26 字段 + 关联推荐 22 字段 + 注意线上有一个名字叫「客户评价」的模块实际是 FAQ schema —— 见 §13.7 反例，新做模板时商品详情页应配套独立的真实评价组件 §6.9）、`blog`（博客列表，线上仅 7 字段偏薄，新做按 §6.6 补齐）、`article`（文章详情，5 字段偏薄要补）、`account`（个人中心）、`register`（登录/注册页，同时可切登录/注册）、`orderDetail`（订单详情页，含物流/取消/评价）、`paymentResult`（支付结果页）。各模块的 `pageType` 使用 `component.schema.json` 枚举（`专辑列表页`、`全部商品页`、`专辑详情页`、`商品详情页`、`登入/注册页`、`个人中心页`、`订单详情页`、`文章页面`、`博客页面`、`支付结果页`、`404页面`、`其他页面`），购物车等不在枚举里的页面用 `pageType:"其他页面"` + 对应 `functions`（如 `cart` / `cart-drawer`）。

---

## 12. 用户工作台「基础设置」：偏好怎么看、字段怎么写

### 12.1 在小金工作台查看用户给每个组件设置的偏好（只读）

用户的工作台是 **小金工作台**（`https://kimberdy.top/#tool-template-library`）。右侧「修改配置」面板里的 **「基础设置 Parameters N 项」** 就是本文件讨论的配置面板。只读查看现有模板（勿修改、勿保存用户模板）：

1. 只在用户明确授权/已登录的 ego 空间打开工作台（或用户提供了接口访问）；通过页面 `fetch` 或工作台脚本读取：
   `GET /api/templates?id=template-<id>`（`credentials: "include"`），返回 `{ "encoding": "gzip-base64", "data": "<base64>" }`。
2. 用 Node/Python 解压：`zlib.gunzipSync(Buffer.from(data, "base64")).toString("utf8")` → `JSON.parse` 得到 `{ template: { id, name, category, type, createdAt, updatedAt, pages: { home: { modules: [...], shell }, ... } } }`。**不要** `console.log(JSON.stringify(整个模板))`（多 MB，会撑爆输出），按需取字段摘要。
3. 每个 `module.code` 是拼装好的 HTML 片段，里面带：
   - `<script type="application/json" data-shopcc-v2="1" data-xiaojin-import-defaults="KEY">`：默认参数 `defaultParams`；
   - `<script type="application/json" data-shopcc-v2="1" data-xiaojin-params-schema>`：`paramsSchema`（字段标题/控件/枚举/顺序）；
   - `<script type="application/json" data-shopcc-v2="1" data-xiaojin-import-params="KEY">`：当前实例参数值（解析前要先做 HTML 实体反转义，如 `&quot;` → `"`）；
   - 可选 `<script type="application/json" data-shopcc-v2="1" data-xiaojin-product-config>`：按商品覆盖值。
   用正则 `<script([^>]*type="application/json"[^>]*)>(.*?)</script>` 提取后 `html.unescape` 再 `JSON.parse`。
4. 对每个 `page.modules[]`，按 `paramsSchema["x-editor"].propertyOrder` 列出 `[key, title, control/options/unit/enum, default, 当前实例值]`，即可完整还原用户在每个组件「基础设置」里的偏好。STRIDE 线上（2026-12-27）为 12 页 34 模块，首页 20 模块；不要改用户工作台数据。

### 12.2 小金工作台「基础设置」渲染机制（源码实测）

- **只有一个平铺分组**：所有根级 `properties` 字段都渲染进单个 `<section class="config-group">`，固定标题 `基础设置`（英文小字 `Parameters`，右侧 `N 项`）。**没有自定义分组标签页**（工作台另一处 `AIAI 修改 / 代码 / 图片素材…` 芯片是 AI 代码修改面板的过滤项，不是参数分组）。嵌套对象（`type:"object"`）会渲染为带标题和 `M 项` 计数的卡片；数组条目展开为卡片列表。
- **字段顺序**：取 `schema["x-editor"].propertyOrder.filter(key => properties[key])`；缺省用 `Object.keys(properties)`；固定排除 `productConfigMode`。**因此根级 `x-editor.propertyOrder` 必须写**（STRIDE 线上 34/34 个模块都写了）。
- **字段标题**：`configFieldLabel` 会把标题里所有 `（…）` / `(…)` 括号段删掉（如 `选项卡名称（可选）` 显示成 `选项卡名称`、`品牌标志图片（Logo）` 显示 `品牌标志图片`）。所以标题直接写纯中文短标题（≤12 个汉字），**不要把重要信息或单位塞进括号**；确需中英时按 SKILL §6.0 规则 3 写「中文（英文）」时要知道小金子面板可能只显示前半段（仍然规范，但别让括号承载必要信息）。
- **单位**：`configFieldUnit` 先读 `x-editor.unit`（再 `x-editor.suffix` / `property.unit`，`"像素"` 显示为 `px`）；没有显式 unit 时才从标题括号里找 `px|像素|%|秒|毫秒|em|rem`。**所有带单位的数字字段一律写 `x-editor.unit`**（如 `"px"`、`"%"`、`"秒"`、`"件"`、`"个"`、`"张"`、`"倍"`、`"时"`），不要依赖括号。
- **字段类型识别顺序**（`configFieldType`）：专辑选择 → 商品选择 → `array` → `object` → `boolean` → `color` → `image` → `image-select`（当 select） → `textarea`（`textarea`/`richtext`/`html`） → `link`（`link`/`url`） → `select`（`control:"select"` 有 choices/enum、`getMenuNavigations`、key 含 `menuNavigationId`、或 `enum` 非空） → `number`（number/integer/control:number/值 number） → 按 key 正则猜（`color|colour|background(color)?`、`link|href|url`、`image|img|photo|logo|icon|avatar|thumbnail|cover` 且不含 `alt|position|fit|size`）→ 文本。**始终显式写 `x-editor.control`**，不要靠 key 正则猜。
- **数字字段**：`type:"integer"`/`"number"` 且**同时**有有限 `minimum` 与 `maximum` 且 `maximum > minimum` 时，小金渲染「滑块 + 数字框」双控件；否则是单个数字框。步长 = `multipleOf` 或 `x-editor.step`，否则有限范围时 `1`。想只给数字框就避免同时写死 min/max，或在范围内给宽范围。官方 `inputWidth:"narrow"` 小金不读（源码 0 命中）但官方读——保留它兼容官方，不要指望它影响小金布局。
- **说明小字 `description`**：小金 `configFieldHint` 会把非空 `description` 渲染成字段下方灰色 `<small class="config-hint">`。按用户偏好（SKILL §6.0 规则 4 / 14）**一律不写字段 `description`**，字段说明写进交付说明或 `componentName` 外的文档。注意：小金预览对 `menuNavigationId` 会自动追加一行「模拟数据：页头菜单 / 页尾菜单…」提示（预览环境行为，不是 schema 写的）；动态专辑/商品选择器在未连接真实店铺时也会显示连接后可选提示，这是离线预览正常现象，**不要为了消除提示而写死假 `enum` 选项**。
- **下拉字段**：始终写 `type:"string"` + `enum:[英文保存值...]` + `default`（取其中一个值）+ `x-editor:{"control":"select","choices":[{"label":"中文显示","value":"英文值"},...]}`。小金 `configSelectChoices` 先取 `property.enum`，再用 `choices` 按 `value` 补齐中文 `label` 与 `image`；只写 `enum` 会把英文值直接显示出来。官方 Schema 同样以 `enum` 为合法取值约束。保存值用英文、显示文案用中文（「轮播」/「平铺」、「两张」/「三张」/「四张」、「左侧」/「右侧」、「左下」/「居中」）。
- **颜色 / 图片 / 链接**：`type:"string"` + `x-editor:{"control":"color"}`（存 `#rrggbb`，`default` 也用 hex 字符串）；`x-editor:{"control":"image"}`（存图片 URL，空串表示回退接口图或品牌文字）；`x-editor:{"control":"link"}`（存站内路径或 https 外链）。
- **专辑选择**：`key:"collectionRouteName"`、`title:"专辑"`、`type:"string"`、`default:""`、`x-editor:{"control":"select","options":"getCollectionRoutes"}`。小金识别为专辑模式（面板下拉，`getCollectionRoutes` → 保存 routeName，选项显示 `名称 · /collections/route`）；官方工作台按值查名称显示专辑名。**不要写 `"control":"collection-picker"`**（官方 Schema `$defs/control` 枚举没有它，Admin2 会拒收；小金源码虽认但不用）。**不要用 `getCollections`**（面板会显示数字 ID，SKILL §1 硬约束）。
- **商品选择**：单商品组件用 `key:"productRouteName"`（或 `productRoute`）、`x-editor:{"control":"product-picker","options":"getProducts"}`、`default:""`（存商品 routeName）。多商品展示组件不开放单商品选择器（走专辑）；单品橱窗数组每项选一个商品是允许的（每个橱窗只展示一个商品）。
- **菜单**：`menuNavigationId`、`title:"商店菜单"`、`control:"select"`、`options:"getMenuNavigations"`，`propertyOrder` 第一位。
- **布尔开关**：`type:"boolean"` + `default:true/false`；字段名正向（`showX` / `enableX` / `pinHeader` 等）。默认值三处一致：字段 `default`、`defaultParams[key]`、JS/CSS 兜底值。

### 12.3 数组字段规范（两个工作台都不出「条目 N / 值」）

```json
{
  "slides": {
    "type": "array",
    "title": "轮播内容",
    "default": [
      {
        "title": "Step into the game",
        "desktopImage": "https://images.unsplash.com/example-desktop.jpg",
        "mobileImage": "https://images.unsplash.com/example-mobile.jpg",
        "primaryText": "Shop women",
        "primaryLink": "/collections/all",
        "secondaryText": "Shop men",
        "secondaryLink": "/collections/all"
      }
    ],
    "items": {
      "type": "object",
      "title": "幻灯片",
      "default": {
        "title": "New slide",
        "desktopImage": "",
        "mobileImage": "",
        "primaryText": "Shop now",
        "primaryLink": "/collections/all",
        "secondaryText": "",
        "secondaryLink": ""
      },
      "x-editor": {
        "propertyOrder": ["title", "desktopImage", "mobileImage", "primaryText", "primaryLink", "secondaryText", "secondaryLink"]
      },
      "properties": {
        "title": { "type": "string", "title": "标题", "default": "New slide" },
        "desktopImage": { "type": "string", "title": "电脑端图片", "default": "", "x-editor": { "control": "image" } },
        "mobileImage": { "type": "string", "title": "手机端图片", "default": "", "x-editor": { "control": "image" } },
        "primaryText": { "type": "string", "title": "主按钮文字", "default": "Shop now" },
        "primaryLink": { "type": "string", "title": "主按钮链接", "default": "/collections/all", "x-editor": { "control": "link" } },
        "secondaryText": { "type": "string", "title": "次按钮文字", "default": "" },
        "secondaryLink": { "type": "string", "title": "次按钮链接", "default": "", "x-editor": { "control": "link" } }
      }
    },
    "x-editor": {
      "itemLabel": "幻灯片",
      "itemTitleField": "title",
      "collapsible": true
    }
  }
}
```

规则：
1. `items` 必须是 `type:"object"` + `properties`；**禁止原始字符串数组** `items:{"type":"string"}`（小金会把每个子项标题渲染成「值」——STRIDE 线上 `可持续跑马灯.phrases` 就是反例；短语类改成 `items:[{ "text": "..." }]` 之类的对象数组，并让 JS 兼容旧字符串值）。
2. 同时写 `x-editor.itemLabel`（中文量词，如「幻灯片」「专辑」「社媒账号」「公告」）和 `x-editor.itemTitleField` 指向条目内文字字段 `title` 或 `label`。原因：官方工作台 32+ 用 `itemLabel` 显示「幻灯片 1」；小金不读 `itemLabel`，读 `x-editor.itemTitle` / `x-editor.itemTitleField` / 自动探测 `label → title → heading → name → text`，条目文字为空时才回退「条目 N」。`kit.mjs normalizePanelLabels` 只保留匹配 `/^(title|label|name|text|heading|question|answer|summary|caption|alt)$/` 的 `itemTitleField`，所以用 `"title"` 或 `"label"` 最稳（`"icon"` 会被 kit 清掉，`socialLinks` 请用 `"label"`）。同时把 `title` / `label` 放在 `items.properties` **第一个**并给非空默认值（编辑新添加的条目也不出现「条目 N」）。
3. 小金不读 `items.x-editor.propertyOrder`，按 `Object.keys(items.properties)` 顺序渲染子字段；官方读 `items.x-editor.propertyOrder` → **对象属性的书写顺序就按展示顺序排**，并可同时写 `items.x-editor.propertyOrder` 保持一致。
4. 必须提供完整 `items.default` 对象（小金「添加」时 `configArrayItemDefault` 优先取 `items.default`，没有才用子字段默认合成）；数组 `default`、`items.default`、`defaultParams[key]` 三者一致。
5. `maxItems` 控制「添加」上限（缺省或 ≤0 表示不限）；小金数组操作是「添加 / 上移 / 下移 / 删除」，没有拖拽排序（不要承诺拖拽）。`collapsible` / `defaultExpanded` 官方支持，小金忽略（全部展开），保留 `collapsible:true` 无害但条目子字段要精简（建议每项 ≤8 个字段）。
6. 条目内条件显隐与顶层同理（见 12.4）：STRIDE `社区口碑` 的条目用 `type` 在 `quote`/`photo` 之间切换子字段，但注意其 `video` 字段的 `showWhen` 也写成了 `type = photo`（与 `image` 条件重复，复制粘贴失误导致语义错误），新组件写完必须逐项核对条件。

### 12.4 `showWhen` 跨工作台不兼容（实测重点陷阱）

- 两边都读字段级 **`x-editor.showWhen`**（不是 `property.showWhen` 顶层键；`ai-guide.md` §4.3 原文也是 `x-editor.showWhen`）。
- **官方 ShopCC**（`ai-guide.md` §4.3）：`{"field":"showButton","value":true}`，或多条件并列 `{"layout":["left","right"],"showButton":true}`；另支持 `hiddenWhenSet:"menuNavigationId"` 与 `hiddenHint`。
- **小金工作台**（`configShowWhenVisible`）：只读 `rule.field` 和 `rule.equals`：`const value = siblings[rule.field]; const expected = rule.equals; Array.isArray(expected) ? expected.some(...) : configValueEquals(value, expected);`。**它不读 `rule.value`，也不解析并列多键对象**（没有 `rule.field` 时直接返回 `true` 即永远显示），`configRenderField` 也不执行 `hiddenWhenSet`。
- 后果（STRIDE 线上实测到的反例）：
  - `collectionList` 的 `collections`（`{"field":"collectionScope","value":"selected"}`）、`excludeCollections`（`value:"all"`）→ 小金 `equals` 为 `undefined`，**字段永远不显示**；
  - `新色展示.buttonLabel` / `buttonLink` 只写 `{"field":"showButton","value":true}` → 小金永远不显示；
  - `orderDetail` 的 6 个评价相关字段只写 `{"field":"enableReviews","value":true}` → 小金永远不显示；
  - 反过来 `趋势商品.buyText` 只写 `{"field":"enableBuyNow","equals":true}` → 官方工作台按文档读 `value`，可能不显示（官方工作台中此类 `equals`-only 字段需实测）。
- **正确做法（按优先级）**：
  1. **首选「常显 + JS 按开关控制渲染」**：把所有参数都直接列在「基础设置」里（STRIDE 绝大多数模块 10–30 项全部平铺、不写 `showWhen`，商家一眼能改；`enableBuyNow:false` 时即使 `buyText` 有值，JS 也不渲染立即购买按钮）。这是两个工作台都 100% 稳定的方案，也符合用户偏好。
  2. 必须隐藏的非关键字段，用**单字段双键**写法：`x-editor.showWhen: {"field":"enableBuyNow","value":true,"equals":true}`（`value` 与 `equals` 写同一个值；数组条件写 `"value":"x","equals":["x","y"]` 前先双端实测，数值/布尔/字符串严格类型一致）。STRIDE `图文商品` 的 `buyText` 与 `社区口碑` 的 `type` 条件已用这种双键写法，是正面示范。**多条件对象 `{"layout":[...],"showButton":true}` 与 `equals` 混写官方行为未文档化，不要用于交付字段**。
  3. **不要**对核心字段（专辑数组、评价、按钮文案等）使用条件显隐；也不要用 `hiddenWhenSet` 代替 `showWhen`（小金不生效）。
  4. 每个 `showWhen` 改完：在目标工作台实测「开关关→字段隐藏；开关开→字段出现并保存生效」，两边都要验证。
  5. 参考 JSON 片段（可安全复制到根级字段）：

```json
{
  "buyText": {
    "type": "string",
    "title": "立即购买文字",
    "default": "Buy it now",
    "x-editor": {
      "control": "text",
      "showWhen": { "field": "enableBuyNow", "value": true, "equals": true }
    }
  }
}
```

### 12.5 常用字段 JSON 片段（`enum` + `choices`、数字、颜色、专辑、菜单、多专辑数组）

```json
{
  "menuNavigationId": {
    "type": "string",
    "title": "商店菜单",
    "default": "",
    "x-editor": { "control": "select", "options": "getMenuNavigations" }
  },
  "displayMode": {
    "type": "string",
    "title": "商品显示方式",
    "default": "carousel",
    "enum": ["carousel", "grid"],
    "x-editor": {
      "control": "select",
      "choices": [
        { "label": "轮播", "value": "carousel" },
        { "label": "平铺", "value": "grid" }
      ]
    }
  },
  "perView": {
    "type": "string",
    "title": "每屏卡片数",
    "default": "4",
    "enum": ["2", "3", "4"],
    "x-editor": {
      "control": "select",
      "choices": [
        { "label": "两张", "value": "2" },
        { "label": "三张", "value": "3" },
        { "label": "四张", "value": "4" }
      ]
    }
  },
  "scrimOpacity": {
    "type": "integer",
    "title": "文字区遮罩浓度",
    "default": 46,
    "minimum": 0,
    "maximum": 85,
    "multipleOf": 1,
    "x-editor": { "control": "number", "inputWidth": "narrow", "unit": "%" }
  },
  "background": {
    "type": "string",
    "title": "背景颜色",
    "default": "#ffffff",
    "x-editor": { "control": "color" }
  },
  "collectionRouteName": {
    "type": "string",
    "title": "专辑",
    "default": "",
    "x-editor": { "control": "select", "options": "getCollectionRoutes" }
  },
  "collections": {
    "type": "array",
    "title": "专辑列表",
    "default": [{ "collectionRouteName": "", "coverImage": "" }],
    "items": {
      "type": "object",
      "title": "专辑",
      "default": { "collectionRouteName": "", "coverImage": "" },
      "x-editor": { "propertyOrder": ["collectionRouteName", "coverImage"] },
      "properties": {
        "collectionRouteName": {
          "type": "string",
          "title": "专辑",
          "default": "",
          "x-editor": { "control": "select", "options": "getCollectionRoutes" }
        },
        "coverImage": {
          "type": "string",
          "title": "自定义封面",
          "default": "",
          "x-editor": { "control": "image" }
        }
      }
    },
    "x-editor": {
      "itemLabel": "专辑",
      "collapsible": true
    }
  }
}
```

多专辑数组说明：`collections` 的每项只放资源选择器 `collectionRouteName` 与可选覆盖图 `coverImage`，没有 `title`/`label` 文字键时小金数组头会显示 routeName（为空时显示「条目 N」）——这是纯资源选择数组的已知表现；若要避免「条目 N」，可以加一个可选文字字段 `label`（标题「专辑副标题」或「自定义名称」）并设为 `itemTitleField:"label"`，或保持仅两项（STRIDE 精选专辑线上即仅 `collectionRouteName` + `coverImage`，`itemLabel:"专辑"`，可接受）。无论如何**不能**把 `collectionRouteName` 重命名成 `title`/`label`（会破坏面板「专辑」标题与 getCollectionRoutes 约定）。

### 12.6 商品专属配置 `x-product-config`（可选扩展，两边都支持）

官方 Schema 已有 `paramsSchema["x-product-config"]` 定义与示例 `references/examples/v2-open-product-config.json`；小金工作台也实现了对应卡片（`configProductSettings`）。按需用于「单商品橱窗」等确实需要按商品覆盖参数的组件；普通多商品组件不要滥用。要点：

- 结构：`paramsSchema["x-product-config"] = { "configKey": "<唯一键>", "schemaVersion": 1, "fields": ["message", "backgroundColor"] }`；`fields` 是**字段 key 字符串数组**（小金用 `fields.filter(key => model.properties[key])` 映射根 `properties`，不是对象数组）。
- 被列出的字段仍写在根 `paramsSchema.properties` 里；官方专属面板读 `format`（颜色写 `"format":"color"`，滑杆写 `"format":"range"`），同时保留 `x-editor.control` 给普通表单与校验用。
- `defaultParams` 必须带 `"productConfigMode": "uniform"`（小金在「基础设置」上方渲染「商品专属配置」卡片与「按商品单独配置」开关；`propertyOrder` 里不需要也不能把它当普通字段排序）。
- JS 读取：`context.sdk.product.componentConfig.resolve({ routeName, configKey, schemaVersion, mode, defaults: context.params }, { signal: context.signal })`，并对 `sdk?.product?.componentConfig?.resolve` 做存在性判断（不存在时回退 `context.params`，符合 §1 预览与健壮性要求）；自建编辑界面用 `get`/`save`/`remove` 的规则见 `references/product-component-config-guide.md` 与 SKILL §1。导入后照常跑 Admin2 syntax-check。

```json
{
  "x-product-config": {
    "configKey": "example.product-panel",
    "schemaVersion": 1,
    "fields": ["message", "backgroundColor"]
  },
  "type": "object",
  "properties": {
    "message": { "type": "string", "title": "商品说明", "default": "欢迎选购" },
    "backgroundColor": {
      "type": "string",
      "title": "背景颜色",
      "format": "color",
      "default": "#ffffff",
      "x-editor": { "control": "color" }
    }
  }
}
```

### 12.7 STRIDE「基础设置」偏好基线（归纳自线上 34 模块）

**A. 通用外观尾部（几乎每个内容区块都有，且排最后）**
`background`（背景颜色）→ `textColor`（文字颜色）→ `accentColor`（按作用叫「按钮颜色」或「强调色」）→ `contentWidth`（内容最大宽度，`integer` px，常见 1520 / 1580，范围 760–2200）→ `spaceY`（上下间距 / 上下外间距，`integer` px，默认 34–54，范围 0–140）。部分区块穿插 `panelColor`（面板底色 `#f1f4f7` / `#edf0f2`）、`cardBackground`、`mutedColor`、`surface`。JS 用根 CSS 变量（`--paper`/`--text`/`--ink`/`--action`/`--max`/`--py` 等）落地，通过 `context.onParamsChange(next => { applyTheme(next); return true; })` 原位更新，不重建 DOM。

**B. 根 `propertyOrder` 排序模板**
1. 数据与内容：`menuNavigationId` 永远第一（页头/页脚）；随后内容数组（`slides`/`items`/`collections`/`tabs`/`showcases`/`hotspots`/`phrases`）与主标题/副标题；
2. 布局与数量：`count`/`productLimit`/`limit`/`pageSize`/`perView`/`columns`/`displayMode`/`align`/`imagePosition`/`stickyTop`/`cardHeight`/`cardRadius` 等；
3. 交互与业务开关：`autoplaySeconds`/`autoSeconds`/`speedSeconds`/`rotateSeconds`、`showArrows`/`showDots`/`showRank`/`pauseOnHover`/`showCountdown`/`showButton`；快捷加购/立即购买/数量/低库存/加购后开抽屉；商品卡片四开关（`showSwatches` 显示色卡缩略图、`showSaveBadge` 显示折扣标签、`showCompare` 显示划线价、`showTag` 显示商品标签）；
4. 文案与按钮文字（前台英文默认值：`Choose options`、`View details`、`Add to cart`、`Buy it now`、`Shop now`、`View More`、`Show more`/`Show less` 等）；
5. 外观尾部：`background` → `textColor` → `accentColor` → `contentWidth` → `spaceY`。

**C. 字段键名与控件习惯（新组件沿用同一命名，商家跨组件不用猜）**
- 显示方式：`displayMode`（`carousel` / `grid`，中文「轮播」「平铺」）；手机列数/每屏数量按场景用 `columns`（`"2"`/`"3"`/`"4"` + 中文「两列/三列/四列」）或 `perView`（「两张/三张/四张」）；
- 标题与字级：`heading` 区块标题、`subheading` 副标题、`title` 栏目标题/条目标题、`tag` 标签、`highlight`/`showRule` 标题荧光底线、「`highlightText`/`highlightColor`」「`highlightWord`/`highlightColor`」标题高亮词/色条；
- 主图类：`slides`（`title`/`desktopImage`/`mobileImage`/`primaryText`/`primaryLink`/`secondaryText`/`secondaryLink`）、`overlap` 衔接悬浮页头、`align` 文字位置（`left` / `center`）、`titleSize` 电脑端标题字号、`scrimOpacity` 文字区遮罩浓度、`desktopHeight` 电脑端主图高度、`mobileHeight` 手机端主图高度、`autoplaySeconds` 自动切换间隔、`showDots` 显示轮播序号；
- 多媒体类：`overlayOpacity` 遮罩浓度、`backdropBlur` 背景模糊程度、`cardHeight`、`cardRadius`、`orbitSize` 圆形直径、`ringColor` 虚线环颜色、`showSides`、`showShadow`、`minHeight` 区块高度、`scrollHeight`（`unit:"倍"`）；
- 按钮：`buttonLabel` / `buttonLink` / `showButton`；
- 数字参数统一 `type:"integer"` + `minimum`/`maximum` + `x-editor:{"control":"number","inputWidth":"narrow","unit":"..."}`（STRIDE 线上风格）；表格/数组外不出现裸 `number` 小数（比例类用下拉 `ratio` 如 `square/portrait/landscape` 或 `mediaRatio` `auto/4/3/1/1/4/5`）；
- 文案默认值取参考实店英文原文（`Top 10 trending`、`FEATURED COLLECTIONS`、`Shop women`、`Shop men`、`View More`、`Find your fit – get 20% off` 等），但品牌名/Logo 等按 §6.0 规则 9 使用中性默认（`Kimberdy` / `https://kimberdy.top/favicon.svg`）。

**D. 固定组合（参考实店已验证，多数组件复用）**
- 商品卡片四开关默认全 `true`：`showSwatches`、`showSaveBadge`、`showCompare`、`showTag`；
- 快捷加购全套：`quickText`（默认 `Choose options`）、`quickAddTitle`（`Quick add`）、`addText`（`Add to cart`）、`enableBuyNow`（true）、`buyText`（`Buy it now`）、`showQuantity`（true）、`openCartAfterAdd`（true）、`lowStock`（6，`unit:"件"`）、`viewDetailsText`（`View details`）；
- 卡片视觉：商品图 `#f2f2f2` 浅灰底 1:1 方图、圆角 16px（手机 12px）；排名数字斜体 800 约 122px 浅灰 `#e6e6e6`；紫色 `LIMITED` 标签 `#8412b4`；红色 `-xx%` 折扣胶囊；白胶囊快捷按钮高 48px、圆角 999px，hover 淡入上移，`@media (hover: none)` 下常显；色卡用 42×42 圆角 8px 商品图缩略图（选中黑边），点击切换主图（手机 32×32）；
- 主图双端图 + `overlap` + 序号码点 + 5s 自动切换；
- 多实例参数：`imagePosition`（`left`/`right`）用于左右镜像的图文分栏（`图文商品`两个实例）；`slotName` 扩展位名称（`data-plugin-slot` 空插槽，无占位高度）；
- 页头/页脚：`logoUrl` 默认 `https://kimberdy.top/favicon.svg`，`logoDesktopSize`/`logoMobileSize`，`menuNavigationId` 第一，`socialLinks` 仅 19 个海外平台；页脚含订阅全套文案、品牌大字标 `showWordmark`、支付方式图标 `showPayments`、地区与货币行 `showLocaleRow` + `languageLabel`、政策链接 `policyLinks`、`copyrightSuffix`（默认 `Powered by ShopCC`）；
- 移动端：商品/专辑卡片默认 2 列（非参考站明确横向滑动时不改单列）；热点圆点在上、文字卡在下，默认第 1 个展开，点圆点切换并高亮，再点当前圆点不收起；`prefers-reduced-motion: reduce` 关闭位移/循环动画并直接展示终态。

**E. 不要照抄的 STRIDE 线上已知瑕疵（新组件修正）**
1. `可持续跑马灯.phrases` 是字符串数组（小金子项标题显示「值」）→ 改对象数组 `[{ "text": "..." }]`（或 `label`）并兼容读取旧字符串；
2. `博客列表`（7 字段）与 `文章详情`（5 字段）参数偏薄 → 按 §6.6 补齐摘要/日期/作者/分页/字号/颜色/间距等，展示类 ≥6、页面主体 ≥10；
3. 商品页下名为「客户评价」的模块实际是 FAQ schema（`tag/title/description/questions/answers` 等，`category:"文本"`、`functions:["display"]`）——名实不符。商品评价应使用独立真实评价组件（§6.9，`category:"店铺信任"`、`functions:["reviews"]`、`sdk.review.*`），FAQ 叫常见问题；
4. 多处 `showWhen` 只写 `value` 或只写 `equals`（见 12.4）；`collectionList` 的 `collections`/`excludeCollections` 用了 `type:"array"` + `control:"select"` + `options:"getCollections"`（数字 ID 风险 + 小金不识别为多选专辑 + `showWhen` 只写 `value` 永久隐藏）；新做按多专辑对象数组 + `getCollectionRoutes` 实现；
5. 默认值被实例/参考站污染：`页头导航.brandName`（`SoleDuo`）、`品牌页脚.brandName`（`STRIDE`）、`内页导航.brandName`（`STRIDE`）、`menuNavigationId`（`mock-nav-header`）、`图文商品.collectionRouteName`（`best-sellers`）、`图文商品.bannerImage`（某张 Pinterest 图）、`社媒墙.handle`（`@strideclub`）、`社媒墙.followLink`（通用 Instagram 首页）等——生成新组件时必须是干净中立默认，实例品牌名/图片只在装配时填；
6. `品牌页脚.previewText`（`"Preview only. No email was sent."`）违反 SKILL §1「不塞 Preview only 提示」，去掉该字段并按 `component-subscription.md` 处理预览态；
7. `社区口碑` 条目 `video` 的 `showWhen` 条件误写为 `type=photo`（与 `image` 重复），新做按真实字段语义写条件并逐项检查；另外 `社区口碑.items` 使用了真实参考站 CDN 图片（`helix-theme-shoes.myshopify.com/cdn/...`）作默认——默认图应换成公开可长期访问的 HTTPS 素材或留空可编辑字段，不依赖参考店 CDN；
8. 线上面板有少数旧模块使用 `paperColor/inkColor/mutedColor` 等旧命名（如博客列表），新组件统一 `background`/`textColor`/`accentColor` 与 `contentWidth`/`spaceY`。

**F. 值得继承的好习惯**：根 `x-editor.propertyOrder` 每个模块都写；`enum` + `x-editor.choices` 双写；`type:"integer"` + 有限 min/max + `unit` 统一数字控件；封面/商品图覆盖字段留空回退接口；纯展示模块（媒体条、宣言、跑马灯、场景卡、新色、社区墙、倒计时横幅）全部做成完整可配置组件；图片/文案/颜色字段独立，不写死在 CSS 里。

---

## 13. 交付验收门禁

1. **证据层验收**：§3 门禁清单全部打勾；`sections.desktop.json` / `sections.mobile.json` 每个可见区块都有截图、样式与 `verified: true`；内页清单完整；`tokens.json` 有实测值。
2. **组件层验收**：按 `SKILL.md` §5 全部自检通过；每个组件 JSON 都跑 Admin2 syntax-check（`valid: true` 且 `sha256` 与本地一致）；不改用户原文件名；JSON 美化（`JSON.stringify(obj, null, 2)` 或多行缩进），交付路径可在界面打开。
3. **工作台实测**：在小金工作台或 ShopCC 工作台真实组装页面，桌面 1440 与手机 390 宽度整页连续滚动，无横向滚动条、无 JS 报错、无布局错乱；逐个参数在「基础设置」里改动验证画面/行为即时变化（颜色/图片/链接是专用控件；数组可添加/上移/下移/删除且默认项正确）；`showWhen` 若使用则开关切换双侧生效；同一组件多实例互不影响。
4. **并排验收**：以参考截图（桌面 + 手机逐屏）与工作台实现并排对比，核对模块顺序/数量/列数/图片比例/字号/字重/颜色/圆角/间距/按钮样式/徽章/移动端排布；不一致就改到一致或说明原因。
5. **交付说明**：
   - 页面 → 组件装配清单（每页包含哪些组件、实例参数、共享页头页脚如何复用了两版）；
   - 可配置项清单（字段名 + 中文标题 + 作用，不写进字段 `description`）；
   - 接口来源与商家改不了的部分、缺少接口时的替代方案（不静默降级）；
   - 采集覆盖率与未覆盖项（如有）。

---

## 14. 实战缺陷记录与修正（2026-12-28 Lorenza suede 采集复盘）

本次用本流程实际采集 `themes.shopify.com/themes/lorenza/presets/suede`（实店 `https://lorenza-theme-modern.myshopify.com`，标题 `LNZ Suede`）时，发现并修正了以下流程缺陷（均已落入上文与 `references/reference-audit-toolkit/`）：

| # | 现象 | 根因 | 已写入流程的修正 |
|---|---|---|---|
| 1 | 演示站候选域名出现两个（`lorenza-theme-modern` 与 `aard-sthlm`）；preset 列表混入 prestige/stiletto/taiga 等其它主题与 `/reviews` 链接 | 主题页 HTML 含交叉推荐/其它主题演示域名；`a[href*='/presets/']` 未按主题过滤；初版脚本又把 HTML 正则优先级排在 `iframe.src` 之前 | §5 ±4 脚本：preset 只留同主题 `/themes/<theme>/presets/...` 且排除 `/reviews`、`/modal_version_details`；`demoOrigin` 优先取点击 View demo 后激活的 `iframe.src`，同时保存 `candidateDemoOrigins` 与 `demoOriginSource` |
| 2 | 采集脚本抛 `PageEvaluationTimeoutError: page.evaluate timed out after 15000ms`（发生在渐进滚动步骤） | 把 `await new Promise(setTimeout 140)` 循环塞进单个 `page.evaluate`；后台标签页计时器被节流到 ≥1s/次，14+ 步超过 15s；页面越高越糟（若 `innerHeight=0` 还会死循环） | §6.3 / §7.2 / §8.2 / toolkit：渐进滚动改为 Node 侧循环（一次 `evaluate` 只做一次 `scrollTo`，Node `sleep(130)`，上限 90000px/步长下限 320）；统一 `scrollTo({top, behavior:"instant"})` 防 `scroll-behavior:smooth` |
| 3 | `headerStateTop: []`、`pinnedHeader: 0`；滚动后页头遮挡区块顶部 64px、截图顶部被切/底部漏 | ① 用了后代选择器 `.shopify-section-group-header-group .shopify-section`，而主题把组类名直接加在 `.shopify-section` 自身；② Lorenza 的 sticky 由主题 JS 给祖先 `<header class="header-container">` 加 `is-sticky`（`position:fixed; top:-40px`）实现，section 自身仍 `absolute`；③ 首屏 hero/页头/公告条同处顶部透明叠加区 | §7.2 注记 + §8.2 脚本 + §8.3：组内 section 用 `.shopify-section` + `classList.contains(...)`；在 scroll 300 实测 `pinnedHeader`（Lorenza=64，内页 solid=65）并存 `headerProbe`；top 区从 scroll 0 截，其余用 `flowTop - pinnedHeader` 起算、`usable = vh - pinnedHeader` 分段（单张阈值 `usable + 16`，步长 `0.78*usable`） |
| 4 | 预检每次都报 2–4 个「overlays」，误截「假弹窗图」，`closeOverlays` 点 0 次 | 选择器 `[class*='newsletter']` 命中页脚 3 个静态 newsletter 块；`[role='dialog']` 命中离屏 fixed 抽屉 `#cart-flyout-drawer`、`.store-availability-flyout`（`rect.x == clientWidth`，用 `innerWidth` 判断把 15px 滚动条区算进视口内）；`centerInTarget` 对页头/公告条必然为 false | §8.2 脚本：`vw = document.documentElement.clientWidth` 判视口相交（`ix/iy ≥ 8px`）；弹窗候选仅 `dialog[open]`、overlay-group 内「有子节点且 h>24」的 section、`position:fixed/absolute` 且 `areaRatio ≥ 0.25` 的 `[role=dialog]/modal-like`；排除 `[aria-hidden="true"]`/`[inert]`/`pointer-events:none`；`centerInTarget` 仅对正文区块校验。另记：Lorenza 首页 overlay-group 的 `popup` section 存在但为空占位（h=0、127B、无子节点）→ 记录「该 preset 未配置弹窗」，不要误报为有弹窗 |
| 5 | section 类型出现 `unknown` 或把 `1652725789d0e80496` 当类型名 | 类型正则只允许 `[a-zA-Z0-9_]`，漏了连字符 section（`__product-grid`）；时间戳+哈希的自定义内容 section 没归一化 | §7.2 / toolkit `round-02-inventory.mjs`：正则改 `[a-zA-Z0-9_-]+`；数字开头统一 `custom-<前10位>`，保留 `typeRaw` |
| 6 | 部分截图文字重影/两行公告叠在一起；以为 hero 是轮播但没证据；商品轮播「找不到箭头」 | 公告条在两条文案间做动画（过渡帧两行同时可见）；hero 其实只有 1 张静态且无控制按钮；桌面轮播箭头平时隐藏、hover/操作后才出现 | 新增 §6.4：动态文本容器重叠时等 350–500ms 重截（最多 3 次）并记 `animatedTickerTransition`；hero 隔 6.5s 实测激活标题与控件数判定是否自动轮播；交互轮先 `page.hover()`/`mouse.move()` 让 hover 控件显形再扫描；先扫描 `button/a/summary` 清单（含 `aria-label`/class），注意重复 ID（两个 `#quick-search`）遍历取可见项 |
| 7 | 内页若全量逐区块双端截图会产生 50+ 张图（单页手机 collection 商品网格 7 段、商品详情桌面 5 段） | 没有内页分层规则；长列表/竖排画廊（左图竖排 + 右栏 sticky，Lorenza 商品页 h≈3389）与手机单列网格很占截图 | 新增 §8.4 内页分层：P0（全部商品/专辑详情/商品详情/购物车/搜索/登录）双端全量逐区块；P1（博客/文章/pages/404）双端首屏 + section 清单；用户要求整站级再升级 |
| 8 | 采集中发现的参考站样式差异判断易误判 | ① footer 与公告栏同为 sage 绿（`#d8e1ce`），不是深色页脚；② 手机专辑页商品为**单列大卡**（与通用「默认 2 列」不同）；③ 同商品桌面价 `$355.63/$337.85` 与手机 `$355.55/$337.77` 略有差异 | 写入 §11.5（色值一律按实测）与 §8.4（显式参考覆盖：列数/价格按参考双端记录、用真实 shop 数据与 `formatMoney`，不套通用默认、不硬编码演示价）；两版页头（首页透明叠图 → 滚动白底固定 64px；内页白底固定）再次验证 |

| 9 | 桌面页头被判 `visible:false`、漏采且 `pinnedHeader=0` | Pebble 的 `.shopify-section.__header` 外层 `h=0`，真实 `<header>` 是内部 `absolute` 子元素（`y=30..110`）；滚动后由 `body.header-pinned` 固定在 `0..80`；手机端外层是 `sticky` h=60 | §6.5 + toolkit v3：0 高外壳取可见直接子元素并集；`pinnedHeader` 遍历 header 组内所有 section/header 子块，取 `top≈0` 的最大 `bottom`（Pebble 80/60） |
| 10 | 滚动弹窗被重复计 2 个且关不掉；二次访问不再弹 | `dialog.dialog--modal` 同时命中 `dialog[open]` 与 `[role=dialog]/modal-like`；关闭按钮是拒绝文案 `I'll pay full price`（不匹配 close 正则）；站点有弹窗频控，展示后本会话不再弹 | §6.5 + toolkit v3：按元素去重；Close 正则含 `pay full price/no thanks/maybe later/not now/decline/later/skip`；兜底 `dialog.close()`；弹窗证据首次出现即截图存档并记 `frequencyCapped`；双端弹窗外观在关闭前切视口或另开独立空间，不清 profile |
| 11 | overlay 抽屉/弹窗全被判 `configured:false` | `cart-drawer / search-drawer / quick-add-drawer / popup` 等 overlay-group section 关闭态高 0 是正常表现（内部 dialog/drawer 未展开），不能按高度判断是否配置 | §6.5 + toolkit：记录 `children`/`htmlLen`/`textSample`，通过交互/滚动触发确认；不把存在但空的占位（Lorenza `popup` 127B 无子节点）当已配置弹窗 |
| 12 | 滚动叙事块 + 小条块 + 长页面导致截图量爆炸（Pebble 19 区块 → 桌面 35 张；Lorenza collections 手机 7 段、商品主区桌面 5 段） | 3 个 runway 块各 5 帧（Pebble `scrolling_cards` h2299、`scrolling_card_layered` h2209 含 3 sticky、`testimonials_parallax` h2944）+ 多个 2 段高块 + 70px 小条（`Comfort Products`）+ Lenis/动态布局造成 flowTop 疑似 ±60px 偏差 | §6.5/§15 + toolkit：runway 帧先取状态指纹（激活卡/标题/opacity/transform/热点序号），无状态变化可只截 0/50/100 并记 `stateUnchangedFrames`；<80px 小条按 `tiny` 与相邻合并或只记样式/文本；`shotMeta` 记录实际 `scrollY` 校准；`isTopZone` 放宽 `pinnedHeader + 140`；内页 P0/P1 分层 |

| 13 | Local lively 年龄门 `<modal-box class="popup-age-verification active">`（仅 `Enter` 按钮）完全漏检，`scrollLocked=true` 但 overlays=0；Igloo `modal-opener`（relative 包装）被误判弹窗 | 自定义标签/类名不走 `dialog/role=dialog`；`[class*='modal']` 命中 `modal-opener` 等包装；`top`/相对定位元素 + 面积阈值不足 | v4：候选含 `modal-box/quick-add-modal/custom-popup/modal-dialog/dialog-component` 与 `[role=dialog],[class*=modal],[class*=popup],[id*=popup]`，限 `position:fixed`、面积≥18% 或高≥50% 视口，排除 `modal-opener/trigger/button/link/...`；年龄门点击 `Enter`/确认按钮记 `ageGateConfirmed`；`scrollLocked && overlays==0` 记 `suspectedHiddenOverlay` |
| 14 | Shapes 的抽屉/弹窗挂在 `shopify-section-group-layer-group`（`display:contents`、rect=0、空占位）被归入 main；Local 有 4 个 `shopify-section-popup-age-verification` 等无 `__type` 的隐藏挂载；Athora overlay 组内常驻 `mobile_bottom_navbar`（h58 可见）被误当弹窗，日志刷 15 次误报 | 分组判断只认 `overlay-group`；类型解析只认 `__<type>`；overlay 组内可能有常驻导航条而非弹窗 | v4：任意 `shopify-section-group-<X>-group`（非 header/footer）→ overlay；`display:contents` 检查 fixed 子元素；类型解析支持 `shopify-section-<name>` 直连 ID 与 UUID 缩短；overlay 组内 `bottom-nav/navbar/toolbar/sticky-*` ≤140px 或面积<15% 高<50% 视口 → `persistentBars`（不弹窗、不点关闭、不截弹窗图） |
| 15 | Athora header 下滑时 `top:-60px`（y=-60..0）导致 `pinnedHeader=0`，上滑才回到 0..60；若只看下滑会误判「无粘性页头」 | 主题用「自动隐藏粘性页头」（sticky + top 负值 / transform）只在滚动方向向上时显示 | v4：headerProbe 在 scroll 300（下滑）与再上滑到 250 各测一次，输出 `pinnedHeader` / `revealedPinned` / `autoHideHeader`；下滑截图按 pinnedHeader=0 落点正确；另截上滑页头状态存 `shots/states/` |
| 16 | Shapes 页头 `<data-island class="site-header">`（0 高 wrapper 直接子元素）、Local `<main-header class="site-header">` 导致 `measureHeads` rows 为空 | 页头探测只查 `header` 标签/固定 class；未测 header 组直接子元素 | v4：`consider(h)` + `Array.from(h.children)` + `header, [data-island], [class*='site-header'], [class*='header'], [class*='toolbar']`（限 24 个）可见块；Shapes 正确显示 `data-island.site-header y=-300`（非粘性→pinned 0） |
| 17 | 同为「粘性页头」各主题形态差异大：Pebble 80/60（body.header-pinned + abs 子元素、wrapper h=0）、Lollipop 118/114（sticky 大页头 + 公告滚出）、Athora 0→60（自动隐藏）、Shapes/Local/Igloo 0（真非粘性）；runway 也随视口变化（Athora 桌面 4 个 vs 手机 3 个且集合不同；Pebble 桌面 3 vs 手机 1）；Athora 页面 27148px | 主题各异：页头实现方式、粘性方向、长页叙事块数量不同 | §15.5 六主题冒烟记录；每主题独立实测 `pinnedHeader/revealedPinned`、按视口分别计算 runway 与高度预算；超长页（>15k px）用 Node 侧滚动与分段/状态指纹策略 |

**新增工具与校验**：`references/reference-audit-toolkit/`（4 个 `.mjs` + `config.example.json`，2026-12-28 v4：Lorenza 完整采集 + 六主题（Pebble/Shapes/Local lively/Igloo/Lollipop/Athora quantum）冒烟修正）；采样/采集完运行 `node verify-audit.mjs <auditRoot>` 校验每个可见区块都有 shots/styles/`verified:true`、PNG 尺寸与视口一致、内页 `topScreenshot` 存在。Lorenza 案例实测结果：28/28 区块 verified、32 张首页区块图（17 桌面 + 15 手机）、13 张交互态图、20 份内页清单（55 张内页截图）0 错误通过。Pebble 部分采集（按用户要求未继续深采）验证了 0 高页头外壳、`pinnedHeader=80/60`、滚动弹窗去重与关闭等修正。

---

## 15. 跨主题差异、常见问题预判与高效采集（2026-12-28 自检）

> 用户可能连续给出多个风格完全不同的 Shopify 主题链接（Lorenza 古典衬线奢侈、Pebble 童装柔和、Helix 运动、其它主题风格各异），每个主题、每个组件的样式与交互都不同。**不要指望一套样式或同一套选择器跨主题通用**；每次按本节的「预算 + 自检」法高效采集；用户说「不用采集这些模板」时立即停止扩展采集，只把已发现的流程经验回填 skill。

### 15.1 跨主题 / 跨组件样式隔离原则

1. **每个主题独立测 tokens 与组件样式**：不要带入上一个主题的色板、圆角、字体假设（Helix：白底 + 黑胶囊按钮 + 青柠点缀 + Archivo/Figtree + 16/24px 圆角；Lorenza：米白 `#fcfcfc` + sage `#d8e1ce` 公告栏/页脚 + 赤陶 `#c47961` 无圆角矩形按钮 + Cormorant 衬线/Inter 正文；Pebble：白底页头 + 柔和童装风…）。每次都从 `tokens.json` 与逐区块 `styles` 重新归纳。
2. **同类型组件的不同实例也可能不同样式**：同一主题里 `slideshow` 可能承担多种视觉；Lorenza 3 个 `slideshow` 区块、左右镜像 `products_with_banner`；Pebble `scrolling_cards`/`scrolling_card_layered`/`testimonials_parallax` 都是不同叙事块。用**参数开关**（`align`、`overlayOpacity`、`imagePosition`、`displayMode`、`showButton` 等）覆盖同组件的不同变体，而不是复制多份组件或写死样式。
3. **样式还原必须来自证据**：颜色（含点缀/页脚/公告）、字体与字重、按钮形态（矩形/胶囊/描边）、图片底色与圆角、卡片密度/列数、动效（是否有平滑滚动库 Lenis、header-pinned、scroll runway、视差）都以截图 + 计算样式为准；通用默认值（无眉题、无数量、2 列等）仅在参考未显式展示时使用，并做成可开关字段。
4. **反推组件抽象**：先收集完再抽象；同结构多次出现 → 一个组件多实例；结构相近但内容型态不同（如商品网格 vs 横向轮播）→ 通过 `displayMode`/`columns`/`perView` 参数切换。不要把某一主题特有区块的名称/字段直接变成新组件默认。

### 15.2 未来采集可能遇到的问题 & 预防（问题库）

| 领域 | 可能遇到的问题 | 预防 / 处理 |
|---|---|---|
| 主题页解析 | 页面含多个 `*.myshopify.com`（其它主题推荐）、多个同主题 preset、`/reviews` 子页 | `iframe.src`（点击 View demo 后）优先；只留同主题 `/themes/<theme>/presets/...` 并排除 `/reviews`、`/modal_version_details`；把候选写 `candidateDemoOrigins` |
| 主题页预览 | 主题页 iframe 被 CSS `scale` 成 1200px 设计宽，量出来的尺寸不对 | 不在主题页 iframe 审计；只提取 demoOrigin 后到自己的 Page 按真实视口打开 |
| 视口切换 | CDP 切手机视口瞬间触发弹窗；桌面才能看到的 sticky/弹窗手机不同 | 每次切换视口后先 `detectOverlays()` 再截图；桌面与手机分别建清单、分别截图、分别记 `pinnedHeader` |
| 弹窗 | 滚动/延迟触发；频控导致第二次访问不再出现；关闭按钮是拒绝文案（`I'll pay full price`）或仅图标；重复计数；滚动锁留 `body.style.position:fixed` | 首次出现就截图存档；Close 正则包含拒绝词；`dialog.close()` 兜底；按元素去重；验证 overflow/position 复原；不暴力清 profile；频控记 `frequencyCapped` |
| 页头 | 透明叠首屏 → 滚动白底；粘性由祖先 `.is-sticky` 或 `body.header-pinned` + absolute 子元素实现；外层 `.shopify-section` 高 0；手机页头单独样式 | 在 `scrollY=0` 与 `300` 实测 header 子块矩形；`pinnedHeader` 取 top≈0 最大 bottom；top-zone 用 `flowTop <= pinnedHeader + 140`；页头状态存 `shots/states/` |
| 组类名 | `.shopify-section-group-header-group .shopify-section` 后代选择器匹配不到 | 组类名就在 `.shopify-section` 自身 → `querySelectorAll(".shopify-section")` + `classList.contains(...)` |
| 坐标测量 | `position: sticky` 吸附后 `rect.top + scrollY` 失真；外层 sticky（Helix footer）或 0 高 wrapper；Lenis/动态内容造成 flowTop 漂移 | 同一同步任务内临时 `relative` 量流式盒（仅对 sticky/fixed，量高用原 rect）；0 高 wrapper 取直接可见子元素并集；记录实际 `scrollY`，异常时以截图为准并注明 |
| 滚动脚本 | 在单次 `page.evaluate` 内 `await setTimeout` 渐进滚动，触发 15s `PageEvaluationTimeoutError` | Node 侧逐步 `scrollTo({top, behavior:"instant"})` + Node `sleep`；限制最大滚动 90000px/步长下限 320px；注意 `html.lenis` 与 `scroll-behavior:smooth` |
| 截图 | `fullPage: true` 会把视口临时改 1×1 触发 matchMedia/resize/弹窗；高块顶部被粘性页头遮住或底部漏 | 禁用 fullPage；固定视口 CDP；按 `usable = vh - pinnedHeader` 计算分段；`shotMeta` 记录 PNG 尺寸与实际 scrollY |
| 动态文本/动画 | 公告条/跑马灯过渡帧叠字；误把静态 hero 当轮播；桌面轮播箭头 hover 才出现；自动播放间隔/暂停 | 检查同容器多文本同时可见则 350–500ms 重截；hero 隔 6.5s 读激活标题与控件；交互轮 hover 后再扫控件；记录间隔与 `prefers-reduced-motion` |
| 交互控件 | 重复 ID（两个 `#quick-search`）；图标按钮无文字；自定义元素（`dialog-component`、`custom-popup`）；移动端触发是 `<a>` 不是 `<button>` | DOM 预扫 `tag/class/aria-label`；遍历 `querySelectorAll` 取可见项；用文本/类名/aria 多组选择器兜底；点击后校验真实状态（`dialog.open`、drawer rect、`body` 类） |
| 懒加载与图片 | 未预滚时灰块/破图/透明入场；img `srcset` 选到小图 | 预滚触发前先 Node 侧渐进滚动；每张截图前检查区块内 `img.complete && naturalWidth>0`，最多重试 2–3 次；`currentSrc` 取实际图 |
| 内页 | 只采首页；`/account` 302 到 `/account/login`；prefixed product URL；`/cart` 空态；长列表手机 1 列；价格桌面/手机显示不同舍入；截图爆炸 | 从真实导航/页脚/按钮收路由；P0 全量、P1 首屏+清单；用 404 探测路径；记录两端价格/列数差异（用真实 shop 数据与 `formatMoney`，不硬编码演示价）；手机列数以参考截图为准（Lorenza 专辑页单列） |
| 弹窗占位 | overlay 组 section 存在但为空（Lorenza popup 127B/h0） vs 关闭态高 0（Pebble popup 11KB） | 用 children/htmlLen/textSample 判断；不要只凭 h=0 或 section 存在下结论 |
| 采集预算 | 每次截图/看图过多导致上下文与时间爆炸；工具脚本重复造轮子 | 先用工具包 + DOM 预扫定计划；按 §15.3 控制截图数量；批量 Read + 一次性脚本回写 verified/notes |
| 站点差异 | 选项值是中文/英文不一致、动态选项来自不同接口、只有部分主题有主题编辑器区块 | 采集阶段只记录真实文案/选项/布局；制作阶段按 ShopCC 契约映射（getCollectionRoutes、product-picker、sdk 接口），不把参考站私有字段写进组件 |
| 过程管理 | 用户中途说「不用采集这些模板」或改变范围；多个主题并行 | 立即停止扩展采集/清理未完成的临时审计输出，把已发现流程经验回填 skill；并行的每个主题独立目录与空间，最终统一汇报 |

### 15.3 如何让 AI 高效采集（步骤与预算）

1. **先规划再动手（1 轮）**：`round-01-resolve-demo` 解析真实 demo；同时读取主题页 title/风格速览确认品牌与主题家族。DOM 预扫（1 次 evaluate）列出所有可见按钮/触发器/弹窗/抽屉/轮播/标题/价格格式，打印长度受控清单（≤20 条），据此确定 5–8 个关键交互态，不做盲目探索。
2. **双端清单一次跑完（1 次脚本调用）**：`round-02-inventory` 同时处理 desktop/mobile：弹窗观察、`headerProbe`、清单；立刻查看 `pinnedHeader`、`runway` 数量与 `visibleCount`，决定后续截图预算。
3. **截图计划先算数**：对每个可见区块预计算 shots 数量；用以下减量规则（并在验证门禁里允许）：
   - **runway 区块**：先取状态指纹（`activeIndex`、激活卡片标题、热点序号、进度文字等）；若 0/25/50/75/100% 五帧指纹全相同 → 只留 0/50/100 三帧或 1 帧 + 记录 `stateUnchangedFrames`；有变化则至少 0/50/100（变化剧烈保留 5 帧）。总帧数控制在必要状态数。
   - **静态高区块**分段步长用 `0.8–0.85 × usable`，覆盖首尾即可（`maxY = flowTop + height - vh`）；超过 5 段的列表/网格只截首段、中间代表段、尾段（并在 notes 记未截段范围与 DOM 清单），避免 7 段手机商品网格逐张看图爆上下文。
   - **小条块**（高度 <80px 的纯文字/图标/信任条/间距块）：可与相邻区块合并到同一张视口截图（`sharedWith`）或在 `< 60px` 且无交互时用 `tiny: true` + `text/style` 记录代替单独截图（在交付说明写明）。
   - 每轮 capture 4–8 个区块（或一次跑完但每区块增量写盘），失败可从断点继续。
4. **交互态集中一轮**：桌面/手机各跑一次交互脚本：页头 top vs scrolled、公告轮播/跑马灯、轮播 next（先 hover 让箭头显形）、产品卡 hover、Quick shop/弹窗、移动菜单、搜索/购物车抽屉、页脚折叠；截 `shots/states/` 并写 `interactions.json`；不需要每个交互都截双端，优先关键差异（如移动抽屉/单列布局）。
5. **看图批处理**：每批 5–6 张并行 `Read`，一次写回 `verified/notes/imageReviewed`；对长分段仅需看首段、尾段与中间代表段，但**未看段须在 notes 标 `notRead:true` 并说明原因**（如「part3/4 为重复商品行，已核对 manifest 与 PNG 尺寸」）。禁止只凭「文件存在/字节数 > 0」写 `verified:true`。
6. **内页分层**：P0（全部商品、1 个专辑详情、1 个商品详情，可选购物车/搜索/登录）双端逐区块；P1（博客/文章/pages/联系/404）双端 `00-top.png` + 完整 section 清单；路由从真实 DOM `a[href]` 收集去重（≤80 条），逐个 `goto` 验证标题/状态码/404。
7. **快速工具化**：新主题只改 `audit.config.json`（theme、preset、themeUrl、demoOrigin、spaceName、viewports），不改脚本逻辑；复用 `verify-audit.mjs` 自检；遇到新问题先判断是「主题差异（记录）」还是「流程缺陷（修 toolkit + 文档）」。
8. **采集完自检（必须，10 项）**：
   - 运行 `node verify-audit.mjs <auditRoot>`，`errors: 0`；
   - 每个可见区块 `visible`、`shots`、`styles`、`verified` 齐全；`h=0` 的 header/overlay 是否因外壳造成误判；
   - `pinnedHeader`、顶部区截图是否体现透明/实底页头；粘性页头是否遮挡内容；
   - 弹窗：是否有出现记录/截图/关闭验证；有无错误把页脚 newsletter 或离屏抽屉当弹窗；
   - 动态文本截图无叠字（或已标 `animatedTickerTransition`）；懒加载图无破损（`imgsBad=0`）；
   - 每个高块首尾完整（part 覆盖 `flowTop..flowTop+height`）；runway 帧至少捕捉到全部状态变化；
   - `tokens.json` 已归纳色板/字体/圆角/按钮/布局差异；跨主题不复用旧 tokens；
   - 交互控件/菜单/弹窗触发器已扫全（无文字控件通过 hover/aria/class 找到）；
   - 内页路由表与 P0/P1 清单无遗漏、404 已探测、价格/列数等双端差异已记录；
   - 交付说明写清覆盖范围、未看/未覆盖项与原因（自检结论写入 `manifest.json` 的 `selfCheck` 或交付消息，不额外生成多余 `.md`）。

### 15.4 自检记录（Lorenza + Pebble 实战）

- **Lorenza suede（完整）**：`verify-audit` 0 错误；28/28 区块 verified；首页桌面 17 张 + 手机 15 张（含 05/10/13 分段）；交互态 13 张（页头、公告、轮播 next、hover、搜索、购物车、Quick shop、移动菜单、页脚折叠）；内页 20 份清单 55 张（P0 三个页面全量双端、P1 七个页面/404 首屏）；tokens/交互/弹窗齐全。
- **Pebble（仅部分，按用户要求停止深采）**：验证了 v3 修正——桌面 `pinnedHeader=80`（`body.header-pinned` + 绝对定位 `<header>`，外层 section h=0 不再漏采，header 有效 h=110）；手机 `pinnedHeader=60`；19 个可见区块含 3 个 runway（`scrolling_cards` 2299、`scrolling_card_layered` 2209/3 sticky、`testimonials_parallax` 2944）、4 个 overlay 抽屉/弹窗、多个 70px 小条与 timestamp custom_section；桌面滚动 ~4320px 触发原生 `dialog.dialog--modal` 订阅弹窗（去重、拒绝式关闭 `I'll pay full price`、频控），桌面首屏截图 35 张生成成功但按用户要求未继续手机/内页与全量看图，相关模板审计输出已清理。
- **六主题冒烟（2026-12-28，Pebble/Shapes/Local lively/Igloo/Lollipop/Athora quantum）**：每个只做 resolve + 双端 inventory + 弹窗/页头探测（不做区块截图/内页/组件），结果见 §15.5；证据在项目 `reference-audit/smoke/<theme>-<preset>/` 的 `resolve-demo.json`、`sections.desktop.json`、`sections.mobile.json`、`popups.json` 与 `summary.json`。v4 工具包验证通过：Local 年龄门识别并确认、Igloo 误报消除、Shapes layer-group/自定义页头标签、Athora auto-hide header/persistent bar 分类。

### 15.5 六主题冒烟验证结果（2026-12-28，仅 resolve + 双端清单 + 弹窗/页头探测）

> 方法：每个主题只运行修正版 `round-01-resolve-demo.mjs` 与 `round-02-inventory.mjs`（双端 `viewportsToAudit`），不逐区块截图、不采内页、不建组件；目的是验证工具包对不同主题结构/弹窗/页头形态的适应性并找新坑。证据存于项目 `reference-audit/smoke/<theme>-<preset>/`（`resolve-demo.json`、`sections.desktop.json`、`sections.mobile.json`、`popups.json`、`inventory-v4.log`）与汇总 `reference-audit/smoke/summary.json`。

| 主题 / preset | 真实 demo（iframe.src 优先） | 页面高 桌面/手机 | pinnedHeader 下滑/上滑 | 可见区块（桌/手）与 runway | overlay 组 / 弹窗探测发现 |
|---|---|---|---|---|---|
| Pebble / pebble | `https://pebble-little.myshopify.com` | 17006 / 12166 | 80 / 80（桌）· 60 / 60（手） | 19 / 19；runway 桌面 3（scrolling_cards 2299、scrolling_card_layered 2209[3 sticky]、testimonials_parallax 2944）/ 手机 1（scrolling_card_layered 1693） | overlay 组 4（cart/search/quick-add/popup 关闭态 h=0）；滚动触发原生 `dialog.dialog--modal` 订阅弹窗（频控）；Lenis；0 高 wrapper + `body.header-pinned` |
| Shapes / shapes | `https://shapes-preset-pantry.myshopify.com` | 11578 / 12375 | 0 / 0（真非粘性） | 17 / 17；runway 0 | `shopify-section-group-layer-group`（cart-drawer / promo-popup / age-check，`display:contents`，demo 中空占位）；header 是 0 高 wrapper 的 `data-island.site-header`（absolute h70 滚出，非粘性）；footer 组含 footer + `hero_logo` 大 Logo（合法） |
| Local / lively | `https://local-theme-lively.myshopify.com` | 10683（关闭年龄门后）/ 11054 | 0 / 0（`main-header.site-header--absolute` 滚出） | 14 / 14；runway 0 | **加载即弹年龄验证门** `<modal-box id=modal-popup-age-verification class="popup-age-verification active">`（fixed 全屏，`body.modal-opened` + `overflow:hidden`，仅 `Enter`）→ v4 识别并 `ageGateConfirmed` 关闭；另有 popups / exit-intent-popup / store-selector 隐藏挂载在 main；UUID 型自定义 section |
| Igloo / igloo | `https://igloo-theme.myshopify.com` | 9024 / 8943 | 0 / 0（header 静态滚出） | 17 / 17；runway 0 | 无 overlay 组；曾把 `<modal-opener class="product__modal-opener--image">`（relative 386×520）误判弹窗 → v4 排除 opener/非 fixed；存在 `<quick-add-modal>`（默认 hide-popup） |
| Lollipop / lollipop | `https://lollipop-theme.myshopify.com` | 11901 / 9326 | 118 / 118（桌）· 114 / 114（手） | 19 / 19；runway 0（product_comparison_table 有 1/3 个 sticky 子元素） | overlay 组 1（newsletter-popup）；桌面 load+1s 检测到 fixed `modal-like` div（`role=dialog` 面积 1，`Subscribe To Our Newsletter…`），`.btn-close[aria=Close]` 关闭成功；桌面关闭后手机因频控未再弹；区块含 quiz/shoppable_videos/wave_marquee×2/comparison_banner 等 |
| Athora / quantum | `https://athora-theme-quantum.myshopify.com` | 27148 / 21756 | 0 / 60（桌）· 0 / 60（手）→ `autoHideHeader:true` | 24 / 24；runway 桌面 4（scrolling_hero_media_grid 4950、hero_stack_scroll 2460、shop_the_look 3230、media_and_text_block 1620）/ 手机 3（featured_product 变 runway，集合不同） | overlay 组 4（cart/search/promo_popup/mobile_bottom_navbar）：手机 `mobile_bottom_navbar` 可见 h58 → 归 `persistentBars` 不误报；`promo_popup` 为原生 `dialog.hdt-dialog.hdt-modal`，滚动至 ~17280px 才触发，`aria=Close` 按钮可关；header 下滑 `top:-60px` 隐藏、上滑固定 0..60 |

**冒烟新增的通用结论**：
1. 主题 demo 域名必须取点击 View demo 后的 `iframe.src`（igloo 主题页 HTML 还混着 `ea3769-2`、`imprint-plastic` 两个其它演示域名；shapes/local 的 iframe 列表包含 YouTube 嵌入）；同主题 preset 列表要按 `/themes/<theme>/presets/` 过滤并排除 `/reviews`。
2. 「有无弹窗 / 有无粘性页头」都不能靠单一假设：弹窗可能是自定义标签（`modal-box`）、relative 包装（`modal-opener` 非弹窗）、`layer-group`/`display:contents`、main 内挂载、滚动深处触发、频控只出现一次；页头可能 0 高 wrapper + 自定义标签、`is-sticky`/`header-pinned`、自动隐藏 sticky（上滑才显）、或完全非粘性。必须用 v4 的候选/排除规则与双方向实测。
3. 超长页与叙事块常见：Athora 27k px / 4 个 runway、Pebble 17k px / 3 个；且 runway 集合按视口不同（Athora 桌面 4 vs 手机 3、Pebble 桌面 3 vs 手机 1）→ 清单、截图预算与状态指纹必须按视口独立计算（§15.3）。
4. 六主题都是不同的风格/组件体系（Pebble 童装柔和、Shapes 复古零食 Hella Goods、Local 酒类 LIVELY WINES、Igloo 通用、Lollipop 美妆、Athora 综合大首页），再次说明 tokens/组件样式必须每主题独立实测、不跨主题套用（§15.1）。

