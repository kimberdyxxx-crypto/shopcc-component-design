# shopcc-component-design

ShopCC V2 storefront component development kit & **AI Skill** — SDK 2.26.0, component schema, page & component acceptance checklist, 62 reference components, 14 importable examples.

把这份仓库当作一个 **Agent Skill（技能）** 使用：根目录的 `SKILL.md` 是入口，`references/` 是官方 ShopCC V2 组件开发规范（2026-12-23 最新同步版 `external-ai-component-kit`，并保留本仓库追加的自定义规则 / 参数清单 / 社媒 SVG 图标等）。任何支持读取本地文件 / Skill 的 AI 都能据此生成、修改和审查 **ShopCC V2 原生组件导入 JSON**（`format: "shopcc-v2-component"`）。

> 仓库同时收录第二个 Skill：**`shopoem-shopcc-admin/`** —— SHOPOEM 与 ShopCC 商家后台的 Agent 操作手册（实测 API、登录态、装修/发布流程、踩坑铁律与验证清单）。详见下方「仓库内的 Skills」。

## 仓库结构

```
shopcc-component-design/
├─ SKILL.md              # Skill 入口：硬约束、关键契约速记、分册索引、交付自检
├─ references/           # 官方规范全文（172 个官方文件 + 1 个自定义采集分册，保持原目录结构）
│  ├─ llms.txt           # 官方 LLM 入口页：按「要做什么」给分册链接
│  ├─ component-*.md     # 按功能拆分的分册（basics / navigation / cart / catalog / payment / account / editorial / display / subscription / editor / shared）
│  ├─ component.schema.json
│  ├─ component-compact.schema.json + compact/   # 精简组件（compact）Schema 与 19 个样例（含 product.detail.json）
│  ├─ storefront-acceptance.md          # 逐页 + 逐组件验收表
│  ├─ component-implementation-checklist.md
│  ├─ checkout-integration.md + checkout/
│  ├─ sdk-quick-reference.md + sdk/2.26.0/shopcc-sdk-v2.d.ts|js
│  ├─ storefront-v2-sdk-api-reference.md + api-controllers.ts + shopcc-sdk-v2.ts
│  ├─ ai-guide.md                       # 完整长指南
│  ├─ reference-site-collection.md      # 参考网站完整采集流程 + 「基础设置」跨工作台规范与 STRIDE 偏好（自定义补充）
│  ├─ reference-audit-toolkit/          # 可运行采集工具包：round-01/02/03 + verify-audit + config.example.json
│  ├─ examples/                         # 14 个完整可导入示例
│  └─ ai-checklist-bundle/              # 62 个可导入对照组件
├─ shopoem-shopcc-admin/ # 第二个 Skill：SHOPOEM / ShopCC 商家后台操作手册
│  ├─ SKILL.md           # Skill 入口：开工顺序、系统速查、铁律、分册索引
│  └─ references/        # shopoem-admin.md / shopcc-admin.md / common-workflow.md
├─ LICENSE               # MIT
└─ README.md
```

## 仓库内的 Skills

| Skill | 位置 | 用途 |
|---|---|---|
| `shopcc-component-design` | 根目录 `SKILL.md` + `references/` | 生成、修改和审查 ShopCC V2 原生组件导入 JSON（`format: "shopcc-v2-component"`） |
| `shopoem-shopcc-admin` | `shopoem-shopcc-admin/`（`SKILL.md` + `references/`） | 操作 SHOPOEM（`*.zenshop.cn/admin`、theme/sections 积木、block_html、菜单、OSS 上传）与 ShopCC（`admin2.shopcc.top`、装修编辑器 `window.__shopccEditor.editor`、updateBlock/save/更新线上、导航、文章）两套商家后台 |

安装 `shopoem-shopcc-admin`：把 `shopoem-shopcc-admin/` 整个目录复制到你的 skills 目录即可（例如 `~/.claude/skills/shoppoem-shopcc-admin` 或项目级 `.agents/skills/shoppoem-shopcc-admin`）：

```bash
git clone https://github.com/kimberdyxxx-crypto/shopcc-component-design.git /tmp/shopcc-kit
cp -r /tmp/shopcc-kit/shoppoem-shopcc-admin ~/.claude/skills/shoppoem-shopcc-admin
```

## 让 AI 直接使用

### 方式一：安装为 Skill（推荐）

**Claude Code**

```bash
git clone https://github.com/kimberdyxxx-crypto/shopcc-component-design.git ~/.claude/skills/shopcc-component-design
```

**其他支持 Agent Skills 的工具**（Codex、Cursor 等）：把仓库克隆到其 skills 目录，或放进项目的 `.agents/skills/shopcc-component-design`：

```bash
git clone https://github.com/kimberdyxxx-crypto/shopcc-component-design.git .agents/skills/shopcc-component-design
```

安装后直接用自然语言提需求即可，例如：「帮我做一个 ShopCC V2 的商品详情组件」「把这张设计稿转成 ShopCC 组件 JSON」。AI 会自动加载 `SKILL.md`，再按需读取 `references/` 里的对应分册。

### 方式二：直接交给 AI 读

把仓库地址或下面两个入口发给 AI：

- `SKILL.md` — Skill 入口与硬约束摘要
- `references/llms.txt` — 官方入口页（按组件功能给分册链接 + 硬缺口禁止八条）

### 方式三：自己核对

```sh
curl --silent --show-error --write-out '\nHTTP %{http_code}\n' \
  -H 'Content-Type: application/json' \
  --data-binary '@component.json' \
  https://admin2.shopcc.top/llm/component-syntax-check
```

## 这份规范规定了什么

- **交付物**：`<componentKey>.json` 单个 JSON 文件，UTF-8，可上传到 ShopCC V2 后台组件库
- **SDK**：单商城单 SDK，`minimumSdkVersion` 与 `x-editor.sdkVersion` 均为 `2.26.0`
- **结账会话**：单页 / 多步结账直接使用宿主 `sdk.checkout.createSession` / `createAssistedSession`（`calculate` → `submit`，卸载 `dispose`），读取上下文用 `sdk.checkout.snapshot`；旧版 `checkout/shopcc-checkout.js` 适配层（1.0.0）委托同一宿主会话。缺少会话方法时停止提交并提示宿主升级，禁止自写创单；提交前扩展用 `transactionExtensions` + `sdk.checkout.mountExtensions` / `accepted()`，未配置时不添加空白说明区
- **必填**：`paramsSchema.x-editor.category` / `sdkVersion` / `loadingBox`（desktop / tablet / mobile 三档）；页面组件加 `pageType` 与 `functions`
- **图片**：ShopCC 受管公开位图 URL 展示位必须补 `?width=档位`
- **评价**：公开评价 `sdk.review.*` / `review.v2.*`；订单内评价 `sdk.review.mountOrder` 或 `review.v2.order` + `submit`；制作商品详情页组件时必须同步制作独立的客户评价组件（商品详情内不放评价内容），有评价显示真实评价、空评价显示虚拟评价，电脑端 4 列 / 手机端 1 列各最多 4 条，带 View all reviews 按钮（弹窗含关闭按钮或平铺含 Collapse reviews 收起按钮）
- **订单评价**：订单详情页在已送达且本人时提供评价入口（`sdk.review.v2.order` 取 `eligible`、`itemKey`、`reviewId`、`moderation`，`sdk.review.uploadPhoto` 传最多 5 张图，`sdk.review.v2.submit` 提交 / 修改）。评价可维护：提交 / 删除后重新读取回显；已评价行给「修改评价」（同一 `itemKey` 覆盖提交，未改图片不传 `uploadIds`）与「删除评价」（`sdk.review.v2.remove({reviewId})` → `{reviewId, deleted: true}`，`reviewId` 来自 `review.v2.order` 返回行，没有则不显示删除）；个人中心「我的评价」入口为选做项（`sdk.order.list` + `sdk.review.v2.orders` 的真实计数）
- **支付结果**：自动刷新用 `sdk.paymentResult.watch({signal, onState, onBusy})`（宿主管理轮询、可见性与终态，预览不启动监听），单次读取用 `sdk.paymentResult.read(renderResult, {signal})`，只读核实用 `sdk.paymentResult.inspect({signal})`，状态分类用 `sdk.paymentResult.state(status)`，`onState` 的 error / timeout 不当作支付失败；按模板风格展示订单商品（商品图、商品名、规格、数量）时，用 `sdk.order.paymentResult({orderNo}, {signal})` 读取 `items`，`watch` / `read` 不含订单商品
- **最新增量**：`context.componentTools()` 可选工具（DOM / 金额格式化 / 分页 / `productCards` / `listing`，内置英文界面文字）；`ShopCC.managedCommerce` 为本地构建、尚未上线，仅目标宿主确认提供时使用；新增 `sdk.tag.list`、`sdk.product.titles`、`sdk.wishlist.has/toggle`、`sdk.navigation.query/updateQuery/replaceQuery`、`sdk.navigation.loginPath`、`sdk.order.cancel`、`sdk.customer.updateProfile/addresses` 等；V2 / V3 装修共用同一 SDK，`v2-content-composition` 内容组合按新契约；`runtimeReview` 的 `NOT_RUN` 不能当交互通过；Rust 公开媒体缩图站点静态 JPEG/PNG 公开素材可设单个 `w` 参数（80–1920 向上匹配，不放大，不改写第三方/签名/私有 URL）
- **商品接口（2026-12-23）**：SKU 规格按 `attr[].id` → `values[].id` 映射 `skus[].specs[String(attr.id)]`（值 ID 不是数组下标，旧数据兜底）；`sdk.product.listPage`（`availableTags`）、`sdk.collection.list`、`sdk.review.allPage` / `summary`；`managedCommerce.product` / `bindSlot` / `subscribe`；声明式 `businessBinding` 元素组件（`product.detail` / `products` / `collection.products`，`jsCode` 必须为空）；精简组件 `compact/`；`ShopCC.parseIdJson` 大整数编号
- **页头 / 页脚**：Logo 必须提供电脑端与手机端两个大小参数（`logoDesktopSize` / `logoMobileSize`，`integer` + `unit:"px"`）；页尾社媒账号内置内联 SVG 图标（19 枚，见 `references/assets/social-icons/`），**只列海外主流平台，不含微信 / 微博 / QQ 等国内社媒**
- **主图**：配置必须同时有电脑端图片与手机端图片；只填电脑端时手机端按手机端比例裁切电脑端图片显示
- **专辑列表**：专辑列表页与专辑卡片不显示专辑内商品数量（不渲染 `productCount`）；`sdk.collection.list` / `sdk.collection.detail` 返回的 `subtitle`（专辑副标题，空值不渲染）在专辑卡片 / 列表 / 详情展示；手机端一排 2 个、列数 2/3/4 可选（桌面默认 3 列有规则）；专辑列表类区块（非专辑列表页）配置必须是可增减的多专辑数组（`collections`，每项 `collectionRouteName` 用 `getCollectionRoutes`，空数组回退全店专辑）
- **商品详情价格**：顶部价格与划线原价必须按「当前 SKU 单价 × 数量」计算，切换 SKU、修改数量（`input` / `change`）与币种变化时都重算，不能只显示单价
- **购物车价格**：购物车页面 / 抽屉改数量后必须重新读取 `sdk.cart.snapshot` 重绘，行金额 = `unitPriceCents × quantity`、小计用新 `subtotalCents`（勾选时用有效选中行合计），只 `formatMoney` 不二次换算
- **手机端与动效**：手机端（`width < 768px`）商品 / 专辑卡片默认一排 2 个（`repeat(2, minmax(0, 1fr))`）而不是 1 个，标题最多 2 行、次要信息收敛，避免页面臃肿冗长；网格列数选项（2 / 3 / 4，桌面默认 3 列）每一档都要有对应 CSS 规则，**桌面基础规则必须定义 3 列 `repeat(3, minmax(0, 1fr))`**，否则桌面 3 列会退化成单列、4:5 图片占满整行；卡片 hover 抬升 / 图片微缩放、按钮按下、展开收起与弹层进出场用内联 CSS 过渡并尊重 `prefers-reduced-motion`（可参考 21st.dev 的 hover / transition 思路，禁止引入其 framer-motion 等依赖）
- **面板中文命名**：配置面板所有文字用中文（专有名词写中文或「中文（英文）」）；数组字段必须写中文 `itemLabel` 或指向文字字段的 `itemTitleField`，不得出现「条目 1 / 条目 2」；内层字段不得叫「值」；标题 ≤ 12 字避免截断；面向顾客的前台文案仍用英文（清单见 `references/component-params-spec.md`）
- **配置项完善度**：组件参数面板要覆盖内容与数据、布局（列数 / 间距 / 圆角 / 图片比例）、外观（配色 / 字号 / 按钮样式）、交互（动效 / 自动播放 / 点击行为 / 分页）、业务开关（价格 / 折扣 / 加购 / 评价）与文案六类，展示类 ≥ 6 项、页面主体 ≥ 10 项；每项真实生效、默认值一致、不生效不声明，不能只有「标题 / 描述 / 数量」；独立站全部组件类型的主要调整项清单见 `references/component-params-spec.md`
- **色彩与遮罩**：定好风格后不把同一个颜色蒙版 / 去色滤镜套到全套组件（会让商品图、专辑封面失去本身颜色）；内容图默认保持原色，遮罩只用于文字对比（局部渐变）、模态背景、hover 或装饰；风格化灰度 / 双色属于「风格需要」，只在需要的组件用、可关可调浓度并默认原色
- **图片素材**：组件需要图片时按「参考制作链接直接复用图片地址 → 公开图库检索（如 Pinterest / Unsplash / Pexels / Pixabay）→ 大模型生图兜底」取素材；默认图为可公开访问的 HTTPS、字段可编辑、来源可追溯，禁止本机路径 / `blob:` / `data:` / 过期签名地址
- **模板复用**：优先使用接口返回内容（`sdk.shop.info`、`sdk.navigationData.get`、`sdk.collection.list` 等），静态参数仅作兜底
- **参考网站采集**：参照 Shopify 主题等参考网站做整套模板时，按 `references/reference-site-collection.md` 完成双端（1440×900 / 390×844）逐区块逐屏截图（禁 `fullPage` 长图，高区块分段、滚动叙事按进度多帧）、计算样式与 `:root` 变量、交互态、内页路由审计，每张图实际打开看过再标 `verified`；`View demo` 可能只激活页内缩放 iframe，需提取真实 `*.myshopify.com` 演示站；弹窗先单独截图存档再关闭并每张图前复查；纯展示模块也做成可配组件；配色按实测分布（青柠仅点缀、主按钮黑胶囊）；两版页头 + 完整页脚
- **「基础设置」与跨工作台字段**：根 `x-editor.propertyOrder` 显式排序（数据/内容→布局→开关/交互→文案→`background`/`textColor`/`accentColor`/`contentWidth`/`spaceY`）；下拉 `enum` + `x-editor.choices` 双写；数组用对象数组 + `itemLabel` + `itemTitleField` + 完整 `items.default`；`x-editor.showWhen` 官方读 `value`、小金工作台读 `equals`（核心字段常显 + JS 渲染；必须显隐时单字段双值 `{field,value,equals}` 并双端验证）；不写字段 `description`；`x-product-config.fields` 为字段 key 字符串数组；通用默认值不混入线上实例值（`SoleDuo`/`STRIDE`/`mock-nav-header`/`best-sellers`/参考站 CDN 图）
- **跨主题采集自检与高效策略**：主题与组件风格各自独立（每次按实测取 tokens 与组件样式，不跨主题套用）；用 `references/reference-audit-toolkit/`（resolve → 双端 inventory/弹窗审计/headerProbe → 逐区块截图 → verify-audit）与 DOM 预扫按预算采集：弹窗首次出现即存档并处理频控/拒绝式关闭、0 高页头外壳与 JS 粘性（header-pinned/is-sticky）用子元素实测 pinnedHeader、runway 帧按状态指纹去重、高块首尾+代表段、<80px 小条合并、内页 P0/P1 分层、批量看图回写 verified；采完 `verify-audit.mjs` 0 错误自检。常见问题库与自检清单见 `references/reference-site-collection.md` §6.4/§6.5/§14/§15 与 SKILL §6.20（2026-12-28 追加六主题冒烟：自定义弹窗标签/年龄门、layer-group、persistentBars、自动隐藏页头、非 header 标签页头，工具包升级 v4，见 §15.5）
- **硬缺口禁止**：8 条官方点名的常见缺失（空事件桩、SKU 映射未按属性 ID / 值 ID、结账省略进阶契约等）

完整细节见 `SKILL.md` 与 `references/`。

## 版本

- 规范来源：`external-ai-component-kit` 2026-12-23 最新同步版（商品接口更新：SKU 规格按属性 ID → 值 ID 映射、`sdk.product.listPage`（`availableTags`）、`sdk.collection.list`、`sdk.review.allPage` / `summary`、`managedCommerce.product` / `bindSlot` / `subscribe`、`businessBinding` 声明式元素组件与精简组件 `compact/`、`ShopCC.parseIdJson` 大整数编号；并含结账会话、支付结果 watch / inspect / state、transactionExtensions、componentTools 等；保留商品详情 / 专辑 `subtitle` 副标题与仓库自定义规则）
- SDK：2.26.0
- 更新日期：2026-12-28（新增自定义分册 `references/reference-site-collection.md` 与 SKILL §6.20：参考网站（Shopify 主题等）完整采集流程、弹窗/视口/逐屏截图门禁、「基础设置」跨工作台字段规范与 STRIDE 偏好基线；2026-12-25 同步 `external-ai-component-kit` 2026-12-23 最新版，重点更新商品接口：SKU 规格按属性 ID → 值 ID 映射、`sdk.product.listPage`、`managedCommerce` 商品运行时、`businessBinding` 元素组件与 `compact/` 精简组件、`ShopCC.parseIdJson`；此前 2026-12-21 新增 SKILL §6 自定义规范与社媒图标仅海外平台；2026-12-28 追加参考采集工具包 `references/reference-audit-toolkit/`、Lorenza/Pebble 实战缺陷修正与「跨主题差异 + 高效采集/自检」章节（§14/§15；2026-12-28 追加六主题冒烟验证（Pebble/Shapes/Local lively/Igloo/Lollipop/Athora quantum）与工具包 v4（§6.5/§14/§15.5））

## License

MIT
