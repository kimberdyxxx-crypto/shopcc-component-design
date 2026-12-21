# 登录、个人中心、订单详情

登录注册对应「登入/注册页」，顾客中心对应「个人中心页」，单笔订单对应「订单详情页」。需要登录时通过 sdk.auth.sendCode 和 verifyCode，版本支持且确需注册时用 register。保留宿主已有登录状态、用户主动操作和验证码错误／冷却处理。身份读取和退出使用 sdk.auth.me／logout。受限预览采用宿主给出的演示或提示，禁止通过真实邮箱触发验证码。

个人中心按需调用 sdk.customer.profile({}, {signal}) 和 sdk.order.list({page,size}, {signal})。订单详情按授权上下文调用 sdk.order.detail({id}, {signal})，物流按需调用 sdk.order.shipment({orderId}, {signal})。Long ID 保留字符串。公开支付结果和登录后订单详情是不同业务；前者见[支付结果](component-payment.md)。订单金额从订单快照读取。处理未登录、过期会话、无访问权限、无物流和查询失败。


| 场景 | SDK 调用与结果 |
|---|---|
| 邮箱验证码 | 用户主动操作后调用 `sdk.auth.sendCode({email}, {signal})`。用 `sdk.auth.verifyCode({email,code}, {signal})` 验证。确需独立注册时用 `sdk.auth.register({email,code,name}, {signal})`。验证或注册成功由 SDK 建立登录状态；界面无需读取或保存 token。 |
| 个人中心 | `sdk.auth.isLoggedIn()` 判断当前状态，`sdk.auth.me({signal})` 核对会话，必要时 `sdk.auth.logout()`。资料用 `sdk.customer.profile({}, {signal})`，读取 `id,email,name,phone,birthday,gender,address`。 |
| 修改资料与收货地址 | 地址用 `sdk.customer.addresses({}, {signal})` 读取 `{shippingAddress1,shippingAddress2,shippingCity,shippingState,shippingCountry,shippingPostalCode}`，与 `profile` 的 `address` 相同。顾客主动保存时调用 `sdk.customer.updateProfile({name?,phone?,birthday?,gender?,shippingAddress1?,shippingAddress2?,shippingCity?,shippingState?,shippingCountry?,shippingPostalCode?}, {signal})`：只提交要修改的字段，省略的字段保持原值，`birthday` 为 `YYYY-MM-DD`。邮箱不能经此修改。成功后重新读取 `profile` 回显，失败时保留表单输入。 |
| 订单列表 | `sdk.order.list({page,size,status?,keyword?}, {signal})` → `{total,records}`。行字段包括 `id,orderNo,status,totalAmount,payAmount,currency,createTime,itemCount,previewItems`；按 `page * size < total` 翻页。 |
| 订单详情 | 已配置 `/account/orders/{id}` 时从 `sdk.navigation.segment('/account/orders', true)` 取订单 ID，调用 `sdk.order.detail({id}, {signal})`，读取订单号、状态、币种、金额和 `items` 快照。 |
| 物流 | 若需要独立读取，用 `sdk.order.shipment({orderId}, {signal})`；字段为 `carrier,trackingNumber,status,shippedAt,deliveredAt`，无物流可返回 null。 |
| 取消待付款订单 | 仅当订单 `status` 为 `pending` 时显示取消入口。顾客确认后调用 `sdk.order.cancel({id, reason?}, {signal})`，`id` 为订单 ID 字符串。成功后重新读取订单详情或列表；订单不存在或已不是待付款时 SDK 抛出错误，显示返回的提示并刷新状态，界面不预先改写状态。 |
| 跳转登录 | 未登录访问需要会话的内容时，用 `sdk.navigation.loginPath()` 取得带当前地址回跳参数的登录链接，再交给 `navigate` 或 `bindLink`。 |

登录或退出后按 `auth:changed` 更新显示，`auth:expired` 时清理旧界面和响应并回到认证态。标识保留字符串；公开支付页使用订单号，账户详情使用当前订单的 ID。邮箱、验证码、订单和物流信息无需写入日志或本地公开配置。

## 订单详情的客户评价与「我的评价」入口

订单详情页在订单已送达且为登录买家本人时提供评价入口：星级、文字与最多 5 张本人图片，资格与稳定 `itemKey` 取 `sdk.review.v2.order({orderId}, {signal})`（默认布局可用 `sdk.review.mountOrder(context, order)`），提交走 `sdk.review.v2.submit({orderId,itemKey,rating,content?,uploadIds?}, {signal})`。评价区必须可维护：每次进入、切单、提交或删除成功后都重新读取回显，已评价行显示原星级、文字与图片并给「修改评价」入口，沿用同一 `itemKey` 覆盖提交，不新建第二条；未改动图片时不传 `uploadIds`，避免清掉原图。删除已评价使用 `sdk.review.v2.remove({reviewId}, {signal})`（`reviewId` 取自 `sdk.review.v2.order` 返回行的字符串编号，返回 `{reviewId, deleted: true}`）；已评价行有 `reviewId` 才显示删除按钮，成功后重新读取回显；没有 `reviewId` 不显示，不得用 `itemKey` / 商品 ID / SKU 充当 `reviewId`，也不得用前端隐藏或本地存储伪装删除。完整契约见[已评价的修改与删除](component-catalog.md#review-edit-delete)。

个人中心可按需增加「我的评价 / 待评价」入口（选做，可省略，建议用 `boolean` 参数控制）：当页订单 ID 交给 `sdk.review.v2.orders({orderIds}, {signal})` 读真实待评价计数，入口跳对应 `/account/orders/{id}`；接口不回历史内容时只做跳转，不伪造「我评价过的商品」列表。见[个人中心「我的评价」入口](component-catalog.md#my-reviews-entry)。

| 场景 | SDK 调用与结果 |
|---|---|
| 订单评价入口 | 仅已送达且本人可评的订单行展示提交入口：`sdk.review.v2.order({orderId}, {signal})` 取资格、`itemKey` 与 `orderItemIndexes`；未送达、未付款或非本人不显示。 |
| 评价图片 | `sdk.review.uploadPhoto(file, orderId, {signal})` 逐张上传，返回 `{id, url}`，最多 5 张；处理上传中、失败重试、移除与超限，`blob:` 预览在卸载时释放。 |
| 提交与修改 | `sdk.review.v2.submit({orderId,itemKey,rating,content?,uploadIds?}, {signal})`。修改用同一 `itemKey` 覆盖提交并预填原值；未改动图片不传 `uploadIds`。提交后为待审核，重新读取回显，不写进公开列表。 |
| 删除评价 | 已评价行有 `reviewId`（来自 `sdk.review.v2.order` 返回行）时渲染并调用 `sdk.review.v2.remove({reviewId}, {signal})` → `{reviewId, deleted: true}`，成功后重新读取回显；没有 `reviewId` 不显示，不用本地隐藏或 `localStorage` 伪装删除。 |
| 我的评价（选做） | `sdk.order.list({page,size}, {signal})` 取当页订单 ID，`sdk.review.v2.orders({orderIds}, {signal})` 读待评价数量；入口用真实计数并跳对应订单详情，缺历史内容时不伪造列表。 |
