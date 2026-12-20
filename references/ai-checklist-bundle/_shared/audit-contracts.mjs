/**
 * 对照 storefront-acceptance 抽检已生成组件的槽 / SDK / 事件契约。
 * 用法：node .../audit-contracts.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.resolve(__dirname, '../components');

const rules = [
  { key: 'ai-checklist-header', slots: ['data-storefront-header'], sdk: ['navigationData.get'], events: ['cart:changed'] },
  { key: 'ai-checklist-classic-header', slots: ['data-storefront-header'], sdk: ['navigationData'], events: ['cart:changed'] },
  { key: 'ai-checklist-footer', slots: ['data-storefront-footer'], sdk: ['navigationData'], events: [] },
  { key: 'ai-checklist-classic-footer', slots: ['data-storefront-footer'], sdk: [], events: [] },
  { key: 'ai-checklist-subscribe', slots: ['subscription-form-after'], sdk: ['newsletter.subscribe'], events: [] },
  { key: 'ai-checklist-newsletter', slots: ['subscription-form-after'], sdk: ['newsletter.subscribe'], events: [] },
  { key: 'ai-checklist-product-list', slots: ['catalog-results-after'], sdk: ['product.'], events: ['currency:changed'] },
  { key: 'ai-checklist-product-list-page', slots: ['catalog-results-after'], sdk: ['product.'], events: ['currency:changed'] },
  { key: 'ai-checklist-product-card-list', slots: ['catalog-section-after'], sdk: ['product.'], events: ['currency:changed'] },
  { key: 'ai-checklist-product-carousel', slots: ['catalog-section-after'], sdk: [], events: ['currency:changed'] },
  { key: 'ai-checklist-default-product-carousel', slots: ['catalog-section-after'], sdk: [], events: ['currency:changed'] },
  { key: 'ai-checklist-product-tabs', slots: ['catalog-section-after'], sdk: [], events: ['currency:changed'] },
  { key: 'ai-checklist-collection-card-list', slots: ['catalog-section-after'], sdk: ['collection'], events: [] },
  { key: 'ai-checklist-collection-list-page', slots: ['catalog-results-after'], sdk: ['collection'], events: [] },
  { key: 'ai-checklist-collections', slots: ['catalog-section-after'], sdk: ['collection'], events: [] },
  { key: 'ai-checklist-collection-orbit', slots: ['catalog-section-after'], sdk: ['collection'], events: ['currency:changed'] },
  { key: 'ai-checklist-collection-products-press', slots: ['catalog-results-after'], sdk: ['collection'], events: ['currency:changed'] },
  {
    key: 'ai-checklist-product-detail',
    slots: ['product-detail-price-after', 'product-detail-variants-after', 'product-detail-actions-after'],
    sdk: ['product.detail', 'cart.add'],
    events: ['currency:changed'],
  },
  {
    key: 'ai-checklist-product-detail-new-a',
    slots: ['product-detail-price-after', 'product-detail-variants-after', 'product-detail-actions-after'],
    sdk: ['product.detail', 'cart.add'],
    events: ['currency:changed'],
  },
  {
    key: 'ai-checklist-product-detail-new-b',
    slots: ['product-detail-price-after', 'product-detail-variants-after', 'product-detail-actions-after'],
    sdk: ['product.detail', 'cart.add'],
    events: ['currency:changed'],
  },
  {
    key: 'ai-checklist-default-product-detail',
    slots: ['product-detail-price-after', 'product-detail-variants-after', 'product-detail-actions-after'],
    sdk: ['product.detail', 'cart.add'],
    events: ['currency:changed'],
  },
  {
    key: 'ai-checklist-cart',
    slots: ['cart-items-after', 'cart-summary-after'],
    sdk: ['cart.snapshot', 'cart.update', 'cart.remove'],
    events: ['cart:changed'],
    forbidSubscribe: ['cart:open'],
  },
  {
    key: 'ai-checklist-cart-drawer',
    slots: ['cart-drawer-items-after', 'cart-drawer-summary-after'],
    sdk: ['cart.snapshot'],
    events: ['cart:open', 'cart:changed'],
  },
  {
    key: 'ai-checklist-checkout',
    slots: ['checkout-summary-after', 'checkout-payment-after'],
    sdk: ['ShopCCCheckout', 'requestExit'],
    events: ['currency:changed', 'auth:changed'],
  },
  {
    key: 'ai-checklist-checkout-one',
    slots: ['checkout-summary-after', 'checkout-payment-after'],
    sdk: ['ShopCCCheckout', 'requestExit'],
    events: ['currency:changed', 'auth:changed'],
  },
  { key: 'ai-checklist-payment-result', slots: ['payment-result-status-after'], sdk: ['paymentResult.read'], events: [] },
  { key: 'ai-checklist-default-payment-result', slots: ['payment-result-status-after'], sdk: ['paymentResult.read'], events: [] },
  {
    key: 'ai-checklist-account',
    slots: ['account-overview-after'],
    sdk: ['auth.me', 'order.list', 'auth.logout', 'customer.profile', 'review.v2.orders'],
    events: ['auth:changed', 'auth:expired'],
  },
  {
    key: 'ai-checklist-default-account',
    slots: ['account-overview-after'],
    sdk: ['auth.me', 'order.list', 'review.v2.orders'],
    events: ['auth:changed', 'auth:expired'],
  },
  {
    key: 'ai-checklist-order-detail',
    slots: ['order-detail-summary-after'],
    sdk: ['order.detail', 'review.v2.order', 'review.v2.submit', 'uploadPhoto'],
    events: ['auth:changed', 'auth:expired'],
  },
  {
    key: 'ai-checklist-default-order-detail',
    slots: ['order-detail-summary-after'],
    sdk: ['order.detail', 'review.v2.order', 'review.v2.submit', 'uploadPhoto'],
    events: ['auth:changed', 'auth:expired'],
  },
  { key: 'ai-checklist-article-content', slots: ['article-content-after'], sdk: ['article.detail', 'segment'], events: [] },
  { key: 'ai-checklist-blog-content', slots: ['blog-content-after'], sdk: ['blog.detail', 'segment'], events: [] },
  { key: 'ai-checklist-articles', slots: ['editorial-list-after'], sdk: ['article.page'], events: [] },
  { key: 'ai-checklist-blogs', slots: ['editorial-list-after'], sdk: ['blog.page'], events: [] },
  { key: 'ai-checklist-login', slots: [], sdk: ['auth.sendCode', 'auth.verifyCode'], events: [] },
  { key: 'ai-checklist-product-reviews', slots: [], sdk: ['review.'], events: [] },
];

/** 更深一层的行为缺口（源码语义，非简单字符串）。 */
const semanticChecks = [];

function hasSubscribe(js, eventName) {
  return new RegExp(String.raw`(?:\.on\(|events\.on\()\s*['"]${eventName}['"]`).test(js)
    || js.includes(`'${eventName}'`) && js.includes('onCurrency') && eventName === 'currency:changed'
    || (eventName === 'currency:changed' && js.includes('onCurrency('));
}

const gaps = [];
for (const r of rules) {
  const filePath = path.join(dir, `${r.key}.json`);
  const j = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const html = j.htmlCode || '';
  const js = j.jsCode || '';
  const blob = html + '\n' + js;
  const missSlots = r.slots.filter((s) => !blob.includes(s));
  const missSdk = r.sdk.filter((s) => !js.includes(s));
  const missEv = r.events.filter((s) => !hasSubscribe(js, s) && !js.includes(s));
  const forbidHits = (r.forbidSubscribe || []).filter((s) => hasSubscribe(js, s));
  const hasCleanup = js.includes('onCleanup');
  if (missSlots.length || missSdk.length || missEv.length || forbidHits.length || !hasCleanup) {
    gaps.push({
      key: r.key,
      missSlots,
      missSdk,
      missEv,
      forbidHits,
      missingCleanup: !hasCleanup,
    });
  }
}

// 额外语义扫描：细节能力
const deep = [
  {
    key: 'ai-checklist-product-detail-new-a',
    need: ['review.summary'],
    note: 'New A 启用评分摘要应接 sdk.review.summary',
  },
  {
    key: 'ai-checklist-product-detail-new-b',
    need: ['guestMessage'],
    note: 'New B 应接询问 guestMessage（客户评价由独立评价组件承担）',
  },
  {
    key: 'ai-checklist-header',
    need: ['auth:changed', 'auth:expired'],
    note: '有账户状态时应订阅 auth 事件（若启用账户入口）',
    soft: true,
  },
  {
    key: 'ai-checklist-classic-header',
    need: ['currency'],
    note: '启用币种控件时应接 currency',
    soft: true,
  },
  {
    key: 'ai-checklist-checkout',
    need: ['data-checkout-insurance', 'checkout-insurance', 'mountInsurance'],
    note: '邮包险主动挂载点 / mountInsurance 未声明',
    soft: true,
    any: true,
  },
  {
    key: 'ai-checklist-checkout-one',
    need: ['data-checkout-insurance', 'mountInsurance'],
    note: '邮包险主动挂载点未声明',
    soft: true,
    any: true,
  },
  {
    key: 'ai-checklist-default-product-carousel',
    need: ['cart.add'],
    note: '默认商品轮播快捷加购契约',
    soft: true,
  },
  {
    key: 'ai-checklist-product-card-list',
    need: ['cart.add'],
    note: '卡片列表快捷加购为可选但清单建议支持',
    soft: true,
  },
  {
    key: 'ai-checklist-cart-drawer',
    need: ['focus', 'Escape', 'aria-hidden'],
    note: '抽屉应支持 Escape / 焦点恢复',
    soft: true,
    any: true,
  },
  {
    key: 'ai-checklist-login',
    need: ['auth.register'],
    note: '独立注册为可选',
    soft: true,
  },
  {
    key: 'ai-checklist-footer',
    need: ['newsletter.subscribe', 'subscription-form-after'],
    note: '默认页脚嵌入订阅应有表单槽与 subscribe',
    soft: true,
    any: false,
  },
  {
    key: 'ai-checklist-order-detail',
    need: ['isDelivered', 'review.v2.order', 'review.v2.submit', 'uploadPhoto', 'review.v2.remove', 'reviewId'],
    note: '订单详情评价需送达判定 + 资格读取 + 提交 + 图片上传 + reviewId 删除',
    soft: false,
  },
  {
    key: 'ai-checklist-default-order-detail',
    need: ['isDelivered', 'review.v2.order', 'review.v2.submit', 'uploadPhoto', 'review.v2.remove', 'reviewId'],
    note: '默认订单详情评价需送达判定 + 资格读取 + 提交 + 图片上传 + reviewId 删除',
    soft: false,
  },
  {
    key: 'ai-checklist-partner-list',
    need: ['grayLogos', 'data-gray'],
    note: 'Logo 统一灰度应为可选风格开关（默认原色，hover / focus 恢复）',
    soft: false,
  },
  {
    key: 'ai-checklist-hero',
    need: ['scrimOpacity', '--hero-scrim'],
    note: '主图文字遮罩应可调浓度，且只压文字区域不给整图罩色',
    soft: false,
  },
  {
    key: 'ai-checklist-account',
    need: ['showMyReviews'],
    note: '账户中心「我的评价」入口（选做）应可关闭',
    soft: true,
  },
  {
    key: 'ai-checklist-text',
    need: ['renderSafeHtml', 'safeHtml'],
    note: '文本模块富文本应净化',
    soft: true,
    any: true,
  },
];

for (const d of deep) {
  const j = JSON.parse(fs.readFileSync(path.join(dir, `${d.key}.json`), 'utf8'));
  const js = (j.htmlCode || '') + '\n' + (j.jsCode || '');
  const hit = d.any ? d.need.some((n) => js.includes(n)) : d.need.every((n) => js.includes(n));
  if (!hit) {
    semanticChecks.push({ key: d.key, note: d.note, soft: !!d.soft, need: d.need });
  }
}

console.log(`Checked ${rules.length} critical components`);
console.log(`Hard gaps: ${gaps.length}`);
for (const g of gaps) {
  console.log(`\n## ${g.key}`);
  if (g.missSlots.length) console.log('  missing slots:', g.missSlots.join(', '));
  if (g.missSdk.length) console.log('  missing sdk:', g.missSdk.join(', '));
  if (g.missEv.length) console.log('  missing events:', g.missEv.join(', '));
  if (g.forbidHits.length) console.log('  forbidden subscribe:', g.forbidHits.join(', '));
  if (g.missingCleanup) console.log('  missing onCleanup');
}

console.log(`\nSemantic / soft gaps: ${semanticChecks.length}`);
for (const s of semanticChecks) {
  console.log(`- [${s.soft ? 'SOFT' : 'HARD'}] ${s.key}: ${s.note} (need: ${s.need.join(' | ')})`);
}
