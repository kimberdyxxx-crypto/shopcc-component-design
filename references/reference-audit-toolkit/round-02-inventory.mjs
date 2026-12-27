// round-02-inventory.mjs — 逐视口区块清单 + 弹窗审计（参考审计工具包，2026-12-28 修正版 v3）
// 用法：先配好 audit.config.json；改 ROOT 后运行
//   ego-browser nodejs -e "await import('file:///C:/.../reference-audit-toolkit/round-02-inventory.mjs')"
// v3 修正（Lorenza + Pebble 实测）：
//   ① Node 侧渐进滚动（避免页面内 setTimeout 循环触发 15s evaluate 超时）；
//   ② section 类型支持连字符/time-stamp 自定义段；
//   ③ 组类名在 .shopify-section 自身，用 classList.contains 判组；
//   ④ 外层 0 高但内部有绝对定位可见子元素的区块（如 Pebble 桌面透明叠图页头 wrapper h=0、内含 <header> h80）仍算可见，
//      高度取「外层与可见直接子元素」的并集（≤ vh*0.25）；
//   ⑤ pinnedHeader 用 header 组内所有可见 header/内层元素在 scroll 300 时实测（Pebble 桌面=80，手机=60）；
//   ⑥ 弹窗检测去重（同一 dialog 不再被 dialog + modal-like 计两次）、附关闭入口匹配（含 I'll pay full price 等拒绝按钮）、
//      overlay-group 区块记录 children/htmlLen 而不以高度判断 configured（关闭态抽屉/弹窗本来 h=0）。
const ROOT = "C:/Users/<you>/ego/ref-audit/<theme>-<preset>"; // ★ 改成你的审计目录
const fs = await import("node:fs/promises");
const cfg = JSON.parse(await fs.readFile(`${ROOT}/audit.config.json`, "utf8"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DEMO = `${cfg.demoOrigin}/`;
const task = await useTaskSpace(cfg.spaceName);
const page = task.page("p1");
const popupLogGlobal = [];
const CLOSE_RE = /close|dismiss|×|关闭|pay full price|no thanks|no, thanks|maybe later|not now|decline|later|skip/i;

const detectOverlays = () => page.evaluate(() => {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const rectInfo = (el) => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity || "1") <= 0.05) return null;
    if (el.closest('[aria-hidden="true"], [inert]')) return null;
    const ix = Math.min(r.right, vw) - Math.max(r.left, 0);
    const iy = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (ix < 8 || iy < 8) return null;
    return { cs, r, ix, iy, areaRatio: (ix * iy) / (vw * vh) };
  };
  const out = []; const seen = new Set();
  document.querySelectorAll("dialog[open]").forEach((d) => {
    seen.add(d); const i = rectInfo(d);
    if (i) out.push({ kind: "dialog", cls: String(d.className).slice(0, 70), area: +i.areaRatio.toFixed(2), text: (d.innerText || "").replace(/\s+/g, " ").trim().slice(0, 160) });
  });
  document.querySelectorAll(".shopify-section").forEach((s) => {
    if (!s.classList.contains("shopify-section-group-overlay-group")) return;
    const i = rectInfo(s);
    if (i && i.r.height > 24 && s.children.length > 0) out.push({ kind: "overlay-section", id: s.id, area: +i.areaRatio.toFixed(2), text: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 140) });
  });
  document.querySelectorAll("[role='dialog'], [class*='modal'], dialog-component").forEach((d) => {
    if (seen.has(d) || d.closest("dialog[open]")) return;
    if (d.tagName.toLowerCase() === "dialog-component" && !d.open && !d.hasAttribute("open")) {
      // custom element dialogs only count when showing via open attr or has visible modal child
      const innerOpen = d.querySelector("dialog[open]"); if (!innerOpen) return;
    }
    const i = rectInfo(d); if (!i) return;
    if ((i.cs.position === "fixed" || i.cs.position === "absolute" || i.cs.position === "relative") && i.areaRatio >= 0.25 && d.children.length > 0) { seen.add(d); out.push({ kind: "modal-like", tag: d.tagName.toLowerCase(), cls: String(d.className).slice(0, 70), area: +i.areaRatio.toFixed(2), text: (d.innerText || "").replace(/\s+/g, " ").trim().slice(0, 140) }); }
  });
  const bodyCs = getComputedStyle(document.body);
  return {
    overlays: out,
    scrollLocked: bodyCs.overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden" || bodyCs.position === "fixed",
    scrollY: Math.round(scrollY),
  };
});

const overlayGroupSummary = () => page.evaluate(() => Array.from(document.querySelectorAll(".shopify-section")).filter((s) => s.classList.contains("shopify-section-group-overlay-group")).map((s) => ({
  id: s.id, children: s.children.length, htmlLen: s.outerHTML.length, textSample: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 100),
  note: "关闭态抽屉/弹窗容器高度为 0 属正常；是否配置请结合 textSample/children 与交互触发判断（不能只看 h=0）",
})));

const closeOverlays = async () => {
  const res = await page.evaluate((reSrc) => {
    const re = new RegExp(reSrc, "i");
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.right > 2 && r.left < vw - 2 && r.bottom > 2 && r.top < vh - 2 && r.width > 10 && r.height > 10 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05 && cs.pointerEvents !== "none" && !el.closest('[aria-hidden="true"]'); };
    const roots = new Set();
    document.querySelectorAll("dialog[open]").forEach((d) => roots.add(d));
    document.querySelectorAll(".shopify-section").forEach((s) => { if (s.classList.contains("shopify-section-group-overlay-group") && s.children.length > 0 && vis(s)) roots.add(s); });
    document.querySelectorAll("[role='dialog'], [class*='modal']").forEach((d) => { if (vis(d) && (d.getBoundingClientRect().width * d.getBoundingClientRect().height) / (vw * vh) >= 0.25) roots.add(d); });
    let clicked = 0; const details = [];
    for (const root of roots) {
      const b = Array.from(root.querySelectorAll("button, a, [role='button']")).find((x) => vis(x) && re.test(String(x.className || "") + " " + (x.getAttribute("aria-label") || "") + " " + (x.innerText || "")));
      if (b) { const d = { tag: b.tagName.toLowerCase(), cls: String(b.className || "").slice(0, 50), text: (b.innerText || "").trim().slice(0, 30), aria: b.getAttribute("aria-label") }; b.click(); clicked++; details.push(d); }
    }
    let forceClosed = 0;
    for (const root of roots) {
      const dlg = root.tagName.toLowerCase() === "dialog" ? root : root.querySelector("dialog[open]") || (root.tagName.toLowerCase() === "dialog" ? root : null);
      if (dlg && dlg.open && typeof dlg.close === "function") { try { dlg.close(); forceClosed++; } catch (e) {} }
    }
    return { clicked, forceClosed, details };
  }, CLOSE_RE.source);
  await sleep(350);
  await page.keyboard.press("Escape").catch(() => null);
  await sleep(300);
  return res;
};

for (const vpName of (cfg.viewportsToAudit || ["desktop", "mobile"])) {
  const vpCfg = cfg.viewports[vpName] || (vpName === "mobile" ? { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: vpCfg.width, height: vpCfg.height, deviceScaleFactor: vpCfg.deviceScaleFactor || 1, mobile: Boolean(vpCfg.mobile) });
  let gotoWarn = "";
  try { await page.goto(DEMO); } catch (e) { gotoWarn = String(e).slice(0, 180); }
  await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
  await page.waitForFunction(() => document.fonts && document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);
  await sleep(1000);
  const popupLog = popupLogGlobal;
  popupLog.push({ viewport: vpName, at: "load+1s", ...(await detectOverlays()) });
  await sleep(3000);
  popupLog.push({ viewport: vpName, at: "load+4s", ...(await detectOverlays()) });
  if (popupLog[popupLog.length - 1].overlays.length > 0) {
    await page.screenshot({ path: `${ROOT}/shots/popups/${vpName}-load-popup.png` }).catch(() => null);
    popupLog.push({ viewport: vpName, at: "load-popup-close-attempt", close: await closeOverlays() });
    popupLog.push({ viewport: vpName, at: "load-popup-after-close", ...(await detectOverlays()) });
  }

  // Node-side progressive scroll with periodic popup checks
  const si = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, step: Math.max(320, Math.round(innerHeight * 0.8)) }));
  let stepIdx = 0;
  for (let y = 0; y <= Math.min(si.h, 90000); y += si.step) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await sleep(130);
    stepIdx++;
    if (stepIdx % 5 === 0) {
      const st = await detectOverlays();
      if (st.overlays.length > 0) {
        popupLog.push({ viewport: vpName, at: `scroll-${y}`, ...st });
        await page.screenshot({ path: `${ROOT}/shots/popups/${vpName}-scroll-popup-${y}.png` }).catch(() => null);
        const cl = await closeOverlays();
        popupLog.push({ viewport: vpName, at: `scroll-${y}-close-attempt`, close: cl });
        popupLog.push({ viewport: vpName, at: `scroll-${y}-after-close`, ...(await detectOverlays()) });
      }
    }
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(400);
  popupLog.push({ viewport: vpName, at: "after-scroll-top", ...(await detectOverlays()) });

  // header probe (descendant-aware)
  const measureHeads = () => page.evaluate(() => {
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
  const headerStateTop = await measureHeads();
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await sleep(800);
  const headerStateScrolled = await measureHeads();
  const pinnedHeader = headerStateScrolled.pinned || 0;
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(350);

  const sections = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll(".shopify-section"));
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const list = [];
    nodes.forEach((el, index) => {
      const cs = getComputedStyle(el); const id = el.id || ""; const cls = String(el.className || "");
      const group = /shopify-section-group-overlay-group/.test(cls) ? "overlay" : /shopify-section-group-header-group/.test(cls) ? "header" : /shopify-section-group-footer-group/.test(cls) ? "footer" : "main";
      let type = "unknown"; let typeRaw = "";
      const m1 = id.match(/__([a-zA-Z0-9_-]+)_([a-zA-Z0-9]+)$/);
      if (m1 && !/^[a-f0-9]{8,}$/i.test(m1[2])) { type = m1[1]; typeRaw = m1[1]; }
      else if (id.includes("__header")) type = "header";
      else if (id.includes("__footer")) type = "footer";
      else if (id.includes("__utility-bar")) type = "utility-bar";
      else if (id.includes("__popup")) type = "popup";
      else if (m1) { typeRaw = m1[1]; type = /^\d/.test(m1[1]) ? `custom-${m1[1].slice(0, 10)}` : m1[1]; }
      else { const m2 = id.match(/__([a-zA-Z0-9_-]+)$/); typeRaw = m2 ? m2[1] : ""; type = typeRaw ? (/^\d/.test(typeRaw) ? `custom-${typeRaw.slice(0, 10)}` : typeRaw) : "unknown"; }
      const prevStyle = el.getAttribute("style"); const pos = cs.position;
      if (pos === "sticky" || pos === "fixed") el.style.setProperty("position", "relative", "important");
      const rect = el.getBoundingClientRect();
      let flowTop = rect.top + scrollY, bottom = rect.bottom;
      if (rect.height < 2) {
        // zero-height wrapper (e.g. transparent overlay header with abs-positioned <header> child)
        for (const ch of Array.from(el.children)) {
          const cs2 = getComputedStyle(ch);
          if (cs2.display === "none" || cs2.visibility === "hidden") continue;
          const r2 = ch.getBoundingClientRect();
          if (r2.width >= vw * 0.45 && r2.height >= 16 && r2.height <= vh * 0.25) { flowTop = Math.min(flowTop, r2.top + scrollY); bottom = Math.max(bottom, r2.bottom); }
        }
      }
      if (prevStyle === null) el.removeAttribute("style"); else el.setAttribute("style", prevStyle);
      flowTop = Math.round(flowTop * 10) / 10;
      const height = Math.round(Math.max(rect.height, bottom - (rect.top + scrollY)) * 10) / 10;
      const visible = cs.display !== "none" && cs.visibility !== "hidden" && height > 0;
      const stickyKids = Array.from(el.querySelectorAll("*")).slice(0, 120).filter((k) => getComputedStyle(k).position === "sticky").slice(0, 3).map((k) => ({ tag: k.tagName.toLowerCase(), cls: String(k.className).slice(0, 80), h: Math.round(k.getBoundingClientRect().height) }));
      const clone = el.cloneNode(true); clone.querySelectorAll("script, style, noscript, template").forEach((n) => n.remove());
      list.push({ index: index + 1, id, type, typeRaw, group, cls: cls.slice(0, 120), visible, position: pos, wrapperHeight: Math.round(rect.height * 10) / 10, flowTop, height, hasStickyInner: stickyKids.length > 0, stickyKids, isRunway: stickyKids.length > 0 && height > vh * 1.5, textSample: String(clone.textContent || "").replace(/\s+/g, " ").trim().slice(0, 320) });
    });
    return { viewport: { innerWidth, innerHeight, clientWidth: vw, scrollHeight: document.documentElement.scrollHeight }, total: list.length, visibleCount: list.filter((s) => s.visible && s.group !== "overlay").length, sections: list };
  });
  const out = { ...sections, viewportName: vpName, viewportCfg: vpCfg, gotoWarn, headerProbe: { headerStateTop, headerStateScrolled, pinnedHeader }, popups: popupLogGlobal.filter((p) => p.viewport === vpName), capturedAt: new Date().toISOString() };
  await fs.writeFile(`${ROOT}/sections.${vpName}.json`, JSON.stringify(out, null, 2), "utf8");
  console.log(vpName, "viewport:", JSON.stringify(sections.viewport), "pinnedHeader:", pinnedHeader, "gotoWarn:", gotoWarn);
  console.log("  popups:", popupLogGlobal.filter((p) => p.viewport === vpName).map((p) => `${p.at}:${p.overlays ? p.overlays.length : (p.close ? "clicked=" + p.close.clicked + ",force=" + p.close.forceClosed : "")}`).join(" | "));
  for (const s of sections.sections) console.log(`  ${String(s.index).padStart(2, "0")} | ${s.type} | ${s.group} | vis=${s.visible} | top=${s.flowTop} h=${s.height} | sticky=${s.stickyKids.length} runway=${s.isRunway} | ${s.textSample.slice(0, 60)}`);
}
await fs.writeFile(`${ROOT}/popups.json`, JSON.stringify({ timeline: popupLogGlobal, overlayGroupSections: await overlayGroupSummary(), capturedAt: new Date().toISOString() }, null, 2), "utf8");
