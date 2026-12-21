# 导航、页头和页脚

页头主导航和页脚栏目导航建议绑定商店后台「内容 → 导航」维护的菜单，也可分别手动配置链接。采用商店菜单时，可分别绑定主菜单和页脚菜单。组件通过右侧菜单选择器保存菜单 ID，运行时用 `sdk.navigationData.get({id}, {signal})` 读取当前店铺所选菜单。SDK 返回 `{id,name,menu}`，从 `result.menu` 取条目，按 `children` 展开层级，优先使用 `resolvedLink`。无有效地址时保留分组标题。采用菜单配置但菜单未选、为空或加载失败时，保留品牌、购物车或联系方式等独立入口，并在装修预览给出配置提示。切换菜单时旧结果不能覆盖当前选择。采用手动配置时直接使用已配置的链接。 [菜单页脚 JSON 示例](examples/v2-open-menu-footer.json)

站内链接必须交给 SDK 导航，具体规则见下节。商品、专辑使用 routeName，文章、博客使用 slug。校验外链协议并避免把站外链接交给站内导航。搜索入口可导航到已配置的搜索页；需要搜索建议才调用 sdk.product.page({keyword,page,size}, {signal})，按有效 routeName 构造结果。账户入口根据已有登录状态生成店铺账户路由。

## 店铺内链接必须使用 SDK

此规则覆盖页头、页脚、菜单、商品/专辑卡片、轮播、文章/博客、搜索、账户、购物车、结账入口，以及其他组件中的当前店铺页面链接。店铺绑定域名可能更换，组件只能保存和传递目标店铺路由及业务查询参数，由 `context.sdk.navigation` 基于当前访问域名生成或执行跳转；不要把旧域名固化进组件或配置默认值。相对路径也必须经过 SDK，不能以“没有写域名”为由直接绕过。

| 用途 | SDK 2.26.0 公开能力 |
|---|---|
| 按钮或业务动作触发店铺内跳转 | `sdk.navigation.navigate(route, query, options)` |
| 绑定原生可点击链接 | `sdk.navigation.bindLink(anchor, route, query, options, signal)`，优先使用；绑定随实例销毁清理 |
| 需要 href 字符串 | `sdk.navigation.buildLink(route, query, options)`，将返回值赋给链接，不自行拼接 |
| 确实需要站内完整 URL | `sdk.navigation.buildUrl(route, query, options)`；同样使用当前店铺域名，不缓存硬编码旧域名 |

禁止用 `location.href`、`location.assign`、`location.replace`、`window.open` 或手写站内 `href` 执行当前店铺页面跳转；禁止自行拼接 `window.location.origin` 与路由来替代 SDK；不手动复制所有当前查询参数或添加 shopId/decorationId，避免跨页带错筛选条件或丢失临时入口作用域。路由和明确的业务参数可以由组件构建，最终导航必须交 SDK。

```javascript
// 将店铺页面绑定到当前实例，SDK 负责访问域名和运行环境的导航处理。
const { root, sdk, signal } = context;
const cartLink = root.querySelector('[data-cart-link]');
if (cartLink) sdk.navigation.bindLink(cartLink, '/cart', {}, {}, signal);
const cartButton = root.querySelector('[data-cart-button]');
if (cartButton) cartButton.addEventListener('click', () => sdk.navigation.navigate('/cart'), { signal });
```

菜单优先使用 SDK 返回的 resolvedLink；商品和专辑用当前店铺的 routeName，文章和博客用 slug，禁止数字 ID 回退。若输入是含历史域名的绝对地址，先根据可信配置或当前店铺业务数据确认其归属并解析为站内路由，再交给导航 SDK；无法确认时提示修正配置，不能将它当普通外链继续跳转。SDK 会拒绝跨域站内导航，不会把任意旧域名自动识别并迁移到新域名。

真正的站外 HTTP(S) 链接仍按安全协议校验后使用原生链接，新窗口设置 rel=noopener noreferrer；SDK 返回的外部支付跳转/iframe 继续遵守支付公开契约，不用站内导航强行改写。组件内部纯锚点、弹层开关等不改变店铺页面的局部交互沿用其原语义。

验收时用不同的当前店铺域名加载同一个组件，核对全部站内入口继续留在各自当前域名；临时域名还应保留 SDK 管理的店铺作用域。检查参数、routeName/slug、键盘激活和新标签页打开，确认配置中无写死的历史店铺域名，真正外链及外部支付流程保持正确。

有购物车角标或抽屉，必须叠加[购物车与加购](component-cart.md)。有币种切换则叠加[价格与公共能力](component-shared.md)。页脚含订阅表单时叠加[订阅指南](component-subscription.md)。纯链接版页头／页脚无需调用对应交易接口。

<a id="header-contract"></a>

## 共享页头

主元素使用 `<header data-storefront-header>`。宿主在其后放置 `header-after`。品牌链接可返回首页，桌面和手机都能进入商品浏览与购物车。移动菜单可用键盘打开、关闭，关闭后把焦点交回触发按钮。搜索、账户和币种按店铺启用项接入。

需要跟随当前店铺品牌时，页头和页脚用 `await sdk.shop.info({signal})`，返回 `{name, favicon: {url} | null}`。店铺作用域由宿主确定。已配置的品牌名称和 Logo 优先。图片字段可声明 `type: ["string", "null"]`，用显式 `null` 表达清空，具体回退行为由组件定义。

**Logo 双端大小（页头与页尾必做）**：制作页头或页尾组件时必须同时提供**电脑端 Logo 大小**与**手机端 Logo 大小**两个可调参数：`logoDesktopSize`、`logoMobileSize`，`type:"integer"`，`title` 写中文且不超过 12 字（如「电脑端标志尺寸（px）」「手机端标志尺寸（px）」，不要写「电脑端 Logo 大小（px）」这类中英混排），配 `minimum` / `maximum` / `default`（例如 20–300、默认桌面 40、手机 28），字段级 `x-editor` 写 `{"inputWidth":"narrow","unit":"px"}`。JS 读取 `context.params` 把值写入组件 CSS 变量（如 `--logo-h-desktop` / `--logo-h-mobile`），Logo `<img>` 高度取该值、宽度 `auto` 保持比例；`width < 768px` 断点切换为手机端值；`onParamsChange` 时原位更新并返回 `true`。未设置 Logo 时回退品牌名文字，不输出空 `<img>`。参考 `references/examples/v2-open-number-field.json` 的数字控件写法。

显示角标时用 `sdk.cart.get({signal})` 或复用抽屉快照，订阅 `cart:changed`。有抽屉时还要监听 `cart:open` 并声明两个抽屉槽，见[抽屉契约](component-cart.md#cart-drawer-receiver)。

普通区块声明 category「页头」，不填 pageType。页头与页脚采用商店菜单时共用菜单选择器声明。在 `paramsSchema` 里声明字符串 `menuNavigationId`，`title` 为「商店菜单」，`x-editor.control` 为 `select`，`x-editor.options` 为 `getMenuNavigations`，默认值与 `defaultParams` 一致。选项名称由宿主显示，保存值是菜单 ID。运行时按 ID 通过 `sdk.navigationData.get` 读取菜单。

<a id="footer-links"></a>

## 共享页脚

页脚用「页脚」，无需 pageType。主元素使用 `<footer data-storefront-footer>`，宿主在其前放置 `footer-before`。页脚栏目和政策链接建议使用商店菜单，也可手动配置。采用菜单时，商家可维护「购物帮助」「政策」等分组。组件按 `children` 递归并用 `textContent` 渲染栏目标题。站内链接交给 SDK 绑定，替换节点或销毁实例时解绑。联系方式和版权可用独立字段。政策正文由单独的文章正文组件渲染。含订阅时增加 `subscription-form-after`。 [政策正文](component-editorial.md#policy-content) · [订阅指南](component-subscription.md)

采用商店菜单时，验证各自绑定的菜单、后台修改后刷新、切换、清空和多层子菜单。采用手动配置时，验证所配置的链接和栏目标题。两种方式均检查空链接、站内外跳转与窄屏键盘操作。

**社媒账号内置 SVG（页尾必做）**：页脚有社交媒体账号内容时，组件必须**内置**这些平台的 SVG 图标，不依赖平台 PNG 路径、外部图标库、图标字体或运行时请求。图标取自本 skill 的 `references/assets/social-icons/`：`icons.json` 提供每个标识的 `label`、`viewBox`、路径 `path` 与来源，同名 `*.svg` 为完整文件（24×24、`fill="currentColor"`、`aria-hidden="true"`）。AI 可在此基础上增删图标、改色或直接照搬路径。**独立站面向出海营销：社媒选项只保留海外主流平台，不得出现微信、微博、QQ、哔哩哔哩、知乎等国内社媒**（图标库已移除这些标识）。配置用 `socialLinks` 数组（每项 `label`、`href`、`icon`）：`icon` 字段 `type:"string"` + `enum` + `x-editor.control:"image-select"` + `choices`（每项 `label` / `value` / `image`，`image` 用该 SVG 的 `data:image/svg+xml;base64,...` 缩略图），`defaultParams` 与字段 `default` 保持一致的 `value`。渲染时用 `document.createElementNS('http://www.w3.org/2000/svg','svg')` 创建 `<svg>` 与 `<path>`，颜色走 `currentColor` 跟随组件文字色；校验 `href` 为 HTTP(S) 外链并设置 `target="_blank"` 与 `rel="noopener noreferrer"`；链接提供 `aria-label` 或可见名称；未知 `icon` 跳过不渲染，不把标识当 URL 拼素材路径。
