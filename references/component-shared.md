# 价格、翻译与插件插槽

<a id="storefront-price-contract"></a>

## 价格和币种

商品基础价按 SDK 契约识别来源币种和整数最小单位。用 `sdk.currency.getCurrent()` 读取当前币种，`convertMinorUnits(baseCents, currency)` 换算，`formatMoney(convertedCents, currency)` 格式化。页头用 `setSelected` 切换币种，依赖方监听 `currency:changed` 后从基础价重算。

也可用 `await sdk.currency.bindPrice(element, baseCents, {signal})`。变更 SKU 或修改数量时调用返回对象的 `update(baseCents)`：商品详情顶部价格传当前 SKU 单价 × 数量（`sku.price * count`），划线原价同样乘数量，不能只传单价；销毁时清理绑定。订单、支付结果及已换算的购物车快照金额使用响应中的值和币种。

## 翻译

文本用普通 DOM 渲染。商城翻译由全局插件处理，组件无需逐段调用翻译 API。动态渲染保持文本可被插件观察，SKU 编号、邮箱、支付信息等应遵循宿主现有排除规则。用目标商城检查译文及原语言。

<a id="component-plugin-slots"></a>

## 组件插件插槽

每次新建、转换或改造交付都按下表声明插件扩展位置。**必留**指交付的 DOM 要有该位置，即使当前未启用插件。**可选**指原稿有对应区域且需要扩展时采用表中槽名。**免内部槽**在交付说明写明原因，有明确插件需求时使用表中可选槽或对齐已有配置。组合组件按实际承担的业务选用对应行。下表用于生产验收，JSON Schema 不校验这些 DOM 位置，存量组件无需批量补槽。

### 普通区块

| 分类或用途 | 必留 | 可选与豁免 |
|---|---|---|
| 页头 | 主 `<header>` 提供 `data-storefront-header`，让宿主把 `header-after` 放在页头外侧之后 | 独立菜单、搜索入口免内部槽。承载购物车抽屉时另用购物车抽屉规则 |
| 页脚 | 主 `<footer>` 提供 `data-storefront-footer`，让宿主把 `footer-before` 放在页脚外侧之前 | 独立链接组、菜单免内部槽。承载订阅表单时另用订阅规则 |
| 商品、专辑区块 | 有真实商品或专辑列表的区块，按页面归属在整组卡片后留一个扩展位 | 列表扩展位默认可用 `catalog-section-after`（同页只分配给一个区块）。同页其他列表需用与项目配置约定的唯一槽名。独立卡片、轮播单张、独立加购按钮免内部槽，不逐卡放同名槽 |
| 邮件订阅 | `subscription-form-after`，放在订阅表单及提交反馈区之后、表单元素外 | 同页只有一个主表单承载此标准槽。其他表单需要扩展时与项目方约定独立槽名 |
| 文章或博客卡片、列表区块 | 免内部槽 | 独立列表需要扩展时，可在整组内容后使用 `editorial-list-after`。真实评价独立列表可在整组评价后使用 `product-reviews-after` |
| 公告栏、主图、多媒体、文本、静态店铺信任、纯装饰或间隔 | 免内部槽 | 复用页面外层位置。组合进实际业务区时应用该业务对应的槽位规则 |
| 自定义 | 有已分类业务时应用对应规则 | 未归类的业务按语义与项目方约定稳定槽名；纯视觉内容免内部槽 |

### 页面主体与关键组件

| 页面或组件 | 必留槽与位置 | 可选与豁免 |
|---|---|---|
| 商品详情页 | `product-detail-price-after` 在价格之后；有主购买操作组时在其后留 `product-detail-actions-after` | `product-detail-variants-after` 在规格选择之后，有规格选择区时必留。`product-detail-description-after` 可用于商品详情正文之后 |
| 全部商品页、专辑列表页、专辑详情页、搜索结果主体 | `catalog-results-after`，在整个结果区之后 | 有筛选区且需要扩展时用 `catalog-filters-after`，放在筛选控件组之后。商品卡片内不复制页面主体槽 |
| 购物车页面、购物车抽屉 | 页面用 `cart-items-after`（商品列表后）和 `cart-summary-after`（总计后、前往结账操作前）；抽屉用 `cart-drawer-items-after` 和 `cart-drawer-summary-after`，位置语义相同 | 槽保留在稳定外壳内，空车时结账摘要及其槽随业务区隐藏。抽屉和页面可同时存在，各用自己的槽名 |
| 单页或多步结账，包括弃单恢复、代客结账就绪态 | `checkout-summary-after`，放在订单摘要金额区之后、最终提交操作之前。`checkout-payment-after`，放在支付方式选择组之后、支付 iframe 外 | 多步结账只在实际业务区域放一次，切步无需重建或复制。运费险有独立主动挂载协议，见[结账进阶](checkout-integration.md#checkout-insurance-slot) |
| 支付结果页 | `payment-result-status-after`，放在支付状态及结果说明后、操作组前 | 槽随各状态共用的结果区保留，插件不得控制结果判定或重试资格 |
| 文章页面、博客页面 | 详情在正文后用 `article-content-after` 或 `blog-content-after`；列表主体在整组列表后用 `editorial-list-after` | 列表和详情共用一个组件时按实际页面形态渲染，正文富文本内部不插入宿主槽 |
| 登入/注册页、个人中心页、订单详情页、物流 | 订单详情页在订单摘要后留 `order-detail-summary-after` | 登录注册、物流及个人中心免内部槽；个人中心有明确扩展时可在账户概览之后留 `account-overview-after`。任何表单输入、凭证与订单私有字段不由槽位直接提供 |
| 404页面、维护及其他未分类页面 | 404 和维护页免内部槽 | 「其他页面」先按实际用途匹配搜索、购物车或结账规则。其余自定义页面按是否承担业务决定 |

### 实现与验收

1. 按正文顺序放空容器，例如 `<div data-plugin-slot="product-detail-price-after"></div>`。优先使用 `data-plugin-slot`，兼容已有的 `id="slot-槽名"`。页面主体槽每种名称每文档最多一个。同一组件可重复摆放时，用页面级归属或通过现有编辑参数分配双方约定的唯一槽名；未分配槽名的次要实例不输出同名节点。不要用随机值、列表索引或商品 ID 推导配置中的槽名。
2. `body-top`、`page-top`、`page-bottom`、`header-after`、`footer-before`、`floating-left`、`floating-right` 是宿主全局槽。组件避免重复声明这些容器。复用既有插件时保留已配槽名、路由、锚点、浮动位置、层级和顺序。新槽仅供明确配置的插件挂载，找不到指定目标时保持未挂载。
3. 空槽无高度、边框、外边距、占位文字和点击区域，无单独的网络请求、定时器或监听。保留槽节点，局部更新商品、SKU、购物车或报价的 DOM；组件不覆盖槽内容或自行加载插件脚本。多个不同插件可共槽，宿主只取同名槽的第一个匹配节点，每个插件 ID 单实例。插件需要商品、SKU、数量、优惠或私有订单数据时，须另有已实现的数据契约。
4. 在组件现有 `description` 或交付说明列出槽名、位置、页面归属和实际提供的数据。无内部槽写明原因。不新增 `slots` 或 `pluginSlots` JSON 字段。交付至少核对无插件前后布局一致、必留槽在响应式与局部刷新后稳定、指定槽可挂载、缺槽不误挂、重复组件不抢槽，以及已有插件位置与销毁清理。实际插件配置和挂载没有联调时标明验证状态。
