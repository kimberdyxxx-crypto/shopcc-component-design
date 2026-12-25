# ShopCC V2 SDK 2.26.0 公开方法速查

以下 `sdk` 和 `signal` 分别指宿主注入的 `context.sdk` 与 `context.signal`。每个商城文档共享一份 SDK。组件的 `minimumSdkVersion` 与 `paramsSchema["x-editor"].sdkVersion` 均填写 `2.26.0`。成功响应由 SDK 解包。异步失败按对应业务契约处理，授权装修预览、模板演示和正式商城的权限见[编辑器与运行约束](component-editor.md)。

制作前按页面主体和独立区块识别用途，为每个动态动作记录输入、公开 SDK 方法和可观察的结果。例如商品详情根据当前路由读取真实商品，规格切换更新实际 SKU、库存与价格，加购使用该 SKU 并核对购物车状态。截图中的按钮用于识别所需能力。最终验收应操作该按钮并验证状态变化、空值和失败重试。固定主图、文字和已配置的素材按其展示职责验收。

- [导航与店铺](#navigation-and-shop)
- [跨页访客偏好](#visitor-preferences)
- [商品、专辑与评价](#catalog-and-reviews)
- [购物车与币种](#cart-and-currency)
- [结账与支付](#checkout-and-payment)
- [账户、内容与订阅](#account-content-and-subscription)

<a id="navigation-and-shop"></a>

## 导航与店铺

| 用途 | 调用与结果 |
| --- | --- |
| 读取当前详情标识 | `sdk.navigation.segment('/products')` 读已解码的商品 `routeName`。专辑、文章和博客传各自原有路由前缀。商家修改详情页公开地址时，组件沿用同一个前缀取值。缺少有效标识时跳过详情请求。 |
| 跳转与链接 | `sdk.navigation.navigate(route, query)` 执行站内跳转。原生链接用 `sdk.navigation.bindLink(anchor, route, query)`，返回解绑函数。需要字符串时用 `sdk.navigation.buildLink(route, query)`。 |
| 读写地址查询参数 | `sdk.navigation.query()` 返回当前 `URLSearchParams`。筛选、排序和页码同步到地址栏时，用 `sdk.navigation.updateQuery({page:2})` 保留其余参数并覆盖所传键，`replaceQuery(query)` 只保留所传参数。值为 `null` 删除该键，`undefined` 忽略。两者都替换当前历史记录，不重新加载页面。 |
| 登录回跳链接 | `sdk.navigation.loginPath()` 返回带当前地址 `return_to` 的登录页链接。 |
| 离开挽留 | `await sdk.navigation.requestExit(request, signal)` 决定是否执行原导航。插件用 `sdk.navigation.onExitIntent(kind, handler)` 注册离开处理器。 |
| 打开 App | `sdk.navigation.appLink({url, fallbackUrl})` 校验 HTTPS 目标，可信点击中用 `sdk.navigation.openApp(target, event)`。预览中返回 `false`。 |
| 读取所选导航菜单 | `await sdk.navigationData.get({id}, {signal})` 返回 `{id,name,menu}`。条目优先使用 `resolvedLink`。 |
| 读取店铺品牌 | `await sdk.shop.info({signal})` 返回 `{name, favicon}`，`favicon` 为 `{url}` 或 `null`。 |

例如，专辑的公开地址改成 `/albums/summer` 后，组件仍使用 `sdk.navigation.segment('/collections')` 获取 `summer`。

见[站内导航](component-navigation.md#店铺内链接必须使用-sdk)和[页头契约](component-navigation.md#header-contract)。DOM、金额格式化、分页和商品列表主体等通用辅助见[组件工具](component-basics.md#component-tools)。

<a id="visitor-preferences"></a>

## 跨页访客偏好

| 用途 | SDK 调用 |
| --- | --- |
| 初始化读取 | `sdk.preferences.get('theme')` 返回已保存的字符串，缺省时为 `null`。 |
| 保存或重置 | `sdk.preferences.set('theme', 'dark')` 保存访客选择，传 `null` 删除该设置。 |
| 同步同页组件 | `sdk.preferences.onChange('theme', applyTheme)` 返回解绑函数，交给 `context.onCleanup`。 |

深浅主题等公开展示偏好使用共同的稳定键。各页初始化先读取，核对值是否属于当前支持的主题，缺省或无效时应用商家默认值或系统偏好。访客切换后保存，订阅者更新当前页显示。键使用小写字母开头，后续可包含小写字母、数字、点和连字符，最多 64 字符。值为最多 1024 字符的字符串。只保存非敏感展示偏好。

同一商城域名及店铺的访客设置在浏览器本地保留。正式访客使用平台临时域名时沿用其独立的店铺作用域。草稿预览和存储受限环境使用当前 SDK 实例内存，可验收当前页切换。跨路由与刷新在允许本地存储的实际商城中验收。

<a id="catalog-and-reviews"></a>

## 商品、专辑与评价

| 用途 | 调用与结果 |
| --- | --- |
| 商品详情 | `await sdk.product.detail({routeName}, {signal})` 返回商品详情。按实际规格、SKU 和库存决定购买能力。 |
| 商品搜索与分页 | `await sdk.product.page({keyword,page,size}, {signal})` 返回 `{records,total}`，空数组表示当前条件无记录。 |
| 商品列表（带可选标签） | `await sdk.product.listPage({page,size,keyword?,collectionId?,tagId?,minPrice?,maxPrice?,sortBy?}, {signal})` 返回 `{total,records,availableTags}`，标签项 `{id,name,color}`；同一轮无需再调 `sdk.product.page`。 |
| SKU 规格映射 | `skus[].specs` 的键是 `attr[].id`、值是该组 `attr[].values[].id`：用 `specs[String(attr.id)]` 读值 ID，再到该组 `values` 找同 `id` 的选项（值 ID 只在所属属性内唯一，不是数组下标；旧数据按组名 / 组下标可兜底）。 |
| 专辑列表与详情 | `await sdk.collection.list({}, {signal})` 读取专辑列表。详情用 `await sdk.collection.detail({routeName,page,size}, {signal})`，分页商品位于 `products.records`。 |
| 套餐与套餐组合 | `await sdk.bundle.detail({routeName}, {signal})` 返回套餐分组、档位和选项；`await sdk.bundle.comboDetail({routeName}, {signal})` 返回组合成员。只读，不能加入购物车。字段与规则见[套餐](component-catalog.md#catalog-bundles)。 |
| 标签与名称索引 | `await sdk.tag.list({}, {signal})` 返回全店标签 `{id,name,color}`。`await sdk.product.titles({}, {signal})` 返回上架商品 `{routeName,name}`，用于联想和快速跳转。 |
| 心愿单 | `sdk.wishlist.has(productId)` 判断，`sdk.wishlist.toggle(productId)` 切换并返回新状态。只存在当前浏览器的本店范围内，不同步账户。 |
| 删除本人评价 | `sdk.review.v2.remove({ reviewId })`，传入[订单评价明细](component-catalog.md#catalog-reviews)中的字符串编号。 |
| 真实评价 | 评分摘要用 `sdk.review.summary`，商品评价用 `sdk.review.page`，全店评价用 `sdk.review.allPage`。参数和返回字段见[评价契约](component-catalog.md#catalog-reviews)。 |

见[商品详情签名](component-catalog.md#product-detail-sdk-signatures)和[商品与专辑列表](component-catalog.md#catalog-lists)。

<a id="cart-and-currency"></a>

## 购物车与币种

| 用途 | 调用与结果 |
| --- | --- |
| 读取购物车 | `await sdk.cart.snapshot({signal})` 返回 `{items,currency,subtotalCents}`。行单价已按快照币种换算，可直接格式化。 |
| 加购、改数量与移除 | `await sdk.cart.add(skuId, quantity)`、`await sdk.cart.update(skuId, quantity)`、`await sdk.cart.remove(skuId)`。SKU 标识为字符串。失败时保留界面状态并允许重试。 |
| 打开与刷新抽屉 | 加购成功且需要抽屉时调用 `sdk.cart.open()`。分别用 `sdk.events.on('cart:open', handler)` 和 `sdk.events.on('cart:changed', handler)` 订阅打开与刷新。将返回的解绑函数交给 `context.onCleanup`。 |
| 读取或切换币种 | `await sdk.currency.list({signal})` 返回 `{currencies,defaultCurrencyCode}`。当前值用 `await sdk.currency.getCurrent()`，切换用 `await sdk.currency.setSelected(code)`。 |
| 换算与格式化金额 | `sdk.currency.convertMinorUnits(baseAmount, currency)` 换算主币最小单位整数。用 `sdk.currency.formatMoney(amount, currency)` 格式化已换算金额。依赖币种的组件响应 `currency:changed`。 |

授权装修预览可使用独立内存购物车。见[购物车与抽屉](component-cart.md)和[价格与币种](component-shared.md#storefront-price-contract)。

<a id="checkout-and-payment"></a>

## 结账与支付

| 用途 | 调用与结果 |
| --- | --- |
| 购物车优惠码试算 | `sdk.discount.apply({currency,items,discountCodes}, {signal})` 返回真实试算与拒绝原因，可在购物车和抽屉使用。按规则补充邮箱或配送条件。见[APPLY 示例](component-cart.md#cart-discount-apply)。 |
| 读取结账选项 | `sdk.country.list({signal})`、`sdk.shipping.methods({}, {signal})`、`sdk.payment.methods({}, {signal})`，按本次输入展示实际可用选项。 |
| 报价与提交 | `sdk.checkout.snapshot({signal})` 获取选中商品。普通会话 `sdk.checkout.createSession({signal})`，代客会话 `sdk.checkout.createAssistedSession(signal)`。先 calculate，再 submit，卸载时 dispose。 |
| 支付结果监听 | `sdk.paymentResult.watch({signal,onState})` 管理可见性、轮询时限和结果事件。只读核实用 `sdk.paymentResult.inspect({signal})`。 |
| 解析本次支付动作 | `sdk.checkout.paymentTarget(result)` 返回 `{type,url}`，`type` 为 `iframe`、`redirect` 或 `result`。付款状态以查询结果为准。 |
| 核实未知结果与读取支付状态 | 已有订单号时用 `sdk.checkout.refreshPending(orderNo, {signal})` 核实普通结账的未知结果。新制支付结果页用 `sdk.paymentResult.read(renderResult, {signal})`，由 SDK 按当前路由查单、先渲染再分发结果。 |
| 成功与失败通知 | 结果组件用 `sdk.paymentResult.onPaymentSuccess(handler, {consumerId, signal})` 与 `onPaymentFailure` 注册。插件通过宿主订阅 `payment.succeeded` 和 `payment.failed`。 |
| 埋点与广告像素 | 像素由 SDK 按店铺配置自动分发，组件不加载广告脚本。商品浏览、加购、付款尝试和下单像素自动记录。结账步骤、付款方式和购物车改量用 `sdk.tracking.track(eventType, data)` 上报，事件与数据见[结账埋点与广告像素](checkout-integration.md#checkout-tracking)。 |

见[结账与支付动作](component-payment.md#checkout-flow)、[支付结果状态](component-payment.md#payment-result)及[结账适配层、表单和恢复流程](checkout-integration.md)。

<a id="account-content-and-subscription"></a>

## 账户、内容与订阅

| 用途 | 调用与结果 |
| --- | --- |
| 登录和会话 | 用户主动操作后用 `sdk.auth.sendCode({email}, {signal})` 和 `sdk.auth.verifyCode({email,code}, {signal})`。会话核对用 `sdk.auth.me({signal})`，退出用 `sdk.auth.logout()`。 |
| 我的订单 | `sdk.order.list({page,size}, {signal})` 返回 `{total,records}`。登录后详情用 `sdk.order.detail({id}, {signal})`，独立物流用 `sdk.order.shipment({orderId}, {signal})`。待付款订单可由顾客确认后 `sdk.order.cancel({id, reason?}, {signal})`。 |
| 个人资料与地址 | `sdk.customer.profile({}, {signal})` 和 `sdk.customer.addresses({}, {signal})` 读取，`sdk.customer.updateProfile(changes, {signal})` 只更新所传字段。字段见[账户与订单](component-account.md)。 |
| 文章与博客 | `sdk.article.detail({slug}, {signal})` 或 `sdk.blog.detail({slug}, {signal})` 返回对应详情。列表用各自的 `page({page,size}, {signal})`，返回 `{total,records}`。 |
| 邮件订阅 | 用户主动提交时调用 `await sdk.newsletter.subscribe({email}, {signal})`。返回 `{status}`，区分 `subscribed` 和 `already_subscribed`；失败由 SDK 抛出。 |

见[账户与订单](component-account.md)、[文章与博客](component-editorial.md)和[订阅契约](component-subscription.md)。其他业务按[指南入口](llms.txt)选择专用契约；缺少公开方法、字段或返回约定时向项目方确认。
