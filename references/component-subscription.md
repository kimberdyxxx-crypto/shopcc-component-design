# 邮件订阅

独立表单归入「邮件订阅」。页脚嵌入订阅时仍归「页脚」。只有订阅提交需要 sdk.newsletter.subscribe({email}, {signal})；emailTemplateId 仅在目标店铺和对应版本明确支持且有真实选择时传入。静态订阅入口、说明和跳转无需写接口。

在表单和提交反馈区之后、表单元素外保留 `subscription-form-after`。独立表单和页脚内嵌表单遵循同一位置要求。

用户明确提交后校验邮箱，提交期间禁用重复操作，展示成功、已订阅、失败和恢复状态。附带同意控件时须遵守该表单的确认约定；未同意时禁止发送。独立试稿或未授权装修预览用提示或模拟，不对真实邮箱提交。避免在 console、参数或 URL 记录邮箱和后台凭据。页脚集成见[导航指南](component-navigation.md)。

`await sdk.newsletter.subscribe({email,emailTemplateId?}, {signal})` 直接返回 `{status}`。已知值为 `subscribed` 与 `already_subscribed`，按值显示订阅成功或已订阅；失败由 SDK 抛错，可恢复提交。使用店铺邮件模板时，字段为字符串，`x-editor.control="select"`，`x-editor.options="getEmailTemplates"`。模板仅用于主动提交，重复提交可能再次触发模板邮件。
