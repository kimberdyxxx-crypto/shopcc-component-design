# 文章与博客组件

<a id="blog-detail-contract"></a>

## 博客详情主体

填写 category「页面组件」、pageType「博客页面」。正式路由 /blog/{slug}，装修动态模板 /blog/{}。已有示例可使用 SDK 2.26.0 的签名；仍要核对目标宿主支持的声明版本。

~~~javascript
const {sdk, signal} = context;
// 只从当前博客详情路由取一次已解码的 slug。
const slug = sdk.navigation.segment('/blog');
const blog = slug ? await sdk.blog.detail({slug}, {signal}) : null;
~~~

详情主体只需这一条读取接口。等待时显示无字过渡。无有效 slug、已确认未发布或不存在、请求异常分别按实际结果处理。授权预览使用已选示例或支持该接口的宿主。标题、作者、摘要用 textContent。正文 content 是富文本，按宿主实际允许的净化／白名单处理，保留安全排版并去掉脚本、内联事件与危险 URL；没有受控净化时按文本降级。封面和作者或日期为空时可省略。不要为详情自动调用下面的列表或标题接口。见[内容展示与等待态](component-basics.md#content-and-pending-states)。

<a id="editorial-lists-and-article"></a>

## 文章详情、文章列表与博客列表

| 内容 | 访客路由和分类 | V2 SDK 调用与成功结果 |
|---|---|---|
| 文章详情 | `/article/{slug}`，装修模板 `/article/{}`，页面组件的「文章页面」 | `sdk.article.detail({slug}, {signal})` → `{id,title,slug,summary,content,coverImage,publishedAt}` |
| 博客详情 | `/blog/{slug}`，装修模板 `/blog/{}`，页面组件的「博客页面」 | `sdk.blog.detail({slug}, {signal})` → `{id,title,slug,summary,content,coverImage,author,publishedAt}` |
| 文章列表或卡片 | 列表用当前装修已配置的页面 | `sdk.article.page({page,size}, {signal})` → `{total,records:[{id,title,slug,summary,coverImage,publishedAt}]}` |
| 博客列表或卡片 | 列表用当前装修已配置的页面 | `sdk.blog.page({page,size}, {signal})` → `{total,records:[{id,title,slug,summary,coverImage,author,publishedAt}]}` |
| 只需内容标题或轻量链接 | 使用对应详情路由 | `sdk.article.titles({}, {signal})` 或 `sdk.blog.titles({}, {signal})` → `[{slug,title}]` |

详情从 `sdk.navigation.segment('/article')` 或 `sdk.navigation.segment('/blog')` 取已解码 slug。缺少标识时显示占位。生成站内链接时用 `encodeURIComponent(slug)` 编码单段并交给 SDK 导航；菜单已有 `resolvedLink` 时优先沿用。无有效 slug 时禁用该链接。列表页路由取装修实际配置，默认详情模板不会自动创建同名列表页。

默认文章和博客详情支持正文中的常用行内排版样式、CSS 类和内嵌样式表，含 CSS 变量、渐变、局部定位和 `::before` / `::after` 装饰。内嵌样式及媒体查询只在当前正文内生效，建议使用正文类名组织版式。内联 SVG 线稿支持 `svg` 的 `viewBox` 和 `path` 的 `d`，可通过正文样式设置描边和填充。外链样式表、CSS 中的资源加载和固定定位会被过滤，图片继续使用正文的图片标签。自定义详情组件应通过 `ShopCC.componentTools` 的 `richText(html, parent, { editorial: true })` 渲染正文；若组件已有自有 DOM 壳，可对离屏 `root` 调用 `componentTools`，避免清空已挂载结构。不要自行删除正文中的 `<style>`。

SDK 成功直接返回上表结构。列表不含正文；`page,size` 为正整数，默认 1/10。翻页按 `page * size < total`，空记录是正常结果。ID 保留字符串；`publishedAt` 字符串可能无时区或为空。文章详情沿用本指南的正文净化和异常规则。SDK 作用于当前店铺已发布内容，详情不可用时会抛出业务错误。

博客列表的 SDK 返回示例（字段值仅示意）：

```json
{"total":1,"records":[{"id":"101","title":"Launch notes","slug":"launch-notes","summary":"News","coverImage":null,"author":null,"publishedAt":"2026-12-05T10:30"}]}
```

逐项验收真实及编码 slug、缺标识、内容未发布、空封面或作者、空列表和末页、重试、快速翻页及销毁。

<a id="policy-content"></a>

## 政策正文组件

作为独立的「页面组件 → 文章页面」交付，可复用文章详情主体。商家在后台分别创建并发布适用的隐私政策、交易条款、配送政策和退换货与退款政策。每篇文章使用各自的 `/article/{slug}`，共用同一份动态页面模板。

组件按当前 `slug` 读取文章，展示标题和净化后的正文，覆盖未发布、不存在与查询失败。商家可在「内容 → 导航」中将已发布的政策文章加入页脚所绑定的菜单，也可在页脚手动配置政策链接。验收时从页脚逐条进入对应政策正文。 [共享页脚](component-navigation.md#footer-links)
