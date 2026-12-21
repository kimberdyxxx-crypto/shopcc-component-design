/** 第 1 批续：页脚、展示、信任、订阅 */

import { SOCIAL_ICON_MAP, SOCIAL_ICON_CHOICES } from './social-icons.mjs';

const LB = {
  short: { desktop: { width: '100%', height: 100 }, tablet: { width: '100%', height: 110 }, mobile: { width: '100%', height: 130 } },
  mid: { desktop: { width: '100%', height: 320 }, tablet: { width: '100%', height: 360 }, mobile: { width: '100%', height: 420 } },
  hero: { desktop: { width: '100%', height: 480 }, tablet: { width: '100%', height: 520 }, mobile: { width: '100%', height: 640 } },
  foot: { desktop: { width: '100%', height: 220 }, tablet: { width: '100%', height: 260 }, mobile: { width: '100%', height: 360 } },
};

const menuField = {
  menuNavigationId: {
    type: 'string',
    title: '商店菜单',
    default: '',
    'x-editor': { control: 'select', options: 'getMenuNavigations' },
  },
};

const linkItem = {
  type: 'object',
  properties: {
    label: { type: 'string', title: '文案' },
    href: { type: 'string', title: '链接' },
    image: { type: 'string', title: '图片', 'x-editor': { control: 'image' } },
    text: { type: 'string', title: '说明' },
  },
};

const logoDesktopField = {
  type: 'integer',
  title: '电脑端标志尺寸（px）',
  default: 40,
  minimum: 16,
  maximum: 300,
  'x-editor': { inputWidth: 'narrow', unit: 'px' },
};

const logoMobileField = {
  type: 'integer',
  title: '手机端标志尺寸（px）',
  default: 28,
  minimum: 16,
  maximum: 300,
  'x-editor': { inputWidth: 'narrow', unit: 'px' },
};

const defaultSocialLinks = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
];

const socialIconKeys = Object.keys(SOCIAL_ICON_MAP);

const socialLinksField = {
  type: 'array',
  title: '社交媒体',
  default: defaultSocialLinks,
  maxItems: 12,
  'x-editor': { collapsible: true, itemTitleField: 'label', itemLabel: '社媒账号' },
  items: {
    type: 'object',
    default: { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
    'x-editor': { propertyOrder: ['label', 'href', 'icon'] },
    properties: {
      label: { type: 'string', title: '显示名称', default: 'Instagram' },
      href: { type: 'string', title: '社交主页链接', default: 'https://www.instagram.com/', 'x-editor': { control: 'link' } },
      icon: {
        type: 'string',
        title: '图标',
        default: 'instagram',
        enum: socialIconKeys,
        'x-editor': { control: 'image-select', choices: SOCIAL_ICON_CHOICES },
      },
    },
  },
};

export const batch1More = [
  {
    batch: 1,
    acceptanceRef: 'v2-default-footer',
    componentKey: 'ai-checklist-footer',
    componentName: 'AI-默认页脚',
    description: '共享页脚：栏目菜单或手填链接、联系方式；可选嵌入订阅与 subscription-form-after。',
    category: '页脚',
    functions: ['footer', 'subscription'],
    loadingBox: LB.foot,
    propertyOrder: ['logoUrl', 'logoDesktopSize', 'logoMobileSize', 'menuNavigationId', 'columns', 'socialLinks', 'contact', 'copyright', 'enableSubscribe', 'subscribeTitle'],
    defaultParams: {
      logoUrl: '',
      logoDesktopSize: 40,
      logoMobileSize: 28,
      menuNavigationId: '',
      columns: [{ title: 'Help', links: [{ label: 'Contact', href: '/article/contact-us' }] }],
      socialLinks: defaultSocialLinks,
      contact: 'support@example.com',
      copyright: '© Store',
      enableSubscribe: false,
      subscribeTitle: 'Newsletter',
    },
    properties: {
      logoUrl: { type: ['string', 'null'], title: '品牌标志图片', default: '', 'x-editor': { control: 'image' } },
      logoDesktopSize: logoDesktopField,
      logoMobileSize: logoMobileField,
      ...menuField,
      columns: {
        type: 'array',
        title: '手填栏目',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string', title: '栏目标题' },
            links: { type: 'array', title: '栏目链接', items: linkItem },
          },
        },
      },
      socialLinks: socialLinksField,
      contact: { type: 'string', title: '联系方式', default: '' },
      copyright: { type: 'string', title: '版权', default: '' },
      enableSubscribe: { type: 'boolean', title: '嵌入订阅', default: false },
      subscribeTitle: { type: 'string', title: '订阅标题', default: 'Newsletter' },
    },
    htmlCode: `<footer class="ai-ft" data-storefront-footer>
  <div class="ai-ft__brand"><a data-home><img data-logo hidden alt=""/><span data-brand></span></a></div>
  <div class="ai-ft__grid" data-columns></div>
  <ul class="ai-ft__social" data-social></ul>
  <div class="ai-ft__meta"><p data-contact></p><p data-copy></p></div>
  <div class="ai-ft__sub" data-sub hidden>
    <h3 data-sub-title></h3>
    <form data-sub-form novalidate>
      <label><span class="ai-sr">Email</span><input type="email" name="email" required autocomplete="email" placeholder="Email"/></label>
      <button type="submit">Subscribe</button>
      <p class="ai-ft__msg" data-sub-msg hidden></p>
    </form>
    <div data-plugin-slot="subscription-form-after"></div>
  </div>
</footer>`,
    cssCode: `
.ai-ft{background:#111;color:#f3f4f6;padding:36px 20px 28px;font-family:system-ui,sans-serif}
.ai-ft__brand{max-width:1100px;margin:0 auto 20px}
.ai-ft__brand a{display:inline-flex;align-items:center;gap:10px;color:inherit;text-decoration:none;font-weight:700;letter-spacing:.04em}
.ai-ft__brand img{height:var(--logo-h-desktop,40px);width:auto;display:block}
.ai-ft__social{display:flex;flex-wrap:wrap;gap:10px;list-style:none;max-width:1100px;margin:0 auto 20px;padding:0}
.ai-ft__social a{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;margin:0;border:1px solid #333;border-radius:999px;color:#f3f4f6}
.ai-ft__social a:hover{background:#1f1f1f}
.ai-ft__social svg{width:20px;height:20px;display:block}
.ai-ft__grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:24px;max-width:1100px;margin:0 auto 24px}
.ai-ft h4{margin:0 0 10px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#9ca3af}
.ai-ft a{display:block;color:#e5e7eb;text-decoration:none;font-size:14px;margin:0 0 6px}
.ai-ft__meta{max-width:1100px;margin:0 auto;font-size:13px;color:#9ca3af}
.ai-ft__sub{max-width:420px;margin:24px auto 0;padding-top:16px;border-top:1px solid #333}
.ai-ft__sub form{display:flex;flex-wrap:wrap;gap:8px}
.ai-ft__sub input{flex:1;min-width:160px;padding:8px 10px;border-radius:6px;border:1px solid #444;background:#1a1a1a;color:#fff}
.ai-ft__sub button{padding:8px 14px;border:0;border-radius:6px;background:#f3f4f6;color:#111;cursor:pointer}
.ai-ft__msg{width:100%;margin:8px 0 0;font-size:13px}
.ai-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
@media(max-width:767.98px){.ai-ft__brand img{height:var(--logo-h-mobile,28px)}}
`,
    jsBody: `
const root = context.root; const sdk = context.sdk; const signal = context.signal;
const read = (p) => p || context.params || {};
const ICONS = ${JSON.stringify(SOCIAL_ICON_MAP)};
let seq = 0;
function renderColumns(cols) {
  const box = root.querySelector('[data-columns]');
  if (!box) return;
  box.replaceChildren();
  for (const col of cols || []) {
    const section = document.createElement('section');
    const h = document.createElement('h4');
    h.textContent = col.title || '';
    section.append(h);
    for (const link of col.links || []) {
      const a = document.createElement('a');
      a.textContent = link.label || '';
      section.append(a);
      bindAnyLink(sdk, a, link.href || '', signal);
    }
    box.append(section);
  }
}
function socialSvg(icon) {
  const def = ICONS[icon];
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', def.viewBox || '0 0 24 24');
  svg.setAttribute('fill', 'currentColor');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', def.path);
  svg.append(path);
  return svg;
}
function renderSocial(list) {
  const box = root.querySelector('[data-social]');
  if (!box) return;
  box.replaceChildren();
  for (const item of Array.isArray(list) ? list : []) {
    const def = ICONS[item.icon];
    if (!def) continue;
    let url;
    try { url = new URL(String(item.href || '').trim()); } catch { continue; }
    if (!['http:', 'https:'].includes(url.protocol)) continue;
    const li = document.createElement('li');
    const a = document.createElement('a');
    const name = String(item.label || def.label || item.icon);
    a.href = url.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', name);
    a.title = name;
    a.append(socialSvg(item.icon));
    li.append(a);
    box.append(li);
  }
  box.hidden = !box.childElementCount;
}
function applyLogo(params, shopInfo) {
  const footer = root.querySelector('.ai-ft');
  const size = (value, fallback) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(300, Math.max(16, Math.round(n))) : fallback;
  };
  if (footer) {
    footer.style.setProperty('--logo-h-desktop', size(params.logoDesktopSize, 40) + 'px');
    footer.style.setProperty('--logo-h-mobile', size(params.logoMobileSize, 28) + 'px');
  }
  const brandName = shopInfo?.name || 'Store';
  setText(root.querySelector('[data-brand]'), brandName);
  const logo = root.querySelector('[data-logo]');
  const logoUrl = withImageWidth(params.logoUrl || shopInfo?.favicon?.url || '', 128);
  if (logo) {
    if (logoUrl) {
      logo.hidden = false;
      logo.src = logoUrl;
      logo.alt = brandName;
    } else {
      logo.hidden = true;
      logo.removeAttribute('src');
    }
  }
  bindAnyLink(sdk, root.querySelector('[data-home]'), '/', signal);
}
function menuToColumns(menu) {
  return (menu || []).map((node) => ({
    title: node.text || node.title || node.name || '',
    links: (node.children && node.children.length
      ? node.children
      : [{ text: node.text, resolvedLink: node.resolvedLink || node.link }]
    ).map((c) => ({ label: c.text || c.title || c.name || '', href: c.resolvedLink || c.link || c.href || '' })),
  }));
}
async function boot(params) {
  const my = ++seq;
  let shopInfo = null;
  if (sdk.shop?.info) { try { shopInfo = await sdk.shop.info({ signal }); } catch { shopInfo = null; } }
  if (my !== seq || signal.aborted) return;
  applyLogo(params, shopInfo);
  renderSocial(params.socialLinks);
  setText(root.querySelector('[data-contact]'), params.contact || '');
  setText(root.querySelector('[data-copy]'), params.copyright || '');
  let cols = Array.isArray(params.columns) ? params.columns : [];
  const id = String(params.menuNavigationId || '').trim();
  if (id && sdk.navigationData?.get) {
    try {
      const res = await sdk.navigationData.get({ id }, { signal });
      if (my !== seq) return;
      cols = menuToColumns(res?.menu);
    } catch { /* 手填 */ }
  }
  if (my !== seq) return;
  renderColumns(cols);
  const sub = root.querySelector('[data-sub]');
  if (sub) sub.hidden = !params.enableSubscribe;
  setText(root.querySelector('[data-sub-title]'), params.subscribeTitle || '');
}
const form = root.querySelector('[data-sub-form]');
const msg = root.querySelector('[data-sub-msg]');
let submitting = false;
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (submitting || !read().enableSubscribe) return;
  const email = String(new FormData(form).get('email') || '').trim();
  if (!email || !email.includes('@')) {
    if (msg) { msg.hidden = false; msg.textContent = 'Enter a valid email.'; }
    return;
  }
  submitting = true;
  form.querySelector('button')?.setAttribute('disabled', 'true');
  try {
    const res = await sdk.newsletter.subscribe({ email }, { signal });
    if (msg) {
      msg.hidden = false;
      msg.textContent = res?.status === 'already_subscribed' ? 'Already subscribed.' : 'Subscribed.';
    }
  } catch {
    if (msg) { msg.hidden = false; msg.textContent = 'Failed. Try again.'; }
  } finally {
    submitting = false;
    form.querySelector('button')?.removeAttribute('disabled');
  }
}, { signal });
await boot(read());
if (typeof context.onParamsChange === 'function') context.onParamsChange((p) => boot(read(p)));
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-footer',
    componentKey: 'ai-checklist-classic-footer',
    componentName: 'AI-经典页脚',
    description: '经典页脚：商店菜单或手填栏目，提供 data-storefront-footer 锚点。',
    category: '页脚',
    functions: ['footer'],
    loadingBox: LB.foot,
    propertyOrder: ['logoUrl', 'logoDesktopSize', 'logoMobileSize', 'menuNavigationId', 'columns', 'socialLinks', 'copyright'],
    defaultParams: {
      logoUrl: '',
      logoDesktopSize: 40,
      logoMobileSize: 28,
      menuNavigationId: '',
      columns: [{ title: 'Policies', links: [{ label: 'Shipping', href: '/article/shipping-policy' }] }],
      socialLinks: defaultSocialLinks,
      copyright: '© Store',
    },
    properties: {
      logoUrl: { type: ['string', 'null'], title: '品牌标志图片', default: '', 'x-editor': { control: 'image' } },
      logoDesktopSize: logoDesktopField,
      logoMobileSize: logoMobileField,
      ...menuField,
      columns: {
        type: 'array',
        title: '手填栏目',
        items: {
          type: 'object',
          properties: {
            title: { type: 'string', title: '标题' },
            links: { type: 'array', title: '栏目链接', items: linkItem },
          },
        },
      },
      socialLinks: socialLinksField,
      copyright: { type: 'string', title: '版权' },
    },
    htmlCode: `<footer class="ai-cft" data-storefront-footer><div class="ai-cft__brand"><a data-home><img data-logo hidden alt=""/><span data-brand></span></a></div><div data-cols></div><ul class="ai-cft__social" data-social></ul><p data-copy></p></footer>`,
    cssCode: `.ai-cft{padding:28px 18px;background:#f8fafc;border-top:1px solid #e2e8f0;font-family:system-ui,sans-serif;color:#0f172a}.ai-cft__brand{max-width:1000px;margin:0 auto 16px}.ai-cft__brand a{display:inline-flex;align-items:center;gap:10px;color:inherit;text-decoration:none;font-weight:700;margin:0}.ai-cft__brand img{height:var(--logo-h-desktop,40px);width:auto;display:block}.ai-cft [data-cols]{display:flex;flex-wrap:wrap;gap:28px;max-width:1000px;margin:0 auto 16px}.ai-cft section h4{margin:0 0 8px;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:#64748b}.ai-cft a{display:block;color:#0f172a;text-decoration:none;margin:0 0 4px;font-size:14px}.ai-cft__social{display:flex;flex-wrap:wrap;gap:10px;list-style:none;max-width:1000px;margin:0 auto 16px;padding:0}.ai-cft__social a{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;margin:0;border:1px solid #e2e8f0;border-radius:999px}.ai-cft__social svg{width:18px;height:18px;display:block}.ai-cft [data-copy]{max-width:1000px;margin:0 auto;font-size:12px;color:#64748b}@media(max-width:767.98px){.ai-cft__brand img{height:var(--logo-h-mobile,28px)}}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
const read=p=>p||context.params||{};
const ICONS = ${JSON.stringify(SOCIAL_ICON_MAP)};
let seq=0;
function paint(cols){
  const box=root.querySelector('[data-cols]'); if(!box)return;
  box.replaceChildren();
  for(const col of cols||[]){
    const s=document.createElement('section');
    const h=document.createElement('h4'); h.textContent=col.title||''; s.append(h);
    for(const l of col.links||[]){ const a=document.createElement('a'); a.textContent=l.label||''; s.append(a); bindAnyLink(sdk,a,l.href||'',signal);} 
    box.append(s);
  }
}
function socialSvg(icon){
  const def=ICONS[icon];
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox',def.viewBox||'0 0 24 24');
  svg.setAttribute('fill','currentColor');
  svg.setAttribute('aria-hidden','true');
  svg.setAttribute('focusable','false');
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',def.path);
  svg.append(path);
  return svg;
}
function paintSocial(list){
  const box=root.querySelector('[data-social]'); if(!box)return;
  box.replaceChildren();
  for(const item of Array.isArray(list)?list:[]){
    const def=ICONS[item.icon]; if(!def)continue;
    let url; try{ url=new URL(String(item.href||'').trim()); }catch{ continue; }
    if(!['http:','https:'].includes(url.protocol))continue;
    const li=document.createElement('li'), a=document.createElement('a');
    const name=String(item.label||def.label||item.icon);
    a.href=url.href; a.target='_blank'; a.rel='noopener noreferrer';
    a.setAttribute('aria-label',name); a.title=name;
    a.append(socialSvg(item.icon)); li.append(a); box.append(li);
  }
  box.hidden=!box.childElementCount;
}
function paintBrand(params, shopInfo){
  const footer=root.querySelector('.ai-cft');
  const size=(value,fallback)=>{ const n=Number(value); return Number.isFinite(n)?Math.min(300,Math.max(16,Math.round(n))):fallback; };
  if(footer){ footer.style.setProperty('--logo-h-desktop',size(params.logoDesktopSize,40)+'px'); footer.style.setProperty('--logo-h-mobile',size(params.logoMobileSize,28)+'px'); }
  const brandName=shopInfo?.name||'Store';
  setText(root.querySelector('[data-brand]'), brandName);
  const logo=root.querySelector('[data-logo]');
  const logoUrl=withImageWidth(params.logoUrl||shopInfo?.favicon?.url||'',128);
  if(logo){ if(logoUrl){ logo.hidden=false; logo.src=logoUrl; logo.alt=brandName; } else { logo.hidden=true; logo.removeAttribute('src'); } }
  bindAnyLink(sdk, root.querySelector('[data-home]'), '/', signal);
}
async function boot(params){
  const my=++seq;
  let shopInfo=null;
  if(sdk.shop?.info){ try{ shopInfo=await sdk.shop.info({signal}); }catch{ shopInfo=null; } }
  if(my!==seq||signal.aborted)return;
  paintBrand(params, shopInfo);
  paintSocial(params.socialLinks);
  setText(root.querySelector('[data-copy]'), params.copyright||'');
  let cols=params.columns||[];
  const id=String(params.menuNavigationId||'').trim();
  if(id&&sdk.navigationData?.get){ try{ const res=await sdk.navigationData.get({id},{signal}); if(my!==seq)return; cols=(res?.menu||[]).map(n=>({title:n.text||n.title||'',links:(n.children||[{resolvedLink:n.resolvedLink||n.link,text:n.text}]).map(c=>({label:c.text||c.title||'',href:c.resolvedLink||c.link||''}))}));}catch{}}
  if(my!==seq)return; paint(cols);
}
await boot(read());
if(typeof context.onParamsChange==='function') context.onParamsChange(p=>boot(read(p)));
`,
  },

  {
    batch: 1,
    acceptanceRef: 'v2-default-notice',
    componentKey: 'ai-checklist-notice',
    componentName: 'AI-默认通知',
    description: '顶部通知条：文案与可选站内/外链；空内容不占区域。',
    category: '公告栏',
    functions: ['display'],
    loadingBox: LB.short,
    propertyOrder: ['enabled', 'text', 'link'],
    defaultParams: { enabled: true, text: 'Free shipping on orders over $50', link: '/collections/all' },
    properties: {
      enabled: { type: 'boolean', title: '显示', default: true },
      text: { type: 'string', title: '文案', default: '' },
      link: { type: 'string', title: '链接', default: '' },
    },
    htmlCode: `<aside class="ai-ntc" data-root hidden><a data-link><span data-text></span></a></aside>`,
    cssCode: `.ai-ntc{background:#172326;color:#fff;text-align:center;padding:8px 12px;font-family:system-ui,sans-serif;font-size:13px}.ai-ntc a{color:inherit;text-decoration:none}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const box=root.querySelector('[data-root]');
  const text=String(params?.text||'').trim();
  const on=!!params?.enabled && !!text;
  if(box) box.hidden=!on;
  if(!on) return;
  setText(root.querySelector('[data-text]'), text);
  bindAnyLink(sdk, root.querySelector('[data-link]'), params.link||'', signal);
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-top-banner',
    componentKey: 'ai-checklist-top-banner',
    componentName: 'AI-顶部公告',
    description: '可关闭顶部公告，支持多条切换与键盘关闭。',
    category: '公告栏',
    functions: ['display'],
    loadingBox: LB.short,
    propertyOrder: ['items', 'dismissible', 'rotateSeconds'],
    defaultParams: {
      items: [{ text: 'New season drop', link: '/collections/all' }],
      dismissible: true,
      rotateSeconds: 0,
    },
    properties: {
      items: { type: 'array', title: '公告', items: linkItem },
      dismissible: { type: 'boolean', title: '可关闭', default: true },
      rotateSeconds: { type: 'number', title: '轮播秒数(0关闭)', default: 0 },
    },
    htmlCode: `<aside class="ai-ban" data-root><p data-text></p><a data-link hidden></a><button type="button" data-close hidden aria-label="Close">×</button></aside>`,
    cssCode: `.ai-ban{display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 36px;background:#fef3c7;color:#78350f;font-family:system-ui,sans-serif;position:relative}.ai-ban a{color:inherit}.ai-ban button{position:absolute;right:10px;top:50%;transform:translateY(-50%);border:0;background:transparent;font-size:18px;cursor:pointer;color:inherit}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let idx=0, timer=null, dismissed=false;
function clearTimer(){ if(timer){ clearInterval(timer); timer=null; } }
function show(params){
  const items=Array.isArray(params.items)?params.items:[];
  const box=root.querySelector('[data-root]');
  if(dismissed||!items.length){ if(box) box.hidden=true; clearTimer(); return; }
  if(box) box.hidden=false;
  const item=items[idx % items.length]||{};
  setText(root.querySelector('[data-text]'), item.text||item.label||'');
  const a=root.querySelector('[data-link]');
  const href=item.href||item.link||'';
  if(a){ a.hidden=!href; a.textContent=href?'Learn more':''; bindAnyLink(sdk,a,href,signal); }
  const close=root.querySelector('[data-close]');
  if(close) close.hidden=!params.dismissible;
}
function boot(params){
  clearTimer(); idx=0; show(params);
  const sec=Number(params.rotateSeconds)||0;
  if(sec>0 && (params.items||[]).length>1){
    timer=setInterval(()=>{ idx+=1; show(params); }, sec*1000);
  }
}
root.querySelector('[data-close]')?.addEventListener('click',()=>{ dismissed=true; boot(context.params||{}); },{signal});
context.onCleanup(()=>clearTimer());
boot(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange((p)=>{ dismissed=false; boot(p||{}); });
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-marquee',
    componentKey: 'ai-checklist-marquee',
    componentName: 'AI-滚动字幕',
    description: '横向滚动字幕，尊重 prefers-reduced-motion，销毁时释放动画。',
    category: '公告栏',
    functions: ['display'],
    loadingBox: LB.short,
    propertyOrder: ['text', 'speed', 'link'],
    defaultParams: { text: 'Quality materials · Fair pricing · Fast shipping', speed: 40, link: '' },
    properties: {
      text: { type: 'string', title: '文案' },
      speed: { type: 'number', title: '速度(秒/圈)', default: 40 },
      link: { type: 'string', title: '链接' },
    },
    htmlCode: `<div class="ai-mq" data-root><div class="ai-mq__track" data-track><a data-link><span data-text></span><span data-text-dup aria-hidden="true"></span></a></div></div>`,
    cssCode: `.ai-mq{overflow:hidden;background:#0b1020;color:#e2e8f0;padding:12px 0;font-family:ui-monospace,monospace}.ai-mq__track{display:flex;width:max-content;animation:ai-mq-move var(--ai-mq-speed,40s) linear infinite}.ai-mq a{display:flex;gap:48px;color:inherit;text-decoration:none;padding:0 24px;white-space:nowrap}@keyframes ai-mq-move{from{transform:translateX(0)}to{transform:translateX(-50%)}}@media(prefers-reduced-motion:reduce){.ai-mq__track{animation:none}}`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
function render(params){
  const text=String(params?.text||'');
  setText(root.querySelector('[data-text]'), text);
  setText(root.querySelector('[data-text-dup]'), text);
  const speed=Math.max(10, Number(params?.speed)||40);
  root.querySelector('[data-root]')?.style.setProperty('--ai-mq-speed', speed+'s');
  bindAnyLink(sdk, root.querySelector('[data-link]'), params?.link||'', signal);
}
render(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(render);
`,
  },

  {
    batch: 1,
    acceptanceRef: 'v2-default-hero',
    componentKey: 'ai-checklist-hero',
    componentName: 'AI-默认主图',
    description: '主图/轮播：双端图片、文字遮罩浓度、对齐、标题字号、文字颜色、按钮样式、圆点、自动播放与画面比例均可配置；图片保持原色。',
    category: '主图',
    functions: ['display'],
    loadingBox: LB.hero,
    propertyOrder: ['slides', 'scrimOpacity', 'align', 'titleSize', 'textColor', 'ctaStyle', 'desktopRatio', 'contentMaxWidth', 'showDots', 'autoplaySeconds'],
    defaultParams: {
      scrimOpacity: 35,
      align: 'center',
      titleSize: 48,
      textColor: '#ffffff',
      ctaStyle: 'solid',
      desktopRatio: '16/9',
      contentMaxWidth: 640,
      showDots: true,
      autoplaySeconds: 0,
      slides: [{
        title: 'New arrivals',
        subtitle: 'Explore the latest collection',
        desktopImage: '',
        mobileImage: '',
        primaryText: 'Shop now',
        primaryLink: '/collections/all',
      }],
    },
    properties: {
      slides: {
        type: 'array',
        title: '幻灯片',
        default: [{
          title: 'New arrivals',
          subtitle: 'Explore the latest collection',
          desktopImage: '',
          mobileImage: '',
          primaryText: 'Shop now',
          primaryLink: '/collections/all',
        }],
        items: {
          type: 'object',
          properties: {
            title: { type: 'string', title: '标题' },
            subtitle: { type: 'string', title: '副标题' },
            desktopImage: { type: 'string', title: '电脑端图片', 'x-editor': { control: 'image' } },
            mobileImage: { type: 'string', title: '手机端图片', 'x-editor': { control: 'image' } },
            primaryText: { type: 'string', title: '按钮文案' },
            primaryLink: { type: 'string', title: '按钮链接' },
          },
        },
      },
      scrimOpacity: {
        type: 'integer',
        title: '文字遮罩浓度（%）',
        default: 35,
        minimum: 0,
        maximum: 70,
        'x-editor': { inputWidth: 'narrow', unit: '%' },
      },
      align: {
        type: 'string',
        title: '文字对齐',
        default: 'center',
        enum: ['center', 'left'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '居中', value: 'center' },
            { label: '靠左', value: 'left' },
          ],
        },
      },
      titleSize: {
        type: 'integer',
        title: '标题字号',
        default: 48,
        minimum: 20,
        maximum: 72,
        'x-editor': { inputWidth: 'narrow', unit: 'px' },
      },
      textColor: {
        type: 'string',
        title: '文字颜色',
        default: '#ffffff',
        'x-editor': { control: 'color' },
      },
      ctaStyle: {
        type: 'string',
        title: '按钮样式',
        default: 'solid',
        enum: ['solid', 'outline'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '实心', value: 'solid' },
            { label: '描边', value: 'outline' },
          ],
        },
      },
      desktopRatio: {
        type: 'string',
        title: '电脑端画面比例',
        default: '16/9',
        enum: ['16/9', '21/9', '4/3'],
        'x-editor': {
          control: 'select',
          choices: [
            { label: '16:9（默认）', value: '16/9' },
            { label: '21:9 宽幅', value: '21/9' },
            { label: '4:3', value: '4/3' },
          ],
        },
      },
      contentMaxWidth: {
        type: 'integer',
        title: '文字区最大宽度',
        default: 640,
        minimum: 320,
        maximum: 1200,
        'x-editor': { inputWidth: 'narrow', unit: 'px' },
      },
      showDots: { type: 'boolean', title: '显示切换圆点', default: true },
      autoplaySeconds: {
        type: 'number',
        title: '自动播放秒数（0 关闭）',
        default: 0,
        minimum: 0,
        maximum: 60,
        'x-editor': { inputWidth: 'narrow', unit: 's' },
      },
    },
    htmlCode: `<section class="ai-hero" data-root>
  <div class="ai-hero__media"><img data-desk alt=""/><img data-mob alt=""/></div>
  <div class="ai-hero__copy"><h2 data-title></h2><p data-sub></p><a data-cta hidden></a></div>
  <div class="ai-hero__dots" data-dots></div>
</section>`,
    cssCode: `
.ai-hero{position:relative;min-height:420px;aspect-ratio:var(--hero-ratio,16/9);background:#111;color:var(--hero-fg,#fff);font-family:Georgia,serif;overflow:hidden;--hero-scrim:.35}
.ai-hero__media{position:absolute;inset:0}
.ai-hero__media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center}
.ai-hero__media img[data-mob]{display:none}
.ai-hero__copy{position:relative;z-index:1;max-width:var(--hero-maxw,640px);padding:72px 24px;margin:0 auto;text-align:center}
.ai-hero[data-align="left"] .ai-hero__copy{margin:0;text-align:left;padding-left:6vw}
.ai-hero__copy::before{content:"";position:absolute;inset:-6% -8%;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at center,rgba(0,0,0,var(--hero-scrim)) 0%,rgba(0,0,0,calc(var(--hero-scrim) * .6)) 55%,transparent 78%)}
.ai-hero h2{margin:0 0 12px;font-size:clamp(24px,5vw,var(--hero-title,48px));text-shadow:0 1px 12px rgba(0,0,0,.32)}
.ai-hero p{margin:0 0 20px;opacity:.9}
.ai-hero a{display:inline-block;padding:10px 18px;background:#fff;color:#111;text-decoration:none;border-radius:999px;transition:transform .18s ease,opacity .18s ease}
.ai-hero a:active{transform:scale(.97)}
.ai-hero[data-cta-style="outline"] a{background:transparent;color:inherit;border:1px solid currentColor}
.ai-hero__dots{position:absolute;left:0;right:0;bottom:16px;display:flex;gap:8px;justify-content:center;z-index:2}
.ai-hero[data-dots="off"] .ai-hero__dots{display:none}
@media (prefers-reduced-motion:reduce){.ai-hero a{transition:none}.ai-hero a:active{transform:none}}
.ai-hero__dots button{width:8px;height:8px;border-radius:50%;border:0;background:#ffffff88;cursor:pointer}
.ai-hero__dots button[aria-current="true"]{background:#fff}
@media(max-width:767.98px){.ai-hero{aspect-ratio:4/5;min-height:560px}.ai-hero__media img[data-desk]{display:none}.ai-hero__media img[data-mob]{display:block}}
`,
    jsBody: `
const root=context.root,sdk=context.sdk,signal=context.signal;
let idx=0, timer=null;
function clear(){ if(timer){ clearInterval(timer); timer=null; } }
function paint(params){
  const slides=Array.isArray(params?.slides)?params.slides:[];
  const slide=slides[idx]||{};
  setText(root.querySelector('[data-title]'), slide.title||'');
  setText(root.querySelector('[data-sub]'), slide.subtitle||'');
  const desk=root.querySelector('[data-desk]');
  const mob=root.querySelector('[data-mob]');
  // 手机端未单独上传时，沿用电脑端图片并在 4/5 手机比例下 object-fit:cover 裁切。
  const dUrl=withImageWidth(slide.desktopImage||slide.mobileImage||'', 1600);
  const mUrl=withImageWidth(slide.mobileImage||slide.desktopImage||'', 960);
  if(desk){ if(dUrl){ desk.src=dUrl; desk.alt=slide.title||''; } else { desk.removeAttribute('src'); desk.alt=''; } }
  if(mob){ if(mUrl){ mob.src=mUrl; mob.alt=slide.title||''; } else { mob.removeAttribute('src'); mob.alt=''; } }
  const cta=root.querySelector('[data-cta]');
  if(cta){
    const label=slide.primaryText||'';
    const href=slide.primaryLink||'';
    cta.hidden=!label||!href;
    cta.textContent=label;
    bindAnyLink(sdk,cta,href,signal);
  }
  const dots=root.querySelector('[data-dots]');
  if(dots){
    dots.replaceChildren();
    slides.forEach((_,i)=>{
      const b=document.createElement('button');
      b.type='button';
      b.setAttribute('aria-label','Slide '+(i+1));
      if(i===idx) b.setAttribute('aria-current','true');
      b.addEventListener('click',()=>{ idx=i; paint(params); },{signal});
      dots.append(b);
    });
  }
}
function syncStyle(params){
  const p=params||{};
  const scrim=Number(p.scrimOpacity);
  // 遮罩只压文字所在的局部区域，不给整张图套同色彩罩。
  const pct=Number.isFinite(scrim)?Math.max(0,Math.min(70,scrim)):35;
  root.style.setProperty('--hero-scrim',(pct/100).toFixed(2));
  const ts=Number(p.titleSize);
  root.style.setProperty('--hero-title',(Number.isFinite(ts)?Math.max(20,Math.min(72,ts)):48)+'px');
  const mw=Number(p.contentMaxWidth);
  root.style.setProperty('--hero-maxw',(Number.isFinite(mw)?Math.max(320,Math.min(1200,mw)):640)+'px');
  const ratio=['16/9','21/9','4/3'].includes(p.desktopRatio)?p.desktopRatio:'16/9';
  root.style.setProperty('--hero-ratio',ratio);
  const fg=String(p.textColor||'').trim();
  if(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(fg)) root.style.setProperty('--hero-fg',fg);
  else root.style.removeProperty('--hero-fg');
  root.setAttribute('data-align',p.align==='left'?'left':'center');
  root.setAttribute('data-cta-style',p.ctaStyle==='outline'?'outline':'solid');
  root.setAttribute('data-dots',p.showDots===false?'off':'on');
}
function boot(params){
  clear(); idx=0; syncStyle(params); paint(params);
  const slides=params?.slides||[];
  const secs=Number(params?.autoplaySeconds)||0;
  if(slides.length>1 && secs>=2){ timer=setInterval(()=>{ idx=(idx+1)%slides.length; paint(params); }, Math.min(60, secs)*1000); }
}
context.onCleanup(clear);
boot(context.params||{});
if(typeof context.onParamsChange==='function') context.onParamsChange(boot);
`,
  },
];
