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
├─ manifest.json              主题/preset/URL、demo origin、双端视口、页面路由、生成时间、覆盖率统计
├─ tokens.json                :root CSS 变量全量 + 字体/色板/圆角/按钮实测汇总
├─ popups.json                弹窗与浮层清单：触发条件、DOM、关闭方式、滚动锁状态、截图路径
├─ sections.desktop.json      桌面端逐区块清单（含 h=0 项、visible、flowTop、height、stickyInner、styles、shots、verified、notes）
├─ sections.mobile.json       手机端逐区块清单（独立生成）
├─ interactions.json          hover/点击/选项卡/色卡/弹窗/抽屉/热点/轮播等交互状态记录
├─ pages/<pageKey>.desktop.json / .mobile.json   内页逐区块清单
└─ shots/
   ├─ desktop/NN-<slug>.png / NN-<slug>-part2.png / NN-<slug>-p50.png
   ├─ mobile/NN-<slug>.png ...
   ├─ popups/<slug>.png
   ├─ states/<slug>-<state>.png
   └─ pages/<pageKey>-<viewport>/NN-<slug>.png
```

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

### 5.4 参考脚本：round-01-resolve-demo.mjs（主题页解析，实测可用）

```js
// round-01-resolve-demo.mjs
// 用法（PowerShell）：ego-browser nodejs -e "await import('file:///C:/Users/<user>/ego/round-01-resolve-demo.mjs')"
const outDir = "C:/Users/<user>/ego/ref-audit/helix-helix";
const fs = await import("node:fs/promises");
await fs.mkdir(outDir, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const task = await createTaskSpace("ref-audit-helix-helix");
const page = task.page("p1");
await page.goto("https://themes.shopify.com/themes/helix/presets/helix?surface_detail=shoes&surface_inter_position=1&surface_intra_position=20&surface_type=industry");
await sleep(2500);

const before = await page.evaluate(() => ({
  title: document.title,
  presets: Array.from(new Set(Array.from(document.querySelectorAll("a[href*='/presets/']")).map((a) => a.href.split("?")[0]))),
  demoUrls: Array.from(new Set((document.documentElement.innerHTML.match(/https?:\/\/[a-z0-9-]+\.myshopify\.com[^"'\s<>\\]*/gi) || []).map((u) => u.split("?")[0]))),
  iframeSrc: Array.from(document.querySelectorAll("iframe")).map((f) => f.src),
  viewDemoBtn: (() => {
    const b = Array.from(document.querySelectorAll("button")).find((x) => /view demo/i.test(x.innerText || ""));
    return b ? { text: b.innerText.trim(), action: b.getAttribute("data-action"), disabled: b.disabled } : null;
  })(),
}));

const clicked = await page.evaluate(() => {
  const b = Array.from(document.querySelectorAll("button")).find((x) => /view demo/i.test(x.innerText || ""));
  if (!b) return false;
  b.click();
  return true;
});
await sleep(3500);

const after = await page.evaluate(() => ({
  iframeSrc: Array.from(document.querySelectorAll("iframe")).map((f) => f.src),
  shopifyOrigins: Array.from(new Set((document.documentElement.innerHTML.match(/https?:\/\/[a-z0-9-]+\.myshopify\.com[^"'\s<>\\]*/gi) || []).map((u) => new URL(u).origin))),
}));

const manifest = {
  theme: "helix",
  preset: "helix",
  before,
  clickedViewDemo: clicked,
  after,
  demoOrigin: after.shopifyOrigins[0] || before.demoUrls[0] || (after.iframeSrc.find((s) => s.includes(".myshopify.com")) || ""),
  capturedAt: new Date().toISOString(),
};
await fs.writeFile(`${outDir}/resolve-demo.json`, JSON.stringify(manifest, null, 2), "utf8");
console.log(JSON.stringify(manifest, null, 2));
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

// 2) 渐进滚动一遍：触发懒加载图片与入场动画
await page.evaluate(async () => {
  const step = Math.round(innerHeight * 0.8);
  const total = document.documentElement.scrollHeight;
  for (let y = 0; y <= total; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 180));
  }
  window.scrollTo(0, 0);
});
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

### 7.2 清单采集脚本（round-03-inventory.mjs）

```js
// round-03-inventory.mjs：分别生成 desktop / mobile 两份区块清单
// 用法（PowerShell）：ego-browser nodejs -e "await import('file:///C:/Users/user/ego/round-03-inventory.mjs')"
const outDir = "C:/Users/user/ego/ref-audit/helix-helix";
const fs = await import("node:fs/promises");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const task = await useTaskSpace("ref-audit-helix-helix");
const page = task.page("p1");

const viewports = [
  { name: "desktop", width: 1440, height: 900, mobile: false },
  { name: "mobile", width: 390, height: 844, mobile: true },
];

for (const vp of viewports) {
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
  try {
    await page.goto("https://helix-theme-shoes.myshopify.com/");
  } catch (e) {
    console.log(vp.name, "goto warning:", String(e).slice(0, 140));
  }
  await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
  await page.waitForFunction(() => document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);

  // 渐进滚动触发懒加载与动画
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.8);
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y <= total; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 180));
    }
    window.scrollTo(0, 0);
  });
  await sleep(700);

  const sections = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll(".shopify-section"));
    const viewportH = innerHeight;
    const list = [];
    nodes.forEach((el, index) => {
      const cs = getComputedStyle(el);
      const id = el.id || "";
      const cls = String(el.className || "");
      const group = /shopify-section-group-overlay-group/.test(cls) ? "overlay"
        : /shopify-section-group-header-group/.test(cls) ? "header"
        : /shopify-section-group-footer-group/.test(cls) ? "footer" : "main";
      const typeMatch = id.match(/__([a-zA-Z0-9_]+?)_[A-Za-z0-9]+$/) || id.match(/__([a-zA-Z0-9_]+)$/);
      const type = typeMatch ? typeMatch[1] : (id.includes("__header") ? "header" : id.includes("__footer") ? "footer" : "unknown");

      // 测量流式盒子（同一同步任务内临时中和外层 sticky/fixed）
      const prevStyle = el.getAttribute("style");
      const pos = cs.position;
      if (pos === "sticky" || pos === "fixed") el.style.setProperty("position", "relative", "important");
      const rect = el.getBoundingClientRect();
      const flowTop = Math.round((rect.top + window.scrollY) * 10) / 10;
      const height = Math.round(rect.height * 10) / 10;
      if (prevStyle === null) el.removeAttribute("style");
      else el.setAttribute("style", prevStyle);

      const visible = cs.display !== "none" && cs.visibility !== "hidden" && height > 0;
      const stickyKids = Array.from(el.querySelectorAll("*")).slice(0, 80).filter((k) => getComputedStyle(k).position === "sticky").slice(0, 3)
        .map((k) => ({ tag: k.tagName.toLowerCase(), cls: String(k.className).slice(0, 80), h: Math.round(k.getBoundingClientRect().height) }));

      const cleanText = (s) => String(s || "").replace(/\s+/g, " ").trim();
      // 只取可见正文文本，避免 <style>/<script> 文本混入
      const clone = el.cloneNode(true);
      clone.querySelectorAll("script, style, noscript, template").forEach((n) => n.remove());
      const text = cleanText(clone.textContent).slice(0, 320);

      list.push({
        index: index + 1,
        id,
        type,
        group,
        cls: cls.slice(0, 120),
        visible,
        position: pos,
        flowTop,
        height,
        hasStickyInner: stickyKids.length > 0,
        stickyKids,
        isRunway: stickyKids.length > 0 && height > viewportH * 1.5,
        textSample: text,
      });
    });
    return {
      viewport: { innerWidth, innerHeight, clientWidth: document.documentElement.clientWidth, scrollHeight: document.documentElement.scrollHeight },
      total: list.length,
      visibleCount: list.filter((s) => s.visible && s.group !== "overlay").length,
      sections: list,
    };
  });

  await fs.writeFile(`${outDir}/sections.${vp.name}.json`, JSON.stringify(sections, null, 2), "utf8");
  console.log(vp.name, "sections:", sections.total, "visible:", sections.visibleCount, "runway:", sections.sections.filter((s) => s.isRunway).length);
}

await page.cdp("Emulation.clearDeviceMetricsOverride");
```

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

### 8.2 逐区块截图 + 样式 + 看图脚本（round-04-capture-sections.mjs）

脚本按批次运行（每轮改 `START` / `END`，建议每轮 4–6 个区块，避免单次命令超时），结果累积合并进 `sections.<viewport>.json` 对应 `index` 条目里：

```js
// round-04-capture-sections.mjs：逐区块截图 + 计算样式 + 预检
// 每轮只改下面三个常量：VIEWPORT / START / END
const VIEWPORT = "desktop"; // 或 "mobile"
const START = 1;            // 起始 index（含，按清单 index，从 1 开始）
const END = 6;              // 结束 index（含）
const SHOT_DIR = `C:/Users/user/ego/ref-audit/helix-helix/shots/${VIEWPORT}`;
const OUT_FILE = `C:/Users/user/ego/ref-audit/helix-helix/sections.${VIEWPORT}.json`;

const fs = await import("node:fs/promises");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const vp = VIEWPORT === "mobile" ? { width: 390, height: 844, mobile: true } : { width: 1440, height: 900, mobile: false };

const task = await useTaskSpace("ref-audit-helix-helix");
const page = task.page("p1");
await page.cdp("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
try {
  await page.goto("https://helix-theme-shoes.myshopify.com/");
} catch (e) {
  console.log("goto warning:", String(e).slice(0, 120));
}
await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
await page.waitForFunction(() => document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);
// 预热滚动一遍触发懒加载
await page.evaluate(async () => {
  const step = Math.round(innerHeight * 0.8);
  for (let y = 0; y <= document.documentElement.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 150));
  }
  window.scrollTo(0, 0);
});
await sleep(500);

const manifest = JSON.parse(await fs.readFile(OUT_FILE, "utf8"));

// 关闭可见弹窗（通过其真实关闭按钮；失败时尝试 Escape）
async function closePopups() {
  const before = await page.evaluate(() => {
    const vis = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 24 && r.height > 24 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05;
    };
    const dlg = Array.from(document.querySelectorAll("dialog[open], dialog-component, custom-popup, [role='dialog']")).find(vis);
    if (!dlg) return { open: false };
    const btn = Array.from(dlg.querySelectorAll("button")).find((b) => {
      const t = (b.getAttribute("aria-label") || "") + " " + String(b.className || "") + " " + (b.innerText || "");
      return /close|关闭|dismiss|×/i.test(t) && vis(b);
    });
    if (btn) { btn.click(); return { open: true, via: "click:" + String(btn.className).slice(0, 60) }; }
    return { open: true, via: "none" };
  });
  if (before.open) {
    await sleep(350);
    await page.keyboard.press("Escape").catch(() => null);
    await sleep(300);
  }
  return before;
}

async function preflight() {
  return page.evaluate(() => {
    const vis = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 24 && r.height > 24 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05;
    };
    const overlays = Array.from(document.querySelectorAll("dialog[open], dialog-component, custom-popup, [role='dialog']")).filter(vis).map((el) => String(el.className).slice(0, 80));
    const locked = getComputedStyle(document.body).overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden" || getComputedStyle(document.body).position === "fixed";
    return { overlays, locked, scrollY: Math.round(scrollY) };
  });
}

async function captureStyles(index) {
  return page.evaluate((idx) => {
    const sections = Array.from(document.querySelectorAll(".shopify-section"));
    const el = sections[idx - 1];
    if (!el) return null;
    const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
    const pick = (node, props) => {
      const cs = getComputedStyle(node);
      const out = {};
      for (const p of props) out[p] = cs[p];
      return out;
    };
    const box = (node) => { const r = node.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
    const isShown = (node) => { const r = node.getBoundingClientRect(); const cs = getComputedStyle(node); return r.width > 4 && r.height > 4 && cs.display !== "none" && cs.visibility !== "hidden"; };
    const root = pick(el, ["backgroundColor", "backgroundImage", "color", "fontFamily", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "marginTop", "marginBottom", "borderRadius", "position", "overflow", "display"]);
    const headings = Array.from(el.querySelectorAll("h1,h2,h3")).filter(isShown).slice(0, 3).map((n) => ({ tag: n.tagName.toLowerCase(), text: clean(n.textContent).slice(0, 120), ...pick(n, ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "textTransform", "color"]) }));
    const paragraphs = Array.from(el.querySelectorAll("p")).filter(isShown).slice(0, 2).map((n) => ({ text: clean(n.textContent).slice(0, 160), ...pick(n, ["fontFamily", "fontSize", "fontWeight", "lineHeight", "color"]) }));
    const buttons = Array.from(el.querySelectorAll("a,button")).filter(isShown).filter((n) => {
      const cls = String(n.className || ""); const cs = getComputedStyle(n);
      return /btn|button|cta/i.test(cls) || cs.backgroundColor !== "rgba(0, 0, 0, 0)";
    }).slice(0, 3).map((n) => ({ text: clean(n.textContent).slice(0, 40), ...box(n), ...pick(n, ["backgroundColor", "color", "borderRadius", "fontSize", "fontWeight", "paddingTop", "paddingLeft", "borderTopWidth", "borderTopColor"]) }));
    const images = Array.from(el.querySelectorAll("img")).filter(isShown).slice(0, 4).map((n) => {
      const parentBg = n.parentElement ? getComputedStyle(n.parentElement).backgroundColor : "";
      return { src: String(n.currentSrc || n.src || "").slice(0, 150), naturalWidth: n.naturalWidth, naturalHeight: n.naturalHeight, loaded: n.complete && n.naturalWidth > 0, ...box(n), ...pick(n, ["objectFit", "borderRadius"]), parentBg };
    });
    const badges = Array.from(el.querySelectorAll("[class*='badge'],[class*='pill'],[class*='tag'],[class*='label']")).filter(isShown).slice(0, 4).map((n) => ({ text: clean(n.textContent).slice(0, 30), ...pick(n, ["backgroundColor", "color", "borderRadius", "fontSize"]) }));
    const prices = Array.from(el.querySelectorAll("[class*='price']")).filter(isShown).slice(0, 3).map((n) => ({ text: clean(n.textContent).slice(0, 40), ...pick(n, ["color", "fontSize", "fontWeight"]) }));
    const pseudo = (n) => {
      if (!n) return null;
      const b = getComputedStyle(n, "::before"); const a = getComputedStyle(n, "::after");
      const info = (cs) => cs && cs.content !== "none" && cs.content !== "normal" ? { content: cs.content, width: cs.width, height: cs.height, backgroundColor: cs.backgroundColor, borderRadius: cs.borderRadius, transform: cs.transform } : null;
      return { before: info(b), after: info(a) };
    };
    const firstHeading = Array.from(el.querySelectorAll("h1,h2,h3")).find(isShown) || null;
    const links = Array.from(new Set(Array.from(el.querySelectorAll("a[href]")).slice(0, 30).map((a) => clean(a.textContent).slice(0, 30) + " -> " + a.getAttribute("href")))).slice(0, 15);
    return { root, pseudo: { section: pseudo(el), heading: pseudo(firstHeading) }, headings, paragraphs, buttons, images, badges, prices, links };
  }, index);
}

const headerInfo = await page.evaluate(() => {
  const h = document.querySelector(".shopify-section-group-header-group .shopify-section");
  if (!h) return { h: 0, pos: "none" };
  const cs = getComputedStyle(h); const r = h.getBoundingClientRect();
  return { h: Math.round(r.height), pos: cs.position };
});
const headerOffset = (headerInfo.pos === "fixed" || headerInfo.pos === "sticky") ? headerInfo.h : 0;

for (const sec of manifest.sections) {
  if (sec.index < START || sec.index > END) continue;
  if (!sec.visible || sec.height <= 0 || sec.group === "overlay") continue;

  const slug = `${String(sec.index).padStart(2, "0")}-${sec.type.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
  const shots = [];

  const shootAt = async (docY, suffix) => {
    await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, Math.round(docY)));
    await sleep(420);
    let pre = await preflight();
    if (pre.overlays.length > 0) { await closePopups(); await sleep(250); pre = await preflight(); }
    // 等区块内图片加载（最多 ~1.8s）
    for (let attempt = 0; attempt < 3; attempt++) {
      const pending = await page.evaluate((idx) => {
        const el = Array.from(document.querySelectorAll(".shopify-section"))[idx - 1];
        if (!el) return 0;
        return Array.from(el.querySelectorAll("img")).filter((im) => !(im.complete && im.naturalWidth > 0) && im.getAttribute("src")).length;
      }, sec.index);
      if (pending === 0) break;
      await sleep(600);
    }
    const file = `${SHOT_DIR}/${slug}${suffix}.png`;
    await page.screenshot({ path: file });
    shots.push(file);
    return pre;
  };

  try {
    if (sec.isRunway) {
      const run = Math.max(1, sec.height - vp.height);
      for (const p of [0, 0.25, 0.5, 0.75, 1]) {
        await shootAt(sec.flowTop + Math.round(run * p), `-p${Math.round(p * 100)}`);
      }
    } else if (sec.height <= vp.height * 0.98) {
      await shootAt(sec.flowTop - headerOffset, "");
    } else {
      const step = Math.round(vp.height * 0.78);
      let part = 1;
      for (let y = sec.flowTop - headerOffset; y < sec.flowTop + sec.height - vp.height + headerOffset; y += step) {
        await shootAt(y, `-part${part++}`);
      }
    }
    const styles = await captureStyles(sec.index);
    Object.assign(sec, { shots, styles, verified: false, notes: "" });
    console.log("captured", sec.index, sec.type, "shots:", shots.length);
  } catch (e) {
    Object.assign(sec, { shots, error: String(e).slice(0, 200) });
    console.log("ERROR", sec.index, sec.type, String(e).slice(0, 160));
  }
}

await fs.writeFile(OUT_FILE, JSON.stringify(manifest, null, 2), "utf8");
console.log("saved", OUT_FILE);
```

**看图验收**：跑完一轮后，用 Read 工具打开刚刚生成的 5–8 张 PNG，逐张核对 8.1 的检查项，再把对应区块的 `verified: true` 与 `notes` 写回 `sections.<viewport>.json`（用一小段 Python/Node 脚本或 Read+Edit 更新均可）。**未经看图不得置 `verified: true`。**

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
