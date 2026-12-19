# SHOPOEM 后台（单店独立站）

以 smokvera2 为例，2026-12 实测。文中路径默认相对当前后台域名。

## 1. 实操店铺参数

- 店铺临时域名：`https://smokvera2.zenshop.cn`（预览有 "Preview Mode" 水印，正常）
- `store_id = 248896`；`theme_id = 521972`（主题名 "帝法特 default"）
- Space 13 标签页：p1=`/admin/theme`、p2=`/admin/card?theme_id=521972`（装修编辑器，含预览 iframe）、p3=参考站 us-cigdepot.com、p4=公告栏插件 `https://plugin.oemapps.com/248896/bartool/list/operate/1/17435`

## 2. 登录态与请求头

```js
// 在任意已登录后台页面内
const token = JSON.parse(localStorage.getItem("userInfo")).token; // 36 位字符串
fetch("/api/themes/521972/data?route=index%2Findex&route_handle=", {
  headers: { token, "content-type": "application/json" }
});
```

- `localStorage.userInfo` 还有 `adminInfo / storeInfo / platform / password_check` 等键。
- 统一响应：`{code: 0, msg: "success", data: ...}`；失败 `code != 0`（如 `1001 数据不存在`）。
- 路径相对，`page.evaluate` 里直接 `fetch` 同源自动带 cookie。

## 3. 主题数据结构（动笔前先 GET 看现状）

```
GET /api/themes/{themeId}/data?route=index%2Findex&route_handle=
```

返回 `data`：

- `sections`：**有序数组**，首页渲染顺序 = 数组顺序。元素 `{id, type, fixed?, position?, params:{settings:{...}, blocks:[...]}}`。`type` 取值：`header`、`footer`、各种 `block_*`。
- `theme`：`{id, store_id, params, preview_params, publish_at, updated_at, ...}`。`params` 与 `preview_params` 都是 **JSON 字符串**，结构 `{sections:{header:{settings,blocks,type}, footer:{...}}, title_font, general_font, main_color, ...}`（`params` = 线上/已发布态，`preview_params` = 编辑器草稿态）。
- `global`：全局样式键。
- ⚠️ **每次 GET，header / footer 的 section.id 都会变**（实测 1797685041 → 1797685280 → 1797687338 → 1797687355），只有 `block_*` 的 id 稳定。对 header/footer 的 id 发 PUT 必失败。

全量积木 schema（所有 type 的默认 settings、blocks 项字段、可选项，约 300KB）：
`GET /api/themes/{themeId}/sectionsconfig` → `data` 按 type 为 key（含 `header`/`footer`/各 `block_*`）。存档：`<项目>/smokvera/api/sectionsconfig.json`。

## 4. 写入接口总表（全部实测）

| 操作 | 方法与路径 | body | 备注 |
|---|---|---|---|
| 更新已有积木 | `PUT /api/themes/{themeId}/sections/{sectionId}` | `{"params": {...完整 params：settings + blocks}}` | 仅对 `block_*` 有效；对 header/footer 恒返回 1001 |
| 新建积木 | `POST /api/themes/{themeId}/sections` | `{"type":"block_xxx","route":"index/index"}` | 成功后重新 GET data，id 不在旧集合里的新 section 即新建的（或 id 最大的新条目） |
| 重排顺序 | `POST /api/themes/{themeId}/sections/batchsave` | `{"sections":[按目标顺序的完整 section 对象]}` | 从 GET data 拿全量（含 header/footer）按目标顺序排列整体传回 |
| 改 header / footer / 全局 | `PUT /api/themes/{themeId}/globaldata` | `{"params":{...}}` | **必须包 params**；支持局部合并 |
| 发布 | `POST /api/themes/{themeId}/publishments` | `{"default":1,"real_time":1}` | 返回 `{"data": true}` |
| 菜单列表 | `GET /api/navs?page=1&pagesize=50` | – | `data.list[{id, nav_name, type, item:["Home",...]}]` |
| 读菜单 | `GET /api/navs/{navId}` | – | `data.name` + `data.nav_item:[{id, nav_item_name, url_json:{...}, ...}]` |
| 改菜单 | `PUT /api/navs/{navId}` | `{"nav_name":"...","children":[...]}` | 见 §7 |
| 商品列表 | `GET /api/products?page=1&pagesize=50` | – | `data.list` + `data.paginate{total}` |
| 专辑列表 | `GET /api/collections?page=1&pagesize=50` | – | `data.collections[{id, handle, ...}]` |
| 主题列表 | `GET /api/themes?page=1&pagesize=20` | – | 直接返回数组（含 `default:1` 标记） |
| 上传签名 | `GET /api/upload/sign` | – | `data{policy, signature, accessid, host, dir, cdn_url}` |
| 资源登记 | `POST /api/resources` | `{width, height, file_size:"<str>", file_name, oss_bucket:"<key>", file_type:"image", params:{}}` | 见 §8 |

### 更新积木

```js
// 先把 GET data 里的 params 完整取来，只改要改的键
const body = { params: { ...oldParams, settings: { ...oldParams.settings, title: "新标题" } } };
await fetch(`/api/themes/521972/sections/13850879`, {
  method: "PUT",
  headers: { token, "content-type": "application/json" },
  body: JSON.stringify(body)
});
```

### header / footer / 全局设置（globaldata，重点）

```json
// 改 header
{"params": {"sections": {"header": {"settings": {...}, "blocks": [], "type": "header"}}}}
// 改 footer
{"params": {"sections": {"footer": {"settings": {...}, "blocks": [], "type": "footer"}}}}
// 改全局字体
{"params": {"title_font": {...}, "general_font": {...}}}
```

- 支持局部合并：只传 header、只传 footer、或只传 `title_font`，互不影响。
- ⚠️ 不包 `params` 的裸 body（如 `{sections:{header:...}}`）也会返回 success:true，但什么都不改——务必带 `params`。
- 编辑器右侧「头部/页尾」面板本质就是调这个接口。

### 重排顺序（batchsave）

```js
const data = await (await fetch("/api/themes/521972/data?route=index%2Findex&route_handle=", {headers:{token}})).json();
const sections = data.data.sections; // 完整对象数组
const order = ["header", "block_slides", ...]; // 按目标顺序用 id 排
const sorted = [...sections].sort((a,b) => order.indexOf(a.id) - order.indexOf(b.id));
await fetch("/api/themes/521972/sections/batchsave", {
  method: "POST", headers: { token, "content-type": "application/json" },
  body: JSON.stringify({ sections: sorted })
});
```

### 发布

```js
await fetch("/api/themes/521972/publishments", {
  method: "POST", headers: { token, "content-type": "application/json" },
  body: JSON.stringify({ default: 1, real_time: 1 })
}); // → {"data": true}
```

发布后编辑器预览 iframe 要 `p2.reload()` 才会同步最新数据。

## 5. 积木字段速查（本次实际用过的）

> 完整可选值查 `sectionsconfig`；下面只列实测可用的最小结构。

**block_slides（轮播大图）**

```json
settings: {"is_play": true, "duration": 5, "height": "center", "is_width_fill": true}
blocks: [{
  "pc_image": {"src": "...", "alt": ""}, "mobile-image": {"src": "...", "alt": ""},
  "position": "center", "title": "...", "subtitle": "...", "title_color": "#fff",
  "link": {"type": 0, "title": "...", "url": "/collections/shop-all", "source_id": ""},
  "button_text": "Shop Now", "button_background_color": "#9A0904", "button_font_color": "#fff",
  "mask": "30", "mask_color": "#000", "block_type": "slide-item"
}]
```

注意：PC 图键名 `pc_image`（下划线），移动图键名 `mobile-image`（连字符）。

**block_blank（空白条）**：`settings {"pc_height": 30, "mobile_height": 20, "bg": ""}`，`blocks: []`

**block_slogan（卖点条 / 图标+标题+说明）**

```json
settings: {"title": "...", "detail": "...", "mobile_swiper": false}
blocks: [{"icon": "oemsaas-zhekou", "image": {"src": "", "alt": ""}, "title": "Better Prices", "content": "...", "block_type": "slogan-item"}]
```

实测可用 icon：`oemsaas-zhekou`（价格/折扣）、`oemsaas-wuliu`（物流）、`oemsaas-xinyongka`（支付）、`oemsaas-liaotian`（客服/聊天）。

**block_collection_list（专辑商品列表）**

```json
settings: {"collection": {"id": 167651, "title": "Most Popular"}, "title": "...", "detail": "...",
  "is_fill": false, "product_number": "4", "pc_number": "4", "wap_number": "2", "more_text": "View More", ...}
blocks: []
```

**block_faq**

```json
settings: {"title": "...", "detail": "...", "faq_bg": "#F6F6F6", "faq_color": "#1D1F21"}
blocks: [{"question": "...", "answer": "<p>...</p>（支持原生 HTML，如 <a href=\"/pages/contact-us\">Contact Us</a>）", "block_type": "item"}]
```

**block_gallery（图片画廊，如 Recently Packed Orders）**

```json
settings: {"is_fill": false, "block_title": "...", "block_detail": "...", "bg_color": "#FFFFFF", "button_text": "", ...}
blocks: [{"detail": "", "image": {"src": "...", "alt": ""}, "link": {"type": "", "title": "", "url": ""}, "block_type": "list-item"}]
```

**block_html（自定义 HTML —— SHOPOEM 装修加速主力）**

```json
settings: {"title": "Customer Reviews", "html": "<style>...</style><div class=\"skvr2-...\">...</div>", "fullScreen": true}
blocks: []
```

- 整段 HTML/CSS/JS 全写在 `settings.html` 里；`fullScreen: true` 时容器全宽，宽度自己控制。
- 建议自建 class 前缀（如 `skvr2-`）避免主题样式冲突。
- ⚠️ 主题自带的 `block_comment_image`（晒图买家秀）按**真实商品评论数据**渲染，0 条评论时自动整体隐藏——要展示评论墙只能用 `block_html` 自己写。
- 实测参考站（us-cigdepot.com）样式数值（照抄时用）：h2 28px/500 `#121b17`；卡片 bg `#F6F6F6`、3 列 gap 30px；星级白胶囊 120×24、radius 12、`box-shadow: 0 2px 6px rgba(0,0,0,.16)`、top -12px、5 个 16px 星 fill `#F8AD6B`；作者行 20×20 美国旗 + 加粗打码昵称；内容 padding 30px 20px 20px；商品行缩略图 50×50、上分隔线 `rgba(18,27,23,.2)`；View More 按钮 `.secondary_btn` 16px `#2C676A` 描边、radius 6、高 48；画廊 6 图 610×813、bg `#FFFFFF`。

**block_rich_text（富文本块）**

```json
settings: {"padding": {"top": "0", "left": "0", "right": "0", "bottom": "0"}, "mobile_padding": {...},
  "pc_max_width": 100, "text_algin": "center", "title": "...", "detail": "<p>HTML</p>",
  "btn_text": "...", "link": {...}, "content_radius": "...", "bg_color": "...", "text_color": "...",
  "btn_color": "...", "btn_bg": "...", ...}
```

注意原系统字段拼写是 `text_algin`（不是 align）。

**block_image（大图 CTA）**

```json
settings: {"web_image": "...", "mobile_image": "...", "slide_path": {"type": 0, "url": "/collections/shop-all", ...},
  "height": "middle", "is_full": true, "mask_transparent": "30", "mask_color": "#000",
  "title": "...", "content": "...", "text_position": "center", "text_align": "center", "text_size": "big",
  "title_color": "#fff", "content_color": "#fff", "button_text": "VIEW MORE",
  "button_background_color": "...", "button_font_color": "#fff"}
```

整块被 `<a href=slide_path>` 包裹，点整个图都跳转。

**header settings 常用键**

```json
{"is_board": false, "is_index_board": true,
 "logo_pic": {"src": "...", "alt": ""}, "pc_logo_pic": {"src": "...", "alt": ""}, "wap_logo_pic": {"src": "...", "alt": ""},
 "pc_logo_w": 110, "wap_logo_w": 84,
 "nav": {"id": "868359", "title": "顶部导航菜单"},
 "nav_bg": "#ffffff", "menu_color": "#1d1f21", "icon_color": "#1d1f21", "is_fixed": true}
```

- `is_board`：主题自带公告栏开关；使用外部公告栏插件时要设 `false`，否则两条公告栏。
- `nav.id` / `nav.title` 绑定菜单（见 §7）。

**footer settings 常用键**

```json
{"nav": {"id": "868358", "title": "页尾菜单"}, "bg-color": "#2C676A", "font-color": "#E6F0EF",
 "dt-font-color": "#FFFFFF", "copyright": "©{{ date_year }} SMOKVERA · All Rights Reserved."}
```

`{{ date_year }}` 是模板变量，前台自动输出当年年份。

**全局字体对象（title_font / general_font）**

```json
{"handle": "work_sans_n5", "family": "Work Sans", "style": "normal", "weigth": 500,
 "font_face": "@font-face {font-family:'Work Sans';font-style:normal;font-weight:500;src:url(https://fonts.gstatic.com/s/worksans/v11/....woff2) format('woff2');}"}
```

权重字段拼写是 **`weigth`**（系统原拼写，别改成 weight）；常规体重用 `work_sans_n4`、`weigth: 400`。

## 6. 菜单（导航）

- 后台页面：`/admin/menus/edit/{navId}?page=1&pagesize=50`
- 列表：`GET /api/navs?page=1&pagesize=50`
- 读单个：`GET /api/navs/{navId}` → `data.name`、`data.nav_item: [{id, nav_item_name, url_json, ...}]`
- 修改（实测成功并可回读）：`PUT /api/navs/{navId}`

```json
{
  "nav_name": "顶部导航菜单",
  "children": [
    {"id": 123, "nav_item_name": "Home", "url_json": {"type": 1, "url": "/", "title": "Home", "source_id": ""}},
    {"id": 124, "nav_item_name": "Shop All", "url_json": {"type": 2, "url": "/collections/shop-all", "title": "Shop All", "source_id": 167634}}
  ]
}
```

- 保留原 item 的其它字段（如 `id`），只改 `nav_item_name` / `url_json`。
- `url_json.type` 观察值：`1` 自定义/首页（url `/`）；`2` 专辑（url `/collections/{handle}`，`source_id`= 专辑数字 id）；`5` 自定义页（url `/pages/{slug}`，slug 大小写不敏感）；`7` 专辑总列表 `/collections`；`15` 搜索；`6` 旧值（`/collections/all`）。拿不准时保留原 type 只改 url。
- 前台：header / footer 的 `nav.id` 指向菜单 id；导航宽度不足时尾部项会被自动收进 "More Links"（`display:none` 的 more-menu），属正常现象。

## 7. 图片 / 媒体上传（OSS 直传 + 资源登记）

全部在已登录后台页面里 `evaluate` 执行（页面内 `fetch`）：

1. `GET /api/upload/sign`（header token）→ `data{policy, signature, accessid, host, dir, cdn_url}`（实测 host `https://oemsaas-oss-us01-web.oss-accelerate.aliyuncs.com`，cdn_url `https://cdn.janvizopic.com`）
2. 组 `FormData` → POST 到 `host`：
   - `key` = `dir + "<name>-" + Date.now() + ext`（如 `uploader/smk-logo-1766xxxxxx.jpg`）
   - `policy`、`OSSAccessKeyId: accessid`、`signature`、`success_action_status: "200"`、`x-oss-forbid-overwrite: "true"`、`file: File`
   - 成功 status 200 或 204；**不要手动设 content-type**（让浏览器生成 boundary）
3. 最终 URL = `cdn_url.replace(/\/?$/, "/") + key`
4. 登记媒体库：`POST /api/resources` body `{width, height, file_size: String(size), file_name, oss_bucket: key, file_type: "image", params: {}}`
5. 本地文件 → 页面：Node 读文件转 base64 → `evaluate` 里 `atob` → `Uint8Array` → `new File([bytes], name, {type})`。（19 张图实测一次搞定）
6. 参考站图片搬运：在参考站标签页里 `fetch(url).arrayBuffer()` → base64 返回 → 写本地 → 再走上面流程（跨域下载在页面里最稳）。
7. 取宽高：PNG 在 bytes 16-23（大端 uint32）；JPEG 遍历 SOF 段（0xFFC0 / 0xFFC2）。带 EXIF 旋转的图浏览器会自己转正，存储宽高按像素算即可。

## 8. 只读数据 & 前台链接规则

- 商品：`GET /api/products?page=1&pagesize=50` → `data.list`（含 `id / handle / title / image.src`）+ `data.paginate`
- 专辑：`GET /api/collections?page=1&pagesize=50` → `data.collections[{id, handle, ...}]`
- 主题：`GET /api/themes?page=1&pagesize=20` → 数组
- 前台链接：商品 `/products/{handle}`；专辑 `/collections/{handle}`；自定义页 `/pages/{slug}`

## 9. 编辑器预览核验（DOM + 截图）

- 编辑器（p2）里预览是 iframe：`const f = document.querySelector('iframe[src*="theme_id=521972"]')`；`f.contentDocument` 查 DOM；`f.contentWindow.scrollTo(0, y)` 滚到位置后 `p2.screenshot({path})`。
- 发布或 PUT 后先 `await p2.reload()`，等约 5 秒再核验。
- 懒加载图片：滚到位后等 1.5~2.5 秒再截图；Swiper 未滑到的 slide 显示占位图（1020px 宽 png）属正常。
- 参考站实况提取：在参考站标签页 `evaluate` 里抓 `getComputedStyle` 数值、区块 HTML（截断保存），照抄成 `.skvr2-*` 自建 class。

## 10. 应用 / 插件

- 应用商店安装后，插件后台在独立域：`plugin.oemapps.com/{store_id}/{app}/...`（公告栏工具：`https://plugin.oemapps.com/248896/bartool/list/operate/1/17435`，方案名 "Smokvera Top Announcement Bar"：红底 `#9A0904` 白字 3 条滚动 + 关闭按钮）。
- 用外部公告栏后，把主题 header `is_board` 设 `false`。
- 其余已安装未配置的插件：全场活动进度条、最近浏览记录、客服工具栏、SaleSmartly（需账号）、安全信任助手、AI 商品评论。

## 11. 本次已建 ID 备忘（以实时 GET data 为准，重排后 id 不变）

- 首页区块：`13850515` block_slides（hero）、`13850411` block_html（Customer Reviews）、`13850878` blank、`13850879` slogan、`13850880` collection_list、`13850881` faq、`13850882` gallery、`13850883` rich_text（Email Notice）、`13850884` blank、`13850885` slides、`13850886` blank、`13850887` faq、`13850888` image
- 顶部菜单 `868359`；页尾菜单 `868358`
- 已上传素材：AI 素材 12 张 + 参考站素材 19 张 → `smokvera/api/uploaded-assets.json` / `uploaded-assets2.json`；参考站实况 `ref-live.json` / `ref-blocks.json`；发布后快照 `data-built2.json` / `data-live5.json`
- 存档目录：`C:\Users\Admin\Doubao\chats\2026-12-18\new-chat-3\smokvera\`（`api\` 下 `sectionsconfig.json`、`data-built2.json`、`data-live5.json`、`theme-build.json`、`uploaded-assets*.json`、`products-all2.json`、`collections-all.json`、`ref-live.json`、`ref-blocks.json`、`nav-top-new.json`、`reviews-v2.html` 等）；素材 `smokvera\img\`
