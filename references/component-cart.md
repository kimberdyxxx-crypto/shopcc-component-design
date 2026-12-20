# 购物车、加购与页头抽屉

- 发起方先取真实商品规格与库存，校验当前 SKU、数量和按钮状态，防重复提交。通过支持该能力的 SDK await cart.add(skuId, quantity)。赠品模式才按版本约定传 items／giftItems。成功后需要打开抽屉时显式调用 cart.open()，失败显示可恢复提示并保持抽屉现状。
- 接收方监听 cart:open 开抽屉，监听 cart:changed 刷新角标或数据；两者语义独立。读取使用 cart.get／cart.snapshot；有增删改操作才用 update／remove／clear，有勾选才用 cart.selection。快照中的可售状态、币种、金额及赠品标记用 SDK 的实际返回。
- 同页组件共享 SDK 2.26.0 和事件总线。加购成功后，按交互约定调用 `sdk.cart.open()`。装修预览使用当前 iframe 的内存购物车。
- 不定义全局事件总线。初始化、打开后及操作完成后显示可信快照。取消监听与废弃旧响应，处理加载、空车、错误和重新打开。

验收同页组件通过共享 SDK 加购、抽屉只打开一次、数量更新、移除、重复请求保护和预览隔离。有价格先读[公共能力](component-shared.md)，结账入口参见[支付指南](component-payment.md)。

<a id="cart-drawer-receiver"></a>

## 页头抽屉接收方

抽屉使用 `cart-drawer-items-after` 和 `cart-drawer-summary-after`，按[插槽分类表](component-shared.md#component-plugin-slots)保留在对应业务区域。

| 责任 | 调用与数据 |
|---|---|
| 角标 | 使用 `await sdk.cart.get({signal})` 返回的行数组，或复用购物车快照的 `items`。按设计统计各行 `quantity`，SKU 标识为 `skuId` |
| 抽屉明细和价格 | await sdk.cart.snapshot({signal})，读取 items、currency、subtotalCents。明细使用 skuId、quantity、productName、skuName、image、productRouteName、available、unitPriceCents；返回了 selected 或 isGift 时按相应标记处理 |
| 打开与刷新 | sdk.events.on('cart:open', handler) 与 sdk.events.on('cart:changed', handler) 分开订阅。前者打开后读取快照，后者刷新。on 返回取消函数，逐个注册 context.onCleanup。币种或登录身份变化导致数据改变时也刷新 |
| 可编辑抽屉 | sdk.cart.update(skuId, quantity)、sdk.cart.remove(skuId)；启用勾选时使用 sdk.cart.selection.isSelected／set／setAll |

快照的 unitPriceCents 已换算成 snapshot.currency 的最小单位，行金额为有效单价乘数量，使用 sdk.currency.formatMoney 金额格式化一次。赠品按 SDK 标记和零价显示。subtotalCents 是 SDK 快照小计；仅展示已选小计时计算同时可售且选中的行，不能把不可售行或赠品算入应付。若提供已选商品结账，按已配置 /checkout 和它支持的 filter.checkout_skus 传选中且可售的 SKU 字符串列表，空选时禁用。以默认页头的逗号分隔参数为例，不自行创建订单。

**改数量后价格必须同步（购物车页与抽屉）**：数量控件变化（`change` 或步进按钮）调用 `await sdk.cart.update(skuId, quantity)`，数量归零或点移除用 `await sdk.cart.remove(skuId)`。**操作成功后必须重新读取 `sdk.cart.snapshot({signal})` 并重绘整行与摘要**：单行金额 = `unitPriceCents × quantity`，小计 = 新 `subtotalCents`（启用勾选时为有效且选中行 `unitPriceCents × quantity` 之和），用 `sdk.currency.formatMoney` 格式化一次、不再 `convertMinorUnits`；不能只改数量输入框、不能沿用旧快照的单价 / 小计，也不能只等 `cart:changed` 事件而不主动刷新。`cart:changed` 到达时同样刷新，主动刷新与事件刷新共用请求序号，旧响应忽略。更新期间禁用该行数量 / 移除控件防重复；失败时把数量回滚为原值、保留原金额并给出可重试提示。

手动点击和事件到达共用幂等的打开逻辑；同一次点击不能刚打开又被外部关闭处理器关掉。支持关闭按钮、遮罩、Escape 并恢复焦点。空车、读取失败、快速开关和数量请求乱序要可验收。

授权装修预览直接使用SDK 2.26.0的内存购物车及cart.preview。不能只凭runtime.readOnly禁用本来可用的内存购物车，也不能借此开启真实交易写入。独立组件预览、模板演示和线上访客分别检查。

<a id="cart-page"></a>

## 购物车页面主体

购物车页使用 `cart-items-after` 和 `cart-summary-after`，按[插槽分类表](component-shared.md#component-plugin-slots)保留在对应业务区域。

使用已配置的 `/cart`，声明「页面组件 / 其他页面」。首次加载 `sdk.cart.snapshot({signal})`，随后订阅 `cart:changed`。可编辑数量用 `await sdk.cart.update(skuId, quantity)`，明确移除用 `await sdk.cart.remove(skuId)`。**数量修改成功后必须重新读取 `sdk.cart.snapshot({signal})` 并重绘**，让单行金额（`unitPriceCents × quantity`）和小计（新 `subtotalCents`，或勾选时有效选中行合计）同步增加 / 减少；不能只改输入框数字或等事件而不刷新，也不能沿用旧快照金额。单行提交中禁重复操作，失败保留原状态并可重试。总价、可售性和赠品处理沿用本指南抽屉表。独立购物车页面无需发送或消费 `cart:open`。

全量结账跳已配置的 `/checkout`；只结算已选行时沿用本指南的 `filter.checkout_skus` 条件，禁用空购物车或只有不可售行的提交。加载、空车、错误与慢请求都要有可见状态。


<a id="cart-discount-apply"></a>

## 购物车与抽屉的优惠码 APPLY

SDK 2.26.0 的 `sdk.discount.apply(input, {signal})` 可以在购物车页和页头抽屉调用。普通商品试算传当前参与结算的 SKU、数量、币种和优惠码，无需先创建结账会话或填写完整街道地址。试算由服务端读取价格和优惠规则。受邮箱、配送国家或配送方式限制的优惠，还需相应信息；缺少条件时展示实际拒绝原因。

下面展示一次普通商品试算。启用勾选时，items 只保留当前选择的可售普通商品。套餐应按[优惠活动输入](discount-activities-guide.md)携带 bundles，不把套餐子项重复放进 items。

```javascript
const { sdk, signal } = context;
const snapshot = await sdk.cart.snapshot({ signal });
// 本例结算全部可售普通商品。只结算勾选行时，在这里增加选择条件。
const items = snapshot.items
  .filter(item => item.available && !item.isGift && !item.bundleInstanceId)
  .map(item => ({ skuId: item.skuId, quantity: item.quantity }));
const discountCodes = ['SAVE10']; // 使用买家输入的码，此处仅演示调用形状。
const result = await sdk.discount.apply({
  currency: snapshot.currency.code,
  items,
  discountCodes
}, { signal });
// 使用实际结果显示优惠及拒绝原因，金额均为返回币种的整数最小单位。
const discountText = sdk.currency.formatMoney(result.discountAmount, snapshot.currency);
const rejectedCodes = result.rejectedCodes || [];
```

APPLY 操作立即进入等待态并阻止重复提交。商品、数量、选择、币种或优惠码变化时撤销旧试算，再按最新输入读取；用请求序号及取消信号防止迟到结果覆盖。请求失败显示可恢复提示。不能仅因请求成功就显示“优惠已生效”，应核对返回的 applications 与 rejectedCodes。不得在前端伪造优惠金额，也不能把尚未确定的运费或税费当作最终应付。

默认结账组件接收查询参数 `filter.discount_codes`，多个码用逗号分隔。按已配置的结账路由使用 `sdk.navigation.buildLink('/checkout', {'filter.discount_codes': discountCodes.join(',')})` 生成链接，已有选中商品条件同时保留。不要自行假定 `discountCode` 查询参数一定被目标组件读取。进入结账及创建订单时服务端再次核算，试算不预占优惠名额。

### 赠品详情入口

购物车快照中的商品路由字段为 `productRouteName`。赠品和普通商品都按该字段及当前已配置的商品路由生成 SDK 导航链接。它不是 `routeName`，也不使用 productId 或 skuId 拼详情地址。字段缺失时隐藏对应入口，保留赠品明细。
