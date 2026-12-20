/**
 * 第 3 批：购物车页 + 购物车抽屉。
 */

const LB = {
  page: {
    desktop: { width: '100%', height: 560 },
    tablet: { width: '100%', height: 620 },
    mobile: { width: '100%', height: 720 },
  },
  drawer: {
    desktop: { width: 420, height: 640 },
    tablet: { width: 380, height: 640 },
    mobile: { width: '100%', height: 720 },
  },
};

const cartCss = `
.ai-cart{padding:16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:960px;margin:0 auto}
.ai-cart__status{min-height:1.2em;font-size:13px;color:#64748b;margin-bottom:10px}
.ai-cart__layout{display:grid;grid-template-columns:1.4fr .9fr;gap:20px}
@media(max-width:767.98px){.ai-cart__layout{grid-template-columns:1fr}}
.ai-cart__list{display:flex;flex-direction:column;gap:12px;min-height:80px}
.ai-cart__row{display:grid;grid-template-columns:72px 1fr auto;gap:12px;align-items:start;border:1px solid #e2e8f0;border-radius:10px;padding:10px;background:#fff}
.ai-cart__row img{width:72px;height:72px;object-fit:cover;border-radius:8px;background:#f1f5f9}
.ai-cart__row h3{margin:0 0 4px;font-size:14px}
.ai-cart__row .meta{font-size:12px;color:#64748b}
.ai-cart__row .ops{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px}
.ai-cart__row input[type=number]{width:64px;padding:4px 6px;border:1px solid #cbd5e1;border-radius:6px}
.ai-cart__row button{padding:4px 10px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;cursor:pointer;font-size:12px}
.ai-cart__row button:disabled{opacity:.5;cursor:not-allowed}
.ai-cart__row.is-bad{opacity:.72;border-color:#fecaca}
.ai-cart__summary{border:1px solid #e2e8f0;border-radius:12px;padding:14px;background:#fff;height:fit-content}
.ai-cart__summary h2{margin:0 0 10px;font-size:16px}
.ai-cart__summary .line{display:flex;justify-content:space-between;gap:12px;font-size:14px;margin:6px 0}
.ai-cart__summary .discount{display:flex;gap:8px;margin:10px 0}
.ai-cart__summary input{flex:1;padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px}
.ai-cart__actions{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.ai-cart__actions a,.ai-cart__actions button{display:block;text-align:center;padding:10px 12px;border-radius:8px;text-decoration:none;border:0;cursor:pointer;font-size:14px}
.ai-cart__actions [data-checkout]{background:#0f172a;color:#fff}
.ai-cart__actions [data-continue]{background:#e2e8f0;color:#0f172a}
.ai-cart__actions [data-checkout]:disabled{opacity:.5;cursor:not-allowed}
.ai-cart .skel{height:88px;border-radius:10px;background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%}
`;

const cartHtml = `<section class="ai-cart">
  <div class="ai-cart__status" data-status aria-live="polite"></div>
  <div class="ai-cart__layout">
    <div>
      <div class="ai-cart__list" data-list></div>
      <div data-plugin-slot="cart-items-after"></div>
    </div>
    <aside class="ai-cart__summary">
      <h2>Summary</h2>
      <div class="line"><span>Subtotal</span><strong data-subtotal></strong></div>
      <div class="discount" data-discount-row>
        <input data-coupon type="text" placeholder="Coupon" aria-label="Coupon"/>
        <button type="button" data-apply-coupon>Apply</button>
      </div>
      <p class="ai-cart__status" data-coupon-msg></p>
      <div data-plugin-slot="cart-summary-after"></div>
      <div class="ai-cart__actions">
        <button type="button" data-checkout>Checkout</button>
        <a data-continue href="/">Continue shopping</a>
      </div>
    </aside>
  </div>
</section>`;

/** 购物车列表渲染与改数量/删除共用逻辑。 */
function cartCoreJs({ itemsSlot, summarySlot, isDrawer }) {
  return `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
let seq=0;
let busySku='';
let snapshot=null;
let discountHint='';

function money(cents, currency){
  try{ return sdk.currency.formatMoney(Number(cents)||0, currency||snapshot?.currency); }
  catch{ return ((Number(cents)||0)/100).toFixed(2); }
}

function setStatus(text){ setText(root.querySelector('[data-status]'), text||''); }

function showSkeleton(){
  const list=root.querySelector('[data-list]');
  if(!list) return;
  clearKeepSlots(list);
  for(let i=0;i<3;i+=1) list.append(skeleton('skel'));
}

function selectableItems(items){
  return (items||[]).filter((it)=> it && it.available!==false && !it.isGift);
}

function selectedSkuIds(){
  if(!cfg().enableSelection || !sdk.cart?.selection) return null;
  const ids=[];
  for(const it of selectableItems(snapshot?.items)){
    if(sdk.cart.selection.isSelected(String(it.skuId))) ids.push(String(it.skuId));
  }
  return ids;
}

function checkoutHref(){
  const base='/checkout';
  const ids=selectedSkuIds();
  if(ids && ids.length){
    return sdk.navigation?.buildLink
      ? sdk.navigation.buildLink(base, {'filter.checkout_skus': ids.join(',')})
      : base + '?filter.checkout_skus=' + encodeURIComponent(ids.join(','));
  }
  const codes=(discountHint||'').split(',').map((s)=>s.trim()).filter(Boolean);
  if(codes.length && sdk.navigation?.buildLink){
    return sdk.navigation.buildLink(base, {'filter.discount_codes': codes.join(',')});
  }
  return base;
}

async function paint(){
  const list=root.querySelector('[data-list]');
  if(!list) return;
  clearKeepSlots(list);
  const items=snapshot?.items||[];
  if(!items.length){
    setStatus('Your cart is empty.');
    setText(root.querySelector('[data-subtotal]'), money(0, snapshot?.currency));
    const go=root.querySelector('[data-checkout]');
    if(go) go.disabled=true;
    return;
  }
  setStatus('');
  let payable=0;
  const currency=snapshot.currency;
  const selOn=!!cfg().enableSelection && !!sdk.cart?.selection;
  for(const it of items){
    const row=document.createElement('div');
    row.className='ai-cart__row'+(it.available===false?' is-bad':'');
    const img=document.createElement('img');
    img.src=withImageWidth(it.image||'', 160);
    img.alt=it.productName||'';
    img.loading='lazy';
    const mid=document.createElement('div');
    const h=document.createElement('h3');
    const link=document.createElement('a');
    link.textContent=it.productName||'Item';
    const route=it.productRouteName?('/products/'+it.productRouteName):'';
    bindAnyLink(sdk, link, route, signal);
    h.append(link);
    const meta=document.createElement('div');
    meta.className='meta';
    meta.textContent=[it.skuName, it.isGift?'Gift':''].filter(Boolean).join(' · ');
    const ops=document.createElement('div');
    ops.className='ops';
    if(selOn && it.available!==false && !it.isGift){
      const cb=document.createElement('input');
      cb.type='checkbox';
      cb.checked=!!sdk.cart.selection.isSelected(String(it.skuId));
      cb.addEventListener('change', ()=>{
        sdk.cart.selection.set(String(it.skuId), cb.checked);
        paint();
      }, {signal});
      ops.append(cb);
    }
    const qty=document.createElement('input');
    qty.type='number';
    qty.min='0';
    qty.value=String(it.quantity||1);
    qty.disabled=busySku===String(it.skuId) || !!it.isGift;
    qty.addEventListener('change', async ()=>{
      const next=Math.max(0, Number(qty.value)||0);
      busySku=String(it.skuId);
      qty.disabled=true;
      let ok=false;
      try{
        if(next<=0) await sdk.cart.remove(it.skuId, {signal});
        else await sdk.cart.update(it.skuId, next, {signal});
        ok=true;
      }catch{
        setStatus('Update failed. Retry.');
        qty.value=String(it.quantity||1);
      }finally{
        busySku='';
      }
      // 数量变更成功后重新读取快照并重绘，行金额与小计同步更新。
      if(ok) await load(true);
    }, {signal});
    const rm=document.createElement('button');
    rm.type='button';
    rm.textContent='Remove';
    rm.disabled=busySku===String(it.skuId);
    rm.addEventListener('click', async ()=>{
      busySku=String(it.skuId);
      rm.disabled=true;
      let ok=false;
      try{ await sdk.cart.remove(it.skuId, {signal}); ok=true; }
      catch{ setStatus('Remove failed. Retry.'); }
      finally{ busySku=''; }
      if(ok) await load(true);
    }, {signal});
    ops.append(qty, rm);
    mid.append(h, meta, ops);
    const right=document.createElement('div');
    right.textContent=money((Number(it.unitPriceCents)||0)*(Number(it.quantity)||0), currency);
    row.append(img, mid, right);
    list.append(row);
    const countIn=(it.available!==false && !it.isGift);
    const selectedOk=!selOn || sdk.cart.selection.isSelected(String(it.skuId));
    if(countIn && selectedOk) payable += (Number(it.unitPriceCents)||0)*(Number(it.quantity)||0);
  }
  // 无勾选时用快照小计；有勾选时只合计可售选中行
  const sub=selOn ? payable : (Number(snapshot.subtotalCents)||payable);
  setText(root.querySelector('[data-subtotal]'), money(sub, currency));
  const go=root.querySelector('[data-checkout]');
  if(go){
    const ok=selOn ? (selectedSkuIds()||[]).length>0 : selectableItems(items).length>0;
    go.disabled=!ok;
  }
}

async function load(silent){
  const my=++seq;
  if(silent!==true) showSkeleton();
  try{
    snapshot=await sdk.cart.snapshot({signal});
    if(my!==seq) return;
    await paint();
  }catch{
    if(my!==seq) return;
    setStatus('Failed to load cart.');
    clearKeepSlots(root.querySelector('[data-list]'));
  }
}

async function applyCoupon(){
  if(!cfg().enableCoupon || !sdk.discount?.apply) return;
  const input=root.querySelector('[data-coupon]');
  const msg=root.querySelector('[data-coupon-msg]');
  const code=String(input?.value||'').trim();
  if(!code || !snapshot){ setText(msg,''); return; }
  setText(msg,'Checking…');
  try{
    const items=selectableItems(snapshot.items)
      .filter((it)=> !cfg().enableSelection || !sdk.cart?.selection || sdk.cart.selection.isSelected(String(it.skuId)))
      .map((it)=>({skuId:it.skuId, quantity:it.quantity}));
    const result=await sdk.discount.apply({
      currency: snapshot.currency?.code,
      items,
      discountCodes:[code],
    }, {signal});
    const rejected=result?.rejectedCodes||[];
    if(rejected.length){
      discountHint='';
      setText(msg, 'Rejected: '+rejected.join(', '));
    }else{
      discountHint=code;
      setText(msg, 'Discount '+money(result?.discountAmount, snapshot.currency));
    }
  }catch{
    setText(msg,'Coupon failed.');
  }
}

root.querySelector('[data-discount-row]').hidden=!cfg().enableCoupon;
root.querySelector('[data-apply-coupon]')?.addEventListener('click', ()=>applyCoupon(), {signal});
root.querySelector('[data-checkout]')?.addEventListener('click', ()=>{
  const href=checkoutHref();
  if(sdk.navigation?.navigate) sdk.navigation.navigate(href);
  else location.assign(href);
}, {signal});
bindAnyLink(sdk, root.querySelector('[data-continue]'), '/', signal);

const offChanged=sdk.events?.on?.('cart:changed', ()=>load());
context.onCleanup(()=>{ if(typeof offChanged==='function') offChanged(); });
${isDrawer ? `
let open=false;
const panel=root.querySelector('[data-panel]');
const backdrop=root.querySelector('[data-backdrop]');
function setOpen(next){
  open=!!next;
  root.classList.toggle('is-open', open);
  if(panel) panel.setAttribute('aria-hidden', open?'false':'true');
  if(open) load();
}
function close(){ setOpen(false); }
root.querySelector('[data-close]')?.addEventListener('click', close, {signal});
backdrop?.addEventListener('click', close, {signal});
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && open) close(); }, {signal});
const offOpen=sdk.events?.on?.('cart:open', ()=>setOpen(true));
context.onCleanup(()=>{ if(typeof offOpen==='function') offOpen(); });
root.querySelector('[data-open]')?.addEventListener('click', ()=>setOpen(true), {signal});
` : 'await load();'}
if(typeof context.onParamsChange==='function'){
  context.onParamsChange(()=>{
    root.querySelector('[data-discount-row]').hidden=!cfg().enableCoupon;
    ${isDrawer ? 'if(open) load();' : 'load();'}
  });
}
`;
}

export const batch3Cart = [
  {
    batch: 3,
    acceptanceRef: 'v2-default-cart',
    componentKey: 'ai-checklist-cart',
    componentName: 'AI-默认购物车',
    description: '购物车主体：明细、金额摘要、改数量/删除、可选勾选与优惠试算；槽 cart-items-after / cart-summary-after。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['cart'],
    loadingBox: LB.page,
    propertyOrder: ['enableSelection', 'enableCoupon'],
    defaultParams: { enableSelection: false, enableCoupon: true },
    properties: {
      enableSelection: { type: 'boolean', title: '启用勾选结算', default: false },
      enableCoupon: { type: 'boolean', title: '优惠码试算', default: true },
    },
    htmlCode: cartHtml,
    cssCode: cartCss,
    jsBody: cartCoreJs({ itemsSlot: 'cart-items-after', summarySlot: 'cart-summary-after', isDrawer: false }),
  },

  {
    batch: 3,
    acceptanceRef: 'cart-drawer',
    componentKey: 'ai-checklist-cart-drawer',
    componentName: 'AI-购物车抽屉',
    description: '购物车抽屉：监听 cart:open / cart:changed，可编辑数量与移除，槽 cart-drawer-*-after。',
    category: '自定义',
    pageType: '',
    functions: ['cart-drawer'],
    loadingBox: LB.drawer,
    propertyOrder: ['enableSelection', 'enableCoupon'],
    defaultParams: { enableSelection: false, enableCoupon: false },
    properties: {
      enableSelection: { type: 'boolean', title: '启用勾选', default: false },
      enableCoupon: { type: 'boolean', title: '优惠码试算', default: false },
    },
    htmlCode: `<div class="ai-drawer" data-root>
  <button type="button" class="ai-drawer__open" data-open aria-label="Open cart">Cart</button>
  <div class="ai-drawer__backdrop" data-backdrop hidden></div>
  <aside class="ai-drawer__panel" data-panel aria-hidden="true" role="dialog" aria-label="Cart">
    <header class="ai-drawer__head">
      <strong>Cart</strong>
      <button type="button" data-close aria-label="Close">×</button>
    </header>
    <div class="ai-cart__status" data-status aria-live="polite"></div>
    <div class="ai-cart__list" data-list></div>
    <div data-plugin-slot="cart-drawer-items-after"></div>
    <div class="ai-cart__summary">
      <div class="line"><span>Subtotal</span><strong data-subtotal></strong></div>
      <div class="discount" data-discount-row hidden>
        <input data-coupon type="text" placeholder="Coupon"/>
        <button type="button" data-apply-coupon>Apply</button>
      </div>
      <p class="ai-cart__status" data-coupon-msg></p>
      <div data-plugin-slot="cart-drawer-summary-after"></div>
      <div class="ai-cart__actions">
        <button type="button" data-checkout>Checkout</button>
        <a data-continue href="/">Continue</a>
      </div>
    </div>
  </aside>
</div>`,
    cssCode: cartCss + `
.ai-drawer{font-family:system-ui,sans-serif}
.ai-drawer__open{padding:8px 12px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;cursor:pointer}
.ai-drawer__backdrop{position:fixed;inset:0;background:rgba(15,23,42,.35);z-index:40}
.ai-drawer.is-open .ai-drawer__backdrop{display:block}
.ai-drawer__panel{position:fixed;top:0;right:0;bottom:0;width:min(420px,100%);background:#fff;z-index:41;transform:translateX(100%);transition:transform .2s ease;padding:12px;overflow:auto;box-shadow:0 0 24px rgba(0,0,0,.12)}
.ai-drawer.is-open .ai-drawer__panel{transform:translateX(0)}
.ai-drawer__head{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.ai-drawer__head button{border:0;background:transparent;font-size:22px;cursor:pointer;line-height:1}
`,
    jsBody: `
// 打开时取消 backdrop hidden
const _panelSetup=(()=>{
  const root=context.root;
  const obs=new MutationObserver(()=>{
    const open=root.classList.contains('is-open');
    const bd=root.querySelector('[data-backdrop]');
    if(bd) bd.hidden=!open;
  });
  obs.observe(root, {attributes:true, attributeFilter:['class']});
  context.onCleanup(()=>obs.disconnect());
})();
${cartCoreJs({ itemsSlot: 'cart-drawer-items-after', summarySlot: 'cart-drawer-summary-after', isDrawer: true })}
`,
  },
];
