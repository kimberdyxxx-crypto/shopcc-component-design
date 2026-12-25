# 商品、专辑和真实评价

<a id="catalog-lists"></a>

## 商品卡片、列表、搜索、专辑

专辑列表项与详情的 `subtitle` 为独立副标题，未填写时为 `null`。旧版响应可能缺少该字段，组件可用 `collection.subtitle ?? ''` 读取。描述仍用 `description`。

| 任务 | 调用与成功结果 |
|---|---|
| 商品卡片、列表或搜索结果 | `sdk.product.page({page,size,keyword?,collectionId?,tagId?,minPrice?,maxPrice?,sortBy?}, {signal})` → `{total,records}`；卡片使用 `id,name,routeName,images,minPrice` |
| 商品列表还需展示可选标签 | 用 `sdk.product.listPage(同上, {signal})` 读取 `{total,records,availableTags}`，同一轮无需再调 `sdk.product.page`。标签使用 `id,name,color` |
| 全店商品标签筛选 | `sdk.tag.list({}, {signal})` → 数组 `{id,name,color}`，`color` 可为 `null`。只需当前结果的可选标签时用上一行的 `availableTags` |
| 商品名称索引 | `sdk.product.titles({}, {signal})` → 数组 `{routeName,name}`，只含上架商品，按创建时间倒序，不含价格和图片。用于搜索联想或快速跳转；卡片仍用 `sdk.product.page` |
| 专辑卡片或轮播 | `sdk.collection.list({}, {signal})` → 数组 `{id,name,routeName,subtitle,description,coverImage,productCount}` |
| 专辑详情 | `sdk.collection.detail({routeName,page,size}, {signal})` → `{id,name,routeName,subtitle,description,coverImage,products:{total,records}}` |

结果主体展示真实结果，明确区分无结果与读取失败，失败时保留查询条件并允许重试。改关键词、专辑、排序或筛选时回到第一页，忽略旧请求的迟到响应。价格区间按主币的整数最小单位查询。排序可用 `price_asc`、`price_desc`、`newest`、`sales_desc`，默认排序可省略。页码从 1 开始，按 `page * size < total` 判断下一页。有效商品路由使用 `/products/{routeName}`，专辑使用 `/collections/{routeName}`。搜索独立页面用「页面组件 / 其他页面」，搜索词参数由目标装修页约定。

列表需要支持刷新或分享当前筛选时，用 `sdk.navigation.updateQuery({...})` 把条件写回地址栏，初始化用 `sdk.navigation.query()` 读取；值为 `null` 删除该参数。参数名沿用平台列表约定：`q` 为关键词，`page` 为页码，`sort_by` 取 `price-ascending`、`price-descending`、`created-descending`、`best-selling`（查询时分别传 `price_asc`、`price_desc`、`newest`、`sales_desc`），`filter.p.tag_id` 为标签，`filter.v.price.gte` / `filter.v.price.lte` 为访客当前币种下的价格区间，查询前按当前币种汇率换回主币最小单位。跳转到其他路由时，SDK 默认不带上这些参数以及 `variant`、`return_to`。也可以直接使用[组件工具](component-basics.md#component-tools)的 `listing`。

心愿按钮用 `sdk.wishlist.has(productId)` 判断状态，顾客点击时用 `sdk.wishlist.toggle(productId)` 切换，并按返回的布尔值更新显示。`productId` 为商品 `id` 字符串，非法值会抛错。心愿单只保存在当前浏览器的本店范围内，不同步账户，也不派发事件；同页其他组件需在各自操作后重新读取。受限预览只保存在内存中。

三种商品列表的每条记录提供 `minOriginalPrice`。它是 `minPrice` 所取同一个规格的划线原价，币种和金额单位与 `minPrice` 相同。没有有效划线价时返回 `null`。卡片用这两个字段计算 `Save` 比例，切换币种时对两个金额作同样的换算。商品详情切换规格时，用该规格自己的 `price` 和 `originalPrice` 更新整行价格。

商品列表、专辑列表、专辑详情与搜索结果主体在整组结果后留 `catalog-results-after`。结果节点及分页更新时保留槽节点。独立商品卡片不声明页面结果槽，有真实商品或专辑列表的区块按[插槽表](component-shared.md#component-plugin-slots)确定区块槽。

<a id="catalog-bundles"></a>

## 套餐与套餐组合

SDK 2.26.0 提供两个只读方法，按 `routeName` 读取当前店铺已上架且在有效期内的套餐：

| 任务 | 调用与成功结果 |
|---|---|
| 套餐详情 | `sdk.bundle.detail({routeName}, {signal})` → `{id,name,routeName,href,images,description,currency,version,startsAt,endsAt,pricingMode,groups,tiers}` |
| 套餐组合 | `sdk.bundle.comboDetail({routeName}, {signal})` → `{id,name,routeName,href,kind,images,description,version,available,members}` |

套餐由「分组」和「档位」组成。`groups[]` 为 `{id,name,options}`，每个 `options[]` 是一个可选 SKU：`{id,groupId,productId,skuId,extraPrice,active,available,stock,productName,productRouteName,skuName,image,productImage,specs}`。`tiers[]` 为 `{id,name,basePrice,requiredQuantity,groupRules}`，`groupRules[]` 为 `{groupId,minQuantity,maxQuantity,allowRepeat,additional,defaultSelections}`。`defaultSelections` 以选项 `id` 为键、件数为值。所有编号都是字符串，不要转成数字。

- 价格：一套的价格 = 所选档位 `basePrice` + 各所选选项的 `extraPrice` × 件数。这两个金额都是套餐自身 `currency` 的整数最小单位，可能与店铺主币不同，不能当主币金额直接换算。选项上的 `price` 是该 SKU 的普通售价，不是套餐价。最终金额以结账报价为准。
- 选择规则：非 `additional` 分组的件数合计必须等于档位 `requiredQuantity`，每组件数在 `minQuantity`～`maxQuantity` 之间；`additional` 为可选加购组，最少 0 件。`allowRepeat` 为 `false` 时同组同一 SKU 只能选一次。`available` 为 `false` 的选项不可选。
- 组合：`members[]` 为 `{bundleId,label,name,routeName,href,available,images,currency,version,minPrice}`。组合只是套餐入口，`available` 为 `false` 的成员不可购买；用成员的 `routeName` 再调 `sdk.bundle.detail` 读取规则。
- 失败：套餐不存在、已下架、已过期或地址无效时，SDK 抛出业务错误（`code` 为 404），组件显示不可用状态，不要猜测其他地址重试。
- 链接：套餐与组合的商城地址用服务端返回的 `href`，不要用编号拼接。`routeName` 从组件参数或已配置的路由读取。

套餐当前只开放读取。`sdk.cart` 和宿主结账会话不接收套餐，不能把套餐里的 SKU 拆开当普通商品加入购物车。需要试算套餐优惠时，按[优惠活动输入](discount-activities-guide.md)在 `bundles` 中传 `{bundleId,tierId,bundleVersion,quantity,selections:[{groupId,optionId,quantity}]}`，其中 `bundleVersion` 取详情的 `version`，`optionId` 取选项 `id`。

<a id="catalog-reviews"></a>

## 真实评价

`sdk.review.summary({productId}, {signal})` 返回 `{average,total,distribution}`，其中 `total` 为数字字符串，`distribution` 按评分分组。需要评价正文时用 `sdk.review.page({productId,page,size}, {signal})`，需要独立全店评价列表时用 `sdk.review.allPage({page,size}, {signal})`。两类列表均读 `{total,records}`，行按用途取 `rating,title,content,images,customerName,reviewTime,replyContent`。商品 ID 从实际商品读取，空数据不编造评分或评价，文本用 textContent。有正文列表时正常处理翻页与过期请求。

### V2 订单评价与来源

SDK 2.26.0 提供 `sdk.review.v2.summary({productId}, {signal})` 和 `sdk.review.v2.page({productId,page,size,rating?,photosOnly?}, {signal})`。两类公开评价共用统计：后台录入无需审核，真实购买评价审核通过才公开。评分保留半星；`rating` 为 1 至 5 的分组上界，例如 5 对应 4.5–5 星。页数据提供 `source`、`verified`、`auditStatus`、`skuName` 和商家回复；只有服务端验证的购买评价才能显示已购买标识。

默认订单详情用 `sdk.review.mountOrder(context, order)` 在已登录买家本人已收货订单商品下追加入口。自有布局通过 `sdk.review.v2.order({orderId}, {signal})` 获取服务端资格和稳定 `itemKey`，然后用 `sdk.review.v2.submit({orderId,itemKey,rating,content?,uploadIds?}, {signal})` 提交。图片通过 `sdk.review.uploadPhoto(file, orderId, {signal})` 上传，返回媒体编号；提交只接收本店、当前买家上传的图片，最多五张。

登录买家可用 `await sdk.review.v2.remove({ reviewId }, { signal })` 删除自己的真实购买评价。传入订单评价明细 `items[].reviewId` 的原始字符串，切勿转成数字。成功返回 `{ reviewId, deleted: true }`，重新读取列表和评分摘要即可看到更新。同一订单商品不能重评，订单明细保留编号，`moderation` 为 `hidden`。预览禁止删除。不存在、已删除或无权访问均返回 404。

不支持游客评价、邮件评价链接或评价专属收货确认。未登录引导正常账号登录；未付款、未收货、非本人或权限不符时不可提交。真实购买评价提交后为待审核，不应直接插入公开列表。账户列表可批量读取 `sdk.review.v2.orders({orderIds}, {signal})` 的待评价数量。

本轮为本地简化能力，正式启用需要对应服务端、原表字段迁移、同版 SDK 和已更新的组件。装修预览仍使用隔离演示数据。

页面详情从已配置路由取标识。商品详情为 /products/{routeName}，专辑详情为 /collections/{routeName}。专辑商品查询需要 ID 时可从本店选项解析并传入 API。对外链接始终用 routeName。缺失或失效时显示空态，不能把 ID 拼进 URL。更换专辑或翻页时保持最新请求优先。

展示价格需读[价格规范](component-shared.md)。加购按钮需读[购物车指南](component-cart.md)。只做展示不需要加购接口。单商品配置与默认参数覆盖参见[单商品配置](product-component-config-guide.md)。

<a id="product-detail-contract"></a>

## 商品详情主体

填写 category「页面组件」、pageType「商品详情页」，在 `minimumSdkVersion` 与 `paramsSchema["x-editor"].sdkVersion` 同时填写 `2.26.0`。普通商品详情交付涵盖商品图文、SKU、实时价格、库存、数量和加购。明确要求纯展示时可省略购买能力。按下方 SDK 签名实现，并执行[商品详情必跑检查](component-basics.md#product-detail-validation)。

价格后留 `product-detail-price-after`，有主购买操作组时在其后留 `product-detail-actions-after`，有规格选择区时在其后留 `product-detail-variants-after`。纯展示详情按实际区域保留价格和规格槽。切换 SKU 或币种时保留已声明的槽节点。

~~~javascript
const sdk = context.sdk;
// 在详情路由取已解码的 routeName；已配置的预览样例可从受控绑定取值。
const routeName = sdk.navigation.segment('/products');
const product = await sdk.product.detail({routeName}, {signal: context.signal});
~~~

SDK 成功时直接返回商品对象；缺失商品抛业务错误。缺少有效路由或预览绑定时不要请求猜出的 ID，并显示占位或不可用状态。

| 详情需要的数据 | 实际字段 |
|---|---|
| 商品基础 | id（字符串）、name、routeName、description、images、minPrice |
| 规格与组合 | attr 描述规格组和可选值，组有 id、name，值有 id、value；skus 是已存在的规格组合，行字段 id（SKU 字符串）、name、specs（属性 ID 到值 ID 的映射）、stock、price、originalPrice、image；另有 tag、tagColor |
| 其他可选内容 | tags、collections 等。评价由独立接口读取，仅在模块展示评价时调用 |

组合以实际 SKU 记录为准，不能靠规格名拼出 SKU，也不能假定所有组合都存在。默认商品详情用 `specs[String(attr.id)]` 读取值 ID，再在该组 `values` 里找相同 `id` 的选项。值 ID 只在所属属性内唯一，不能把值 ID 当成数组下标。旧数据若仍按组名或下标存储，可以兜底读取。可选值可以是字符串或带 value／name／label 的对象。选不到组合、库存缺失／售罄或数量超库存时禁用购买操作。详情不保证返回 skus[].available 字段；需要独立可售性时使用已有校验，提交结果仍以 SDK 为准。SKU 图片为空回退 images[0]，画廊为空给占位。description 按富文本安全规则渲染，标题用 textContent。

如需立即购买，默认商品详情先等待同一加购成功，再通过 sdk.navigation.navigate 进入已配置的 /checkout，失败留在详情页。选中规格后使用 SKU 的整数分价格；划线原价只在有效且高于现价时显示，并跟随币种变化。[价格调用](component-shared.md#storefront-price-contract) · [加购和预览边界](component-cart.md)

<a id="product-detail-sdk-signatures"></a>

### 商品详情 SDK 2.26.0 签名

以下 `sdk` 指 `context.sdk`，`signal` 指 `context.signal`。读取响应已由 SDK 解包。`Currency` 为 SDK 返回的币种对象。

| 用途 | 签名或调用形状 | 约束 |
| --- | --- | --- |
| 解析商品路由 | `sdk.navigation.segment('/products'): string` | 返回已解码的 `routeName`。缺失时显示不可用，不发请求 |
| 查询详情 | `sdk.product.detail({routeName}, {signal}): Promise<Product>` | 从真实商品对象读取 `subtitle`（副标题，未填写为 `null`）、`attr`、`skus`、`images` 等字段。读取失败由 SDK 抛出 |
| 取得当前币种 | `sdk.currency.getCurrent(): Promise<Currency>` | 首次加载等待币种就绪。`currency:changed` 后更新当前 SKU 的价格 |
| 金额换算和展示 | `sdk.currency.convertMinorUnits(base, currency): number`；`sdk.currency.formatMoney(amount, currency, locale?): string` | `base` 是当前 SKU 的主币最小单位整数，`amount` 是已换算的整数。备选使用 `sdk.currency.bindPrice(element, base, {signal})`，切 SKU 时调用其 `update(base)`，销毁时清理 |
| 普通加购 | `sdk.cart.add(String(sku.id), quantity): Promise<unknown>` | 第一个参数是 SKU 字符串，第二个是正整数数量。提交前校验库存。不传 `{productId,skuId,quantity}` 或第二个 `{signal}` |
| 打开抽屉或进入结账 | `sdk.cart.open()`；`sdk.navigation.navigate('/checkout')` | 需要抽屉时在加购成功后调用 `open()`。启用立即购买时在加购成功后导航。加购失败保留页面状态 |
| 订阅和清理 | `sdk.events.on('currency:changed', listener): () => void`；`context.onCleanup(dispose)` | 使用返回的取消订阅函数。DOM 从 `context.root` 查询，原生监听绑定 `signal` |
