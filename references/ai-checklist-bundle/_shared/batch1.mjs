/**
 * 第 1 批：展示 / 导航 / 信任 / 订阅。
 * 对照 storefront-acceptance 逐组件节；Key 使用 ai-checklist-* 避免与系统件冲突。
 */

const LB = {
  short: {
    desktop: { width: '100%', height: 120 },
    tablet: { width: '100%', height: 120 },
    mobile: { width: '100%', height: 140 },
  },
  mid: {
    desktop: { width: '100%', height: 320 },
    tablet: { width: '100%', height: 360 },
    mobile: { width: '100%', height: 420 },
  },
  hero: {
    desktop: { width: '100%', height: 480 },
    tablet: { width: '100%', height: 520 },
    mobile: { width: '100%', height: 640 },
  },
  header: {
    desktop: { width: '100%', height: 72 },
    tablet: { width: '100%', height: 72 },
    mobile: { width: '100%', height: 64 },
  },
};

const menuField = {
  menuNavigationId: {
    type: 'string',
    title: '商店菜单',
    default: '',
    'x-editor': { control: 'select', options: 'getMenuNavigations' },
  },
};

function scopeCss(css) {
  return css;
}

export const batch1 = [
  {
    batch: 1,
    acceptanceRef: 'v2-default-header',
    componentKey: 'ai-checklist-header',
    componentName: 'AI-默认页头',
    description: '共享页头：品牌、商店菜单或手填链接、购物车角标与移动菜单；预留 header 宿主锚点与抽屉槽。',
    category: '页头',
    functions: ['header'],
    loadingBox: LB.header,
    propertyOrder: ['brandName', 'logoUrl', 'logoDesktopSize', 'logoMobileSize', 'menuNavigationId', 'manualLinks', 'showCart', 'showDrawerSlots', 'cartPath', 'homePath'],
    defaultParams: {
      brandName: 'Store',
      logoUrl: '',
      logoDesktopSize: 40,
      logoMobileSize: 28,
      menuNavigationId: '',
      manualLinks: [{ label: 'Shop all', href: '/collections/all' }],
      showCart: true,
      showDrawerSlots: false,
      cartPath: '/cart',
      homePath: '/',
    },
    properties: {
      brandName: { type: 'string', title: '品牌名', default: 'Store' },
      logoUrl: { type: ['string', 'null'], title: 'Logo', default: '', 'x-editor': { control: 'image' } },
      logoDesktopSize: { type: 'integer', title: '电脑端 Logo 大小（px）', default: 40, minimum: 16, maximum: 300, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      logoMobileSize: { type: 'integer', title: '手机端 Logo 大小（px）', default: 28, minimum: 16, maximum: 300, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      ...menuField,
      manualLinks: {
        type: 'array',
        title: '手填导航（未选菜单时）',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: '文案' },
            href: { type: 'string', title: '链接' },
          },
        },
      },
      showCart: { type: 'boolean', title: '显示购物车', default: true },
      showDrawerSlots: { type: 'boolean', title: '预留抽屉插槽', default: false },
      cartPath: { type: 'string', title: '购物车路径', default: '/cart' },
      homePath: { type: 'string', title: '首页路径', default: '/' },
    },
    htmlCode: `<header class="ai-hdr" data-storefront-header>
  <div class="ai-hdr__bar">
    <a class="ai-hdr__brand" data-home><img data-logo hidden alt=""/><span data-brand></span></a>
    <nav class="ai-hdr__nav" data-nav aria-label="Main"></nav>
    <div class="ai-hdr__actions">
      <a class="ai-hdr__cart" data-cart hidden><span>Cart</span><span class="ai-hdr__badge" data-badge hidden>0</span></a>
      <button type="button" class="ai-hdr__menu-btn" data-menu-btn aria-expanded="false" aria-controls="ai-hdr-panel">Menu</button>
    </div>
  </div>
  <div class="ai-hdr__panel" id="ai-hdr-panel" data-panel hidden>
    <nav data-nav-mobile aria-label="Mobile"></nav>
  </div>
  <div data-drawer-host hidden>
    <div data-plugin-slot="cart-drawer-items-after"></div>
    <div data-plugin-slot="cart-drawer-summary-after"></div>
  </div>
</header>`,
    cssCode: scopeCss(`
.ai-hdr{position:relative;z-index:20;background:#fff;border-bottom:1px solid #e5e7eb;font-family:Georgia,"Times New Roman",serif;color:#111}
.ai-hdr__bar{display:flex;align-items:center;gap:16px;padding:12px 20px;max-width:1200px;margin:0 auto}
.ai-hdr__brand{display:inline-flex;align-items:center;gap:10px;color:inherit;text-decoration:none;font-weight:700;letter-spacing:.04em}
.ai-hdr__brand img{height:var(--logo-h-desktop,40px);width:auto;display:block}
.ai-hdr__nav{display:flex;flex:1;flex-wrap:wrap;gap:14px;justify-content:center}
.ai-hdr__nav a,.ai-hdr__panel a{color:#222;text-decoration:none;font-size:14px}
.ai-hdr__actions{display:flex;align-items:center;gap:12px}
.ai-hdr__cart{display:inline-flex;align-items:center;gap:6px;text-decoration:none;color:inherit;font-size:14px}
.ai-hdr__badge{min-width:1.25rem;padding:0 5px;border-radius:999px;background:#111;color:#fff;font-size:11px;text-align:center}
.ai-hdr__menu-btn{display:none;border:1px solid #d1d5db;background:#fff;padding:6px 10px;border-radius:6px;cursor:pointer}
.ai-hdr__panel{padding:12px 20px 16px;border-top:1px solid #eee;background:#fafafa}
.ai-hdr__panel nav{display:flex;flex-direction:column;gap:10px}
@media(max-width:767.98px){.ai-hdr__nav{display:none}.ai-hdr__menu-btn{display:inline-flex}.ai-hdr__brand img{height:var(--logo-h-mobile,28px)}}
`),
    jsBody: `
const root = context.root;
const sdk = context.sdk;
const signal = context.signal;
const header = root.querySelector('.ai-hdr');
if (!header) return;

let menuSeq = 0;
const cleanups = [];

function readParams(p) {
  return p || context.params || {};
}

function countItems(snapshot) {
  const items = snapshot?.items || snapshot?.lines || [];
  if (!Array.isArray(items)) return Number(snapshot?.itemCount || snapshot?.quantity || 0) || 0;
  return items.reduce((n, it) => n + (Number(it.quantity) || 0), 0);
}

async function refreshBadge(params) {
  const badge = root.querySelector('[data-badge]');
  const cart = root.querySelector('[data-cart]');
  if (!params.showCart || !cart) return;
  cart.hidden = false;
  try {
    const snap = sdk.cart?.get ? await sdk.cart.get({ signal }) : sdk.cart?.snapshot ? await sdk.cart.snapshot({ signal }) : null;
    const n = countItems(snap);
    if (badge) {
      badge.hidden = n <= 0;
      badge.textContent = String(n);
    }
  } catch {
    if (badge) badge.hidden = true;
  }
}

function renderLinkList(container, entries, params) {
  if (!container) return;
  container.replaceChildren();
  for (const entry of entries) {
    const a = document.createElement('a');
    a.textContent = entry.label || entry.text || '';
    container.append(a);
    bindAnyLink(sdk, a, entry.href || entry.resolvedLink || entry.link || '', signal);
  }
}

function flattenMenu(menu) {
  const out = [];
  const walk = (nodes, depth) => {
    for (const node of nodes || []) {
      const label = node.text || node.title || node.name || '';
      const href = node.resolvedLink || node.link || node.href || '';
      if (href || !node.children?.length) out.push({ label, href, depth });
      if (node.children?.length) walk(node.children, depth + 1);
    }
  };
  walk(menu, 0);
  return out;
}

async function loadNav(params) {
  const seq = ++menuSeq;
  const desktop = root.querySelector('[data-nav]');
  const mobile = root.querySelector('[data-nav-mobile]');
  const id = String(params.menuNavigationId || '').trim();
  let entries = Array.isArray(params.manualLinks) ? params.manualLinks : [];
  if (id && sdk.navigationData?.get) {
    try {
      const res = await sdk.navigationData.get({ id }, { signal });
      if (seq !== menuSeq) return;
      entries = flattenMenu(res?.menu).map((x) => ({ label: x.label, href: x.href }));
    } catch {
      if (seq !== menuSeq) return;
    }
  }
  if (seq !== menuSeq) return;
  renderLinkList(desktop, entries, params);
  renderLinkList(mobile, entries, params);
}

function applyChrome(params, shopInfo) {
  const size = (value, fallback) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(300, Math.max(16, Math.round(n))) : fallback;
  };
  header.style.setProperty('--logo-h-desktop', size(params.logoDesktopSize, 40) + 'px');
  header.style.setProperty('--logo-h-mobile', size(params.logoMobileSize, 28) + 'px');
  const brandName = params.brandName || shopInfo?.name || '';
  setText(root.querySelector('[data-brand]'), brandName);
  const logo = root.querySelector('[data-logo]');
  const logoUrl = withImageWidth(params.logoUrl || shopInfo?.favicon?.url || '', 128);
  if (logo) {
    if (logoUrl) {
      logo.hidden = false;
      logo.src = logoUrl;
      logo.alt = String(brandName || 'Logo');
    } else {
      logo.hidden = true;
      logo.removeAttribute('src');
    }
  }
  bindAnyLink(sdk, root.querySelector('[data-home]'), params.homePath || '/', signal);
  const cart = root.querySelector('[data-cart]');
  if (cart) {
    cart.hidden = !params.showCart;
    if (params.showCart) bindAnyLink(sdk, cart, params.cartPath || '/cart', signal);
  }
  const drawerHost = root.querySelector('[data-drawer-host]');
  if (drawerHost) drawerHost.hidden = !params.showDrawerSlots;
}

const menuBtn = root.querySelector('[data-menu-btn]');
const panel = root.querySelector('[data-panel]');
function setMenuOpen(open) {
  if (!panel || !menuBtn) return;
  panel.hidden = !open;
  menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
}
menuBtn?.addEventListener('click', () => setMenuOpen(panel?.hidden), { signal });
menuBtn?.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    setMenuOpen(false);
    menuBtn.focus();
  }
}, { signal });

async function loadShopInfo() {
  if (!sdk.shop?.info) return null;
  try { return await sdk.shop.info({ signal }); } catch { return null; }
}

async function boot(params) {
  const shopInfo = await loadShopInfo();
  if (signal.aborted) return;
  applyChrome(params, shopInfo);
  await Promise.all([loadNav(params), refreshBadge(params)]);
}

await boot(readParams());

if (sdk.events?.on && context.params?.showCart !== false) {
  const off = sdk.events.on('cart:changed', () => { refreshBadge(readParams()); });
  if (typeof off === 'function') context.onCleanup(off);
}
if (paramsShowDrawer()) {
  sdk.events?.on?.('cart:open', () => {});
}

function paramsShowDrawer() {
  return !!readParams().showDrawerSlots;
}

if (typeof context.onParamsChange === 'function') {
  context.onParamsChange(async (next) => {
    await boot(readParams(next));
  });
}
`,
  },

  {
    batch: 1,
    acceptanceRef: 'classic-header',
    componentKey: 'ai-checklist-classic-header',
    componentName: 'AI-经典页头',
    description: '经典页头：菜单/手填、可选搜索与账户入口、购物车角标与移动面板。',
    category: '页头',
    functions: ['header', 'search'],
    loadingBox: LB.header,
    propertyOrder: ['brandName', 'logoUrl', 'logoDesktopSize', 'logoMobileSize', 'menuNavigationId', 'manualLinks', 'showSearch', 'searchPath', 'showAccount', 'accountPath', 'showCart', 'cartPath'],
    defaultParams: {
      brandName: 'Store',
      logoUrl: '',
      logoDesktopSize: 36,
      logoMobileSize: 26,
      menuNavigationId: '',
      manualLinks: [{ label: 'Collections', href: '/collections' }],
      showSearch: true,
      searchPath: '/search',
      showAccount: true,
      accountPath: '/account',
      showCart: true,
      cartPath: '/cart',
    },
    properties: {
      brandName: { type: 'string', title: '品牌名', default: 'Store' },
      logoUrl: { type: ['string', 'null'], title: 'Logo', default: '', 'x-editor': { control: 'image' } },
      logoDesktopSize: { type: 'integer', title: '电脑端 Logo 大小（px）', default: 36, minimum: 16, maximum: 300, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      logoMobileSize: { type: 'integer', title: '手机端 Logo 大小（px）', default: 26, minimum: 16, maximum: 300, 'x-editor': { inputWidth: 'narrow', unit: 'px' } },
      ...menuField,
      manualLinks: {
        type: 'array',
        title: '手填导航',
        items: {
          type: 'object',
          properties: {
            label: { type: 'string', title: '文案' },
            href: { type: 'string', title: '链接' },
          },
        },
      },
      showSearch: { type: 'boolean', title: '搜索入口', default: true },
      searchPath: { type: 'string', title: '搜索路径', default: '/search' },
      showAccount: { type: 'boolean', title: '账户入口', default: true },
      accountPath: { type: 'string', title: '账户路径', default: '/account' },
      showCart: { type: 'boolean', title: '购物车', default: true },
      cartPath: { type: 'string', title: '购物车路径', default: '/cart' },
    },
    htmlCode: `<header class="ai-chdr" data-storefront-header>
  <div class="ai-chdr__row">
    <button type="button" class="ai-chdr__toggle" data-toggle aria-expanded="false">Menu</button>
    <a class="ai-chdr__brand" data-home><img data-logo hidden alt=""/><span data-brand></span></a>
    <nav class="ai-chdr__nav" data-nav></nav>
    <div class="ai-chdr__tools">
      <a data-search hidden>Search</a>
      <a data-account hidden>Account</a>
      <a data-cart hidden>Cart <span data-badge hidden></span></a>
    </div>
  </div>
  <div class="ai-chdr__drawer" data-drawer hidden><nav data-nav-mobile></nav></div>
</header>`,
    cssCode: `
.ai-chdr{background:#0f172a;color:#f8fafc;font-family:system-ui,sans-serif}
.ai-chdr__row{display:flex;align-items:center;gap:12px;padding:10px 16px;max-width:1200px;margin:0 auto}
.ai-chdr a{color:inherit;text-decoration:none;font-size:13px}
.ai-chdr__brand{display:inline-flex;align-items:center;gap:8px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.ai-chdr__brand img{height:var(--logo-h-desktop,36px);width:auto;display:block}
.ai-chdr__nav{display:flex;flex:1;gap:12px;justify-content:center;flex-wrap:wrap}
.ai-chdr__tools{display:flex;gap:10px;align-items:center}
.ai-chdr__toggle{display:none;background:transparent;border:1px solid #334155;color:inherit;padding:4px 8px;border-radius:4px}
.ai-chdr__drawer{padding:12px 16px;border-top:1px solid #1e293b}
.ai-chdr__drawer nav{display:flex;flex-direction:column;gap:8px}
@media(max-width:767.98px){.ai-chdr__nav{display:none}.ai-chdr__toggle{display:inline-flex}.ai-chdr__brand img{height:var(--logo-h-mobile,26px)}}
`,
    jsBody: `
const root = context.root; const sdk = context.sdk; const signal = context.signal;
const read = (p) => p || context.params || {};
let seq = 0;
function linksFromMenu(menu) {
  const out = [];
  (function walk(nodes) {
    for (const n of nodes || []) {
      out.push({ label: n.text || n.title || n.name || '', href: n.resolvedLink || n.link || '' });
      if (n.children) walk(n.children);
    }
  })(menu);
  return out;
}
function paintNav(list) {
  for (const sel of ['[data-nav]', '[data-nav-mobile]']) {
    const box = root.querySelector(sel);
    if (!box) continue;
    box.replaceChildren();
    for (const item of list) {
      const a = document.createElement('a');
      a.textContent = item.label || '';
      box.append(a);
      bindAnyLink(sdk, a, item.href || '', signal);
    }
  }
}
async function loadNav(params) {
  const id = String(params.menuNavigationId || '').trim();
  const my = ++seq;
  let list = Array.isArray(params.manualLinks) ? params.manualLinks : [];
  if (id && sdk.navigationData?.get) {
    try {
      const res = await sdk.navigationData.get({ id }, { signal });
      if (my !== seq) return;
      list = linksFromMenu(res?.menu);
    } catch { /* 保留手填 */ }
  }
  if (my !== seq) return;
  paintNav(list);
}
async function badge(params) {
  const el = root.querySelector('[data-badge]');
  const cart = root.querySelector('[data-cart]');
  if (!params.showCart || !cart) { if (cart) cart.hidden = true; return; }
  cart.hidden = false;
  bindAnyLink(sdk, cart, params.cartPath || '/cart', signal);
  try {
    const snap = sdk.cart?.get ? await sdk.cart.get({ signal }) : null;
    const items = snap?.items || [];
    const n = Array.isArray(items) ? items.reduce((s, i) => s + (Number(i.quantity) || 0), 0) : 0;
    if (el) { el.hidden = n <= 0; el.textContent = String(n); }
  } catch { if (el) el.hidden = true; }
}
function chrome(params, shopInfo) {
  const hdr = root.querySelector('.ai-chdr');
  const size = (value, fallback) => {
    const n = Number(value);
    return Number.isFinite(n) ? Math.min(300, Math.max(16, Math.round(n))) : fallback;
  };
  if (hdr) {
    hdr.style.setProperty('--logo-h-desktop', size(params.logoDesktopSize, 36) + 'px');
    hdr.style.setProperty('--logo-h-mobile', size(params.logoMobileSize, 26) + 'px');
  }
  const brandName = params.brandName || shopInfo?.name || '';
  setText(root.querySelector('[data-brand]'), brandName);
  const logo = root.querySelector('[data-logo]');
  const logoUrl = withImageWidth(params.logoUrl || shopInfo?.favicon?.url || '', 128);
  if (logo) {
    if (logoUrl) {
      logo.hidden = false;
      logo.src = logoUrl;
      logo.alt = String(brandName || 'Logo');
    } else {
      logo.hidden = true;
      logo.removeAttribute('src');
    }
  }
  bindAnyLink(sdk, root.querySelector('[data-home]'), '/', signal);
  const search = root.querySelector('[data-search]');
  if (search) {
    search.hidden = !params.showSearch;
    if (params.showSearch) bindAnyLink(sdk, search, params.searchPath || '/search', signal);
  }
  const account = root.querySelector('[data-account]');
  if (account) {
    account.hidden = !params.showAccount;
    if (params.showAccount) bindAnyLink(sdk, account, params.accountPath || '/account', signal);
  }
}
const toggle = root.querySelector('[data-toggle]');
const drawer = root.querySelector('[data-drawer]');
toggle?.addEventListener('click', () => {
  const open = !!drawer?.hidden;
  if (drawer) drawer.hidden = !open;
  toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
}, { signal });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && drawer && !drawer.hidden) {
    drawer.hidden = true;
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.focus();
  }
}, { signal });

async function loadShopInfo() {
  if (!sdk.shop?.info) return null;
  try { return await sdk.shop.info({ signal }); } catch { return null; }
}
async function boot(params) {
  const shopInfo = await loadShopInfo();
  if (signal.aborted) return;
  chrome(params, shopInfo);
  await Promise.all([loadNav(params), badge(params)]);
}
await boot(read());
sdk.events?.on?.('cart:changed', () => badge(read()));
sdk.events?.on?.('auth:changed', () => boot(read()));
sdk.events?.on?.('auth:expired', () => boot(read()));
if (typeof context.onParamsChange === 'function') context.onParamsChange((p) => boot(read(p)));
`,
  },
];
