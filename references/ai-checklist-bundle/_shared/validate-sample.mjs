/**
 * 抽检若干组件的 Admin2 公开语法检查接口。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const componentsDir = path.resolve(__dirname, '../components');
const samples = [
  // batch1
  'ai-checklist-header.json',
  'ai-checklist-hero.json',
  'ai-checklist-subscribe.json',
  'ai-checklist-faq.json',
  'ai-checklist-footer.json',
  // batch2
  'ai-checklist-product-list.json',
  'ai-checklist-product-list-page.json',
  'ai-checklist-product-card-list.json',
  'ai-checklist-collection-list-page.json',
  'ai-checklist-product-detail.json',
  'ai-checklist-product-reviews.json',
  'ai-checklist-collection-orbit.json',
  // batch3
  'ai-checklist-cart.json',
  'ai-checklist-cart-drawer.json',
  'ai-checklist-checkout.json',
  'ai-checklist-checkout-one.json',
  'ai-checklist-payment-result.json',
  'ai-checklist-default-payment-result.json',
  // batch4
  'ai-checklist-login.json',
  'ai-checklist-account.json',
  'ai-checklist-order-detail.json',
  'ai-checklist-not-found.json',
  'ai-checklist-maintenance.json',
  'ai-checklist-article-content.json',
  'ai-checklist-blog-content.json',
  'ai-checklist-articles.json',
];

const endpoint = 'https://admin2.shopcc.top/llm/component-syntax-check';

for (const name of samples) {
  const filePath = path.join(componentsDir, name);
  if (!fs.existsSync(filePath)) {
    console.error('missing', name);
    process.exitCode = 1;
    continue;
  }
  const body = fs.readFileSync(filePath);
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  const text = await res.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    console.error(name, 'HTTP', res.status, text.slice(0, 200));
    process.exitCode = 1;
    continue;
  }
  const ok = res.status === 200 && json.valid === true;
  console.log(ok ? 'PASS' : 'FAIL', name, `HTTP ${res.status}`, json.valid, json.errors?.[0]?.message || json.warnings?.[0]?.message || '');
  if (!ok) process.exitCode = 1;
}
