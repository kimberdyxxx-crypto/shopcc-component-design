/**
 * 第 4 批：文章/博客详情与列表。
 */

const LB = {
  detail: {
    desktop: { width: '100%', height: 640 },
    tablet: { width: '100%', height: 700 },
    mobile: { width: '100%', height: 820 },
  },
  list: {
    desktop: { width: '100%', height: 520 },
    tablet: { width: '100%', height: 580 },
    mobile: { width: '100%', height: 680 },
  },
};

const detailCss = `
.ai-ed{padding:16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:800px;margin:0 auto}
.ai-ed__status{min-height:1.2em;font-size:13px;color:#64748b;margin-bottom:10px}
.ai-ed__cover{width:100%;max-height:360px;object-fit:cover;border-radius:12px;background:#f1f5f9;margin-bottom:14px}
.ai-ed h1{margin:0 0 8px;font-size:30px;line-height:1.2}
.ai-ed__meta{font-size:13px;color:#64748b;margin-bottom:14px}
.ai-ed__body{font-size:16px;line-height:1.65}
.ai-ed__body img{max-width:100%;height:auto;border-radius:8px}
.ai-ed__body a{color:#2563eb}
.ai-ed .skel{height:180px;border-radius:12px;background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%}
`;

const listCss = `
.ai-el{padding:16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:960px;margin:0 auto}
.ai-el__status{min-height:1.2em;font-size:13px;color:#64748b;margin-bottom:10px}
.ai-el__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;min-height:80px}
.ai-el__card{display:block;text-decoration:none;color:inherit;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:#fff}
.ai-el__card img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:#f1f5f9}
.ai-el__card .body{padding:12px}
.ai-el__card h3{margin:0 0 6px;font-size:16px}
.ai-el__card .meta{font-size:12px;color:#64748b}
.ai-el__pager{display:flex;gap:10px;align-items:center;margin-top:14px}
.ai-el__pager button{padding:6px 12px;border:1px solid #cbd5e1;background:#fff;border-radius:6px;cursor:pointer}
.ai-el__pager button:disabled{opacity:.5;cursor:not-allowed}
.ai-el .skel{height:180px;border-radius:12px;background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%}
`;

function detailJs(kind) {
  const segment = kind === 'blog' ? '/blog' : '/article';
  const api = kind === 'blog' ? 'blog' : 'article';
  return `
const root=context.root, sdk=context.sdk, signal=context.signal;
let seq=0;
function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }

async function load(){
  const my=++seq;
  setStatus('');
  setText(root.querySelector('[data-title]'), '');
  setText(root.querySelector('[data-meta]'), '');
  const body=root.querySelector('[data-body]');
  if(body) body.replaceChildren(skeleton('skel'));
  const cover=root.querySelector('[data-cover]');
  if(cover){ cover.removeAttribute('src'); cover.hidden=true; }
  try{
    const slug=sdk.navigation.segment(${JSON.stringify(segment)});
    if(!slug){
      setStatus('Missing slug.');
      if(body) body.replaceChildren();
      return;
    }
    const detail=await sdk.${api}.detail({slug}, {signal});
    if(my!==seq) return;
    setText(root.querySelector('[data-title]'), detail?.title || '');
    const meta=[detail?.author, detail?.publishedAt].filter(Boolean).join(' · ');
    setText(root.querySelector('[data-meta]'), meta);
    if(cover){
      const src=withImageWidth(detail?.coverImage || '', 1200);
      if(src){ cover.src=src; cover.alt=detail?.title || ''; cover.hidden=false; }
    }
    if(body){
      body.replaceChildren();
      renderSafeHtml(sdk, body, detail?.content || '', signal);
    }
  }catch(err){
    if(my!==seq) return;
    if(body) body.replaceChildren();
    setStatus(err?.message || 'Content unavailable.');
  }
}

root.querySelector('[data-retry]')?.addEventListener('click', ()=>load(), {signal});
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>load());
`;
}

function listJs(kind) {
  const api = kind === 'blog' ? 'blog' : 'article';
  const path = kind === 'blog' ? '/blog/' : '/article/';
  return `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
let page=1;
let total=0;
let seq=0;
function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function size(){ return Math.max(1, Math.min(48, Number(cfg().pageSize)||10)); }

function showSkeleton(){
  const grid=root.querySelector('[data-grid]');
  if(!grid) return;
  clearKeepSlots(grid);
  for(let i=0;i<4;i+=1) grid.append(skeleton('skel'));
}

async function paint(records){
  const grid=root.querySelector('[data-grid]');
  if(!grid) return;
  clearKeepSlots(grid);
  if(!(records||[]).length){
    setStatus('No posts yet.');
    return;
  }
  setStatus('');
  for(const item of records){
    const a=document.createElement('a');
    a.className='ai-el__card';
    if(item.coverImage){
      const img=document.createElement('img');
      img.src=withImageWidth(item.coverImage, 640);
      img.alt=item.title||'';
      img.loading='lazy';
      a.append(img);
    }
    const body=document.createElement('div');
    body.className='body';
    const h=document.createElement('h3');
    h.textContent=item.title||'';
    const meta=document.createElement('div');
    meta.className='meta';
    meta.textContent=[item.author, item.publishedAt, item.summary].filter(Boolean).join(' · ');
    body.append(h, meta);
    a.append(body);
    grid.append(a);
    const slug=item.slug ? ${JSON.stringify(path)}+encodeURIComponent(item.slug) : '';
    bindAnyLink(sdk, a, slug, signal);
  }
}

async function load(){
  const my=++seq;
  showSkeleton();
  try{
    // 配置型卡片：params.items 优先，不发起列表请求
    const configured=Array.isArray(cfg().items) ? cfg().items : null;
    if(configured && configured.length){
      if(my!==seq) return;
      total=configured.length;
      await paint(configured);
      root.querySelector('[data-pager]').hidden=true;
      return;
    }
    root.querySelector('[data-pager]').hidden=false;
    const res=await sdk.${api}.page({page, size: size()}, {signal});
    if(my!==seq) return;
    total=Number(res?.total)||0;
    await paint(res?.records||[]);
    setText(root.querySelector('[data-page]'), page+' / '+Math.max(1, Math.ceil(total/size())||1));
    root.querySelector('[data-prev]').disabled=page<=1;
    root.querySelector('[data-next]').disabled=!(page*size()<total);
  }catch(err){
    if(my!==seq) return;
    clearKeepSlots(root.querySelector('[data-grid]'));
    setStatus(err?.message || 'Failed to load.');
    root.querySelector('[data-retry]').hidden=false;
  }
}

root.querySelector('[data-prev]')?.addEventListener('click', ()=>{ if(page>1){ page-=1; load(); } }, {signal});
root.querySelector('[data-next]')?.addEventListener('click', ()=>{ if(page*size()<total){ page+=1; load(); } }, {signal});
root.querySelector('[data-retry]')?.addEventListener('click', ()=>{ root.querySelector('[data-retry]').hidden=true; load(); }, {signal});
await load();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>{ page=1; load(); });
`;
}

const detailHtml = (slot) => `<article class="ai-ed">
  <div class="ai-ed__status" data-status aria-live="polite"></div>
  <img class="ai-ed__cover" data-cover alt="" hidden/>
  <h1 data-title></h1>
  <div class="ai-ed__meta" data-meta></div>
  <div class="ai-ed__body" data-body></div>
  <div data-plugin-slot="${slot}"></div>
  <div class="ai-el__pager" style="margin-top:16px">
    <button type="button" data-retry>Retry</button>
  </div>
</article>`;

const listHtml = `<section class="ai-el">
  <div class="ai-el__status" data-status aria-live="polite"></div>
  <div class="ai-el__grid" data-grid></div>
  <div data-plugin-slot="editorial-list-after"></div>
  <div class="ai-el__pager" data-pager>
    <button type="button" data-prev>Prev</button>
    <span data-page></span>
    <button type="button" data-next>Next</button>
    <button type="button" data-retry hidden>Retry</button>
  </div>
</section>`;

export const batch4Editorial = [
  {
    batch: 4,
    acceptanceRef: 'classic-article-content',
    componentKey: 'ai-checklist-article-content',
    componentName: 'AI-文章内容',
    description: '文章详情：按 slug 读取并净化正文，槽 article-content-after；可复用为政策正文。',
    category: '页面组件',
    pageType: '文章页面',
    functions: ['article'],
    loadingBox: LB.detail,
    propertyOrder: [],
    defaultParams: {},
    properties: {},
    htmlCode: detailHtml('article-content-after'),
    cssCode: detailCss,
    jsBody: detailJs('article'),
  },
  {
    batch: 4,
    acceptanceRef: 'classic-blog-content',
    componentKey: 'ai-checklist-blog-content',
    componentName: 'AI-博客内容',
    description: '博客详情：按 slug 读取净化正文，槽 blog-content-after。',
    category: '页面组件',
    pageType: '博客页面',
    functions: ['blog'],
    loadingBox: LB.detail,
    propertyOrder: [],
    defaultParams: {},
    properties: {},
    htmlCode: detailHtml('blog-content-after'),
    cssCode: detailCss,
    jsBody: detailJs('blog'),
  },
  {
    batch: 4,
    acceptanceRef: 'v2-default-articles',
    componentKey: 'ai-checklist-articles',
    componentName: 'AI-默认文章模块',
    description: '文章列表/卡片：动态 page 或配置 items；列表主体留 editorial-list-after。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['article', 'editorial-list'],
    loadingBox: LB.list,
    propertyOrder: ['pageSize'],
    defaultParams: { pageSize: 10, items: [] },
    properties: {
      pageSize: { type: 'number', title: '每页条数', default: 10 },
      items: {
        type: 'array',
        title: '配置型卡片（优先于接口）',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string', title: '标题' },
            slug: { type: 'string', title: '文章标识', description: '文章链接末尾的英文标识（routeName / slug）。' },
            summary: { type: 'string', title: '摘要' },
            coverImage: { type: 'string', title: '封面', 'x-editor': { control: 'image' } },
          },
        },
        default: [],
      },
    },
    htmlCode: listHtml,
    cssCode: listCss,
    jsBody: listJs('article'),
  },
  {
    batch: 4,
    acceptanceRef: 'blog-list',
    componentKey: 'ai-checklist-blogs',
    componentName: 'AI-博客列表',
    description: '博客列表主体：sdk.blog.page 分页，slug 进详情，槽 editorial-list-after。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['blog', 'editorial-list'],
    loadingBox: LB.list,
    propertyOrder: ['pageSize'],
    defaultParams: { pageSize: 10 },
    properties: { pageSize: { type: 'number', title: '每页条数', default: 10 } },
    htmlCode: listHtml,
    cssCode: listCss,
    jsBody: listJs('blog'),
  },
];
