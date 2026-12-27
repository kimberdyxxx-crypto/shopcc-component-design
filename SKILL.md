---
name: shopcc-component-design
description: "生成、修改、转换和审查 ShopCC V2 原生组件导入 JSON（format=shopcc-v2-component）。当用户要求制作或改造 ShopCC V2 商城的模块 / 组件 / 区块 / 页头页脚 / 商品卡片 / 购物车 / 结账 / 支付结果 / 账户 / 文章博客等组件，或需要产出可导入后台组件库的 .json 文件时使用。基于 2026-12-23 官方资料包（最新同步版，商品接口更新：SKU 规格按「属性 ID → 值 ID」映射、商品列表 sdk.product.listPage（availableTags）、sdk.collection.list、sdk.review.allPage / summary 类型化、managedCommerce 商品运行时（product / bindSlot / subscribe）、声明式 businessBinding 元素组件与精简组件（compact）、ShopCC.parseIdJson 大整数编号；另含套餐只读 sdk.bundle、结账埋点 sdk.tracking、结账会话、支付结果 watch/inspect、transactionExtensions、componentTools 等）：SDK 2.26.0、component.schema.json、component-compact.schema.json、19 个精简组件样例（compact/）、逐页逐组件验收表、62 个可导入对照组件与 14 个示例；被 references 精简的全部自定义规范与实现示例已内联在 SKILL.md 第 6 节；另含参考网站（如 Shopify 主题链接）完整采集流程与「基础设置」跨工作台偏好基线（STRIDE 实证：逐屏截图、计算样式、弹窗治理、双页头、数组/枚举/showWhen 字段规范）。"
---

# ShopCC V2 组件设计规范（AI Skill）

交付物是能上传到 ShopCC V2 后台组件库的原生组件 JSON：**一个文件 = 一个组件**，UTF-8，顶层直接是对象（不带 Markdown 围栏、注释、尾逗号、SQL、Vue/React 源码）。

资料包版本：**2026-12-23**（external-ai-component-kit 最新同步版；商品接口：SKU 规格按「`attr[].id` → `values[].id`」映射（`specs[String(attr.id)]`）、`sdk.product.listPage`（`availableTags`）、`sdk.collection.list`、`sdk.review.allPage` / `summary`、`managedCommerce.product` / `bindSlot` / `subscribe`、`businessBinding` 声明式元素组件（`product.detail` / `products` / `collection.products` + 商品能力）、精简组件 `compact/`（`component-compact.schema.json`）、`ShopCC.parseIdJson` 大整数编号；另含套餐只读 `sdk.bundle.detail` / `comboDetail`、结账埋点 `sdk.tracking.track`、结账会话、支付结果 `watch` / `inspect` / `state`、`transactionExtensions`、`componentTools` 等）｜SDK **2.26.0**。官方接口细节以 `references/` 原文为准；**被新版 references 精简/回退的自定义细则与示例统一内联在本文件 §1 / §3 / §6，与 references 不一致时按本文件 §1 / §3 / §6 执行。**

## 0. 开工顺序

1. 先读 `references/llms.txt`（官方入口页：按「要做什么」给分册链接 + 硬缺口禁止八条）。
2. 用户给的是参考网站 / Shopify 主题链接（做整套模板或区块还原）时，先读 `references/reference-site-collection.md`（§6.20 速查），按采集门禁完成双端逐屏截图 + 计算样式 + 交互态 + 内页取证；**采集未完成不得开工、不得按印象收尾**。
3. 按 §4 的分册表读对应契约，不要凭记忆写 SDK 方法或字段；SDK 签名以 `references/sdk/2.26.0/shopcc-sdk-v2.d.ts` 为准。
4. 交付前按 §5 自检，并把最终文件跑一遍 Admin2 syntax-check。

## 1. 硬约束（不可破）

- **单一 SDK**：`minimumSdkVersion` 与 `paramsSchema.x-editor.sdkVersion` 都填 `2.26.0`（Schema enum 仅此一项）。业务只走 `context.sdk`，禁止 `fetch` / XHR / axios / 硬编码接口地址。同页所有组件共享一份 SDK 实例。
- **结账只用宿主会话**：普通结账调用 `sdk.checkout.createSession({signal, insuranceEnabled, recovery?, insuranceService?})`，代客结账用 `sdk.checkout.createAssistedSession(signal)`；先 `session.calculate(input, insured)` 再 `session.submit(input, insured)`，卸载时登记 `session.dispose()`。读取结账上下文用 `sdk.checkout.snapshot({signal})`。缺少会话方法时停止提交并提示宿主未升级，禁止自写创单流程。
- **提交前扩展（transactionExtensions）**：配置了安全说明 / 服务说明 / 本站政策确认时，`paramsSchema.properties.transactionExtensions` 用 `x-checkout-region` 登记区块，调用 `sdk.checkout.mountExtensions(actions, context.params.transactionExtensions)`；平台视图内嵌渲染，分步布局只在最终复核步骤 `setVisible(true)`；提交前 `accepted()` 返回 false 时聚焦复选框并中止。未配置时不添加空白说明区，政策链接不在 iframe 内导航。
- **支付结果页监听**：自动刷新用 `sdk.paymentResult.watch({signal: context.signal, onState, onBusy})`（宿主管理可见性、轮询时限、终态清理和结果事件），单次读取用 `sdk.paymentResult.read(renderResult, {signal: context.signal})`；只读核实当前路由可用 `sdk.paymentResult.inspect({signal})`，状态分类用 `sdk.paymentResult.state(status)`。`onState` 的 error / timeout 可能没有 result，不得当作支付失败处理；预览不启动监听。
- **组件工具 componentTools（可选）**：`context.componentTools()` 基于同一 SDK 提供 DOM、金额格式化、分页与 `productCards` / `listing` 等辅助，可选用；调用时会把 `context.root` 替换为 `.cc-wrap` 容器，已自建 DOM 的组件不要再调用；只用单项工具时传入以离屏元素为 root 的 context 副本。内置界面文字为英文，监听随 `context.signal` 自动清理。
- **装修版本与内容组合**：V2 与 V3 装修共用同一份商城 SDK，组件只调用公开领域方法，不设置装修架构、交易接管或像素归属，不自行发送成交事件；复制装修无需改写原件的版本声明。存在 `v2-content-composition` 时优先复用其主副两栏 groups（每个条目使用稳定唯一 `id` / `type` / `label`，商品绑定 `productRoute` 用本店 `routeName` 而非数字 ID；规格 / 数量 / 库存 / 忙碌状态按实例隔离；价格走商城货币方法、加购走 SDK，不补发像素事件或自行实现交易校验），旧页面保留原有组件。
- **受管交易帮助器（本地构建，尚未上线）**：`ShopCC.managedCommerce(context.sdk)` 仅在目标宿主确认提供该能力时使用。用 `select([skuId], selected)` / `await update(skuId, quantity)` 更新购物车（数量 0 移除），`await quote(code)` 取当前报价（返回 `null` 表示结果过期），仅在 `canCheckout` 为真时调用 `await begin()`，不要自行拼接结账参数；普通结账页由宿主决定是否接管事件，组件不得调用 `ownCheckout` 切换采集方。
- **根字段**：必填 11 个 —— `format`=`shopcc-v2-component`、`formatVersion`=1、`componentKey`、`componentName`、`sdkMajor`=2、`minimumSdkVersion`、`htmlCode`、`cssCode`、`jsCode`、`defaultParams`、`paramsSchema`；可选仅 `description`（≤1000）、`thumbnail`（≤2048）、`libraryType`（0 默认 / 1 扩展）。不写数据库 ID、revision、发布/上架状态、排序、权限、shopId。
- **命名**：`componentKey` 小写字母开头，`^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$`，≤96 字符；新制 `componentName` 以 `AI-` 开头；不得占用系统 Key（`classic-*` / `v2-default-*` / `payment-result` 等）。
- **语言分工**：组件面向顾客的前台展示文案一律用英文（标题、正文、按钮、标签、空态 / 错误提示、默认值等）；后台配置面板上面向配置人员的文字一律用中文——`componentName`、`description`、所有字段的 `title` / `label`、选项显示文案、分组标题与操作提示都用中文。参数 Key、`componentKey`、枚举 `value` 与保存值保持英文原名，不翻译商城真实内容（商品 / 专辑 / 菜单名称、商家填写的文案与 URL）。**面板文字不得出现英文单词或中英混排**：专有名词写成中文，确需保留时用「中文（英文）」写法，如「品牌标志（Logo）」「商品规格（SKU）」「跳转链接（URL）」「常见问题（FAQ）」。
- **数组条目不得显示「条目 1 / 条目 2」这类占位名**：每个数组字段都要写 `x-editor.itemLabel`（中文、与该组件内容相符，如「幻灯片」「栏目」「社媒账号」「问答」「合作伙伴」「页签」「徽标」「公告」「图片」「卡片」「层级」「渠道」），或让 `x-editor.itemTitleField` 指向条目内**真正有内容的文字字段**（不要用 `icon` / `image` 这类非文字字段）。
- **不得用「值」「项」「条目」当字段标题**：内层字段要写具体含义，如「文字」「标题」「说明」「副文案」「链接」「图片」「图标」「数值」「标签」「颜色」「数量」「关键词」。
- **标题控制在 12 个汉字以内**，避免面板截断成「Place image on…」「Text panel back…」；**配置面板字段下方不显示说明文字**（不写字段级 `description` / 提示小字，补充说明写进交付说明）；**不出现眉题（eyebrow）内容或配置项**；**不提供图片替代文字（alt）配置项**。命名对照表与数组条目名清单见 `references/component-params-spec.md`，完整自定义约定见 §6.0。
- **图标与下拉**：组件前台界面里的指示性图标（下拉箭头、勾选、关闭、加减、展开收起、分页箭头等）必须用内联 **SVG 图标**（`currentColor` 跟随文字颜色），禁止使用浏览器 / 系统自带图标、Emoji、图标字体或字符符号（`▾`、`×` 等）。下拉选择必须自建**自定义下拉面板**（`button` + `role="listbox"` / `role="option"` 列表）：配色、圆角、边框、阴影、字号、选中 / 悬停 / 聚焦态跟随组件与站点风格，支持键盘 ↑↓ / Enter / Esc、点击外部关闭、焦点归还与窄屏适配；禁止使用浏览器原生 `<select>` 弹层（确需无 JS 兜底时也必须 `appearance:none` 去掉系统箭头并叠加内联 SVG 箭头）。本条约束组件前台 UI；后台右侧配置面板的下拉由工作台统一生成，不在此列。
- **非详情页加购**：带加购功能且不是「页面组件 / 商品详情页」的组件，必须先读取真实商品与 SKU：单 SKU 校验库存 / 数量后可直接加购；多 SKU（多规格、普通组合销售商品；只读套餐按 §6.1 处理）必须先弹出与组件风格适配的 SKU 选择弹窗，在弹窗内按 `attr[].id` → `values[].id` 匹配 `skus[].specs[String(attr.id)]` 完成规格选择（值 ID 只在所属属性内唯一，不能当数组下标；旧数据按组名 / 组下标存储时可兜底，见 §6.19）、图片 / 价格 / 库存联动与数量校验，选到有效 SKU 并确认后才能调用 `sdk.cart.add(skuId, quantity)`，禁止跳过选择直接加购。弹窗支持关闭按钮、遮罩、Esc 与焦点归还，支持键盘操作和窄屏适配，图标与下拉遵循本规范（内联 SVG + 自定义面板）。
- **商品详情页必备内容**：`category:"页面组件"` + `pageType:"商品详情页"` 的组件必须包含**星级**和**副标题**：星级用真实评价摘要（`sdk.review.summary` 或 `sdk.review.v2.summary` 的 `average` / `total`，支持半星；无评价显示 0 星或空态，不得编造），星形图标用内联 SVG；副标题读 `product.subtitle`（未填写为空串时按业务兜底），用 `textContent` 输出。**商品详情组件内不加入客户评价内容**（不渲染评价列表、评价图片、查看全部评价按钮或评价弹窗），客户评价由下条独立的客户评价组件承担。**顶部价格必须随数量联动**：`update()` / 渲染价格的函数里，现价与划线原价都要按「当前 SKU 单价 × 数量」计算（`sku.price * quantity`、`sku.originalPrice * quantity`），先校验数量为 1–999 的安全整数；切换 SKU、修改数量（`input` / `change` 事件）与币种变化时都重新计算并更新顶部价格，加购按钮上如有金额或小计同样按数量计算。不能只在 SKU 切换时更新单价、数量变化时只刷新库存 / 按钮而漏掉顶部价格。
- **客户评价组件（随商品详情同步制作）**：制作 `category:"页面组件"` + `pageType:"商品详情页"` 的商品详情组件时，必须**同步制作一个独立的客户评价组件**（`category:"店铺信任"`、不写 `pageType`、`x-editor.functions` 含 `reviews`）。组件按当前商品路由 `sdk.navigation.segment('/products')` 解析商品 ID（或由宿主 / 配置提供），调用 `sdk.review.page` / `sdk.review.v2.page` 读取评价：**接口有评价时显示真实客户评价**（`rating`、`title`、`content`、`customerName`、`reviewTime`、`images`、`replyContent`、`skuName`；「已购买 / Verified」只认服务端 `verified === true`）；**接口返回空评价（`records` 为空 / `total` 为 0）时显示内置虚拟评价**（sample 数据，不标 Verified、不伪造接口数据；请求失败仍保留失败提示与重试，不把失败当空）。默认列表**电脑端一排显示 4 个、最多显示 4 条**（`grid-template-columns: repeat(4, minmax(0, 1fr))`，`slice(0, 4)`），**手机端（`width < 768px`）一排显示 1 个、最多显示 4 条**（`grid-template-columns: 1fr`）。必须提供**查看所有评价按钮**（View all reviews），支持两种展示方式（`paramsSchema` 的 `select` 参数切换）：`modal` 弹窗展示该商品全部客户评价（含图片、星级、文字、日期、商家回复等），弹窗必须有**关闭 / 退出按钮**（内联 SVG 图标 + `aria-label`，支持 Esc、遮罩点击关闭与焦点归还）；`inline` 点击后在页面内**平铺展开**全部评价，并显示**收起按钮**（Collapse reviews）可收回。星级用内联 SVG 星形（支持半星），图片按 `component-basics.md#image-width-contract` 补 `width`，文字用 `textContent`；切换商品、关闭弹窗、展开收起与卸载时取消旧请求并清理监听；保留 `product-reviews-after` 插槽。
- **组合销售 / 多 SKU 收纳**：普通组合销售商品或 SKU 选项较多的商品，SKU 选择区（详情页与加购弹窗都一样）必须做样式适配：用限高容器 + 内部滚动、分组折叠 / 展开或“更多”收起等方式收敛展示，弹窗 / 卡片高度受控、底部操作区始终可见；不能把 SKU 选项或普通组合销售子项铺满整屏、撑破布局或把购买按钮挤出视口（示例见 §6.7）。
- **SKU 规格映射（属性 ID → 值 ID，不再按下标）**：`skus[].specs` 是「属性 ID → 值 ID」映射：键为 `attr[].id`，值为该组 `attr[].values[].id`（`attr[]` 组有 `id` / `name`，`values[]` 每项有 `id` / `value`）。选规格时用 `specs[String(attr.id)]` 读出该组的值 ID，再在该组 `values` 里找 `id` 相同的选项；**值 ID 只在所属属性内唯一，不能把值 ID 当数组下标**（不要再按下标去匹配 `specs`）；旧数据仍按组名 / 组下标存储时兜底兼容（依次按组 `id`、组名、组下标匹配，值兼容字符串或 `{value|name|label}` 对象）；选不到组合、`stock` 缺失 / ≤ 0、数量超库存时禁用购买；`skus[].available` 不保证返回；SKU 图片为空回退 `images[0]`；不靠规格显示名拼 SKU、不假定所有组合都存在。判定逻辑与可复制代码见 §6.19。
- **商品编号一律字符串**：商品、专辑、规格、订单编号在 JS 里保持十进制字符串，禁止 `Number(id)` / `parseInt` / 一元加号 / 算术换算；`sdk.review.page({productId: product.id, ...})` 直接传原始字符串编号；嵌套 JSON 文本里的大整数（商品 / 专辑 / 规格 ID）用 `ShopCC.parseIdJson(raw)` 解码（超出安全整数范围的数字保留为字符串）；遇到 `UNSAFE_NUMERIC_ID` / `REVIEW_PRODUCT_ID_INVALID` 时从原始数据重读字符串编号，不要把舍入后的数字转回字符串重试。
- **商品新接口与声明式组件（SDK 2.26.0）**：商品列表带可选标签用 `sdk.product.listPage({...}, {signal})`（返回 `{total, records, availableTags}`，`availableTags` 项 `{id, name, color}`，同一轮不再调 `sdk.product.page`）；需要时用 `sdk.collection.list`、`sdk.review.allPage` / `summary`。声明式商品组件（V3 底座 / 已升级工作台）用顶层 `businessBinding`（`category:"core"`，`type` 为 `product.detail` / `products` / `collection.products`，`layout:"elements"`，可叠加 `capabilities` 如 `product.reviews` / `product.discount` / `product.bundle` / `product.gift` / `product.list`），**带 `businessBinding` 时 `jsCode` 必须为空字符串**（Schema `allOf` 强制），元素用 `data-sc-widget` / `data-sc-bind` / `data-sc-action` 标记；精简组件用 `key / name / html / css / settings / business / js`（`component-compact.schema.json` + `compact/` 样例）。`ShopCC.managedCommerce(context.sdk).product(routeName)` / `bindSlot` / `subscribe` 仅在目标宿主确认提供时使用（本地构建尚未上线）。详见 §6.19。
- **套餐与套餐组合（只读）**：SDK 2.26.0 新增 `sdk.bundle.detail({routeName}, {signal})` 与 `sdk.bundle.comboDetail({routeName}, {signal})`，套餐由 `groups` / `tiers` / `groupRules` 组成，价格 = 档位 `basePrice` + 所选选项 `extraPrice × 件数`（套餐自身 `currency` 整数最小单位，可能不同于店铺主币），`available:false` 不可选，404 显示不可用；**套餐当前只读，`sdk.cart` 与宿主结账会话不接收套餐，不能把套餐里的 SKU 拆开当普通商品加购**；优惠试算按 `discount-activities-guide.md` 在 `bundles` 中传 `{bundleId,tierId,bundleVersion,quantity,selections}`；用户要买的普通多 SKU / 组合销售商品仍按上一条弹窗选 SKU 后 `sdk.cart.add`。组件要用 `sdk.bundle` 时先判空 `sdk.bundle?.detail`，宿主未部署时给不可用兜底。详见 §6.1。
- **订单详情页评价**：`category:"页面组件"` + `pageType:"订单详情页"` 的组件必须包含**客户评价**功能：仅在订单处于已送达（delivered / 已收货）状态且为已登录买家本人时展示可提交评价入口（最终资格以服务端返回为准），未送达、未付款或非本人不可提交。评价必须同时支持**星级评分、文字评价和图片上传**：图片用 `sdk.review.uploadPhoto(file, orderId, {signal})` 逐张上传（最多 5 张，返回 `{id, url}`），提交时把返回的 `id` 填入 `uploadIds`，上传控件与预览 / 删除按钮适配组件风格并使用内联 SVG 图标，处理上传中、失败重试、移除和数量上限。默认布局可用 `sdk.review.mountOrder(context, order)`；自定义布局用 `sdk.review.v2.order({orderId}, {signal})` 取 `{eligible, items}`：资格、稳定 `itemKey`、`orderItemIndexes`（原订单 `items` 的零起始下标，逐行绑定对应商品）、已评价行的字符串 `reviewId` 与 `moderation`（`pending` / `published` / `hidden`）；提交用 `sdk.review.v2.submit({orderId, itemKey, rating, content, uploadIds}, {signal})`，删除已评价用 `sdk.review.v2.remove({reviewId}, {signal})`（返回 `{reviewId, deleted: true}`）。不得用商品 ID 或大编号 SKU 反推评价身份，提交后为待审核，不得直接插入公开评价列表。
- **订单评价的修改与删除**：订单详情页评价区必须是**可持续编辑**的，而不是一次性表单：进入页面或提交 / 删除后都重新调用 `sdk.review.v2.order({orderId}, {signal})`，按服务端返回的行状态渲染「可评价 / 已评价」，不靠前端内存或 `localStorage` 标记。**修改**：已评价行回显原星级、文字与图片并提供「修改评价」入口，编辑态预填原值（数量仍 ≤ 5 张图、文字长度受限、非法星级阻止提交），沿用**同一 `itemKey`** 再次 `sdk.review.v2.submit({...}, {signal})` 覆盖提交（服务端按订单行复用同一条评价），不得追加第二条评价、不得改用商品 ID 当身份；未改动图片时**不要传 `uploadIds`**（或保持原集合），避免空数组把已上传的图片清掉；改动图片时传最终集合，缺 `id` 的图片先补传或移除再提交。**删除**：`sdk.review.v2.remove({reviewId}, {signal})`（`POST /review/v2/remove`，返回 `{reviewId, deleted: true}`）是公开的删除通道：已评价行在 `sdk.review.v2.order` 返回字符串 `reviewId` 且 `sdk.review.v2.remove` 可用时渲染「删除评价」按钮，点击调用 `remove({reviewId}, {signal})`，成功后重新读取 `sdk.review.v2.order` 回显并提示已删除；**没有 `reviewId`（未评价 / 旧数据）的行不显示删除按钮**。`reviewId` 必须原样使用服务端返回值（保留字符串），不得用 `itemKey`、商品 ID、SKU 或编号推算；严禁只在前端隐藏条目或用 `localStorage` 伪装删除（刷新后仍在，前台与后台数据会不一致）。修改 / 删除失败要保留原内容、给可读错误并允许重试；按 `moderation` 标注状态（`pending` 待审核、`hidden` 不公开、`published` 已公开），待审核不得宣称已公开；卸载与切单时取消旧请求并清理 `blob:` 预览。
- **个人中心「我的评价」入口（选做）**：制作 `pageType:"个人中心页"` 组件时可以增加「我的评价 / 待评价」入口（**非硬性要求，可省略**，建议用 `boolean` 参数如 `showMyReviews` 控制，中文 `title`）。数据只用现有接口：`sdk.order.list({page,size}, {signal})` 取当页订单 ID（字符串、去重、限当页），批量 `sdk.review.v2.orders({orderIds}, {signal})` 读待评价数量与状态，入口显示「N 待评价」之类的真实计数，点击用 `sdk.navigation.bindLink` 进入对应 `/account/orders/{id}`（订单详情组件的评价区负责回显与修改 / 删除该单的评价）。接口只回计数不回历史内容时，入口只做跳转，**不得伪造历史评价列表**；未登录、无订单、请求失败时隐藏入口或显示空态，`auth:changed` / `auth:expired` 后重新读取并清理旧数据。
- **网格列数覆盖所有可选值（含桌面 3 列）**：商品 / 专辑卡片网格组件如果配置列数选择（如 `columns` 2 / 3 / 4 列，桌面默认 **3 列**），CSS 必须为**每一个可选值**写出对应规则（如 `.grid[data-cols="2"]` / `[data-cols="3"]` / `[data-cols="4"]`，或 `--cols-2 / --cols-3 / --cols-4` class），**桌面端基础规则也要给出 3 列默认定义**（`grid-template-columns: repeat(3, minmax(0, 1fr))`），不能只写 2 列与 4 列、把 3 列留给平板 / 手机的媒体查询——否则桌面宽度下没有匹配规则、网格退化成单列，每张卡片占满整行，4:5 大图被拉得特别大。JS 读取列数参数写入 `data-cols` / class（非法值回退默认 3 列），参数变化时只就地更新列数属性、不重新取数。平板（`768px ≤ width < 1024px`）与手机（`width < 768px`）在媒体查询里分别定义列数（平板最多 3 列、手机固定 2 列，见下条）。验收：逐个切换 2 / 3 / 4 列，在桌面、平板、手机三档宽度确认实际列数，桌面 3 列就是 3 列。
- **手机端商品 / 专辑两列与移动适配**：手机端（`width < 768px`）商品卡片 / 商品列表 / 全部商品页 / 商品卡片横滑（每屏 2 张）/ 专辑卡片 / 专辑列表页 / 专辑商品网格 / 商品选项卡等卡片型组件，默认**一排 2 个**（`grid-template-columns: repeat(2, minmax(0, 1fr))`），不得让 `auto-fill`（如 `minmax(160px,1fr)`）或 `1fr` 在窄屏塌成单列把页面拉长；卡片内信息收敛：图片统一比例，标题最多 2 行（`-webkit-line-clamp:2` + `overflow:hidden`），次要信息单行省略或手机端隐藏，卡片内边距与间距用手机档（8–12px），`min-width:0` + `overflow-wrap:anywhere` 防长词撑破，价格与按钮同排、触控目标 ≥ 40px。移动端整体目标：**不臃肿、不冗长**——首屏 / 列表一屏尽量看到 2 排（约 4 张）卡片，弹窗 / 抽屉 / 菜单在窄屏改全宽或底部抽屉并内部滚动，按钮 ≥ 40–44px、字号不小于 12–13px，不写死超大 `min-height`，`loadingBox.mobile` 按改版后的手机端真实首屏高度重新估算。例外：客户评价组件手机端仍按既定 1 列 × 最多 4 条；商品详情左右分栏、单个商品、表单 / 表格等本来就不适合并排的内容保持单列。
- **过渡动画（借鉴 21st.dev）**：组件交互必须有克制的过渡 / 微交互，用内联 CSS `transition` / `@keyframes` 实现：卡片 hover 轻抬升（`translateY(-2~4px)`、不透明度 / 阴影变化）＋图片微缩放（`scale(1.02~1.04)`，160–260ms）；按钮 hover 变色 / active 按压（`scale(.97)`、`translateY(1px)`）；Tab / 筛选切换、展开收起、弹窗 / 抽屉 / 菜单进出场（`opacity` + `translateY(8–16px)` 或 `translateX`，200–300ms）；列表首次渲染可淡入（只做一次、≤ 300ms，不加依赖事件的延迟显示）。约束：明确写过渡属性，**禁用 `transition: all`**，优先 `transform` / `opacity`，不反复动画 `width/height/top/left`；`@media (prefers-reduced-motion: reduce)` 关闭位移与循环动画并 `transition: none`；静态初态必须可见，动画只做增强、不得阻塞内容显示、按钮操作或弹层关闭（不能 `opacity:0` 等动画事件才显示）；装饰动画在离屏 / 卸载 / `onCleanup` 时停止；可用可选的 `boolean` 参数提供「关闭动画」。参考网站：**21st.dev**（https://21st.dev ，如 `/community/components/s/hover-animation`、`transition-panel`、`hover-card`、`dialog`、`drawer`、`tabs` 等条目）搜索可借鉴的 hover / 过渡 / 弹层动效，只借鉴表现思路并按当前组件与站点风格重写，**禁止引入 framer-motion、外部脚本、图标库或 CDN 资源**（遵守 CSP 与平台依赖限制）。
- **图片素材获取顺序（参考图 → 公开图库 → 生图）**：组件需要展示图片（主图 / 轮播 / 图集 / 商品卡占位图 / 专辑封面 / 文章封面 / Logo / 背景 / 演示素材等）时，按顺序取素材：① **参考链接优先**——用户给了参考制作链接时，先读该页面的 HTML / CSS / 网络请求 / `srcset` / 背景图里的图片地址，能直接复用的就**直接用参考链接里的图片 URL** 作为组件默认素材（相对路径补全为完整 HTTPS，记录来源）；② **公开图库检索**——没有参考链接、参考链接里没有可复用图片、或图片地址复制不到 / 不能直链（防盗链、登录墙、临时签名地址、内联 SVG / 雪碧图等）时，到公开图库（如 Pinterest、Unsplash、Pexels、Pixabay 等）搜索风格匹配的图片并复用其 HTTPS 地址，优先授权清晰、无水印、可商用的素材，记录来源与授权；③ **生图兜底**——以上都拿不到时才调用当前可用的大模型生图能力（如 ImageGen 工具）按组件主题、风格与目标比例生成图片，保存到项目素材目录或上传到可访问的媒体位置后引用，并在交付说明注明为生成素材。无论哪种来源：默认图必须是可公开访问的 HTTPS 地址，禁止本机路径 / `blob:` / `data:` / `localhost` / 过期签名 URL（内联 SVG 图标例外）；图片保留为可编辑的 `image` 控件或字符串参数（`defaultParams` 填所选地址），不写死在 CSS / JS；受管位图按 `component-basics.md#image-width-contract` 补 `width`，外链保留原址；声明宽高或 `aspect-ratio` 并处理加载失败回退；授权、商标或肖像不确定的素材不做默认图，交付说明逐张记录来源。详见 [§6.2 图片素材获取顺序（参考图 → 公开图库 → 生图）](#image-sourcing)。
- **色彩蒙版不套全套**：定好模板与组件的风格、主色后，**不得把同一个颜色蒙版 / 滤镜套到全套组件**（统一的品牌色半透明罩层、整图 `filter: grayscale() / sepia() / hue-rotate() / saturate(0)`、`mix-blend-mode` 覆盖层，或所有区块共用同色 `::after`）。原因：商品图、专辑封面、主图、文章配图会被压掉本身颜色，整站发灰发脏、层次全丢，也不美观。要求：① **内容图片默认保持原色**——商品卡、专辑卡、评价图、详情图、图集等的图片不加色彩罩 / 去色滤镜，hover 只做 `transform`、阴影或边框变化；② **遮罩按组件与用途分别决定**，允许的用场只有：图片上叠文字的**局部渐变**遮罩（如 `linear-gradient(to top, rgba(0,0,0,.45), transparent 65%)`，不是整图纯色罩，正文对比 ≥ 4.5:1、大字与按钮 ≥ 3:1）、弹窗 / 抽屉 / 全屏菜单的模态遮罩、hover 或选中的轻微反馈层、不覆盖内容图片色彩的装饰层；③ **风格确实需要整体色彩处理时属于例外**（黑白画册、双色品牌海报、伙伴 Logo 统一灰度并在 hover 恢复彩色等），但只在需要的组件用、给商家可关 / 可调浓度的参数（`boolean` 或百分比 `integer`，默认保持原色或低浓度），并在交付说明写清覆盖范围与浓度；④ 颜色本身是卖点的商品（服饰、鞋包、饰品、家具、美妆色号等）任何位置都不加色彩罩或去色滤镜。`defaultParams`、字段 `default` 与 CSS 默认值保持一致。详见 [§6.5 色彩蒙版与图片本色](#color-overlay)。
- **配置项要相对完善（不能只有基础文字项）**：定好组件功能后，`paramsSchema` 要覆盖商家日常会调的配置面，**不得只暴露「标题 / 描述 / 数量」这类基础文字框**（例如商品列表组件只有 3 项文字，商家改不了列数、图片比例、配色、价格显示和交互，等于把装修工作推回代码）。按功能覆盖六类：内容与数据（数据源选择、数量、排序、筛选、显示哪些字段、跳转与图片、空态文案）、布局（桌面 / 平板 / 手机列数、卡片间距、圆角、图片比例、最大宽度、网格或横滑、对齐）、外观（背景 / 文字 / 强调 / 边框色、字号档位、按钮样式、遮罩浓度）、交互（动效开关与时长、自动播放、指示器与箭头、点击行为、分页或加载更多、折叠与吸顶）、业务开关（加购 / 立即购买 / 快捷加购、折扣标签、库存提示、评价摘要、订阅、社媒数组，需与 `functions` 一致）、文案与语言（标题、按钮、空态、单位；面向顾客用英文，字段标题用中文）。要求：展示类组件建议 ≥ 6 项、页面主体或复杂区块建议 ≥ 10 项（按功能取舍，不堆无意义字段）；**每项都必须真实生效**，样式类走 CSS 变量 / class / `data-*` 且改参数即时更新、纯样式改动不重新取数，不生效的字段不声明；控件用对（`color` / `image` / `link` / `enum`+`choices` / `integer`+`unit` / `boolean` / `array`+`itemTitleField`）；`paramsSchema.default`、`defaultParams` 与 CSS / JS 兜底值三处一致，数组字段也给 `default`；用 `showWhen` / `hiddenWhenSet` 与对象分组 + `propertyOrder` 减少噪音；同类组件参数面对齐；交付说明列出可配置项清单（字段名 + 中文标题 + 作用）并注明哪些值由接口决定。各组件类型的「应包含的主要调整项」以 `references/component-params-spec.md` 的清单为准：**不用面面俱到，但清单里该类组件的主要调整项要覆盖到**（独立站全部组件：公告、页头、页脚、悬浮客服、跑马灯、主图、轮播、图片、画廊、视频、网格、卡片、图文、文本、FAQ、信任徽标、合作伙伴、转化漏斗、空白、自定义代码、订阅、折扣展示、商品卡 / 列表 / 选项卡 / 轮播 / 单商品 / 详情、专辑卡 / 列表页 / 专辑详情 / 轮播、搜索、购物车页与抽屉、结账、支付结果、登录、个人中心、订单详情、客户评价、文章与博客列表 / 详情、404、维护页、其他页面）。详见[编辑器与运行约束](references/component-editor.md)、§6.6 与 `references/component-params-spec.md`。
- **页头 / 页尾 Logo 双端尺寸**：`category` 为「页头」或「页脚」的组件必须同时提供**电脑端 Logo 大小**和**手机端 Logo 大小**两个可调参数（`integer`，`title` 用中文如「电脑端标志尺寸（px）」「手机端标志尺寸（px）」，配 `minimum` / `maximum` / `default`，字段级 `x-editor` 加 `inputWidth:"narrow"`、`unit:"px"`），JS 读取 `context.params` 写入组件 CSS 变量或样式，桌面与 `width < 768px` 断点分别生效，`onParamsChange` 时原位更新；Logo 图片高度受该值控制、宽度 `auto` 保持比例，未设置 Logo 时回退品牌名文字。页脚同样支持 `logoUrl` 与双端尺寸。
- **页尾社媒图标内置 SVG**：页脚含社交媒体账号入口时，组件必须**内置**这些平台的 SVG 图标（24×24、`fill="currentColor"`、`aria-hidden="true"` 的内联 `<svg>`，通过 `createElementNS` 渲染，不依赖平台 PNG 路径、外部图标库或运行时请求），图标清单直接取自本 skill 的 `references/assets/social-icons/`（`icons.json` 为标识、名称、`viewBox`、路径数据；`*.svg` 为完整文件），AI 可在此基础上增删、改色或照搬。配置用 `socialLinks` 数组（`label` / `href` / `icon`），`icon` 用 `image-select` + `enum` + `choices`（`image` 用该 SVG 的 `data:image/svg+xml;base64,...` 缩略图），`defaultParams` 与字段 `default` 保持一致；渲染时校验 HTTP(S) 外链并设 `rel="noopener noreferrer"`，链接带 `aria-label` 或可见名称；未知 `icon` 跳过不渲染。**社媒范围只列海外主流平台**：独立站面向出海营销，`enum` / `choices` / `defaultParams` 里**不得出现国内平台**（微信、微博、QQ、哔哩哔哩、知乎等），图标库也不含这些标识；可选范围见 `references/assets/social-icons/README.md`（19 枚：Instagram、Facebook、X、YouTube、TikTok、Pinterest、LinkedIn、WhatsApp、Telegram、Threads、Discord、Vimeo、Snapchat、Reddit、LINE、Messenger 等）。
- **主图双端图片**：`category:"主图"` 的组件（主图 / 轮播）配置里**必须同时提供电脑端图片和手机端图片两个图片选择**（`desktopImage`、`mobileImage`，`x-editor.control:"image"`）。两端都上传时按断点各显示对应图片；**只上传电脑端时，手机端显示由电脑端图片按手机端比例裁切的结果**（容器用手机端比例 + `object-fit: cover`，默认居中裁切，可用 `object-position` 调整），不得在手机端隐藏图片或留空；只上传手机端时电脑端回退手机端图片。图片清空时撤下旧图，按 `component-basics.md#image-width-contract` 补 `width` 档位。
- **专辑列表不显示商品数量**：`pageType:"专辑列表页"` 的组件以及任何专辑列表 / 专辑卡片组件，**不得展示专辑内商品数量**（不读 `productCount` 渲染「N 件商品 / N products」等文案或角标），卡片只展示封面、专辑名、简介等可用信息；`sdk.collection.list` 返回的 `productCount` 仅作接口字段存在，不用于列表展示。`sdk.collection.detail` 的 `products.total` 只用于分页判断，不当作专辑卡片文案。
- **专辑副标题**：`sdk.collection.list` / `sdk.collection.detail` 的专辑对象提供 `subtitle`（专辑副标题，商家在专辑编辑中填写，`string | null`，未填写可能是 `null` / 空字符串 / 缺省）。专辑卡片、专辑列表页（`pageType:"专辑列表页"`）、默认专辑模块、专辑商品页 / 专辑详情在 `subtitle` 非空时用 `textContent` 在专辑名下方或卡片标题下展示副标题（单行省略、跟随卡片版式）；空值不渲染空元素、不占位；不得把 `description` 当副标题或写死文案；专辑组件仍不显示专辑内商品数量（`productCount`）。
- **专辑字段用 `getCollectionRoutes`（面板显示专辑名，不显示编号）**：需要按专辑读取数据的组件（按专辑拉商品、商品分组 / 选项卡、专辑轮播、专辑轨道等），「专辑」字段的 `x-editor.options` 必须用 `"getCollectionRoutes"`（保存专辑 `routeName`）：装修工作台只对它做了「按值查名称再显示」的处理，选完面板回显**专辑名**，且 `sdk.collection.detail({ routeName, page, size }, { signal })` 可直接使用。**不要用 `"options": "getCollections"`** —— 它保存专辑 ID 字符串，面板输入框会原样显示一串数字编号（如 `2136395248723972096`），也不能直接喂给 `collection.detail`。写法：`type:"string"`、`title:"专辑"`、字段 key 用 `collectionRouteName`、`x-editor: { control: "select", options: "getCollectionRoutes" }`（或 `control:"text"` + `allowCustom:false` 走选择弹窗）；默认值空串，空值按「全部商品」或隐藏处理。
- **专辑列表类组件必须多专辑增减**：制作专辑列表类区块组件（`category:"专辑"` 的专辑卡片 / 默认专辑模块 / 精选专辑 / 专辑网格 / 专辑横滑等；**不是** `pageType:"专辑列表页"` 的页面组件）时，配置里必须包含**可增减的多专辑数组**，让商家能选择多个专辑并添加 / 删除 / 上下移动排序，不能只给一个单专辑字段、也不能只显示一个专辑。写法：字段 key 用 `collections`，`type:"array"`、`title:"专辑列表"`（≤12 字）、`x-editor:{ itemLabel:"专辑" }`，`items:{ type:"object", properties:{ collectionRouteName:{ type:"string", title:"专辑", default:"", "x-editor":{ control:"select", options:"getCollectionRoutes" } } } }`；`defaultParams` 给 `collections:[{ collectionRouteName:"" }]`（数组字段与 `items.properties` 的 `default` 保持一致）。每项仍用 `getCollectionRoutes`（存 routeName，面板按值查名称显示专辑名），**禁止 `getCollections`**。JS 按数组顺序解析 `collections[].collectionRouteName`（兼容字符串项、去重、忽略空项），空数组 / 全空时回退 `sdk.collection.list` 全店专辑（受 `limit` 约束）或空态；从 `sdk.collection.list` 结果按 routeName 过滤排序或逐项 `sdk.collection.detail({ routeName })` 读取所选专辑，展示封面、专辑名、`subtitle` 副标题（非空才渲染），不显示 `productCount`。`pageType:"专辑列表页"` 仍展示全店专辑、不需要专辑选择器；按单个专辑取商品的商品轮播 / 商品选项卡 / 3D 专辑轮播保留单专辑数据源选择，不适用本条。
- **模板拼装 · 接口优先**：组件最终会拼装进同一套模板复用，**凡是接口能返回的内容优先从 SDK 接口读取**，不要写死会随店铺或数据变化的内容：店铺名与 Logo 用 `sdk.shop.info({signal})`，菜单用 `sdk.navigationData.get`，商品 / 专辑用 `sdk.product.page` / `sdk.collection.list` / `sdk.collection.detail`，文章 / 博客用 `sdk.article.*` / `sdk.blog.*`，币种用 `sdk.currency.*`；静态参数仅作兜底或商家可覆盖项，且不得覆盖真实接口数据（例如已配置菜单优先于手填链接）。这样拼成模板后无需批量改文案或数据。
- **支付结果页商品明细**：`category:"页面组件"` + `pageType:"支付结果页"` 的组件在模板风格允许的布局内展示买家购买的商品（商品图、商品名、规格、数量），数据必须来自订单查询接口，不得写死或编造。`sdk.paymentResult.read()` / `watch` 的状态结果只回传 `orderNo/status/currency/payAmount/checkoutRetryable/msg`，不含 `items`；商品明细用同一 SDK 的 `sdk.order.paymentResult({orderNo}, {signal})`（`orderNo` 由 `sdk.navigation.segment('/payment-result')` 取得）读取返回订单的 `items`（回退 `orderItems`），状态渲染、轮询与 `payment.succeeded` / `payment.failed` 分发由 `watch`（单次读取用 `read()`）负责。每行取 `productName`（商品名）、`skuName`（规格）、`image`（回退 `skuImage` / `productImage`）、`quantity`，可选 `productRouteName`（站内商品链接）；图片缩略图按 `component-basics.md#image-width-contract` 补 `width`（订单缩略图 64/96/128/192），商品名与规格用 `textContent`，规格为空不渲染空行；商品区（列表 / 卡片、间距、圆角、配色、字号）跟随当前模板与站点风格。代客订单非 draft 只返回 `orderNo/status/payAmount/currency`，`items` 缺失或为空时隐藏整个商品区（不显示占位商品）；商品查询失败保留状态区与手动刷新，商品区可重试或隐藏；装修预览用本地示例商品，不调用真实订单接口。刷新只更新状态区，保留 `payment-result-status-after` 插槽节点、商品区与操作组焦点。
- **体积**：单文件 ≤ 1 MiB；输入总大小 ≤ 2 MiB；单字段 ≤ 500000 字符；JSON 深度 ≤ 16、节点 ≤ 10000。
- **x-editor 必填**：`category`、`sdkVersion`、`loadingBox` 三档（`desktop` / `tablet` / `mobile`，每档 `{width, height}`，按组件真实首屏占位高度填，不是随手写 400；桌面 ≥1024、平板 768–1023、手机 <768，媒体查询写 `width < 768px` / `width < 1024px`）。
- **分类与页面类型**：分类只认 `paramsSchema` 根级 `x-editor.category`（不是文件顶层、字段级 x-editor 或 componentName）。
  - 普通组件 11 项：`公告栏` / `页头` / `页脚` / `主图` / `多媒体` / `专辑` / `商品` / `邮件订阅` / `店铺信任` / `文本` / `自定义`；不写 `pageType`。
  - 页面组件：`category:"页面组件"` ＋必填 `pageType`（`专辑列表页` / `全部商品页` / `专辑详情页` / `商品详情页` / `登入/注册页` / `个人中心页` / `订单详情页` / `文章页面` / `博客页面` / `支付结果页` / `404页面` / `其他页面`）。
  - 旧编号 `01-navigation`…`09-utility`、`uncategorized`、旧 `客户评价` 已 deprecated，新交付不用；`全部组件`、`全部类型` 只是筛选入口，不能当值。
- **functions**：`paramsSchema.x-editor.functions` 按实际承担的能力声明（27 项，见 `component.schema.json`）；页面类型为「其他页面」时必须声明主体功能（`cart`、`checkout`、`not-found`、`maintenance` 等）。
- **图片 width**：ShopCC 受管公开位图 URL 的展示位必须补 `?width=档位`（缩略图 64/96/128/192、商品卡 256–960、详情主图 640–1600、主图轮播桌面 960–2560）；按容器有效宽度 × DPR 选不小于目标的最小档；已有查询串用 `&`，已有 `width` 则替换；外部源、签名地址、`blob:`、`data:`、SVG 保留原址。见 `component-basics.md#image-width-contract`。
- **Rust 公开媒体缩图**：仅在站点明确启用 Rust 公开媒体缩图时，静态 JPEG / PNG 可在已有公开素材 URL 上设置单个 `w` 参数（如 `?w=480`），按 80 / 160 / 240 / 320 / 480 / 640 / 960 / 1280 / 1440 / 1920 向上匹配，最高 1920，等比缩小且不放大，原图链接不加宽度并保留其他参数；此能力为 Rust 独有，不同步到 Java，不要改写第三方、签名或私有素材 URL。非 Rust 站点仍按上条受管位图 `width` 规则。
- **代码**：`htmlCode` 只放组件正文片段（不含 doctype/html/head/body），用户文字用 `textContent` 写入；`cssCode` 选择器限定在组件作用域（`[data-component-key="<componentKey>"]` 或导入器补根的 `__ROOT__` 写法），不写 `body/html/*` 全局规则、不用固定 DOM ID；`jsCode` 是**函数体**，宿主注入 `context`（`root` / `params` / `sdk` / `signal` / `onCleanup`），不写 import / export / script 标签 / Vue·React 生命周期 / `ShopCC.register`；只从 `context.root` 查询 DOM；事件用 `{signal}`，定时器、观察器、`sdk.events.on` 返回值交给 `onCleanup`；异步回来先查 `context.signal.aborted` 和请求序号；多实例不共享可变全局状态；不调 `sdk.dispose()`。
- **首屏等待**：首屏关键数据在 `jsCode` 顶层 `await`（或 await 首次加载函数 / 异步 IIFE），不得 `void load()` 或脱离等待链；空数据、错误态也算初始化完成。
- **站内链接**：一律走 `sdk.navigation.navigate` / `bindLink` / `buildLink`；商品和专辑用 `routeName`，文章和博客用 `slug`，禁止用数字 ID 拼访客链接；不要把旧域名固化进组件或默认值。列表筛选 / 排序 / 页码需要刷新或分享时用 `sdk.navigation.updateQuery` / `replaceQuery` 写回地址栏、`sdk.navigation.query()` 读取（值为 `null` 删除，`undefined` 忽略）；登录回跳用 `sdk.navigation.loginPath()`。
- **金额**：整数分（最小货币单位）+ 币种；主币整数分才 `convertMinorUnits`，snapshot / 订单金额只 `formatMoney`、不再换算；历史订单保留 `order.currency`。
- **生命周期**：用 `context.signal` 取消请求；计时器、订阅、弹层、媒体在 `context.onCleanup` 或 signal 中释放。

## 2. 硬缺口禁止（官方点名，新制与改造一律不许复现）

1. **禁止空事件桩**：订了 `cart:open` / `cart:changed` / `auth:changed` / `auth:expired` / `currency:changed` 就必须真业务（开抽屉、刷角标、清会话、改价），不许空函数或只打日志。
2. **页头组合要闭环**：有购物车角标就订 `cart:changed` 并读 `cart.get` / `snapshot`；声明抽屉或响应加购开抽屉时，`cart:open` 必须打开真抽屉；有账户入口就订 `auth:changed` + `auth:expired`；有币种控件就订 `currency:changed`。
3. **SKU 按属性 ID + 值 ID 映射（不再用下标）**：`skus[].specs` 的键是 `attr[].id`、值是该组 `attr[].values[].id`；用 `specs[String(attr.id)]` 读值 ID 再到该组 `values` 找同 `id` 项（值 ID 只在所属属性内唯一，不能当数组下标；旧数据按组名 / 组下标存储时可兜底）；禁止用规格显示名拼 SKU、禁止假定组合都存在；无效组合、售罄、超库存都禁用购买。
4. **结账不许省进阶契约**：必留 `checkout-summary-after`、`checkout-payment-after`；返回购物车/继续购物走 `sdk.navigation.requestExit`；启用邮包险要 `data-checkout-insurance` + `mountInsurance`；要地区联想接 `states` / `cities`；承担活动联动用 `createActivitySource`。
5. **商品询问带附件**：启用访客询问且支持附件时，`sdk.guestMessage.submit` 与 `sdk.guestMessage.image` 都要实现，覆盖文件限制、失败与防重复。
6. **购物车抽屉可关可恢复焦点**：手动与 `cart:open` 都能开，`cart:changed` 刷新，Escape/遮罩可关，关闭后焦点回原位；槽用 `cart-drawer-items-after`、`cart-drawer-summary-after`。
7. **插槽与 functions 一致**：验收表要求的槽必须落在稳定 DOM 位置，刷新/切步/切 SKU 时保留节点；`functions` 只声明真正实现的能力。
8. **`valid: true` ≠ 契约完成**：Admin2 / `validate_component` 只证明 Schema，必须另做模拟宿主与业务交互，三项验收（Schema / 模拟宿主 / 真实工作台）分别记录通过、失败或未执行。
9. **`runtimeReview` 检查**：工具返回的 `checks` 中 `NOT_RUN` 只表示静态检查，不能当交互或交易通过；遇到 `COMPONENT_TRACKING_REVIEW` 先核对目标宿主已接管的事件，宿主未接管时不要删除旧组件对应的事件调用。
10. **结账会话**：只用宿主 `createSession` / `createAssistedSession`（calculate → submit，卸载 dispose），不自行调用 `order.createV2` 或自写创单；缺少会话方法时停止提交并提示宿主未升级；提交前扩展使用 `mountExtensions` / `accepted()`，未配置时不渲染空白说明区。
11. **支付结果监听**：自动刷新用 `paymentResult.watch`（单次用 `read`），`onState` 的 error / timeout 不作失败处理，只读核实用 `inspect`，状态分类用 `state(status)`；预览不启动监听。

## 3. 关键契约速记

- **菜单**：`menuNavigationId`（`type:"string"`，`title` 固定「商店菜单」且排在配置面板最右侧第一位，`x-editor.control:"select"`，`x-editor.options:"getMenuNavigations"`，默认空串）→ `await sdk.navigationData.get({id}, {signal})` 返回 `{id, name, menu}`，从 `result.menu` 取条目，按 `children` 递归，链接优先 `resolvedLink`；未选、为空或失败时保留独立入口并给配置提示；切换菜单时旧结果不能覆盖当前选择。页头主元素 `<header data-storefront-header>`，页脚主元素 `<footer data-storefront-footer>`。
- **加购 / 购物车**：`await sdk.cart.add(skuId, quantity)`；成功后需要时 `sdk.cart.open()`；订阅 `cart:open` / `cart:changed`（`sdk.events.on` + `onCleanup`）；`sdk.cart.snapshot({signal})` 返回 `{items, currency, subtotalCents}`。非商品详情页组件的加购：多 SKU 商品先弹适配组件风格的 SKU 选择弹窗（可关闭、遮罩、Esc、焦点归还），完成规格映射与库存 / 数量校验后再 `sdk.cart.add`；单 SKU 才允许直接加购。
- **购物车改数量价格同步**：购物车页面与购物车抽屉里修改商品数量时，价格必须同步增加 / 减少，不能只改数量输入框或角标。数量控件变化（`change` 或步进按钮）调用 `await sdk.cart.update(skuId, quantity)`（数量为 0 或点移除用 `await sdk.cart.remove(skuId)`）；**成功后必须重新读取 `sdk.cart.snapshot({signal})` 并重绘**：单行金额 = `unitPriceCents × quantity`、小计 = `subtotalCents`（或勾选时有效选中行 `unitPriceCents × quantity` 之和），用 `sdk.currency.formatMoney` 格式化一次、不再 `convertMinorUnits`；不能只用旧快照的 `unitPriceCents` 或旧 `subtotalCents`，也不能只依赖 `cart:changed` 事件（事件到达时同样刷新，成功后主动刷新与事件刷新共用请求序号，旧结果忽略）。更新期间禁用该行控件防重复，失败回滚数量显示并保留原价格与可重试提示；勾选结算时改数量后同步重算已选小计。
- **价格 / 币种**：`sdk.currency.list` / `getCurrent` / `setSelected` / `convertMinorUnits` / `formatMoney`；依赖币种的组件响应 `currency:changed`。
- **地址 / 国家地区**：`sdk.country.list({signal})`（显示 `name`、提交 `code`），州省城市用 `sdk.country.states({country, query, limit}, {signal})` / `sdk.country.cities({country, stateId, query, limit}, {signal})`；必须保留手填，国家变化清空旧州/城市、州变化清空旧城市 ID，防抖并隔离迟到响应。
- **商品与专辑**：`sdk.product.detail({routeName}, {signal})` 返回商品对象含 `subtitle`（商家填写的副标题字符串，未填写为空串；展示用 `textContent`，空值按业务兜底）；商品详情页组件必须展示 `subtitle` 副标题与真实星级（`sdk.review.summary` / `sdk.review.v2.summary`），组合销售或多 SKU 时规格区限高滚动或折叠收纳，不能满屏铺开；`sdk.product.page({keyword, page, size}, {signal})`、`sdk.collection.list` / `detail({routeName, page, size}, {signal})`（专辑对象含 `subtitle` 专辑副标题，未填可能为 null / 空串 / 缺省；分页在 `products.records`）；全店标签用 `sdk.tag.list({}, {signal})`，商品联想 / 快速跳转用 `sdk.product.titles({}, {signal})`；心愿单用 `sdk.wishlist.has(productId)` / `sdk.wishlist.toggle(productId)`（仅当前浏览器本店范围，不同步账户）；列表筛选参数沿用 `q` / `page` / `sort_by` / `filter.p.tag_id` / `filter.v.price.gte` / `filter.v.price.lte`（跳转默认不携带这些参数及 `variant` / `return_to`）。商品详情组件不内嵌客户评价列表；客户评价由独立的客户评价组件承担。商品详情顶部价格 = 当前 SKU 单价 × 数量（现价与划线原价都乘数量），SKU 切换、数量 `input`/`change`、币种变化都要重算，`bindPrice` 用 `binding.update(sku.price * count)`。SKU 规格按 `attr.id` → `values[].id` 映射 `skus[].specs[String(attr.id)]`（值 ID 不是数组下标，见 §6.19）；商品列表需显示可选标签用 `sdk.product.listPage`（`{total, records, availableTags}`），商品 / 专辑 / 规格 / 订单编号保持字符串（不 `Number()`）；声明式商品组件（`businessBinding`，`jsCode` 必须为空串）、精简组件 `compact/` 与 `ShopCC.managedCommerce(sdk).product` 仅在目标宿主确认支持时使用（§6.19）。专辑配置字段用 `x-editor.options:"getCollectionRoutes"`（存 routeName，面板按值查名称显示专辑名；不要用 `getCollections`，它存专辑 ID、输入框只显示数字编号）。专辑列表类区块（非「专辑列表页」）的配置必须是可增减的多专辑数组（`collections`，每项 `collectionRouteName` 用 `getCollectionRoutes`），空数组回退 `sdk.collection.list`。

- **套餐与套餐组合（只读）**：`sdk.bundle.detail({routeName}, {signal})` 返回 `{id,name,routeName,href,images,description,currency,version,startsAt,endsAt,pricingMode,groups,tiers}`；`sdk.bundle.comboDetail({routeName}, {signal})` 返回 `{id,name,routeName,href,kind,images,description,version,available,members}`。所有编号用字符串；价格 = `basePrice + extraPrice × 件数`，套餐 `currency` 可能不同主币；选择满足 `requiredQuantity / minQuantity / maxQuantity / allowRepeat / available`；404 显示不可用；链接用 `href`；**只读，不能加购 / 不拆 SKU 进购物车 / 结账会话不接收套餐**；优惠试算走 `bundles` 输入。速查与示例见 §6.1。
- **客户评价组件**：`category:"店铺信任"`、`functions:["reviews"]`；按 `/products/{routeName}` 解析商品 ID，调用 `sdk.review.page`（或 `sdk.review.v2.page`）读取评价；有评价显示真实评价，空评价回退内置虚拟评价；默认电脑端 4 列 × 最多 4 条、手机端 1 列 × 最多 4 条；必带 View all reviews 按钮：`modal` 模式弹窗展示全部评价（含图片、星级）并有关闭按钮，`inline` 模式平铺展开并带 Collapse reviews 收起按钮。
- **真实评价**：公开列表用 `sdk.review.summary` / `page` / `allPage`；`sdk.review.v2.summary` / `v2.page` 多出 `source`、`verified`、`auditStatus`、`skuName` 与商家回复，`rating` 是 1–5 的分组上界（5 表示 4.5–5 星，支持半星）。只有服务端校验过的购买评价才能显示「已购买 / Verified」标识。订单内评价（订单详情页组件必做，仅已送达订单且本人可评，资格以服务端为准，必须支持星级、文字与图片上传）：默认订单详情用 `sdk.review.mountOrder(context, order)`；自有布局用 `sdk.review.v2.order({orderId}, {signal})` 取 `eligible`、稳定 `itemKey`、已评价行的 `reviewId` 与 `moderation`，再 `sdk.review.v2.submit({orderId, itemKey, rating, content?, uploadIds?}, {signal})`；图片 `sdk.review.uploadPhoto(file, orderId, {signal})` 最多 5 张；账户页待评价数 `sdk.review.v2.orders({orderIds}, {signal})`。`orderItemIndexes` 是原订单商品数组的零起始下标，据此绑定行，不得用数字商品 ID / 大编号 SKU 反推。提交后为待审核，不得直接插进公开列表；删除已评价用 `sdk.review.v2.remove({reviewId}, {signal})`（`reviewId` 取自 `review.v2.order` 返回行），没有 `reviewId` 不显示删除。
- **结账**：单页 / 多步结账按 `checkout-integration.md`，优先直接使用宿主会话 `sdk.checkout.createSession({signal, insuranceEnabled, recovery?, insuranceService?})` / `createAssistedSession(signal)`，`calculate` → `submit`，卸载时 `dispose()`，读取上下文用 `sdk.checkout.snapshot({signal})`；缺少会话方法时停止提交并提示宿主未升级，禁止自写创单。旧版 `checkout/shopcc-checkout.js` 适配层（1.0.0）仍保留且委托同一宿主会话，不再是唯一接入方式。返回购物车 / 继续购物 / 离开结账走 `sdk.navigation.requestExit`；`sdk.checkout.paymentTarget(result)` 解析支付动作（`iframe` / `redirect` / `result`）；拉单模式用 `sdk.checkout.assisted.enabled()` / `get()` / `deliveryOptions()`；提交前扩展走 `sdk.checkout.mountExtensions(actions, transactionExtensions)` + `accepted()`。

- **结账埋点与广告像素**：SDK 自动记录页面浏览、商品浏览、加购、付款尝试、下单像素与成交（`purchase` 由服务端确认付款成功生成），组件不要补发、不加载广告脚本；`checkout_start`、`contact_submit`、`address_add`、`shipping_select`、`payment_select`、`cart_update` 按 `checkout-integration.md#checkout-tracking` 调用 `sdk.tracking.track(eventType, data)`（适配层 `checkout.track`）；金额用最小货币单位；姓名、邮箱、电话、完整地址不进入埋点；预览与代客结账不发；部分店铺宿主接管时 SDK 会忽略同名调用，按表调用不重复计数。速查见 §6.18。
- **支付结果页**：需要自动刷新用 `sdk.paymentResult.watch({signal: context.signal, onState, onBusy})`（首次立即查询，返回 `ready` / `refresh()` / `dispose()`，宿主管理轮询、可见性、终态和事件；配置 `intervalMs` / `maxWaitMs`）；单次读取用 `sdk.paymentResult.read(renderResult, {signal: context.signal})`（SDK 从 `/payment-result/{orderNo}` 自取单号并校验归属）；插件只读核实可用 `sdk.paymentResult.inspect({signal})`，状态分类用 `sdk.paymentResult.state(status)`，`onState` 的 error / timeout 无 result 不得当支付失败。存量未改造组件才用 `sdk.order.paymentResult({orderNo}, {signal})`。插槽 `payment-result-status-after` 必留在状态说明后、操作组前；局部钩子 `sdk.paymentResult.onPaymentSuccess` / `onPaymentFailure(handler, {consumerId, signal})`，`consumerId` 用组件 Key + 行为名。订单商品（商品图、商品名、规格、数量）不在 `read()` / `watch` 状态结果里，用 `sdk.order.paymentResult({orderNo}, {signal})` 返回的 `items` 读取，按模板风格渲染并判空。
- **页头 / 页尾 Logo 与社媒**：Logo 大小用 `logoDesktopSize` / `logoMobileSize` 两个 `integer` 参数（`unit:"px"`、`inputWidth:"narrow"`），JS 写入 CSS 变量并在 `width < 768px` 断点切换；页尾社媒用 `socialLinks`（`label` / `href` / `icon`）+ 内置内联 SVG，图标取自 `references/assets/social-icons/icons.json`（24×24 `currentColor` 路径），`icon` 用 `image-select` 的 base64 SVG 缩略图。
- **主图 / 专辑列表**：主图必须同时有 `desktopImage`、`mobileImage` 两个图片选择，只填电脑端时手机端用电脑端图按手机端比例 `object-fit: cover` 裁切；专辑列表页与专辑卡片不渲染 `productCount` / `products.total` 商品数量文案。模板拼装场景优先用接口数据（`sdk.shop.info`、`sdk.navigationData.get`、`sdk.collection.list` 等），静态参数只做兜底。
- **账户 / 订单**：`sdk.auth.sendCode({email}, {signal})`、`verifyCode({email, code}, {signal})`、`me({signal})`、`logout()`；`sdk.customer.profile({}, {signal})`、`updateProfile({name?, phone?, birthday?}, {signal})`（`email` 不可改）、`addresses({}, {signal})`、`address.save({id?, ...address}, {signal})`、`address.delete({id}, {signal})`（仅本人地址，地址可省略的 country / state / city 传 null；默认地址走原 `customer.profile().address`）；`sdk.order.list({page, size}, {signal})`、`detail({id}, {signal})`、`shipment({orderId}, {signal})`；待付款订单可由顾客确认后 `sdk.order.cancel({id, reason?}, {signal})`（仅待付款 / 未付款，成功后刷新详情）。
- **文章 / 博客**：`sdk.article.detail({slug}, {signal})`、`sdk.blog.detail({slug}, {signal})`，列表用各自 `page({page, size}, {signal})`。正文用 `renderSafeHtml`。
- **邮件订阅**：`await sdk.newsletter.subscribe({email}, {signal})` 返回 `{status}`，区分 `subscribed` / `already_subscribed`。
- **优惠活动**：`sdk.discount.apply({currency, items, discountCodes}, {signal})` 做购物车/抽屉优惠码试算；活动查询用 `discount.activity` / `productActivities` / `pageActivities` / `checkoutActivities`（见 `discount-activities-guide.md`）。
- **访客偏好**：`sdk.preferences.get('theme')` / `set` / `onChange`（键小写字母开头，≤64 字符；值 ≤1024 字符，只存非敏感展示偏好）。
- **吸顶（宿主协议）**：只在 `paramsSchema` 根级 `x-editor.sticky = {enabledField, offsetField}` 绑定根级布尔与 `0–1000` 整数偏移字段；由宿主设置 position/top/z-index，组件不写 position/sticky 或滚动监听。参考 `examples/v2-open-host-sticky-bar.json`。
- **数字控件**：`number` / `integer` 原生声明，配 `minimum` / `maximum` / `multipleOf`；字段级 `x-editor` 可加 `unit`（≤16 字，纯展示）与 `inputWidth`（`narrow` / `half` / `full`）；带 enum 的数字字段仍是 select。
- **色板**：颜色与渐变起止色用 `type:"string"` + 字段级 `x-editor.control:"color"`，宿主提供统一色板，作者不自建取色器。
- **控件与动态来源**：可用 control —— `text`、`textarea`、`string`、`code`、`number` / `integer`、`range`、`boolean`、`select`（+`enum` / `choices`，多选 `multiple:true`）、`color`、`gradient`、`time`、`richtext`、`image`（多图用 `array` + `multiple:true`）、`link`、`product-picker`、`spacing`、`tag-chips`、`tags`、`array`、`object`、`image-select`、`image-multiselect`。`x-editor.options` 动态来源白名单：`getProducts`、`getCollections`、`getCollectionRoutes`、`getArticles`、`getBlogs`、`getMenuNavigations`、`getEmailTemplates`、`pages`、`media`、`getDiscountActivities`；ID 一律字符串。禁止 `$ref` / `oneOf` / `anyOf` / `allOf`；枚举默认值在 `defaultParams`、字段 `default`、数组 `items.default` 三处保持一致；编辑器最多递归 8 层。
- **前台图标与下拉面板**：指示性图标用内联 `<svg>`（`viewBox`、`fill="none"` / `currentColor`、`aria-hidden="true"`），不用系统字体符号 / Emoji / 图标字体；下拉面板用绝对定位的自定义列表（与触发按钮同宽或按内容、显式 `z-index`、`max-height` + 内部滚动），选中态、hover、focus-visible 按组件主题变量适配；不要使用原生 `<select>` 弹层，展开 / 收起同步更新 `aria-expanded`，选项用 `role="option"` 与 `aria-selected`。
- **插件插槽**：在价格后、规格后、主要操作区后等语义位置放 `data-plugin-slot="槽名"` 空容器；只预留、不搬运现有插件；空槽不得有占位、边距或最小高度；同名槽每页只取第一个。
- **翻译**：组件不逐个调翻译接口；异步渲染的文案必须落到可观察的普通 DOM，供全局翻译接走。
- **商品专属配置**：`paramsSchema` 根级 `x-product-config`（`configKey` / `schemaVersion` / `fields`），`defaultParams` 设 `productConfigMode:"uniform"`；JS 用 `context.sdk.product.componentConfig.resolve({routeName, configKey, schemaVersion, mode, defaults: context.params}, {signal})` 读 `result.values`；自建编辑界面用 `get` / `save` / `remove`（`save` 整份替换 values，先合并 `get` 的原始 values 并用最新 `version`）。
- **预览与健壮性**：先画静态骨架再请求数据；无数据 / 失败 / 不支持都不能白屏；但不得因为预览统一禁用加购或塞「Preview only」提示。普通参数变化用 `context.onParamsChange` 原位更新并返回 `true`。禁止无限重试、未处理 rejection、`eval/new Function`、内联 onclick。
- **能力不足**：缺少对应控件 / SDK / 授权时，明确说明缺什么、目前支持什么、需要项目方补充什么，给替代方案，不静默降级；缺接口资料就说「缺少接口契约，暂时无法确认」。
- **参考网站完整采集门禁**：用户给出 Shopify 主题 / 参考网站链接要求还原整套模板或区块时，禁止只采首屏、详情、全部商品与页脚，或只记录区块名 / 高度列表就按印象收尾；必须按 `references/reference-site-collection.md` 完成：锁定准确 preset 与真实 demo origin（`View demo` 按钮可能只激活页内缩放 iframe、不新开标签）、双端（桌面 1440×900 / 手机 390×844，CDP 固定视口，禁用 `fullPage` 截图）各自独立的区块清单、逐区块逐屏截图（高区块按重叠分段、滚动叙事块按进度 0/25/50/75/100% 多帧）、计算样式与 `:root` 变量、交互态与内页路由审计；每张截图必须实际打开看过并确认无弹窗/遮罩、无破图截断后才标 `verified`；弹窗先单独截图存档再关（延迟/滚动/切换手机视口都会再触发）；纯展示模块也要做成可配组件，禁止通用骨架替代；配色按实测分布落地（如青柠 `#d3f285` 只是公告/底线/标签/倒计时点缀，不是全站主色）。
- **工作台「基础设置」偏好基线**：按 §6.20 与 `references/reference-site-collection.md` §12 落字段——根 `x-editor.propertyOrder` 显式排序（数据/内容 → 布局/显示方式 → 开关/交互 → 文案 → `background` / `textColor` / `accentColor` / `contentWidth` / `spaceY`）；下拉 `enum` + `x-editor.choices` 双写（中文 label、英文保存值）；数组一律 `items:{type:"object"}`（禁原始字符串数组），同时写 `x-editor.itemLabel` 与指向 `title`/`label` 的 `itemTitleField`，并给完整 `items.default`；`showWhen` 两边都读 `x-editor.showWhen`，但官方读 `value`、小金工作台读 `equals`（只写其一会导致另一侧永久隐藏）——核心/常用字段常显并由 JS 按开关渲染，必须条件显隐时用 `{"field":"...","value":x,"equals":x}` 且双端实测，不依赖 `hiddenWhenSet`；不写字段 `description`；`x-product-config.fields` 是字段 key 字符串数组、`defaultParams.productConfigMode:"uniform"`；通用组件默认值保持干净中立（`brandName:"Kimberdy"`、`logoUrl:"https://kimberdy.top/favicon.svg"`、`collectionRouteName:""`、公开 HTTPS 图），不把线上实例/参考站残留（`SoleDuo`、`STRIDE`、`mock-nav-header`、`best-sellers`、参考站 CDN 图）当默认；仅当参考截图存在或用户指定时做显式参考覆盖（如 `精选专辑` `showCount` 默认开启可关、`showSubtitle` 默认关闭可开）。

## 4. 分册索引（按任务选读）

| 场景 | 必读 |
|---|---|
| 任何组件 | `references/component-basics.md`、`references/component.schema.json`、`references/component-implementation-checklist.md` |
| 查逐页 / 逐组件验收表 | `references/storefront-acceptance.md`（`#page-checklist` 9 必做 + 8 选做 + 8 扩展入口；`#component-checklist` 五项约束） |
| 想看别人怎么接 | `references/ai-checklist-bundle/README.md` 与 `components/ai-checklist-*.json`（62 个，只作结构参照，禁止复现其硬缺口） |
| 参数、控件、试稿 | `references/component-editor.md`、`references/component-params-spec.md`（独立站各组件主要配置项清单）、`references/trial-preview-guide.md` |
| 页头、页脚、导航、搜索入口 | `references/component-navigation.md`、`examples/v2-open-menu-footer.json` |
| 页尾社媒 SVG 图标 | `references/assets/social-icons/icons.json`（19 枚 24×24 `currentColor` 路径 + `*.svg` 完整文件，**只含海外主流平台**，可增删改色或照搬） |
| 购物车、加购、迷你购物车、页头抽屉、赠品 | `references/component-cart.md`、`component-navigation.md#header-contract` |
| 商品卡片 / 列表 / 搜索 / 专辑、商品详情、真实评价、客户评价组件 | `references/component-catalog.md`、`references/product-component-config-guide.md` |
| 商品接口更新（SKU 映射 / 商品分页 / 受管运行时 / 声明式元素组件 / 精简组件） | 本文件 §6.19、`references/component-catalog.md#product-detail-contract`、`references/component-basics.md`、`references/component-compact.schema.json`、`references/compact/product.detail.json` |
| 套餐 / 套餐组合（只读） | `references/component-catalog.md#catalog-bundles`、本文件 [§6.1](#bundles) |
| 结账、支付结果 | `references/component-payment.md`、`references/checkout-integration.md`、`references/checkout/shopcc-checkout.js`、`examples/v2-open-checkout-sdk.json`、`examples/v2-open-payment-result-page.json` |
| 登录注册、个人中心、订单、物流 | `references/component-account.md` |
| 文章、博客、政策正文 | `references/component-editorial.md` |
| 公告、主图、图文、媒体、轮播、FAQ、404、维护 | `references/component-display.md` |
| 邮件订阅、带订阅的页脚 | `references/component-subscription.md` |
| 价格、币种、翻译、插件插槽 | `references/component-shared.md` |
| 优惠活动 | `references/discount-activities-guide.md` |
| 地址、国家地区、州省城市 | `references/address-regions-guide.md`、`examples/v2-open-country-fields.json`、`examples/v2-open-region-fields.json` |
| 吸顶 / 数字尺寸参数 | `references/component-editor.md`、`examples/v2-open-host-sticky-bar.json`、`examples/v2-open-number-field.json` |
| 把已有设计 / 源码 / 截图转成组件 | `references/export-conversion-guide.md` |
| 参照 Shopify 主题 / 参考网站链接做整站模板（采集证据、逐屏还原、STRIDE 风格） | `references/reference-site-collection.md`、本文件 §6.20、`references/component-params-spec.md`、`references/export-conversion-guide.md` |
| 工作台「基础设置」/ 跨工作台面板字段（枚举双写、数组命名、`showWhen`、`x-product-config`） | 本文件 §6.20、`references/reference-site-collection.md` §12、`references/component-editor.md`、`references/product-component-config-guide.md` |
| 查 SDK 方法与接口契约 | `references/sdk-quick-reference.md`、`references/sdk/2.26.0/shopcc-sdk-v2.d.ts`、`references/storefront-v2-sdk-api-reference.md`、`references/api-controllers.ts` |
| 不确定从哪开始 | `references/llms.txt` |

其他要点：`references/ai-guide.md` 是完整长指南（含 4.5 分类、5.x 业务章节），与分册冲突时以分册和 Schema 为准；`references/sdk-version-history.md` 看 SDK 演进与同版替换记录；`references/component.schema.json` 是机器格式校验（根字段 `additionalProperties:false`，`minimumSdkVersion` 仅 `2.26.0`）。

## 5. 交付前自检

1. JSON 可解析；只用标准根字段；代码转义正确。
2. Key 与 CSS 作用域一致；无全局样式、外链脚本、`eval/new Function`、内联 onclick。
3. 每个参数都有 `type` / `title` / `default` 且与 `defaultParams` 一致；每项参数真实生效；空数组 / 未配置不报错。
4. 每个 control 在白名单内、值形状正确；动态来源没有把 `getCollections` 的 ID 当 `routeName`。
5. `jsCode` 是函数体；资源可清理；有加载 / 空态 / 错误 / 取消态；首屏顶层 `await`。
6. `minimumSdkVersion` 与 `x-editor.sdkVersion` 都是 `2.26.0`；没有编造的 SDK 方法或接口字段。
7. `x-editor.loadingBox` 三档齐全、`width` / `height` 合法且与真实首屏高度相符。
8. `x-editor.category` 用中文分类；页面组件必须带 `pageType`，普通组件不带；不写旧编号或 `全部组件` / `全部类型`。
9. 页面组件（尤其「其他页面」）已按实际能力声明 `x-editor.functions`，与实现和插槽一致。
10. 图片展示位都带 `width` 档位；外链 / 签名 / `blob:` / `data:` / SVG 未被误加参数。
11. 涉及评价：「已购买」只认 `verified`；订单内评价走 `mountOrder` 或 `review.v2.order` + 稳定 `itemKey`；提交后不直接插进公开列表。
12. 上线必接项按 `references/storefront-acceptance.md` 自查；回报时三项验收（Admin2 Schema / 模拟宿主与业务 / 真实工作台）分别写「通过 / 失败 / 未执行」。
13. 语言分工：组件前台展示文案全英文；后台配置面板的 `componentName`、字段 `title` / `label`、选项显示文案与分组 / 操作提示全中文；参数 Key、枚举 `value` 保持英文原名。
14. 前台指示性图标全部为内联 SVG（无 Emoji / 图标字体 / 字符箭头）；下拉框为自定义面板并适配组件风格（含 hover / 选中 / 聚焦、键盘与外部点击关闭），没有使用浏览器原生 `<select>` 弹层。
15. 非商品详情页组件的加购：多 SKU 商品先弹出适配组件风格的 SKU 选择弹窗（可关闭、焦点归还、键盘与窄屏可用），选到有效 SKU 后才调用 `sdk.cart.add`；只有单 SKU 才允许直接加购。
16. 商品详情页组件已包含真实星级与副标题（空值有兜底）；组合销售 / 多 SKU 的 SKU 区已做限高滚动或折叠收纳，没有铺满整屏或把购买操作挤出视口。
17. 订单详情页组件已接入客户评价：仅已送达订单展示可提交入口，支持星级、文字评价与图片上传（`sdk.review.uploadPhoto` 最多 5 张，`uploadIds` 提交，支持预览 / 移除 / 失败重试）；资格、`itemKey`、`orderItemIndexes` 来自服务端，提交后不直接插进公开列表。
18. 支付结果页已按模板风格展示订单商品（商品图、商品名、规格、数量）：明细来自 `sdk.order.paymentResult` 返回的 `items`（`read()` 不含），`items` 缺失 / 为空时隐藏商品区不占位；缩略图带 `width` 档位，规格为空不渲染空行，代客订单与查询失败不伪造商品。
19. 页头 / 页尾组件已提供电脑端与手机端 Logo 大小参数（`integer` + `unit:"px"`），桌面与 `width < 768px` 断点分别生效，`onParamsChange` 原位更新，宽度保持比例。
20. 页尾含社媒账号时已内置内联 SVG 图标（取自 `references/assets/social-icons/`，24×24 `currentColor`，非 PNG / 图标字体 / 外链），`icon` 选择器为 `image-select` + `enum` + `choices`，未知标识跳过，外链校验并带可访问名称；**选项与默认值里没有国内平台（微信 / 微博 / QQ / 哔哩哔哩 / 知乎）**。
21. 主图 / 轮播配置同时包含电脑端图片与手机端图片两个选择；只填电脑端时手机端按手机端比例裁切显示电脑端图片（`object-fit: cover`），不隐藏、不留空。
22. 专辑列表页与专辑卡片没有显示专辑商品数量（不渲染 `productCount` / `products.total` 文案或角标）。
23. 模板复用场景已优先使用接口返回内容（`sdk.shop.info`、`sdk.navigationData.get`、`sdk.collection.list` 等），静态参数仅作兜底且不覆盖真实接口数据。
24. 制作了商品详情页组件时已同步交付独立的客户评价组件（`category:"店铺信任"`、`functions:["reviews"]`）；商品详情组件内没有客户评价列表 / 评价图片 / 查看全部评价按钮或弹窗。
25. 客户评价组件：接口有评价显示真实评价、空评价显示虚拟评价（虚拟评价不标 Verified）；电脑端 4 列最多 4 条、手机端 1 列最多 4 条；有 View all reviews 按钮，弹窗模式带关闭按钮（含 Esc / 遮罩 / 焦点归还），平铺模式带 Collapse reviews 收起按钮，全部评价含图片与星级。
26. 商品详情顶部价格已按数量计算（当前 SKU 单价 × 数量，划线原价同样 × 数量）：`update()` / 价格渲染函数读取数量控件，数量 `input` / `change` 事件触发重算，切换 SKU 与币种变化也按当前数量重算，不会只显示单价。
27. 购物车页面 / 抽屉改数量后价格已同步：调用 `sdk.cart.update` / `remove` 成功后重新读取 `sdk.cart.snapshot` 并重绘，单行金额 = `unitPriceCents × quantity`、小计用新 `subtotalCents`（勾选时用有效选中行合计），只 `formatMoney` 不二次换算；更新中禁用控件、失败回滚数量并提示重试。

28. 订单详情页评价支持修改与删除：回显来自重新读取的 `sdk.review.v2.order`（不靠前端 / `localStorage` 标记）；「修改评价」预填原星级 / 文字 / 图片并用同一 `itemKey` 覆盖提交，不追加第二条、未改图片时不清空原图；删除按钮只在已评价行返回字符串 `reviewId` 且 `sdk.review.v2.remove` 可用时渲染，调用 `remove({reviewId}, {signal})` 成功后重新读取回显；不把 `itemKey` / 商品 ID / SKU 当 `reviewId`，也不用本地隐藏伪装删除；失败保留原内容并可重试。
29. 制作了个人中心页组件时，「我的评价 / 待评价」入口为选做项：数据来自 `sdk.order.list` + `sdk.review.v2.orders({orderIds})` 的真实计数，入口跳 `/account/orders/{id}`；接口不回历史内容时不伪造评价列表；有 `boolean` 参数可关闭；未登录 / 无订单 / 请求失败时隐藏或空态，会话变化后重新读取。

30. 商品 / 专辑网格组件的列数参数 2 / 3 / 4 每一档都有对应 CSS 规则（含桌面默认 3 列 `repeat(3, minmax(0, 1fr))`），JS 写入 `data-cols` / class 且非法值回退 3 列，参数变化不重新取数；平板与手机在媒体查询定义列数；逐个切换 2 / 3 / 4 列在三档宽度验证，桌面 3 列没有退化成单列、4:5 图片不再占满整行。
31. 手机端（`width < 768px`）商品 / 专辑卡片网格为 2 列（`repeat(2, minmax(0, 1fr))`），横滑卡片每屏约 2 张；标题最多 2 行截断、次要信息收敛、触控目标 ≥ 40px、无横向溢出，`loadingBox.mobile` 与手机端实际首屏相符；客户评价组件保持 1 列 × 最多 4 条。
32. 组件包含克制的过渡动画（卡片 hover 抬升 / 图片微缩放、按钮 hover / active 按压、展开收起 / 弹窗 / 抽屉进出场等），只用内联 CSS `transition` / `@keyframes`，没有 `transition: all`，有 `prefers-reduced-motion: reduce` 降级，静态初态可见、动画不阻塞内容显示与弹层关闭，未引入 framer-motion / 外部脚本 / 图标库或 CDN。

33. 组件所需图片按「参考链接直接复用 → 公开图库检索复用 → 生图兜底」顺序取得；默认图为可公开访问的 HTTPS 地址（无本机路径 / `blob:` / `data:` / 过期签名地址），字段保留为可编辑图片参数，受管位图带 `width` 档位、外链保留原址，声明宽高或比例并能处理加载失败，来源已在交付说明记录。
34. 专辑组件（专辑卡片 / 专辑列表页 / 默认专辑模块 / 专辑商品页 / 专辑详情）在 `sdk.collection.list` / `sdk.collection.detail` 返回 `subtitle` 时用 `textContent` 展示专辑副标题，空值（`null` / 空串 / 缺省）不渲染空行；未用 `description` 冒充副标题或写死文案；仍未显示专辑内商品数量。
35. 色彩处理：没有把同一颜色蒙版 / 去色滤镜套到全套组件；商品图、专辑封面、评价图等内容图片保持原色；遮罩只用于文字对比（局部渐变）、模态背景、hover 或装饰层，遮罩处文字对比达标；风格化灰度 / 双色只在需要的组件使用，有可关闭或可调浓度的参数且默认保持原色，交付说明写清覆盖范围与浓度；插入真实图片后在桌面与手机端目视核对色彩未被整体压暗或去色。
36. 配置面板相对完善：对照 `references/component-params-spec.md` 的组件清单检查——该类组件「应包含的主要调整项」已覆盖（不用面面俱到，按功能取用；含内容 / 数据、布局、外观、交互、业务开关与文案六类，展示类 ≥ 6 项、页面主体或复杂区块 ≥ 10 项），控件类型正确（`color` / `image` / `link` / `enum`+`choices` / `integer`+`unit` / `boolean` / `array`），字段标题中文、面向顾客文案英文；每项都真实生效且改参数即时更新（纯样式改动不重新取数），`default`、`defaultParams` 与 CSS / JS 兜底值一致，不生效字段不声明；用 `showWhen` 与分组减少噪音；交付说明列出可配置项清单。
37. 配置面板全中文且命名具体：字段 `title`、分组标题、选项 `label`、单位与提示文字都是中文（专有名词用中文或「中文（英文）」写法）；每个数组字段都声明了中文 `x-editor.itemLabel` 或指向文字字段的 `itemTitleField`，面板不会出现「条目 1 / 条目 2」；没有「值」「项」这类无含义标题；标题 ≤ 12 个汉字未被截断；面向顾客的前台文案仍为英文。
38. 社媒入口只提供海外主流平台：`socialLinks`（或客服渠道 `type`）的 `enum` / `choices` / `defaultParams` 里没有微信、微博、QQ、哔哩哔哩、知乎等国内平台，图标库同名标识与 `*.svg` 文件也已移除。

39. 若生成 / 校验结果带 `runtimeReview`：`checks` 中 `NOT_RUN` 未当作交互通过；`COMPONENT_TRACKING_REVIEW` 已核对宿主已接管步骤事件——宿主尚未接管时不删旧事件调用，也不自行补发事件。
40. 结账组件只使用宿主会话（`createSession` / `createAssistedSession`，`calculate` → `submit`，卸载 `dispose`），没有自写创单或在外层再调 `order.createV2`；缺少会话方法时停止提交并给出宿主升级提示；`transactionExtensions` 按 `mountExtensions` + `accepted()` 实现，未配置时不添加空白区块。
41. 支付结果页自动刷新使用 `paymentResult.watch`（单次读取用 `read`），`onState` 的 error / timeout 未当成支付失败；只读核实用 `inspect`，状态分类用 `state(status)`；预览未启动监听，轮询未与宿主重复。
42. 新能力按最新契约接入：地址栏 query（`navigation.query` / `updateQuery` / `replaceQuery`）、`navigation.loginPath`、`tag.list`、`product.titles`、`wishlist.has/toggle`、`order.cancel`、`customer.updateProfile` / `addresses` 等按需使用；`ShopCC.managedCommerce` 仅在目标宿主明确提供时使用（本地构建尚未上线），不得自拼结账参数或调用 `ownCheckout` 切换采集方；V2 / V3 装修与 `v2-content-composition` 按其约定，组件不自行补发像素事件。
43. Rust 公开媒体缩图站点：仅静态 JPEG / PNG 公开素材 URL 可设单个 `w` 参数（80–1920 向上匹配，最高 1920、不放大，原图链接不加），不改写第三方 / 签名 / 私有素材 URL；非 Rust 站点仍使用受管位图 `width` 规则。
44. 使用 `context.componentTools()` 的组件：未在已自建并挂载 DOM 的组件上调用（避免 `.cc-wrap` 接管 `context.root`）；工具内置界面文字为英文；`paramsSchema` 后台配置文案仍全中文（同第 13、37 条）。

45. 套餐 / 套餐组合组件只用 `sdk.bundle.detail` / `comboDetail` 做只读展示与试算：编号保留字符串，价格按套餐 `currency` 格式化，`available:false` 不可选，404 显示不可用，链接用服务端 `href`；**没有把套餐拆成 SKU 调 `sdk.cart.add` 或塞进结账会话**；对宿主未部署 `sdk.bundle` 有不可用兜底。
46. 结账埋点与广告像素：自动事件（`session_start` / `page_view` / `product_view` / `add_to_cart` / `payment_attempt` / 下单像素 / `purchase`）不重复手发；`checkout_start` / `contact_submit` / `address_add` / `shipping_select` / `payment_select` / `cart_update` 按 `checkout-integration.md#checkout-tracking` 上报 `sdk.tracking.track`，金额最小单位，不含姓名 / 邮箱 / 电话 / 完整地址，不加载广告脚本，预览与代客不发。
47. 自定义约定：字段下方无说明文字、无眉题（eyebrow）、无图片 alt 配置项；商店菜单字段叫「商店菜单」且排在配置面板右侧第一位；多商品展示有「商品显示方式」（轮播 / 平铺，中文）；只有单商品组件开放单商品选择器；品牌名默认 `Kimberdy`、Logo 默认 `https://kimberdy.top/favicon.svg`；品牌大字字段叫「品牌名称」不叫「水印」。
48. 自定义细则与示例：`references/` 被新版精简而与 §6 冲突时，按 §6 的细则与示例执行；交付说明含产品化中文主名 + 英文名、可配置项清单与图片来源；修改用户原文件沿用原文件名。
49. SKU 规格映射走属性 ID + 值 ID：`skus[].specs[String(attr.id)]` 读出值 ID，再到该组 `values` 找同 `id` 的选项；没有把值 ID 当数组下标、没有用规格显示名拼 SKU；旧数据（组名 / 组下标 → 值文本 / 下标）有兜底；选不到组合、售罄、库存不足、超库存时禁用购买；SKU 图片为空回退 `images[0]`。
50. 商品编号全程字符串：商品 / 专辑 / 规格 / 订单 ID 未经过 `Number()` / `parseInt` / 一元加号；`sdk.review.page({productId: product.id})` 传原始字符串；嵌套 JSON 大整数用 `ShopCC.parseIdJson(raw)`；遇到 `UNSAFE_NUMERIC_ID` / `REVIEW_PRODUCT_ID_INVALID` 时从原始数据重读字符串编号，不把舍入后的数字转字符串重试。
51. 新商品接口与声明式组件：需要可选标签的商品列表用 `sdk.product.listPage`（`availableTags`）；带 `businessBinding` 的组件 `jsCode` 为空字符串，元素按 `data-sc-widget` / `data-sc-bind` / `data-sc-action` 清单标记（`product.detail` 七个必需元素齐全，`capabilities` 写在 `businessBinding` 而不是 `params`）；精简组件按 `component-compact.schema.json` 校验；`ShopCC.managedCommerce` / `componentBindings` 仅在目标宿主确认提供时使用，不把脚本塞进 `jsCode`。
52. 需要读专辑数据的组件「专辑」字段用 `x-editor.options:"getCollectionRoutes"`（存 routeName，面板按值查名称显示专辑名），没有用 `getCollections`（存专辑 ID、输入框直接显示数字编号）；字段 key 用 `collectionRouteName`、标题「专辑」，空值按全部商品或隐藏处理。
53. 专辑列表类区块组件（不是 `pageType:"专辑列表页"` 的页面组件）的配置带可增减的多专辑数组（`type:"array"`、中文 `itemLabel`，每项 `collectionRouteName` 用 `options:"getCollectionRoutes"`），不是只有单专辑字段；JS 按所选顺序展示、空数组回退 `sdk.collection.list`，没有用 `getCollections`。
54. 参考网站采集完整：按 `references/reference-site-collection.md` 完成真实 demo 定位（不用主题页缩放 iframe 审计）、双端（1440×900 / 390×844）独立区块清单、每块逐屏截图（高区块分段、滚动叙事按进度多帧）、计算样式与 `:root` 变量、交互态与内页路由采集；每张截图实际打开看过、无弹窗/遮罩/破图/截断后才标 `verified`；没有只凭区块名或高度列表、只做首屏+详情+全部商品+页脚或用 `fullPage` 长图收尾。
55. 参考还原纪律：首页与内页每个可见区块（媒体条、宣言、跑马灯、场景卡、新色、热点、倒计时横幅、社区墙、社媒墙等纯展示块同样）都有对应组件或替代说明；没有用通用骨架替换实店模块；配色按实测分布（青柠 `#d3f285` 仅点缀，主按钮为黑色胶囊）；首页透明版 + 内页白底版两版页头齐全；页脚订阅/栏目/大字标/支付图标/地区货币行齐全；纯展示模块做成完整可配组件。
56. 「基础设置」字段规范：根 `x-editor.propertyOrder` 已写且顺序为 数据/内容→布局/显示方式→开关/交互→文案→ `background`/`textColor`/`accentColor`/`contentWidth`/`spaceY`；下拉 `enum`+`x-editor.choices` 双写（中文 label、英文保存值）；数字 `integer` + min/max + `x-editor.unit` + 显式 `control`；无字段 `description`；无「条目 N」「值」占位；数组为 `items:{type:"object"}` + `itemLabel` + `itemTitleField:"title"`（或 `"label"`）+ 完整 `items.default`。
57. 跨工作台兼容：`showWhen` 仅必要时用，写成单字段双键 `{"field":"...","value":x,"equals":x}` 并在两个工作台验证（不依赖 `hiddenWhenSet`；核心/常用字段保持常显）；专辑选择用 `control:"select"` + `options:"getCollectionRoutes"`（不用 `getCollections`，不写未在 `$defs/control` 枚举里的 `collection-picker`）；使用 `x-product-config` 时 `fields` 为字段 key 字符串数组且 `defaultParams` 含 `productConfigMode:"uniform"`。
58. 默认值与实例分离：组件 JSON 的 `defaultParams` / 字段 `default` 为干净中立默认（`brandName:"Kimberdy"`、`logoUrl:"https://kimberdy.top/favicon.svg"`、`collectionRouteName:""`、公开可访问 HTTPS 图），未混入线上店铺实例值（如 `SoleDuo`、`STRIDE`、`mock-nav-header`、`best-sellers`、参考站 CDN 图）或 Preview only 文案；多实例复用同一组件不复制组件；`showCount` 等显式参考覆盖项仅按最新参考截图/用户指定设置并带开关。
59. 跨主题自检与高效采集：主题与组件风格彼此独立，禁止跨主题套用配色/圆角/字体/默认布局；优先用 `references/reference-audit-toolkit/`（round-01 demo 解析、round-02 双端清单+弹窗审计+headerProbe、round-03 逐区块截图、verify-audit 校验）与 DOM 预扫定计划；弹窗首次出现即存档（可能滚动触发+频控+拒绝式关闭 `I'll pay full price`、`dialog.close()` 兜底）；页头粘性可能由祖先 `is-sticky` 或 `body.header-pinned`+绝对定位子 `<header>` 实现（外层 `.shopify-section` 可能高 0，`pinnedHeader` 在 scroll 300 用子元素实测）；runway 帧按状态指纹去重、<80px 小条合并或 `tiny`、高块首尾+代表段、内页 P0/P1 分层、批量看图一次性回写 `verified+notes`；采完运行 `node verify-audit.mjs <auditRoot>` 0 错误，并在交付说明写清覆盖与未覆盖项。完整预判与预算见 `references/reference-site-collection.md` §6.5/§15。

**Admin2 syntax-check**（把 `component.json` 换成最终文件名；文件任何字节变化后重跑，并核对 HTTP 200、`valid: true` 与 `sha256` 与本地一致）：

```sh
curl --silent --show-error --write-out '\nHTTP %{http_code}\n' \
  -H 'Content-Type: application/json' \
  --data-binary '@component.json' \
  https://admin2.shopcc.top/llm/component-syntax-check
```

## 6. 自定义规范与实现示例（内联权威补充）

> 本节将上一轮被 `references/` 精简或回退的自定义细则与可复制示例直接收进本文件。**`references/` 被同事的新版官方文档移除/改写的部分，以本节和 §1 硬约束为准；`references/` 与本节冲突时，按“更严格、更贴近本节”的规则执行。** 最新官方能力（套餐只读接口、套餐组合、结账会话、支付结果 `watch`、结账埋点与广告像素、`componentTools` 等）仍按 `references/` 对应分册执行，并在本节给出跨文件速查与注意点。

### 6.0 项目级 UI / 配置 / 交付约定

以下约定优先级高于 `references/` 里的通用表述，做任何组件都适用：

1. **语言分工**：前台顾客可见文案全部英文；后台配置面板的字段标题、选项 label、分组标题、单位、操作提示全部中文；参数 Key、`componentKey`、枚举保存值保持英文原名。含「轮播 / 平铺」的选项文案用中文（「轮播」「平铺」），不得显示 `carousel` / `grid` 等英文。
2. **面板标题短而具体**：字段 `title` 不超过 12 个汉字；不出现无意义标题（「值」「项」「条目」）；数组字段必须写中文 `x-editor.itemLabel`（如「幻灯片」「栏目」「社媒账号」「问答」「合作伙伴」「页签」「徽标」「公告」「图片」「卡片」「层级」「渠道」），或把 `x-editor.itemTitleField` 指向条目内真正的文字字段（不要指向 `icon` / `image`）；面板不得出现「条目 1 / 条目 2」。
3. **面板文字纯中文**：字段标题、分组标题、选项显示文案不允许出现英文单词或中英混排；专有名词统一写成中文，确需保留英文时用「中文（英文）」写法，例如「品牌标志图片（Logo）」「商品规格（SKU）」「跳转链接（URL）」「常见问题（FAQ）」。
4. **字段下方不显示说明文字**：配置面板字段不写字段级 `description` / 提示小字；确实需要补充说明的内容写进交付说明或 `componentName` 外的文档说明，不要堆在字段下方。
5. **不要眉题（eyebrow）**：组件前台不出现眉题内容，配置面板也不提供眉题相关配置项。
6. **不提供图片 `alt` 配置项**：组件里的 `<img>` 用可确定的语义文本作 `alt`（商品名、品牌名或空字符串），不要把替代文字暴露成后台配置字段。
7. **商店菜单固定位置**：页头、导航、页脚等接入菜单的字段统一叫「商店菜单」，且永远排在配置面板**右侧第一位**；使用 `menuNavigationId` + `x-editor.control:"select"` + `x-editor.options:"getMenuNavigations"`。
8. **商品组件选择规则**：只有**只展示一个商品**的组件才开放单商品选择器；需要展示多个商品时一律走专辑 / 集合绑定（`getCollectionRoutes` / `getProducts` 多选或专辑来源），不开放单商品选择。多商品展示组件必须提供「商品显示方式」参数，选项为「轮播」/「平铺」（中文显示文案）。
9. **品牌默认值**：需要品牌名时默认用 `Kimberdy`；需要 Logo 时默认用 `https://kimberdy.top/favicon.svg`；展示品牌名的大字 / 字标字段标题统一叫「品牌名称」，不要叫「水印」。
10. **产品化命名**：制作或交付组件 / 模块时，额外想一个产品化的中文主名 + 英文名（如「星河轮播 · Aurora Carousel」）并在回复里告知用户，文件名和 `componentKey` 仍按原命名规范。
11. **不要「条目」等说明词**：后台字段命名直接写「标题」「内容」「图片」「链接」「颜色」「数量」等具体名称，不加「条目」这类说明词。
12. **控件统一**：下拉框统一 `appearance:none` + 内联 SVG V 形箭头（常规 16px、紧凑 14px；右边距常规 10px、紧凑 8px；`padding-right = 偏移 + 箭头宽 + 8px`，深色底改白色箭头）；复选框、单选、日期、数字输入、滚动条、下拉框要么全套自定义、要么全套原生，不混用；`td` / `th` 不修改 `display`。优先全套自定义并适配组件主题。
13. **交付习惯**：修改用户发来的组件 JSON 时沿用原文件名，不用 `componentKey` 另起名；交付 JSON 直接给可打开 / 下载的文件，不拿不可打开的预览卡片代替；组件修改或新增后，在真实工作台（如 ego lite）里实际滚动、点击、切换参数验证细节与动画，不能只看静态截图。
14. **工作台不塞说明文字**：交付说明列清可配置项（字段名 + 中文标题 + 作用）和接口决定、商家改不了的部分；配置面板本身保持干净（无字段下说明、无眉题、无 alt 配置）。
15. **专辑列表类组件多选专辑**：非 `pageType:"专辑列表页"` 的专辑列表类区块组件，配置里必须带可增减的多专辑数组（`collections`，每项 `collectionRouteName` 选专辑，options `getCollectionRoutes`，中文 `itemLabel`），不能只有一个单专辑字段；空数组回退全店专辑 `sdk.collection.list`。

<a id="bundles"></a>

### 6.1 套餐与套餐组合（SDK 2.26.0，只读）

> `references/component-catalog.md#catalog-bundles` 已有完整字段说明；这里给出组件设计时的速查和示例。注意版本记录标注套餐只读方法当前为“本地同版更新，尚未部署”时，线上可能还没有 `sdk.bundle`，组件要对 `sdk.bundle?.detail` 缺失做不可用 / 隐藏兜底。

- **接口**：
  - `await sdk.bundle.detail({ routeName }, { signal })` → `{ id, name, routeName, href, images, description, currency, version, startsAt, endsAt, pricingMode, groups, tiers }`
  - `await sdk.bundle.comboDetail({ routeName }, { signal })` → `{ id, name, routeName, href, kind, images, description, version, available, members }`
- **数据结构**：
  - `groups[] = { id, name, options[] }`；`options[] = { id, groupId, productId, skuId, extraPrice, active, available, stock, price, productName, productRouteName, skuName, image, productImage, specs }`
  - `tiers[] = { id, name, basePrice, requiredQuantity, groupRules[] }`；`groupRules[] = { groupId, minQuantity, maxQuantity, allowRepeat?, additional?, defaultSelections? }`
  - 所有编号（id / productId / skuId / groupId / optionId）都按字符串处理，禁止转数字；`defaultSelections` 是「选项 id → 件数」映射。
- **价格**：一套价格 = 所选档位 `basePrice` + 每个所选选项 `extraPrice × 件数`；金额是套餐自身 `currency` 的整数最小单位，可能和店铺主币不同，不直接 `convertMinorUnits`；最终金额以结账 / 优惠试算为准。选项里的 `price` 是该 SKU 普通售价，不是套餐价。
- **选择规则**：非 `additional` 分组的件数合计必须等于档位 `requiredQuantity`，每组件数在 `minQuantity`～`maxQuantity`；`additional` 为可选加购组（最少 0）；`allowRepeat:false` 时同组同一 SKU 只能选一次；`available:false` 选项不可选。
- **组合**：`members[] = { bundleId, label, name, routeName, href, available, images, currency, version, minPrice }`；`available:false` 不可购买；用成员的 `routeName` 再调 `sdk.bundle.detail` 读取规则。
- **失败与链接**：不存在 / 下架 / 过期 / 地址无效时 SDK 抛业务错误 `code=404`，显示不可用状态，不猜其他地址重试；组件内链接用服务端返回的 `href`，不自己拼编号。
- **只读边界（与你的组合销售规则区分）**：`sdk.bundle` 套餐**不能拆成普通 SKU 加入购物车**，`sdk.cart` 与宿主结账会话都不接收套餐；普通多 SKU / 组合销售商品仍按 §6.7、§6.8 做 SKU 弹窗 + `sdk.cart.add`；新 `sdk.bundle` 套餐只做展示与只读交互，优惠试算按 `discount-activities-guide.md` 在 `bundles` 中传 `{ bundleId, tierId, bundleVersion, quantity, selections:[{groupId, optionId, quantity}] }`（`bundleVersion` 取详情 `version`，`optionId` 取选项 `id`）。

```js
// 套餐只读详情示例片段
if (typeof sdk.bundle?.detail !== 'function') {
  setText(status, 'Bundles are currently unavailable.');
} else {
  const detail = await sdk.bundle.detail({ routeName }, { signal });
  // detail.groups / detail.tiers 渲染选择区；金额按套餐 currency 用 formatMoney 格式化
  // 无购买按钮或明确只读提示：套餐不支持直接加入购物车
}
```

<a id="image-sourcing"></a>

### 6.2 图片素材获取顺序（参考链接 → 公开图库 → 生图）

组件需要插入图片时（主图、轮播、图集、视频封面、商品卡占位图、专辑封面、文章封面、Logo、背景和演示素材等），不要留空、不要编造本机路径，按以下顺序取素材：

| 顺序 | 来源 | 做法 | 采用条件 |
|---|---|---|---|
| 1 参考制作链接 | 用户提供的参考主题 / 网页 / 设计稿 | 检查页面源码、CSS `background-image`、`img src/srcset`、`<picture>`、JSON 字段与网络请求里的图片地址；能直接复用的就**直接复用参考链接里的图片 URL** 作为组件默认素材或 `defaultParams` 默认值 | 可公开访问的 HTTPS 地址；非防盗链 / 登录墙 / 临时签名地址；相对路径补全为完整 URL |
| 2 公开图库 | Pinterest、Unsplash、Pexels、Pixabay 等公开图库 / 素材站 | 没有参考链接、参考链接里没有可复用图片、或图片地址复制不到 / 不能直链（内联 SVG、雪碧图、签名 URL、防盗链等）时，到公开图库搜索风格匹配的图片并复用其 HTTPS 地址 | 风格与主题匹配、无 watermark、授权清晰且允许商用、地址稳定可直链；记录图库页面链接与授权信息 |
| 3 生图兜底 | 当前可用的大模型生图能力（如 ImageGen 工具） | 前两步都拿不到合适图片时，按组件主题、风格、构图与目标比例（参照 `component-basics.md#image-width-contract` 的图框比例）生成图片，保存到项目素材目录或上传到可访问的媒体位置后引用 | 在交付说明注明是生成素材（用于演示 / 占位），不当作真实商品实拍；不冒用品牌商标或真人肖像 |

- **字段**：默认图片要放在可编辑的图片控件（`x-editor.control:"image"`）或图片字符串参数里，`defaultParams` 与字段 `default` 填所选地址，商家可在装修面板替换；不要写死在 CSS / JS 或 HTML 里。
- **地址约束**：交付默认图必须是可公开访问的 HTTPS 地址；禁止本机路径（`C:\...`、`file://`）、`blob:`、`data:`（内联 SVG 图标按内联 SVG 规则）、`localhost` / 仅开发机可达的地址、很快过期的签名 URL、带防盗链校验的站点图片。外链图保留原地址，不套 `width`；ShopCC 受管公开位图按 `component-basics.md#image-width-contract` 补 `width` 档位。
- **稳定与回退**：声明 `width` / `height` 或 `aspect-ratio`，图片加载失败或为空时显示占位 / 回退（不留破图影响布局）；外链图片不可用时要让商家可替换或给可读提示。
- **授权与记录**：交付说明逐张记录图片来源（参考链接原地址 / 图库页面与授权 / 生图说明）。版权、商标、真人肖像或授权不明的素材不做默认图，改选可商用图库素材或生图替代。
- **验收**：在预览 CSP 与真实工作台打开组件，确认默认图可加载、无破图、比例正确、失败有回退，并可在参数面板替换图片。

<a id="mobile-grid"></a>

### 6.3 网格列数（2 / 3 / 4）与手机端两列适配

- **列数覆盖（含桌面 3 列）**：商品 / 专辑列表类组件配置列数（例如 2 / 3 / 4 列，`columns` 参数，桌面默认 **3 列**）时，CSS 要为**每个可选值**写对应规则（`[data-cols="2"]`、`[data-cols="3"]`、`[data-cols="4"]` 或 `--cols-2 / --cols-3 / --cols-4` class），且桌面端（≥1024px）基础规则本身必须有 3 列默认定义 `grid-template-columns: repeat(3, minmax(0, 1fr))`。**常见错误是只写 2 列和 4 列两套 class，把列数都放进平板 / 手机媒体查询里，导致桌面默认 3 列时没有任何规则匹配、网格退回单列，每张商品卡占满整行，4:5 图片被拉得特别大。**
- JS 读取列数写入 `data-cols` / class，非法值回退默认 3 列；切换列数属于纯样式变化，只更新属性、不重新请求数据。平板（`768px ≤ width < 1024px`）与手机（`width < 768px`）在媒体查询中给出各档列数（平板最多 3 列、手机固定 2 列）。
- **手机端（`width < 768px`）一排 2 个**：商品卡片、全部商品页、商品卡片横滑（每屏 2 张）、专辑卡片、专辑列表页、专辑商品网格、商品选项卡等卡片型组件默认 `grid-template-columns: repeat(2, minmax(0, 1fr))`，不要用 `auto-fill` + `minmax(160px, 1fr)` 或单列 `1fr` 让窄屏只剩 1 列、把页面拉得很长。
- **手机端卡片信息收敛**：图片统一比例（商品 1:1 / 4:5，专辑 4:3），标题最多 2 行（`-webkit-line-clamp:2` + `overflow:hidden`），次要信息单行省略或隐藏，内边距 / 间距 8–12px，`min-width:0` + `overflow-wrap:anywhere` 防止长词撑破；价格与按钮同排、触控目标 ≥ 40px。
- **移动端不臃肿**：首屏 / 列表一屏尽量看到 2 排（约 4 张）卡片；筛选 / 排序在手机端折叠为抽屉或横向滚动条；弹层 / 抽屉在窄屏全宽或底部抽屉并内部滚动；`loadingBox.mobile` 按手机端真实首屏高估算；不写死超大 `min-height`。
- **例外**：客户评价组件手机端保持 1 列 × 最多 4 条（见 §6.9）；商品详情左右分栏、单个商品、表单 / 表格、结账步骤保持单列。
- **验收**：在 360 / 375 / 390 等手机宽度与桌面宽度逐档切换 2 / 3 / 4 列，确认桌面 3 列就是 3 列、手机每排 2 张、无横向溢出、页面不过分拉长。

```css
/* 组件根作用域内的列数规则示例 */
.pc-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.pc-grid[data-cols="2"] { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.pc-grid[data-cols="3"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.pc-grid[data-cols="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (width < 1024px) {
  .pc-grid, .pc-grid[data-cols="4"] { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (width < 768px) {
  .pc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .pc-grid .card-title { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .pc-grid .card { min-width: 0; overflow-wrap: anywhere; }
}
```

<a id="animation"></a>

### 6.4 动画与操作反馈（借鉴 21st.dev，内联 CSS）

可为对应交互选用以下克制的过渡，时长与幅度按主题调整，不堆叠多种效果：

| 交互 | 推荐过渡（时长 / 属性） | 做法 |
|---|---|---|
| 商品 / 专辑 / 内容卡片 hover | 160–260ms，`transform` / `opacity` | `translateY(-2~4px)` 轻抬升 + 图片 `scale(1.02~1.04)`（图片需 `overflow:hidden` 容器），可叠加轻微阴影过渡 |
| 按钮 / 链接 hover 与按下 | 120–200ms，`transform` / `color` / `background-color` | hover 改色或箭头位移 `translateX(2~4px)`；`:active` `scale(.97)` 或 `translateY(1px)`；触屏无 hover，必须有 `:active` 反馈 |
| Tab / 筛选 / 分段切换 | 150–250ms，`opacity` / `transform` | 面板或指示条淡入 + 轻微位移；`aria-selected` 状态同步 |
| 展开 / 收起（FAQ、折叠） | 160–240ms，`opacity` / `grid-template-rows` 或高度过渡需谨慎 | 简单实现用内容淡入 + `translateY(-4px→0)`，避免频繁动画高度造成布局抖动 |
| 弹窗 / 抽屉 / 菜单进出场 | 200–300ms，`opacity` / `transform` | 背景遮罩淡入；对话框 `scale(.96→1)` + `translateY(8px→0)`；抽屉 `translateX(100%→0)`；关闭动画结束后再移除或等 `transitionend`，并设安全超时兜底 |
| 列表首次渲染 | ≤ 300ms，`opacity` / `transform` | 容器或卡片一次性淡入（`animation` 从 0 到 1），只播一次，不依赖事件回调显示；`prefers-reduced-motion: reduce` 下关闭 |
| 加载骨架 | 循环 `background-position` | shimmer 仅用于无字骨架，`prefers-reduced-motion: reduce` 下改为静态灰块 |

- **参考与边界**：可到 **21st.dev**（https://21st.dev ）搜索交互 / 过渡灵感（如 `community/components/s/hover-animation`、`@ibelick/components/transition-panel`、`hover-card`、`dialog`、`drawer`、`tabs`）。21st.dev 条目是 React + Tailwind / framer-motion 实现，**只借鉴动效思路、时长、位移方向和缓动**，必须用组件自身内联 CSS `transition` / `@keyframes` 重写；不得引入 framer-motion、动画库、外部脚本、图标库或 CDN 资源。可为组件提供可选的 `boolean` 参数（如「关闭动画」）在减少动态或低端设备上禁用。
- **硬性要求**：明确写过渡属性，禁用 `transition: all`；优先 `transform` / `opacity`，不反复动画 `width / height / top / left`；有 `@media (prefers-reduced-motion: reduce)` 降级；静态初态必须可见，不能 `opacity:0` 等动画事件才显示；装饰动画在离屏 / 卸载 / `onCleanup` 停止。

```css
.card { transition: transform 200ms ease, box-shadow 200ms ease; }
.card:hover { transform: translateY(-3px); }
.card img { transition: transform 240ms ease; }
.card:hover img { transform: scale(1.03); }
.btn:active { transform: scale(.97); }
@media (prefers-reduced-motion: reduce) {
  .card, .card img, .btn { transition: none; animation: none; }
}
```

<a id="color-overlay"></a>

### 6.5 色彩蒙版与图片本色

定下模板与组件的风格、色调之后，**不要给全套组件套同一个颜色蒙版**：统一的同色半透明罩层、整图 `filter: grayscale() / sepia() / hue-rotate() / saturate(0)`、`mix-blend-mode` 覆盖层，或所有区块共用同色 `::after`，都会让插入的商品图、专辑封面、主图、文章配图失去本身颜色，整站发灰发脏、区块之间也失去层次。

| 场景 | 是否允许遮罩 / 滤镜 | 做法 |
|---|---|---|
| 商品卡、专辑卡、评价图、详情图、图集等内容图片 | 不允许色彩罩或去色滤镜 | 保持原色；hover 只做 `transform: translateY / scale`、阴影或边框变化 |
| 图片上叠文字（主图、轮播、活动横幅） | 允许，但只在文字区域用局部渐变遮罩 | `linear-gradient(to top, rgba(0,0,0,.45), transparent 65%)` 一类，不给整图套纯色罩；正文对比 ≥ 4.5:1、大字与按钮 ≥ 3:1；浓度做成参数（如百分比），默认适中或 0 |
| 弹窗 / 抽屉 / 全屏菜单背景 | 允许模态遮罩 | 只覆盖页面背景层，不影响组件内图片色彩 |
| hover / 选中反馈、装饰层 | 允许轻微叠加 | 低浓度，只作用在容器、角标或分隔装饰上，不给内容图整图罩色 |
| 风格化整体处理（黑白画册、双色品牌海报、伙伴 Logo 统一灰度） | 属于「风格需要」，允许 | 只在需要的组件使用；给商家可关 / 可调参数（`boolean` 开关或浓度百分比），默认保持原色；灰度 Logo 在 hover / focus 恢复彩色；交付说明写清覆盖范围与浓度 |

- 颜色本身是卖点的商品（服饰、鞋包、饰品、家具、美妆色号等）在任何位置都不加色彩罩或去色滤镜，顾客需要看到真实颜色。
- 同一模板内不同组件不复用同一套遮罩参数；`defaultParams`、字段 `default` 与 CSS 默认值一致；面向配置的字段用中文标题（如「统一灰度效果」「文字遮罩浓度」）。
- 验收：插入真实商品图后在桌面与手机端与原图目视对比，确认颜色未被整体压暗 / 去色；逐个组件检查遮罩与滤镜并非同一套；遮罩上的文字可读；开关与浓度参数改变实际生效。

### 6.6 配置面板要相对完善（不能只有基础文字项）

定好组件功能之后，`paramsSchema` 要覆盖商家日常会调的配置面，**不能只给「标题 / 描述 / 数量」这类基础文字框**——例如商品列表组件只暴露 3 项文字，商家改不了列数、图片比例、配色、价格显示和交互，等于把装修工作推回代码。各类组件的主要调整项清单见 `references/component-params-spec.md`（不用面面俱到，但该类组件的主要调整项要覆盖到）。按功能覆盖下面相关的类别：

| 类别 | 常见可配置字段 | 建议控件 |
|---|---|---|
| 内容与数据 | 数据源（专辑 / 商品 / 菜单 / 文章 / 博客 / 页面）、条目数量、排序、筛选条件、显示哪些字段（价格、划线价、评分、规格、库存、标签、商家回复）、跳转链接、图片与双端图片、空态与占位文案 | `select` / `x-editor.options` 动态选择器 / `link` / `image` / `integer` / `boolean` |
| 布局 | 桌面 / 平板 / 手机列数、卡片间距、卡片圆角、图片比例、内容最大宽度、网格或横滑形态、每屏数量、对齐方式、是否显示分隔线或序号 | `select` / `integer` + `unit` |
| 外观 | 背景色、文字色、强调色、边框色、字号档位、按钮样式（实心 / 描边 / 胶囊）、遮罩浓度、暗色适配 | `color` / `select` / `integer` |
| 交互 | 动效开关与时长、自动播放间隔、指示器与箭头、hover 效果、点击行为（跳详情 / 开抽屉 / 打开弹窗）、分页或加载更多、折叠与吸顶默认态 | `boolean` / `number` / `select` |
| 业务开关 | 加购 / 立即购买 / 快捷加购、折扣标签、库存与缺货提示、评价摘要、订阅、社媒数组、商品显示方式（轮播 / 平铺） | `boolean` / `array`，并与 `x-editor.functions` 一致 |
| 文案与语言 | 标题、副标题、按钮文字、空态与错误提示、单位（面向顾客用英文，字段标题用中文） | `string` / `textarea` |

- **数量参考**：展示类组件建议 ≥ 6 项，页面主体或复杂区块建议 ≥ 10 项；按功能取舍，不堆无意义字段。
- **每一项都要真实生效**：JS 读取 `context.params`，样式类通过 CSS 变量 / class / `data-*` 落到本实例；改参数即时更新，纯样式改动不重新取数；不生效的字段不要声明。
- **控件用对**：颜色 `x-editor.control:"color"`、图片 `"image"`、跳转 `"link"`、固定单选 `enum` + `choices`（中文 `label`、英文 `value`）、数量 `integer` + `minimum` / `maximum` + `unit` 或 `countUnit`、开关 `boolean`、多条内容 `array` + `itemTitleField` / `itemLabel`；自定义下拉箭头遵循 §6.16。
- **默认值三处一致**：`paramsSchema.properties.<key>.default`、`defaultParams.<key>` 与 CSS / JS 兜底值相同；数组字段也给 `default`。
- **减少面板噪音**：核心 / 常用字段直接常显，由 JS 按开关决定是否渲染元素；非关键字段才用 `x-editor.showWhen`（官方工作台读 `value`、小金工作台读 `equals`：单字段条件写 `{"field":"开关字段","value":x,"equals":x}` 并在目标工作台实测，不要依赖 `hiddenWhenSet`，见 §6.20 与 `references/reference-site-collection.md` §12.4）；需要层级时用普通对象分组并给中文 `title`，用 `propertyOrder` 排序（基础设置在前，布局 / 外观 / 交互在后）；**字段下方不写 `description` 说明小字**。
- **同类组件参数面对齐**：例如所有商品卡片组件都有列数、间距、圆角、价格与折扣开关，商家横向比较时不用猜。
- **交付说明列出可配置项清单**（字段名 + 中文标题 + 作用），并注明哪些值由接口数据决定、商家改不了。
- **验收**：在右侧面板逐项改动、清空、恢复默认，确认画面与行为都变化、两个实例互不影响；颜色 / 图片 / 链接类字段确认用的是对应专用控件而不是文本框。

```json
{
  "title": "内容设置",
  "type": "object",
  "properties": {
    "columns": {
      "type": "string",
      "title": "电脑端每行列数",
      "enum": ["2", "3", "4"],
      "default": "3",
      "x-editor": { "control": "select", "choices": [
        { "label": "两列", "value": "2" },
        { "label": "三列", "value": "3" },
        { "label": "四列", "value": "4" }
      ] }
    },
    "items": {
      "type": "array",
      "title": "展示内容",
      "items": { "type": "object", "properties": { "title": { "type": "string", "title": "标题", "default": "New arrival" } } },
      "x-editor": { "itemLabel": "卡片", "collapsible": true }
    }
  }
}
```

### 6.7 商品详情页：星级 + 副标题 + 价格 × 数量 + 组合销售 SKU 收纳

商品详情页组件（`category:"页面组件"` + `pageType:"商品详情页"`）必须具备：

1. **星级**：读取真实评价摘要 `sdk.review.summary` 或 `sdk.review.v2.summary` 的 `average` / `total`；星形用内联 SVG（支持半星）；无评价显示 0 星或空态，不编造；不能把评价列表 / 评价图片 / 查看全部按钮或弹窗塞进商品详情（由独立客户评价组件承担，见 §6.9）。
2. **副标题**：读取 `product.subtitle`（商家在商品编辑填写，可能为空字符串 / `null` / 缺省）；用 `textContent` 写入；空值按业务兜底（隐藏或回退自定义简介），接口失败也保留兜底显示。
3. **顶部价格随数量变化**：`update()` / 渲染价格函数中，现价和划线原价都按「当前 SKU 单价 × 数量」计算；数量为 1–999 的安全整数，非法时按 1 或阻止购买，不显示 `NaN`；修改数量（`input` / `change`）立即重算，切换 SKU / 币种也按当前数量重算；划线原价只在有效且高于现价时显示。`bindPrice` 备选方案在数量变化时调用 `binding.update(sku.price * count)` / `binding.update(sku.originalPrice * count)`。
4. **组合销售 / 多 SKU 收纳**：SKU 选项 / 套餐子项多时，SKU 选择区用限高容器 + 内部滚动、分组折叠 / 展开或「更多」收起；弹窗 / 卡片高度受控、底部购买区始终可见，不能铺满整屏或撑破布局。
5. **SKU 规格映射**：按 §6.19 第 1 条，`skus[].specs[String(attr.id)]` 是该组 `values[].id`；值 ID 只在所属属性内唯一，不能当数组下标；旧数据（组名 / 组下标 → 值文本 / 值下标）兜底；选不到组合、售罄、超库存时禁用购买，SKU 图片为空回退 `images[0]`。

```js
// 商品详情价格与副标题示例（放入 update 函数，SKU / 数量 / 币种变化都调用）
function safeCount(value) {
  const n = Number(value);
  return Number.isSafeInteger(n) && n >= 1 && n <= 999 ? n : 1;
}
function update(product, sku, currency) {
  const subtitle = String(product?.subtitle ?? '').trim();
  subtitleEl.textContent = subtitle || product?.name || '';
  subtitleEl.hidden = !subtitleEl.textContent;

  const count = safeCount(qtyInput.value);
  const price = Number(sku?.price ?? product?.minPrice ?? 0) * count;
  const original = Number(sku?.originalPrice ?? 0) * count;
  priceEl.textContent = sdk.currency.formatMoney(sdk.currency.convertMinorUnits(price, currency), currency);
  const showCompare = Number.isFinite(original) && original > price;
  compareEl.hidden = !showCompare;
  if (showCompare) compareEl.textContent = sdk.currency.formatMoney(sdk.currency.convertMinorUnits(original, currency), currency);
}
qtyInput.addEventListener('input', () => update(product, currentSku, currency), { signal });
qtyInput.addEventListener('change', () => update(product, currentSku, currency), { signal });
```

```css
/* 多 SKU / 组合销售选项收纳：限高滚动 + 底部操作区始终可见 */
.sku-panel { display: flex; flex-direction: column; gap: 12px; max-height: min(52vh, 420px); overflow-y: auto; overscroll-behavior: contain; }
.sku-dialog { display: flex; flex-direction: column; max-height: min(86vh, 720px); }
.sku-dialog__body { flex: 1 1 auto; min-height: 0; overflow-y: auto; }
.sku-dialog__footer { flex: 0 0 auto; position: sticky; bottom: 0; background: inherit; padding-top: 12px; }
```

### 6.8 非商品详情页多 SKU 加购弹窗

带加购功能且**不是** `category:"页面组件"` + `pageType:"商品详情页"` 的组件：

- 必须先读取真实商品与 SKU；**单 SKU** 商品校验库存 / 数量后可直接调用 `sdk.cart.add(skuId, quantity)`。
- **多 SKU**（多规格、普通组合销售 / 套餐商品）必须先弹出与组件风格适配的 SKU 选择弹窗；按 `skus[].specs[String(attr.id)]` 读出值 ID、在该组 `values` 里找同 `id` 的选项（属性 ID → 值 ID 映射；值 ID 不是数组下标；旧数据按组名 / 组下标兜底，见 §6.19），完成规格选择、图片 / 价格 / 库存联动和数量校验；选到有效 SKU 并确认后才能 `sdk.cart.add(String(sku.id), quantity)`，禁止跳过选择直接加购，也不假定所有规格组合都存在；无效组合、售罄、缺库存、超库存时禁用购买。
- 弹窗必须有关闭按钮（内联 SVG ×）、遮罩关闭、Esc 关闭、关闭后焦点归还触发按钮；支持键盘操作、窄屏全宽或底部抽屉、内容内部滚动；下拉与指示图标遵循 §6.16（自定义下拉面板 + 内联 SVG）。
- 购物车成功后如需打开抽屉调用 `sdk.cart.open()`；并发提交防重复，失败保留弹窗并给可重试提示。预约 / 套餐商品若走最新只读 `sdk.bundle` 接口，按 §6.1 处理，不把它拆成普通 SKU 加购。
- 参数面板可以给「商品」选择器（仅选择单个商品时）或从专辑 / 列表项读取商品；多商品展示时不要开放单商品选择。

```js
// 非详情页加购：多 SKU 先弹窗，弹窗内选中有效 SKU 后再 add
async function addToCart(product) {
  const skus = Array.isArray(product?.skus) ? product.skus.filter(isPurchasable) : [];
  if (!skus.length) return;
  if (skus.length > 1) {
    const chosen = await openSkuDialog(product); // 自定义弹窗：返回 { sku, quantity } 或 null
    if (!chosen) return;
    await sdk.cart.add(String(chosen.sku.id), chosen.quantity);
  } else {
    await sdk.cart.add(String(skus[0].id), 1);
  }
}
```

### 6.9 客户评价组件（随商品详情同步制作）

制作商品详情页组件时必须**同步交付一个独立的客户评价组件**（`category:"店铺信任"`、不写 `pageType`、`x-editor.functions` 含 `reviews`、`minimumSdkVersion` 与 `x-editor.sdkVersion` 为 `2.26.0`、保留 `product-reviews-after` 插槽）。商品详情组件本身不内嵌评价列表 / 评价图片 / 查看全部评价按钮或弹窗。

- **取商品**：用 `sdk.navigation.segment('/products')` 取当前 `routeName`，再 `sdk.product.detail({ routeName }, { signal })` 解析 `product.id`；缺少路由显示不可用，不猜 ID、不请求。
- **数据**：`sdk.review.summary` / `sdk.review.v2.summary` + `sdk.review.page` / `sdk.review.v2.page`；行字段：`rating`、`title`、`content`、`customerName`、`reviewTime`、`images`、`replyContent`、`skuName`；只有服务端 `verified === true` 才显示「已购买 / Verified」；半星按 `v2` 规则渲染星形。
- **虚拟评价回退**：接口成功但 `records` 为空 / `total` 为 0 时，显示组件内置虚拟评价样例（如 4 条：星级、标题、文字、客户名、日期、可选占位图，使用本地示例图或内联 SVG 占位；**不标 Verified**、不写死真实客户信息）；请求失败仍显示失败提示与重试，**不把失败当空评价**；真实评价存在时不得混入虚拟评价。
- **布局**：默认列表电脑端一排 4 个、最多 4 条（`grid-template-columns: repeat(4, minmax(0, 1fr))`，数据 `slice(0, 4)`）；手机端（`width < 768px`）一排 1 个、最多 4 条（`grid-template-columns: 1fr`）。
- **查看全部评价**：必须有「View all reviews」按钮；`paramsSchema` 用 `select` 参数（如 `reviewsDisplayMode`，值 `modal` / `inline`，中文标题「查看全部评价展示方式」、选项中文「弹窗展示」「平铺展开」）切换：
  - `modal`：点击弹出对话框展示该商品全部客户评价（图片、星级、文字、客户名、日期、商家回复、规格）；弹窗必须有关闭按钮（内联 SVG 图标 + `aria-label`，可聚焦），支持 Esc、点击遮罩关闭、关闭后焦点归还触发按钮；打开期间锁定背景滚动，关闭 / 卸载释放。
  - `inline`：点击后在页面内平铺展示全部评价，并显示「Collapse reviews」收起按钮，点击收回 4 条列表；展开 / 收起同步 `aria-expanded`。
- **加载与状态**：查看全部按分页读取（`page` / `size`，直到取完 `total` 或合理上限，加载中阻止重复点击）；切换商品或卸载取消旧请求并忽略迟到响应；星级用内联 SVG 星形，评价图按 `component-basics.md#image-width-contract` 补 `width`（缩略图 64/96/128/192，大图 640/960），文字用 `textContent`。

```js
// 虚拟评价样例与展示模式（不标 verified，不伪造真实客户）
const SAMPLE_REVIEWS = [
  { rating: 5, title: 'Great quality', content: 'Exactly as described and shipped quickly.', customerName: 'Emily R.', reviewTime: '2026-11-18', images: [], replyContent: '' },
  { rating: 4, title: 'Worth it', content: 'Good value and sturdy packaging.', customerName: 'Michael T.', reviewTime: '2026-11-02', images: [], replyContent: '' },
  { rating: 5, title: 'Love it', content: 'Looks even better in person.', customerName: 'Sophie L.', reviewTime: '2026-10-21', images: [], replyContent: '' },
  { rating: 4, title: 'Solid', content: 'Works well and tracking was accurate.', customerName: 'Daniel K.', reviewTime: '2026-10-09', images: [], replyContent: '' }
];
// 真实评价 records 为空 / total 0 时用 SAMPLE_REVIEWS，渲染时不显示 Verified；请求失败只显示 Retry。
```

### 6.10 订单详情评价：星级 + 文字 + 图片上传 / 修改 / 删除

订单详情页组件（`category:"页面组件"` + `pageType:"订单详情页"`）必须包含客户评价功能：

- **资格**：仅已登录买家本人且订单处于已送达（delivered / 已收货）状态显示可提交入口，最终以 `sdk.review.v2.order({ orderId }, { signal })` 返回的 `eligible` 与行状态为准；未送达、未付款、非本人不显示提交入口。默认布局可用 `sdk.review.mountOrder(context, order)`。
- **行绑定**：`orderItemIndexes` 是原订单 `items` 的零起始下标，据此绑定对应商品行；旧快照的大编号数字商品 / SKU 不用于反推身份；`itemKey`、`reviewId` 一律保留字符串。
- **提交**：`sdk.review.v2.submit({ orderId, itemKey, rating, content, uploadIds }, { signal })`；星级 1–5（半星可回显、整数提交），文字限长，图片最多 5 张；上传用 `sdk.review.uploadPhoto(file, orderId, { signal })` 逐张返回 `{ id, url }`，提交时把 `id` 填入 `uploadIds`；处理上传中、失败重试、移除、超限；`blob:` 预览卸载时释放。提交后为待审核，不直接插进公开评价列表。
- **修改**：已评价行回显原星级、文字、图片并提供「修改评价」入口；编辑态预填原值，**沿用同一 `itemKey`** 再次 submit 覆盖，不新建第二条；**未改动图片时不要传 `uploadIds`**（避免空数组清空原图）；确实增删图片时传最终集合，缺 id 的图片先补传或移除。每次进入、切单、提交 / 删除成功后都重新调用 `sdk.review.v2.order` 渲染服务端状态，不写 `localStorage` 或只靠前端内存。
- **删除**：已评价行只有在 `review.v2.order` 返回字符串 `reviewId` 且 `sdk.review.v2.remove` 可用时渲染「删除评价」按钮，调用 `sdk.review.v2.remove({ reviewId }, { signal })`（返回 `{ reviewId, deleted: true }`）；成功后重新读取 `review.v2.order` 并提示已删除。**没有 `reviewId`（未评价 / 旧数据）不显示删除按钮**；严禁用 `itemKey` / 商品 ID / SKU 当 `reviewId`，严禁只前端隐藏或写 `localStorage` 伪装删除。
- **失败与状态**：修改 / 删除失败保留原内容和表单草稿，给可读错误并允许重试；按 `moderation` 标注状态（`pending` 待审核、`hidden` 不公开、`published` 已公开）；切单、换账号与卸载取消旧请求并清理 `blob:` 预览与监听。

```js
// 订单评价提交 / 修改 / 删除核心片段
async function refreshOrderReviews() {
  const res = await sdk.review.v2.order({ orderId: String(order.id) }, { signal });
  reviewRows = Array.isArray(res?.items) ? res.items : []; // 每行含 itemKey、orderItemIndexes、reviewId、moderation 等
  renderReviewRows(reviewRows);
}
async function submitReview(row, rating, content, newFiles, imagesChanged) {
  const uploadIds = [];
  for (const file of newFiles) {
    const up = await sdk.review.uploadPhoto(file, String(order.id), { signal });
    uploadIds.push(up.id);
  }
  const body = { orderId: String(order.id), itemKey: row.itemKey, rating, content };
  if (imagesChanged || newFiles.length) body.uploadIds = uploadIds; // 未改图片时不要传 uploadIds
  await sdk.review.v2.submit(body, { signal });
  await refreshOrderReviews(); // 以服务端回显为准
}
async function removeReview(row) {
  if (!row.reviewId) return;
  await sdk.review.v2.remove({ reviewId: String(row.reviewId) }, { signal });
  await refreshOrderReviews();
}
```

### 6.11 个人中心「我的评价」入口（选做）

制作 `pageType:"个人中心页"` 组件时可以增加「我的评价 / 待评价」入口（非硬性要求，可省略，建议用 `boolean` 参数如 `showMyReviews` 控制，中文标题「显示我的评价入口（选做）」）。

- 数据只用现有接口：`sdk.order.list({ page, size }, { signal })` 取当页订单 `id`（字符串、去重、限当页），批量调用 `sdk.review.v2.orders({ orderIds }, { signal })` 读取待评价数量与状态。
- 入口用真实计数（如「3 单待评价」），点击用 `sdk.navigation.bindLink` 进入对应 `/account/orders/{id}`；评价的展示、修改与删除由订单详情组件的评价区承担。
- 接口只回计数不回历史评价内容时，入口只做跳转，**不得伪造「我评价过的商品」列表**；未登录、无订单、请求失败时隐藏入口或给空态；`auth:changed` / `auth:expired` 后重新读取并清理旧界面。

```js
// 入口计数（选做）
const orders = await sdk.order.list({ page: 1, size: 10 }, { signal });
const ids = [...new Set((orders?.records || []).map(o => String(o.id)))];
if (ids.length && sdk.review?.v2?.orders) {
  const counts = await sdk.review.v2.orders({ orderIds: ids }, { signal });
  // 用服务端真实待评价数量渲染入口；无历史内容时只跳订单详情，不编造评价列表
}
```

### 6.12 页头 / 页尾 Logo 双端尺寸与社媒 SVG 图标

- **Logo 双端尺寸**：`category` 为「页头」或「页脚」的组件必须同时提供**电脑端 Logo 大小**与**手机端 Logo 大小**两个可调参数：`logoDesktopSize` / `logoMobileSize`，`type:"integer"`，中文标题「电脑端标志尺寸（px）」「手机端标志尺寸（px）」（≤12 字，不写中英混排），配 `minimum` / `maximum` / `default`（如 20–300，默认桌面 40 / 手机 28），字段级 `x-editor` 写 `{"inputWidth":"narrow","unit":"px"}`。JS 把值写入 CSS 变量（`--logo-h-desktop` / `--logo-h-mobile`），Logo `<img>` 高度取该值、宽度 `auto`；`width < 768px` 切换手机端值；`onParamsChange` 原位更新并返回 `true`；未设置 Logo 回退品牌名文字，不输出空 `<img>`；`logoUrl` 字段标题用「品牌标志图片」，默认可用 `https://kimberdy.top/favicon.svg`，空值回退品牌名。
- **页尾社媒内置 SVG**：页脚有社交媒体账号内容时，必须内置以下平台的 SVG 图标（24×24、`fill="currentColor"`、`aria-hidden="true"` 的内联 `<svg>`，`createElementNS` 渲染，不依赖平台 PNG 路径、外部图标库或运行时请求）。图标取自 `references/assets/social-icons/`：`icons.json` 提供 `label` / `viewBox` / `path`，同名 `*.svg` 为完整文件；可在此基础上增删、改色或照搬。
- 配置用 `socialLinks` 数组（每项 `label`、`href`、`icon`）：`icon` 字段 `type:"string"` + `enum` + `x-editor.control:"image-select"` + `choices`（每项 `label` / `value` / `image`，`image` 用该 SVG 的 `data:image/svg+xml;base64,...` 缩略图），`defaultParams` 与字段 `default` 一致；数组写中文 `x-editor.itemLabel:"社媒账号"`。
- 渲染校验 `href` 为 HTTP(S) 外链并设 `target="_blank"` 与 `rel="noopener noreferrer"`；链接带 `aria-label` 或可见名称；未知 `icon` 跳过不渲染，不把标识当 URL 拼路径。
- **只保留海外主流平台**：独立站面向出海营销，`enum` / `choices` / `defaultParams` 不得出现微信、微博、QQ、哔哩哔哩、知乎等国内平台；图标库可选 19 枚：Facebook、Instagram、X、YouTube、TikTok、LinkedIn、Pinterest、Snapchat、Reddit、Telegram、WhatsApp、Threads、Discord、Vimeo、Tumblr、LINE、Messenger、Share、Link。

```js
// 页尾 Logo 双端尺寸 + SVG 社媒示例
const footer = context.root.querySelector('[data-footer]');
footer.style.setProperty('--logo-h-desktop', Number(params.logoDesktopSize || 40) + 'px');
footer.style.setProperty('--logo-h-mobile', Number(params.logoMobileSize || 28) + 'px');
function createSocialSvg(iconPath) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('width', '20');
  svg.setAttribute('height', '20');
  svg.setAttribute('fill', 'currentColor');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', iconPath);
  svg.append(path);
  return svg;
}
```

```css
.footer-logo img { height: var(--logo-h-desktop, 40px); width: auto; display: block; }
@media (width < 768px) { .footer-logo img { height: var(--logo-h-mobile, 28px); } }
```

### 6.13 主图双端图片

`category:"主图"` 的组件（主图 / 轮播）配置里**必须同时提供电脑端图片和手机端图片两个图片选择**（`desktopImage`、`mobileImage`，`x-editor.control:"image"`，中文标题「电脑端图片」「手机端图片」）。

- 两端都有时按断点各显示对应图片；**只上传电脑端时，手机端用电脑端图片按手机端比例裁切显示**（容器手机端比例 + `object-fit: cover`，默认居中，可用 `object-position` 调整），不得在手机端隐藏图片或留空；只上传手机端时电脑端回退手机端图；图片清空时撤下旧图 / 移除 `src`，按 `component-basics.md#image-width-contract` 补 `width` 档位（外链保留原址）。
- `onParamsChange` 时更新对应 `<img>`，媒体空值不保留旧图；轮播有手动切换时支持键盘操作，清理自动播放计时器。

```html
<picture class="hero-media">
  <source media="(max-width: 767px)" data-mobile />
  <img data-desktop alt="Hero banner" />
</picture>
```
```js
function paintHero(slide) {
  const mobile = slide.mobileImage || slide.desktopImage || '';
  const desktop = slide.desktopImage || slide.mobileImage || '';
  sourceEl.srcset = mobile ? withImageWidth(mobile, 960) : '';
  desktopImg.src = desktop ? withImageWidth(desktop, 1600) : '';
  desktopImg.hidden = !desktop;
}
```

### 6.14 购物车 / 抽屉改数量后价格同步

购物车页面与购物车抽屉里修改商品数量时，价格必须同步增加 / 减少，不能只改数量输入框或角标：

- 数量控件变化（`change` 或步进按钮）调用 `await sdk.cart.update(skuId, quantity)`；数量归零或点移除用 `await sdk.cart.remove(skuId)`。
- **操作成功后必须重新读取 `sdk.cart.snapshot({ signal })` 并重绘整行与摘要**：单行金额 = `unitPriceCents × quantity`，小计 = 新 `subtotalCents`（启用勾选时为有效且选中行 `unitPriceCents × quantity` 之和），用 `sdk.currency.formatMoney` 格式化一次、不再 `convertMinorUnits`；不能只改输入框、沿用旧快照金额，也不能只等 `cart:changed` 不主动刷新。
- 主动刷新与事件刷新共用请求序号，旧响应忽略；更新期间禁用该行数量 / 移除控件防重复；失败回滚数量与保留原金额并提示可重试；普通商品数量经新快照确认改变后按 §6.18 调一次 `sdk.tracking.track('cart_update', ...)`。

```js
async function changeQty(skuId, qty) {
  disableRow(skuId, true);
  try {
    if (qty <= 0) await sdk.cart.remove(String(skuId));
    else await sdk.cart.update(String(skuId), qty);
    const snap = await sdk.cart.snapshot({ signal });
    renderCart(snap); // 行金额 = unitPriceCents * quantity；小计 = subtotalCents（或勾选有效行合计）
    // sdk.tracking.track('cart_update', { skuId: String(skuId), quantity: qty, cartItemCount })（数量确实变化才记）
  } catch (err) {
    showRetry(err);
  } finally {
    disableRow(skuId, false);
  }
}
```

### 6.15 支付结果页商品明细

`category:"页面组件"` + `pageType:"支付结果页"` 的组件在模板风格允许的布局内展示买家购买的商品：商品图、商品名、规格和数量；数据必须来自订单查询接口，不得写死、伪造或从 URL 参数拼凑。

- `sdk.paymentResult.read()` / `watch` 的状态结果只回传 `orderNo/status/currency/payAmount/checkoutRetryable/msg`，**不含订单商品**；商品明细用 `sdk.order.paymentResult({ orderNo }, { signal })` 读取返回订单的 `items`（缺失时回退 `orderItems`）。`orderNo` 用 `sdk.navigation.segment('/payment-result')` 取得。
- 每行字段：`productName`、`skuName`、`image`（为空回退 `skuImage` / `productImage`）、`quantity`，可选 `productRouteName` 做站内链接；金额用订单 `currency` 和整数最小单位，只 `formatMoney` 不再换算；字段缺失省略对应元素，不输出 `undefined`。
- 状态渲染、轮询与 `payment.succeeded` / `payment.failed` 分发由 `sdk.paymentResult.watch`（单次读取 `sdk.paymentResult.read()`）负责；商品查询与状态查询共享 `context.signal` 和请求序号，离开页面或旧实例迟到结果忽略；商品图缩略图按 `width` 68/96/128/192 档位，商品名 / 规格用 `textContent`，规格为空不渲染空行。
- 商品区风格（列表 / 卡片、间距、圆角、配色、字号）跟随当前模板；代客订单非 draft 状态只返回 `orderNo/status/payAmount/currency`，`items` 缺失或为空时隐藏整个商品区，不显示占位商品；商品查询失败保留状态区与手动刷新，商品区可重试或隐藏；装修预览用本地示例商品，不调用真实订单接口。刷新只更新状态区，保留 `payment-result-status-after` 插槽节点、商品区与操作组焦点。

### 6.16 自定义下拉面板与指示性 SVG 图标

- 前台界面里的**指示性图标**（下拉箭头、勾选、关闭、加减、展开收起、分页箭头等）必须用**内联 SVG**（`viewBox`、`fill="none"` / `currentColor`、`aria-hidden="true"`），禁止使用浏览器 / 系统自带图标、Emoji、图标字体或字符符号（`▾`、`×` 等）。
- 下拉选择必须自建**自定义下拉面板**：`button` + `role="listbox"` / `role="option"` 列表；配色、圆角、边框、阴影、字号、选中 / 悬停 / 聚焦态跟随组件与站点风格；支持键盘 ↑↓ / Enter / Esc、点击外部关闭、焦点归还与窄屏适配；**禁止使用浏览器原生 `<select>` 弹层**（确需无 JS 兜底时也必须 `appearance:none` 去掉系统箭头并叠加内联 SVG 箭头）。
- 后台右侧配置面板的下拉由工作台统一生成，不在此列；但组件前台 UI 的内联 SVG 箭头 / 自定义列表必须按此实现。

```html
<div class="sort-select">
  <button type="button" class="sort-select__trigger" aria-haspopup="listbox" aria-expanded="false">
    <span data-label>Sort by</span>
    <svg class="sort-select__arrow" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
  </button>
  <ul class="sort-select__menu" role="listbox" hidden>
    <li role="option" data-value="featured" aria-selected="true">Featured</li>
    <li role="option" data-value="price-asc" aria-selected="false">Price: Low to High</li>
  </ul>
</div>
```
```css
.sort-select { position: relative; }
.sort-select__trigger { appearance: none; display: inline-flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 10px 8px 12px; border: 1px solid var(--border); border-radius: 8px; background: var(--surface); color: var(--text); font-size: 14px; }
.sort-select__menu { position: absolute; z-index: 30; top: calc(100% + 6px); left: 0; min-width: 100%; max-height: 240px; overflow: auto; margin: 0; padding: 6px; list-style: none; border: 1px solid var(--border); border-radius: 10px; background: var(--surface); box-shadow: 0 10px 28px rgba(0,0,0,.12); }
.sort-select__menu [role="option"] { padding: 8px 10px; border-radius: 6px; cursor: pointer; font-size: 14px; }
.sort-select__menu [role="option"]:hover, .sort-select__menu [role="option"][aria-selected="true"] { background: var(--accent-soft); color: var(--accent); }
```

### 6.17 结算验收补充（自定义项）

- **图片素材**：默认图来源按 §6.2 顺序；交付说明逐张写来源；不能本机路径 / `blob:` / `data:` / 过期签名 URL；图片字段可编辑；加载失败有回退。
- **手机端**：商品 / 专辑卡片 `width < 768px` 一排 2 个；列数 2 / 3 / 4 全部有规则（桌面默认 3 列不退化单列）；标题最多 2 行、无横向溢出、页面不臃肿；客户评价手机端 1 列 × 最多 4 条。
- **动效**：卡片 hover / 按钮 / Tab / 展开收起 / 弹层有克制的内联 CSS 过渡；无 `transition: all`；有 `prefers-reduced-motion`；静态初态可见。
- **色彩**：内容图片保持原色，不共用同一颜色罩 / 去色滤镜；遮罩只用于文字局部渐变、模态背景、hover / 装饰；风格化去色可关 / 可调。
- **配置面板**：覆盖六类主要调整项（展示 ≥ 6 项、页面主体 / 复杂区块 ≥ 10 项），每项真实生效；字段标题中文、无英文标题、无字段下说明、无眉题、无 alt 配置、数组有中文 `itemLabel`；默认值三处一致。
- **商品 / 专辑**：商品详情含星级 + 副标题 + 价格 × 数量；不内嵌客户评价；组合销售 / 多 SKU 限高滚动；非详情页多 SKU 先弹窗再 `sdk.cart.add`；SKU 规格按 `attr[].id` → `values[].id` 匹配 `skus[].specs[String(attr.id)]`（值 ID 不是下标）；商品 / 专辑 / 规格编号保持字符串；专辑卡片 / 列表不显示 `productCount`；专辑 `subtitle` 非空展示、空值不占位；多商品展示有「商品显示方式」（轮播 / 平铺）；单商品才开放单商品选择器；专辑列表类区块（非专辑列表页）配置可增减的多专辑数组（每项 `collectionRouteName` 用 `getCollectionRoutes`，空数组回退 `sdk.collection.list`）。
- **评价**：商品详情同步交付独立客户评价组件（真实优先、空评价回退虚拟评价、4 列 / 1 列最多 4 条、View all reviews 弹窗 / 平铺 + 关闭 / 收起）；订单详情已送达才可评（星级 + 文字 + 最多 5 图），支持修改（同 `itemKey`、未改图不传 `uploadIds`）与删除（有 `reviewId` 才显示删除，走后端删除后重新读取）；个人中心「我的评价」选做。
- **页头 / 页尾 / 主图 / 购物车 / 支付结果**：页头页尾双端 Logo 尺寸；页尾社媒内置内联 SVG 且只列海外平台；主图双端图片（只传电脑端时手机端裁切显示）；购物车改数量成功后重读快照重绘金额；支付结果展示订单商品明细（`items` 缺失隐藏商品区）。
- **验收方式**：在真实工作台（ego lite）实际滚动、点击、切参数、切换 2 / 3 / 4 列与手机宽度验证，不只截静态图；Admin2 / 模拟宿主 / 真实工作台三项分别记录通过 / 失败 / 未执行。

### 6.18 结账埋点与广告像素（最新补充速查）

> 完整事件与字段见 `references/checkout-integration.md#checkout-tracking`；这段只做 SKILL 内速查，避免和 references 多份维护。

- 统一通过 `sdk.tracking.track(eventType, data)` 上报（用适配层时 `checkout.track(name, data)`）；SDK 负责会话、访客 ID 与像素分发，组件不加载广告厂商脚本、不读写像素配置；埋点失败不阻塞报价 / 付款。
- **SDK 自动记录、组件不要补发**：`session_start`、`page_view`、`product_view`（商品详情路由调用 `sdk.product.detail` 且与当前 `routeName` 一致，同一商品只记一次）、`add_to_cart`（`sdk.cart.add` 成功后每普通商品一次，赠品不计）、`payment_attempt`（`session.submit` 实际发起创建订单前）、下单像素（创建订单成功后）、`purchase`（服务端确认付款成功，付款页跳转 / iframe 消息 / 结果页都只用于查询展示）。
- **需要组件按表上报**（`eventType` 只能取以下事件 + 自动事件名）：
  - `checkout_start`：进入结账且完成购买项快照读取后，`items:[{skuId,quantity}]`、`itemCount`、`currency`、`payAmount`（商品小计，排除赠品）。
  - `contact_submit`：联系信息通过当前表单校验时，可发 `{ hasPhone: boolean }`；姓名、邮箱、电话、完整地址不进入埋点。
  - `address_add`：收货地址校验通过时，`{ country: 大写两位国家代码 }`。
  - `shipping_select`：配送确认且当前地址 + 配送方式已有有效报价时，`{ methodId, payAmount: originalShippingFee, currency }`。
  - `payment_select`：顾客确认付款方式且当前输入有有效报价时（分页在付款步骤继续 / 提交，单页提交前），`{ methodId, payAmount, currency, skuIds }`；同付款方式 / 金额 / 币种只记一次。
  - `cart_update`：购物车页或抽屉改普通商品数量，`sdk.cart.update` 成功且重新读快照确认数量改变后，`{ skuId, quantity, cartItemCount }`；赠品、失败、未变化不记。
- 所有金额用当前币种最小货币单位；分页 / 单页结账按「进入结账 → 地址 → 配送 → 付款方式 → 付款尝试」顺序；优惠券刷新或相同配送重算不重复计为选择；装修预览与代客结账不发送这些事件；部分店铺宿主已接管同名事件时 SDK 会忽略组件调用，按表调用不会重复计数。

### 6.19 商品接口更新（kit 2026-12-23：SKU 按 ID 映射 + 商品分页 / 受管运行时 / 声明式组件）

> 官方原文见 `references/component-catalog.md#product-detail-contract`、`references/component-basics.md`（精简组件文件 / 完整格式兼容说明 2.26.0 / 核心职责的元素布局 / 同一主职责叠加多个能力）、`references/compact/product.detail.json`、`references/component-compact.schema.json`。

**1）SKU 规格映射（破坏性变更：商品详情与所有 SKU 弹窗都适用）**

- `attr[]` 规格组：`{ id, name, values: [{ id, value }] }`；`skus[].specs`：`{ [attr.id]: value.id }`（属性 ID → 值 ID 映射）。
- 选中某组值时，用 `specs[String(attr.id)]` 读出该组的值 ID，再在该组 `values` 里找 `id` 相同的选项；**值 ID 只在所属属性内唯一，不能当数组下标**（不要把值 ID 当索引去 `values[valueId]`，旧实现按下标对齐 `specs` 已废弃）。
- 旧数据仍按组名 / 组下标存储时可兜底：先按 `attr.id` 找，没有再按 `attr.name` / 组下标匹配；选项值兼容字符串或 `{ value | name | label }` 对象。
- 选不到组合、`stock` 缺失 / ≤ 0、数量 > 库存时禁用购买；`skus[].available` 不保证返回，提交结果以 SDK 为准；SKU 图片为空回退 `images[0]`。

```js
// SKU 规格匹配：attr.id -> values.id，映射不到时按组名 / 组下标与值文本兜底
function attrKey(group, gi) {
  return group && group.id != null && String(group.id) !== '' ? String(group.id) : String((group && group.name) || gi);
}
function valueKey(val, vi) {
  if (val && typeof val === 'object') {
    if (val.id != null && String(val.id) !== '') return String(val.id);
    var text = val.value != null ? val.value : (val.name != null ? val.name : val.label);
    return String(text != null ? text : vi);
  }
  return val == null ? String(vi) : String(val);
}
function pickSku(product, selected) {
  var attrs = Array.isArray(product && product.attr) ? product.attr : [];
  var skus = Array.isArray(product && product.skus) ? product.skus : [];
  var keys = Object.keys(selected || {});
  if (!skus.length) return null;
  if (!keys.length) return skus[0];
  var hit = skus.find(function (sku) {
    var specs = (sku && sku.specs) || {};
    return keys.every(function (key) {
      var want = String(selected[key]);
      var attr = attrs.find(function (g, gi) { return attrKey(g, gi) === key || String(g.id) === key; });
      var values = attr && Array.isArray(attr.values) ? attr.values : [];
      var vi = values.findIndex(function (v, i) { return valueKey(v, i) === want; });
      var value = vi >= 0 ? values[vi] : null;
      var ok = [want];
      if (value) {
        ok.push(String(value.id != null ? value.id : valueKey(value, vi)));
        ok.push(String(vi)); // 旧数据：值下标
      }
      if (Object.prototype.hasOwnProperty.call(specs, key) && ok.indexOf(String(specs[key])) >= 0) return true;
      if (attr) {
        // 旧数据：specs 的键是组名或组下标
        var gi = attrs.indexOf(attr);
        var aliases = [String(gi), String(attr.name || ''), String(attr.id || '')];
        return aliases.some(function (alias) { return alias && Object.prototype.hasOwnProperty.call(specs, alias) && ok.indexOf(String(specs[alias])) >= 0; });
      }
      return false;
    });
  });
  return hit || null;
}
```

**2）商品相关接口（SDK 2.26.0 类型化；接口本身原有）**

| 接口 | 用途 / 返回 |
|---|---|
| `sdk.product.listPage({page,size,keyword?,collectionId?,tagId?,minPrice?,maxPrice?,sortBy?}, {signal})` | 商品列表带可选标签：`{total, records, availableTags}`，`availableTags` 项 `{id, name, color}`；同一轮不用再调 `sdk.product.page` |
| `sdk.product.page({keyword, page, size}?, {signal})` | 商品 / 搜索分页：`{total, records}` |
| `sdk.collection.list({}, {signal})` | 专辑列表（含 `subtitle`） |
| `sdk.review.summary({productId}, {signal})` / `sdk.review.allPage({page,size}, {signal})` | 评分摘要 / 全店评价分页；`productId` 传商品字符串编号 |
| `sdk.product.detail({routeName}, {signal})` | 商品详情：`subtitle`、`attr`（`id` / `name` / `values[{id,value}]`）、`skus[].specs`（属性 ID → 值 ID） |

**3）受管商品运行时（仅宿主确认提供时使用，本地构建尚未上线）**

`ShopCC.managedCommerce(context.sdk).product(routeName)` 返回 `{ read, choose, view, promotion, add, buyNow }`：

- `read()`：`{ routeName, productId, name, skus[{id,name,stock,price,available}], skuId, unitPriceCents, currency, stock, quantity, available, busy }`。
- `choose(skuId, count?)` 选规格 / 数量；`add()` / `buyNow()` 走受管加购与立即购买；`promotion()` 返回 `{subtotal, discount, total, currency} | null`；`view` 提供 `images`、`firstCollectionId`、`subtitle`、`imageFor(id)`、`format(amount)`。
- `bindSlot({kind: 'product_price' | 'add_to_cart' | 'promotion_summary' | 'cart_entry', id, view: {variant?}}, routeName?)` 把价格 / 加购 / 优惠摘要 / 购物车入口交给宿主渲染，返回 `{ subscribe(listener), read(), activate? }`；`managedCommerce.subscribe(listener)` 监听状态变化并返回取消函数。

**4）声明式商品组件（businessBinding / elements；jsCode 必须为空串）**

- `component.schema.json` 顶层新增 `businessBinding`：`{ category, type, capabilities?, layout?: 'elements', uiScript? }`；**带 `businessBinding` 的组件 `jsCode` 必须为空字符串**（Schema `allOf` 强制），不写内联事件、内联样式、脚本或自定义表单。
- 商品核心职责：`category:"core"`，`type` 取 `product.detail` / `products`（全部商品页）/ `collection.products`（专辑商品页），`layout:"elements"`；元素用 `data-sc-widget="…"`（容器，留空由 SDK 绘制）、`data-sc-bind="…"`（文本占位）、`data-sc-action="…"`（动作按钮）标记。
- `product.detail` 七个必需元素：`product.gallery`、`product.title`、`product.price`、`product.stock`、`product.variants`、`product.quantity`、`product.addToCart`（`product.subtitle` 可选）。
- 商品能力（`capabilities` 写在顶层 `businessBinding`，不要写进 `params`）：`product.reviews`（`reviews.list`）、`product.discount`（`discount.amount`）、`product.bundle`（`bundle.tiers`，实例参数 `bundleRouteName`）、`product.gift`（`gift.items`）、`product.list`（`products.cards`）、`product.related`（`related.rail`，仅 enhancement）、`collection.list`（`collection.cards`，仅 enhancement）。
- 实例参数：`catalogOptions`（全部商品 / 专辑商品墙：`pageSize` 1–60、`showFilters`、`addText` 等）、`productPanel`（图文商品面板，需同时声明 `product.list` 与 `product.reviews`，`relatedLimit` ≤ 4）、`featuredProducts`（专辑精选商品：`collectionRoute`、`productLimit` 2–12、`showRating` 等）。

**5）精简组件文件（compact，V3 底座格式）**

- 单个 JSON 只需 `key`、`name`、`html`，按需加 `css`、`settings`、`business`、受限交互 `js`；不要混入完整格式字段、版本号或编辑器元数据。结构以 `references/component-compact.schema.json` 为准，样例见 `references/compact/*.json`（商品：`compact/product.detail.json`、`compact/products.json`、`compact/collection.products.json`）。
- `settings` 每项写 `type` + 中文 `label`，支持 `text / textarea / richtext / image / video / color / number / switch / select / link / product / collection / menu / list / group`；HTML 用 `data-setting="…"`、颜色变量 `var(--setting-accent)`；业务元素用 `data-sc`（如 `<div data-sc="reviews.list"></div>`、`data-sc="product.title"`），容器留空、动作按钮保留文案、不要和 `data-setting` 叠在同一元素。
- 受限交互 `js`（等价于 `businessBinding.uiScript`）：只允许 `export function mount({ui, settings}) { … }` 子集（≤ 64 条语句、≤ 8192 字符），可用 `ui.hide/show/toggle/toggleActive/carousel/prev/next/on/element/style/animate/reset/subscribe`；`ui.element('product.price').style('tabular')`、`ui.subscribe('product.priceChanged', …)`；不写任意函数、循环、变量声明、注释，不访问 DOM、网络或 SDK。
- 当前完整格式（`format:"shopcc-v2-component"`）仍是默认交付格式；精简组件与 `businessBinding` 仅在目标宿主支持声明式挂载（V3 底座 / 已升级工作台）时使用，导入前先跑 `ShopCC.componentBindings.validateComponent(componentFile)` 或对应预检。

**6）编号与解析**

商品 / 专辑 / 规格 / 订单编号保持十进制字符串（`UNSAFE_NUMERIC_ID` / `REVIEW_PRODUCT_ID_INVALID`）；嵌套 JSON 文本里的超大整数用 `ShopCC.parseIdJson(raw)` 解码为字符串，不把编号写成 JSON 数字。

<a id="reference-collection"></a>

### 6.20 参考网站采集与「基础设置」偏好基线（STRIDE 实证）

完整可执行流程、脚本与 20 模块映射表见 `references/reference-site-collection.md`；此处列必须牢记的硬规则与速查。

**1）优先级**：用户当次明确指令 / 最新确认截图 > §6.0 与本节偏好基线 > 参考实店实测证据 > 官方契约（SDK 2.26.0 / Schema / Admin2 syntax-check，永不可破）。参考实店或用户截图明确存在的元素（如 `精选专辑` 的专辑商品数量 `showCount` 默认 `true`、`showSubtitle` 默认 `false`）按「显式参考覆盖」还原并做成开关，不按通用默认擅自删掉。

**2）采集门禁（任一未达成禁止写组件代码）**
- 证据目录 `reference-audit/<theme>-<preset>/`：`manifest.json`、`tokens.json`、`popups.json`、`sections.desktop.json`、`sections.mobile.json`、`interactions.json`、`pages/*.json`、`shots/{desktop,mobile,popups,states,pages}/`。
- 双端视口独立清单：桌面 `1440×900`、手机 `390×844`，用 CDP `Emulation.setDeviceMetricsOverride` 固定视口（截完 `clearDeviceMetricsOverride`）；**禁 `page.screenshot({fullPage:true})`**（ego 实测临时改 1×1 触发 resize/matchMedia）。
- 每区块必须同时有：流式 `flowTop` / `height`、桌面+手机逐屏 PNG、计算样式 JSON、关键交互态截图、看图确认 `verified:true`。高区块按 `0.78×视口高` 重叠分段；滚动叙事 / sticky runway 块（Helix `scroll_reading_text` 约 3104px、`scrolling_cards` 2591px、`scrolling_hotspots` 2381px）按行程 0/25/50/75/100% 多帧截图。
- **每张截图都实际打开看**（检查无弹窗遮挡、图片加载、内容未被截断、状态正确）；只跑脚本不看图不算采集。
- 懒加载：截图前先 `0.8×视口高` 步长渐进滚完整页触发懒图/入场动画，再滚回目标。

**3）Shopify 主题页与弹窗实测要点**
- 主题页 `View demo` 是 `<button data-action="demo-store-responder#scrollAndActivate">`，点它只激活页内**按 1200px 设计宽 CSS 缩放**的 iframe（`iframe.src` 由空变为 `https://<slug>.myshopify.com/`），**不新开 tab**；不要审计这个被缩放的 iframe。从点击后的 `iframe.src` 或 HTML 正则 `https?://[a-z0-9-]+\.myshopify\.com` 取真实 demo origin，在自己的 Page 正常视口打开。记录 URL 里准确的 preset（Helix 同级还有 `marlow`/`selene`/`elvara`/`norda`，不同 preset 颜色/字体/区块不同，不能混采）。
- 弹窗：Helix 的订阅弹窗位于 `.shopify-section-group-overlay-group`（`custom-popup` / `dialog-component.newsletter-popup-signup-form`），**切到 390×844 手机视口的瞬间自动弹出**为底部抽屉（毛玻璃模糊遮罩、顶部拖动条、右上仅图标 `×`、青柠 `NEWSLETTER` 胶囊、`Get 20% off your first order`、Women/Men 勾选、圆角邮箱框、黑胶囊 `Unlock 20% off`）；桌面 8s+滚到 1800px 未弹。关闭后还可能浮现悬浮重开按钮 `.custom-popup-floating-button` / `CUSTOM-POPUP-BUTTON` / 关闭 `.custom-popup-floating-button-close`（`aria-label="Close"`）。
- 弹窗处理：先专门观察并截图存档到 `shots/popups/` 并写 `popups.json` → 用弹窗自身关闭按钮或 `Escape` 关闭 → 验证 `dialog[open]` 为 0、无可见遮罩、`body`/`html` 的 `overflow` 不为 `hidden` 且 `body.style.position !== "fixed"`、`window.scrollTo` 可用 → **每张正文截图前用 `elementFromPoint(内宽/2, 内高/2)`/`preflight()` 复查**，弹窗会因延迟/滚动/切视口重复弹出。**不要**用全局 `.overlay{display:none}`（Helix 区块内 `.overlay` 是装饰遮罩层），也**绝不用** `Network.clearBrowserCookies` / `clearBrowserCache` / 无 `browserContextId` 的 `Storage.clearCookies` 清 profile（先读 ego `references/clearing-state.md`）。
- 手机清单必须独立生成：`header_mobile`、`menu_mobile` 桌面端 `h=0`，切到手机后 `header_mobile` 为 `display:block; height:56px`。禁止拿桌面 `h>0` 过滤后的列表用于手机。
- sticky 坐标：不要用 `rect.top + scrollY` 当文档坐标（Helix footer 外层曾 `position:sticky`、`scrollY=0` 时 `y=111`）；在同一同步 `evaluate` 内临时把外层 `position` 设 `relative` 量完立即还原，并记录 `stickyKids` 与 `isRunway`。

**4）Helix 实测 Token 速查**

| 角色 | 值 | 用途 |
|---|---|---|
| 页面底 / 标题 / 正文 | `#ffffff` / `#131313` / `#323232` | `--paper` / `--ink` / `--text` |
| 商品图底 / 大面板 | `#f2f2f2` / `#f1f4f7`、`#edf0f2` | 方图浅灰底 / 浅蓝灰大面板 |
| 主按钮 / 页脚 | `#25282a`（`#1f1f1f`）/ `#202020`（`#222222`） | 黑色胶囊按钮 / 碳黑页脚 |
| 青柠点缀 `--lime` | `#d3f285` | **仅**公告栏、标题荧光底线、标签胶囊、倒计时面板 |
| 促销红 / 紫标签 / 橙线 | `#e11b1b` / `#8412b4` / `#f5a623` | 折扣价与 `-xx%` / `LIMITED` / 倒计时强调线 |
| 字体 / 圆角 / 宽度 | Archivo + Figtree（保留系统回退）；卡片 16px、面板 24px、胶囊 999px；内容宽 1520/1580（页头页脚约 1600）、`gap` 16–20px | 标题 700、h2 36/46.8、主图 68px（手机约 34） |

**5）Helix 首页 20 位置 → STRIDE 组件速查**（完整参数字段表见 `references/reference-site-collection.md` §11.6）：通知（公告栏）→ 页头导航（页头，首页透明版）→ 主图（`slides` 双端图 + `overlap` + 序号）→ 趋势商品（`Top 10 trending`，排名数字 + 快捷加购）→ 精选专辑（`FEATURED COLLECTIONS`，多专辑对象数组 + 封面覆盖 + 行 hover 预览 + 色卡托盘 + `showCount` 默认开）→ 精选商品（`product_tabs` 三页签 + 促销卡 + 进度线）→ 合作品牌（`Featured in:` 媒体条 `style` 字形选择）→ 品牌宣言（`HELIX VISION` 滚动点亮文字，`scrollHeight` 倍数）→ 独特卖点（3 张 sticky 叠卡 + 模糊遮罩）→ 图文商品 ×2（Men's 左图 / Women's 右图 `imagePosition`，同一组件两个实例）→ 社区口碑（`type` 评价/照片混排 UGC 数组 `Show more/less`，不伪造 Verified）→ 可持续跑马灯（背景图 + 循环短语，`phrases` 用对象数组）→ 场景卡片（3 卡 + `showPlus` 商品预览）→ 新色展示（圆形轨道 `orbitSize` + 虚线环 + 高亮词 + cutout/自定义贴图）→ 地形热点（`ALL TERRAIN` 编号热点；手机端圆点在上、文字卡在下，默认第 1 个展开，点圆点切换并高亮，再点当前圆点不收起）→ 单品橱窗（场景图 + 悬浮商品图，`productRouteName` + 自定义商品图覆盖）→ 优惠横幅（`Find your fit – get 20% off` 橙线高亮词 + 青柠倒计时面板 + 测验弹窗 CTA）→ 社媒墙（`@handle` + Follow us + `images` 对象数组）→ 品牌页脚（订阅 + 栏目 + 大字标 + 支付图标 + 地区货币行 + 政策链接 + 海外社媒 SVG）。

**6）小金工作台「基础设置」速查（只读查看：`GET /api/templates?id=template-...` 返回 `{encoding:"gzip-base64",data}`，gunzip 后取各模块 `data-xiaojin-params-schema` / `data-xiaojin-import-defaults` / `data-xiaojin-import-params`；勿改用户模板）**
- 单组平铺：所有根级 `properties` 渲染进唯一「基础设置 Parameters N 项」分组（无自定义分组 tab），顺序 = `paramsSchema.x-editor.propertyOrder.filter(k => properties[k])`，固定排除 `productConfigMode` → **根 `propertyOrder` 必写**（STRIDE 线上 34/34 模块全写）。
- 标题：`configFieldLabel` 删除标题里所有 `（…）` 括号段（`选项卡名称（可选）`→`选项卡名称`）；单位只认 `x-editor.unit`（或标题括号中 `px|像素|%|秒|毫秒|em|rem`）→ 单位写 `x-editor.unit`，标题 ≤12 汉字纯中文。
- 类型：`configFieldType` 顺序 专辑→商品→array→object→boolean→color→image→image-select→textarea→link→select→number→key 正则；显式写 `control`（`color`/`image`/`link`/`textarea`/`richtext`/`select`/`number`/`product-picker`），不要靠 key 猜。带有限 `minimum` 与 `maximum` 且 max>min 的数字会同时渲染滑块 + 数字框（`step = multipleOf || x-editor.step || 1`）。`inputWidth:"narrow"` 小金不读但官方读，保留。
- 下拉：`type:"string"` + `enum` + `default`（值之一）+ `x-editor:{"control":"select","choices":[{label:中文,value:英文}]}` 双写（小金先读 `enum` 再用 `choices` 补中文 label/image；只写 `enum` 会裸露英文值）。
- 专辑/商品/菜单选择：`collectionRouteName`「专辑」用 `{"control":"select","options":"getCollectionRoutes"}`（不用 `getCollections`，**不写 `control:"collection-picker"`**——官方 Schema `$defs/control` 无此项会拒收）；商品用 `{"control":"product-picker","options":"getProducts"}`；菜单 `menuNavigationId`「商店菜单」`{"control":"select","options":"getMenuNavigations"}` 排第一位，默认 `""`（`mock-nav-header` 仅小金预览模拟值，不写进正式默认）。
- 数组：`items:{type:"object", properties:{...}}`（禁原始字符串数组，否则小金子项显示「值」——STRIDE 跑马灯 `phrases` 即反例）；`x-editor:{"itemLabel":"幻灯片","itemTitleField":"title","collapsible":true}` 双写（官方 32+ 认 `itemLabel`；小金认 `itemTitleField`/`exportItemTitleField`：`label→title→heading→name→text`，文字为空回退 `条目 N`；`kit.mjs` 只保留 `title|label|name|text|heading|question|answer|summary|caption|alt`）；`title`/`label` 放 `items.properties` 第一位且默认非空；子字段顺序 = `Object.keys(properties)`（小金不读 `items.propertyOrder`）；必须给完整 `items.default`；`maxItems` 限添加、无拖拽排序；`collapsible` 小金忽略。
- **`x-editor.showWhen` 跨工作台**：官方读 `{"field":"showButton","value":true}`（或多键并列 `{"layout":[...],"showButton":true}`、`hiddenWhenSet`）；小金 `configShowWhenVisible` **只读 `rule.field` + `rule.equals`**（数组 OR），不读 `value`，不执行 `hiddenWhenSet`。只写 `value` 在小金**永久隐藏**（STRIDE 线上：`collectionList.collections/excludeCollections`、`新色展示.buttonLabel/buttonLink`、`orderDetail` 6 个评价字段均中招）；只写 `equals` 在官方不显示（`趋势商品.buyText` 等）。**安全做法**：核心/常用字段常显 + JS 判断开关是否渲染；必须显隐时写单字段双键 `{"field":"enableBuyNow","value":true,"equals":true}` 并在目标工作台实测（STRIDE `图文商品.buyText`、`社区口碑.type` 已是双键）。`description` 在小金会渲染为字段下灰字提示 → 按 §6.0 规则 4 不写。`x-product-config` 两边都支持：`fields` 是字段 key 字符串数组（`references/examples/v2-open-product-config.json`），颜色/滑杆同时写 `format:"color"|"range"` 与 `x-editor.control`，`defaultParams` 加 `productConfigMode:"uniform"`。
- **STRIDE 偏好基线**：尾部固定外观段 `background` → `textColor` → `accentColor`（按钮颜色/强调色）→ `contentWidth`（1520/1580，760–2200）→ `spaceY`（34–54，0–140）；显示方式 `displayMode`（轮播/平铺，英文值 `carousel`/`grid`）；商品卡四开关默认 true：`showSwatches`、`showSaveBadge`、`showCompare`、`showTag`；快捷加购组 `quickText`（`Choose options`）/`quickAddTitle`/`addText`/`enableBuyNow`/`buyText`/`showQuantity`/`openCartAfterAdd`/`lowStock`（6）/`viewDetailsText`；`onParamsChange` 原位生效返回 `true`；封面/商品图覆盖字段留空回退接口；**线上 STRIDE 的陷阱不要照抄**：`phrases` 字符串数组、`博客列表/文章详情` 过薄、名为「客户评价」实为 FAQ 的模块（评价须按 §6.9 独立真实评价组件）、只写 `value`/只写 `equals` 的 `showWhen`、被实例污染成默认的 `SoleDuo`/`STRIDE`/`mock-nav-header`/`best-sellers`/Pinterest 图、页脚 `previewText`（Preview only 违 §1）。

**7）典型字段 JSON 样例（`paramsSchema.properties` 片段；完整更多样例见 `references/reference-site-collection.md` §12）**

```json
{
  "menuNavigationId": {
    "type": "string",
    "title": "商店菜单",
    "default": "",
    "x-editor": { "control": "select", "options": "getMenuNavigations" }
  },
  "displayMode": {
    "type": "string",
    "title": "商品显示方式",
    "default": "carousel",
    "enum": ["carousel", "grid"],
    "x-editor": {
      "control": "select",
      "choices": [
        { "label": "轮播", "value": "carousel" },
        { "label": "平铺", "value": "grid" }
      ]
    }
  },
  "collections": {
    "type": "array",
    "title": "专辑列表",
    "default": [{ "collectionRouteName": "", "coverImage": "" }],
    "items": {
      "type": "object",
      "title": "专辑",
      "default": { "collectionRouteName": "", "coverImage": "" },
      "x-editor": { "propertyOrder": ["collectionRouteName", "coverImage"] },
      "properties": {
        "collectionRouteName": {
          "type": "string",
          "title": "专辑",
          "default": "",
          "x-editor": { "control": "select", "options": "getCollectionRoutes" }
        },
        "coverImage": {
          "type": "string",
          "title": "自定义封面",
          "default": "",
          "x-editor": { "control": "image" }
        }
      }
    },
    "x-editor": { "itemLabel": "专辑", "collapsible": true }
  },
  "enableBuyNow": {
    "type": "boolean",
    "title": "开启立即购买",
    "default": true
  },
  "buyText": {
    "type": "string",
    "title": "立即购买文字",
    "default": "Buy it now",
    "x-editor": {
      "control": "text",
      "showWhen": { "field": "enableBuyNow", "value": true, "equals": true }
    }
  },
  "background": {
    "type": "string",
    "title": "背景颜色",
    "default": "#ffffff",
    "x-editor": { "control": "color" }
  },
  "contentWidth": {
    "type": "integer",
    "title": "内容最大宽度",
    "default": 1580,
    "minimum": 760,
    "maximum": 2200,
    "x-editor": { "control": "number", "inputWidth": "narrow", "unit": "px" }
  },
  "spaceY": {
    "type": "integer",
    "title": "上下间距",
    "default": 54,
    "minimum": 0,
    "maximum": 140,
    "x-editor": { "control": "number", "inputWidth": "narrow", "unit": "px" }
  }
}
```


**8）跨主题差异、自检与高效采集（Lorenza + Pebble 实测，2026-12-28 自检）**
- **风格彼此独立**：每个主题、每个组件都按实测建立 tokens 与样式（色板/字体/圆角/按钮/图片底/页头/页脚/动效都可能完全不同），不跨主题套用；同主题同类型多实例也可不同变体 → 用参数开关而不是复制组件或写死样式。通用默认（无眉题、无 2 列、无数量）仅在参考未展示时用并做成可开关。
- **工具包** `references/reference-audit-toolkit/`：`config.example.json` + `round-01-resolve-demo.mjs`（`iframe.src` 优先、同主题 preset 过滤、其它主题 demo 域名不误取）+ `round-02-inventory.mjs`（双端清单、弹窗观察/关闭/去重、`headerProbe`、0 高页头外壳有效高度、连字符/时间戳 type）+ `round-03-capture.mjs`（Node 侧渐进滚动、descendant `pinnedHeader`、顶部区 `flowTop <= pinnedHeader+140`、`usable = vh - pinnedHeader` 分段、预检 dedupe + clientWidth、拒绝式关闭 + `dialog.close()`）+ `verify-audit.mjs`（证据/PNG 尺寸/verified 校验）。
- **常见坑**：主题页 HTML 混入其它主题演示域名；页内 `await setTimeout` 滚动循环会撞 15s `evaluate` 超时（改 Node 侧 + `behavior:"instant"`）；组类名在 `.shopify-section` 自身（勿用后代选择器）；页头粘性可能是祖先 `header-container.is-sticky`、`body.header-pinned` 或 sticky 外壳（Lorenza 64/65，Pebble 桌面 80 / 手机 60），0 高 wrapper 需取可见子元素并集；弹窗可能滚动触发 + 频控 + 原生 `<dialog class="dialog dialog--modal">` + 拒绝式按钮（`I'll pay full price`/No thanks 等），首次出现即截图存档，按元素去重，`dialog.close()` 兜底；overlay group 关闭态 h=0 是正常（看 children/htmlLen/textSample，不看高度）；离屏抽屉 `rect.x == clientWidth` 不算视口内弹窗（用 `clientWidth` + 面积比例）；重复 ID（如两个 `#quick-search`）要遍历可见项；`html.lenis` / 平滑滚动库或动态布局使 flowTop 漂移 → `shotMeta` 记录实际 scrollY 校验；公告/跑马灯过渡帧会叠字 → 350–500ms 重截并记 `animatedTickerTransition`；桌面轮播箭头/快捷购买按钮 hover 才现形；hero 测 6.5s + 控件数判断是否自动轮播；`/account` 可能 302 到 `/account/login`；同商品桌面/手机显示价可能有市场舍入差；手机列数/布局以参考为准（Lorenza 专辑页单列、故事/社媒单卡轮播）。
- **六主题冒烟补充（2026-12-28，Pebble/Shapes/Local/Igloo/Lollipop/Athora，toolkit v4）**：弹窗可能是自定义标签（`modal-box`/`quick-add-modal`/`custom-popup`，如 Local 年龄门 `modal-box.popup-age-verification.active`，仅 `Enter` 按钮 + `body.modal-opened`）+ 频控只出现一次；`modal-opener` 是图片放大包装不是弹窗；抽屉/弹窗可在 `shopify-section-group-layer-group`（`display:contents`）或 main 内 `shopify-section-<name>`；overlay 组内 `mobile_bottom_navbar`（h58）等常驻条要归 `persistentBars` 不当弹窗；页头可用 `<data-island class="site-header">`/`<main-header>` 等非 `<header>` 标签；Athora 为自动隐藏 sticky header（下滑 top:-60 隐藏 pinned=0、上滑 0..60 → 存 `revealedPinned`/`autoHideHeader`）；Pebble 80/60、Lollipop 118/114、Shapes/Local/Igloo 非粘性；长页 27k px 与 4 个 runway 且集合按视口不同。工具包 v4 已内置以上修正（见 `references/reference-site-collection.md` §6.5/§14/§15.5）。
- **高效采集**：先 DOM 预扫（≤20 条按钮/触发器/弹窗/轮播清单）定 5–8 个关键交互；双端清单一次跑完；截图预算——runway 先取状态指纹（无变化只留 0/50/100 或更少并记 `stateUnchangedFrames`）、静态高块按 `0.8–0.85 × usable` 覆盖首尾（超 5 段只截首/中/尾并注明）、<80px 小条 `sharedWith`/`tiny`、P0 核心交易页全量双端 + P1 内容页 `00-top`+清单；每批 4–8 区块增量写盘；Read 看图批量 5–6 张并一次脚本回写 `verified+notes`（未看分段标 `notRead:true` + 原因）；采完必须 `node verify-audit.mjs <auditRoot>` 0 错误并把自检结论写进 `manifest.selfCheck`/交付说明；用户说「不用采集这些模板」时停止扩展，把经验回填 skill。完整问题库与自检 10 项见 `references/reference-site-collection.md` §15。

## 7. 文件清单

- `references/llms.txt` — 官方入口页
- `references/component-*.md` — 按功能拆分的分册（basics / shared / navigation / cart / catalog / payment / account / editorial / display / subscription / editor）
- `references/storefront-acceptance.md` — 逐页逐组件验收表
- `references/component-implementation-checklist.md` — 制作约束摘要与已知硬缺口
- `references/component.schema.json` — JSON Schema
- `references/component-compact.schema.json` — 精简组件（compact）JSON Schema
- `references/compact/` — 19 个精简组件样例（含 `product.detail.json` / `products.json` / `collection.products.json`）
- `references/sdk/` — SDK 各版本 `.d.ts`，当前只用 `2.26.0/`
- `references/sdk/releases.json`、`sdk-version-history.md`、`sdk-quick-reference.md`
- `references/storefront-v2-sdk-api-reference.md`、`api-controllers.ts`、`shopcc-sdk-v2.ts` — operation 级接口契约
- `references/checkout-integration.md`、`checkout/shopcc-checkout.js|.d.ts` — 结账会话接入与兼容适配层（1.0.0，委托宿主 `createSession`）
- `references/address-regions-guide.md`、`discount-activities-guide.md`、`product-component-config-guide.md`、`export-conversion-guide.md`、`trial-preview-guide.md`
- `references/examples/` — 14 个可导入示例（已带 `loadingBox` 与 2.26.0 声明）
- `references/reference-site-collection.md` — 参考网站（Shopify 主题等）完整采集流程（demo 解析 / 弹窗治理 / 双端逐屏截图 / 计算样式 / 交互 / 内页 / 映射表）、小金工作台「基础设置」跨工作台规范与 STRIDE 偏好基线（用户自定义补充）
- `references/reference-audit-toolkit/` — 参考网站采集可运行工具包（`config.example.json`、`round-01-resolve-demo.mjs`、`round-02-inventory.mjs`、`round-03-capture.mjs`、`verify-audit.mjs`；2026-12-28 由 Lorenza/Pebble 实测修正 v4（Lorenza 完整 + 六主题冒烟：自定义弹窗标签/年龄门/layer-group/常驻底栏/自动隐藏页头））
- `references/assets/social-icons/` — 19 枚社媒 SVG 图标（`icons.json` 元数据 + `*.svg` 完整文件，Simple Icons / Remix Icon，CC0 / Apache 2.0；**只收海外主流平台，不含国内社媒**）
- `references/ai-checklist-bundle/` — 62 个可导入对照组件与 `_shared` 构建脚本
- `references/ai-guide.md` — 完整长指南
- 本文件 §6 — 被 references 精简/回退的自定义规范与可复制实现示例（含套餐只读、图片素材、网格/手机端、动效、色彩、配置面板、商品详情、SKU 弹窗、客户评价、订单评价、Logo/社媒、主图双端、购物车改价、支付结果明细、埋点速查、参考网站采集与基础设置偏好）
