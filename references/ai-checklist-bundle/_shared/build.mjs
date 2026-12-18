/**
 * 构建可上传标准组件 JSON，并更新 manifest。
 * 用法：node .../build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeJson } from './kit.mjs';
import { batch1 } from './batch1.mjs';
import { batch1More } from './batch1-more.mjs';
import { batch1Display } from './batch1-display.mjs';
import { batch2Lists } from './batch2-lists.mjs';
import { batch2Collections } from './batch2-collections.mjs';
import { batch2Detail } from './batch2-detail.mjs';
import { batch3Cart } from './batch3-cart.mjs';
import { batch3Checkout } from './batch3-checkout.mjs';
import { batch3Payment } from './batch3-payment.mjs';
import { batch4Account } from './batch4-account.mjs';
import { batch4System } from './batch4-system.mjs';
import { batch4Editorial } from './batch4-editorial.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'components');
const manifestPath = path.join(root, 'manifest.json');

const all = [
  ...batch1,
  ...batch1More,
  ...batch1Display,
  ...batch2Lists,
  ...batch2Collections,
  ...batch2Detail,
  ...batch3Cart,
  ...batch3Checkout,
  ...batch3Payment,
  ...batch4Account,
  ...batch4System,
  ...batch4Editorial,
];

const BATCH_META = {
  1: { key: 'batch1', name: '展示/导航/信任/订阅' },
  2: { key: 'batch2', name: '商品/专辑/搜索/评价' },
  3: { key: 'batch3', name: '购物车/结账/支付结果' },
  4: { key: 'batch4', name: '账户/订单/404/维护/文章博客' },
};

function stripMeta(json) {
  const { __meta, ...rest } = json;
  return { file: rest, meta: __meta || {} };
}

function validateShape(file) {
  const errors = [];
  if (file.format !== 'shopcc-v2-component') errors.push('format');
  if (file.formatVersion !== 1) errors.push('formatVersion');
  if (file.sdkMajor !== 2) errors.push('sdkMajor');
  if (file.minimumSdkVersion !== '2.26.0') errors.push('minimumSdkVersion');
  if (!file.componentKey?.startsWith('ai-checklist-')) errors.push('componentKey');
  if (!String(file.componentName || '').startsWith('AI-')) errors.push('componentName');
  if (file.paramsSchema?.['x-editor']?.sdkVersion !== '2.26.0') errors.push('x-editor.sdkVersion');
  if (!file.paramsSchema?.['x-editor']?.loadingBox?.desktop) errors.push('loadingBox');
  if (!Array.isArray(file.paramsSchema?.['x-editor']?.functions) || !file.paramsSchema['x-editor'].functions.length) {
    errors.push('functions');
  }
  for (const k of ['htmlCode', 'cssCode', 'jsCode']) {
    if (typeof file[k] !== 'string' || !file[k].length) errors.push(k);
  }
  // 组件库上传 1 MiB
  const size = Buffer.byteLength(JSON.stringify(file), 'utf8');
  if (size > 1024 * 1024) errors.push(`size:${size}`);
  return errors;
}

fs.mkdirSync(outDir, { recursive: true });

const existing = fs.existsSync(manifestPath)
  ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
  : { version: 1, batches: {}, components: [] };

const byKey = new Map((existing.components || []).map((c) => [c.componentKey, c]));
const built = [];
const batchCounts = {};
const batchFailed = {};

for (const spec of all) {
  const raw = makeJson(spec);
  const { file, meta } = stripMeta(raw);
  const batchNo = meta.batch ?? spec.batch ?? 0;
  const errors = validateShape(file);
  if (errors.length) {
    console.error('FAIL', file.componentKey, errors.join(','));
    process.exitCode = 1;
    batchFailed[batchNo] = true;
    continue;
  }
  const fileName = `${file.componentKey}.json`;
  const filePath = path.join(outDir, fileName);
  fs.writeFileSync(filePath, `${JSON.stringify(file, null, 2)}\n`, 'utf8');
  const entry = {
    componentKey: file.componentKey,
    componentName: file.componentName,
    file: `components/${fileName}`,
    batch: batchNo,
    acceptanceRef: meta.acceptanceRef ?? spec.acceptanceRef,
    functions: file.paramsSchema['x-editor'].functions,
    category: file.paramsSchema['x-editor'].category,
    status: 'generated',
    bytes: Buffer.byteLength(JSON.stringify(file), 'utf8'),
  };
  byKey.set(entry.componentKey, entry);
  built.push(entry);
  batchCounts[batchNo] = (batchCounts[batchNo] || 0) + 1;
  console.log('OK', entry.componentKey, `${entry.bytes}B`);
}

existing.updatedAt = new Date().toISOString();
existing.batches = { ...(existing.batches || {}) };
for (const [no, meta] of Object.entries(BATCH_META)) {
  const n = Number(no);
  if (!(n in batchCounts) && !existing.batches[meta.key]) continue;
  if (n in batchCounts) {
    existing.batches[meta.key] = {
      name: meta.name,
      status: batchFailed[n] ? 'failed' : 'generated',
      count: batchCounts[n],
    };
  }
}
existing.components = [...byKey.values()].sort((a, b) => a.componentKey.localeCompare(b.componentKey));
fs.writeFileSync(manifestPath, `${JSON.stringify(existing, null, 2)}\n`, 'utf8');
console.log(`Wrote ${built.length} components → ${outDir}`);
console.log('Batch counts', batchCounts);
