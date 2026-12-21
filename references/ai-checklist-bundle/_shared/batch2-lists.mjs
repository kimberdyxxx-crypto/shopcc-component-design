/**
 * 第 2 批：商品列表 / 卡片 / 轮播 / 专辑 / 搜索主体。
 */

const LB = {
  page: {
    desktop: { width: '100%', height: 640 },
    tablet: { width: '100%', height: 700 },
    mobile: { width: '100%', height: 800 },
  },
  section: {
    desktop: { width: '100%', height: 420 },
    tablet: { width: '100%', height: 460 },
    mobile: { width: '100%', height: 520 },
  },
};

const collectionSelect = {
  type: 'string',
  title: '专辑',
  default: '',
  'x-editor': { control: 'select', options: 'getCollections' },
};

export const batch2Lists = [
  {
    batch: 2,
    acceptanceRef: 'v2-default-product-list',
    componentKey: 'ai-checklist-product-list',
    componentName: 'AI-默认全部商品页',
    description: '全部商品页主体：分页、排序、标签筛选、标题、价格与折扣标签、图片比例、间距圆角强调色、淡入动画、空态文案、catalog-results-after；列数 2/3/4 可选（桌面默认 3 列，平板最多 3 列，手机 2 列）。',
    category: '页面组件',
    pageType: '全部商品页',
    functions: ['catalog-list'],
    loadingBox: LB.page,
    propertyOrder: ['heading', 'pageSize', 'sortBy', 'enableTags', 'columns', 'imageRatio', 'cardGap', 'cardRadius', 'accentColor', 'showPrice', 'showSaveBadge', 'enableFadeIn', 'emptyText'],
    defaultParams: {
      heading: '',
      pageSize: 12,
      enableTags: true,
      sortBy: '',
      columns: '3',
      imageRatio: '1/1',
      cardGap: 14,
      cardRadius: 10,
      accentColor: '#0f172a',
      showPrice: true,
      showSaveBadge: true,
      enableFadeIn: true,
      emptyText: 'No products.',
    },
    properties: {
      pageSize: { type: 'number', title: '每页条数', default: 12 },
      enableTags: { type: 'boolean', title: '标签筛选', default: true },
      sortBy: {
        type: 'string',
        title: '默认排序',
        enum: ['', 'newest', 'price_asc', 'price_desc', 'sales_desc'],
        default: '',
      },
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
      heading: { type: 'string', title: '页面标题（留空不显示）', default: '' },
      imageRatio: {
        type: 'string',
        title: '商品图比例',
        default: '1/1',
        enum: ['1/1', '4/3', '3/4'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '1:1（默认）', value: '1/1' },
            { label: '4:3', value: '4/3' },
            { label: '3:4 竖图', value: '3/4' },
          ],
        },
      },
      cardGap: { type: 'integer', title: '卡片间距', default: 14, minimum: 4, maximum: 32, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      cardRadius: { type: 'integer', title: '卡片圆角', default: 10, minimum: 0, maximum: 32, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      accentColor: { type: 'string', title: '强调色（标签与折扣）', default: '#0f172a', 'x-editor': { control: 'color' } },
      showPrice: { type: 'boolean', title: '显示价格', default: true },
      showSaveBadge: { type: 'boolean', title: '显示划线价折扣标签', default: true },
      enableFadeIn: { type: 'boolean', title: '卡片淡入动画', default: true },
      emptyText: { type: 'string', title: '空结果提示文案', default: 'No products.' },
    },
    htmlCode: `<section class="ai-pl">
  <h1 class="ai-pl__heading" data-heading hidden></h1>
  <div class="ai-pl__toolbar">
    <select data-sort aria-label="Sort">
      <option value="">Default</option>
      <option value="newest">Newest</option>
      <option value="price_asc">Price ↑</option>
      <option value="price_desc">Price ↓</option>
      <option value="sales_desc">Sales</option>
    </select>
    <div class="ai-pl__tags" data-tags></div>
  </div>
  <div class="ai-pl__status" data-status aria-live="polite"></div>
  <div class="ai-pl__grid" data-grid></div>
  <div data-plugin-slot="catalog-results-after"></div>
  <div class="ai-pl__pager">
    <button type="button" data-prev>Prev</button>
    <span data-page></span>
    <button type="button" data-next>Next</button>
    <button type="button" data-retry hidden>Retry</button>
  </div>
</section>`,
    cssCode: `
.ai-pl{padding:16px;font-family:system-ui,sans-serif;color:#0f172a}
.ai-pl__toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:12px}
.ai-pl__tags{display:flex;flex-wrap:wrap;gap:8px}
.ai-pl__tags button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:4px 10px;cursor:pointer;font-size:12px}
.ai-pl__tags button[aria-pressed="true"]{background:var(--pl-accent,#0f172a);color:#fff;border-color:var(--pl-accent,#0f172a)}
.ai-pl__heading{margin:0 0 12px;font-size:22px;font-family:system-ui,sans-serif;color:#0f172a;overflow-wrap:anywhere}
.ai-pl__grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--pl-gap,14px);min-height:120px}
.ai-pl__grid[data-cols="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}
.ai-pl__grid[data-cols="3"]{grid-template-columns:repeat(3,minmax(0,1fr))}
.ai-pl__grid[data-cols="4"]{grid-template-columns:repeat(4,minmax(0,1fr))}
.ai-pl__card{display:block;min-width:0;text-decoration:none;color:inherit;border:1px solid #e2e8f0;border-radius:var(--pl-radius,10px);overflow:hidden;background:#fff;transition:transform .18s ease,box-shadow .18s ease}
.ai-pl__card img{display:block;width:100%;aspect-ratio:var(--pl-ratio,1);object-fit:cover;background:#f1f5f9;transition:transform .24s ease}
.ai-pl__card .meta{display:flex;gap:6px;align-items:center;flex-wrap:wrap}
.ai-pl__badge{font-size:11px;line-height:1;padding:3px 6px;border-radius:999px;background:var(--pl-accent,#0f172a);color:#fff}
@media(hover:hover){.ai-pl__card:hover{transform:translateY(-2px);box-shadow:0 6px 16px rgba(15,23,42,.08)}.ai-pl__card:hover img{transform:scale(1.03)}}
.ai-pl__card:active{transform:scale(.98)}
.ai-pl__card .body{padding:10px}
.ai-pl__card h3{margin:0 0 6px;font-size:14px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.ai-pl__card .price{font-size:13px;color:#334155}
.ai-pl__status{min-height:1.2em;font-size:13px;color:#64748b;margin-bottom:8px}
.ai-pl__pager{display:flex;gap:10px;align-items:center;margin-top:14px}
.ai-pl__pager button{padding:6px 12px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;cursor:pointer}
.ai-pl__pager button:disabled{opacity:.5;cursor:not-allowed}
.ai-pl .skel{height:180px;border-radius:var(--pl-radius,10px);background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%}
@keyframes ai-pl-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.ai-pl__grid[data-fade="on"] .ai-pl__card{animation:ai-pl-in .28s ease both}
@media (width < 1024px){.ai-pl__grid,.ai-pl__grid[data-cols="4"]{grid-template-columns:repeat(3,minmax(0,1fr))}.ai-pl__grid[data-cols="2"]{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (width < 768px){.ai-pl{padding:12px}.ai-pl__grid,.ai-pl__grid[data-cols="2"],.ai-pl__grid[data-cols="4"]{grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(var(--pl-gap,14px) * .7)}.ai-pl__card .body{padding:8px}.ai-pl__card h3{font-size:13px}.ai-pl__pager button{min-height:40px}}
@media (prefers-reduced-motion:reduce){.ai-pl__card,.ai-pl__card img{transition:none}.ai-pl__card:hover,.ai-pl__card:active{transform:none}.ai-pl__card:hover img{transform:none}.ai-pl__grid[data-fade="on"] .ai-pl__card{animation:none}}
`,
    jsBody: `
const root = context.root;
const sdk = context.sdk;
const signal = context.signal;
const read = (p) => p || context.params || {};
let page = 1;
let tagId = '';
let sortBy = '';
let seq = 0;
let total = 0;
let currencyOff = () => {};
let lastSize = 0;
let lastTags = null;
let lastRecords = [];
let lastRender = '';

function syncCols() {
  const raw = String(read().columns || '3');
  const grid = root.querySelector('[data-grid]');
  if (grid) grid.setAttribute('data-cols', ['2', '3', '4'].includes(raw) ? raw : '3');
}

function syncStyle() {
  const p = read();
  const gap = Number(p.cardGap);
  root.style.setProperty('--pl-gap', (Number.isFinite(gap) ? Math.max(4, Math.min(32, gap)) : 14) + 'px');
  const radius = Number(p.cardRadius);
  root.style.setProperty('--pl-radius', (Number.isFinite(radius) ? Math.max(0, Math.min(32, radius)) : 10) + 'px');
  root.style.setProperty('--pl-ratio', ['1/1', '4/3', '3/4'].includes(p.imageRatio) ? p.imageRatio : '1/1');
  const accent = String(p.accentColor || '').trim();
  root.style.setProperty('--pl-accent', /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(accent) ? accent : '#0f172a');
  const grid = root.querySelector('[data-grid]');
  if (grid) grid.setAttribute('data-fade', p.enableFadeIn === false ? 'off' : 'on');
  const heading = root.querySelector('[data-heading]');
  if (heading) {
    const text = String(p.heading || '').trim();
    heading.textContent = text;
    heading.hidden = !text;
  }
}

function size() {
  return Math.max(1, Math.min(48, Number(read().pageSize) || 12));
}

function setStatus(text) {
  setText(root.querySelector('[data-status]'), text || '');
}

function showSkeleton() {
  const grid = root.querySelector('[data-grid]');
  if (!grid) return;
  [...grid.childNodes].forEach((n) => {
    if (n.nodeType === 1 && n.hasAttribute?.('data-plugin-slot')) return;
    n.remove();
  });
  for (let i = 0; i < 4; i += 1) grid.append(skeleton('skel'));
}

async function paintCards(records) {
  const grid = root.querySelector('[data-grid]');
  if (!grid) return;
  [...grid.childNodes].forEach((n) => {
    if (n.nodeType === 1 && n.hasAttribute?.('data-plugin-slot')) return;
    n.remove();
  });
  for (const product of records || []) {
    const a = document.createElement('a');
    a.className = 'ai-pl__card';
    const img = document.createElement('img');
    const src = withImageWidth(productImage(product), 480);
    if (src) img.src = src;
    img.alt = product.name || '';
    img.loading = 'lazy';
    const body = document.createElement('div');
    body.className = 'body';
    const h = document.createElement('h3');
    h.textContent = product.name || '';
    const meta = document.createElement('div');
    meta.className = 'meta';
    const base = Number(product.minPrice);
    const original = Number(product.minOriginalPrice);
    if (read().showSaveBadge !== false && Number.isFinite(original) && Number.isFinite(base) && base > 0 && original > base) {
      const pct = Math.round((1 - base / original) * 100);
      if (pct > 0) {
        const badge = document.createElement('span');
        badge.className = 'ai-pl__badge';
        badge.textContent = 'Save ' + pct + '%';
        meta.append(badge);
      }
    }
    if (read().showPrice !== false) {
      const price = document.createElement('div');
      price.className = 'price';
      price.textContent = await moneyText(sdk, product.minPrice, signal);
      meta.append(price);
    }
    if (meta.childNodes.length) body.append(h, meta);
    else body.append(h);
    a.append(img, body);
    grid.append(a);
    const route = product.routeName ? '/products/' + product.routeName : '';
    bindAnyLink(sdk, a, route, signal);
  }
}

function paintTags(tags) {
  const box = root.querySelector('[data-tags]');
  if (!box) return;
  box.replaceChildren();
  if (!read().enableTags) return;
  const all = document.createElement('button');
  all.type = 'button';
  all.textContent = 'All';
  all.setAttribute('aria-pressed', tagId ? 'false' : 'true');
  all.addEventListener('click', () => { tagId = ''; page = 1; load(); }, { signal });
  box.append(all);
  for (const tag of tags || []) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = tag.name || '';
    b.setAttribute('aria-pressed', String(tag.id) === String(tagId) ? 'true' : 'false');
    b.addEventListener('click', () => { tagId = String(tag.id); page = 1; load(); }, { signal });
    box.append(b);
  }
}

async function load() {
  const my = ++seq;
  lastSize = size();
  lastTags = read().enableTags !== false;
  const retry = root.querySelector('[data-retry]');
  if (retry) retry.hidden = true;
  showSkeleton();
  setStatus('');
  const params = {
    page,
    size: size(),
  };
  if (sortBy) params.sortBy = sortBy;
  if (tagId) params.tagId = tagId;
  try {
    let res;
    if (read().enableTags && sdk.product?.listPage) {
      res = await sdk.product.listPage(params, { signal });
      if (my !== seq) return;
      paintTags(res?.availableTags || []);
    } else {
      res = await sdk.product.page(params, { signal });
      if (my !== seq) return;
      paintTags([]);
    }
    total = Number(res?.total) || 0;
    const records = res?.records || [];
    if (!records.length) setStatus(total === 0 ? (String(read().emptyText || 'No products.').trim() || 'No products.') : 'No products on this page.');
    lastRecords = records;
    await paintCards(records);
    setText(root.querySelector('[data-page]'), page + ' / ' + Math.max(1, Math.ceil(total / size()) || 1));
    root.querySelector('[data-prev]').disabled = page <= 1;
    root.querySelector('[data-next]').disabled = !(page * size() < total);
  } catch {
    if (my !== seq) return;
    setStatus('Failed to load.');
    if (retry) retry.hidden = false;
    const grid = root.querySelector('[data-grid]');
    [...(grid?.childNodes || [])].forEach((n) => {
      if (n.nodeType === 1 && n.hasAttribute?.('data-plugin-slot')) return;
      n.remove();
    });
  }
}

const sortEl = root.querySelector('[data-sort]');
sortBy = String(read().sortBy || '');
if (sortEl) sortEl.value = sortBy;
sortEl?.addEventListener('change', () => {
  sortBy = sortEl.value || '';
  page = 1;
  load();
}, { signal });
root.querySelector('[data-prev]')?.addEventListener('click', () => { if (page > 1) { page -= 1; load(); } }, { signal });
root.querySelector('[data-next]')?.addEventListener('click', () => { if (page * size() < total) { page += 1; load(); } }, { signal });
root.querySelector('[data-retry]')?.addEventListener('click', () => load(), { signal });

currencyOff = onCurrency(sdk, () => load());
context.onCleanup(() => currencyOff());
syncCols();
syncStyle();
lastRender = [read().showPrice !== false, read().showSaveBadge !== false].join('|');
await load();
if (typeof context.onParamsChange === 'function') {
  context.onParamsChange(() => {
    syncCols();
    syncStyle();
    const nextSize = size();
    const nextTags = read().enableTags !== false;
    const nextSort = String(read().sortBy || '');
    const sortChanged = nextSort !== sortBy;
    if (sortChanged) { sortBy = nextSort; if (sortEl) sortEl.value = nextSort; }
    const nextRender = [read().showPrice !== false, read().showSaveBadge !== false].join('|');
    if (nextSize !== lastSize || nextTags !== lastTags || sortChanged) { page = 1; load(); }
    else if (nextRender !== lastRender) { lastRender = nextRender; paintCards(lastRecords); }
  });
}
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-product-list-page',
    componentKey: 'ai-checklist-product-list-page',
    componentName: 'AI-经典商品列表页',
    description: '全部商品或搜索结果主体：从路径识别 /search 关键词，分页与 catalog-results-after。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['catalog-list', 'search'],
    loadingBox: LB.page,
    propertyOrder: ['pageSize', 'searchParam'],
    defaultParams: { pageSize: 12, searchParam: 'q' },
    properties: {
      pageSize: { type: 'number', title: '每页条数', default: 12 },
      searchParam: { type: 'string', title: '搜索参数名', default: 'q' },
    },
    htmlCode: `<section class="ai-plp">
  <form class="ai-plp__search" data-search-form>
    <input name="keyword" type="search" data-keyword placeholder="Search" />
    <button type="submit">Search</button>
  </form>
  <div data-status></div>
  <div class="ai-plp__grid" data-grid></div>
  <div data-plugin-slot="catalog-results-after"></div>
  <div class="ai-plp__pager"><button type="button" data-prev>Prev</button><span data-page></span><button type="button" data-next>Next</button><button type="button" data-retry hidden>Retry</button></div>
</section>`,
    cssCode: `
.ai-plp{padding:16px;font-family:system-ui,sans-serif}
.ai-plp__search{display:flex;gap:8px;margin-bottom:12px}
.ai-plp__search input{flex:1;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px}
.ai-plp__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.ai-plp a{display:block;min-width:0;text-decoration:none;color:#0f172a;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;transition:transform .18s ease,box-shadow .18s ease}
.ai-plp a:active{transform:scale(.98)}
@media(hover:hover){.ai-plp a:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,.08)}}
.ai-plp img{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#f8fafc}
.ai-plp .body{padding:8px;font-size:13px;overflow-wrap:anywhere}
@media (width < 768px){.ai-plp{padding:12px}.ai-plp__grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ai-plp .body{font-size:12px}}
@media (prefers-reduced-motion:reduce){.ai-plp a{transition:none}.ai-plp a:hover,.ai-plp a:active{transform:none}}
.ai-plp__pager{display:flex;gap:8px;align-items:center;margin-top:12px}
.ai-plp__pager button{padding:6px 10px;border:1px solid #cbd5e1;background:#fff;border-radius:6px}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const read=()=>context.params||{};
let page=1,total=0,seq=0,keyword='';
function isSearchPath(){ return /\\/search\\/?$/i.test(location.pathname) || location.pathname.includes('/search'); }
function readKeywordFromUrl(){
  const key=String(read().searchParam||'q');
  return new URLSearchParams(location.search).get(key) || new URLSearchParams(location.search).get('keyword') || '';
}
async function paint(records){
  const grid=root.querySelector('[data-grid]'); if(!grid) return;
  [...grid.childNodes].forEach(n=>{ if(n.nodeType===1&&n.hasAttribute?.('data-plugin-slot')) return; n.remove(); });
  for(const p of records||[]){
    const a=document.createElement('a');
    const img=document.createElement('img'); const src=withImageWidth(productImage(p),480); if(src) img.src=src; img.alt=p.name||''; img.loading='lazy';
    const body=document.createElement('div'); body.className='body';
    body.textContent=p.name||'';
    const price=document.createElement('div'); price.textContent=await moneyText(sdk,p.minPrice,signal); body.append(price);
    a.append(img,body); grid.append(a);
    bindAnyLink(sdk,a,p.routeName?('/products/'+p.routeName):'',signal);
  }
}
async function load(){
  const my=++seq; const status=root.querySelector('[data-status]'); const retry=root.querySelector('[data-retry]');
  if(retry) retry.hidden=true; if(status) status.textContent='';
  const params={ page, size: Math.max(1,Number(read().pageSize)||12) };
  if(keyword) params.keyword=keyword;
  try{
    const res=await sdk.product.page(params,{signal});
    if(my!==seq) return;
    total=Number(res?.total)||0;
    const records=res?.records||[];
    if(!records.length) setText(status, keyword? (keyword.trim()?'No results.':'Enter a keyword.'):'No products.');
    await paint(records);
    setText(root.querySelector('[data-page]'), page+'');
    root.querySelector('[data-prev]').disabled=page<=1;
    root.querySelector('[data-next]').disabled=!(page*params.size<total);
  }catch{
    if(my!==seq) return;
    setText(status,'Failed to load.');
    if(retry) retry.hidden=false;
  }
}
const form=root.querySelector('[data-search-form]');
const input=root.querySelector('[data-keyword]');
keyword=readKeywordFromUrl();
if(input) input.value=keyword;
form.hidden=!isSearchPath();
form?.addEventListener('submit',(e)=>{
  e.preventDefault();
  keyword=String(input?.value||'').trim();
  page=1;
  const key=String(read().searchParam||'q');
  if(sdk.navigation?.navigate){
    const q={}; q[key]=keyword; sdk.navigation.navigate('/search', q);
  }
  load();
},{signal});
root.querySelector('[data-prev]')?.addEventListener('click',()=>{ if(page>1){ page-=1; load(); }},{signal});
root.querySelector('[data-next]')?.addEventListener('click',()=>{ const size=Math.max(1,Number(read().pageSize)||12); if(page*size<total){ page+=1; load(); }},{signal});
root.querySelector('[data-retry]')?.addEventListener('click',()=>load(),{signal});
const off=onCurrency(sdk,()=>load()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>{ page=1; load(); });
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-product-card-list',
    componentKey: 'ai-checklist-product-card-list',
    componentName: 'AI-商品卡片列表',
    description: '商品卡片横滑区块：真实商品、价格、可选快捷加购与 catalog-section-after。',
    category: '商品',
    functions: ['catalog-section', 'product-purchase'],
    loadingBox: LB.section,
    propertyOrder: ['collectionId', 'pageSize', 'enableQuickAdd', 'openDrawer'],
    defaultParams: { collectionId: '', pageSize: 8, enableQuickAdd: false, openDrawer: false },
    properties: {
      collectionId: collectionSelect,
      pageSize: { type: 'number', title: '数量', default: 8 },
      enableQuickAdd: { type: 'boolean', title: '快捷加购', default: false },
      openDrawer: { type: 'boolean', title: '加购后开抽屉', default: false },
    },
    htmlCode: `<section class="ai-pcl"><div class="ai-pcl__row" data-row></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `
.ai-pcl{padding:12px;font-family:system-ui,sans-serif}
.ai-pcl__row{display:flex;gap:12px;overflow:auto;padding-bottom:8px}
.ai-pcl__card{flex:0 0 160px;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;background:#fff;transition:transform .18s ease,box-shadow .18s ease}
.ai-pcl__card:active{transform:scale(.98)}
@media(hover:hover){.ai-pcl__card:hover{transform:translateY(-2px);box-shadow:0 6px 14px rgba(15,23,42,.08)}}
.ai-pcl__card a{color:inherit;text-decoration:none;display:block}
.ai-pcl__card img{width:100%;aspect-ratio:1;object-fit:cover;display:block;background:#f8fafc}
.ai-pcl__card .body{padding:8px;font-size:13px}
.ai-pcl__card .body>div:first-child{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.ai-pcl__card button{width:100%;border:0;border-top:1px solid #eee;padding:8px;background:#0f172a;color:#fff;cursor:pointer;transition:opacity .16s ease}
.ai-pcl__card button:active{opacity:.8}
.ai-pcl__card button:disabled{opacity:.5}
@media (width < 768px){.ai-pcl{padding:10px}.ai-pcl__row{gap:10px}.ai-pcl__card{flex:0 0 calc(50% - 6px)}.ai-pcl__card .body{font-size:12px}}
@media (prefers-reduced-motion:reduce){.ai-pcl__card,.ai-pcl__card button{transition:none}.ai-pcl__card:hover,.ai-pcl__card:active{transform:none}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const read=()=>context.params||{};
let seq=0;
async function quickAdd(product, btn){
  if(!read().enableQuickAdd||busy) return;
  btn.disabled=true;
  try{
    let skuId=product?.skus?.[0]?.id;
    if(!skuId && product?.routeName){
      const detail=await sdk.product.detail({routeName:product.routeName},{signal});
      skuId=detail?.skus?.[0]?.id;
    }
    if(!skuId) throw new Error('no sku');
    await sdk.cart.add(String(skuId), 1);
    if(read().openDrawer) sdk.cart.open?.();
  }catch{ setText(root.querySelector('[data-status]'),'Add failed'); }
  finally{ btn.disabled=false; }
}
let busy=false;
async function load(){
  const my=++seq; setText(root.querySelector('[data-status]'),'');
  const row=root.querySelector('[data-row]'); if(!row) return; row.replaceChildren();
  const size=Math.max(1,Number(read().pageSize)||8);
  try{
    let records=[];
    const collectionId=String(read().collectionId||'').trim();
    if(collectionId && sdk.collection?.detail){
      // 配置选择器通常存 ID；若像 routeName 则走 routeName
      const detail=await sdk.collection.detail(/^[0-9]+$/.test(collectionId)?{id:collectionId,page:1,size}:{routeName:collectionId,page:1,size},{signal}).catch(()=>null)
        || await sdk.collection.detail({routeName:collectionId,page:1,size},{signal});
      if(my!==seq) return;
      records=detail?.products?.records||[];
    } else {
      const res=await sdk.product.page({page:1,size},{signal});
      if(my!==seq) return;
      records=res?.records||[];
    }
    if(!records.length){ setText(root.querySelector('[data-status]'),'No products.'); return; }
    for(const p of records){
      const card=document.createElement('article'); card.className='ai-pcl__card';
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(productImage(p),480); if(src) img.src=src; img.alt=p.name||'';
      const body=document.createElement('div'); body.className='body';
      const title=document.createElement('div'); title.textContent=p.name||'';
      const price=document.createElement('div'); price.textContent=await moneyText(sdk,p.minPrice,signal);
      body.append(title,price); a.append(img,body); card.append(a);
      bindAnyLink(sdk,a,p.routeName?('/products/'+p.routeName):'',signal);
      if(read().enableQuickAdd){
        const btn=document.createElement('button'); btn.type='button'; btn.textContent='Add';
        btn.addEventListener('click',()=>quickAdd(p,btn),{signal});
        card.append(btn);
      }
      row.append(card);
    }
  }catch{ if(my!==seq) return; setText(root.querySelector('[data-status]'),'Failed to load.'); }
}
const off=onCurrency(sdk,()=>load()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(load);
`,
  },

  {
    batch: 2,
    acceptanceRef: 'classic-product-carousel',
    componentKey: 'ai-checklist-product-carousel',
    componentName: 'AI-经典商品轮播',
    description: '商品轮播：店铺或专辑范围、价格、整组 catalog-section-after。',
    category: '商品',
    functions: ['catalog-section'],
    loadingBox: LB.section,
    propertyOrder: ['collectionRouteName', 'pageSize'],
    defaultParams: { collectionRouteName: '', pageSize: 10 },
    properties: {
      collectionRouteName: { type: 'string', title: '专辑路径标识', description: '专辑编辑页里的英文标识（routeName）。', default: '' },
      pageSize: { type: 'number', title: '数量', default: 10 },
    },
    htmlCode: `<section class="ai-pcar"><button type="button" data-prev aria-label="Prev">‹</button><div class="ai-pcar__viewport" data-view></div><button type="button" data-next aria-label="Next">›</button><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `.ai-pcar{position:relative;padding:12px 40px;font-family:system-ui,sans-serif}.ai-pcar__viewport{display:flex;gap:12px;overflow:hidden}.ai-pcar a{flex:0 0 70%;text-decoration:none;color:#111;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden}@media(min-width:768px){.ai-pcar a{flex-basis:30%}}.ai-pcar img{width:100%;aspect-ratio:1;object-fit:cover;display:block}.ai-pcar .body{padding:8px;font-size:13px}.ai-pcar button[data-prev],.ai-pcar button[data-next]{position:absolute;top:40%;border:0;width:32px;height:32px;border-radius:50%;background:#0008;color:#fff}.ai-pcar [data-prev]{left:4px}.ai-pcar [data-next]{right:4px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let idx=0, records=[], seq=0;
async function load(){
  const my=++seq; const size=Math.max(1,Number(context.params?.pageSize)||10);
  const route=String(context.params?.collectionRouteName||'').trim();
  try{
    if(route){
      const detail=await sdk.collection.detail({routeName:route,page:1,size},{signal});
      if(my!==seq) return; records=detail?.products?.records||[];
    } else {
      const res=await sdk.product.page({page:1,size},{signal});
      if(my!==seq) return; records=res?.records||[];
    }
    idx=0; await paint();
    setText(root.querySelector('[data-status]'), records.length?'':'No products.');
  }catch{ if(my!==seq) return; setText(root.querySelector('[data-status]'),'Failed.'); }
}
async function paint(){
  const view=root.querySelector('[data-view]'); if(!view) return; view.replaceChildren();
  if(!records.length) return;
  const slice=[];
  for(let i=0;i<Math.min(3,records.length);i+=1) slice.push(records[(idx+i)%records.length]);
  for(const p of slice){
    const a=document.createElement('a');
    const img=document.createElement('img'); const src=withImageWidth(productImage(p),640); if(src) img.src=src; img.alt=p.name||'';
    const body=document.createElement('div'); body.className='body';
    body.textContent=p.name||'';
    const price=document.createElement('div'); price.textContent=await moneyText(sdk,p.minPrice,signal); body.append(price);
    a.append(img,body); view.append(a);
    bindAnyLink(sdk,a,p.routeName?('/products/'+p.routeName):'',signal);
  }
}
root.querySelector('[data-prev]')?.addEventListener('click',()=>{ if(!records.length) return; idx=(idx-1+records.length)%records.length; paint(); },{signal});
root.querySelector('[data-next]')?.addEventListener('click',()=>{ if(!records.length) return; idx=(idx+1)%records.length; paint(); },{signal});
const off=onCurrency(sdk,()=>paint()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(load);
`,
  },

  {
    batch: 2,
    acceptanceRef: 'v2-default-product-carousel',
    componentKey: 'ai-checklist-default-product-carousel',
    componentName: 'AI-默认商品轮播',
    description: '默认商品轮播：可选快捷加购与抽屉；整组 catalog-section-after。',
    category: '商品',
    functions: ['catalog-section', 'product-purchase'],
    loadingBox: LB.section,
    propertyOrder: ['collectionRouteName', 'pageSize', 'enableQuickAdd', 'openDrawer'],
    defaultParams: { collectionRouteName: '', pageSize: 8, enableQuickAdd: true, openDrawer: true },
    properties: {
      collectionRouteName: { type: 'string', title: '专辑路径标识', description: '专辑编辑页里的英文标识（routeName）。', default: '' },
      pageSize: { type: 'number', title: '数量', default: 8 },
      enableQuickAdd: { type: 'boolean', title: '快捷加购', default: true },
      openDrawer: { type: 'boolean', title: '加购后开抽屉', default: true },
    },
    htmlCode: `<section class="ai-dpc"><div class="ai-dpc__row" data-row></div><div data-plugin-slot="catalog-section-after"></div><p data-status></p></section>`,
    cssCode: `.ai-dpc{padding:12px;font-family:system-ui,sans-serif}.ai-dpc__row{display:flex;gap:12px;overflow:auto}.ai-dpc article{flex:0 0 180px;border:1px solid #e5e7eb;border-radius:12px;overflow:hidden}.ai-dpc img{width:100%;aspect-ratio:1;object-fit:cover;display:block}.ai-dpc .body{padding:8px;font-size:13px}.ai-dpc button{width:100%;border:0;padding:8px;background:#111;color:#fff;cursor:pointer}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const read=()=>context.params||{};
let seq=0;
async function add(product,btn){
  if(!read().enableQuickAdd) return;
  btn.disabled=true;
  try{
    let skuId=product?.skus?.[0]?.id;
    if(!skuId&&product.routeName){ const d=await sdk.product.detail({routeName:product.routeName},{signal}); skuId=d?.skus?.[0]?.id; }
    await sdk.cart.add(String(skuId),1);
    if(read().openDrawer) sdk.cart.open?.();
  }catch{ setText(root.querySelector('[data-status]'),'Add failed'); }
  finally{ btn.disabled=false; }
}
async function load(){
  const my=++seq; const size=Math.max(1,Number(read().pageSize)||8); const route=String(read().collectionRouteName||'').trim();
  const row=root.querySelector('[data-row]'); if(!row) return; row.replaceChildren(); setText(root.querySelector('[data-status]'),'');
  try{
    let records=[];
    if(route){ const d=await sdk.collection.detail({routeName:route,page:1,size},{signal}); if(my!==seq)return; records=d?.products?.records||[]; }
    else { const r=await sdk.product.page({page:1,size},{signal}); if(my!==seq)return; records=r?.records||[]; }
    if(!records.length){ setText(root.querySelector('[data-status]'),'No products.'); return; }
    for(const p of records){
      const art=document.createElement('article');
      const a=document.createElement('a');
      const img=document.createElement('img'); const src=withImageWidth(productImage(p),480); if(src) img.src=src; img.alt=p.name||'';
      const body=document.createElement('div'); body.className='body'; body.textContent=p.name||'';
      const price=document.createElement('div'); price.textContent=await moneyText(sdk,p.minPrice,signal); body.append(price);
      a.append(img,body); art.append(a); bindAnyLink(sdk,a,p.routeName?('/products/'+p.routeName):'',signal);
      if(read().enableQuickAdd){ const b=document.createElement('button'); b.type='button'; b.textContent='Add'; b.addEventListener('click',()=>add(p,b),{signal}); art.append(b); }
      row.append(art);
    }
  }catch{ if(my!==seq)return; setText(root.querySelector('[data-status]'),'Failed.'); }
}
const off=onCurrency(sdk,()=>load()); context.onCleanup(off);
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(load);
`,
  },
];
