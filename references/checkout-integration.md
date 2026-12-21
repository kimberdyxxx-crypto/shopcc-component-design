# 外部结账组件接入：SDK、接口及完整交互顺序

结账适配脚本版本 **1.0.0**，通过宿主 SDK 2.26.0 处理单页与多步结账。

## 1. 文件、安装方式与实施范围

配套文件：

- [shopcc-checkout.js](checkout/shopcc-checkout.js)：可直接合并进组件的业务 SDK，所有业务请求仍经宿主 `context.sdk`。
- [shopcc-checkout.d.ts](checkout/shopcc-checkout.d.ts)：方法和数据类型，供作者开发时引用。
- [完整结账JSON示例](examples/v2-open-checkout-sdk.json)：示例直接使用宿主会话，保留单页布局与插件插槽，不需要内联业务脚本。

单页和分步共用商城 SDK `2.26.0` 的结账会话。示例需要包含本次能力的宿主。历史组件使用的 `window.ShopCCCheckout.create(context)` 适配层仍保留，更新后的适配层也委托同一宿主。部署时先确认目标页面有 `sdk.checkout.createSession`。旧宿主缺少能力时停止提交，禁止退回自写创单流程。

### 新布局的接入方式

```js
const { sdk, signal } = context;
const cart = await sdk.checkout.snapshot({ signal });
const session = sdk.checkout.createSession({ signal, insuranceEnabled: false });
context.onCleanup(session.dispose);
```

以上为普通结账示意。当前选购范围来自同店购物车。页面按下文输入模型组装字段，调用 `session.calculate(input, insured)`，返回空值说明报价已经失效。仅用仍有效且顾客已确认的输入调用 `session.submit(input, insured)`。禁止在页面再创建订单、清购物车或自行发送支付结果事件。恢复结账需传入已验证的 recovery，代客结账使用 `sdk.checkout.createAssistedSession(signal)`，不可切换到普通结账。

恢复结账先调用 `sdk.checkout.recoveryOrder(orderNo, key, signal)`。仅在 READY 时用 `sdk.checkout.recoveryCart(recovery, cart, signal)` 按当前 SKU 恢复商品，再传入会话。处于 PAYMENT_PENDING 的订单由顾客点击后调用 `sdk.checkout.resumePayment(orderNo, key, signal)` 重新确认。不要将恢复凭据写进参数或日志。

主动关闭已取得支付目标的弹窗后才调用 `session.allowPaymentReplace()`。网络断开、网关超时等未知结果保留原订单，使用 `session.refreshPending()` 核实。不得把关窗当作付款成功。下文适配脚本的初始化方法供既有集成使用。

推荐交付方式：把配套 `shopcc-checkout.js` 全文放在组件 `jsCode` 的最前面，后接作者的初始化逻辑。组件自包含，装修 iframe 与正式页面都能加载，不依赖作者注入第二个商城 SDK、动态 import 或跨域脚本。

例如在组件生成脚本中组装：

```js
const integration = fs.readFileSync('checkout/shopcc-checkout.js', 'utf8');
component.jsCode = integration + '\n' + authorInitializer;
component.sdkMajor = 2;
component.minimumSdkVersion = '2.26.0';
component.paramsSchema['x-editor'] = {
  ...component.paramsSchema['x-editor'], sdkVersion: '2.26.0'
};
```

组件初始化代码的第一步：

```js
const checkout = window.ShopCCCheckout.create(context);
const data = await checkout.load();
if (context.signal.aborted) return;
```

宿主提供的身份、商店作用域、取消请求及响应解包继续由原 SDK 处理。作者不调用 fetch/XHR/axios，不自己加 shopId、token 或后台权限。适配层只复用现有结账语义，没有另外增加顾客登录条件。不要调用 `context.sdk.dispose()`；组件清理只处理本组件，适配层已登记 `context.onCleanup`。

## 2. 先认清三条结账链路

| `checkout.load()` 的 `mode` | 数据来源 | 创建哪个业务会话 | 页面应如何处理 |
|---|---|---|---|
| `normal` | 当前购物车、当前启用配送/支付/插件、国家字典 | `checkout.createSession({insuranceEnabled})` | 编辑联系信息与地址，正常报价并付款 |
| `recovery` | URL中成对的 `recoveryOrderNo` / `recoveryKey`；当前SKU重新读取 | `checkout.createSession({insuranceEnabled, recovery:data.recovery})` | 先检查 `data.recovery.state`；只有 READY 展示可编辑表单，回填原checkout字段 |
| `assisted` | 代客结账专用链接快照，不从普通购物车重建订单 | `checkout.createAssistedSession()` | 只选服务端允许的配送、支付和保险，不另建普通订单、不改原商品/地址/优惠码 |

普通结账 `load()` 返回 `{mode, cart, shipping, payments, plugins, countries}`。`cart.currency` 是货币对象；`cart.items` 包含实时SKU、数量、可用性、基础价格与当前币种单价。空购物车显示空态，`available === false` 的商品先处理，不继续展示可支付状态。

恢复结账还返回 `recovery`。`READY` 时 `cart` 已按恢复订单商品重建，`createSession()` 默认使用本次已加载的恢复身份。非 READY 时不要调用普通下单：PAYMENT_PENDING 可用 `checkout.recovery.continue(orderNo,key)` 重新确认并继续已存在的付款；其他状态引导查支付状态。恢复链接不完整直接报错。恢复订单中包含套餐时保留既有套餐专用结账，不把套餐拆成普通SKU重建。

代客结账返回 `{mode,snapshot,shipping,plugins,payments:[]}`（非ready只返回mode和snapshot）。先看 `snapshot.phase`：ready才显示选择；pending继续已有付款，processing刷新状态，paid展示成功，closed展示不可继续。代客凭据由宿主SDK管理，不读取、记录或持久化URL fragment。

## 3. “选择什么，调用什么”

| 用户操作/页面事件 | 调用及顺序 | 必须更新的状态/界面 |
|---|---|---|
| 首次打开 | `checkout.load()`；登录顾客可再调 `checkout.customer()` | 商品摘要、币种、国家选项、配送、支付；profile.email可回填邮箱。预览不主动读取真实顾客 |
| 选择收货国家 | 清空所选州候选ID及旧城市候选 → `checkout.states(code,'')` → `checkout.availableShipping(data.shipping,code)` → 重新选择有效配送 → `session.invalidate()` → `session.calculate(input,insured)` | 地址国家保存ISO代码；失效配送不能保留；更新运费、优惠、保险、税和总额 |
| 搜索州/省 | 防抖约180–250ms → `checkout.states(country,text,50)` | 展示候选；旧请求晚到时用序号忽略，不覆盖当前国家/输入 |
| 选中州/省 | 订单地址保存候选 `name` 或作者确定的文本；候选 `id` 暂存在界面供查询城市 | 清空旧城市候选；州字段不要保存字典ID作为订单地址 |
| 输入/搜索城市 | `checkout.cities(country,text,selectedStateId,50)` | 展示候选或允许继续手填；没有州ID可不传；query必须传入 |
| 选择城市、填写地址/邮编/姓名 | 更新input → invalidate → 防抖calculate；有效邮箱可防抖 `session.captureLead(input)` | 地址文字、汇总、后台初始化订单；邮编/州/城市候选本身不是额外下单接口 |
| 切换“账单地址与收货相同” | 相同则 `billingAddress:undefined`；不同则提供完整billingAddress；invalidate → calculate | 显示/隐藏账单区域。账单国家/州/城市使用同一组字典方法，与收货候选分别保存 |
| 选择配送方式 | 保存 `shippingMethodId` 和名称 → invalidate → calculate | 使用当前国家支持的配送；普通结账支付选项来自启用支付列表；更新服务端运费、优惠、保险和税 |
| 选择支付方式 | 保存 `paymentMethodId` → invalidate → calculate | 当前报价快照必须与最终input一致；支付URL不是点击选项时生成，而是提交订单后返回 |
| 输入优惠码 | 只改输入框，不把未确认码当已应用 | 点击应用后才合并到discountCodes并calculate；显示后台rejectedCodes/message |
| 添加优惠码 | 合并去重码 → invalidate → calculate | 使用返回 `state.input.discountCodes` 同步已接受码；按applications展示商品/订单/免邮优惠，显示rejectedCodes和warningMessage |
| 删除优惠码 | 从discountCodes移除 → invalidate → calculate | 即使没有手动码也要报价，自动优惠仍由后台计算；不要仅在界面上加回折扣金额 |
| 选择保险Yes/No | 保存insured → invalidate → calculate；完成后 `insuranceView.update(state.insurance,insured,false)` | 即使No也可获得可选保险报价；Yes计入保费，No计入0。不能把premium直接拼到旧总额 |
| 切换多页步骤 | 先验证本步字段 → 等待最新calculate成功 → 展示下一步 | 仍用同一个session；不能每页重新初始化SDK、重建lead或清空已确认优惠 |
| 邮箱填写有效/联系信息修改 | 约800ms防抖 `session.captureLead(input)` | 自动留存初始化订单，**不是创建成功付款**；失败显示可重试提示 |
| 购物车 `cart:changed` | 正在付款时不重建会话；否则invalidate → `checkout.cart()` → 重建input → calculate | 更新商品、赠品身份、数量、可用性及金额，旧报价不可提交 |
| `currency:changed` / `auth:changed` / `auth:expired` | 停用旧报价并重新加载当前组件数据/会话 | 不使用旧币种或旧顾客的报价继续付款；无需因此刷新整个工作台 |
| 运输险组件加载失败 | 提示当前不可用，顾客确认不投保后用不启用运输险的会话重新计算 | 新报价成功前不可提交。保费为零，不沿用原来的投保选择或保费 |
| 普通订单提交复核 | 宿主会话检查购物车、库存和商品价格。未投保、无优惠码和折扣、输入一致且报价未满 30 秒时可复用已展示金额 | 最终金额由服务端复核，冲突后重新报价并让顾客确认 |
| 点击支付/下单 | 验证字段 → 锁定重复提交并显示等待反馈 → `session.submit(input,insured)` | 使用返回target决定iframe、redirect或结果页；不要直接自己重发create-v2 |
| 下单返回409 | 清旧quote → calculate → 展示新价格并让顾客确认 | 不把变化后的总价静默提交 |
| 下单返回明确422 | 在当前付款区醒目显示 SDK 提供的拒绝文案，允许更改信息后重新报价 | 只有会话确认可重试才恢复普通提交；不复用已失效价格 |
| 下单超时/断线 | 显示“先查询付款状态”，用会话pending订单号查状态 | 可能已经创单；不要再造订单或无限自动重试 |
| 关闭支付iframe | 保留订单号，`checkout.paymentResult(orderNo)` / `session.refreshPending()` | 关闭窗口不等于支付失败；确认后台状态后决定是否可重试 |
| 查询已发货物流 | 从当前订单详情取得内部orderId → `checkout.shipment(orderId)` | 返回null显示尚未发货；这不是结账前选择配送接口 |

地区字典使用本地CSC Database ODbL快照，显示地区候选时保留数据来源署名/链接。字典失败提供重试，不把“US/GB等几个国家”写死作为后备全集。没有候选时保留原手填方式。

## 4. 接口与方法总表

| 适配SDK方法 | 宿主实际调用 | 请求与主要返回 |
|---|---|---|
| `countries()` | `sdk.country.list` | 无参数；数组 `{code,name}`，完整ISO国家字典，不按配送范围裁剪 |
| `states(country,query='',limit=50)` | `sdk.country.states` | country必填；返回 `{id,code,name,country,nativeName}` |
| `cities(country,query,stateId?,limit=50)` | `sdk.country.cities` | query必传；stateId仅查询用；返回 `{id,name,country,stateId,stateName}` |
| `cart()` | `sdk.cart.snapshot` | 复用访客/登录购物车、当前SKU与货币转换，不直接信浏览器存储的价格 |
| `shippingMethods()` | `sdk.shipping.methods` | 当前店铺启用配送数组；含id/name/countries/pricingRules等 |
| `availableShipping(methods,country)` | `sdk.checkout.shippingAvailable` | 本地展示过滤；无国家限制的方式视为通用；最终以服务端报价/下单为准 |
| `estimateShipping(method,cart)` | 组件原有定价规则/币种转换 | 只给配送选项展示估价；支持ORDER_PRICE/PRODUCT_QUANTITY/PRODUCT_WEIGHT。不能作为最终shippingFee |
| `paymentMethods()` | `sdk.payment.methods` | 当前店铺启用支付数组；id始终作为字符串使用，保留name/paymentName/icon等展示字段 |
| `enabledPlugins()` | `sdk.plugin.enabled` | 当前启用插件数组，按pluginId查shipping-insurance；配置configJson可能是JSON文本 |
| `customer()` | `sdk.auth.me` | 已登录顾客资料；按宿主auth状态决定是否调用，不能要求所有结账都先登录 |
| `quote(body)` | `sdk.checkout.quote` | 服务端商品、运费、优惠和税试算；下面列完整字段 |
| `insuranceQuote(body)` | `sdk.insurance.calcPrice` | XCOTTON报价，输入为主币单位小数字符串，返回premium/currency/rcAction/rcMsg |
| `createSession(options)` | 复用内置结账会话 | 提供calculate/invalidate/captureLead/submit/refreshPending/current/pending/busy/uncertain/dispose |
| `session.captureLead(input)` | `sdk.order.createLead` | 返回/复用orderNo；适配层防抖共享中的请求，预览不创建真实lead |
| `session.submit(input,insured)` | `sdk.order.createV2` | 复核购物车、报价和保险→复用lead→提交→target→消费已购买购物车行 |
| `paymentResult(orderNo)` | `sdk.order.paymentResult` | status、订单详情、msg、checkoutRetryable等；这是订单号，不是paymentMethodId |
| `session.refreshPending()` | `sdk.checkout.refreshPending` | 查询该会话自己的待支付订单，服务端允许重试/终态时释放对应pending |
| `shipment(orderId)` | `sdk.order.shipment` | `{carrier,trackingNumber,status,shippedAt,deliveredAt}`或null；必须使用当前订单的内部id，不接受orderNo替代 |
| `recovery.get(orderNo,key)` | `sdk.recovery` | 恢复状态、原商品和checkout字段 |
| `recovery.continue(orderNo,key)` | `sdk.recovery` | 重新确认恢复/已有付款，返回state与checkoutUrl等 |
| `loadRecovery(orderNo,key,cart)` | recovery.get + `sdk.product.skuBatch` | 返回当前SKU重建后的cart和recovery；普通load已自动识别恢复参数 |
| `assisted` | `sdk.checkout.assisted` | enabled/get/refresh/deliveryOptions/quote/submit，见第9节 |
| `money(amount,currency)` | `sdk.currency.formatMoney` | amount整数分，currency对象；不要把主币小数传入 |
| `paymentTarget(result)` / `redirect(result)` | `sdk.checkout.paymentTarget/redirect` | 目标类型iframe/redirect/result；redirect方法不负责创建iframe |
| `on(name,listener)` / `track(name,data)` | `sdk.events.on` / `sdk.tracking.track` | 订阅自动清理；预览和代客模式不发送本适配层普通结账埋点 |
| `dispose()` | 只清理本适配实例 | 不销毁宿主SDK、其他组件或其他插件 |

宿主仍可直接使用同一底层接口，例如：

```js
const shipping = await context.sdk.shipping.methods({}, {signal:context.signal});
const quote = await context.sdk.discount.apply(body, {signal:context.signal});
```

结果已经由SDK解包，不再访问 `.data.data`。金额和最终有效性取服务端结果；不要把所有HTTP 200都当作业务成功。`ShopccApiError`提供endpoint/status/code/message供定位。

## 5. 普通结账input与报价数据

```js
const input = checkout.input(data.cart, {
  email: 'buyer@example.com', subscribe: false,
  shippingAddress: {
    firstName:'Alex', lastName:'Taylor', telephone:'+1 202 555 0100',
    country:'US', state:'California', city:'Los Angeles',
    address1:'101 Market Street', address2:'', zipCode:'90001'
  },
  billingAddress: undefined, // 不同账单地址时传同一结构
  shippingMethodId:String(selectedShipping.id), shippingMethodName:selectedShipping.name,
  paymentMethodId:String(selectedPayment.id),
  discountCodes:[], buyerNote:''
});
```

`checkout.input()`从实时cart保留currency以及skuId/quantity/basePrice/unitPriceCents/isGift，避免作者误把金额单位换错。订单地址键是 `telephone / zipCode / address1`，不是phone/postalCode/address；代客只读快照中的postalCode是另一份协议，不混用。

原生组件提交前要求email、firstName、lastName、telephone、country、address1、city、zipCode，US/CA/AU要求state；address2可空。外部UI负责本地字段提示和步骤验证，后台仍做最终校验。SDK不代替作者定位输入框、焦点和错误提示。需要限制登录结账时由自己的组件配置决定，SDK没有新增强制登录。

底层quote请求为：

```js
{
  currency:'USD', contactEmail:input.email,
  items:[{skuId:'SKU_ID_STRING',quantity:1}],
  shippingMethodId:'SHIPPING_ID_STRING', shippingCountry:'US',
  discountCodes:['SAVE10'], insuranceFee:0
  // 恢复订单由会话带入recoveryOrderNo和recoveryKey
}
```

报价不传任意商品单价。会话报价排除显式赠品，由后端优惠规则处理；下单时显式赠品走giftItems，不能把isGift丢掉后按普通商品重复收费。提交时服务端按当前顾客、商品、优惠码及有效免费买赠重新确认每一行的可赠件数，赠品本身不能凑购买门槛。资格失效时提示顾客移除或重选赠品并重新报价，不得静默改为付费商品。套餐购买身份需要另走套餐流程，本适配会话不把bundle拆成普通items；底层quote接口存在bundles字段不代表此会话已实现套餐完整UI。

主要报价响应：

- `currency / subtotalAmount / originalShippingFee / payAmount`：当前结账币种，整数最小货币单位。
- `discountAmount`：商品、订单及运费优惠合计，**已含shippingDiscountAmount**，不能再扣一次免邮。
- `productDiscountAmount / orderDiscountAmount / shippingDiscountAmount`：分项金额。
- `discountCodes`：实际接受的优惠码；`rejectedCodes`：未接受码及原因。不要把输入码原封不动当成功。
- `applications / removedApplications`：当前/移除的优惠明细，含method、code、title、type、discountAmount等。
- `warningCode / warningMessage / reasonCode / message`：组合限制、门槛等反馈。
- `taxAmount / taxInclusive`：若配置税则返回。总额 = subtotal + shipping − discount + insurance +（非含税时的tax）。含税金额仅展示，不再次加上。

会话调用 `calculate(input,insured)` 返回 `{input,quote,insurance,protection,selected,…}`，旧请求过期返回null。成功后要把返回的input（特别是discountCodes）作为下一次提交的基准；界面先显示新quote，再允许submit。没有有效最新报价时submit报错，不替用户静默按新价付款。

<a id="checkout-insurance-slot"></a>

## 6. 邮包险与小棉花插槽

### 6.1 留位置不等于接好保险

```html
<!-- 放在配送/费用摘要合适位置；不要放在支付iframe内部。 -->
<div data-checkout-insurance></div>
```

`data-checkout-insurance` 是结账组件独立的定位标记，小棉花 `shipping-insurance` 由本适配层 `mountInsurance()` 主动挂载一次，或由作者自己画保险 UI 并调用同一会话。按[结账插槽分类表](component-shared.md#component-plugin-slots)另外预留 `checkout-summary-after` 与 `checkout-payment-after` 给通用插件。已有 `checkout-shipping-after` 的组件沿用原有兼容位置，新的保险挂载和通用插件容器分别维护。

空插槽不加固定高度、边距、边框或占位文字；无插件时不影响页面。一个结账组件保留一个保险实例，不同位置不重复挂载以免全局保险选择事件相互干扰。

```js
const plugin = data.plugins.find(p=>p.pluginId==='shipping-insurance');
const config = (()=>{try{return JSON.parse(plugin?.configJson||'{}')}catch{return {}}})();
let insured = Boolean(plugin && config.defaultSelected===true);
const session = checkout.createSession({insuranceEnabled:Boolean(plugin)});
const insuranceView = await checkout.mountInsurance(
  context.root.querySelector('[data-checkout-insurance]'), {
    plugins:data.plugins, currency:data.cart.currency,
    onChange(selected) { insured=selected; session.invalidate(); void recalculate(); }
  }
);
// 报价开始
insuranceView?.update({status:'disabled',premium:0},insured,true);
// 报价结束（state可能为null，先判断）
const state = await session.calculate(input,insured);
if (state) insuranceView?.update(state.insurance,insured,false);
```

`mountInsurance`返回null表示没启用或show=false；否则返回 `{selected,update,dispose}`。它加载已有 `/storefront-v2/plugins/shipping-insurance/1/shipping-insurance.js`，调用beforeMount/mounted，监听 `checkout.insurance-choice`，并在退出时销毁。样式属于组件作者，旧插件DOM使用 `.ck-insurance / .ck-insurance-header / .ck-insurance-choices / .ck-insurance-choice / .ck-insurance-premium / .ck-insurance-error` 等类；可按作者主题覆盖。不要期待仅挂载JS就自动带上系统结账的完整外观。

自己画开关时无需mountInsurance，读取plugin启用配置后把布尔insured传给session.calculate和submit即可。**选了Yes不等于保险费用已经成功确认**，必须等待state.insurance.status='ready'，错误时显示state.insurance.error，并支持改为No或重试。

平台内置结账另有XCOTTON保障详情展示资源v3，当前是页面装配器按系统组件加载的UI增强；它不是外部组件的通用SDK接口。不要凭空调用sdk.xcotton.openDetails等不存在的方法。外部作者若要自定义详情可自行设计说明UI，但保费/勾选/下单仍用本会话，不能自己向XCOTTON申请token、签名或创建保险订单。

### 6.2 真实调用顺序与金额单位

1. 先quote，insuranceFee=0，拿服务端优惠后金额。
2. 插件启用且国家/配送已选择，调用insuranceQuote。示例 `{currency:'USD', totalPrice:'12.50', preferentialPrice:'1.00', taxPrice:'0.00', shipPrice:'3.00', totalPayPrice:'14.50'}`。这里是**主币单位小数字符串**。
3. 只接受 `rcAction:'accept'`、同币种且有效正保费；返回premium主币金额转换成整数分。
4. 选择No：最终insuranceFee=0；Yes：带整数分insuranceFee再quote。会话缓存相同价格条件的保险报价120秒，金额/国家/配送变化自动失效。
5. 下单前再次复核报价、库存、保费；提交 `shippingInsurance:{selected:1|0,premium,currency,serviceOrderNo:''}`。保单后续由后台订单流程处理，不让作者调用第三方投保接口。

## 7. 最小业务骨架：页面事件与生命周期

需要与挽留插件联动时，将「返回购物车」「继续购物」交给宿主 `sdk.navigation.requestExit`，并用当前提交、支付跳转和待确认状态设置 `paymentActive`。用组件的 `context.signal` 取消过期请求。支付成功或失败由独立的支付结果组件查询并分发。见[离开挽留与 App 入口](component-payment.md#storefront-interactions)及[支付结果主体](component-payment.md#payment-result)。

下面逻辑放在配套SDK全文之后。DOM查询、错误框和渲染函数由作者自己实现；示例中的这些函数是**作者函数，不是SDK方法**。

```js
const checkout = window.ShopCCCheckout.create(context);
let data = await checkout.load();
if (data.mode==='assisted') { /* 按第9节渲染专用链路，不继续普通流程 */ return; }
if (data.mode==='recovery' && data.recovery.state!=='READY') {
  showRecoveryStatus(data.recovery); return;
}
if (!data.cart.items.length) { showEmptyCart(); return; }
let cart=data.cart, fields=readForm(), insured=false, state;
const enabled=data.plugins.some(p=>p.pluginId==='shipping-insurance');
const session=checkout.createSession({insuranceEnabled:enabled});
let timer, leadTimer, serial=0, submitting=false;
context.onCleanup(()=>{clearTimeout(timer);clearTimeout(leadTimer)});

function input() { return checkout.input(cart,fields); }
async function recalculate() {
  const revision=++serial; showCalculating(true);
  try {
    const next=await session.calculate(input(),insured);
    if(!next || context.signal.aborted || revision!==serial)return;
    state=next;
    fields.discountCodes=[...next.input.discountCodes];
    renderTotals(next.quote,next.protection);
    renderCouponFeedback(next.quote.rejectedCodes,next.quote.warningMessage);
  } catch(error) {
    if(revision===serial && !context.signal.aborted){state=undefined;showError(error.message);}
  } finally {if(revision===serial)showCalculating(false);}
}
function changed() {
  if(submitting)return;
  fields=readForm(); state=undefined; session.invalidate(); ++serial;
  clearTimeout(timer); timer=setTimeout(recalculate,180);
  clearTimeout(leadTimer); leadTimer=setTimeout(()=>{
    void session.captureLead(input()).catch(e=>showError(e.message));
  },800);
}
form.addEventListener('input',changed,{signal:context.signal});
form.addEventListener('change',changed,{signal:context.signal});
// 国家事件先更新fields、state/city候选和配送选项，再走changed。
// 应用/删除优惠码事件先更新fields.discountCodes，再recalculate；
// 不要在readForm里重新读回已被服务端拒绝的旧码。

form.addEventListener('submit',async event=>{
  event.preventDefault();
  if(submitting || !state || !validateForm())return;
  submitting=true;setPaymentBusy(true);
  try {
    const outcome=await session.submit(input(),insured);
    if(outcome.preview){showPreviewMessage();return;}
    if(outcome.target.type==='iframe')openPaymentDialog(outcome.target.url,outcome.result.orderNo);
    else checkout.redirect(outcome.result);
  } catch(error) {
    showError(error.message);
    if(error.uncertain)showCheckPayment(session.pending?.orderNo);
    else if(error.code===409)await recalculate();
  } finally {submitting=false;setPaymentBusy(false);}
},{signal:context.signal});

checkout.on('cart:changed',async()=>{
  if(submitting || session.busy || session.uncertain)return;
  ++serial;state=undefined;session.invalidate();cart=await checkout.cart();
  if(context.signal.aborted)return;
  renderItems(cart.items);await recalculate();
});
for(const event of ['auth:changed','auth:expired','currency:changed'])
  checkout.on(event,()=>{++serial;state=undefined;session.invalidate();showReloadComponentNotice();});
await recalculate();
```

快捷购买与整车结算是两种不同的业务动作。快捷购买只结算当前规格和本次购买的数量，即使购物车已有同款也要保留原数量。不要把先加购再无条件跳转整车当成快捷购买。测试时预置同款两件和另一商品一件，再买同款一件，核对报价、创单、付款和购物车剩余数量。没有经过验证的入口时保留平台原有购买流程。

当浏览器拒绝追踪或宿主关闭分析时，组件不得从缓存补回广告标识、访客信息或分析会话。不得以统计服务不可用为由取消业务提交或发起第二次创建请求。

新组件只通过结账会话执行业务动作。报价成功不代表顾客确认。不得把邮箱、电话号码或完整地址加进埋点。

<a id="checkout-tracking"></a>

### 7.1 埋点与广告像素

统一通过 `sdk.tracking.track(eventType, data)` 上报，使用本适配层时调用 `checkout.track(name, data)`。SDK 负责会话、访客 ID 和像素分发，按店铺配置转发给已启用的广告平台。组件不加载广告厂商脚本，不读写像素配置，也不手工发送付款尝试、创单或成交像素。同一业务动作只调用一次。埋点失败按非阻塞处理，不影响报价和付款。`eventType` 只接受下面两张表中的名称，其他名称会抛错。

以下事件由 SDK 自动记录，组件不要再次调用：

| 事件 | 自动记录时机 |
|---|---|
| `session_start`、`page_view` | 页面运行时启动时 |
| `product_view` | 在商品详情路由上调用 `sdk.product.detail({routeName})`，且 `routeName` 与当前地址一致时；同一商品只记一次，列表或预加载读取不计 |
| `add_to_cart` | `sdk.cart.add` 成功后，每个普通商品各一次，赠品不计 |
| `payment_attempt` | `session.submit` 通过库存、报价和重复提交校验，实际发起创建订单前 |
| 下单像素 | `session.submit` 创建订单成功后由 SDK 发出 |
| `purchase` | 服务端确认付款成功后由服务端生成。付款页跳转、iframe 消息和浏览器结果页只用于查询或展示状态，不能作为成交依据 |

需要组件自行调用的事件：

| 事件 | 触发节点 | 数据 |
|---|---|---|
| `checkout_start` | 实际进入结账，完成购买项快照读取后 | `items: [{ skuId, quantity }]`，以及 `itemCount`、`currency`、`payAmount`。SKU ID 用字符串，数量用整数。只发送购买行，排除赠品。此处 `payAmount` 是进入结账时的商品小计 |
| `contact_submit` | 联系信息通过当前表单校验 | 可发 `hasPhone: boolean`。姓名、邮箱、电话和完整地址只走业务表单，不进入埋点 |
| `address_add` | 收货地址校验通过 | `country` 为大写两位国家代码 |
| `shipping_select` | 配送确认，且当前地址和配送方式已有有效报价 | `methodId`、`payAmount`、`currency`。此处金额取报价的 `originalShippingFee` |
| `payment_select` | 顾客确认付款方式，且当前输入已有有效报价时。分页结账在付款步骤继续或提交时，单页结账在提交前 | `methodId`、`payAmount`、`currency`，以及 `skuIds`（普通商品 SKU ID 字符串数组，排除赠品）。金额取当前报价的 `payAmount`。同一付款方式、金额和币种只记一次 |
| `cart_update` | 购物车页或抽屉修改普通商品数量，`sdk.cart.update` 成功且重新读取的快照确认数量确实改变后 | `skuId`、`quantity`（新数量）、`cartItemCount`（普通商品总件数）。赠品、失败写入和数量未变不记 |

所有埋点金额均使用当前币种的最小货币单位。分页结账在信息页校验通过时记录地址，在配送页确认有效报价并继续时记录配送。单页结账在收货字段有效时记录地址，在当前配送报价成功且方式实际生效时记录配送，包括使用有效的默认配送方式。优惠券刷新或相同配送重算不重复计为选择。同一会话按「进入结账 → 地址 → 配送 → 付款方式 → 付款尝试」记录，商品统计用 `checkout_start.items` 归集商品与 SKU 的结账会话。装修预览和代客结账不发送这些事件。

部分店铺的正式结账页由宿主接管埋点：SDK 根据结账会话的真实状态自动记录 `checkout_start` 至 `payment_select`，并忽略组件对同名事件的调用。因此按上表调用在两种情况下都不会重复计数，组件无需判断是否被接管。

首次读取country/state等接口、切换候选、捕获lead、后台保存都不要重建整页iframe。组件参数变更按工作台实时预览规则处理；确实需要重建时只刷新当前组件。不要把email、地址、recoveryKey、paymentUrl存进装修参数或组件元数据。

多步页面把上述form拆成多个section：下一步先验证当前区域、完成报价，再隐藏当前section显示下一section；回上一步不销毁session。单页同时显示联系/配送/支付区域。两种模式的submit请求、金额和异常处理完全相同。

## 8. 提交订单、支付URL和状态

会话submit已经负责：复查实时购物车（恢复时确认恢复状态）→ 重新quote/保险 → 对比顾客已看到金额 → 复用captureLead → 按订单号锁定 → createV2 → 保存pending → 解析支付目标 → 清理已购买购物车行。作者不要在它外层再调用order.createV2，否则会重复付款请求。

实际create-v2请求的重要字段：

```js
{
  leadOrderNo:'SERVER_ORDER_NO',
  items:[{skuId:'SKU_ID_STRING',quantity:1,price:1250}],
  giftItems:[{skuId:'GIFT_SKU_ID_STRING',quantity:1}], // 有显式赠品才传
  contact:{email:'buyer@example.com',subscribe:false},
  shippingAddress:{/* 第5节地址 */}, billingAddress:undefined,
  shippingMethodId:'ID', shippingMethodName:'Standard', paymentMethodId:'ID',
  shippingFee:300, insuranceFee:87,
  shippingInsurance:{selected:1,premium:87,currency:'USD',serviceOrderNo:''},
  expectedPayAmount:1637,totalPrice:'16.37',currency:'USD',
  discountCodes:['SAVE10'],buyerNote:''
}
```

该对象由session构建，不要求作者自己计算1637等值。price、运费、库存和优惠都由后端再核验；SDK的设备信息、归因及order.created钩子继续沿用。物流预计不等于实际发货，query shipment不能用于算运费。

会话把 `{orderNo,paymentUrl?,redirectUrl?,actionType?,…}` 交给 `paymentTarget`，优先使用 `paymentUrl`，其次使用 `redirectUrl`。有支付地址且 `actionType === 'iframe'` 时返回 `iframe`，其他有效支付地址返回 `redirect`。单页和多步均须实现全部分支，并按[结账支付生产验收](component-payment.md#checkout-payment-production)验证错误提示和导航。

- `iframe`：作者创建对话框和iframe，src使用target.url；显式提供关闭、返回和查支付状态。不得直接调用checkout.redirect来打开iframe支付。
- `redirect`：调用checkout.redirect(result)，使用后台返回地址，不写死支付域名。
- `result`：没有支付URL时进入 `/payment-result/{orderNo}`。不要编造支付链接。

支付iframe跨域，不能读它的DOM或仅凭关闭事件认定付款成功。失败/断线保留pending，查询服务端状态；`checkoutRetryable:true`或明确终态由宿主pending机制处理。paid/shipped/delivered代表已支付后续状态；payment_failed/expired/cancelled为终止状态，不能一概重新调用createV2。

单独的支付结果组件接入还可阅读资料包的支付结果示例；本说明不新增支付回调接口或改变支付后台流程。

启用新版客服弹窗的 V2 商城按逻辑路由识别结账页与支付结果页。自定义装修沿用 `/checkout` 与 `/payment-result/{orderNo}` 对应的页面，外跳收银台使用 `sdk.checkout.redirect(result)`。客服插件独立查单，组件无需手动触发客服弹窗。结果页仍按示例调用 `sdk.paymentResult.read` 渲染订单状态。仅关闭支付窗口、取消订单或 URL 参数声明成功都不会触发支付结果弹窗。

## 9. 代客结账接口顺序

SDK只在宿主已识别代客链接时使用 `checkout.assisted`，不要尝试伪造参数开启。

```js
const data=await checkout.load();
const snapshot=data.snapshot;
if(snapshot.phase!=='ready'){renderAssistedStatus(snapshot);return;}
const shipping=data.shipping;
// 第一次选择配送，随后更新该方式允许的支付选项。
const selected=shipping[0];
const payments=selected.payments;
const session=checkout.createAssistedSession();
const input={shippingMethodId:String(selected.id),paymentMethodId:String(payments[0].id)};
const state=await session.calculate(input,false);
renderTotals(state.quote);
const outcome=await session.submit(input,false);
// 仍按iframe / redirect / result处理。
```

代客会话使用专门的AssistedInput，只需要shippingMethodId和paymentMethodId，省略普通会话的邮箱/地址/items是有意的。切换配送时支付选项必须切到该shipping.payments，旧支付ID不能留着；普通结账当前并没有这个客户端从属列表，不要混淆。

底层：`assisted.get()/refresh()`读取状态；`deliveryOptions()`取可选配送；`quote(shippingMethodId,insured)`试算；`submit(paymentMethodId,{shippingMethodId,insured,expectedPremium,expectedPayAmount})`提交。订单及会话权限由 SDK 处理，保留原商品价格、地址与优惠码。

## 10. 验收与适用范围

按[支付验收](component-payment.md#checkout-payment-production)和[商城验收表](storefront-acceptance.md#launch-required)验证。启用地区联想、保险、弃单恢复或代客结账时，一并覆盖对应的失败和恢复流程。单页与多步用相同输入验证报价一致。适配会话支持普通 SKU 和显式赠品；套餐沿用专用结账契约。

## 优惠金额上限

后台商品/订单金额优惠可设置每条规则每单最高优惠额及币种，百分比和固定金额均适用；未配置上限保持旧行为。优惠试算及下单服务负责门槛、店铺汇率、封顶和购买行分摊，外部结账组件直接使用现有接口响应的最终金额，不自行按百分比重算、不把最高金额作为客户端请求传入。多券各按自身规则封顶。前端展示试算返回的金额。
