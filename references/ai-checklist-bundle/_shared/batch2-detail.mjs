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
  const price=sku?.price ?? product?.minPrice;
  setText(root.querySelector('[data-price]'), await moneyText(sdk, price, signal));
  const compare=root.querySelector('[data-compare]');
  const original=sku?.originalPrice;
  if(compare){
    const show=Number(original)>Number(price);
    compare.hidden=!show;
    if(show) compare.textContent=await moneyText(sdk, original, signal);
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
    const key=attrKey(group, gi);
    const wrap=document.createElement('div'); wrap.className='ai-pd__group';
    const h=document.createElement('h3'); h.textContent=group.name||group.label||('Option '+(gi+1)); wrap.append(h);
    const opts=document.createElement('div'); opts.className='ai-pd__opts';
    const values=Array.isArray(group.values)?group.values:[];
    values.forEach((val, vi)=>{
      const vk=valueKey(val, vi);
      const b=document.createElement('button'); b.type='button'; b.textContent=valueLabel(val);
      const pressed=String(selected[key])===String(vk);
      b.setAttribute('aria-pressed', pressed?'true':'false');
      b.addEventListener('click',()=>{ selected[key]=vk; sync(); },{signal});
      opts.append(b);
    });
    wrap.append(opts); box.append(wrap);
    if(selected[key]==null && values.length) selected[key]=valueKey(values[0], 0);
  });
}

function qty(){
  const n=Number(root.querySelector('[data-qty]')?.value||1);
  return Number.isFinite(n)&&n>1?Math.floor(n):1;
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
    if(flags.enableReviews && product.id && sdk.review?.page){
      try{
        const page=await sdk.review.page({productId:String(product.id),page:1,size:3},{signal});
        if(my!==seq) return;
        const extra=root.querySelector('[data-extra]');
        if(extra){
          const box=document.createElement('div');
          for(const r of page?.records||[]){
            const art=document.createElement('article');
            art.textContent=(r.rating||'')+' · '+(r.title||r.content||'');
            box.append(art);
          }
          extra.append(box);
        }
      }catch{}
    }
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
root.querySelector('[data-qty]')?.addEventListener('change',()=>syncStock(),{signal});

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
const flags={enableBuyNow:!!cfg.enableBuyNow, enableDrawer:!!cfg.enableDrawer, enableSummary:false, enableReviews:false, enableInquiry:false, floatBar:false};
${detailJs()}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-product-detail-new-a',
    componentKey: 'ai-checklist-product-detail-new-a',
    componentName: 'AI-商品详情NewA',
    description: '商品详情 New A：图库+规格+浮动加购条，可选评分摘要。',
    category: '页面组件',
    pageType: '商品详情页',
    functions: ['product-detail', 'product-variants', 'product-purchase', 'reviews'],
    loadingBox: LB.detail,
    propertyOrder: ['enableSummary'],
    defaultParams: { enableSummary: true },
    properties: { enableSummary: { type: 'boolean', title: '显示评分摘要', default: true } },
    htmlCode: detailHtml,
    cssCode: detailCss,
    jsBody: `
const cfg=context.params||{};
const flags={enableBuyNow:false, enableDrawer:false, enableSummary:!!cfg.enableSummary, enableReviews:false, enableInquiry:false, floatBar:true};
${detailJs()}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-product-detail-new-b',
    componentKey: 'ai-checklist-product-detail-new-b',
    componentName: 'AI-商品详情NewB',
    description: '商品详情 New B：评价摘要列表与询问入口，购买契约同详情。',
    category: '页面组件',
    pageType: '商品详情页',
    functions: ['product-detail', 'product-variants', 'product-purchase', 'reviews'],
    loadingBox: LB.detail,
    propertyOrder: ['enableInquiry'],
    defaultParams: { enableInquiry: true },
    properties: { enableInquiry: { type: 'boolean', title: '显示询问', default: true } },
    htmlCode: detailHtml,
    cssCode: detailCss,
    jsBody: `
const cfg=context.params||{};
const flags={enableBuyNow:true, enableDrawer:false, enableSummary:false, enableReviews:true, enableInquiry:!!cfg.enableInquiry, floatBar:false};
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
const flags={enableBuyNow:!!cfg.enableBuyNow, enableDrawer:!!cfg.enableDrawer, enableSummary:false, enableReviews:false, enableInquiry:false, floatBar:false};
${detailJs()}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-default-product-reviews',
    componentKey: 'ai-checklist-product-reviews',
    componentName: 'AI-默认商品评价',
    description: '商品评价：summary + page；可选 product-reviews-after；可从路由解析商品。',
    category: '商品',
    functions: ['reviews'],
    loadingBox: LB.reviews,
    propertyOrder: ['pageSize'],
    defaultParams: { pageSize: 5 },
    properties: { pageSize: { type: 'number', title: '每页条数', default: 5 } },
    htmlCode: `<section class="ai-rv"><div data-summary></div><div data-list></div><div data-plugin-slot="product-reviews-after"></div><div class="ai-rv__pager"><button type="button" data-prev>Prev</button><span data-page></span><button type="button" data-next>Next</button><button type="button" data-retry hidden>Retry</button></div><p data-status></p></section>`,
    cssCode: `.ai-rv{padding:16px;font-family:system-ui,sans-serif}.ai-rv article{border-bottom:1px solid #e5e7eb;padding:10px 0}.ai-rv__pager{display:flex;gap:8px;align-items:center;margin-top:12px}.ai-rv img{width:64px;height:64px;object-fit:cover;border-radius:8px;margin-right:6px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let page=1,total=0,productId='',seq=0;
async function resolveProductId(){
  if(productId) return productId;
  const route=sdk.navigation?.segment?.('/products');
  if(!route) return '';
  const p=await sdk.product.detail({routeName:route},{signal});
  productId=String(p?.id||'');
  return productId;
}
async function load(){
  const my=++seq; const retry=root.querySelector('[data-retry]'); if(retry) retry.hidden=true;
  setText(root.querySelector('[data-status]'),'');
  try{
    const id=await resolveProductId();
    if(my!==seq) return;
    if(!id){ setText(root.querySelector('[data-status]'),'Product unavailable.'); return; }
    const size=Math.max(1,Number(context.params?.pageSize)||5);
    const summary=await sdk.review.summary({productId:id},{signal});
    if(my!==seq) return;
    setText(root.querySelector('[data-summary]'), 'Average '+(summary?.average??'—')+' · '+(summary?.total??'0')+' reviews');
    const res=await sdk.review.page({productId:id,page,size},{signal});
    if(my!==seq) return;
    total=Number(res?.total)||Number(summary?.total)||0;
    const list=root.querySelector('[data-list]'); list.replaceChildren();
    const records=res?.records||[];
    if(!records.length) setText(root.querySelector('[data-status]'),'No reviews yet.');
    for(const r of records){
      const art=document.createElement('article');
      const h=document.createElement('strong'); h.textContent=(r.rating||'')+' · '+(r.customerName||'Customer');
      const p=document.createElement('p'); p.textContent=r.content||r.title||'';
      art.append(h,p);
      for(const img of r.images||[]){
        const url=typeof img==='string'?img:(img?.url||'');
        if(!url) continue;
        const image=document.createElement('img'); image.src=withImageWidth(url,192); image.alt=''; art.append(image);
      }
      list.append(art);
    }
    setText(root.querySelector('[data-page]'), page+'');
    root.querySelector('[data-prev]').disabled=page<=1;
    root.querySelector('[data-next]').disabled=!(page*size<total);
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed.'); if(retry) retry.hidden=false; }
}
root.querySelector('[data-prev]')?.addEventListener('click',()=>{ if(page>1){ page-=1; load(); }},{signal});
root.querySelector('[data-next]')?.addEventListener('click',()=>{ const size=Math.max(1,Number(context.params?.pageSize)||5); if(page*size<total){ page+=1; load(); }},{signal});
root.querySelector('[data-retry]')?.addEventListener('click',()=>load(),{signal});
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>{ page=1; productId=''; load(); });
`,
  },
];
