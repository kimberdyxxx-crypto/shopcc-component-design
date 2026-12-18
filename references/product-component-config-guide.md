# 商品组件配置 SDK

## 从哪里开始

这项能力用于保存“这个装修中，这个商品使用这套组件时的展示配置”。它不是修改商品名称、规格、价格或库存的接口，也不是往商品原始 attr 中塞一段任意数据。底层是独立配置表，逻辑上归属商品，并额外按装修和作者格式隔离。

对普通组件作者，最短接入路径是：

1. 使用 SDK2.26.0，在组件 JSON 中声明 `minimumSdkVersion: "2.26.0"`。
2. 在 `paramsSchema` 声明 `x-product-config`，列出允许逐商品设置的字段；在 `defaultParams` 提供这些字段的默认值。
3. 初始化时调用 `context.sdk.product.componentConfig.resolve`，用返回的 `values` 渲染组件。
4. 商家在工作台中打开“按商品单独配置”，选择商品，再编辑字段。工作台负责预览和自动保存，组件作者无需另写保存按钮或自动保存定时器。
5. 发布装修后，正式商品页面才使用该装修已发布的商品配置。

可直接导入并体验的完整文件：[v2-open-product-config.json](examples/v2-open-product-config.json)。它包含 HTML、CSS、JS、默认参数和 Schema；下面的代码片段用于解释各部分，不能把片段当作完整组件 JSON 导入。

## 商家如何操作

1. 打开要修改的装修，进入商品详情页面并选中支持该能力的组件。
2. 关闭“按商品单独配置”时，下方就是普通组件的统一配置，适用于所有商品。先把统一配置设为期望的兜底效果。
3. 打开开关后，在“选择商品”的同一个框里搜索商品名称、routeName 或 ID，再点选商品 A。这里只选择编辑目标，不会把正式页面固定成商品 A。
4. 修改下方字段，中间预览立即按编辑值更新；停止输入650ms后，工作台把 A 的覆盖值保存为草稿。无需点击单独保存按钮，但要留意保存失败提示。
5. 选择商品 B，编辑 B 的字段。A、B 的保存目标分别固定，切换选择不会把 A 的在途请求写到 B。未修改的字段沿用统一配置。
6. 未配置的商品 C、D 直接使用统一配置；组件实例也没设置的字段再使用组件默认值。
7. “恢复统一”只移除当前商品的某一字段覆盖；“恢复默认”移除当前商品在此格式下的整份覆盖。两者都不清空其他商品的配置。
8. 切回统一模式时，已有 A、B 记录保留但暂不应用；再次开启单商品模式可以继续使用。最后发布装修，使访客看到修改。

预览更新、草稿保存、正式发布是三个不同阶段。保存失败时，输入与预览保留，不代表数据库已保存；发布前工作台会等待待存配置成功，失败不会当作发布成功。

## 配置归属与兜底

店铺 + 装修 + 商品 + configKey + schemaVersion 唯一定位一份商品配置。店铺、装修由宿主绑定，作者只传 productId 或 routeName（二选一）；配置标记区分大小写，建议使用作者命名空间。values 是字段名到值的 JSON 对象。组件名称和 r 版本不用于判断格式兼容；结构不兼容时提高 schemaVersion 或换 configKey。旧记录保留，不自动迁移。

读取顺序：兼容的商品专属 values → 当前实例统一配置 → 组件默认值。defaults 应传入已由宿主合并 defaultParams 的 context.params。覆盖按顶层字段整体替换，0、false、空字符串和空数组仍是明确值；删除字段表示恢复继承。不同装修互不覆盖，同一装修内同商品同格式默认共享记录，确需独立的数据请使用不同 configKey。

例如组件默认 `message="欢迎选购"`、`backgroundColor="#ffffff"`；装修 A 的统一配置把 message 改为“新品上架”。商品 A 单独设置 `{ "message": "A款护理说明" }` 后，它显示“A款护理说明”，背景仍继承统一配置；商品 B 没记录，显示“新品上架”。同一个商品 A 在装修 B 中没有记录时，使用装修 B 自己的统一配置，不能读取装修 A 的文字。

| 场景 | 是否共用商品配置 |
| --- | --- |
| 同店、不同装修 A/B，同一个商品和 configKey | 不共用，各有一份 |
| 同一装修、不同商品 | 不共用 |
| 同一装修与商品、不同作者 configKey | 不共用，互不覆盖 |
| 同一装修与商品、相同 configKey、不同 schemaVersion | 不共用，旧值不自动迁移 |
| 同一装修与商品、相同 configKey 和 schemaVersion 的两个组件实例 | 共用该份商品覆盖；实例统一参数仍各自独立 |

组件 r1 升 r2 不必自动更换 schemaVersion：兼容字段沿用同一格式；改变字段含义、字段类型或数组结构等不兼容修改才升级格式。不要用随机数或每次渲染生成的字符串作为 configKey，否则下次无法找到已保存数据。更换模板/组件后，只要标记和格式不匹配就回退该组件的统一配置；不会拿其他作者的值强行套用。

## Schema 声明

```json
{
  "type": "object",
  "x-product-config": {
    "configKey": "author.product-detail",
    "schemaVersion": 1,
    "fields": ["message", "backgroundColor"]
  },
  "properties": {
    "message": {"type":"string","title":"商品说明","default":"欢迎选购"},
    "backgroundColor": {"type":"string","title":"背景颜色","format":"color","default":"#ffffff"}
  }
}
```

fields 引用本组件已有 properties，不包含宿主控制字段。右侧自动增加“按商品单独配置”开关：关闭时编辑实例统一参数；开启时显示一个可直接输入搜索的“选择商品”框，再显示该商品的配置。mode 保存为实例参数 productConfigMode（uniform / per-product），不写入商品 values。商品选择只改变编辑器示例路径，不把固定商品 routeName 写入正式组件，避免所有商品页都显示所选样例。

默认商品详情的星级用数值字段声明 `"format":"range","minimum":0,"maximum":5,"multipleOf":0.5`。当前专属商品面板通过 `format:"range"` 生成滑杆，通过 `format:"color"` 生成颜色控件。若同一字段也要在通用表单中生成相应控件，可同时声明同类型的 `x-editor.control`。组件库导入预检可检查文件，选商品、改专属参数及再切换商品后的值需在装修工作台验收。

注意以下对应关系：

- JSON 的 `paramsSchema["x-product-config"].configKey/schemaVersion` 必须与 JS 调用中的值完全相同，包括大小写。
- `fields` 只列真正允许单商品覆盖的业务展示字段，不放 `productConfigMode`、商品选择值、shopId 或 decorationId。
- 在 `defaultParams` 设置 `productConfigMode: "uniform"` 作为初始模式；开关由宿主管理，无需再给它声明一个重复的普通表单字段。
- `configKey` 长1–96字符，首字符为ASCII字母或数字，后续仅字母、数字、点、下划线、连字符。`schemaVersion` 为1–100000的整数（服务端上限）。
- 使用当前访问商品的 routeName 读取配置。普通页面没有商品路径时，应先显示选择提示或默认内容，不要把空 routeName、数字 ID 或示例商品硬塞进公开访问链接。

当前专属表单支持文字、颜色、范围数值、布尔、枚举和对象数组卡片。数组 items 的 x-editor.itemTitle 声明卡片标题字段；子字段 x-editor.showWhen={field,equals} 控制显示，hiddenHint 提供隐藏时说明。数组整体保存，不按下标混入默认数组。复杂嵌套对象/任意自定义控件不在本次宿主支持范围，作者应先核对实际解析能力。

参见 [可导入示例](examples/v2-open-product-config.json)。使用新增能力时 minimumSdkVersion 必须为 2.26.0，原 HTML 与 JSON 自动识别保持不变。

## SDK 方法

```js
const config = context.sdk.product.componentConfig;
const identity = {
  routeName: context.sdk.navigation.segment('/products'),
  configKey: 'author.product-detail',
  schemaVersion: 1
};
const result = await config.resolve({
  ...identity,
  mode: context.params.productConfigMode || 'uniform',
  defaults: context.params
}, {signal: context.signal});
// 用 result.values 渲染，不修改实际商品、SKU、价格、库存或评价。
if (context.signal.aborted) return;
const box = context.root.querySelector('[data-message]');
if (box) {
  box.textContent = String(result.values.message ?? '');
  box.style.backgroundColor = String(result.values.backgroundColor ?? '#ffffff');
}
// source: product / default
// status: applied / uniform / missing / incompatible / unavailable

```

上面的代码只读取并渲染，不会保存。`mode` 应明确传入 `uniform` 或 `per-product`；不要靠省略 mode 表达统一模式。`resolve` 返回的状态如下：

| status | 显示内容 |
| --- | --- |
| uniform | 统一模式，直接使用 defaults，不读取商品覆盖 |
| applied | 已找到同格式记录，顶层合并覆盖值后返回 |
| missing | 没有对应记录，使用 defaults |
| incompatible | 返回记录格式不兼容，使用 defaults |
| unavailable | 读取失败，使用 defaults；不把失败写回空配置 |

不同 schemaVersion 通常在查询时就匹配不到记录，返回 missing；incompatible 是 SDK 对返回记录的额外兜底，不表示会自动迁移其他版本。请求因 `context.signal` 取消时会抛出，不继续渲染旧组件。`source` 为 product 或 default，应用商品配置时还返回 recordVersion；它不是组件 revision。

## 作者自行编写配置编辑界面时

使用上述标准 Schema 表单不需要写以下保存代码。只有作者另做自己的编辑交互时，才由用户操作触发 SDK 写入；不要在展示组件初始化、每次 render 或访客打开页面时自动保存。

写入应在真实商家装修编辑会话内进行。正式访客页面负责读取已发布结果，不把它设计成配置管理入口。这只涉及商品配置编辑，不改变购物车和购买逻辑。

### 修改部分字段时，先保留已有原始覆盖

```js
const api = context.sdk.product.componentConfig;
// 点击保存时捕获本次目标，异步结束前切换商品也不改变它。
const target = {
  productId: selectedProductId, // 字符串；此处不用 routeName，两者不能同时传
  configKey: 'author.product-detail',
  schemaVersion: 1
};
const record = await api.get(target, {signal: context.signal});
// get返回原始覆盖；resolve返回已经混入统一值的显示结果，不能拿后者全量存回。
const values = {...(record?.values || {}), message: editedMessage};
const saved = await api.save({
  ...target,
  values,
  expectedVersion: record?.version || 0
}, {signal: context.signal});
// saved: {schemaVersion, values, version}；连续保存必须采用最新version。
```

`save` 整份替换 values，不是字段 PATCH。若原值是 `{message:"A", backgroundColor:"#eeeeee"}`，只保存 `{message:"B"}` 会移除背景覆盖，使背景恢复统一配置。因此修改单字段时先合并 `get` 返回的原始 values。不要把完整 `context.params` 或 `resolve().values` 存回，否则未编辑字段也会被固化，后续统一配置变化就无法继承。

values 必须是 JSON 对象，序列化UTF-8后最多256KiB；不得放函数、DOM、循环引用或大图base64。数组和对象字段都是整个字段替换，不按数组下标或对象内部属性自动深合并。

### 恢复单字段与整份恢复

```js
const record = await api.get(target, {signal: context.signal});
if (record) {
  const values = {...record.values};
  delete values.backgroundColor; // 删除key才是继承；空字符串是明确覆盖
  await api.save({...target, values, expectedVersion: record.version},
    {signal: context.signal});
}
// 整份恢复是另一个用户操作，不要紧接着上面的保存自动执行：
// 先重新get拿最新version，再api.remove({...target, expectedVersion: record.version})。
```

`remove` 只删除该装修、该商品、该 configKey/schemaVersion 的覆盖；不会删除商品，不会清理其他作者或其他装修的数据。删除后再次创建应重新 get，以不存在记录的 expectedVersion=0 开始，不沿用删除前版本。

### 自动保存与冲突

自建编辑界面需要按“当前装修 + 商品 + configKey + schemaVersion”分别串行排队，并在排队时捕获目标与值快照。不要让同一份记录并行写入，也不要在响应回来后读取此时已切换的 selectedProductId 决定保存目标。写入期间继续输入，保留新输入，使用返回的新 version 提交后续值。

并发窗口产生版本冲突时，保留用户输入，重新读取并让编辑者比较合并；不要拿 expectedVersion=0 反复重试或无限覆盖。读取失败不能当作记录不存在后创建空对象。外部SDK直接保存成功会刷新当前预览；自动生成的右侧表单还支持保存前内存即时预览。自建表单若只有save调用，不能承诺其未提交输入也会被宿主自动预览。

save 整份替换 values。remove 删除整份覆盖，之后使用统一配置；切回统一模式只停止应用，仍保留商品专属记录。普通展示组件初始化只读，不自行保存。读取失败时 resolve 返回默认显示与 unavailable，不将失败当成空记录写回；get/save/remove 的失败直接抛出，编辑端保留输入并提示。

右侧输入立即走既有参数更新链路预览，不等待650ms防抖或保存响应；650ms停止输入后自动保存，按商品及格式独立排队；切换商品不改变已捕获请求的目标。在途继续输入会用返回的新version再次提交。整套保存、发布前先排空待存配置；失败保留输入并阻止误报成功。恢复默认会等待当前请求后删除覆盖。

## 草稿、发布、历史与复制

发布装修时一并记录当前商品覆盖。正式网页只读当前访问装修的发布快照，不读草稿；历史预览使用被选中的历史快照，不误用当前草稿。整套撤回同步恢复商品配置；切换上一套发布时保留尚未发布的独立草稿，无独立草稿时恢复对应可编辑记录。历史中已删除的商品不阻断装修恢复。

同店复制装修会复制有效商品覆盖为新装修草稿，版本从1开始；不复制原发布状态。跨店模板不搬运源店商品ID或配置。无配置的商品、未知作者标记、不兼容格式均显示统一配置与默认值。

组件通过 `sdk.product.componentConfig` 读取或接收覆盖。编辑只在具备相应权限的店铺装修会话中使用 SDK 提供的保存和移除能力，作用域由宿主管理。模板作者编辑统一参数。

## 预览与保存

按商品配置用当前商品的有效值，编辑先更新预览，保存和发布独立处理。注册同步 `onParamsChange`，用最新合并值原位渲染。更换商品时读取对应覆盖，自建表单由作者负责保存前的本地预览。

## 外部作者交付前自查

- 导入文件的minimumSdkVersion为2.26.0；Schema标记与JS标记一致；每个fields字段在properties/defaultParams有对应定义。
- 统一模式编辑后全部商品生效；单商品模式只改A，A改变而B仍继承统一值。
- 再给B配置，重新选择A后仍读到A的值；重新进入真实工作台后能读取已保存草稿。
- 把A某字段恢复统一，再改统一值，A该字段应继续跟随；0、false、空文字、空数组必须保持明确覆盖。
- 同商品在另一装修中没有配置时使用另一装修的默认/统一值；不同作者标记与格式版本不串数据。
- 保存成功后正式网页仍保持旧发布，发布装修后才显示新值；历史预览仍显示对应历史配置。
- 读取失败时显示默认而不写空值；保存失败或冲突保留输入；初始化只读，不自动写配置。

常见排查：没有单商品开关先核对x-product-config及fields；显示一直是统一值先核对模式、商品routeName、标记大小写和格式版本；配置后正式网页未变化先核对保存状态与装修是否发布；新模板不继承旧配置先核对是否本来就是不同装修/作者标记/格式，这属于正常隔离。

## 商品详情的右侧配置

商品专属配置中的顶层布尔字段使用 `type: "boolean"`，例如 `"showEntries": {"type":"boolean","title":"显示商品条目","default":true}`。将字段键列入 `x-product-config.fields` 并在 `defaultParams` 写入同类型值。工作台将标题置左、开关置右；关闭的 `false` 仍是有效的商品覆盖值，点击「恢复统一」才恢复继承。

星级使用已有的数值范围声明及 `format: "range"`，同时设置最小值、最大值和步长。滑杆和加减按钮读写同一数值，宿主负责给按钮留足宽度。商品专属字段使用本指南所列的专用解析规则。需要通用媒体库或跳转链接选择器时，放在普通组件配置区；在商品专属字段中添加同名声明不能自动启用通用选择弹窗。
