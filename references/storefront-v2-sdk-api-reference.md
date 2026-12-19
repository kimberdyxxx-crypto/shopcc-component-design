# Storefront V2 SDK 全量接口使用说明

基础接口表由`frontend-v2/scripts/api_catalog.py`提取，本文另含人工核对的业务补充及资料包相对链接，不应被生成器原文覆盖。当前全仓生成入口对部分非public Controller不支持，不能据此承诺一条build.py --check即可校验所有扩展；接口清单、运行SDK版本和目标宿主能力应分别核对。

当前 SDK 注册表覆盖 **55 个控制器、180 条 HTTP 路由**：商店接口 85 条、管理接口 78 条、仅服务端接口 17 条。本轮定向核对优惠 Controller，不代表全仓映射重新扫描。多路径映射分别提供方法；固定 HEAD 映射保留 HEAD，动态 ANY 映射使用 `options.method`。

组件预览的`context.params`/可选`onParamsChange`属于宿主运行协议，不是下列业务接口。参数兼容及运行错误恢复见[主指南第5.3节](ai-guide.md#preview-params-contract)；不要新增或猜测sdk.onParamsChange方法。

## 1. 统一调用方式

页面组件使用 `context.sdk`。独立调用可用 `window.ShopCC.createSdk({ shopId: "7" })`；不再使用时调用 `sdk.dispose()`。请求按当前域名走 `/api`，商店由后端 Host 解析；shopId 用于本地状态隔离，不能通过 query 覆盖租户。

```typescript
const sdk = context.sdk;
const product = await sdk.controllers.ProductController.detail({
  query: { routeName: "red-shirt" }
}, { signal: context.signal });
const page = await sdk.controllers.ProductController.listPage({
  body: { page: 1, size: 12, sortBy: "price_asc" }
}, { signal: context.signal });
```

所有封装统一接收 `{ path, query, body, headers }`，无需猜测 GET/POST 参数位置。未声明的分区可省略。方法的参数分区及基础类型提供 TypeScript 声明；body 保留 unknown，响应默认 unknown，可用 `<YourResponse>` 指定业务类型；原始响应默认 `Response`。这不代表已经验证每个业务 DTO 的运行时字段。

`sdk.api.call(operationId, args, options)` 仍可调用同一接口；现有 `sdk.auth/cart/order/product` 等便捷方法保留兼容性。全量 controllers 封装是低层请求封装，不触发便捷方法的 token 持久化、购物车合并、归因补全或浏览器埋点事件。登录应使用 `sdk.auth.verifyCode`，普通购物应使用 `sdk.cart`，创单归因应使用 `sdk.order.createLead/createV2`。

## 2. 权限与响应

- `storefront`：商店接口；标注 LoginRequired 的操作由 SDK 要求顾客登录，并自动发送 Bearer。订单接口登录后也自动携带 Bearer。
- `admin`：只在独立管理页面创建 `ShopCC.createSdk({ shopId: "7", adminToken })`，自动发送 `X-Decoration-Token`。不要把管理凭据注入公开组件；最终授权由 Java 决定，SDK 分类不是安全边界，也不保证历史管理接口实际校验该 Header。
- `serverOnly`：同样登记并生成封装，但浏览器调用会在网络前抛出 SERVER_ONLY；RSA 签名、回调和 HTML 渲染应由服务端/支付商或浏览器直接访问对应页面完成，SDK 不提供私钥或绕过验签。ANY 的 RSA 接口仍按服务端契约只接受 POST。
- 普通接口解包 `{ code, msg, data }`，返回 data；HTTP 错误和业务 code 非 200 抛出 `ShopccApiError`；401 清除顾客 token 并发出 auth:expired。原始响应不自动解析，使用 text/json/blob。
- options 支持 signal、timeoutMs（默认 15000）、method（仅 ANY 接口）、raw（原始响应）、bodyFormat（json/raw）、contentType（原始请求体 MIME）。取消组件请求需传 context.signal；页面/SDK 销毁同时取消所有请求。
- path 参数编码，Long ID 用字符串保留精度；query 数组生成重复参数；JSON body 设置 Content-Type。MultipartFile 用 FormData；不要手动设置 multipart Content-Type。Gateway 透传非 JSON 请求时，用 bodyFormat: "raw"，body 支持字符串、Blob、ArrayBuffer、TypedArray 和 URLSearchParams，必要时传 contentType。
- headers 只能填写接口声明的普通请求 Header，禁止覆盖 Authorization、Host 或 X-Decoration-Token；Java 自动注入的 GetShop、RequestAttribute、HttpServletRequest/Response 不由组件传递。
- 预览拒绝业务写入；既有只读 POST 查询白名单保持有效。不执行接口调用的自动重试，尤其不自动重试创单。

## 3. 上传、多路径与原始响应示例

```typescript
const form = new FormData();
form.append("file", file);
const uploaded = await sdk.controllers.GuestMessageController.image({ body: form });
await managementSdk.controllers.StorefrontV2ManagementController.savePage({
  query: { decorationId: "0" },
  body: { route: "/", pageName: "Home", components: [], settings: {}, seo: {} }
});
const robotsResponse = await sdk.controllers.SeoController.robots();
const robotsText = await robotsResponse.text();
const proxyResponse = await sdk.controllers.FreePayProxyController.proxy({
  path: { path: "pre-checkout/order" }
}, { method: "GET" });
const html = await proxyResponse.text();
const forwarded = await sdk.controllers.FreePayProxyController.proxy({
  path: { path: "channel/create" },
  query: { mode: "test" },
  body: "<request><amount>100</amount></request>"
}, { method: "POST", bodyFormat: "raw", contentType: "application/xml" });
```

管理页需先通过授权流程获得 adminToken；示例中的 managementSdk 是独立管理 SDK 实例。上传返回值默认 unknown，应按具体业务声明类型。SEO、媒体、GIF、Gateway 和 HTML 渲染响应不套用 Result 解包。

## 4. 逐接口清单

参数标注“必传/可选”来自 Spring 绑定注解，只描述参数分区，不推断 JSON body 字段必填性。body 字段列出 Java record/class 可提取的顶层成员；嵌套 DTO、Map 键、服务端默认值和业务约束以 Java 源码为准。金额请按实际字段区分整数分与字符串主币单位，不能统一乘除 100。

### ArticleController

#### `detail`

- SDK 已解包返回对象：id（字符串）、title、slug、summary、coverImage、publishedAt（LocalDateTime字符串或null）、content；不是 `{data:...}`。详情缺失为业务 code=500，SDK 抛错，不保证 HTTP 404。

- 调用：`sdk.controllers.ArticleController.detail(args, options)`
- operationId：`ArticleController.detail`；HTTP：`GET /article/detail`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ArticleController.java)
- 参数：query `slug`，Java `String`，必传

#### `page`

- body 是 `{page,size}`，不套 req；字段省略/null 默认1/10。SDK 返回 `{total,records}`，records 每项字段：id（字符串）、title、slug、summary、coverImage、publishedAt（LocalDateTime字符串或null）；无正文 content、pages 或 hasNext。排序由后端固定，不支持猜测的搜索/分类参数。

- 调用：`sdk.controllers.ArticleController.page(args, options)`
- operationId：`ArticleController.page`；HTTP：`POST /article/page`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ArticleController.java)
- 参数：body `req`，Java `PageReq`，必传
- body 顶层字段：`Integer page, Integer size`

#### `titles`

- SDK 已解包为 `[{slug,title}]` 数组，无 id/正文或分页外壳。

- 调用：`sdk.controllers.ArticleController.titles(args, options)`
- operationId：`ArticleController.titles`；HTTP：`GET /article/titles`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ArticleController.java)
- 参数：无。

### AuthController

#### `sendCode`

- 调用：`sdk.controllers.AuthController.sendCode(args, options)`
- operationId：`AuthController.sendCode`；HTTP：`POST /auth/send-code`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/AuthController.java)
- 参数：body `body`，Java `Map<String, String>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`email`；这不代替服务层校验。

#### `verifyCode`

- 调用：`sdk.controllers.AuthController.verifyCode(args, options)`
- operationId：`AuthController.verifyCode`；HTTP：`POST /auth/verify-code`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/AuthController.java)
- 参数：body `body`，Java `Map<String, String>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`code`、`email`；这不代替服务层校验。

#### `register`

- 调用：`sdk.controllers.AuthController.register(args, options)`
- operationId：`AuthController.register`；HTTP：`POST /auth/register`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/AuthController.java)
- 参数：body `body`，Java `Map<String, String>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`code`、`email`、`name`；这不代替服务层校验。

#### `me`

- 调用：`sdk.controllers.AuthController.me(args, options)`
- operationId：`AuthController.me`；HTTP：`GET /auth/me`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/AuthController.java)
- 参数：无。

### BDomainProxyController

#### `proxy`

- 调用：`sdk.controllers.BDomainProxyController.proxy(args, options)`
- operationId：`BDomainProxyController.proxy`；HTTP：`ANY /payment-order/proxy-create`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<byte[]>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/BDomainProxyController.java)
- 参数：无显式绑定参数；ANY 代理可传 body 与 options.method。

### BlogController

#### `detail`

- SDK 已解包返回对象：id（字符串）、title、slug、summary、coverImage、author、publishedAt（LocalDateTime字符串或null）、content；不是 `{data:...}`。详情缺失为业务 code=500，SDK 抛错，不保证 HTTP 404。

- 调用：`sdk.controllers.BlogController.detail(args, options)`
- operationId：`BlogController.detail`；HTTP：`GET /blog/detail`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/BlogController.java)
- 参数：query `slug`，Java `String`，必传

#### `page`

- body 是 `{page,size}`，不套 req；字段省略/null 默认1/10。SDK 返回 `{total,records}`，records 每项字段：id（字符串）、title、slug、summary、coverImage、author、publishedAt（LocalDateTime字符串或null）；无正文 content、pages 或 hasNext。排序由后端固定，不支持猜测的搜索/分类参数。

- 调用：`sdk.controllers.BlogController.page(args, options)`
- operationId：`BlogController.page`；HTTP：`POST /blog/page`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/BlogController.java)
- 参数：body `req`，Java `PageReq`，必传
- body 顶层字段：`Integer page, Integer size`

#### `titles`

- SDK 已解包为 `[{slug,title}]` 数组，无 id/正文或分页外壳。

- 调用：`sdk.controllers.BlogController.titles(args, options)`
- operationId：`BlogController.titles`；HTTP：`GET /blog/titles`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/BlogController.java)
- 参数：无。

### BundleComboController

#### `detail`

- 调用：`sdk.controllers.BundleComboController.detail(args, options)`
- operationId：`BundleComboController.detail`；HTTP：`GET /bundle-combo/detail`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/BundleComboController.java)
- 参数：query `routeName`，Java `String`，必传

### BundleController

#### `detail`

- 调用：`sdk.controllers.BundleController.detail(args, options)`
- operationId：`BundleController.detail`；HTTP：`GET /bundle/detail`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/BundleController.java)
- 参数：query `routeName`，Java `String`，必传

### CartController

#### `get`

- 调用：`sdk.controllers.CartController.get(args, options)`
- operationId：`CartController.get`；HTTP：`GET /cart/get`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<List<CartVO>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CartController.java)
- 参数：无。

#### `add`

- 调用：`sdk.controllers.CartController.add(args, options)`
- operationId：`CartController.add`；HTTP：`POST /cart/add`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CartController.java)
- 参数：body `body`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`quantity`、`skuId`；这不代替服务层校验。

#### `update`

- 调用：`sdk.controllers.CartController.update(args, options)`
- operationId：`CartController.update`；HTTP：`POST /cart/update`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CartController.java)
- 参数：body `body`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`quantity`、`skuId`；这不代替服务层校验。

#### `remove`

- 调用：`sdk.controllers.CartController.remove(args, options)`
- operationId：`CartController.remove`；HTTP：`POST /cart/remove`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CartController.java)
- 参数：body `body`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`skuId`；这不代替服务层校验。

#### `clear`

- 调用：`sdk.controllers.CartController.clear(args, options)`
- operationId：`CartController.clear`；HTTP：`POST /cart/clear`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CartController.java)
- 参数：无。

#### `merge`

- 调用：`sdk.controllers.CartController.merge(args, options)`
- operationId：`CartController.merge`；HTTP：`POST /cart/merge`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CartController.java)
- 参数：body `body`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`items`；这不代替服务层校验。

### CheckoutController

#### `getCheckoutUrl`

- 调用：`sdk.controllers.CheckoutController.getCheckoutUrl(args, options)`
- operationId：`CheckoutController.getCheckoutUrl`；HTTP：`GET /pre-checkout/get-checkout-url/{orderNo}`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CheckoutController.java)
- 参数：path `orderNo`，Java `String`，必传
- 参数：query `recoveryKey`，Java `String`，可选

#### `getCheckoutUrlLegacy`

- 调用：`sdk.controllers.CheckoutController.getCheckoutUrlLegacy(args, options)`
- operationId：`CheckoutController.getCheckoutUrlLegacy`；HTTP：`GET /checkout/get-checkout-url/{orderNo}`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CheckoutController.java)
- 参数：path `orderNo`，Java `String`，必传
- 参数：query `recoveryKey`，Java `String`，可选

#### `getPaymentUrls`

- 调用：`sdk.controllers.CheckoutController.getPaymentUrls(args, options)`
- operationId：`CheckoutController.getPaymentUrls`；HTTP：`GET /pre-checkout/payment-urls/{paymentNo}`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, String>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CheckoutController.java)
- 参数：path `paymentNo`，Java `String`，必传

### CollectionController

#### `list`

- 调用：`sdk.controllers.CollectionController.list(args, options)`
- operationId：`CollectionController.list`；HTTP：`POST /collection/list`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<CollectionVO>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CollectionController.java)
- 参数：无。

#### `detail`

- 调用：`sdk.controllers.CollectionController.detail(args, options)`
- operationId：`CollectionController.detail`；HTTP：`GET /collection/detail`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CollectionController.java)
- 参数：query `routeName`，Java `String`，必传
- 参数：query `page`，Java `Integer`，可选，默认 `1`
- 参数：query `size`，Java `Integer`，可选，默认 `20`
- 参数：query `sortBy`，Java `String`，可选

### CurrencyController

#### `shopCurrencies`

- 调用：`sdk.controllers.CurrencyController.shopCurrencies(args, options)`
- operationId：`CurrencyController.shopCurrencies`；HTTP：`GET /currency/shop`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CurrencyController.java)
- 参数：无。

### CustomerController

#### `profile`

- 调用：`sdk.controllers.CustomerController.profile(args, options)`
- operationId：`CustomerController.profile`；HTTP：`GET /customer/profile`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CustomerController.java)
- 参数：无。

#### `updateProfile`

- 调用：`sdk.controllers.CustomerController.updateProfile(args, options)`
- operationId：`CustomerController.updateProfile`；HTTP：`PUT /customer/profile`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CustomerController.java)
- 参数：body `body`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`birthday`、`gender`、`name`、`phone`、`shippingAddress1`、`shippingAddress2`、`shippingCity`、`shippingCountry`、`shippingPostalCode`、`shippingState`；这不代替服务层校验。

#### `addresses`

- 调用：`sdk.controllers.CustomerController.addresses(args, options)`
- operationId：`CustomerController.addresses`；HTTP：`GET /customer/addresses`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CustomerController.java)
- 参数：无。

### DiscountController

#### `apply`

- 调用：`sdk.controllers.DiscountController.apply(args, options)`
- operationId：`DiscountController.apply`；HTTP：`POST /discount/apply`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java)
- 参数：body `req`，Java `ApplyDiscountReq`，必传
- body 顶层字段：`String discountCode, List<String> discountCodes, String currency, List<Item> items, String shippingMethodId, String shippingCountry, String contactEmail, Integer insuranceFee, List<java.util.Map<String, Object>> bundles, String recoveryOrderNo, String recoveryKey`

#### `activity`

- 调用：`sdk.controllers.DiscountController.activity(args, options)`
- operationId：`DiscountController.activity`；HTTP：`POST /discount/activity`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java)
- 参数：body `req`，Java `ActivityReq`，必传
- body 顶层字段：`String discountId`
- SDK2.26.0新增，只读、不占用名额；便捷方法为sdk.discount.activity/productActivities/checkoutActivities，参数直接传业务字段，不套body。
- 详情和商品关联只发现当前店铺有效公开活动；不枚举手动券、客户标签或客户专属优惠码。商品关联不代表本次结账已生效。
- 结账新增activities及appliedActivities/pendingActivities/unavailableActivities；APPLIED为实际分摊结果，PENDING为可补齐门槛，其他资格/额度/配送/叠加问题为UNAVAILABLE。
- missingAmount为支付币种整数最小单位，missingQuantity为件/套数；requirements按MINIMUM/BUY_X/GET_Y分开，金额和件数不可混算。公开优惠码不自动应用，达标后仍需输入优惠码。
- 新查询装修预览仅用示例，不走公共读取回退；已有apply会话桥不变。完整示例见外部资料包discount-activities-guide.md。

#### `productActivities`

- 调用：`sdk.controllers.DiscountController.productActivities(args, options)`
- operationId：`DiscountController.productActivities`；HTTP：`POST /discount/product-activities`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<java.util.List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java)
- 参数：body `req`，Java `ProductActivitiesReq`，必传
- body 顶层字段：`String productId, String skuId`
- SDK2.26.0新增，只读、不占用名额；便捷方法为sdk.discount.activity/productActivities/checkoutActivities，参数直接传业务字段，不套body。
- 详情和商品关联只发现当前店铺有效公开活动；不枚举手动券、客户标签或客户专属优惠码。商品关联不代表本次结账已生效。
- 结账新增activities及appliedActivities/pendingActivities/unavailableActivities；APPLIED为实际分摊结果，PENDING为可补齐门槛，其他资格/额度/配送/叠加问题为UNAVAILABLE。
- missingAmount为支付币种整数最小单位，missingQuantity为件/套数；requirements按MINIMUM/BUY_X/GET_Y分开，金额和件数不可混算。公开优惠码不自动应用，达标后仍需输入优惠码。
- 新查询装修预览仅用示例，不走公共读取回退；已有apply会话桥不变。完整示例见外部资料包discount-activities-guide.md。

#### `checkoutActivities`

- 调用：`sdk.controllers.DiscountController.checkoutActivities(args, options)`
- operationId：`DiscountController.checkoutActivities`；HTTP：`POST /discount/checkout-activities`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DiscountController.java)
- 参数：body `req`，Java `ApplyDiscountReq`，必传
- body 顶层字段：`String discountCode, List<String> discountCodes, String currency, List<Item> items, String shippingMethodId, String shippingCountry, String contactEmail, Integer insuranceFee, List<java.util.Map<String, Object>> bundles, String recoveryOrderNo, String recoveryKey`
- SDK2.26.0新增，只读、不占用名额；便捷方法为sdk.discount.activity/productActivities/checkoutActivities，参数直接传业务字段，不套body。
- 详情和商品关联只发现当前店铺有效公开活动；不枚举手动券、客户标签或客户专属优惠码。商品关联不代表本次结账已生效。
- 结账新增activities及appliedActivities/pendingActivities/unavailableActivities；APPLIED为实际分摊结果，PENDING为可补齐门槛，其他资格/额度/配送/叠加问题为UNAVAILABLE。
- missingAmount为支付币种整数最小单位，missingQuantity为件/套数；requirements按MINIMUM/BUY_X/GET_Y分开，金额和件数不可混算。公开优惠码不自动应用，达标后仍需输入优惠码。
- 新查询装修预览仅用示例，不走公共读取回退；已有apply会话桥不变。完整示例见外部资料包discount-activities-guide.md。

完整接入示例：[优惠活动查询](discount-activities-guide.md)。

### DomainController

#### `bind`

- 调用：`sdk.controllers.DomainController.bind(args, options)`
- operationId：`DomainController.bind`；HTTP：`POST /domain/bind`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<ShopDomain>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DomainController.java)
- 参数：body `req`，Java `BindReq`，必传
- body 顶层字段：`String domain`

#### `verify`

- 调用：`sdk.controllers.DomainController.verify(args, options)`
- operationId：`DomainController.verify`；HTTP：`POST /domain/verify`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<ShopDomain>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DomainController.java)
- 参数：body `req`，Java `VerifyReq`，必传
- body 顶层字段：`Long id`

#### `unbind`

- 调用：`sdk.controllers.DomainController.unbind(args, options)`
- operationId：`DomainController.unbind`；HTTP：`POST /domain/unbind`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DomainController.java)
- 参数：body `req`，Java `UnbindReq`，必传
- body 顶层字段：`Long id`

#### `list`

- 调用：`sdk.controllers.DomainController.list(args, options)`
- operationId：`DomainController.list`；HTTP：`GET /domain/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<ShopDomain>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DomainController.java)
- 参数：无。

### DomainRoutingProofController

#### `proof`

- 调用：`sdk.controllers.DomainRoutingProofController.proof(args, options)`
- operationId：`DomainRoutingProofController.proof`；HTTP：`GET /storefront-v2/domain-routing-proof/{token}`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/DomainRoutingProofController.java)
- 参数：path `token`，Java `String`，必传

### EmailController

#### `send`

- 调用：`sdk.controllers.EmailController.send(args, options)`
- operationId：`EmailController.send`；HTTP：`POST /email/send`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, String>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailController.java)
- 参数：body `req`，Java `SendReq`，必传
- body 顶层字段：`String templateCode, String recipientEmail, String recipientName, Map<String, Object> data, Integer priority`

#### `settingList`

- 调用：`sdk.controllers.EmailController.settingList(args, options)`
- operationId：`EmailController.settingList`；HTTP：`GET /email/setting/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailController.java)
- 参数：无。

#### `settingToggle`

- 调用：`sdk.controllers.EmailController.settingToggle(args, options)`
- operationId：`EmailController.settingToggle`；HTTP：`POST /email/setting/toggle`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailController.java)
- 参数：body `req`，Java `ToggleReq`，必传
- body 顶层字段：`String templateCode, Boolean enabled`

#### `settingBatch`

- 调用：`sdk.controllers.EmailController.settingBatch(args, options)`
- operationId：`EmailController.settingBatch`；HTTP：`POST /email/setting/batch`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailController.java)
- 参数：body `req`，Java `BatchReq`，必传
- body 顶层字段：`List<Item> settings`

#### `recordList`

- 调用：`sdk.controllers.EmailController.recordList(args, options)`
- operationId：`EmailController.recordList`；HTTP：`POST /email/record/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailController.java)
- 参数：body `req`，Java `RecordListReq`，必传
- body 顶层字段：`Integer page, Integer size`

### EmailEntryController

#### `record`

- 调用：`sdk.controllers.EmailEntryController.record(args, options)`
- operationId：`EmailEntryController.record`；HTTP：`POST /event/email-entry`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailEntryController.java)
- 参数：body `body`，Java `EntryRequest`，必传
- body 顶层字段：`String token, String eventId, String landingPath`

### EmailOpenController

#### `image`

- 调用：`sdk.controllers.EmailOpenController.image(args, options)`
- operationId：`EmailOpenController.image`；HTTP：`GET /event/email-open/{token}.gif`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<byte[]>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailOpenController.java)
- 参数：path `token`，Java `String`，必传
- 参数：headers `User-Agent`，Java `String`，可选

#### `head`

- 调用：`sdk.controllers.EmailOpenController.head(args, options)`
- operationId：`EmailOpenController.head`；HTTP：`HEAD /event/email-open/{token}.gif`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<byte[]>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailOpenController.java)
- 参数：path `token`，Java `String`，必传

### EmailTemplateController

#### `list`

- 调用：`sdk.controllers.EmailTemplateController.list(args, options)`
- operationId：`EmailTemplateController.list`；HTTP：`GET /email-template/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<SysEmailTemplate>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java)
- 参数：无。

#### `get`

- 调用：`sdk.controllers.EmailTemplateController.get(args, options)`
- operationId：`EmailTemplateController.get`；HTTP：`GET /email-template/get`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<SysEmailTemplate>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java)
- 参数：query `code`，Java `String`，必传

#### `save`

- 调用：`sdk.controllers.EmailTemplateController.save(args, options)`
- operationId：`EmailTemplateController.save`；HTTP：`POST /email-template/save`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<SysEmailTemplate>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java)
- 参数：body `template`，Java `SysEmailTemplate`，必传
- body 顶层字段：`Long id, String templateCode, String templateName, String templateType, String eventType, String subject, String content, String variableList, String cssContent, String logoUrl, String accentColor, Integer sortOrder, Integer isSystem, String description, Integer status, LocalDateTime createTime, LocalDateTime updateTime, Long deleted`

#### `delete`

- 调用：`sdk.controllers.EmailTemplateController.delete(args, options)`
- operationId：`EmailTemplateController.delete`；HTTP：`POST /email-template/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EmailTemplateController.java)
- 参数：query `id`，Java `Long`，必传

### EventController

#### `track`

- 调用：`sdk.controllers.EventController.track(args, options)`
- operationId：`EventController.track`；HTTP：`POST /event/track`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：body `req`，Java `TrackReq`，必传
- body 顶层字段：`String customerId, String sessionId, String visitorId, String analyticsSessionId, String eventId, String occurredAt, String eventType, String eventData, String domain, String pageUrl, String pageTitle, String referrer, String utmSource, String utmMedium, String utmCampaign, String utmContent, String utmTerm, String fbclid, String ttclid, String gclid, String newsbreakCid, String employeeCode, PixelAttribution attribution`

#### `trackBatch`

- 调用：`sdk.controllers.EventController.trackBatch(args, options)`
- operationId：`EventController.trackBatch`；HTTP：`POST /event/track-batch`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：body `events`，Java `List<TrackReq>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`

#### `realtime`

- 调用：`sdk.controllers.EventController.realtime(args, options)`
- operationId：`EventController.realtime`；HTTP：`GET /event/realtime`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：query `domain`，Java `String`，可选
- 参数：query `minutes`，Java `int`，可选，默认 `30`

#### `recentProducts`

- 调用：`sdk.controllers.EventController.recentProducts(args, options)`
- operationId：`EventController.recentProducts`；HTTP：`GET /event/recent-products`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<String>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：query `type`，Java `String`，可选，默认 `view`
- 参数：query `domain`，Java `String`，可选
- 参数：query `limit`，Java `int`，可选，默认 `20`

#### `recentPages`

- 调用：`sdk.controllers.EventController.recentPages(args, options)`
- operationId：`EventController.recentPages`；HTTP：`GET /event/recent-pages`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<java.util.List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：query `domain`，Java `String`，可选
- 参数：query `limit`，Java `int`，可选，默认 `20`

#### `recentCollections`

- 调用：`sdk.controllers.EventController.recentCollections(args, options)`
- operationId：`EventController.recentCollections`；HTTP：`GET /event/recent-collections`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<java.util.List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：query `domain`，Java `String`，可选
- 参数：query `limit`，Java `int`，可选，默认 `20`

#### `todayFunnel`

- 调用：`sdk.controllers.EventController.todayFunnel(args, options)`
- operationId：`EventController.todayFunnel`；HTTP：`GET /event/today-funnel`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：query `domain`，Java `String`，可选

#### `funnelDetail`

- 调用：`sdk.controllers.EventController.funnelDetail(args, options)`
- operationId：`EventController.funnelDetail`；HTTP：`GET /event/funnel-detail`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：query `start`，Java `String`，可选
- 参数：query `end`，Java `String`，可选
- 参数：query `source`，Java `String`，可选
- 参数：query `domain`，Java `String`，可选

#### `funnel`

- 调用：`sdk.controllers.EventController.funnel(args, options)`
- operationId：`EventController.funnel`；HTTP：`GET /event/funnel`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<FunnelStage>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/EventController.java)
- 参数：query `start`，Java `String`，可选
- 参数：query `end`，Java `String`，可选

### FreePayProxyController

#### `proxy`

- 调用：`sdk.controllers.FreePayProxyController.proxy(args, options)`
- operationId：`FreePayProxyController.proxy`；HTTP：`ANY /f/**`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<byte[]>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/FreePayProxyController.java)
- 通配路径：`path.path` 可传子路径，按段编码；默认空字符串。
- 参数：无显式绑定参数；ANY 代理可传 body 与 options.method。

### GuestMessageController

#### `submit`

- 调用：`sdk.controllers.GuestMessageController.submit(args, options)`
- operationId：`GuestMessageController.submit`；HTTP：`POST /guest-message`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, String>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/GuestMessageController.java)
- 参数：body `request`，Java `GuestMessageRequest`，必传
- body 顶层字段：`String name, String email, String phone, String content, List<String> imageTokens, String productId, String requestId`

#### `image`

- 调用：`sdk.controllers.GuestMessageController.image(args, options)`
- operationId：`GuestMessageController.image`；HTTP：`POST /guest-message/images`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, String>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/GuestMessageController.java)
- 参数：FormData body `file`，Java `MultipartFile`，必传

### InsuranceProxyController

#### `calcPrice`

- 调用：`sdk.controllers.InsuranceProxyController.calcPrice(args, options)`
- operationId：`InsuranceProxyController.calcPrice`；HTTP：`POST /proxy/insurance/calc-price`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/InsuranceProxyController.java)
- 参数：body `req`，Java `InsuranceCalcReq`，必传
- body 顶层字段：`String currency, String totalPrice, String preferentialPrice, String taxPrice, String shipPrice, String totalPayPrice`

### MediaController

#### `upload`

- 调用：`sdk.controllers.MediaController.upload(args, options)`
- operationId：`MediaController.upload`；HTTP：`POST /media/upload`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<UploadVO>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/MediaController.java)
- 参数：FormData body `file`，Java `MultipartFile`，必传
- 参数：query `name`，Java `String`，可选

#### `page`

- 调用：`sdk.controllers.MediaController.page(args, options)`
- operationId：`MediaController.page`；HTTP：`POST /media/page`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/MediaController.java)
- 参数：body `req`，Java `PageReq`，必传
- body 顶层字段：`String type, String keyword, Integer page, Integer size`

#### `serve`

- 调用：`sdk.controllers.MediaController.serve(args, options)`
- operationId：`MediaController.serve`；HTTP：`GET /media/{*filePath}`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<Resource>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/MediaController.java)
- 参数：path `filePath`，Java `String`，必传

### MenuNavigationController

#### `list`

- 调用：`sdk.controllers.MenuNavigationController.list(args, options)`
- operationId：`MenuNavigationController.list`；HTTP：`GET /shop-menu-navigation/list`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<MenuNavItemVO>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/MenuNavigationController.java)
- 参数：无。

#### `get`

- 调用：`sdk.controllers.MenuNavigationController.get(args, options)`
- operationId：`MenuNavigationController.get`；HTTP：`GET /shop-menu-navigation/get`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/MenuNavigationController.java)
- 参数：query `id`，Java `Long`，必传

### NewsletterController

#### `subscribe`

- 调用：`sdk.controllers.NewsletterController.subscribe(args, options)`
- operationId：`NewsletterController.subscribe`；HTTP：`POST /newsletter/subscribe`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, String>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/NewsletterController.java)
- 参数：body `req`，Java `SubscribeReq`，必传
- body 顶层字段：`String email, String emailTemplateId`

#### `templates`

- 调用：`sdk.controllers.NewsletterController.templates(args, options)`
- operationId：`NewsletterController.templates`；HTTP：`GET /newsletter/templates`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/NewsletterController.java)
- 参数：无。

### OrderController

#### `create`

- 调用：`sdk.controllers.OrderController.create(args, options)`
- operationId：`OrderController.create`；HTTP：`POST /order/create`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：body `req`，Java `CreateOrderReq`，必传
- body 顶层字段：`List<Item> items, List<GiftItem> giftItems, ShippingAddress shippingAddress, BillingAddress billingAddress, Contact contact, String shippingMethodId, String shippingMethodName, String paymentMethodId, Integer shippingFee, DeviceInfo deviceInfo, CreditCard creditCard, String buyerNote, String totalPrice, String currency, String agentId, InsuranceInfo shippingInsurance, Integer insuranceFee, String leadOrderNo, String recoveryKey, String trafficSource, String inviteCode, String trafficDomain, String discountCode, List<String> discountCodes, PixelAttribution attribution, String analyticsVisitorId, String analyticsSessionId, List<java.util.Map<String, Object>> bundles, Integer expectedPayAmount`

#### `createLead`

- 调用：`sdk.controllers.OrderController.createLead(args, options)`
- operationId：`OrderController.createLead`；HTTP：`POST /order/lead`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：body `req`，Java `CreateLeadReq`，必传
- body 顶层字段：`String orderNo, String email, String name, String currency, List<Item> items, Address shippingAddress, Address billingAddress, String buyerNote, String inviteCode, String trafficSource, String trafficDomain, PixelAttribution attribution, String analyticsVisitorId, String analyticsSessionId, List<java.util.Map<String, Object>> bundles`

#### `abandonLead`

- 调用：`sdk.controllers.OrderController.abandonLead(args, options)`
- operationId：`OrderController.abandonLead`；HTTP：`POST /order/lead/abandon`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：body `req`，Java `CreateLeadReq`，必传
- body 顶层字段：`String orderNo, String email, String name, String currency, List<Item> items, Address shippingAddress, Address billingAddress, String buyerNote, String inviteCode, String trafficSource, String trafficDomain, PixelAttribution attribution, String analyticsVisitorId, String analyticsSessionId, List<java.util.Map<String, Object>> bundles`

#### `createV2`

- 调用：`sdk.controllers.OrderController.createV2(args, options)`
- operationId：`OrderController.createV2`；HTTP：`POST /order/create-v2`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：body `req`，Java `CreateOrderReq`，必传
- body 顶层字段：`List<Item> items, List<GiftItem> giftItems, ShippingAddress shippingAddress, BillingAddress billingAddress, Contact contact, String shippingMethodId, String shippingMethodName, String paymentMethodId, Integer shippingFee, DeviceInfo deviceInfo, CreditCard creditCard, String buyerNote, String totalPrice, String currency, String agentId, InsuranceInfo shippingInsurance, Integer insuranceFee, String leadOrderNo, String recoveryKey, String trafficSource, String inviteCode, String trafficDomain, String discountCode, List<String> discountCodes, PixelAttribution attribution, String analyticsVisitorId, String analyticsSessionId, List<java.util.Map<String, Object>> bundles, Integer expectedPayAmount`

#### `virtualCreate`

- 调用：`sdk.controllers.OrderController.virtualCreate(args, options)`
- operationId：`OrderController.virtualCreate`；HTTP：`POST /order/virtual-create`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：body `req`，Java `CreateVirtualOrderReq`，必传
- body 顶层字段：`String orderNo, Double amount, String customerId, String firstName, String lastName, String address1, String address2, String city, String state, String country, String zipCode, String telephone, String email`

#### `detail`

- 调用：`sdk.controllers.OrderController.detail(args, options)`
- operationId：`OrderController.detail`；HTTP：`GET /order/detail`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：query `id`，Java `Long`，必传

#### `list`

- 调用：`sdk.controllers.OrderController.list(args, options)`
- operationId：`OrderController.list`；HTTP：`POST /order/list`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：body `req`，Java `PageReq`，必传
- body 顶层字段：`Integer page, Integer size, String status, String keyword`

#### `cancel`

- 调用：`sdk.controllers.OrderController.cancel(args, options)`
- operationId：`OrderController.cancel`；HTTP：`POST /order/cancel`
- 权限：`storefront`；顾客登录注解：是；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：body `body`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`id`、`reason`；这不代替服务层校验。

#### `paymentResult`

- 调用：`sdk.controllers.OrderController.paymentResult(args, options)`
- operationId：`OrderController.paymentResult`；HTTP：`GET /order/payment-result`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：query `orderNo`，Java `String`，必传
- 用途：已有 `/payment-result/{orderNo}` 结果页的查询；orderNo 是创单返回的业务订单号，不是订单数字 ID、paymentId 或渠道交易号。
- 便捷调用：`await context.sdk.order.paymentResult({orderNo}, {signal:context.signal})`；类型明确的调用：`await context.sdk.controllers.OrderController.paymentResult({query:{orderNo}}, {signal:context.signal})`。不要给便捷方法再套 query。
- 接口同源地址为 `GET /api/order/payment-result?orderNo=...`（Java 映射不含 /api）；按 Host 隔离当前店铺，无顾客登录前置，SDK 自动解包 data。组件不用 fetch、不传 shopId/adminToken。
- 普通订单响应节选：`{"code":200,"msg":"success","data":{"orderNo":"DEMO-10001","status":"paid","payAmount":12900,"currency":"USD","checkoutRetryable":false,"msg":""}}`；示例为契约样例，不是真实订单。
- 代客订单非 draft 状态仅返回 `orderNo/status/payAmount/currency`；msg、checkoutRetryable、items、地址等字段不能视为必有。普通订单可附带既有详情字段，此接口并非新增简化响应。
- payAmount 是订单 currency 的整数分；保留订单币种，不随页头切换汇率。status 才是支付/订单状态，外层 msg=success 只是查询成功，渠道 msg 可缺失且不能判定付款。
- paid/shipped/delivered 为支付成功并可能已履约；payment_failed/expired/cancelled/refunded 等停止轮询并分别展示。lead/draft 不代表付款完成；未知状态不擅自显示支付成功。
- 参照现有组件每3秒串行查询、最多2分钟；禁止重叠请求，隐藏页暂停、销毁清除定时器并取消请求，超时仅提示尚未确认，不能把超时直接标为失败。不要使用 sdk.api.cached 缓存订单状态。
- 工作台预览/外部HTML试稿使用本地示例，不查询真实订单；普通访客页才调用接口。请求失败保留手动刷新，不能自动创单、重付或伪造 paid。
- 订单不存在或不属于当前商店时为业务错误（例如 `{code:500,msg:"订单不存在",data:null}`），SDK 抛错；result 页路由本身不能作为已支付凭证。

#### `shipment`

- 调用：`sdk.controllers.OrderController.shipment(args, options)`
- operationId：`OrderController.shipment`；HTTP：`GET /order/shipment`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderController.java)
- 参数：query `orderId`，Java `Long`，必传

### OrderRecoveryController

#### `get`

- 调用：`sdk.controllers.OrderRecoveryController.get(args, options)`
- operationId：`OrderRecoveryController.get`；HTTP：`GET /order-recovery/{orderNo}`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<OrderRecoveryService.RecoveryResult>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderRecoveryController.java)
- 参数：path `orderNo`，Java `String`，必传
- 参数：query `key`，Java `String`，必传

#### `continuePayment`

- 调用：`sdk.controllers.OrderRecoveryController.continuePayment(args, options)`
- operationId：`OrderRecoveryController.continuePayment`；HTTP：`POST /order-recovery/{orderNo}/continue`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<OrderRecoveryService.RecoveryResult>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/OrderRecoveryController.java)
- 参数：path `orderNo`，Java `String`，必传
- 参数：query `key`，Java `String`，必传

### PaymentController

#### `methods`

- 调用：`sdk.controllers.PaymentController.methods(args, options)`
- operationId：`PaymentController.methods`；HTTP：`GET /payment/methods`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PaymentController.java)
- 参数：无。

### PaymentNotifyController

#### `notify`

- 调用：`sdk.controllers.PaymentNotifyController.notify(args, options)`
- operationId：`PaymentNotifyController.notify`；HTTP：`POST /payment/freepay/notify`
- 权限：`serverOnly`；顾客登录注解：否；响应：`data`，Java `Result<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PaymentNotifyController.java)
- 参数：body `req`，Java `NotifyReq`，必传
- body 顶层字段：`String orderNo, int status, String tradeNo, String msg, String appId, String sign`

### PaymentNotifyV2Controller

#### `notify`

- 调用：`sdk.controllers.PaymentNotifyV2Controller.notify(args, options)`
- operationId：`PaymentNotifyV2Controller.notify`；HTTP：`POST /payment/yourpay/notify`
- 权限：`serverOnly`；顾客登录注解：否；响应：`data`，Java `Result<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PaymentNotifyV2Controller.java)
- 参数：body `req`，Java `NotifyReq`，必传
- body 顶层字段：`String orderNo, int status, String tradeNo, String msg, String appId, String sign`

### PixelController

组件从公开 `GET /pixel/active` 获取运行所需配置。以下旧 `/pixel/config/*` 接口仅供管理调用，需使用 admin2 Bearer 会话。读操作要求当前店铺的 `SETTINGS_READ`，写操作要求有效店铺及 `SETTINGS_WRITE`。访问令牌只可作为配置输入，响应始终省略。

#### `active`

- 调用：`sdk.controllers.PixelController.active(args, options)`
- operationId：`PixelController.active`；HTTP：`GET /pixel/active`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<PixelConfigPublicVO>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PixelController.java)
- 参数：query `pixelCode`，Java `String`，可选

#### `list`

- 调用：`sdk.controllers.PixelController.list(args, options)`
- operationId：`PixelController.list`；HTTP：`POST /pixel/config/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<ShopPixelConfig>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PixelController.java)
- 参数：无。

#### `get`

- 调用：`sdk.controllers.PixelController.get(args, options)`
- operationId：`PixelController.get`；HTTP：`GET /pixel/config/get`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<ShopPixelConfig>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PixelController.java)
- 参数：query `id`，Java `Long`，必传

#### `save`

- 调用：`sdk.controllers.PixelController.save(args, options)`
- operationId：`PixelController.save`；HTTP：`POST /pixel/config/save`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<ShopPixelConfig>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PixelController.java)
- 参数：body `config`，Java `ShopPixelConfig`，必传
- body 顶层字段：`Long id, Long shopId, String name, String pixelCode, String platform, String pixelId, String accessToken, String testEventCode, Integer status, String eventsConfig, Long deleted, LocalDateTime createTime, LocalDateTime updateTime`

#### `delete`

- 调用：`sdk.controllers.PixelController.delete(args, options)`
- operationId：`PixelController.delete`；HTTP：`POST /pixel/config/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PixelController.java)
- 参数：query `id`，Java `Long`，必传

### PluginController

#### `getEnabled`

- 调用：`sdk.controllers.PluginController.getEnabled(args, options)`
- operationId：`PluginController.getEnabled`；HTTP：`GET /plugin/enabled`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<ShopPlugin>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：无。

#### `list`

- 调用：`sdk.controllers.PluginController.list(args, options)`
- operationId：`PluginController.list`；HTTP：`POST /plugin/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`keyword`、`page`、`size`；这不代替服务层校验。

#### `install`

- 调用：`sdk.controllers.PluginController.install(args, options)`
- operationId：`PluginController.install`；HTTP：`POST /plugin/install`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`pluginId`、`priority`、`slot`；这不代替服务层校验。

#### `upgrade`

- 调用：`sdk.controllers.PluginController.upgrade(args, options)`
- operationId：`PluginController.upgrade`；HTTP：`POST /plugin/upgrade`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`id`；这不代替服务层校验。

#### `enable`

- 调用：`sdk.controllers.PluginController.enable(args, options)`
- operationId：`PluginController.enable`；HTTP：`POST /plugin/enable`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`id`；这不代替服务层校验。

#### `disable`

- 调用：`sdk.controllers.PluginController.disable(args, options)`
- operationId：`PluginController.disable`；HTTP：`POST /plugin/disable`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`id`；这不代替服务层校验。

#### `delete`

- 调用：`sdk.controllers.PluginController.delete(args, options)`
- operationId：`PluginController.delete`；HTTP：`POST /plugin/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`id`；这不代替服务层校验。

#### `saveConfig`

- 调用：`sdk.controllers.PluginController.saveConfig(args, options)`
- operationId：`PluginController.saveConfig`；HTTP：`POST /plugin/save-config`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`configJson`、`id`；这不代替服务层校验。

#### `recentPurchasesPopupData`

- 调用：`sdk.controllers.PluginController.recentPurchasesPopupData(args, options)`
- operationId：`PluginController.recentPurchasesPopupData`；HTTP：`GET /plugin/recent-purchases/popup-data`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/PluginController.java)
- 参数：无。

### ProductController

#### `listAll`

- 调用：`sdk.controllers.ProductController.listAll(args, options)`
- operationId：`ProductController.listAll`；HTTP：`GET /product/list-all`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductController.java)
- 参数：无。

#### `page`

- 调用：`sdk.controllers.ProductController.page(args, options)`
- operationId：`ProductController.page`；HTTP：`POST /product/page`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductController.java)
- 参数：body `req`，Java `PageReq`，必传
- body 顶层字段：`Integer page, Integer size, String keyword, Long collectionId, Long tagId, Integer minPrice, Integer maxPrice, String sortBy`

#### `listPage`

- 调用：`sdk.controllers.ProductController.listPage(args, options)`
- operationId：`ProductController.listPage`；HTTP：`POST /product/list-page`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductController.java)
- 参数：body `req`，Java `PageReq`，必传
- body 顶层字段：`Integer page, Integer size, String keyword, Long collectionId, Long tagId, Integer minPrice, Integer maxPrice, String sortBy`

#### `detail`

- 调用：`sdk.controllers.ProductController.detail(args, options)`
- operationId：`ProductController.detail`；HTTP：`GET /product/detail`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<ProductDetail>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductController.java)
- 参数：query `routeName`，Java `String`，必传
- 返回：`data` 为 `ProductDetail`，含 `id`、`name`、`routeName`、`subtitle`（商品副标题，未填写时为空字符串）、`description`、`images`、`attr`、`skus`、`tags`、`collections`、`minPrice`、`weight`、`salesCount`、`realSales`、`virtualSales`、`createdAt`

#### `skuBatch`

- 调用：`sdk.controllers.ProductController.skuBatch(args, options)`
- operationId：`ProductController.skuBatch`；HTTP：`POST /product/sku-batch`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductController.java)
- 参数：body `req`，Java `SkuBatchReq`，必传
- body 顶层字段：`List<String> skuIds`

#### `titles`

- 调用：`sdk.controllers.ProductController.titles(args, options)`
- operationId：`ProductController.titles`；HTTP：`GET /product/titles`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<Map<String, Object>>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductController.java)
- 参数：无。

#### `incrementCartCount`

- 调用：`sdk.controllers.ProductController.incrementCartCount(args, options)`
- operationId：`ProductController.incrementCartCount`；HTTP：`POST /product/increment-cart-count`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductController.java)
- 参数：body `body`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`productId`；这不代替服务层校验。

### ProductReviewController

#### `page`

- 调用：`sdk.controllers.ProductReviewController.page(args, options)`
- operationId：`ProductReviewController.page`；HTTP：`POST /review/page`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductReviewController.java)
- 参数：body `req`，Java `PageReq`，必传
- body 顶层字段：`Long productId, Integer page, Integer size`

#### `allPage`

- 调用：`sdk.controllers.ProductReviewController.allPage(args, options)`
- operationId：`ProductReviewController.allPage`；HTTP：`POST /review/all-page`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductReviewController.java)
- 参数：body `req`，Java `AllPageReq`，必传
- body 顶层字段：`Integer page, Integer size`

#### `summary`

- 调用：`sdk.controllers.ProductReviewController.summary(args, options)`
- operationId：`ProductReviewController.summary`；HTTP：`GET /review/summary`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<ProductReviewService.Summary>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductReviewController.java)
- 参数：query `productId`，Java `Long`，必传

### ProductTagController

#### `list`

- 调用：`sdk.controllers.ProductTagController.list(args, options)`
- operationId：`ProductTagController.list`；HTTP：`GET /tag/list`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<TagVO>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ProductTagController.java)
- 参数：无。

### SeoController

#### `robots`

- 调用：`sdk.controllers.SeoController.robots(args, options)`
- operationId：`SeoController.robots`；HTTP：`GET /robots.txt`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `String`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SeoController.java)
- 参数：无。

#### `sitemap`

- 调用：`sdk.controllers.SeoController.sitemap(args, options)`
- operationId：`SeoController.sitemap`；HTTP：`GET /sitemap.xml`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `String`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SeoController.java)
- 参数：无。

### SeoHeadController

#### `headSeoHead`

- 调用：`sdk.controllers.SeoHeadController.headSeoHead(args, options)`
- operationId：`SeoHeadController.head.seo.head`；HTTP：`GET /seo/head`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SeoHeadController.java)
- 参数：无。

#### `headSeoHeadPath`

- 调用：`sdk.controllers.SeoHeadController.headSeoHeadPath(args, options)`
- operationId：`SeoHeadController.head.seo.head.path`；HTTP：`GET /seo/head/**`
- 权限：`storefront`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SeoHeadController.java)
- 通配路径：`path.path` 可传子路径，按段编码；默认空字符串。
- 参数：无。

### ShippingController

#### `methods`

- 调用：`sdk.controllers.ShippingController.methods(args, options)`
- operationId：`ShippingController.methods`；HTTP：`GET /shipping/methods`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<ShippingMethod>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShippingController.java)
- 参数：无。

### ShopBlockPresetController

#### `getById`

- 调用：`sdk.controllers.ShopBlockPresetController.getById(args, options)`
- operationId：`ShopBlockPresetController.getById`；HTTP：`GET /shop-block-preset/getById`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<ShopBlockPreset>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java)
- 参数：query `id`，Java `Long`，必传
- 参数：query `decorationId`，Java `String`，可选
- 参数：query `type`，Java `Integer`，可选
- 参数：query `typeId`，Java `String`，可选

#### `listByShop`

- 调用：`sdk.controllers.ShopBlockPresetController.listByShop(args, options)`
- operationId：`ShopBlockPresetController.listByShop`；HTTP：`POST /shop-block-preset/listByShop`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<ShopBlockPreset>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java)
- 参数：body `req`，Java `ListByShopReq`，必传
- body 顶层字段：`Integer type, String typeId`

#### `save`

- 调用：`sdk.controllers.ShopBlockPresetController.save(args, options)`
- operationId：`ShopBlockPresetController.save`；HTTP：`POST /shop-block-preset/save`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<SaveResp>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java)
- 参数：body `req`，Java `SaveReq`，必传
- body 顶层字段：`Long id, String name, String blocksJson, String token, Integer type, String typeId, String decorationId`

#### `delete`

- 调用：`sdk.controllers.ShopBlockPresetController.delete(args, options)`
- operationId：`ShopBlockPresetController.delete`；HTTP：`POST /shop-block-preset/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopBlockPresetController.java)
- 参数：body `req`，Java `DeleteReq`，必传
- body 顶层字段：`Long id, String token, Integer type, String typeId, String decorationId`

### ShopController

#### `info`

- 调用：`sdk.controllers.ShopController.info(args, options)`
- operationId：`ShopController.info`；HTTP：`GET /shop/info`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopController.java)
- 参数：无。

### ShopDomainManagementController

#### `call`

- 调用：`sdk.controllers.ShopDomainManagementController.call(args, options)`
- operationId：`ShopDomainManagementController.call`；HTTP：`POST /storefront-v2/workspace/domains/api`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `ResponseEntity<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopDomainManagementController.java)
- 参数：body `operation`，Java `DomainManagementRequest`，必传
- body 顶层字段：`String operation, String id, String domain, String decorationId, Boolean enabled, Integer page, Integer size`

### ShopPageConfigController

#### `getAllRoute`

- 调用：`sdk.controllers.ShopPageConfigController.getAllRoute(args, options)`
- operationId：`ShopPageConfigController.getAllRoute`；HTTP：`GET /shop-page-config/getAllRoute`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<RouteVO>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：query `templateId`，Java `String`，可选
- 参数：query `decorationId`，Java `String`，可选

#### `getTheme`

- 调用：`sdk.controllers.ShopPageConfigController.getTheme(args, options)`
- operationId：`ShopPageConfigController.getTheme`；HTTP：`POST /shop-page-config/getTheme`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<ShopPageConfig>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `GetThemeReq`，必传
- body 顶层字段：`String route, String fallbackRoute, String templateId, String decorationId`

#### `saveTheme`

- 调用：`sdk.controllers.ShopPageConfigController.saveTheme(args, options)`
- operationId：`ShopPageConfigController.saveTheme`；HTTP：`POST /shop-page-config/saveTheme`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `SaveThemeReq`，必传
- body 顶层字段：`String route, String blocksJson, String token, String decorationId, String pageBackground`

#### `create`

- 调用：`sdk.controllers.ShopPageConfigController.create(args, options)`
- operationId：`ShopPageConfigController.create`；HTTP：`POST /shop-page-config/create`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<RouteVO>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `CreatePageReq`，必传
- body 顶层字段：`String route, String pageName, String token, String templateId, String decorationId`

#### `createProductPage`

- 调用：`sdk.controllers.ShopPageConfigController.createProductPage(args, options)`
- operationId：`ShopPageConfigController.createProductPage`；HTTP：`POST /shop-page-config/create-product-page`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<RouteVO>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `CreateProductPageReq`，必传
- body 顶层字段：`String productId, String decorationId, String token`

#### `restoreProductPage`

- 调用：`sdk.controllers.ShopPageConfigController.restoreProductPage(args, options)`
- operationId：`ShopPageConfigController.restoreProductPage`；HTTP：`POST /shop-page-config/restore-product-page`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `RestoreProductPageReq`，必传
- body 顶层字段：`String pageId, String decorationId, String token`

#### `createCollectionPage`

- 调用：`sdk.controllers.ShopPageConfigController.createCollectionPage(args, options)`
- operationId：`ShopPageConfigController.createCollectionPage`；HTTP：`POST /shop-page-config/create-collection-page`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<RouteVO>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `CreateCollectionPageReq`，必传
- body 顶层字段：`String collectionId, String decorationId, String token`

#### `restoreCollectionPage`

- 调用：`sdk.controllers.ShopPageConfigController.restoreCollectionPage(args, options)`
- operationId：`ShopPageConfigController.restoreCollectionPage`；HTTP：`POST /shop-page-config/restore-collection-page`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `RestoreCollectionPageReq`，必传
- body 顶层字段：`String pageId, String decorationId, String token`

#### `delete`

- 调用：`sdk.controllers.ShopPageConfigController.delete(args, options)`
- operationId：`ShopPageConfigController.delete`；HTTP：`POST /shop-page-config/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `DeletePageReq`，必传
- body 顶层字段：`Long id, String token, String templateId, String decorationId`

#### `validateEditToken`

- 调用：`sdk.controllers.ShopPageConfigController.validateEditToken(args, options)`
- operationId：`ShopPageConfigController.validateEditToken`；HTTP：`POST /shop-page-config/validateEditToken`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<TokenValidationVO>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopPageConfigController.java)
- 参数：body `req`，Java `ValidateEditTokenReq`，必传
- body 顶层字段：`String token, String templateId, String decorationId`

### ShopSeoConfigController

#### `get`

- 调用：`sdk.controllers.ShopSeoConfigController.get(args, options)`
- operationId：`ShopSeoConfigController.get`；HTTP：`GET /shop-seo-config/get`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<ShopSeoConfig>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/ShopSeoConfigController.java)
- 参数：query `targetType`，Java `String`，必传
- 参数：query `targetId`，Java `Long`，可选

### SysConfigController

#### `all`

- 调用：`sdk.controllers.SysConfigController.all(args, options)`
- operationId：`SysConfigController.all`；HTTP：`GET /sys-config/all`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, String>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysConfigController.java)
- 参数：无。

#### `get`

- 调用：`sdk.controllers.SysConfigController.get(args, options)`
- operationId：`SysConfigController.get`；HTTP：`GET /sys-config/get`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysConfigController.java)
- 参数：query `key`，Java `String`，必传

### SysPluginController

#### `list`

- 调用：`sdk.controllers.SysPluginController.list(args, options)`
- operationId：`SysPluginController.list`；HTTP：`POST /sys-plugin/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`category`、`keyword`、`page`、`size`；这不代替服务层校验。

#### `detail`

- 调用：`sdk.controllers.SysPluginController.detail(args, options)`
- operationId：`SysPluginController.detail`；HTTP：`GET /sys-plugin/detail`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<SysPlugin>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java)
- 参数：query `id`，Java `Long`，必传

#### `save`

- 调用：`sdk.controllers.SysPluginController.save(args, options)`
- operationId：`SysPluginController.save`；HTTP：`POST /sys-plugin/save`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Map<String, Object>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`author`、`category`、`description`、`iconUrl`、`id`、`manifestJson`、`name`、`pluginId`、`scriptUrl`、`sriHash`、`version`；这不代替服务层校验。

#### `delete`

- 调用：`sdk.controllers.SysPluginController.delete(args, options)`
- operationId：`SysPluginController.delete`；HTTP：`POST /sys-plugin/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysPluginController.java)
- 参数：body `req`，Java `Map<String, Object>`，必传
- body 顶层字段：`动态对象/列表或复合 DTO；字段与业务校验以链接的 Java 请求类型为准。`
- 方法中直接读取的 body 键：`id`；这不代替服务层校验。

### SysTemplateController

#### `create`

- 调用：`sdk.controllers.SysTemplateController.create(args, options)`
- operationId：`SysTemplateController.create`；HTTP：`POST /sys-template/create`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysTemplateController.java)
- 参数：body `req`，Java `CreateTemplateReq`，必传
- body 顶层字段：`String name`

#### `setStatus`

- 调用：`sdk.controllers.SysTemplateController.setStatus(args, options)`
- operationId：`SysTemplateController.setStatus`；HTTP：`POST /sys-template/setStatus`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysTemplateController.java)
- 参数：body `req`，Java `SetStatusReq`，必传
- body 顶层字段：`String id, Integer status`

#### `get`

- 调用：`sdk.controllers.SysTemplateController.get(args, options)`
- operationId：`SysTemplateController.get`；HTTP：`GET /sys-template/get`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<SysTemplate>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysTemplateController.java)
- 参数：query `id`，Java `Long`，必传

### SysTextTemplateController

#### `list`

- 调用：`sdk.controllers.SysTextTemplateController.list(args, options)`
- operationId：`SysTextTemplateController.list`；HTTP：`GET /sys-text-template/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<List<SysTextTemplate>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java)
- 参数：无。

#### `get`

- 调用：`sdk.controllers.SysTextTemplateController.get(args, options)`
- operationId：`SysTextTemplateController.get`；HTTP：`GET /sys-text-template/get`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<SysTextTemplate>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java)
- 参数：query `code`，Java `String`，必传

#### `save`

- 调用：`sdk.controllers.SysTextTemplateController.save(args, options)`
- operationId：`SysTextTemplateController.save`；HTTP：`POST /sys-text-template/save`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<SysTextTemplate>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java)
- 参数：body `template`，Java `SysTextTemplate`，必传
- body 顶层字段：`Long id, String templateCode, String templateType, String content, Long createUser, LocalDateTime createTime, Long updateUser, LocalDateTime updateTime, Long deleted`

#### `delete`

- 调用：`sdk.controllers.SysTextTemplateController.delete(args, options)`
- operationId：`SysTextTemplateController.delete`；HTTP：`POST /sys-text-template/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/SysTextTemplateController.java)
- 参数：query `id`，Java `Long`，必传

### TemplatePageController

#### `saveTheme`

- 调用：`sdk.controllers.TemplatePageController.saveTheme(args, options)`
- operationId：`TemplatePageController.saveTheme`；HTTP：`POST /template-page/saveTheme`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/TemplatePageController.java)
- 参数：body `req`，Java `SaveTemplatePageReq`，必传
- body 顶层字段：`String templateId, String route, String blocksJson, String token`

#### `create`

- 调用：`sdk.controllers.TemplatePageController.create(args, options)`
- operationId：`TemplatePageController.create`；HTTP：`POST /template-page/create`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Long>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/TemplatePageController.java)
- 参数：body `req`，Java `CreateTemplatePageReq`，必传
- body 顶层字段：`String templateId, String route, String pageName, String token`

#### `delete`

- 调用：`sdk.controllers.TemplatePageController.delete(args, options)`
- operationId：`TemplatePageController.delete`；HTTP：`POST /template-page/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/TemplatePageController.java)
- 参数：body `req`，Java `DeleteTemplatePageReq`，必传
- body 顶层字段：`Long id, String templateId, String token`

### VirtualOrderController

#### `create`

- 调用：`sdk.controllers.VirtualOrderController.create(args, options)`
- operationId：`VirtualOrderController.create`；HTTP：`ANY /virtual_order`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<byte[]>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/VirtualOrderController.java)
- 参数：无显式绑定参数；ANY 代理可传 body 与 options.method。

#### `webhook`

- 调用：`sdk.controllers.VirtualOrderController.webhook(args, options)`
- operationId：`VirtualOrderController.webhook`；HTTP：`ANY /yourpay/webhook`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<byte[]>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/VirtualOrderController.java)
- 参数：无显式绑定参数；ANY 代理可传 body 与 options.method。

### StorefrontV2Controller

#### `pagePageV2`

- 调用：`sdk.controllers.StorefrontV2Controller.pagePageV2(args, options)`
- operationId：`StorefrontV2Controller.page.page-v2`；HTTP：`GET /page-v2`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2Controller.java)
- 参数：无。

#### `pagePageV2Pathpath`

- 调用：`sdk.controllers.StorefrontV2Controller.pagePageV2Pathpath(args, options)`
- operationId：`StorefrontV2Controller.page.page-v2.pathpath`；HTTP：`GET /page-v2/{*path}`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2Controller.java)
- 参数：无。

### StorefrontV2EditorController

#### `bridge`

- 调用：`sdk.controllers.StorefrontV2EditorController.bridge(args, options)`
- operationId：`StorefrontV2EditorController.bridge`；HTTP：`GET /storefront-v2/editor-bridge`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2EditorController.java)
- 参数：无。

#### `previewPageV2`

- 调用：`sdk.controllers.StorefrontV2EditorController.previewPageV2(args, options)`
- operationId：`StorefrontV2EditorController.preview.page-v2`；HTTP：`POST /page-v2`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2EditorController.java)
- 参数：query `previewTicket`，Java `String`，必传

#### `previewPageV2Pathpath`

- 调用：`sdk.controllers.StorefrontV2EditorController.previewPageV2Pathpath(args, options)`
- operationId：`StorefrontV2EditorController.preview.page-v2.pathpath`；HTTP：`POST /page-v2/{*path}`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2EditorController.java)
- 参数：query `previewTicket`，Java `String`，必传

### StorefrontV2ManagementController

#### `listShopPageConfigV2List`

- 调用：`sdk.controllers.StorefrontV2ManagementController.listShopPageConfigV2List(args, options)`
- operationId：`StorefrontV2ManagementController.list.shop-page-config-v2.list`；HTTP：`GET /shop-page-config-v2/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传

#### `listShopPageComponentList`

- 调用：`sdk.controllers.StorefrontV2ManagementController.listShopPageComponentList(args, options)`
- operationId：`StorefrontV2ManagementController.list.shop-page-component.list`；HTTP：`GET /shop-page-component/list`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传

#### `getShopPageConfigV2Get`

- 调用：`sdk.controllers.StorefrontV2ManagementController.getShopPageConfigV2Get(args, options)`
- operationId：`StorefrontV2ManagementController.get.shop-page-config-v2.get`；HTTP：`GET /shop-page-config-v2/get`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `id`，Java `String`，必传
- 参数：query `decorationId`，Java `Long`，可选
- 参数：query `componentSource`，Java `String`，可选，默认 `shop`
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传

#### `getShopPageComponentGet`

- 调用：`sdk.controllers.StorefrontV2ManagementController.getShopPageComponentGet(args, options)`
- operationId：`StorefrontV2ManagementController.get.shop-page-component.get`；HTTP：`GET /shop-page-component/get`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `id`，Java `String`，必传
- 参数：query `decorationId`，Java `Long`，可选
- 参数：query `componentSource`，Java `String`，可选，默认 `shop`
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传

#### `savePage`

- 调用：`sdk.controllers.StorefrontV2ManagementController.savePage(args, options)`
- operationId：`StorefrontV2ManagementController.savePage`；HTTP：`POST /shop-page-config-v2/save`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `draft`，Java `StorefrontV2ManagementService.PageDraft`，必传
- body 顶层字段：`String id, String route, String pageName, JsonNode components, JsonNode settings, JsonNode seo, Long expectedVersion`

#### `saveComponent`

- 调用：`sdk.controllers.StorefrontV2ManagementController.saveComponent(args, options)`
- operationId：`StorefrontV2ManagementController.saveComponent`；HTTP：`POST /shop-page-component/save`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `draft`，Java `StorefrontV2ManagementService.ComponentDraft`，必传
- body 顶层字段：`String id, String componentKey, String componentName, String htmlCode, String cssCode, String jsCode, JsonNode defaultParams, JsonNode paramsSchema, String componentSource, String resourceType`

#### `publishBatch`

- 调用：`sdk.controllers.StorefrontV2ManagementController.publishBatch(args, options)`
- operationId：`StorefrontV2ManagementController.publishBatch`；HTTP：`POST /shop-page-config-v2/publish-batch`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `batch`，Java `PublishBatch`，必传
- body 顶层字段：`java.util.List<StorefrontV2ManagementService.PublishAction> pages`

#### `pageActionShopPageConfigV2Publish`

- 调用：`sdk.controllers.StorefrontV2ManagementController.pageActionShopPageConfigV2Publish(args, options)`
- operationId：`StorefrontV2ManagementController.pageAction.shop-page-config-v2.publish`；HTTP：`POST /shop-page-config-v2/publish`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `action`，Java `Action`，必传
- body 顶层字段：`String id, Long expectedVersion, String componentSource`

#### `pageActionShopPageConfigV2Rollback`

- 调用：`sdk.controllers.StorefrontV2ManagementController.pageActionShopPageConfigV2Rollback(args, options)`
- operationId：`StorefrontV2ManagementController.pageAction.shop-page-config-v2.rollback`；HTTP：`POST /shop-page-config-v2/rollback`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `action`，Java `Action`，必传
- body 顶层字段：`String id, Long expectedVersion, String componentSource`

#### `pageActionShopPageConfigV2Disable`

- 调用：`sdk.controllers.StorefrontV2ManagementController.pageActionShopPageConfigV2Disable(args, options)`
- operationId：`StorefrontV2ManagementController.pageAction.shop-page-config-v2.disable`；HTTP：`POST /shop-page-config-v2/disable`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `action`，Java `Action`，必传
- body 顶层字段：`String id, Long expectedVersion, String componentSource`

#### `pageActionShopPageConfigV2Delete`

- 调用：`sdk.controllers.StorefrontV2ManagementController.pageActionShopPageConfigV2Delete(args, options)`
- operationId：`StorefrontV2ManagementController.pageAction.shop-page-config-v2.delete`；HTTP：`POST /shop-page-config-v2/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `action`，Java `Action`，必传
- body 顶层字段：`String id, Long expectedVersion, String componentSource`

#### `componentActionShopPageComponentPublish`

- 调用：`sdk.controllers.StorefrontV2ManagementController.componentActionShopPageComponentPublish(args, options)`
- operationId：`StorefrontV2ManagementController.componentAction.shop-page-component.publish`；HTTP：`POST /shop-page-component/publish`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `action`，Java `Action`，必传
- body 顶层字段：`String id, Long expectedVersion, String componentSource`

#### `componentActionShopPageComponentDisable`

- 调用：`sdk.controllers.StorefrontV2ManagementController.componentActionShopPageComponentDisable(args, options)`
- operationId：`StorefrontV2ManagementController.componentAction.shop-page-component.disable`；HTTP：`POST /shop-page-component/disable`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `action`，Java `Action`，必传
- body 顶层字段：`String id, Long expectedVersion, String componentSource`

#### `componentActionShopPageComponentDelete`

- 调用：`sdk.controllers.StorefrontV2ManagementController.componentActionShopPageComponentDelete(args, options)`
- operationId：`StorefrontV2ManagementController.componentAction.shop-page-component.delete`；HTTP：`POST /shop-page-component/delete`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `Result<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `action`，Java `Action`，必传
- body 顶层字段：`String id, Long expectedVersion, String componentSource`

#### `preview`

- 调用：`sdk.controllers.StorefrontV2ManagementController.preview(args, options)`
- operationId：`StorefrontV2ManagementController.preview`；HTTP：`POST /shop-page-config-v2/preview-token`
- 权限：`admin`；顾客登录注解：否；响应：`data`，Java `ResponseEntity<Result<?>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2ManagementController.java)
- 参数：query `decorationId`，Java `Long`，可选
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，必传
- 参数：body `preview`，Java `Preview`，必传
- body 顶层字段：`String id, long expectedVersion, String publicPath, tools.jackson.databind.JsonNode components, tools.jackson.databind.JsonNode settings, tools.jackson.databind.JsonNode seo`

### StorefrontV2WorkspaceController

#### `entry`

- 调用：`sdk.controllers.StorefrontV2WorkspaceController.entry(args, options)`
- operationId：`StorefrontV2WorkspaceController.entry`；HTTP：`POST /storefront-v2/editor-entry`
- 权限：`serverOnly`；顾客登录注解：否；响应：`data`，Java `ResponseEntity<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java)
- 参数：SDK adminToken 自动 Header `X-Decoration-Token`，Java `String`，可选
- 参数：body `entry`，Java `Entry`，必传
- body 顶层字段：`String publicPath, Long decorationId`

#### `open`

- 调用：`sdk.controllers.StorefrontV2WorkspaceController.open(args, options)`
- operationId：`StorefrontV2WorkspaceController.open`；HTTP：`POST /storefront-v2/workspace/open`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<Void>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java)
- 参数：query `exchangeTicket`，Java `String`，必传

#### `frontendWorkspace`

- 调用：`sdk.controllers.StorefrontV2WorkspaceController.frontendWorkspace(args, options)`
- operationId：`StorefrontV2WorkspaceController.frontendWorkspace`；HTTP：`GET /`
- 权限：`serverOnly`；顾客登录注解：否；响应：`data`，Java `ResponseEntity<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java)
- 参数：query `token`，Java `String`，可选
- 参数：query `decorationId`，Java `Long`，可选
- 参数：query `storeOrigin`，Java `String`，可选
- 参数：query `publicPath`，Java `String`，可选

#### `workspace`

- 调用：`sdk.controllers.StorefrontV2WorkspaceController.workspace(args, options)`
- operationId：`StorefrontV2WorkspaceController.workspace`；HTTP：`GET /storefront-v2/workspace`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java)
- 参数：query `token`，Java `String`，可选
- 参数：query `decorationId`，Java `Long`，可选
- 参数：query `storeOrigin`，Java `String`，可选
- 参数：query `publicPath`，Java `String`，可选

#### `resume`

- 调用：`sdk.controllers.StorefrontV2WorkspaceController.resume(args, options)`
- operationId：`StorefrontV2WorkspaceController.resume`；HTTP：`GET /storefront-v2/workspace/resume`
- 权限：`serverOnly`；顾客登录注解：否；响应：`Response`，Java `ResponseEntity<String>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java)
- 参数：query `storeOrigin`，Java `String`，必传
- 参数：query `publicPath`，Java `String`，必传
- 参数：query `decorationId`，Java `Long`，可选

#### `call`

- 调用：`sdk.controllers.StorefrontV2WorkspaceController.call(args, options)`
- operationId：`StorefrontV2WorkspaceController.call`；HTTP：`POST /storefront-v2/workspace/api`
- 权限：`serverOnly`；顾客登录注解：否；响应：`data`，Java `ResponseEntity<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java)
- 参数：body `operation`，Java `Operation`，必传
- body 顶层字段：`String operation, JsonNode args`

#### `upload`

- 调用：`sdk.controllers.StorefrontV2WorkspaceController.upload(args, options)`
- operationId：`StorefrontV2WorkspaceController.upload`；HTTP：`POST /storefront-v2/workspace/media`
- 权限：`serverOnly`；顾客登录注解：否；响应：`data`，Java `ResponseEntity<?>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/storefront/controller/StorefrontV2WorkspaceController.java)
- 参数：query `file`，Java `org.springframework.web.multipart.MultipartFile`，必传

### CountryController

#### `list`

- 调用：`sdk.controllers.CountryController.list(args, options)`
- operationId：`CountryController.list`；HTTP：`GET /country/list`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<CountryOption>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CountryController.java)
- 参数：无。
- 完整国家/地区字典，无分页、不按配送范围裁剪；code 为 ISO 3166-1 两位大写代码，name 为英文显示名，按 name 排序。
- V2 SDK 2.19.0 起可用便捷方法 `await sdk.country.list({signal:context.signal})`，返回数组，不是 Result 包装。
- 返回结构示例（仅节选；实际接口返回完整列表）：`{"code":200,"msg":"success","data":[{"code":"CA","name":"Canada"},{"code":"US","name":"United States"}]}`。msg 为统一响应提示，不要按它判断成功。
- 正常商城、可信装修预览及临时只读入口均可读取；只允许本公开字典，不扩大顾客/订单等私有预览权限。
- 下拉显示 name、保存 code；收货和账单地址分别赋值。国家选择完成后仍按店铺配送方式校验，不代表全球可配送。

#### `states`

- 调用：`sdk.controllers.CountryController.states(args, options)`
- operationId：`CountryController.states`；HTTP：`GET /country/states`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<StateOption>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CountryController.java)
- 参数：query `country`，Java `String`，必传
- 参数：query `query`，Java `String`，可选
- 参数：query `limit`，Java `Integer`，可选
- SDK2.20.0提供country.states/country.cities；读取随后端部署的离线开源字典，不访问第三方API，不需要密钥。
- country为ISO两位代码；query最多100字符；limit默认20，范围1—50。城市stateId可选但必须属于当前国家，城市空关键词返回[]。
- 返回解包数组；州字段id/code/name/country/nativeName，城市字段id/name/country/stateId/stateName。字典ID只用于检索，订单state/city仍是文本。
- 名称候选不强制选择，错误和数据缺失必须保留手填；不改变配送范围、报价、订单或支付。完整来源、响应及示例见外部资料包address-regions-guide.md。

#### `cities`

- 调用：`sdk.controllers.CountryController.cities(args, options)`
- operationId：`CountryController.cities`；HTTP：`GET /country/cities`
- 权限：`storefront`；顾客登录注解：否；响应：`data`，Java `Result<List<CityOption>>`
- 来源：[Java 实现](../../../backend/src/main/java/com/hxj/shopcc/controller/CountryController.java)
- 参数：query `country`，Java `String`，必传
- 参数：query `stateId`，Java `String`，可选
- 参数：query `query`，Java `String`，必传
- 参数：query `limit`，Java `Integer`，可选
- SDK2.20.0提供country.states/country.cities；读取随后端部署的离线开源字典，不访问第三方API，不需要密钥。
- country为ISO两位代码；query最多100字符；limit默认20，范围1—50。城市stateId可选但必须属于当前国家，城市空关键词返回[]。
- 返回解包数组；州字段id/code/name/country/nativeName，城市字段id/name/country/stateId/stateName。字典ID只用于检索，订单state/city仍是文本。
- 名称候选不强制选择，错误和数据缺失必须保留手填；不改变配送范围、报价、订单或支付。完整来源、响应及示例见外部资料包address-regions-guide.md。

## 5. 公共业务逻辑

SDK 同时提供 auth token/购物车合并、cart.snapshot、currency.convertMinorUnits/formatMoney、api.cached、navigation.segment/loginPath/buildLink、checkout.quote/shippingAvailable/getPending/setPending/clearPending/isTerminal/paymentTarget/redirect、tracking 与 Pixel 生命周期。详细行为见 [frontend-v2 README](../../../frontend-v2/README.md#component-and-sdk-contract)。全量接口封装不替代这些能力。

结账组件通过现有 `sdk.tracking.track` 上报。进入结账时，`checkout_start` 的 `items` 带购买行的字符串 `skuId` 和数量 `quantity`，同时带 `itemCount`、实付币种 `currency` 和进入结账时的商品小计 `payAmount`（最小货币单位）。商品和 SKU 的结账统计依赖该明细。地址校验通过后，上报 `address_add`，只发送国家代码。配送确认并有有效报价后，上报 `shipping_select`，发送配送方式 ID、运费及币种。实际向创建订单接口提交支付时，上报 `payment_attempt`，发送支付方式 ID、实付金额及币种。购买成功事件由服务端确认付款后生成。

首次进入与每步的触发条件、预览及拉单结账的埋点范围见 [AI 组件制作指南第 5.1.6 节](ai-guide.md#checkout-component)。两套普通结账组件的新埋点候选已通过隔离回放，已安装组件继续使用其冻结版本。SDK 自动解析并延续当前会话的像素归因，组件提交订单时沿用 `sdk.order.createV2`。`sdk.product.detail` 在当前商品详情页首次读取当前商品时自动记录浏览，列表预载和该页重复读取不额外计数。

### 5.1 商店路由边界

自定义商店组件必须使用 SDK 路由能力；不得自行拼接固定域名、调用 location.assign/replace、直接改写 location.href 或 history。当前商店域名由浏览器 location.origin 决定，不能由组件指定另一个商店域名。普通商店导航拒绝外域、不同端口/协议、URL 凭据和非法控制字符；外部支付仅走 checkout.paymentTarget/redirect。

```typescript
const url = sdk.navigation.buildUrl("/collections/all", {
  q: "linen & cotton", page: 2, tag: ["new", "sale"]
});
sdk.navigation.navigate("/cart", { coupon: "SAVE10" });
sdk.navigation.bindLink(anchor, "/checkout", undefined, undefined, context.signal);
sdk.navigation.updateQuery({ variant: "12", page: null });
const filters = sdk.navigation.query();
filters.set("sort_by", "price-ascending");
sdk.navigation.replaceQuery(filters);
```

`buildUrl(route, query?, options?)` 返回 `{当前域名}/{路由}?{查询参数}#锚点` 的绝对地址；`buildLink` 返回同一地址的相对路径；`navigate` 使用相同构建规则跳转，options.replace=true 时替换浏览器历史。无前导斜杠的路由以商店根路径为基准，?query 或 #hash 以当前页面为基准。

默认保留当前自定义及归因参数；跨路由不继承 page、q、sort_by、variant、return_to、filter.*，避免其他页面套用上一页的筛选/登录控制参数。同一路径保留全部查询参数。目标路由自带 query 覆盖当前同名参数，独立 query 参数再次覆盖；undefined 不改动，null 删除，数组生成重复键，中文、空格、& 和斜杠由 URLSearchParams 编码。需要跨页面保留全部参数时设置 preserveQuery:true；关闭继承用 false，仅保留指定参数用字符串数组。

`query()` 返回可修改副本；`updateQuery` 合并当前查询，`replaceQuery` 明确替换全部查询，两者保留当前锚点及 history.state，不重新加载业务页面。修改筛选时应从 query() 副本开始，避免删除其他组件参数。loginPath() 将当前完整路径、查询和锚点放入 return_to。

`bindLink` 将普通点击交给 navigate，查询变化时更新 href，重复绑定替换旧处理器；context.signal 或 SDK 销毁时解绑。Ctrl/Cmd/Shift/Alt 点击、新标签和下载保留浏览器原生行为，其地址仍由 SDK 构建。仅使用 buildLink 生成原生链接也能得到域名安全的地址，交互组件优先 bindLink。已有组件的标题/商品/集合/账户/购物车链接、分页/筛选/SKU URL 更新均使用这些方法。

## 6. 更新和验证

运行 `python frontend-v2/scripts/build.py` 更新接口注册表、全量封装、本文档及 SDK JS/d.ts；运行同命令加 `--check` 检查与 Java 源码的一致性。生成后运行本地测试。`generate-init.py` 已停用。构建不调用业务接口，不导入数据库或发布。

封装覆盖和模拟请求测试不能证明真实接口权限、数据库约束、外部渠道签名或支付回调正确。上线前仍需真实环境验收；已发布的 immutable SDK 资源发生变化时需要升级资源版本。


## 7. 国家字典与 SDK 2.19（2026-12-01）

国家字典使用SDK2.19的country.list，或同版本的CountryController.list封装。完整用法、收货/账单映射及带重试的标准组件JSON见[外部组件指南第5.1.4节](ai-guide.md#address-countries)。

2.19为国家列表引入时的冻结版本；当前源码已扩展为2.20，使用下节build-region-sdk.py核验，不能把新源码重新生成到旧2.19目录。旧SDK资源保留。工作台依赖核对使用`node frontend-v2/scripts/build-editor-auto-code-release.cjs --check`及`python frontend-v2/scripts/generate-editor-latest.py --check`。这些命令不访问数据库、不部署。历史全量构建入口不用于把当前SDK内容写回旧的不可变版本目录。

目标环境需支持组件所声明的确切 SDK 版本并提供国家字典接口。地址选择和验收见 [国家及地区指南](address-regions-guide.md)。


## 8. 离线州/城市联想与 SDK 2.20（2026-12-01）

新增CountryController.states/cities，便捷方法为sdk.country.states({country,query,limit},{signal})和sdk.country.cities({country,stateId,query,limit},{signal})。均返回解包后的数组；limit默认20、范围1—50，query最多100字符；城市空关键词返回[]，跨国家stateId拒绝。完整字段、响应案例、输入取消、独立账单、手填回退及数据来源见[国家与州城市接入文档](address-regions-guide.md)，完整可导入示例为[v2-open-region-fields.json](examples/v2-open-region-fields.json)。

本次州城市使用随Java发布的固定开源数据快照，运行不访问第三方API、不需要密钥或新增数据库表。国家仍由JDK完整ISO列表提供。数据仅辅助填写，不替代配送、订单、支付校验；订单state/city仍是文本，字典ID仅用于检索，不提交到订单地址。

当前商城入口及配套导入/工作台识别为SDK2.20，保留旧版。检查命令：python frontend-v2/scripts/build-region-sdk.py --check；数据一致性：python frontend-v2/scripts/build-region-data.py --source-dir frontend-v2/tests/.build/region-data --check（需先取得文档所述固定上游原文件）。工作台仍检查build-editor-auto-code-release.cjs --check和generate-editor-latest.py --check。部署后端、离线资源与旧管理端导入器；工作台依赖同步latest完整包。接口和SDK已生成未部署；结账UI已获确认，原r001正式033/034 SQL同步生成，18155直接预览正式冻结目标，尚未业务库执行。


## 2026-12-01 SDK2.23 商品组件配置

新增 `sdk.product.componentConfig.get/resolve/save/remove`，公开读取 `StorefrontV2ProductConfigController.get`（GET `/api/storefront-v2/product-config`），编辑读写由既有工作台会话操作 `productConfig.get/save/remove` 分发。values按字段整体覆盖，商品、装修和作者格式隔离，发布与历史快照分离。完整签名见随附SDK类型，行为与安装见 [商品配置指南](product-component-config-guide.md)。新增 `wishlist.has/toggle` 为店铺隔离浏览器收藏，预览仅内存，无账号同步。源码支持不代表部署完成。

### 单商品配置接入提示（2026-12-02）

接入顺序为：声明minimumSdkVersion=2.23.0 → paramsSchema.x-product-config列出可覆盖字段 → defaultParams提供默认值与productConfigMode=uniform → 初始化用product.componentConfig.resolve({...identity,mode:context.params.productConfigMode||'uniform',defaults:context.params})渲染。标准右侧由宿主提供按商品开关、同框搜索、即时预览、650ms后台自动保存和发布前flush，作者不再重复实现。

自建配置编辑界面才使用get/save/remove。get返回原始覆盖，resolve返回合并后显示值；不要把后者全量保存。save整份替换values，修改部分字段需先保留get的其他覆盖，expectedVersion使用最新记录版本，冲突不自动覆盖。productId/routeName二选一，shopId和decorationId由宿主固定；不同装修、作者标记及格式版本隔离。参数范围、可运行片段、继承/恢复和发布案例详见[完整商品配置用法](product-component-config-guide.md)。


### 创建结账链接

SDK 自 2.24.0 起在店铺正式收银台页面识别 `checkoutLink=1`。同一个结账组件可以通过 `assisted.enabled()` 区分购物车结账和拉单链接；未进入拉单模式时继续原有结账流程。凭据的解析和请求由 SDK 完成。

```ts
const assisted = context.sdk.checkout.assisted
if (assisted?.enabled()) {
  const checkout = await assisted.get()
  if (!context.signal.aborted && checkout?.phase === 'ready') {
    const { items, customer, shippingAddress, shippingMethod } = checkout
    // Bind the prepared checkout data to this component.
  }
}
```

- `enabled()` 表示当前地址启用了链接结账模式。未使用此模式时，`get()` 返回 `null`。过期、无效或读取失败时，`get()` 拒绝，组件可展示错误并提供重试。
- `get()` 与 SDK 的启动预取共用同一个在途请求，成功后从当前实例内存返回独立的数据副本。`refresh()` 同步最新状态。数据随会话结束或链接切换清理。
- `phase === 'ready'` 时提供 `items`、`customer`、`shippingAddress`、`shippingMethod` 与金额。商品和配送方式 ID 是字符串，金额使用现有结账整数分协议。待支付、处理中、已支付和已关闭状态仅回传状态所需字段，商品清单为空且联系人、地址和配送信息为 `null`。
- 独立收银台兼容 `checkout.assisted.submit(paymentId)`，按草稿原配送规则验证指定支付方式。需要让顾客选择配送或保险时，使用下节带选择及确认金额的提交。
- 当前独立收银台和正式 V2 `/checkout` 使用 2.25.0。工作台和较旧 SDK 用可选链做能力检测；正式路由与组件声明见 [AI 组件制作指南第 5.1.6 节](ai-guide.md#checkout-component)。

<a id="assisted-checkout-quote"></a>

### 链接结账的配送、保险与提交

SDK 2.25.0 在 `checkout.assisted` 增加 `deliveryOptions()` 和 `quote(shippingMethodId, insured)`。配送选项包含后端核定的运费及该配送方式可选的在线支付方式。付款选项可附带 `icon`（逗号分隔的图标名称，例如 `visa,mastercard`，未配置时可为空）。SDK 2.25.0 运行时透传该显示字段。`submit(paymentId, { shippingMethodId, insured, expectedPremium, expectedPayAmount })` 只接收选择及顾客已确认金额。后端从同店草稿取商品和地址，并重算配送、税费和可选的邮包险。邮包险插槽保留 V2 自定义元素，通过 `checkout.insurance-choice` 传递选择并由组件显示私有试算结果。

默认分页 `classic-checkout` r001 已正式部署。单页 `classic-checkout-one` 的双模式和后台识别为本地候选。后台只对当前域名对应已发布并启用的受支持结账组件，根据 `paramsSchema` 根级布尔声明 `"x-assisted-checkout": true` 生成装修页链接。其余情况沿用独立收银台。试稿预览使用本地模拟草稿。 [能力声明放置与验收](ai-guide.md#checkout-component)


### 后台导航账号类型（2026-12-04，本地实现未部署）

菜单link=17是个人中心，14是登录，15是注册。V2菜单接口resolvedLink分别为/account、/account/login、/account/login?mode=register，嵌套节点一致；组件优先消费resolvedLink，经SDK导航绑定，必须保留注册的mode参数。注册复用登录页已有注册表单，不应链接不存在的/register。账号入口无实体ID；V1原/account解析保持。本次需更新商城Java和管理前端，不改组件JSON、SDK或工作台安装包。
