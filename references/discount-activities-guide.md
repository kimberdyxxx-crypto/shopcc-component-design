# 优惠活动查询接入（SDK 2.26.0）

活动查询用于展示当前店铺的公开活动。查询只读；优惠资格、次数、赠品和订单金额由服务端结账流程计算。

正式商城调用相应 SDK 方法。装修预览使用演示数据；真实活动查询在预览中抛出 `PREVIEW_ACTIVITY_QUERY_UNAVAILABLE`。结账报价沿用宿主提供的会话与权限。

## 接口与 SDK 方法

SDK 作用域由当前商城确定。调用成功直接返回业务值，业务失败抛错，ID 一律为字符串。

| 用途 | 公开 SDK 方法 | 便捷方法参数 |
|---|---|---|
| 指定公开活动详情 | `sdk.discount.activity` | `{discountId}` |
| 商品关联活动 | `sdk.discount.productActivities` | `{productId, skuId?}` |
| 结账活动评估 | `sdk.discount.checkoutActivities` | 原优惠试算参数 |

```typescript
const sdk = context.sdk;
const options = { signal: context.signal };
const activity = await sdk.discount.activity({ discountId: '123' }, options);
const related = await sdk.discount.productActivities({
  productId: '456', skuId: '789'
}, options);
const result = await sdk.discount.checkoutActivities({
  currency: 'USD', items: [{ skuId: '789', quantity: 2 }],
  discountCodes: ['SAVE10'], contactEmail: 'buyer@example.test',
  shippingCountry: 'US', shippingMethodId: '234'
}, options);
```

上述为结构示例，ID 和优惠码不是可直接使用的真实业务数据。领域方法接收扁平参数。

## 详情和商品查询

详情返回当前店铺**启用且处于有效期**的公开活动；跨店、失效、定向券和手动发放券统一报不存在，不能用 ID 枚举客户资格或优惠码。

公开活动包括面向全部客户的自动活动和公开优惠码；不公开客户列表、标签、发放明细、使用记录及内部审计字段。详情包含 `discountId/title/method/type/code/valueType/value/currency`、商品范围 `targetScope/targets`、门槛、最高优惠额、有效期、叠加开关、配送国家及 `buyGet`。百分比 value 以万分比表示，例如 1000 表示减免 10%；金额 value 为 currency 的整数最小单位。最低金额、最高优惠额各有独立配置币种。

商品查询返回同结构数组，附 `matchedRoles`：`APPLIES_TO`、`BUY_X`、`GET_Y`。不传 skuId 时匹配该商品任一可用规格，不会把所有规格当作一笔购买。传 skuId 时必须属于该商品和当前商店。商品必须上架、未删除且有可用 SKU。

商品关联表示规则范围相关，**不代表该客户已达标或可与现有优惠叠加**。整单优惠和免运费也会关联商品；最终使用结账查询。套餐专属买赠需要在结账 bundles 中评估，不伪装成单商品优惠。

## 结账输入

与原 apply 共用 `ApplyDiscountReq`：`currency`、`items:[{skuId,quantity}]`、可选 `discountCode/discountCodes`（合并去重，最多5个）、`shippingCountry/shippingMethodId/contactEmail/insuranceFee`。普通商品最多100行；数量必须为正整数。价格、范围和汇率全部由服务端读取。

可使用原 `bundles` 购买结构，普通 items 不重复放套餐子项。套餐恢复仍要求配对的 `recoveryOrderNo/recoveryKey`，后端验证后才排除原订单自己的占用。邮包险不参与优惠。缺失配送信息的免运费活动属于不可用，补全配送后重查。

结账评估发现当前有效自动活动、面向全部客户的公开优惠码，以及本次显式提交的优惠码。不会扫描所有历史、未启用、未来或已过期活动。显式提交的失效码仍在拒绝结果中说明原因。定向/手动券不公开发现；显式输入后沿用原结账邮箱及当前商店资格规则，通过资格检查才显示活动详情，资格拒绝及不存在的优惠码只返回原 `rejectedCodes`，不泄露其活动元数据。

## 三类结果及缺口

响应保留原报价字段：`applications/rejectedCodes/removedApplications/discountAmount/payAmount/currency` 等，新增 `activities` 及三个互斥分组，分组条目与 activities 中的条目相同：

| status | 分组 | 含义 |
|---|---|---|
| `APPLIED` | `appliedActivities` | 已经过叠加、优先级、替换及金额分摊，实际获得优惠 |
| `PENDING` | `pendingActivities` | 其他资格通过，尚缺金额、件数或赠品；已有不可兼容优惠时不会提示盲目凑单 |
| `UNAVAILABLE` | `unavailableActivities` | 缺优惠码、配送条件不全、额度/次数不符、目标不符或叠加冲突等 |

`reasonCode/message` 用于说明原因；公开券达标但未输入优惠码时为 `DISCOUNT_CODE_REQUIRED`，不会自动帮客户使用。替换活动为 `ORDER_PROMOTION_REPLACED`。不要仅按报价顶层 `applied` 判断有无自动活动，使用分组或 applications。

每条评估含：`discountAmount`（本次实际优惠，未生效为0）、`currency`（本次支付币种）、`valueCurrency`（规则 value 的配置币种）、`missingAmount`、`missingQuantity`、`requirements`。

```json
{
  "discountId": "123",
  "status": "PENDING",
  "reasonCode": "DISCOUNT_MINIMUM_NOT_MET",
  "currency": "USD",
  "discountAmount": 0,
  "missingAmount": 2000,
  "missingQuantity": 0,
  "requirements": [{
    "role": "MINIMUM", "type": "AMOUNT",
    "required": 5000, "current": 3000, "currency": "USD",
    "missingAmount": 2000, "missingQuantity": 0
  }]
}
```

这是单条评估的字段节选：表示当前符合范围商品达到30美元，还差20美元。金额缺口按该店本次结账汇率换算，不能按前端展示汇率再次换算。数量门槛 `type=QUANTITY` 时 required/current 表示件数（指定套餐范围为套数），currency 为 null，只使用 missingQuantity。非待达标条目两种缺口均为0。

买赠用 `BUY_X/GET_Y` 两条 requirement 区分购买条件与赠品缺口。先保留 X，再从剩余购买单位中选 Y，同一件不能重复计数；赠品需客户主动加入购物清单。顶层缺口为各 requirement 缺口之和；应优先按 role 分别显示“购买还差…／赠品还差…”，金额和数量不能相加或相互换算。买赠可能有多种凑单方案，这里给出满足一组活动的当前缺口，不承诺金额缺口是所有商品组合的最低采购成本。

更改商品、数量、优惠码、邮箱、币种、国家或配送方式后重新查询；取消过时请求并避免旧响应覆盖新结果。不要缓存资格及实时报价。试算结果不锁定库存、额度、汇率或规则；零额支付及市场限制仍遵循原结账约束。

## 装修中选择要展示的活动

使用工作台动态来源 `getDiscountActivities`。这是有会话校验的工作台选择器，不是商城组件可枚举所有活动的公开方法。候选来自当前店铺启用、在有效期、面向全部客户、非手动发放的自动活动和公开优惠码，只返回显示标签和字符串ID。支持名称搜索和分页，不返回客户、使用或发放明细。选择后保存ID，商城运行时通过 `sdk.discount.activity({discountId}, {signal})` 再次核验；失效或跨店活动不能沿用缓存展示。

```json
{
  "type": "array", "title": "要展示的优惠活动", "default": [], "maxItems": 12,
  "items": {
    "type": "object", "title": "优惠活动", "default": {"discountId": ""},
    "properties": {
      "discountId": {
        "type": "string", "title": "选择优惠活动", "default": "",
        "x-editor": {"control": "select", "options": "getDiscountActivities", "allowCustom": false}
      }
    }
  }
}
```

上面是一个参数字段，不是完整组件JSON。根级仍填写 `minimumSdkVersion:"2.26.0"` 和 `paramsSchema.x-editor.sdkVersion:"2.26.0"`，普通优惠区块分类可用“自定义”，不要伪装成结账页面主体。`[]`表示未选择，不能自动展示全部活动；ID保持字符串。多选活动按配置顺序读取并按ID去重，单条加载失败要明确提示，不能冒充失效或没有优惠。

## 按当前商品、专辑和结账页匹配

`sdk.discount.pageActivities({collectionLimit?:number}, {signal})` 根据当前真实商城路由返回 `{activities, notice?, partial?}`。不需要传shopId，不修改购物车或结账优惠码。

| 页面 | 匹配行为 | 展示边界 |
|---|---|---|
| `/products/{routeName}` | 先解析本店商品，再查关联活动；存在`variant`查询参数时传选中SKU | 只说明关联，不标“已生效”；没有variant时按任一可用规格关联 |
| `/collections/{routeName}` | 遍历专辑商品分页，再按活动ID去重；`all`走全部商品分页 | 表示专辑中至少一个商品相关，不代表全专辑适用 |
| `/checkout` | 使用同页结账主体分享的实际购买输入，调用结账活动评估 | 使用服务端三态和缺口；没有有效输入时返回空列表及等待说明 |
| 其他页面 | 返回空列表和手动配置提示 | 不擅自拿全购物车代替当前页或当前勾选商品 |

专辑默认最多扫描500件商品，`collectionLimit`允许1–500，关联查询最多两路并发。达到上限时`partial=true`且notice写明范围，界面必须保留“部分商品匹配”说明，不把截断当完整结果；列表/关联请求失败直接抛错。商品SKU选择若不更新URL，应直接用`productActivities({productId,skuId})`配合该组件自己的真实选择状态，不猜测其他组件DOM。

`sdk.discount.onPageActivitiesChange(listener)`订阅路由、币种和结账输入变化，返回取消订阅函数。独立组件初始化时必须主动查询一次，订阅回调不能被当成首次加载。页面组件使用SDK导航更新查询参数后会通知；直接改原生history且不通知SDK的自定义组件须自行触发本组件刷新。

```javascript
const sdk = context.sdk;
let controller, revision = 0;
async function refresh() {
  const current = ++revision;
  controller?.abort(); controller = new AbortController();
  // renderLoading、renderActivities、renderError由组件自己的DOM渲染实现提供。
  renderLoading();
  try {
    const value = await sdk.discount.pageActivities({}, {signal:controller.signal});
    if (!context.signal.aborted && current === revision) renderActivities(value);
  } catch (error) {
    if (!context.signal.aborted && current === revision) renderError(error);
  }
}
const off = sdk.discount.onPageActivitiesChange(() => { void refresh(); });
const cleanup = () => { revision++; controller?.abort(); off(); };
context.signal.addEventListener('abort', cleanup, {once:true});
context.onCleanup(cleanup);
void refresh();
```

## 结账主体分享当前输入

自定义结账主体使用 `sdk.checkout.createActivitySource({signal})` 创建属于自己的输入来源。返回 `update(input|null)` 和 `dispose()`。`input`与 `checkoutActivities` 参数一致，必须包含实际选中的SKU/数量或套餐及当前币种，按需包含优惠码、邮箱、国家、配送和恢复订单凭证；不包含客户端单价。输入按值复制，修改原对象不影响已分享状态。

```javascript
const source = context.sdk.checkout.createActivitySource({signal:context.signal});
context.onCleanup(() => source.dispose());
// 表单字段、勾选商品、配送或币种改变时，先清除旧状态。
source.update(null);
// 校验后发布真实购买输入；这里的buildActivityInput由结账主体实现。
source.update(buildActivityInput());
```

后加载展示组件会取得仍活跃主体的当前输入。来源销毁、signal取消后不能继续update；旧来源释放不能清除后来主体的输入。不把邮箱或恢复密钥写入Storage、DOM、URL、日志或参数Schema。只在当前页面、当前店铺SDK实例间交换，不跨商店共享。代客结账按订单快照展示，不用普通购物车重新评估活动。

同一SDK中的checkout.quote、discount.apply和SDK内部试算调用会原生共享最近一次必要输入，供同页优惠展示读取；不使用多版本协调器，也不广播到DOM事件或Storage。路由、购物车、币种变化或当前试算失败时撤销旧状态。作者仍可显式创建来源，并在表单变化时update(null)。不读取其他组件未提交的表单，不抓取DOM金额。

## 预览和验收

装修预览的`activity/productActivities/checkoutActivities/pageActivities`继续抛`PREVIEW_ACTIVITY_QUERY_UNAVAILABLE`，不能扩大访客读取权限。工作台活动选择器在已认证会话中查询选项，不等于开放预览顾客资格。试稿用明确标注的本地示例演示选择、三态和缺口，不把示例当真实店铺数据。正式验收要覆盖手选失效、商品SKU、专辑多页/截断、结账字段变化、后加载、取消、不同店铺隔离及同页不同SDK版本；最终下单始终由服务端重新核验。
