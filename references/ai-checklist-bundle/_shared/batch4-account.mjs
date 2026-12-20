/**
 * 第 4 批：登录 / 账户中心 / 订单详情。
 */

const LB = {
  page: {
    desktop: { width: '100%', height: 560 },
    tablet: { width: '100%', height: 620 },
    mobile: { width: '100%', height: 720 },
  },
  detail: {
    desktop: { width: '100%', height: 640 },
    tablet: { width: '100%', height: 700 },
    mobile: { width: '100%', height: 820 },
  },
};

const sharedCss = `
.ai-ac{padding:16px;font-family:system-ui,sans-serif;color:#0f172a;max-width:880px;margin:0 auto}
.ai-ac__status{min-height:1.2em;font-size:13px;color:#64748b;margin-bottom:10px}
.ai-ac__alert{color:#b91c1c;font-size:13px;margin:8px 0;display:none}
.ai-ac__alert.is-on{display:block}
.ai-ac h1{margin:0 0 12px;font-size:24px}
.ai-ac label{display:block;font-size:12px;color:#64748b;margin:8px 0 4px}
.ai-ac input,.ai-ac select{width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font:inherit}
.ai-ac__row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.ai-ac button,.ai-ac a.btn{padding:8px 12px;border-radius:8px;border:0;cursor:pointer;font:inherit;text-decoration:none;display:inline-block}
.ai-ac [data-primary]{background:#0f172a;color:#fff}
.ai-ac [data-secondary]{background:#e2e8f0;color:#0f172a}
.ai-ac button:disabled{opacity:.5;cursor:not-allowed}
.ai-ac__card{border:1px solid #e2e8f0;border-radius:12px;padding:12px;background:#fff;margin-bottom:10px}
.ai-ac__card h3{margin:0 0 6px;font-size:15px}
.ai-ac__meta{font-size:12px;color:#64748b}
.ai-ac__list{display:flex;flex-direction:column;gap:10px;min-height:60px}
.ai-ac__pager{display:flex;gap:10px;align-items:center;margin-top:12px}
.ai-ac__profile{display:grid;gap:4px;font-size:14px;margin-bottom:14px}
.ai-ac__items{display:flex;flex-direction:column;gap:8px;margin:12px 0}
.ai-ac__item{display:grid;grid-template-columns:64px 1fr auto;gap:10px;align-items:center;border:1px solid #e2e8f0;border-radius:10px;padding:8px}
.ai-ac__item img{width:64px;height:64px;object-fit:cover;border-radius:8px;background:#f1f5f9}
.ai-ac .skel{height:72px;border-radius:10px;background:linear-gradient(90deg,#eee,#f7f7f7,#eee);background-size:200% 100%}
`;

/** 评价区样式（仅账户中心与订单详情组件引入，避免影响登录等组件）。 */
const reviewCss = `
.ai-ac__rev{border-top:1px solid #e2e8f0;margin-top:10px;padding-top:10px;display:grid;gap:10px}
.ai-ac__revrow{display:grid;gap:8px;border:1px solid #e2e8f0;border-radius:10px;padding:10px;background:#f8fafc}
.ai-ac__revhead{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
.ai-ac__revhead img{width:44px;height:44px;object-fit:cover;border-radius:8px;background:#eef2f7}
.ai-ac__revtitle{font-size:14px;font-weight:600}
.ai-ac__revname{font-size:12px;color:#64748b}
.ai-ac textarea{width:100%;box-sizing:border-box;min-height:72px;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font:inherit;resize:vertical}
.ai-ac__star{position:relative;display:inline-block;width:22px;height:22px;color:#cbd5e1}
.ai-ac__star svg{width:22px;height:22px;display:block}
.ai-ac__star-fill{position:absolute;inset:0;overflow:hidden;color:#f59e0b}
.ai-ac__stars{display:inline-flex;gap:2px;align-items:center}
.ai-ac__stars--pick button{padding:0;border:0;background:none;cursor:pointer;line-height:0;color:#cbd5e1;border-radius:6px}
.ai-ac__stars--pick button.is-on{color:#f59e0b}
.ai-ac__stars--pick button:focus-visible{outline:2px solid #0f172a;outline-offset:2px}
.ai-ac__thumbs{display:flex;flex-wrap:wrap;gap:8px}
.ai-ac__thumb{position:relative;width:72px;height:72px;border-radius:8px;overflow:hidden;background:#f1f5f9;border:1px solid #e2e8f0}
.ai-ac__thumb img{width:100%;height:100%;object-fit:cover;display:block;opacity:.55}
.ai-ac__thumb.is-ready img{opacity:1}
.ai-ac__thumb span{position:absolute;left:0;right:0;bottom:0;font-size:10px;text-align:center;background:rgba(15,23,42,.6);color:#fff}
.ai-ac__thumb button{position:absolute;top:2px;right:2px;width:20px;height:20px;padding:0;border:0;border-radius:50%;background:rgba(15,23,42,.72);color:#fff;cursor:pointer;display:grid;place-items:center;line-height:0}
.ai-ac__thumb button svg{width:12px;height:12px}
.ai-ac__revnote{font-size:12px;color:#64748b}
@media (width < 768px){
  .ai-ac__revhead{align-items:flex-start}
  .ai-ac__thumb{width:64px;height:64px}
}
`;

/** 账户/订单金额格式化。 */
const moneyFn = `
function money(cents, currency){
  try{ return sdk.currency.formatMoney(Number(cents)||0, currency); }
  catch{ return ((Number(cents)||0)/100).toFixed(2); }
}
`;

/**
 * 订单详情评价区：已送达才展示入口；星级 + 文字 + 最多 5 张本人图片；
 * 已评价行可改（同 itemKey 覆盖提交）；有 reviewId 时通过 sdk.review.v2.remove({reviewId}) 删除。
 */
const reviewCoreJs = `
const REVIEW_MAX = 5;
const SVGNS = 'http://www.w3.org/2000/svg';
let reviewRows = [];
let reviewMounted = false;
let focusReviewKey = '';
const reviewUrls = [];

function revNote(t){ setText(root.querySelector('[data-rev-note]'), t || ''); }

function svgEl(name, attrs){
  const el = document.createElementNS(SVGNS, name);
  for(const k in attrs) el.setAttribute(k, attrs[k]);
  return el;
}

function starSvg(){
  const svg = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' });
  svg.append(svgEl('path', { d: 'M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.9 6.2 21l1.1-6.5L2.6 9.9l6.5-.9z', fill: 'currentColor' }));
  return svg;
}

function crossSvg(){
  const svg = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round' });
  svg.append(svgEl('path', { d: 'M6 6l12 12M18 6L6 18' }));
  return svg;
}

function cameraSvg(){
  const svg = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  svg.append(svgEl('path', { d: 'M4 8h3l1.5-2h7L17 8h3v11H4z' }));
  svg.append(svgEl('circle', { cx: '12', cy: '13', r: '3.4' }));
  return svg;
}

function paintStars(box, value){
  box.replaceChildren();
  for(let i = 1; i <= 5; i += 1){
    const ratio = Math.min(1, Math.max(0, value - (i - 1)));
    const wrap = document.createElement('span');
    wrap.className = 'ai-ac__star';
    wrap.append(starSvg());
    if(ratio > 0){
      const fill = document.createElement('span');
      fill.className = 'ai-ac__star-fill';
      fill.style.width = (ratio * 100).toFixed(0) + '%';
      fill.append(starSvg());
      wrap.append(fill);
    }
    box.append(wrap);
  }
}

function isDelivered(o){
  const text = [o?.status, o?.orderStatus, o?.statusText, o?.fulfillmentStatus].map((v) => String(v || '').toLowerCase()).join(' ');
  if(/deliver|received|complete|finished|closed/.test(text)) return true;
  return Boolean(o?.deliveredAt || o?.receivedAt || o?.finishTime);
}

function photoObjects(value){
  if(!Array.isArray(value)) return [];
  const out = [];
  for(const raw of value){
    if(typeof raw === 'string'){ if(raw) out.push({ id: '', url: raw }); continue; }
    const url = raw?.url || raw?.src || raw?.fullUrl || '';
    if(!url) continue;
    out.push({ id: String(raw.id ?? raw.mediaId ?? ''), url: String(url) });
  }
  return out.slice(0, REVIEW_MAX);
}

function normalizeRows(payload){
  const src = payload && typeof payload.data === 'object' && payload.data ? payload.data : payload;
  const eligible = !(src && !Array.isArray(src) && src.eligible === false);
  const list = Array.isArray(src) ? src
    : Array.isArray(src?.items) ? src.items
    : Array.isArray(src?.orderItems) ? src.orderItems
    : Array.isArray(src?.reviewableItems) ? src.reviewableItems
    : Array.isArray(src?.records) ? src.records
    : Array.isArray(src?.rows) ? src.rows : [];
  const rows = [];
  for(const raw of list){
    if(!raw || typeof raw !== 'object') continue;
    const key = raw.itemKey ?? raw.key ?? raw.id;
    if(key == null || key === '') continue;
    const done = raw.review && typeof raw.review === 'object' ? raw.review : raw;
    const rating = Math.min(5, Math.max(0, Number(done.rating ?? raw.rating) || 0));
    const content = String(done.content ?? done.comment ?? raw.content ?? raw.comment ?? '');
    const photos = photoObjects(done.images ?? raw.images ?? done.photos ?? raw.photos);
    const indexes = (Array.isArray(raw.orderItemIndexes) ? raw.orderItemIndexes : [raw.orderItemIndex]).map(Number).filter(Number.isInteger);
    const reviewId = String(raw.reviewId ?? done.reviewId ?? '');
    const moderation = String(raw.moderation ?? done.moderation ?? '').toLowerCase();
    const audit = String(raw.auditStatus ?? done.auditStatus ?? '').toLowerCase();
    rows.push({
      itemKey: String(key),
      indexes,
      canReview: eligible && raw.canReview !== false && raw.reviewable !== false && raw.eligible !== false,
      reviewed: raw.reviewed === true || raw.hasReview === true || Boolean(reviewId) || rating > 0 || Boolean(content) || photos.length > 0,
      reviewId,
      moderation,
      pending: /pending/i.test(moderation) || /pending|unreview|auditing|reviewing/i.test(audit),
      hidden: /hidden/i.test(moderation),
      productName: String(raw.productName ?? ''),
      skuName: String(raw.skuName ?? ''),
      image: String(raw.image ?? ''),
      editable: raw.editable !== false && raw.canEdit !== false,
      busy: false,
      base: { rating, content, photos },
      draft: { rating, content, photos: photos.slice(), editing: false, photosChanged: false },
    });
  }
  return rows;
}

function rowProduct(row){
  const items = (order && (order.items || order.orderItems)) || [];
  for(const i of row.indexes){ if(items[i]) return items[i]; }
  if(row.productName || row.image) return { productName: row.productName, skuName: row.skuName, image: row.image };
  return null;
}

function resetDraft(row){
  row.draft = { rating: row.base.rating, content: row.base.content, photos: row.base.photos.slice(), editing: false, photosChanged: false };
}

async function loadReviews(silent){
  const card = root.querySelector('[data-reviews]');
  if(!card) return;
  reviewRows = [];
  revNote('');
  if(cfg().enableReviews === false || !order?.id){ card.hidden = true; return; }
  if(!isDelivered(order)){ card.hidden = true; return; }
  if(!sdk.review?.v2?.order){
    card.hidden = true;
    if(!reviewMounted && sdk.review?.mountOrder){
      reviewMounted = true;
      try{ await sdk.review.mountOrder(context, order); }
      catch{ reviewMounted = false; }
    }
    return;
  }
  if(silent !== true) revNote('Loading reviews…');
  try{
    const res = await sdk.review.v2.order({ orderId: String(order.id) }, { signal });
    if(signal.aborted) return;
    reviewRows = normalizeRows(res);
    card.hidden = !reviewRows.length;
    if(!card.hidden && !reviewRows.some((r) => r.reviewed)) revNote('Each delivered item can be reviewed once.');
    renderReviews();
  }catch{
    if(signal.aborted) return;
    reviewRows = [];
    card.hidden = true;
    revNote('');
  }
}

async function uploadPhotos(row, files){
  if(!files || !files.length) return;
  const room = REVIEW_MAX - row.draft.photos.length;
  if(room <= 0){ revNote('Up to ' + REVIEW_MAX + ' photos.'); return; }
  const list = Array.from(files).slice(0, room);
  if(list.length < files.length) revNote('Only the first ' + room + ' photos were added.');
  for(const file of list){
    const slot = { id: '', url: '', uploading: true, error: '' };
    try{ slot.url = URL.createObjectURL(file); reviewUrls.push(slot.url); }catch{ slot.url = ''; }
    row.draft.photos.push(slot);
    row.draft.photosChanged = true;
    renderReviews();
    try{
      const res = await sdk.review.uploadPhoto(file, String(order.id), { signal });
      if(signal.aborted) return;
      slot.id = String(res?.id || '');
      if(res?.url) slot.url = String(res.url);
      slot.uploading = false;
      slot.error = slot.id ? '' : 'No media id';
    }catch(err){
      slot.uploading = false;
      slot.error = err?.message || 'Upload failed';
    }
    renderReviews();
  }
}

async function submitReview(row){
  if(row.busy) return;
  if(!row.draft.rating){ revNote('Choose a star rating first.'); return; }
  if(row.draft.photos.some((p) => p.uploading)){ revNote('Wait for the uploads to finish.'); return; }
  if(row.draft.photosChanged && !row.draft.photos.every((p) => p.id)){ revNote('Remove or re-upload the failed photos first.'); return; }
  const body = { orderId: String(order.id), itemKey: row.itemKey, rating: row.draft.rating, content: row.draft.content.slice(0, 1000) };
  if(row.draft.photosChanged) body.uploadIds = row.draft.photos.map((p) => p.id);
  row.busy = true;
  renderReviews();
  try{
    await sdk.review.v2.submit(body, { signal });
    if(signal.aborted) return;
    revNote(row.reviewed ? 'Review updated. It stays pending until approved.' : 'Thanks! Your review is pending approval.');
    resetDraft(row);
    await loadReviews(true);
  }catch(err){
    revNote(err?.message || 'Submit failed. Try again.');
  }finally{
    row.busy = false;
    renderReviews();
  }
}

async function deleteReview(row){
  if(row.busy) return;
  if(!row.reviewId){ revNote('This review has no removable id.'); return; }
  if(typeof sdk.review?.v2?.remove !== 'function'){ revNote('Deleting is not available in this SDK.'); return; }
  row.busy = true;
  renderReviews();
  try{
    // 只传订单评价返回的字符串编号，身份由当前店铺登录会话确定。
    await sdk.review.v2.remove({ reviewId: row.reviewId }, { signal });
    if(signal.aborted) return;
    revNote('Review deleted.');
    resetDraft(row);
    await loadReviews(true);
  }catch(err){
    revNote(err?.message || 'Delete failed. Try again.');
  }finally{
    row.busy = false;
    renderReviews();
  }
}

function buildRow(row){
  const box = document.createElement('div');
  box.className = 'ai-ac__revrow';
  const head = document.createElement('div');
  head.className = 'ai-ac__revhead';
  const it = rowProduct(row) || {};
  const src = it.skuImage || it.productImage || it.image || '';
  if(src){
    const img = document.createElement('img');
    img.src = withImageWidth(src, 96);
    img.alt = it.productName || '';
    head.append(img);
  }
  const mid = document.createElement('div');
  const title = document.createElement('div');
  title.className = 'ai-ac__revtitle';
  title.textContent = it.productName || 'Item';
  const sub = document.createElement('div');
  sub.className = 'ai-ac__revname';
  sub.textContent = [it.skuName, it.quantity ? '×' + it.quantity : ''].filter(Boolean).join(' · ');
  mid.append(title, sub);
  head.append(mid);
  box.append(head);

  if(row.reviewed && !row.draft.editing){
    const state = document.createElement('div');
    const stars = document.createElement('div');
    stars.className = 'ai-ac__stars';
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', row.draft.rating + ' out of 5');
    paintStars(stars, row.draft.rating);
    state.append(stars);
    if(row.draft.content){
      const p = document.createElement('p');
      p.className = 'ai-ac__revnote';
      p.textContent = row.draft.content;
      state.append(p);
    }
    if(row.draft.photos.length){
      const thumbs = document.createElement('div');
      thumbs.className = 'ai-ac__thumbs';
      for(const ph of row.draft.photos){
        const cell = document.createElement('div');
        cell.className = 'ai-ac__thumb is-ready';
        const im = document.createElement('img');
        im.src = withImageWidth(ph.url, 192);
        im.alt = '';
        cell.append(im);
        thumbs.append(cell);
      }
      state.append(thumbs);
    }
    if(row.pending || row.hidden){
      const n = document.createElement('p');
      n.className = 'ai-ac__revnote';
      n.textContent = row.hidden ? 'Not published.' : 'Pending approval before it shows publicly.';
      state.append(n);
    }
    box.append(state);
    const actions = document.createElement('div');
    actions.className = 'ai-ac__row';
    if(row.editable && row.canReview){
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.dataset.secondary = '';
      edit.textContent = 'Edit review';
      edit.addEventListener('click', () => { row.draft.editing = true; focusReviewKey = row.itemKey; renderReviews(); }, { signal });
      actions.append(edit);
    }
    if(row.reviewId && typeof sdk.review?.v2?.remove === 'function'){
      const del = document.createElement('button');
      del.type = 'button';
      del.dataset.secondary = '';
      del.append(document.createTextNode('Delete review'));
      del.addEventListener('click', () => deleteReview(row), { signal });
      actions.append(del);
    }
    if(actions.childNodes.length) box.append(actions);
    return box;
  }

  if(!row.canReview){
    const lock = document.createElement('p');
    lock.className = 'ai-ac__revnote';
    lock.textContent = 'Review opens once this item is delivered.';
    box.append(lock);
    return box;
  }

  const form = document.createElement('div');
  form.className = 'ai-ac__rev';
  const pick = document.createElement('div');
  pick.className = 'ai-ac__stars ai-ac__stars--pick';
  pick.setAttribute('role', 'radiogroup');
  pick.setAttribute('aria-label', 'Rating');
  for(let i = 1; i <= 5; i += 1){
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('role', 'radio');
    btn.setAttribute('aria-checked', row.draft.rating >= i ? 'true' : 'false');
    btn.setAttribute('aria-label', i + (i > 1 ? ' stars' : ' star'));
    if(row.draft.rating >= i) btn.className = 'is-on';
    btn.append(starSvg());
    btn.addEventListener('click', () => { row.draft.rating = i; renderReviews(); }, { signal });
    pick.append(btn);
  }
  form.append(pick);

  const ta = document.createElement('textarea');
  ta.rows = 3;
  ta.maxLength = 1000;
  ta.placeholder = 'Share your experience (optional)';
  ta.setAttribute('aria-label', 'Review text');
  ta.value = row.draft.content;
  ta.addEventListener('input', () => { row.draft.content = ta.value.slice(0, 1000); }, { signal });
  form.append(ta);

  const thumbs = document.createElement('div');
  thumbs.className = 'ai-ac__thumbs';
  row.draft.photos.forEach((ph, idx) => {
    const cell = document.createElement('div');
    cell.className = 'ai-ac__thumb' + (ph.uploading ? '' : ' is-ready');
    const im = document.createElement('img');
    im.src = ph.url.startsWith('blob:') ? ph.url : withImageWidth(ph.url, 192);
    im.alt = '';
    cell.append(im);
    if(ph.uploading || ph.error){
      const badge = document.createElement('span');
      badge.textContent = ph.uploading ? 'Uploading' : 'Failed';
      cell.append(badge);
    }
    const rm = document.createElement('button');
    rm.type = 'button';
    rm.setAttribute('aria-label', 'Remove photo');
    rm.append(crossSvg());
    rm.addEventListener('click', () => {
      if(ph.url.startsWith('blob:')){ try{ URL.revokeObjectURL(ph.url); }catch{ /* 已释放 */ } }
      row.draft.photos.splice(idx, 1);
      row.draft.photosChanged = true;
      renderReviews();
    }, { signal });
    cell.append(rm);
    thumbs.append(cell);
  });
  form.append(thumbs);

  const controls = document.createElement('div');
  controls.className = 'ai-ac__row';
  const file = document.createElement('input');
  file.type = 'file';
  file.accept = 'image/*';
  file.multiple = true;
  file.hidden = true;
  file.setAttribute('aria-label', 'Add review photos');
  file.addEventListener('change', () => { uploadPhotos(row, file.files); file.value = ''; }, { signal });
  const add = document.createElement('button');
  add.type = 'button';
  add.dataset.secondary = '';
  add.append(cameraSvg(), document.createTextNode('Add photos (' + row.draft.photos.length + '/' + REVIEW_MAX + ')'));
  add.addEventListener('click', () => {
    if(row.draft.photos.length >= REVIEW_MAX){ revNote('Up to ' + REVIEW_MAX + ' photos.'); return; }
    file.click();
  }, { signal });
  controls.append(file, add);
  const submit = document.createElement('button');
  submit.type = 'button';
  submit.dataset.primary = '';
  submit.textContent = row.reviewed ? 'Update review' : 'Submit review';
  submit.disabled = row.busy || !sdk.review?.v2?.submit;
  submit.addEventListener('click', () => submitReview(row), { signal });
  controls.append(submit);
  if(row.reviewed){
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.dataset.secondary = '';
    cancel.textContent = 'Cancel';
    cancel.addEventListener('click', () => { resetDraft(row); renderReviews(); }, { signal });
    controls.append(cancel);
  }
  form.append(controls);
  box.append(form);
  return box;
}

function renderReviews(){
  const box = root.querySelector('[data-rev-rows]');
  if(!box) return;
  box.replaceChildren();
  for(const row of reviewRows) box.append(buildRow(row));
  if(focusReviewKey){
    const editing = reviewRows.find((r) => r.itemKey === focusReviewKey && r.draft.editing);
    if(editing){
      const ta = box.querySelector('textarea');
      if(ta) ta.focus();
    }
    focusReviewKey = '';
  }
}

context.onCleanup(() => {
  for(const u of reviewUrls){ try{ URL.revokeObjectURL(u); }catch{ /* 已释放 */ } }
});
`;

const accountJs = (withProfile) => `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
${moneyFn}
let page=1;
let total=0;
let seq=0;
let me=null;

function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function setAlert(t){
  const el=root.querySelector('[data-alert]');
  if(!el) return;
  el.textContent=t||'';
  el.classList.toggle('is-on', !!t);
}

function showLogin(show){
  root.querySelector('[data-login]')?.toggleAttribute('hidden', !show);
  root.querySelector('[data-panel]')?.toggleAttribute('hidden', show);
}

function clearOrders(){
  clearKeepSlots(root.querySelector('[data-list]'));
  setText(root.querySelector('[data-page]'), '');
  root.querySelector('[data-myreviews]')?.setAttribute('hidden', '');
  root.querySelector('[data-myreviews-links]')?.replaceChildren();
  const prev=root.querySelector('[data-prev]');
  const next=root.querySelector('[data-next]');
  if(prev) prev.disabled=true;
  if(next) next.disabled=true;
}

/** 「我的评价」入口（选做）：待评价数来自 sdk.review.v2.orders，取不到就只做订单跳转。 */
function reviewPendingCount(src, rows){
  const direct=[src?.pendingTotal, src?.pending, src?.pendingCount, src?.waitReviewCount, src?.unreviewedCount]
    .map(Number).find((n)=>Number.isFinite(n) && n>=0);
  if(direct!=null) return direct;
  if(!rows.length) return null;
  const sum=rows.reduce((n,r)=>n+(Number(r?.pendingCount ?? r?.pending ?? r?.unreviewedCount ?? r?.count ?? 0)||0),0);
  return sum||null;
}

async function loadMyReviews(records){
  const card=root.querySelector('[data-myreviews]');
  const links=root.querySelector('[data-myreviews-links]');
  if(!card) return;
  if(cfg().showMyReviews===false){ card.hidden=true; links?.replaceChildren(); return; }
  const rowsAll=(records||[]).filter((o)=>o?.id);
  if(!rowsAll.length){ card.hidden=true; links?.replaceChildren(); return; }
  const ids=rowsAll.map((o)=>String(o.id)).slice(0,48);
  let pending=null;
  if(sdk.review?.v2?.orders){
    try{
      const res=await sdk.review.v2.orders({orderIds: ids.join(',')}, {signal});
      if(signal.aborted) return;
      const src=res&&typeof res.data==='object'&&res.data?res.data:res;
      const list=Array.isArray(src)?src:(Array.isArray(src?.orders)?src.orders:Array.isArray(src?.items)?src.items:Array.isArray(src?.records)?src.records:[]);
      pending=reviewPendingCount(src, list);
    }catch{ pending=null; }
  }
  const rateable=rowsAll.filter((o)=>/deliver|received|complete|finish/i.test(String(o?.status||'')+' '+String(o?.statusText||'')));
  const targets=(pending? rowsAll : rateable).slice(0,3);
  card.hidden=!targets.length && !pending;
  setText(root.querySelector('[data-myreviews-text]'), [
    pending? pending+' awaiting review' : '',
    targets.length? 'Open an order to rate items or read your reviews' : ''
  ].filter(Boolean).join(' · '));
  links?.replaceChildren();
  for(const o of targets){
    const a=document.createElement('a');
    a.className='btn';
    a.dataset.secondary='';
    a.textContent=(o.orderNo || 'Order') + (rateable.indexOf(o)>=0 ? ' · rate items' : ' · reviews');
    links?.append(a);
    bindAnyLink(sdk, a, '/account/orders/'+encodeURIComponent(String(o.id)), signal);
  }
}

async function paintOrders(records){
  const list=root.querySelector('[data-list]');
  if(!list) return;
  clearKeepSlots(list);
  if(!(records||[]).length){
    setStatus('No orders yet.');
    return;
  }
  setStatus('');
  for(const order of records){
    const card=document.createElement('a');
    card.className='ai-ac__card';
    card.style.display='block';
    const h=document.createElement('h3');
    h.textContent=order.orderNo || order.id || 'Order';
    const meta=document.createElement('div');
    meta.className='ai-ac__meta';
    meta.textContent=[order.status, order.createTime, money(order.payAmount ?? order.totalAmount, order.currency)].filter(Boolean).join(' · ');
    card.append(h, meta);
    list.append(card);
    const id=String(order.id||'');
    const href=id ? '/account/orders/'+encodeURIComponent(id) : '';
    bindAnyLink(sdk, card, href, signal);
  }
}

async function loadOrders(){
  const my=++seq;
  const list=root.querySelector('[data-list]');
  clearKeepSlots(list);
  for(let i=0;i<3;i+=1) list?.append(skeleton('skel'));
  try{
    const size=Math.max(1, Math.min(48, Number(cfg().pageSize)||10));
    const res=await sdk.order.list({page, size}, {signal});
    if(my!==seq) return;
    total=Number(res?.total)||0;
    await paintOrders(res?.records||[]);
    await loadMyReviews(res?.records||[]);
    setText(root.querySelector('[data-page]'), page+' / '+Math.max(1, Math.ceil(total/size)||1));
    root.querySelector('[data-prev]').disabled=page<=1;
    root.querySelector('[data-next]').disabled=!(page*size<total);
  }catch(err){
    if(my!==seq) return;
    clearKeepSlots(list);
    setAlert(err?.message || 'Failed to load orders.');
  }
}

async function paintProfile(){
  ${withProfile ? `
  const box=root.querySelector('[data-profile]');
  if(!box) return;
  box.replaceChildren();
  try{
    const profile=await sdk.customer.profile({}, {signal});
    const lines=[
      ['Name', profile?.name || me?.name || ''],
      ['Email', profile?.email || me?.email || ''],
      ['Phone', profile?.phone || ''],
    ];
    for(const [k,v] of lines){
      const row=document.createElement('div');
      row.textContent=k+': '+(v||'—');
      box.append(row);
    }
  }catch{
    setText(box, me?.email || 'Signed in');
  }
  ` : `
  setText(root.querySelector('[data-profile]'), me?.email || me?.name || 'Signed in');
  `}
}

async function refreshAuth(){
  setAlert('');
  try{
    if(sdk.auth?.isLoggedIn && !sdk.auth.isLoggedIn()){
      me=null; showLogin(true); clearOrders(); setStatus('Sign in to view your orders.'); return;
    }
    me=await sdk.auth.me({signal});
    if(!me){ showLogin(true); clearOrders(); setStatus('Sign in to view your orders.'); return; }
    showLogin(false);
    await paintProfile();
    page=1;
    await loadOrders();
  }catch{
    me=null; showLogin(true); clearOrders(); setStatus('Session expired. Please sign in.');
  }
}

let cooldown=0;
let coolTimer=0;
function tickCool(){
  const btn=root.querySelector('[data-send]');
  if(!btn) return;
  if(cooldown<=0){ btn.disabled=false; btn.textContent='Send code'; return; }
  btn.disabled=true;
  btn.textContent='Wait '+cooldown+'s';
  coolTimer=setTimeout(()=>{ cooldown-=1; tickCool(); }, 1000);
}

root.querySelector('[data-send]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  if(!email){ setAlert('Enter email.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real verification emails.'); return; }
  setAlert('');
  root.querySelector('[data-send]').disabled=true;
  try{
    await sdk.auth.sendCode({email}, {signal});
    cooldown=60; tickCool();
    setStatus('Code sent.');
  }catch(err){
    setAlert(err?.message || 'Failed to send code.');
    root.querySelector('[data-send]').disabled=false;
  }
}, {signal});

root.querySelector('[data-verify]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  const code=String(root.querySelector('[data-code]')?.value||'').trim();
  if(!email || !code){ setAlert('Enter email and code.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real login.'); return; }
  setAlert('');
  root.querySelector('[data-verify]').disabled=true;
  try{
    await sdk.auth.verifyCode({email, code}, {signal});
    await refreshAuth();
  }catch(err){
    setAlert(err?.message || 'Invalid code.');
  }finally{
    root.querySelector('[data-verify]').disabled=false;
  }
}, {signal});

root.querySelector('[data-logout]')?.addEventListener('click', async ()=>{
  try{ await sdk.auth.logout(); }catch{ /* 本地清理仍刷新 */ }
  page=1; me=null; await refreshAuth();
}, {signal});

root.querySelector('[data-prev]')?.addEventListener('click', ()=>{ if(page>1){ page-=1; loadOrders(); } }, {signal});
root.querySelector('[data-next]')?.addEventListener('click', ()=>{
  const size=Math.max(1, Math.min(48, Number(cfg().pageSize)||10));
  if(page*size<total){ page+=1; loadOrders(); }
}, {signal});

const off1=sdk.events?.on?.('auth:changed', ()=>{ page=1; refreshAuth(); });
const off2=sdk.events?.on?.('auth:expired', ()=>{ page=1; me=null; showLogin(true); clearOrders(); setStatus('Session expired.'); });
context.onCleanup(()=>{
  clearTimeout(coolTimer);
  if(typeof off1==='function') off1();
  if(typeof off2==='function') off2();
});
await refreshAuth();
`;

const orderDetailJs = `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
${moneyFn}
${reviewCoreJs}
let seq=0;
let order=null;

function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function setAlert(t){
  const el=root.querySelector('[data-alert]');
  if(!el) return;
  el.textContent=t||'';
  el.classList.toggle('is-on', !!t);
}

function clearView(){
  setText(root.querySelector('[data-title]'), '');
  setText(root.querySelector('[data-meta]'), '');
  setText(root.querySelector('[data-totals]'), '');
  clearKeepSlots(root.querySelector('[data-items]'));
  setText(root.querySelector('[data-ship]'), '');
  reviewRows = [];
  renderReviews();
  root.querySelector('[data-reviews]')?.setAttribute('hidden', '');
}

async function loadShipment(orderId){
  if(!cfg().enableShipment || !sdk.order?.shipment) return;
  const box=root.querySelector('[data-ship]');
  setText(box, 'Loading shipment…');
  try{
    const ship=await sdk.order.shipment({orderId}, {signal});
    if(!ship){ setText(box, 'No shipment yet.'); return; }
    setText(box, [ship.carrier, ship.trackingNumber, ship.status, ship.shippedAt].filter(Boolean).join(' · '));
  }catch{
    setText(box, 'Shipment unavailable.');
    const retry=root.querySelector('[data-ship-retry]');
    if(retry) retry.hidden=false;
  }
}

async function paint(detail){
  order=detail;
  setText(root.querySelector('[data-title]'), detail.orderNo || detail.id || 'Order');
  setText(root.querySelector('[data-meta]'), [detail.status, detail.createTime].filter(Boolean).join(' · '));
  setText(root.querySelector('[data-totals]'), [
    'Pay '+money(detail.payAmount ?? detail.totalAmount, detail.currency),
    detail.shippingAddress ? [detail.shippingAddress.address1, detail.shippingAddress.city, detail.shippingAddress.country].filter(Boolean).join(', ') : ''
  ].filter(Boolean).join(' · '));
  const items=root.querySelector('[data-items]');
  clearKeepSlots(items);
  for(const it of detail.items || detail.orderItems || []){
    const row=document.createElement('div');
    row.className='ai-ac__item';
    const img=document.createElement('img');
    img.src=withImageWidth(it.skuImage || it.productImage || it.image || '', 128);
    img.alt=it.productName||'';
    const mid=document.createElement('div');
    const h=document.createElement('div');
    h.textContent=it.productName || 'Item';
    const meta=document.createElement('div');
    meta.className='ai-ac__meta';
    meta.textContent=[it.skuName, '×'+(it.quantity||1)].filter(Boolean).join(' ');
    mid.append(h, meta);
    const right=document.createElement('div');
    right.textContent=money(it.price ?? it.unitPriceCents, detail.currency);
    row.append(img, mid, right);
    items.append(row);
  }
  await loadShipment(String(detail.id));
  await loadReviews();
}

async function load(){
  const my=++seq;
  setAlert('');
  clearView();
  root.querySelector('[data-ship-retry]').hidden=true;
  const hold=root.querySelector('[data-items]');
  hold?.append(skeleton('skel'));
  try{
    if(sdk.auth?.isLoggedIn && !sdk.auth.isLoggedIn()){
      setStatus('Sign in required.');
      clearKeepSlots(hold);
      return;
    }
    await sdk.auth.me({signal});
    const id=sdk.navigation.segment('/account/orders', true);
    if(!id){
      setStatus('Missing order id.');
      clearKeepSlots(hold);
      return;
    }
    const detail=await sdk.order.detail({id}, {signal});
    if(my!==seq) return;
    clearKeepSlots(hold);
    await paint(detail||{});
    setStatus('');
  }catch(err){
    if(my!==seq) return;
    clearKeepSlots(hold);
    setAlert(err?.message || 'Unable to load order.');
    setStatus('');
  }
}

root.querySelector('[data-ship-retry]')?.addEventListener('click', ()=>{
  if(order?.id) loadShipment(String(order.id));
}, {signal});
root.querySelector('[data-retry]')?.addEventListener('click', ()=>load(), {signal});
bindAnyLink(sdk, root.querySelector('[data-back]'), '/account', signal);

const off1=sdk.events?.on?.('auth:changed', ()=>load());
const off2=sdk.events?.on?.('auth:expired', ()=>{ clearView(); setStatus('Session expired.'); });
context.onCleanup(()=>{
  if(typeof off1==='function') off1();
  if(typeof off2==='function') off2();
});
await load();
`;

const loginJs = `
const root=context.root, sdk=context.sdk, signal=context.signal;
const cfg=()=>context.params||{};
function setStatus(t){ setText(root.querySelector('[data-status]'), t||''); }
function setAlert(t){
  const el=root.querySelector('[data-alert]');
  if(!el) return;
  el.textContent=t||'';
  el.classList.toggle('is-on', !!t);
}

let cooldown=0, coolTimer=0;
function tickCool(){
  const btn=root.querySelector('[data-send]');
  if(!btn) return;
  if(cooldown<=0){ btn.disabled=false; btn.textContent=cfg().sendLabel||'Send code'; return; }
  btn.disabled=true;
  btn.textContent='Wait '+cooldown+'s';
  coolTimer=setTimeout(()=>{ cooldown-=1; tickCool(); }, 1000);
}

async function goAfterLogin(){
  const href=cfg().successPath || '/account';
  if(sdk.navigation?.navigate) sdk.navigation.navigate(href);
  else location.assign(href);
}

async function checkSession(){
  try{
    if(sdk.auth?.isLoggedIn?.()){
      await sdk.auth.me({signal});
      setStatus('Already signed in.');
      root.querySelector('[data-goto]')?.removeAttribute('hidden');
    }
  }catch{ /* 未登录 */ }
}

root.querySelector('[data-send]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  if(!email){ setAlert('Enter email.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real verification emails.'); return; }
  setAlert('');
  try{
    await sdk.auth.sendCode({email}, {signal});
    cooldown=60; tickCool();
    setStatus('Code sent.');
  }catch(err){
    setAlert(err?.message || 'Failed to send code.');
  }
}, {signal});

root.querySelector('[data-verify]')?.addEventListener('click', async ()=>{
  const email=String(root.querySelector('[data-email]')?.value||'').trim();
  const code=String(root.querySelector('[data-code]')?.value||'').trim();
  if(!email || !code){ setAlert('Enter email and code.'); return; }
  if(sdk.runtime?.preview){ setAlert('Preview blocks real login.'); return; }
  setAlert('');
  root.querySelector('[data-verify]').disabled=true;
  try{
    await sdk.auth.verifyCode({email, code}, {signal});
    await goAfterLogin();
  }catch(err){
    setAlert(err?.message || 'Invalid code.');
  }finally{
    root.querySelector('[data-verify]').disabled=false;
  }
}, {signal});

root.querySelector('[data-goto]')?.addEventListener('click', ()=>goAfterLogin(), {signal});
const off=sdk.events?.on?.('auth:changed', ()=>checkSession());
context.onCleanup(()=>{ clearTimeout(coolTimer); if(typeof off==='function') off(); });
await checkSession();
`;

const accountHtml = (withProfile) => `<section class="ai-ac">
  <h1 data-heading>Account</h1>
  <div class="ai-ac__status" data-status aria-live="polite"></div>
  <p class="ai-ac__alert" data-alert role="alert"></p>
  <div data-login>
    <label>Email<input data-email type="email" autocomplete="email"/></label>
    <label>Code<input data-code inputmode="numeric" autocomplete="one-time-code"/></label>
    <div class="ai-ac__row">
      <button type="button" data-send data-secondary>Send code</button>
      <button type="button" data-verify data-primary>Sign in</button>
    </div>
  </div>
  <div data-panel hidden>
    <div class="ai-ac__profile" data-profile>${withProfile ? '' : ''}</div>
    <div data-plugin-slot="account-overview-after"></div>
    <div class="ai-ac__card" data-myreviews hidden>
      <h3>My reviews</h3>
      <div class="ai-ac__meta" data-myreviews-text aria-live="polite"></div>
      <div class="ai-ac__row" data-myreviews-links></div>
    </div>
    <div class="ai-ac__list" data-list></div>
    <div class="ai-ac__pager">
      <button type="button" data-prev data-secondary>Prev</button>
      <span data-page></span>
      <button type="button" data-next data-secondary>Next</button>
      <button type="button" data-logout data-secondary>Log out</button>
    </div>
  </div>
</section>`;

const orderHtml = `<section class="ai-ac">
  <a class="btn" data-back data-secondary href="/account">Back to account</a>
  <h1 data-title></h1>
  <div class="ai-ac__meta" data-meta></div>
  <div class="ai-ac__status" data-status aria-live="polite"></div>
  <p class="ai-ac__alert" data-alert role="alert"></p>
  <div data-totals></div>
  <div data-plugin-slot="order-detail-summary-after"></div>
  <div class="ai-ac__items" data-items></div>
  <div class="ai-ac__card">
    <h3>Shipment</h3>
    <div data-ship></div>
    <button type="button" data-ship-retry data-secondary hidden>Retry shipment</button>
  </div>
  <div class="ai-ac__card" data-reviews hidden>
    <h3>Rate your items</h3>
    <p class="ai-ac__revnote" data-rev-note aria-live="polite"></p>
    <div data-rev-rows></div>
  </div>
  <div class="ai-ac__row">
    <button type="button" data-retry data-secondary>Retry</button>
  </div>
</section>`;

export const batch4Account = [
  {
    batch: 4,
    acceptanceRef: 'v2-default-login',
    componentKey: 'ai-checklist-login',
    componentName: 'AI-默认登录注册',
    description: '邮箱验证码登录：发送冷却、校验错误与成功后站内跳转。',
    category: '页面组件',
    pageType: '登入/注册页',
    functions: ['auth'],
    loadingBox: LB.page,
    propertyOrder: ['successPath', 'sendLabel'],
    defaultParams: { successPath: '/account', sendLabel: 'Send code' },
    properties: {
      successPath: { type: 'string', title: '登录成功路径', default: '/account' },
      sendLabel: { type: 'string', title: '发送按钮文案', default: 'Send code' },
    },
    htmlCode: `<section class="ai-ac">
  <h1>Sign in</h1>
  <div class="ai-ac__status" data-status aria-live="polite"></div>
  <p class="ai-ac__alert" data-alert role="alert"></p>
  <label>Email<input data-email type="email" autocomplete="email"/></label>
  <label>Code<input data-code inputmode="numeric" autocomplete="one-time-code"/></label>
  <div class="ai-ac__row">
    <button type="button" data-send data-secondary>Send code</button>
    <button type="button" data-verify data-primary>Verify</button>
    <button type="button" data-goto data-secondary hidden>Go to account</button>
  </div>
</section>`,
    cssCode: sharedCss,
    jsBody: loginJs,
  },
  {
    batch: 4,
    acceptanceRef: 'classic-account',
    componentKey: 'ai-checklist-account',
    componentName: 'AI-经典账户中心',
    description: '经典账户中心：登录态、个人资料、订单分页、退出，另有可选的「我的评价」入口；可选 account-overview-after。',
    category: '页面组件',
    pageType: '个人中心页',
    functions: ['account', 'reviews'],
    loadingBox: LB.page,
    propertyOrder: ['pageSize', 'showMyReviews'],
    defaultParams: { pageSize: 10, showMyReviews: true },
    properties: {
      pageSize: { type: 'number', title: '每页订单数', default: 10 },
      showMyReviews: { type: 'boolean', title: '显示我的评价入口（选做）', default: true },
    },
    htmlCode: accountHtml(true),
    cssCode: sharedCss + reviewCss,
    jsBody: accountJs(true),
  },
  {
    batch: 4,
    acceptanceRef: 'v2-default-account',
    componentKey: 'ai-checklist-default-account',
    componentName: 'AI-默认我的订单',
    description: '我的订单：会话校验、分页列表、详情入口与退出，另有可选的「我的评价」入口；会话切换清空旧数据。',
    category: '页面组件',
    pageType: '个人中心页',
    functions: ['account', 'reviews'],
    loadingBox: LB.page,
    propertyOrder: ['pageSize', 'showMyReviews'],
    defaultParams: { pageSize: 10, showMyReviews: true },
    properties: {
      pageSize: { type: 'number', title: '每页订单数', default: 10 },
      showMyReviews: { type: 'boolean', title: '显示我的评价入口（选做）', default: true },
    },
    htmlCode: accountHtml(false),
    cssCode: sharedCss + reviewCss,
    jsBody: accountJs(false),
  },
  {
    batch: 4,
    acceptanceRef: 'classic-order-detail',
    componentKey: 'ai-checklist-order-detail',
    componentName: 'AI-经典订单详情',
    description: '订单详情：授权快照、金额、可选物流，已送达订单可评价（星级 + 文字 + 最多 5 图，支持修改，有 reviewId 时走 sdk.review.v2.remove 删除）。槽 order-detail-summary-after。',
    category: '页面组件',
    pageType: '订单详情页',
    functions: ['order-detail', 'reviews'],
    loadingBox: LB.detail,
    propertyOrder: ['enableShipment', 'enableReviews'],
    defaultParams: { enableShipment: true, enableReviews: true },
    properties: {
      enableShipment: { type: 'boolean', title: '查询物流', default: true },
      enableReviews: { type: 'boolean', title: '已送达订单显示评价入口', default: true },
    },
    htmlCode: orderHtml,
    cssCode: sharedCss + reviewCss,
    jsBody: orderDetailJs,
  },
  {
    batch: 4,
    acceptanceRef: 'v2-default-order-detail',
    componentKey: 'ai-checklist-default-order-detail',
    componentName: 'AI-默认订单详情',
    description: '默认订单详情：归属校验、无物流/失败重试、摘要槽，已送达订单可评价（星级 + 文字 + 最多 5 图，支持修改，有 reviewId 时走 sdk.review.v2.remove 删除）。',
    category: '页面组件',
    pageType: '订单详情页',
    functions: ['order-detail', 'reviews'],
    loadingBox: LB.detail,
    propertyOrder: ['enableShipment', 'enableReviews'],
    defaultParams: { enableShipment: true, enableReviews: true },
    properties: {
      enableShipment: { type: 'boolean', title: '查询物流', default: true },
      enableReviews: { type: 'boolean', title: '已送达订单显示评价入口', default: true },
    },
    htmlCode: orderHtml,
    cssCode: sharedCss + reviewCss,
    jsBody: orderDetailJs,
  },
];
