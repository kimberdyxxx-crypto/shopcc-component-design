/** 第 1 批：多媒体 / 信任 / 订阅 / 间隔 / 自定义代码 */

const LB = {
  short: { desktop: { width: '100%', height: 120 }, tablet: { width: '100%', height: 130 }, mobile: { width: '100%', height: 150 } },
  mid: { desktop: { width: '100%', height: 360 }, tablet: { width: '100%', height: 400 }, mobile: { width: '100%', height: 420 } },
  tall: { desktop: { width: '100%', height: 420 }, tablet: { width: '100%', height: 460 }, mobile: { width: '100%', height: 520 } },
};

const mediaItem = {
  type: 'object',
  properties: {
    image: { type: 'string', title: '图片', 'x-editor': { control: 'image' } },
    video: { type: 'string', title: '视频地址' },
    title: { type: 'string', title: '标题' },
    text: { type: 'string', title: '正文' },
    href: { type: 'string', title: '链接' },
    label: { type: 'string', title: '文案' },
  },
};

function simpleDisplay(spec) {
  return spec;
}

export const batch1Display = [
  simpleDisplay({
    batch: 1,
    acceptanceRef: 'classic-carousel',
    componentKey: 'ai-checklist-carousel',
    componentName: 'AI-轮播图',
    description: '图片轮播：键盘切换，清理自动播放计时器。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.tall,
    propertyOrder: ['slides', 'autoplaySeconds'],
    defaultParams: { slides: [{ image: '', title: 'Slide', href: '/collections/all' }], autoplaySeconds: 0 },
    properties: {
      slides: { type: 'array', title: '幻灯片', items: mediaItem },
      autoplaySeconds: { type: 'number', title: '自动播放秒数', default: 0 },
    },
    htmlCode: `<section class="ai-car"><div class="ai-car__stage"><a data-link><img data-img alt=""/></a></div><button type="button" data-prev aria-label="Previous">‹</button><button type="button" data-next aria-label="Next">›</button><p data-cap></p></section>`,
    cssCode: `.ai-car{position:relative;background:#0f172a;color:#fff;font-family:system-ui,sans-serif}.ai-car__stage{aspect-ratio:16/9;overflow:hidden}.ai-car img{width:100%;height:100%;object-fit:cover;display:block;background:#1e293b}.ai-car button{position:absolute;top:50%;transform:translateY(-50%);border:0;background:#0008;color:#fff;width:36px;height:36px;border-radius:50%;cursor:pointer}.ai-car [data-prev]{left:10px}.ai-car [data-next]{right:10px}.ai-car [data-cap]{margin:0;padding:10px 14px;font-size:14px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let i=0,timer=null;
const read=()=>context.params||{};
function clear(){if(timer){clearInterval(timer);timer=null;}}
function paint(){
  const slides=read().slides||[];
  const s=slides[i]||{};
  const img=root.querySelector('[data-img]');
  const url=withImageWidth(s.image||'',1280);
  if(img){ if(url){img.src=url;img.alt=s.title||s.label||'';} else {img.removeAttribute('src');img.alt='';} }
  setText(root.querySelector('[data-cap]'), s.title||s.label||'');
  bindAnyLink(sdk, root.querySelector('[data-link]'), s.href||'', signal);
}
function boot(){
  clear(); i=0; paint();
  const sec=Number(read().autoplaySeconds)||0;
  const n=(read().slides||[]).length;
  if(sec>0&&n>1) timer=setInterval(()=>{i=(i+1)%n;paint();},sec*1000);
}
root.querySelector('[data-prev]')?.addEventListener('click',()=>{const n=(read().slides||[]).length||1;i=(i-1+n)%n;paint();},{signal});
root.querySelector('[data-next]')?.addEventListener('click',()=>{const n=(read().slides||[]).length||1;i=(i+1)%n;paint();},{signal});
root.addEventListener('keydown',(e)=>{ if(e.key==='ArrowLeft') root.querySelector('[data-prev]')?.click(); if(e.key==='ArrowRight') root.querySelector('[data-next]')?.click(); },{signal});
context.onCleanup(clear);
boot();
if(typeof context.onParamsChange==='function') context.onParamsChange(boot);
`,
  }),

  {
    batch: 1,
    acceptanceRef: 'classic-video',
    componentKey: 'ai-checklist-video',
    componentName: 'AI-视频',
    description: '视频播放器：封面、控件；仅启用时尝试静音自动播放。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.tall,
    propertyOrder: ['src', 'poster', 'autoplayMuted', 'link'],
    defaultParams: { src: '', poster: '', autoplayMuted: false, link: '' },
    properties: {
      src: { type: 'string', title: '视频地址' },
      poster: { type: 'string', title: '封面', 'x-editor': { control: 'image' } },
      autoplayMuted: { type: 'boolean', title: '静音自动播放', default: false },
      link: { type: 'string', title: '附加链接' },
    },
    htmlCode: `<section class="ai-vid"><video data-video controls playsinline></video><a data-link hidden></a></section>`,
    cssCode: `.ai-vid{background:#000}.ai-vid video{display:block;width:100%;aspect-ratio:16/9;background:#111}.ai-vid a{display:inline-block;margin:10px 12px 14px;color:#111}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const video=root.querySelector('[data-video]');
function render(params){
  if(!video) return;
  video.pause();
  const src=String(params?.src||'').trim();
  const poster=withImageWidth(params?.poster||'',1280);
  if(poster) video.setAttribute('poster', poster); else video.removeAttribute('poster');
  if(src){ video.src=src; } else { video.removeAttribute('src'); video.load(); }
  if(params?.autoplayMuted && src){ video.muted=true; video.play()?.catch?.(()=>{}); }
  const a=root.querySelector('[data-link]');
  if(a){ a.hidden=!params?.link; a.textContent=params?.link?'More':''; bindAnyLink(sdk,a,params?.link||'',signal); }
}
context.onCleanup(()=>{ try{ video?.pause(); video?.removeAttribute('src'); video?.load(); }catch{} });
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-gallery',
    componentKey: 'ai-checklist-gallery',
    componentName: 'AI-画廊',
    description: '图片画廊：顺序、比例与替代文本；可选放大层关闭恢复焦点。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['images', 'enableLightbox'],
    defaultParams: { images: [{ image: '', title: 'Photo' }], enableLightbox: true },
    properties: {
      images: { type: 'array', title: '图片', items: mediaItem },
      enableLightbox: { type: 'boolean', title: '点击放大', default: true },
    },
    htmlCode: `<section class="ai-gal"><div class="ai-gal__grid" data-grid></div><dialog data-dlg><img data-dlg-img alt=""/><form method="dialog"><button type="submit">Close</button></form></dialog></section>`,
    cssCode: `.ai-gal__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;padding:12px}.ai-gal__grid button{border:0;padding:0;background:transparent;cursor:pointer}.ai-gal__grid img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px}.ai-gal dialog{border:0;padding:16px;border-radius:12px;max-width:min(920px,96vw)}.ai-gal dialog img{max-width:100%;height:auto;display:block}`,
    jsBody: `
const root=context.root,signal=context.signal;
const dlg=root.querySelector('[data-dlg]');
const dlgImg=root.querySelector('[data-dlg-img]');
let lastBtn=null;
function render(params){
  const grid=root.querySelector('[data-grid]'); if(!grid) return;
  grid.replaceChildren();
  for(const item of params?.images||[]){
    const url=withImageWidth(item.image||'',640);
    if(!url) continue;
    const btn=document.createElement('button'); btn.type='button';
    const img=document.createElement('img'); img.src=url; img.alt=item.title||item.label||''; img.loading='lazy';
    btn.append(img);
    btn.addEventListener('click',()=>{
      if(!params.enableLightbox||!dlg||!dlgImg) return;
      lastBtn=btn; dlgImg.src=withImageWidth(item.image||'',1600); dlgImg.alt=img.alt; dlg.showModal();
    },{signal});
    grid.append(btn);
  }
}
dlg?.addEventListener('close',()=>{ lastBtn?.focus(); lastBtn=null; },{signal});
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-gallery-slider',
    componentKey: 'ai-checklist-gallery-slider',
    componentName: 'AI-滑动画廊',
    description: '横向滑动画廊，触屏与键盘可浏览；空图或单图无无效切换。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['images'],
    defaultParams: { images: [{ image: '', title: '1' }, { image: '', title: '2' }] },
    properties: { images: { type: 'array', title: '图片', items: mediaItem } },
    htmlCode: `<section class="ai-gs"><div class="ai-gs__row" data-row tabindex="0"></div><button type="button" data-prev aria-label="Previous">‹</button><button type="button" data-next aria-label="Next">›</button></section>`,
    cssCode: `.ai-gs{position:relative}.ai-gs__row{display:flex;gap:12px;overflow:auto;scroll-snap-type:x mandatory;padding:12px;-webkit-overflow-scrolling:touch}.ai-gs__row img{flex:0 0 72%;scroll-snap-align:center;width:72%;aspect-ratio:4/3;object-fit:cover;border-radius:10px}.ai-gs button{position:absolute;top:50%;transform:translateY(-50%);border:0;background:#0006;color:#fff;width:32px;height:32px;border-radius:50%}.ai-gs [data-prev]{left:8px}.ai-gs [data-next]{right:8px}`,
    jsBody: `
const root=context.root,signal=context.signal;
const row=root.querySelector('[data-row]');
function render(params){
  if(!row) return; row.replaceChildren();
  for(const item of params?.images||[]){
    const url=withImageWidth(item.image||'',960); if(!url) continue;
    const img=document.createElement('img'); img.src=url; img.alt=item.title||''; img.loading='lazy'; row.append(img);
  }
  const many=(params?.images||[]).filter(x=>x.image).length>1;
  root.querySelector('[data-prev]').hidden=!many;
  root.querySelector('[data-next]').hidden=!many;
}
function scrollByDir(dir){ if(!row) return; row.scrollBy({left: dir*row.clientWidth*0.8, behavior:'smooth'}); }
root.querySelector('[data-prev]')?.addEventListener('click',()=>scrollByDir(-1),{signal});
root.querySelector('[data-next]')?.addEventListener('click',()=>scrollByDir(1),{signal});
row?.addEventListener('keydown',(e)=>{ if(e.key==='ArrowLeft') scrollByDir(-1); if(e.key==='ArrowRight') scrollByDir(1); },{signal});
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-single-row-images',
    componentKey: 'ai-checklist-single-row-images',
    componentName: 'AI-单排图片',
    description: '单排图片与链接，窄屏无横向溢出。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['images'],
    defaultParams: { images: [{ image: '', href: '', title: 'A' }, { image: '', href: '', title: 'B' }] },
    properties: { images: { type: 'array', title: '图片', items: mediaItem } },
    htmlCode: `<section class="ai-sri" data-row></section>`,
    cssCode: `.ai-sri{display:flex;flex-wrap:wrap;gap:8px;padding:12px}.ai-sri a,.ai-sri span{flex:1 1 140px;min-width:0}.ai-sri img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-row]'); if(!box) return; box.replaceChildren();
  for(const item of params?.images||[]){
    const url=withImageWidth(item.image||'',640);
    const img=document.createElement('img'); img.alt=item.title||''; img.loading='lazy'; if(url) img.src=url;
    if(item.href){ const a=document.createElement('a'); a.append(img); box.append(a); bindAnyLink(sdk,a,item.href,signal); }
    else { const wrap=document.createElement('span'); wrap.append(img); box.append(wrap); }
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-grid-box',
    componentKey: 'ai-checklist-grid-box',
    componentName: 'AI-网格盒子',
    description: '图片/视频网格单元，移动端保持 2 列重排、不遮挡操作，单元带轻量过渡。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['cells'],
    defaultParams: { cells: [{ type: 'image', image: '', title: 'Cell' }] },
    properties: {
      cells: {
        type: 'array',
        title: '单元',
        items: {
          type: 'object',
          properties: {
            type: { type: 'string', title: '类型', enum: ['image', 'video'], default: 'image' },
            image: { type: 'string', title: '图片', 'x-editor': { control: 'image' } },
            video: { type: 'string', title: '视频' },
            title: { type: 'string', title: '标题' },
            href: { type: 'string', title: '链接' },
          },
        },
      },
    },
    htmlCode: `<section class="ai-grid" data-grid></section>`,
    cssCode: `
.ai-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px}
.ai-grid article{background:#f8fafc;border-radius:10px;overflow:hidden;min-width:0;transition:transform .18s ease}
.ai-grid article:active{transform:scale(.98)}
@media(hover:hover){.ai-grid article:hover{transform:translateY(-2px)}}
.ai-grid img,.ai-grid video{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;transition:transform .24s ease}
@media(hover:hover){.ai-grid article:hover img{transform:scale(1.03)}}
.ai-grid h3{margin:0;padding:10px;font-size:14px;font-family:system-ui,sans-serif;overflow-wrap:anywhere}
@media (width < 768px){.ai-grid{gap:8px;padding:10px;grid-template-columns:repeat(2,minmax(0,1fr))}.ai-grid h3{padding:8px;font-size:13px}}
@media (prefers-reduced-motion:reduce){.ai-grid article,.ai-grid img{transition:none}.ai-grid article:hover,.ai-grid article:active{transform:none}.ai-grid article:hover img{transform:none}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-grid]'); if(!box) return; box.replaceChildren();
  for(const cell of params?.cells||[]){
    const art=document.createElement('article');
    if(cell.type==='video' && cell.video){
      const v=document.createElement('video'); v.src=cell.video; v.controls=true; v.playsInline=true; art.append(v);
    } else {
      const img=document.createElement('img'); const url=withImageWidth(cell.image||'',800); if(url) img.src=url; img.alt=cell.title||''; art.append(img);
    }
    if(cell.title){ const h=document.createElement('h3'); h.textContent=cell.title; art.append(h); }
    if(cell.href){ const a=document.createElement('a'); a.href='#'; while(art.firstChild) a.append(art.firstChild); art.append(a); bindAnyLink(sdk,a,cell.href,signal); }
    box.append(art);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-link-card-list',
    componentKey: 'ai-checklist-link-card-list',
    componentName: 'AI-链接卡片',
    description: '链接卡片列表：明确标题，键盘可操作。',
    category: '文本',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['cards'],
    defaultParams: { cards: [{ label: 'All products', href: '/collections/all', text: 'Browse catalog' }] },
    properties: { cards: { type: 'array', title: '卡片', items: mediaItem } },
    htmlCode: `<section class="ai-lc" data-list></section>`,
    cssCode: `.ai-lc{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;padding:16px}.ai-lc a,.ai-lc article{display:block;padding:16px;border:1px solid #e5e7eb;border-radius:10px;text-decoration:none;color:#111;background:#fff;font-family:system-ui,sans-serif}.ai-lc strong{display:block;margin-bottom:6px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-list]'); if(!box) return; box.replaceChildren();
  for(const card of params?.cards||[]){
    const title=card.label||card.title||'';
    const body=card.text||'';
    if(card.href){
      const a=document.createElement('a');
      const s=document.createElement('strong'); s.textContent=title; a.append(s);
      if(body){ const p=document.createElement('span'); p.textContent=body; a.append(p); }
      box.append(a); bindAnyLink(sdk,a,card.href,signal);
    } else {
      const art=document.createElement('article');
      const s=document.createElement('strong'); s.textContent=title; art.append(s);
      if(body){ const p=document.createElement('span'); p.textContent=body; art.append(p); }
      box.append(art);
    }
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-content-list',
    componentKey: 'ai-checklist-content-list',
    componentName: 'AI-卡片内容列表',
    description: '图文卡片内容列表，缺图缺目标时仍可读。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['cards'],
    defaultParams: { cards: [{ title: 'Craft', text: 'Made carefully', image: '', href: '' }] },
    properties: { cards: { type: 'array', title: '卡片', items: mediaItem } },
    htmlCode: `<section class="ai-cl" data-list></section>`,
    cssCode: `.ai-cl{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;padding:16px}.ai-cl article{background:#fff;border-radius:12px;overflow:hidden;border:1px solid #eee;font-family:system-ui,sans-serif}.ai-cl img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;background:#f3f4f6}.ai-cl .ai-cl__body{padding:12px}.ai-cl h3{margin:0 0 6px;font-size:16px}.ai-cl p{margin:0;color:#64748b;font-size:14px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-list]'); if(!box) return; box.replaceChildren();
  for(const card of params?.cards||[]){
    const art=document.createElement('article');
    const url=withImageWidth(card.image||'',640);
    if(url){ const img=document.createElement('img'); img.src=url; img.alt=card.title||''; img.loading='lazy'; art.append(img); }
    const body=document.createElement('div'); body.className='ai-cl__body';
    const h=document.createElement('h3'); h.textContent=card.title||card.label||''; body.append(h);
    if(card.text){ const p=document.createElement('p'); p.textContent=card.text; body.append(p); }
    art.append(body);
    if(card.href){ const a=document.createElement('a'); a.href='#'; a.append(art); /* wrap */ const wrap=document.createElement('div'); /* simpler: bind on article click via link overlay */ }
    box.append(art);
    if(card.href){
      const a=document.createElement('a'); a.className='ai-cl__hit'; a.setAttribute('aria-label', card.title||'Open'); a.style.cssText='display:block;text-decoration:none;color:inherit';
      a.append(...art.childNodes); art.append(a); // mess
    }
  }
  // 重写为清晰结构
  box.replaceChildren();
  for(const card of params?.cards||[]){
    const shell=document.createElement(card.href?'a':'article');
    const url=withImageWidth(card.image||'',640);
    if(url){ const img=document.createElement('img'); img.src=url; img.alt=card.title||''; img.loading='lazy'; shell.append(img); }
    const body=document.createElement('div'); body.className='ai-cl__body';
    const h=document.createElement('h3'); h.textContent=card.title||card.label||''; body.append(h);
    if(card.text){ const p=document.createElement('p'); p.textContent=card.text; body.append(p); }
    shell.append(body);
    if(card.href){ shell.style.cssText='display:block;text-decoration:none;color:inherit;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #eee'; bindAnyLink(sdk,shell,card.href,signal); }
    box.append(shell);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-image-text-list',
    componentKey: 'ai-checklist-image-text-list',
    componentName: 'AI-图文列表',
    description: '图文交错列表，窄屏阅读顺序正确。',
    category: '多媒体',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['rows'],
    defaultParams: { rows: [{ title: 'Story', text: 'Our materials', image: '', href: '', imageLeft: true }] },
    properties: {
      rows: {
        type: 'array',
        title: '行',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string', title: '标题' },
            text: { type: 'string', title: '正文' },
            image: { type: 'string', title: '图片', 'x-editor': { control: 'image' } },
            href: { type: 'string', title: '链接' },
            imageLeft: { type: 'boolean', title: '图在左', default: true },
          },
        },
      },
    },
    htmlCode: `<section class="ai-itl" data-list></section>`,
    cssCode: `.ai-itl{display:flex;flex-direction:column;gap:20px;padding:16px}.ai-itl article{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;font-family:system-ui,sans-serif}@media(max-width:767.98px){.ai-itl article{grid-template-columns:1fr}}.ai-itl img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:10px;background:#f1f5f9}.ai-itl h3{margin:0 0 8px}.ai-itl p{margin:0;color:#475569}.ai-itl article.ai-itl--rtl .ai-itl__media{order:2}@media(max-width:767.98px){.ai-itl article.ai-itl--rtl .ai-itl__media{order:0}}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-list]'); if(!box) return; box.replaceChildren();
  for(const row of params?.rows||[]){
    const art=document.createElement('article');
    if(row.imageLeft===false) art.classList.add('ai-itl--rtl');
    const media=document.createElement('div'); media.className='ai-itl__media';
    const url=withImageWidth(row.image||'',960);
    if(url){ const img=document.createElement('img'); img.src=url; img.alt=row.title||''; media.append(img); }
    const copy=document.createElement('div');
    const h=document.createElement('h3'); h.textContent=row.title||''; copy.append(h);
    const p=document.createElement('p'); p.textContent=row.text||''; copy.append(p);
    if(row.href){ const a=document.createElement('a'); a.textContent='Learn more'; copy.append(a); bindAnyLink(sdk,a,row.href,signal); }
    art.append(media, copy); box.append(art);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'v2-default-text',
    componentKey: 'ai-checklist-text',
    componentName: 'AI-文本模块',
    description: '结构化文案模块；富文本按 textContent 安全输出。',
    category: '文本',
    functions: ['display'],
    loadingBox: LB.short,
    propertyOrder: ['heading', 'body', 'align'],
    defaultParams: { heading: 'About', body: 'Tell your brand story.', align: 'left' },
    properties: {
      heading: { type: 'string', title: '标题' },
      body: { type: 'string', title: '正文', 'x-editor': { control: 'textarea' } },
      align: { type: 'string', title: '对齐', enum: ['left', 'center', 'right'], default: 'left' },
    },
    htmlCode: `<section class="ai-txt"><h2 data-h></h2><p data-b></p></section>`,
    cssCode: `.ai-txt{padding:28px 20px;max-width:720px;margin:0 auto;font-family:Georgia,serif;color:#172326}.ai-txt h2{margin:0 0 12px;font-size:28px}.ai-txt p{margin:0;line-height:1.7;white-space:pre-wrap}`,
    jsBody: `
function render(params){
  const root=context.root;
  setText(root.querySelector('[data-h]'), params?.heading||'');
  setText(root.querySelector('[data-b]'), params?.body||'');
  const box=root.querySelector('.ai-txt');
  if(box) box.style.textAlign=params?.align||'left';
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-slogan',
    componentKey: 'ai-checklist-slogan',
    componentName: 'AI-信任徽标',
    description: '信任标识：图标、标题与说明。',
    category: '店铺信任',
    functions: ['display'],
    loadingBox: LB.short,
    propertyOrder: ['items'],
    defaultParams: { items: [{ title: 'Secure checkout', text: 'Encrypted payments', image: '' }] },
    properties: { items: { type: 'array', title: '徽标', items: mediaItem } },
    htmlCode: `<section class="ai-sg" data-list></section>`,
    cssCode: `.ai-sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;padding:18px;background:#f8fafc}.ai-sg article{text-align:center;font-family:system-ui,sans-serif}.ai-sg img{width:40px;height:40px;object-fit:contain;margin:0 auto 8px;display:block}.ai-sg h3{margin:0 0 4px;font-size:14px}.ai-sg p{margin:0;font-size:12px;color:#64748b}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-list]'); if(!box) return; box.replaceChildren();
  for(const item of params?.items||[]){
    const art=document.createElement('article');
    const url=withImageWidth(item.image||'',128);
    if(url){ const img=document.createElement('img'); img.src=url; img.alt=item.title||''; art.append(img); }
    const h=document.createElement('h3'); h.textContent=item.title||item.label||''; art.append(h);
    const p=document.createElement('p'); p.textContent=item.text||''; art.append(p);
    if(item.href){ const a=document.createElement('a'); a.textContent='Details'; art.append(a); bindAnyLink(sdk,a,item.href,signal); }
    box.append(art);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-faq',
    componentKey: 'ai-checklist-faq',
    componentName: 'AI-FAQ',
    description: 'FAQ 折叠：键盘操作，aria-expanded 与显示同步。',
    category: '文本',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['items'],
    defaultParams: { items: [{ label: 'Shipping time?', text: '3-7 business days.' }] },
    properties: { items: { type: 'array', title: '问答', items: mediaItem } },
    htmlCode: `<section class="ai-faq" data-list></section>`,
    cssCode: `.ai-faq{max-width:720px;margin:0 auto;padding:16px;font-family:system-ui,sans-serif}.ai-faq details{border-bottom:1px solid #e5e7eb;padding:10px 0}.ai-faq summary{cursor:pointer;font-weight:600}.ai-faq p{margin:8px 0 0;color:#475569}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-list]'); if(!box) return; box.replaceChildren();
  for(const item of params?.items||[]){
    const d=document.createElement('details');
    const s=document.createElement('summary'); s.textContent=item.label||item.title||''; d.append(s);
    const p=document.createElement('p'); p.textContent=item.text||''; d.append(p);
    if(item.href){ const a=document.createElement('a'); a.textContent='Read more'; d.append(a); bindAnyLink(sdk,a,item.href,signal); }
    s.addEventListener('click',()=>{ /* details 自管 */ },{signal});
    d.addEventListener('toggle',()=>{ s.setAttribute('aria-expanded', d.open?'true':'false'); },{signal});
    s.setAttribute('aria-expanded','false');
    box.append(d);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-partner-list-new-a',
    componentKey: 'ai-checklist-partner-list',
    componentName: 'AI-经典合作伙伴',
    description: '合作伙伴 Logo 列表，可滑动浏览；Logo 默认保持原色，统一灰度是可选风格开关。',
    category: '店铺信任',
    functions: ['display'],
    loadingBox: LB.short,
    propertyOrder: ['partners', 'grayLogos'],
    defaultParams: { partners: [{ label: 'Partner', image: '', href: 'https://example.com' }], grayLogos: false },
    properties: {
      partners: { type: 'array', title: '伙伴', items: mediaItem },
      grayLogos: { type: 'boolean', title: 'Logo 统一灰度（风格需要时开启）', default: false },
    },
    htmlCode: `<section class="ai-pt"><div class="ai-pt__row" data-row tabindex="0"></div></section>`,
    cssCode: `
.ai-pt__row{display:flex;gap:18px;overflow:auto;padding:16px;align-items:center}
.ai-pt img{height:40px;width:auto;max-width:120px;object-fit:contain;transition:filter .18s ease}
.ai-pt__row[data-gray] img{filter:grayscale(1)}
@media(hover:hover){.ai-pt a:hover img,.ai-pt a:focus-visible img{filter:none}}
.ai-pt a{display:inline-flex}
@media (prefers-reduced-motion:reduce){.ai-pt img{transition:none}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-row]'); if(!box) return; box.replaceChildren();
  // 默认保持 Logo 原色；统一灰度是商家可开的风格选项。
  box.toggleAttribute('data-gray', params?.grayLogos === true);
  for(const p of params?.partners||[]){
    const url=withImageWidth(p.image||'',256);
    const img=document.createElement('img'); if(url) img.src=url; img.alt=p.label||p.title||'Partner';
    if(p.href){ const a=document.createElement('a'); a.append(img); box.append(a); bindAnyLink(sdk,a,p.href,signal); }
    else box.append(img);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'v2-default-partners',
    componentKey: 'ai-checklist-partners',
    componentName: 'AI-默认合作伙伴',
    description: '默认合作伙伴模块：顺序、空素材与替代文本。',
    category: '店铺信任',
    functions: ['display'],
    loadingBox: LB.short,
    propertyOrder: ['title', 'partners'],
    defaultParams: { title: 'As seen in', partners: [{ label: 'Press', image: '' }] },
    properties: {
      title: { type: 'string', title: '标题' },
      partners: { type: 'array', title: '伙伴', items: mediaItem },
    },
    htmlCode: `<section class="ai-dp"><h2 data-title></h2><div data-row></div></section>`,
    cssCode: `.ai-dp{padding:20px;text-align:center;font-family:system-ui,sans-serif}.ai-dp h2{margin:0 0 14px;font-size:14px;letter-spacing:.12em;text-transform:uppercase;color:#64748b}.ai-dp [data-row]{display:flex;flex-wrap:wrap;gap:16px;justify-content:center}.ai-dp img{height:36px;max-width:100px;object-fit:contain}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  setText(root.querySelector('[data-title]'), params?.title||'');
  const box=root.querySelector('[data-row]'); if(!box) return; box.replaceChildren();
  for(const p of params?.partners||[]){
    const url=withImageWidth(p.image||'',256);
    if(!url) continue;
    const img=document.createElement('img'); img.src=url; img.alt=p.label||p.title||'';
    if(p.href){ const a=document.createElement('a'); a.append(img); box.append(a); bindAnyLink(sdk,a,p.href,signal);} else box.append(img);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-float-contact',
    componentKey: 'ai-checklist-float-contact',
    componentName: 'AI-悬浮客服',
    description: '悬浮客服入口：站内导航或 tel/mailto/外链；不挡主操作。',
    category: '自定义',
    functions: ['display'],
    loadingBox: { desktop: { width: '56px', height: 56 }, tablet: { width: '56px', height: 56 }, mobile: { width: '56px', height: 56 } },
    propertyOrder: ['label', 'channels'],
    defaultParams: {
      label: 'Contact',
      channels: [{ label: 'Email', href: 'mailto:support@example.com' }],
    },
    properties: {
      label: { type: 'string', title: '按钮文案' },
      channels: { type: 'array', title: '渠道', items: mediaItem },
    },
    htmlCode: `<div class="ai-fc"><button type="button" data-toggle aria-expanded="false">Contact</button><div class="ai-fc__panel" data-panel hidden></div></div>`,
    cssCode: `.ai-fc{position:fixed;right:16px;bottom:16px;z-index:40;font-family:system-ui,sans-serif}.ai-fc button{border:0;border-radius:999px;padding:12px 16px;background:#0f172a;color:#fff;cursor:pointer;box-shadow:0 8px 24px #0003}.ai-fc__panel{position:absolute;right:0;bottom:52px;min-width:180px;background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px}.ai-fc__panel a{color:#0f172a;text-decoration:none;padding:6px 8px;border-radius:6px}.ai-fc__panel a:hover{background:#f1f5f9}@media(max-width:767.98px){.ai-fc{bottom:72px}}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const btn=root.querySelector('[data-toggle]');
const panel=root.querySelector('[data-panel]');
function render(params){
  if(btn) btn.textContent=params?.label||'Contact';
  if(!panel) return; panel.replaceChildren();
  for(const ch of params?.channels||[]){
    const a=document.createElement('a'); a.textContent=ch.label||ch.title||'Channel';
    const href=String(ch.href||'');
    if(href.startsWith('mailto:')||href.startsWith('tel:')){ a.href=href; }
    else bindAnyLink(sdk,a,href,signal);
    panel.append(a);
  }
}
btn?.addEventListener('click',()=>{
  const open=!!panel?.hidden; if(panel) panel.hidden=!open; btn.setAttribute('aria-expanded', open?'true':'false');
},{signal});
document.addEventListener('keydown',(e)=>{ if(e.key==='Escape'&&panel&&!panel.hidden){ panel.hidden=true; btn?.setAttribute('aria-expanded','false'); btn?.focus(); } },{signal});
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-conversion-funnel',
    componentKey: 'ai-checklist-conversion-funnel',
    componentName: 'AI-转化漏斗',
    description: '配置型漏斗展示，演示数据需在文案中标明来源。',
    category: '自定义',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['title', 'steps', 'disclaimer'],
    defaultParams: {
      title: 'Funnel (demo data)',
      disclaimer: 'Demonstration values only',
      steps: [{ label: 'View', value: 1000 }, { label: 'Cart', value: 400 }, { label: 'Pay', value: 120 }],
    },
    properties: {
      title: { type: 'string', title: '标题' },
      disclaimer: { type: 'string', title: '来源说明' },
      steps: {
        type: 'array',
        title: '层级',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: '标签' },
            value: { type: 'number', title: '数值' },
          },
        },
      },
    },
    htmlCode: `<section class="ai-fn"><h2 data-title></h2><p data-note></p><div data-bars></div></section>`,
    cssCode: `.ai-fn{padding:16px;font-family:system-ui,sans-serif}.ai-fn h2{margin:0 0 4px;font-size:18px}.ai-fn [data-note]{margin:0 0 12px;font-size:12px;color:#64748b}.ai-fn .bar{display:flex;align-items:center;gap:10px;margin:0 0 8px}.ai-fn .bar i{display:block;height:18px;background:#2563eb;border-radius:4px;min-width:4px}.ai-fn .bar span{font-size:13px;min-width:64px}`,
    jsBody: `
function render(params){
  const root=context.root;
  setText(root.querySelector('[data-title]'), params?.title||'');
  setText(root.querySelector('[data-note]'), params?.disclaimer||'');
  const box=root.querySelector('[data-bars]'); if(!box) return; box.replaceChildren();
  const steps=params?.steps||[];
  const max=Math.max(1,...steps.map(s=>Number(s.value)||0));
  for(const s of steps){
    const row=document.createElement('div'); row.className='bar';
    const label=document.createElement('span'); label.textContent=s.label||'';
    const i=document.createElement('i'); i.style.width=((Number(s.value)||0)/max*100).toFixed(1)+'%';
    const val=document.createElement('span'); val.textContent=String(s.value??'');
    row.append(label,i,val); box.append(row);
  }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-spacer',
    componentKey: 'ai-checklist-spacer',
    componentName: 'AI-空白积木',
    description: '仅提供配置间距，无可聚焦元素。',
    category: '自定义',
    functions: ['display'],
    loadingBox: { desktop: { width: '100%', height: 24 }, tablet: { width: '100%', height: 24 }, mobile: { width: '100%', height: 16 } },
    propertyOrder: ['heightDesktop', 'heightMobile'],
    defaultParams: { heightDesktop: 48, heightMobile: 24 },
    properties: {
      heightDesktop: { type: 'number', title: '桌面高度', default: 48 },
      heightMobile: { type: 'number', title: '手机高度', default: 24 },
    },
    htmlCode: `<div class="ai-sp" aria-hidden="true"></div>`,
    cssCode: `.ai-sp{width:100%;height:var(--ai-sp-d,48px);pointer-events:none}@media(max-width:767.98px){.ai-sp{height:var(--ai-sp-m,24px)}}`,
    jsBody: `
function render(params){
  const el=context.root.querySelector('.ai-sp'); if(!el) return;
  el.style.setProperty('--ai-sp-d', Math.max(0, Number(params?.heightDesktop)||0)+'px');
  el.style.setProperty('--ai-sp-m', Math.max(0, Number(params?.heightMobile)||0)+'px');
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-custom-code',
    componentKey: 'ai-checklist-custom-code',
    componentName: 'AI-自定义代码',
    description: '受控自定义 HTML 片段（textContent 容器说明 + 可选安全外链）；不执行用户脚本。',
    category: '自定义',
    functions: ['display'],
    loadingBox: LB.mid,
    propertyOrder: ['title', 'htmlNote', 'link'],
    defaultParams: { title: 'Custom block', htmlNote: 'Replace with merchant content in params.', link: '' },
    properties: {
      title: { type: 'string', title: '标题' },
      htmlNote: { type: 'string', title: '说明（安全文本）', 'x-editor': { control: 'textarea' } },
      link: { type: 'string', title: '链接' },
    },
    htmlCode: `<section class="ai-cc"><h2 data-t></h2><pre data-n></pre><a data-a hidden></a></section>`,
    cssCode: `.ai-cc{padding:16px;border:1px dashed #cbd5e1;border-radius:10px;font-family:ui-monospace,monospace}.ai-cc h2{margin:0 0 8px;font-family:system-ui,sans-serif;font-size:16px}.ai-cc pre{margin:0;white-space:pre-wrap;color:#334155;font-size:13px}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  setText(root.querySelector('[data-t]'), params?.title||'');
  setText(root.querySelector('[data-n]'), params?.htmlNote||'');
  const a=root.querySelector('[data-a]');
  if(a){ a.hidden=!params?.link; a.textContent=params?.link?'Open':''; bindAnyLink(sdk,a,params?.link||'',signal); }
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'v2-default-subscribe',
    componentKey: 'ai-checklist-subscribe',
    componentName: 'AI-默认邮件订阅',
    description: '邮件订阅表单：校验、防重、成功/已订/失败；保留 subscription-form-after。',
    category: '邮件订阅',
    functions: ['subscription'],
    loadingBox: LB.mid,
    propertyOrder: ['title', 'buttonText', 'requireConsent', 'consentText'],
    defaultParams: {
      title: 'Stay in the loop',
      buttonText: 'Subscribe',
      requireConsent: true,
      consentText: 'I agree to receive email updates.',
    },
    properties: {
      title: { type: 'string', title: '标题' },
      buttonText: { type: 'string', title: '按钮' },
      requireConsent: { type: 'boolean', title: '需要同意', default: true },
      consentText: { type: 'string', title: '同意文案' },
    },
    htmlCode: `<section class="ai-sub">
  <h2 data-title></h2>
  <form data-form novalidate>
    <label><span class="ai-sr">Email</span><input name="email" type="email" required autocomplete="email" placeholder="Email"/></label>
    <label class="ai-sub__consent" data-consent-wrap><input type="checkbox" name="consent" data-consent/> <span data-consent-text></span></label>
    <button type="submit" data-submit>Subscribe</button>
    <p data-msg hidden></p>
  </form>
  <div data-plugin-slot="subscription-form-after"></div>
</section>`,
    cssCode: `.ai-sub{max-width:420px;margin:0 auto;padding:24px 16px;font-family:system-ui,sans-serif}.ai-sub h2{margin:0 0 12px;font-size:22px}.ai-sub form{display:flex;flex-direction:column;gap:10px}.ai-sub input[type=email]{padding:10px 12px;border:1px solid #cbd5e1;border-radius:8px}.ai-sub button{padding:10px 12px;border:0;border-radius:8px;background:#0f172a;color:#fff;cursor:pointer}.ai-sub button:disabled{opacity:.6;cursor:not-allowed}.ai-sub__consent{font-size:13px;color:#475569}.ai-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const form=root.querySelector('[data-form]');
const msg=root.querySelector('[data-msg]');
const submit=root.querySelector('[data-submit]');
let busy=false;
function paint(params){
  setText(root.querySelector('[data-title]'), params?.title||'');
  if(submit) submit.textContent=params?.buttonText||'Subscribe';
  setText(root.querySelector('[data-consent-text]'), params?.consentText||'');
  const wrap=root.querySelector('[data-consent-wrap]');
  if(wrap) wrap.hidden=!params?.requireConsent;
}
form?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  if(busy) return;
  const params=context.params||{};
  const email=String(new FormData(form).get('email')||'').trim();
  const consent=!!form.querySelector('[data-consent]')?.checked;
  if(!email.includes('@')){ if(msg){ msg.hidden=false; msg.textContent='Enter a valid email.'; } return; }
  if(params.requireConsent && !consent){ if(msg){ msg.hidden=false; msg.textContent='Consent required.'; } return; }
  busy=true; submit?.setAttribute('disabled','true');
  try{
    const res=await sdk.newsletter.subscribe({ email }, { signal });
    if(msg){ msg.hidden=false; msg.textContent=res?.status==='already_subscribed'?'Already subscribed.':'Subscribed.'; }
  }catch{
    if(msg){ msg.hidden=false; msg.textContent='Failed. Try again.'; }
  }finally{ busy=false; submit?.removeAttribute('disabled'); }
},{signal});
paint(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(paint);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-newsletter',
    componentKey: 'ai-checklist-newsletter',
    componentName: 'AI-经典邮件订阅',
    description: '经典订阅：可选邮件模板选择器字段，保留订阅槽。',
    category: '邮件订阅',
    functions: ['subscription'],
    loadingBox: LB.mid,
    propertyOrder: ['title', 'emailTemplateId'],
    defaultParams: { title: 'Newsletter', emailTemplateId: '' },
    properties: {
      title: { type: 'string', title: '标题' },
      emailTemplateId: {
        type: 'string',
        title: '邮件模板',
        default: '',
        'x-editor': { control: 'select', options: 'getEmailTemplates' },
      },
    },
    htmlCode: `<section class="ai-nl"><h2 data-title></h2><form data-form><input name="email" type="email" required placeholder="Email"/><button type="submit">Join</button><p data-msg hidden></p></form><div data-plugin-slot="subscription-form-after"></div></section>`,
    cssCode: `.ai-nl{padding:20px;background:#eff6ff;font-family:system-ui,sans-serif}.ai-nl form{display:flex;flex-wrap:wrap;gap:8px}.ai-nl input{flex:1;min-width:180px;padding:8px 10px;border-radius:6px;border:1px solid #93c5fd}.ai-nl button{padding:8px 14px;border:0;border-radius:6px;background:#1d4ed8;color:#fff}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const form=root.querySelector('[data-form]'); const msg=root.querySelector('[data-msg]');
let busy=false;
function paint(params){ setText(root.querySelector('[data-title]'), params?.title||''); }
form?.addEventListener('submit', async (e)=>{
  e.preventDefault(); if(busy) return;
  const email=String(new FormData(form).get('email')||'').trim();
  if(!email.includes('@')){ if(msg){ msg.hidden=false; msg.textContent='Invalid email'; } return; }
  busy=true;
  const payload={ email };
  const tid=String(context.params?.emailTemplateId||'').trim();
  if(tid) payload.emailTemplateId=tid;
  try{
    const res=await sdk.newsletter.subscribe(payload,{signal});
    if(msg){ msg.hidden=false; msg.textContent=res?.status==='already_subscribed'?'Already subscribed':'Subscribed'; }
  }catch{ if(msg){ msg.hidden=false; msg.textContent='Failed'; } }
  finally{ busy=false; }
},{signal});
paint(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(paint);
`,
  },
];
