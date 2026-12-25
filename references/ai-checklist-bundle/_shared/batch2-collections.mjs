/** 第 2 批续：选项卡、单商品、专辑列表/卡片/轨道/专辑商品页 */

const collectionMultiSelect = () => ({
  type: 'array',
  title: '专辑列表',
  'x-editor': { itemLabel: '专辑' },
  items: {
    type: 'object',
    properties: {
      collectionRouteName: {
        type: 'string',
        title: '专辑',
        default: '',
        'x-editor': { control: 'select', options: 'getCollectionRoutes' },
      },
    },
  },
});

const LB = {
  section: {
    desktop: { width: '100%', height: 420 },
    tablet: { width: '100%', height: 460 },
    mobile: { width: '100%', height: 520 },
  },
  page: {
    desktop: { width: '100%', height: 640 },
    tablet: { width: '100%', height: 700 },
    mobile: { width: '100%', height: 800 },
  },
};

export const batch2Collections = [
  {
    batch: 2,
    acceptanceRef: 'classic-product-tabs',
    componentKey: 'ai-checklist-product-tabs',
    componentName: 'AI-商品选项卡',
    description: '多页签商品组：切换时清除旧内容并废弃旧请求；整组 catalog-section-after。',
    category: '商品',
    functions: ['catalog-section'],
    loadingBox: LB.section,
    propertyOrder: ['tabs', 'pageSize'],
    defaultParams: {
      pageSize: 8,
      tabs: [
        { label: 'All', collectionRouteName: '' },
        { label: 'Featured', collectionRouteName: '' },
      ],
    },
    properties: {
      pageSize: { type: 'number', title: '每组数量', default: 8 },
      tabs: {
        type: 'array',
        title: '页签',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: '名称' },
            collectionRouteName: { type: 'string', title: '专辑', 'x-editor': { control: 'select', options: 'getCollectionRoutes' } },
          },
        },
      },
    },
    htmlCode: `<section class="ai-ptabs"><div class="ai-ptabs__tabs" data-tabs role="tablist"></div><div class="ai-ptabs__panel" data-panel></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `.ai-ptabs{padding:12px;font-family:system-ui,sans-serif}.ai-ptabs__tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.ai-ptabs__tabs button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:6px 12px;cursor:pointer}.ai-ptabs__tabs button[aria-selected="true"]{background:#0f172a;color:#fff}.ai-ptabs__panel{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}.ai-ptabs a{text-decoration:none;color:#111;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden}.ai-ptabs img{width:100%;aspect-ratio:1;object-fit:cover;display:block}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let active=0, seq=0;
function tabs(){ return Array.isArray(context.params?.tabs)?context.params.tabs:[]; }
function paintTabButtons(){
  const box=root.querySelector('[data-tabs]'); if(!box) return; box.replaceChildren();
  tabs().forEach((tab,i)=>{
    const b=document.createElement('button'); b.type='button'; b.textContent=tab.label||('Tab '+(i+1));
    b.setAttribute('role','tab'); b.setAttribute('aria-selected', i===active?'true':'false');
    b.addEventListener('click',()=>{ active=i; paintTabButtons(); load(); },{signal});
    b.addEventListener('keydown',(e)=>{ if(e.key==='ArrowRight'){ active=Math.min(tabs().length-1,active+1); paintTabButtons(); load(); } if(e.key==='ArrowLeft'){ active=Math.max(0,active-1); paintTabButtons(); load(); } },{signal});
    box.append(b);
  });
}
async function load(){
  const my=++seq; const panel=root.querySelector('[data-panel]'); if(!panel) return;
  [...panel.childNodes].forEach(n=>{ if(n.nodeType===1&&n.hasAttribute?.('data-plugin-slot')) return; n.remove(); });
  setText(root.querySelector('[data-status]'),'');
  const tab=tabs()[active]||{};
  const size=Math.max(1,Number(context.params?.pageSize)||8);
  const route=String(tab.collectionRouteName||'').trim();
  try{
    let records=[];
    if(route){ const d=await sdk.collection.detail({routeName:route,page:1,size},{signal}); if(my!==seq)return; records=d?.products?.records||[]; }
    else { const r=await sdk.product.page({page:1,size},{signal}); if(my!==seq)return; records=r?.records||[]; }
    if(!records.length){ setText(root.querySelector('[data-status]'),'No products.'); return; }
    for(const p of records){
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(productImage(p),480); if(src) img.src=src; img.alt=p.name||'';
      const cap=document.createElement('div'); cap.style.padding='8px'; cap.textContent=p.name||'';
      const price=document.createElement('div'); price.textContent=await moneyText(sdk,p.minPrice,signal); cap.append(price);
      a.append(img,cap); panel.append(a); bindAnyLink(sdk,a,p.routeName?('/products/'+p.routeName):'',signal);
    }
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed.'); }
}
paintTabButtons();
const off=onCurrency(sdk,()=>load()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>{ active=0; paintTabButtons(); load(); });
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-single-product',
    componentKey: 'ai-checklist-single-product',
    componentName: 'AI-单个商品',
    description: '配置型单商品区块：价格、可选加购；非详情主体时免详情槽。',
    category: '商品',
    functions: ['catalog-section', 'product-purchase'],
    loadingBox: LB.section,
    propertyOrder: ['productRouteName', 'enablePurchase'],
    defaultParams: { productRouteName: '', enablePurchase: true },
    properties: {
      productRouteName: { type: 'string', title: '商品路径标识', default: '' },
      enablePurchase: { type: 'boolean', title: '允许加购', default: true },
    },
    htmlCode: `<section class="ai-sp"><div data-media></div><div class="ai-sp__copy"><h2 data-name></h2><div data-price></div><button type="button" data-add hidden>Add to cart</button><p data-status></p></div></section>`,
    cssCode: `.ai-sp{display:grid;grid-template-columns:1fr 1fr;gap:16px;padding:16px;font-family:system-ui,sans-serif}@media(max-width:767.98px){.ai-sp{grid-template-columns:1fr}}.ai-sp img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;background:#f1f5f9}.ai-sp button{margin-top:12px;padding:10px 14px;border:0;border-radius:8px;background:#0f172a;color:#fff;cursor:pointer}.ai-sp button:disabled{opacity:.5}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let product=null, busy=false, seq=0;
async function load(){
  const my=++seq; const route=String(context.params?.productRouteName||'').trim();
  setText(root.querySelector('[data-status]'),''); setText(root.querySelector('[data-name]'),''); setText(root.querySelector('[data-price]'),'');
  root.querySelector('[data-media]')?.replaceChildren();
  const add=root.querySelector('[data-add]'); if(add) add.hidden=!context.params?.enablePurchase;
  if(!route){ setText(root.querySelector('[data-status]'),'Select a product.'); return; }
  try{
    product=await sdk.product.detail({routeName:route},{signal});
    if(my!==seq) return;
    setText(root.querySelector('[data-name]'), product.name||'');
    const media=root.querySelector('[data-media]');
    const img=document.createElement('img'); const src=withImageWidth(productImage(product),960); if(src) img.src=src; img.alt=product.name||''; media?.append(img);
    const sku=findSku(product,{});
    setText(root.querySelector('[data-price]'), await moneyText(sdk, sku?.price ?? product.minPrice, signal));
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed to load product.'); product=null; }
}
root.querySelector('[data-add]')?.addEventListener('click', async ()=>{
  if(busy||!product||!context.params?.enablePurchase) return;
  const sku=findSku(product,{}); if(!sku?.id){ setText(root.querySelector('[data-status]'),'Unavailable'); return; }
  if((Number(sku.stock)||0)<=0){ setText(root.querySelector('[data-status]'),'Sold out'); return; }
  busy=true; root.querySelector('[data-add]').disabled=true;
  try{ await sdk.cart.add(String(sku.id),1); setText(root.querySelector('[data-status]'),'Added'); }
  catch{ setText(root.querySelector('[data-status]'),'Add failed'); }
  finally{ busy=false; root.querySelector('[data-add]').disabled=false; }
},{signal});
const off=onCurrency(sdk,()=>load()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(load);
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-collection-card-list',
    componentKey: 'ai-checklist-collection-card-list',
    componentName: 'AI-专辑卡片',
    description: '专辑卡片列表：可增减多个专辑（按顺序展示），空数组回退全店专辑；整组 catalog-section-after。',
    category: '专辑',
    functions: ['catalog-section'],
    loadingBox: LB.section,
    propertyOrder: ['collections', 'limit'],
    defaultParams: { collections: [{ collectionRouteName: '' }], limit: 12 },
    properties: {
      collections: collectionMultiSelect(),
      limit: { type: 'number', title: '最多显示', default: 12 },
    },
    htmlCode: `<section class="ai-ccards"><div class="ai-ccards__grid" data-grid></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `.ai-ccards{padding:12px;font-family:system-ui,sans-serif}.ai-ccards__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px}.ai-ccards a{display:block;text-decoration:none;color:#111;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden}.ai-ccards img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#f8fafc}.ai-ccards .body{padding:8px;font-size:13px}.ai-ccards .sub{color:#64748b;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let seq=0;
function pickedRoutes(){
  const raw=Array.isArray(context.params?.collections)?context.params.collections:[];
  const seen=new Set(); const out=[];
  raw.forEach((item)=>{
    const route=String(typeof item==='string'?item:(item?.collectionRouteName||'')).trim();
    if(route&&!seen.has(route)){ seen.add(route); out.push(route); }
  });
  return out;
}
async function load(){
  const my=++seq; const grid=root.querySelector('[data-grid]'); if(!grid) return; grid.replaceChildren(); setText(root.querySelector('[data-status]'),'');
  try{
    const list=await sdk.collection.list({}, {signal});
    if(my!==seq) return;
    const all=Array.isArray(list)?list:[];
    const routes=pickedRoutes();
    const chosen=routes.map((r)=>all.find((c)=>String(c?.routeName||'')===r)).filter(Boolean);
    const limit=Math.max(1,Number(context.params?.limit)||12);
    const rows=(routes.length?chosen:all).slice(0,limit);
    if(!rows.length){ setText(root.querySelector('[data-status]'),'No collections.'); return; }
    for(const c of rows){
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(c.coverImage||'',640); if(src) img.src=src; img.alt=c.name||'';
      const body=document.createElement('div'); body.className='body';
      const name=document.createElement('div'); name.textContent=c.name||''; body.append(name);
      if(c.subtitle){ const sub=document.createElement('div'); sub.className='sub'; sub.textContent=c.subtitle; body.append(sub); }
      a.append(img,body); grid.append(a);
      bindAnyLink(sdk,a,c.routeName?('/collections/'+c.routeName):'',signal);
    }
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed.'); }
}
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(load);
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-collection-list-page',
    componentKey: 'ai-checklist-collection-list-page',
    componentName: 'AI-专辑列表页',
    description: '专辑列表页主体：空态/失败/重试，catalog-results-after。',
    category: '页面组件',
    pageType: '专辑列表页',
    functions: ['catalog-list'],
    loadingBox: LB.page,
    propertyOrder: [],
    defaultParams: {},
    properties: {},
    htmlCode: `<section class="ai-clp"><div data-status></div><div class="ai-clp__grid" data-grid></div><div data-plugin-slot="catalog-results-after"></div><button type="button" data-retry hidden>Retry</button></section>`,
    cssCode: `.ai-clp{padding:16px;font-family:system-ui,sans-serif}.ai-clp__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:14px}.ai-clp a{text-decoration:none;color:#0f172a;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;display:block}.ai-clp img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#f8fafc}.ai-clp .body{padding:10px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
async function load(){
  const grid=root.querySelector('[data-grid]'); const retry=root.querySelector('[data-retry]');
  if(retry) retry.hidden=true; setText(root.querySelector('[data-status]'),'');
  if(grid) grid.replaceChildren();
  try{
    const list=await sdk.collection.list({}, {signal});
    if(!list?.length){ setText(root.querySelector('[data-status]'),'No collections.'); return; }
    for(const c of list){
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(c.coverImage||'',640); if(src) img.src=src; img.alt=c.name||'';
      const body=document.createElement('div'); body.className='body'; body.textContent=c.name||'';
      a.append(img,body); grid.append(a); bindAnyLink(sdk,a,c.routeName?('/collections/'+c.routeName):'',signal);
    }
  }catch{ setText(root.querySelector('[data-status]'),'Failed.'); if(retry) retry.hidden=false; }
}
root.querySelector('[data-retry]')?.addEventListener('click',()=>load(),{signal});
await load();
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-default-collections',
    componentKey: 'ai-checklist-collections',
    componentName: 'AI-默认专辑模块',
    description: '默认专辑模块区块：可增减多个专辑（按顺序展示），空数组回退全店专辑；整组 catalog-section-after。',
    category: '专辑',
    functions: ['catalog-section'],
    loadingBox: LB.section,
    propertyOrder: ['title', 'collections', 'limit'],
    defaultParams: { title: 'Collections', collections: [{ collectionRouteName: '' }], limit: 8 },
    properties: {
      title: { type: 'string', title: '标题', default: 'Collections' },
      collections: collectionMultiSelect(),
      limit: { type: 'number', title: '数量', default: 8 },
    },
    htmlCode: `<section class="ai-col"><h2 data-title></h2><div class="ai-col__grid" data-grid></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `.ai-col{padding:16px;font-family:system-ui,sans-serif}.ai-col h2{margin:0 0 12px;font-size:22px}.ai-col__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}.ai-col a{display:block;text-decoration:none;color:#111}.ai-col img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#f1f5f9}.ai-col .sub{color:#64748b;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let seq=0;
function pickedRoutes(){
  const raw=Array.isArray(context.params?.collections)?context.params.collections:[];
  const seen=new Set(); const out=[];
  raw.forEach((item)=>{
    const route=String(typeof item==='string'?item:(item?.collectionRouteName||'')).trim();
    if(route&&!seen.has(route)){ seen.add(route); out.push(route); }
  });
  return out;
}
async function load(){
  const my=++seq;
  setText(root.querySelector('[data-title]'), context.params?.title||'');
  const grid=root.querySelector('[data-grid]'); if(!grid) return; grid.replaceChildren(); setText(root.querySelector('[data-status]'),'');
  try{
    const list=await sdk.collection.list({}, {signal});
    if(my!==seq) return;
    const all=Array.isArray(list)?list:[];
    const routes=pickedRoutes();
    const chosen=routes.map((r)=>all.find((c)=>String(c?.routeName||'')===r)).filter(Boolean);
    const limit=Math.max(1,Number(context.params?.limit)||8);
    const rows=(routes.length?chosen:all).slice(0,limit);
    if(!rows.length){ setText(root.querySelector('[data-status]'),'No collections.'); return; }
    for(const c of rows){
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(c.coverImage||'',640); if(src) img.src=src; img.alt=c.name||'';
      const t=document.createElement('div'); t.textContent=c.name||''; a.append(img,t);
      if(c.subtitle){ const sub=document.createElement('div'); sub.className='sub'; sub.textContent=c.subtitle; a.append(sub); }
      grid.append(a); bindAnyLink(sdk,a,c.routeName?('/collections/'+c.routeName):'',signal);
    }
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed.'); }
}
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(load);
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-collection-orbit',
    componentKey: 'ai-checklist-collection-orbit',
    componentName: 'AI-3D专辑轮播',
    description: '专辑商品层叠轮播（简化 3D 感）：触屏/键盘浏览，价格与 catalog-section-after。',
    category: '专辑',
    functions: ['catalog-section'],
    loadingBox: LB.section,
    propertyOrder: ['collectionRouteName', 'pageSize'],
    defaultParams: { collectionRouteName: '', pageSize: 8 },
    properties: {
      collectionRouteName: { type: 'string', title: '专辑', default: '', 'x-editor': { control: 'select', options: 'getCollectionRoutes' } },
      pageSize: { type: 'number', title: '数量', default: 8 },
    },
    htmlCode: `<section class="ai-orbit"><div class="ai-orbit__stage" data-stage tabindex="0"></div><button type="button" data-prev>‹</button><button type="button" data-next>›</button><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `.ai-orbit{position:relative;padding:24px 48px;font-family:system-ui,sans-serif}.ai-orbit__stage{display:flex;align-items:center;justify-content:center;min-height:280px;perspective:800px}.ai-orbit__card{position:absolute;width:min(220px,60%);transition:transform .35s ease,opacity .35s ease;border-radius:14px;overflow:hidden;background:#fff;border:1px solid #e5e7eb;text-decoration:none;color:#111}.ai-orbit__card img{width:100%;aspect-ratio:1;object-fit:cover;display:block}.ai-orbit__card .body{padding:8px;font-size:13px}.ai-orbit button{position:absolute;top:50%;transform:translateY(-50%);border:0;width:36px;height:36px;border-radius:50%;background:#0f172acc;color:#fff}.ai-orbit [data-prev]{left:8px}.ai-orbit [data-next]{right:8px}@media(prefers-reduced-motion:reduce){.ai-orbit__card{transition:none}}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let records=[], idx=0, seq=0;
async function load(){
  const my=++seq; const route=String(context.params?.collectionRouteName||'').trim();
  setText(root.querySelector('[data-status]'),''); records=[]; idx=0;
  if(!route){ setText(root.querySelector('[data-status]'),'Set collection routeName.'); root.querySelector('[data-stage]')?.replaceChildren(); return; }
  try{
    const d=await sdk.collection.detail({routeName:route,page:1,size:Math.max(1,Number(context.params?.pageSize)||8)},{signal});
    if(my!==seq) return; records=d?.products?.records||[]; await paint();
    if(!records.length) setText(root.querySelector('[data-status]'),'No products.');
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed.'); }
}
async function paint(){
  const stage=root.querySelector('[data-stage]'); if(!stage) return; stage.replaceChildren();
  if(!records.length) return;
  for(let off=-1; off<=1; off+=1){
    const p=records[(idx+off+records.length)%records.length];
    const a=document.createElement('a'); a.className='ai-orbit__card';
    const img=document.createElement('img'); const src=withImageWidth(productImage(p),640); if(src) img.src=src; img.alt=p.name||'';
    const body=document.createElement('div'); body.className='body'; body.textContent=p.name||'';
    const price=document.createElement('div'); price.textContent=await moneyText(sdk,p.minPrice,signal); body.append(price);
    a.append(img,body); stage.append(a); bindAnyLink(sdk,a,p.routeName?('/products/'+p.routeName):'',signal);
    const scale=off===0?1:0.82; const x=off*120; const z=off===0?40:0; const op=off===0?1:0.55;
    a.style.transform='translateX('+x+'px) translateZ('+z+'px) scale('+scale+')'; a.style.opacity=String(op); a.style.zIndex=String(10-Math.abs(off));
  }
}
root.querySelector('[data-prev]')?.addEventListener('click',()=>{ if(!records.length)return; idx=(idx-1+records.length)%records.length; paint(); },{signal});
root.querySelector('[data-next]')?.addEventListener('click',()=>{ if(!records.length)return; idx=(idx+1)%records.length; paint(); },{signal});
root.querySelector('[data-stage]')?.addEventListener('keydown',(e)=>{ if(e.key==='ArrowLeft') root.querySelector('[data-prev]')?.click(); if(e.key==='ArrowRight') root.querySelector('[data-next]')?.click(); },{signal});
let startX=0;
root.querySelector('[data-stage]')?.addEventListener('touchstart',(e)=>{ startX=e.touches[0]?.clientX||0; },{signal,passive:true});
root.querySelector('[data-stage]')?.addEventListener('touchend',(e)=>{ const x=e.changedTouches[0]?.clientX||0; if(x-startX>40) root.querySelector('[data-prev]')?.click(); if(startX-x>40) root.querySelector('[data-next]')?.click(); },{signal,passive:true});
const off=onCurrency(sdk,()=>paint()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(load);
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-collection-products-press',
    componentKey: 'ai-checklist-collection-products-press',
    componentName: 'AI-专辑商品页',
    description: '专辑详情商品列表：路由 segment、分页、按压反馈、catalog-results-after。',
    category: '页面组件',
    pageType: '专辑详情页',
    functions: ['catalog-list'],
    loadingBox: LB.page,
    propertyOrder: ['pageSize'],
    defaultParams: { pageSize: 12 },
    properties: { pageSize: { type: 'number', title: '每页条数', default: 12 } },
    htmlCode: `<section class="ai-cpp"><header><h1 data-title></h1><p data-desc></p></header><div data-status></div><div class="ai-cpp__grid" data-grid></div><div data-plugin-slot="catalog-results-after"></div><div class="ai-cpp__pager"><button type="button" data-prev>Prev</button><span data-page></span><button type="button" data-next>Next</button><button type="button" data-retry hidden>Retry</button></div></section>`,
    cssCode: `.ai-cpp{padding:16px;font-family:system-ui,sans-serif}.ai-cpp h1{margin:0 0 6px;font-size:28px}.ai-cpp__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:12px}.ai-cpp a{display:block;text-decoration:none;color:#111;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;transition:transform .15s ease}.ai-cpp a:active{transform:scale(.97)}.ai-cpp img{width:100%;aspect-ratio:1;object-fit:cover;display:block}.ai-cpp .body{padding:8px;font-size:13px}.ai-cpp__pager{display:flex;gap:8px;align-items:center;margin-top:12px}@media(prefers-reduced-motion:reduce){.ai-cpp a{transition:none}}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let page=1,total=0,seq=0,routeName='';
async function load(){
  const my=++seq; routeName=sdk.navigation?.segment?.('/collections') || '';
  const retry=root.querySelector('[data-retry]'); if(retry) retry.hidden=true;
  setText(root.querySelector('[data-status]'),'');
  if(!routeName){ setText(root.querySelector('[data-status]'),'Collection not found.'); return; }
  const size=Math.max(1,Number(context.params?.pageSize)||12);
  try{
    const d=await sdk.collection.detail({routeName,page,size},{signal});
    if(my!==seq) return;
    setText(root.querySelector('[data-title]'), d?.name||'');
    setText(root.querySelector('[data-desc]'), d?.description||'');
    total=Number(d?.products?.total)||0;
    const grid=root.querySelector('[data-grid]'); grid.replaceChildren();
    const records=d?.products?.records||[];
    if(!records.length) setText(root.querySelector('[data-status]'),'No products in this collection.');
    for(const p of records){
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(productImage(p),480); if(src) img.src=src; img.alt=p.name||'';
      const body=document.createElement('div'); body.className='body'; body.textContent=p.name||'';
      const price=document.createElement('div'); price.textContent=await moneyText(sdk,p.minPrice,signal); body.append(price);
      a.append(img,body); grid.append(a); bindAnyLink(sdk,a,p.routeName?('/products/'+p.routeName):'',signal);
    }
    setText(root.querySelector('[data-page]'), page+'');
    root.querySelector('[data-prev]').disabled=page<=1;
    root.querySelector('[data-next]').disabled=!(page*size<total);
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed.'); if(retry) retry.hidden=false; }
}
root.querySelector('[data-prev]')?.addEventListener('click',()=>{ if(page>1){ page-=1; load(); }},{signal});
root.querySelector('[data-next]')?.addEventListener('click',()=>{ const size=Math.max(1,Number(context.params?.pageSize)||12); if(page*size<total){ page+=1; load(); }},{signal});
root.querySelector('[data-retry]')?.addEventListener('click',()=>load(),{signal});
const off=onCurrency(sdk,()=>load()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>{ page=1; load(); });
`,
  },
];
