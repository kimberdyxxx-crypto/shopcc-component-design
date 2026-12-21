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
| 专辑卡片或轮播 | `sdk.collection.list({}, {signal})` → 数组 `{id,name,routeName,subtitle,description,coverImage,productCount}`；`subtitle` 是专辑副标题（`string | null`，未填写可能为 `null` / 空串 / 缺省，展示前判空）；`productCount` 仅作接口字段存在，**专辑列表页与专辑卡片不得展示专辑内商品数量**（不渲染「N 件商品 / N products」等文案或角标），卡片只展示封面、专辑名、简介等 |
| 专辑详情 | `sdk.collection.detail({routeName,page,size}, {signal})` → `{id,name,routeName,subtitle,description,coverImage,products:{total,records}}`；`products.total` 只用于分页判断，不当作专辑卡片文案 |

专辑列表页（`pageType:"专辑列表页"`）与专辑列表 / 卡片组件**不显示专辑里有多少商品**：不读取或渲染 `productCount`，不出现「N products / N 件商品」字样或数量角标；专辑列表只展示封面、专辑名和简介，卡片点击进入 `/collections/{routeName}`。`sdk.collection.list` 仍可正常调用，只是不使用 `productCount` 做展示。组件最终会拼装进同一套模板复用，凡是接口能返回的内容优先从 SDK 接口读取（店铺名与 Logo 用 `sdk.shop.info`，菜单用 `sdk.navigationData.get`，商品 / 专辑用 `sdk.product.page` / `sdk.collection.list` / `sdk.collection.detail`，文章 / 博客用 `sdk.article.*` / `sdk.blog.*`），静态参数仅作兜底或商家可覆盖项，且不覆盖真实接口数据。

**专辑副标题**：`sdk.collection.list` 与 `sdk.collection.detail` 的专辑对象提供 `subtitle`（专辑副标题，商家在专辑编辑中填写，`string | null`；未填写可能是 `null`、空字符串或缺省）。专辑卡片、专辑列表页、默认专辑模块、专辑商品页 / 专辑详情在 `subtitle` 非空时用 `textContent` 展示在专辑名下方或卡片标题下（单行省略、跟随卡片版式）；空值不渲染空元素、不占位；不得把 `description` 当副标题、不得写死文案，也不得因此显示商品数量（见上段）。

结果主体展示真实结果，明确区分无结果与读取失败，失败时保留查询条件并允许重试。改关键词、专辑、排序或筛选时回到第一页，忽略旧请求的迟到响应。价格区间按主币的整数最小单位查询。排序可用 `price_asc`、`price_desc`、`newest`、`sales_desc`，默认排序可省略。页码从 1 开始，按 `page * size < total` 判断下一页。有效商品路由使用 `/products/{routeName}`，专辑使用 `/collections/{routeName}`。搜索独立页面用「页面组件 / 其他页面」，搜索词参数由目标装修页约定。

列表需要支持刷新或分享当前筛选时，用 `sdk.navigation.updateQuery({...})` 把条件写回地址栏，初始化用 `sdk.navigation.query()` 读取；值为 `null` 删除该参数。参数名沿用平台列表约定：`q` 为关键词，`page` 为页码，`sort_by` 取 `price-ascending`、`price-descending`、`created-descending`、`best-selling`（查询时分别传 `price_asc`、`price_desc`、`newest`、`sales_desc`），`filter.p.tag_id` 为标签，`filter.v.price.gte` / `filter.v.price.lte` 为访客当前币种下的价格区间，查询前按当前币种汇率换回主币最小单位。跳转到其他路由时，SDK 默认不带上这些参数以及 `variant`、`return_to`。也可以直接使用[组件工具](component-basics.md#component-tools)的 `listing`。

心愿按钮用 `sdk.wishlist.has(productId)` 判断状态，顾客点击时用 `sdk.wishlist.toggle(productId)` 切换，并按返回的布尔值更新显示。`productId` 为商品 `id` 字符串，非法值会抛错。心愿单只保存在当前浏览器的本店范围内，不同步账户，也不派发事件；同页其他组件需在各自操作后重新读取。受限预览只保存在内存中。

三种商品列表的每条记录提供 `minOriginalPrice`。它是 `minPrice` 所取同一个规格的划线原价，币种和金额单位与 `minPrice` 相同。没有有效划线价时返回 `null`。卡片用这两个字段计算 `Save` 比例，切换币种时对两个金额作同样的换算。商品详情切换规格时，用该规格自己的 `price` 和 `originalPrice` 更新整行价格。

商品列表、专辑列表、专辑详情与搜索结果主体在整组结果后留 `catalog-results-after`。结果节点及分页更新时保留槽节点。独立商品卡片不声明页面结果槽，有真实商品或专辑列表的区块按[插槽表](component-shared.md#component-plugin-slots)确定区块槽。

<a id="catalog-grid-mobile"></a>

### 网格列数与手机端两列（商品 / 专辑卡片组件）

- **列数选项必须覆盖全部取值（含桌面 3 列）**：商品列表 / 专辑列表类组件配置列数（例如 2 / 3 / 4 列，`columns` 参数，桌面默认 **3 列**）时，CSS 要为每个可选值写对应规则（`[data-cols="2"]`、`[data-cols="3"]`、`[data-cols="4"]` 或 `--cols-2 / --cols-3 / --cols-4` class），且桌面端（≥1024px）基础规则本身必须有 3 列默认定义 `grid-template-columns: repeat(3, minmax(0, 1fr))`。**常见错误是只写了 2 列和 4 列两套 class，把列数都放进平板 / 手机的媒体查询里，导致桌面端默认 3 列时没有任何规则匹配、网格退回单列，每张商品卡占满整行，4:5 的图片被拉得特别大。** JS 读取列数写入 `data-cols` / class，非法值回退默认 3 列；切换列数属于纯样式变化，只更新属性、不重新请求数据。平板（`768px ≤ width < 1024px`）与手机（`width < 768px`）在媒体查询里给出各档列数（平板最多 3 列、手机固定 2 列）。
- **手机端（`width < 768px`）一排 2 个**：商品卡片、全部商品页、商品卡片横滑（每屏 2 张）、专辑卡片、专辑列表页、专辑商品网格、商品选项卡等卡片型组件默认 `grid-template-columns: repeat(2, minmax(0, 1fr))`，不要用 `auto-fill` + `minmax(160px, 1fr)` 或单列 `1fr` 让窄屏只剩 1 列、把页面拉得很长。手机端卡片信息收敛：图片统一比例（商品 1:1 / 4:5，专辑 4:3），标题最多 2 行（`-webkit-line-clamp:2` + `overflow:hidden`），次要信息单行省略或隐藏，内边距 / 间距 8–12px，`min-width:0` + `overflow-wrap:anywhere` 避免长词撑破；价格与按钮同排、触控目标 ≥ 40px。
- **移动端不臃肿**：首屏 / 列表一屏尽量看到 2 排（约 4 张）卡片；筛选 / 排序在手机端折叠为抽屉或横向滚动条；弹层 / 抽屉在窄屏全宽或底部抽屉并内部滚动；`loadingBox.mobile` 按手机端真实首屏高估算；不写死超大 `min-height`。
- **例外**：客户评价组件手机端保持 1 列 × 最多 4 条（见[客户评价组件](#customer-reviews-component)）；商品详情左右分栏、单个商品、表单 / 表格保持单列（见[前端实现约束](component-basics.md#mobile-grid)）。
- **过渡动画**：卡片 hover 轻抬升 + 图片微缩放、按钮 hover / active 按压、Tab / 筛选切换与弹层进出场要有克制的过渡（内联 CSS，`prefers-reduced-motion` 降级），参考[动画与操作反馈](component-basics.md#animation)及 21st.dev 的 hover / transition 思路。
- **色彩与蒙版**：商品卡、专辑卡、评价图等内容图片保持原色，不给全套组件套同一个颜色罩或去色滤镜；遮罩只用于文字对比（局部渐变）、模态背景、hover 或装饰层，风格化去色要可关 / 可调且默认原色，见[色彩蒙版与图片本色](component-basics.md#color-overlay)。

验收：逐个切换 2 / 3 / 4 列，在桌面、平板、手机三档宽度确认实际列数（桌面 3 列就是 3 列）；手机端确认每排 2 张、无横向溢出、页面不过分拉长。

<a id="catalog-reviews"></a>

## 真实评价

`sdk.review.summary({productId}, {signal})` 返回 `{average,total,distribution}`，其中 `total` 为数字字符串，`distribution` 按评分分组。需要评价正文时用 `sdk.review.page({productId,page,size}, {signal})`，需要独立全店评价列表时用 `sdk.review.allPage({page,size}, {signal})`。两类列表均读 `{total,records}`，行按用途取 `rating,title,content,images,customerName,reviewTime,replyContent`。商品 ID 从实际商品读取，空数据不编造评分或评价，文本用 textContent。有正文列表时正常处理翻页与过期请求。

### V2 订单评价与来源

SDK 2.26.0 提供 `sdk.review.v2.summary({productId}, {signal})` 和 `sdk.review.v2.page({productId,page,size,rating?,photosOnly?}, {signal})`。两类公开评价共用统计：后台录入无需审核，真实购买评价审核通过才公开。评分保留半星；`rating` 为 1 至 5 的分组上界，例如 5 对应 4.5–5 星。页数据提供 `source`、`verified`、`auditStatus`、`skuName` 和商家回复；只有服务端验证的购买评价才能显示已购买标识。

默认订单详情用 `sdk.review.mountOrder(context, order)` 在已登录买家本人已收货订单商品下追加入口。自有布局通过 `sdk.review.v2.order({orderId}, {signal})` 获取 `{eligible, items}`：每行含稳定 `itemKey`、`orderItemIndexes`（原订单 `items` 零起始下标）、`productRouteName` / `productName` / `skuName` / `image`，已评价行还返回字符串 `reviewId` 与 `moderation`（`pending` / `published` / `hidden`）；未评价行在 `eligible === true` 时展示提交入口。提交用 `sdk.review.v2.submit({orderId,itemKey,rating,content?,uploadIds?}, {signal})`，删除已评价用 `sdk.review.v2.remove({reviewId}, {signal})`（返回 `{reviewId, deleted: true}`）。图片通过 `sdk.review.uploadPhoto(file, orderId, {signal})` 上传，返回媒体编号；提交只接收本店、当前买家上传的图片，最多五张。

不支持游客评价、邮件评价链接或评价专属收货确认。未登录引导正常账号登录；未付款、未收货、非本人或权限不符时不可提交。真实购买评价提交后为待审核，不应直接插入公开列表。账户列表可批量读取 `sdk.review.v2.orders({orderIds}, {signal})` 的待评价数量。

<a id="review-edit-delete"></a>

### 已评价的修改与删除（订单详情页必做）

评价区是**可反复维护的状态**，不是一次性表单。行状态一律以重新读取的服务端结果为准：进入页面、切单、提交或删除成功后都再调一次 `sdk.review.v2.order({orderId}, {signal})`，据此渲染「可评价 / 已评价」，不写 `localStorage`、不只靠前端内存标记，也不把提交结果直接拼进公开评价列表。

- **修改**：已评价行回显原星级、文字与图片，并提供「修改评价」入口。编辑态预填原值，星级限 1–5（可半星回显、整数提交）、文字限长度、图片仍 ≤ 5 张，非法值阻止提交。提交沿用该行原来的 `itemKey`，再次 `sdk.review.v2.submit({orderId, itemKey, rating, content?, uploadIds?}, {signal})` 覆盖 —— 服务端按订单行复用同一条评价，因此不得新建第二条、不得用商品 ID 或大编号 SKU 反推身份。**图片未改动时不要传 `uploadIds`**（回显的公开评价图片未必带可提交的媒体编号，传空数组会把原图清掉）；确实增删过图片时，传最终集合，编号缺失的图片先补传或移除再提交。
- **删除**：`sdk.review.v2.remove({reviewId}, {signal})` 是公开的删除通道（`POST /review/v2/remove`，店铺访客、需登录，返回 `{reviewId, deleted: true}`）。已评价行在 `review.v2.order` 返回字符串 `reviewId` 时渲染「删除评价」按钮，点击调用 `sdk.review.v2.remove({reviewId}, {signal})`，成功后重新读取 `review.v2.order` 回显并提示已删除；没有 `reviewId` 的行（未评价 / 旧数据）不显示删除按钮。`reviewId` 必须原样使用服务端返回的字符串编号，不得用 `itemKey`、商品 ID、SKU 或编号推算；不得只隐藏前端条目、写 `localStorage` 或用 `submit` 传空内容冒充删除；删除失败保留原内容并提示可重试。
- **状态与失败**：修改 / 删除失败保留原内容与表单草稿，给可读错误并允许重试；按 `moderation` 标注状态（`pending` 待审核、`hidden` 不公开、`published` 已公开），审核通过前不宣称已公开展示；请求带 `{signal}`，切单、换账号与卸载时取消旧读取并清理图片 `blob:` 资源。

<a id="my-reviews-entry"></a>

### 个人中心「我的评价」入口（选做）

制作「页面组件 / 个人中心页」组件时**可以**加一个「我的评价 / 待评价」入口（非硬性要求，可省略，建议用 `boolean` 参数控制并在配置面板给中文标题）。可行数据源只有现有两个接口：`sdk.order.list({page,size}, {signal})` 取当页订单 `id`（保留字符串、去重、限当页），`sdk.review.v2.orders({orderIds}, {signal})` 读待评价数量与状态。入口文案用接口真实计数（如「3 单待评价」），点击用 `sdk.navigation.bindLink` 进入对应 `/account/orders/{id}`，评价的展示、修改与删除由订单详情组件的评价区承担。接口只回计数不回历史评价内容时，入口只做跳转，**不得伪造「我评价过的商品」列表**；未登录、无订单、请求失败时隐藏入口或给空态，`auth:changed` / `auth:expired` 后重新读取并清理旧界面。详见[登录、个人中心、订单详情](component-account.md)。

本轮为本地简化能力，正式启用需要对应服务端、原表字段迁移、同版 SDK 和已更新的组件。装修预览仍使用隔离演示数据。

<a id="customer-reviews-component"></a>

### 客户评价组件（随商品详情同步制作）

制作「页面组件 / 商品详情页」的商品详情组件时，必须**同步交付一个独立的客户评价组件**，不要在商品详情组件里内嵌评价列表、评价图片、查看全部评价按钮或评价弹窗（商品详情只保留星级摘要与 `subtitle`）。

- **声明**：`category:"店铺信任"`，不写 `pageType`，`x-editor.functions` 含 `reviews`；`minimumSdkVersion` 与 `x-editor.sdkVersion` 均为 `2.26.0`；保留 `product-reviews-after` 插槽。
- **商品标识**：用 `sdk.navigation.segment('/products')` 取当前 `routeName`，再 `sdk.product.detail({routeName}, {signal})` 解析 `product.id`；缺少路由时显示不可用，不猜 ID、不请求。
- **真实评价**：`sdk.review.page({productId, page, size}, {signal})`（或 `sdk.review.v2.page({productId, page, size, rating?, photosOnly?}, {signal})`）与 `sdk.review.summary` / `sdk.review.v2.summary` 读取；行取 `rating`、`title`、`content`、`customerName`、`reviewTime`、`images`、`replyContent`、`skuName`；只有服务端 `verified === true` 的购买评价才能显示「已购买 / Verified」标识。
- **虚拟评价回退**：接口成功返回但 `records` 为空 / `total` 为 0 时，显示组件内置的虚拟评价样例（如 4 条，含星级、文字、客户名、日期与占位图，使用本地示例图或内联 SVG 占位，不标 Verified，不写死真实客户信息）；请求失败仍显示失败提示与重试，**不把失败当空评价**。真实评价存在时一律优先显示真实数据，不得混入虚拟评价。
- **布局**：默认列表电脑端一排 4 个、最多显示 4 条（`grid-template-columns: repeat(4, minmax(0, 1fr))`，数据 `slice(0, 4)`）；手机端（`width < 768px`）一排 1 个、最多显示 4 条（`grid-template-columns: 1fr`）。
- **查看全部评价**：必须提供「View all reviews」按钮。`paramsSchema` 用 `select` 参数（如 `reviewsDisplayMode`，值 `modal` / `inline`，中文标题与选项文案）切换两种展示：
  - `modal`：点击弹出对话框展示该商品全部客户评价（含图片、星级、文字、客户名、日期、商家回复、规格等），弹窗必须有关闭 / 退出按钮（内联 SVG 图标、`aria-label`、可聚焦），支持 Esc、点击遮罩关闭、关闭后焦点归还触发按钮；弹窗打开期间锁定背景滚动，关闭或卸载时释放。
  - `inline`：点击后在页面内直接平铺展示全部评价，并显示「Collapse reviews」收起按钮，点击收起回默认 4 条列表；展开 / 收起同步 `aria-expanded`。
- **加载与状态**：查看全部时按分页读取（`page` / `size`，直到取完 `total` 或达到合理上限，期间显示加载态并阻止重复点击）；切换商品或卸载时取消旧请求并忽略迟到响应；星级用内联 SVG 星形（支持半星），评价图用 `withImageWidth` 补 `width`（评价缩略图 64/96/128/192，大图 640/960），所有文字用 `textContent`。

页面详情从已配置路由取标识。商品详情为 /products/{routeName}，专辑详情为 /collections/{routeName}。专辑商品查询需要 ID 时可从本店选项解析并传入 API。对外链接始终用 routeName。缺失或失效时显示空态，不能把 ID 拼进 URL。更换专辑或翻页时保持最新请求优先。

展示价格需读[价格规范](component-shared.md)。加购按钮需读[购物车指南](component-cart.md)。只做展示不需要加购接口。单商品配置与默认参数覆盖参见[单商品配置](product-component-config-guide.md)。

<a id="product-detail-contract"></a>

## 商品详情主体

填写 category「页面组件」、pageType「商品详情页」，在 `minimumSdkVersion` 与 `paramsSchema["x-editor"].sdkVersion` 同时填写 `2.26.0`。普通商品详情交付涵盖商品图文、SKU、实时价格、库存、数量和加购。明确要求纯展示时可省略购买能力。按下方 SDK 签名实现，并执行[商品详情必跑检查](component-basics.md#product-detail-validation)。**交付商品详情组件时必须同步交付独立的客户评价组件**（见[客户评价组件](#customer-reviews-component)），商品详情组件内不放客户评价内容。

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
| 商品基础 | id（字符串）、name、routeName、subtitle（商品副标题）、description、images、minPrice |
| 规格与组合 | attr 描述规格组和可选值；skus 是已存在的规格组合，行字段 id（SKU 字符串）、name、specs（索引映射）、stock、price、originalPrice、image；另有 tag、tagColor |
| 其他可选内容 | tags、collections 等。评价由独立接口读取，仅在模块展示评价时调用；**商品详情组件本身不渲染评价列表 / 评价图片 / 查看全部评价按钮或弹窗**，客户评价由独立的客户评价组件承担（见[客户评价组件](#customer-reviews-component)） |

组合以实际 SKU 记录为准，不能靠规格名拼出 SKU，也不能假定所有组合都存在。默认商品详情读取 attr[].values，以值在数组中的位置匹配 skus[].specs 的索引；规格组标识兼容组名或组索引。可选值可以是字符串或带 value／name／label 的对象。选不到组合、库存缺失／售罄或数量超库存时禁用购买操作。详情不保证返回 skus[].available 字段；需要独立可售性时使用已有校验，提交结果仍以 SDK 为准。SKU 图片为空回退 images[0]，画廊为空给占位。description 按富文本安全规则渲染，标题用 textContent。`subtitle` 是商家在商品编辑中填写的副标题，详情接口以字符串返回，未填写时为空字符串；展示用 textContent，空值按业务约定兜底（例如回退自定义简介文案），接口失败时也保留兜底显示。

如需立即购买，默认商品详情先等待同一加购成功，再通过 sdk.navigation.navigate 进入已配置的 /checkout，失败留在详情页。选中规格后使用 SKU 的整数分价格；**顶部价格与划线原价都按当前 SKU 单价 × 数量计算**（数量默认 1；修改数量触发 `input` / `change` 时立即重算，切换 SKU 与币种时也按当前数量重算；数量非法时按 1 或阻止购买，不显示 `NaN`）；划线原价只在有效且高于现价时显示，并跟随币种变化。[价格调用](component-shared.md#storefront-price-contract) · [加购和预览边界](component-cart.md)

<a id="product-detail-sdk-signatures"></a>

### 商品详情 SDK 2.26.0 签名

以下 `sdk` 指 `context.sdk`，`signal` 指 `context.signal`。读取响应已由 SDK 解包。`Currency` 为 SDK 返回的币种对象。

| 用途 | 签名或调用形状 | 约束 |
| --- | --- | --- |
| 解析商品路由 | `sdk.navigation.segment('/products'): string` | 返回已解码的 `routeName`。缺失时显示不可用，不发请求 |
| 查询详情 | `sdk.product.detail({routeName}, {signal}): Promise<Product>` | 从真实商品对象读取 `subtitle`、`attr`、`skus`、`images` 等字段。读取失败由 SDK 抛出 |
| 取得当前币种 | `sdk.currency.getCurrent(): Promise<Currency>` | 首次加载等待币种就绪。`currency:changed` 后更新当前 SKU 的价格 |
| 金额换算和展示 | `sdk.currency.convertMinorUnits(base, currency): number`；`sdk.currency.formatMoney(amount, currency, locale?): string` | `base` 是当前 SKU 的主币最小单位整数，`amount` 是已换算的整数。**顶部价格与划线原价都必须按当前 SKU 单价 × 数量计算**（`sku.price * quantity`、`sku.originalPrice * quantity`），先校验数量为 1–999 的安全整数；切换 SKU、修改数量（`input` / `change`）与币种变化时都重算，不能只显示单价。备选使用 `sdk.currency.bindPrice(element, base, {signal})`，切 SKU 或改数量时调用其 `update(base)`（数量变化传 `sku.price * count`），销毁时清理 |
| 普通加购 | `sdk.cart.add(String(sku.id), quantity): Promise<unknown>` | 第一个参数是 SKU 字符串，第二个是正整数数量。提交前校验库存。不传 `{productId,skuId,quantity}` 或第二个 `{signal}` |
| 打开抽屉或进入结账 | `sdk.cart.open()`；`sdk.navigation.navigate('/checkout')` | 需要抽屉时在加购成功后调用 `open()`。启用立即购买时在加购成功后导航。加购失败保留页面状态 |
| 订阅和清理 | `sdk.events.on('currency:changed', listener): () => void`；`context.onCleanup(dispose)` | 使用返回的取消订阅函数。DOM 从 `context.root` 查询，原生监听绑定 `signal` |
