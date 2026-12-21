# 商城建站页面与组件验收指南

适用于使用 ShopCC V2 SDK 2.26.0、支持游客下单的普通零售商城。`sdk` 指宿主注入的 `context.sdk`。上线必备项按访客能否完成交易和访问系统状态页验收。按业务启用项在店铺对外开放对应功能时执行同一套交付约束。组件可以合并实现，合并后仍须覆盖所承担的交互、公开方法和插槽。店铺装修默认生成的页面和区块以实际配置为准。

按交付范围先查[逐页验收](#page-checklist)和[逐组件验收](#component-checklist)，再读适用的业务与 SDK 契约。表内验收项在交付对应对象时适用，标注「建议」的做法可按店铺需要选用。组件标识用于查找已有定义，各版本以目标装修实际可用的版本为准。制作硬约束与对照本表的可上传实现包见[组件实现清单](component-implementation-checklist.md)；平行实现 JSON 在 [ai-checklist-bundle](ai-checklist-bundle/README.md)（不覆盖系统 Key）。

<a id="page-checklist"></a>

## 逐页验收

### 适用于每个页面

- 保存动态路由时用完整的 `{}` 路径段，查询参数单独传递。用实际商品、专辑、文章或订单地址验收，核对精确页优先匹配，例如 `/collections/all`。自定义公开地址保留模板的路径参数，并检查新旧入口和菜单。共享页头、共享页脚以及系统状态页没有独立公开地址。
- 页面级标题、描述、索引和画布设置在当前页面设置维护。公开目录、详情和内容页核对实际标题、描述与规范地址。搜索、购物车、结账、账户与支付结果按默认配置保持不索引。保护订单和账户数据仍需会话与访问权限。
- 手机端观感：商品 / 专辑卡片在 `width < 768px` 时一排 2 个，标题最多 2 行、无横向溢出、页面不过分拉长；列数选项（2 / 3 / 4，桌面默认 3 列）在桌面端必须命中对应列数、不能退化为单列，详见[手机端适配与网格列数](component-basics.md#mobile-grid)。
- 核对正文组件、共享页头页脚的使用范围、组件顺序和插件插槽。在桌面、平板、手机和独立工作台预览中核对页面，使用实际路由或隔离样例。正式访客读取发布版本，发布前后分别验证草稿和目标店访问。

下面 25 项覆盖 16 条默认装修路由及按需实现的页面用途。政策正文可复用文章详情模板，弃单恢复和代客结账可复用结账页。表中写作「共享页头页脚」时，使用目标装修选定的全局实例并继承宿主挂载位置 `header-after`、`footer-before`。两者均建议绑定商店菜单，也可以手动配置链接。插槽列列出页面主体或嵌入区块额外承担的位置。

SDK 简称见[五项约束的适用规则](#five-component-requirements)。每页的生命周期由页面内各组件实例执行。等待首屏关键数据，更新时废弃过时响应，卸载时通过 `context.signal` 和 `context.onCleanup` 释放已建立的请求、监听、订阅和计时器。

### 必做页面（9 项）

| 页面 | 实现要求 | 路由 | 必须包含的组件 | 必接 SDK 接口 | 必实现交互 | 必实现插槽 | 必实现钩子 | 必实现生命周期 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 首页 | 必做 | `/` | 共享页头页脚、购物入口。主图、推荐和轮播按需添加 | 站内导航。动态商品用商品列表读取，动态专辑用 `sdk.collection.list`。静态正文免业务读取 | 从首页进入商品列表或详情。缺素材、推荐为空或失败时保留购物入口 | 静态入口免内部槽。真实商品或专辑组用 `catalog-section-after` 或约定的唯一槽 | 纯静态无业务钩子。动态币价响应 `currency:changed` | 先保留购物入口，等待首屏关键数据。换来源时废弃旧请求，卸载清理查询、轮播和导航 |
| 全部商品 | 必做，多商品店 | `/collections/all` | 共享页头页脚、商品列表主体和卡片，可用 `v2-default-product-list` 或 `classic-product-list-page` | 商品列表读取、站内导航、动态价格能力 | 从固定路由展示全量可见商品并进入对应详情，支持分页、空态和重试。条件变更回到第一页。单商品店可由首页直达详情 | `catalog-results-after`。有筛选扩展需求时可选 `catalog-filters-after` | 动态币价响应 `currency:changed`，无价格联动时无专用业务钩子 | 等待列表。筛选排序变化取消旧查询，卸载清理防抖、查询和价格订阅 |
| 商品详情 | 必做 | `/products/{routeName}` | 共享页头页脚、一个商品详情主体，包含图文、价格、库存、SKU、数量和购买操作。**商品详情主体内不放客户评价内容**，需同步交付一个独立的客户评价组件 | 商品详情读取、动态价格能力、`sdk.cart.add`。立即购买接站内导航，抽屉联动用 `sdk.cart.open` | 规格切换同步图片、库存和价格。无效组合、售罄、超库存时阻止购买。加购防重复、失败可重试，成功后才跳结账或开抽屉 | 价格后 `product-detail-price-after`，购买组后 `product-detail-actions-after`，有规格区时加 `product-detail-variants-after` | 动态币价响应 `currency:changed`。启用抽屉联动时由加购成功动作打开 | 等待商品和价格，换商品时重置 SKU，切规格保留槽，卸载清理读取、价格绑定及观察器 |
| 购物车 | 必做 | `/cart` | 共享页头页脚、购物车主体 `v2-default-cart` 或等效实现，含商品明细、金额摘要和结账入口 | `sdk.cart.snapshot`、`sdk.cart.update`、`sdk.cart.remove`、`sdk.currency.formatMoney`、站内导航。勾选用 `sdk.cart.selection`，优惠码试算用 `sdk.discount.apply` | 改数量、移除、继续购物和进入结账。区分空车、失效商品、库存变化和查询错误。启用勾选时仅结算有效选中商品 | `cart-items-after`、`cart-summary-after` | 订阅 `cart:changed`。购物车页面无需处理抽屉打开事件 `cart:open` | 首屏取快照，操作中防重复，成功后刷新并保留槽。卸载中止读取和回写，解除订阅 |
| 结账 | 必做 | `/checkout` | 共享页头页脚、单页或分步结账主体，包含联系信息、适用的地址和配送、支付方式、金额摘要及提交操作 | 结账接口组。新制的返回购物车、继续购物操作用 `sdk.navigation.requestExit` | 校验表单、配送、支付和最新费用，防重复提交。金额变化须重新确认，覆盖拒绝、支付弹窗或跳转、结果未知及回跳。真实渠道验证单独记录 | `checkout-summary-after`、`checkout-payment-after`。启用保险时加 `data-checkout-insurance` 主动挂载点 | 普通购物车模式响应 `cart:changed`、`currency:changed`、`auth:changed` 并使旧报价失效。启用挽留时由插件注册离开处理器 | 加载有效商品和结账选项，切步保留输入，条件变化废弃旧报价，卸载清理会话、请求、防抖及支付弹层 |
| 支付结果 | 必做 | `/payment-result/{orderNo}` | 共享页头页脚、一个支付结果主体。默认配置引用 `payment-result`，也可选 `v2-default-payment-result` | 新制或改造用 `sdk.paymentResult.watch`（单次读取用 `sdk.paymentResult.read`），既有旧版可用 `sdk.order.paymentResult`。金额按订单币种格式化，后续操作接站内导航 | 核对回跳订单号及实际状态，覆盖成功、明确失败、待确认、查询失败和超时，支持手动刷新，待确认时保留原单 | `payment-result-status-after` | `watch` / `read` 分发 `payment.succeeded`、`payment.failed`。仅有本地业务行为时注册 `sdk.paymentResult.onPaymentSuccess` 或 `sdk.paymentResult.onPaymentFailure` | 首次立即查单，手动刷新与轮询共用锁，隐藏时暂停，终态或超时停轮询，卸载清理查询、计时器和订阅 |
| 政策正文 | 必做，按实际适用政策配置 | `/article/{slug}` 或实际配置的静态路径 | 共享页头页脚、独立政策正文。文章模板可复用 `classic-article-content` | 文章用 `sdk.navigation.segment('/article')`、`sdk.article.detail`。静态正文免业务读取，正文站内链接接站内导航 | 每个政策入口打开对应正文，动态模式覆盖未发布、不存在及失败。富文本净化 | 文章正文后留 `article-content-after`，纯静态正文免内部槽 | 无业务钩子 | 动态正文等待当前 `slug`，切换时取消旧读取。静态正文直接渲染，卸载解绑正文链接 |
| 404 | 必做 | `@404`，未匹配地址触发 | 404 主体 `classic-not-found` 或等效组件，默认复用共享页头页脚 | 恢复入口接站内导航，错误提示免业务读取 | 明确提示页面不存在。可返回首页或继续浏览，验证 HTTP 404 和不索引 | 主体免内部槽 | 无业务钩子 | 渲染提示及恢复入口，配置变化时重新绑定，卸载解绑 |
| 维护 | 必做 | `@maintenance`，店铺进入维护状态时触发 | 独立维护主体 `classic-maintenance` 或等效组件。共享页头页脚不适用 | 静态提示无需业务 SDK，有站内入口才接站内导航 | 展示维护说明及适用的联系方式，验证 HTTP 503、不索引及恢复营业后的路由 | 免内部槽 | 无业务钩子 | 独立挂载维护提示，配置变化更新内容，卸载解绑实际使用的交互 |

### 默认装修中的选做页面（8 项）

启用下列入口后须通过对应检查。专辑是主要购物入口时，专辑列表和专辑详情纳入目标店必做。

| 页面 | 实现要求 | 路由 | 必须包含的组件 | 必接 SDK 接口 | 必实现交互 | 必实现插槽 | 必实现钩子 | 必实现生命周期 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 专辑列表 | 选做 | `/collections` | 共享页头页脚、专辑列表及卡片，可用 `classic-collection-list-page` | `sdk.collection.list`、站内导航 | 显示本店专辑，卡片进入对应详情，覆盖缺封面、空态和失败；接口返回 `subtitle` 时展示专辑副标题（空值不渲染空行） | `catalog-results-after` | 无业务钩子 | 首次加载本店专辑，重试只更新结果区，卸载取消读取及绑定 |
| 专辑详情 | 选做 | `/collections/{routeName}` | 共享页头页脚、当前专辑信息和商品列表，可用 `v2-collection-products-press` | `sdk.navigation.segment('/collections')`、`sdk.collection.detail`、站内导航。动态币价接动态价格能力 | 商品属于当前专辑，翻页和排序维持范围，覆盖无效、空列表和失败；专辑有 `subtitle` 时展示为副标题（空值不占位） | `catalog-results-after`，有明确筛选扩展需求时可选 `catalog-filters-after` | 动态币价响应 `currency:changed`，其余无专用业务钩子 | 等待当前专辑，换专辑重置页码并废弃旧响应，卸载清理查询、观察器和价格绑定 |
| 搜索 | 选做 | `/search`，关键词按页面约定传递 | 共享页头页脚、关键词输入及结果区，可用 `classic-product-list-page` | 商品列表读取并传 `keyword`、站内导航。动态币价接动态价格能力 | 支持提交、翻页、返回和重试，区分空查询、无结果和读取失败 | 结果区留 `catalog-results-after`，独立输入免内部槽 | 动态币价响应 `currency:changed`，搜索由用户触发 | 恢复当前关键词，条件变更时重置分页、取消旧查询，卸载清理防抖、请求和订阅 |
| 登录注册 | 选做 | `/account/login` | 共享页头页脚、登录注册主体，可用 `v2-default-login` | `sdk.auth.sendCode`、`sdk.auth.verifyCode`、站内导航。独立注册用 `sdk.auth.register` | 主动发送验证码，显示冷却、错误和可重试状态，成功后进入有效站内页 | 免内部槽 | 需要随会话变化刷新时订阅 `auth:changed`，否则无专用钩子 | 初始化表单及会话，提交防重复，卸载取消请求并清理冷却计时器 |
| 我的订单 | 选做 | `/account` | 共享页头页脚、会话及订单列表主体，可用 `v2-default-account` 或 `classic-account` | `sdk.auth.me`、`sdk.order.list`、`sdk.auth.logout`、站内导航。显示个人资料时用 `sdk.customer.profile` | 只显示授权账户订单，分页、空态、进入详情和退出可用，会话失效时清除旧内容 | 无必留内部槽，可选 `account-overview-after` | 订阅 `auth:changed`、`auth:expired` | 核验会话再加载分页。账号变化重置订单与页码，卸载取消读取和订阅 |
| 订单详情 | 选做 | `/account/orders/{orderId}` | 共享页头页脚、订单摘要及商品快照主体，可用 `v2-default-order-detail` 或 `classic-order-detail`，物流可嵌入；**订单已送达时必须提供客户评价入口**（星级 + 文字 + 最多 5 张图，已评价行可修改，删除走 `sdk.review.v2.remove({reviewId})`） | `sdk.navigation.segment('/account/orders', true)`、`sdk.order.detail`。独立物流用 `sdk.order.shipment`，金额按订单币种格式化。评价走 `sdk.review.v2.order` 取资格、`itemKey`、`reviewId` 与 `moderation`、`sdk.review.uploadPhoto` 传图（≤5）、`sdk.review.v2.submit` 提交与修改、`sdk.review.v2.remove({reviewId})` 删除；默认布局可用 `sdk.review.mountOrder` | 按授权订单 ID 显示快照，处理无权限、找不到订单、无物流和失败重试 | `order-detail-summary-after` | 订阅 `auth:changed`、`auth:expired`，清除旧订单界面 | 等待授权快照，切单或更换账号时取消旧读取，物流可独立重试，卸载清理查询和会话订阅 |
| 普通文章详情 | 选做，用于政策时按政策页验收 | `/article/{slug}` | 共享页头页脚、文章内容主体 `classic-article-content` 或等效组件 | `sdk.navigation.segment('/article')`、`sdk.article.detail`，正文链接接站内导航 | 展示对应已发布文章和净化后的正文，覆盖未发布、不存在、加载失败及可选媒体 | `article-content-after` | 无业务钩子 | 等待当前正文，切换时撤下旧内容并取消读取，卸载清理正文链接 |
| 博客详情 | 选做 | `/blog/{slug}` | 共享页头页脚、博客正文主体 `classic-blog-content` 或等效组件 | `sdk.navigation.segment('/blog')`、`sdk.blog.detail`，正文链接接站内导航 | 按博客 `slug` 展示净化正文，处理缺作者、日期、封面和正文及加载失败 | `blog-content-after` | 无业务钩子 | 切换对象时撤下旧正文并保留槽，卸载中止查询及解除链接绑定 |

### 自定义内容与结账扩展入口（8 项）

示例路径仅用于说明，验收使用实际发布地址或后台生成的链接。

| 页面 | 实现要求 | 路由 | 必须包含的组件 | 必接 SDK 接口 | 必实现交互 | 必实现插槽 | 必实现钩子 | 必实现生命周期 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 文章列表 | 选做 | 按装修配置，例如 `/articles` | 共享页头页脚、文章列表与文章卡片 | 动态列表用 `sdk.article.page`、站内导航。配置型卡片免业务读取 | 根据文章 `slug` 跳转，动态模式验证分页、空态和重试 | 独立列表主体留 `editorial-list-after` | 无业务钩子 | 等待首批条目，翻页和换来源时废弃旧响应，卸载取消读取及链接绑定 |
| 博客列表 | 选做 | 按装修配置，例如 `/blogs` | 共享页头页脚、博客列表与博客卡片 | 动态列表用 `sdk.blog.page`、站内导航。配置型卡片免业务读取 | 根据博客 `slug` 跳转，动态模式验证分页、末页、空态及失败 | 独立列表主体留 `editorial-list-after` | 无业务钩子 | 等待首批条目，翻页只更新结果区，卸载解除查询和链接绑定 |
| 关于我们 | 选做 | 例如 `/article/about-us` 或装修配置的静态路径 | 共享页头页脚、品牌或经营主体介绍。图文、团队或合作伙伴按需加入 | 文章模式用 `sdk.navigation.segment('/article')`、`sdk.article.detail`。静态页免业务读取，有站内链接时接站内导航 | 信息和链接可核实，图文在窄屏可读，纯静态内容无额外交互 | 文章模式用 `article-content-after`，纯静态主体免内部槽 | 无业务钩子 | 渲染静态内容或等待文章，切换对象时撤下旧内容，卸载清理链接及媒体 |
| 联系我们 | 选做，基本联系方式可由页脚提供 | 例如 `/article/contact-us` 或装修配置的路径 | 共享页头页脚、联系信息。按需增加表单、客服入口 | 电话、邮箱、外部客服免业务读取。文章模式用 `sdk.navigation.segment('/article')`、`sdk.article.detail`。留言用 `sdk.guestMessage.submit`，有附件用 `sdk.guestMessage.image` | 核对联系目标，表单启用时覆盖必填、主动提交、防重复、成功与失败，上传时验证文件限制 | 静态联系区和独立表单无统一必留槽，文章模式用 `article-content-after` | 无统一业务钩子，留言和上传由用户提交触发 | 初始化联系方式和可选表单，提交中锁定，卸载中止可取消的请求并停止界面回写 |
| FAQ | 选做 | 按装修配置，例如 `/faq` 或文章入口 | 共享页头页脚、FAQ 主体或文章正文。可用 `classic-faq` | 静态问答免业务读取，站内答案链接接站内导航。文章模式用 `sdk.navigation.segment('/article')`、`sdk.article.detail` | 问答对应，折叠式支持键盘并同步 `aria-expanded` | 独立 FAQ 免内部槽，文章模式用 `article-content-after` | 无业务钩子 | 初始化问答及展开状态，修改时校正展开项和焦点，卸载清理交互及文章读取 |
| 活动落地页 | 选做 | 按装修配置，例如 `/campaign/{slug}` | 共享页头页脚、活动说明和有效行动入口。带商品时增加商品区块 | 静态展示免业务读取，站内入口接站内导航。动态活动按场景用 `sdk.discount.activity`、`sdk.discount.productActivities` 或 `sdk.discount.pageActivities`。商品用商品列表读取，快捷加购用 `sdk.cart.add`，缺 SKU 时先查 `sdk.product.detail` | 核对活动规则和目标，处理失效、不匹配及读取失败。快捷加购须校验规格、库存和数量 | 静态活动免内部槽。真实商品组留 `catalog-section-after` 或约定唯一槽 | 静态无业务钩子。动态币价响应 `currency:changed`，需要监听页面活动变化时用 `sdk.discount.onPageActivitiesChange` | 初始化活动和商品来源，输入变化时撤下旧结果，卸载清理查询、活动订阅及价格绑定 |
| 弃单恢复 | 选做 | `/checkout` 加系统生成的 `recoveryOrderNo` 和 `recoveryKey` | 共享页头页脚、支持恢复的结账主体，以及失效和待支付状态区 | `checkout.load`、就绪态用带 `recovery` 的 `checkout.createSession`，待支付用 `checkout.recovery.continue` | 处理有效、过期、失效与待支付，按原单上下文重新报价或继续原单支付 | 就绪态留两个结账主体槽，单纯状态提示免内部槽 | 按恢复状态更新，支付事件由支付结果页分发。普通购物车事件无需替换恢复订单数据 | 核对配对参数，仅在就绪时建立恢复会话，卸载清理请求、报价和会话，凭据不写入装修配置 |
| 代客结账 | 选做 | 后台生成的专用链接。支持该模式的 V2 装修可进入 `/checkout?checkoutLink=1`，也可能由独立收银台承载 | V2 装修需要声明 `x-assisted-checkout` 的结账主体及原单摘要、配送和支付区域。独立收银台由平台承载 | `checkout.load`、`checkout.createAssistedSession` 的 `calculate` 和 `submit`。已有支付继续及状态刷新按代客会话契约 | 保留原单商品、地址及优惠。配送变化后重新选择有效支付方式。处理就绪、待支付、处理中、已支付及已关闭 | V2 就绪态留两个结账主体槽，独立收银台的装修槽不适用 | 按代客会话状态更新，通用插件钩子以实际宿主支持为准 | 初始等待授权快照，输入变化废弃旧报价，卸载释放会话、轮询和监听，链接凭据由宿主管理 |

`@header` 与 `@footer` 是共享组件内部配置。从引用它们的访客页面验收导航、政策入口和挂载位置。

<a id="component-checklist"></a>

## 逐组件验收

### 适用于每个组件

1. 新组件交付一个标准 JSON，按实际用途填写 `category`、页面主体的 `pageType` 及已承担的 `functions`，两处 SDK 版本声明均为 2.26.0。给需要维护的素材、文案和业务配置声明可编辑字段，实际验证修改、清空和恢复默认值。**配置面要相对完善**：按功能覆盖内容与数据、布局、外观、交互、业务开关与文案六类（展示类建议 ≥ 6 项、页面主体或复杂区块 ≥ 10 项），不能只有标题 / 描述 / 数量这类基础文字项；控件类型正确、默认值三处一致、每项都生效。见[配置面板要相对完善](component-editor.md)。页面主体和可独立复用的区块分别交付。 [交付格式与检查](component-basics.md) · [工作台参数约束](component-editor.md)
2. 业务调用使用宿主提供的公开 SDK。CSS、DOM 与事件限定在实例范围，遵守 CSP。等待首屏异步数据并提供三档 `loadingBox`。请求、动画、监听与计时器随实例销毁；切换参数时旧响应不得覆盖新选择。素材为空、网络失败时保留可用的界面和操作反馈。受管图片按实际展示尺寸给 URL 设置 `width`，图片清空时撤下旧资源。 [加载与交互约束](component-basics.md#content-and-pending-states) · [图片规格](component-basics.md#image-width-contract)
3. 站内跳转用 SDK，商品和专辑使用 `routeName`，文章和博客使用 `slug`。显示金额须核对来源、单位和币种。按所承担的全部业务留稳定插槽，空槽不占布局，同名槽每页唯一；纯展示按豁免执行。试稿使用隔离数据，上线验收用目标店实际组合。 [导航约束](component-navigation.md) · [金额与插槽](component-shared.md)
4. 三档布局与动效：手机端（`width < 768px`）商品 / 专辑卡片网格一排 2 个（`repeat(2, minmax(0, 1fr))`），标题 2 行截断、次要信息收敛、触控目标 ≥ 40px、无横向溢出；列数参数（2 / 3 / 4，桌面默认 3 列）每一档都有对应 CSS 规则，**桌面端必须命中 3 列定义，不能因只写了 2 列 / 4 列而退化成单列、让 4:5 图片占满整行**；组件带克制的过渡动画（hover 抬升 / 图片微缩放 / 按下、展开收起、弹层进出场），只用内联 CSS、无 `transition: all`、尊重 `prefers-reduced-motion`。见[手机端适配与网格列数](component-basics.md#mobile-grid) · [动画与操作反馈](component-basics.md#animation)

5. 图片素材：按「参考链接直接复用 → 公开图库检索 → 生图兜底」顺序取得默认图片；默认图为可公开访问的 HTTPS 地址（非本机路径 / `blob:` / `data:` / 过期签名地址），字段保留为可编辑图片参数，受管位图带 `width` 档位、外链保留原址，声明宽高或比例并能处理加载失败，来源已在交付说明记录（见[图片素材获取顺序](component-basics.md#image-sourcing)）。

6. 色彩与遮罩：不把同一个颜色蒙版 / 去色滤镜套到全套组件；商品图、专辑封面、评价图等内容图片保持原色；遮罩只用于图片上文字的局部渐变遮罩、模态背景、hover 或装饰层，遮罩处文字对比达标（正文 ≥ 4.5:1、大字 / 按钮 ≥ 3:1）；风格化灰度或双色只在需要的组件使用、有可关 / 可调浓度参数并默认保持原色（见[色彩蒙版与图片本色](component-basics.md#color-overlay)）。

「必做」按组件承担的角色验收。同类页头、页脚、全部商品页、商品详情、结账和支付结果各选一个可用版本。经典商品列表用作搜索时为选做。单商品站可由首页直达商品详情。采用文章模板承载政策时，文章内容为必做。专辑作为主要购物入口时，专辑列表和专辑商品页也纳入该店必做。

<a id="five-component-requirements"></a>

### 五项约束的适用规则

- 五列按组件实际承担的功能验收。标注「有」「启用」「绑定时」的要求在对应功能启用后适用。静态内容可以免业务 SDK、内部槽和业务钩子，页面跳转和参数更新仍按通用规则。
- 「必实现钩子」记录需要订阅的 SDK 事件、调用方与接收方的职责，以及对外分发的插件通知。SDK 事件用 `sdk.events.on`。DOM 按钮、键盘和媒体监听按交互与生命周期验收。支付结果的主动订阅只在组件自身有对应业务行为时注册。
- 「必实现生命周期」每行继承初始化和销毁约束。初始化使用 `context.root`、`context.params`、`context.signal` 并等待首屏关键数据。有副作用时用 `context.onCleanup` 释放资源。工作台支持局部更新时用同步 `context.onParamsChange`，共用同一初始化和更新逻辑，不能接管时按宿主约定回退。 [参数更新契约](component-editor.md)
- 这些要求适用于新制或改造交付。复用已发布版本时，以目标版本实测为准；若缺少交付所需的能力，在验收记录标明缺项。

| 表内简称 | 具体约束 |
| --- | --- |
| 站内导航 | 原生站内链接用 `sdk.navigation.bindLink`，程序动作使用 `sdk.navigation.navigate`，菜单读取与链接跳转分别处理。 [导航契约](component-navigation.md) |
| 商品列表读取 | 常规列表用 `sdk.product.page`，需要返回可选标签时用 `sdk.product.listPage`，同一查询选其一。仅显示所选专辑商品时可用 `sdk.collection.detail`。 [商品与专辑列表](component-catalog.md#catalog-lists) |
| 商品详情读取 | 路由型详情用 `sdk.navigation.segment('/products')` 解析 `routeName`，再用 `sdk.product.detail({routeName}, {signal})` 取商品。配置型区块用已选商品标识。 [商品详情签名](component-catalog.md#product-detail-sdk-signatures) |
| 动态价格能力 | 用 `sdk.currency.getCurrent`、`sdk.currency.convertMinorUnits`、`sdk.currency.formatMoney`，或由 `sdk.currency.bindPrice` 管理换算、订阅和销毁。购物车及订单快照金额只按返回币种格式化。 [价格和币种](component-shared.md#storefront-price-contract) |
| 详情槽 | 价格后 `product-detail-price-after`。有购买操作组时加 `product-detail-actions-after`，有规格区域时加 `product-detail-variants-after`。 [插槽位置](component-shared.md#component-plugin-slots) |
| 结账接口组 | 公共适配层 `checkout.load`、`checkout.createSession` 委托宿主 `sdk.checkout.createSession`，会话提供 `calculate`、`submit`、`refreshPending`；直接接入用 `sdk.checkout.snapshot`、`sdk.country.list`、`sdk.shipping.methods`、`sdk.payment.methods`、`sdk.checkout.createSession` / `createAssistedSession`（`calculate` → `submit`，卸载 `dispose`）、`sdk.checkout.paymentTarget`；结果未知且已有订单号时用 `sdk.checkout.refreshPending` / `session.refreshPending`，禁止在外层再调 `sdk.order.createV2` 自写创单。 [结账契约](component-payment.md#checkout-flow) |

### 导航、内容与信任

| 组件与标识 | 实现要求 | 必接SDK接口 | 必实现交互 | 必实现插槽 | 必实现钩子 | 必实现生命周期 |
| --- | --- | --- | --- | --- | --- | --- |
| 默认页头 `v2-default-header` | 必做 | 站内导航；绑定菜单接 `sdk.navigationData.get`；有角标接 `sdk.cart.get` 或 `sdk.cart.snapshot`；有抽屉叠加抽屉契约；品牌可用 `sdk.shop.info` | 品牌回首页、主导航、购物车入口和窄屏菜单；**提供电脑端 / 手机端 Logo 大小参数**并在两个断点分别生效。建议绑商店菜单，也可手填链接。采用共享页头宿主锚点 | `data-storefront-header`，宿主放 header-after；有抽屉叠加抽屉槽 | 有角标订阅 `cart:changed`；有抽屉加 `cart:open`；有账户状态订阅 `auth:changed` 和 `auth:expired`；币种控件订阅 `currency:changed` | 初始化品牌和导航，读取已启用业务；菜单变更废弃旧请求；卸载关闭浮层、解绑链接和订阅 |
| 经典页头 `classic-header` | 必做 | 站内导航；绑定菜单接 `sdk.navigationData.get`；角标、抽屉和币种按启用能力接入；品牌可用 `sdk.shop.info` | 按实际配置核对商店菜单或手填链接、多级菜单和键盘关闭；**电脑端 / 手机端 Logo 大小参数**分别生效。启用搜索、账户或币种时分别验收 | `data-storefront-header`，宿主放 header-after；有抽屉叠加抽屉槽 | 有角标订阅 `cart:changed`；抽屉、会话、币种沿各自契约 | 挂载主导航及移动入口；切换来源刷新菜单；卸载解绑悬停、键盘、文档监听及业务订阅 |
| 默认页脚 `v2-default-footer` | 必做 | 站内导航；绑定菜单接 `sdk.navigationData.get`；嵌入订阅接 `sdk.newsletter.subscribe`；品牌可用 `sdk.shop.info` | 联系方式和政策入口可用；检查栏目与社交图标的可访问名称；**电脑端 / 手机端 Logo 大小参数**分别生效；社媒入口**内置内联 SVG 图标**（24×24 `currentColor`，非 PNG / 图标字体 / 外链），且**只提供海外主流平台**。建议绑商店菜单，也可手填。嵌入订阅时检查订阅槽 | `data-storefront-footer`，宿主放 footer-before；有订阅加 `subscription-form-after` | 无独立业务钩子；嵌入订阅沿表单提交契约 | 挂载栏目和联系方式；菜单切换取消旧读取；卸载解绑链接、取消未完成读取和界面更新 |
| 经典页脚 `classic-footer` | 必做 | 站内导航；绑定菜单接 `sdk.navigationData.get`；嵌入订阅接 `sdk.newsletter.subscribe`；品牌可用 `sdk.shop.info` | 按实际配置核对菜单或手填链接、栏目层级与政策链接；**电脑端 / 手机端 Logo 大小参数**与社媒**内置内联 SVG 图标**按契约生效；主元素提供共享页脚锚点 | `data-storefront-footer`，宿主放 footer-before；有订阅加 `subscription-form-after` | 无独立业务钩子 | 渲染已配置层级；改菜单来源或链接时重建绑定；卸载取消旧菜单读取及链接绑定 |
| 默认通知 `v2-default-notice` | 选做 | 有站内链接时接站内导航 | 文案、显示开关及有效链接按配置生效，空内容不留无用区域 | 免内部槽 | 无业务钩子 | 根据显隐和内容初始化；改配置时替换内容及链接；卸载解绑 |
| 经典顶部通知 `classic-top-banner` | 选做 | 有站内链接时接站内导航 | 公告有效，启用关闭或切换时按钮可聚焦且状态明显 | 免内部槽 | 无业务钩子 | 初始化公告及关闭状态；多条公告切换时只保留当前计时器；卸载取消监听及计时器 |
| 滚动字幕 `classic-marquee` | 选做 | 有站内链接时接站内导航 | 文案在窄屏仍可读，动画尊重减少动态效果偏好，销毁时释放动画 | 免内部槽 | 无业务钩子 | 挂载字幕及动态偏好监听；文案和速度改变时更新；卸载取消动画和监听 |
| 默认主图 `v2-default-hero` | 选做 | 有站内按钮时接站内导航 | 图片比例、移动端裁切、替代文本与有效按钮；**配置必须同时有电脑端图片与手机端图片两个选择，只填电脑端时手机端按手机端比例裁切电脑端图片显示**；文字压图时用可调浓度的局部渐变遮罩，不给整图套同色彩罩、不改变图片本身颜色。切换或清空媒体时正确更新 | 免内部槽 | 无业务钩子 | 先展示配置的首图；换素材时清除旧图和迟到结果；卸载释放轮播、媒体监听及导航绑定 |
| 轮播图 `classic-carousel` | 选做 | 有站内链接时接站内导航 | 每张图和链接与配置对应并保持原色（文字压图处用局部渐变遮罩），支持键盘切换，清理自动播放计时器 | 免内部槽 | 无业务钩子 | 初始化当前图和计时器；配置更新后校正索引；卸载清除计时器、手势和按钮监听 |
| 视频 `classic-video` | 选做 | 有站内链接时接站内导航 | 播放控件、封面与失败占位可用。仅在启用时尝试静音自动播放 | 免内部槽 | 无业务钩子 | 挂载封面及播放器；源变更时释放旧播放源；卸载暂停播放并清理媒体监听 |
| 画廊 `classic-gallery` | 选做 | 有站内链接时接站内导航 | 图片顺序、比例和替代文本正确；启用放大时核对关闭和焦点恢复 | 免内部槽 | 无业务钩子 | 加载图片；更新素材时关闭失效预览；卸载释放放大层、监听及焦点管理 |
| 滑动画廊 `classic-gallery-slider` | 选做 | 有站内链接时接站内导航 | 触屏与键盘可浏览，空图或单图时无无效切换，清理计时器 | 免内部槽 | 无业务钩子 | 初始化可见项；增减图片时修正索引；卸载清理手势、观察器及计时器 |
| 单排图片 `classic-single-row-images` | 选做 | 有站内链接时接站内导航 | 保持图片顺序、比例与链接对应，窄屏无横向溢出 | 免内部槽 | 无业务钩子 | 按配置挂载图片行；换图撤下失效资源；卸载取消链接绑定及媒体回调 |
| 网格盒子 `classic-grid-box` | 选做 | 有站内链接时接站内导航 | 图片与视频的各自控件可用，移动端重排后不遮挡内容和操作；手机端（`width < 768px`）至少 2 列，不塌成单列；单元交互有克制的过渡动画 | 免内部槽 | 无业务钩子 | 挂载图片或视频单元；布局或类型变更时释放替换单元；卸载停止媒体并解绑 |
| 链接卡片 `classic-link-card-list` | 选做 | 站内卡片接站内导航；纯外链无需业务 SDK | 每张卡片提供明确标题，链接可键盘操作，无目标时只展示内容 | 免内部槽 | 无业务钩子 | 挂载卡片，改配置时解绑旧链接，再绑定有效目标；卸载释放绑定 |
| 卡片内容列表 `classic-content-list` | 选做 | 有站内链接时接站内导航 | 卡片顺序、图文和选配目标一致，缺图、缺目标时可读 | 免内部槽 | 无业务钩子 | 挂载有效卡片；改条目时更新顺序及媒体；卸载解绑旧链接和监听 |
| 图文列表 `classic-image-text-list` | 选做 | 有站内链接时接站内导航 | 标题、图片与正文对应，窄屏阅读顺序和可选链接正确 | 免内部槽 | 无业务钩子 | 挂载正文和图片；配置变化按当前顺序重绘；卸载释放媒体监听和链接绑定 |
| 文本模块 `v2-default-text` | 选做 | 有站内链接时接站内导航 | 修改结构化文案能更新布局，富文本按受控净化规则处理 | 免内部槽 | 无业务钩子 | 渲染并净化配置内容；改文案时更新范围内 DOM；卸载解绑内容链接 |
| 信任徽标 `classic-slogan` | 选做 | 有站内链接时接站内导航 | 图标、标题和说明按配置展示。认证、承诺和支付标识与店铺实际信息对应 | 免内部槽 | 无业务钩子 | 挂载徽标及文案；更换或清空图标时移除旧素材；卸载解绑链接 |
| FAQ `classic-faq` | 选做 | 答案内有站内链接时接站内导航 | 问答标题与内容对应；折叠按钮支持键盘，`aria-expanded` 与显示状态一致 | 免内部槽 | 无业务钩子 | 挂载有效问答；更新列表时修正展开项和焦点；卸载解绑问答操作 |
| 经典合作伙伴 `classic-partner-list-new-a` | 选做 | 有站内链接时接站内导航；外链无需业务 SDK | Logo、显示名称及授权链接对应，滑动模式可操作，链接有可访问名称；Logo 默认保持原色，统一灰度为可选风格开关且 hover / focus 恢复彩色 | 免内部槽 | 无业务钩子 | 挂载合作伙伴；布局变化时重设滑动状态；卸载清理手势、动画及链接 |
| 默认合作伙伴 `v2-default-partners` | 选做 | 有站内链接时接站内导航；外链无需业务 SDK | 核对配置顺序、空素材状态和图片替代文本；有外链时校验目标 | 免内部槽 | 无业务钩子 | 挂载有效伙伴；更新和清空素材即时生效；卸载释放链接和媒体回调 |
| 悬浮客服 `classic-float-contact` | 选做 | 站内客服目标接站内导航；tel、mailto 和外部渠道无需业务 SDK | 各客服渠道访问目标正确，手机上不挡购买或结账主操作 | 免内部槽 | 无统一业务钩子；已接入客服插件时按其公开契约 | 挂载通道和开关；目标变更及时解绑；卸载关闭浮层并释放监听 |
| 转化漏斗 `classic-conversion-funnel` | 选做 | 配置展示无需业务 SDK | 各层顺序、标签和值随配置更新，演示或手填内容明确其来源 | 免内部槽 | 无业务钩子 | 初始化配置层级；值变化更新图形和文本；卸载释放动画和尺寸观察器（如有） |
| 空白积木 `classic-spacer` | 选做 | 无需 SDK | 仅提供配置的间距，窄屏高度正确且没有可聚焦元素 | 免内部槽 | 无业务钩子 | 初始化间距；配置更新时调整实例尺寸；无副作用时无需专门销毁函数 |
| 自定义代码 `classic-custom-code` | 选做 | 按实际业务接相应公开 SDK；纯展示无业务读取 | 在工作台沙箱核对字段、DOM 隔离、CSP 和销毁；承担业务时叠加对应组件约束 | 按实际业务对应；纯展示免内部槽 | 按实际业务选用已登记事件或钩子 | 按实例挂载并响应配置；注销自行建立的监听、请求、计时器和第三方对象 |
| 默认邮件订阅 `v2-default-subscribe` | 选做 | `sdk.newsletter.subscribe`；有站内政策链接接站内导航 | 主动提交、邮箱校验、适用的同意控制、重复提交及失败反馈。保留订阅槽 | `subscription-form-after` | 无业务钩子；由用户提交触发业务 | 初始化表单；提交中锁定并按结果恢复；卸载取消可取消的请求及界面更新 |
| 经典邮件订阅 `classic-newsletter` | 选做 | `sdk.newsletter.subscribe`；使用邮件模板时传实际配置的模板标识 | 同样验收订阅槽与提交状态，选择邮件模板时核对实际绑定 | `subscription-form-after` | 无业务钩子；由用户提交触发业务 | 挂载表单；模板变更使用当前选择；卸载取消请求、清理提交锁和监听 |
| 默认文章模块 `v2-default-articles` | 选做 | 配置型卡片只接站内导航；实时文章列表用 `sdk.article.page`，按 slug 读取单篇卡片用 `sdk.article.detail` | 正确显示文章卡片和可用 slug，处理空列表、缺封面与布局变化 | 普通卡片组免内部槽；担任列表页主体时用 `editorial-list-after` | 无业务钩子 | 挂载当前文章组；配置或分页变更时撤下旧结果；卸载取消读取及卡片绑定 |
| 文章内容 `classic-article-content` | 必做 | `sdk.navigation.segment`、`sdk.article.detail`；正文站内链接接站内导航 | 当前文章 slug 与正文对应，富文本净化、缺失和错误提示，正文后留扩展位。复用为政策正文时逐条验证页脚入口 | `article-content-after` | 无业务钩子 | 初始化当前 slug 并等待正文；替换对象时取消旧读取；卸载解绑正文链接 |
| 博客内容 `classic-blog-content` | 选做 | `sdk.navigation.segment`、`sdk.blog.detail`；正文站内链接接站内导航 | 按博客 slug 加载并净化正文，处理空作者、封面、日期及错误，正文后留博客扩展位 | `blog-content-after` | 无业务钩子 | 按当前 slug 读取；切换时撤下旧正文并保留槽外壳；卸载取消读取与绑定 |

### 商品、专辑与评价

| 组件与标识 | 实现要求 | 必接SDK接口 | 必实现交互 | 必实现插槽 | 必实现钩子 | 必实现生命周期 |
| --- | --- | --- | --- | --- | --- | --- |
| 商品卡片列表 `classic-product-card-list` | 选做 | 商品列表读取；站内导航；显示动态币价接价格能力；快捷加购时接 `sdk.product.detail`（缺 SKU 时）、`sdk.cart.add` | 真实商品、正确路由、金额和空态；快速加购仅使用有效 SKU，整组卡片后留槽；手机端一排 2 个（横滑每屏约 2 张）、标题最多 2 行；卡片 hover 抬升 / 按下 / 图片微缩放有克制过渡 | 有真实商品组留 `catalog-section-after` 或约定唯一槽；单卡免槽 | 依赖当前币种时订阅 `currency:changed`；按需在加购成功后 `sdk.cart.open` | 初始化来源及卡片；换来源时重载；卸载取消读取和加购后界面更新 |
| 经典商品列表页 `classic-product-list-page` | 必做 | 商品列表读取；搜索使用 keyword；站内导航；动态币价接价格能力 | 按所在页面区分全部商品和关键词搜索，分页与筛选正确，结果区后留槽；手机端一排 2 个、标题 2 行截断、无横向溢出；有列数选项时桌面默认 3 列必须有规则命中（不能退化成单列） | `catalog-results-after` | 动态币价订阅 `currency:changed` | 按页面和关键词加载；筛选、排序重置分页并废弃旧响应；卸载清理分页与筛选监听 |
| 默认全部商品页 `v2-default-product-list` | 必做 | 商品列表读取；有标签选择用 `sdk.product.listPage`；站内导航及动态价格能力 | 真实商品、商品路由、筛选和排序刷新；切换条件回到第一页，旧响应不能覆盖；手机端一排 2 个；列数 2 / 3 / 4 全部有对应规则（桌面默认 3 列不退化成单列） | `catalog-results-after` | 动态币价订阅 `currency:changed` | 初始化可见商品及筛选；输入变化取消旧查询；卸载清除防抖、订阅和请求 |
| 经典商品轮播 `classic-product-carousel` | 选做 | 商品列表读取；专辑来源用 `sdk.collection.detail`；站内导航；动态币价接价格能力 | 数据来自所选范围，切换可用，正确处理空态、商品链接和价格，整组后留槽 | 有真实商品组留 `catalog-section-after` 或约定唯一槽 | 动态币价订阅 `currency:changed` | 按来源读取；数据变化重置有效位置；卸载取消读取、轮播及价格订阅 |
| 默认商品轮播 `v2-default-product-carousel` | 选做 | `sdk.product.page` 或 `sdk.collection.detail`；站内导航和动态价格能力；快捷加购接 `sdk.product.detail`、`sdk.cart.add`，联动抽屉用 `sdk.cart.open` | 核对店铺或专辑数据范围、切换和商品详情入口，整组后留槽 | 有真实商品组留 `catalog-section-after` 或约定唯一槽 | 动态币价订阅 `currency:changed`；加购成功才通知抽屉 | 初始化并等待实际商品；换数据源取消旧读取；卸载释放计时器、监听和价格绑定 |
| 商品选项卡 `classic-product-tabs` | 选做 | 各页签使用商品列表读取或 `sdk.collection.detail`；站内导航；动态币价接价格能力 | 选中页签与实际商品组对应；切换异步数据时清除旧内容，键盘可操作；手机端面板一排 2 个；页签切换与卡片有克制的过渡动画 | 整组真实商品后留 `catalog-section-after` 或约定唯一槽 | 动态币价订阅 `currency:changed` | 加载默认页签；切换时清除上一组内容并废弃响应；卸载清理标签和查询 |
| 单个商品 `classic-single-product` | 选做 | `sdk.product.detail`、动态价格能力；有购买接 `sdk.cart.add`；站内导航 | 按配置加载真实商品，链接、价格和可选 SKU 对应；启用加购时检查库存、数量和错误 | 独立单商品区块免内部槽；承担详情主体时用详情槽 | 动态币价订阅 `currency:changed`；加购成功后按需打开抽屉 | 读取配置的商品；切换商品重置 SKU；卸载清理请求、规格操作和价格绑定 |
| 专辑卡片 `classic-collection-card-list` | 选做 | 动态专辑用 `sdk.collection.list`；站内导航 | 用专辑路由打开正确详情，缺图与空列表有回退，有真实列表时整组后留槽；**不显示专辑商品数量**（不渲染 `productCount`）；接口返回 `subtitle` 时展示副标题（空值不渲染）；手机端一排 2 个、标题最多 2 行；卡片 hover / 按下有克制过渡 | 有真实列表留 `catalog-section-after` 或约定唯一槽 | 无业务钩子 | 按已选范围挂载卡片；变更来源时忽略旧响应；卸载解绑卡片和读取 |
| 专辑列表页 `classic-collection-list-page` | 选做 | `sdk.collection.list`、站内导航 | 展示本店专辑，处理空态、无封面及失败，结果区后留槽；**不显示专辑内商品数量**；接口返回 `subtitle` 时展示副标题（空值不渲染）；手机端一排 2 个；列数选项桌面默认 3 列有对应规则，不退化成单列 | `catalog-results-after` | 无业务钩子 | 首次读取店铺专辑；重试只更新当前结果区；卸载取消读取和链接绑定 |
| 默认专辑模块 `v2-default-collections` | 选做 | `sdk.collection.list`、站内导航 | 可按实际配置显示专辑和卡片，检查图片、链接及整组扩展位；**不显示专辑商品数量**；接口返回 `subtitle` 时展示副标题（空值不渲染）；手机端一排 2 个、标题最多 2 行 | 有真实列表留 `catalog-section-after` 或约定唯一槽 | 无业务钩子 | 初次加载专辑；配置变化按当前选择更新；卸载取消读取和链接绑定 |
| 3D 专辑轮播 `v2-collection-orbit` | 选做 | `sdk.collection.detail`、站内导航；显示动态币价接价格能力 | 卡片取自所选专辑，商品图片、价格和详情链接对应。触屏和键盘可浏览，动画可降级 | 有真实商品组留 `catalog-section-after` 或约定唯一槽 | 动态币价订阅 `currency:changed` | 等待当前专辑商品；换专辑重置轮播位置；卸载释放拖动、动画和价格绑定 |
| 专辑商品页 `v2-collection-products-press` | 选做 | `sdk.navigation.segment`、`sdk.collection.detail`、站内导航；动态币价接价格能力 | 绑定实际专辑路由、核对同专辑分页、空专辑和失败；专辑返回 `subtitle` 时展示副标题（空值不渲染）；存在按压交互时验证触屏入口，结果区后留槽；手机端一排 2 个；按压 / hover 过渡克制且尊重减少动态 | `catalog-results-after` | 动态币价订阅 `currency:changed` | 读取当前专辑；翻页只更新同专辑；卸载取消请求、观察器和按压交互 |
| 经典商品详情 `classic-product-detail` | 必做 | 商品详情读取、动态价格能力、`sdk.cart.add`；承载立即购买或抽屉时用对应导航或 `sdk.cart.open` | 按实际商品切换 SKU、图片、价格和库存，检查非法规格、数量上限与购买槽 | 详情槽 | 动态币价订阅 `currency:changed`；加购成功才触发后续购买导航或抽屉 | 等待当前商品及价格；规格切换同步图片、库存及金额；卸载取消请求、购买界面回写和订阅 |
| 商品详情 New A `classic-product-detail-new-a` | 必做 | 商品详情读取、动态价格能力、`sdk.cart.add`；启用评分摘要用 `sdk.review.summary` | 图片网格、规格和可用浮动加购同步当前 SKU；页面滚动后仍购买当前所选规格 | 详情槽 | 动态币价订阅 `currency:changed` | 初始化规格和图库；规格变化同步浮动操作；卸载释放观察器、监听及评分读取 |
| 商品详情 New B `classic-product-detail-new-b` | 必做 | 商品详情读取、动态价格能力、`sdk.cart.add`；询问用 `sdk.guestMessage.submit`，有上传用 `sdk.guestMessage.image`（客户评价列表由独立客户评价组件承担，不在详情内渲染） | 放大、规格和分享使用当前商品；开启询问或上传时核对实际提交与反馈，购买按商品详情契约 | 详情槽 | 动态币价订阅 `currency:changed`；询问和上传只由用户提交触发 | 初始化图库及规格；选中项变化同步购买区；卸载取消询问和上传，关闭弹层 |
| 默认商品详情 `v2-default-product-detail` | 必做 | 商品详情读取、动态价格能力、`sdk.cart.add`；启用抽屉用 `sdk.cart.open`，启用立即购买用站内导航 | 真实商品、变体和购买动作完整，价格、规格、购买组插槽按实际区域保留 | 详情槽 | 动态币价订阅 `currency:changed`；购买后续动作等待加购成功 | 等待首屏商品、SKU 和价格；切换规格时保留插槽；卸载取消读取、价格绑定及观察器 |
| 默认商品评价 `v2-default-product-reviews` | 选做 | `sdk.review.summary`、`sdk.review.page`；当前商品 ID 未由宿主或所在业务区提供时，用商品详情读取解析 | 评分与评论读取当前商品的真实数据，覆盖空评价、分页和错误，评价图可操作；**随商品详情同步制作**：有评价显示真实评价，空评价显示内置虚拟评价（不标 Verified）；电脑端 4 列最多 4 条、手机端 1 列最多 4 条；必带 View all reviews 按钮（弹窗模式含关闭按钮 / Esc / 遮罩 / 焦点归还，平铺模式含 Collapse reviews 收起按钮），全部评价含图片与星级 | 免内部槽，可选 `product-reviews-after` | 无业务钩子 | 等首批评价；切商品重置分页；卸载取消查询并关闭图片预览 |

### 购物、账户与系统状态

| 组件与标识 | 实现要求 | 必接SDK接口 | 必实现交互 | 必实现插槽 | 必实现钩子 | 必实现生命周期 |
| --- | --- | --- | --- | --- | --- | --- |
| 默认购物车 `v2-default-cart` | 必做 | `sdk.cart.snapshot`、`sdk.cart.update`、`sdk.cart.remove`、`sdk.currency.formatMoney`、站内导航；勾选接 `sdk.cart.selection`；优惠码试算接 `sdk.discount.apply` | 数量、删除、空车、不可售和有效结账入口，列表与摘要槽稳定；**改数量后行金额（`unitPriceCents × quantity`）与小计同步更新**（成功后重新读取快照重绘，不沿用旧金额）；启用勾选、赠品或优惠时验收其数据契约 | `cart-items-after`、`cart-summary-after` | 订阅 `cart:changed`；购物车页面不订阅 `cart:open` | 首屏读取快照；成功操作后刷新并保留槽；卸载解绑快照订阅、取消读取和行操作回写 |
| 分步结账 `classic-checkout` | 必做 | 结账接口组；新制返回购物车和继续购物用 `sdk.navigation.requestExit` | 支持切步、回退、校验与保留必要输入，报价变化后重新确认；支付和摘要槽各保留一处 | `checkout-summary-after`、`checkout-payment-after`；启用邮包险加主动挂载点 | 普通购物车模式响应 `cart:changed`、`currency:changed`、`auth:changed`，失效旧报价；结账主体发起离开请求，挽留插件注册离开钩子 | 读取有效商品和结账选项；切步保留输入及槽，状态变化刷新会话；卸载释放会话、防抖、支付弹层和监听 |
| 单页结账 `classic-checkout-one` | 必做 | 结账接口组；新制返回购物车和继续购物用 `sdk.navigation.requestExit` | 所有必填项与费用可确认，核对多次提交、渠道错误、跳转或弹窗与摘要、支付槽 | `checkout-summary-after`、`checkout-payment-after`；启用邮包险加主动挂载点 | 普通购物车模式响应 `cart:changed`、`currency:changed`、`auth:changed`，失效旧报价；挽留处理由启用的插件注册 | 初始化表单和报价；当前报价有效才提交；卸载清理会话、请求、支付弹层及消息监听 |
| 基础支付结果 `payment-result` | 必做 | 新制或改造接 `sdk.paymentResult.watch`（单次读取用 `sdk.paymentResult.read`）；未改造版本可用 `sdk.order.paymentResult`；展示金额用订单币种格式化 | 默认装修引用时检查实际已发布正文和支付回跳，覆盖成功、失败、待确认与查询异常 | `payment-result-status-after` | 改造后通过 watch / read 分发 `payment.succeeded`、`payment.failed`；局部行为按需订阅 | 初始立即查单；待确认串行轮询，隐藏暂停，终态或超时停止；卸载清除轮询及订阅 |
| 默认支付结果 `v2-default-payment-result` | 必做 | 新制或改造接 `sdk.paymentResult.watch`（单次读取用 `sdk.paymentResult.read`）；既有旧版本可用 `sdk.order.paymentResult`；展示金额用订单币种格式化 | 确认实际页面已选择该组件时再验收。按业务订单号核实支付状态，终态停止轮询，保留结果插槽 | `payment-result-status-after` | 通过 watch / read 分发已确认的 `payment.succeeded`、`payment.failed`；局部行为按需用 `sdk.paymentResult.onPaymentSuccess` 和 `sdk.paymentResult.onPaymentFailure` | 首查和手动刷新共用请求锁；待确认可轮询；终态、超时或卸载清理计时器，页面重新可见按剩余时限查单 |
| 默认登录注册 `v2-default-login` | 选做 | `sdk.auth.sendCode`、`sdk.auth.verifyCode`、站内导航；独立注册接 `sdk.auth.register` | 用户主动请求验证码、倒计时、错误重试、成功后安全返回当前店铺 | 免内部槽 | 需要随会话变化刷新时订阅 `auth:changed` | 初始化表单和会话状态；验证码请求中锁定；卸载取消请求与冷却计时器 |
| 经典账户中心 `classic-account` | 选做 | `sdk.auth.me`、`sdk.order.list`、`sdk.auth.logout`、站内导航；有个人资料用 `sdk.customer.profile`；「我的评价」入口（选做）用 `sdk.review.v2.orders({orderIds})` 读待评价数 | 按登录态显示授权数据，支持进入订单详情和退出；会话失效时清除旧内容；「我的评价」入口用真实计数跳订单详情，接口不回历史内容时不伪造列表，可用参数关闭 | 免内部槽，可选 `account-overview-after` | 订阅 `auth:changed`、`auth:expired` | 核验会话后加载授权信息；身份变化清理旧数据；卸载取消读取和订阅 |
| 默认我的订单 `v2-default-account` | 选做 | `sdk.auth.me`、`sdk.order.list`、`sdk.auth.logout`、站内导航 | 分页、空订单、详情导航和退出，切换会话不得保留前一账户订单 | 免内部槽，可选 `account-overview-after` | 订阅 `auth:changed`、`auth:expired` | 认证后读取分页；切换会话重置订单及页码；卸载取消请求和订阅 |
| 经典订单详情 `classic-order-detail` | 选做 | `sdk.navigation.segment`、`sdk.order.detail`；独立物流接 `sdk.order.shipment`；订单金额按快照币种格式化；评价接 `sdk.review.v2.order` / `submit` / `uploadPhoto` / `remove` | 用订单 ID 查询授权订单，展示快照金额与适用的物流，摘要后留扩展位；已送达订单显示评价入口，支持星级、文字与最多 5 图，已评价行可改（同 `itemKey` 覆盖，未改图片不传 `uploadIds`），有 `reviewId` 时通过 `sdk.review.v2.remove({reviewId})` 删除并重新读取 | `order-detail-summary-after` | 订阅 `auth:changed`、`auth:expired`，清理旧订单界面 | 已授权时加载订单；订单或会话变更取消旧读取；卸载取消订单和物流读取 |
| 默认订单详情 `v2-default-order-detail` | 选做 | `sdk.navigation.segment`、`sdk.order.detail`；独立物流接 `sdk.order.shipment`；订单金额按快照币种格式化；评价接 `sdk.review.v2.order` / `submit` / `uploadPhoto` / `remove` | 覆盖订单归属、无物流、失败重试、商品快照币种和摘要槽；已送达订单可评价 / 改评价 / 删除（有 `reviewId` + `sdk.review.v2.remove`），未送达与非本人不显示入口 | `order-detail-summary-after` | 订阅 `auth:changed`、`auth:expired`，清理旧订单界面 | 初始化并等待授权快照；物流重试独立于摘要；卸载取消读取和会话订阅 |
| 经典 404 `classic-not-found` | 必做 | 站内导航 | 页面不存在提示清楚，返回首页或继续购物链接可用 | 免内部槽 | 无业务钩子 | 渲染可用的恢复链接；配置变化重新绑定；卸载释放链接绑定 |
| 经典维护 `classic-maintenance` | 必做 | 有站内返回入口时接站内导航；纯静态提示无需业务 SDK | 单独展示维护文案与配置的联系方式，无商品和结账依赖 | 免内部槽 | 无业务钩子 | 直接渲染维护提示；更新联系方式和文案；卸载解绑已注册交互 |

### 可嵌入其他组件的业务能力

下列能力可独立交付或由页头、页脚、商品详情等主体承载。按同样五项检查。

| 功能 | 实现要求 | 必接SDK接口 | 必实现交互 | 必实现插槽 | 必实现钩子 | 必实现生命周期 |
| --- | --- | --- | --- | --- | --- | --- |
| 首页购物入口 | 必做 | 站内导航 | 前往商品浏览或商品详情，缺素材仍可操作 | 纯入口免内部槽 | 无业务钩子 | 挂载有效目标，配置变更重新绑定，卸载解绑 |
| 政策正文 | 必做 | 复用文章时用 `sdk.navigation.segment`、`sdk.article.detail` | 按当前地址显示已发布政策，覆盖缺失与失败 | 复用文章时用 `article-content-after` | 无业务钩子 | 首次等待正文；切换 slug 时废弃旧响应；卸载取消查询和正文链接绑定 |
| 购物车抽屉 | 选做 | `sdk.cart.snapshot`；提供编辑时用 `sdk.cart.update` 和 `sdk.cart.remove`，勾选时用 `sdk.cart.selection` | 开关、Escape、焦点恢复、空态和错误；支持编辑时覆盖数量与移除；**改数量后行金额与小计同步更新**（成功后重新读取快照重绘） | `cart-drawer-items-after`、`cart-drawer-summary-after` | 分别订阅 `cart:open` 和 `cart:changed` | 打开时读取快照；重复打开幂等；关闭清理焦点和弹层状态；卸载注销订阅和中止读取 |
| 搜索入口与商品建议 | 选做 | `sdk.navigation.navigate`；显示建议时用 `sdk.product.page` | 键盘提交关键词，建议可选择，空输入清除结果 | 入口和建议免内部槽；独立结果主体用 `catalog-results-after` | 无业务钩子 | 首次使用当前关键词；取消旧建议请求；卸载取消防抖与焦点监听 |
| 独立物流查询 | 选做 | `sdk.order.shipment` | 验证授权、无记录、失败重试及有效物流单号 | 免内部槽 | 账户会话变化时清理数据 | 按当前授权订单读取；切单废弃旧请求；卸载取消查询 |
| 优惠活动与优惠码 | 选做 | 展示按作用域用 `sdk.discount.activity`、`sdk.discount.productActivities`、`sdk.discount.pageActivities` 或 `sdk.discount.checkoutActivities`；购物车试算用 `sdk.discount.apply`，结账用报价会话 | 显示适用条件和真实试算，处理拒绝及失败；提交后按最新有效结果更新 | 独立区块按已有业务槽位规则；购物车与结账保留对应主体槽 | 结账主体用 `sdk.checkout.createActivitySource` 发布输入；独立展示方用 `sdk.discount.onPageActivitiesChange` 订阅变化；购物车试算随购物车变化失效 | 初始化当前作用域；输入变化撤下旧结果；卸载释放输入来源、停用试算并清理订阅 |
| 邮包险 | 选做 | 结账适配层 `checkout.mountInsurance`，或按公开结账契约把投保状态交报价和提交 | 可选投保，展示真实保费，失败可重试或取消投保 | 主动挂载用 `data-checkout-insurance`；保留结账主体槽 | 投保状态变化时触发重新报价；按保险契约接收报价状态 | 报价条件变化使旧保费失效；卸载清理投保节点、监听和请求 |
| 弃单恢复 | 选做 | `checkout.load`；就绪用带 `recovery` 的 `checkout.createSession`，待支付用 `checkout.recovery.continue` | 处理有效、失效、待支付与不可恢复；恢复内容重新核价后确认 | 就绪态留两个结账主体槽 | 使用恢复状态驱动界面；支付结果通知由支付结果页分发 | 初始核验恢复参数；就绪前不创建普通会话；卸载释放会话和查询 |
| 代客结账 | 选做 | `checkout.load`、`checkout.createAssistedSession` 的 `calculate` 和 `submit` | 使用原单商品和上下文，选择实际可用配送、支付及投保；待支付时先恢复已有付款 | 就绪态留两个结账主体槽 | 按代客流程状态更新，插件能力以宿主支持为准 | 首次加载受授权快照；输入变更废弃旧报价；卸载释放会话、轮询和监听 |
| 币种切换 | 选做 | `sdk.currency.list`、`sdk.currency.getCurrent`、`sdk.currency.setSelected` | 显示当前币种和可用选项，切换失败可恢复 | 免内部槽 | 同页依赖方接收 `currency:changed` | 初始读取选项和当前币种；切换后刷新依赖价格；卸载解绑 |
| 离开挽留与 App 入口 | 选做 | 发起方用 `sdk.navigation.requestExit`；挽留插件用 `sdk.navigation.onExitIntent`；启用 App 时接 `sdk.navigation.appLink`、`sdk.navigation.openApp` | 离开按确认结果执行，留下保留表单，有 App 时保留网页备用入口 | 插件按公开契约挂宿主 `page-bottom` | 插件按用途注册 `checkout.exit_intent` 或 `store.exit_intent` | 每类处理器只注册一次；信号取消时关闭弹层；卸载注销处理器和监听 |
| Cookie 及隐私偏好 | 选做 | 按目标店实际集成契约 | 保存、查看和变更偏好，并核对脚本和数据收集行为 | 按实际集成位置 | 按实际集成的偏好变更约定 | 初始化已保存选择，变更时应用，卸载释放集成监听 |
| 年龄验证 | 选做 | 按目标店启用的插件契约 | 拦截、放行和限制结果符合配置，支持手机与键盘 | 使用目标店配置的宿主位置 | 按启用插件的验证通过处理 | 启动先判断状态，关闭后恢复可用入口，卸载释放遮罩与监听 |
| 地区或商品购买限制 | 选做 | 按实际业务的公开 SDK 及店铺规则；无统一的限制接口 | 提示准确，直接进入商品页或结账仍执行限制 | 套用所在商品或结账主体槽 | 适用条件变化后重新评估限制 | 初始化有效市场与商品条件，更新时取消旧判断，卸载清理读取 |
| 商城翻译 | 选做 | 由宿主翻译插件处理 | 动态文字可翻译，保留 SKU 编号及私有字段的排除规则 | 使用宿主插件位置 | 组件通过普通 DOM 提供可观察内容 | 动态渲染随组件更新，卸载时释放本组件节点和监听 |

<a id="launch-required"></a>

## 上线必备

| 组件或页面 | 必做交互 | 必用公开 SDK 方法 | 必留插槽或宿主锚点 |
| --- | --- | --- | --- |
| 共享页头 | 主导航建议绑定店铺菜单，也可手动配置链接。品牌可返回首页。**电脑端与手机端 Logo 大小可调**。桌面和移动端可进入商品浏览和购物车，移动菜单可关闭并返回焦点。已启用的其他入口可用 | 绑定店铺菜单时用 `sdk.navigationData.get`，站内链接用 `sdk.navigation.bindLink` 或 `sdk.navigation.navigate`；品牌名 / Logo 可用 `sdk.shop.info`。显示角标时用 `sdk.cart.get` 或复用 `sdk.cart.snapshot`，监听 `cart:changed` | 主 `<header data-storefront-header>` 由宿主在其后放置 `header-after`。含抽屉时叠加抽屉槽 |
| 共享页脚 | 导航栏目和政策入口建议绑定店铺菜单，也可手动配置链接。**电脑端与手机端 Logo 大小可调**。**社媒账号入口内置内联 SVG 图标**（24×24 `currentColor`，取自 `references/assets/social-icons/`，**只列海外主流平台，不含微信 / 微博 / QQ / 哔哩哔哩 / 知乎**），外链带可访问名称。联系方式可独立展示。有效链接可用键盘操作，无有效链接的栏目保留标题 | 绑定店铺菜单时用 `sdk.navigationData.get`，站内链接用 SDK 导航；品牌名 / Logo 可用 `sdk.shop.info` | 主 `<footer data-storefront-footer>` 由宿主在其前放置 `footer-before`。含订阅时叠加订阅槽 |
| 政策正文 `/article/{slug}` | 加载已发布政策的标题与正文，能从页脚的政策入口进入对应文章。覆盖未发布、不存在与加载失败 | `sdk.navigation.segment('/article')`、`sdk.article.detail({slug}, {signal})`。见[政策正文组件](component-editorial.md#policy-content) | 复用 `article-content-after` |
| 首页 `/` | 访客可进入商品浏览。配置或素材缺失时保留可用的浏览入口 | 站内链接用 SDK 导航。静态展示无业务取数，动态区块按下方对应行 | 静态首页正文免内部槽。真实商品或专辑列表区块按对应行 |
| 商品列表主体（默认 `/collections/all`） | 展示可访问的真实商品、分页、空态及失败重试。启用排序或筛选时，条件变化回到第一页并忽略旧响应 | `sdk.product.page({page,size,...})`。需要可选标签时用 `sdk.product.listPage`。链接按 `routeName` 通过 SDK 绑定 | `catalog-results-after` 在整个结果区后 |
| 商品详情 `/products/{routeName}` | 展示图文、价格、库存，能选择有效 SKU 和数量。无效组合、售罄、超库存时禁用购买。加购防重复、失败可重试。启用立即购买时，等加购成功再进入结账。明确交付纯展示详情时可省略购买要求 | `sdk.navigation.segment('/products')`、`sdk.product.detail({routeName})`。有加购时用 `sdk.cart.add(skuId, quantity)`。价格用 `sdk.currency.getCurrent`、`convertMinorUnits`、`formatMoney` 或 `bindPrice`。需要打开抽屉时用 `sdk.cart.open()` | 价格后留 `product-detail-price-after`。有主购买操作组或规格选择区时分别留 `product-detail-actions-after`、`product-detail-variants-after` |
| 购物车页面 `/cart` | 展示商品与最新金额，支持改数量、移除、继续购物。**改数量后价格同步增加 / 减少：行金额 = `unitPriceCents × quantity`，小计用新快照 `subtotalCents`（勾选时用有效选中行合计），成功后重新读取快照重绘**。显示空车、不可售及失败状态。只有有效商品可进入结账 | `sdk.cart.snapshot`、`sdk.cart.update`、`sdk.cart.remove`，用 `sdk.events.on('cart:changed', …)` 刷新。启用勾选时用 `sdk.cart.selection`，结账用 SDK 导航 | `cart-items-after` 在列表后，`cart-summary-after` 在总计后、结账操作前 |
| 单页或多步结账 `/checkout` | 校验联系人和收货地址。选择实际可用的配送、支付方式，展示订单摘要和最新报价。报价输入变化时更新，金额变化后重新确认。防重复提交，醒目显示 SDK 返回的渠道错误，按本次返回参数打开 iframe 弹窗、跳转收银台或进入结果页。结果未知时先核实。见[结账支付生产验收](component-payment.md#checkout-payment-production) | 可用随附适配层，或直接组合 `sdk.cart.snapshot`、`sdk.country.list`、`sdk.shipping.methods`、`sdk.payment.methods`、`sdk.checkout.quote`、`sdk.order.createV2`、`sdk.checkout.paymentTarget` 与结果核实方法。两种方式执行同一套[结账主体要求](component-payment.md#checkout-flow) | `checkout-summary-after` 在订单摘要金额区后、最终提交前。`checkout-payment-after` 在支付方式选择组后、支付 iframe 外 |
| 支付结果 `/payment-result/{orderNo}` | 展示后端确认的成功、失败、待确认或查询异常。终态及卸载时停止轮询。核对成功与失败通知、重复查单去重和隔离预览 | 新制组件用 `sdk.paymentResult.watch({signal,onState})` 自动刷新（单次读取用 `sdk.paymentResult.read(renderResult, {signal})`），先渲染再分发确认结果 | `payment-result-status-after` 在状态及结果说明后、操作组前 |
| 404 系统页 | 显示页面不存在提示，有可用的返回首页或继续浏览入口 | 站内返回用 SDK 导航。提示本身无业务取数 | 免内部槽 |
| 维护系统页 | 独立显示维护公告，按配置展示联系方式 | 静态公告无业务取数。有站内入口时用 SDK 导航 | 免内部槽 |

<a id="business-enabled"></a>

## 按业务启用

| 组件或能力 | 启用后的必做交互 | 启用后的必用公开 SDK 方法 | 必留插槽 |
| --- | --- | --- | --- |
| 搜索入口和搜索结果主体 | 入口提交有效关键词。结果页保留关键词、支持翻页，改变关键词重置页码，处理空查询、无结果、失败及迟到响应 | 入口用 `sdk.navigation.navigate`。结果用 `sdk.product.page({keyword,page,size})`。启用搜索建议时才在入口调用商品查询 | 入口免内部槽；结果主体在结果区后留 `catalog-results-after` |
| 专辑列表及详情 `/collections`、`/collections/{routeName}` | 从专辑列表进入正确详情，按路由展示本专辑及商品（有 `subtitle` 时展示副标题，空值不渲染），处理无效路由、空专辑、分页和失败 | 列表用 `sdk.collection.list`。详情用 `sdk.navigation.segment('/collections')` 及 `sdk.collection.detail({routeName,page,size})` | 列表、详情主体各在结果区后留 `catalog-results-after` |
| 首页商品轮播、其他商品或专辑列表区块 | 真实内容可点击，处理空数据及重试。可切换轮播支持键盘操作。快捷加购须确认有效 SKU、库存和数量 | 商品用 `sdk.product.page` 或 `sdk.collection.detail`；专辑用 `sdk.collection.list`；链接经 SDK 导航。快捷加购用 `sdk.cart.add`，缺 SKU 数据时先用 `sdk.product.detail` | 真实商品或专辑列表整组后留扩展位，默认 `catalog-section-after`；同页其他列表按项目分配唯一槽名。独立卡片和独立加购按钮免内部槽 |
| 购物车抽屉 | 可手动及事件打开，支持关闭、Escape 与焦点恢复，显示快照和空态。提供编辑时支持数量与移除，改数量后行金额与小计同步更新 | `sdk.cart.snapshot`、分别监听 `cart:open` 和 `cart:changed`。编辑用 `sdk.cart.update`、`sdk.cart.remove`，成功后重新读取快照重绘；勾选才用 `sdk.cart.selection` | `cart-drawer-items-after` 在列表后，`cart-drawer-summary-after` 在总计后、结账操作前 |
| 登录与注册 | 用户主动发送及验证邮箱验证码，展示冷却、错误与重试，成功后进入有效站内页面 | `sdk.auth.sendCode`、`sdk.auth.verifyCode`；做独立注册时用 `sdk.auth.register`，需要核对已有会话时用 `sdk.auth.me` | 免内部槽 |
| 个人中心或我的订单 | 检查登录状态、展示订单列表与分页、进入详情、退出登录、处理会话失效；**选做**「我的评价 / 待评价」入口 | `sdk.auth.me`、`sdk.order.list`、`sdk.auth.logout`；展示个人资料时用 `sdk.customer.profile`；待评价数用 `sdk.review.v2.orders({orderIds}, {signal})` | 免内部槽；配置扩展时可选 `account-overview-after` |
| 订单详情及物流 | 按权限展示订单快照，订单 ID 保留字符串；有物流功能时处理无记录、失败及重查；已送达订单提供评价入口并支持修改 / 删除（有 `reviewId` 时走 `sdk.review.v2.remove`） | `sdk.order.detail({id})`；需要独立物流查询时用 `sdk.order.shipment({orderId})`；评价用 `sdk.review.v2.order({orderId})` + `sdk.review.v2.submit` + `sdk.review.uploadPhoto` + `sdk.review.v2.remove` | 订单摘要后留 `order-detail-summary-after`；独立物流免内部槽 |
| 文章与博客详情 | 按当前 `slug` 展示净化后的正文，处理缺失、未发布及查询失败 | `sdk.navigation.segment`、`sdk.article.detail({slug})` 或 `sdk.blog.detail({slug})` | 正文后分别留 `article-content-after`、`blog-content-after` |
| 文章或博客列表主体、独立内容卡片 | 动态列表支持分页和空态，条目使用有效 `slug` 进入详情。配置型卡片显示有效内容和链接 | 动态列表用 `sdk.article.page` 或 `sdk.blog.page`；仅需标题时用对应领域的 `titles`。配置型卡片无业务取数，站内链接用 SDK 导航 | 列表主体整组后留 `editorial-list-after`；独立内容列表区块或卡片免内部槽 |
| 邮件订阅 | 主动校验并提交邮箱，按表单配置处理同意，防重复提交，区分成功、已订阅和失败 | `sdk.newsletter.subscribe({email}, {signal})`，有已配置模板时按订阅契约传入 | `subscription-form-after` 在表单及反馈区后、表单元素外 |
| 真实评价 | 有评价时显示真实评分或正文，处理空评价、查询失败和翻页；空评价时客户评价组件显示虚拟评价（不标 Verified）；电脑端 4 列最多 4 条、手机端 1 列最多 4 条；有 View all reviews 按钮（弹窗带关闭按钮，平铺带 Collapse reviews 收起按钮） | 评分用 `sdk.review.summary`；商品评价正文用 `sdk.review.page`；全店评价列表用 `sdk.review.allPage` | 无必留槽，独立列表可选 `product-reviews-after` |
| 币种切换 | 展示可选币种及当前选中项，切换后刷新依赖币种的价格 | `sdk.currency.list`、`sdk.currency.getCurrent`、`sdk.currency.setSelected`，依赖方按 `currency:changed` 更新 | 免内部槽 |
| 优惠码及优惠活动展示 | 结账优惠码变化重新试算。活动展示使用已发布规则及当前 SKU、专辑或结账输入，显示无活动或部分结果 | 优惠码随结账报价输入交 `session.calculate()`。活动展示按场景用 `sdk.discount.activity`、`productActivities`、`pageActivities` 或 `checkoutActivities`。独立结账活动区块联动时由主体用 `sdk.checkout.createActivitySource` 分享输入 | 使用所在组件的既定槽。独立活动区块如需扩展，沿用项目约定槽位 |
| 邮包险 | 用户可选择投保，报价刷新后显示真实保费，报价失败可重试或取消投保 | 使用适配层 `checkout.mountInsurance()`，或自绘并将已选状态传给 `session.calculate()` 与 `session.submit()`，按[邮包险契约](checkout-integration.md#checkout-insurance-slot)处理 | 主动挂载时留独立 `data-checkout-insurance`，通用结账槽按上线必备项保留 |
| 弃单恢复、代客结账 | 使用各自链接打开对应订单上下文；就绪时重新报价并确认；已有待支付单先继续付款或查状态 | 弃单恢复由 `checkout.load()` 读取恢复凭据，就绪用带 `recovery` 的 `checkout.createSession()`，待支付用 `checkout.recovery.continue()`。代客流程用 `checkout.createAssistedSession()` 的 `calculate` 和 `submit` | 就绪态保留 `checkout-summary-after`、`checkout-payment-after` |
| 公告、主图、图文、视频、FAQ、合作伙伴、静态信任标识 | 按配置展示，保留可用替代内容；内容图片不被统一颜色罩层压色或去色。启用的关闭、展开、媒体控制及轮播切换可用键盘操作 | 静态展示无业务取数。有站内链接时使用 SDK 导航 | 免内部槽 |

所有组件交付均核对[通用运行约束](component-basics.md)和[插槽分类表](component-shared.md#component-plugin-slots)。首屏关键异步纳入顶层等待，提供桌面、平板、手机三档 `loadingBox`。从初始 HTML 开始检查尚未就绪的内容区域无文字，切换对象或输入后立即撤下失效文字。逐条延迟耗时操作和需要等待结果的接口访问，验证即时禁用或局部过渡、阻止重复及无效操作，并检查成功、空结果、失败、重试、取消、超时和销毁。见[内容展示与等待态](component-basics.md#content-and-pending-states)。空槽不占布局，同名槽每页唯一，保留已配置插件的位置。商品与专辑链接使用 `routeName`，文章与博客链接使用 `slug`。新装修发布前用实际页面走完商品浏览、SKU 选择、加购、购物车修改、报价、支付提交及支付结果，并验证启用的其他入口。

手机端与动效通用核对：手机端（`width < 768px`）商品 / 专辑卡片一排 2 个而不是 1 个，标题 2 行截断、次要信息收敛，避免画面臃肿冗长；网格组件的列数选项（2 / 3 / 4，桌面默认 3 列）每一档都必须有 CSS 规则，桌面端不能退化为单列（4:5 图片会被拉得特别大）；卡片 hover / 按下 / 图片缩放、展开收起、弹窗与抽屉进出场使用内联 CSS 过渡并尊重 `prefers-reduced-motion`，可参考 21st.dev 的动效思路但不引入外部脚本或动画库。详见[手机端适配与网格列数](component-basics.md#mobile-grid)与[动画与操作反馈](component-basics.md#animation)。色彩核对：全套组件不共用同一颜色蒙版或去色滤镜，商品图 / 专辑图保持原色，遮罩只用于文字对比、模态背景或明确风格化场景（可调可关），见[色彩蒙版与图片本色](component-basics.md#color-overlay)。
