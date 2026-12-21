# 编辑器与运行约束

工作台界面的实现与组件契约分开维护。商城组件仍按相同的 JSON、Schema、SDK 与生命周期协议接入；不要自行加载工作台脚本、依赖工作台内部 DOM，或把工作台样式复制进商城组件。

组件内部的反馈、并发控制和清理见[通用运行约束](component-basics.md#content-and-pending-states)。

- 参数来自 context.params，声明通过 paramsSchema/defaultParams 保持字段、类型和值一致。操作面板用简明中文字段名（≤ 12 个汉字，避免截断），**不得出现英文标题**，数组字段必须写中文 `x-editor.itemLabel` 或用 `itemTitleField` 指向条目内的文字字段，**不得显示「条目 1 / 条目 2」**，内层字段不得用「值」「项」这类无含义标题；面向顾客的示例文案按需求语言。命名对照表见 [component-params-spec.md](component-params-spec.md)。只暴露能编辑并生效的字段。固定单选用 enum 或明确 choices，纯色用颜色控件，媒体用媒体控件。常用声明见下表。
- 业务选择器从宿主提供的能力中选择。先核对返回值是 ID、routeName、slug 还是已组装的路径。未选、清空、删除目标后处理空值，避免数字 ID 回填成公开链接。吸顶用声明打开宿主能力，并响应实例参数变化。
- 通过 `context.onParamsChange(handler)` 注册同步回调。宿主先更新 `context.params`，再把新参数传给回调。新组件完成同步渲染或已接管异步取数时显式返回 `true`。当前宿主也接受同步返回 `undefined`。无法接管时在改 DOM 或发请求前返回 `false`；返回 `false`、Promise 或抛错会走宿主回退。接管异步取数时，在返回前进入无字等待态，并处理错误、取消和迟到响应。预览更新独立于草稿保存。
- 初始化与销毁成对处理监听、计时器和观察器；预览等待时使用无字反馈，确认空结果或失败后再显示对应状态。参数更新后使用当前实例值；空串或显式 null 按字段自己的约定处理。联调至少覆盖相同组件多实例、连续改值、清空、失败和迟到响应。

## 配置面板要相对完善

**配置面板要相对完善，不能只有基础文字项。** 定好组件功能之后，`paramsSchema` 要覆盖商家日常会调的配置面，**不能只给「标题 / 描述 / 数量」这类基础文字框**——例如商品列表组件只暴露 3 项文字，商家改不了列数、图片比例、配色、价格显示和交互，等于把装修工作推回代码。**独立站各类组件（公告、页头、页脚、主图、轮播、展示、商品、专辑、搜索、购物车、结账、支付结果、登录、个人中心、订单、评价、文章博客、404、维护页等）的「应包含的主要调整项」清单见 [component-params-spec.md](component-params-spec.md)**：不用面面俱到，但清单里该类组件的主要调整项要覆盖到。按组件实际功能覆盖下面相关的类别：

| 类别 | 常见可配置字段 | 建议控件 |
|---|---|---|
| 内容与数据 | 数据源（专辑 / 商品 / 菜单 / 文章 / 博客 / 页面）、条目数量、排序、筛选条件、显示哪些字段（价格、划线价、评分、规格、库存、标签、商家回复）、跳转链接、图片与双端图片、空态与占位文案 | `select` / `x-editor.options` 动态选择器 / `link` / `image` / `integer` / `boolean` |
| 布局 | 桌面 / 平板 / 手机列数、卡片间距、卡片圆角、图片比例、内容最大宽度、网格或横滑形态、每屏数量、对齐方式、是否显示分隔线或序号 | `select` / `integer` + `unit` |
| 外观 | 背景色、文字色、强调色、边框色、字号档位、按钮样式（实心 / 描边 / 胶囊）、遮罩浓度、暗色适配 | `color` / `select` / `integer` |
| 交互 | 动效开关与时长、自动播放间隔、指示器与箭头、hover 效果、点击行为（跳详情 / 开抽屉 / 打开弹窗）、分页或加载更多、折叠与吸顶默认态 | `boolean` / `number` / `select` |
| 业务开关 | 加购 / 立即购买 / 快捷加购、折扣标签、库存与缺货提示、评价摘要、订阅、社媒链接数组 | `boolean` / `array`，并与 `x-editor.functions` 一致 |
| 文案与语言 | 标题、副标题、按钮文字、空态与错误提示、单位（面向顾客用英文，字段标题用中文） | `string` / `textarea` |

- **数量参考**：展示类组件建议 ≥ 6 项，页面主体或复杂区块建议 ≥ 10 项；按功能取舍，不堆无意义字段。
- **每一项都要真实生效**：JS 读取 `context.params`，样式类通过 CSS 变量 / class / `data-*` 落到本实例；改参数即时更新，纯样式改动不重新取数；不生效的字段不要声明（沿用「只暴露能编辑并生效的字段」）。
- **控件用对**：颜色 `x-editor.control:"color"`、图片 `"image"`、跳转 `"link"`、固定单选 `enum` + `choices`（中文 `label`、英文 `value`）、数量 `integer` + `minimum` / `maximum` + `unit` 或 `countUnit`、开关 `boolean`、多条内容 `array` + `itemTitleField` / `itemLabel`。
- **默认值三处一致**：`paramsSchema.properties.<key>.default`、`defaultParams.<key>` 与 CSS / JS 兜底值相同；数组字段也给 `default`。
- **减少面板噪音**：相关字段用 `x-editor.showWhen` / `hiddenWhenSet` 在开关打开时才出现；需要层级时用普通对象分组并给中文 `title`，用 `propertyOrder` 排序（基础设置在前，布局 / 外观 / 交互在后）。
- **同类组件参数面对齐**：例如所有商品卡片组件都有列数、间距、圆角、价格与折扣开关，商家横向比较时不用猜。
- **交付说明列出可配置项清单**（字段名 + 中文标题 + 作用），并注明哪些值由接口数据决定、商家改不了。
- **验收**：在右侧面板逐项改动、清空、恢复默认，确认画面与行为都变化、两个实例互不影响；颜色 / 图片 / 链接类字段确认用的是对应专用控件而不是文本框。

试稿交付读[试稿指南](trial-preview-guide.md)，完整 JSON 验证读 [Schema](component.schema.json)。


<a id="editor-controls"></a>

<a id="link-target-picker"></a>
## 跳转目标选择器（工作台试稿）

下方是新控件的试稿写法，当前正式工作台请继续使用 `type: "string"` 和 `x-editor.control: "link"`。正式版支持后，作者可按下方格式声明字段，让工作台打开资源选择弹窗、显示所选名称并保存跳转信息。

**例如让商家选一个专辑。** 把下方字段加入组件的 `paramsSchema.properties`，再在 `defaultParams` 中写 `"collectionTarget": null`。商家进入装修，选中该组件，在右侧点「跳转专辑」。工作台查询当前店铺的专辑，商家可按名称搜索并分页，点选后右侧回显专辑名。

```json
{
  "collectionTarget": {
    "type": ["object", "null"],
    "title": "跳转专辑",
    "default": null,
    "properties": {
      "label": { "type": "string" },
      "href": { "type": "string" },
      "targetId": { "type": "string" }
    },
    "required": ["label", "href"],
    "additionalProperties": false,
    "x-editor": {
      "control": "link",
      "allowCustom": false,
      "linkTarget": { "sources": ["getCollectionRoutes"] }
    }
  }
}
```

| `linkTarget.sources` 中的来源 | 弹窗可选择的目标 |
| --- | --- |
| `pages` | 当前装修的具体页面 |
| `getProducts` | 某个商品的详情页 |
| `getCollectionRoutes` | 某个专辑的详情页 |
| `getArticles` | 某篇文章的详情页 |
| `getBlogs` | 某篇博客的详情页 |

只想让商家选博客时，将来源改为 `["getBlogs"]`。同一字段可以声明多个来源，例如 `["getCollectionRoutes", "getBlogs"]`，商家可在同一个弹窗切换分类。列表由工作台加载，组件通过 `context.params` 读取已经选好的结果。

目标是作者自定义的页面或活动时，在同一个 `linkTarget` 中填 `choices`，每项声明 `label`、`href` 和可选的字符串 `targetId`。仅用自定义列表时可省略 `sources`。需要商家手填链接时设置 `allowCustom: true`。

```json
{
  "choices": [
    { "label": "品牌合作", "href": "/pages/partners" },
    { "label": "配送条款", "href": "#shipping" },
    { "label": "活动网站", "href": "https://example.org/events" }
  ]
}
```

例如选中「热销专辑」后，`context.params.collectionTarget` 的值如下。渲染时使用 `href` 跳转，可以使用 `label` 作为默认链接文字。仅在业务确实需要 ID 时读取 `targetId`，按字符串处理。专辑和商品的公开路径使用路由名，文章和博客使用 slug。清空链接后的值是 `null`。

```json
{
  "label": "热销专辑",
  "href": "/collections/best-sellers",
  "targetId": "2130220184794214402"
}
```

## 常用 Schema 和运行绑定

把组件数据分成商家可配置内容、店铺业务数据和试稿数据。文案、Logo、图片、链接、颜色、布局、数量、显隐及可重复条目按组件用途选择控件，在 `paramsSchema` 和 `defaultParams` 中保持字段与类型一致，并用实际渲染验证控件生效。商家指定的静态文案或手填链接可以作为配置保存。

店铺菜单、商品及 SKU、价格库存、专辑、文章博客等动态数据使用宿主选择器或当前路由确定标识，再通过 [SDK 公开领域方法](storefront-v2-sdk-api-reference.md) 读取。选择器返回值用于配置，运行时再按对应契约读取有效记录。禁止把动态记录及其快照写进 HTML、JavaScript 或默认参数冒充实时数据。演示数据仅在明确标记的隔离试稿使用。有意手填菜单时，回退内容也由商家配置。现场验收修改、清空和重新打开工作台，并比较来源变更后的页面结果。

| 编辑需求 | 声明和实现 |
|---|---|
| 单行、多行、颜色 | `type:"string"`，控件分别用 `x-editor.control:"text"/"textarea"/"color"`。颜色可保留透明度，变更要更新实际 CSS。 |
| 媒体、页面链接 | 图片用 `type:"string",x-editor.control:"image"`；多选用 `type:"array",items:{type:"string"},x-editor:{control:"image",multiple:true}`。链接控件 `control:"link"`，使用宿主给出的路径；外链校验协议。 |
| 数值、范围、开关 | 数值用 number 或 integer，可用 minimum、maximum、multipleOf；滑杆用 `control:"range"`，开关用 boolean。右侧普通数值框可用 `x-editor.inputWidth:"narrow"`、`"half"` 或 `"full"`，宽度配置不用于滑杆或枚举。数值单位用 `x-editor.unit:"px"`，参数仍存数字，如 `32`。显式空单位 `""` 可关闭从标题推断单位的兼容行为。见[数值示例](examples/v2-open-number-field.json)。 |
| 固定、动态单选 | 固定值用 enum 或 choices；动态用 `control:"select",options:"来源名"`。`getProducts` 保存商品 routeName，`getCollections` 保存专辑 ID，`getCollectionRoutes` 保存专辑 routeName，`getArticles/getBlogs` 保存各自 slug，`getMenuNavigations/getEmailTemplates` 保存对应 ID 字符串。商品专用控件可用 `product-picker`。 |
| 跳转目标选择（试稿） | 在 `control:"link"` 的对象字段声明候选来源或自定义列表。商家点开工作台弹窗选择具体资源，字段回显名称并保存 `label`、`href` 和可选的 `targetId`。 [声明与操作示例](#link-target-picker) |
| 重复条目 | `type:"array"`，`items` 声明字符串或带 properties 的对象，确保每项字段和默认值落到相同层级。 |
| 优惠活动 | `type:"string",x-editor:{control:"select",options:"getDiscountActivities",allowCustom:false}` 保存活动ID字符串；多选用对象数组包裹。只列当前店铺有效公开活动，商城读取和自动匹配见[优惠活动指南](discount-activities-guide.md)。 |
| 宿主吸顶 | 在 `paramsSchema["x-editor"].sticky` 声明 `{enabledField,offsetField}`，分别指向布尔开关与整数偏移（px），参考[吸顶 JSON](examples/v2-open-host-sticky-bar.json)。使用宿主吸顶时不再并行添加滚动定位。 |

新原生组件需要局部更新时，保留支持该能力的内部 `data-shopcc-live-params` 和显式同步回调。回调接受新参数，采用当前值绑定界面；异步接管必须在回调返回前建立加载状态和取消保护。字段、分组、表单操作提示使用简明中文，店铺菜单字段统一叫「商店菜单」，保留店铺自定义选项原文。

颜色的 `defaultParams` 存字符串，例如 `"#3046eb"`，由代码读出并应用到对应样式。面板宽度及单位只改变编辑器显示。Schema 校验通过后仍要在目标工作台确认控件实际显示及改值效果。

声明 `x-product-config` 的组件使用专属商品面板。该面板的颜色和滑杆当前读取字段的 `format`，例如 `"format":"color"` 和 `"format":"range"`。需要同时在普通表单预览时，声明相同用途的 `x-editor.control`。见[单商品配置完整示例](examples/v2-open-product-config.json)。

## 在工作台核对字段与商城效果

自定义代码和组件库导入应为同一字段提供相同的中文标题、字段键、数据类型和默认值。普通表单按 Schema 生成。商店导航选择字段统一命名为「商店菜单」。要选图片或跳转目标，请使用本指南上表的媒体或链接控件。把字段声明为普通字符串只会得到文本框。

区分商城布局与右栏控件布局。组件可以声明「图片高度」「内容宽度」「排列方向」等业务参数，在商城组件内根据参数应用尺寸或横排、竖排。右栏开关轨道由工作台统一绘制，作者只需声明布尔字段。普通数值输入框支持上文的 `x-editor.inputWidth` 档位；开关没有公开的任意高度、宽度或旋转参数。

社交图标选择器请让每个选项有稳定的 `value`、可读的 `label` 和编辑器能加载的 `image`。商城根据同一个 `value` 显示相应图形。若商城用空心图标，选项缩略图也应使用同一图形；商城域名能显示的相对图片路径，还需在编辑器域名验证。社交链接数组可用 `x-editor.itemTitleField: "icon"` 从选项显示名称。固定平台名可从选择值派生，无需再给商家显示独立名称输入框；纯图标链接仍应提供可访问名称。默认页脚没有选择商店菜单时隐藏导航区的操作提示。

新组件请填写数字 sdkMajor 2，并在 minimumSdkVersion 和 paramsSchema.x-editor.sdkVersion 中都填写 2.26.0。自定义代码可读取两处版本一致的已登记旧版 JSON，保留声明和组件代码，商城仍统一使用当前 SDK。旧组件须核对实际调用是否受当前 SDK 支持。组件库画布使用演示数据，脚本报错时显示原因。完成导入后，请在实际店铺的目标页面验证数据与交互。
组件库可直接检查并预览两处声明一致的已登记旧版 SDK 文件。两处已登记版本不一致时会提示确认。预检和保存使用 2.26.0 声明，并完整校验组件代码和配置。若演示画布空白、图片未加载或脚本报错，预览顶部会显示原因，仍可确认保存。导入成功后显示保存结果。内置演示图可以在隔离画布中显示，组件引用的外部媒体仍需在店铺页面验证。

### 沙盒预览与模板组件

内容管理员可在自己的沙盒装修中浏览可用的模板组件目录。商家使用模板后，「模板组件」只显示该模板实际授权的组件版本。模板引用的公共默认组件继续按原分类显示。

沙盒装修预览通过工作台授权读取本店基础信息、商品、货币、专辑、评价、菜单、文章、博客、标签、套餐和 SEO，以及公开的国家和地区字典。组件继续使用相应的 [SDK 公开方法](storefront-v2-sdk-api-reference.md)。涉及装修的数据按当前装修读取，配送方式和商品配置继续通过各自的工作台读取通道提供。
