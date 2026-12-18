/**
 * 第 3 批：支付结果（基础 + 默认）。
 */

const LB = {
  result: {
    desktop: { width: '100%', height: 420 },
    tablet: { width: '100%', height: 460 },
    mobile: { width: '100%', height: 520 },
  },
};

const css = `
.ai-pr{padding:24px 16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:640px;margin:0 auto;text-align:center}
.ai-pr__title{margin:0 0 8px;font-size:28px}
.ai-pr__status{min-height:1.4em;font-size:16px;color:#334155;margin:8px 0}
.ai-pr__msg{font-size:13px;color:#64748b;margin:0 0 12px}
.ai-pr__amount{font-size:20px;margin:8px 0 16px}
.ai-pr__actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}
.ai-pr__actions a,.ai-pr__actions button{padding:10px 14px;border-radius:8px;border:0;cursor:pointer;font:inherit;text-decoration:none}
.ai-pr__actions [data-home],.ai-pr__actions [data-orders]{background:#0f172a;color:#fff}
.ai-pr__actions [data-refresh],.ai-pr__actions [data-retry]{background:#e2e8f0;color:#0f172a}
.ai-pr__actions button:disabled{opacity:.5;cursor:not-allowed}
.ai-pr .skel{height:72px;border-radius:10px;background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%;margin:12px auto;max-width:280px}
`;

const html = `<section class="ai-pr">
  <h1 class="ai-pr__title" data-title>Payment</h1>
  <div class="ai-pr__status" data-status role="status" aria-live="polite"></div>
  <p class="ai-pr__msg" data-msg></p>
  <div class="ai-pr__amount" data-amount hidden></div>
  <div data-plugin-slot="payment-result-status-after"></div>
  <div class="ai-pr__actions">
    <button type="button" data-refresh hidden>Refresh status</button>
    <a data-retry hidden href="/checkout">Return to checkout</a>
    <a data-orders hidden href="/account/orders">View orders</a>
    <a data-home href="/">Continue shopping</a>
  </div>
</section>`;

function paymentJs({ variant }) {
  return `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
const SUCCESS=new Set(['paid','shipped','delivered','completed']);
const FAIL=new Set(['payment_failed']);
const END=new Set(['paid','shipped','delivered','completed','payment_failed','expired','cancelled','canceled','refunded','voided','abandoned']);

let pollTimer=0;
let startedAt=Date.now();
let locked=false;
let lastStatus='';
let visible=document.visibilityState!=='hidden';

function intervalMs(){
  const n=Number(cfg().pollIntervalSec);
  return Math.min(30, Math.max(1, Number.isFinite(n)?n:3))*1000;
}
function limitMs(){
  const n=Number(cfg().pollLimitSec);
  return Math.min(300, Math.max(10, Number.isFinite(n)?n:120))*1000;
}

function setStatus(text){ setText(root.querySelector('[data-status]'), text||''); }
function setMsg(text){ setText(root.querySelector('[data-msg]'), text||''); }

function money(amount, currency){
  if(amount==null || !currency) return '';
  try{ return sdk.currency.formatMoney(Number(amount), currency); }
  catch{ return String(amount); }
}

function stopPoll(){
  clearTimeout(pollTimer);
  pollTimer=0;
}

function schedulePoll(){
  stopPoll();
  if(!visible) return;
  if(Date.now()-startedAt >= limitMs()){
    setMsg('Still confirming. Use refresh or check later.');
    root.querySelector('[data-refresh]').hidden=false;
    return;
  }
  pollTimer=setTimeout(()=>query(false), intervalMs());
}

function paint(result){
  const status=String(result?.status||'').toLowerCase();
  lastStatus=status;
  const title=root.querySelector('[data-title]');
  const amountEl=root.querySelector('[data-amount]');
  const refresh=root.querySelector('[data-refresh]');
  const retry=root.querySelector('[data-retry]');
  const orders=root.querySelector('[data-orders]');

  let heading='Payment';
  let body='';
  let showRefresh=false;
  let showRetry=false;
  let showOrders=false;

  if(SUCCESS.has(status)){
    heading=cfg().successTitle || 'Payment successful';
    body=result?.msg || ('Order '+ (result?.orderNo||'') +' is confirmed.');
    showOrders=true;
  }else if(FAIL.has(status)){
    heading=cfg().failTitle || 'Payment failed';
    body=result?.msg || 'The payment attempt failed.';
    showRetry=!!result?.checkoutRetryable;
    showRefresh=true;
  }else if(status==='expired'){
    heading='Payment expired';
    body=result?.msg || 'This payment session expired.';
  }else if(status==='cancelled' || status==='canceled'){
    heading='Order cancelled';
    body=result?.msg || 'This order was cancelled.';
  }else if(status==='refunded'){
    heading='Refunded';
    body=result?.msg || 'This order was refunded.';
  }else if(status==='voided'){
    heading='Voided';
    body=result?.msg || 'This order was voided.';
  }else if(status==='abandoned'){
    heading='Abandoned';
    body=result?.msg || 'This checkout was abandoned.';
  }else if(status==='draft' || status==='lead'){
    heading='Not paid yet';
    body=result?.msg || 'Payment has not been submitted.';
    showRetry=!!result?.checkoutRetryable;
    showRefresh=true;
  }else if(status==='pending' || status){
    heading=cfg().pendingTitle || 'Confirming payment';
    body=result?.msg || 'We are confirming your payment.';
    showRefresh=true;
  }else{
    heading='Unable to load result';
    body=result?.msg || 'Payment result is unavailable.';
    showRefresh=true;
  }

  if(title) title.textContent=heading;
  setStatus(status ? status.replace(/_/g,' ') : 'unknown');
  setMsg(body);

  const amountText=money(result?.payAmount, result?.currency);
  if(amountEl){
    amountEl.hidden=!amountText;
    amountEl.textContent=amountText ? amountText + (result?.orderNo ? ' · '+result.orderNo : '') : '';
  }
  if(refresh) refresh.hidden=!showRefresh;
  if(retry){
    retry.hidden=!showRetry;
    bindAnyLink(sdk, retry, '/checkout', signal);
  }
  if(orders){
    orders.hidden=!showOrders;
    bindAnyLink(sdk, orders, cfg().ordersPath || '/account/orders', signal);
  }
  bindAnyLink(sdk, root.querySelector('[data-home]'), '/', signal);

  if(SUCCESS.has(status) || FAIL.has(status) || (END.has(status) && status!=='pending')) stopPoll();
  else if(status==='pending' || (!END.has(status) && status)) schedulePoll();
}

async function query(manual){
  if(locked) return;
  locked=true;
  if(manual) setMsg('');
  // 首查无字：仅在金额区前放骨架，不拆除插槽
  if(!lastStatus && !root.querySelector('.skel')){
    root.querySelector('[data-amount]')?.before(skeleton('skel'));
  }
  try{
    if(sdk.runtime?.preview){
      const demo={
        orderNo:'PREVIEW-ORDER',
        status: cfg().previewStatus || 'paid',
        currency: { code:'USD', symbol:'$' },
        payAmount: 2599,
        msg: 'Preview sample result',
        checkoutRetryable: true,
      };
      root.querySelector('.skel')?.remove();
      paint(demo);
      return;
    }
    await sdk.paymentResult.read((result)=>{
      root.querySelector('.skel')?.remove();
      paint(result||{});
    }, {signal});
  }catch(err){
    root.querySelector('.skel')?.remove();
    paint({ status:'', msg: err?.message || 'Query failed.' });
    root.querySelector('[data-refresh]').hidden=false;
  }finally{
    locked=false;
  }
}

root.querySelector('[data-refresh]')?.addEventListener('click', ()=>query(true), {signal});
document.addEventListener('visibilitychange', ()=>{
  visible=document.visibilityState!=='hidden';
  if(visible && lastStatus==='pending') query(false);
  if(!visible) stopPoll();
}, {signal});

context.onCleanup(()=>stopPoll());
startedAt=Date.now();
await query(false);
if(typeof context.onParamsChange==='function'){
  context.onParamsChange(()=>{ /* 轮询参数下次生效 */ });
}
// variant 标记便于抽检区分，不改变契约
void ${JSON.stringify(variant)};
`;
}

const props = {
  successTitle: { type: 'string', title: '成功标题', default: 'Payment successful' },
  failTitle: { type: 'string', title: '失败标题', default: 'Payment failed' },
  pendingTitle: { type: 'string', title: '待确认标题', default: 'Confirming payment' },
  pollIntervalSec: { type: 'number', title: '轮询间隔(秒)', default: 3 },
  pollLimitSec: { type: 'number', title: '轮询时限(秒)', default: 120 },
  ordersPath: { type: 'string', title: '订单列表路径', default: '/account/orders' },
  previewStatus: {
    type: 'string',
    title: '预览演示状态',
    enum: ['paid', 'payment_failed', 'pending'],
    default: 'paid',
  },
};

export const batch3Payment = [
  {
    batch: 3,
    acceptanceRef: 'payment-result',
    componentKey: 'ai-checklist-payment-result',
    componentName: 'AI-基础支付结果',
    description: '支付结果主体：sdk.paymentResult.read 查单与轮询，槽 payment-result-status-after。',
    category: '页面组件',
    pageType: '支付结果页',
    functions: ['payment-result'],
    loadingBox: LB.result,
    propertyOrder: ['successTitle', 'failTitle', 'pendingTitle', 'pollIntervalSec', 'pollLimitSec', 'ordersPath', 'previewStatus'],
    defaultParams: {
      successTitle: 'Payment successful',
      failTitle: 'Payment failed',
      pendingTitle: 'Confirming payment',
      pollIntervalSec: 3,
      pollLimitSec: 120,
      ordersPath: '/account/orders',
      previewStatus: 'paid',
    },
    properties: props,
    htmlCode: html,
    cssCode: css,
    jsBody: paymentJs({ variant: 'basic' }),
  },
  {
    batch: 3,
    acceptanceRef: 'v2-default-payment-result',
    componentKey: 'ai-checklist-default-payment-result',
    componentName: 'AI-默认支付结果',
    description: '默认支付结果：同 read 契约与轮询锁，终态停轮询，保留结果插槽。',
    category: '页面组件',
    pageType: '支付结果页',
    functions: ['payment-result'],
    loadingBox: LB.result,
    propertyOrder: ['successTitle', 'failTitle', 'pendingTitle', 'pollIntervalSec', 'pollLimitSec', 'ordersPath', 'previewStatus'],
    defaultParams: {
      successTitle: 'Thank you',
      failTitle: 'Payment unsuccessful',
      pendingTitle: 'Payment pending',
      pollIntervalSec: 3,
      pollLimitSec: 120,
      ordersPath: '/account/orders',
      previewStatus: 'paid',
    },
    properties: {
      ...props,
      successTitle: { type: 'string', title: '成功标题', default: 'Thank you' },
      failTitle: { type: 'string', title: '失败标题', default: 'Payment unsuccessful' },
      pendingTitle: { type: 'string', title: '待确认标题', default: 'Payment pending' },
    },
    htmlCode: html,
    cssCode: css,
    jsBody: paymentJs({ variant: 'default' }),
  },
];
