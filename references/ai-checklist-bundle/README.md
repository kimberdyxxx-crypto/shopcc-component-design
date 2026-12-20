# AI Checklist 组件包（可上传标准 JSON）

按 [storefront-acceptance.md](../storefront-acceptance.md) 与 [component-implementation-checklist.md](../component-implementation-checklist.md) **全新实现**的可导入组件。不写入安装 SQL，不覆盖系统 `classic-*` / `v2-default-*` Key。

> **发布范围：** 完整 `components/*.json` 与 `_shared` 构建脚本**只在本仓库**维护，不随公开 LLM 静态目录（`external-ai-component-kit-web`）发布；公开指南只保留本 README 入口说明。

## 目录

| 路径 | 说明 |
|------|------|
| `components/` | 可上传的 `ai-checklist-*.json`（当前 **62** 个） |
| `_shared/` | 共享运行时与构建脚本（勿上传）；`social-icons.mjs` 为社媒 SVG 图标库（与 `references/assets/social-icons/` 同源，供页脚组件构建时注入） |
| `manifest.json` | 组件对照验收表、批次与状态 |
| `README.md` | 本说明 |

## 命名

- `componentKey`：`ai-checklist-<role>`
- `componentName`：`AI-…`
- SDK：`minimumSdkVersion` 与 `x-editor.sdkVersion` 均为 `2.26.0`

## 批次

四批均已生成（合计 **62** 个），抽检 Admin2 syntax-check 通过。已知契约缺口见 [组件实现清单 §5](../component-implementation-checklist.md#5-契约对照结论2026-12-10-审计)。**MCP 新制禁止复现这些硬缺口**，见 [llms.txt 硬缺口禁止](../llms.txt#agent-hard-gap-bans)。

1. **batch1** — 展示 / 导航 / 信任 / 订阅（28）
2. **batch2** — 商品 / 专辑 / 搜索 / 评价（17）
3. **batch3** — 购物车 / 结账 / 支付结果（6）
4. **batch4** — 账户 / 订单 / 404 / 维护 / 文章博客（11）

## 构建

在仓库根目录：

```powershell
node docs/storefront-v2/external-ai-component-kit/ai-checklist-bundle/_shared/build.mjs
```

可选抽检（需网络）：

```powershell
node docs/storefront-v2/external-ai-component-kit/ai-checklist-bundle/_shared/validate-sample.mjs
```

可选契约对照：

```powershell
node docs/storefront-v2/external-ai-component-kit/ai-checklist-bundle/_shared/audit-contracts.mjs
```

## 上传

Admin2 → 组件库 → 导入自定义组件：选择 `components/` 下单个 UTF-8 JSON（≤1 MiB）。导入前可用 [syntax-check](../component-basics.md#admin2-syntax-check)。
