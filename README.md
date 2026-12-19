# shopcc-component-design

ShopCC V2 storefront component development kit & **AI Skill** — SDK 2.26.0, component schema, page & component acceptance checklist, 62 reference components, 14 importable examples.

把这份仓库当作一个 **Agent Skill（技能）** 使用：根目录的 `SKILL.md` 是入口，`references/` 是官方 ShopCC V2 组件开发规范（2026-12-15 版 `external-ai-component-kit`）。任何支持读取本地文件 / Skill 的 AI 都能据此生成、修改和审查 **ShopCC V2 原生组件导入 JSON**（`format: "shopcc-v2-component"`）。

## 仓库结构

```
shopcc-component-design/
├─ SKILL.md              # Skill 入口：硬约束、关键契约速记、分册索引、交付自检
├─ references/           # 官方规范全文（152 个文件，保持原目录结构）
│  ├─ llms.txt           # 官方 LLM 入口页：按「要做什么」给分册链接
│  ├─ component-*.md     # 按功能拆分的分册（basics / navigation / cart / catalog / payment / account / editorial / display / subscription / editor / shared）
│  ├─ component.schema.json
│  ├─ storefront-acceptance.md          # 逐页 + 逐组件验收表
│  ├─ component-implementation-checklist.md
│  ├─ checkout-integration.md + checkout/
│  ├─ sdk-quick-reference.md + sdk/2.26.0/shopcc-sdk-v2.d.ts|js
│  ├─ storefront-v2-sdk-api-reference.md + api-controllers.ts + shopcc-sdk-v2.ts
│  ├─ ai-guide.md                       # 完整长指南
│  ├─ examples/                         # 14 个完整可导入示例
│  └─ ai-checklist-bundle/              # 62 个可导入对照组件
├─ LICENSE               # MIT
└─ README.md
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
- **必填**：`paramsSchema.x-editor.category` / `sdkVersion` / `loadingBox`（desktop / tablet / mobile 三档）；页面组件加 `pageType` 与 `functions`
- **图片**：ShopCC 受管公开位图 URL 展示位必须补 `?width=档位`
- **评价**：公开评价 `sdk.review.*` / `review.v2.*`；订单内评价 `sdk.review.mountOrder` 或 `review.v2.order` + `submit`
- **支付结果**：新制用 `sdk.paymentResult.read(renderResult, {signal})`
- **硬缺口禁止**：8 条官方点名的常见缺失（空事件桩、SKU 按显示名拼接、结账省略进阶契约等）

完整细节见 `SKILL.md` 与 `references/`。

## 版本

- 规范来源：`external-ai-component-kit` 2026-12-19 版（第 7 版，新增商品详情 `subtitle` 副标题接口）
- SDK：2.26.0
- 更新日期：2026-12-19

## License

MIT