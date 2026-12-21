/** 第 2 批续：选项卡、单商品、专辑列表/卡片/轨道/专辑商品页 */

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
            collectionRouteName: { type: 'string', title: '专辑路径标识', description: '专辑编辑页里的英文标识（routeName）。' },
          },
        },
      },
    },
    htmlCode: `<section class="ai-ptabs"><div class="ai-ptabs__tabs" data-tabs role="tablist"></div><div class="ai-ptabs__panel" data-panel></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `
.ai-ptabs{padding:12px;font-family:system-ui,sans-serif}
.ai-ptabs__tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}
.ai-ptabs__tabs button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:6px 12px;cursor:pointer;transition:background-color .16s ease,color .16s ease,border-color .16s ease}
.ai-ptabs__tabs button[aria-selected="true"]{background:#0f172a;color:#fff}
.ai-ptabs__panel{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}
.ai-ptabs a{display:block;min-width:0;text-decoration:none;color:#111;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;transition:transform .18s ease,box-shadow .18s ease}
.ai-ptabs a:active{transform:scale(.98)}
@media(hover:hover){.ai-ptabs a:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,.08)}}
.ai-ptabs img{width:100%;aspect-ratio:1;object-fit:cover;display:block}
@media (width < 768px){.ai-ptabs{padding:10px}.ai-ptabs__panel{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}}
@media (prefers-reduced-motion:reduce){.ai-ptabs a,.ai-ptabs__tabs button{transition:none}.ai-ptabs a:hover,.ai-ptabs a:active{transform:none}}
`,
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
      productRouteName: { type: 'string', title: '商品路径标识', description: '商品编辑页里的英文标识（routeName）。', default: '' },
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
    description: '专辑卡片列表：routeName 进详情，缺图回退，整组 catalog-section-after；标题、列数、图片比例、间距圆角、副标题与简介开关、淡入动画均可配置，接口返回 subtitle 时展示专辑副标题（空值不渲染）。',
    category: '专辑',
    functions: ['catalog-section'],
    loadingBox: LB.section,
    propertyOrder: ['heading', 'limit', 'columns', 'imageRatio', 'cardGap', 'cardRadius', 'showSubtitle', 'showDescription', 'enableFadeIn'],
    defaultParams: {
      heading: 'Collections',
      limit: 12,
      columns: '3',
      imageRatio: '4/3',
      cardGap: 12,
      cardRadius: 10,
      showSubtitle: true,
      showDescription: false,
      enableFadeIn: true,
    },
    properties: {
      heading: { type: 'string', title: '区块标题（留空不显示）', default: 'Collections' },
      limit: { type: 'number', title: '最多显示', default: 12 },
      columns: {
        type: 'string',
        title: '电脑端每行列数',
        default: '3',
        enum: ['2', '3', '4'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '2 列', value: '2' },
            { label: '3 列（默认）', value: '3' },
            { label: '4 列', value: '4' },
          ],
        },
      },
      imageRatio: {
        type: 'string',
        title: '封面比例',
        default: '4/3',
        enum: ['4/3', '1/1', '3/4'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '4:3（默认）', value: '4/3' },
            { label: '1:1', value: '1/1' },
            { label: '3:4 竖图', value: '3/4' },
          ],
        },
      },
      cardGap: { type: 'integer', title: '卡片间距', default: 12, minimum: 4, maximum: 32, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      cardRadius: { type: 'integer', title: '卡片圆角', default: 10, minimum: 0, maximum: 32, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      showSubtitle: { type: 'boolean', title: '显示专辑副标题', default: true },
      showDescription: { type: 'boolean', title: '显示专辑简介', default: false },
      enableFadeIn: { type: 'boolean', title: '卡片淡入动画', default: true },
    },
    htmlCode: `<section class="ai-ccards"><h2 class="ai-ccards__heading" data-heading></h2><div class="ai-ccards__grid" data-grid></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `
.ai-ccards{padding:12px;font-family:system-ui,sans-serif}
.ai-ccards__heading{margin:0 0 10px;font-size:18px;font-family:system-ui,sans-serif;color:#0f172a;overflow-wrap:anywhere}
.ai-ccards__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--cc-gap,12px)}
.ai-ccards__grid[data-cols="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}
.ai-ccards__grid[data-cols="3"]{grid-template-columns:repeat(3,minmax(0,1fr))}
.ai-ccards__grid[data-cols="4"]{grid-template-columns:repeat(4,minmax(0,1fr))}
.ai-ccards a{display:block;min-width:0;text-decoration:none;color:#111;border:1px solid #e5e7eb;border-radius:var(--cc-radius,10px);overflow:hidden;transition:transform .18s ease,box-shadow .18s ease}
.ai-ccards a:active{transform:scale(.98)}
@media(hover:hover){.ai-ccards a:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,.08)}}
.ai-ccards img{width:100%;aspect-ratio:var(--cc-ratio,4/3);object-fit:cover;display:block;background:#f8fafc;transition:transform .24s ease}
.ai-ccards .desc{margin-top:2px;font-size:12px;color:#475569;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
@media(hover:hover){.ai-ccards a:hover img{transform:scale(1.03)}}
.ai-ccards .body{padding:8px;font-size:13px}
.ai-ccards .name{overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ai-ccards .sub{margin-top:2px;font-size:12px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (width < 1024px){.ai-ccards__grid,.ai-ccards__grid[data-cols="4"]{grid-template-columns:repeat(3,minmax(0,1fr))}.ai-ccards__grid[data-cols="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (width < 768px){.ai-ccards{padding:10px}.ai-ccards__grid,.ai-ccards__grid[data-cols="2"],.ai-ccards__grid[data-cols="4"]{grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--cc-gap,12px) * .75)}.ai-ccards .body{font-size:12px}}
@keyframes ai-cc-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.ai-ccards__grid[data-fade="on"] a{animation:ai-cc-in .26s ease both}
@media (prefers-reduced-motion:reduce){.ai-ccards a,.ai-ccards img{transition:none}.ai-ccards a:hover,.ai-ccards a:active{transform:none}.ai-ccards a:hover img{transform:none}.ai-ccards__grid[data-fade="on"] a{animation:none}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let seq=0;
function syncStyle(){
  const p=context.params||{};
  const gap=Number(p.cardGap);
  root.style.setProperty('--cc-gap',(Number.isFinite(gap)?Math.max(4,Math.min(32,gap)):12)+'px');
  const radius=Number(p.cardRadius);
  root.style.setProperty('--cc-radius',(Number.isFinite(radius)?Math.max(0,Math.min(32,radius)):10)+'px');
  root.style.setProperty('--cc-ratio',['4/3','1/1','3/4'].includes(p.imageRatio)?p.imageRatio:'4/3');
  const grid=root.querySelector('[data-grid]');
  if(grid){
    const raw=String(p.columns||'3');
    grid.setAttribute('data-cols',['2','3','4'].includes(raw)?raw:'3');
    grid.setAttribute('data-fade',p.enableFadeIn===false?'off':'on');
  }
  const heading=root.querySelector('[data-heading]');
  if(heading){ const text=String(p.heading??'Collections').trim(); heading.textContent=text; heading.hidden=!text; }
}
async function load(){
  const my=++seq; const grid=root.querySelector('[data-grid]'); if(!grid) return; grid.replaceChildren(); setText(root.querySelector('[data-status]'),'');
  syncStyle();
  try{
    const list=await sdk.collection.list({}, {signal});
    if(my!==seq) return;
    const limit=Math.max(1,Number(context.params?.limit)||12);
    const rows=(list||[]).slice(0,limit);
    if(!rows.length){ setText(root.querySelector('[data-status]'),'No collections.'); return; }
    for(const c of rows){
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(c.coverImage||'',640); if(src) img.src=src; img.alt=c.name||'';
      const body=document.createElement('div'); body.className='body';
      const name=document.createElement('div'); name.className='name'; name.textContent=c.name||'';
      body.append(name);
      if(c.subtitle && context.params?.showSubtitle!==false){ const sub=document.createElement('div'); sub.className='sub'; sub.textContent=c.subtitle; body.append(sub); }
      if(c.description && context.params?.showDescription===true){ const desc=document.createElement('div'); desc.className='desc'; desc.textContent=c.description; body.append(desc); }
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
    description: '专辑列表页主体：空态/失败/重试，catalog-results-after；接口返回 subtitle 时展示专辑副标题（空值不渲染）；列数 2/3/4 可选（桌面默认 3 列，平板最多 3 列，手机 2 列）。',
    category: '页面组件',
    pageType: '专辑列表页',
    functions: ['catalog-list'],
    loadingBox: LB.page,
    propertyOrder: ['columns'],
    defaultParams: { columns: '3' },
    properties: {
      columns: {
        type: 'string',
        title: '电脑端每行列数',
        default: '3',
        enum: ['2', '3', '4'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '2 列', value: '2' },
            { label: '3 列（默认）', value: '3' },
            { label: '4 列', value: '4' },
          ],
        },
      },
    },
    htmlCode: `<section class="ai-clp"><div data-status></div><div class="ai-clp__grid" data-grid></div><div data-plugin-slot="catalog-results-after"></div><button type="button" data-retry hidden>Retry</button></section>`,
    cssCode: `
.ai-clp{padding:16px;font-family:system-ui,sans-serif}
.ai-clp__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.ai-clp__grid[data-cols="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}
.ai-clp__grid[data-cols="3"]{grid-template-columns:repeat(3,minmax(0,1fr))}
.ai-clp__grid[data-cols="4"]{grid-template-columns:repeat(4,minmax(0,1fr))}
.ai-clp a{text-decoration:none;color:#0f172a;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;display:block;min-width:0;transition:transform .18s ease,box-shadow .18s ease}
.ai-clp a:active{transform:scale(.98)}
@media(hover:hover){.ai-clp a:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,.08)}}
.ai-clp img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#f8fafc;transition:transform .24s ease}
@media(hover:hover){.ai-clp a:hover img{transform:scale(1.03)}}
.ai-clp .body{padding:10px}
.ai-clp .name{overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ai-clp .sub{margin-top:2px;font-size:12px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (width < 1024px){.ai-clp__grid,.ai-clp__grid[data-cols="4"]{grid-template-columns:repeat(3,minmax(0,1fr))}.ai-clp__grid[data-cols="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (width < 768px){.ai-clp{padding:12px}.ai-clp__grid,.ai-clp__grid[data-cols="2"],.ai-clp__grid[data-cols="4"]{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ai-clp .body{padding:8px;font-size:13px}}
@media (prefers-reduced-motion:reduce){.ai-clp a,.ai-clp img{transition:none}.ai-clp a:hover,.ai-clp a:active{transform:none}.ai-clp a:hover img{transform:none}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function syncCols(){
  const raw=String(context.params?.columns||'3');
  const grid=root.querySelector('[data-grid]');
  if(grid) grid.setAttribute('data-cols',['2','3','4'].includes(raw)?raw:'3');
}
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
      const body=document.createElement('div'); body.className='body';
      const name=document.createElement('div'); name.className='name'; name.textContent=c.name||'';
      body.append(name);
      if(c.subtitle){ const sub=document.createElement('div'); sub.className='sub'; sub.textContent=c.subtitle; body.append(sub); }
      a.append(img,body); grid.append(a); bindAnyLink(sdk,a,c.routeName?('/collections/'+c.routeName):'',signal);
    }
  }catch{ setText(root.querySelector('[data-status]'),'Failed.'); if(retry) retry.hidden=false; }
}
root.querySelector('[data-retry]')?.addEventListener('click',()=>load(),{signal});
syncCols();
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>syncCols());
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-default-collections',
    componentKey: 'ai-checklist-collections',
    componentName: 'AI-默认专辑模块',
    description: '默认专辑模块区块，整组 catalog-section-after；接口返回 subtitle 时展示专辑副标题（空值不渲染）。',
    category: '专辑',
    functions: ['catalog-section'],
    loadingBox: LB.section,
    propertyOrder: ['title', 'limit'],
    defaultParams: { title: 'Collections', limit: 8 },
    properties: {
      title: { type: 'string', title: '标题', default: 'Collections' },
      limit: { type: 'number', title: '数量', default: 8 },
    },
    htmlCode: `<section class="ai-col"><h2 data-title></h2><div class="ai-col__grid" data-grid></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `
.ai-col{padding:16px;font-family:system-ui,sans-serif}
.ai-col h2{margin:0 0 12px;font-size:22px}
.ai-col__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.ai-col a{display:block;min-width:0;text-decoration:none;color:#111;transition:transform .18s ease}
.ai-col a:active{transform:scale(.98)}
@media(hover:hover){.ai-col a:hover{transform:translateY(-2px)}}
.ai-col img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#f1f5f9}
.ai-col .sub{margin-top:2px;font-size:12px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
@media (width < 768px){.ai-col{padding:12px}.ai-col h2{font-size:18px}.ai-col__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}
@media (prefers-reduced-motion:reduce){.ai-col a{transition:none}.ai-col a:hover,.ai-col a:active{transform:none}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
async function load(){
  setText(root.querySelector('[data-title]'), context.params?.title||'');
  const grid=root.querySelector('[data-grid]'); if(!grid) return; grid.replaceChildren(); setText(root.querySelector('[data-status]'),'');
  try{
    const list=await sdk.collection.list({}, {signal});
    const rows=(list||[]).slice(0, Math.max(1,Number(context.params?.limit)||8));
    if(!rows.length){ setText(root.querySelector('[data-status]'),'No collections.'); return; }
    for(const c of rows){
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(c.coverImage||'',640); if(src) img.src=src; img.alt=c.name||'';
      const t=document.createElement('div'); t.textContent=c.name||'';
      a.append(img,t);
      if(c.subtitle){ const sub=document.createElement('div'); sub.className='sub'; sub.textContent=c.subtitle; a.append(sub); }
      grid.append(a); bindAnyLink(sdk,a,c.routeName?('/collections/'+c.routeName):'',signal);
    }
  }catch{ setText(root.querySelector('[data-status]'),'Failed.'); }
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
      collectionRouteName: { type: 'string', title: '专辑路径标识', description: '专辑编辑页里的英文标识（routeName）。', default: '' },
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
    description: '专辑详情商品列表：路由 segment、分页、按压反馈、catalog-results-after；专辑返回 subtitle 时展示副标题（空值不渲染）。',
    category: '页面组件',
    pageType: '专辑详情页',
    functions: ['catalog-list'],
    loadingBox: LB.page,
    propertyOrder: ['pageSize'],
    defaultParams: { pageSize: 12 },
    properties: { pageSize: { type: 'number', title: '每页条数', default: 12 } },
    htmlCode: `<section class="ai-cpp"><header><h1 data-title></h1><p data-subtitle hidden></p><p data-desc></p></header><div data-status></div><div class="ai-cpp__grid" data-grid></div><div data-plugin-slot="catalog-results-after"></div><div class="ai-cpp__pager"><button type="button" data-prev>Prev</button><span data-page></span><button type="button" data-next>Next</button><button type="button" data-retry hidden>Retry</button></div></section>`,
    cssCode: `
.ai-cpp{padding:16px;font-family:system-ui,sans-serif}
.ai-cpp h1{margin:0 0 6px;font-size:28px}
.ai-cpp [data-subtitle]{margin:0 0 6px;font-size:14px;color:#475569;overflow-wrap:anywhere}
.ai-cpp__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin-top:12px}
.ai-cpp a{display:block;min-width:0;text-decoration:none;color:#111;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;transition:transform .18s ease,box-shadow .18s ease}
.ai-cpp a:active{transform:scale(.97)}
@media(hover:hover){.ai-cpp a:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,.08)}.ai-cpp a:hover img{transform:scale(1.03)}}
.ai-cpp img{width:100%;aspect-ratio:1;object-fit:cover;display:block;transition:transform .24s ease}
.ai-cpp .body{padding:8px;font-size:13px;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.ai-cpp__pager{display:flex;gap:8px;align-items:center;margin-top:12px}
@media (width < 768px){.ai-cpp{padding:12px}.ai-cpp h1{font-size:22px}.ai-cpp [data-subtitle]{font-size:13px}.ai-cpp__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ai-cpp .body{font-size:12px}}
@media (prefers-reduced-motion:reduce){.ai-cpp a,.ai-cpp img{transition:none}.ai-cpp a:hover,.ai-cpp a:active{transform:none}.ai-cpp a:hover img{transform:none}}
`,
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
    const subtitle=root.querySelector('[data-subtitle]');
    const subtitleText=String(d?.subtitle??'').trim();
    if(subtitle){ subtitle.textContent=subtitleText; subtitle.hidden=!subtitleText; }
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
