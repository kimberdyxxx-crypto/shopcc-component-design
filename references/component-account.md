# 登录、个人中心、订单详情

登录注册对应「登入/注册页」，顾客中心对应「个人中心页」，单笔订单对应「订单详情页」。需要登录时通过 sdk.auth.sendCode 和 verifyCode，版本支持且确需注册时用 register。保留宿主已有登录状态、用户主动操作和验证码错误／冷却处理。身份读取和退出使用 sdk.auth.me／logout。受限预览采用宿主给出的演示或提示，禁止通过真实邮箱触发验证码。

个人中心按需调用 sdk.customer.profile({}, {signal}) 和 sdk.order.list({page,size}, {signal})。订单详情按授权上下文调用 sdk.order.detail({id}, {signal})，物流按需调用 sdk.order.shipment({orderId}, {signal})。Long ID 保留字符串。公开支付结果和登录后订单详情是不同业务；前者见[支付结果](component-payment.md)。订单金额从订单快照读取。处理未登录、过期会话、无访问权限、无物流和查询失败。


| 场景 | SDK 调用与结果 |
|---|---|
| 邮箱验证码 | 用户主动操作后调用 `sdk.auth.sendCode({email}, {signal})`。用 `sdk.auth.verifyCode({email,code}, {signal})` 验证。确需独立注册时用 `sdk.auth.register({email,code,name}, {signal})`。验证或注册成功由 SDK 建立登录状态；界面无需读取或保存 token。 |
| 个人中心 | `sdk.auth.isLoggedIn()` 判断当前状态，`sdk.auth.me({signal})` 核对会话，必要时 `sdk.auth.logout()`。资料用 `sdk.customer.profile({}, {signal})`，读取 `id,email,name,phone,birthday,gender,address`。 |
| 订单列表 | `sdk.order.list({page,size,status?,keyword?}, {signal})` → `{total,records}`。行字段包括 `id,orderNo,status,totalAmount,payAmount,currency,createTime,itemCount,previewItems`；按 `page * size < total` 翻页。 |
| 订单详情 | 已配置 `/account/orders/{id}` 时从 `sdk.navigation.segment('/account/orders', true)` 取订单 ID，调用 `sdk.order.detail({id}, {signal})`，读取订单号、状态、币种、金额和 `items` 快照。 |
| 物流 | 若需要独立读取，用 `sdk.order.shipment({orderId}, {signal})`；字段为 `carrier,trackingNumber,status,shippedAt,deliveredAt`，无物流可返回 null。 |

登录或退出后按 `auth:changed` 更新显示，`auth:expired` 时清理旧界面和响应并回到认证态。标识保留字符串；公开支付页使用订单号，账户详情使用当前订单的 ID。邮箱、验证码、订单和物流信息无需写入日志或本地公开配置。
