/**
 * 第 3 批：分步结账 + 单页结账（内联 ShopCCCheckout 适配层）。
 */

const LB = {
  checkout: {
    desktop: { width: '100%', height: 820 },
    tablet: { width: '100%', height: 900 },
    mobile: { width: '100%', height: 1100 },
  },
};

const checkoutCss = `
.ai-ck{padding:16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:1080px;margin:0 auto}
.ai-ck__grid{display:grid;grid-template-columns:1.2fr .8fr;gap:20px}
@media(max-width:767.98px){.ai-ck__grid{grid-template-columns:1fr}}
.ai-ck__status{min-height:1.3em;font-size:13px;color:#64748b;margin-bottom:10px}
.ai-ck__alert{color:#b91c1c;font-size:13px;margin:8px 0;display:none}
.ai-ck__alert.is-on{display:block}
.ai-ck__steps{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px}
.ai-ck__steps button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:6px 12px;cursor:pointer;font-size:12px}
.ai-ck__steps button[aria-current="step"]{background:#0f172a;color:#fff;border-color:#0f172a}
.ai-ck fieldset{border:1px solid #e2e8f0;border-radius:12px;padding:12px;margin:0 0 12px;background:#fff}
.ai-ck legend{padding:0 6px;font-size:13px;font-weight:600}
.ai-ck label{display:block;font-size:12px;color:#64748b;margin:8px 0 4px}
.ai-ck input,.ai-ck select{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font:inherit}
.ai-ck__opts{display:flex;flex-direction:column;gap:8px}
.ai-ck__opt{display:flex;gap:10px;align-items:flex-start;border:1px solid #e2e8f0;border-radius:10px;padding:10px;cursor:pointer}
.ai-ck__opt input{width:auto;margin-top:3px}
.ai-ck__summary{border:1px solid #e2e8f0;border-radius:12px;padding:14px;background:#fff;height:fit-content}
.ai-ck__summary h2{margin:0 0 10px;font-size:16px}
.ai-ck__line{display:flex;justify-content:space-between;gap:12px;font-size:14px;margin:6px 0}
.ai-ck__items{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}
.ai-ck__item{display:flex;justify-content:space-between;gap:8px;font-size:13px}
.ai-ck__nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
.ai-ck__nav button,.ai-ck__nav a{padding:10px 14px;border-radius:8px;border:0;cursor:pointer;font:inherit;text-decoration:none}
.ai-ck [data-submit],.ai-ck [data-next]{background:#0f172a;color:#fff}
.ai-ck [data-back],.ai-ck [data-exit],.ai-ck [data-continue]{background:#e2e8f0;color:#0f172a}
.ai-ck button:disabled{opacity:.5;cursor:not-allowed}
.ai-ck__payframe{position:fixed;inset:0;background:rgba(15,23,42,.45);display:none;align-items:center;justify-content:center;z-index:50;padding:16px}
.ai-ck__payframe.is-on{display:flex}
.ai-ck__paybox{background:#fff;width:min(560px,100%);height:min(720px,90vh);border-radius:12px;overflow:hidden;display:flex;flex-direction:column}
.ai-ck__paybox header{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:1px solid #e5e7eb}
.ai-ck__paybox iframe{flex:1;width:100%;border:0}
.ai-ck .skel{height:120px;border-radius:10px;background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%}
`;

function checkoutHtml(stepped) {
  return `<section class="ai-ck" data-ck>
  <div class="ai-ck__status" data-status aria-live="polite"></div>
  <p class="ai-ck__alert" data-alert role="alert"></p>
  ${stepped ? `<div class="ai-ck__steps" data-steps>
    <button type="button" data-step="0" aria-current="step">1 Contact</button>
    <button type="button" data-step="1">2 Shipping</button>
    <button type="button" data-step="2">3 Payment</button>
  </div>` : ''}
  <div class="ai-ck__grid">
    <div data-main>
      <div data-panel="contact">
        <fieldset>
          <legend>Contact & address</legend>
          <label>Email<input data-f="email" type="email" autocomplete="email"/></label>
          <label>First name<input data-f="firstName" autocomplete="given-name"/></label>
          <label>Last name<input data-f="lastName" autocomplete="family-name"/></label>
          <label>Phone<input data-f="phone" autocomplete="tel"/></label>
          <label>Country<select data-f="country"></select></label>
          <label>Address<input data-f="address1" autocomplete="address-line1"/></label>
          <label>City<input data-f="city" autocomplete="address-level2"/></label>
          <label>State / Province<input data-f="province" autocomplete="address-level1"/></label>
          <label>Postal code<input data-f="zip" autocomplete="postal-code"/></label>
        </fieldset>
      </div>
      <div data-panel="shipping" ${stepped ? 'hidden' : ''}>
        <fieldset>
          <legend>Shipping</legend>
          <div class="ai-ck__opts" data-shipping></div>
        </fieldset>
      </div>
      <div data-panel="payment" ${stepped ? 'hidden' : ''}>
        <fieldset>
          <legend>Payment</legend>
          <div class="ai-ck__opts" data-payments></div>
          <div data-plugin-slot="checkout-payment-after"></div>
          <label>Discount codes<input data-f="discounts" placeholder="CODE1,CODE2"/></label>
        </fieldset>
      </div>
      <div class="ai-ck__nav">
        ${stepped ? `<button type="button" data-back hidden>Back</button>
        <button type="button" data-next>Continue</button>` : ''}
        <button type="button" data-submit ${stepped ? 'hidden' : ''}>Pay now</button>
        <button type="button" data-exit>Return to cart</button>
        <button type="button" data-continue>Continue shopping</button>
      </div>
    </div>
    <aside class="ai-ck__summary">
      <h2>Order summary</h2>
      <div class="ai-ck__items" data-items></div>
      <div class="ai-ck__line"><span>Subtotal</span><strong data-subtotal></strong></div>
      <div class="ai-ck__line"><span>Shipping</span><strong data-shipfee></strong></div>
      <div class="ai-ck__line"><span>Discount</span><strong data-discount></strong></div>
      <div class="ai-ck__line"><span>Total</span><strong data-total></strong></div>
      <div data-plugin-slot="checkout-summary-after"></div>
      <div data-insurance></div>
    </aside>
  </div>
  <div class="ai-ck__payframe" data-payframe>
    <div class="ai-ck__paybox">
      <header><strong>Payment</strong><button type="button" data-payclose>Close</button></header>
      <iframe data-payiframe title="Payment"></iframe>
    </div>
  </div>
</section>`;
}

/** 结账主体逻辑；flags.stepped 区分分步/单页。 */
function checkoutJs() {
  return `
const root=context.root, sdk=context.sdk, signal=context.signal;
const stepped=!!flags.stepped;
const checkout=window.ShopCCCheckout.create(context);
let data=null;
let session=null;
let step=0;
let quoteState=null;
let calcTimer=0;
let calcSeq=0;
let submitting=false;
let paymentActive=false;
let pendingOrderNo='';

function cfg(){ return context.params||{}; }
function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function setAlert(t){
  const el=root.querySelector('[data-alert]');
  if(!el) return;
  el.textContent=t||'';
  el.classList.toggle('is-on', !!t);
}
function money(cents, currency){
  try{ return checkout.money(Number(cents)||0, currency || data?.cart?.currency || quoteState?.currency); }
  catch{
    try{ return sdk.currency.formatMoney(Number(cents)||0, currency||data?.cart?.currency); }
    catch{ return ((Number(cents)||0)/100).toFixed(2); }
  }
}
function field(name){ return root.querySelector('[data-f="'+name+'"]'); }
function val(name){ return String(field(name)?.value||'').trim(); }
function setVal(name, v){ const el=field(name); if(el) el.value=v==null?'':String(v); }

function discountCodes(){
  return val('discounts').split(/[,\\s]+/).map((s)=>s.trim()).filter(Boolean);
}

function address(){
  return {
    firstName: val('firstName'),
    lastName: val('lastName'),
    phone: val('phone'),
    country: val('country'),
    address1: val('address1'),
    city: val('city'),
    province: val('province'),
    zip: val('zip'),
  };
}

function buildInput(){
  if(!data?.cart) return null;
  return checkout.input(data.cart, {
    email: val('email'),
    currency: data.cart.currency?.code || data.cart.currency,
    shippingAddress: address(),
    shippingMethodId: root.querySelector('[data-shipping] input:checked')?.value || '',
    paymentMethodId: root.querySelector('[data-payments] input:checked')?.value || '',
    discountCodes: discountCodes(),
  });
}

function paintItems(){
  const box=root.querySelector('[data-items]');
  if(!box) return;
  box.replaceChildren();
  for(const it of data?.cart?.items||[]){
    const row=document.createElement('div');
    row.className='ai-ck__item';
    const left=document.createElement('span');
    left.textContent=(it.productName||'Item')+' × '+(it.quantity||1);
    const right=document.createElement('span');
    right.textContent=money((Number(it.unitPriceCents)||0)*(Number(it.quantity)||0), data.cart.currency);
    row.append(left, right);
    box.append(row);
  }
}

function paintMethods(containerSel, list, name){
  const box=root.querySelector(containerSel);
  if(!box) return;
  const prev=box.querySelector('input:checked')?.value;
  box.replaceChildren();
  (list||[]).forEach((m, idx)=>{
    const id=String(m.id);
    const label=document.createElement('label');
    label.className='ai-ck__opt';
    const input=document.createElement('input');
    input.type='radio';
    input.name=name;
    input.value=id;
    input.checked=prev ? prev===id : idx===0;
    const text=document.createElement('span');
    text.textContent=m.name || m.paymentName || id;
    label.append(input, text);
    box.append(label);
    input.addEventListener('change', ()=>scheduleCalc(), {signal});
  });
}

function paintQuote(){
  const currency=quoteState?.currency || data?.cart?.currency;
  setText(root.querySelector('[data-subtotal]'), money(quoteState?.subtotalAmount ?? data?.cart?.subtotalCents, currency));
  setText(root.querySelector('[data-shipfee]'), money(quoteState?.originalShippingFee ?? 0, currency));
  setText(root.querySelector('[data-discount]'), money(quoteState?.discountAmount ?? 0, currency));
  setText(root.querySelector('[data-total]'), money(quoteState?.payAmount ?? data?.cart?.subtotalCents, currency));
}

function syncSteps(){
  if(!stepped) return;
  root.querySelectorAll('[data-panel]').forEach((panel)=>{
    const key=panel.getAttribute('data-panel');
    const map=['contact','shipping','payment'];
    panel.hidden=map[step]!==key;
  });
  root.querySelectorAll('[data-steps] [data-step]').forEach((btn)=>{
    btn.setAttribute('aria-current', Number(btn.getAttribute('data-step'))===step ? 'step' : 'false');
  });
  const back=root.querySelector('[data-back]');
  const next=root.querySelector('[data-next]');
  const submit=root.querySelector('[data-submit]');
  if(back) back.hidden=step<=0;
  if(next) next.hidden=step>=2;
  if(submit) submit.hidden=step<2;
}

function validContact(){
  return !!val('email') && !!val('firstName') && !!val('address1') && !!val('country') && !!val('city');
}

async function scheduleCalc(){
  clearTimeout(calcTimer);
  calcTimer=setTimeout(()=>recalc(), 280);
}

async function recalc(){
  if(!session || submitting) return;
  const input=buildInput();
  if(!input || !input.shippingMethodId){ paintQuote(); return; }
  const my=++calcSeq;
  setStatus('Updating totals…');
  try{
    session.invalidate();
    const state=await session.calculate(input, false);
    if(my!==calcSeq) return;
    quoteState=state;
    paintQuote();
    setStatus('');
    setAlert('');
  }catch(err){
    if(my!==calcSeq) return;
    setStatus('Quote failed.');
    setAlert(err?.message || 'Unable to update totals.');
  }
}

function openPayFrame(url){
  const frame=root.querySelector('[data-payframe]');
  const iframe=root.querySelector('[data-payiframe]');
  if(!frame || !iframe) return;
  iframe.src=url;
  frame.classList.add('is-on');
  paymentActive=true;
}

async function closePayFrame(){
  const frame=root.querySelector('[data-payframe]');
  const iframe=root.querySelector('[data-payiframe]');
  if(iframe) iframe.src='about:blank';
  frame?.classList.remove('is-on');
  paymentActive=false;
  if(pendingOrderNo){
    setStatus('Checking payment…');
    try{
      if(session?.refreshPending) await session.refreshPending();
      else if(checkout.paymentResult) await checkout.paymentResult(pendingOrderNo);
      if(sdk.navigation?.navigate) sdk.navigation.navigate('/payment-result/'+encodeURIComponent(pendingOrderNo));
    }catch{
      setStatus('Payment status unknown. Open payment result to confirm.');
    }
  }
}

async function handleTarget(result, target){
  pendingOrderNo=result?.orderNo || result?.order_no || pendingOrderNo || '';
  const type=target?.type;
  if(type==='iframe' && target.url){
    openPayFrame(target.url);
    return;
  }
  if(type==='redirect'){
    paymentActive=true;
    if(typeof checkout.redirect==='function') checkout.redirect(result);
    else if(sdk.checkout?.redirect) sdk.checkout.redirect(result);
    else if(target.url) location.assign(target.url);
    return;
  }
  if(pendingOrderNo && sdk.navigation?.navigate){
    sdk.navigation.navigate('/payment-result/'+encodeURIComponent(pendingOrderNo));
  }
}

async function submit(){
  if(submitting || !session) return;
  if(!validContact()){ setAlert('Please complete contact and address.'); return; }
  const input=buildInput();
  if(!input?.shippingMethodId || !input?.paymentMethodId){
    setAlert('Select shipping and payment.');
    return;
  }
  submitting=true;
  paymentActive=true;
  setAlert('');
  setStatus('Submitting…');
  root.querySelector('[data-submit]')?.setAttribute('disabled','');
  try{
    const out=await session.submit(input, false);
    if(signal.aborted) return;
    await handleTarget(out?.result || out, out?.target || checkout.paymentTarget?.(out?.result||out));
    setStatus('');
  }catch(err){
    const msg=err?.message || 'Checkout failed.';
    const code=err?.status || err?.code;
    if(code===409){
      setAlert('Price changed. Review the new total and try again.');
      await recalc();
    }else{
      setAlert(msg);
    }
    paymentActive=false;
  }finally{
    submitting=false;
    root.querySelector('[data-submit]')?.removeAttribute('disabled');
  }
}

async function requestLeave(reason, href){
  const leave=await sdk.navigation?.requestExit?.({
    reason,
    href,
    paymentActive,
    checkout: true,
  }, signal);
  if(leave && !signal.aborted){
    if(sdk.navigation?.navigate) sdk.navigation.navigate(href);
    else location.assign(href);
  }
}

async function bootNormal(){
  session=checkout.createSession({ insuranceEnabled: false });
  const countries=data.countries || await checkout.countries();
  const sel=field('country');
  if(sel){
    sel.replaceChildren();
    for(const c of countries||[]){
      const opt=document.createElement('option');
      opt.value=c.code;
      opt.textContent=c.name || c.code;
      sel.append(opt);
    }
  }
  try{
    const me=await checkout.customer();
    if(me?.email) setVal('email', me.email);
    if(me?.firstName) setVal('firstName', me.firstName);
    if(me?.lastName) setVal('lastName', me.lastName);
  }catch{ /* 未登录可继续访客结账 */ }
  paintItems();
  const ship=checkout.availableShipping?.(data.shipping, val('country')) || data.shipping || [];
  paintMethods('[data-shipping]', ship, 'shipping');
  paintMethods('[data-payments]', data.payments || [], 'payment');
  paintQuote();
  await recalc();
}

async function bootRecovery(){
  const state=data.recovery?.state;
  if(state==='PAYMENT_PENDING'){
    setStatus('Payment pending for recovered order.');
    const cont=await checkout.recovery.continue(data.recovery.orderNo, data.recovery.key);
    if(cont?.checkoutUrl) location.assign(cont.checkoutUrl);
    return;
  }
  if(state!=='READY'){
    setAlert('This recovery link is not ready ('+(state||'unknown')+').');
    return;
  }
  session=checkout.createSession({ insuranceEnabled:false, recovery:data.recovery });
  const fields=data.recovery?.checkout || {};
  if(fields.email) setVal('email', fields.email);
  const addr=fields.shippingAddress || {};
  for(const k of ['firstName','lastName','phone','country','address1','city','province','zip']){
    if(addr[k]!=null) setVal(k, addr[k]);
  }
  paintItems();
  paintMethods('[data-shipping]', checkout.availableShipping?.(data.shipping, val('country')) || data.shipping || [], 'shipping');
  paintMethods('[data-payments]', data.payments || [], 'payment');
  await recalc();
}

async function bootAssisted(){
  const phase=data.snapshot?.phase;
  setStatus('Assisted checkout: '+(phase||''));
  if(phase==='paid'){ setStatus('Order already paid.'); return; }
  if(phase==='closed'){ setAlert('This assisted checkout is closed.'); return; }
  if(phase==='pending' || phase==='processing'){
    setStatus('Continuing existing payment…');
    return;
  }
  if(phase!=='ready'){ setAlert('Assisted checkout is not ready.'); return; }
  const assisted=checkout.createAssistedSession();
  paintMethods('[data-shipping]', data.shipping || [], 'shipping');
  paintMethods('[data-payments]', data.payments || [], 'payment');
  // 代客：只改配送/支付，商品与地址由快照保留
  root.querySelector('[data-panel="contact"]')?.setAttribute('hidden','');
  session={
    invalidate(){},
    async calculate(){ return assisted.calculate({
      shippingMethodId: root.querySelector('[data-shipping] input:checked')?.value || '',
      paymentMethodId: root.querySelector('[data-payments] input:checked')?.value || '',
    }, false); },
    async submit(){ return assisted.submit({
      shippingMethodId: root.querySelector('[data-shipping] input:checked')?.value || '',
      paymentMethodId: root.querySelector('[data-payments] input:checked')?.value || '',
    }, false); },
  };
  await recalc();
}

async function boot(){
  setStatus('Loading checkout…');
  root.querySelector('[data-main]')?.prepend(skeleton('skel'));
  try{
    data=await checkout.load();
    if(signal.aborted) return;
    root.querySelector('.skel')?.remove();
    if(data.mode==='assisted'){ await bootAssisted(); }
    else if(data.mode==='recovery'){ await bootRecovery(); }
    else {
      if(!data.cart?.items?.length){
        setStatus('Your cart is empty.');
        return;
      }
      if((data.cart.items||[]).some((it)=>it.available===false)){
        setAlert('Some items are unavailable. Update the cart before paying.');
      }
      await bootNormal();
    }
    setStatus('');
  }catch(err){
    root.querySelector('.skel')?.remove();
    setAlert(err?.message || 'Failed to load checkout.');
  }
}

syncSteps();
root.querySelectorAll('[data-steps] [data-step]').forEach((btn)=>{
  btn.addEventListener('click', ()=>{
    const next=Number(btn.getAttribute('data-step'))||0;
    if(next>step && step===0 && !validContact()){ setAlert('Complete contact first.'); return; }
    step=next; syncSteps();
  }, {signal});
});
root.querySelector('[data-back]')?.addEventListener('click', ()=>{ if(step>0){ step-=1; syncSteps(); } }, {signal});
root.querySelector('[data-next]')?.addEventListener('click', async ()=>{
  if(step===0 && !validContact()){ setAlert('Complete contact first.'); return; }
  await recalc();
  if(step<2){ step+=1; syncSteps(); }
}, {signal});
root.querySelector('[data-submit]')?.addEventListener('click', ()=>submit(), {signal});
root.querySelector('[data-exit]')?.addEventListener('click', ()=>requestLeave('return-to-cart','/cart'), {signal});
root.querySelector('[data-continue]')?.addEventListener('click', ()=>requestLeave('continue-shopping','/'), {signal});
root.querySelector('[data-payclose]')?.addEventListener('click', ()=>closePayFrame(), {signal});

['email','firstName','lastName','phone','country','address1','city','province','zip','discounts'].forEach((name)=>{
  field(name)?.addEventListener('change', ()=>{
    if(name==='country'){
      const ship=checkout.availableShipping?.(data?.shipping||[], val('country')) || data?.shipping || [];
      paintMethods('[data-shipping]', ship, 'shipping');
    }
    scheduleCalc();
  }, {signal});
  field(name)?.addEventListener('input', ()=>scheduleCalc(), {signal});
});

const offCart=checkout.on?.('cart:changed', async ()=>{
  if(paymentActive || data?.mode!=='normal') return;
  session?.invalidate?.();
  data.cart=await checkout.cart();
  paintItems();
  await recalc();
});
const offCur=sdk.events?.on?.('currency:changed', ()=>{ if(!paymentActive) boot(); });
const offAuth=sdk.events?.on?.('auth:changed', ()=>{ if(!paymentActive) boot(); });
context.onCleanup(()=>{
  clearTimeout(calcTimer);
  if(typeof offCart==='function') offCart();
  if(typeof offCur==='function') offCur();
  if(typeof offAuth==='function') offAuth();
  session?.dispose?.();
});

await boot();
`;
}

const sharedProps = {
  showExit: { type: 'boolean', title: '显示返回购物车', default: true },
};

export const batch3Checkout = [
  {
    batch: 3,
    acceptanceRef: 'classic-checkout',
    componentKey: 'ai-checklist-checkout',
    componentName: 'AI-分步结账',
    description: '分步结账主体：联系→配送→支付；适配层会话报价/提交；槽 checkout-summary-after / checkout-payment-after；支持弃单恢复与代客声明。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['checkout', 'checkout-recovery'],
    loadingBox: LB.checkout,
    propertyOrder: ['showExit'],
    defaultParams: { showExit: true },
    properties: sharedProps,
    useCheckoutAdapter: true,
    schemaExtras: { 'x-assisted-checkout': true },
    htmlCode: checkoutHtml(true),
    cssCode: checkoutCss,
    jsBody: `
const flags={stepped:true};
${checkoutJs()}
`,
  },
  {
    batch: 3,
    acceptanceRef: 'classic-checkout-one',
    componentKey: 'ai-checklist-checkout-one',
    componentName: 'AI-单页结账',
    description: '单页结账主体：同页完成联系/配送/支付与提交；适配层会话；双结账槽；支持弃单恢复与代客声明。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['checkout', 'checkout-recovery'],
    loadingBox: LB.checkout,
    propertyOrder: ['showExit'],
    defaultParams: { showExit: true },
    properties: sharedProps,
    useCheckoutAdapter: true,
    schemaExtras: { 'x-assisted-checkout': true },
    htmlCode: checkoutHtml(false),
    cssCode: checkoutCss,
    jsBody: `
const flags={stepped:false};
${checkoutJs()}
`,
  },
];
