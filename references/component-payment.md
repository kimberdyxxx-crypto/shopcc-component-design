# 结账与支付结果

> 交易页发布准入变更尚未上线。选用平台登记的结账和结果主体，保留原始来源与版本。复制或改写主体、同页添加未登记代码、通过参数自报身份均无法取得交易能力。商品清单后的说明沿用组件已声明的 `orderItemsAfter`。新版受控主体已接入 `transactionExtensions`，部署前或组件 Schema 未声明时请勿填写。同一修订的历史实现可能不具备这项能力。以下 SDK 方法供受控主体和已获支持的场景使用。

历史页面的页头、页脚、公告和客服可能由平台按原页面与原实例兼容。这些兼容权限不随组件复制、模板导入或跨店引用转移。新作品请使用平台已登记的区块；修改旧实例前核对当前装修的发布预检，不要在页头或页脚中处理订单或支付结果。

## 金额限制与支付方式

先按配送、优惠、税费和保障费用取得最终报价，再按金额范围选取可用支付方式。选择支付方式本身不改变当前报价，创单传递最终选择。更改商品、配送、优惠或保障仍须重新报价，由服务端复核渠道可用性、库存和应付金额。禁止因为没有可用方式而自行指定隐藏渠道。

## 提交前扩展

单页和分步共用可选的 `params.transactionExtensions`。未配置时不增加区块。安全说明与服务说明可分别省略，标题最多 60 个 UTF-16 单元，说明最多 240 个。政策确认可省略，启用后必须由顾客手动勾选。前缀最多 120 个单元，错误文案最多 180 个。链接提供 1 至 4 个不同的本站文章路径，标签最多 64 个单元，路径最多 160 个，必须为 `/article/` 加小写字母或数字开头的 slug，后续仅允许小写字母、数字、下划线和连字符。先核对店内文章存在。所有字段使用非空纯文本。

```json
{
  "transactionExtensions": {
    "security": {"title": "Payment", "description": "Review the payment method before confirming."},
    "service": {"title": "Order support", "description": "Contact us with your order number."},
    "policy": {
      "prefix": "I agree to the",
      "links": [{"label": "Terms of Service", "path": "/article/terms-of-service"}],
      "error": "Please confirm the terms before ordering."
    }
  }
}
```

平台视图使用 `sdk.checkout.mountExtensions(actions, config)`，在提交按钮区域前插入说明。分步在最终复核时调用返回对象的 `setVisible(true)`，其他步骤隐藏。提交前 `accepted()` 返回 false 时聚焦复选框并中止。普通扩展只提供参数，不得传入脚本、默认勾选、支付事件或自定义创单逻辑。该状态只在当前视图挂载期间保留，不代表服务器留存了同意记录。

独立优惠展示区块与结账主体联动时，见[优惠活动指南](discount-activities-guide.md#结账主体分享当前输入)：SDK2.26.0提供`checkout.createActivitySource`，按真实勾选项及当前配送、币种、优惠码分享输入，变化时清除旧状态；不要让展示区块自行拿全购物车冒充当前结账。

购物车或抽屉的优惠码输入可先使用[APPLY 试算](component-cart.md#cart-discount-apply)。默认结账通过 `filter.discount_codes` 接收优惠码，并在当前结账条件下重新核算。

<a id="checkout-flow"></a>

## 结账主体

声明「页面组件 / 其他页面」，通常装入已配置的 `/checkout`。单页和分步采用同一宿主会话。通过 `sdk.checkout.createSession({ signal: context.signal })` 取得会话并登记 `context.onCleanup(session.dispose)`。界面只负责收集输入、呈现报价和执行已确认的支付动作。旧版[适配脚本](checkout/shopcc-checkout.js)仍支持同一会话。

单页和多步都必留 `checkout-summary-after` 与 `checkout-payment-after`。`checkout-summary-after` 放在摘要金额区后、最终提交控件前。 `checkout-payment-after` 放在支付方式选择组后、支付 iframe 外。刷新报价或切换步骤时保留槽节点。保险主动挂载见[结账进阶](checkout-integration.md#checkout-insurance-slot)。

商品列表正下方可配置 `order-items-after` 区域。系统分步和单页结账从 r002 支持。作者实现该区域时，在 `paramsSchema.properties.orderItemsAfter` 声明对象及 `"x-checkout-region": "order-items-after"`，由结账组件在自己的订单摘要内渲染 `context.params.orderItemsAfter`，并标记 `data-checkout-region="order-items-after"`。系统版本支持 `heading`、`sections`（每项含 `title`、`body`）、`badgeHeading`、`badges`（名称数组）。空配置保持原布局。内容以纯文本渲染，商品行重绘和报价刷新期间保留区域。移动端沿用订单摘要展开行为。区域在优惠控件和金额区之前，已有插件槽按原契约保留。未声明该区域的版本需先实现并验证。

r003 本地试稿可选 `sections[].icon` 及 `paymentLogos[]`。每个 Logo 配置 `paymentMethodId`、`label` 和 `image`，与结账实际提供的付款选项匹配后显示。素材使用 HTTPS 或根路径图片，保留已有文本标识和无图配置。说明图标随标题作为装饰显示，Logo 的 `label` 用作替代文字。

| 步骤 | 适配层调用与验收要求 |
|---|---|
| 初始化 | `const data = await checkout.load()`。普通购物车读 `{mode,cart,shipping,payments,plugins,countries}`，显示已加载的实际数据，空车或不可售时暂停支付。 |
| 普通结账 | `checkout.createSession({insuranceEnabled})`；使用 `checkout.input(cart, fields)` 构建输入。主要字段为 `email,currency,items,shippingAddress,shippingMethodId,paymentMethodId,discountCodes`，独立账单才加 `billingAddress`。配送、地址、币种、优惠或保险变化后 `session.invalidate()` 并重新 `session.calculate(input, insured)`。用最新报价渲染总额。 |
| 用户提交 | `await session.submit(input, insured)`，按返回的 `target` 展示支付 iframe、导航或结果页。提交中禁止重复；断线或超时先用 `session.refreshPending()` 查状态。价格变化重新报价并等待用户确认。 |
| 弃单恢复 | `mode === 'recovery'` 使用成对的 `recoveryOrderNo / recoveryKey`。READY 才用 `checkout.createSession({insuranceEnabled,recovery:data.recovery})`，待支付用 `checkout.recovery.continue(orderNo,key)` 检查并继续已有付款。 |
| 代客结账链接 | `mode === 'assisted'` 读 `snapshot.phase`。ready 时用 `checkout.createAssistedSession()` 的 `calculate/submit({shippingMethodId,paymentMethodId}, insured)`，保留原订单商品、地址与优惠；pending/processing 继续已有付款或查询。需要承接代客链接时在 paramsSchema 根声明布尔 `"x-assisted-checkout": true`，并在目标装修验证生成链接确实进入该已发布页面。 |

通过 `sdk.checkout.snapshot({signal})` 读取当前选购范围，调用 `session.calculate(input, insured)` 报价和 `session.submit(input, insured)` 提交。服务端确认前不重复提交，具体流程见[结账会话](checkout-integration.md)。

创建普通结账会话后，已登录回填、建 lead、地区候选、保险等按需要添加。赠品、完整表单字段、插件细节和复杂模式回归见[结账进阶](checkout-integration.md)及[示例 JSON](examples/v2-open-checkout-sdk.json)。预览用受控演示数据，实际写入必须处于允许的正式流程。支付跳转、报价成功、关闭付款窗口均不可当作已付款。

MCP 独立结账草稿由宿主在当前 SDK 实例内提供示例购物车、配送、支付与金额试算。组件沿用公开 SDK 方法和预览只读状态。核对店铺实际配置使用登录后的装修工作台。

<a id="storefront-interactions"></a>

### 离开挽留与 App 入口

新增结账组件时，把「返回购物车」和「继续购物」的点击接到 `sdk.navigation.requestExit(request, context.signal)`。结账自身决定 `paymentActive`，提交中、跳转收银台或有待确认支付时为 `true`。请求返回 `true` 才执行原导航，选择留下时保留表单、当前报价和会话。下面的 `returnToCart` 与 `isPaymentActive` 由组件实现，后者读取自身实时支付状态。

```js
async function returnToCart() {
  const href = '/cart';
  const leave = await context.sdk.navigation.requestExit({
    reason: 'return-to-cart', href, paymentActive: isPaymentActive(),
  }, context.signal);
  if (leave && !context.signal.aborted) context.sdk.navigation.navigate(href);
}
```

继续购物使用 `reason: 'continue-shopping'` 和当前商城目标。商城或 App 宿主提供明确的关闭店铺按钮时，调用同一接口，传 `reason: 'close-store'`，并在结账页设置 `checkout: true`。只有确认后才执行原关闭动作。结账关闭优先交给已注册的 `checkout.exit_intent`，否则交给 `store.exit_intent`。浏览器关闭标签页、窗口或系统回收页面无法可靠展示自定义弹窗或唤起 App。

弹窗插件按需挂载一次到全局 `page-bottom`，分别通过 `sdk.navigation.onExitIntent('checkout.exit_intent', handler)` 和 `sdk.navigation.onExitIntent('store.exit_intent', handler)` 注册。处理器接收 `{ reason, href }` 和本次请求的 `AbortSignal`，用户决定后返回 `'stay'` 或 `'leave'`。信号中止时关弹窗并清理监听器。每类只采用一个处理器，插件卸载时调用两个注册方法返回的清理函数。未注册、异常或插件卸载时放行，发起组件已卸载时取消该次请求。重复点击共用当前提示，额外的点击请求无需导航。既有结账业务槽继续按结账主体规则保留。

支持 App 的插件对商家配置使用 `sdk.navigation.appLink({url, fallbackUrl})` 校验两个绝对 HTTPS 地址。`url` 是经 App 关联的 HTTPS 链接，`fallbackUrl` 用作同弹窗中的「在网页打开」链接。直接在按钮的可信点击回调中调用 `sdk.navigation.openApp(target, event)`，不要先等待异步操作。返回 `true` 表示已交给浏览器，App 是否打开取决于平台、关联和安装状态。离开弹窗选择打开 App 时可返回 `'stay'`，让原页面保留表单并避免跟着执行第二次导航。保留明确的网页备用入口。预览中可以校验链接和演示按钮，SDK 禁止实际唤起。

<a id="checkout-payment-production"></a>

### 支付动作与渠道错误的生产验收

普通结账和 READY 弃单重新提交时，用 `session.submit(input, insured)` 返回的 `{result, target}`。直接使用公开订单方法时，成功结果交给 `sdk.checkout.paymentTarget(result)` 解析。支付方式候选的 `checkoutType` 只描述支付选项，收银台以本次提交结果为准。

| 本次结果 | SDK 解析 | 必须实现的交互 |
|---|---|---|
| 有支付地址且 `actionType === 'iframe'` | `target.type === 'iframe'` | 打开页内可关闭的支付对话框，iframe 的 `src` 使用 `target.url`。关闭后保留订单号并查支付状态。 |
| 有支付地址，`actionType` 是其他值或缺省 | `target.type === 'redirect'` | 调用 `checkout.redirect(result)` 或 `sdk.checkout.redirect(result)` 跳转至返回的收银台。 |
| 有有效订单号且没有支付地址 | `target.type === 'result'` | 通过同一 SDK 跳转方法进入支付结果页，由服务端确认付款状态。 |

地址按 `paymentUrl || redirectUrl` 取值，合法性由 SDK 检查。两种地址同时返回时优先使用 `paymentUrl`。地址无效时显示错误并停在当前流程。

- 渠道明确拒绝时，在顾客当前步骤用醒目的错误对话框，或在付款按钮旁用持续可见的 `role="alert"` 区域显示 `error.message`。用 `textContent` 呈现并保留 SDK 转交的具体原因，只有缺少可展示文案时才用通用提示。代客结账目前显示服务端提供的统一拒绝提示。代客快照和待支付恢复入口当前提供已有支付地址，按各自的继续付款契约跳转。
- 明确拒绝后保留填写内容，按会话状态恢复操作。报价冲突需重新报价并等待确认。超时、断线或结果未知时通过 `session.refreshPending()` 或对应订单状态方法核实后，再决定能否重试。
- 用隔离数据验证拒绝文案实际可见，且没有打开支付 iframe、跳转或自动再提交。另验证 iframe 打开及关闭查单、收银台跳转、支付地址优先级、缺省动作、无地址的结果页、无效地址及断线后的查询流程。至少覆盖桌面和手机布局。

<a id="payment-result"></a>

## 支付结果主体

### 组件声明与布局

- 声明「页面组件 / 支付结果页」，使用标准组件 JSON，`sdkMajor` 填 `2`，`minimumSdkVersion` 与 `paramsSchema.x-editor.sdkVersion` 均填 `2.26.0`。
- 固定路由为 `/payment-result/{orderNo}`。同页保持一个支付结果主体，宿主管理查单和轮询，主体负责状态展示和结果操作。标题、提示文案和轮询参数可以通过 `paramsSchema` 配置。订单号、金额和实际支付状态从 SDK 获取。
- 页面依次显示结果标题、状态和说明、可用的订单摘要以及操作组。状态区使用 `role="status"` 或 `aria-live="polite"` 通知状态变化。状态和说明之后、操作组之前保留 `payment-result-status-after` 插槽。每次查单只更新相关内容，保留插槽节点和已有操作的键盘焦点。

### 查询与状态处理

需要自动刷新的组件使用 `sdk.paymentResult.watch({ signal: context.signal, onState, onBusy })`。首次查询立即开始，返回 `ready`、`refresh()` 和 `dispose()`。将 `dispose` 登记到卸载回调。可配置 `intervalMs`、`maxWaitMs`。预览仅渲染示例数据，不启动监听。

`onState(state, result)` 接收 success、failure、refunded、cancelled、incomplete、pending、timeout 或 error。异常和超时可能没有 result，不能作为支付失败处理。状态分类使用 `sdk.paymentResult.state(status)`。插件只读核实当前路由可调用 `sdk.paymentResult.inspect({signal})`，仅返回 orderNo、status 和 state，不派发事件。

单次读取调用 `sdk.paymentResult.read(renderResult, {signal: context.signal})`。SDK 从当前 `/payment-result/{orderNo}` 路由取得订单号，查询当前店铺并校验返回订单号，然后同步调用作者提供的 `renderResult`。正式页面缺少有效订单号时显示结果无法查询。旧组件原有的 `sdk.order.paymentResult({orderNo}, {signal})` 仍可查询。组件只消费页面所需字段 `orderNo`、`status`、`currency`、`payAmount` 和可选的 `msg`、`checkoutRetryable`。金额使用返回币种和整数最小单位，经 SDK 格式化，字段缺失时省略金额行。文案和服务端提示使用文本渲染，优先采用用户可读的状态说明。

| 服务端状态或查询结果 | 页面展示与可用操作 |
|---|---|
| `paid`、`shipped`、`delivered`、`completed` | 显示支付成功，可查看订单或继续购物。 |
| `payment_failed` | 显示支付失败和可展示的原因。存在受支持的恢复路径时，按服务端许可显示重试入口，由顾客主动操作。 |
| `expired`、`cancelled`（兼容 `canceled`） | 分别显示支付过期、订单已取消，并提供合适的离开入口。 |
| `refunded`、`voided`、`abandoned` | 分别显示已退款、已作废、已弃单。 |
| `pending` 或仍在处理中 | 显示待确认，提供刷新支付状态。 |
| `draft`、`lead` | 显示尚未提交付款。`checkoutRetryable === true` 表示可按受支持的路径返回结账，仍保持尚未付款状态。 |
| 订单不可查询、查询失败、响应无法识别或轮询超时 | 显示对应的查询提示。可恢复的查询错误允许手动刷新，保留待确认语义。 |

首次挂载立即查单。待确认时串行轮询，默认间隔 3 秒，自动查询最长 120 秒。参照默认组件的可配范围，间隔为 1–30 秒，时限为 10–300 秒。自动轮询到达终态或时限后停止，手动刷新与自动查询共享同一个进行中请求。页面隐藏时暂停轮询，恢复可见时按剩余时限查单。使用 `paymentResult.watch` 时由宿主管理轮询、可见性与终态清理，组件不要重复创建计时器或额外查询。离开页面或卸载时通过 `context.signal` 取消请求，通过 `context.onCleanup` 清理计时器。旧订单或旧组件实例的迟到结果应忽略。

首屏请求与手动刷新沿用指南的无字加载占位。服务端已返回 `pending` 时显示待确认文案，后台轮询期间保留该状态。

### 订单商品明细（按模板风格展示）

支付结果页在模板风格允许的布局内展示买家购买的商品：商品图、商品名、规格和数量。数据必须来自订单查询接口，不得写死、伪造或从 URL 参数拼凑。

- `sdk.paymentResult.read()` / `watch` 的状态结果只把 `orderNo/status/currency/payAmount/checkoutRetryable/msg` 传给 `renderResult` / `onState`，**不包含订单商品**；商品明细用同一 SDK 的 `sdk.order.paymentResult({orderNo}, {signal: context.signal})` 读取返回订单的 `items`（缺失时回退 `orderItems`）。`orderNo` 用 `sdk.navigation.segment('/payment-result')` 取得，与 `read()` 同一路由来源。
- 每行字段：`productName`（商品名）、`skuName`（规格）、`image`（为空时回退 `skuImage` / `productImage`）、`quantity`（数量），可选 `productRouteName` 用于站内商品链接；行金额用订单 `currency` 和整数最小单位，只 `formatMoney`、不再换算。字段缺失时省略对应元素，不输出 `undefined`。
- 状态渲染、轮询与 `payment.succeeded` / `payment.failed` 分发由 `sdk.paymentResult.watch`（单次读取用 `sdk.paymentResult.read()`）负责；商品查询与状态查询共享 `context.signal` 和请求序号，离开页面或旧实例的迟到结果忽略，不重复发起重叠请求。
- 商品图使用订单缩略图档位（`64/96/128/192`），按 `component-basics.md#image-width-contract` 为受管公开位图 URL 补 `width`；商品名、规格用 `textContent` 写入，规格为空时不渲染空行。商品区的列表 / 卡片结构、间距、圆角、配色、字号跟随当前模板与站点风格，不套用与模板无关的默认样式。
- 代客订单非 draft 状态只返回 `orderNo/status/payAmount/currency`，`items` 缺失或为空时隐藏整个商品区，不显示占位商品；商品查询失败时保留状态区与手动刷新，商品区可重试或隐藏，不得用假商品填充。装修预览使用本地示例商品，不调用真实订单接口。
- 刷新或轮询只更新状态区，保留 `payment-result-status-after` 插槽节点、商品区与操作组现有焦点；商品区作为订单摘要放在状态说明与操作组之间，不移动必留槽位置。

支付渠道回跳、订单创建、支付窗口关闭和 URL 中的状态参数都只作为进入或刷新查单的契机。结果展示、终态处理和回调以同店订单的服务端查询为准。重试入口复用既有结账恢复流程，由该流程核实资格并重新报价。二次查单期间继续保留明确的结果提示。

### 成功与失败钩子

新组件使用 `sdk.paymentResult.watch()`（或单次读取的 `sdk.paymentResult.read()`）即可发布 `payment.succeeded` 和 `payment.failed`。插件在 `beforeMount` 或 `mounted` 通过宿主 `addAction` 注册。SDK 等宿主启动完成后分发仍有效的查询结果，避免首屏查单早于插件挂载。结果组件自身可通过 `sdk.paymentResult.onPaymentSuccess(handler, {consumerId, signal})` 和 `sdk.paymentResult.onPaymentFailure(handler, {consumerId, signal})` 注册局部行为。两者返回注销函数，`signal` 使用当前组件信号。每个行为选一种订阅方式。

插件如果会在宿主启动后延迟挂载，也可使用上述局部订阅接口补收当前确认结果。应使用插件内稳定的 `consumerId`，并在插件卸载时注销。

| 入口 | 调用条件 |
|---|---|
| `onPaymentSuccess(handler)` | 查询首次确认该订单属于成功状态。首次加载即为成功，以及从待确认变为成功，都走同一判定。 |
| `onPaymentFailure(handler)` | 查询首次确认本次支付尝试为 `payment_failed`。同一订单更换支付尝试后，可以再次报告失败或报告成功。 |

- 回调接收只读结果 `{ orderNo, status, currency, payAmount, checkoutRetryable? }`，字段沿用查询结果的语义。组件先渲染状态和操作，再调用对应回调。回调可以同步或异步执行，异常独立处理，页面状态和操作继续可用。组件卸载后忽略异步回调的界面更新。
- 成功按店铺和订单去重。失败按店铺、订单和服务端支付尝试标识去重。现有响应缺少统一的尝试标识时按订单合并，重试成功仍触发成功回调。插件 Action 和带稳定 `consumerId` 的局部订阅在支持会话存储的同一标签页内去重。局部订阅未填 `consumerId` 时在当前订阅期间去重。组件使用稳定且互不冲突的 `consumerId`，例如业务组件 Key 加行为名称。
- `expired`、取消、退款、查询错误、待确认及带 `checkoutRetryable` 的 `lead` 只更新页面状态。生产支付回调由真实查询触发。预览可用隔离样例演示回调交互，其结果只用于当前预览。
- 页面回调可用于展示结果提示或调整页面操作。发券、邮件、核销和销售转化等需跨设备去重或在顾客已离页时也执行的动作，由服务端付款状态事件处理。
- `sdk.runtime.preview` 为 `true` 时，组件向同一渲染函数传入明确标记的本地示例，可演示成功、失败、待确认。预览不调用 `read()`，真实支付事件也不会分发。当前代客结账跳过商城通用插件启动，独立的关闭授权和插件启用能力需要另行实现。

### 交付验收

在桌面和手机宽度检查初次查单、状态文本、金额、操作按钮和插槽。用隔离数据覆盖以下场景。

| 场景 | 预期结果 |
|---|---|
| 首次加载已付款、待确认转成功 | 渲染成功，接入钩子后每订单触发一次成功回调。 |
| 明确失败、重试后成功 | 失败先显示原因，重试动作由顾客发起。随后查到已付款时显示成功，成功与失败回调分别执行。 |
| 重复轮询、手动刷新、同标签页回跳 | 同一结果不重复触发，状态和插槽保持稳定。 |
| 过期、取消、退款、待确认、查询失败和超时 | 分别展示对应说明与可用操作，两个回调均不触发。 |
| 切页、卸载后响应返回 | 取消轮询，旧实例不写页面或执行结果回调。 |
| 装修预览 | 可查看示例成功、失败和待确认状态，预览交互使用隔离数据。 |
| 商品明细（启用时） | 普通订单显示 `items` 的商品图、商品名、规格、数量，缩略图带 `width` 档位，商品区风格跟随模板；`items` 缺失 / 为空、代客订单非 draft 与商品查询失败时隐藏商品区且状态区、插槽与刷新可用。 |

[现行支付结果 JSON 示例](examples/v2-open-payment-result-page.json)覆盖现有 SDK 的 `paymentResult.watch` 自动查单、状态和轮询契约（单次读取用 `sdk.paymentResult.read`）。
