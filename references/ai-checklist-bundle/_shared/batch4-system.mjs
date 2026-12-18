/**
 * 第 4 批：404 / 维护系统页。
 */

const LB = {
  page: {
    desktop: { width: '100%', height: 360 },
    tablet: { width: '100%', height: 400 },
    mobile: { width: '100%', height: 440 },
  },
};

const css = `
.ai-sys{padding:48px 16px;font-family:system-ui,sans-serif;color:#0f172a;text-align:center;max-width:640px;margin:0 auto}
.ai-sys h1{margin:0 0 10px;font-size:32px}
.ai-sys p{margin:0 0 18px;color:#64748b;font-size:15px;line-height:1.5}
.ai-sys__actions{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.ai-sys a{padding:10px 14px;border-radius:8px;text-decoration:none;background:#0f172a;color:#fff}
.ai-sys a[data-secondary]{background:#e2e8f0;color:#0f172a}
.ai-sys__contact{margin-top:18px;font-size:13px;color:#475569}
`;

export const batch4System = [
  {
    batch: 4,
    acceptanceRef: 'classic-not-found',
    componentKey: 'ai-checklist-not-found',
    componentName: 'AI-经典404',
    description: '404 主体：页面不存在提示与返回首页/继续浏览入口。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['not-found'],
    loadingBox: LB.page,
    propertyOrder: ['title', 'message', 'homeLabel', 'homePath', 'browseLabel', 'browsePath'],
    defaultParams: {
      title: 'Page not found',
      message: 'The page you requested does not exist.',
      homeLabel: 'Back to home',
      homePath: '/',
      browseLabel: 'Continue shopping',
      browsePath: '/products',
    },
    properties: {
      title: { type: 'string', title: '标题', default: 'Page not found' },
      message: { type: 'string', title: '说明', default: 'The page you requested does not exist.', 'x-editor': { control: 'textarea' } },
      homeLabel: { type: 'string', title: '首页按钮文案', default: 'Back to home' },
      homePath: { type: 'string', title: '首页路径', default: '/' },
      browseLabel: { type: 'string', title: '浏览按钮文案', default: 'Continue shopping' },
      browsePath: { type: 'string', title: '浏览路径', default: '/products' },
    },
    htmlCode: `<section class="ai-sys">
  <h1 data-title></h1>
  <p data-message></p>
  <div class="ai-sys__actions">
    <a data-home href="/"></a>
    <a data-browse data-secondary href="/"></a>
  </div>
</section>`,
    cssCode: css,
    jsBody: `
const root=context.root, sdk=context.sdk, signal=context.signal;
const read=()=>context.params||{};
function paint(){
  const p=read();
  setText(root.querySelector('[data-title]'), p.title || 'Page not found');
  setText(root.querySelector('[data-message]'), p.message || '');
  const home=root.querySelector('[data-home]');
  const browse=root.querySelector('[data-browse]');
  if(home){ home.textContent=p.homeLabel || 'Back to home'; bindAnyLink(sdk, home, p.homePath || '/', signal); }
  if(browse){ browse.textContent=p.browseLabel || 'Continue shopping'; bindAnyLink(sdk, browse, p.browsePath || '/products', signal); }
}
paint();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>paint());
`,
  },
  {
    batch: 4,
    acceptanceRef: 'classic-maintenance',
    componentKey: 'ai-checklist-maintenance',
    componentName: 'AI-经典维护',
    description: '维护主体：静态公告与可选联系方式，无商品/结账依赖。',
    category: '页面组件',
    pageType: '其他页面',
    functions: ['maintenance'],
    loadingBox: LB.page,
    propertyOrder: ['title', 'message', 'contactEmail', 'contactPhone', 'homeLabel', 'homePath'],
    defaultParams: {
      title: 'We will be back soon',
      message: 'The store is temporarily under maintenance.',
      contactEmail: '',
      contactPhone: '',
      homeLabel: '',
      homePath: '/',
    },
    properties: {
      title: { type: 'string', title: '标题', default: 'We will be back soon' },
      message: { type: 'string', title: '说明', default: 'The store is temporarily under maintenance.', 'x-editor': { control: 'textarea' } },
      contactEmail: { type: 'string', title: '联系邮箱', default: '' },
      contactPhone: { type: 'string', title: '联系电话', default: '' },
      homeLabel: { type: 'string', title: '可选站内入口文案', default: '' },
      homePath: { type: 'string', title: '可选站内入口路径', default: '/' },
    },
    htmlCode: `<section class="ai-sys">
  <h1 data-title></h1>
  <p data-message></p>
  <div class="ai-sys__contact" data-contact></div>
  <div class="ai-sys__actions">
    <a data-home hidden href="/"></a>
  </div>
</section>`,
    cssCode: css,
    jsBody: `
const root=context.root, sdk=context.sdk, signal=context.signal;
const read=()=>context.params||{};
function paint(){
  const p=read();
  setText(root.querySelector('[data-title]'), p.title || 'We will be back soon');
  setText(root.querySelector('[data-message]'), p.message || '');
  const parts=[];
  if(p.contactEmail) parts.push('Email: '+p.contactEmail);
  if(p.contactPhone) parts.push('Phone: '+p.contactPhone);
  setText(root.querySelector('[data-contact]'), parts.join(' · '));
  const home=root.querySelector('[data-home]');
  if(home){
    const label=String(p.homeLabel||'').trim();
    home.hidden=!label;
    if(label){ home.textContent=label; bindAnyLink(sdk, home, p.homePath || '/', signal); }
  }
}
paint();
if(typeof context.onParamsChange==='function') context.onParamsChange(()=>paint());
`,
  },
];
