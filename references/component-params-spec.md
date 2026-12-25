# 组件 paramsSchema 配置项规范（独立站组件主要调整项清单）

配合 `SKILL.md`「配置项要相对完善」硬约束使用：组件的 `paramsSchema` **不用面面俱到，但下面列出的主要调整项要覆盖到**——按组件实际承担的功能取用，表里列出的项一旦声明就必须真实生效（JS 读取 `context.params` 并影响画面或行为），不生效的字段不要声明。没有列出的功能若组件实际需要，也照常声明。

## 通用写法（所有组件都适用）

| 规则 | 说明 |
|---|---|
| 控件类型 | 固定单选 `enum` + `x-editor.control:"select"` + `choices`（中文 `label`、英文 `value`）；颜色 `x-editor.control:"color"`；图片 `"image"`；跳转 `"link"`；数字 `integer` / `number` + `minimum` / `maximum` + `unit`（或 `countUnit`）；开关 `boolean`；多条内容 `array` + `itemTitleField` / `itemLabel`；多行文字 `"textarea"`；动态数据源用 `x-editor.options`（`getCollectionRoutes` / `getCollections` / `getProducts` / `getMenuNavigations` / `getArticles` / `getBlogs` / `getEmailTemplates`）。 |
| 专辑多选 | 专辑列表类区块组件（非 `pageType:"专辑列表页"`）用 `collections` 多专辑数组：`type:"array"`、`title:"专辑列表"`、`x-editor:{ itemLabel:"专辑" }`，`items` 为对象数组，每项 `collectionRouteName`（`type:"string"`、`title:"专辑"`、`x-editor:{ control:"select", options:"getCollectionRoutes" }`），保存 routeName、面板按值查名称显示专辑名；工作台数组控件提供添加 / 上移 / 下移 / 删除多个专辑。不要只给一个单专辑字段，也不用 `getCollections`（存专辑 ID、输入框显示数字编号）。JS 按数组顺序展示，空数组回退 `sdk.collection.list` 全店专辑。 |
| 默认值 | `paramsSchema.properties.<key>.default`、`defaultParams.<key>` 与 CSS / JS 兜底值三处一致；数组字段也给 `default`。 |
| 命名与语言 | 字段 `title` 用中文；面向顾客的默认文案（按钮、空态、占位符）用英文；参数 Key 用英文小写驼峰。同类组件沿用相同 Key（如 `columns`、`imageRatio`、`cardGap`、`cardRadius`、`showPrice`、`heading`、`emptyText`）。 |
| 分组与顺序 | `propertyOrder` 按「基础设置 → 内容 / 数据 → 布局 → 外观 → 交互 → 业务开关 → 文案」排；层级多时用普通对象分组并给中文 `title`。 |
| 减少噪音 | 相关字段用 `x-editor.showWhen` / `hiddenWhenSet` 在对应开关打开时才显示；不相关字段不要挤在面板里。 |
| 数量参考 | 展示类组件建议 ≥ 6 项，页面主体或复杂区块建议 ≥ 10 项；按功能取舍，不堆无意义字段。 |

**几乎所有展示组件都可考虑的通用项**（按需取用）：容器最大宽度 / 内边距、背景色与文字色（`color`）、强调色 `accentColor`、卡片圆角 `cardRadius`（integer px）、卡片 / 元素间距 `cardGap`（integer px）、图片比例 `imageRatio`（select：`1/1`、`4/3`、`3/4`、`16/9`）、淡入或 hover 动效开关 `enableFadeIn`（boolean，尊重 `prefers-reduced-motion`）、区块标题 `heading`、空态文案 `emptyText`。

## 一、全局与共享组件

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 顶部公告 / 公告栏 notice、top-banner | `items`（array：文案 text、链接 href、可选起止）；`dismissible`（boolean 可关闭）；`rotateSeconds`（number，0 不轮播）；`background` / `textColor`（color）；`enabled`（boolean 显示开关） | 每项配色；关闭后记忆；图标；链接 `link` |
| 页头 header | `logoUrl`（image）；**`logoDesktopSize` / `logoMobileSize`（integer px，必做）**；`brandName`（文字回退）；`menuNavigationId`（options getMenuNavigations）；`manualLinks`（array label/href，仅未绑菜单时）；`showSearch` + `searchPath`；`showAccount` + `accountPath`；`showCart` + `cartPath`；`showDrawerSlots`（boolean） | 吸顶；背景 / 文字 / 强调色；菜单悬停样式；公告条；启用时 `showCurrency` 币种选择 |
| 页脚 footer | `logoUrl` + **`logoDesktopSize` / `logoMobileSize`（必做）**；`menuNavigationId` 或 `columns`（array：title + links）；**`socialLinks`（array：label / href / icon，icon 用 `image-select` + 内置 SVG，必做）**；`contact`（邮箱 / 电话 / 地址）；`copyright`；`enableSubscribe`（boolean）+ `subscribeTitle` | 背景 / 文字色；订阅表单 `emailTemplateId`；支付方式图标 `paymentLogos`；栏数；栏目标题 |
| 悬浮客服 float-contact | `channels`（array：type 选择 whatsapp / messenger / email / phone / instagram 等海外渠道 + 账号或号码；**不列微信等国内平台**）；`label`（按钮文案）；`position`（select 右下 / 左下）；`showLabel`（boolean） | 欢迎语 / 预设消息；颜色；延迟出现；移动端隐藏；`channelIcons` 用内联 SVG |
| 滚动字幕 marquee | `text` 或 `items`（array）；`speed`（number 或 select 慢/中/快）；`link`；`background` / `textColor`；`pauseOnHover`（boolean） | 方向；分隔符；图标；循环次数 |

## 二、首页与展示组件

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 主图 / Hero hero | `slides`（array：`title`、`subtitle`、**`desktopImage` / `mobileImage` 双端图片**、`primaryText`、`primaryLink`）；`scrimOpacity`（integer %，文字遮罩浓度）；`align`（select center / left）；`titleSize`（integer px）；`textColor`（color）；`ctaStyle`（select solid / outline）；`desktopRatio`（select 16/9、21/9、4/3）；`contentMaxWidth`（integer px）；`showDots`（boolean）；`autoplaySeconds`（number，0 关闭） | 手机端比例；次按钮；视频背景；轮播切换动效；角标文案 |
| 轮播图 carousel | `slides`（array：image、title、link）；`autoplaySeconds`（number，0 关闭）；`showArrows` / `showDots`（boolean）；`imageRatio`（select）；`overlay`（遮罩浓度）；`captionPosition`（select） | 标题样式；切换动效；指示器样式；手机端单屏比例 |
| 图片 / 单图 image | `image`（image）；`alt`；`ratio`（select 原图 / 16:9 / 4:3 / 1:1）；`maxWidth`（integer px）；`link`（link）；`caption`（string） | 圆角 `radius`；背景色；点击放大 |
| 画廊 / 滑动画廊 gallery、gallery-slider | `images`（array：image + title/alt + 可选 link）；`columns`（select 2/3/4 或 auto）；`gap`（integer px）；`imageRatio`（select）；`enableLightbox`（boolean）或横滑模式开关；`showArrows` / `showDots`（横滑） | 圆角；hover 缩放；缩略图；鼠标暂停 |
| 视频 video | `src`；`poster`（image）；`autoplayMuted`（boolean）；`loop`（boolean）；`controls`（boolean）；`link`（link）；`aspectRatio`（select 16:9、9:16、4:3） | 播放按钮样式；标题文案；背景色 |
| 单排图片 single-row-images | `images`（array：image、alt、link）；`gap`；`imageRatio`（select）；`radius`（integer px） | 铺满或居中；hover 效果 |
| 网格盒子 grid-box | `cells`（array：type 选择 image / video、image 或 video src、title、href）；`columns`（select 2/3/4）；`gap`；`titleAlign`（select） | 圆角；`imageRatio`；视频静音自动播放 |
| 链接卡片 / 卡片内容列表 link-card-list、content-list | `cards`（array：title、text/description、icon 或 image、link、tag/eyebrow）；`columns`（select 2/3/4）；`cardStyle`（select 实心 / 描边 / 柔和）；`align`（select） | 圆角；hover 动效；背景色；按钮文案 `linkLabel` |
| 图文列表 image-text-list | `rows`（array：image、title、text、link、primaryText）；`imagePosition`（select left / right / alternate）；`imageRatio`（select）；`gap`（integer px） | 按钮样式；手机端图在上方；圆角 |
| 文本 / 富文本 text | `heading`；`body`（textarea，富文本注明安全规则）；`align`（select left / center / right）；`size`（select s/m/l 或字号 px）；`color`（color）；`maxWidth`（integer px） | 副标题；链接；背景色；`bold/italic` 样式；文章正文用 `richText` 的 `options.editorial` |
| FAQ faq | `items`（array：question、answer）；`allowMultiple`（boolean 同时展开多项）；`defaultOpen`（select 全部收起 / 首项展开 / 全部展开）；`title`（区块标题） | 图标样式；分隔线；背景色；联系客服入口 |
| 信任徽标 / 图标组 slogan、trust badges | `items`（array：icon 选择、title、text）；`columns`（select 2/3/4）；`align`（select）；`background`（color） | 圆角；图标色；hover 提示；边框样式 |
| 合作伙伴 Logo partners、partner-list | `partners`（array：label、image、href）；`title`；`grayLogos`（boolean，默认 false 保持原色）；`perView` 或横滑开关；`speed` | 对齐；hover 恢复彩色；Logo 高度 `logoHeight` |
| 转化漏斗 conversion-funnel | `steps`（array：label、value、color）；`title`；`disclaimer`；`valueFormat`（select 百分比 / 数量）；`barStyle`（select） | 排序；数值动画开关；图标 |
| 空白积木 / 分隔 spacer、divider | `heightDesktop` / `heightMobile`（integer px）或 `height`（select s/m/l） | 背景色；分隔线样式；上下边距 |
| 自定义代码 custom-code | `title`；`htmlNote` / `html`；`link`；`background`（color） | 最大宽度；内边距 |
| 邮件订阅 subscribe、newsletter | `title`；`subtitle`；`placeholder`；`buttonText`；`successText`；`requireConsent`（boolean）+ `consentText`；`emailTemplateId`（options getEmailTemplates，newsletter 绑定） | 输入框样式；背景色；对齐；隐私政策链接 |
| 折扣 / 活动展示 discount | 活动来源（`activityId` 选择，或 `collectionRouteName` / `productRouteName` 作用域）；`title`；`showRule`（boolean 展示规则）；`showCountdown`（boolean）；`columns` 或 `limit`；`accentColor`（color） | 到期文案；空态文案；布局（条 / 卡 / 角标）；位置（如商品详情 `product-detail-price-after` 插槽） |

## 三、商品与专辑组件

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 商品卡片 product card | `showPrice`、`showComparePrice`（划线原价）、`showDiscountBadge`、`showRating`（boolean）；`imageRatio`（select 1/1、4/3、3/4）；`cardRadius`；`showTitle`；`showQuickAdd`（boolean，多 SKU 须弹选择弹窗） | 库存 / 售罄标签；hover 动效；卡片样式；标签显示 |
| 商品卡片列表 / 推荐区块 product-card-list、default-product-carousel | 数据源 `collectionRouteName`（options `getCollectionRoutes`，面板按值查名称显示专辑名；不要用 `getCollections`，它存专辑 ID、输入框显示数字编号）；`pageSize` / `limit`；`columns`（select 2/3/4）或横滑开关；`sortBy`（select）；`enableQuickAdd`（boolean）+ `openDrawer`（boolean）；卡片项：`showPrice`、`showDiscountBadge`、`imageRatio`、`cardGap`、`cardRadius`；`heading` | 淡入动画；空态文案 `emptyText`；查看更多链接；`showRating` |
| 全部商品页 / 商品列表页 product-list、product-list-page | `heading`；`pageSize`；`sortBy`（select：默认 / 最新 / 价格升 / 价格降 / 销量）；`enableTags`（boolean 标签筛选，选项来自 `sdk.product.listPage` 的 `availableTags`）；`columns`（select 2/3/4，含桌面 3 列定义）；`imageRatio`；`cardGap`；`cardRadius`；`accentColor`；`showPrice`；`showSaveBadge`；`enableFadeIn`；`emptyText`；搜索页用 `searchParam` | 筛选抽屉；加载更多（替换分页）；结果计数；`showRating` |
| 商品选项卡 product-tabs | `tabs`（array：label、collectionRouteName（options `getCollectionRoutes`，面板显示专辑名）、可选商品数量上限）；`pageSize`；`defaultTab`（integer）；`columns`；`showPrice`；`cardRadius`；切换动效开关 | 自动轮播间隔；查看更多链接；`tabStyle`（下划线 / 胶囊 / 分段） |
| 商品轮播 product-carousel | 数据源 `collectionRouteName`（options `getCollectionRoutes`）；`pageSize`；`autoplaySeconds`（number，0 关闭）；`showArrows` / `showDots`；`perView`（select 2/3/4 或手机 / 桌面分别设置）；`showPrice`；`enableQuickAdd` | 循环开关；hover 暂停；卡片圆角；`showDiscountBadge` |
| 单个商品 single-product | `productRouteName`（options `getProducts`）；`showPrice`；`showComparePrice`；`showDescription`；`showQuantity`（boolean）；`enablePurchase`（boolean）；`enableBuyNow`（boolean）；`imageRatio`；`align`（select） | 库存显示；快速加购；按钮文案；背景色 |
| 商品详情（页面主体）product-detail、v2-default-product-detail、new-a、new-b | `enableBuyNow`（boolean）；`enableDrawer`（boolean）；`showRating`（boolean 星级摘要）；`showSubtitle`（boolean）；`showQuantity`（boolean 数量选择）；`showStock`（boolean）；`galleryLayout`（select 缩略图 / 翻页 / 网格）；`accordionMode`（select 折叠 / 展开）；`contentMaxWidth`（integer px） | 新 A `enableSummary`；新 B `enableInquiry`；配送 / 保障文案；`stickyBuyBar`（移动端吸底购买栏）；描述标题；`relatedCollectionRouteName` |
| 专辑卡片 / 默认专辑模块 collection-card-list、collections | `collections`（array 多专辑：每项 `collectionRouteName` 用 options `getCollectionRoutes`，可添加 / 删除 / 排序，空数组回退全店专辑 `sdk.collection.list`）；`heading` / `title`；`limit`（integer）；`columns`（select 2/3/4）；`imageRatio`（select 4/3、1/1、3/4）；`cardGap`；`cardRadius`；`showSubtitle`（boolean 专辑副标题）；`showDescription`（boolean 简介）；`enableFadeIn` | 横滑 / 网格；hover 动效；更多链接文案；`sortBy` |
| 专辑列表页 collection-list-page | `heading`；`columns`（select 2/3/4，含桌面 3 列规则）；`imageRatio`；`cardGap`；`cardRadius`；`showSubtitle`；`showDescription`；`limit` / `pageSize`；`sortBy`；`enableFadeIn`；`emptyText`；页面主体展示全店专辑，不配专辑选择器 | 分页或加载更多；侧边筛选；结果计数 |
| 专辑商品页 / 专辑详情 collection-products-press | `pageSize`；`columns`（select 2/3/4）；`sortBy`（select）；`showPrice`；`showSubtitle`（boolean）；`showDescription`（boolean）；`imageRatio`；`cardGap`；`cardRadius`；`enableFadeIn`；`bannerHeight`（integer px 或 select） | Banner 遮罩浓度；分页样式；空专辑文案；**不得**声明或显示商品数量 |
| 3D 专辑轮播 collection-orbit | `collectionRouteName`（options `getCollectionRoutes`）；`pageSize`；`autoplaySeconds`；`showArrows`；`showPrice`；`showDots` | 卡片宽度；阴影；动效开关；`enableDrag` |

## 四、搜索

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 搜索页 / 搜索结果（`product-list-page` 搜索模式） | `searchParam`（查询参数名）；`heading`；`pageSize`；`sortBy`；`columns`；`showPrice`；`imageRatio`；`emptyText`；`searchPlaceholder` | 热门关键词数组；筛选抽屉；结果计数 |
| 页头搜索入口 / 建议 | 见页头：`showSearch`、`searchPath`、`searchPlaceholder`；建议开关 `enableSuggestions`（boolean）；`suggestionLimit`（integer） | 热门词；建议为空文案 |

## 五、交易链路

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 购物车页面 cart | `enableSelection`（boolean 勾选结算）；`enableCoupon`（boolean 优惠码）；`heading`；`checkoutLabel`；`showContinueShopping`（boolean）+ 链接；`emptyText`；`accentColor` | 移动端固定结算栏；备注 / 礼品留言 `enableNote`；运费提示；加载更多推荐 |
| 购物车抽屉 cart-drawer | `title`（抽屉标题）；`enableSelection`；`enableCoupon`；`checkoutLabel`；`emptyText`；`openOnAdd`（boolean 加购后自动打开）；`accentColor` | 免费运费进度条；倒计时；推荐加购 `showUpsell` + `upsellCollectionRouteName` |
| 结账页 checkout、checkout-one | `showExit`（boolean 离开 / 继续购物入口）；`heading`；`submitLabel`（提交按钮文案）；`accentColor`；`showInsurance`（boolean，启用邮包险时）；`enableNote`（订单备注） | 步骤指示样式；信任文案；条款 `termsText`；单页 / 分步固定，不提供任意切换 |
| 支付结果页 payment-result、default-payment-result | `successTitle`；`failTitle`；`pendingTitle`；`pollIntervalSec`；`pollLimitSec`；`ordersPath`；`showOrderItems`（boolean 订单商品明细）；`showContinueShopping`（boolean）+ `continueLabel` | 帮助说明 / 客服邮箱；倒计时刷新文案；成功后的优惠 / 订阅引导 |

## 六、账户与订单

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 登录 / 注册页 login | `successPath`；`sendLabel`；`verifyLabel`；`enableRegister`（boolean）；`title`；`subtitle`；`emailPlaceholder`；`codePlaceholder`；`accentColor` | 发送冷却秒数；错误文案；品牌 Logo |
| 个人中心页 account、default-account | `pageSize`；`showMyReviews`（boolean，我的评价入口，选做）；`showProfile`（boolean）；`showLogout`（boolean）；`ordersPath` / 详情路径前缀；`title`；`emptyText`；`statusFilter`（select 全部 / 待付款 / 已发货 / 已完成） | 快捷入口 `shortcuts`（array）；订单状态徽标；头像显示 |
| 订单详情页 order-detail、default-order-detail | `enableShipment`（boolean 物流）；`enableReviews`（boolean 已送达评价入口）；`showTotalsBreakdown`（boolean 金额明细）；`showShippingAddress`（boolean）；`showOrderItems`（boolean）；`reviewMaxPhotos`（integer，≤ 5）；`title` | 再来一单按钮；联系方式；物流折叠默认态 |

## 七、评价组件

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 客户评价组件 product-reviews | `reviewsDisplayMode`（select：modal 弹窗 / inline 平铺）；`maxPreview`（integer，最多 4）；`pageSize`（integer）；`title`；`showSummary`（boolean 评分摘要）；`showPhotos`（boolean）；`showReply`（boolean 商家回复）；`showVerified`（boolean） | 排序 `sortBy`（select 最新 / 最高分 / 有图）；星级筛选；空评价文案；每页加载更多 |

## 八、内容页

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 文章列表 / 博客列表 articles、blogs | `pageSize`；`columns`（select 2/3/4）；`showImage`（boolean）；`imageRatio`（select 16/9、4/3）；`showDate`（boolean）；`showExcerpt`（boolean）；`showAuthor` / `showCategory`（boolean）；`heading`；`emptyText` | 分页或加载更多；首篇精选；标签筛选；`featuredSlug` |
| 文章详情 / 博客详情 article-content、blog-content | `maxWidth`（integer px）；`showDate`；`showAuthor`；`showCover`（boolean）；`headingAlign`（select）；`showShare`（boolean） | 目录（TOC）；相关文章 `relatedCount`；上一篇 / 下一篇；正文 `options.editorial` 排版开关 |

## 九、系统页与页面组件

| 组件 | 应包含的主要调整项 | 可选增强 |
|---|---|---|
| 404 页面 not-found | `title`；`message`；`homeLabel` + `homePath`；`browseLabel` + `browsePath`；`background`（color）；`illustration`（image） | 搜索框入口；热门链接；推荐商品组 |
| 维护页 maintenance | `title`；`message`；`contactEmail`；`contactPhone`；`homeLabel` / `homePath`；`showContact`（boolean）；`brandLogo`（image） | 倒计时；订阅通知；社媒链接；背景色 |
| 其他页面（自定义落地页等） | `heading`；`body`（textarea）；`image`；`primaryText` + `primaryLink`；`align`；`background` / `textColor`（color） | 内容最大宽度；卡片样式；多段数组 `sections` |

## 配置面板中文命名规范

面板上的每一个字都要中文、具体、看得懂。以下三类是常见问题，必须避免。

### 1）字段标题：中文、具体、不截断

| 语义 | 推荐中文标题 | 不要写成 |
|---|---|---|
| 品牌标志图片 | 品牌标志图片 | `Logo`、Logo 图片地址 |
| 标志尺寸（双端） | 电脑端标志尺寸（px）/ 手机端标志尺寸（px） | `Logo Desktop Size`、电脑端 Logo 大小（px） |
| 商品规格 | 商品规格（SKU） | `SKU` |
| 跳转链接 | 跳转链接 | `Link URL`、URL |
| 区块标题 / 副标题 | 区块标题 / 副标题 | `Heading`、`Subtitle` |
| 正文说明 | 正文说明 | `Body Text` |
| 按钮文字 | 按钮文字 | `Button label` |
| 占位提示 | 输入提示 | `Placeholder` |
| 图片（单张） | 图片 | `Story image`、Image |
| 图片位置 | 图片位置 | `Place image on…`（过长被截断） |
| 文字面板背景色 | 文字区背景色 | `Text panel back…` |
| 遮罩浓度 | 文字遮罩浓度（%） | `Overlay opacity` |
| 自动播放 | 自动播放秒数（0 关闭） | `Autoplay Seconds` |
| 空态提示 | 空结果提示文案 | `Empty text` |
| 强调色 | 强调色 | `Accent Color` |
| 圆角 / 间距 | 卡片圆角 / 卡片间距 | `Radius`、`Gap` |
| 是否显示某字段 | 显示价格 / 显示折扣标签 / 显示副标题 / 显示简介 | `Show Price` |
| 动效开关 | 卡片淡入动画 / 悬停动效 | `Enable Animation` |
| 统一灰度（风格开关） | 统一灰度效果 | `Gray Logos` |
| 商店菜单 | 商店菜单 | `Menu Navigation ID` |

- 标题长度控制在 **12 个汉字以内**（含单位括注），否则面板会截断成「Place image on…」；需要解释就写 `description`。
- 专有名词优先中文；确需保留英文时用「中文（英文）」写法：品牌标志（Logo）、商品规格（SKU）、跳转链接（URL）、常见问题（FAQ）。
- 面向顾客的默认文案（按钮文字、空态提示、占位符内容）仍用英文——**中文只约束面板，不翻译商城内容**。

### 2）数组条目名：不得出现「条目 1 / 条目 2」

数组字段必须写 `x-editor.itemLabel`（中文），工作台就会显示「幻灯片 1」「栏目 2」；或用 `itemTitleField` 指向条目内的文字字段（如 `title`、`label`），**不要指向 `icon` / `image` 这类非文字字段**。

| 组件 | 数组字段 | 建议 `itemLabel` |
|---|---|---|
| 主图 / 轮播 | `slides` | 幻灯片 |
| 顶部公告 | `items` | 公告 |
| 页头手填导航 | `manualLinks` | 导航链接 |
| 页脚栏目 | `columns` | 栏目 |
| 页脚栏目内链接 | `links` | 链接 |
| 页脚社媒 | `socialLinks` | 社媒账号 |
| 画廊 / 单排图片 | `images` | 图片 |
| 网格盒子 | `cells` | 媒体单元 |
| 链接卡片 / 卡片列表 | `cards` | 卡片 |
| 图文列表 | `rows` | 图文 |
| FAQ | `items` | 问答 |
| 信任徽标 | `items` | 徽标 |
| 合作伙伴 | `partners` | 合作伙伴 |
| 悬浮客服 | `channels` | 客服渠道 |
| 转化漏斗 | `steps` | 层级 |
| 商品选项卡 | `tabs` | 页签 |
| 文章 / 博客配置卡片 | `items` | 文章卡片 / 博客卡片 |

### 3）内层字段标题：不得写「值」

| 反例 | 正例 |
|---|---|
| 条目 1 → 值：Vet-designed | 标签 1 → 标签文字：Vet-designed |
| 层级 1 → 值：45 | 层级 1 → 数值：45 |
| 社媒账号 → 图标（`itemTitleField: icon`） | 社媒账号 1（标题取 `label`，图标另作字段） |
| `title: 'slug'` | `title: '文章标识'` |
| `title: 'Logo'` | `title: '品牌标志图片'` |

## 交付前快速检查

1. 对照上表，组件承担的功能对应的「应包含的主要调整项」是否都在（缺的补上；不适用的删掉）。
2. 每项都有中文 `title`、正确控件、`default`；`defaultParams` 与 CSS / JS 兜底值一致。
3. 逐项改动 / 清空 / 恢复默认，确认画面与行为都变化；纯样式参数改动不重新取数；两个实例互不影响。
4. 面向顾客的默认文案是英文；没有把商家可调的列数、图片比例、配色、价格开关、交互行为写死在代码里。
