// round-03-capture.mjs — 逐区块截图 + 计算样式 + 预检（参考审计工具包，2026-12-28 修正版）
// 用法：
//   1) 将 config.example.json 复制到 <auditRoot>/audit.config.json 并填写（auditRoot 绝对路径正斜杠）
//   2) 写 <auditRoot>/capture-request.json，例如：
//      { "viewport": "desktop", "url": "https://demo.myshopify.com/", "manifestFile": "sections.desktop.json", "shotSubdir": "desktop", "start": 1, "end": 999 }
//   3) 把下面 ROOT 改成 <auditRoot>；运行：
//      ego-browser nodejs -e "await import('file:///C:/.../reference-audit-toolkit/round-03-capture.mjs')"
// 本脚本已包含 Lorenza suede 采集复盘后的修正：Node 侧渐进滚动、实测 pinnedHeader（兼容 JS sticky 祖先容器）、
// 顶部 zone 单独处理、按可用高度分段、预检用 clientWidth + 真实弹窗条件、带连字符/时间戳 section 类型解析。
const ROOT = "C:/Users/<you>/ego/ref-audit/<theme>-<preset>"; // ★ 改成你的审计目录
const fs = await import("node:fs/promises");
const cfg = JSON.parse(await fs.readFile(`${ROOT}/audit.config.json`, "utf8"));
const req = JSON.parse(await fs.readFile(`${ROOT}/capture-request.json`, "utf8"));
const OUT = ROOT;
const VIEW = req.viewport;
const URL_ = req.url || `${cfg.demoOrigin}/`;
const manifestFile = req.manifestFile;
const shotSubdir = req.shotSubdir;
const START = req.start == null ? 1 : req.start;
const END = req.end == null ? 999 : req.end;
const vp = cfg.viewports?.[VIEW] || (VIEW === "mobile" ? { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
await fs.mkdir(`${OUT}/shots/${shotSubdir}`, { recursive: true });
const manifest = JSON.parse(await fs.readFile(`${OUT}/${manifestFile}`, "utf8"));
const task = await useTaskSpace(cfg.spaceName);
const page = task.page("p1");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const pngSize = (buf) => ({ w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) });

await page.cdp("Emulation.setDeviceMetricsOverride", { width: vp.width, height: vp.height, deviceScaleFactor: 1, mobile: vp.mobile });
let gotoWarn = "";
try { await page.goto(URL_); } catch (e) { gotoWarn = String(e).slice(0, 200); }
await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
await page.waitForFunction(() => document.fonts && document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);
await sleep(600);

// Node-side progressive scroll (avoids 15s in-page evaluate timeout & background timer throttling)
const scrollInfo = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, step: Math.max(320, Math.round(innerHeight * 0.8)) }));
{
  const maxY = Math.min(scrollInfo.h, 90000);
  for (let y = 0; y <= maxY; y += scrollInfo.step) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await sleep(130);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
}
await sleep(400);

const measureHeaders = () => page.evaluate(() => {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const heads = Array.from(document.querySelectorAll(".shopify-section")).filter((x) => x.classList.contains("shopify-section-group-header-group"));
  const rows = []; let pinned = 0;
  const consider = (el) => {
    const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || r.width < vw * 0.35 || r.height < 16 || r.height > vh * 0.45) return;
    rows.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").replace(/\s+/g, " ").slice(0, 60), y: Math.round(r.y), bottom: Math.round(r.bottom), h: Math.round(r.height), pos: cs.position });
    if (r.top >= -6 && r.top <= 8 && r.bottom > 20) pinned = Math.max(pinned, Math.round(r.bottom));
  };
  heads.forEach((h) => { consider(h); h.querySelectorAll("header, [class*='header__top'], [class*='header__background-inner']").forEach(consider); });
  return { pinned, rows: rows.slice(0, 14) };
});
const headerStateTop = await measureHeaders();
await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
await sleep(800);
const headerStateScrolled = await measureHeaders();
const pinnedHeader = headerStateScrolled.pinned || 0;
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
await sleep(300);
console.log("headerStateTop:", JSON.stringify(headerStateTop));
console.log("headerStateScrolled:", JSON.stringify(headerStateScrolled), "=> pinnedHeader:", pinnedHeader);

async function preflightState(idx) {
  return page.evaluate((sectionIndex) => {
    const vw = document.documentElement.clientWidth;
    const vh = innerHeight;
    const rectInfo = (el) => {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity || "1") <= 0.05) return null;
      if (el.closest('[aria-hidden="true"]')) return null;
      const ix = Math.min(r.right, vw) - Math.max(r.left, 0);
      const iy = Math.min(r.bottom, vh) - Math.max(r.top, 0);
      if (ix < 8 || iy < 8) return null;
      return { cs, r, ix, iy, areaRatio: (ix * iy) / (vw * vh) };
    };
    const overlays = []; const seen = new Set();
    document.querySelectorAll("dialog[open]").forEach((d) => { seen.add(d); const i = rectInfo(d); if (i) overlays.push({ kind: "dialog", cls: String(d.className).slice(0, 70), area: +i.areaRatio.toFixed(2), text: (d.innerText || "").replace(/\s+/g, " ").trim().slice(0, 120) }); });
    document.querySelectorAll(".shopify-section").forEach((s) => { if (!s.classList.contains("shopify-section-group-overlay-group")) return; const i = rectInfo(s); if (i && i.r.height > 24 && s.children.length > 0) overlays.push({ kind: "overlay-section", id: s.id.slice(-24), area: +i.areaRatio.toFixed(2) }); });
    document.querySelectorAll("[role='dialog'], [class*='modal'], dialog-component").forEach((d) => {
      if (seen.has(d) || d.closest("dialog[open]")) return;
      if (d.tagName.toLowerCase() === "dialog-component" && !d.open && !d.hasAttribute("open") && !d.querySelector("dialog[open]")) return;
      const i = rectInfo(d); if (!i) return;
      const pos = i.cs.position;
      if ((pos === "fixed" || pos === "absolute") && i.areaRatio >= 0.25 && d.children.length > 0) { seen.add(d); overlays.push({ kind: "modal-like", tag: d.tagName.toLowerCase(), cls: String(d.className).slice(0, 70), pos, area: +i.areaRatio.toFixed(2) }); }
    });
    const bodyCs = getComputedStyle(document.body);
    const locked = bodyCs.overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden" || bodyCs.position === "fixed";
    const secs = Array.from(document.querySelectorAll(".shopify-section"));
    const target = secs[sectionIndex - 1];
    const cx = Math.round(vw / 2), cy = Math.round(vh / 2);
    const center = document.elementFromPoint(cx, cy);
    const centerInTarget = Boolean(target && center && (target === center || target.contains(center)));
    let imgsBad = 0, imgsTotal = 0;
    if (target) target.querySelectorAll("img").forEach((im) => {
      const r = im.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100 || r.width < 8) return;
      imgsTotal++;
      if (im.getAttribute("src") && !(im.complete && im.naturalWidth > 0)) imgsBad++;
    });
    return { overlays, locked, centerInTarget, centerTag: center ? center.tagName.toLowerCase() + "." + String(center.className).slice(0, 48) : null, imgsBad, imgsTotal, scrollY: Math.round(scrollY), clientW: vw };
  }, idx);
}

async function closeOverlays() {
  const res = await page.evaluate(() => {
    const rx = /close|dismiss|×|关闭|pay full price|no thanks|no, thanks|maybe later|not now|decline|later|skip/i;
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.right > 2 && r.left < vw - 2 && r.bottom > 2 && r.top < vh - 2 && r.width > 10 && r.height > 10 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05 && cs.pointerEvents !== "none" && !el.closest('[aria-hidden="true"]'); };
    const roots = new Set();
    document.querySelectorAll("dialog[open]").forEach((d) => roots.add(d));
    document.querySelectorAll(".shopify-section").forEach((s) => { if (s.classList.contains("shopify-section-group-overlay-group") && s.children.length > 0 && vis(s)) roots.add(s); });
    document.querySelectorAll("[role='dialog'], [class*='modal']").forEach((d) => { if (vis(d) && (d.getBoundingClientRect().width * d.getBoundingClientRect().height) / (vw * vh) >= 0.25) roots.add(d); });
    let clicked = 0; const details = [];
    for (const root of roots) {
      const b = Array.from(root.querySelectorAll("button, a, [role='button']")).find((x) => vis(x) && rx.test(String(x.className || "") + " " + (x.getAttribute("aria-label") || "") + " " + (x.innerText || "")));
      if (b) { details.push({ tag: b.tagName.toLowerCase(), cls: String(b.className || "").slice(0, 50), text: (b.innerText || "").trim().slice(0, 30), aria: b.getAttribute("aria-label") }); b.click(); clicked++; }
    }
    let forceClosed = 0;
    for (const root of roots) {
      const dlg = root.tagName.toLowerCase() === "dialog" ? root : root.querySelector("dialog[open]");
      if (dlg && dlg.open && typeof dlg.close === "function") { try { dlg.close(); forceClosed++; } catch (e) {} }
    }
    return { clicked, forceClosed, details };
  });
  await sleep(350);
  await page.keyboard.press("Escape").catch(() => null);
  await sleep(300);
  return res;
}

async function collectStyles(idx) {
  return page.evaluate((sectionIndex) => {
    const el = Array.from(document.querySelectorAll(".shopify-section"))[sectionIndex - 1];
    if (!el) return null;
    const clean = (s) => String(s || "").replace(/\s+/g, " ").trim();
    const shown = (n) => { const r = n.getBoundingClientRect(); const cs = getComputedStyle(n); return r.width > 4 && r.height > 4 && cs.display !== "none" && cs.visibility !== "hidden"; };
    const pick = (n, props) => { const cs = getComputedStyle(n); const out = {}; for (const p of props) out[p] = cs[p]; return out; };
    const rectOf = (n) => { const r = n.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height) }; };
    const rootCs = getComputedStyle(el);
    const root = pick(el, ["backgroundColor", "backgroundImage", "color", "fontFamily", "paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "position", "overflow"]);
    const firstChild = el.querySelector(":scope > div, :scope > section, :scope > .shopify-section__inner");
    if (firstChild && shown(firstChild)) root.innerBg = getComputedStyle(firstChild).backgroundColor;
    const headings = Array.from(el.querySelectorAll("h1,h2,h3")).filter(shown).slice(0, 4).map((n) => ({ tag: n.tagName.toLowerCase(), text: clean(n.textContent).slice(0, 140), ...pick(n, ["fontFamily", "fontSize", "fontWeight", "lineHeight", "letterSpacing", "textTransform", "color"]) }));
    const paras = Array.from(el.querySelectorAll("p")).filter(shown).slice(0, 3).map((n) => ({ text: clean(n.textContent).slice(0, 180), ...pick(n, ["fontFamily", "fontSize", "lineHeight", "fontWeight", "color"]) }));
    const buttons = Array.from(el.querySelectorAll("a,button")).filter(shown).filter((n) => {
      const cs = getComputedStyle(n); const cls = String(n.className || "");
      return /btn|button|link|cta/i.test(cls) || cs.backgroundColor !== "rgba(0, 0, 0, 0)" || cs.borderTopWidth !== "0px";
    }).slice(0, 4).map((n) => ({ text: clean(n.textContent).slice(0, 40), ...rectOf(n), ...pick(n, ["backgroundColor", "color", "borderRadius", "fontSize", "fontWeight", "paddingTop", "paddingLeft", "borderTopWidth", "borderTopColor", "textTransform", "letterSpacing"]) }));
    const images = Array.from(el.querySelectorAll("img")).filter(shown).slice(0, 6).map((n) => ({ src: String(n.currentSrc || n.src || "").slice(0, 150), naturalWidth: n.naturalWidth, naturalHeight: n.naturalHeight, loaded: n.complete && n.naturalWidth > 0, ...rectOf(n), ...pick(n, ["objectFit", "objectPosition"]), parentBg: n.parentElement ? getComputedStyle(n.parentElement).backgroundColor : "" }));
    const badges = Array.from(el.querySelectorAll("[class*='badge'],[class*='pill'],[class*='tag'],[class*='label']")).filter(shown).slice(0, 5).map((n) => ({ text: clean(n.textContent).slice(0, 30), ...pick(n, ["backgroundColor", "color", "borderRadius", "fontSize", "textTransform", "letterSpacing"]) }));
    const prices = Array.from(el.querySelectorAll("[class*='price']")).filter(shown).slice(0, 4).map((n) => ({ text: clean(n.textContent).slice(0, 40), ...pick(n, ["color", "fontSize", "fontWeight"]) }));
    const pseudo = (n) => {
      if (!n) return null;
      const info = (cs) => cs && cs.content && cs.content !== "none" && cs.content !== "normal" ? { content: cs.content, width: cs.width, height: cs.height, backgroundColor: cs.backgroundColor, borderTopColor: cs.borderTopColor, borderRadius: cs.borderRadius } : null;
      return { before: info(getComputedStyle(n, "::before")), after: info(getComputedStyle(n, "::after")) };
    };
    const firstHeading = Array.from(el.querySelectorAll("h1,h2,h3")).find(shown) || null;
    const links = Array.from(new Set(Array.from(el.querySelectorAll("a[href]")).slice(0, 50).map((a) => clean(a.textContent).slice(0, 30) + " -> " + a.getAttribute("href")))).slice(0, 20);
    const dataComp = el.querySelector("[data-component]");
    return { root, dataComponent: dataComp ? dataComp.getAttribute("data-component") : "", pseudo: { section: pseudo(el), heading: pseudo(firstHeading) }, headings, paragraphs: paras.slice(0, 2), buttons, images, badges, prices, links };
  }, idx);
}

const vh = vp.height;
const results = [];
for (const sec of manifest.sections) {
  if (sec.index < START || sec.index > END) continue;
  if (!sec.visible || sec.height <= 0 || sec.group === "overlay") continue;
  const typeRaw = sec.type;
  const typeSlug = /^\d/.test(typeRaw) ? `custom-${String(typeRaw).slice(0, 10)}` : typeRaw.replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  const slug = `${String(sec.index).padStart(2, "0")}-${typeSlug}`;
  const isTopZone = sec.group === "header" || sec.flowTop <= pinnedHeader + 140;
  const planned = [];
  if (sec.isRunway) {
    const run = Math.max(1, sec.height - vh);
    for (const p of [0, 0.25, 0.5, 0.75, 1]) planned.push({ y: Math.max(0, Math.round(sec.flowTop + run * p)), suffix: `-p${Math.round(p * 100)}` });
  } else if (isTopZone) {
    if (sec.flowTop + sec.height <= vh + 16) planned.push({ y: 0, suffix: "" });
    else {
      const step = Math.round(vh * 0.78);
      const maxY = Math.max(0, Math.round(sec.flowTop + sec.height - vh));
      let part = 1;
      planned.push({ y: 0, suffix: `-part${part++}` });
      let y = 0;
      while (y < maxY) { y = Math.min(maxY, y + step); planned.push({ y, suffix: `-part${part++}` }); }
    }
  } else {
    const usable = vh - pinnedHeader;
    const startY = Math.max(0, Math.round(sec.flowTop - pinnedHeader));
    if (sec.height <= usable + 16) planned.push({ y: startY, suffix: "" });
    else {
      const step = Math.round(usable * 0.78);
      const maxY = Math.max(startY, Math.round(sec.flowTop + sec.height - vh));
      let part = 1;
      planned.push({ y: startY, suffix: `-part${part++}` });
      let y = startY;
      while (y < maxY) { y = Math.min(maxY, y + step); planned.push({ y, suffix: `-part${part++}` }); }
    }
  }
  const shots = [];
  const shotMeta = [];
  try {
    for (const plan of planned) {
      await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), plan.y);
      await sleep(480);
      for (let attempt = 0; attempt < 3; attempt++) {
        const bad = await page.evaluate((i) => {
          const el = Array.from(document.querySelectorAll(".shopify-section"))[i - 1];
          if (!el) return 0;
          return Array.from(el.querySelectorAll("img")).filter((im) => { const r = im.getBoundingClientRect(); return r.bottom > -50 && r.top < innerHeight + 50 && r.width > 8 && im.getAttribute("src") && !(im.complete && im.naturalWidth > 0); }).length;
        }, sec.index);
        if (!bad) break;
        await sleep(600);
      }
      let pf = await preflightState(sec.index);
      if (pf.overlays.length > 0) { await closeOverlays(); await sleep(350); pf = await preflightState(sec.index); }
      const file = `${OUT}/shots/${shotSubdir}/${slug}${plan.suffix}.png`;
      await page.screenshot({ path: file });
      const buf = await fs.readFile(file);
      shots.push(file);
      shotMeta.push({ file, docY: plan.y, png: pngSize(buf), isTopZone, pinnedHeader, preflight: { overlays: pf.overlays.length, overlayDetail: pf.overlays, locked: pf.locked, centerInTarget: pf.centerInTarget, imgsBad: pf.imgsBad, imgsTotal: pf.imgsTotal, scrollY: pf.scrollY, clientW: pf.clientW } });
    }
    const styles = await collectStyles(sec.index);
    Object.assign(sec, { slug, typeRaw, shots, shotMeta, styles, verified: false, notes: "" });
    console.log("captured", sec.index, typeSlug, "shots:", planned.length, "ys:", planned.map((p) => p.y).join(","), "ov:", shotMeta.map((m) => m.preflight.overlays).join("/"), "center:", shotMeta.map((m) => m.preflight.centerInTarget ? "Y" : "N").join("/"));
    results.push({ index: sec.index, ok: true });
  } catch (e) {
    Object.assign(sec, { slug, typeRaw, shots, shotMeta, error: String(e).slice(0, 240) });
    console.log("ERROR", sec.index, typeSlug, String(e).slice(0, 200));
    results.push({ index: sec.index, ok: false });
  }
  await fs.writeFile(`${OUT}/${manifestFile}`, JSON.stringify(manifest, null, 2), "utf8");
}
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
// save header state info into manifest
manifest.headerProbe = { headerStateTop, headerStateScrolled, pinnedHeader };
await fs.writeFile(`${OUT}/${manifestFile}`, JSON.stringify(manifest, null, 2), "utf8");
await page.cdp("Emulation.clearDeviceMetricsOverride").catch(() => null);
console.log("DONE", JSON.stringify(results));
