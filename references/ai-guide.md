# ShopCC V2 组件生成与导入指南

按任务生成组件时，从 [llms.txt](llms.txt) 进入，先做分类并阅读对应指南。本文供跨主题排查和查找完整示例。

新制组件的图片图框、宽度档位和展示 URL 统一按[图片展示规格](component-basics.md#image-width-contract)处理。

## 外发包入口与核对范围（2026-12-05）

先读本指南，再按任务读 API 参考及独立业务指南；文章/博客作者必读[内容路由与返回结构](#content-routes-contract)，商城组件作者必读[当前单SDK契约](#mixed-sdk-contract)。本包是当前仓库契约快照，不是部署包。源码、冻结生成物、SQL 安装、目标环境部署与店铺发布必须分别核对；历史交付记录不能作为当前安装清单。

- `component.schema.json` 校验导入结构；`examples/` 是完整 JSON 示例，不代表默认安装或生产能力全部可用。
- `sdk/<确切版本>/shopcc-sdk-v2.d.ts` 是按版本原样复制的声明，配套 `sdk/releases.json` 保留来源、哈希、限制和登记状态。只引用自己声明版本的一份全局类型；顶层 `shopcc-sdk-v2.ts` 是当前声明快照，不能充当旧版类型。历史版本确实缺声明时不补造。
- `api-controllers.ts` 与全量 API 参考是接口注册表，含管理和服务端接口；并非公开组件都能调用，也不是所有响应都有完整 DTO。未写明的字段先核对实际 Controller，不能借 TypeScript 泛型虚构能力。
- 源码目录不维护 `kit-manifest.json`，不能作为对外包直接交付。脚本在 `frontend-v2/.build/external-ai-component-kit-web/` 生成最终公开文件后，按实际字节生成唯一清单；该清单只适用于同次生成目录，不能核对源码目录或其他版本。项目方运行 `python frontend-v2/scripts/package-external-ai-kit.py --check` 逐文件比对生成内容，同时核对清单、大小和 SHA-256。部署该目录的完整内容，保留目录结构，并将 `llms.txt` 的 HTTPS 地址交给 LLM。Java 来源路径供项目方在仓库中查阅。

### 仍需防止的生成风险

1. **路由与接口混淆**：公开文章路径、页面模板、HTTP API 是三种地址；按下表使用，不用 API 地址当跳转链接。组件分类不会自动建立页面。
2. **错误被当成空数据**：HTTP 200 也可能业务失败；SDK 抛错时显示可重试错误，不渲染成“没有文章”。列表空数组和详情不存在分别处理。
3. **异步旧结果覆盖新参数**：切页、切换绑定或连续翻页时使用请求序号/取消信号；只有当前请求且组件未销毁才能写 DOM。`context.signal` 负责生命周期取消，不自动替你淘汰同一实例的旧请求。
4. **内容安全与空值**：标题/作者/摘要用 `textContent`；正文是富文本，不能盲目插入任意未审查 HTML，也不能把正文当 JS 执行。按宿主实际净化/CSP 约束验收，不自行假设 SDK 已做 HTML 净化。封面缺失不请求字符串 `null`，破图可恢复，不伪造作者/发布时间。
5. **预览被当成生产**：模板演示数据不证明真实接口字段、租户权限和部署状态；完整工作台与正式网页分别验收。保持独立 iframe，不读取父页面 DOM/令牌，不为消除 403 放宽读取范围。
6. **附件通过被当成运行通过**：Schema、类型检查和包哈希只验证各自范围。还需验证实际数据、空/失败/取消、重复实例、参数更新、清理和同页多组件交互；本次资料更新没有修改或补齐这些运行能力。

<a id="mixed-sdk-contract"></a>
### 当前单SDK运行契约（2026-12-05）

商城、结账、临时域名及商城预览统一加载SDK 2.26.0，每个文档只创建一个页面SDK实例，所有组件共享context.sdk、事件和状态。context.componentTools()由同一SDK提供。组件不得自行createSdk或销毁页面SDK。

多版本动态加载、全局对象临时切换、跨SDK购物车/币种/登录转发和旧方法包装已经退出当前运行链路。历史SDK和协调层文件仅作归档，不代表当前支持混合加载。组件JSON的minimumSdkVersion及x-editor.sdkVersion均填写2.26.0。

加购成功后使用sdk.cart.open()即可通知同页页头。装修预览使用单SDK原生会话内存购物车，保持cart.preview、普通/赠品、勾选、事件通知和销毁取消语义；仍不操作真实购物车接口。独立页面/iframe各自隔离，工作台脚本另行管理。结账优惠只在此SDK内存中共享必要试算输入，后加载组件直接读取当前状态。

<a id="content-routes-contract"></a>
## 文章、博客：路由与数据契约（2026-12-05 源码核对）

### 公开路径、模板与 API

| 内容 | 访客链接 | 装修动态模板 | 读取接口（SDK 内部经 /api） |
|---|---|---|---|
| 文章详情 | `/article/{slug}`，单数 article | `/article/{}` | `GET /article/detail?slug=...` |
| 博客详情 | `/blog/{slug}`，单数 blog | `/blog/{}` | `GET /blog/detail?slug=...` |
| 文章列表 | 不凭接口名推断 `/articles` 已建页；使用当前装修实际配置的列表页面 | 普通页面路由 | `POST /article/page` |
| 博客列表 | 不凭接口名推断 `/blogs` 已建页；使用当前装修实际配置的列表页面 | 普通页面路由 | `POST /blog/page` |

当前 `decoration-defaults.json` 创建 `/article/{}` 与 `/blog/{}` 详情模板，没有创建 `/articles` 或 `/blogs` 列表页。项目方可另行配置列表页面；API 存在不等于已有同名公开页面。

`{}` 是后台模板标记，不能作为访客链接发送；不要猜 `/articles/{slug}`、`/blogs/{slug}` 或 `/pages/{slug}`。菜单已有 `resolvedLink` 时优先沿用。文章/博客 slug 与数据库 ID 是不同字段；拼详情链接时仅编码单个 slug：`'/article/' + encodeURIComponent(item.slug)` 或 `'/blog/' + encodeURIComponent(item.slug)`，不能用 ID 回退。slug 缺失就禁用该详情跳转并说明数据问题。

动态详情组件从 `sdk.navigation.segment('/article')` 或 `sdk.navigation.segment('/blog')` 读取当前 slug；该方法已解码并检查单段路径，不传 `true`（那是数字 ID 校验），不要再解码一次。模板预览的占位路径并非真实 slug；在实际宿主/绑定的示例地址中验收，不靠截取最后一个任意 URL 片段读取数据。

店铺发布了自定义详情地址时，`sdk.navigation.segment` 仍使用该详情页原有路由前缀取回同一对象的标识。例如专辑地址改为 `/albums/summer` 后，组件继续调用 `sdk.navigation.segment('/collections')`，返回 `summer`。外部组件统一通过 SDK 读取，避免直接解析浏览器地址的路径前缀。

### SDK 调用与参数分区

```typescript
const sdk = context.sdk;
// Controller 封装显式区分 query 与 body；不要嵌套 body.req。
const article = await sdk.controllers.ArticleController.detail({
  query: { slug: sdk.navigation.segment('/article') }
}, { signal: context.signal });
const blog = await sdk.controllers.BlogController.detail({
  query: { slug: 'launch-notes' }
}, { signal: context.signal });
const blogs = await sdk.controllers.BlogController.page({
  body: { page: 1, size: 10 }
}, { signal: context.signal });
const titles = await sdk.controllers.BlogController.titles({}, { signal: context.signal });
// 上述是独立调用示意，不要在文章页无条件请求另外三项。
```

领域便捷写法分别是 `sdk.article.detail({slug})`、`sdk.blog.detail({slug})`、`sdk.article.page({page:1,size:10})`、`sdk.blog.page({page:1,size:10})` 和 `sdk.blog.titles()`；不要将 Controller 的 `{query,body}` 外壳套给领域方法。等价底层为 `sdk.api.call('BlogController.page', {body:{page:1,size:10}}, {signal:context.signal})`。只调用组件需要的数据，不初始化时拉全量详情。

分页请求 body 必传，字段 `page`/`size` 可省略或为 null，Controller 默认 1/10；作者提交正整数，不能因未见上限校验就无限拉取。当前两个 PageReq **只有 page、size**，不支持凭空添加 keyword、tag、category、sortBy、blogId 等筛选；文章按 publishedAt 降序，博客按 isPinned 降序、sortOrder 升序、publishedAt 降序，由服务端确定。

### 真实返回字段（SDK 已解包）

原始 HTTP 成功外壳为 `{"code":200,"msg":"success","data":...}`。正常 SDK 调用直接返回下列 data；不能再读取 `result.data`，列表不能猜 `list/items/content`。`raw:true` 是原始 Response 的特殊用法，不适用下面直接读字段的例子。

| 接口 | data 结构 |
|---|---|
| ArticleController.detail | `{id,title,slug,summary,content,coverImage,publishedAt}` |
| BlogController.detail | `{id,title,slug,summary,content,coverImage,author,publishedAt}` |
| ArticleController.page | `{total,records:[{id,title,slug,summary,coverImage,publishedAt}]}` |
| BlogController.page | `{total,records:[{id,title,slug,summary,coverImage,author,publishedAt}]}` |
| ArticleController.titles / BlogController.titles | `[{slug,title}]`，直接数组，非分页 |

- `id` 是字符串，`total` 为 JSON 数字。不要 Number(id)；不要臆造分页响应中的 page/size/pages/hasNext。
- 文本字段按实际空值兜底；`publishedAt` 为 Java LocalDateTime.toString() 的字符串或 null，不带时区承诺，不能擅自追加 Z 当 UTC。`coverImage` 可能为空，按实际合法媒体 URL 使用，不自行把字符串当媒体 ID。
- 博客有 author，文章接口没有；两类列表都没有正文 content，也没有 isPinned/sortOrder/category/tags/readTime；不能因为后端用某列排序就假定它返回该列。列表的摘要直接读 summary，需要正文时另查 detail。
- 计算下一页用 `page * size < total`；`records:[]` 是合法空列表（也可能当前页已越界），不是接口异常。筛选/分页参数变化时防止旧请求覆盖当前页。
- 仅返回当前 Host 商店、status=1、deleted=0 的内容；不能传 shopId 获取其他店铺。详情缺失时 Java 返回 code=500、msg 为“文章不存在”/“博客不存在”、data=null，正常 SDK 抛出业务错误；不能按 HTTP 404 或成功 null 写唯一分支，也不要对外承诺不存在/未发布的细分原因。

博客列表的 SDK 返回示例（字段值仅示意）：

```json
{"total":1,"records":[{"id":"101","title":"Launch notes","slug":"launch-notes","summary":"News","coverImage":null,"author":null,"publishedAt":"2026-12-05T10:30"}]}
```

交付前逐项验收：真实 slug / 编码 slug / 缺 slug；文章与博客不可混查；详情缺失；第一页/末页/空页；空封面/作者/日期；列表无正文；网络或业务失败与重试；快速翻页与销毁；完整工作台和正式页面。当前核对来源为 ArticleController、BlogController、shopcc-sdk-v2.ts、StorefrontV2ContentService 及默认页面生成器；文档补充没有新增接口或自动安装博客列表页面。


2026-12-05 SDK持续规则：历史版本永久保留，每次升级登记新增/变化/限制及验证。minimumSdkVersion 沿用旧字段名，组件实际运行此确切版本；同页不同组件不互相抬升，由作者决定何时升级。 开发时应使用本包 sdk/<确切版本>/shopcc-sdk-v2.d.ts，不把资料包当前2.26声明当作所有旧版都支持；不要在同一个TypeScript项目中同时引用多份全局SDK声明。见[SDK版本与升级记录](sdk-version-history.md)。未声明的旧组件保留原默认；未知版本拒绝，不回退最新版。


2026-12-05 新增可选 SDK 2.26.0：[优惠活动查询接入](discount-activities-guide.md)，包含详情、商品关联、结账已生效／待达标／不可用及金额件数缺口。需部署共享 Java 和新 SDK，组件 minimumSdkVersion 显式声明2.26.0；原默认SDK选择不变。装修预览仅用本地示例；部署状态以随附 sdk/releases.json 的登记为参考，实际目标环境仍需核验。

## 按任务选择指南

- [结账](checkout-integration.md) · [国家及地区](address-regions-guide.md) · [优惠活动](discount-activities-guide.md) · [按商品配置](product-component-config-guide.md)
- [分类](#component-categories) · [吸顶](#component-sticky) · [下拉选择](#component-select) · [颜色](#color-picker) · [数字字段](#number-field-width)
- [参数更新](#preview-params-contract) · [HTML 试稿](trial-preview-guide.md) · [保真转换](export-conversion-guide.md)

媒体控件的移除操作由宿主提供，只清除当前字段引用。组件作者按 Schema 声明字段，无需自行实现面板控件。

## 给外部 AI 的执行指令（可直接复制）

你是 ShopCC V2 原生组件作者。先阅读本指南及随附 SDK/接口参考，先生成可操作的 HTML 试稿供我确认，再交付可导入的组件 JSON 文件。试稿必须按 [HTML 试稿与右侧表单规范](trial-preview-guide.md) 同时展示组件效果和 Schema 生成的右侧编辑面板。若输入是已有页面、组件源码或视觉参考，还必须遵守 [导出与转换保真指南](export-conversion-guide.md)：适配运行协议，不得擅自把原设计替换成通用模板。

1. 把需求拆为页面效果、可编辑字段、数据来源、用户操作、移动端表现。能从描述确定的自行决定；只询问会改变业务含义的缺失信息。
2. 对每项能力核对本指南的右侧控件和随附 SDK。不能凭常识猜测接口、参数、返回值、控件名称或运行版本。
3. 可以用原生 HTML/CSS/JS 实现组件内部交互；需要右侧配置的内容必须声明 Schema，并实际读取参数。组件内部 UI 不等于工作台右侧新增了控件。 背景、文字、边框、按钮等可编辑纯色字段必须在字段自身声明 `type: "string"` 和 `x-editor.control: "color"`，右侧应同时显示可点击色板与色值框，不能只生成普通文本框。详见[颜色选择器用法](#color-picker)。
4. 若关键需求没有对应的右侧控件、SDK 或平台授权，明确输出：“该工作台满足不了【具体能力】；目前支持【已核实能力】；需要项目方补充【控件/接口/授权】。”说明是否有现有能力可完成的替代方案，未经同意不要偷偷降级。
5. 若缺的是接口资料，说明“缺少接口契约，暂时不能确认”，不要把资料缺失误说为平台一定不支持。
6. 能完成时先交付可操作的 `component-preview.html` 及同源的候选 JSON，用户确认后再交付最终 UTF-8 `.json` 文件；HTML 试稿不作为后台导入文件。严格符合本指南标准格式，包含完整 HTML、CSS、JS、默认值及表单 Schema，不用省略号或“代码同上”。简短说明另放文件外。代码保留必要的中文注释，解释参数、异步状态和清理逻辑，不给每行加注释。
7. 按第 5.5 节核对每种预览宿主的能力，自检类型、默认值、CSS 作用域、多实例、清理、空数据、请求失败、只读预览和手机布局。无法实际运行时如实说明，不能声称已经通过后台导入或浏览器验收。
8. 对照原设计逐项记录布局、社媒图标、涂鸦、图片、SVG、伪元素、字体、主题变量及交互的去向；代码和素材缺失要明确指出，不能只提取文字/链接后套普通页脚，不能把“JSON 可导入”写成“视觉已还原”。输出 JSON 外的转换说明和待验证差异，格式见保真指南。

### 操作面板中文命名：七条强制规则

以下规则同时适用于 HTML 试稿与最终 JSON，不能只把模拟面板改成中文、最终 Schema 仍保留英文。

1. **组件和字段显示名称用中文。** `componentName` 以及所有可编辑字段的 `title`（或回退 `label`）必须填写清楚的中文，包括嵌套对象、数组条目内的字段。不能用 `Brand Name`、`Button Background` 等英文标题，也不能漏写标题让面板直接显示英文 Key。参数 Key、componentKey、接口字段和保存值保持协议原名，不改成中文。
2. **分组及操作说明用中文。** 对象/数组分组标题、组件声明的选项显示文案、字段说明、输入提示、添加条目文案和空状态等面向操作人员的文字统一中文；例如“品牌名称”“按钮背景颜色”“添加链接”。仅使用现有控件支持的 Schema 属性，不为翻译新增未实现属性或硬编码修改通用编辑器。
3. **引用当前商店菜单的配置项统一叫“商店菜单”。** 无论页头、页尾或其他导航组件，选择后台商店菜单的字段 `title` 固定为“商店菜单”，不要写成 `Menu`、“菜单导航”“选择菜单”或“页脚菜单”。沿用 `menuNavigationId`、`x-editor.control: "select"`、`x-editor.options: "getMenuNavigations"` 的现有契约；动态下拉项仍显示后台真实菜单名称，不把每个选项都改名为“商店菜单”。完整读取和渲染方式见第 5.1.1 节。
4. **中文规则只约束操作界面，不擅自翻译商城内容。** 商品/专辑/菜单的真实名称、商家填写的标题正文、英文站按钮与导航文案、URL 和标识值按原始数据保留。人工声明的枚举选项显示名用中文，实际 `value` 不变。交付前逐项核对试稿及最终 Schema，确保没有遗漏英文操作标题或错误翻译业务数据。

5. **面板标题不出现英文。** 字段 `title`、分组标题、选项 `label`、单位和提示文字一律中文；专有名词用中文或「中文（英文）」写法（品牌标志（Logo）、商品规格（SKU）、跳转链接（URL）、常见问题（FAQ）），不要写成 `Logo`、`Button label`、`Story image`。
6. **数组条目必须有中文条目名。** 每个数组字段写 `x-editor.itemLabel`（如「幻灯片」「栏目」「社媒账号」「问答」「合作伙伴」「页签」「徽标」「公告」「图片」「卡片」「层级」「渠道」），或用 `itemTitleField` 指向条目内的**文字**字段；不得让面板显示「条目 1 / 条目 2」，也不得把 `itemTitleField` 指向 `icon` / `image`。
7. **不用无含义占位标题、标题要短。** 内层字段禁止「值」「项」「条目」这类标题，改写具体含义（文字、说明、副文案、链接、图片、图标、数值、标签、颜色、数量）；标题控制在 12 个汉字以内，避免面板截断成「Place image on…」「Text panel back…」，说明放 `description`。命名对照表见 [component-params-spec.md](component-params-spec.md)。

示例（字段片段；放在 `paramsSchema.properties` 中）：

```json
"menuNavigationId": {
  "type": "string",
  "title": "商店菜单",
  "description": "选择后台已配置的商店菜单。",
  "default": "",
  "x-editor": {
    "control": "select",
    "options": "getMenuNavigations"
  }
}
```

**用户日常输入示例：**“生成品牌介绍组件，左图右文，手机上下排列；右侧能改图片、标题、正文、按钮文字、跳转链接、背景色和间距。默认无真实商品绑定。”不必让用户手写 Schema；由 AI 根据下面的协议生成。

## 涉及菜单、购物车、结账、价格或翻译时的必读章节

所有接入说明集中在本文：第5.1.1节包含菜单、商品加购及页头购物车的完整协议和成对HTML/JS；第5.1.2节包含货币切换、所有价格组件统一SDK换算、代码示例、金额分类、版本及预览限制。社交媒体图标在第4.2.1节。页脚导航必须读第5.1.1.3.3节及 [菜单页脚完整示例](examples/v2-open-menu-footer.json)，不能把系统菜单转成普通文字数组后声称接入完成。

生成带商品价格的组件时，必须说明金额来源、币种、分/元单位、使用哪个SDK换算方法及是否响应币种变化，不能只换符号。所有商品价格默认接入共享 SDK 当前币种并跟随页头切换，不通过查找页头 DOM 检测是否启用。翻译由系统全局插件处理，组件无需逐个调用翻译接口；异步文字必须渲染为插件可观察的普通 DOM，详见第 5.1.3 节。代码片段仍须按component.schema.json包装成完整JSON；示例JSON保留在examples目录。

制作或修改分页、单页结账组件时，必读[第 5.1.6 节结账组件](#checkout-component)。同一结账组件可以承接普通购物车和运营发出的拉单链接；有弃单恢复入口时，也要验收原单恢复。

## 交给另一个 AI 的资料包

地址表单另附[完整国家选择示例](examples/v2-open-country-fields.json)，必须阅读第5.1.4节。

基础包：本指南、[HTML 试稿与右侧表单规范](trial-preview-guide.md)、[导出与转换保真指南](export-conversion-guide.md)、[机器格式 Schema](component.schema.json)、[完整表单示例](examples/v2-open-feature-grid.json)、[手绘装饰完整示例](examples/v2-open-doodle-footer.json)。需要颜色配置时附[颜色选择器完整示例](examples/v2-open-color-card.json)；需要菜单页脚时附 [菜单接入完整示例](examples/v2-open-menu-footer.json)；需要社媒图标时另读 [社媒完整示例](examples/v2-open-social-links.json)。这些示例展示协议，不是要求把原设计改成示例外观。业务组件还必须提供与目标运行版本一致的 SDK 和接口文档：

| 文件（商城仓库路径） | 作用 |
|---|---|
| [shopcc-sdk-v2.ts](shopcc-sdk-v2.ts) | context、SDK 领域方法、导航、购物车、生命周期及预览约束；源文件是参考，不要求嵌入组件 |
| [storefront-v2-sdk-api-reference.md](storefront-v2-sdk-api-reference.md) | 生成的 operation、请求/响应说明；原样携带，不手改自动生成内容 |
| [api-controllers.ts](api-controllers.ts) | 强类型控制器调用签名；SDK 单文件引用该生成模块，仅附 SDK 不一定包含全部请求契约 |
| 可选补充：商城源码 `frontend-v2/src/endpoints.ts`（本包未附） | operation 到路由/方法/参数的生成清单；确需核对完整映射时由项目方另附，不能把未附文件当作 AI 已读资料 |

静态组件无需经营接口。资料离开仓库后相对链接可能失效，应实际附上文件，不能只发一个本地路径。不要提供数据库密码、管理 token、真实订单或顾客资料。AI 不需要项目源码、SQL 或工作台完整安装包就能按已知契约生成组件。

## 1. 交付什么文件

### 同一份组件 JSON 在 V2 自定义代码中怎么用

工作台脚本 33 和右侧面板 r28 增加了自定义代码的 JSON 入口。将完整文件内容粘贴到「代码与声明 → 完整代码」，工作台按输入自动识别格式：

| 输入 | 右侧配置来源 | 使用方式 |
| --- | --- | --- |
| 标准 `shopcc-v2-component` JSON | 原始 `paramsSchema` 控制字段、顺序、分组控件和显隐，`defaultParams` 提供实例初值 | 切到「可视化编辑」查看字段。HTML 里的 `data-edit` 不参与这条路径 |
| 整段 HTML，可含内嵌 CSS 和普通 JS | 沿用 `shopcc:config`、`data-edit` 和现有智能识别 | 点「解析配置」，按需要确认识别结果 |

JSON 要保留标准版本字段和三个代码字段，仍受本指南的 SDK 版本约束。字段在右侧可编辑时，代码需要用 `context.params` 或现有 `data-config-*` 绑定消费这些值。工作台保存 JSON 来源后可恢复 JSON 编辑，后台组件库继续使用原导入格式。两个输入样例见工作台的「代码示例」。

- 同一份 JSON 如需同时用于后台组件库和自定义代码，优先使用 `context.params` 实现字段绑定。只有自定义代码宿主会自动应用 `data-config-*`。可以用 [完整表单示例](examples/v2-open-feature-grid.json) 核对对象、数组、顺序和显隐。
- 在 JSON 中独立填写 `htmlCode`、`cssCode` 和 `jsCode`。CSS 根选择器按当前组件实例隔离。JSON 语法或格式无效时会提示错误，保留上次有效草稿。仅粘贴 Schema 不能替代标准组件文件。
- 完整 HTML 最小示例是 `<h2 data-edit="title" data-label="标题">欢迎光临</h2>`。原入口也支持在一份 HTML 中附带内嵌样式和普通脚本。右侧仍使用既有控件，新增的是输入识别和配置来源。

需要读取店铺专辑或跳转页面时，在 JSON 的 `paramsSchema.properties` 中声明相应字段：

```json
{
  "collectionId": {
    "type": "string",
    "title": "专辑",
    "x-editor": { "options": "getCollections", "allowCustom": false }
  },
  "targetLink": {
    "type": "string",
    "title": "跳转链接",
    "x-editor": { "control": "link", "allowCustom": false }
  }
}
```

第一个字段选择当前店铺的专辑，保存 ID 字符串，用于接收专辑 ID 的业务操作。第二个字段默认显示当前装修页面，可切换到专辑、商品、文章或博客；保存的是路径，例如 `/page/about` 或 `/collections/summer`。公开专辑路径来自 `routeName`，不要拿第一个字段的 ID 拼链接。组件渲染时读取对应的 `context.params` 值。模板编辑器和演示试稿的选项由各自宿主提供，不代表真实店铺列表。

先按 [HTML 试稿规范](trial-preview-guide.md) 展示可操作的右侧编辑与组件效果，确认后输出一个 UTF-8 JSON 文件，一个文件包含一个组件。试稿 HTML 是独立验收文件，后台仍只导入 JSON。结构以 [component.schema.json](component.schema.json) 为准，完整示例为 [手绘装饰页脚](examples/v2-open-doodle-footer.json) 和 [完整表单](examples/v2-open-feature-grid.json)。不要输出 SQL、Vue SFC、React JSX、源码目录说明或包含 Markdown 围栏的伪 JSON 文件。

必填字段：

| 字段 | 要求 |
|---|---|
| `format` | 固定 `shopcc-v2-component` |
| `formatVersion` | 固定数字 1，这是文件格式版本 |
| `componentKey` | 小写字母开头，后续为小写字母、数字和单个连字符，最长96字符，例如 v2-open-heading |
| `componentName` | 中文显示名称，最长128字符 |
| `sdkMajor` | 固定数字2 |
| `minimumSdkVersion` | 声明实际依赖的确切版本，查本包 Schema、SDK 清单及目标导入器。 |
| `htmlCode` | 非空HTML片段 |
| `cssCode` | CSS字符串，无样式时为空字符串 |
| `jsCode` | 初始化函数体字符串，无交互时可为空 |
| `defaultParams` | 默认参数对象，不是JSON字符串 |
| `paramsSchema` | 参数结构对象，包含type=object、properties、x-editor.category |

可选字段为 `description`（最长1000字符）、`thumbnail`（最长2048字符，可为空）、`libraryType`（0 默认、1 扩展、2 模板组件，未提供时新组件默认扩展）。系统模板组件类型及模板安装后的使用范围由有权的平台后台设置。不要提交数据库ID、目标revision、发布状态、上架状态、排序、后台权限、商店ID或内容摘要，也不要把转换报告或资源清单添加为新的JSON根字段。版本和发布由服务端控制。

从生成工具取得结果时，文件只保存其中完整的单组件 JSON 对象，保留 SDK 2.26.0 的两处声明。文件名可以使用组件 Key 加 `.json`。

输入总大小不超过2MiB（UTF-8），每个代码字段不超过500000字符；JSON嵌套深度最多16层、节点最多10000个。总字节和复杂度限制由后台校验，不是JSON Schema仅靠字符串长度即可完整表达的约束。

新建组件时Key不能与已有组件冲突；更新必须从原组件的更新入口进入并保持Key。不要在文件中改revision来尝试覆盖现有版本。

有现成试稿时继续修改原稿，保持候选 JSON 和 HTML 预览一致。项目方明确要求用新版替代时才安排新增组件 revision。后台更新入口可能自动分配 revision，提交前应确认是否需要升版。组件新增的业务逻辑用简明注释说明关键判断、数据来源和兼容原因。

项目方新增平台能力时，同一轮更新本资料包中受影响的指南、Schema、示例和 SDK/API 附件，标明适用版本、预览限制和验证状态。

## 2. 运行环境

组件由Java读取已发布数据库内容后组装到商城页，浏览器通过ShopCC V2运行时执行JS。它不是Vue或React应用，不提供npm自动安装，不支持任意import或script type=module。

运行时给初始化函数体提供 `context`：

| 属性 | 用法 |
|---|---|
| `context.root` | 当前组件实例的根节点，所有DOM查询和修改从这里开始 |
| `context.params` | 默认值与当前实例参数合并后的运行值；预览旧引用兼容与更新回调见第5.3节，不把它当作可写状态 |
| `context.sdk` | 由宿主提供、受当前店铺和预览权限约束的业务SDK |
| `context.signal` | 销毁或取消时中止监听、异步请求 |
| `context.onCleanup(callback)` | 注册销毁回调，清理自己创建的资源 |

`jsCode`直接写函数体，例如：

```javascript
const title = context.root.querySelector('[data-title]');
if (title) title.textContent = String(context.params.title ?? '欢迎光临');
```

不要再套一个从未调用的函数，也不要写export default、import、script标签或Vue生命周期。不要修改外层工作台DOM，不通过document.querySelector查找其他组件实例。

事件使用signal管理：

```javascript
const button = context.root.querySelector('[data-toggle]');
const panel = context.root.querySelector('[data-panel]');
if (button && panel) {
  button.addEventListener('click', () => { panel.hidden = !panel.hidden; }, { signal: context.signal });
}
```

定时器、观察器和第三方实例使用onCleanup释放。异步结果返回时检查signal，避免组件销毁后继续修改DOM。多次添加同一组件时，实例之间不能共用可变全局状态。

## 3. HTML和CSS

HTML只放组件正文，不包含doctype/html/head/body外壳；CSS与JS分别放对应字段。用户文字使用textContent，不把不可信字符串直接拼成HTML。需要富文本时按已有协议和内容来源处理，不凭空承诺通用净化。

组件 CSS 在运行时限定在当前组件内。普通单组件 JSON 可直接写 `.open-heading` 或 `__ROOT__ .open-heading`，导入时平台会补齐根作用域。也可显式写当前组件 Key，例如：

```css
[data-component-key="v2-open-heading"] .open-heading { padding: 32px 24px; }
```

避免依赖 `body`、`html`、`*` 等页面级规则，也不要使用可能与其他组件冲突的固定 DOM ID。普通组件公开发布更换 Key 时，平台会调整 CSS 规则开头的根选择器。HTML、JS 中自行写死的 Key 仍由作者维护。冻结文件保留原作用域和摘要，按原文件校验。

组件应适配窄屏，图片设置合理比例/尺寸；不能要求修改宿主页的全局CSS才可使用。外部字体、CDN脚本、资源来源和frame请求必须受平台CSP及依赖策略允许，不以行内事件属性绕过CSP。

### 3.1 转换已有设计时必须保真

详细流程、素材定位、涂鸦/社媒检查、CSS和SVG处理、配置绑定、视觉验收及故障区分见 [导出与转换保真指南](export-conversion-guide.md)。用户指定复现时，`componentName`、`description` 和“动态组件已适配”字样不构成实现；HTML/CSS/JS必须实际包含或生成对应效果。平台不会根据“可爱涂鸦”等名称自动补图形，也不会把一串Instagram链接自动变成社媒图标。

## 4. 参数和右侧编辑器

HTML可显示并不等于右侧自动出现编辑控件。可编辑内容必须在paramsSchema.properties声明，并由代码读取context.params。

```json
{
  "type": "object",
  "x-editor": {"category": "文本", "propertyOrder": ["title"]},
  "properties": {
    "title": {"type": "string", "title": "标题", "default": "欢迎光临"}
  }
}
```

对应defaultParams为 `{"title":"欢迎光临"}`。两处默认值保持一致，不能声明字符串却提供数组。分类必须放在x-editor.category，单独填写顶层category不足以让编辑器正确分类。

优先使用已经支持的标准字段和控件：文本、数字、布尔、对象、数组及已有颜色/媒体等控件。特殊控件、动态选项来源和SDK能力必须依据当前 [本包SDK参考](storefront-v2-sdk-api-reference.md) 与本指南第2～5节，不编造control名称或接口。

数组声明items，适当声明minItems/maxItems；必须处理空数据。非必填图片缺失时有占位或隐藏逻辑。Schema只是编辑声明，不能代替价格、库存、账号等服务端业务校验。

### 4.0 试稿必须展示真实可编辑范围

生成前先列出“字段 Key → 中文标题 → 控件 → 默认值 → 修改后影响区域”。试稿右侧从最终候选 JSON 的 `paramsSchema` 生成，初值取相同 `defaultParams`，不是手写一份不同结构的假表单。对象、数组、顺序、条件显隐、动态选项值形状必须按下文规则实现；缺少控件不得用试稿私有功能假装平台已经支持。具体交付、布局、同步和验收见 [HTML 试稿与右侧表单规范](trial-preview-guide.md)。

特别检查：HTML 已有文字不等于默认参数齐全。如果 JS 读取 `brandDescription`、`bottomTagline` 等字段，这些字段必须声明在 Schema 并提供默认值；不能用空 `defaultParams` 把 HTML 原文覆盖成空，再因空值隐藏整块装饰。参数缺失与用户明确清空必须区分，详见试稿规范第 4 节。真正没有参数的纯静态组件才可使用空配置。

### 4.1 表单解析规则

右侧按 `properties` 递归生成，不根据 HTML 的外观推断表单。每个字段优先读取 `title`，其次 `label`；新组件统一使用中文 `title` 和明确的 `type`。Schema 字段不是 JS 表达式。

- 推荐只用 `x-editor.control`。实际渲染顺序为它 → `x-control` → `format` → `type`；导入器检查 `x-control` 时的优先级不同，因此**不要同时写两种 control，也不要用 format 指定新控件**。
- 新导入格式的 `type` 是单个字符串，不使用 `['string','null']`，虽然部分历史编辑代码兼容该写法。对象必须有 `properties`，数组必须有对象形式的 `items`。
- 字段默认值放 `default`，根默认参数放 `defaultParams`，类型、结构、枚举值保持一致；默认参数不能多出未声明的字段。建议为每个可编辑字段都提供默认值。数组新增对象时只提取各属性的直接默认值，复杂对象在 `items.default` 给出完整值最稳妥。
- 根及嵌套对象的 `x-editor.propertyOrder` 是字段名数组，避免数据库重排 JSON 键后顺序改变。标题不是字段 Key；改字段 Key 会影响已有参数。
- 编辑器最多递归到 8 层。导入 JSON 的 16 层限制是另一件事，不代表右侧能编辑 16 层配置。
- 参数合并是**顶层覆盖**。不要依赖宿主自动深度合并对象或数组；JS 对嵌套缺失值自行兜底。
- `required` 是字段名数组；导入器检查默认值是否齐全，不等于每个右侧控件都具备完整 JSON Schema 的实时校验。`minimum/maximum`、数字步长、`maxLength`、数组上下限只有相应控件实现的部分会体现在编辑交互中。
- 不使用 `$ref/oneOf/anyOf/allOf`，导入会拒绝。不承诺 `pattern/if/then/else/dependencies/readOnly` 等通用 JSON Schema 功能能控制工作台；需要这些能力先反馈项目方。

<a id="editor-supported-controls"></a>

### 4.2 真正可生成的控件

下表的 control 放在字段的 `x-editor` 内；“省略”表示由 type 自动决定。数值、布尔不要转成字符串。

| type / control | 参数存储值 | 右侧表现及限制 |
|---|---|---|
| string / 省略、text、string | 字符串 | 单行输入 |
| string / textarea | 字符串 | 短多行文本，适合简介，不是富文本 |
| string / code | 字符串 | 代码样式文本区；不自动运行字段里的代码，不是任意语言 IDE |
| number 或 integer / 省略 | 数字 | 数字框；minimum、maximum、multipleOf 或 x-editor.step；integer 默认步长 1 |
| number 或 integer / range | 数字 | 原生滑块；显式设上下限和步长 |
| boolean / 省略 | true/false | 复选开关；不要用字符串“是/否” |
| string 或 number / select + choices | 单个枚举值 | 下拉，显示 label，保存 value；只有 control=select 而没有选项不会凭空得到列表 |
| array / select + choices + multiple=true | 枚举值数组 | 多选下拉；items 描述每项真实类型 |
| string / color | 颜色字符串 | 字段显式声明 x-editor.control=color，显示色值输入框加可点击原生色板；色板同步 #RGB/#RRGGBB，详见[完整用法](#color-picker) |
| string / gradient | CSS 渐变字符串 | 字符串输入、渐变预览和两个色板，生成 90deg 双颜色渐变；不是完整渐变设计器 |
| string / time | 时间字符串 | 浏览器原生时间输入，不是日期、时区或预约控件 |
| string / richtext | HTML 字符串 | 文本区加 strong/em/p 插入按钮；不是完整可视化排版编辑器，也不自动净化不可信 HTML |
| string / image | 图片地址 | 复用媒体库选择；不通过参数要求浏览器读取本机文件路径 |
| array / image，multiple=true | 地址数组 | 媒体多选，items.type=string |
| string / link | 跳转地址 | 页面/商品/专辑/文章/博客选择及手填；生成对应公开路径 |
| string / product-picker | routeName 字符串 | 默认来源 getProducts；不是商品对象或 SKU 选择器 |
| array / product-picker，multiple=true | routeName 数组 | 多选商品；items.type=string，不能当数据库 ID 数组用 |
| object / spacing | {top,right,bottom,left} 数字对象 | 四边数字框；JS 决定数字转换为 px，不自动应用样式 |
| array / tag-chips | 字符串数组 | 回车添加、去重、删除标签；不是后台商品标签管理 |
| array / tags | 字符串数组 | 逗号/中文逗号/换行拆分的输入框 |
| object / 省略 | 对象 | fieldset 内递归生成子字段 |
| array / array（type=array 时可省略） | 基础值或对象数组 | 添加、上移、下移、删除；不提供拖拽排序。默认最多 100 项，显式 maxItems 可设上限，minItems 限制删除，不自动补齐旧数据 |
| string / image-select | 选项 value | 可搜索标识单选；不是媒体库单选 |
| array / image-multiselect | 选项 value 数组 | 可搜索标识多选；需提供 choices，图片只用于选项展示 |

素材地址说明（2026-12-04，本地实现、未部署）：管理后台商品导入会将商品图集和 SKU 首图按店铺去重登记到素材库，沿用原地址，不下载外链。图片/媒体选择结果可能是本地媒体访问地址，也可能是 HTTP(S) 外链；组件直接使用返回的完整 URL，不自行添加 `/media` 或 CDN 前缀。现有字段、Schema、SDK 和工作台脚本版本不变；目标环境需先更新 Java 后端，既有文件需重新导入才能补录素材。

导入白名单里还有 `radio/checkbox/url` 等名称，但当前通用解析器**没有独立单选按钮组、任意复选框组或 URL 校验器**：boolean 才渲染复选框，choices 渲染 select，其他会回落输入框。新生成文件不用这些名字假装获得新 UI。

普通 choices 的推荐格式：`[{"label":"左对齐","value":"left"},{"label":"居中","value":"center"}]`，也可用同类型基础值数组。`enum` 用真实保存值，例如 `["left","center"]`，不要把 label/value 对象塞进字符串枚举。枚举默认值必须在 enum 内。

标识控件的 choices 可写 `[{"label":"Visa","value":"visa","image":"/已存在的静态图片.svg"}]`；参数只保存 value，组件负责把 value 映射到已知素材，不把 value 当 URL。平台不会因任意名称自动安装图标包；没有素材先询问或提供不依赖外部文件的展示方案。

### 4.2.1 平台已有社交媒体图标（直接复用）

> **本 skill 另内置 19 枚社媒 SVG 图标**（24×24 `currentColor` 内联 SVG，见 [references/assets/social-icons/](assets/social-icons/icons.json)）：制作页尾社媒账号时必须内置这些 SVG，不再依赖下面的平台 PNG 路径；可在此基础上增删、改色或照搬。图标标识与平台：`facebook`、`instagram`、`x`、`youtube`、`tiktok`、`linkedin`、`pinterest`、`snapchat`、`reddit`、`telegram`、`whatsapp`、`threads`、`discord`、`vimeo`、`tumblr`、`line`、`messenger`、`share`、`link`。**出海定位：不提供国内社媒**——`wechat`、`weibo`、`qq`、`bilibili`、`zhihu` 已从图标库移除，`enum` / `choices` / `defaultParams` 里也不要出现微信、微博、QQ、哔哩哔哩、知乎。配置用 `socialLinks`（`label` / `href` / `icon`）+ `image-select`（`choices[].image` 为该 SVG 的 `data:image/svg+xml;base64,...`），运行时用 `createElementNS` 创建 `<svg><path/></svg>`，未知 `icon` 跳过。

平台已经提供下列11种PNG图标，无需AI重画、安装图标包或让用户重复上传。素材使用当前店铺同源路径；不要硬编码开发机地址、来源商店域名或第三方CDN。后台构建通过Maven resources把现有classics素材打包到这些路径；目标环境必须部署相应静态资源，导入JSON本身不会上传图片。

| 平台 | 保存的图标值 | 图片URL |
|---|---|---|
| Facebook | `facebook` | `/storefront-v2/assets/classics/footer/social-icons/facebook-48.png` |
| Messenger | `facebook-messenger` | `/storefront-v2/assets/classics/footer/social-icons/facebook-messenger-48.png` |
| Instagram | `instagram` | `/storefront-v2/assets/classics/footer/social-icons/instagram-48.png` |
| LinkedIn | `linkedin` | `/storefront-v2/assets/classics/footer/social-icons/linkedin-48.png` |
| LinkedIn 圆标 | `linkedin-circled` | `/storefront-v2/assets/classics/footer/social-icons/linkedin-circled-48.png` |
| Reddit | `reddit` | `/storefront-v2/assets/classics/footer/social-icons/reddit-48.png` |
| 分享 | `share` | `/storefront-v2/assets/classics/footer/social-icons/share-48.png` |
| TikTok | `tiktok` | `/storefront-v2/assets/classics/footer/social-icons/tiktok-48.png` |
| WhatsApp | `whatsapp` | `/storefront-v2/assets/classics/footer/social-icons/whatsapp-48.png` |
| X | `x` | `/storefront-v2/assets/classics/footer/social-icons/x-48.png` |
| YouTube | `youtube` | `/storefront-v2/assets/classics/footer/social-icons/youtube-48.png` |

**可直接导入的完整例子：[社交媒体链接组件](examples/v2-open-social-links.json)。** 该文件包含11种图标的`enum`、完整`image-select`选择项、链接配置和显示代码；默认使用Instagram、Facebook和YouTube，其他项可在右侧添加、删除、排序或改图标。

生成其他组件时可复制示例中的`socialLinks.items.properties.icon`字段：它必须是`type:string`，`x-editor.control:image-select`，`choices`逐项提供`label/value/image`。参数保存facebook等标识值，组件按明确映射找到图片URL；只写图标名称不会自动出现图标选择器或图片。默认值必须属于enum。

运行时通过`context.params.socialLinks`读取`label/href/icon`，从白名单映射取图片地址并设置img.src；不要把icon标识当成URL，不要根据任意用户输入拼素材路径。标签用textContent；外链检查HTTP(S)并设置rel=noopener noreferrer。无需业务接口或新增SDK方法，基础SDK2.3.0即可。已有组件如需平台图标单选，沿用image-select；多选才用image-multiselect，不新增social-picker之类的控件。

<a id="author-svg-icons"></a>

### 4.2.1.1 作者自带SVG图标：右侧选择器开放配置

**已核对正式右侧editor-properties r31。** 图标选项由组件自己的Schema声明，不限于平台内置的物流/盾牌/点赞/微笑，也不要求接入平台图标表或新增SDK接口。用户提供的“店铺信任”JSON就是此模式：jsCode中ICONS保存作者提供的路径，Schema的image-select提供名称、标识及SVG缩略图。

完整可导入示例：[自带SVG的店铺信任](examples/v2-open-author-svg-trust.json)。包含叶片、包裹、星形三种作者图标、右侧数组条目、图标搜索选择、颜色配置及同步onParamsChange。示例只演示图标契约，不替换现有店铺信任组件或改变其外观。

配置关系：

| 位置 | 要写什么 | 实际作用 |
| --- | --- | --- |
| `items.items.properties.icon.type` | `string` | 每个条目保存一个图标标识 |
| `icon.enum` | 作者的稳定标识列表，例如leaf/parcel/star | 与选项value和运行时映射一致 |
| `icon.x-editor.control` | `image-select` | 显示右侧图标单选控件 |
| `icon.x-editor.choices[].label` | 人能读懂的图标名称 | 右侧显示并按名称搜索 |
| `choices[].value` | 对应enum的稳定标识 | 用户点击后保存该值，不保存整个选项对象 |
| `choices[].image` | SVG图片的data URI或已部署图片URL | 只用于右侧缩略图，不自动插入商城DOM |
| `defaultParams.items[].icon`及字段default | 已存在的value | 初始选中项 |
| `jsCode`的作者图标映射 | 标识对应的SVG路径或图标图片 | 组件自行渲染真正的商城图标 |

`choices[].image`可写`data:image/svg+xml;base64,...`，正是用户给出的JSON写法。缩略图需是完整的svg文档，带`xmlns="http://www.w3.org/2000/svg"`及正确viewBox；将UTF-8 SVG做Base64，不直接把`<svg>...</svg>`填进image。保存JSON时保留字符串和引号转义。离线生成缩略图，无需组件运行时fetch图标。

新增一个自己的图标时按顺序：

1. 在作者ICONS目录新增稳定key及SVG路径，例如`gift`；路径用`createElementNS`创建svg/path，默认画布24×24。若原SVG使用其他尺寸，保留并匹配其viewBox，不能只改宽高。
2. 从同一套路径生成完整SVG，Base64后放入choices新项的image；label写“礼品包装”，value写gift。
3. 把gift加入该字段enum；默认值如果改为gift，同时修改Schema default和对应defaultParams。旧key不要随意改名；已保存的参数遇到旧key时在组件内做明确别名或兜底。
4. 在渲染函数中读取`context.params.items[].icon`，从当前组件的映射取图标。图标选择、大小、颜色、条目变化都经同步onParamsChange原位更新，不等自动保存，也不刷新整个iframe。

缩略图和商城图标是两处用途：即使选择器能看到SVG，组件没有ICONS[value]或对应渲染逻辑，商城也不会凭空出现图标。示例使用同一目录生成两者，未知标识回退leaf；外部作者可指定自己的兜底。SVG自带fill/stroke时颜色可能固定；需要可配置颜色的，按示例用CSS变量或currentColor配合组件样式，不依赖img中的SVG继承父级文字色。标题/介绍用textContent，SVG路径用DOM API，不把任意商品数据拼入innerHTML。

此模式是“作者在组件JSON自带图标，商家在右侧选择”。不是新增上传服务、全平台图标注册表、`svg-picker`控件或`choices[].svg`原始源码字段；这些名字没有当前实现。已有image-select和image-multiselect继续可用，支付/社交图标旧组件不被改写。自带完整SVG的固定静态HTML也可放入htmlCode；需要商家选择时仍声明上面的Schema并由jsCode渲染。


<a id="color-picker"></a>

### 4.2.2 颜色选择器：必须显式声明并应用参数

核对日期：2026-11-24。依据当前右侧 `formFields` 的颜色分支：实际创建 `input[type="color"]` 和色值文本框，并双向同步。**参数保存为色值是正常的，右侧只有色值输入框则不是正确的颜色控件声明。**

**生成要求：背景、标题/正文、边框、按钮背景/文字等可编辑纯色字段，默认必须用颜色选择器。** 平台不会根据字段叫 `buttonBackground` 或默认值像 `#0c0c0b` 就自动识别。只有用户明确要求自由 CSS 文本等其他含义时，才改用相应控件并说明。

#### A. Schema 怎样声明

错误：下面只声明字符串，会得到普通输入框：

```json
"buttonBackground": {
  "type": "string",
  "title": "按钮背景颜色",
  "default": "#0c0c0b"
}
```

正确：在**这个字段本身**加上颜色控件：

```json
"buttonBackground": {
  "type": "string",
  "title": "按钮背景颜色",
  "description": "点击色板选择，也可输入 #RGB 或 #RRGGBB。",
  "default": "#0c0c0b",
  "x-editor": { "control": "color" }
}
```

这是 `paramsSchema.properties` 中的字段片段，不是完整导入文件。对应默认参数也应同名同值：

```json
"defaultParams": {
  "buttonBackground": "#0c0c0b"
}
```

- `type` 仍为 `string`，不要写成 `type: "color"`。
- `control` 放在字段的 `x-editor` 中，不是只写到根 `paramsSchema["x-editor"]`；对象分组、数组条目里的颜色字段也分别这样声明。
- 只用已有的 `color`，不发明 `palette`、`color-picker`、`swatches` 等控件名称。
- `title` 用清楚的中文名称；参数 Key 与 JS 取值名保持一致。
- 同步字段 `default`、`defaultParams`、HTML/CSS 首屏颜色和 JS 缺省值，避免初次渲染跳色。

#### B. 色板选择后组件怎么取值

```javascript
context.params.buttonBackground // 例如 '#087f67'，仍是颜色字符串
```

不需要颜色接口或新的SDK调用，也不把颜色存成商品/媒体ID。当前已交付宿主共用色板支持HEX/RGB/HSL、透明度及预设；屏幕取色仅浏览器可用时启用。旧原生色板能力说明不作为当前上限，目标环境须部署相应资源。

推荐默认值使用`#RRGGBB`；透明色由当前宿主保存为`#rrggbbaa`，作者按CSS颜色应用，不要用只接受六位HEX的自定义正则静默丢掉透明度。渐变使用`gradient`，不把渐变字符串塞进纯色字段；旧宿主或作者自己的颜色转换函数仍须单独核对。

#### C. 组件必须实际应用颜色

Schema 只决定右侧如何编辑，不会自动给按钮上色。JS 必须读取参数，再设置当前实例 DOM/CSS 变量。例如：

```javascript
const section = context.root.querySelector('.color-card');
function render(params = {}) {
  if (!section) return false;
  const value = typeof params.buttonBackground === 'string'
    ? params.buttonBackground.trim() : '';
  // 本例约定：未提供、清空或无效时恢复默认，不代表编辑器自动校验。
  const color = /^#[0-9a-f]{3}(?:[0-9a-f]{3})?$/i.test(value)
    ? value : '#0c0c0b';
  section.style.setProperty('--button-background', color);
  return true;
}
render(context.params);
if (typeof context.onParamsChange === 'function') context.onParamsChange(render);
```

配套 CSS（Key 换成组件自己的真实 Key）：

```css
[data-component-key="your-component-key"] .color-card__button {
  background-color: var(--button-background, #0c0c0b);
}
```

变量设置在按钮祖先 `.color-card` 上，只影响当前实例。不要写入 `document.body`、全局 `:root` 或其他组件。也可以直接设置 `button.style.backgroundColor = color`，不必同时维护两份来源。预览支持可选更新钩子时同步改色，否则由宿主按原流程重建；普通页面首次初始化不能依赖该钩子。

#### D. 完整可导入示例

[下载颜色选择器完整组件 JSON](examples/v2-open-color-card.json)。该文件包含全部标准根字段、完整 HTML/CSS/JS、默认值及 Schema，不用拼接本节片段。

示例 Key 为 `v2-open-color-card`，分类 `文本`，最低 SDK `2.3.0`，无经营接口、外部素材或字体依赖。五个颜色字段均为颜色选择器：

| 字段 Key | 中文标题 | 默认颜色 | 实际应用 |
|---|---|---|---|
| backgroundColor | 卡片背景颜色 | #f5f8f7 | --cc-background |
| textColor | 正文颜色 | #203831 | --cc-text，标题和正文 |
| borderColor | 边框颜色 | #d2e2dc | --cc-border，卡片和按钮边框 |
| buttonBackground | 按钮背景颜色 | #087f67 | --cc-button |
| buttonTextColor | 按钮文字颜色 | #ffffff | --cc-button-text |

每个字段实际写入本实例变量；“查看配色”按钮读取最新参数，避免修改后仍使用首次闭包旧值。本例约定非法/空颜色恢复该字段默认值，文案可清空。示例不会自动安装到默认组件库，也不要求把原设计改成这张卡片；HTML 试稿仍须另按[试稿规范](trial-preview-guide.md)提供，不能把 JSON 文件当作已完成视觉验收。

#### E. 排错与验收

| 现象 | 检查与修正 |
|---|---|
| 只有 HEX 文本框，没有色板 | 检查最终 JSON 的字段自身是否为 string 且有 x-editor.control=color，不只检查字段名或 JS |
| 已写 color 仍是文本框 | 检查声明层级、实际导入/添加的版本，再核对目标右侧解析器与已部署资源；不能只凭截图判断平台缺控件 |
| 色板能选，但组件不变 | JS 是否读取同名参数并修改本实例，CSS 是否使用变量，有无旧硬编码覆盖 |
| 默认值和色板不一致 | 对齐 Schema.default、defaultParams、CSS 和 JS，默认用六位 HEX |
| 透明色或预设不生效 | 核对目标环境共用色板资源及作者颜色解析是否丢弃alpha；当前宿主支持透明度，不能再按旧原生色板上限解释 |
| 试稿有色板，导入后却没有 | 试稿是否手写颜色控件但最终 JSON 漏声明；两者必须共用候选 Schema |
| 商品图或整站图片发灰 / 变色 | 是否给全套组件套了同一个颜色蒙版或 `filter: grayscale/sepia/hue-rotate/saturate(0)`；遮罩只用于文字对比（局部渐变）、模态背景、hover 或装饰，风格化去色要可关 / 可调浓度并默认保持原色 |
| 改一份组件，其他实例也变色 | 改用 context.root 查询，排查全局变量、固定 ID、共享参数和 body/:root 样式 |

验收要同时看到可点击色板与色值框，逐字段选色并确认对应预览改变；再检查手动 HEX、重置、手机预览和两个实例不串色。值变了但组件不变不算接入完成。未运行真实工作台时，明确写“Schema/组件初始化已检查，真实编辑器及浏览器视觉待验证”。

可直接追加给外部 AI：

> 所有可编辑纯色字段必须使用 type=string，并在字段自身声明 x-editor.control=color，右侧必须有可点击色板加色值输入框，不要只有普通文本框。同步字段默认值和 defaultParams，把参数实际应用到本实例 DOM/CSS 变量。试稿与最终 JSON 使用同一份 Schema；嵌套对象和数组里的颜色字段同样处理。参照 v2-open-color-card.json，验证选色、手动 HEX、重置和多实例隔离，不发明未实现的调色板/透明度能力。

### 4.2.3 配置面板要相对完善（不能只有基础文字项）

**配置面板要相对完善，不能只有基础文字项。** 定好组件功能之后，`paramsSchema` 要覆盖商家日常会调的配置面，**不能只给「标题 / 描述 / 数量」这类基础文字框**——例如商品列表组件只暴露 3 项文字，商家改不了列数、图片比例、配色、价格显示和交互，等于把装修工作推回代码。各类组件的主要调整项清单见 [component-params-spec.md](component-params-spec.md)（不用面面俱到，按功能取用，但清单里的主要项要覆盖到）。按组件实际功能覆盖下面相关的类别：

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

### 4.3 分组、折叠、显隐和字段说明

```json
{
  "type": "array", "title": "卡片", "minItems": 1, "maxItems": 6,
  "x-editor": {"control":"array","collapsible":true,"defaultExpanded":false,"itemTitleField":"title"},
  "items": {
    "type":"object", "default":{"title":"新卡片","description":"填写介绍"},
    "x-editor":{"propertyOrder":["title","description"]},
    "properties": {
      "title":{"type":"string","title":"标题","default":"新卡片"},
      "description":{"type":"string","title":"说明","default":"填写介绍","x-editor":{"control":"textarea"}}
    }
  }
}
```

`description` 是帮助文字，但不是所有专用控件分支都会显示它；不要把关键操作说明只放在 description。普通对象即为分组，没有注册任意多列布局、标签页、上传插件或自定义 Vue 编辑器的机制。

条件显隐写在目标字段的 `x-editor.showWhen`：

- `{"field":"showButton","value":true}`：同级 showButton 严格等于 true 时显示。
- `{"layout":["left","right"],"showButton":true}`：各条件同时满足，数组表示允许其中一个值。
- `hiddenWhenSet:"menuNavigationId"`：同级字段为真值时隐藏，优先于 showWhen。
- 条件读取**当前对象同级字段**，不解析 `a.b` 路径或 JS 条件表达式；只隐藏 UI，不删除已保存参数，JS 仍要按实际开关判断是否显示内容。
- 可选 `marginTop` 为数字，控件间距限制 0～80px；不是任意 CSS 注入入口。

工作台脚本 32 支持数组的可选 `x-editor.itemLabel`，例如填 `主图` 后显示「主图 1」「主图 2」。已有组件继续用 `itemTitleField` 和原标题回退规则。两个字段同时声明时，支持 `itemLabel` 的工作台优先用它。命名元数据只控制编辑器显示，组件仍读取同一个数组及条目字段。

新版右侧表单支持用 `x-editor.unlimitedItems: true` 取消未声明 `maxItems` 的数组添加上限。显式 `maxItems` 优先，未开启该选项的旧数组沿用原规则。组件运行代码也应读取完整数组。

数量滑块可以在字段的 `x-editor` 内再写 `countUnit`（例如 `个`），工作台 32 会显示上限和当前值。最小值、最大值、步长和实际保存的数值继续由已有数值字段约定决定，组件应读取该字段来改变商城渲染。

### 4.4 动态选择器：名称与返回值不能猜

使用 `x-editor.options`（字符串）；历史也识别 `fetchOptions`。它是服务端固定名称，不是 URL、SQL 或 SDK 方法调用表达式。新文件统一用 options。选择范围由已验证的当前商店/装修会话确定。

| options | 保存值 | 用法 |
|---|---|---|
| getProducts | 商品 routeName | product-picker 默认来源；商品链接另用 link |
| getCollections | 专辑 ID 字符串 | 用于确实接收 collectionId 的接口参数，不直接拼公开 URL |
| getCollectionRoutes | 专辑 routeName | 适合专辑链接 |
| getArticles / getBlogs | slug | 文章/博客业务绑定 |
| getMenuNavigations | 菜单 ID 字符串 | 专门菜单下拉分支，JS 再取菜单数据；不自动插入页头 |
| getEmailTemplates | 邮件模板 ID 字符串 | 需对应业务接口；不能因选了模板就自动发信 |
| pages | 当前装修页面 route | link 默认来源 |
| media | 媒体地址 | 普通选项来源；图片优先直接用 image 控件 |

`getOrderPreview` 是页面预览路径专用，不是商家配置任意订单的通用表单来源。不要放进普通组件参数选择器。

`allowCustom:false` 可使普通商品/链接/动态选项展示输入框只读，仍能打开选择弹窗搜索；不改变媒体和菜单专用控件自己的实现。`multiple:true` 使用数组参数。ID 一律字符串，避免大整数精度损失。选择器只保存选择结果，不替你调用 SDK 或渲染内容。

示例：`{"type":"string","title":"专辑","default":"","x-editor":{"control":"text","options":"getCollections","allowCustom":false}}`。选完保存专辑 ID；公开链接应另取 routeName。静态 choices 和动态 options 不混用。

[跳转目标选择器试稿与操作示例](component-editor.md#link-target-picker)写明了对象字段、弹窗来源和回显规则。

<a id="component-categories"></a>
### 4.5 组件分类与页面类型（2026-12-04 已确认规范）

**外部作者生成新组件时必须使用以下清单，不自行起分类名。** 这套分类已由用户确认，并生成工作台脚本37、配套正式资源及latest完整SQL；尚未安装业务库或部署，不能据此声称目标店铺已升级。部署最新商城JAR/静态资源后，安装latest完整包，才获得“页面组件”独立入口、页面类型下拉和名称搜索。六个工作台组件revision保持原值，旧脚本36与历史恢复资源保留。

声明位置是组件文件的 `paramsSchema["x-editor"]`，不是文件顶层、defaultParams、某个配置字段的x-editor，也不是componentName或componentKey。分类只用于查找组件，不负责业务接口、页面路由、权限、插件位置或是否全局共享；`libraryType`仍表示默认/扩展/模板来源，不能代替分类，也不要为此创建新的componentType或libraryType。

#### 4.5.1 普通组件

新组件的category必须从下表精确选择（包括中文和标点），界面按此顺序展示：

| category | 适用范围 |
|---|---|
| 公告栏 | 顶部通知、滚动文字、公告条 |
| 页头 | 品牌Logo、主导航、搜索/账户/购物车入口 |
| 页脚 | 页脚导航、联系信息、底部版权 |
| 主图 | 首页或内容区主视觉、主图轮播 |
| 多媒体 | 图片、视频、画廊、图文、内容卡片 |
| 专辑 | 专辑轮播、专辑卡片等展示模块 |
| 商品 | 商品轮播、商品卡片、商品推荐等展示模块 |
| 邮件订阅 | 订阅表单及订阅展示 |
| 店铺信任 | 客户评价、信任徽章、合作伙伴、FAQ等 |
| 文本 | 标题、标语、富文本、文字说明 |
| 自定义 | 自定义功能及无法归入以上普通类目的模块 |

“全部组件”只是查看全部普通组件的筛选入口，**不能填写为category**。普通组件不要声明pageType。

```json
{
  "type": "object",
  "properties": {
    "heading": { "type": "string", "title": "标题", "default": "Featured products" }
  },
  "x-editor": { "category": "商品", "propertyOrder": ["heading"] }
}
```

上面是paramsSchema片段；完整文件还需保留format、componentKey、HTML/CSS/JS、defaultParams等标准必填字段，见本包examples。

#### 4.5.2 页面组件

负责某种页面主体的组件，统一声明 `category: "页面组件"`，并必填 `pageType`。页面组件入口位于“全局组件”下方，进入时展示全部页面组件，通过类型下拉与组件名称搜索组合筛选；“全部类型”只是筛选选项，不能填入pageType。

| pageType（必须精确匹配） | 说明 |
|---|---|
| 专辑列表页 | 展示店铺专辑列表的页面主体 |
| 全部商品页 | 展示全部商品的列表页主体 |
| 专辑详情页 | 某个专辑的详情/商品列表主体 |
| 商品详情页 | 单个商品的图片、规格、加购等页面主体 |
| 登入/注册页 | 登录或注册页面主体，规范使用此处“登入”字样 |
| 个人中心页 | 顾客中心、个人资料或顾客订单概览主体 |
| 订单详情页 | 单笔订单详情主体 |
| 文章页面 | 文章详情或文章页面主体 |
| 博客页面 | 博客页面主体 |
| 支付结果页 | 支付状态/结果页面主体 |
| 404页面 | 页面不存在时的主体 |
| 其他页面 | 购物车、结账、搜索、维护页及其他未单列的页面主体 |

商品详情页组件的Schema声明示例：

```json
{
  "type": "object",
  "properties": {
    "heading": { "type": "string", "title": "标题", "default": "Product details" }
  },
  "x-editor": {
    "category": "页面组件",
    "pageType": "商品详情页",
    "propertyOrder": ["heading"]
  }
}
```

支付结果页使用 `{"category":"页面组件","pageType":"支付结果页"}`；结账主体使用 `{"category":"页面组件","pageType":"其他页面"}`。分类不会自动创建/payment-result、/checkout等页面，仍由页面配置和既有SDK决定路由、查询和业务行为。完整可导入页面组件可参照 [支付结果页接入示例](examples/v2-open-payment-result-page.json)，使用现有SDK查询、有限轮询和预览示例。商品独立说明等附属模块仍归普通“商品”，不能仅因放在详情页就标成整页主体。

#### 4.5.3 如何判断、如何兼容旧组件

- 商品卡片/轮播是普通“商品”，商品详情主体是“页面组件 + 商品详情页”；专辑卡片是普通“专辑”，专辑详情主体是“页面组件 + 专辑详情页”，不要混淆。
- 页面下拉类型与搜索均为工作台筛选；作者不需要在组件正文额外绘制这些控件。
- 自定义作者Key不能靠英文关键词获得分类，必须显式声明。不要改Key、revision或最低SDK版本来模拟分类；也不要加“03-product”等未列分类。
- 旧01-navigation至09-utility、uncategorized以及旧“客户评价”仅保留历史兼容，Schema标记为deprecated；新交付不继续使用。客户评价新组件统一使用“店铺信任”。不要为分类强行批量改动已安装组件的冻结内容。
- 当前工作台按以上分类筛选。用随包 Schema 校验作者交付件，目标后台导入器的实际约束另行核对。
- 可选style继续用于原风格筛选，不能替代category/pageType。

## 5. 业务数据与链接

组件使用context.sdk调用现有接口，不直接fetch、XHR、axios或硬编码API服务器。SDK方法和请求参数从当前参考中选择，不能猜测不存在的方法。独立静态展示组件无需调用SDK。

不写死来源店铺ID、装修ID、后台token、顾客JWT、真实订单或商品数据库ID。商品/专辑选择来自目标商店自己的数据；默认内容应是通用文字、默认素材或空绑定。

商品、专辑的对外链接用routeName，文章/博客用slug；不把数字ID拼到公开访问地址。动态模板 `/products/{}` 不是具体商品链接。跨来源支付跳转等使用既有SDK处理，不能伪造支付成功。

组件必须兼容受限预览：不能在初始化时自动登录、订阅、加购、下单或发送真实邮件。组件库演示预览不开放普通工作台的真实账号/订阅写通道，遇到不支持的SDK能力应显示占位或明确提示。具体显示规则见第 5.5 节；“接口调用失败”不能使整个组件保持空白。

### 5.1 从 SDK 到业务接口

文章/博客的公开详情路由、Controller与领域方法参数、详情/列表/titles完整返回字段统一见[文章、博客：路由与数据契约](#content-routes-contract)。特别注意 `/article/{slug}` 与 `/article/detail` 的用途不同，博客分页返回 `{total,records}`；不必向作者索取本包已经列明的这六个接口契约。

SDK 由宿主注入，组件不用创建 SDK、传店铺 ID 或手工拼鉴权头。不要在组件结束时调用共享 `sdk.dispose()`。调用有三层：便捷领域方法（例如 sdk.product）、`sdk.controllers.控制器.方法`、`sdk.api.call(operation,args,options)`；签名不同，不能互相套参数。

当前生成签名中的真实例子：

```javascript
// 仅展示调用协议；正式组件需补全加载、空数据和失败 UI。
try {
  const result = await context.sdk.controllers.ProductController.detail(
    {query: {routeName: String(context.params.productRoute)}},
    {signal: context.signal}
  );
  if (context.signal.aborted) return;
  // 按随附接口参考的响应结构读取 result，不猜 result.data.list。
} catch (error) {
  if (!context.signal.aborted) {
    const message = context.root.querySelector('[data-error]');
    if (message) message.textContent = '商品暂时无法加载，请稍后重试';
  }
}
```

等价底层调用为 `sdk.api.call('ProductController.detail',{query:{routeName}}, {signal})`。这里的 operation 是已注册名称，不是 `/product/detail` URL。生成前在 SDK/接口参考中核对参数究竟在 path、query 还是 body，以及响应是否已解包；缺返回类型时索取契约，不自行写假字段。

SDK 2.14 的订阅领域方法为 `sdk.newsletter.subscribe({email}, {signal})`，仅由用户提交触发。真实账号/订阅预览需要平台已有授权桥，不能由组件设置 `runtime.readOnly=false` 绕过。商品选择器的 getProducts 是**编辑器选项名称**，不是 `sdk.getProducts()`。

购物车、价格换算、支付、事件与导航必须查附带 SDK 的实际方法；不能拿旧 V1 API 或其他平台 SDK 来替换。业务状态变化应使用 SDK 已有事件及其清理方式，禁止自造 window 全局总线影响其他实例。模板/组件库用演示 SDK；普通装修预览和真实店铺的授权能力不同，演示数据不能作为实际库存、订单或付款成功依据。

### 5.1.1 菜单导航、商品加购与页头购物车完整对接


核对日期：2026-11-20。与本资料包的 ai-guide.md、SDK源码及接口参考配合阅读。本文是对接说明，不是安装SQL，不代表目标环境已经部署。

#### 5.1.1.1 先明确三层关系

| 内容 | 由谁负责 | 组件应做什么 |
|---|---|---|
| 当前商店菜单数据 | 后台菜单导航、MenuNavigationController | 用选择器保存菜单ID，初始化时经SDK读数据并递归显示 |
| 购物车数据与通知 | 宿主共享的context.sdk.cart及events | 商品组件调用cart.add；页头监听事件并读取购物车 |
| 抽屉样式与交互 | 页头组件 | 打开、关闭、数量角标、商品列表、错误状态等DOM由页头实现 |

**SDK只提供数据和事件，不会凭空创建购物车抽屉。** 保留现有classic-header r5时，其接收方已经实现；新增商品组件只要按协议加购和打开，不要再做第二套购物车。重新设计页头时，才需要自己实现接收方。

页头、商品卡片、详情页共享同一份SDK 2.26.0的context.sdk，以下成对示例直接使用同一实例的事件。不要分别createSdk，不把V1 Vue Context当成V2 SDK，也不要通过parent.document或查其他组件DOM强行联动。V1和V2可以读取同一后台商店菜单，但不共享跨页面JavaScript事件总线。

#### 5.1.1.2 版本和导入声明

本教程使用SDK2.13.0已有能力，不依赖新货币SDK2.15.0。标准组件JSON应同时声明：

```json
{
  "minimumSdkVersion": "2.26.0",
  "sdkMajor": 2,
  "paramsSchema": {
    "type": "object",
    "x-editor": {"category": "页头", "sdkVersion": "2.26.0"},
    "properties": {}
  }
}
```

这只是版本字段片段，不是完整可导入文件。完整文件仍需format、formatVersion、componentKey、HTML/CSS/JS、defaultParams等必填字段，按component.schema.json组装。独立购买按钮模块归“商品”；完整商品详情页主体归“页面组件”，并声明pageType为“商品详情页”。

若还依赖订阅等2.14能力，改为2.14并与Schema一致。SDK2.15的新货币绑定是另外的能力，不能因为它的源码在资料包里就绕过导入器白名单；版本边界以ai-guide.md第5.2节为准。

#### 5.1.1.3 菜单绑定全流程

##### 5.1.1.3.1 右侧选项

字段名沿用menuNavigationId，值是菜单ID字符串。getMenuNavigations是**编辑器选项来源**，不是sdk.getMenuNavigations()方法。

```json
{
  "defaultParams": {"menuNavigationId": "", "navLinks": []},
  "paramsSchema": {
    "type": "object",
    "x-editor": {
      "category": "页头",
      "sdkVersion": "2.26.0",
      "propertyOrder": ["menuNavigationId", "navLinks"]
    },
    "properties": {
      "menuNavigationId": {
        "type": "string", "title": "商店菜单", "default": "",
        "x-editor": {"control": "select", "options": "getMenuNavigations"}
      },
      "navLinks": {
        "type": "array", "title": "手动导航", "default": [], "maxItems": 12,
        "x-editor": {"collapsible": true, "itemTitleField": "label", "hiddenWhenSet": "menuNavigationId"},
        "items": {
          "type": "object", "default": {"label": "Home", "href": "/"},
          "properties": {
            "label": {"type": "string", "title": "文字", "default": "Home"},
            "href": {"type": "string", "title": "链接", "default": "/", "x-editor": {"control": "link"}}
          }
        }
      }
    }
  }
}
```

此示例的手动模式是简单链接列表；后台绑定模式保留完整children层级。需要手动编辑多层导航时，必须另行声明相应子项Schema，不能让字符串字段暗中存对象。

##### 5.1.1.3.2 实际SDK读取与响应

调用`await sdk.api.call('MenuNavigationController.get', {query:{id:menuNavigationId}}, {signal})`。
SDK已经解包Result，返回对象直接读取result.menu，不是result.data.menu。

```json
{
  "id": "字符串菜单ID",
  "name": "商店主菜单",
  "menu": [
    {
      "name": "Shop",
      "resolvedLinkType": "page",
      "resolvedLink": "/products",
      "children": [
        {"name": "Shirts", "resolvedLinkType": "collection", "resolvedLink": "/collection/shirts", "children": []}
      ]
    }
  ]
}
```

这里是结构说明，不是默认真实绑定。后端按Host识别店铺并检查菜单归属；组件不传shopId覆盖作用域。菜单内容改变后前台重新加载才重新读取，不是实时推送。

链接优先用resolvedLink。空值保留分组标题，不猜数字ID；商品/专辑用routeName，文章/博客用slug。兼容旧链接时可转换/product/、/collection/、/order/前缀；全部商品转为/collections/all。站外链接不能交给SDK的站内导航方法。

##### 5.1.1.3.3 页脚按默认 r2 绑定菜单（必读）

已核对商城冻结文件 `frontend-v2/generated/storefront/v2-components/defaults/v2-default-footer/r002.json`：组件 Key 为 `v2-default-footer`、revision=2、minimumSdkVersion=2.14.0。它是本节协议的实际来源，不代表 AI 可以把其数据库/版本元信息原样放进标准导入文件。完整文件还有订阅等能力；只有菜单需求时不必照搬订阅或抬高 SDK 版本，本包菜单示例使用主指南菜单协议的2.13.0目标。

**页头/页脚中的 Product、Company、Resources 等导航栏目，应接入目标商店的菜单导航。** 除非用户明确要求独立维护静态链接，不把原页面文字提取成 `columns[].title/links[]` 就结束。那样右侧只会出现数组和文本框，菜单导航管理与正式页面无法联动；这是 JSON 缺少接入声明和读取逻辑，不是平台自动识别失败。

对应流程：

| 环节 | 必须实现的内容 |
|---|---|
| 右侧编辑器 | `menuNavigationId` 为字符串；`x-editor.control="select"`、`x-editor.options="getMenuNavigations"` |
| 默认值 | 空字符串表示尚未绑定，不携带原店铺菜单 ID，也不编造一个默认真实 ID |
| 运行读取 | `await context.sdk.api.call('MenuNavigationController.get', {query:{id:String(menuNavigationId)}}, {signal:context.signal})` |
| 响应 | SDK 已解包，读取 `result.menu`，不是 `result.data.menu` |
| 栏目 | 顶层节点成为栏目标题；有 children 时递归展开为本栏链接，无 children 时按该节点自身处理 |
| 路由 | 优先已解析的 resolvedLink；按目标商店路由处理旧链接，不把数字 ID 直接拼公开 URL |
| 空态 | 未绑定提示选择本店菜单；空菜单、加载中、接口失败分开显示，品牌和装饰仍可见 |
| 编辑位置 | 栏目/链接主要在后台菜单导航管理维护；组件右侧选择菜单及控制外观，而不是复制第二份经营导航 |

V2 默认页头 r2 提供一种菜单呈现参考。电脑端一级菜单可悬停展开，二级选项位于左侧，所选项的三级链接显示在右侧；直接跳转项没有展开箭头。触摸端可点击展开，窄屏菜单按视口限高并在内部滚动。搜索显隐可用默认值为 `true` 的布尔参数 `showSearch`，它只影响对应实例的搜索入口。外部组件实现这些交互时继续读取同一份 `result.menu`，并沿用该组件自己的 Schema。

最小字段片段如下，仍需放进完整组件 JSON：

```json
{
  "defaultParams": {"menuNavigationId": ""},
  "paramsSchema": {
    "type": "object",
    "x-editor": {"category": "页头", "sdkVersion": "2.26.0", "propertyOrder": ["menuNavigationId"]},
    "properties": {
      "menuNavigationId": {
        "type": "string", "title": "商店菜单", "default": "",
        "x-editor": {"control": "select", "options": "getMenuNavigations"}
      }
    }
  }
}
```

`getMenuNavigations` 只负责右侧可选菜单，不是 `sdk.getMenuNavigations()`，也不自动执行组件 HTML。即使 Schema 已经有下拉，JS 仍要读菜单并渲染。反过来，JS 调了菜单接口但没有参数选择器，商家也无法正常绑定。

r2 使用的分组规则为：

```javascript
const groups = result.menu.map(item => ({
  title: item.name || item.label || '',
  links: item.children?.length ? flatten(item.children) : [item]
}));
```

这里的 flatten 递归保护、链接校验、SDK绑定、旧路由/ID兼容和异步状态处理不能省略成一句“其余同上”。它们均已包含在 [可导入的菜单页脚示例](examples/v2-open-menu-footer.json) 中，完整步骤见 [转换保真指南6.1节](export-conversion-guide.md#61-页头页脚栏目必须接入本店菜单)。该示例保留静态首屏，未绑定时不会请求假菜单，也不把异步菜单读取冒充同步热更新。

#### 5.1.1.4 页头接收方：可运行的最小骨架

下面HTML与JS必须一起使用，放进完整组件JSON的htmlCode/jsCode，CSS自行按componentKey限定作用域。示例专门展示**菜单＋共享购物车事件协议**，不是现有页头的完整替代品：没有替你实现规格选购、库存变更后的业务重试、购物车勾选结账、登录窗口和支付。

```html
<header>
  <nav aria-label="Store navigation"><ul data-menu></ul></nav>
  <p data-menu-status role="status"></p>
  <button type="button" data-cart-toggle aria-expanded="false">Cart (<span data-cart-count>0</span>)</button>
  <button type="button" data-cart-backdrop aria-label="Close cart" hidden></button>
  <aside data-cart-panel aria-label="Your cart" hidden>
    <h2>Your cart</h2>
    <button type="button" data-cart-close>Close</button>
    <ul data-cart-items></ul>
    <p data-cart-status role="status"></p>
    <p>Subtotal: <span data-cart-total>—</span></p>
  </aside>
</header>
```

```javascript
// example: menu-cart-header
const {root, sdk, signal, onCleanup} = context;
const $ = selector => root.querySelector(selector);
let params = context.params, menuGeneration = 0, cartGeneration = 0, cartEventsAvailable = true;
let menuLinks = new AbortController(), openTimer;
const panel = $('[data-cart-panel]'), backdrop = $('[data-cart-backdrop]');
const toggle = $('[data-cart-toggle]');

function normalizePath(value) {
  const raw = String(value || '').trim();
  if (!raw || raw.startsWith('//') || /[\u0000-\u0020\\]/.test(raw)) return '';
  try {
    const url = new URL(raw, location.origin);
    if (!['http:', 'https:'].includes(url.protocol)) return '';
    if (url.origin !== location.origin) return url.href;
    let pathname = url.pathname.replace(/^\/product\//, '/products/').replace(/^\/collection\//, '/collections/').replace(/^\/order\//, '/account/orders/');
    if (pathname === '/products') pathname = '/collections/all';
    return pathname + url.search + url.hash;
  } catch { return ''; }
}

async function renderMenu() {
  const generation = ++menuGeneration;
  menuLinks.abort(); menuLinks = new AbortController();
  const linkSignal = menuLinks.signal, list = $('[data-menu]'), status = $('[data-menu-status]');
  list.replaceChildren(); status.textContent = 'Loading navigation…';
  try {
    const id = String(params.menuNavigationId || '');
    const result = id ? await sdk.api.call('MenuNavigationController.get', {query: {id}}, {signal}) : null;
    if (signal.aborted || generation !== menuGeneration) return;
    const rows = id ? (Array.isArray(result?.menu) ? result.menu : []) : (Array.isArray(params.navLinks) ? params.navLinks : []);
    function append(items, parent, depth) {
      if (depth > 8) return;
      for (const item of items) {
        const li = document.createElement('li'), href = normalizePath(id ? item.resolvedLink : item.href);
        const label = document.createElement(href ? 'a' : 'span');
        label.textContent = String(item.name || item.label || '');
        if (href) {
          const url = new URL(href, location.origin);
          if (url.origin === location.origin) sdk.navigation.bindLink(label, href, undefined, undefined, linkSignal);
          else { label.href = href; label.target = '_blank'; label.rel = 'noopener noreferrer'; }
        }
        li.append(label);
        if (Array.isArray(item.children) && item.children.length) {
          const children = document.createElement('ul'); append(item.children, children, depth + 1); li.append(children);
        }
        parent.append(li);
      }
    }
    append(rows, list, 0);
    status.textContent = rows.length ? '' : 'No navigation links.';
  } catch (error) {
    if (!signal.aborted && generation === menuGeneration) status.textContent = 'Navigation is temporarily unavailable.';
  }
}

function closeCart() {
  clearTimeout(openTimer); panel.hidden = backdrop.hidden = true;
  toggle.setAttribute('aria-expanded', 'false');
}
async function refreshCart() {
  const generation = ++cartGeneration, list = $('[data-cart-items]'), status = $('[data-cart-status]');
  status.textContent = 'Updating cart…';
  try {
    const data = await sdk.cart.snapshot({signal});
    if (signal.aborted || generation !== cartGeneration) return;
    list.replaceChildren();
    $('[data-cart-count]').textContent = String(data.items.reduce((sum, item) => sum + item.quantity, 0));
    for (const item of data.items) {
      const li = document.createElement('li');
      const name = String(item.productName || item.name || 'Item');
      li.textContent = name + ' × ' + item.quantity + (item.isGift ? ' (Gift)' : '') + ' — ' +
        sdk.currency.formatMoney(item.unitPriceCents * item.quantity, data.currency) + (item.available ? '' : ' — Unavailable');
      list.append(li);
    }
    // unitPriceCents/subtotalCents已经换算，不再次convertMinorUnits。
    $('[data-cart-total]').textContent = sdk.currency.formatMoney(data.subtotalCents, data.currency);
    status.textContent = !cartEventsAvailable ? 'Live cart interaction is unavailable in this preview.' : data.items.length ? '' : 'Your cart is empty.';
  } catch (error) {
    if (!signal.aborted && generation === cartGeneration) status.textContent = 'Cart is temporarily unavailable. Please try again.';
  }
}
function openCart() {
  if (signal.aborted) return;
  panel.hidden = backdrop.hidden = false; toggle.setAttribute('aria-expanded', 'true');
  void refreshCart();
}
function queueOpen() {
  clearTimeout(openTimer);
  // 让触发加购的原点击先结束传播，防止打开后马上被外部点击逻辑关闭。
  openTimer = setTimeout(() => { if (!signal.aborted) openCart(); }, 0);
}
toggle.addEventListener('click', () => panel.hidden ? openCart() : closeCart(), {signal});
$('[data-cart-close]').addEventListener('click', closeCart, {signal});
backdrop.addEventListener('click', closeCart, {signal});
document.addEventListener('click', event => {
  if (!panel.hidden && !root.contains(event.target)) closeCart();
}, {signal});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCart(); }, {signal});
try {
  onCleanup(sdk.events.on('cart:open', queueOpen));
  for (const name of ['cart:changed', 'auth:changed', 'auth:expired']) onCleanup(sdk.events.on(name, () => { void refreshCart(); }));
} catch (error) {
  // 有限演示SDK可能不支持事件；保留菜单/抽屉布局，不伪称真实联动。
  cartEventsAvailable = false;
}
onCleanup(() => { menuGeneration++; cartGeneration++; menuLinks.abort(); clearTimeout(openTimer); });
await Promise.all([renderMenu(), refreshCart()]);
if (typeof context.onParamsChange === 'function') context.onParamsChange(next => {
  params = next; void renderMenu(); return true;
});
```

购物车查询失败必须给失败状态，不能用旧角标宣称已同步成功；正式UI建议增加重试按钮。该例为减少协议分散，购物车变化时总是刷新snapshot；生产页头可优化为关闭时只读get更新角标，打开后再读snapshot，但不能漏掉打开后的刷新。

#### 5.1.1.5 商品发送方：加载真实SKU后加购／立即购买

这个例子从当前`/products/{routeName}`读取商品，不写死商品或SKU。只能放在有效商品详情访问路径；列表卡片应从自己已经取得的实际商品/规格中选SKU。下面HTML与JS也要一起使用。

```html
<section>
  <h2 data-product-title>Product</h2>
  <p data-product-price>—</p>
  <label>Variant <select data-product-sku disabled></select></label>
  <label>Quantity <input data-product-quantity type="number" min="1" step="1" value="1"></label>
  <button type="button" data-product-add disabled>Add to cart</button>
  <button type="button" data-product-buy disabled>Buy now</button>
  <p data-product-status role="status">Loading product…</p>
</section>
```

```javascript
// example: product-cart-actions
const {root, sdk, signal} = context;
const $ = selector => root.querySelector(selector);
const select = $('[data-product-sku]'), quantity = $('[data-product-quantity]');
const add = $('[data-product-add]'), buy = $('[data-product-buy]'), status = $('[data-product-status]');
let product, currency, pending = false;
const currentSku = () => product?.skus?.find(item => String(item.id) === select.value);
function validate() {
  const sku = currentSku(), count = Number(quantity.value);
  if (!sku || !/^[0-9]{1,19}$/.test(String(sku.id)) || !Number.isSafeInteger(count) || count < 1 || count > 999 ||
      !Number.isSafeInteger(Number(sku.stock)) || Number(sku.stock) < count) return null;
  return {skuId: String(sku.id), quantity: count};
}
function update() {
  const sku = currentSku(), valid = validate();
  const readOnly = sdk.runtime?.readOnly === true && sdk.cart?.preview !== true;
  add.disabled = buy.disabled = pending || !valid || readOnly;
  // 顶部价格按当前 SKU 单价 × 数量计算；数量非法时按 1 显示，避免出现 NaN 或 0 元。
  const count = Number(quantity.value);
  const qtySafe = Number.isSafeInteger(count) && count >= 1 && count <= 999 ? count : 1;
  if (sku && currency) {
    const total = Number(sku.price) * qtySafe;
    $('[data-product-price]').textContent = sdk.currency.formatMoney(sdk.currency.convertMinorUnits(total, currency), currency);
  }
}
async function submit(goCheckout) {
  if (pending) return;
  const selected = validate(); if (!selected) { status.textContent = 'Select an available variant and quantity.'; return; }
  pending = true; update(); status.textContent = 'Adding…';
  try {
    await sdk.cart.add(selected.skuId, selected.quantity);
    if (signal.aborted) return;
    status.textContent = 'Added to cart';
    if (goCheckout) sdk.navigation.navigate('/checkout');
    else sdk.cart.open();
  } catch (error) {
    if (!signal.aborted) status.textContent = 'Could not add this item. Please try again.';
  } finally {
    pending = false; if (!signal.aborted) update();
  }
}
select.addEventListener('change', update, {signal});
quantity.addEventListener('input', update, {signal});
add.addEventListener('click', () => { void submit(false); }, {signal});
buy.addEventListener('click', () => { void submit(true); }, {signal});
try {
  const routeName = sdk.navigation.segment('/products');
  if (!routeName) { status.textContent = 'Open a product page to use this component.'; return; }
  [product, currency] = await Promise.all([sdk.product.detail({routeName}, {signal}), sdk.currency.getDefault()]);
  if (signal.aborted) return;
  $('[data-product-title]').textContent = String(product.name || 'Product');
  select.replaceChildren();
  for (const sku of (Array.isArray(product.skus) ? product.skus : [])) {
    const option = document.createElement('option'); option.value = String(sku.id);
    option.textContent = String(sku.name || 'Variant'); option.disabled = Number(sku.stock) < 1; select.append(option);
  }
  const first = Array.from(select.options).find(option => !option.disabled); if (first) select.value = first.value;
  select.disabled = !first; status.textContent = first ? '' : 'This product is out of stock.'; update();
} catch (error) {
  if (!signal.aborted) status.textContent = 'Product is temporarily unavailable.';
}
```

这是基础购买协议示例：Buy now加购后进入结账，**不会自动创建订单或支付**，也不保证隔离只结算这一个SKU。若需求是“只立即购买当前选中商品／购物车只结算勾选商品”，必须继续按现有组件的选择传递和结账读取规则实现，不发明SDK中不存在的cart.buyNow或checkout.selectItems方法。不能在点击进入结账时清空整个购物车；只有明确成功的业务节点才按既有规则处理已结算项。

#### 5.1.1.6 赠品、金额与返回值

- 普通加购：`await sdk.cart.add(skuId, quantity)`，skuId字符串，quantity整数，不是商品ID。
- 多项与赠品：`await sdk.cart.add({items:[{skuId,quantity}],giftItems:[{skuId:giftSkuId,quantity:1}]})`。使用业务取得的真实SKU，不能把两种类型的同一SKU重复混入；不能按客户端传入的价格强行免费。显式赠品须匹配真实免费买赠活动，购物车中的零价标记不能替代下单时的服务端复核。
- 普通SKU与赠品分别保存，snapshot的赠品行有isGift=true、unitPriceCents=0；原价可用basePrice经SDK转换后作为划线价。零价不等于没有该行，不要把赠品全部过滤掉。
- cart.add在游客、登录和预览时返回值不完全相同，不从返回值猜items或subtotal；成功判断是await正常完成，再用get/snapshot读取当前状态。
- snapshot.items至少要按实际值处理skuId、quantity、isGift、available、unitPriceCents；商品展示字段用实际SKU批量接口返回值。subtotalCents是整数分，不是元。
- 登录态普通SKU经服务端购物车；游客正常为本店本地购物车；普通装修预览是当前会话临时购物车，不应因没看到/cart/add请求就判断失败。
- cart:changed只表示应刷新，不保证上一个动作成功；cart:open只表示请求打开，不包含可信商品/金额数据。SDK的cart.after_add插件动作不是页头通用事件名，不用它代替cart:open。
- 下单优惠、运费、税费、赠品资格和应付价格仍由服务端校验，不能拿购物车本地小计当最终支付成功依据。

#### 5.1.1.7 预览与持久化边界

| 运行位置 | 菜单/商品 | 购物车行为 |
|---|---|---|
| 真实V2商店 | 当前店铺真实接口 | 游客本地、登录服务端；页面 SDK 协调层跨版本转发打开通知 |
| 普通装修工作台 | 当前店铺授权作用域；读取真实数据 | SDK支持的会话临时购物车，可演示加购/页头打开，不改真实游客/顾客购物车 |
| 模板装修 | 演示请求支持范围内的数据 | 不能当真实购物车/真实订单；具体方法可能不支持，应给说明 |
| 后台组件或模板卡片独立演示 | 更有限的模拟SDK | 不承诺数据/事件齐全；无接收页头时open也不会创建抽屉 |
| 临时域名正式访客（SDK2.23） | 正常商城购物、登录与结账；按店铺隔离身份及购物车 | 使用SDK业务方法，服务端验证商店归属、账户、库存及订单 |
| 临时域名装修预览 | 公开读取与本次预览内存购物车 | 不直接写真实购物车或订单，可信功能沿会话桥 |

所有请求和事件订阅必须可清理；调用SDK不等于获得权限。禁止为解决预览403切成直接fetch、传后台token或关掉readOnly。接口不支持、无绑定、空记录与请求失败应分别显示状态，不能都冒充“购物车为空”。

#### 5.1.1.8 联调检查表与排错

| 现象 | 先查什么 |
|---|---|
| 右侧能选菜单但前台不变 | 是否只声明Schema却没执行MenuNavigationController.get；是否渲染了result.menu；是否忘记处理children |
| 绑定新菜单仍出现旧菜单 | 异步请求序号/组件销毁是否处理；是否错误回退手填导航 |
| 商品链接变成数字ID | 是否错误拼接node.id；应使用resolvedLink或解析出的routeName/slug |
| 加购成功但角标不变 | 两组件是否共用context.sdk；是否用了底层CartController.add绕过便捷cart流程；页头是否监听cart:changed |
| 角标变了但抽屉不打开 | 加购成功后是否显式调用cart.open；页头是否监听cart:open；接收方是否在同一iframe文档 |
| 抽屉闪一下关闭 | 原点击传播是否触发外部关闭；按现有页头延后一拍打开并清理定时器 |
| 游客没有后端加购请求 | 正常本地购物车路径，先检查cart.get/snapshot，不自动判接口失败 |
| 刷新后预览购物车没有了 | 会话临时预览的正常边界，不应写真实storage伪造持久化 |
| 金额被重复换算或乘100 | snapshot金额已是目标币种整数分；只用formatMoney显示 |
| 连点重复加购 | pending必须在await之前置true并禁用按钮，错误后恢复，不只改变按钮文案 |
| 换规格后仍加旧SKU | 点击时重新读取当前SKU与数量，不能固定第一次初始化的闭包值 |
| 顶部价格不随数量变化 / 加购金额没同步 | 价格渲染是否只取 `sku.price` 而没乘数量；数量控件的 `input` / `change` 是否触发价格重算；现价与划线原价都应按 `单价 × 数量` 计算 |
| 购物车改数量后金额 / 小计不变 | `sdk.cart.update` / `remove` 成功后是否重新读取 `sdk.cart.snapshot` 并重绘；是否只改了数量输入框或只等 `cart:changed` 事件；行金额应为 `unitPriceCents × quantity`、小计用新 `subtotalCents`，不能沿用旧快照金额 |
| 订单里评价提交后就改不了 / 已评价又冒出空表单 | 每次进入、切单、提交后是否重新读取 `sdk.review.v2.order({orderId}, {signal})` 渲染行状态；修改是否复用同一 `itemKey` 覆盖提交而不是新建一条；状态是否被写进 `localStorage` 冒充服务端结果 |
| 改评价把原图弄丢了 | 未增删图片时是否误传空 `uploadIds`（应省略该字段）；回显图片没有可提交媒体编号时是否先补传或保持原集合；上传中的图片是否被允许一起提交 |
| 删除评价点了没生效 / 刷新又回来 | SDK 2.26.0 已提供 `sdk.review.v2.remove({reviewId}, {signal})`（返回 `{reviewId, deleted: true}`）：`reviewId` 是否取自 `sdk.review.v2.order` 返回行的字符串编号（不能用 `itemKey` / 商品 ID / SKU 充当）；成功后是否重新读取 `review.v2.order` 回显；没有 `reviewId` 时是否隐藏删除按钮；是否误用本地隐藏 / `localStorage` 伪装删除 |
| 个人中心「我的评价」列不出评价过的商品 | `sdk.review.v2.orders({orderIds}, {signal})` 只回待评价计数时，入口显示真实计数并跳对应 `/account/orders/{id}`，不要伪造历史评价列表；该入口是选做项，可用参数关闭 |
| 桌面默认 3 列，但网格显示成 1 列、4:5 图片占满整行 | 列数 class / `[data-cols]` 是否只写了 2 列与 4 列、漏了 3 列；桌面基础规则是否只有 `display:grid` 没写默认 `repeat(3, minmax(0, 1fr))`；列数是否被只放进平板 / 手机媒体查询（桌面无匹配规则就会退化为单列）；JS 是否把列数参数写入 `data-cols`、非法值是否回退 3 列；逐个切 2 / 3 / 4 列在三档宽度确认 |
| 手机端商品 / 专辑一排只显示 1 个，页面拉得很长 | 手机媒体查询是否把网格写成 `1fr`，或用 `auto-fill` + `minmax(160px,1fr)` 在 320–375px 宽度只算得下 1 列；应显式 `repeat(2, minmax(0, 1fr))`；卡片标题是否 `-webkit-line-clamp:2` 截断、次要信息是否收敛、是否有横向溢出；横滑卡片每屏是否约 2 张 |
| 手机端画面臃肿冗长 | 是否保留桌面超大 `min-height` / 大字号 / 大内边距；弹层 / 抽屉窄屏是否未改全宽或底部抽屉、未限制 `max-height` 与内部滚动；筛选是否整屏纵向铺开（应收成抽屉或横向滚动）；`loadingBox.mobile` 是否仍沿用桌面高度 |
| 组件没有过渡动画 / 动画写得乱 | 卡片和按钮是否只有静态样式、没有 hover 抬升 / 图片微缩放 / `:active` 按压；是否写了 `transition: all` 或动画 `width/height/top/left`；是否缺 `@media (prefers-reduced-motion: reduce)` 降级；是否默认 `opacity:0` 靠动画事件才显示（必须静态可见）；是否误引入 framer-motion / 外部脚本等 21st.dev 的依赖（只能借鉴思路，用内联 CSS 重写） |
| 专辑没显示副标题 / 渲染出空行 | `sdk.collection.list` / `sdk.collection.detail` 返回的 `subtitle` 是否用 `textContent` 展示在专辑名下方或卡片标题下；`null` / 空串 / 缺省时是否不渲染空元素；是否把 `description` 当副标题或写死文案；是否误把 `productCount` 又显示出来 |
| 配置面板只有标题 / 描述 / 数量几项 | 是否漏了布局（列数、间距、圆角、图片比例、最大宽度）、外观（背景 / 文字 / 强调色、按钮样式）、交互（动效、自动播放、点击行为、分页或加载更多）与业务开关（价格、折扣标签、加购、评价摘要）；按六类补齐并逐项实测生效，见[配置面板要相对完善](component-editor.md) | 
| 图片插入后失去本身颜色 / 整套组件发灰 | 是否把同一个颜色蒙版或去色滤镜套到全套组件（同色 `rgba` 罩层、`filter: grayscale/sepia/saturate(0)`、`mix-blend-mode`、共用 `::after`）；商品卡 / 专辑卡 / 评价图应保原色，遮罩只用于文字对比（局部渐变）、模态背景、hover 或装饰；风格化去色要能关 / 能调浓度并默认原色，见[色彩蒙版与图片本色](component-basics.md#color-overlay) |
| 组件缺图时留空 / 用本机路径 / 假占位 | 先看参考制作链接（源码 / CSS 背景 / `srcset` / 网络请求）里是否有能直接复用的图片 URL，有就直接复用；没有、不可直链或防盗链时到公开图库（Pinterest、Unsplash、Pexels、Pixabay 等）找可商用直链；都不行才用生图能力按目标比例生成并注明；默认图不能是本机路径 / `blob:` / `data:` / 过期签名地址，图片字段要可编辑 |
| 组件删除后仍刷新或弹出 | events.on返回函数是否onCleanup，定时器/请求是否随signal销毁 |

验收至少覆盖：绑定/取消菜单、多层菜单、错误/空菜单、同一页两份组件、游客及登录、加购成功/失败/连点、赠品、抽屉关闭与Escape、SKU切换及库存不足、预览不写真实数据、后台演示不可用提示。只有浏览器/导入器真实跑过的项目才写“已验证”，不能以文档声明代替验收。

<a id="currency-component-contract"></a>

### 5.1.2 货币切换、汇率换算与全部价格组件接入


核对日期：2026-11-26。币种联动方法自 SDK 2.15.0 提供，当前正常商城页及可信装修预览的 Java 组装入口统一加载 **SDK 2.26.0**，已包含这些能力。工作台外壳 SDK、独立演示宿主和后台 JSON 导入契约是不同层次，不能混为一个版本。

#### 5.1.2.1 当前实现、导入及部署边界

| 层次 | 当前核对结果 |
|---|---|
| 商城 SDK 2.26.0 | 含 getCurrent、setSelected、bindPrice、currency:changed；保留 getDefault、convertMinorUnits、formatMoney |
| Java 正常商城页 / 可信装修预览 | 当前源码统一选择 2.26.0，不再要求某个组件声明 2.15 才启用新 SDK；实际环境需部署包含该入口及资源的商城后端 |
| 工作台外壳 | 仍使用自己的 2.3.0 SDK；它不是中间商城 iframe 的 SDK 版本 |
| 当前默认页头 | showCurrency=true 时提供币种选择；点击后调用共享 sdk.currency.setSelected(code)，SDK 更新状态并发布 currency:changed |
| 当前默认购物车 | 页头购物车和购物车页已监听 currency:changed，重新读取 snapshot；不是所有历史组件自动迁移 |
| 其他已有组件 | 逐组件检查；例如商品列表、详情和轮播源码仍有只在初始化取得币种的写法，不能声称当前全库已完成实时联动 |
| 后台标准 JSON 导入 | 分别核对本包 Schema、SDK 版本清单、目标后台导入器和运行资源。 |
| 模板 / 组件库 / 外部 HTML 演示 | 独立宿主，不能保证全局插件、新币种方法或持久化能力；须实际检测并标明模拟范围 |

**对外生成规则：**价格组件必须实现跟随共享 SDK 当前币种；运行前检查 getCurrent / bindPrice 等实际所需方法，不以 sdkMajor=2 或页头按钮存在作为能力证明。缺少方法时明确显示能力不可用并报告宿主版本，不能只换符号或静默声称联动成功。组件按实际所需方法选择一个确切版本，minimumSdkVersion 与 Schema 的 x-editor.sdkVersion 一致；当前 component.schema.json 已列入2.15–2.18等历史版本，不再使用旧白名单推断能力或统一强制2.19。币种和国家字典各查所选版本声明，不因示例只用了币种就假定同时支持国家字典。源码、生成及部署仍需区分，本轮源码支持不代表目标环境已部署。

#### 5.1.2.2 数据来源与换算公式

组件统一从`context.sdk.currency`取币种和换算能力。底层是当前商店的`CurrencyController.shopCurrencies`（GET /api/currency/shop，后端实际映射/currency/shop）；接口已由SDK封装。后端按商店域名解析作用域并提供汇率，组件不直接fetch、不指定任意shopId、不另接外汇网站。

接口结构为：

```json
{
  "currencies": [
    {"code":"AUD","symbol":"AU$","isPrimary":true,"status":1,"exchangeRate":1.5},
    {"code":"USD","symbol":"$","isPrimary":false,"status":1,"exchangeRate":1},
    {"code":"EUR","symbol":"€","isPrimary":false,"status":1,"exchangeRate":0.9}
  ],
  "defaultCurrencyCode":"AUD"
}
```

仅是测试结构及假设汇率，不是实时汇率。exchangeRate表示相对USD的汇率。SDK取isPrimary币种为商品金额来源（缺少主币标志时沿用列表首项），defaultCurrencyCode是初始展示选择；两者含义不同。恢复的访客选择优先于默认展示币种。

店铺开启「根据浏览器语言切换币种」后，访客未手动选择时，SDK 会按浏览器语言中的地区匹配已启用的展示币种，未匹配时使用店铺的默认展示币种。组件通过 `sdk.currency.getCurrent()` 或 `sdk.currency.bindPrice()` 获取实际选择。`sdk.currency.list()` 供下拉列出可用选项，其 `defaultCurrencyCode` 仍为店铺默认展示币种。装修预览使用店铺默认值。

**商品原始整数分 × 目标币种汇率 ÷ 来源主币汇率 → 四舍五入后的目标币种整数分。** 例如假设AUD主币、原始1000分，上述EUR展示600分、USD展示667分；切回AUD仍是1000分，不从已换算的600分继续乘汇率。

数据库原价不变，切换币种不更新商品价格表、不改SKU价格。SDK先校验整数分、有限正汇率及安全整数范围；缺失exchangeRate沿用既有默认1策略，不承诺它等于最新有效汇率。SDK当前按实例缓存币种数据，没有定时刷新汇率、refreshRates或全局跨窗口自动同步接口，不能自己编造这些方法。

#### 5.1.2.3 必须理解的SDK方法

| 方法 | 返回/用途 | 注意 |
|---|---|---|
| `await sdk.currency.list({signal})` | `{currencies,defaultCurrencyCode}` | 用来画下拉。列表项是接口原始币种，不保证包含SDK计算的conversionRate |
| `await sdk.currency.getCurrent()` | 当前选择币种，含conversionRate | 新联动统一读取；返回副本，不通过修改对象来切换 |
| `await sdk.currency.getDefault()` | 兼容入口，2.15中同样返回当前选择 | 不是固定“数据库主币”，不能拿它当原订单币种 |
| `await sdk.currency.setSelected(code)` | 切换后的币种 | code必须是本店可用币种；不存在/停用或汇率无效会拒绝。不要传币种对象 |
| `sdk.currency.convertMinorUnits(baseCents, currency)` | 换算后整数分 | currency应来自getCurrent/getDefault/setSelected；不要直接传list中的原始项导致conversionRate缺失 |
| `sdk.currency.formatMoney(cents,currency,locale?)` | 展示字符串 | 只格式化，不自动换汇；USD 固定使用 `en-US`，例如 `$1,234.56`。其他币种按传入或默认语言格式化，不保证沿用自定义 symbol 或 format。 |
| `await sdk.currency.bindPrice(element,baseCents,{signal,locale})` | `{update,dispose}` | 自动监听当前币种并更新element.textContent。绑定的必须是原始主币金额 |
| `binding.update(newBaseCents)` | 同步更新金额及文字 | SKU/数量/折扣展示数据改变时仍由组件提供新的原始金额，不是自动侦测DOM |
| `binding.dispose()` | 解除绑定 | 也可传组件signal；onCleanup注册dispose更明确，不销毁共享SDK |

**setSelected会发currency:changed，直接调用events.emit('currency:changed',...)不会真正切换SDK状态。** 该事件只用于通知，不是设置入口。切换到相同code通常不重复发通知。

#### 5.1.2.4 页头：统一货币下拉

同页各组件共享SDK2.26.0的context.sdk和币种事件。页头不创建额外SDK，不自行计算各商品价格。以下HTML与JS成对使用；代码需要实际加载SDK2.15。

```html
<label>Currency <select data-currency-select disabled></select></label>
<p data-currency-status role="status">Loading currencies…</p>
```

```javascript
// example: currency-selector
const {root, sdk, signal, onCleanup} = context;
const select = root.querySelector('[data-currency-select]');
const status = root.querySelector('[data-currency-status]');
let changing = false;
select.addEventListener('change', async () => {
  if (changing) return;
  changing = true; select.disabled = true; status.textContent = 'Updating currency…';
  try {
    const next = await sdk.currency.setSelected(select.value);
    if (!signal.aborted) { select.value = next.code; status.textContent = ''; }
  } catch (error) {
    if (!signal.aborted) {
      try { select.value = (await sdk.currency.getCurrent()).code; } catch { /* 保留错误状态 */ }
      if (!signal.aborted) status.textContent = 'Currency could not be changed.';
    }
  } finally {
    changing = false; if (!signal.aborted) select.disabled = false;
  }
}, {signal});
try {
  const result = await sdk.currency.list({signal});
  const current = await sdk.currency.getCurrent();
  if (signal.aborted) return;
  select.replaceChildren();
  for (const item of result.currencies.filter(item => item.status === undefined || item.status === 1)) {
    const option = document.createElement('option'); option.value = item.code;
    option.textContent = item.code; select.append(option);
  }
  select.value = current.code; select.disabled = select.options.length === 0;
  status.textContent = select.options.length ? '' : 'No currencies available.';
  onCleanup(sdk.events.on('currency:changed', value => {
    if (!signal.aborted) select.value = value.code;
  }));
} catch (error) {
  if (!signal.aborted) { select.disabled = true; status.textContent = 'Currency switching is unavailable here.'; }
}
```

初始化不自动切到列表第一项，尊重getCurrent已经恢复的访客选择。下拉列表可以隐藏禁用币种，SDK仍会再次验证。SDK list和当前选择初始化可能分别取一次币种表，不承诺list与getCurrent这两种入口只发一次请求；切换后转换使用SDK已缓存数据，不要为每个价格或每次按钮点击重复请求汇率。

#### 5.1.2.5 与价格有关的组件必须如何接入

##### 5.1.2.5.1 先识别金额来源，不能所有数字一律换汇

| 组件/金额 | 数据类型 | 应怎么做 |
|---|---|---|
| 商品卡片、商品轮播、列表、详情、推荐商品 | SKU price/originalPrice、minPrice等主币整数分 | 用bindPrice自动更新；或者在currency:changed时用convertMinorUnits＋formatMoney重绘 |
| 商品最低/最高价、划线原价 | 多个主币金额 | 每个独立价格节点分别绑定，保留原始金额，不只更新现价符号 |
| 本地主币商品行小计 | 原始单价×数量 | 组件校验整数运算，更新binding.update(baseUnitPrice*quantity) |
| 页头购物车、购物车页的snapshot | unitPriceCents/subtotalCents已是选择币种整数分 | 变化后重新snapshot，然后只formatMoney；不能再次convertMinorUnits；改数量后必须重新 snapshot 重绘行金额（unitPriceCents × quantity）与小计，不能沿用旧金额 |
| 商品价格筛选条件 | 接口约定的价格单位和币种 | 不把显示币种金额直接当主币参数发送；先明确筛选接口契约，SDK没有现成反向换算方法 |
| 服务器结账quote | 当前quote.currency下的已报价金额 | 显示该币种金额；币种变化必须使报价失效、阻止下单并重新按服务端规则计算 |
| 运费、优惠金额、税、邮包险 | 取决于业务接口；通常属报价上下文 | 核对接口单位和币种，不独立把旧报价乘汇率后冒充新报价 |
| 已有订单、支付结果、退款、订单列表和详情 | 订单原币种整数分 | 保持订单currency，仅formatMoney；不能绑定成跟页头切换的“商品原价” |
| 尚未支持的业务数据/未知币种金额 | 契约不明 | 明确报告缺契约，不能猜来自USD、主币或当前展示币种 |

支付结果使用 `OrderController.paymentResult` 的 `status`。共享后端按当前店铺返回订单状态（实际线上版本需以目标环境部署为准），`msg` 只在渠道缓存状态与订单一致时补充。组件应按状态判断是否继续轮询，保留已发货和已送达等履约状态。

**外部AI生成任何商品价格组件，都应主动处理金额单位、换算、币种切换和生命周期，不能只改币种符号。** “检测到页头汇率转换”的正确含义是共享 SDK 存在币种联动方法，并读取其当前选择；不要查询页头 CSS、按钮或组件 Key。无论币种下拉是否显示，价格初始化都使用当前选择（可能来自访客已保存偏好），再通过 bindPrice 或 currency:changed 跟随切换。不自动调用 setSelected 切回列表第一项，也不另建 createSdk。 接口已提供主币原价时，不需要每个组件自己请求另一个汇率接口，统一使用SDK。本包原有的静态展示例子没有商品价格，不要求强加货币绑定。

##### 5.1.2.5.2 推荐：绑定原始金额，交给SDK自动更新

```html
<p>价格协议示例（原始主币金额为1000分，不代表真实商品）</p>
<strong data-bound-price>—</strong>
<p data-price-status role="status"></p>
```

```javascript
// example: currency-price-binding
const {root, sdk, signal, onCleanup} = context;
const element = root.querySelector('[data-bound-price]');
const status = root.querySelector('[data-price-status]');
try {
  // 1000仅是协议演示。真实组件用已查到的sku.price，不用默认值假装真实价格。
  const binding = await sdk.currency.bindPrice(element, 1000, {signal, locale:'en-US'});
  onCleanup(binding.dispose);
  if (!signal.aborted) status.textContent = '';
} catch (error) {
  if (!signal.aborted) status.textContent = 'Price is temporarily unavailable.';
}
```

在真实商品的SKU切换回调中调用`binding.update(nextSku.price)`；数量变化时调用`binding.update(nextSku.price * count)`并先校验整数数量、库存与安全金额。商品数据刷新后仍需更新绑定；bindPrice只负责币种变化，不会自己查询商品。不要在每次重绘时又新增一份绑定而不释放旧绑定。

一张卡片现价和划线原价需要两份绑定，列表每个价格节点各有绑定；列表重建前dispose旧绑定，组件销毁时释放全部。不要绑定包着图标/按钮/其他文案的父元素，因为bindPrice会设置整个element.textContent。

##### 5.1.2.5.3 自己绘制价格时的等价规则

适用于一个节点要组合“最低价—最高价”、复杂价格排版等情况：先getCurrent，保存原始主币金额；事件发生后重新getCurrent并按原始值换算、格式化。监听用`onCleanup(sdk.events.on('currency:changed', refreshPrices))`，refreshPrices必须实现异步失败/销毁与过期结果保护。**不能既用bindPrice自动换算同一金额，又在事件里给它传换算后的金额。**

旧 SDK 2.13/2.14 本身不具备完整的选择状态和绑定协议；当前商城入口加载 2.19 后可提供这些方法，新组件可显式声明已获支持的2.19；目标环境仍须同步部署导入与运行资源。运行能力、最低依赖声明、后台能否导入须分别核对，不能把它们等同。

#### 5.1.2.6 购物车、结账与历史订单特别规则

1. 购物车的snapshot已经换算；切换后读取新snapshot，重画商品现价、赠品划线原价和小计。赠品实际行价保持零；划线basePrice是主币原价，需要转换一次。
2. 当前默认页头及购物车页已监听 currency:changed 并刷新 snapshot；历史页头、购物车或其他价格组件仍须逐个检查。发了事件不等于任意旧 DOM 自动变化，不能只新增货币下拉却说全店已经联动。
3. 结账不能只替换文字。当前单页/分页组件监听到currency:changed会使当前访问/报价失效、阻止继续下单并提示重新加载；它们尚未实现无刷新重建整份结账报价，不能在AI文档中承诺已有此功能。
4. 已创建的初始化单、待支付单、支付中订单、成功订单均使用各自订单币种。不得因显示币种切换重写旧订单金额、重复创建订单或重复支付。
5. 订单列表和详情等显示`order.payAmount`时，用`sdk.currency.formatMoney(order.payAmount,{code:order.currency})`；不调用convertMinorUnits，也不绑定成随页头选择变化的商品价格。
6. sdk.currency不是最终成交计算器；优惠码、自动优惠、运费、税费、险费、支付渠道支持币种等必须经原服务端流程校验。浏览器看到换算后的数字不代表订单或支付成功。

#### 5.1.2.7 存储、刷新与预览

- 真实商店的手动选择按shopId隔离存储；不同商店不互相继承。缓存是浏览器展示偏好，不作为服务器租户或订单货币的权威来源。
- 普通装修预览不读取/写入访客的币种偏好，只保存在当前SDK实例内；完整iframe重建或刷新后不保证恢复上次试选。
- 临时入口不持久化，也不会因此获得加购/支付权限。
- SDK.dispose会释放价格绑定；组件只能释放自己的binding/事件，不调用共享sdk.dispose。
- 模板演示、组件库演示不等于普通装修预览。接口不存在或模拟代理抛错时，保留布局与说明，不改成直接请求汇率服务来绕过限制。
- 同版组件共享币种状态，不再维护跨SDK实例同步；不同iframe/不同页面不是实时共享同一事件总线。SDK当前不提供跨标签页货币自动通知保证。

#### 5.1.2.8 常见错误与验收

| 错误 | 正确做法 |
|---|---|
| 页头改EUR，价格只是把$改成€ | 用原始金额调用SDK换算或bindPrice |
| 用list里的币种直接convertMinorUnits | 先getCurrent/setSelected得到含conversionRate的币种 |
| USD→EUR→AUD越切越不对 | 每次从原始主币整数分算，不从上一次显示值算 |
| 将bindPrice的金额传成12.99 | 传整数分1299；元仅用于最终显示或接口另有约定时显式处理 |
| snapshot已经有金额，再转换一次 | snapshot只格式化；需要新币种金额时重新读取snapshot |
| 只在初始化时getDefault一次 | 绑定价格，或监听currency:changed后重画 |
| 卸载重装组件后多次更新 | signal/onCleanup释放binding和events.on返回的函数 |
| 直接发currency:changed想切换 | 调setSelected；事件不能代替状态更新 |
| Schema写2.14却使用bindPrice | 声明实际要求的2.15并先补齐导入支持，不能伪装版本 |
| 对历史订单也跟着换币种 | 保留order.currency及原金额 |
| 汇率失败就编一个正常售价 | 说明不可用/按已有明确降级策略，不能把猜测金额用于支付 |

验收清单：本店可用币种过滤、禁用/未知币种拒绝、主币与初始展示币不同时的交叉换算、多次切回不漂移、现价/原价/区间价、SKU和数量更新、游客选择恢复、跨店隔离、普通预览不持久化、节点重建/组件销毁、购物车不重复换算、报价失效阻止付款、历史订单不改币种、SDK版本实际加载与导入白名单。不把文档例子当成已完成全部业务组件迁移。

### 5.1.3 全局翻译接入：组件不逐个请求，异步内容也要参与

商城翻译由店铺启用的「翻译V2」统一处理。1.4.0 起无会话偏好时按浏览器语言自动翻译，适用于已发布的 V1 和 V2 商城，旧 GTranslate 已下架。启用后，可翻译的界面文字包括结账、账户、订单、购物车、表单标签和购物车抽屉。组件继续渲染原文，通过价格和隐私标记保护金额与私人字段。组件不自行装载翻译引擎，也不依赖未公开的 SDK 翻译接口或事件。

#### 5.1.3.1 “检测到启用就翻译”怎样实现

- 系统负责判断插件是否启用并统一加载；组件只渲染原文。启用插件、引擎已就绪且目标语言与原文语言不同时，由全局引擎翻译当前文档中的可翻译内容；未启用、仍为原语言或加载失败时保持原文。
- 不需要每个组件查询插件列表、请求翻译接口或轮询检测；不要根据浮窗是否展开、`body.gt-on`、选择器 DOM、`document.lang` 或某个 window 变量就认定翻译成功。浮窗收起只影响选择器显示，不等于停用翻译。
- 不创建第二套 GTranslate 配置/实例，不覆盖全局语言，不在组件初始化或接口返回后调用 `doGTranslate` 反复触发整页翻译，不直接读取插件内部存储、cookie 或 translator 私有对象。
- 源文和语言偏好由店铺插件处理。翻译V2 无会话偏好时按浏览器语言自动翻译；顾客手动选择后在同一店铺会话内沿用，手动改回原文会避免再次自动切换，失败时恢复原文。
- 悬浮球支持拖动和 73 种语言，可按语言本名、中英文名称或代码查找。商家可多选置顶语言并设置悬浮球和菜单的主题色。
- 松手后，悬浮球吸附到最近的左边缘或右边缘，记住位置并在窗口调整后保持同侧。聚焦悬浮球后可用方向键移动。

#### 5.1.3.2 异步加载文字的强制规则

异步商品、菜单、分页、弹窗和状态文字进入商城页面普通 DOM 后，由启用的翻译插件处理。实际翻译取决于目标语言、可见性、远程服务和网络。`notranslate` 或 `translate="no"` 会保护相应子树。TranslateV2 也识别 `data-translate-private`，组件应给联系方式、私人订单信息及用户产生的受保护内容加上这个标记，只标记包含这些值的节点。

1. 通过共享 context.sdk 取业务数据，回包后在 context.root 范围内创建普通元素/文本节点，使用 textContent 或安全 DOM 构造；不要把需要翻译的文字只画到 canvas、写在 CSS content、封进图片、Shadow DOM 或自行新建 iframe。平台中间预览本身是 iframe，插件必须在该商城文档内由宿主加载，不能依赖父工作台翻译它。
2. 新增内容保持原文；不要读取已翻译 DOM 后保存为参数/业务数据，再拿译文发给接口。SKU、ID、路由和价格状态以 JS 原始数据为准。
3. 普通标题、说明、表单标签和导航文字保持可翻译。金额和币种代码使用独立元素并局部排除，例如 `<span data-price class="notranslate" translate="no"></span>`。订单编号、邮箱等私人字段使用独立元素和 `data-translate-private` 或 `translate="no"`。
4. 不为翻译新增逐组件 MutationObserver、轮询定时器或整页重绘。引擎可能包装/替换文字节点，不依赖原 textNode 身份、子节点数量、译后 innerHTML 或按钮文字判断逻辑；监听放在稳定按钮/容器上，使用 data-* 标识动作，避免翻译触发组件再覆写原文的循环。
5. loading、失败重试、空数据和新一页商品也需可翻译。不要频繁重复写入没有变化的原文；组件销毁后中止自己的请求和监听，不销毁共享翻译插件、不访问 parent.document。

异步内容与价格联动的配套示例（代码片段，不是完整导入 JSON；运行需共享 SDK 的 bindPrice 能力，导入版本限制见第 5.1.2.1 节）：

```html
<article>
  <h3 data-name>Loading product…</h3>
  <p data-note>Product details will appear here.</p>
  <span data-price class="notranslate" translate="no">—</span>
</article>
```

```javascript
const {root, sdk, signal, onCleanup} = context;
const name = root.querySelector('[data-name]');
const note = root.querySelector('[data-note]');
const price = root.querySelector('[data-price]');
// params.productRouteName 来自当前店铺商品选择器或已核实路由，不使用数字 ID 拼链接。
if (typeof sdk.currency?.bindPrice !== 'function') {
  note.textContent = 'Currency support is unavailable.';
} else {
  try {
    const product = await sdk.product.detail({routeName: context.params.productRouteName}, {signal});
    if (signal.aborted) return;
    name.textContent = String(product.name || 'Product');
    note.textContent = 'Choose your preferred options.';
    // 只给专用金额节点绑定原始主币整数分；名称和说明继续参与全局翻译。
    const binding = await sdk.currency.bindPrice(price, Number(product.minPrice), {signal});
    if (signal.aborted) { binding.dispose(); return; }
    onCleanup(binding.dispose);
    // 实际 SKU 切换后用 binding.update(nextSku.price)，不传已换算的金额。
  } catch (error) {
    if (!signal.aborted) note.textContent = 'Unable to load product. Please try again.';
  }
}
// 不调用翻译接口：异步 textContent 更新由已启用的全局引擎观察并翻译。
```

#### 5.1.3.3 验收与故障定位

- 未启用插件时原文与交互正常；启用并手动选择另一种语言后检查首屏、异步回包、分页/更多、菜单展开、弹窗和错误提示；检查语言切回原文后重新加载异步内容。
- 切换语言前后都验证图片/链接、加购、SKU、点击事件和移动端交互；价格不让翻译改写币种代码，页头切换币种后价格仍按 SDK 换算，不把“选语言”当作“选币种”。
- 异步未翻译时依次核对：插件确实在当前路由/商城文档启用、引擎已加载且选了目标语言、节点可见并位于普通 body DOM、祖先未禁止翻译、网络/CSP 请求可用。插件就绪是异步过程，不用固定 sleep 或反复调用整页翻译掩盖故障。
- 不能承诺图片内文字、全部 HTML 属性、第三方支付 iframe 或独立 Shadow DOM 都能自动翻译；这些需求需单独核对，不偷偷降级。
- 外部试稿若未接入真实插件，写明“仅模拟语言切换，真实全局插件及异步翻译待验收”。JSON 解析或观察器测试通过，不等于远程翻译服务、手机端或线上店铺已验收。

<a id="address-countries"></a>

### 5.1.4 地址表单：完整国家/地区列表（SDK 2.19.0）

2026-12-01 新增。后端提供完整 ISO 3166-1 alpha-2 国家/地区字典，当前运行 JDK 返回 **249 项**。它是地址参考数据，不是店铺配送白名单，该list接口本身不含州省/城市/邮编；州城市另用SDK2.20的states/cities，见下方专题；不提供街道地址自动补全服务。无需新增数据库表或调用第三方国家接口。

| 项目 | 约定 |
|---|---|
| HTTP | `GET /api/country/list`（Spring 实际映射 `/country/list`） |
| operationId | `CountryController.list` |
| 便捷方法 | `await context.sdk.country.list({signal: context.signal})` |
| 强类型控制器封装 | `await sdk.controllers.CountryController.list({}, {signal})` |
| 通用封装 | `await sdk.api.call('CountryController.list', {}, {signal})` |
| 参数与权限 | 无参数、无顾客登录要求、无分页；公共字典不接受商店ID来裁剪列表 |
| 返回值 | SDK解包后的 `Array<{code:string,name:string}>`，不是records/list分页对象 |
| 字段 | `code`为两位大写ISO代码，例如GB、US、CN；`name`固定英文显示名，可由全局插件翻译 |
| 默认值 | 国家列表不替用户选国家；表单保留自身已有默认值或有效回填值，不能擅自改成列表第一项 |
| 运行版本 | country.list从2.19提供；当前宿主为2.22，声明只用list可保留2.19，需要州城市查询则声明2.20；旧环境须先部署 |

原始HTTP响应（仅节选展示字段；实际接口返回完整249项）：

```json
{
  "code": 200,
  "msg": "success",
  "data": [
    {"code": "CA", "name": "Canada"},
    {"code": "GB", "name": "United Kingdom"},
    {"code": "US", "name": "United States"}
  ]
}
```

组件取数据并填充现有下拉框：

```javascript
const {root, sdk, signal} = context;
const countrySelect = root.querySelector('[name="shipping_country"]');
const previous = countrySelect.value;
const countries = await sdk.country.list({signal});
if (signal.aborted) return;
countrySelect.replaceChildren(new Option('Select a country or region', ''));
for (const country of countries) {
  countrySelect.add(new Option(country.name, country.code));
}
countrySelect.value = countries.some(row => row.code === previous) ? previous : '';
// 业务组件把 countrySelect.value 映射到 shippingAddress.country；不可把name当提交值。
```

上面是成功路径片段；完整的初始化、能力检查、失败重试、禁用状态和双地址示例见 [v2-open-country-fields.json](examples/v2-open-country-fields.json)。该完整标准JSON包含HTML/CSS/JS/默认值/Schema，可在同步部署2.19支持后导入；示例只提供国家选择，不创建订单，也不会自动装进默认组件库。

**外部组件作者必须遵守：**

1. 有国家/地区选择的地址表单默认使用本接口，不再手写61项“常用国家”、从浏览器语言推断全集，或从物流方式的countries字段拼接选项。不要自行fetch/XHR/axios；从当前实例的共享context.sdk调用。
2. 收货、账单地址共用一次返回的数据，但各自保存选中值；只有表单已有“账单同收货”规则开启时才同步。API加载完成时保留有效回填，不触发无关地址、付款或埋点变更。
3. 下拉显示name、option.value保存code。业务提交字段仍分别为shippingAddress.country和billingAddress.country；顾客资料接口的shippingCountry、管理后台表单等按各自契约映射，不能直接把示例表单name或完整字典提交为订单。
4. 加载失败显示英文提示和重试，不静默退回不完整列表；组件销毁后不更新DOM。并发重试需防旧响应覆盖新选择；可在本实例复用结果，不把含signal的共享请求取消逻辑串到其他组件。
5. 若用自定义国家弹层包住原生select，必须同步异步更新后的options、value和disabled，并在销毁时移除观察器/弹层。账单开关后不能出现“原生select已可用、可见按钮仍禁用”，重试成功也不能仍只显示旧选项。
6. 选中某国家不等于支持配送。国家变化仍走原配送过滤、优惠/税费/运费险报价失效及重算流程；没有可用物流时不得因为字典包含该国家就强行允许下单。不要新增物流覆盖或改订单状态机。
7. 全局翻译可以翻译name显示文字，不能改变code、option.value、表单JS状态、订单/物流接口参数。工作台操作标题继续中文，商城内容按原设计语言。
8. 正常商城、可信装修预览和临时只读入口可读取这一项公共数据，不因此开放其他私有数据或交易。独立模板/组件库模拟SDK如未实现country.list，须显示能力说明或由宿主补齐，不能偷偷直连或冒充真实数据。

验收：收货和账单均显示完整集合；检查原61项以外的地区、英文名称与代码对应、回填/默认值、两地址独立、同地址开关、接口失败与重试、节点重建/取消、手机弹层，以及不可配送国家仍不可提交。不要把249写成组件永久固定上限；完整来源以后端标准字典为准。

#### 州/省与城市文本框联想（SDK 2.20.0）

使用country.states({country,query,limit},options)、country.cities({country,stateId,query,limit},options)。必须保留手填，国家变化清理旧州/城市，州修改解除旧ID，防抖、取消与迟到响应隔离；订单state/city继续提交文本。国家全集来自JDK，州城市来自本地固定开源快照，不依赖第三方API或Google密钥，不提供街道、邮编补全。地区ID仅用于筛选，不是业务ID。

完整数据来源、接口字段和响应案例、归属判断及部署说明见[国家与州城市接入文档](address-regions-guide.md)，完整标准JSON见[州城市联想示例](examples/v2-open-region-fields.json)。运行SDK及导入声明用2.20.0，保留ODbL署名。两种结账UI已获确认并同步原r001正式033/034组件SQL，18155直接读正式冻结目标；尚未执行业务库或部署，不能称线上已生效。

<a id="component-plugin-slots"></a>

### 5.1.5 组件插件插槽规范：预留位置，不移动现有插件

新交付组件的必留槽名、语义位置、可选槽及豁免类型以[公开指南的组件插槽分类表](component-shared.md#component-plugin-slots)为准。以下记录通用宿主边界和原有插件位置保护规则。

2026-12-01 用户确认的后续开发规则。本节规定以后新建、转换和改造组件时的扩展方式；本轮只补充文档，不表示现有组件已全部增加插槽，也不表示新增插件、业务上下文或多实例挂载协议已实现。不得因此修改已交付组件、插件位置、SDK、工作台或SQL。

**位置不变是首要约束：**新增插槽只提供可选的挂载目标，不自动吸附、重排或迁移任何现有插件。已启用插件的slot、路由范围、浮动/固定定位、锚点、层级及既有排序均保留；不能把客服、翻译、年龄确认、运费险等插件顺手移到新组件内部，也不能用“有新插槽”作为重新计算位置的依据。只有后续明确配置为该槽位的插件才使用它；若任务要求迁移已有插件，必须另有用户授权。

#### 组件作者必须遵守

1. 所有后续组件交付都要考虑并说明插件扩展位置。内容/业务组件在合理的语义位置预留稳定空容器，例如价格后、规格后、主要操作区后、正文后；不把促销、附加服务或推荐等未来扩展永久写死在主体代码里。纯装饰、间隔等组件不为了凑数量添加无意义布局，应明确其无内部业务插槽，按已有外层扩展能力处理。
2. 使用现有宿主支持的`data-plugin-slot="槽名"`，或已存在的`id="slot-槽名"`；槽名采用清楚、稳定、与业务位置一致的英文标识。外部交付说明列明槽名、所在位置、是否页面唯一和提供的数据。清单写入已有description或交付说明，不新增解析器未支持的slots/pluginSlots等组件JSON根字段。
3. 空槽不设置占位文字、边距、内边距、边框、最小高度或定位层，未启用插件时不得改变组件尺寸、间距、滚动或点击。CSS限定在组件自身范围，不能通过全局[data-plugin-slot]样式移动其他插件。
4. 插槽容器尽量保持稳定，只更新主体所需节点；不能频繁innerHTML重绘整个含插件区域、复制插件DOM或主动销毁共享插件。插槽确需重建时，由宿主按其生命周期卸载/重新挂载，核对是否影响插件状态和位置。
5. 插件明确指定的目标不存在时不偷偷回退到页头、页尾、page-bottom或其他同类插槽；不从组件中更改插件manifest、slot、priority或商店启用配置。既有未指定slot的插件继续沿用宿主原有默认映射，不因新增插槽改变行为。
6. 主体组件通过context.sdk/componentTools.api获取业务数据，插件由统一宿主按已启用清单加载。组件不自己插入插件脚本、不自行fetch、不绕过路由、商店作用域、会话或已有业务权限。已有翻译、币种及运费险接入约定继续有效，不在新槽重复挂载同一个功能。

平台内置单页与分页结账由 V2 页面装配器统一加载 XCOTTON 展示资源 `assets/shipping-insurance/6/checkout-details.js`。该资源复用本店的邮包险启用配置和结账报价，提供投保开关、状态提示及保障详情。卡片使用独立的 `xcotton-*` 类名和限于结账组件的样式，报价刷新时按最长状态预留单行宽度。详情弹窗随内容撑开，正文溢出时在视口 90% 高度以内滚动，理赔入口保持可见。自定义结账组件继续遵循自己的正式业务能力与插槽约定，无需引用该展示资源。

单个商品详情页面可采用以下**后续预留示例**，不是宣称当前默认详情已包含这些容器：

```html
<!-- 分别放在价格、规格和主要操作区域之后；没有插件时保持为空。 -->
<div data-plugin-slot="product-detail-price-after"></div>
<div data-plugin-slot="product-detail-variants-after"></div>
<div data-plugin-slot="product-detail-actions-after"></div>
```

插件若明确要展示在价格后，其已有插件manifest可声明以下片段；这是**插件配置**，不放在组件JSON根对象里，不修改其他插件的配置：

```json
{"slot":"product-detail-price-after"}
```

#### 多个插件、多个预留位置与性能

- **可以多留合理位置，不按插件数量限制槽位。**按组件结构在标题前后、价格后、规格后、主要操作区前后、正文前后等有实际扩展意义的位置预留；不机械地给每个节点添加插槽。新增槽只作为后续可选位置，不改变现有插件的位置和配置。
- **同一位置的多个不同插件可共用一个槽，不同位置分别留槽。**例如优惠提示与积分提示都需要位于价格后时，可各自明确配置`product-detail-price-after`；购买按钮后的附加服务则配置另一个槽。宿主将不同插件作为独立节点追加到目标容器，插件不得覆盖槽的全部innerHTML、删除其他插件或接管整个容器。
- 沿用宿主既有priority及排序机制，不从组件中改写已有顺序，也不把修改priority描述为已挂载节点自动实时重排。共享槽的普通内容采用正常文档流，非空时才设置必要间距；样式只作用于自身，不覆盖插件的浮动、固定定位、层级或内部布局。现有浮动插件不因新增共享槽迁入组件。
- **预留空槽仅使用轻量空DOM。**空槽不加载插件脚本、发起接口请求、创建逐槽定时器、观察器或事件监听，不预取所有未来插件；只有已启用且满足现有路由与权限条件的插件才由统一宿主加载。不得为预留位置增加持续轮询或高频全页面扫描；也不能仅凭多留几个空节点承诺性能零开销。
- 槽容器保持稳定，避免重绘时反复卸载、加载插件。不同插件分别维护自己的状态和清理逻辑，停用或移除一个只清理自身资源，不删除其他插件和槽容器。需要新增宿主监听或扫描时，应单独核对触发频率和范围。
- 当前仍为**每个插件ID单实例，同名槽只取页面第一个匹配容器**。多个不同插件共用一个槽，不等于同一插件能在多个槽重复实例化；需要多实例或重复商品卡片支持时，先实现实例协议，不能复制同名槽或插件DOM代替。

验收除原有位置保护外，还要覆盖：多个空槽时布局与未预留前一致、无新增网络请求或逐槽后台任务；两个不同插件共槽、两个插件分槽、移除其中一个及全部移除后的空槽收起；检查移动端布局和挂载/清理次数。性能是否可接受以实际页面核对为准，不为凑数量无限增加节点。本轮仅明确后续规则，不表示已修改存量组件或宿主实现。

#### 业务数据与当前宿主边界

- 当前plugins.ts支持通过插件的slot或manifest.slot查找data-plugin-slot，并提供addAction/addFilter/doAction等通用钩子。通用钩子存在不代表已有商品专属上下文协议；不得编造sdk.plugins.mountSlot、registerSlot、productChanged等方法或已发布事件名。
- 当前同名槽只取页面第一个匹配容器，每个启用插件ID只挂载一个实例。不能在每张商品卡片复制同名槽后声称插件会逐卡挂载。确需多个商品详情、重复卡片或实例级插件时，先明确并实现实例归属、选择和清理协议；未支持时说明能力缺口，不能随意挂到第一个或覆盖别的插件。
- 商品促销等需要当前商品、SKU、数量的功能，还必须有明确的数据传递和状态变化约定。后续实现时要保证插件后加载也能读到当前快照，规格/数量/币种变化时更新，切换商品后旧数据失效，组件销毁后取消自己的监听。当前通用插件上下文不自动提供这些字段；不能仅留空div就宣称促销已经接通。
- 促销插件展示信息，最终价格、优惠资格及费用仍走已有后端报价/订单规则，不从插件DOM读取金额作为下单依据。新增业务必须先有真实SDK/API契约，不能由组件伪造后端能力。
- 当前宿主对预览中的非内置插件仍有加载筛选。新增插件的真实预览应按实际已实现的宿主策略对接，不能为了显示效果擅自放宽权限或开放私有数据；孤立样例应注明模拟状态。这不改变用户已确认的预览购物规则，也不增加统一购物禁用。

**交付验收：**无插件前后布局一致；已有插件位置、浮动、层级、路由范围及排序不变；仅明确指定新槽的插件出现在目标处；缺槽不误挂；异步加载、商品/SKU变化、响应式、重绘和清理正确；多实例不混数据；最终交付说明区分规则、实际已预留的位置、已实现的数据协议和已部署状态。

<a id="checkout-component"></a>

### 5.1.6 结账组件：同页支持购物车结账与拉单链接

同一个 `/checkout` 页面、同一个结账组件可以处理多个入口。已上线的分页 `classic-checkout` 就是双模式组件。直接从购物车进入时读取顾客购物车，打开 Admin2 拉单链接时使用该店的订单草稿；两种模式可共用页面结构、商品摘要、配送和付款区域，各自通过对应的 SDK 方法取数据和提交。

| 入口 | 初始化判断 | 数据来源 |
|---|---|---|
| Admin2 拉单链接 | `sdk.checkout.assisted?.enabled() === true`，先进入此分支 | `sdk.checkout.assisted.get()` 返回的同店草稿 |
| 弃单恢复链接 | 拉单模式未开启，且有 `recoveryOrderNo` / `recoveryKey` | `OrderRecoveryController` 读取原单 |
| 普通购物车结账 | 其余常规访问 | SDK 的顾客购物车与普通结账能力 |

识别到拉单入口后，即使链接过期、无效或读取失败，也留在拉单模式展示对应状态。普通顾客仍通过原 `/checkout` 地址正常结账。

#### 购物车结账与弃单恢复

普通商城结账使用 SDK 的购物车、地址字典、配送、报价及下单方法。绑定实际选中的 SKU 和数量，按当前币种展示服务端报价。地址、配送、优惠、保险或币种变化后，使旧报价失效并等待新的报价。提交前复核库存、优惠及应付金额，提交中禁用重复操作。已发起且结果未知时，用既有订单号查状态和决定是否继续支付。

弃单恢复沿用 `recoveryOrderNo` / `recoveryKey` 与 `OrderRecoveryController` 的契约。运营发出的拉单结账链接使用下文的 `sdk.checkout.assisted`。两条流程各按自己的订单来源、状态和权限进入，恢复流程要保留原订单及购买项。

#### 普通结账埋点

统一通过 `sdk.tracking.track(eventType, data)` 上报。SDK 负责会话、访客 ID 和像素分发。运行时自动记录页面浏览，同一业务动作只调用一次 tracking。组件的埋点失败按非阻塞处理，保持报价和付款结果独立。

| 事件 | 触发节点 | 数据 |
|---|---|---|
| `checkout_start` | 实际进入结账，完成购买项快照读取后 | `items: [{ skuId, quantity }]`，以及 `itemCount`、`currency`、`payAmount`。SKU ID 用字符串，数量用整数。只发送购买行，排除赠品。此处 `payAmount` 是进入结账时的商品小计 |
| `contact_submit` | 联系信息通过当前表单校验 | 可发 `hasPhone: boolean`。姓名、邮箱、电话和完整地址只走业务表单，不进入埋点 |
| `address_add` | 收货地址校验通过 | `country` 为大写两位国家代码 |
| `shipping_select` | 配送确认，且当前地址和配送方式已有有效报价 | `methodId`、`payAmount`、`currency`。此处金额取报价的 `originalShippingFee` |
| `payment_attempt` | 通过最终库存、报价和重复提交校验，实际发起创建订单请求时 | `methodId`、`payAmount`、`currency`。此处金额取最终报价的 `payAmount` |
| `purchase` | 服务端确认订单付款成功 | 由服务端生成，付款页跳转、iframe 消息和浏览器结果页只用于查询或展示状态 |

所有埋点金额均使用当前币种的最小货币单位。分页结账在信息页校验通过时记录地址，在配送页确认有效报价并继续时记录配送。单页结账在收货字段有效时记录地址，在当前配送报价成功且方式实际生效时记录配送，包括使用有效的默认配送方式。优惠券刷新或相同配送重算不重复计为选择。确保同一会话里按「进入结账 → 地址 → 配送 → 支付尝试」记录，商品统计用 `checkout_start.items` 归集商品与 SKU 的结账会话。

#### 同一组件内的拉单模式

拉单指 Admin2 从同店待支付的订单草稿生成客户结账链接。装修页链接形如 `/checkout?checkoutLink=1#<订单号>.<凭据>`。由 SDK 识别链接模式、读取凭据、访问同源私有接口并保存在当前 SDK 实例内存。组件从 `sdk.checkout.assisted?.enabled()` 分流，始终通过 `assisted` 方法读取状态。凭据仅随 SDK 的私有 POST 发送，组件侧不解析或复制 fragment，也不写入存储、日志、埋点或第三方像素。真实链接只在正式 HTTPS 商城顶层页面使用，装修预览用隔离夹具。

1. 调用 `assisted.get()`。只有 `ready` 展示草稿商品、联系人、只读收货地址和草稿币种，默认展开商品清单。提交使用同一草稿；商品和地址由服务端保管，拉单页不用访客购物车、普通创单或弃单恢复接口替代。
2. 调用 `assisted.deliveryOptions()`，按返回值渲染配送方式和各自可用的在线付款方式。付款选项有 `icon` 时使用店铺配置的图标名称，多个名称由逗号分隔。默认选中返回顺序中的第一个配送方式及其第一个可用付款方式。配送改变时清除旧支付选择并选中新配送的第一个付款方式，使旧报价失效，再调用 `assisted.quote(shippingMethodId, insured)`。按最新响应显示配送费、税费、邮包险及应付金额；忽略被较新请求覆盖的报价。启用保险时沿用现有插件位置与 `checkout.insurance-choice` 事件，所选保费取同一份私有报价。
3. 顾客确认最新报价后，调用 `assisted.submit(paymentId, { shippingMethodId, insured, expectedPremium, expectedPayAmount })`。未投保的 `expectedPremium` 为 `0`，其余金额取最新报价的整数最小货币单位。服务端根据同店草稿重算价格、配送、税费和保险。金额或规则变化时刷新有效选项与报价，待顾客重新确认后提交。
4. `pending` 且带 `paymentUrl` 时，使用 `sdk.checkout.paymentTarget` 或既有继续付款入口处理支付。遇到 `processing` 或渠道结果未知时调用 `assisted.refresh()` 核对同一订单，暂停重复提交。对 `paid`、`closed`、无效或过期链接显示对应状态，清除此前渲染的私有字段。非 `ready` 响应只用于状态及后续支付动作。

#### `x-assisted-checkout` 能力声明与后台选路

完整实现双模式的结账组件，在标准组件 JSON 的 **`paramsSchema` 根级**声明 `"x-assisted-checkout": true`。它是组件能力元数据，值必须是布尔值 `true`。与 `paramsSchema.type`、`paramsSchema.properties`、`paramsSchema["x-editor"]` 同级，作者无需添加右侧面板开关或 `defaultParams` 值。

```json
{
  "paramsSchema": {
    "type": "object",
    "x-assisted-checkout": true,
    "properties": {}
  }
}
```

该片段仅展示声明位置，完整组件保留自身的字段与配置。声明前必须验证购物车结账正常、拉单读取同店草稿、配送与付款方式联动、确认报价后提交、过期或处理中仍留在拉单模式。

Admin2 只读取该店铺域名所使用装修的**已发布 `/checkout`**。当它启用一个已识别的结账组件，并且该组件声明了布尔值 `true` 时，链接指向这个店铺的普通 `/checkout`；无匹配、草稿未发布、组件未启用或声明缺失时，链接走独立收银台 `/api/assisted-checkout?checkoutLink=1#…`。分页 `classic-checkout` 是已上线的识别项，本地候选同时识别单页 `classic-checkout-one`，需要候选组件与后台变更一并正式发布才会对线上单页店生效。自定义 Key 可实现 SDK 分流，自动选路仍需后台显式支持对应 Key。

链接结账、装修预览和临时域名入口的访客埋点由当前 SDK 管住，组件不要自行补发购物车结账漏斗事件。拉单已付款记录由订单侧确认。

**版本与验收。** 拉单配送、保险报价及带确认金额的提交用 SDK 2.25.0。正式 HTTPS 的 `/checkout` 和独立收银台加载该运行版本。标准组件导入器当前的版本范围见第 5.2 节，需 2.25.0 能力的外部定制必须核对运行环境及平台发布链路。默认分页结账 r001 的拉单能力已部署。单页双模式、后台选路扩展与普通商城新版埋点均为本地候选。

联调时覆盖地址缺项、配送无报价、切换配送与保险、报价过期、重复提交、处理中查询、付款成功和失效链接。普通结账用同一浏览器会话对比 SDK 事件、后台漏斗及商品 SKU 明细；用两笔各含同一商品两个 SKU 的已付订单检查商品总行计两笔，分 SKU 的订单和件数保持各自口径。拉单试稿使用模拟草稿，正式支付用隔离订单验收。相关类型和返回值见 [SDK/API 参考](storefront-v2-sdk-api-reference.md#assisted-checkout-quote)。

<a id="sdk-version-boundary"></a>

### 5.2 SDK 版本边界

新制作的组件建议把 `minimumSdkVersion` 和 `x-editor.sdkVersion` 都写为 `2.26.0`。普通单组件 JSON 在个人库和组件中心导入时兼容旧版本、两处版本不同和缺省版本声明，导入后统一使用当前商城 SDK 2.26.0。已冻结组件仍按原文件校验。历史 SDK 清单供归档核对。

当前普通页面、结账、临时域名及商城预览统一SDK2.26.0，所有组件共享一个实例，不再按组件声明加载其他版本。见前文[单SDK运行契约](#mixed-sdk-contract)。

<a id="preview-params-contract"></a>

### 5.3 预览更新、旧参数兼容与组件销毁

`context.onParamsChange`是授权装修预览的可选宿主钩子，不是业务SDK方法，也不保证独立组件预览、普通访客页面或每个模拟器都提供。首次渲染不能依赖它；新代码优先显式接收`next`，让后续按钮事件也读取最新局部参数：

```javascript
// 当前实例保存最新参数；每次同步更新完成后才确认局部预览成功。
let params = context.params;
function render(next) {
  params = next;
  const title = context.root.querySelector('[data-title]');
  if (title) title.textContent = String(params.title ?? '');
  return true;
}
render(params);
if (typeof context.onParamsChange === 'function') context.onParamsChange(render);
```

桥17/runtime10的宿主在调用回调前更新本实例稳定只读参数视图。因此旧代码`const p=context.params`后在回调里读取`p.title`，或回调里重新读取`context.params`，都应读到本次新值；无需为此重写原JSON。仅适用于宿主已接入的预览更新链路，不承诺`const title=p.title`、`{...p}`、`Object.assign({},p)`等单独保存的旧值会自动更新。不要修改/删除/冻结参数对象或给它加原型；嵌套对象也只读使用，不依赖原地修改。`0`、`false`、空字符串、空数组和字段移除应按字段语义处理，避免用`||`把合法零值替换成默认值。

新原生组件需要候选局部预览时，在内部元素声明`data-shopcc-live-params`。已保存的`custom-inline-*`实例由宿主接通作者明确注册的同步回调，无需改Key或另加标记；没有回调仍完整预览，绝不自动重放任意自定义初始化。普通受保护结账/账号等保持完整预览；带`data-shopcc-product-config-live`的`v2-default-product-detail`仅允许自己的专属配置回调，不重放商品初始化。不要靠改Key绕过边界。

**回调返回值只决定宿主是否接受本次局部更新，不是接口取数完成信号。** 当前 runtime10 的实际行为如下：

| 回调结果 | 宿主行为 | 作者责任 |
|---|---|---|
| `true`，或正常同步结束（undefined） | 保留当前实例及新参数视图 | 已同步更新展示，或已同步进入由组件接管的加载状态；不等于异步数据已经返回 |
| `false`、同步抛错 | 恢复原参数视图，返回未处理，由现有预览链路回退 | 在改DOM/启动新请求前判断能否接管；宿主不回滚作者已改的DOM或自动取消其异步任务 |
| 返回 Promise（包括 async 回调） | 不等待 Promise，恢复原参数视图并请求回退 | 不写 async 回调，不以 Promise 表达“稍后更新成功”；返回Promise也不会自动取消它 |

普通文字/颜色/开关同步渲染后返回 `true`。**更换文章、博客、菜单或专辑需要重新取数时，可以由同步回调启动组件自己管理的异步加载并返回 `true`**，前提是同步显示加载状态、在请求中捕获错误、用请求序号和signal阻止旧结果/销毁后写DOM，并提供失败重试或恢复入口。只有这些接管条件齐备时，`void load(); return true` 才是有效更新方式；不能把它当作“取数完成”或“所有异常自动交给宿主”。首次必需加载仍应 await 或明确捕获，不依赖参数回调。

组件没有实现这些异步管理能力、当前Key/宿主不支持局部更新，或需要重新组装页面身份/结构时，返回 `false` 交给现有回退流程。**不是所有重新取数都必须完整预览**；同样，当前回退链路也不能被描述成已全面支持单组件刷新。

监听在初始化时绑定一次，用`context.signal`或`onCleanup`释放。回调不重复绑定监听或未清理定时器；销毁后不写DOM。浏览器原生方法保留正确接收者。同ID自定义组件旧revision兼容解决定义/Schema读取，与这里的参数刷新是两个独立环节；升级定义不能替代参数宿主修复。参数兼容需支持桥17的商城Java、runtime10及latest完整包共同部署；脚本37相同也不能证明部署了相同字节。

#### 5.3.1 参数未生效和运行错误

参数编辑先驱动预览，自动保存独立持久化草稿，发布成功后才更新访客快照。预览未更新时核对实际代码与 Schema、参数读取和 DOM 绑定，再检查旧请求覆盖新值的问题。更换或清空图片应重置当前加载状态，丢弃旧图片的迟到事件。

### 5.4 和自定义代码配置注释的区别

组件库标准 JSON 的 paramsSchema/defaultParams 就是元数据，HTML 用普通 data-title 等标记，JS 显式渲染即可，**不要求嵌入 shopcc:config 或 data-edit**。

工作台自定义代码的 HTML 路径另有 `<!-- shopcc:config {"type":"object","properties":...} -->`（这里直接放 Schema），以及简易 data-edit 声明和 data-config-text/href/src 绑定。标准 JSON 直接使用独立的 `paramsSchema`，无须在 `htmlCode` 中另写这份声明。跨后台组件库和自定义代码使用时，请继续采用本指南的标准 CSS 作用域及 `context.params` 绑定。后台完整代码入口需要身份与 paramsSchema 的包装，见第 6 节。

### 5.5 必须满足的预览显示规则

**预览有不同宿主，不能假定它们提供完全相同的 SDK。** AI 应让静态结构先显示，数据失败时保留结构和说明，不以捕获错误后什么也不显示作为降级。

| 场景 | 实际提供什么 | 组件应如何显示 |
|---|---|---|
| 后台组件库“独立预览” | defaultParams、root、signal、onCleanup；SDK 是不支持能力的代理，调用会抛错；不提供 onParamsChange | 静态内容正常显示；需要业务数据时保留卡片/空态并提示需要受控工作台验证，不等待真实接口才能画出整个组件 |
| 工作台顶部组件库的组件演示 | 隔离 iframe、有限模拟 SDK 和演示商品；并非完整 SDK | 不能依赖任意 controllers/领域方法存在，按实际返回结构和能力失败降级 |
| 后台模板商城预览 | 模板快照、有限模拟 SDK/演示商品、默认内容；不带后台凭据 | 商品等用演示/空态布局；不登录、不跳真实收银台，不以演示结果表示真实业务成功 |
| 模板装修工作台预览 | 原 SDK/预览 runtime 配合本地演示请求，商品/专辑/文章等限定演示数据；禁止真实连接 | 现有只读契约可以演示；未知 operation 必须捕获“模板演示不支持此接口”，不能改成直连真实接口 |
| 普通装修工作台预览 | 经验证的当前店铺/装修/预览票据、实际 SDK 和既有只读/授权桥 | 读目标店铺的数据，缺数据给空态；写能力只有平台明确授权的操作可用 |
| 访客正式页面 | 已发布组件、实际商店数据及正常 SDK 权限 | 按真实结果显示，默认值不能替代实际价格、库存、订单状态 |

独立预览的限制尤其容易误判：`typeof sdk.xxx === 'function'` 或 `sdk.xxx?.()` **不能证明能力可用**，因为“不支持”代理本身也是函数。属性读取也可能是代理；不要凭 `sdk.runtime.preview` 的真假推断所有宿主身份。基础 SDK 有 runtime 时可遵循其只读约束，但调用仍应 try/catch。没有统一可靠的“所有演示宿主都支持”的新标志，不要发明 `sdk.isTemplate()` 或 `context.demoData`。

**数据与首屏：**

- HTML 提供组件骨架，初始化先画标题、背景、默认文字、空态/加载态，再请求数据。没有绑定商品时显示“请选择商品”或通用空态，不能拿默认真实 ID 请求其他店铺。
- 业务数据成功后用实际结构更新；没有记录、接口不支持、请求失败是不同状态。演示素材只用于演示展示，不往购物车或订单写假 SKU，不在正式页把演示商品当真实商品。
- 模板工作台的演示请求覆盖商品列表/详情/SKU、专辑、文章、博客、币种、菜单及部分购物结账只读数据；不覆盖全部生成接口。后台模板卡片和组件演示的模拟器更小。不要因为“商品列表能显示”就推断账户、订单详情、订阅等也有模拟实现。
- 组件应在有限时间内结束初始化。所有首次必需异步工作要 await 或明确捕获失败；禁止无限重试、永不结束的 Promise、等待真实登录/支付才完成初始化。禁止未处理的 Promise rejection 让整页预览报错。
- 不用 `if (preview) return` 把 UI 整块跳过；预览应该显示布局和不可用操作提示，而不是白屏。

**资源与布局：**

- 各演示 iframe 通常为 `sandbox=allow-scripts`，不能访问父窗口 DOM、Cookie、后台 storage 或跨来源凭据。使用 context.root，不把读取 parent.document/localStorage 作为渲染前置。
- 预览 CSP 禁止真实网络连接、外部 iframe、表单导航；图片允许范围因宿主不同。优先平台已有 HTTPS 素材或自包含占位，避免本机路径、临时 blob URL、仅开发机能访问的主机；组件库独立预览不开放远程字体和外链样式脚本。
- 静态素材相对地址在 srcdoc 中可能跟随宿主基址；不要假定 location.origin 一定是正式商店。必须使用已知的平台资源地址，业务跳转走 SDK 现有导航契约。URL 校验失败要给占位，不抛出终止整个初始化。
- 容器跟随 iframe 宽度；手机样式以 iframe 视口为准，不根据父后台页面宽度判断。不要求固定 100vh、绝对定位到屏幕外、body 全局样式或外部全局库才能看到正文。
- 图片错误给占位/隐藏图片而保留卡片；默认 height/宽度不能让内容为零高。动画必须有可见静态初态/失败回退，不能全组件 opacity:0 后只靠永远不触发的动画事件显示。

**就绪与热更新：**

- 函数体由宿主执行，不重复调用 ShopCC.register/bootstrap，不自己创建工作台预览 iframe，也不等待 DOMContentLoaded 后才初始化（脚本运行时该事件可能早已结束）。
- 工作台的 ready/parsed/settled、票据、postMessage 通道由宿主管理，组件不能伪造成功消息或自己创建 `__shopccPreviewTasks` 来掩盖错误。超时会保留上一版画面，错误不一定来自 HTTP 请求。
- 局部 onParamsChange 按[第5.3节](#preview-params-contract)同步返回；可同步完成渲染，也可同步进入有加载/失败/序号/signal保护的异步加载状态后返回 true。返回 Promise 不会被等待；不能接管时返回 false 走宿主回退。重新取数不一律要求完整预览，true也不代表数据已返回。
- 首次初始化和多次参数更新都须正常；清理自己创建的监听、定时器、观察器。多实例不能复用固定全局 ID/状态，组件销毁后不得继续写 DOM。

验收至少覆盖：无接口的独立预览能看到基本布局、模板演示不会请求真实业务、普通装修空数据不白屏、电脑/手机尺寸、改参数立即或完整刷新后正确、重复添加两份互不干扰。未实际打开相应宿主验收，就注明尚未验证，不承诺“所有预览已正常”。

## 6. 导入与更新流程

1. AI按规范交付标准JSON文件。
2. 后台组件库选择新增或进入原Key的更新版本，上传文件。
3. 后台解析并显示代码、参数、校验结果和独立预览。
4. 用户检查后保存草稿，再发布；导入预览本身不发布。
5. 扩展组件发布后供商店主动获取，获取只加入可添加列表，不自动插入或发布页面。

现有生成器的完整单组件导出JSON可通过明确的兼容解析读取；仅有元数据的component.json、目录catalog数组或SQL不能当成标准文件直接上传。

部分已交付经典组件声明历史SDK版本（例如classic-*的2.4.0），它们沿用既有运行时识别规则，由兼容解析器核对。此类组件导出时使用明确的旧式单组件JSON（不冒充上述标准format），保留原代码与依赖声明；不要只改SDK数字来伪造兼容。新组件按本指南的三个标准SDK目标生成。

更新会生成同Key新版本，不自动替换旧装修/模板的固定版本。模板引用扩展组件A/r2，即使目标商店没有主动获取A，仍按已有引用正常运行；不能据此把A自动装进商店的可添加组件列表。

### 可选：完整代码粘贴

如果使用后台“完整代码”入口，必须同时提供可识别的配置声明，后台才能确定身份和右侧编辑字段。仅粘贴一个能显示的网页，不会自动推断这些信息。以下是同一运行协议的简化示例：

```html
<!-- shopcc:config
{
  "componentKey": "v2-open-note",
  "componentName": "简洁说明",
  "sdkMajor": 2,
  "minimumSdkVersion": "2.26.0",
  "defaultParams": {"text": "在这里介绍你的品牌"},
  "paramsSchema": {
    "type": "object",
    "x-editor": {"category": "文本"},
    "properties": {"text": {"type": "string", "title": "文字", "default": "在这里介绍你的品牌"}}
  }
}
-->
<section class="open-note"><p data-note></p></section>
<style>
[data-component-key="v2-open-note"] .open-note { padding: 24px; }
</style>
<script>
context.root.querySelector('[data-note]').textContent = String(context.params.text ?? '');
</script>
```

只允许一份配置声明。外链脚本、module、动态import和不支持的依赖需要作者先转换；后台只提取受支持的style/script，不自动下载网页、安装npm或修改任意代码来“修到能运行”。

## 7. 出错时如何修正

JSON Schema先校验文件结构；后台还校验JS语法、HTML、CSS作用域、Schema/默认值、SDK依赖、Key和版本。通过静态检查不保证任何业务逻辑都正确，仍需预览与交互检查。若差异是缺少社媒图标、涂鸦或图片，先按 [保真指南的故障定位](export-conversion-guide.md#8-显示不一致时如何定位) 区分“未导出”与“资源失败/被隐藏/能力受限”，不要没检查就要求平台改渲染器。

用户将后台返回的字段路径和错误原文发回AI，AI只修正对应文件再重新交付。不要通过改成不支持的格式、删除所有参数声明、要求关闭安全限制或生成直接写库SQL来绕过错误。

请以完整示例为起点，输出可导入的文件。文件之外可简要说明使用了哪些参数和SDK能力，不能把说明混入JSON。

## 8. 生成前的能力判断与交付检查

| 用户需求 | AI 应如何处理 |
|---|---|
| 图片、标题、配色、按钮、间距、响应式卡片 | 按现有控件生成 JSON，组件内部自己渲染 |
| 卡片数量可增减、调顺序、折叠编辑 | 用 array + items；顺序操作是上下移动，不承诺右侧拖拽 |
| 右侧做地图选点、可视化裁剪、任意多列面板、远程自定义控件 | 当前无对应通用编辑控件；提示工作台满足不了，再询问是否接受已支持的文本/选择器替代 |
| 自动产生从未存在的商品接口、营销业务、支付供应商 | 组件不能新增后端能力；列出缺接口/授权，由项目方实现 |
| 显示某业务数据 | 有 SDK 契约才调用；无数据给空态，演示与真实请求分开 |
| 只给一段第三方页面/Vue/React 源码 | 先转换为原生三段代码和参数 Schema；不是直接包 JSON 就兼容 |

交付前逐项检查：

1. JSON 可解析，无重复 Key、注释、尾逗号；只用标准根字段，代码换行/引号正确转义。
2. Key 与 CSS 身份相同；没有全局污染、外链脚本、模块 import、eval/new Function、内联 onclick 或伪造凭证。
3. 每个编辑字段都有正确类型、默认值、标题，默认参数与 Schema 一致；每项参数实际影响组件，未配置/空数组不报错。 所有纯色字段在自身声明 `x-editor.control: "color"`，右侧同时提供色板和色值框，不以普通文本框冒充颜色选择器。
4. 所选控件在本指南中存在，值形状正确，动态来源是白名单名称，没有把 getCollections 的 ID 当 routeName。
5. JS 是函数体，允许 await；多实例查询仅限 root；有加载/空态/错误/取消处理；所有自己创建的资源可清理。
6. 不生成真实经营数据、自动写业务请求或接管宿主工作台；整套模板和 V1 均不属于本文件的安装对象。
7. 说明最低 SDK、配置项和已知限制；如果只做静态自检，不写“已上线”“已发布”或“已经完整验证”。
8. 转换已有设计时，逐项核对原版元素与状态，没有静默丢弃社媒、装饰、素材或交互；报告保留项、适配项、缺失项和实际验收范围，不能用普通模板替换后声称完整还原。

推荐迭代方式：用户描述 → AI 判断能力 → 同源候选 JSON + 可操作 HTML 试稿（含右侧表单）→ 用户确认 → 交付最终 JSON → 后台解析 → 预览并修改右侧字段 → 保存/发布组件 → 商店获取扩展版本 → 添加到页面并保存草稿 → 按原流程发布。现阶段没有“自然语言直接调用后台自动发布”的无鉴权入口；生成自动化与授权导入/发布是不同步骤。JSON Schema 检查、后台解析和浏览器验收都不能相互替代。

静态展示组件只需要本指南、Schema和完整示例；如果要求商品、购物车等业务能力，还应把对应SDK接口章节一起提供给外部AI，无需提供整个项目或任何授权凭据。缺少接口契约时不要让AI自行猜测。

<a id="component-sticky"></a>

## 组件吸顶：外部作者声明，宿主执行

**2026-12-03正式文件已生成，尚未执行业务库SQL或部署。** 新接入推荐使用本节的宿主声明协议。完整可导入文件：[宿主吸顶开关示例](examples/v2-open-host-sticky-bar.json)。作者只需声明字段和绑定关系，右侧生成开关/顶部偏移，宿主负责整块组件的吸顶、实时更新及关闭/销毁时恢复样式；不需要自己写position/top或滚动监听，也不需要新增SDK调用。

### 1. 三处声明必须对应

下面内容放在标准组件JSON的相应字段；这段是配置片段，完整导入请使用上面的示例文件。

```json
{
  "defaultParams": {"stickyEnabled":true,"stickyOffset":0},
  "paramsSchema": {
    "type":"object",
    "properties": {
      "stickyEnabled":{"type":"boolean","title":"开启吸顶","default":true},
      "stickyOffset":{"type":"integer","title":"顶部偏移（px）","default":0,"minimum":0,"maximum":1000}
    },
    "x-editor": {
      "sticky":{"enabledField":"stickyEnabled","offsetField":"stickyOffset"}
    }
  }
}
```

- 绑定写在**paramsSchema根级的x-editor.sticky**，不写在组件JSON根、单字段x-editor或defaultParams内。
- enabledField/offsetField是参数名称，作者可以改名；两者必须不同，并分别指向properties根级的boolean/integer字段。名称为字母或下划线开头，后接字母、数字、下划线，最长64字符。不支持点路径或数组内字段。
- defaultParams提供实际初始值，Schema default保持一致。只有开关参数严格为true才启用；缺省/false关闭。顶部偏移单位固定px，有限数值限制在0—1000，异常数值按0处理；表单也应声明同样的minimum/maximum。
- 普通Schema字段生成标准开关和数值框，标题、顺序仍由Schema决定；不是所有组件自动新增两个字段。不声明此绑定的组件沿用原行为。

### 2. 作者仍负责自己的内容实时更新

吸顶开关和偏移由宿主更新，不必在jsCode里重复实现。其他文字、图片等内容仍按已有onParamsChange协议原位更新。例如示例仅处理公告文字：

```javascript
const title = context.root.querySelector('[data-sticky-title]');
function render(params) {
  title.textContent = String(params?.title ?? 'Sticky announcement');
}
render(context.params);
if (typeof context.onParamsChange === 'function') context.onParamsChange(render);
```

自动保存只持久化草稿，不作为吸顶生效的触发条件；发布后的商城文档使用该页面已发布参数。宿主内部布局对象不是新增的公开SDK，外部作者不要调用window.ShopCCLayout。也不要同时让组件代码或!important样式控制根节点的position/top/z-index，与宿主管理争夺同一属性。

### 3. 滚动范围、恢复和多个组件

宿主对**组件实例根节点**设置position:sticky、top:偏移px、z-index:40，保持文档流中的原位置。关闭和销毁只恢复该根原有position/top/z-index及优先级，不清空背景、尺寸或其他样式。不同实例分别管理，未声明的组件不受影响；无滚动事件监听，无额外业务请求。

吸顶相对商城文档的滚动容器生效。完整工作台中滚动中间独立iframe；不要滚动外层工作台或用卡片缩略图判断长页面吸顶。祖先overflow、包含块高度、组件过高和遮挡均属于实际模板布局约束；组件应有合适高度和不透明背景。

多个组件不会自动堆叠：上方公告40px高，下方导航偏移可设40px；高度改变后由使用者协调。此协议对三端统一生效，不自动新增按设备开关。层级40也需要与抽屉、购物车、插件弹层一同验收。

### 4. 部署前置和兼容

这是宿主能力，目标环境需支持吸顶声明并提供布局资源。

老宿主可以显示普通字段却不会自动执行此协议。此前的[作者自行实现吸顶示例](examples/v2-open-sticky-bar.json)仍保留供旧宿主参考，它在jsCode内管理定位；**不要在同一组件同时使用这两套定位实现**。本轮未修改默认页头的已有吸顶规则，不自动升级现有页面引用。

验收顺序：导入完整JSON→添加到长页面→修改开关和偏移立即预览→实际滚动确认→关闭恢复→重新进入/发布验证保存值→核对三端、多实例和弹层。浏览器试稿已验证滚动约3446px后仍停在64px，关闭后恢复正常流；这是本地完整工作台验证，不表示线上已部署。

<a id="component-select"></a>

## 下拉选择框：作者声明选项，工作台生成控件

截图中的“切换动画：淡入/滑动”是通用单选下拉，外部作者可以自行声明选项。原指南控件表已有select/choices说明，本节提供完整字段和使用方式。这里的下拉是**右侧配置表单控件**；不是商城中的导航下拉菜单，也不是折叠分组。

在完整组件JSON的defaultParams加入：

```json
{"transition":"fade"}
```

在paramsSchema.properties中加入：

```json
{
  "transition": {
    "type": "string",
    "title": "切换动画",
    "default": "fade",
    "enum": ["fade", "slide"],
    "x-editor": {
      "control": "select",
      "choices": [
        {"label":"淡入","value":"fade"},
        {"label":"滑动","value":"slide"}
      ]
    }
  }
}
```

只写`enum:["fade","slide"]`也能生成普通下拉，但显示的是fade/slide；希望中文显示、英文存储时使用上述label/value。选中“淡入”后存储的是字符串fade，而不是中文标签或整个选项对象。`defaultParams.transition`和字段default都要属于enum，choices.value与enum保持一致；若字段在数组条目内，也要同步items.default中的默认值。整数选项应使用type:integer、数字enum与数字value，不能把数字字符串混用。

组件初始化代码读取`context.params.transition`，并在已有的参数更新回调里处理变化。例如以下代码仅演示状态同步，具体淡入/滑动动画仍由作者CSS/轮播逻辑实现：

```js
const root = context.root;
function applyTransition(params) {
  root.dataset.transition = params?.transition === 'slide' ? 'slide' : 'fade';
}
applyTransition(context.params);
if (typeof context.onParamsChange === 'function') context.onParamsChange(applyTransition);
```

**下箭头不用作者自己画。** 声明select及选项后，工作台按统一样式生成选择框、展开/收起和选项交互。2026-12-03共用样式在右侧普通单选select右端统一显示SVG下箭头，保留原生选择、键盘和参数更新行为；multiple多选或size大于1的常显列表不加展开箭头。此箭头及配色已按用户确认合入正式脚本36/右侧r31；需要部署当前商城资源并执行最新完整工作台包后，实际环境才生效。不要向组件htmlCode注入右侧面板DOM或CSS来加箭头，这些代码只属于商城渲染区域。Schema目前没有“这个select单独显示/隐藏箭头”或“自定义箭头SVG”的公开字段；任意添加showArrow/arrowIcon不会被识别。若作者说的“下箭头框”是商城内自己的菜单/筛选器，则由其组件HTML/CSS/JS自行实现，并限定context.root范围，与右侧select不是同一控件。

固定下拉选项使用choices；商品、专辑、链接、商店菜单等业务数据选择器应分别使用既有专用控件/已支持的options能力，不用固定enum冒充后台动态数据。改变选项应即时更新组件预览，自动保存只保存配置；本节不增加新控件、SDK接口或SQL。


<a id="number-field-width"></a>

## 数字输入框与可选宽度

参考[完整数字控件示例](examples/v2-open-number-field.json)。旧宿主可能忽略 inputWidth，导入后应核对实际控件布局。

数字输入框参考作者指定的[coss Number Field](https://coss.com/ui/docs/components/number-field)：左减号、中央可编辑数字、右加号，采用本项目原生DOM实现，不向工作台引入React/Base UI/Tailwind运行依赖。右侧现有数字框由共用渲染统一升级；作者不必逐组件实现按钮，也不要将React组件代码塞进商城htmlCode。

### 声明数字字段

在完整组件JSON的defaultParams中声明数值，例如`"logoWidth":63`；paramsSchema.properties中写：

```json
{
  "logoWidth": {
    "type": "integer",
    "title": "电脑端 Logo 大小（px）",
    "default": 63,
    "minimum": 20,
    "maximum": 300,
    "x-editor": {"inputWidth":"narrow", "unit":"px"}
  }
}
```

- `integer`用于整数；`number`用于小数。小数应声明合法步长，例如`multipleOf:0.05`、minimum:0、maximum:1、default:0.75。缺省步长沿宿主原有规则，整数为1；不要以type:string伪装数字或把63写成字符串。
- `minimum`、`maximum`控制数值边界；步进到边界时禁用相应按钮，原生方向键步进及直接编辑继续可用。越界/不符合步长的直接输入沿原校验报错，不写入非法参数。
- 数值保持原来的参数、即时预览和自动保存链路，不能让加减按钮另存一份状态。

### 控件自身宽度

在**字段级**x-editor里选择inputWidth，不能写在组件JSON根级或paramsSchema根级x-editor：

| inputWidth | 右侧布局 |
| --- | --- |
| `narrow` | 标题左、数字组合框右，组合框约128px，为加减按钮预留空间 |
| `half` | 标题和组合框各占约一半可用宽度 |
| `full` | 标题在上，数字组合框在下一行占满可用宽度 |
| 不写 | 保留宿主原有默认布局，同时使用统一数字组合外观 |

inputWidth只控制右侧普通integer/number字段的布局，包括按Schema递归渲染的数组子字段。不接受`200px`、百分比或任意CSS；运行时遇到非法值忽略布局声明，对接Schema会拒绝非法枚举。带enum/choices的数字下拉仍是select，range仍是滑块，不因inputWidth变为普通数字框；字符串、媒体和其他控件忽略此字段。组件专属商品配置面板里的固定滑块布局不因此获得任意宽度能力。

### 数值和控件宽度不能混淆

logoWidth=63代表作者组件中的业务数值，只有作者jsCode读取`context.params.logoWidth`并应用后，商城Logo才会变成63px。inputWidth=narrow只改变右侧输入框宽度，不改变Logo。完整示例同时演示integer/number、三种宽度及onParamsChange实时更新，停止输入或点击加减不用等待保存即可看到预览变化。

本轮控件覆盖直接输入、加减按钮、原生键盘步进、最小最大值、步长、禁用及只读状态。原coss库可选的拖动scrub、长按连加、货币/本地化格式化尚未开放，不得将其React props当成现有Schema字段。当前不要编造inputSize、numberFormat、scrub或showStepper元数据。


### 胶囊外观及数字单位

数字组合框按用户确认改为胶囊形；px保留在字段标题旁（如“电脑端 Logo 大小（px）”），数字框内只显示64；其他自定义单位如倍在数值后间隔4px并整体居中（如0.75 倍），加减按钮仍在两端。单位不是额外可编辑字段，不占数值字符串，不改变单位换算。

普通数字字段可在字段级x-editor声明：

```json
{"inputWidth":"narrow","unit":"px"}
```

unit为最多16个字符的短文本，可写px、%、rem、秒、件、倍等；只用textContent显示，不接受HTML/CSS。数据仍是数字，如63而不是"63px"。若单位为%，作者应明确数值表示0～100还是0～1，平台不会自动换算，minimum/maximum/multipleOf和组件代码必须自行一致。

显式unit优先；`"unit":""`明确隐藏尾部单位。未声明时，兼容读取原字段标题末尾的`(px)`/`（px）`，保留在标题旁，不移入数字框。显式unit为px但标题未带px时，宿主为可见标题补上（px）。其他显式单位在数值后显示；与尾部单位相同的标题后缀从可见标题移除，原Schema标题及参数不修改。其他单位应显式声明，避免猜测。range/enum选择等非普通数字字段不会因声明unit获得此布局。


模板选择器展示补充（2026-12-03正式文件）：平台统一为“模板组件”标题与下方卡片保留24px间距，作者无需在组件HTML/CSS中补偿该间距；不新增Schema或SDK字段。

自定义代码实例的显示说明（2026-12-03正式文件）：通过工作台“添加自定义组件”创建的私有代码实例，页面列表固定标识为“自定义”，无需选择业务类型，也不以未提供category显示“未分类”。导入JSON的Schema及分类数据仍保留，系统组件库分类继续按原声明处理。本项已同步正式脚本36及latest完整包；未执行业务库或线上部署。

<a id="payment-result-integration"></a>
### 支付结果组件接入（2026-12-04，现有SDK能力）

已有结果页面路由是 `/payment-result/{orderNo}`，现有默认组件是 `v2-default-payment-result`。外部作者可替换正文外观，保留既有页头/页脚及支付状态查询，不必重新写结账创单流程。

推荐调用：

```javascript
const orderNo = context.sdk.navigation.segment('/payment-result');
const result = await context.sdk.order.paymentResult(
  { orderNo },
  { signal: context.signal }
);
// result 已是 data：读 result.status，不再读 result.data.status。
```

相同接口的结构化封装（可用泛型声明响应类型）：

```typescript
const result = await context.sdk.controllers.OrderController.paymentResult<{
  orderNo: string; status: string; payAmount: number; currency: string;
  msg?: string; checkoutRetryable?: boolean;
}>({ query: { orderNo } }, { signal: context.signal });
```

HTTP 为 `GET /api/order/payment-result?orderNo=...`，operationId 为 `OrderController.paymentResult`。使用创单响应返回的业务订单号，不传数据库数字ID、paymentId或渠道交易号。按访问域名隔离商店，访客无需先登录，不额外传shopId或管理token；SDK负责请求、取消和Result解包。业务错误会抛错，不能把“查询成功”当作“支付成功”。

普通订单响应节选（虚构样例）：

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "orderNo": "DEMO-10001",
    "status": "paid",
    "payAmount": 12900,
    "currency": "USD",
    "checkoutRetryable": false,
    "msg": ""
  }
}
```

上例省略普通订单已有的详情字段，不表示后端只返回这些字段。代客订单未处于draft时只返回orderNo、status、payAmount、currency，因此其他字段均需判空。payAmount为订单币种整数分，12900在USD为129.00；展示金额只格式化订单currency，不随页头汇率转换。支付状态以status为准，data.msg只是可能缺失的渠道提示，外层msg=success只表示接口查询成功。订单不存在或跨商店时返回业务错误，如code=500、msg=订单不存在、data=null，SDK将抛出异常。

| status | 展示与轮询 |
|---|---|
| paid、shipped、delivered（兼容completed） | 已支付成功，停止查询；shipped/delivered仍保留履约含义 |
| payment_failed、expired | 失败或过期，停止自动查询 |
| cancelled/canceled、refunded、voided、abandoned | 分别展示取消、退款、作废、弃单，停止自动查询，不显示支付成功 |
| lead、draft | 尚未完成结账，不当作已付款 |
| pending/processing等非终态、未知值 | 显示待确认；有时限地查询，不把未知值当成功 |

下面是可放入组件jsCode的完整初始化逻辑，HTML和CSS可由作者自行设计。示例在现有组件root内创建正文，不修改外层工作台；只在正式访客页查询，装修/模板/独立HTML试稿使用本地示例。

```javascript
async function initialize(context) {
  const { sdk, signal, root } = context;
  const heading = document.createElement('h1');
  heading.textContent = 'Payment result';
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const refresh = document.createElement('button');
  refresh.type = 'button';
  refresh.textContent = 'Refresh status';
  root.append(heading, status, refresh);

  let orderNo;
  try { orderNo = sdk.runtime.preview ? '' : sdk.navigation.segment('/payment-result'); }
  catch { status.textContent = 'Invalid payment result link.'; refresh.disabled = true; return; }
  if (!sdk.runtime.preview && !orderNo) {
    status.textContent = 'Missing order number.'; refresh.disabled = true; return;
  }
  const final = new Map([
    ['paid', 'Payment successful'], ['shipped', 'Paid — shipped'],
    ['delivered', 'Paid — delivered'], ['completed', 'Payment successful'],
    ['payment_failed', 'Payment failed'], ['expired', 'Payment expired'],
    ['cancelled', 'Order cancelled'], ['canceled', 'Order cancelled'],
    ['refunded', 'Payment refunded'], ['voided', 'Order voided'],
    ['abandoned', 'Checkout abandoned']
  ]);
  const deadline = Date.now() + 120000;
  let timer, busy = false, terminal = false;
  // 串行查询，隐藏时暂停；超时只停止自动查询，仍允许手动刷新。
  async function poll() {
    if (busy || terminal || signal.aborted) return;
    clearTimeout(timer); busy = true; refresh.disabled = true;
    try {
      const result = sdk.runtime.preview ? { status: 'paid' }
        : await sdk.order.paymentResult({ orderNo }, { signal });
      if (signal.aborted) return;
      if (typeof result?.status !== 'string') throw Error('Invalid response');
      terminal = final.has(result.status);
      status.textContent = final.get(result.status) || (Date.now() >= deadline
        ? 'Payment is not yet confirmed. Refresh or contact the store.'
        : 'Payment processing');
      if (terminal && !sdk.runtime.preview) sdk.checkout.clearPending(orderNo);
    } catch {
      if (!signal.aborted) status.textContent = 'Unable to confirm payment. Please retry.';
    } finally {
      busy = false;
      if (!signal.aborted) {
        refresh.disabled = terminal;
        if (!terminal && Date.now() < deadline && document.visibilityState !== 'hidden') {
          timer = setTimeout(() => { if (document.visibilityState !== 'hidden') void poll(); }, 3000);
        }
      }
    }
  }
  refresh.addEventListener('click', () => void poll(), { signal });
  document.addEventListener('visibilitychange', () => {
    clearTimeout(timer);
    if (document.visibilityState !== 'hidden' && Date.now() < deadline) void poll();
  }, { signal });
  context.onCleanup(() => clearTimeout(timer));
  await poll();
}
```

独立HTML试稿由试稿宿主提供模拟SDK并设置runtime.preview，不能把模拟SDK、固定订单号或伪造paid写进最终组件；真实结果只能来自服务端查询。不要调用sdk.api.cached缓存订单状态，也不要按URL里的status=success直接展示成功。达到时限/网络失败只提供重试或联系客服，不自动再次创单/付款。后端支付回调、订单详情权限和真实店铺支付逻辑均保持既有实现。本轮仅补齐现有能力的对接说明，无SDK版本、接口、SQL或权限变更。


## 常见故障分流

- “已废弃”是管理入口，不是新组件可声明的分类。
- 发布校验先核对来源、归属、发布状态、revision 及 SDK 主版本。HTTP 409 装修版本冲突应核对服务器草稿和未保存修改。
- 预览运行错误先核对实例、实际执行的代码与错误栈。

<a id="async-refresh-csp"></a>
### 异步刷新回调、CSP 与组件错误定位：生成前必读（2026-12-04）

本节是外部作者和生成组件的AI必须遵守的规则。`refresh is not a function`是JavaScript类型错误，不意味着所有组件或SDK都失败；CSP内联事件报错是另一类问题，不能混为一谈。以下示例中的currency方法、events和onCleanup均为现有契约，不新增SDK方法。

#### 1. 错误示例：把Promise当成刷新函数

```javascript
function setupPrices() {
  async function refresh() {
    const currency = await context.sdk.currency.getCurrent();
    // 更新价格……
  }
  return refresh(); // 错误：返回本次调用得到的Promise，不是refresh函数。
}
const refresh = setupPrices();
refresh(); // TypeError: refresh is not a function
```

下面这种也不能直接调用：

```javascript
async function setupPrices() {
  return async function refresh() { /* 更新价格 */ };
}
const refresh = setupPrices(); // setupPrices本身是async，返回的仍是Promise。
refresh(); // 错误；若刻意这样设计，调用方必须先await setupPrices()。
```

同步工厂优先使用下面的完整写法。不要让宿主把Promise自动变成函数，不要靠全局补丁或空catch掩盖错误。

#### 2. 正确示例：返回函数，首次刷新和后续刷新共用

HTML放在组件`htmlCode`中；金额是店铺基础币种的整数分，不预先换算，不从显示文字反推：

```html
<div data-price-area>
  <span data-price-cents="1000"></span>
  <button type="button" data-refresh-prices>Refresh prices</button>
  <p data-price-error role="status" hidden></p>
</div>
```

以下JavaScript放在同一组件`jsCode`中。实际商品组件渲染卡片后，给金额节点写入实际基础币种整数分，再调用`void refreshPrices()`；示例的1000只是演示价格。

```javascript
function createPriceRefresher(context) {
  const { root, sdk, signal, onCleanup } = context;
  const errorBox = root.querySelector('[data-price-error]');
  let requestVersion = 0;

  async function refreshPrices() {
    const version = ++requestVersion;
    try {
      const selected = await sdk.currency.getCurrent();
      // 销毁后不再写DOM；快速切换时，只应用最后一次请求的结果。
      if (signal.aborted || version !== requestVersion) return;
      root.querySelectorAll('[data-price-cents]').forEach(node => {
        const baseCents = Number(node.getAttribute('data-price-cents'));
        if (!Number.isSafeInteger(baseCents) || baseCents < 0) return;
        const converted = sdk.currency.convertMinorUnits(baseCents, selected);
        node.textContent = sdk.currency.formatMoney(converted, selected, 'en-US');
      });
      if (errorBox) { errorBox.hidden = true; errorBox.textContent = ''; }
    } catch (error) {
      if (signal.aborted || version !== requestVersion) return;
      if (errorBox) {
        errorBox.hidden = false;
        errorBox.textContent = 'Unable to update prices. Please try again.';
      }
      // 保留可诊断的信息，不把真实失败伪装成零元或演示商品。
      console.error('价格刷新失败', error);
    }
  }

  const unsubscribe = sdk.events.on('currency:changed', () => {
    void refreshPrices();
  });
  onCleanup(unsubscribe); // 传清理函数，不立即调用它。
  void refreshPrices();  // 首次刷新独立触发，不作为工厂的返回值。
  return refreshPrices;  // 必须返回函数引用，供商品加载完成后再次调用。
}

const refreshPrices = createPriceRefresher(context);
context.root.querySelector('[data-refresh-prices]').addEventListener('click', () => {
  void refreshPrices();
}, { signal: context.signal });
// 之后异步生成真实商品卡片、填入data-price-cents后，再调用void refreshPrices()。
```

价格已有`context.sdk.currency.bindText()`适用场景时，可直接沿用其既有规范，不必为了本示例另写一套刷新器。没有金额的组件不为此请求汇率，也不要把订单币种快照跟随页头转换。

#### 3. 事件与清理：传函数，不传执行结果

```javascript
// 错误：立即执行后，把Promise或undefined交给事件系统。
sdk.events.on('currency:changed', refreshPrices());
// 错误：现在就解绑，而不是等组件销毁。
onCleanup(unsubscribe());
```

正确写法（独立示例，不与上面的错误代码一起执行）：

```javascript
// 正确：事件发生时才执行；组件销毁时才解绑。
const unsubscribe = sdk.events.on('currency:changed', () => void refreshPrices());
onCleanup(unsubscribe);
```

每个组件独立管理订阅和signal；重复预览、换页或更新参数不能积累监听器。异步回调内部要处理失败，不能假设外层初始化函数的try/catch能捕获未await的Promise。

#### 4. CSP：不要生成HTML事件属性

HTML 内联样式和首屏／异步骨架也需要遵循[严格 CSP 样式规则](component-basics.md#csp-safe-markup)，尺寸放在作用域 CSS 并用 class 复用。

```html
<!-- 错误：这些事件属性/脚本链接会被预览CSP拦截。 -->
<button onclick="refreshPrices()">Refresh</button>
<img src="/missing.png" onerror="this.hidden=true">
<a href="javascript:refreshPrices()">Refresh</a>
```

给script标签添加nonce不等于允许上述事件属性；不要要求平台增加`unsafe-inline`、`unsafe-hashes`、关闭sandbox，或用eval/new Function绕过限制。

```html
<!-- 正确：HTML只声明结构与选择标记。 -->
<button type="button" data-retry>Retry</button>
<img data-product-image alt="Product">
```

```javascript
// 正确：在jsCode中绑定函数，并交给组件signal管理生命周期。
const { root, signal } = context;
root.querySelector('[data-retry]').addEventListener('click', () => {
  void refreshPrices(); // 使用当前组件自己定义的刷新函数。
}, { signal });
root.querySelector('[data-product-image]').addEventListener('error', event => {
  event.currentTarget.hidden = true;
}, { signal });
```

在可信JavaScript中`image.onerror = () => { ... }`是函数属性赋值，与HTML的`onerror="..."`不同；不要把正常属性回调误判后批量改坏。新增组件仍推荐addEventListener，便于signal统一清理。业务数据继续通过context.sdk或componentTools.api获取，不直接fetch/XHR/axios。

#### 5. 报错定位与验收要求

**预览运行错误只作诊断提示，不阻止保存或发布。** 某些组件受预览环境限制，正式页面仍可正常运行；不能仅因预览失败禁用发布按钮、增加发布前置条件、自动设置enabled=false，或改写正式页面的显隐配置。能识别归属时，仅标记对应预览组件，正常组件继续显示。原有权限与版本冲突校验不因这条规则而取消。

- 能唯一定位到组件实例的运行错误，应沿用工作台左侧组件名称旁的红色“!”；选中对应自定义代码块后，在代码框下方显示具体错误，能取得时附上JS行号。不要为每个组件自行制作全页错误遮罩。
- 异步错误要保留原Error及stack，不要改成只含`Object`的Promise.reject对象或只剩无意义字符串。捕获后给用户可恢复提示并保留日志；不能把异常伪装成成功数据。
- 同一个共享函数对应多个实例时，只有堆栈无法证明具体是哪一个，不应猜成第一项或当前选中项；第三方/扩展、统计上报、网络错误也不能随意归给选中的组件。
- 首次进入、商品异步加载后、连续排序/筛选、页头币种切换、切页返回均要验收。不得出现refresh不是函数、旧请求覆盖新币种、重复订阅或销毁后写DOM。
- 控制台CSP报错先查看完整脚本URL和触发元素，区分组件代码、第三方脚本与扩展。Cloudflare统计失败或浏览器图片懒加载提示不能直接当作全部组件失败的证据。

当前异步堆栈关联增强已在完整工作台验证，并生成脚本37/桥17/runtime10正式目标与latest完整包，尚未部署；部署状态以AI接手说明为准，不能仅凭本文保证目标环境已安装增强版。2026-12-04指定店铺两份列表组件修复稿未作为平台默认组件交付，也未自动替换其他作者代码。
