/**
 * 第 4 批：登录 / 账户中心 / 订单详情。
 */

const LB = {
  page: {
    desktop: { width: '100%', height: 560 },
    tablet: { width: '100%', height: 620 },
    mobile: { width: '100%', height: 720 },
  },
  detail: {
    desktop: { width: '100%', height: 640 },
    tablet: { width: '100%', height: 700 },
    mobile: { width: '100%', height: 820 },
  },
};

const sharedCss = `
.ai-ac{padding:16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:880px;margin:0 auto}
.ai-ac__status{min-height:1.2em;font-size:13px;color:#64748b;margin-bottom:10px}
.ai-ac__alert{color:#b91c1c;font-size:13px;margin:8px 0;display:none}
.ai-ac__alert.is-on{display:block}
.ai-ac h1{margin:0 0 12px;font-size:24px}
.ai-ac label{display:block;font-size:12px;color:#64748b;margin:8px 0 4px}
.ai-ac input,.ai-ac select{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font:inherit}
.ai-ac__row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.ai-ac button,.ai-ac a.btn{padding:8px 12px;border-radius:8px;border:0;cursor:pointer;font:inherit;text-decoration:none;display:inline-block}
.ai-ac [data-primary]{background:#0f172a;color:#fff}
.ai-ac [data-secondary]{background:#e2e8f0;color:#0f172a}
.ai-ac button:disabled{opacity:.5;cursor:not-allowed}
.ai-ac__card{border:1px solid #e2e8f0;border-radius:12px;padding:12px;background:#fff;margin-bottom:10px}
.ai-ac__card h3{margin:0 0 6px;font-size:15px}
.ai-ac__meta{font-size:12px;color:#64748b}
.ai-ac__list{display:flex;flex-direction:column;gap:10px;min-height:60px}
.ai-ac__pager{display:flex;gap:10px;align-items:center;margin-top:12px}
.ai-ac__profile{display:grid;gap:4px;font-size:14px;margin-bottom:14px}
.ai-ac__items{display:flex;flex-direction:column;gap:8px;margin:12px 0}
.ai-ac__item{display:grid;grid-template-columns:64px 1fr auto;gap:10px;align-items:center;border:1px solid #e2e8f0;border-radius:10px;padding:8px}
.ai-ac__item img{width:64px;height:64px;object-fit:cover;border-radius:8px;background:#f1f5f9}
.ai-ac .skel{height:72px;border-radius:10px;background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%}
`;

/** 账户/订单金额格式化。 */
const moneyFn = `
function money(cents, currency){
  try{ return sdk.currency.formatMoney(Number(cents)||0, currency); }
  catch{ return ((Number(cents)||0)/100).toFixed(2); }
}
`;

const accountJs = (withProfile) => `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
${moneyFn}
let page=1;
let total=0;
let seq=0;
let me=null;

function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function setAlert(t){
  const el=root.querySelector('[data-alert]');
  if(!el) return;
  el.textContent=t||'';
  el.classList.toggle('is-on', !!t);
}

function showLogin(show){
  root.querySelector('[data-login]')?.toggleAttribute('hidden', !show);
  root.querySelector('[data-panel]')?.toggleAttribute('hidden', show);
}

function clearOrders(){
  clearKeepSlots(root.querySelector('[data-list]'));
  setText(root.querySelector('[data-page]'), '');
  const prev=root.querySelector('[data-prev]');
  const next=root.querySelector('[data-next]');
  if(prev) prev.disabled=true;
  if(next) next.disabled=true;
}

async function paintOrders(records){
  const list=root.querySelector('[data-list]');
  if(!list) return;
  clearKeepSlots(list);
  if(!(records||[]).length){
    setStatus('No orders yet.');
    return;
  }
  setStatus('');
  for(const order of records){
    const card=document.createElement('a');
    card.className='ai-ac__card';
    card.style.display='block';
    const h=document.createElement('h3');
    h.textContent=order.orderNo || order.id || 'Order';
    const meta=document.createElement('div');
    meta.className='ai-ac__meta';
    meta.textContent=[order.status, order.createTime, money(order.payAmount ?? order.totalAmount, order.currency)].filter(Boolean).join(' · ');
    card.append(h, meta);
    list.append(card);
    const id=String(order.id||'');
    const href=id ? '/account/orders/'+encodeURIComponent(id) : '';
    bindAnyLink(sdk, card, href, signal);
  }
}

async function loadOrders(){
  const my=++seq;
  const list=root.querySelector('[data-list]');
  clearKeepSlots(list);
  for(let i=0;i<3;i+=1) list?.append(skeleton('skel'));
  try{
    const size=Math.max(1, Math.min(48, Number(cfg().pageSize)||10));
    const res=await sdk.order.list({page, size}, {signal});
    if(my!==seq) return;
    total=Number(res?.total)||0;
    await paintOrders(res?.records||[]);
    setText(root.querySelector('[data-page]'), page+' / '+Math.max(1, Math.ceil(total/size)||1));
    root.querySelector('[data-prev]').disabled=page<=1;
    root.querySelector('[data-next]').disabled=!(page*size<total);
  }catch(err){
    if(my!==seq) return;
    clearKeepSlots(list);
    setAlert(err?.message || 'Failed to load orders.');
  }
}

async function paintProfile(){
  ${withProfile ? `
  const box=root.querySelector('[data-profile]');
  if(!box) return;
  box.replaceChildren();
  try{
    const profile=await sdk.customer.profile({}, {signal});
    const lines=[
      ['Name', profile?.name || me?.name || ''],
      ['Email', profile?.email || me?.email || ''],
      ['Phone', profile?.phone || ''],
    ];
    for(const [k,v] of lines){
      const row=document.createElement('div');
      row.textContent=k+': '+(v||'—');
      box.append(row);
    }
  }catch{
    setText(box, me?.email || 'Signed in');
  }
  ` : `
  setText(root.querySelector('[data-profile]'), me?.email || me?.name || 'Signed in');
  `}
}

async function refreshAuth(){
  setAlert('');
  try{
    if(sdk.auth?.isLoggedIn && !sdk.auth.isLoggedIn()){
      me=null; showLogin(true); clearOrders(); setStatus('Sign in to view your orders.'); return;
    }
    me=await sdk.auth.me({signal});
    if(!me){ showLogin(true); clearOrders(); setStatus('Sign in to view your orders.'); return; }
    showLogin(false);
    await paintProfile();
    page=1;
    await loadOrders();
  }catch{
    me=null; showLogin(true); clearOrders(); setStatus('Session expired. Please sign in.');
  }
}

let cooldown=0;
let coolTimer=0;
function tickCool(){
  const btn=root.querySelector('[data-send]');
  if(!btn) return;
  if(cooldown<=0){ btn.disabled=false; btn.textContent='Send code'; return; }
  btn.disabled=true;
  btn.textContent='Wait '+cooldown+'s';
  coolTimer=setTimeout(()=>{ cooldown-=1; tickCool(); }, 1000);
}

root.querySelector('[data-send]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  if(!email){ setAlert('Enter email.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real verification emails.'); return; }
  setAlert('');
  root.querySelector('[data-send]').disabled=true;
  try{
    await sdk.auth.sendCode({email}, {signal});
    cooldown=60; tickCool();
    setStatus('Code sent.');
  }catch(err){
    setAlert(err?.message || 'Failed to send code.');
    root.querySelector('[data-send]').disabled=false;
  }
}, {signal});

root.querySelector('[data-verify]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  const code=String(root.querySelector('[data-code]')?.value||'').trim();
  if(!email || !code){ setAlert('Enter email and code.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real login.'); return; }
  setAlert('');
  root.querySelector('[data-verify]').disabled=true;
  try{
    await sdk.auth.verifyCode({email, code}, {signal});
    await refreshAuth();
  }catch(err){
    setAlert(err?.message || 'Invalid code.');
  }finally{
    root.querySelector('[data-verify]').disabled=false;
  }
}, {signal});

root.querySelector('[data-logout]')?.addEventListener('click', async ()=>{
  try{ await sdk.auth.logout(); }catch{ /* 本地清理仍刷新 */ }
  page=1; me=null; await refreshAuth();
}, {signal});

root.querySelector('[data-prev]')?.addEventListener('click', ()=>{ if(page>1){ page-=1; loadOrders(); } }, {signal});
root.querySelector('[data-next]')?.addEventListener('click', ()=>{
  const size=Math.max(1, Math.min(48, Number(cfg().pageSize)||10));
  if(page*size<total){ page+=1; loadOrders(); }
}, {signal});

const off1=sdk.events?.on?.('auth:changed', ()=>{ page=1; refreshAuth(); });
const off2=sdk.events?.on?.('auth:expired', ()=>{ page=1; me=null; showLogin(true); clearOrders(); setStatus('Session expired.'); });
context.onCleanup(()=>{
  clearTimeout(coolTimer);
  if(typeof off1==='function') off1();
  if(typeof off2==='function') off2();
});
await refreshAuth();
`;

const orderDetailJs = `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
${moneyFn}
let seq=0;
let order=null;

function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function setAlert(t){
  const el=root.querySelector('[data-alert]');
  if(!el) return;
  el.textContent=t||'';
  el.classList.toggle('is-on', !!t);
}

function clearView(){
  setText(root.querySelector('[data-title]'), '');
  setText(root.querySelector('[data-meta]'), '');
  setText(root.querySelector('[data-totals]'), '');
  clearKeepSlots(root.querySelector('[data-items]'));
  setText(root.querySelector('[data-ship]'), '');
}

async function loadShipment(orderId){
  if(!cfg().enableShipment || !sdk.order?.shipment) return;
  const box=root.querySelector('[data-ship]');
  setText(box, 'Loading shipment…');
  try{
    const ship=await sdk.order.shipment({orderId}, {signal});
    if(!ship){ setText(box, 'No shipment yet.'); return; }
    setText(box, [ship.carrier, ship.trackingNumber, ship.status, ship.shippedAt].filter(Boolean).join(' · '));
  }catch{
    setText(box, 'Shipment unavailable.');
    const retry=root.querySelector('[data-ship-retry]');
    if(retry) retry.hidden=false;
  }
}

async function paint(detail){
  order=detail;
  setText(root.querySelector('[data-title]'), detail.orderNo || detail.id || 'Order');
  setText(root.querySelector('[data-meta]'), [detail.status, detail.createTime].filter(Boolean).join(' · '));
  setText(root.querySelector('[data-totals]'), [
    'Pay '+money(detail.payAmount ?? detail.totalAmount, detail.currency),
    detail.shippingAddress ? [detail.shippingAddress.address1, detail.shippingAddress.city, detail.shippingAddress.country].filter(Boolean).join(', ') : ''
  ].filter(Boolean).join(' · '));
  const items=root.querySelector('[data-items]');
  clearKeepSlots(items);
  for(const it of detail.items || detail.orderItems || []){
    const row=document.createElement('div');
    row.className='ai-ac__item';
    const img=document.createElement('img');
    img.src=withImageWidth(it.skuImage || it.productImage || it.image || '', 128);
    img.alt=it.productName||'';
    const mid=document.createElement('div');
    const h=document.createElement('div');
    h.textContent=it.productName || 'Item';
    const meta=document.createElement('div');
    meta.className='ai-ac__meta';
    meta.textContent=[it.skuName, '×'+(it.quantity||1)].filter(Boolean).join(' ');
    mid.append(h, meta);
    const right=document.createElement('div');
    right.textContent=money(it.price ?? it.unitPriceCents, detail.currency);
    row.append(img, mid, right);
    items.append(row);
  }
  await loadShipment(String(detail.id));
}

async function load(){
  const my=++seq;
  setAlert('');
  clearView();
  root.querySelector('[data-ship-retry]').hidden=true;
  const hold=root.querySelector('[data-items]');
  hold?.append(skeleton('skel'));
  try{
    if(sdk.auth?.isLoggedIn && !sdk.auth.isLoggedIn()){
      setStatus('Sign in required.');
      clearKeepSlots(hold);
      return;
    }
    await sdk.auth.me({signal});
    const id=sdk.navigation.segment('/account/orders', true);
    if(!id){
      setStatus('Missing order id.');
      clearKeepSlots(hold);
      return;
    }
    const detail=await sdk.order.detail({id}, {signal});
    if(my!==seq) return;
    clearKeepSlots(hold);
    await paint(detail||{});
    setStatus('');
  }catch(err){
    if(my!==seq) return;
    clearKeepSlots(hold);
    setAlert(err?.message || 'Unable to load order.');
    setStatus('');
  }
}

root.querySelector('[data-ship-retry]')?.addEventListener('click', ()=>{
  if(order?.id) loadShipment(String(order.id));
}, {signal});
root.querySelector('[data-retry]')?.addEventListener('click', ()=>load(), {signal});
bindAnyLink(sdk, root.querySelector('[data-back]'), '/account', signal);

const off1=sdk.events?.on?.('auth:changed', ()=>load());
const off2=sdk.events?.on?.('auth:expired', ()=>{ clearView(); setStatus('Session expired.'); });
context.onCleanup(()=>{
  if(typeof off1==='function') off1();
  if(typeof off2==='function') off2();
});
await load();
`;

const loginJs = `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function setAlert(t){
  const el=root.querySelector('[data-alert]');
  if(!el) return;
  el.textContent=t||'';
  el.classList.toggle('is-on', !!t);
}

let cooldown=0, coolTimer=0;
function tickCool(){
  const btn=root.querySelector('[data-send]');
  if(!btn) return;
  if(cooldown<=0){ btn.disabled=false; btn.textContent=cfg().sendLabel||'Send code'; return; }
  btn.disabled=true;
  btn.textContent='Wait '+cooldown+'s';
  coolTimer=setTimeout(()=>{ cooldown-=1; tickCool(); }, 1000);
}

async function goAfterLogin(){
  const href=cfg().successPath || '/account';
  if(sdk.navigation?.navigate) sdk.navigation.navigate(href);
  else location.assign(href);
}

async function checkSession(){
  try{
    if(sdk.auth?.isLoggedIn?.()){
      await sdk.auth.me({signal});
      setStatus('Already signed in.');
      root.querySelector('[data-goto]')?.removeAttribute('hidden');
    }
  }catch{ /* 未登录 */ }
}

root.querySelector('[data-send]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  if(!email){ setAlert('Enter email.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real verification emails.'); return; }
  setAlert('');
  try{
    await sdk.auth.sendCode({email}, {signal});
    cooldown=60; tickCool();
    setStatus('Code sent.');
  }catch(err){
    setAlert(err?.message || 'Failed to send code.');
  }
}, {signal});

root.querySelector('[data-verify]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  const code=String(root.querySelector('[data-code]')?.value||'').trim();
  if(!email || !code){ setAlert('Enter email and code.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real login.'); return; }
  setAlert('');
  root.querySelector('[data-verify]').disabled=true;
  try{
    await sdk.auth.verifyCode({email, code}, {signal});
    await goAfterLogin();
  }catch(err){
    setAlert(err?.message || 'Invalid code.');
  }finally{
    root.querySelector('[data-verify]').disabled=false;
  }
}, {signal});

root.querySelector('[data-goto]')?.addEventListener('click', ()=>goAfterLogin(), {signal});
const off=sdk.events?.on?.('auth:changed', ()=>checkSession());
context.onCleanup(()=>{ clearTimeout(coolTimer); if(typeof off==='function') off(); });
await checkSession();
`;

const accountHtml = (withProfile) => `<section class="ai-ac">
  <h1 data-heading>Account</h1>
  <div class="ai-ac__status" data-status aria-live="polite"></div>
  <p class="ai-ac__alert" data-alert role="alert"></p>
  <div data-login>
    <label>Email<input data-email type="email" autocomplete="email"/></label>
    <label>Code<input data-code inputmode="numeric" autocomplete="one-time-code"/></label>
    <div class="ai-ac__row">
      <button type="button" data-send data-secondary>Send code</button>
      <button type="button" data-verify data-primary>Sign in</button>
    </div>
  </div>
  <div data-panel hidden>
    <div class="ai-ac__profile" data-profile>${withProfile ? '' : ''}</div>
    <div data-plugin-slot="account-overview-after"></div>
    <div class="ai-ac__list" data-list></div>
    <div class="ai-ac__pager">
      <button type="button" data-prev data-secondary>Prev</button>
      <span data-page></span>
      <button type="button" data-next data-secondary>Next</button>
      <button type="button" data-logout data-secondary>Log out</button>
    </div>
  </div>
</section>`;

const orderHtml = `<section class="ai-ac">
  <a class="btn" data-back data-secondary href="/account">Back to account</a>
  <h1 data-title></h1>
  <div class="ai-ac__meta" data-meta></div>
  <div class="ai-ac__status" data-status aria-live="polite"></div>
  <p class="ai-ac__alert" data-alert role="alert"></p>
  <div data-totals></div>
  <div data-plugin-slot="order-detail-summary-after"></div>
  <div class="ai-ac__items" data-items></div>
  <div class="ai-ac__card">
    <h3>Shipment</h3>
    <div data-ship></div>
    <button type="button" data-ship-retry data-secondary hidden>Retry shipment</button>
  </div>
  <div class="ai-ac__row">
    <button type="button" data-retry data-secondary>Retry</button>
  </div>
</section>`;

export const batch4Account = [
  {
    batch: 4,
    acceptanceRef: 'v2-default-login',
    componentKey: 'ai-checklist-login',
    componentName: 'AI-默认登录注册',
    description: '邮箱验证码登录：发送冷却、校验错误与成功后站内跳转。',
    category: '页面组件',
    pageType: '登入/注册页',
    functions: ['auth'],
    loadingBox: LB.page,
    propertyOrder: ['successPath', 'sendLabel'],
    defaultParams: { successPath: '/account', sendLabel: 'Send code' },
    properties: {
      successPath: { type: 'string', title: '登录成功路径', default: '/account' },
      sendLabel: { type: 'string', title: '发送按钮文案', default: 'Send code' },
    },
    htmlCode: `<section class="ai-ac">
  <h1>Sign in</h1>
  <div class="ai-ac__status" data-status aria-live="polite"></div>
  <p class="ai-ac__alert" data-alert role="alert"></p>
  <label>Email<input data-email type="email" autocomplete="email"/></label>
  <label>Code<input data-code inputmode="numeric" autocomplete="one-time-code"/></label>
  <div class="ai-ac__row">
    <button type="button" data-send data-secondary>Send code</button>
    <button type="button" data-verify data-primary>Verify</button>
    <button type="button" data-goto data-secondary hidden>Go to account</button>
  </div>
</section>`,
    cssCode: sharedCss,
    jsBody: loginJs,
  },
  {
    batch: 4,
    acceptanceRef: 'classic-account',
    componentKey: 'ai-checklist-account',
    componentName: 'AI-经典账户中心',
    description: '账户中心：登录态、个人资料、订单分页、退出；可选 account-overview-after。',
    category: '页面组件',
    pageType: '个人中心页',
    functions: ['account'],
    loadingBox: LB.page,
    propertyOrder: ['pageSize'],
    defaultParams: { pageSize: 10 },
    properties: { pageSize: { type: 'number', title: '每页订单数', default: 10 } },
    htmlCode: accountHtml(true),
    cssCode: sharedCss,
    jsBody: accountJs(true),
  },
  {
    batch: 4,
    acceptanceRef: 'v2-default-account',
    componentKey: 'ai-checklist-default-account',
    componentName: 'AI-默认我的订单',
    description: '我的订单：会话校验、分页列表、详情入口与退出；会话切换清空旧数据。',
    category: '页面组件',
    pageType: '个人中心页',
    functions: ['account'],
    loadingBox: LB.page,
    propertyOrder: ['pageSize'],
    defaultParams: { pageSize: 10 },
    properties: { pageSize: { type: 'number', title: '每页订单数', default: 10 } },
    htmlCode: accountHtml(false),
    cssCode: sharedCss,
    jsBody: accountJs(false),
  },
  {
    batch: 4,
    acceptanceRef: 'classic-order-detail',
    componentKey: 'ai-checklist-order-detail',
    componentName: 'AI-经典订单详情',
    description: '订单详情：授权快照、金额、可选物流；槽 order-detail-summary-after。',
    category: '页面组件',
    pageType: '订单详情页',
    functions: ['order-detail'],
    loadingBox: LB.detail,
    propertyOrder: ['enableShipment'],
    defaultParams: { enableShipment: true },
    properties: { enableShipment: { type: 'boolean', title: '查询物流', default: true } },
    htmlCode: orderHtml,
    cssCode: sharedCss,
    jsBody: orderDetailJs,
  },
  {
    batch: 4,
    acceptanceRef: 'v2-default-order-detail',
    componentKey: 'ai-checklist-default-order-detail',
    componentName: 'AI-默认订单详情',
    description: '默认订单详情：归属校验、无物流/失败重试、摘要槽。',
    category: '页面组件',
    pageType: '订单详情页',
    functions: ['order-detail'],
    loadingBox: LB.detail,
    propertyOrder: ['enableShipment'],
    defaultParams: { enableShipment: true },
    properties: { enableShipment: { type: 'boolean', title: '查询物流', default: true } },
    htmlCode: orderHtml,
    cssCode: sharedCss,
    jsBody: orderDetailJs,
  },
];
