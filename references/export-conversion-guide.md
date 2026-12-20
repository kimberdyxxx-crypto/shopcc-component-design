# 将现有设计转换为 ShopCC V2 组件

适用于现有 HTML、设计稿和框架组件。先确定原稿、目标页面、交互与素材范围。输出结构遵循[组件 Schema](component.schema.json)。可操作试稿按[试稿指南](trial-preview-guide.md)交付。

## 在组件库导入并生成可编辑配置

在「组件库 → 导入自定义组件」拖入或选择一个 UTF-8 `.json` 文件（最多 1 MiB），也可以直接粘贴完整 JSON，再点击「检查并预览」。文件读取仅填入编辑区，不会自动保存到个人库或插入页面。预检通过后展示隔离预览及「组件参数」；可修改参数，再选择「保存到我的组件」或在支持的工作台中「保存并添加」。导入失败时保留原输入供修正。

可编辑配置来自 `paramsSchema.properties`，初值写进 `defaultParams`，字段标题使用 Schema 的中文 `title`。字段名和类型应与代码实际读取的参数一致。可以直接下载并导入[完整色卡 JSON](examples/v2-open-color-card.json)，也可参考[图文卡片 JSON](examples/v2-open-feature-grid.json)及[常用控件声明](component-editor.md#editor-controls)。

组件代码通过 `context.params` 读取这些值。导入预览中修改参数后，使用修改后的参数重新渲染隔离画布；保存时将当前参数写入该组件的 `defaultParams`，保留其 Schema 和 HTML／CSS／JS。添加到页面后，工作台继续按该 Schema 生成右侧配置。

标准单组件文件使用 `format: "shopcc-v2-component"`、`formatVersion: 1`、`sdkMajor: 2` 和合法的 `componentKey`（小写英文字母开头，使用小写英文字母、数字和单个连字符，最多 96 字符）。`htmlCode`、`cssCode`、`jsCode` 是字符串，`paramsSchema` 和 `defaultParams` 是对象。普通导入省略数据库身份、`revision` 和 `contentHash`。作者交付时把 `minimumSdkVersion` 与 `paramsSchema["x-editor"].sdkVersion` 都写成 `2.26.0`。组件库入口有旧版 SDK 声明归一化，右侧自定义代码直接导入会校验版本，两条入口请用同一份规范文件验收。

工作台已有的「商品详情（默认）」可从默认组件直接添加。作者参考或改写默认组件时使用符合上述契约的标准单组件 JSON。带 `revision`、`contentHash` 的历史安装快照可能缺少标准文件头，应先按旧组件升级流程转换为独立组件文件，再用两条入口验收。需要保留「按商品单独配置」时，按[单商品配置指南](product-component-config-guide.md)保留 `x-product-config`、模式值和字段声明，并核对 JS 是否读取当前商品的合并值。

普通组件导入可使用 `.card` 等本地 CSS 选择器或 `__ROOT__ .card`。平台会补齐当前组件的根选择器；公开发布更换 Key 时同步调整根选择器。媒体条件和动画帧照常处理，外部样式导入仍不支持。冻结文件须使用原有作用域和摘要。

## 在当前页面使用「自定义代码」

添加「自定义代码」区块，在右侧粘贴文件里的原始内容，省略 Markdown 的三个反引号和语言名。

- **标准组件 JSON**直接粘贴同一份文件，或点「导入 JSON」选取 UTF-8 `.json` 文件（最多 5 MiB）。需要同时上传组件库时，文件控制在 1 MiB 内。右侧从顶层 `paramsSchema` 和 `defaultParams` 生成配置，`htmlCode` 内的 `shopcc:config` 或 `data-edit` 不会给标准 JSON 增加字段。
- **HTML**直接粘贴到代码框。用一条 `<!-- shopcc:config { ... } -->` 声明 Schema，用 `data-config-text`、`data-config-src` 或 `data-config-href` 绑定已声明字段。也可用 `data-edit` 自动识别，普通纯文本叶子元素读取文本，`img` 读取 `src`，`a` 读取 `href`。`data-label` 写中文控件名。自动识别的字段键以英文字母开头，可继续用英文字母、数字、下划线或连字符，避开 `__proto__`、`prototype` 和 `constructor`。同名自动字段应保持同类，显式 Schema 优先。

把以下 HTML 原样粘贴到右侧代码框即可看到「标题」和「说明」。修改任一字段后，预览中的对应文字会更新。

```html
<!-- shopcc:config {"type":"object","properties":{"heading":{"type":"string","title":"标题","default":"New arrivals"}}} -->
<section class="arrival-card">
  <h2 data-config-text="heading">New arrivals</h2>
  <p data-edit="caption" data-label="说明">Explore the latest collection.</p>
</section>
```

HTML 中可用内嵌 `<style>` 和普通 `<script>`。媒体查询写在 CSS 的 `@media` 中，交互使用 `addEventListener`。外部脚本、外部样式表和模块脚本不适合作为此入口的输入。需要复用时，按标准 JSON 组织 HTML、CSS、JS 和 Schema，再走组件库入口。

## 识别异常怎么查

| 现象 | 检查位置 |
|---|---|
| 组件库提示格式错误 | 上传裸 JSON，确认顶层为单个对象。核对版本、文件大小和标准字段。 |
| 预览有内容，右侧显示「暂无配置」 | 确认走的是 JSON 还是 HTML 路径。JSON 核对顶层 `paramsSchema.properties`，HTML 核对 `shopcc:config` 或可识别的 `data-edit`。 |
| 颜色显示成普通输入框 | 字段声明用 `"type":"string"` 和 `"x-editor":{"control":"color"}`。只填色值或字段名无法选用颜色控件。 |
| 配置能改，画面没变化 | 核对声明与 DOM 绑定名称是否一致，或让 JS 读取 `context.params` 并正确处理新的参数。 |
| 公共 Schema 校验通过，工作台表现仍异常 | 用同一份文件在目标入口检查配置标题、初值、改值和 iframe 交互。公开校验只覆盖文件契约。 |

<a id="upgrade-legacy-component-json"></a>

## 将旧版 V2 组件 JSON 升级到 2.26.0

此流程用于把旧文件交付给当前工作台重新导入。已在目标店铺正常运行的组件可保留原页面引用。开展兼容检查时可在目标页面的预览中核对现有版本。

1. **保留原始文件和配置。** 从原文件复制出单组件候选 JSON。升级同一组件时保留 `componentKey`、现有参数名和类型、枚举值、默认值、插槽名及其业务位置。核对旧店铺已经保存的参数和显式清空值。若原文件是冻结发布产物，保留其原字节、版本和摘要，候选文件按[公开组件 Schema](component.schema.json)整理，批准后再由发布流程分配版本并重新生成冻结产物。
2. **逐项核对代码契约。** 对照 [SDK 2.26.0 公开方法速查](storefront-v2-sdk-api-reference.md)及对应业务指南，检查每个调用的参数、成功返回字段、错误与取消行为、事件和预览权限。将旧通用调用或直接网络请求替换为宿主注入的 `context.sdk` 公开领域方法。缺少公开等价方法时，记录受影响功能并向项目方确认。站内跳转通过 SDK 导航，商品和专辑链接继续使用 `routeName`，文章和博客使用 `slug`。
3. **补齐当前文件声明。** 标准 V2 文件使用 `format: "shopcc-v2-component"`、`formatVersion: 1` 和 `sdkMajor: 2`。将 `minimumSdkVersion` 与 `paramsSchema["x-editor"].sdkVersion` 同时设为 `2.26.0`。按实际布局填写 `paramsSchema["x-editor"].loadingBox` 的 desktop、tablet、mobile，核对分类、右侧控件和实际读取字段。升级前的组件数据继续按原有含义读取。
4. **用同一份最终文件验收。** 运行 [Admin2 Schema 校验](component-basics.md#admin2-syntax-check)，匹配文件摘要。用原有配置和默认配置分别验证模拟宿主中的初始化、参数修改、空态／失败、迟到响应及对应业务动作。有权限时在目标工作台草稿里导入并核对参数、插槽和 iframe 交互，再按[三项验收规则](component-basics.md#delivery-validation)回报。真实工作台缺少权限时填「未执行」，发布状态按实际结果记录。

## 建立映射

逐项对应原稿的版面、样式、图片、图标、字体、配置字段和交互。能获取源代码时，检查原组件引用的主题变量、全局样式、字体和断点。只有截图时，根据可见效果重建，并标明未提供的素材和无法确认的交互。

以第三方截图或网页的局部作为参考时，先标出目标区块边界与内容层级，再编写原创实现。用店铺授权的素材，把商家需要改动的标题、图片、链接和数据来源声明为可编辑参数。网页静态结构提供内容顺序，移动端样式与交互需结合截图、用户要求和实际预览核对。

| 原稿类型 | 转换要求 |
| --- | --- |
| 原生 HTML、CSS、JS | 保留结构和交互，将三段代码放入组件 JSON 的对应字段，CSS 与 DOM 操作限定当前实例。 |
| Vue、React 或组件库 | 把模板、状态和事件转成宿主原生组件契约。检查依赖组件、图标、样式、计算属性与响应式逻辑是否已等价实现。 |
| 图片与字体 | 保留原素材或使用经确认的替代。参考站图片能直链复用的直接复用，否则按[图片素材获取顺序](component-basics.md#image-sourcing)取公开图库可商用素材或生图兜底。核对可访问性、授权、回退字体、裁切和响应式尺寸。 |
| 图标、SVG、涂鸦和贴纸 | 保留实际形状、颜色、大小、层级和位置。内联 SVG 核对 viewBox、渐变、遮罩、滤镜和引用，ID 在多实例间保持唯一。禁止脚本和内联事件。 |

## 移植参数和行为

- 补齐实际使用的主题变量、布局和断点。验证主题切换后文字、边框、底色及 SVG 随配置生效。
- 将确实可编辑的字段声明到 Schema，保持字段类型、默认值和 `context.params` 的读取路径一致。初次挂载与编辑后复用同一套渲染规则，检查是否仍读取初始化时捕获的旧值。
- 手填链接与商店菜单按需求保留。商店菜单读取实际配置，链接走宿主导航。菜单目标缺失时保留非点击标题。见[导航指南](component-navigation.md)和[页脚示例](examples/v2-open-menu-footer.json)。
- 真实业务使用对应[公开指南](llms.txt)的 SDK 方法。事件绑定写入 `jsCode`，清理依赖当前实例生命周期。运行失败时保留原错误及堆栈供定位。

## 对照验收

用相同素材和数据在桌面、平板、手机对照原稿与目标组件，核对布局、字体、图标、图片裁切、键盘操作、弹层、动画和已启用的业务流程。检查改变参数后实际效果、多实例不冲突、异步失败和重试。参考[社交图标](examples/v2-open-social-links.json)、[手绘页脚](examples/v2-open-doodle-footer.json)和[内联 SVG](examples/v2-open-author-svg-trust.json)示例。最终文件按[通用交付检查](component-basics.md#delivery-validation)校验，记录已验证的差异和缺失的依赖。
