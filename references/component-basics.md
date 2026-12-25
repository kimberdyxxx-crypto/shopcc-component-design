# 通用交付与分类

> 存量兼容（2.26.0 本地验证，待部署）　旧页脚的 brandName 仅作兼容，展示仍按 logoText 和店名回退。搜索控件接受旧 title 文本，导航旧 logoImage 为空值时沿用默认图标。新文件沿用当前组件声明，其他职责不能借用这些字段。

## 旧组件参数预检（SDK 2.26.0，本地验证，未部署）

在隔离的预升级环境中调用 `await ShopCC.componentBindings.adaptLegacySettings(binding, schema, params)`。传入已核实的候选业务声明、原参数 Schema 和合并后的实际参数。实例只覆盖默认值的同名顶层字段，列表和对象整体替换。每个版本分别验证默认值和各组实例，不能只测试第一行。

- `settingFields` 与 `params` 配套用于 SDK 挂载试验。文案、颜色、开关、媒体、嵌套列表和分组仍需在目标布局中绑定。保留原始 Schema、原参数及控件选项作为回退依据，这两个返回值不能直接用作组件导入文件。
- `widgetKeys` 列出未分入展示设置的参数。平台字段继续按控件默认值校验，不能通过同名展示字段覆盖。未声明字段、字段类型错误、未知代码配置会拒绝预检。
- `missingInputs` 列出当前声明缺失的输入。轮播检查 slides，问答检查 questions，套餐检查 bundleRouteName。遇到缺项先确认原组件是否真的需要这项能力。不能伪造商品、媒体或链接来通过检查。

该方法不会修改线上数据，也不会执行旧组件脚本。通过预检后仍需检查布局、交互、商品范围和交易流程。

### 旧轮播职责预检（本地验证，未部署）

仅当旧组件的**候选**能力中有 `media.carousel` 时，先核对原始实现、实际数据和所在页面。定时器、画廊或横向滚动本身不足以判定为图片轮播。已有正式业务声明请按原声明验证。

在隔离环境逐组调用 `ShopCC.componentBindings.planLegacyCarousel(binding, params, source)`，显式提供已核实的来源。

- `{kind:'images', keys:['firstImage','secondImage']}` 从当前参数按顺序选取已有图片，不覆盖原 slides。已有 slides 直接走参数预检。不得把视频封面、商品编号当作轮播图。
- `{kind:'text', rows:['First','Second'], intervalMs:4000}` 把纯文本快照交给受限交互。0 表示只手动切换。不会导入旧脚本、富文本样式或卡片跳转。请对每组实例与参数变更重新生成。
- `gallery` 和 `products` 分别检查商品详情图库和商品列表候选是否已承接数据。它们不授予业务资格。其他来源 `timer`、`video`、`cards`、`collections`、`receipt`、`embedded` 标为专项复核。仅从候选移除已确认不适用的图片能力。

使用结果的 binding 和 params 调用 adaptLegacySettings。将结果 markup 与对应模板拼接后重新执行 validate。review 为真时仍缺少对应职责或原交互，不能计作该功能通过。预检不写入装修，也不保证原实例的显示、排序、数据范围、购买行为或无障碍操作等价。

### 特殊交互预检（SDK 2.26.0，仅本地）

隔离宿主可以显式调用 `ShopCC.componentBindings.mountLegacyInteraction(root, spec, signal)`。一次挂载使用独立根节点与 AbortSignal，重建或卸载前调用所属控制器的 abort()。它只控制宿主准备好的节点，不会在商城自动执行。不要把节点、事件处理函数或原脚本写进组件 JSON。组件的受限交互脚本仍只使用已支持的 ui 指令。

`planLegacyCarousel` 的 interaction 是待核验的参数描述，review 仍为真时必须实际测试对应交互。非计时器使用宿主提供的 data-legacy-item 节点。可选 data-legacy-prev、data-legacy-next 和一一对应的 data-legacy-dot 用于切换。

- timer 由宿主传入同一实例的 trigger 和 output，前者通过 aria-expanded 表示购物车开关，后者为专用的文本节点容器。倒计时从 25 分钟起，关闭暂停，重新打开继续。宿主仅在购物车刷新成功时调用返回的 reset()。计时不预留库存，不改变折扣、金额或订单状态。
- video 的 items 需与卡片对应。每张卡使用 video 及带 data-legacy-link 的链接，可选 data-legacy-sound 按钮。linkType 为 product 或 collection，配套字段保存已核实的路由名。宿主先在当前店铺解析路由。传入 autoPlay 和已核实的 fallbackMs（0、4000 或 4500）。默认静音，离开视口暂停，播放完毕才自动前进。回退定时器只在当前视频未播放时推进。
- collections 由宿主以已选择的专辑获取本店商品，生成卡片后再挂载。未选择专辑时保持空态。drag、autoplay、intervalMs、tilt、imageTilt 控制交互，宿主样式消费 --legacy-offset 和倾角、图片偏移变量。不得用其他专辑填补空配置。
- receipt 只控制宿主已获授权的订单项节点。carousel 为假时平铺，为真且多项时每两秒轮换，悬停、聚焦、页面隐藏或减少动效时暂停。预检不读取或申请订单数据。
- 脚本内公告只可把核实后的纯文本作为 text 来源输入，沿用旧间隔。不能把旧 HTML、点击代理和全局样式注入预检页面。

### 组合能力预检（SDK 2.26.0，本地验证，未部署）

隔离宿主可调用 `ShopCC.componentBindings.planLegacyCapabilities(binding, candidates, evidence, params)`。只把旧脚本推断出的候选放进 candidates。evidence 按候选名填写经源码复核的用途，例如登录页验证码成功后等待 45 秒时传入 `{'media.carousel':'resend45'}`。不要根据字段名自动填写证据。

- media.carousel 的 resend45、resend60 表示登录或账户页的重发等待时间。receipt 仅用于支付结果页，按 itemsDisplay 生成订单行交互配置。
- product.discount 的 promo 提取展示用活动与备用码。购物车的 offers 对活动编号去重并限制为 12 条，gift 保留赠品路由。购物车或导航的 coupon、couponActivities 分别表示需要试算、需要试算并查询活动。实际优惠由商城决定。
- product.reviews 的 rating、pendingReviews、orderReview 分别对应专辑商品评分、账户订单待评数和当前订单评价。预览跳过账户订单待评查询，订单数据须经宿主授权。
- 返回的 binding 保留原声明及可组合项。plans 只描述待接入的宿主行为，不发送请求或授予权限。blocked 非空、输入异常或原绑定非法时停止自动适配。即使 blocked 为空，仍须验证宿主行为和实际数据范围。

### 存量结构与行为预检（SDK 2.26.0，本地验证，未部署）

隔离宿主先核对原职责，调用 adaptLegacySettings 后将已验证的设置传入 `ShopCC.componentBindings.planLegacyStructure(binding, html, settingFields, scripted, params)`。scripted 表示旧组件是否含初始化脚本，只传布尔值。输入绑定不能已有 uiScript。旧轮播规划产生的受限指令和配套标记需单独保留，组合后重新校验。

- 使用返回的 binding 和 markup 一起验证、挂载。只在惰性模板内识别旧节点，不继承原事件、脚本、地址或内联样式。交易动作由现有受管控件处理。纯静态详情可生成本地展开与收起指令，含脚本的详情不自动转换。
- mapped 为候选节点，fallback 是由标准控件补齐的必需项，ambiguous 记录歧义。settings 为展示字段，inferred 和 rows 标注按参数推断的展示内容与快照行数。skipped 是遍历时跳过的节点计数，discarded 提示旧节点带有 class 以外的属性。两者不构成完整差异清单。
- 仅在已声明 content.accordion 且未提供 questions 时，兼容逐项包含字符串 question 和 answer 的 items 数组。保留原参数，分组、筛选、默认展开行为须另行复核。
- review、挂载结果和行为回放分别检查。商品范围、路由、交易、原样式、未映射的交互及无障碍状态仍需对照验收。预检结果不会自动写回或启用。

### 启用组件的展示预检（SDK 2.26.0，本地验证，未部署）

仅供隔离宿主选择。先核对原结构、数据来源和事件，再调用 `ShopCC.componentBindings.planLegacyContent(input)`。不要传入旧脚本或交易数据。mode 支持 cards、slides、panel、directory、document、ticker、watermark。rows 最多 200 条，可含 title、text、image、mobileImage、alt、category、label、link、secondaryLabel、secondaryLink 和 accent。document 读取 html，忽略脚本、表单与隐藏子树，不继承内联样式。questions 可提供最多 100 条 question 和 answer。

- 按返回的 binding、markup、params、settingFields 作为一组独立候选校验并挂载。不要直接覆盖原参数。blocked 记录被拒绝的链接或媒体，空值与真实资源可用性仍需单独检查。目录和联系方式的本地动作只用于预览。
- 在只读预览中挂载完成后调用 `ShopCC.componentBindings.bindLegacyPreview(root, sdk, plan, signal)`。该方法拦截候选链接点击，支持目录定位、面板关闭、筛选、视口切换、滚动暂停、主题跟随及本地表单校验。销毁时中止 signal 并结束页面会话。预览必须隔离外部资源请求，不能据此推断真实跳转、消息发送或交易可用。
- 订单页继续使用授权的 order.detail 受管控件。展示预检不会读写订单或提交评价，也不会自动启用旧组件或替代正式业务绑定。

## 评价与商品编号

传递商品、专辑和规格编号时，不要使用 `Number(id)` 或 `ids.map(Number)`。请求参数中的 `id`、`productId`、`collectionId`、`skuId`、`productIds` 等字段若含不安全的数字，SDK 会在发送前拒绝。遇到 `UNSAFE_NUMERIC_ID` 或 `REVIEW_PRODUCT_ID_INVALID` 时，从原始数据重新读取字符串编号。不要把已舍入的值转成字符串重试。

自定义参数中嵌套的 JSON 文本可用 `ShopCC.parseIdJson(raw)` 解码。超出 JavaScript 安全整数范围的十进制整数字面量会保留为字符串，数组中的编号也适用。安全范围内的数字、小数和指数记法仍按普通 JSON 解析。编写配置时请将编号直接写成带引号的字符串，例如 `{"id":"2130061054914768898"}`。

店铺、商品、专辑和订单编号在 JavaScript 中保留为十进制字符串。不要使用 Number、parseInt、算术运算或一元加号转换。调用 `sdk.review.page({productId: product.id, page: 1, size: 5}, {signal})` 时直接传递商品的原始字符串编号。SDK 负责传输格式，拒绝不安全的数字和超出编号范围的值。不要把已损失精度的数字转回字符串继续使用。

## 已发布组件升级对照

只在隔离预检中按原页面职责使用 componentBindings.planLegacyReadPreview 核对访客入口、专辑目录、页脚链接和全店评价相册。planLegacyProductPreview、planLegacyFooterPreview 与 planLegacyBrandPreview 返回的绑定只用于当前预览会话，不能序列化为发布配置。商品评分、商品评价翻页和全店相册要分开核对。推荐列表保留原专辑范围和排序，预览中的加购保持禁用。

在隔离预览中用相同店铺、参数、视口比较旧组件和升级候选。展示按钮要同时声明链接与文案字段。无效地址不生成可点击按钮。首页专辑卡片由 componentBindings.planLegacyCollectionPreview 在预览中按同店专辑解析，核对返回的 unresolved 数量，无法解析时不得拼接数字地址。视频轮播候选可用 componentBindings.mountLegacyVideoPreview 验证切换，结束时中止预览信号。两个辅助方法均只用于预检。

预检参数应来自同店旧配置。页头精选使用 `featured`，逐项给出 `routeName` 和 `size`。评价轮播使用 `reviews`，按首屏可见数量 `visible` 加载关联商品。页脚已明确版权、文字品牌和图片时可使用 `planLegacyFooterPreview(binding, copyrightText, logoText, logoImage)`。商品评价分页沿用原来的 5、6 或 10 条。

隔离预检可用 `planLegacyShellPreview(binding, mode)` 指定页头 `badge`、页脚 `explicitFooter` 或搜索 `keyword`。分别用于购物车关闭时只取件数、保留商家已配品牌、输入关键词后再加载。仅在旧版具备相应行为时使用。

评价读取可选 `productReviews`（当前商品）、`groupedReviews`（按商品分组）或 `reviewBoard`（全店分页）。目录读取可选 `productCollection`（商品归属）、`selectedCollection`（按字符串编号解析）、`featuredGroup`（精选和热销）或 `emptyGroup`（未配置专辑）。`collection.maxPages` 最多 8 页且合计不超过 192 件，含评分时最多 20 件。分页截断和交互缺失需另验。

仅在旧组件具有相应入口时，目录预检 `listing` 和 `collection` 可用 `quickView: "options"` 或 `"carousel"`。轮播的 `columns` 为 4 或 5。点击后读取同店商品并在本地选择规格，不执行加购。`collection` 可用 `allTab: true` 读取全部商品首屏。`groupedReviews` 可展开该商品前 12 条评价，`gift` 用 `routeName` 核对赠品。页头 `suggestions` 只适用于打开搜索时需展示默认推荐的旧组件。将原预检结果直接交给 `bindLegacyPreview`，序列化后须重新规划，卸载时取消信号。

隔离预检仅在旧组件采用相同行为时开启以下选项。

- `collection` 设置 `confirmEmpty: true` 且 `maxPages` 大于 1 时，第一页总数为 0 且无记录会再核对第二页。无商品时保留 `emptyText`。
- `emptyOrder` 使用 `emptyText`，可带 `helpText` 和 `helpHref`。只初始化币种并展示空态，不访问私有订单。
- `featuredGroup` 的 `independentRecommendations: true` 让热销推荐单独读取并每次展示四件。默认仍复用相同专辑。

在预览的 `/collections/all` 固定页中，旧组件按 `routeName: "all"` 调用 `collection.detail` 可取得 `products` 分页，不返回虚构的专辑编号。新组件请直接使用 `product.listPage`。普通专辑读取失败时不会回退到全部商品。预览中同一实例的并发币种读取可共享响应，同一取消信号下相同字符串商品编号的并发评分摘要读取可合并。显式刷新仍重新请求。普通分页 `listing` 未指定专辑或排序时可用 `allTab: true` 核对再次点击全部的读取。

纯展示文档可在隔离预览中使用 `componentBindings.planLegacyDisplayPreview(sdk, html, css)`。输入只限当前参数下已核对的静态展示结构与原组件样式。可保留图片、嵌套链接、无目标卡片、静态几何图标和原生折叠。已核对的问答文档可传入第四个参数 `{ singleOpen: true }`。带分组及展开更多的文档还需提供 `initialVisible`、`moreText`、`lessText`、`resultShowingText` 和 `resultTotalText`。仅支持可识别的本地筛选和展开按钮，脚本、交易控件、表单和未识别的媒体组合不支持。按原宿主样式隔离规则使用返回的 `css`，不要将它插入主页面。挂载后将原计划交给 `bindLegacyPreview`。遗漏装饰、动态效果和参数变化均须复核，不能将预检结果直接发布。

隔离预览可给 `planLegacyDisplayPreview` 传第五个参数，第四个问答参数留空。按已核对的结构选择 `kind`，图文轮播用 `rail`，公告用 `notice`，目录筛选用 `directory`，只读表单用 `form`，复制意图用 `copy`。轮播可提供 `slides`，公告可提供纯文本 `messages`。轮播支持方向键和单指横向切换。目录可提供完整的 `directory: { rows, pageSize }`，条目含标题 `title`、分类 `category` 与已核验的地址 `url`。自动切换间隔 `intervalMs` 限 1000 到 60000 毫秒。表单仅本地校验，不上传附件、不发送数据。复制只通知预览宿主，不写剪贴板。不要把预览事件当成成功回执。

商品轮播使用 `planLegacyCatalogPreview` 的同店专辑读取。第六个参数可传预检用的 `CatalogRail` 布局配置，提供空轨道 `shell`、样式类前缀 `prefix` 和卡片文案。不得预填商品、价格或评分。预览结果仍由 `bindLegacyPreview` 挂载，暂停与继续按钮按移动端条件显示。隔离预检中，planLegacyReadPreview 的第六个可选参数可指定评价轨道，resolveLegacyVideoPreview 的第四个可选参数可提供单张空卡模板并读取返回的 layout，planLegacyCatalogPreview 的第七个可选参数可提供目录或商品轨道。商品地址和价格由同店 SDK 读取补齐。planLegacyDisplayPreview 的 media 和 tools 仅开放预设动作，视频初始静音且不自动播放。planLegacyCatalogPreview 的 stripLayout 可用 cardTemplate 声明一张空卡，商品由同店数据填充。仅对旧版直接使用默认规格的商品轨道启用 simulateDefaultSku，反馈只在隔离预检中模拟，不执行加购。单张空卡模板可用 skuMode 选择 firstAvailable（首个有库存规格）或 panel（本地选规格、调数量、关闭）。需要面板时由模板提供空面板，确认键只反馈预览状态。planLegacyCollectionPreview 第四个可选参数接收专辑空卡模板。planLegacyReadPreview 第七个可选参数支持分组评价容器。响应式图片的多个候选须分别声明唯一的正整数宽度。

核对旧版来源后，可在隔离预览中使用 componentBindings.planLegacyCatalogPreview。listing 的 page、filtered、facets 分别读取普通分页、带筛选的商品分页、带标签的专辑详情。related 按当前商品的专辑读取同购推荐，先排除当前商品并去重。筛选标签存在且交互尚未匹配时仍须复核 unresolved。directory 按同店专辑列表和配置顺序选择，collection 按 routeName 读取指定专辑和币种，ratings 仅在需要展示商品评分时开启。links 只接收已核对的站内展示入口，检查 unresolved 和 blocked。禁止用其他专辑或全店列表填补读取失败。商品视频可通过 componentBindings.resolveLegacyVideoPreview 核对所选商品。当前页头可用 componentBindings.mountLegacyCartTimerPreview 绑定购物车倒计时，计时只作展示，不代表锁定库存。

预览会阻止实际离开页面。已绑定展示卡片的站内目标可在根节点监听 `shopcc:preview:link` 并核对 detail.href，不能把事件当作跳转授权或支付结果。预览结束后中止信号。

挂载成功只验证能运行。逐一核对文案、布局、媒体、链接目标和实际操作结果。占位媒体、模拟数据和未点击的控件均需另行复核，禁止以此认定可以发布。

## 历史引用预检

仅隔离迁移宿主使用 `await ShopCC.componentBindings.planLegacyReference(ref)`，依赖安全上下文的 Web Crypto。普通组件无须调用。仅接受 componentSource 为 system 的已知冻结版本，返回候选职责，不自动替换、发布或执行归档脚本。

- 宿主先按原页面和实例核对系统组件编号、组件键 componentKey、修订 revision、原摘要 contentHash 与历史定义 archive。scope 只允许 draft 或 previous，route 使用原页面路由。结果 mode 为 managed 时按 binding 生成标准布局，home 需另行保留首页内容，intro 为专辑介绍，避免重复挂载商品列表。
- 模板将 scope 设为 template，额外提供同键同修订的受管目标 current 与 currentHash。仅支持已核对的结账摘要组合，targetHash 仅用于候选副本。清单中未使用的资源不应新增页面实例。
- archive 和 current 按冻结导出的 htmlCode、cssCode、jsCode、defaultParams、paramsSchema、sdkMajor 顺序核验。保留嵌套对象的原始键顺序。遇到未知版本、来源、摘要或路由冲突立即停止该项转换。正式安装仍须通过平台完整校验。

## 未启用空定义预检

仅迁移宿主在完成引用盘点后使用 `await ShopCC.componentBindings.planInactiveEmpty(input)`。需要安全上下文的 Web Crypto。空字符串与缺字段、空白代码不同。只接受第一修订、SDK 主版本 2、无设置的店铺自定义代码，并按原始导出顺序核对摘要。

输入须包含 shopId、decorationId、componentId、componentSource、revision、status、globalKey、contentHash、htmlCode、cssCode、jsCode、defaultParams、paramsSchema、sdkMajor 及 references。标识作为字符串传入。references 是经核实指向该定义的完整引用列表，包含原始实例、所属店铺和装修、scope 及 route。未完成盘点时不可传空列表。全局定义另需 globalTargets，分别提供草稿、当前发布和上一发布快照中该键实际选中的同店同装修组件编号、修订和非空源码核验结果。

返回 retain 时保留无直接引用的定义，draft 时保留草稿位置及撤销数据，global 时保留三份快照现有选择。三种情况均不创建页面节点，不删除、发布或替换原记录。摘要、作用域或引用冲突时停止该项转换，已发布页面引用改走启用组件核验。

## 存量空源码预检

仅迁移宿主显式调用 `ShopCC.componentBindings.planLegacyEmpty(input)`。先在同店、同装修、同页范围核对原始定义和版本，不能把缺失字段或未加载的代码当作空字符串。输入包含 route、componentId、revision、paramsSchema、defaultParams、htmlCode、cssCode、jsCode，以及 published、previous、draft 三份实例数组。按原样传递实例身份、参数、全局引用和启用状态。

仅对确认无源码、无设置的本店自定义代码空位生成预检结果。首页三份快照一致时，omit 保留实例身份但不生成节点。登录页唯一非全局启用空位可返回 managed，由宿主在隔离环境验证标准登录表单。draftChanged 提示草稿差异，不复制草稿内容。其他页面或历史冲突保留人工复核，不自动发布、删除或替换。

## 存量组件业务预检

仅隔离宿主显式调用 `ShopCC.componentBindings.resolveLegacyBusiness(sdk, input, signal)`，不自动修改组件参数。

- `{kind:'gallery', images:[{src:'',alt:''}]}` 只在整组图片为空时按当前商品页的 routeName 经 `sdk.product.detail` 补图。已有图片保留，单图按单图显示，source 为 missing 时等待配置。
- `{kind:'reviews', page:1, size:100}` 使用 `sdk.review.allPage({page,size},{signal})`，页码从 1 开始，每页 1 至 100 条。仅成功结果的 total 为 0 时展示空态，错误应单独提示，不显示示例评价。公开评价返回 401 时保留顾客登录，不要求重新登录。隔离预览沿用宿主提供的店铺和装修作用域，不从组件指定域名、重试其他店铺或传入顾客凭据。
- `{kind:'whatsapp', phoneNumber, message}` 缺少有效国际号码时返回 enabled 为 false、href 为 null，宿主不渲染跳转链接或绑定点击事件。

`ShopCC.componentBindings.legacyMessagePayload({name,email,phone,subject,message,requestId})` 仅校验并组装文本参数。phone 可省略。主题会计入 5000 字符上限。同一次提交重试复用请求号，使用 8 至 64 位英文字母、数字、下划线或短横线。只在非预览模式且顾客明确提交后调用 `sdk.guestMessage.submit(payload,{signal})`。订单继续使用受管订单详情，不传入私有样例或自行缓存。

## 精简组件文件

优先交付单个 JSON 文件。只需填写 `key`、`name` 和 `html`。按需增加 `css`、`settings`、`business` 和受限交互 `js`。不要混入完整格式字段、版本号或编辑器元数据。导入时平台补齐 SDK 2.26.0 及工作台配置。尚未升级的环境沿用下文完整格式。

平台提供 26 个基石组件，覆盖 16 个默认页面。已有基石请直接从组件库选用，保留其版本和配置。自定义文件使用独立 key，不能通过套用平台 key 指定控制器。商品评价可放在商品详情组件之后，作为独立增强组件声明 `product.reviews`，保留 `<div data-sc="reviews.list"></div>`。同一商品页只需一个评价列表。

```json
{
  "key": "brand-note",
  "name": "品牌标语",
  "html": "<section class=\"brand\"><h2 data-setting=\"title\"></h2></section>",
  "css": ".brand{color:var(--setting-accent)}",
  "settings": {
    "title": {"type":"text","label":"标题","default":"本周上新"},
    "accent": {"type":"color","label":"强调色","default":"#2563eb"}
  }
}
```

- 纯展示省略 `business`。指定一个主职责，如 `business.type` 为 `product.detail`。可通过 `business.capabilities` 数组显式增加兼容能力，如 `["product.reviews"]`。仅需增强时可省略主职责。每项声明均需放齐对应必需元素。
- 在 [商品详情示例](compact/product.detail.json) 基础上调整布局，保留 `data-sc` 标记。标题、价格、图库、规格、数量、库存与加购交给 SDK。容器留空，动作按钮保留文案。不要在同一元素叠加 `data-setting`。
- 每个配置项写 `type` 和 `label`，按需写 `default`。支持 text、textarea、richtext、image、video、color、number、switch、select、link、product、collection、menu、list、group。select 提供字符串数组 `options`，list 用 `items` 定义单项，group 用 `fields` 声明子字段。
- 文本放入空元素。图片、视频、链接分别使用 img、video、a。分组字段用 `data-setting="hero.title"`。样式可读取颜色变量，如 `var(--setting-accent)`。
- 先按 [精简文件 Schema](component-compact.schema.json) 检查结构，再执行目标环境的导入预检。结构校验无法判断必需元素是否齐全、控件是否匹配或交易行为是否正常。

## 可选交互 JS

仅在目标环境支持受限交互时使用。先执行导入预检。精简文件的 `js` 与完整格式的 `businessBinding.uiScript` 等价，完整格式仍要求 `jsCode` 为空。展示、增强及核心组件都能在业务控件之外添加交互。平台基石原件保持冻结。

```json
{
  "key": "brand-slides",
  "name": "品牌轮播",
  "html": "<section><div data-ui='slides'><p>New arrivals</p><p>Free returns</p></div><button data-ui='more'>Next</button></section>",
  "settings": {"delay":{"type":"number","label":"间隔（毫秒）","default":3000}},
  "js": "export function mount({ui, settings}) { ui.carousel('slides', settings.delay); ui.on('more', 'click', () => ui.next('slides')); }"
}
```

脚本仅支持下列 JS 子集。SDK 将每条语句解析为交互动作，实例卸载时自动撤销事件和定时器。没有全局对象、原始 DOM、浏览器存储、网络或商城 SDK 访问权限。不要写任意函数、循环、变量声明、注释或动态表达式。

- 入口使用 `export function mount({ui}) { ... }` 或上例写法。用分号分隔，最多 64 条语句，总长最多 8192 个 ASCII 字符。
- `data-ui` 名称以英文字母开头，最多 48 个字母、数字、下划线或短横线。实例内一一对应，不接收 CSS 选择器。不得标记业务元素、其祖先或后代，不能在同一元素放置 `data-setting`。自定义按钮须绑定事件。
- `ui.hide('panel')`、`ui.show('panel')`、`ui.toggle('panel')` 控制可见性。`ui.toggleActive('panel')` 切换 `data-ui-active` 属性，动画用组件内 CSS 过渡完成。
- `ui.carousel('slides')` 轮播直接子元素，默认手动切换。可传 500 至 60000 毫秒的整数，或顶层数值配置。自动播放在减少动态效果、页面不可见、鼠标悬停或内部获得焦点时暂停。使用 `ui.prev('slides')` 和 `ui.next('slides')` 切换。
- `ui.on('more','click',()=>ui.toggle('panel'))` 只接受一个显隐、状态、前后翻页或业务元素视觉动作。事件支持 click、mouseenter、mouseleave、focus、blur。每个来源的同一事件只能声明一次。
- `BINDING_UI_SYNTAX` 请检查入口及允许的调用。`BINDING_UI_TARGET` 请检查目标名称、重复声明和业务元素边界。`BINDING_UI_LIMIT` 请缩短脚本。

### 业务元素样式、动画与只读订阅

以下是商品详情组件的 `js` 内容，HTML 必须已按清单绑定 `product.price` 和 `product.addToCart`。保留原业务标记，无需为它们添加 `data-ui`。

```js
export function mount({ui}) {
  ui.element('product.price').style('tabular');
  ui.subscribe('product.priceChanged', () => ui.element('product.price').animate('pulse', 300));
  ui.subscribe('product.outOfStock', () => ui.element('product.addToCart').style('emphasis'));
  ui.subscribe('product.inStock', () => ui.element('product.addToCart').reset('emphasis'));
}
```

- `ui.element` 只按当前实例的业务键应用效果，不返回 DOM。样式可选 emphasis（加粗）、highlight（下划线）、rounded（圆角）、tabular（等宽数字）。reset 仅撤销同名预设。动画可选 pulse、glow、underline，默认 300 毫秒，可指定 100–1200 的整数。开启减少动态效果时跳过动画。
- `ui.subscribe` 每条只执行一个视觉动作，可控制独立 data-ui 节点，不能启动新的轮播。回调没有参数，不能读取业务数据。商品规格和价格变化发出 product.variantChanged、product.priceChanged，首次渲染和库存状态切换发出 product.inStock 或 product.outOfStock。
- 成功写入购物车发出 cart.itemAdded。同一账户后续读取购物车时，数量合计变化发出 cart.countChanged。checkout.loading 和 checkout.ready 分别表示提交开始和结束，失败也会结束，结束并不代表付款成功。order.paid 由 SDK 查单确认成功后发出，预览不模拟该信号。
- 不接受任意 CSS、业务内容或属性赋值、绑定或触发业务控件事件、拦截提交或调用交易方法。卸载后取消订阅及效果。未知状态报 BINDING_UI_STATE，未授权预设或超范围时长报 BINDING_UI_EFFECT，缺少目标报 BINDING_UI_TARGET。

## 完整格式兼容说明（2.26.0）

V2 工作台使用以下格式导入。存量组件保留原运行路径。新契约在组件 JSON 顶层声明 `businessBinding`，并将 `jsCode` 设为空字符串。新导入的核心能力组件使用 `category: "core"` 和 `layout: "elements"`，填写具体 `type`。业务增强与展示分别使用 `enhancement`、`display`，当前 `type` 为 `null`，不授予核心能力。

下面是商品详情的声明和 HTML 字段示例。SDK 负责写入数据、生成规格与数量控件、绑定点击和处理生命周期。仅使用样式类控制外观，不使用内联事件、内联样式、脚本或自定义表单。非分组控件容器留空，动作使用带文字的按钮。

```json
{"businessBinding":{"category":"core","type":"product.detail","layout":"elements"},"jsCode":""}
```

```html
<section class="detail">
  <div data-sc-widget="product.gallery"></div>
  <h1 data-sc-bind="product.title"></h1>
  <p data-sc-bind="product.subtitle"></p>
  <strong data-sc-bind="product.price"></strong>
  <span data-sc-bind="product.stock"></span>
  <div data-sc-widget="product.variants"></div>
  <div data-sc-widget="product.quantity"></div>
  <button type="button" data-sc-action="product.addToCart">Add to cart</button>
</section>
```

副标题可省略。商品详情还支持选配规格编号、规格名称、小计、主图、当前图、图库翻页、数量加减、立即购买及状态反馈。旧版运行时省略 layout 时可使用整块受管控件，例如购物车放入 `<div data-sc-widget="cart.panel"></div>`，结账放入 `<div data-sc-widget="checkout.form"></div>`。

下列调用供编辑器和宿主执行，组件文件无需写入脚本。清单提供元素名称、允许标签、能否重复和中文说明。返回的问题含原因码与对应元素。通过结构校验后，仍需平台确认页面职责、可见性与授权。

```js
const binding = { category: "core", type: "product.detail" }
const { required, optional } = ShopCC.componentBindings.describe(binding)
const { ok, issues } = ShopCC.componentBindings.validateComponent(componentFile)
```

### 核心职责的元素布局

17 项核心职责均支持 `"layout":"elements"`。一个组件只声明一个主职责。仅兼容读取历史版本时，已有商品详情省略该字段仍按原有元素绑定，其他 16 项省略时保持整块控件。禁止把两种布局混在一个实例中。

```js
const binding = {category:'core',type:'cart',layout:'elements'}
const sdk = ShopCC.componentBindings
const {required,optional} = sdk.describe(binding)
const htmlCode = sdk.template(binding)
const withOptional = sdk.template(binding,true)
const check = sdk.validateComponent({businessBinding:binding,htmlCode,jsCode:''})
```

这些方法供宿主或制作工具调用。作者可以给模板增添语义结构、布局类和静态文案，调整同组元素顺序。以下购物车把结算区排在商品清单前面。

```html
<section class="basket">
  <div data-sc-widget="cart.heading"></div>
  <section data-sc-widget="cart.content">
    <aside class="checkout-column">
      <div data-sc-widget="cart.totals">
        <div data-sc-widget="cart.discount"></div>
        <div data-sc-widget="cart.breakdown"></div>
        <strong data-sc-bind="cart.total"></strong>
        <button type="button" data-sc-action="cart.checkout">Checkout</button>
      </div>
    </aside>
    <div data-sc-widget="cart.items"></div>
  </section>
  <div data-sc-widget="cart.empty"></div>
</section>
```

- 清单中 `parent` 表示最近一层绑定容器的键，中间可以穿插无绑定的 HTML。`container:true` 允许承载子元素。其他 widget 容器必须留空。额外能力在顶层放置。
- SDK 在固定平台控件内移动已有节点。按钮和文本占位会被真实节点替换并保留作者的 class，最终标签、业务文案、禁用状态和事件由平台控制。使用绑定属性或类编写样式，避免依赖特定标签。widget 的外层容器保留。
- 分组内可以重排。验证码、地址、物流选项、支付方式、报价和动态列表仍由平台绘制。隐藏状态、加载、错误和插件位置保留，未声明可选位置时平台可以继续在默认位置展示。空购物车、未登录或无有效结账数据时显示原有业务状态。
- `template` 输出布局片段，不含实例参数或可发布资格。先核对业务职责、原始参数与权限，再分别验证空态、交互和视觉。不要直接替换未经验证的原版本。

### 同一主职责叠加多个能力

`capabilities` 可省略。编辑器调用 `ShopCC.componentBindings.capabilitiesFor({category:'core',type:'product.detail'})` 获取当前允许选择的能力及各自的 `required`、`optional` 和参数名 `parameter`。再用 `describe` 读取合并后的清单，扩展元素用 `capability` 标明来源。未知、重复或不适用的能力会被拒绝。展示组件仅可增加轮播和折叠问答，增强组件不能承担固定页面主体。结账、支付结果和账号类主体不开放附加能力。

```json
{
  "businessBinding": {
    "category": "core",
    "type": "product.detail",
    "layout": "elements",
    "capabilities": ["product.reviews", "product.discount", "product.bundle", "product.gift"]
  },
  "jsCode": ""
}
```

保留上方七个必需元素和原有样式类，在同一组件的 HTML 中增加以下四个同级元素。实例参数 `bundleRouteName` 需填写店铺实际套餐的路由名。

```html
<div data-sc-widget="reviews.list"></div>
<span data-sc-bind="discount.amount"></span>
<div data-sc-widget="bundle.tiers"></div>
<div data-sc-widget="gift.items"></div>
```

| 能力 | 启用后必需 | 可选 | 范围和参数 |
| --- | --- | --- | --- |
| product.reviews | widget reviews.list | bind reviews.count | 当前商品评价与翻页 |
| product.discount | bind discount.amount | bind discount.total | 当前规格、数量的单品优惠试算，结账以最新报价为准 |
| product.bundle | widget bundle.tiers | bind bundle.title | `bundleRouteName` 指定套餐，只读档位，不提供组合购买 |
| product.gift | widget gift.items | bind gift.count | 整个购物车已加入的赠品，不表示当前商品有赠送资格 |
| cart.summary | bind cart.count | action cart.open | 普通商品数量，打开动作需有抽屉接收 |
| guestMessage.submit | widget guestMessage.form | 无 | 只用于 enhancement。配置 guestMessage 对象，预览仅演示，不上传或发送 |
| newsletter.subscribe | widget newsletter.form | bind newsletter.status | 主动提交邮箱，预览禁写，不能与页脚内置订阅同时启用 |
| review.groups | widget reviews.groups | 无 | 仅 enhancement。按当前店铺商品分组展示全店评价，点击可展开对应商品的评价并分页。可选对象 reviewGroup 支持 pageSize（1 至 50）、maxReviews（1 至 200）、previewCount（1 至 10，窄屏最多 2）、showPhotos、showReply 和文案 emptyText、errorText、loadMoreText、viewAllText（含 {count}）、retryText。设置 reviewGroup.layout 为 carousel 时展示全店评价轮播，支持 reviewCount（4 至 48）、maxCards（1 至 24）、autoplay、autoplayInterval（2500 至 12000 毫秒）、showProductMini、showProgress、showTabs、sourceLabel、priceFromLabel、emptyText、errorText 和 retryText。tabs 最多 12 项，每项含 label，可选非数字专辑路由名 collectionRoute 和英文逗号分隔的商品名关键词 keywords。按专辑前 100 件商品筛选，未指定专辑或无可用专辑结果时可按关键词匹配。轮播遵循减少动态效果设置。设置 reviewGroup.layout 为 photos 时展示全店评价图片，reviewScope 只接受 store。每页 24 条，最多读取 4 页，去重后最多展示 photoLimit（4 至 30）张。支持 autoplay、scrollSpeed（10 至 120 像素每秒）、cardWidth（260 至 440）、cardGap（8 至 32）、ariaLabel、headingTemplate（含 {count}）、headingFallback、verifiedLabel、emptyText、errorText 和 retryText。可通过 .sc-photos-rail 和 .sc-photos-card 设置轨道与卡片样式。鼠标拖动轨道，触摸点按或键盘激活卡片查看大图。 |
| product.related | widget related.rail | 无 | 仅 enhancement。同购推荐优先当前商品的同店专辑，不足时补商品列表，排除当前商品并去重。可选 relatedOptions 对象支持 limit（2 至 10）、sortBy、showNav、showBadge、showRating、showRibbon、showOption、openCartAfterAdd。单个在售规格可加购，多规格进入商品详情，售罄禁用。滚动或调整容器宽度后，底座按帧更新前后按钮的可用状态。 |
| collection.list | widget collection.cards | 无 | 仅 enhancement。V3底座按当前店铺读取专辑。可选 collectionRoutes 为最多 100 个非数字 routeName 字符串，按顺序去重并跳过失效项，未指定或空数组展示前 12 条。卡片内可用 data-collection-part 的 cover、caption、name、arrow 区分样式。也可单独配置 collectionCards 数组（1 至 100 项，与 collectionRoutes 互斥），按顺序展示指定封面，不读取列表。每项提供 title、image 和 path，路径为 /collections/ 加非纯数字路由名（英文字母、数字、下划线、短横线），已有 /collection/ 路径原样保留。无查询参数的商城 CDN 静态封面在 1023px 及以下使用 480 宽图，其余使用 640 宽图，SVG 和 GIF 保留原图。静态卡片提供 card、cover、caption 和 placeholder 样式标识，加载成功后 card 带 data-ready 属性。 |
| product.list | widget products.cards | 无 | 默认首批最多 8 件商品的标题链接。可选 featuredProducts 配置专辑精选商品，不含快速加购 |
| media.gallery | widget media.grid | bind media.total | display 或 enhancement。参数 galleryImages 为最多 100 项的图片 URL 字符串数组，默认网格的空数组不生成卡片。galleryZoom 默认 true，支持点击放大、左右方向键、横向滑动与 Escape 关闭，false 仅展示缩略图。网格 aria-label 用于图片名称。media.total 显示数量，可在其纯文本中用 {count} 标记数量位置。横向展示时改用 galleryStrip 对象，与 galleryZoom 互斥。layout 为 scroll 时用原生横向滚动，showScrollbar 可关闭进度指示。layout 为 cards 时支持方向键、前后按钮和鼠标拖动，卡片宽高和间距由 .sc-strip-slot、.sc-strip-item 和 .sc-strip-track 控制。labels 可提供最多 100 项图片替代文字，cards 模式中超出图片数量的文字保留空图位，不产生请求或链接。 |
| media.carousel | widget media.slides | bind media.position | `slides` 为 1 至 60 项图片数组，普通图片含 src 和可选 alt，手动翻页。横幅、活动和商品视频模式见下文 |
| content.accordion | widget content.questions | 无 | `questions` 为 1 至 100 项问答数组，默认每项含 title 和 content 文本。可选对象 questionOptions 启用分组问答，每项可加 group 文本。initialVisible 为 1 至 100 的整数，默认全部显示。showFilters、singleOpen 均为布尔值，默认开启。allLabel、filterLabel、lessText 为纯文本，moreText、resultShowingText、resultTotalText 支持 {shown}、{total}、{remaining}、{s}。切换分类恢复初始条数，隐藏项自动收起。 |

以上参数位于实例的 `params`，不能写入能力数组。整块平台控件接收符合其默认结构和限制的实例配置。未知字段、改写结账路径等会在挂载时拒绝。结构校验不读取真实商品、参数或权限，迁移前仍须验证实例和页面行为。旧实例保留原入口，禁止仅删除原 JS 后直接发布。

### 专辑目录连续网格

仅用于 `/collections` 的 `core` 主体，类型为 `collections`，布局为 `elements`。保留 `collections.heading`、`collections.grid`、`collections.pager` 和可选的 `collections.feedback`。实例设置 `params.collectionDirectory.layout` 为 `wall` 时，V3底座按当前店铺专辑列表顺序连续展示卡片，隐藏分页。未配置该对象时继续使用默认分页。

`collectionDirectory` 支持整数 `maxItems`（0 至 60，0 显示全部）、布尔值 `showBanner` 和 `showCount`。可选字符串包括 `kicker`、`title`、`description`、`bannerImage`、`toolbarKicker`、`sectionTitle`、`cardMetaText`、`countTemplate`、`countTemplateOne`、`emptyText`、`errorText`、`retryText`。计数模板用 `{n}` 表示展示条数。横幅未指定图片时使用首张专辑封面。无有效路由名时卡片仅展示。样式可通过 `.sc-directory-banner`、`.sc-directory-toolbar`、`.sc-directory-card`、`.sc-directory-card-media` 和 `.sc-directory-card-info` 设置。

同一目录页也可使用 `collectionDirectory.layout` 为 `selection` 的精选网格。必须提供纯文本 `heading`、`lead` 和 `routes`（1 至 100 个非数字专辑路由名）。按配置顺序去重，跳过本店不存在的专辑。标题与说明放在 `collections.heading` 内的 h2 和 p，卡片由 `collections.grid` 渲染，沿用 `collection.cards` 的封面和标题样式标识。首页仍使用增强组件 `collection.list`，专辑目录的核心绑定不能挂载在首页。

### 图片横幅轮播

在 `media.carousel` 的 `slides` 同级声明对象参数 `bannerOptions`。每项图片包含 src、可选 alt 和 href，站内链接使用公开路径，外部 HTTPS 地址在新窗口打开。横幅不与单项 layout 混用。

- `mode` 为 `natural` 时，首图加载后将宽高比写入 `--sc-banner-ratio`。支持触摸滑动，滑动后拦截一次点击以防误跳转。
- `mode` 为 `responsive` 时，每项可附 mobileSrc、overlayColor（3 或 6 位十六进制颜色）与 overlayOpacity（0 至 100）。用样式在断点切换 `.sc-banner-img--desktop` 和 `.sc-banner-img--mobile`，遮罩使用 `--sc-banner-color` 和 `--sc-banner-opacity`。支持左右键和触摸翻页。
- showArrows 和 showDots 默认开启，仅多图时显示。autoplay 默认关闭，开启后 interval 为 2 至 60 秒，默认 5 秒。页面隐藏、鼠标悬停或用户选择减弱动态效果时暂停。双图模式还会在焦点进入时暂停。

### 标题横幅

在 `media.carousel` 中设置 `bannerOptions.mode` 为 `headline`。此模式仅使用固定的移动端自动播放和桌面箭头规则。可另填 loading、slow 和 failure 三项加载提示文本。用 `.sc-hero-media.is-active` 控制活动图片，`.sc-hero-copy` 排版标题与副标题，`.sc-hero-actions` 排版操作链接。

每项 slides 提供 src、title、subtitle 和 actions。移动图片 mobileSrc 可选，默认沿用 src。actions 包含一至两个对象，使用 text 与 href 声明按钮文字和站内公开路径。禁止使用纯数字商品或专辑编号拼接路径。

在 640px 及以下，多图每三秒自动切换，单指左右滑动可以循环翻页。页面不可见或选择减弱动态效果时暂停自动播放。桌面使用前后箭头，到达首尾时禁用对应箭头。切换后标题与链接一起更新。

### 商品视频轮播

在 `media.carousel` 的 `media.slides` 中为每项设置 `layout` 为 `productVideo`。每项都要提供视频地址 src、linkType（product 或 collection）和公开路由名 routeName。路由名只能包含英文字母、数字、下划线和短横线，不能用纯数字 ID。媒体使用 HTTPS 或站内绝对路径。可选的 name、image、poster 分别提供备用名称、缩略图和封面。首项可提供 title、subtitle 和布尔值 autoPlay，默认自动播放。

底座在进入可视区后加载当前视频与相邻预览。默认静音，支持播放、暂停、声音切换、横向滑动、左右键和前后按钮。自动播放开启时播完切换到下一项。相同类型和路由的详情在本次挂载中只读取一次。商品价格按当前币种展示，多档正价显示起价。没有可用价格时保留商品入口。

样式可用 .sc-video-stage、.sc-video-track、.sc-video-slide、.sc-video-frame、.sc-video-poster、.sc-video-video、.sc-video-sound、.sc-video-play、.sc-video-product、.sc-video-price 和 .sc-video-navbtn。视频就绪和暂停状态分别使用 is-ready、is-paused。

### 活动轮播

使用 `media.carousel` 的 `media.slides`。活动模式下，slides 的每项都必须指定 layout 和背景图 src。layout 可选 `offer`（优惠活动）或 `assurance`（带五星标识的保障信息）。背景图为装饰，关键信息通过 title、description、badge、fineprint 文本呈现。cta 和 href 同时填写时展示按钮，站内链接应使用公开路由名，外部 HTTPS 链接在新窗口打开。

- offer 可填 kicker、accent 文本及布尔值 snow、decor，分别显示雪花和节日装饰。code 文本提供优惠码复制按钮，仅在用户点击时复制。
- assurance 可提供 stamps 数组，最多 4 项，每项含 icon、label、value 文本。
- 首项的 autoplay 布尔值控制自动播放，默认开启。intervalMs 为 2500 至 3600000 的整数，默认 6500。单项、减少动态效果、页面隐藏、悬停或焦点在轮播内时暂停。支持方向键、Home、End、横向轻扫和圆点切换。

### 专辑精选商品

在 `product.list` 的 `products.cards` 上使用实例参数 `featuredProducts`，由底座读取当前商店指定专辑的商品。collectionRoute 必须是非纯数字的公开路由名，只允许英文字母、数字、下划线和短横线。productLimit 为 2 至 12 的整数，默认 8。

- heading、subheading、detailText、ribbonText、fallbackLabel、pricePrefix、shopAllText 使用纯文本。商品入口使用商品自身的公开路由名。showShopAll 控制专辑入口。
- showRating 控制真实评价摘要。无有效评分时隐藏角标。价格跟随商店当前币种，初次读取币种失败时隐藏金额。
- autoPlay、showShopAll、showRating 均为布尔值，默认开启。宽度不超过 767 像素且超过两件商品时，每 4.5 秒自动切换。支持暂停、恢复、方向键与手动滑动，减少动态效果时停用自动切换。
- 可通过 .sc-featured-slider、.sc-featured-track、.sc-featured-card、.sc-featured-rating、.sc-featured-price 和 .sc-featured-all 调整样式。

### 主题专辑卡片

在 `collection.list` 的 `collectionCards` 中为每项指定 theme，可选 green、lavender、coral、cream。同一数组不能混用普通卡片与主题卡片。每项仍需 title、image、path，另可提供纯文本 cta。没有装饰图时填空字符串，标题和已校验的专辑链接仍可用。

主题卡片使用 data-theme 区分主题，列表的 data-count 表示卡片数。样式可按 data-collection-part 选择 card、copy、name、cta、arrow、art、orb 和 product。无查询参数的商城媒体目录图片按主题选择宽度，green 使用 640，其余使用 480。有查询参数的地址保留原值。

### 全部商品与专辑商品墙

使用 core、elements，全部商品页为 `products`，指定专辑页为 `collection.products`。保留对应前缀 products 或 collection 下的 heading、toolbar、count、filters、grid、pager 六个独立 widget。system.status 可放在 pager 旁边。声明 `params.catalogOptions` 对象启用连续商品墙，省略时保留原布局。无需再声明购物车摘要来处理加购。

- pageSize 为 1 至 60 的整数，默认 20。showBannerArt、showDescription、showFilters、openCartAfterAdd 为布尔值。collectionRoute 仅作专辑路由缺失时的公开路由名，不能填数字 ID。slotName 默认 catalog-results-after。
- 横幅与工具栏可配置 ariaLabel、bannerKicker、toolbarKicker、toolbarTitle、countOne、countMany。筛选使用 filterLabel、filterTitle、allTagLabel、activeFilterPrefix。加载与反馈使用 emptyText、endText、errorText、missingRouteText、retryText、previewText。
- 购买文案使用 addText、detailsText、freeLabel、soldOutText、sheetKicker、sheetTitle、comboUnavailableText、addToCartText、addingText、addedSuffix。以上文案均为纯文本。单一可售规格直接加入，多规格由底座匹配选项并限制库存数量。预览仅操作内存购物车。
- 可以设置 .sc-wall-card、.sc-wall-card-media、.sc-wall-filter-btn、.sc-wall-dialog、.sc-wall-sheet、.sc-wall-option、.sc-wall-cart-btn 和 .sc-wall-toast 的样式。标签筛选重置后恢复未筛选的第一页。

### 受管页头、页脚与列表

以下布尔参数用于对应核心组件的整块控件，默认关闭。启用整块控件时不再重复放入相同的独立操作。

- `navigation.header` 的 `compactMenu` 在所有宽度使用折叠菜单和基础横栏，保留菜单项箭头。
- `navigation.footer` 的 `useBrandInitial` 直接使用配置的品牌名和图片。未提供图片时展示品牌首字母，不再补读店铺品牌。
- `account.center` 的 `showPendingReviews` 在登录后按当前页订单批量显示待评价数量，预览跳过。订单编号用字符串传递。
- `products.list` 的 `refreshOnCurrencyChange` 会在顾客切换币种后重新读取商品价格。

### 图文商品面板

仅在已配套的 `product.detail` 元素布局中使用 `productPanel` 对象，同时声明 `product.list` 和 `product.reviews`，保留商品图库、规格、数量、加购、搭配商品和评价的完整布局与样式。该配置依赖面板的静态结构，通用最小模板不具备这些节点。

- 页面商品路由优先，`routeName` 仅作后备。使用 `showReviews`、`showRelated`、`showTimeline`、`showProfile` 和 `openCartAfterAdd` 控制对应区域或行为。`relatedLimit` 最大为 4。
- `assets` 依次提供面板的 11 个静态图位和 10 个头像图位，使用安全的图片地址。商品标识、价格、库存和交易结果由商城负责，不接受自定义脚本接管。

如果品牌工具栏和下方菜单分开编排，只让一个核心组件承担 navigation 职责。整块 `navigation.header` 使用对象参数 `headerBar`，配置字符串 `brandName`、`logoImage`，保留搜索、币种、主题和账户入口。手工菜单可使用独立 display 的站内链接字段。为使用 navigation 渲染的站内链接添加 `sc-menu-link` 类，当前路径匹配时自动标记 `aria-current`。设置 `sc-store-theme` 类的容器可按 `data-sc-theme` 选择深色或浅色样式。不要同时声明第二个核心导航。

整块 `cart.panel` 可选布尔参数 `textCartSummary`，默认关闭。开启后按实际按钮文字显示结账状态，报价失败时保留商品小计。小计不代表最终应付金额，报价无效时仍禁止结账。取消全选后可先填写和应用优惠码，重新选择商品才发起试算。

### 访客留言表单

在 enhancement 的 capabilities 声明 `guestMessage.submit`，提供空的 `<div data-sc-widget="guestMessage.form"></div>` 和对象参数 `guestMessage`。可选 `guestMessage.layout` 为 `panel` 时采用面板布局。省略该字段保留原布局。由底座创建表单、校验、提交并管理成功弹窗。不要再绑定提交脚本。

- `subjects` 是 1 至 50 个选项组成的数组，每项提供非空文字 `value` 和 `label`。主题文字不含换行，最长 150 字符。主题和分隔符计入留言长度上限 5000。
- `allowAttachments` 默认关闭。开启后允许选择或拖放最多 5 张图片，每张不超过 10 MB。预览仅模拟成功状态，不发送留言或上传附件。
- `enableTilt` 控制卡片悬停效果。可设置 `brandName`、`brandLogo`、`brandHref`、`formTitle`、`nameLabel`、`emailFieldLabel`、`subjectLabel`、`messageLabel`、`sendText`、`privacyHref`、`successTitle` 和 `successResetText` 等显示内容。错误提示使用配置的 `errorText`。

### 购物车抽屉、分栏订阅、手工评价与专辑展示

- navigation.header 的 preserveCartRows 默认关闭。启用后，更新数量期间保留原商品行、禁用操作，待新快照返回后恢复结账。SKU 编号使用字符串。
- inlineNewsletter 的 layout 可选 split。标题与说明在左侧，表单与 note 在右侧。copyRatio 为 34 至 66，padding 为 20 至 90，minHeight 为 180 至 640，radius 为 0 至 64。可用 showRing 控制装饰。
- campaign-panel 的 quotes 模式展示最多 9 条手工评价。items 中包含 quote、author、rating、verified。窄屏可用分页点、横滑和自动切换，autoplaySeconds 为 2 至 12 秒，减少动态效果时关闭自动播放。
- enhancement 声明 product.list，在 products.cards 槽配置 featuredProducts。mode 选 showcase，displayMode 为 grid 或 carousel。groups 最多四组，每组提供 title 和字符串 collectionId。编号为空时显示 examples，最多八项，每项配置 name、meta 和 image。选定专辑后仅读取本店商品，读取失败或为空时不混入示例。可用 showPrice 控制价格。

### 单行订阅、菜单页脚与活动展示

- enhancement 的 newsletter.subscribe 在 newsletter.form 槽使用 inlineNewsletter。layout 为 center 或 stack 时显示文字按钮，可选字符串 emailTemplateId。arrow 和 compact 为箭头按钮，可设置 bgColor、textColor、buttonBg、width 和 placeholder。heading、body、buttonText 为文案。预览与临时域名不发订阅请求。
- core 的 footer 使用 navigation.footer 槽，无 layout。wordmarkFooter 包含 style、字符串 menuNavigationId、brandName、logoImage、brandBlurb、copyrightText、animate、legalLinks（label、href）和可选 credit。grouped 最多五组，每组十项，散项最多八项。columns 展示首层和直接子项。菜单只在当前店铺读取。
- 在 div 上绑定 group 并设置 `"x-shopcc-render":"campaign-panel"`。mode 可选 hero 主海报、mosaic 拼图、ticker 横幅、benefits 权益和 tiles 卡片。海报使用 buttonLink，拼图使用 ctaHref，填写已解析的站内路径。卡片 tone 使用六位十六进制色值，icon 使用预设标识，禁止传入任意图标代码。

### 公告、卡片与邮件订阅

- 在 div 上绑定 group 并声明 `"x-shopcc-render":"feature-section"`。mode 为 notice 时 items 每项提供 bold 和 text，悬停暂停轮换。statement 用 heading、accent 和 subheading。partners 用 heading 和 items 中的 mark、style、title。cards 使用 heading、subheading 和 items 中的 tag、title、text、image、href、caption。linksEnabled 为 false 时保留卡片文案且不跳转。
- enhancement 声明 newsletter.subscribe，在 newsletter.form 槽使用 newsletterTicket。showOffer 控制票券，offerKicker、offerValue、offerUnit、offerOff 和 offerCaption 组成优惠文案。可设置 title、description、buttonText、loadingText、placeholder、emailLabel、successText、alreadyText、errorText 和 note。可选 emailTemplateId 使用十进制字符串。预览及临时域名只校验和反馈，不发送订阅。
- core 的 footer 可用 brandFooter 配置品牌标志、分栏、社交入口和支付标志。navigation.footer 必填，订阅版同时声明 newsletter.subscribe 并提供 newsletter.form，品牌和订阅文案按当前店铺填写。
- core 的 products 使用 elements 布局时可设置 collectionShelf 的 source 为 all，首屏直接读取全店商品。切换到全部时从第一页重新读取，清除专辑条件。

### 客服、分栏页脚和专辑商品列表

- 客服使用绑定到 div 的 group，声明 `"x-shopcc-render":"support-contact"`。按 mode 选择 directory 联系方式、floating 悬浮入口和返回顶部、pill 双行入口或 dialog 对话面板。whatsapp 为带国家码的号码字符串，去掉格式符后须为 6 至 15 位且首位非零。缺号或无效时保留外观，无法点击或通过键盘跳转。message 仅预填，不自动发送。email 与 phone 按实际渠道设置。
- core 的 footer 不声明 layout，在 navigation.footer 槽使用 linkFooter。品牌信息为 brandName、brandDescription、copyright。columns 每项提供 column、label、href。socialLinks 每项提供 label、href、icon，payments 每项提供 brand、label、icon。图标使用线条几何数据。此配置展示手工链接，不读取动态菜单。
- core 的 collection.products 使用 elements 布局和 collectionShelf。source 选 directory 时对已加载商品排序，选 detail 时按服务端排序翻页。collections 每项包含 name 和字符串 collectionId，空串表示全部。保留长编号原文，站内链接使用当前店铺解析的路由。可设置 heading、lead、loadMoreText、bgColor、textColor、loadMoreBg。

### 专辑图块、分页商品网格与购物袋

- `enhancement` 的 `collection.list` 能力使用 `collection.cards` 插槽。选择 `collectionTiles` 时省略 `collectionCards` 和 `collectionRoutes`，最多 100 项。每项填写字符串 `title`、`subtitle`、`image`、`linkText`、`href`、`collectionId`。编号留空或使用十进制字符串。同一组图块只需读取一次同店目录。匹配成功时按专辑路由名跳转，未匹配时仅使用明确给出的站内路径。路径留空时不可点击。
- `core/products` 省略布局，使用 `products.list` 和 `system.status`。将 `productGrid.mode` 设为 `catalog`，`productLimit` 设为每页商品数（1 至 24）。可配置 `coverOverrides`、`cardLabel`、`emptyText`，字段规则与首页商品网格一致。分页失败时可重试。
- `core/cart` 使用 `elements` 布局时可选 `shoppingBag`。文案字段为 `heading`、`reserveText`、`emptyText`、`summaryTitle`、`checkoutText`、`continueText`，颜色字段为 `checkoutBg`、`bgColor`、`textColor`。将 `productLinks` 设为真时，仅有有效商品路由名的商品可跳转。默认没有可购买的非赠品时禁用结账。将布尔字段 `openNonemptyBag` 设为真，允许在购物袋非空时进入结账页查看。库存、赠品和付款资格仍由商城校验。

### 分栏图文、注册、博客和专辑目录

- 分栏图文用 `div` 绑定 `group` 字段并指定 `x-shopcc-render: split-feature`。对象内填写 `mode`、`heading`、`image`、`layout`（图片位置 `left` 或 `right`）、`ctaText` 和站内路径 `ctaHref`。正文模式 `story` 使用 `body`，清单模式 `checklist` 使用 `gifts`（每项含字符串 `text`），指标模式 `metrics` 使用 `body` 和 `stats`（每项含字符串 `value`、`label`）。数组最多 100 项。图片失败策略 `imageFallback` 默认 `none`，清单可选 `icon`，指标可选 `collapse`。可设置 `bgColor`、`textColor`、`ctaBg`、`accentColor`，使用带井号的三位或六位十六进制色值。
- 注册表单使用 `core/account.login`，省略布局，保留 `account.login` 插槽和 `system.status`。`registrationForm` 支持品牌、标题和文案字段 `brandName`、`tagline`、`heading`、`subheading`、`loginText`、`registerText`、`successCopy`、`codePlaceholder`，配图 `image`，六位色值 `bgColor`、`textColor`、`buttonBg`、`codeButtonBg`、`darkInk`、`lightInk`（均带井号）。布尔字段 `responsiveImage`、`signedInPanel`、`previewConfirmation` 分别控制响应式图片、登录后提示及模拟确认。只读预览不发送验证码或创建账户。
- `core/blog` 的 `elements` 布局可设置 `blogView`，必填 `heading` 和 `layout`，可选整数 `limit`（1 至 24，默认 6）。`story` 按当前博客路由展示，支持 `showDate`、`showExcerpt`。`journal` 展示文章列表，静态回退 `fallback` 最多 24 项，每项包含字符串 `title`、`slug`、`summary`、`coverImage`、`date`、`duration`，文章别名不能为纯数字。
- `core/collections` 的 `elements` 布局中，`collectionDirectory.layout` 选 `albums` 时每次展示 20 条，支持 `lead`、`columns`（2 至 4）、`moreBg`、`moreText`。选 `levels` 时一次展示编号目录，支持 `intro`、`showCount`、`showDescription`、`emptyText`、`emptyTitle`、`cardBgColor`、`accentColor`。两者均可填 `heading`、`bgColor`、`textColor`。

### 图文评价、账户、订单与文章

- 图文评价使用 `div` 绑定 `list`，声明 `x-shopcc-render: review-grid`，可用 `x-shopcc-options` 指向品牌文本字段。最多 100 项，每项包含整数 `stars`（1 到 5）和字符串 `author`、`text`、`photo`、`product`、`routeName`、`cover`、`price`、`label`。没有配图时 `photo` 留空，商品路由名不得为纯数字。星级汇总从清单计算，价格是稿件文字，两个日期选项都保留录入顺序。此展示不读取实时评价。
- `core/account` 省略布局，使用 `account.center` 和 `system.status`。参数 `profileCard` 中的 `showProfile`、`showOrders`、`showAddresses` 控制分区，`guestActions` 和 `overviewSlot` 控制游客操作和概览占位，`orderReference` 取 `id` 或 `number`，订单标识始终作为字符串传递。
- `core/order.detail` 的 `elements` 布局可使用 `orderTimeline`。订单标题、内容、摘要、费用明细、合计、配送、商品及状态分别使用 `order.heading`、`order.content`、`order.summary`、`order.breakdown`、`order.total`、`order.shipping`、`order.items`、`order.state`，保留 `system.status`。颜色字段 `bgColor`、`textColor`、`trackBg` 接受带井号的三位或六位十六进制色值。文案使用 `itemsTitle`、`emptyText`、`trackText`，布尔值 `showTracking` 控制物流入口。
- `core/article` 的 `elements` 布局支持 `articleView.layout`。使用 `editorial` 时可设置 `articleSlug`、`heading`、`showDate`、`showAuthor`、`showCover`。使用 `reading` 时可设置 `unavailableText`。使用 `journal` 时可设置站内返回链接 `backLink`、文字 `backLabel` 和静态回退稿 `fallback`。回退稿只用于展示，不能据此判断私有文章读取成功。

### 首页公告、主图、商品和页脚

- 公告使用 `div` 绑定 `group` 字段，指定 `x-shopcc-render: announcement`。对象内填写文本 `announcement`，可选站内路径 `announcementUrl`、滚动开关 `scroll` 和周期 `scrollSeconds`（默认 22 秒，限制在 12 到 60 秒）。空公告隐藏，滚动副本不重复参与键盘导航。
- 主图使用 `media.carousel` 与 `media.slides` 插槽。将 `bannerOptions.mode` 设为 `single`，`slides` 数组每项提供图片 `src` 和可选替代文字 `alt`。前后按钮与圆点手动切换，仅加载当前图。
- 商品网格使用 `product.list`，设置 `featuredProducts.mode` 为 `catalog`。同一对象内的 `productLimit` 是 1 至 24 的整数，默认读取前 8 件。可选 `cardLabel`、`emptyText`，以及最多 100 条 `coverOverrides`，每项提供 `routeName` 和 `image`。商品地址使用非纯数字路由名。
- 分组页脚使用 `core/footer` 和 `navigation.footer`，省略布局。参数 `footerMenu` 可填字符串 `brandName`、`caption` 和 `menuNavigationId`。品牌留空时读取店铺名称，菜单编号保持字符串。

### 媒体加载与文字评价

- `image` 字段可声明 `x-shopcc-render: lazy`，启用延迟加载和异步解码。`video` 字段可声明 `x-shopcc-render: metadata`，请求浏览器预加载元数据，保留原生控件和行内播放。实际加载时机由浏览器决定。
- 在空的 div 上使用 `data-setting` 引用列表，字段声明 `x-shopcc-setting: list` 和 `x-shopcc-render: testimonials`。最多 100 条，每条包含字符串 `text`、`author` 和 0 至 5 的整数 `stars`。底座将正文和署名作为纯文本显示，星级使用内置图形。用 `.sc-testimonial`、`.sc-testimonial-stars` 及其 svg 子元素定义样式，空列表隐藏。

### 说明列表与静态评价卡片

用 `<div data-setting="字段名"></div>` 承接列表，字段声明 `x-shopcc-setting: list`。以下两种展示方式每组最多 100 条，文字按纯文本显示。

- `x-shopcc-render: descriptions` 适合统计和快捷入口。每行提供字符串 `label` 和 `description`，生成 `.sc-description` 内的 strong 和 small。可选 `route` 为站内路径，留空时整项不可点击。
- `x-shopcc-render: review-cards` 展示已配置的评价，不读取账户或订单。用 `x-shopcc-options` 指向 group 字段，设置整数 `columnsCount`（1 至 4）、可选图标 `flagImage` 与替代文字 `flagAlt`。行字段为 `author`、`photo`、`text`、整数 `rating`（1 至 5）、`productName`、`productImage` 和站内路径 `productLink`。商品链接使用路由名，留空则不跳转。

### 账户订单列表与订单详情

核心组件采用 `layout: elements` 并保留对应的完整标准元素。由 V3底座判断登录状态、读取当前账户数据和处理会话失效。订单编号始终用字符串，预览不注入私有订单数据。

- `account` 的对象参数 `orderHistory` 支持 `ordersTitle`、`ordersDescription`、`searchPlaceholder`、六位十六进制颜色 `accentColor`。登录和详情入口 `loginLink`、`orderDetailLink` 固定为 `/account/login` 和 `/account/orders`。每页读取 50 条，最多读取 200 条。按状态、商品名、规格、单号或编号筛选已加载的订单，每次展示 5 条。
- `order.detail` 的对象参数 `orderOptions` 支持 `backLabel`、`contactLabel`、`contactLink` 和颜色字段 `pageBg`、`panelBg`、`cardBg`、`accentColor`、`buttonColor`、`textColor`。沿用默认账户、登录和订单路径。未声明以上对象时沿用原布局行为。

### 按断点切换首图

在 `<img data-setting="cover">` 上绑定 `image` 字段，声明 `x-shopcc-render: picture` 和 `x-shopcc-options: coverOptions`。同级对象 `coverOptions` 声明 `x-shopcc-setting: group`，包含以下字段。

- mobileSrc 为必填移动图片。桌面和移动图片均使用 HTTPS 或站内绝对路径，地址不能含未编码的逗号。
- breakpoint 为移动端最大视口宽度，取 1 至 2560 的整数，默认 767。alt 为可选替代文本。
- mediaWidths 默认为 false。仅当图片服务支持 width 参数时开启。开启后，对路径含 `/media/` 的图片生成多个宽度供浏览器选择。

底座会将该图片放入 picture 元素，图片加载后把自然宽高比写入原父元素的 `--sc-picture-ratio`。需要按图片比例撑开内容时，为每张图使用独立容器并设置 `aspect-ratio: var(--sc-picture-ratio)`。

### 站内图文链接

在 `<a data-setting="target"></a>` 上绑定链接字段 `target`，该字段声明 `x-shopcc-setting: link`、`x-shopcc-render: navigation`，并通过 `x-shopcc-options` 指定另一个已声明的 `text` 或 `image` 字段名。底座填入文字或图片并接管站内导航。图片链接请在锚点填写有意义的 aria-label。

仅支持以单个斜线开头的站内路径，商品、专辑使用 routeName，文章和博客使用 slug。内容为空时隐藏链接。地址为空时隐藏文字链接，图片保留展示且不可点击。

### 两步邮箱登录

在 `/account/login` 的 `account.login` 核心组件使用 `layout: elements` 标准布局时，可声明对象参数 `emailLogin`。保留完整登录布局所需的元素。配置后由底座先收集邮箱，再校验六位验证码。登录成功显示账户入口与退出操作。未声明该参数的组件继续使用原来的登录与注册布局。

- 可用字符串字段为 `brandName`、`heading`、`description`、`securityNote`、`sendButtonText`、`signInButtonText`、`accentColor` 和 `accountLink`。强调色使用六位十六进制颜色，样式可引用 `var(--sc-auth-accent)`。账户入口仅允许 `/account`。
- 验证码重发间隔为 60 秒。底座处理发送、验证、会话过期和退出，不在参数中保存顾客邮箱、验证码或会话凭据。普通只读预览不发送验证码，工作台授权范围由 SDK 校验。

### 资料目录

在空的 `<div data-setting="reports"></div>` 上绑定数组字段 `reports`。该字段声明 `x-shopcc-setting: list`、`x-shopcc-render: document-library` 和 `x-shopcc-options: libraryOptions`。同级对象字段 `libraryOptions` 声明 `x-shopcc-setting: group`。

- 数组最多 500 项，每项包含非空标题 `title`（最多 180 字符）、可选分类 `category` 和字符串 `url`。HTTPS 外链在新窗口打开，站内路径以单个斜线开头，空地址不显示链接。
- 分组内的 `pageSize` 取 1 至 100 的整数，默认 12。`showSearch`、`showFilters` 为布尔值，默认开启。标题、计数后缀、搜索提示、全部分类、卡片说明、打开、空结果和加载更多分别使用文本字段 `libraryTitle`、`countLabel`、`searchPlaceholder`、`allReportsText`、`cardDesc`、`ctaText`、`emptyText`、`moreText`。
- 搜索仅匹配已配置的标题与分类，不发送请求。切换分类或修改关键词后恢复首批数量，序号始终对应原列表。

### 展示列表的图标与联系入口

完整组件 JSON 可在 paramsSchema.properties 中给数组字段声明 `"x-shopcc-setting":"list"`，并用 `x-shopcc-render` 指定下列展示方式。模板使用空的 `<div data-setting="字段名"></div>`，每项字段在 items.properties 中定义。普通列表保持原有行为。

- `line-icon` 使用 24 × 24 坐标，包含 1 至 24 个图形。每项用 shape 指定类型。path 只填 d 路径文本，最多 1024 字符。circle 填 cx、cy、r。rect 填 x、y、width、height、rx。数字范围为 0 至 24。使用组件 CSS 设置线条颜色和尺寸。禁止提供 SVG 标记、事件、外部引用或多余属性。
- `contact-links` 最多 8 项，每项提供 text 文本和 href 地址，可选布尔值 newTab。仅使用外部 HTTPS、mailto 或 tel 地址。未配置地址时填空字符串，底座跳过该项。wa.me 需要含国家码的有效数字路径。链接使用 sc-contact-link 类，首项为 primary，其余为 secondary。

### 问答分章节显示

将 `questionOptions.layout` 设为 `buttons` 时，每项使用纯文本 title 和 content。标题内的按钮通过 aria-controls 关联答案，支持鼠标、回车和空格。可选 defaultOpen 接受 none、first 或 all，默认 none。singleOpen 默认 true，点击时收起其他项，设为 false 可独立开合。不与分组筛选、分页叠加。

将 `questionOptions.layout` 设为 `sections` 时，使用原生折叠项，允许同时打开多个问题。此模式不使用筛选、分页或单项展开设置。首题必须有 `heading`，之后每次提供该字段就新开一节。同一题可附章节标识 `label` 和节末提示 `notice`（含 label、title、content 文本）。

无章节的问答可以设置 `questionOptions.layout` 为 `plain`，省略所有 heading。两种模式下每题提供 title 和 paragraphs，代替默认模式的 content。paragraphs 包含 1 至 50 个段落，每段是 1 至 100 个片段组成的数组。片段可用纯文本、`{"text":"正文"}`、`{"strong":"强调"}` 或 `{"text":"查看详情","href":"/page/help","newTab":true}`。不解析 HTML。链接使用站内路径、HTTPS、邮箱或电话地址，商品等页面须使用公开路由名，禁止数字 ID。newTab 可选，布尔值。

可选的 `questionOptions.support` 包含 label、title、content 文本及 actions 数组，提供 1 至 4 个同格式的联系链接。

## 装修版本与组件

V2 和 V3 装修使用同一份商城 SDK。新组件的 minimumSdkVersion 与 x-editor.sdkVersion 均填写 2.26.0。组件只调用公开领域方法，不设置装修架构、交易接管或像素归属，也不自行发送成交事件。复制装修无需改写原件的版本声明。

## 内容组合与商品上下文

先检查工作台中可用组件和参数。存在 v2-content-composition 时，优先复用主副两栏 groups，每个条目有稳定且唯一的 id、type 和 label。image 使用 url 和 alt，text 与 link 使用 text，默认集合链接为 /collections/all。需要绑定商品时填写本店商品 routeName 到 productRoute，不能填写数字 ID。可在同一实例内组合 productImage、productTitle、price、variant、quantity 和 add。规格、数量、库存和忙碌状态按实例隔离。价格由商城货币方法换算，加购由商城 SDK 处理。不要在组件内补发像素事件或自行实现交易校验。旧页面保留原有组件及版本。


## 先决定交付对象

每个组件交付一个采用 ShopCC V2 文件格式的 `<componentKey>.json`。新导入把 HTML 和 CSS 写入 `htmlCode`、`cssCode`，显式填写 `businessBinding` 和空字符串 `jsCode`，按[组件 Schema](component.schema.json)校验并附实际验证结果。通过 Admin2 导入或获授权的 MCP 装修草稿工具使用组件 JSON。独立 HTML 仅在需要试稿时提供，按[试稿指南](trial-preview-guide.md)与候选 JSON 保持同源。

普通区块在 paramsSchema 的 x-editor 中从「公告栏、页头、页脚、主图、多媒体、专辑、商品、邮件订阅、店铺信任、文本、自定义」选 category，不填 pageType。页面主体填写 category 为「页面组件」，pageType 按 [Schema](component.schema.json) 中的原样枚举填写。结账、购物车、搜索和维护页用「其他页面」。分类影响组件库筛选，页面路由仍由装修配置决定。

整页按主要用途和独立编辑边界拆分。需要独立配置、移动或复用的页头导航、主图、商品或专辑、信任说明、订阅和页脚可各用一份组件 JSON。组件内部的卡片、轮播项、文案放在同一组件的可编辑参数或已有插槽里。结账保障说明可归「店铺信任」，完整结账主体归「页面组件 / 其他页面」并声明 `checkout`。

确定分类后，按[插件插槽分类表](component-shared.md#component-plugin-slots)核对必留槽和豁免。带购物车抽屉的页头、带订阅表单的页脚等组合组件同时满足所承载业务的规则。示例用于说明各自重点，完整交付仍按分类表补齐位置。

整站上线及单个组件的业务验收见[商城组件验收表](storefront-acceptance.md)。

交付前必须完成下方[必跑校验](#delivery-validation)。

统一导入的完整 JSON 填写 businessBinding、format、formatVersion、componentKey、componentName、sdkMajor、minimumSdkVersion、htmlCode、cssCode、jsCode、defaultParams、paramsSchema。minimumSdkVersion 与 paramsSchema 根 x-editor.sdkVersion 均填写 2.26.0。当前每个商城页面只加载一份SDK，组件共享context.sdk，不自行创建SDK。可参考[完整表单示例](examples/v2-open-feature-grid.json)。

通过生成工具取得组件时，将单个组件对象保存为 UTF-8 格式的 `<componentKey>.json`。生成结果附带的文件名和校验诊断放在交付记录里。

MCP 生成与写入会检查新制组件的现行分类、页面类型、三档包围盒、SDK 声明和可静态确认的 SDK 使用与宿主标记。静态检查通过时仅取得候选，仍须对最终文件完成下文的宿主初始化、业务用例及工作台预览，并记录各自的实测状态。

复用同店页面内容时，先按页面实例读取已保存的参数、定义或源码，再用目标组件声明的区域配置复现。结账商品列表下方的配置和适用版本见[结账流程](component-payment.md#checkout-flow)。需要切换组件版本时，先确认当前装修可用的候选能承载拟写配置，再验证目标草稿的视觉效果和交互。没有可用候选时先说明限制，用户选择定制后交付可导入的组件 JSON。

在 `paramsSchema.x-editor.functions` 按组件实际承担的功能组合填写。带规格和购买的商品详情声明 `product-detail`、`product-variants` 和 `product-purchase`。购物车页面声明 `cart`，页头内的购物车抽屉声明 `cart-drawer`。结账主体声明 `checkout`，启用保险、恢复或代客流程时同时声明对应功能。页面类型为「其他页面」时应明确主体功能。完整值见 [组件 Schema](component.schema.json)。

`generate_component` 和 `validate_component` 返回 `acceptancePlan`。其中包括必留槽和具体检查。用最终 JSON 运行静态校验与模拟宿主，登录目标工作台核对参数和实际画面。任务预览返回当前草稿中受改动实例的检查项；记录时沿用检查标识和来源。目标店联调独立于草稿验收，示例结账、模拟交易或服务端渲染回执都不能作为真实渠道验证证据。

用于已有页面时，将组件与目标页面的编辑版本一并交付。在目标工作台沙箱中核对插入位置、移动端和桌面布局、数据及参数，再确认保存该候选。目标页面或候选内容变化时重新预览。

在 Agent 装修任务中，先与用户明确目标装修、页面、样式和操作方式。新制组件使用同一标准组件格式，保存到组件中心的「我的组件库」，页面引用本装修的私有组件版本。替换已有实例前，提交候选 JSON 核对有效参数、保留项及默认值变化，用户确认后再保存同一候选。将标题、图片和链接等需要反复调整的值声明为参数，记录页面实例以便双方继续编辑。按同版分别汇报草稿提交、草稿验收和目标店联调。

新增或移动前先确认位置，按已有组件的前后或明确的页面首尾定位。复用当前装修已有的私有组件时，核对其归属和固定版本。打开隔离预览时核对验收画面对应的草稿版本，页面发生变更后重新验收。

创建前先按用途匹配目标页面已有实例、公开组件库和本店私有组件。筛选时先看名称、分类、用途和可编辑字段，选中后按需读取该版本的完整参数。文案、素材和其它小差异优先用已有参数或插槽微调。现有组件无法承载已确认的需求，或用户明确要求原创时，再按本文制作新组件。

需要在独立店铺数据上练习时，从 Admin2 左上角切入「商家示例店铺」后打开装修工作台。预览使用该沙盒店铺的商品和装修数据，测试购买采用模拟支付。

## 运行要求

<a id="csp-safe-markup"></a>

### CSP 与加载骨架样式

正式商城的脚本和样式采用 nonce 授权。组件将样式写在 cssCode，事件写在 jsCode 中通过 addEventListener 绑定。HTML 的 onclick、onerror、javascript: 链接及 style 属性会被严格 CSP 拦截，给 script 或 style 标签添加 nonce 不会授权 HTML 事件或 style 属性。例如将错误的 `<button onclick="retry()">Retry</button>` 改为 `<button type="button" data-retry>Retry</button>`，并在 jsCode 中用 `context.root.querySelector("[data-retry]").addEventListener("click", retry, {signal: context.signal})` 绑定当前组件的重试函数。

首屏 htmlCode 和 jsCode 内通过 innerHTML、insertAdjacentHTML 或模板字符串重新插入的骨架都遵守同一规则。以下错误写法在初始渲染和异步补挂时都会触发样式拦截。

```html
<!-- 错误示例：尺寸写在 HTML 内联样式中。 -->
<div class="loading-block" style="width:65%;height:1.4rem"></div>
```

将标记和尺寸分开交付。

```html
<!-- htmlCode：只声明骨架用途。 -->
<div class="loading-block loading-heading" aria-hidden="true"></div>
```

```css
/* cssCode：使用实际 componentKey 替换示例标识，保持组件作用域。 */
[data-component-key="your-component"] .loading-block {
  display: block;
  background: #e4e5e7;
  border-radius: 6px;
}
[data-component-key="your-component"] .loading-heading {
  width: 65%;
  height: 1.4rem;
}
```

运行时创建该占位也复用类名，首屏与局部刷新保持一致。

```javascript
const placeholder = document.createElement('div');
placeholder.className = 'loading-block loading-heading';
placeholder.setAttribute('aria-hidden', 'true');
context.root.append(placeholder);
// 数据就绪、读取失败或组件卸载时，按实际流程释放占位。
context.onCleanup(() => placeholder.remove());
```

验收时保留严格脚本与样式 CSP，分别检查首次打开、慢请求、局部刷新、空数据和失败恢复。不能为了让试稿通过而放宽 unsafe-inline、unsafe-hashes 或 iframe 隔离。控制台若出现 style-src-attr，查看被拦元素；script-src-attr 则检查内联事件。favicon 404 与性能统计上报失败分别按图标和第三方统计排查，不能据此推断整条下单流程已通过或已失败。

<a id="image-width-contract"></a>

### 图片展示规格与媒体 URL（组件生产必做）

新制组件以及本次新增或修改的图片渲染位置，必须为用于展示的 ShopCC 受管公开位图 URL 加上 `width`。同一张素材在不同位置分别选档。覆盖默认参数中的展示、SDK 返回的商品图、用户换图、轮播、CSS 背景图及视频封面图。保留原始媒体引用用于编辑、保存和下载，在首次渲染前构建实际使用的展示 URL。

用图片容器的有效 CSS 宽度乘屏幕像素密度，选择不小于目标且在本场景范围内的最小档，超出时取该场景最大档。等比完整显示按图片在框内实际占用的宽度计算。铺满裁剪按裁剪前覆盖整个图框所需的宽度计算。支持响应式布局时按断点分别选档，必要时用 `srcset` 和 `sizes` 让浏览器选图。只有候选 URL 的实际输出宽度已验证时才为它声明 `w` 描述符。在 CDN 缩放尚未上线时，按断点或容器尺寸生成一个带 `width` 的展示链接即可。

| 展示位置 | 默认图框宽高比 | 建议 `width` 档位（像素） |
| --- | --- | --- |
| Logo、小图标 | 原图比例 | 64、96、128、192、256 |
| 购物车、订单、商品详情缩略图 | 1:1 | 64、96、128、192 |
| 商品卡片 | 1:1，服饰可选 4:5 | 256、320、480、640、960，单列大卡可用 1280 |
| 专辑卡片、模板封面 | 4:3 | 256、320、480、640、960 |
| 商品详情主图、详情长图 | 原图比例 | 640、960、1280、1600，用户放大时可用 1920、2560 |
| 文章封面、普通视频封面 | 16:9 | 480、640、960、1280 |
| 首页主图与轮播 | 桌面 16:9，手机 4:5 | 手机 480、640、960、1280，桌面 960、1280、1600、1920、2560 |
| 窄促销横幅 | 3:1 | 640、960、1280、1600、1920、2560 |
| 全屏竖版活动或短视频封面 | 9:16 | 480、640、960、1280 |

- 新增查询参数用 `?width=480`，已有参数用 `&width=480`，已有 `width` 则替换为当前档位。用 URL 解析处理查询串和片段，保留其他参数。例如 `/media/2026/12/item.jpg?v=2#preview` 应得到 `/media/2026/12/item.jpg?v=2&width=480#preview`。
- `width` 声明期望输出的像素宽度。图框比例和构图由组件样式控制。商品图默认完整显示，指定铺满时保留组件设定的构图。海报内带文字且没有手机素材时，手机端保留完整画面。
- 仅对 ShopCC 受管公开位图加参数，例如公共媒体 CDN 或商城同源的公开 `/media/` 文件。外部来源、签名地址、`blob:`、`data:`、SVG、动画图和音视频源 URL 保留原地址。静态视频封面作为图片处理。
- 即使当前 CDN 忽略 `width`，交付链接也必须携带该参数，图片仍可按原资源展示。交付验收在手机和桌面检查实际图片请求中的档位与加载结果，只有响应内容确实缩小时才记录为已缩放。

### 三档加载包围盒（新交付必填）

每个新生成或本次修改交付的组件必须提供 `paramsSchema["x-editor"].loadingBox`，同时填写 desktop、tablet、mobile，不把尺寸放进可编辑业务参数。按文档视口的 CSS 像素选择：桌面 ≥1024px，平板 ≥768px 且 <1024px，手机 <768px；独立预览 iframe 按自己的视口选择。媒体查询使用 `width < 768px` / `width < 1024px`，覆盖浏览器缩放产生的小数像素。组件 CSS 的主布局也应匹配这三档。

```json
"loadingBox": {
  "desktop": { "width": "100%", "height": 480 },
  "tablet": { "width": "100%", "height": 400 },
  "mobile": { "width": "100%", "height": 640 }
}
```

`width` 为 1–3840 的整数像素或 `1%`–`100%`，宿主将其限制在容器可用宽度内；`height` 为 0–10000 的整数像素，表示加载期间的最小保留高度。尺寸按该组件的默认布局、内边距、首屏数据量及各档位换行估算，不复制统一高度，不用屏幕的物理分辨率。某档确实隐藏时可声明高度 0。最终内容恢复自然撑高，不被包围盒裁切或固定高度。组件内部图片仍须声明宽高或 aspect-ratio。

店铺宿主在首屏 HTML 输出占位元素与 `aria-busy`，懒加载等待进入视口期间也保留；组件初始化 Promise 完成后撤除占位。**首次数据和关键内容必须在 jsCode 顶层 await，或 await 首次加载函数／异步 IIFE**。不要 `void load()`、未等待的 `.then()` 或脱离等待链的异步 IIFE 来加载首屏；事件回调、后续轮询不阻塞首次就绪。空数据或已呈现的错误状态也视为初始化完成。抛错、取消时释放占位，宿主的错误与重试入口保持可见。无需新 SDK 方法，不自行删除宿主占位、不创建第二份 SDK。

验收至少检查 390px、820px、1440px，以及 767/768px、1023/1024px 边界；延迟首次请求确认占位持续存在，成功／空数据／失败／取消后均能释放，横向不溢出、缩放切档正常、多实例不相互影响。纯展示组件同步完成后即撤占位。

已有组件仅在声明 `loadingBox` 时启用此占位。独立试稿可模拟同一契约，并注明宿主。

- 组件所有业务请求必须通过宿主注入的 **ShopCC V2 SDK 公开方法**，例如 `context.sdk.product.detail({routeName}, {signal})`。直接调用 ShopCC 后台接口或第三方业务接口均禁止，包括 `fetch`、XHR、axios、自己拼接口 URL、使用代理转发或手动注入 token。公开指南和示例只提供领域方法；SDK 负责当前商店作用域、鉴权、预览权限、取消及响应解包。缺少已公开的方法或字段时向项目方确认契约。
- DOM 绑定从 context.root 开始，CSS 限定当前组件作用域。每个实例独立运行，不依赖全局 DOM、固定 ID、第三方运行时、HTML 内联事件或父 iframe。监听和定时器随 context.signal／onCleanup 清理。动态文本默认用 textContent。
- 普通组件 JSON 的 `cssCode` 可写 `.card` 或 `__ROOT__ .card`，导入器会根据当前组件 Key 补齐根作用域。普通组件公开发布更换 Key 时会同步调整 CSS 根选择器。冻结文件按原作用域和摘要校验。 [导入与转换说明](export-conversion-guide.md)
- 所有当前店铺页面链接必须使用 `context.sdk.navigation`：动作跳转用 navigate，原生链接用 bindLink，链接字符串用 buildLink/buildUrl。店铺域名可能更换，禁止固化域名、直接硬编码站内 href 或用 location/window.open 绕过 SDK；相对路径也先交给 SDK。路由及业务查询参数由作者确定，当前域名和临时入口作用域由 SDK 处理。历史域名地址先确认店铺归属并转为路由，不能冒充外链放行。详见[站内导航规则](component-navigation.md#店铺内链接必须使用-sdk)。
- 初始化必须独立可运行。列表或详情准备加载、无数据、失败等状态；异步响应只更新仍有效的实例。设计同时检查移动端和桌面端。配置字段应实际影响画面或交互，验收不只看 Schema。
- 正式商城、授权装修预览、模板演示和独立组件预览的能力不同。模拟数据仅用于演示，发布前确认目标宿主的能力与权限。普通参数更新走现有预览链路。涉及参数、选择器或生命周期时读[编辑器指南](component-editor.md)。

<a id="component-tools"></a>

### 组件工具 componentTools

`context.componentTools()` 基于同一个 SDK 提供 DOM、格式化和常用页面主体辅助，可选用。调用时会把 `context.root` 的内容替换为一个 `.cc-wrap` 容器（返回值的 `box`），未指定父节点的工具都挂到该容器。组件已经自建并挂载 DOM 时，不要再对 `context.root` 调用；需要单独使用某个工具时，传入以离屏元素作为 `root` 的 `context` 副本。工具内置的界面文字为英文，监听随 `context.signal` 清理。

| 工具 | 用途 |
| --- | --- |
| `el(tag, text?, parent?, attributes?)` | 创建并追加元素，文字按纯文本写入 |
| `link(label, path, parent?)`、`links(value)` | 创建已绑定 SDK 导航的站内链接；`links` 把参数中的 `[{label,path}]` 过滤为有效站内链接，无效项丢弃 |
| `button(label, parent?, action?)` | 创建 `type="button"` 按钮；`action` 抛错时用 `message` 显示错误 |
| `field(form,name,label,value?,type?,required?)`、`select(form,name,label,choices,value?)` | 带标签的输入框和下拉框，`choices` 为 `[value,text]` 数组 |
| `message(text)` | 在容器内的 `role="status"` 区域显示提示 |
| `image(src, alt, parent?)` | 校验 http(s) 地址后懒加载，加载失败自动移除；地址无效时不创建并返回 `undefined` |
| `safeUrl(value, external?)` | 返回规范化地址，默认只接受本站，`external=true` 时接受外站 http(s)；无效时抛错 |
| `integer(value, fallback, min, max)`、`id(name)` | 把参数解析为范围内的安全整数，否则返回 `fallback`；生成实例内唯一的元素 ID |
| `currency()`、`cents(base, selected)`、`money(amount, selected)` | 分别对应 `sdk.currency.getDefault()`、`convertMinorUnits`、`formatMoney` |
| `snapshot()`、`segment(prefix, id?)` | 分别对应 `sdk.cart.snapshot({signal})`、`sdk.navigation.segment` |
| `load(work, target?)` | 执行异步渲染，期间显示加载状态和 `aria-busy`；内容不存在时显示提示及继续浏览链接，其他失败显示错误和重试按钮 |
| `account()` | 未登录或会话失效时跳转登录页并返回 `false`，会话有效时返回 `true` |
| `watchAccount()`、`accountVersion()` | 登录状态变化时清空容器并提示重新登录或刷新；记下 `accountVersion()`，响应返回时不一致即丢弃 |
| `richText(html, parent?, {editorial?})` | 安全渲染富文本，过滤脚本、表单和外链样式，站内链接走 SDK 导航；文章与博客正文见[正文排版](component-editorial.md) |
| `pager(page,total,size,parent,onPage)` | 渲染上一页、页码和下一页 |
| `productCards(records, selected, parent?)` | 用商品列表记录渲染图片、名称和按 `selected` 币种换算的最低价卡片 |
| `listing(mode)` | 渲染完整的全部商品（`all`）、专辑商品（`collection`）或搜索（`search`）主体，含关键词、排序、标签与价格筛选、分页和地址同步；读取组件参数 `title`、`pageSize`、`showSort`、`showFilters` |

<a id="delivery-validation"></a>

## 交付前必跑校验

以最终 JSON 为输入。文件字节有改动时重新提交 Admin2 校验，相关运行验证一并重跑。

1. **Admin2 语法检查**。按下方[接口说明](#admin2-syntax-check)提交最终文件。核对返回的 `sha256` 与最终文件一致。按错误路径修正，最多修复并复检 10 次。三档尺寸及两处 SDK 声明均按 Schema 填写；未配置宿主吸顶时省略 `sticky`。
2. **模拟宿主初始化**。将 JSON 的 `htmlCode` 挂到真实 DOM 根节点，执行 `jsCode` 作为异步 `function(context)` 的函数体，把 `root`、`params`、`signal`、`onCleanup` 和约定版本的 SDK 注入。挂载 HTML 后和延迟首屏关键响应时，检查未就绪区域没有可见文字，且初始化 Promise 等待关键响应。验证成功、无数据、失败重试、销毁后无迟到更新，以及两个实例不会写同一根节点。使用真实 SDK 加隔离数据，或按同样签名提供严格测试替身。替身须拒绝错误参数，返回业务响应，不能把所有写操作直接判为成功。
3. **业务行为与 DOM**。执行该分类的[业务验收项](storefront-acceptance.md)。点真实按钮、变更真实控件，核对 SDK 实际收到的参数和金额。逐条延迟耗时或等待接口结果的路径，检查禁用或过渡立即生效，重复提交及依赖未决数据的动作被拦截，成功、失败、取消或超时后正确恢复，并发旧响应不会覆盖新状态。检查 `data-plugin-slot` 或兼容的 `id="slot-槽名"` 确实存在于正确位置，逐个变更声明的可编辑参数并验证生效。运行中检查空槽布局和节点在更新后仍保持。另在浏览器检查三档屏幕布局和键盘操作。
4. **回报实际结果**。对同一最终文件分别填写三项状态，每项选择「通过」「失败」或「未执行」。部分用例完成时列出已测范围及剩余项，存在失败则填「失败」，还有必跑项没测则填「未执行」。

| 验收项 | 记为通过的条件 | 随结果提供的证据 |
| --- | --- | --- |
| Admin2 Schema 校验 | HTTP 200、`valid: true` 且返回摘要与最终文件一致 | HTTP 状态、`valid`、文件 SHA-256，失败时附错误路径 |
| 模拟宿主与业务验收 | 上述模拟宿主初始化和适用的业务、参数、布局及 DOM 用例均通过 | 测试命令或报告、已测用例，以及真实 SDK 或测试替身的范围 |
| 真实工作台导入与预览 | 在目标工作台导入同一文件，验证参数可用及 iframe 内适用交互 | 目标环境、页面或组件、实际操作和结果；无法访问时填写「未执行」及原因 |

前两项有一项失败或未执行时，交付状态为「候选」。真实工作台未执行时仅报告前两项的实际结果。保存草稿、发布和真实交易单独记录。

<a id="admin2-syntax-check"></a>

### Admin2 语法检查接口

向 `https://admin2.shopcc.top/llm/component-syntax-check` 发送 `POST`，设置 `Content-Type: application/json`，请求体为最终 UTF-8 组件 JSON，最大 5 MiB。无须后台账号或令牌。直接发送文件字节，不附 Markdown 代码围栏或外层对象。以下命令中的 `component.json` 换成最终文件名；Windows PowerShell 可使用 `curl.exe`。

```sh
curl --silent --show-error --write-out '\nHTTP %{http_code}\n' -H 'Content-Type: application/json' --data-binary '@component.json' https://admin2.shopcc.top/llm/component-syntax-check
```

用 `sha256sum component.json`、`shasum -a 256 component.json` 或 PowerShell 的 `Get-FileHash -Algorithm SHA256 component.json` 计算本地摘要，对比响应的 `sha256`。摘要的字母大小写可忽略。

HTTP 200 且 `valid: true` 表示 Admin2 语法检查通过。文件格式版本、SDK 主版本或两处 SDK 版本值与公开 Schema 中的推荐值不一致时，接口在 `warnings` 中返回 `VERSION_MISMATCH`、字段路径和推荐值，检查仍可通过。版本字段缺失或类型错误会返回 HTTP 422。交付时记录收到的版本警告，并在目标工作台核对实际导入与运行。

HTTP 400 表示 JSON、编码或请求体有误，HTTP 422 表示有阻断检查的 Schema 错误。`errors` 最多返回 20 项，每项有 `code`、JSON Pointer 格式的 `path` 和 `message`，部分错误附 `line`、`column` 或 `expected`。`sha256` 对应提交的文件字节。HTTP 405、413、415 或服务异常请按请求方式、体积、类型或可用性处理，不能记成验证通过。

接口按次检查 JSON 与公开 Schema，包括三段代码字符串的类型和长度。JavaScript 编译、导入、交互和业务行为另行验收。

<a id="product-detail-validation"></a>

### 商品详情必跑检查

按实际功能执行下表。明确交付纯展示详情时，跳过加购和立即购买用例。

| 场景 | 通过条件 |
| --- | --- |
| 首屏、无路由、请求失败及重试 | 首屏等待详情和价格所需数据。无有效 `routeName` 时无详情请求。失败可见，重试成功后正确呈现 |
| 规格、数量及价格 | 数组和具名规格映射各跑一次，用两个价格不同的可售 SKU、售罄 SKU、缺库存 SKU 和无效组合验证。切换后金额、原价、库存和主图正确刷新。数量可编辑，非法或超库存阻止购买。换币后按当前 SKU 重新换算 |
| 加购和立即购买 | 核对 SDK 收到 `skuId` 字符串与数量控件的正整数。并发提交只加一次。模拟 SDK 抛错，确认没有成功提示、打开抽屉或结账导航，购物车无新增且允许重试。启用立即购买时，加购成功后才用 SDK 导航 |
| 插槽、参数与生命周期 | 用实际 DOM 检查价格后及存在的主购买操作组、规格选择区之后的对应槽。切 SKU 或换币后确认仍是原节点。改变每个声明参数都要实际生效。挂载两个实例，分别更新。先销毁再让请求返回，确认没有迟到的 DOM 写入、成功提示和导航 |

模拟宿主使用隔离商品、币种和购物车数据验证运行与交互。真实工作台导入和预览另外记录，库存与交易以目标店铺验收为准。

<a id="frozen-release-artifacts"></a>

## 冻结组件发布产物

订单详情使用 `sdk.review.mountOrder(context, order)` 接入购买评价。评价资格返回的 `orderItemIndexes` 对应原订单商品数组的零起始位置，用于绑定对应行；旧快照的数字商品或 SKU 大编号在浏览器中可能损失精度，不应据此重算评价身份。提交仍使用服务端提供的 `itemKey` 并再次校验购买归属、付款与收货资格。

新装修第一次主动发布页面时，该页面实际引用的本装修共享页头、页脚草稿会一起校验发布，包括首次发布前编辑后的草稿版本。创建装修和保存草稿本身不发布。已有页面发布历史的装修仍按原共享发布流程处理，不自动发布其他页面的独立草稿；组件内部不应自行请求发布接口或修改发布状态。

外部作者交付按公开 Schema 校验的单组件候选 JSON，以及结构、业务交互和目标宿主预览的验证记录。新交付的两个 SDK 声明均填写 `2.26.0`。平台可从批准的 Git 提交提取以下文件，也可在组件中心发布标准单组件 JSON 并下载冻结产物。个人组件可以从装修工作台上传为当前账号的私有版本，并从「我的组件」直接添加到有编辑权限的普通店铺页面。通过代码校验的 CSS、JS 和按钮等交互会随固定版本一起添加；商家仍可在预览确认后发布页面。

内容管理员可在「我的组件 → ⋯ → 提交到官方组件库」发布自己的固定私有版本。新建时选择发布位置和对应分类。扩展组件进入「组件库」，默认组件进入「官方组件」，页面组件进入「页面组件」，并按页面类型分组。模板组件进入模板目录，装修仍需获得相应模板授权才能使用。组件简介选填，封面可手填图片地址，也可从当前店铺媒体库选择。新建公开组件的 Key 在各目录之间唯一；更新已公开组件沿用原 Key、目录和分类，并在目录中显示新版本。

| 文件 | 要求 |
| --- | --- |
| `<componentKey>-r<revision>.json` | 保留批准的组件 Key、正整数 `revision`、`contentHash`、HTML、CSS、JS、默认参数及 Schema。冻结后保留原始 UTF-8 字节。 |
| `release-manifest.json` | 记录产物格式、来源及每个冻结文件的文件名和原始字节 SHA-256。Git 产物记录来源提交，Admin2 产物标注 `source: "admin2"`。每个 Key 在同批交付中只出现一次。 |

`contentHash` 是对 `[htmlCode, cssCode, jsCode, defaultParams, paramsSchema, sdkMajor]` 按冻结工具的 JSON 序列化结果计算的 SHA-256。清单单独记录文件名；文件摘要覆盖 JSON 原始字节，包括文件内的 revision、元数据、缩进和换行。编辑内容后应重新批准与生成。已经发布且版本、正文和摘要一致时可以重试。同版冲突须核对基线并由平台确认新版本。

由平台确认目标环境及发布方式。冻结文件验收包括字节一致性；商城交互在目标宿主验收。

## 加载、动画与交互约束

以下规则适用于所有商城组件，由作者实现。

<a id="content-and-pending-states"></a>

### 加载与等待

V2 商城宿主的顶部加载条用于提示整页文档正在加载。它由宿主管理，组件继续按以下规则管理自身的数据、占位和操作状态。

**未明确就绪的内容区域禁止显示任何文字。** HTML 初始挂载、首屏与懒加载、局部刷新、参数切换都按内容区域判定。待取数区域使用空白、无字骨架、图形占位或留白。禁止在 HTML 模板、CSS 伪元素或脚本中提前显示示例标题、默认商品文案、虚构价格、占位符、「加载中」或「暂无数据」。只有明确配置且可同步确认的静态内容，或当前请求真实返回并校验有效的内容，才可显示。保留的已加载内容必须仍对应当前对象、输入和作用域。切换商品、SKU、币种或收货地址使旧内容失效时，立即撤下受影响的文字，并禁用依赖旧结果的操作。确认返回为空后按业务契约显示空态。已确认的错误和必要重试反馈按实际状态呈现，例如展示渠道返回的拒绝原因。等待时可使用 `aria-busy` 表达状态。

**每个耗时操作及每次等待接口结果都要有等待态。** 在首次等待之前立即禁用受影响的操作，或在对应区域显示无字骨架、图形指示器等过渡反馈。自动读取和没有触发控件的后台刷新也须在受影响区域表达等待。涵盖初始化、分页、搜索、切换参数、库存和价格查询、报价、提交及状态查询。允许同一区域的并行请求共享反馈，任一相关结果仍待确认时不得提前解除。保持无关控件可用。写入、支付等不可重复操作必须锁住并实际阻止再次执行。依赖未决库存、价格或报价的动作也必须禁用。自定义控件同时拦截鼠标和键盘触发。

首次数据和关键 DOM 渲染进入初始化 Promise，并用三档包围盒保留空间。首屏等待范围止于可使用的关键内容，懒加载图片、埋点、无限轮询和装饰动画不阻塞首次就绪。后续等待在局部展示。

成功、失败、取消和超时都应按当前有效请求的实际结果结束等待并恢复或切换相应控件。无需人为等待、骨架最低展示时间或成功停顿。取消旧读取后保留当前请求的等待态。写请求超时或取消时按对应公开业务能力核实结果，创单、支付等操作在结果未确认前保持防重保护。组件内图片声明宽高或 aspect-ratio，避免替换占位时明显跳动。

### 动画与操作反馈

过渡服务于状态变化并沿用原稿，不强制给每个组件增加动画。小交互通常 120–240ms；明确写出 transition 属性，优先 transform/opacity，不使用 transition:all，不在滚动中反复动画 width/height/top/left 造成布局计算。prefers-reduced-motion 下移除非必要位移和循环；页面隐藏、组件离屏时暂停非必要持续动画。持续轮播提供合适的暂停控制，不能使用闪烁吸引注意。装饰动画或 transitionend 丢失不得阻止内容显示、按钮操作、弹层关闭或状态恢复。

原生 button/a/表单按语义使用；按钮及时反馈，忙碌状态、不可操作原因、成功与失败提示清楚。键盘焦点可见，不将 hover 作为触屏的唯一操作方式。弹窗/抽屉按其模态性质处理焦点、Escape、关闭后焦点恢复与背景交互，遵守宿主已有弹层机制，不全局抢焦点。错误不只依赖颜色；异步提示按需要使用 role=status/alert 或 aria-live，避免逐帧播报。

### 防抖、节流与并发

| 场景 | 实施要求 |
|---|---|
| 搜索与联想等输入读取 | 输入值和本地显示立即更新；对业务读取使用尾沿防抖，建议 250–350ms、默认参考 300ms。compositionstart 至 compositionend 之间不发联想请求；组合结束后只调度最终值，避免紧随的 input 重复调度。显式确认/提交先取消待执行任务，再按最新值执行一次。清空时取消旧任务并立即显示正确空状态；若业务需查询空词则显式执行一次。 |
| 滚动、尺寸和指针视觉更新 | 使用单个待执行 rAF 合并本帧最新值，视觉更新每帧最多一次；合适时以 IntersectionObserver/ResizeObserver 代替持续监听，不形成观察器自身尺寸修改循环。可用 passive 的滚动/触摸监听保持被动；确需阻止默认行为的处理器按功能设置。读取布局后统一写样式，避免每事件强制回流。 |
| 高频非视觉计算或读取 | 按成本使用约 100–200ms 的时间节流，仅在确有需要时使用；明确首沿/尾沿策略，必须应用最后一次有效值。网络请求仍只走 SDK，不因节流绕过权限或业务校验。 |
| 写操作与数量修改 | 第一个 await 前建立实例或资源范围的提交锁；加购、保存、订阅、创单和支付不能只靠延迟防抖防重。数量改动选择串行更新或可合并的“最终目标数量”队列，不能把多个增量加购简单吞成最后一次。不同资源互不错误阻塞；结果未知按业务契约处理，不盲目自动重试。 |
| 迟到响应与乐观更新 | 每轮读取保存递增序号和输入快照，写 DOM 前检查最新序号、当前参数与 context.signal；可取消时取消旧读取。乐观更新保存可恢复状态，失败回滚须确认仍属于该轮，不能覆盖较新的成功结果。服务端幂等继续由已公开的 SDK/业务契约负责，不自造请求字段。 |

定时器、rAF 句柄、请求序号和锁属于当前实例或明确业务资源，不能放进所有组件共享的全局单例。onCleanup 清除防抖/节流尾沿任务、cancelAnimationFrame、断开观察器并取消订阅；事件监听使用 context.signal 或对应取消函数。销毁后不得 flush 剩余任务、继续更新 DOM 或释放其他实例的锁。失败、早退和取消路径同样需要清理。

预览参数变化时立即应用已知的样式和内容。异步取数在接管时建立等待、取消与迟到响应保护。同步返回值及回退条件见[编辑器运行约束](component-editor.md)。

<a id="component-request-budget"></a>
### 避免逐卡和重复取数

组件首次加载时只读取当前可见内容必须的数据。先使用列表响应和已有参数里的字段，再补取真实缺少的业务字段。同一个资源、同一组查询参数在组件实例内复用正在进行的请求与有效结果。分析网络记录时同时比较方法、参数和触发时机，滚动、自动轮播、窗口尺寸变化及纯样式调整应复用已读数据。

| 常见多余请求 | 正确做法 |
|---|---|
| 商品列表返回八张卡片，首屏立刻对八张卡分别执行 `sdk.review.summary` | 先显示商品列表。若现有响应已有评分则直接用。没有评分时，按实际可见且需要显示评分的商品补查，先对商品 ID 去重并复用结果。SDK 没有提供批量评分摘要时，按可见范围补查或延后评分展示。 |
| 视频轮播初始化时给所有幻灯片逐个查商品详情，轮播复制项也进入查询队列 | 优先使用已配置的商品名、图片和链接。动态数据只为当前可见的卡片补齐，以商品路由名去重，同一商品出现在多个幻灯片时共用结果。 |
| 在 `onParamsChange` 中统一重跑商品、专辑或评价查询，调整颜色、字号也一起重查 | 比较真正用于查询的字段，例如专辑路由、搜索词、筛选和页码。只更新样式或文案时留用现有数据。查询条件确实改变时启动新读取，并取消过时任务。 |
| 导航的子菜单尚未打开，初始化就请求菜单中的精选专辑、搜索建议和赠品 | 在对应菜单、搜索或赠品入口打开后再读取。确需预取时，按业务优先级限定数量，并复用同一组参数的结果。 |

业务确实需要多条记录时，优先选择指南已记录、返回字段符合用途的公开列表或批量 SDK 方法。没有相应能力时，使用可见区域按需读取。联调时在无交互打开页面、改纯样式、轮播切换和快速重复打开的场景下，检查累计请求量以及同一读取是否被重复发出。

### 验收范围

至少覆盖三档屏幕、同组件多实例、快速连点与键盘提交、连续输入及中文输入法、节流末次值、慢请求与乱序响应、空数据、失败/重试、卸载和减少动态效果。确认写操作不重复、旧结果不覆盖新参数、占位按时释放、最终值不丢失，重复初始化/销毁不累积监听和定时任务。上述毫秒数属于建议，不应拿等待时长代替正确的业务状态、并发与可达性处理。

每种业务的必接接口由对应专用指南决定。静态域无需调用业务接口。用 [llms.txt](llms.txt) 返回分类入口。

### 结账保险插槽

元素化结账组件必须在 `checkout.flow` 内放置且只放置一个空的 `<div data-sc="checkout.insurance"></div>`，默认位于 `checkout.contact` 前。使用展开声明时对应 `data-sc-widget="checkout.insurance"`。商家自营保障也由该插槽承载，不依赖平台保险插件，不生成平台保单。无可用服务时由 SDK 隐藏。组件不得自行计算保费、代选保险或修改报价。顾客选择及配送变化由 SDK 重新计价，提交时重新校验。
