/**
 * 第 2 批：商品详情多版本 + 评价。
 * 详情槽：price-after / variants-after / actions-after。
 */

const LB = {
  detail: {
    desktop: { width: '100%', height: 720 },
    tablet: { width: '100%', height: 800 },
    mobile: { width: '100%', height: 960 },
  },
  reviews: {
    desktop: { width: '100%', height: 420 },
    tablet: { width: '100%', height: 460 },
    mobile: { width: '100%', height: 520 },
  },
};

const detailCss = `
.ai-pd{display:grid;grid-template-columns:1.1fr 0.9fr;gap:24px;padding:16px;font-family:system-ui,sans-serif;color:#0f172a}
@media(max-width:767.98px){.ai-pd{grid-template-columns:1fr}}
.ai-pd__gallery{display:grid;gap:8px}
.ai-pd__gallery img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:#f1f5f9}
.ai-pd__thumbs{display:flex;gap:8px;overflow:auto}
.ai-pd__thumbs button{border:1px solid #e2e8f0;padding:0;border-radius:8px;overflow:hidden;width:64px;height:64px;cursor:pointer;background:#fff}
.ai-pd__thumbs img{width:100%;height:100%;object-fit:cover;display:block}
.ai-pd h1{margin:0 0 8px;font-size:28px}
.ai-pd__price{font-size:20px;margin:8px 0}
.ai-pd__compare{color:#94a3b8;text-decoration:line-through;margin-left:8px;font-size:14px}
.ai-pd__group{margin:12px 0}
.ai-pd__group h3{margin:0 0 8px;font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:#64748b}
.ai-pd__opts{display:flex;flex-wrap:wrap;gap:8px}
.ai-pd__opts button{border:1px solid #cbd5e1;background:#fff;border-radius:8px;padding:6px 10px;cursor:pointer}
.ai-pd__opts button[aria-pressed="true"]{background:#0f172a;color:#fff;border-color:#0f172a}
.ai-pd__qty{display:flex;align-items:center;gap:8px;margin:12px 0}
.ai-pd__qty input{width:64px;padding:6px;border:1px solid #cbd5e1;border-radius:6px}
.ai-pd__actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
.ai-pd__actions button{padding:10px 14px;border:0;border-radius:8px;cursor:pointer}
.ai-pd__actions [data-add]{background:#0f172a;color:#fff}
.ai-pd__actions [data-buy]{background:#e2e8f0;color:#0f172a}
.ai-pd__actions button:disabled{opacity:.5;cursor:not-allowed}
.ai-pd__status{min-height:1.2em;font-size:13px;color:#64748b}
.ai-pd__float{position:fixed;left:0;right:0;bottom:0;display:none;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #e5e7eb;z-index:30}
.ai-pd__float.is-on{display:flex}
.ai-pd [data-plugin-slot]{display:block}
`;

const detailHtml = `<section class="ai-pd">
  <div class="ai-pd__gallery">
    <img data-main alt=""/>
    <div class="ai-pd__thumbs" data-thumbs></div>
  </div>
  <div class="ai-pd__info">
    <h1 data-name></h1>
    <div class="ai-pd__price"><span data-price></span><span class="ai-pd__compare" data-compare hidden></span></div>
    <div data-plugin-slot="product-detail-price-after"></div>
    <div data-variants></div>
    <div data-plugin-slot="product-detail-variants-after"></div>
    <div class="ai-pd__qty"><label>Qty <input data-qty type="number" min="1" value="1"/></label><span data-stock></span></div>
    <div class="ai-pd__actions">
      <button type="button" data-add>Add to cart</button>
      <button type="button" data-buy hidden>Buy now</button>
    </div>
    <div data-plugin-slot="product-detail-actions-after"></div>
    <p class="ai-pd__status" data-status></p>
    <div data-extra></div>
  </div>
  <div class="ai-pd__float" data-float>
    <button type="button" data-float-add>Add</button>
  </div>
</section>`;

/** 详情核心逻辑；调用方先声明 const flags = {...}。 */
function detailJs() {
  return `
const root=context.root, sdk=context.sdk, signal=context.signal;
let product=null;
let selected={};
let seq=0;
let busy=false;
let currencyOff=()=>{};

function attrs(){ return Array.isArray(product?.attr)?product.attr:[]; }
function images(){
  const list=Array.isArray(product?.images)?product.images:[];
  return list.map((x)=> typeof x==='string'?x:(x?.url||x?.src||'')).filter(Boolean);
}
function valueLabel(v){ return typeof v==='string'?v:(v?.label||v?.name||v?.value||''); }

function currentSku(){ return findSku(product, selected); }

async function paintPrice(){
  const sku=currentSku();
  // 顶部价格与划线原价都按当前 SKU 单价 × 数量计算；数量变化时同步重算。
  const count=qty();
  const unit=Number(sku?.price ?? product?.minPrice);
  const price=Number.isFinite(unit)?unit*count:unit;
  setText(root.querySelector('[data-price]'), await moneyText(sdk, price, signal));
  const compare=root.querySelector('[data-compare]');
  const original=Number(sku?.originalPrice);
  if(compare){
    const show=Number.isFinite(original)&&original>Number(sku?.price ?? product?.minPrice);
    compare.hidden=!show;
    if(show) compare.textContent=await moneyText(sdk, original*count, signal);
  }
}

function paintGallery(focusUrl){
  const main=root.querySelector('[data-main]');
  const thumbs=root.querySelector('[data-thumbs]');
  const imgs=images();
  const skuImg=currentSku()?.image;
  const primary=withImageWidth(focusUrl || skuImg || imgs[0] || '', 1280);
  if(main){ if(primary){ main.src=primary; main.alt=product?.name||''; } else { main.removeAttribute('src'); } }
  if(!thumbs) return; thumbs.replaceChildren();
  imgs.forEach((url)=>{
    const b=document.createElement('button'); b.type='button';
    const img=document.createElement('img'); img.src=withImageWidth(url,192); img.alt='';
    b.append(img);
    b.addEventListener('click',()=>{ if(main){ main.src=withImageWidth(url,1280); } },{signal});
    thumbs.append(b);
  });
}

function paintVariants(){
  const box=root.querySelector('[data-variants]'); if(!box) return; box.replaceChildren();
  const groups=attrs();
  groups.forEach((group, gi)=>{
    const wrap=document.createElement('div'); wrap.className='ai-pd__group';
    const h=document.createElement('h3'); h.textContent=group.name||group.label||('Option '+(gi+1)); wrap.append(h);
    const opts=document.createElement('div'); opts.className='ai-pd__opts';
    const values=Array.isArray(group.values)?group.values:[];
    values.forEach((val, vi)=>{
      const b=document.createElement('button'); b.type='button'; b.textContent=valueLabel(val);
      const pressed=String(selected[gi])===String(vi);
      b.setAttribute('aria-pressed', pressed?'true':'false');
      b.addEventListener('click',()=>{ selected[gi]=vi; sync(); },{signal});
      opts.append(b);
    });
    wrap.append(opts); box.append(wrap);
    if(selected[gi]==null && values.length) selected[gi]=0;
  });
}

function qty(){
  const n=Number(root.querySelector('[data-qty]')?.value||1);
  if(!Number.isFinite(n)) return 1;
  const f=Math.floor(n);
  return f>=1?Math.min(999,f):1;
}

function syncStock(){
  const sku=currentSku();
  const stock=Number(sku?.stock);
  const stockEl=root.querySelector('[data-stock]');
  if(stockEl) stockEl.textContent=Number.isFinite(stock)?('Stock: '+stock):'';
  const disabled=!sku?.id || (Number.isFinite(stock)&&stock<=0) || qty()> (Number.isFinite(stock)?stock:Infinity);
  root.querySelector('[data-add]').disabled=disabled||busy;
  const buy=root.querySelector('[data-buy]');
  if(buy){ buy.hidden=!flags.enableBuyNow; buy.disabled=disabled||busy; }
  const floatAdd=root.querySelector('[data-float-add]');
  if(floatAdd) floatAdd.disabled=disabled||busy;
}

async function sync(){
  paintVariants();
  await paintPrice();
  paintGallery();
  syncStock();
}

async function load(){
  const my=++seq;
  setText(root.querySelector('[data-status]'),'');
  setText(root.querySelector('[data-name]'),'');
  const routeName=sdk.navigation?.segment?.('/products')||'';
  if(!routeName){ setText(root.querySelector('[data-status]'),'Product unavailable.'); return; }
  try{
    product=await sdk.product.detail({routeName},{signal});
    if(my!==seq) return;
    selected={};
    setText(root.querySelector('[data-name]'), product.name||'');
    await sync();
    if(flags.enableSummary && product.id && sdk.review?.summary){
      try{
        const s=await sdk.review.summary({productId:String(product.id)},{signal});
        if(my!==seq) return;
        const extra=root.querySelector('[data-extra]');
        if(extra){ extra.replaceChildren(); const p=document.createElement('p'); p.textContent='Rating '+(s?.average??'—')+' ('+(s?.total??'0')+')'; extra.append(p); }
      }catch{}
    }
    // 客户评价列表、查看全部评价与评价弹窗由独立客户评价组件承担，商品详情内不渲染。
    if(flags.enableInquiry){
      const extra=root.querySelector('[data-extra]');
      if(extra && !extra.querySelector('[data-ask]')){
        const btn=document.createElement('button'); btn.type='button'; btn.dataset.ask='1'; btn.textContent='Ask a question';
        btn.addEventListener('click', async ()=>{
          const content=window.prompt('Your question');
          if(!content||!sdk.guestMessage?.submit) return;
          try{ await sdk.guestMessage.submit({content, productId:String(product.id)},{signal}); setText(root.querySelector('[data-status]'),'Message sent'); }
          catch{ setText(root.querySelector('[data-status]'),'Send failed'); }
        },{signal});
        extra.append(btn);
      }
    }
  }catch{
    if(my!==seq) return;
    product=null;
    setText(root.querySelector('[data-status]'),'Failed to load product.');
  }
}

async function addToCart(){
  const sku=currentSku();
  if(!sku?.id||busy) return false;
  const stock=Number(sku.stock);
  const q=qty();
  if(Number.isFinite(stock) && (stock<=0 || q>stock)){ setText(root.querySelector('[data-status]'),'Invalid quantity'); return false; }
  busy=true; syncStock();
  try{
    await sdk.cart.add(String(sku.id), q);
    setText(root.querySelector('[data-status]'),'Added');
    if(flags.enableDrawer) sdk.cart.open?.();
    return true;
  }catch{
    setText(root.querySelector('[data-status]'),'Add failed');
    return false;
  }finally{ busy=false; syncStock(); }
}

root.querySelector('[data-add]')?.addEventListener('click',()=>{ addToCart(); },{signal});
root.querySelector('[data-float-add]')?.addEventListener('click',()=>{ addToCart(); },{signal});
root.querySelector('[data-buy]')?.addEventListener('click', async ()=>{
  const ok=await addToCart();
  if(ok && flags.enableBuyNow) sdk.navigation?.navigate?.('/checkout');
},{signal});
const onQtyChange=()=>{ paintPrice(); syncStock(); };
root.querySelector('[data-qty]')?.addEventListener('input',onQtyChange,{signal});
root.querySelector('[data-qty]')?.addEventListener('change',onQtyChange,{signal});

if(flags.floatBar){
  const floatEl=root.querySelector('[data-float]');
  const onScroll=()=>{ if(!floatEl) return; floatEl.classList.toggle('is-on', window.scrollY>320); };
  window.addEventListener('scroll', onScroll, {signal, passive:true});
  onScroll();
}

currencyOff=onCurrency(sdk,()=>sync());
context.onCleanup(()=>currencyOff());
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>load());
`;
}

export const batch2Detail = [
  {
    batch: 2,
    acceptanceRef: 'classic-product-detail',
    componentKey: 'ai-checklist-product-detail',
    componentName: 'AI-经典商品详情',
    description: '经典商品详情：SKU/库存/加购，可选立即购买与抽屉；保留详情三槽。',
    category: '页面组件',
    pageType: '商品详情页',
    functions: ['product-detail', 'product-variants', 'product-purchase'],
    loadingBox: LB.detail,
    propertyOrder: ['enableBuyNow', 'enableDrawer'],
    defaultParams: { enableBuyNow: true, enableDrawer: false },
    properties: {
      enableBuyNow: { type: 'boolean', title: '立即购买', default: true },
      enableDrawer: { type: 'boolean', title: '加购后开抽屉', default: false },
    },
    htmlCode: detailHtml,
    cssCode: detailCss,
    jsBody: `
const cfg=context.params||{};
const flags={enableBuyNow:!!cfg.enableBuyNow, enableDrawer:!!cfg.enableDrawer, enableSummary:false, enableInquiry:false, floatBar:false};
${detailJs()}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-product-detail-new-a',
    componentKey: 'ai-checklist-product-detail-new-a',
    componentName: 'AI-商品详情NewA',
    description: '商品详情 New A：图库+规格+浮动加购条，可选评分摘要；客户评价由独立评价组件承担。',
    category: '页面组件',
    pageType: '商品详情页',
    functions: ['product-detail', 'product-variants', 'product-purchase'],
    loadingBox: LB.detail,
    propertyOrder: ['enableSummary'],
    defaultParams: { enableSummary: true },
    properties: { enableSummary: { type: 'boolean', title: '显示评分摘要', default: true } },
    htmlCode: detailHtml,
    cssCode: detailCss,
    jsBody: `
const cfg=context.params||{};
const flags={enableBuyNow:false, enableDrawer:false, enableSummary:!!cfg.enableSummary, enableInquiry:false, floatBar:true};
${detailJs()}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-product-detail-new-b',
    componentKey: 'ai-checklist-product-detail-new-b',
    componentName: 'AI-商品详情NewB',
    description: '商品详情 New B：询问入口，购买契约同详情；客户评价由独立评价组件承担。',
    category: '页面组件',
    pageType: '商品详情页',
    functions: ['product-detail', 'product-variants', 'product-purchase'],
    loadingBox: LB.detail,
    propertyOrder: ['enableInquiry'],
    defaultParams: { enableInquiry: true },
    properties: { enableInquiry: { type: 'boolean', title: '显示询问', default: true } },
    htmlCode: detailHtml,
    cssCode: detailCss,
    jsBody: `
const cfg=context.params||{};
const flags={enableBuyNow:true, enableDrawer:false, enableSummary:false, enableInquiry:!!cfg.enableInquiry, floatBar:false};
${detailJs()}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-default-product-detail',
    componentKey: 'ai-checklist-default-product-detail',
    componentName: 'AI-默认商品详情',
    description: '默认商品详情：完整变体与购买，抽屉/立即购买可配，详情三槽。',
    category: '页面组件',
    pageType: '商品详情页',
    functions: ['product-detail', 'product-variants', 'product-purchase'],
    loadingBox: LB.detail,
    propertyOrder: ['enableBuyNow', 'enableDrawer'],
    defaultParams: { enableBuyNow: true, enableDrawer: true },
    properties: {
      enableBuyNow: { type: 'boolean', title: '立即购买', default: true },
      enableDrawer: { type: 'boolean', title: '加购后开抽屉', default: true },
    },
    htmlCode: detailHtml,
    cssCode: detailCss,
    jsBody: `
const cfg=context.params||{};
const flags={enableBuyNow:!!cfg.enableBuyNow, enableDrawer:!!cfg.enableDrawer, enableSummary:false, enableInquiry:false, floatBar:false};
${detailJs()}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-default-product-reviews',
    componentKey: 'ai-checklist-product-reviews',
    componentName: 'AI-默认商品评价',
    description: '客户评价组件（随商品详情同步制作）：有真实评价显示真实评价，空评价显示虚拟评价；电脑端 4 列 / 手机端 1 列各最多 4 条；View all reviews 支持弹窗（含关闭）或平铺（含收起）。',
    category: '店铺信任',
    functions: ['reviews'],
    loadingBox: LB.reviews,
    propertyOrder: ['reviewsDisplayMode', 'maxPreview', 'pageSize'],
    defaultParams: { reviewsDisplayMode: 'modal', maxPreview: 4, pageSize: 20 },
    properties: {
      reviewsDisplayMode: {
        type: 'string',
        title: '查看全部评价展示方式',
        default: 'modal',
        enum: ['modal', 'inline'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '弹窗展示', value: 'modal' },
            { label: '页面内平铺展示', value: 'inline' },
          ],
        },
      },
      maxPreview: { type: 'integer', title: '默认显示条数（最多）', default: 4, minimum: 1, maximum: 12 },
      pageSize: { type: 'integer', title: '查看全部时每页条数', default: 20, minimum: 1, maximum: 100 },
    },
    htmlCode: `<section class="ai-rv">
  <header class="ai-rv__head"><h2 data-title>Customer reviews</h2><p class="ai-rv__summary" data-summary></p></header>
  <div class="ai-rv__grid" data-list></div>
  <div class="ai-rv__more"><button type="button" class="ai-rv__btn" data-view-all aria-expanded="false">View all reviews</button><button type="button" class="ai-rv__btn ai-rv__btn--ghost" data-collapse hidden aria-expanded="false">Collapse reviews</button></div>
  <div class="ai-rv__inline" data-inline hidden></div>
  <div data-plugin-slot="product-reviews-after"></div>
  <p class="ai-rv__status" data-status role="status" aria-live="polite"></p>
  <div class="ai-rv__modal" data-modal hidden>
    <div class="ai-rv__backdrop" data-backdrop></div>
    <div class="ai-rv__dialog" role="dialog" aria-modal="true" aria-labelledby="ai-rv-title" tabindex="-1">
      <div class="ai-rv__dialog-head"><h3 id="ai-rv-title">All customer reviews</h3><button type="button" class="ai-rv__close" data-close aria-label="Close reviews"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="ai-rv__modal-body" data-modal-body></div>
    </div>
  </div>
</section>`,
    cssCode: `.ai-rv{padding:20px 16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:1200px;margin:0 auto}
.ai-rv__head{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 16px;margin-bottom:14px}
.ai-rv__head h2{margin:0;font-size:22px}
.ai-rv__summary{margin:0;font-size:13px;color:#64748b}
.ai-rv__grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.ai-rv__grid--inline{grid-template-columns:repeat(4,minmax(0,1fr));margin-top:14px}
.ai-rv__card{border:1px solid #e2e8f0;border-radius:12px;padding:14px;background:#fff;display:flex;flex-direction:column;gap:8px;min-width:0}
.ai-rv__stars{display:flex;gap:2px;color:#f59e0b}
.ai-rv__stars svg{width:16px;height:16px;display:block}
.ai-rv__name{font-weight:600;font-size:14px}
.ai-rv__verified{display:inline-block;margin-left:6px;font-size:11px;color:#166534;background:#dcfce7;border-radius:999px;padding:1px 6px}
.ai-rv__meta{font-size:12px;color:#64748b}
.ai-rv__text{margin:0;font-size:14px;line-height:1.5;overflow-wrap:anywhere}
.ai-rv__reply{margin:0;font-size:13px;color:#475569;border-left:2px solid #cbd5e1;padding-left:8px}
.ai-rv__imgs{display:flex;flex-wrap:wrap;gap:6px}
.ai-rv__imgs img{width:56px;height:56px;object-fit:cover;border-radius:8px;background:#f1f5f9}
.ai-rv__more{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.ai-rv__btn{padding:9px 14px;border:1px solid #0f172a;border-radius:8px;background:#0f172a;color:#fff;cursor:pointer;font:inherit;min-height:40px}
.ai-rv__btn--ghost{background:#fff;color:#0f172a}
.ai-rv__btn:disabled{opacity:.55;cursor:default}
.ai-rv__status{min-height:1.2em;margin:10px 0 0;font-size:13px;color:#64748b}
.ai-rv__modal[hidden]{display:none}
.ai-rv__modal{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:16px}
.ai-rv__backdrop{position:absolute;inset:0;background:rgba(15,23,42,.55)}
.ai-rv__dialog{position:relative;z-index:1;background:#fff;border-radius:14px;width:min(920px,100%);max-height:min(86vh,860px);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 24px 60px rgba(15,23,42,.3)}
.ai-rv__dialog-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid #e2e8f0}
.ai-rv__dialog-head h3{margin:0;font-size:18px}
.ai-rv__close{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border:1px solid #e2e8f0;border-radius:999px;background:#fff;color:#0f172a;cursor:pointer}
.ai-rv__modal-body{overflow:auto;padding:16px 18px;display:grid;gap:12px}
.ai-rv__modal-body .ai-rv__card{border-color:#eef2f7}
@media(width < 768px){.ai-rv__grid,.ai-rv__grid--inline{grid-template-columns:1fr}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const SAMPLE_REVIEWS=[
  { rating:5, customerName:'Emily R.', reviewTime:'2026-11-18', title:'Great quality', content:'Exactly as described and arrived faster than expected. Would buy again.', images:[], verified:false, replyContent:'' },
  { rating:4, customerName:'Michael T.', reviewTime:'2026-11-02', title:'Worth it', content:'Good value for the price. Packaging was neat and the item feels sturdy.', images:[], verified:false, replyContent:'' },
  { rating:5, customerName:'Sophie L.', reviewTime:'2026-10-21', title:'Love it', content:'Looks even better in person. Customer service was helpful with my questions.', images:[], verified:false, replyContent:'' },
  { rating:4, customerName:'Daniel K.', reviewTime:'2026-10-09', title:'Solid', content:'Does what I need. Shipping took a few extra days but tracking was accurate.', images:[], verified:false, replyContent:'' },
];
let productId='', reviews=[], isSample=false, summary=null, seq=0, busy=false, expanded=false, lastFocus=null, allLoaded=false;
const q=(s)=>root.querySelector(s);
function starSvg(fill){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24'); svg.setAttribute('aria-hidden','true'); svg.setAttribute('focusable','false');
  const d='M12 2.6l2.9 6.1 6.7.9-4.9 4.7 1.2 6.7L12 17.8 6.1 21l1.2-6.7L2.4 9.6l6.7-.9L12 2.6z';
  const path=document.createElementNS('http://www.w3.org/2000/svg','path'); path.setAttribute('d',d);
  if(fill==='full'){ path.setAttribute('fill','currentColor'); }
  else if(fill==='half'){ const g=document.createElementNS('http://www.w3.org/2000/svg','linearGradient'); g.setAttribute('id','ai-rv-half'); const a=document.createElementNS('http://www.w3.org/2000/svg','stop'); a.setAttribute('offset','50%'); a.setAttribute('stop-color','currentColor'); const b=document.createElementNS('http://www.w3.org/2000/svg','stop'); b.setAttribute('offset','50%'); b.setAttribute('stop-color','#cbd5e1'); g.append(a,b); svg.append(g); path.setAttribute('fill','url(#ai-rv-half)'); }
  else { path.setAttribute('fill','#cbd5e1'); }
  svg.append(path); return svg;
}
function stars(rating){
  const box=document.createElement('div'); box.className='ai-rv__stars'; box.setAttribute('aria-label',(Number(rating)||0)+' out of 5 stars');
  const r=Number(rating)||0;
  for(let i=1;i<=5;i+=1){ box.append(starSvg(r>=i?'full':(r>=i-0.5?'half':'empty'))); }
  return box;
}
function card(r, compact){
  const art=document.createElement('article'); art.className='ai-rv__card';
  art.append(stars(r.rating));
  const name=document.createElement('div'); name.className='ai-rv__name'; name.textContent=r.customerName||'Customer';
  if(r.verified===true){ const v=document.createElement('span'); v.className='ai-rv__verified'; v.textContent='Verified'; name.append(v); }
  art.append(name);
  const meta=document.createElement('div'); meta.className='ai-rv__meta'; meta.textContent=[r.skuName,r.reviewTime].filter(Boolean).join(' · '); if(meta.textContent) art.append(meta);
  if(r.title){ const t=document.createElement('strong'); t.textContent=r.title; art.append(t); }
  const p=document.createElement('p'); p.className='ai-rv__text'; p.textContent=r.content||''; art.append(p);
  const imgs=Array.isArray(r.images)?r.images:[]; const shown=compact?imgs.slice(0,3):imgs;
  if(shown.length){ const box=document.createElement('div'); box.className='ai-rv__imgs'; for(const img of shown){ const url=typeof img==='string'?img:(img?.url||''); if(!url) continue; const im=document.createElement('img'); im.src=withImageWidth(url,compact?128:640); im.alt=''; im.loading='lazy'; box.append(im); } if(box.childElementCount) art.append(box); }
  if(r.replyContent){ const rp=document.createElement('p'); rp.className='ai-rv__reply'; rp.textContent='Store reply: '+r.replyContent; art.append(rp); }
  return art;
}
function renderGrid(records, compact){
  const box=document.createElement('div'); box.className='ai-rv__grid'; for(const r of records) box.append(card(r, compact)); return box;
}
function paintSummary(){
  const total=isSample?reviews.length:(Number(summary?.total)||reviews.length);
  const avg=summary?.average!=null?summary.average:(reviews.length?reviews.reduce((s,r)=>s+(Number(r.rating)||0),0)/reviews.length:0);
  setText(q('[data-summary]'), reviews.length ? ('Average '+Number(avg).toFixed(1)+' · '+total+' reviews') : 'No reviews yet.');
}
function paintPreview(){
  const list=q('[data-list]'); if(!list) return; list.replaceChildren();
  const max=Math.min(4, Math.max(1, Number(context.params?.maxPreview)||4));
  const shown=reviews.slice(0,max);
  if(!shown.length) return;
  list.append(...shown.map((r)=>card(r,true)));
}
async function resolveProductId(){
  if(productId) return productId;
  const route=sdk.navigation?.segment?.('/products');
  if(!route) return '';
  const p=await sdk.product.detail({routeName:route},{signal});
  productId=String(p?.id||''); return productId;
}
async function loadAll(){
  const id=await resolveProductId(); if(!id) return [];
  const size=Math.max(1,Number(context.params?.pageSize)||20); const out=[]; let page=1; let total=Infinity;
  while(out.length<total && page<=50){
    const res=await sdk.review.page({productId:id,page,size},{signal});
    const recs=Array.isArray(res?.records)?res.records:[];
    total=Number(res?.total)||recs.length;
    out.push(...recs); if(recs.length<size) break; page+=1;
  }
  return out;
}
function openModal(){
  const modal=q('[data-modal]'); if(!modal||busy) return;
  lastFocus=document.activeElement; expanded=true; allLoaded=false;
  modal.hidden=false; document.body.style.overflow='hidden';
  q('[data-view-all]')?.setAttribute('aria-expanded','true');
  const body=q('[data-modal-body]'); body.replaceChildren();
  busy=true; q('[data-view-all]')?.setAttribute('disabled','true');
  const my=++seq;
  const finish=(rows)=>{
    if(my!==seq||signal.aborted) return;
    body.replaceChildren(...rows.map((r)=>card(r,false)));
    if(!rows.length){ const p=document.createElement('p'); p.textContent='No reviews yet.'; body.append(p); }
    setText(q('[data-status]'),''); allLoaded=true;
    q('[data-close]')?.focus();
  };
  if(isSample){ finish(SAMPLE_REVIEWS); busy=false; q('[data-view-all]')?.removeAttribute('disabled'); return; }
  setText(q('[data-status]'),'Loading reviews...');
  loadAll().then(finish).catch(()=>{ if(my!==seq) return; setText(q('[data-status]'),'Unable to load reviews. Please retry.'); })
  .finally(()=>{ busy=false; q('[data-view-all]')?.removeAttribute('disabled'); });
}
function closeModal(){
  const modal=q('[data-modal]'); if(!modal||modal.hidden) return;
  modal.hidden=true; document.body.style.overflow=''; expanded=false;
  q('[data-view-all]')?.setAttribute('aria-expanded','false');
  if(lastFocus&&typeof lastFocus.focus==='function') lastFocus.focus();
  setText(q('[data-status]'),'');
}
async function toggleInline(){
  if(busy) return; const box=q('[data-inline]'); const btn=q('[data-view-all]'); const col=q('[data-collapse]');
  if(expanded){ expanded=false; box.hidden=true; box.replaceChildren(); col.hidden=true; btn.hidden=false; btn.setAttribute('aria-expanded','false'); return; }
  expanded=true; busy=true; btn.setAttribute('disabled','true'); setText(q('[data-status]'),'Loading reviews...');
  const my=++seq;
  try{
    const rows=isSample?SAMPLE_REVIEWS:await loadAll();
    if(my!==seq||signal.aborted) return;
    box.replaceChildren(...rows.map((r)=>card(r,false)));
    box.hidden=false; col.hidden=false; col.setAttribute('aria-expanded','true'); btn.hidden=true;
    setText(q('[data-status]'),'');
  }catch{ if(my!==seq) return; setText(q('[data-status]'),'Unable to load reviews. Please retry.'); expanded=false; }
  finally{ busy=false; btn.removeAttribute('disabled'); }
}
async function load(){
  const my=++seq; setText(q('[data-status]'),''); productId='';
  try{
    const id=await resolveProductId(); if(my!==seq) return;
    if(!id){ setText(q('[data-status]'),'Product unavailable.'); return; }
    summary=await sdk.review.summary({productId:id},{signal}); if(my!==seq) return;
    const size=Math.max(1,Number(context.params?.pageSize)||20);
    const res=await sdk.review.page({productId:id,page:1,size},{signal}); if(my!==seq) return;
    const recs=Array.isArray(res?.records)?res.records:[];
    if(recs.length){ reviews=recs; isSample=false; }
    else { reviews=SAMPLE_REVIEWS; isSample=true; }
    paintSummary(); paintPreview();
    const viewBtn=q('[data-view-all]'); if(viewBtn) viewBtn.hidden=false;
  }catch{ if(my!==seq) return; setText(q('[data-status]'),'Failed to load reviews.'); const retry=q('[data-view-all]'); if(retry){ retry.hidden=false; retry.textContent='Retry'; } }
}
q('[data-view-all]')?.addEventListener('click',()=>{
  const mode=context.params?.reviewsDisplayMode==='inline'?'inline':'modal';
  if(mode==='inline') toggleInline(); else openModal();
},{signal});
q('[data-collapse]')?.addEventListener('click',()=>{ if(expanded) toggleInline(); },{signal});
q('[data-close]')?.addEventListener('click',closeModal,{signal});
q('[data-backdrop]')?.addEventListener('click',closeModal,{signal});
document.addEventListener('keydown',(e)=>{ if(e.key==='Escape'){ const modal=q('[data-modal]'); if(modal&&!modal.hidden){ closeModal(); } } },{signal});
context.onCleanup(()=>{ document.body.style.overflow=''; });
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>{ expanded=false; closeModal(); const inline=q('[data-inline]'); if(inline){ inline.hidden=true; inline.replaceChildren(); } const col=q('[data-collapse]'); if(col) col.hidden=true; load(); });
`,
  },
];
