/**
 * 内联进每个组件 jsCode 的共享内核（全新实现，不依赖系统组件源码）。
 * 业务组件通过同作用域函数调用；构建时拼接在用户逻辑之前。
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __kitDir = path.dirname(fileURLToPath(import.meta.url));
/** 官方结账适配层源码；仅结账组件按需前置到 jsCode。 */
const CHECKOUT_ADAPTER_SOURCE = fs.readFileSync(
  path.resolve(__kitDir, '../../checkout/shopcc-checkout.js'),
  'utf8',
);

export const KIT_SOURCE = String.raw`
// --- ai-checklist shared kit ---
const __kit = (() => {
  /** 仅允许 http(s) 外链，站内路由交给 SDK。 */
  function externalUrl(value) {
    const text = String(value || '').trim();
    if (!text) return '';
    try {
      const url = new URL(text, location.href);
      return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
    } catch {
      return '';
    }
  }

  /** 判断是否像站内路径（以 / 开头且非 //）。 */
  function isStorePath(value) {
    const text = String(value || '').trim();
    return text.startsWith('/') && !text.startsWith('//');
  }

  /**
   * 绑定链接：站内走 sdk.navigation.bindLink；外链写 href。
   * @returns {() => void} 解绑函数（外链无操作）
   */
  function bindAnyLink(sdk, anchor, href, signal) {
    if (!anchor) return () => {};
    const text = String(href || '').trim();
    anchor.removeAttribute('href');
    if (!text) {
      anchor.setAttribute('aria-disabled', 'true');
      return () => {};
    }
    anchor.removeAttribute('aria-disabled');
    if (isStorePath(text) && sdk?.navigation?.bindLink) {
      sdk.navigation.bindLink(anchor, text, {}, {}, signal);
      return () => {};
    }
    const abs = externalUrl(text);
    if (abs) {
      anchor.setAttribute('href', abs);
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
    return () => {};
  }

  /** 受管图展示 URL 追加 width 档。 */
  function withImageWidth(url, width) {
    const text = String(url || '').trim();
    if (!text || !width) return text;
    try {
      const u = new URL(text, location.href);
      if (!/\/media\//i.test(u.pathname) && !/shopcc|cdn/i.test(u.hostname)) return text;
      u.searchParams.set('width', String(width));
      return u.pathname.startsWith('http') ? u.href : u.pathname + u.search + u.hash;
    } catch {
      const join = text.includes('?') ? '&' : '?';
      return text.includes('width=') ? text.replace(/width=\d+/, 'width=' + width) : text + join + 'width=' + width;
    }
  }

  /** 空插件槽：无布局占位。 */
  function pluginSlot(name) {
    const el = document.createElement('div');
    el.setAttribute('data-plugin-slot', name);
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  /** 无字骨架块。 */
  function skeleton(className) {
    const el = document.createElement('div');
    el.className = className || 'ai-kit-skel';
    el.setAttribute('aria-hidden', 'true');
    return el;
  }

  function setText(el, value) {
    if (el) el.textContent = value == null ? '' : String(value);
  }

  /** 清理子节点但保留具名槽。 */
  function clearKeepSlots(parent) {
    if (!parent) return;
    [...parent.childNodes].forEach((node) => {
      if (node.nodeType === 1 && node.hasAttribute?.('data-plugin-slot')) return;
      node.remove();
    });
  }

  /** 商品主图 URL。 */
  function productImage(product) {
    const images = product?.images;
    if (Array.isArray(images) && images.length) {
      const first = images[0];
      return typeof first === 'string' ? first : first?.url || first?.src || '';
    }
    return product?.image || product?.coverImage || '';
  }

  /** 用当前币种格式化主币分价；失败则回退数字。 */
  async function moneyText(sdk, cents, signal) {
    const base = Number(cents);
    if (!Number.isFinite(base)) return '';
    try {
      const currency = await sdk.currency.getCurrent();
      const converted = sdk.currency.convertMinorUnits(base, currency);
      return sdk.currency.formatMoney(converted, currency);
    } catch {
      return (base / 100).toFixed(2);
    }
  }

  /** 监听币种变化并返回取消函数。 */
  function onCurrency(sdk, fn) {
    if (!sdk?.events?.on) return () => {};
    const off = sdk.events.on('currency:changed', fn);
    return typeof off === 'function' ? off : () => {};
  }

  /** 规格组键：优先属性 ID，其次组名，最后下标（兼容旧数据）。 */
  function attrKey(group, index) {
    if (group && group.id != null && String(group.id) !== '') return String(group.id);
    if (group && (group.name || group.label)) return String(group.name || group.label);
    return String(index);
  }

  /** 规格值键：优先值 ID，其次 value / name / label 文本，最后下标（兼容旧数据）。 */
  function valueKey(value, index) {
    if (value && typeof value === 'object') {
      if (value.id != null && String(value.id) !== '') return String(value.id);
      for (const key of ['value', 'name', 'label']) {
        if (value[key] != null && String(value[key]) !== '') return String(value[key]);
      }
    }
    if (value != null && typeof value !== 'object') return String(value);
    return String(index);
  }

  /**
   * 按规格选择匹配 SKU：skus[].specs 的键是 attr[].id、值是该组 values[].id。
   * 值 ID 只在所属属性内唯一，不能当数组下标；旧数据按组名 / 组下标存储时兜底。
   * selected: { [attrKey]: valueKey }，空对象返回首个 SKU。
   */
  function findSku(product, selected) {
    const skus = Array.isArray(product?.skus) ? product.skus : [];
    if (!skus.length) return null;
    const attrs = Array.isArray(product?.attr) ? product.attr : [];
    const picked = Object.keys(selected || {});
    if (!picked.length) return skus[0] || null;
    const hit = skus.find((sku) => {
      const specs = (sku && sku.specs) || {};
      return picked.every((key) => {
        const want = String(selected[key]);
        const attr = attrs.find((group, gi) => attrKey(group, gi) === key || (group && group.id != null && String(group.id) === key));
        const values = attr && Array.isArray(attr.values) ? attr.values : [];
        const vi = values.findIndex((val, i) => valueKey(val, i) === want);
        const value = vi >= 0 ? values[vi] : null;
        const accept = [want];
        if (value != null) {
          accept.push(String(value.id != null && String(value.id) !== '' ? value.id : valueKey(value, vi)));
          accept.push(String(vi));
        }
        if (Object.prototype.hasOwnProperty.call(specs, key) && accept.includes(String(specs[key]))) return true;
        if (!attr) return false;
        const gi = attrs.indexOf(attr);
        const aliases = new Set([String(gi)]);
        if (attr.name) aliases.add(String(attr.name));
        if (attr.id != null && String(attr.id) !== '') aliases.add(String(attr.id));
        return [...aliases].some((alias) => Object.prototype.hasOwnProperty.call(specs, alias) && accept.includes(String(specs[alias])));
      });
    });
    return hit || null;
  }

  /**
   * 轻量富文本净化：去掉脚本/事件与危险 URL；无 DOMParser 时降级为纯文本。
   * 返回 DocumentFragment，由调用方 append。
   */
  function safeHtmlFragment(html) {
    const raw = String(html || '');
    const frag = document.createDocumentFragment();
    if (!raw) return frag;
    if (typeof DOMParser === 'undefined') {
      frag.append(document.createTextNode(raw.replace(/<[^>]+>/g, '')));
      return frag;
    }
    const doc = new DOMParser().parseFromString('<div>' + raw + '</div>', 'text/html');
    const wrap = doc.body.firstElementChild || doc.body;
    const banned = /^(script|iframe|object|embed|link|meta|base)$/i;
    const walk = (node, target) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === 3) {
          target.append(document.createTextNode(child.textContent || ''));
          return;
        }
        if (child.nodeType !== 1) return;
        const tag = child.tagName;
        if (banned.test(tag)) return;
        const el = document.createElement(tag.toLowerCase());
        [...child.attributes].forEach((attr) => {
          const name = attr.name.toLowerCase();
          const value = attr.value || '';
          if (name.startsWith('on')) return;
          if ((name === 'href' || name === 'src') && /^\s*javascript:/i.test(value)) return;
          try { el.setAttribute(attr.name, value); } catch { /* 忽略非法属性名 */ }
        });
        walk(child, el);
        target.append(el);
      });
    };
    walk(wrap, frag);
    return frag;
  }

  /** 把净化后的正文放入容器，并尝试把站内 a[href] 交给 SDK。 */
  function renderSafeHtml(sdk, container, html, signal) {
    if (!container) return;
    container.replaceChildren();
    container.append(safeHtmlFragment(html));
    container.querySelectorAll('a[href]').forEach((a) => {
      const href = a.getAttribute('href') || '';
      if (isStorePath(href)) {
        a.removeAttribute('href');
        bindAnyLink(sdk, a, href, signal);
      }
    });
  }

  return {
    externalUrl,
    isStorePath,
    bindAnyLink,
    withImageWidth,
    pluginSlot,
    skeleton,
    setText,
    clearKeepSlots,
    productImage,
    moneyText,
    onCurrency,
    attrKey,
    valueKey,
    findSku,
    safeHtmlFragment,
    renderSafeHtml,
  };
})();
const {
  externalUrl,
  isStorePath,
  bindAnyLink,
  withImageWidth,
  pluginSlot,
  skeleton,
  setText,
  clearKeepSlots,
  productImage,
  moneyText,
  onCurrency,
  attrKey,
  valueKey,
  findSku,
  safeHtmlFragment,
  renderSafeHtml,
} = __kit;
`;

/** 数组字段默认条目名（面板显示「幻灯片 1」而不是「条目 1」）。 */
const ARRAY_ITEM_LABELS = {
  slides: '幻灯片',
  columns: '栏目',
  manualLinks: '导航链接',
  cards: '卡片',
  steps: '层级',
  channels: '客服渠道',
  images: '图片',
  cells: '媒体单元',
  rows: '图文',
  partners: '合作伙伴',
  tabs: '页签',
  badges: '徽标',
};

/**
 * 递归补齐数组字段的中文 itemLabel，并把指向非文字字段的 itemTitleField 去掉。
 * 已有 itemLabel / 指向文字字段的 itemTitleField 不覆盖。
 */
export function normalizePanelLabels(props) {
  Object.entries(props || {}).forEach(([key, field]) => {
    if (!field || typeof field !== 'object') return;
    if (field.type === 'array') {
      const xe = field['x-editor'] || (field['x-editor'] = {});
      const titleField = String(xe.itemTitleField || '');
      if (titleField && !/^(title|label|name|text|heading|question|answer|summary|caption|alt)$/.test(titleField)) {
        delete xe.itemTitleField;
      }
      if (!xe.itemLabel && !xe.itemTitleField) {
        const derived = String(field.title || '').replace(/[（(].*$/, '').trim();
        const generic = !derived || /^(条目|内容|项|值|列表|数据|伙伴|渠道|单元|行)$/.test(derived);
        xe.itemLabel = ARRAY_ITEM_LABELS[key] || (generic ? '内容' : derived);
      }
      if (field.items && field.items.properties) normalizePanelLabels(field.items.properties);
    }
    if (field.properties) normalizePanelLabels(field.properties);
  });
}

/**
 * @param {string} body 作者逻辑
 * @param {{ useCheckoutAdapter?: boolean }} [opts]
 */
export function wrapJs(body, opts = {}) {
  // jsCode 作为 async function(context) 函数体使用
  const parts = [KIT_SOURCE.trim()];
  // 结账适配层是独立 IIFE，挂到 window.ShopCCCheckout；须置于作者逻辑之前
  if (opts.useCheckoutAdapter) parts.push(CHECKOUT_ADAPTER_SOURCE.trim());
  parts.push(String(body).trim());
  return `${parts.join('\n')}\n`;
}

export function baseXEditor({ category, functions, pageType, loadingBox, propertyOrder }) {
  const x = {
    category,
    sdkVersion: '2.26.0',
    functions,
    loadingBox: loadingBox || {
      desktop: { width: '100%', height: 280 },
      tablet: { width: '100%', height: 300 },
      mobile: { width: '100%', height: 360 },
    },
  };
  if (pageType) x.pageType = pageType;
  if (propertyOrder) x.propertyOrder = propertyOrder;
  return x;
}

export function makeJson(spec) {
  const {
    componentKey,
    componentName,
    description,
    category,
    functions,
    pageType,
    htmlCode,
    cssCode,
    jsBody,
    defaultParams,
    properties,
    propertyOrder,
    loadingBox,
    batch,
    acceptanceRef,
    useCheckoutAdapter,
    schemaExtras,
  } = spec;

  normalizePanelLabels(properties);
  const paramsSchema = {
    type: 'object',
    ...(schemaExtras || {}),
    'x-editor': baseXEditor({ category, functions, pageType, loadingBox, propertyOrder }),
    properties: properties || {},
  };

  return {
    format: 'shopcc-v2-component',
    formatVersion: 1,
    componentKey,
    componentName,
    sdkMajor: 2,
    minimumSdkVersion: '2.26.0',
    description: description || '',
    thumbnail: '',
    htmlCode,
    cssCode,
    jsCode: wrapJs(jsBody, { useCheckoutAdapter: !!useCheckoutAdapter }),
    defaultParams: defaultParams || {},
    paramsSchema,
    // 构建元数据（导入器会忽略未知顶层字段时需剥离；Admin2 校验可能拒收）
    // 因此元数据只写入 manifest，不写入 JSON 文件本体。
    __meta: { batch, acceptanceRef },
  };
}
