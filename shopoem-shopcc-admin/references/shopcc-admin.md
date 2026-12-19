# ShopCC 后台（admin2.shopcc.top）

以 honghepeptide 为例，2026-12 实测。所有路径默认相对当前后台域名。

## 1. 实操店铺参数与登录态

- 后台：`https://admin2.shopcc.top/#/`
- `shopId = 2126983050835935232`；`decorationId = 2126983053918748672`（店铺 honghepeptide.com）
- 登录态：`JSON.parse(sessionStorage.getItem("shopcc.workspace-v2.session"))` → `.token`（43 位字符串）；另有 `sessionStorage["shopcc.workspace-v2.store"]`、`localStorage["shopcc.workspace-v2.appearance"]`
- 后台 API 鉴权头：`Authorization: Bearer <token>`（`page.fetch` 默认不带 header，要显式传）。token 会过期，每次现读。
- API 前缀：`/admin-api/workspace/stores/{shopId}/...`；**装修保存走另一个 RPC 入口 `/storefront-v2/workspace/api`**（见 §6）。

## 2. 后台路由地图（hash 路由，除注明外都带 `?shop={shopId}`）

```
工作台          #/
订单            #/orders/all  #/orders/draft  #/orders/recovery
商品            #/products/all  #/products/collections  #/products/product-tags  #/products/bundles
客户            #/customers/list  #/customers/tags  #/customers/messages
                #/customers/buyer-reviews（客户评价·真实评价）  #/customers/reviews（后台评价）
增长与数据      #/analytics/overview/summary  #/analytics/traffic/funnel  #/analytics/sales/payment  #/analytics/pixels
营销            #/marketing/coupons  #/marketing/order-promotions  #/marketing/recovery
                #/marketing/email-marketing  #/marketing/email-records  #/marketing/subscription-rules
我的店铺        店铺装修  #/storefront/decoration?shop=…   （编辑页 #/storefront/decoration/edit/{decorationId}?shop=…）
                域名管理  #/storefront/domains
                首页 SEO  #/storefront/home-seo
                店铺基础与本地化  #/storefront/profile
                商店货币  #/storefront/currencies
                市场配置  #/storefront/markets
                斗篷      #/storefront/access
支付与物流      支付方式  #/commerce/payments
                配送与运费  #/commerce/shipping-methods
                结账设置  #/commerce/checkout
                税费规则  #/commerce/tax
内容            商店文章  #/content/articles   博客  #/content/blogs
                导航      #/content/navigation （编辑页 #/content/navigation/edit/{menuId}?shop=…）
                媒体库    #/media/images
AI              #/ai/mcp-tasks
插件中心        #/plugins/installed
```

## 3. 常用后台 API（实测）

以下全部相对 `https://admin2.shopcc.top/admin-api/workspace/stores/{shopId}`：

| 用途 | 方法 / 路径 | 说明 |
|---|---|---|
| 店铺资料 | `GET` / `PATCH /settings/profile` | PATCH 生效。body 例：`{"name":"Honghe Peptide","favicon":"https://cdn.shopcc.top/media/2026/12/6f0f942c-....webp"}`。GET 返回 `{name, senderName, customerEmail, favicon, timezone, currencyFormat, currencyId, autoCurrencyByBrowserLanguage}` |
| 首页 SEO | `GET /content/home-seo` 可用；**`PUT /content/home-seo` 恒 500** | 原值 payload 也 500，别重试。SEO 标题只能尝试走装修设计数据（`state.seo` / `seoBases`） |
| 导航列表 | `GET /content/navigation?page=1&size=50&keyword=` | 菜单树（含页尾菜单 `917479052774752882`） |
| 单个菜单 | `GET /content/navigation/{menuId}` | 返回 headerJson 菜单树 |
| 文章列表 | `GET /articles?page=1&size=50` | ⚠️ 不带 `content` 前缀；`/content/articles`、`/content/blogs` 是 403 |
| 装修列表 | `GET /decorations?page=1&size=100` | |
| 打编辑器 | `POST /decorations/{id}/editor` | 返回 editor2.shopcc.top 带 token 的编辑器 URL |

- 菜单项里 `typeValue="商店文章"` 之类但没连到真实文章时，前台 resolvedLink 为空 → 死链。

## 4. 前台（storefront）只读 API（`https://honghepeptide.com`）

`/api/shop/info`（店名、favicon）、`/api/collection/list`、`/api/product/list-page`（POST `{page, pageSize}`，每页上限 12）、`/api/payment/methods`、`/api/shipping/methods`、`/api/article/detail?slug=...`、`/api/shop-menu-navigation/get?id={menuId}`

## 5. 装修编辑器（核心）

### 数据模型

- 店铺 = 一组 `page`：`{id, route, pageName, components, settings, seo}`
- route 形态：`"/"`、`"/collections"`、`"/collections/all"`、`"/collections/{}"`、`"/products/{}"`、`"/search"`、`"/cart"`、`"/checkout"`、`"/account/login"`、`"/account"`、`"/account/orders/{}"`、`"/payment-result/{}"`、`"/article/{}"`、`"/blog/{}"`、`"/page/certificates"`（本次 15 个页面；以 `ed.state.pages` 实时枚举为准）
- 每个 page 的 `components` 是有序数组：系统组件（如 `cmp 74`、`2130998578480701443 classic-article-content`、`2130998578480701444 classic-blog-content`）或自定义代码组件 `custom-inline-*`；元素有 instanceId / componentId / params / enabled。
- 自定义代码组件的 HTML/CSS 存在 `htmlCode` / `cssCode`，**默认不在 `state.blocks` 里**，必须用 `getFullComponent(block)` / `codeFor(block)` 取。

### 页面内 store：`window.__shopccEditor.editor`（装修编辑页里）

- 读：`ed.state` → `{pages, components, blocks(当前页组件), settings, seo, review:{globals, seoBases, ...}, page, selected, dirty, codeDrafts}`
- 动作：
  - `selectPage(id)`、`selectComponent(id)`
  - `updateBlock(instanceId, {params | enabled | load})`（标 dirty）
  - `updatePage("seo" | "settings" | "pageName" | "route", val)`
  - `updateCode(instanceId, "htmlCode" | "cssCode" | "jsCode", code)`
  - `getFullComponent(block)`、`codeFor(block)`
  - `save()`、`publishBatch`、`action("publish")`、`newPage`、`reload()`

### 标准保存 → 发布流程（实测）

1. `updateBlock(...)` / `updatePage(...)` / `updateCode(...)` 改动
2. `await ed.save()`（顶部提示「装修已保存。点击「更新线上」后…」）
3. 点 `.rd-publish-button`（显示「待发布」）
4. 弹窗「确认更新线上」→ 点按钮「更新线上」
5. 等 2~4 秒，页面顶部显示「已更新线上 / 已发布」
6. 重新加载页面确认

### 底层保存请求（了解形态即可；平时优先用 store，避免 expectedVersion 冲突）

```
POST https://admin2.shopcc.top/storefront-v2/workspace/api
headers: Content-Type: application/json
         X-ShopCC-Editor: "1"
         X-ShopCC-Workspace-Shop: {shopId}
         X-ShopCC-Workspace-Decoration: {decorationId}
body:
{"operation":"design.save","args":{"query":{},"body":{
  "expectedVersion": "...",
  "preferences": {"theme": {...}, "seo": {...}, "globals": {...}, "sharedCodes": {...}, "seoBases": {...}},
  "pages": [{"clientId": "...",
             "page": {"id": "...", "expectedVersion": "...", "route": "/", "pageName": "Home",
                      "components": [...], "settings": {...}, "seo": {...}},
             "codeDrafts": {...}}],
  "publish": false, "requestId": "..."}}}
```

- `save()` 只保存编辑器草稿；必须「更新线上」才会到绑定域名 honghepeptide.com。

## 6. 普通表单页面 & 抓包套路

- 「店铺基础与本地化」「首页 SEO」「导航」等都是普通 SPA 表单：点 UI 操作，或照抓到的 PATCH/PUT 直接发 `fetch`。
- 改完用前台 GET 验证（例：PATCH profile 后 `GET /api/shop/info` 应返回新 name / favicon）。

## 7. 本次 honghepeptide 的审查结论与现状（背景资料）

用户明确约束：**支付与 COA 相关信息不要改**；其余内容可直接在后台改；悬浮客服删除 email、只留 WhatsApp。

- 待改（第二轮被打断时尚未完成）：
  - 首页 `code-10` 悬浮客服 contacts 4 项（3 个 WhatsApp：Juse `wa.me/14048206664`、Lily `wa.me/447856111454`、Cohen `wa.me/85268294414` + 第 4 项 email `dougu5582635535749@163.com` 要删）
  - 首页 `code-2` 主图 heading "Peptides that arrive with" + headingAccent "proof."（h1 缺空格）、facts 53 / 8 / ≥99.2%
  - 首页 `code-7` 数字 53 / 8 / 99.42% / 24h 与 note；`code-8` FAQ（items[0] 运输问题挂了 COA 答案、items[1] 含 "unconditional, full refund"、items[2] 支付勿动、items[3] 3–5 天）
  - 首页 `code-9` 页尾 brandName "Honghe Peptide "（尾随空格）、copyrightText "© 2026 DG-Peptide. Research use only."、legalLinks `/pages/terms|privacy|shipping`（404）、navLinks、menuNavigationId `917479052774752882`
  - `/collections` 的 `code-1` 空自定义组件（整页空白）
  - `/account` 个人中心 componentId `2133102369452326996` 里硬编码 KIMBERDY；`/account/login` code-9（componentId `2133102369452326998`，heading "Create an account"、brandName "Honghe Peptide "、subheading 双空格）
  - `/products/{}` 客户评价 componentId `2133102369452327036` 是组件内置 DEMO 评论
  - `/article/{}` 与 `/blog/{}` 的 main 是系统组件 `cmp 74` 占位（真实文章在 `/api/article/detail?slug=...`）；系统组件 catalog 有 `2130998578480701443 classic-article-content`、`2130998578480701444 classic-blog-content`
  - SEO：`state.seo`(home) `{title:"Home | dgpeptide", description:"Browse products and collections in our store."}`，`review.seoBases` 里 "/"、"/collections/{}"、"/products/{}"、"/article/{}" 等带 `| dgpeptide` 残留
  - `/cart` code-2 shippingText "Complimentary" 与结账 Shipping $80 口径矛盾
- 第二轮已生效（实测线上）：店铺名称 dgpeptide → Hong Peptide；favicon 设为 `https://cdn.shopcc.top/media/2026/12/6f0f942c-4895-3c30-92a1-b32cd8b65b0a.webp`；首页页头 brandName 去尾随空格（updateBlock → save → 更新线上，已验证）
- 其它第一轮发现：`/api/payment/methods` 返回 `[]`（结账无支付方式，用户说不改）；COA 页 40 张证书外链自 `https://dgpeptide.com/assets/coa-pages/page-01..40.jpg`（别家站点图，用户说不改）；首页 5 篇文章落占位页；sitemap 只有 4 条；无 JSON-LD。
- 本次 15 个页面 id：`2126983054526922752` "/"、`2126983054560477184` "/collections"、`2126983054568865792` "/collections/all"、`2126983054581448704` "/collections/{}"、`2126983054602420224` "/products/{}"、`2126983054615003136` "/search"、`2126983054631780352` "/cart"、`2126983054644363264` "/checkout"、`2126983054656946176` "/account/login"、`2126983054673723392` "/account"、`2126983054690500608` "/account/orders/{}"、`2126983054707277824` "/payment-result/{}"、`2126983054719860736` "/article/{}"、`2126983054740832256` "/blog/{}"、`2133102369611710466` "/page/certificates"
- 存档目录：`C:\Users\Admin\Doubao\chats\2026-12-18\new-chat-3\honghepeptide-review\`、`admin\`（审查截图与 state / catalog / design-save / footer-menu 等 json）
