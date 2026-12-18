# 国家、州／省与城市联想

国家选择器显示完整字典，并保存 ISO 两位代码。州／省、城市是可手填的文本字段，候选仅用于辅助输入。订单仍提交地址文字；州 ID 只用于查询城市。配送资格由结账流程确认。

地区候选使用 [Countries States Cities Database](https://github.com/dr5hn/countries-states-cities-database/tree/a1883512fabedb84dda5ad3c62d5fe67842279a7) 的离线数据，按 ODbL-1.0 提供。展示或复用候选时保留项目来源和许可证说明。候选覆盖取决于数据集和国家。

## SDK 2.26.0 调用

```javascript
const sdk = context.sdk;
const countries = await sdk.country.list({ signal: context.signal });
const states = await sdk.country.states(
  { country: 'US', query: 'Cal', limit: 12 },
  { signal: context.signal }
);
const cities = await sdk.country.cities(
  { country: 'US', stateId: '1416', query: 'Los', limit: 12 },
  { signal: context.signal }
);
```

SDK 方法直接返回数组。

| 方法 | 参数 | 说明 |
| --- | --- | --- |
| country.list(options?) | signal、timeoutMs | 完整国家数组，不分页、不按配送范围过滤 |
| country.states(query,options?) | country必填；query可空；limit可选 | 国家代码自动归一化大写；州名称、原生名称和代码可匹配；query为空返回排序靠前的少量州 |
| country.cities(query,options?) | country和query必填；stateId、limit可选 | stateId限制在本国所属州；未传则在当前国家搜索；query为空返回[]，不枚举全库 |

limit默认20，范围1—50，超出返回错误；query最多100字符，不接收控制字符；未知国家或不属于当前国家的stateId使 SDK 抛出参数错误。无匹配返回成功空数组，区别于加载失败。城市同名可能出现于不同州，用stateName显示区分，不凭城市名称推断唯一州。

## 返回结构

三份公开字典可在受控预览中读取。

国家响应片段（实际返回完整数组）：

```json
[{"code":"US","name":"United States"}]
```

州响应示例：

```json
[{"id":"1416","code":"CA","name":"California","country":"US","nativeName":"California"}]
```

城市响应结构示例（id为示意值，应使用实际接口值）：

```json
[{"id":"example-city-id","name":"Los Angeles","country":"US","stateId":"1416","stateName":"California"}]
```

id和stateId是离线数据集的字符串标识，不是ShopCC业务数据库ID，不用于商城路由或替代订单地址文本；升级数据后重新搜索，不永久假定示例ID稳定。

## 地址交互

1. 国家显示name、保存code；保留原有默认国家、地址恢复值和国家列表失败重试，不擅自选列表第一项。
2. 输入州后250ms防抖查询，城市至少输入2字符再查询。切换国家、继续输入、组件销毁或账单字段禁用时取消旧请求，同时用递增序号/国家版本丢弃迟到响应；单靠AbortController不足以防止不支持取消的传输返回旧数据。
3. 选择州后保存内部stateId并把name写入文本框；修改州文本立即解除旧ID，清理之前选中州对应的城市。完整输入州名或代码时，允许唯一精确匹配建立归属；多个匹配不能猜。
4. 城市优先按已选州查询。州有手填文字但未识别时，先尝试精确识别该州；无法唯一识别就保留城市手填并提示，不带着旧州ID或忽略手填州跨州推荐。州为空时可按国家搜索，选中城市后可填入其州名。
5. 实际更换国家才清空旧州/城市。国家列表重试、相同值change事件、账单同地址开关或预览布局变化不得无故清空用户数据。收货和账单各自维护状态。
6. 菜单支持鼠标/触摸点选、上下键、Enter与Escape，输入框使用combobox/listbox关系和稳定的可访问名称。使用textContent显示候选，不能把数据当HTML插入。
7. 联想失败显示可手填提示；候选不是强制校验。原有订单、报价、配送、税费、运费险和支付接口沿用；国家变化仍触发原配送筛选，字典包含该国家不代表支持配送。

[国家选择示例](examples/v2-open-country-fields.json)演示独立收货和账单选择。[地区联想示例](examples/v2-open-region-fields.json)另含候选、失败回退和来源署名。
