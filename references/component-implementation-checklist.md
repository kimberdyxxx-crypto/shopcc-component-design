# 组件实现清单（制作约束摘要）

> 更新：2026-12-11  
> 完整五列表（SDK / 交互 / 插槽 / 钩子 / 生命周期）以 [storefront-acceptance.md](storefront-acceptance.md) 为准。  
> 本文只收制作时必须遵守的约束，并记录对照验收表的可上传实现包状态。

## 1. 先读哪里

| 目的 | 文档 |
|------|------|
| 逐页 / 逐组件验收 | [storefront-acceptance.md](storefront-acceptance.md) |
| Schema、loadingBox、CSP、图片 width | [component-basics.md](component-basics.md) |
| 插槽分类 | [component-shared.md](component-shared.md#component-plugin-slots) |
| 公开 SDK 形状 | [storefront-v2-sdk-api-reference.md](storefront-v2-sdk-api-reference.md) |
| 结账适配层 | [checkout-integration.md](checkout-integration.md) |

## 2. 硬约束（制作时不可破）

1. **SDK**：`minimumSdkVersion` 与 `paramsSchema.x-editor.sdkVersion` 均为 `2.26.0`；业务只经 `context.sdk`，禁止组件内直接 `fetch` / XHR / axios 打后台。
2. **交付**：标准 `format: shopcc-v2-component` JSON；单文件 ≤ 1 MiB；`componentName` 新制以 `AI-` 开头。
3. **导航与标识**：站内跳转走 SDK；商品/专辑用 `routeName`，文章/博客用 `slug`；禁止用数据库数字 ID 拼访客链接。
4. **金额**：分（最小货币单位）+ 当前或快照币种；购物车/订单快照金额按返回币种格式化。
5. **插槽**：按验收表留稳定 `data-plugin-slot`；空槽不占布局；同名槽每页唯一；刷新时保留槽节点。
6. **等待态**：首屏关键异步纳入顶层等待；未就绪区域无文字；切换对象立即撤下失效内容；防重复提交。
7. **生命周期**：用 `context.signal` 取消请求；计时器、订阅、弹层、媒体在 `context.onCleanup` 或 signal 中释放。
8. **结账**：优先直接用宿主 `sdk.checkout.createSession` / `createAssistedSession`（`calculate` → `submit`，卸载 `dispose`，读取上下文用 `sdk.checkout.snapshot`；旧版 [shopcc-checkout.js](checkout/shopcc-checkout.js) 适配层委托同一会话）；缺少会话方法时停止提交并提示宿主未升级，禁止自写创单。返回购物车/继续购物用 `sdk.navigation.requestExit`；提交前扩展用 `transactionExtensions` + `mountExtensions` / `accepted()`；支付结果自动刷新用 `sdk.paymentResult.watch`（单次读取用 `read`）。
9. **不覆盖系统 Key**：上传包不得使用已占用的 `classic-*` / `v2-default-*` / `payment-result` 等系统 `componentKey`。

## 3. functions 声明

`paramsSchema.x-editor.functions` 按实际承担能力填写（枚举见 [component.schema.json](component.schema.json)）。页面类型为「其他页面」时必须声明主体功能（如 `cart`、`checkout`、`not-found`、`maintenance`）。

## 4. 可上传对照实现包

目录：[ai-checklist-bundle/](ai-checklist-bundle/README.md)

| 项 | 状态（2026-12-10） |
|----|-------------------|
| 组件数 | **62**（batch1–4） |
| 命名 | `ai-checklist-*`，对照验收表 `acceptanceRef` |
| 构建 | `node .../ai-checklist-bundle/_shared/build.mjs` |
| 抽检 | Admin2 `component-syntax-check` 样本通过 |
| 安装 SQL | **不生成**；仅导入 JSON |
| 覆盖系统组件 | **否** |

四批：展示/导航/信任/订阅 28；商品/专辑/搜索/评价 17；购物车/结账/支付结果 6；账户/订单/404/维护/文章博客 11。

## 5. 契约对照结论（2026-12-10 审计）

**覆盖**：验收表「组件与标识」命名项 **60/60** 均有 `ai-checklist-*` 对照；另有能力项独立交付 `cart-drawer`、`blog-list`。  
**不等于契约完成**：当前包是「可上传对照骨架」——主路径 SDK/插槽/functions 多数到位，Admin2 syntax-check 通过；但五列（SDK/交互/插槽/钩子/生命周期）仍有缺口，**不能宣称生产验收通过**。

**新制规则**：MCP / Agent 新制或改造组件时，禁止复现下列硬缺口。强制条文见 [llms.txt 硬缺口禁止](llms.txt#agent-hard-gap-bans)；仓库内 MCP 契约与 `get_decoration_agent_guide` 的 `componentGuidelines` / `deliveryRules.componentConfiguration` 已摘要同规则。

### 5.1 对照包硬缺口（影响正确性或必做契约）

| 项 | 缺口 |
|----|------|
| 默认页头 | `cart:open` 为空实现；启用账户时未订 `auth:changed` / `auth:expired`（经典页头已订） |
| SKU 选择 | 须按公开契约用 `attr` 值下标匹配 `skus[].specs` 索引（兼容组名/组索引）；禁止凭显示名拼 SKU 或假定全组合存在 |
| 结账 | 无 `data-checkout-insurance` / `mountInsurance`；无州/城市字典与 `captureLead`；无 `orderItemsAfter` / `createActivitySource` |
| 商品详情 New B | 有 `guestMessage.submit`，无 `guestMessage.image`；无分享/放大完整交互 |
| 购物车抽屉 | 有 Escape 关闭，关闭后焦点恢复不完整 |

### 5.2 软缺口（选做/可降级，清单仍建议）

- 登录可选 `auth.register`
- 默认商品轮播 / 卡片列表快捷加购未普遍打开
- 文本模块未必走 `renderSafeHtml`（文章/博客已走）
- 约 13 个组件仅靠 `{signal}`，无显式 `onCleanup`（审计脚本报 missingCleanup）
- 能力表独立项未单做：搜索建议、优惠活动展示块、离开挽留插件、独立物流块等（部分由主体顺带覆盖）

### 5.3 审计命令

```powershell
node docs/storefront-v2/external-ai-component-kit/ai-checklist-bundle/_shared/audit-contracts.mjs
```

## 6. 与系统组件、MCP 的关系

- 系统 `classic-*` / `v2-*` 仍由工作台 SQL / 冻结导出维护；本清单的 `ai-checklist-*` 是**平行可导入实现**，用于对照验收与二次装修。
- **公开系统金样板（2026-12-11，A+①）**：`publicOnly` 可搜到的系统公开组件已对齐硬约束；必做公开 Key 五列达标。MCP 优先 `inspect`：`v2-default-header`、`v2-default-footer`、`v2-default-product-list`、`v2-default-product-detail`、`v2-default-cart`、`classic-checkout-one`、`v2-default-payment-result`、`v2-default-subscribe`、`v2-default-account`、`v2-default-login`。仓库 release：`frontend-v2/generated/storefront/releases/20261211-public-exemplar-compliance/`。审计：`node frontend-v2/scripts/audit-public-exemplar-contracts.cjs`。
- MCP Agent 制组件仍走标准 JSON + 现有运营登记；不要在公开指南中教生成或执行安装 SQL。仓库内 MCP 契约见 `docs/api-contract/shopcc-mcp.md`（不在本公开静态目录内）。
