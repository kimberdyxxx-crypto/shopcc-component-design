// round-02-inventory.mjs — 逐视口区块清单 + 弹窗/页头审计（参考审计工具包 v4，2026-12-28 六主题冒烟修正）
// 用法：先配好 audit.config.json（theme/preset/themeUrl/demoOrigin/spaceName/viewports）；改 ROOT 后运行：
//   ego-browser nodejs -e "await import('file:///C:/.../reference-audit-toolkit/round-02-inventory.mjs')"
// v4 新增（Lorenza / Pebble / Shapes / Local / Igloo / Lollipop / Athora 冒烟实测）：
//   ① 通用弹窗识别：dialog[open] + 自定义标签 modal-box/quick-add-modal/custom-popup/modal-dialog + overlay/layer 组 section + 固定定位 modal/popup 元素（排除 modal-opener/trigger/button 等包装、排除 hide-popup）；
//   ② 弹窗按元素去重；区分常驻底栏（mobile_bottom_navbar/toolbar 等）不当作弹窗，记 persistentBars；
//   ③ 年龄验证门（如 Local lively <modal-box class="popup-age-verification active">，无关闭按钮只有 Enter）自动确认进入并记 ageGateConfirmed；
//   ④ overlay/layer 组检测支持 shopify-section-group-layer-group 及 display:contents；main 内 h0 弹窗挂载（popup-age-verification/store-selector）记录可见性/子节点；
//   ⑤ 页头探测改 descendant-aware：包含 header 组 section 的直接子元素（data-island.site-header 等）与 [class*='header'] 元素；并在 scroll 300（下滑）与再上滑到 250 分别测量，记录 revealedPinned/autoHideHeader（Athora 下滑隐藏 top:-60、上滑固定在 0..60）；
//   ⑥ section 类型解析：支持连字符、时间戳、UUID（缩短 custom-xxxxxxxx）与 shopify-section-<name> 直接 ID；任意非 header/footer 的 section-group 归为 overlay。
const ROOT = "C:/Users/<you>/ego/ref-audit/<theme>-<preset>"; // ★ 改成你的审计目录
const fs = await import("node:fs/promises");
const cfg = JSON.parse(await fs.readFile(`${ROOT}/audit.config.json`, "utf8"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DEMO = `${cfg.demoOrigin}/`;
const task = await useTaskSpace(cfg.spaceName);
const page = task.page("p1");
const CLOSE_RE_SRC = "close|dismiss|×|关闭|pay full price|no thanks|no, thanks|maybe later|not now|decline|later|skip|btn-close|modal-close|quick-add__close|drawer-menu__close";
const AGE_RE_SRC = "age verification|verify (your )?age|over the age|over 18|over 21|are you (over )?(18|21)|must be (18|21)";
const CONFIRM_RE_SRC = "enter|yes|i am|i'm over|confirm|agree|continue";
const OVERLAY_CANDS_SRC = "dialog[open], modal-box, quick-add-modal, custom-popup, modal-dialog, dialog-component, [role='dialog'], [class*='modal'], [class*='popup'], [id*='popup']";
const EXCLUDE_MODAL_SRC = "modal-opener|modal-trigger|modal-button|modal-link|modal-toggle|popup-link|popup-trigger|popup-button|quick-add-modal__|popup-title|popup-text|popup__inner|popup--inner|rt-cart-popup|modal-heading|modal-close";
const PERSISTENT_BAR_SRC = "bottom[_-]?nav|navbar|bottom[_-]?bar|toolbar|sticky[_-]?(bar|atc|add|cart)|mobile[_-]?nav|announcement";

const detectOverlays = () => page.evaluate(({ overlayCands, excludeModal, persistentBar }) => {
  const vw = document.documentElement.clientWidth, vh = innerHeight;
  const rxC = new RegExp(overlayCands, "i"), rxX = new RegExp(excludeModal, "i"), rxP = new RegExp(persistentBar, "i");
  const info = (el) => {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || Number(cs.opacity || "1") <= 0.05) return null;
    if (el.closest('[aria-hidden="true"], [inert]')) return null;
    const ix = Math.min(r.right, vw) - Math.max(r.left, 0);
    const iy = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (ix < 8 || iy < 8) return null;
    return { cs, r, ix, iy, area: (ix * iy) / (vw * vh) };
  };
  const out = [], persistent = [], seen = new Set();
  const add = (kind, el, i, extra = {}) => {
    if (seen.has(el)) return; seen.add(el);
    out.push({ kind, tag: el.tagName.toLowerCase(), id: el.id, cls: String(el.className || "").replace(/\s+/g, " ").slice(0, 80), area: +(i ? i.area : 0).toFixed(2), text: (el.innerText || "").replace(/\s+/g, " ").trim().slice(0, 140), ...extra });
  };
  document.querySelectorAll("dialog[open]").forEach((d) => { const i = info(d); if (i) add("dialog", d, i); });
  document.querySelectorAll("modal-box, quick-add-modal, custom-popup, modal-dialog").forEach((el) => {
    if (seen.has(el)) return;
    const cls = String(el.className || "");
    if (/hide-popup|hidden/.test(cls)) return;
    const i = info(el); if (!i) return;
    if (i.cs.position !== "fixed" && i.cs.position !== "absolute") return;
    if (i.area < 0.18 && i.r.height < vh * 0.5) return;
    add("modal-tag", el, i);
  });
  document.querySelectorAll(".shopify-section").forEach((s) => {
    const cls = String(s.className || "");
    if (!/shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls)) return;
    if (/shopify-section-group-(header-group|footer-group)/.test(cls)) return;
    if (getComputedStyle(s).display === "contents") {
      Array.from(s.querySelectorAll("*")).slice(0, 60).forEach((ch) => {
        const i = info(ch);
        if (i && i.cs.position === "fixed" && ch.children.length > 0 && (i.area >= 0.18 || i.r.height >= vh * 0.5) && !rxX.test(ch.tagName + " " + String(ch.className || ""))) add("layer-child", ch, i);
      });
      return;
    }
    const i = info(s); if (!i || i.r.height < 24 || s.children.length === 0) return;
    if (rxP.test(s.id + " " + cls) && i.r.height <= 140) { persistent.push({ id: s.id, cls: cls.slice(0, 80), h: Math.round(i.r.height), text: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80) }); return; }
    if (i.area >= 0.15 || i.r.height >= vh * 0.5) add("overlay-section", s, i);
    else persistent.push({ id: s.id, cls: cls.slice(0, 80), h: Math.round(i.r.height), text: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 80), note: "small visible overlay-group item; treated as persistent bar" });
  });
  document.querySelectorAll("[role='dialog'], [class*='modal'], [class*='popup'], [id*='popup'], dialog-component").forEach((d) => {
    if (seen.has(d) || d.closest("dialog[open]")) return;
    const tag = d.tagName.toLowerCase(); const cls = String(d.className || "");
    if (tag === "dialog-component" && !d.open && !d.hasAttribute("open") && !d.querySelector("dialog[open]")) return;
    if (rxX.test(tag + " " + cls)) return;
    if (d.children.length === 0) return;
    const i = info(d); if (!i) return;
    if (i.cs.position !== "fixed") return;
    if (i.area < 0.18 && i.r.height < vh * 0.5) return;
    add("modal-like", d, i);
  });
  const bodyCs = getComputedStyle(document.body);
  const scrollLocked = bodyCs.overflow === "hidden" || getComputedStyle(document.documentElement).overflow === "hidden" || bodyCs.position === "fixed";
  return { overlays: out, persistentBars: persistent, scrollLocked, bodyClasses: document.body.className.slice(0, 120), scrollY: Math.round(scrollY), suspectedHiddenOverlay: out.length === 0 && scrollLocked };
}, { overlayCands: OVERLAY_CANDS_SRC, excludeModal: EXCLUDE_MODAL_SRC, persistentBar: PERSISTENT_BAR_SRC });

const overlayGroupSummary = () => page.evaluate(() => Array.from(document.querySelectorAll(".shopify-section")).filter((s) => {
  const cls = String(s.className || "");
  return /shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls) && !/shopify-section-group-(header-group|footer-group)/.test(cls);
}).map((s) => ({
  id: s.id, cls: String(s.className).replace(/\s+/g, " ").slice(0, 90), children: s.children.length, htmlLen: s.outerHTML.length,
  textSample: (s.innerText || "").replace(/\s+/g, " ").trim().slice(0, 100),
  note: "关闭态抽屉/弹窗容器高度为 0 或 display:contents 属正常；是否配置结合 textSample/children 与交互触发判断",
})));

const closeOverlays = async () => {
  const res = await page.evaluate(({ closeSrc, ageSrc, confirmSrc, overlayCands, excludeModal }) => {
    const rxClose = new RegExp(closeSrc, "i"), rxAge = new RegExp(ageSrc, "i"), rxConfirm = new RegExp(confirmSrc, "i");
    const rxC = new RegExp(overlayCands, "i"), rxX = new RegExp(excludeModal, "i");
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const vis = (el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.right > 2 && r.left < vw - 2 && r.bottom > 2 && r.top < vh - 2 && r.width > 10 && r.height > 10 && cs.display !== "none" && cs.visibility !== "hidden" && Number(cs.opacity || "1") > 0.05 && cs.pointerEvents !== "none" && !el.closest('[aria-hidden="true"]'); };
    const roots = new Set();
    document.querySelectorAll("dialog[open]").forEach((d) => roots.add(d));
    document.querySelectorAll("modal-box, quick-add-modal, custom-popup, modal-dialog").forEach((el) => { if (!/hide-popup/.test(String(el.className || "")) && vis(el)) roots.add(el); });
    document.querySelectorAll(".shopify-section").forEach((s) => {
      const cls = String(s.className || "");
      if (/shopify-section-group-(overlay-group|layer-group|[a-z0-9-]+-group)/.test(cls) && !/shopify-section-group-(header-group|footer-group)/.test(cls)) {
        if (getComputedStyle(s).display !== "contents" && vis(s) && (s.getBoundingClientRect().height >= vh * 0.5 || (s.getBoundingClientRect().width * s.getBoundingClientRect().height) / (vw * vh) >= 0.15)) roots.add(s);
        else if (getComputedStyle(s).display === "contents") s.querySelectorAll("*").forEach((ch) => { if (vis(ch) && getComputedStyle(ch).position === "fixed" && ch.children.length > 0) roots.add(ch); });
      }
    });
    document.querySelectorAll("[role='dialog'], [class*='modal'], [class*='popup'], [id*='popup'], dialog-component").forEach((d) => {
      const tag = d.tagName.toLowerCase(); const cls = String(d.className || "");
      if (d.closest("dialog[open]") || rxX.test(tag + " " + cls)) return;
      if (!vis(d)) return;
      const r = d.getBoundingClientRect(); const cs = getComputedStyle(d);
      if (cs.position === "fixed" && d.children.length > 0 && ((r.width * r.height) / (vw * vh) >= 0.18 || r.height >= vh * 0.5)) roots.add(d);
    });
    const clickable = (root) => Array.from(root.querySelectorAll("button, a, [role='button'], input[type='submit'], input[type='button']")).filter(vis);
    const desc = (b) => ({ tag: b.tagName.toLowerCase(), cls: String(b.className || "").slice(0, 50), text: (b.innerText || b.value || "").trim().slice(0, 30), aria: b.getAttribute("aria-label") });
    let clicked = 0, ageGateConfirmed = false, forceClosed = 0; const details = [];
    for (const root of roots) {
      const btns = clickable(root);
      let b = btns.find((x) => rxClose.test(String(x.className || "") + " " + (x.getAttribute("aria-label") || "") + " " + (x.innerText || "") + " " + (x.value || "")));
      if (!b && rxAge.test((root.innerText || "") + " " + String(root.className || ""))) {
        b = btns.find((x) => rxConfirm.test((x.innerText || x.value || "").trim()));
        if (b) ageGateConfirmed = true;
      }
      if (b) { details.push(desc(b)); b.click(); clicked++; }
    }
    for (const root of roots) {
      const dlg = root.tagName.toLowerCase() === "dialog" ? root : root.querySelector("dialog[open]");
      if (dlg && dlg.open && typeof dlg.close === "function") { try { dlg.close(); forceClosed++; } catch (e) {} }
    }
    return { clicked, ageGateConfirmed, forceClosed, details };
  }, { closeSrc: CLOSE_RE_SRC, ageSrc: AGE_RE_SRC, confirmSrc: CONFIRM_RE_SRC, overlayCands: OVERLAY_CANDS_SRC, excludeModal: EXCLUDE_MODAL_SRC });
  await sleep(450);
  await page.keyboard.press("Escape").catch(() => null);
  await sleep(350);
  return res;
};

const popupLogGlobal = [];
for (const vpName of (cfg.viewportsToAudit || ["desktop", "mobile"])) {
  const vpCfg = cfg.viewports[vpName] || (vpName === "mobile" ? { width: 390, height: 844, deviceScaleFactor: 1, mobile: true } : { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await page.cdp("Emulation.setDeviceMetricsOverride", { width: vpCfg.width, height: vpCfg.height, deviceScaleFactor: vpCfg.deviceScaleFactor || 1, mobile: Boolean(vpCfg.mobile) });
  let gotoWarn = "";
  try { await page.goto(DEMO); } catch (e) { gotoWarn = String(e).slice(0, 180); }
  await page.waitForLoadState("load", { timeout: 20000 }).catch(() => null);
  await page.waitForFunction(() => document.fonts && document.fonts.status === "loaded", undefined, { timeout: 8000 }).catch(() => null);
  await sleep(1000);
  const log = (at, st) => popupLogGlobal.push({ viewport: vpName, at, ...st });
  log("load+1s", await detectOverlays());
  await sleep(3000);
  log("load+4s", await detectOverlays());
  const last = popupLogGlobal[popupLogGlobal.length - 1];
  if (last.overlays.length > 0) {
    await page.screenshot({ path: `${ROOT}/shots/popups/${vpName}-load-popup.png` }).catch(() => null);
    log("load-popup-close", { close: await closeOverlays() });
    log("load-popup-after-close", await detectOverlays());
  }
  // Node-side progressive scroll with periodic overlay checks
  const si = await page.evaluate(() => ({ h: document.documentElement.scrollHeight, step: Math.max(320, Math.round(innerHeight * 0.8)) }));
  let stepIdx = 0;
  for (let y = 0; y <= Math.min(si.h, 90000); y += si.step) {
    await page.evaluate((yy) => window.scrollTo({ top: yy, behavior: "instant" }), y);
    await sleep(130);
    stepIdx++;
    if (stepIdx % 5 === 0) {
      const st = await detectOverlays();
      if (st.overlays.length > 0) {
        log(`scroll-${y}`, st);
        await page.screenshot({ path: `${ROOT}/shots/popups/${vpName}-scroll-popup-${y}.png` }).catch(() => null);
        log(`scroll-${y}-close`, { close: await closeOverlays() });
        log(`scroll-${y}-after-close`, await detectOverlays());
      }
    }
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(400);
  log("after-scroll-top", await detectOverlays());

  // header probe: descendant-aware + scroll down 300 vs scroll up to 250
  const measureHeads = () => page.evaluate(() => {
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const heads = Array.from(document.querySelectorAll(".shopify-section")).filter((x) => x.classList.contains("shopify-section-group-header-group"));
    const rows = []; let pinned = 0;
    const consider = (el) => {
      const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || r.width < vw * 0.35 || r.height < 16 || r.height > vh * 0.45) return;
      rows.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || "").replace(/\s+/g, " ").slice(0, 60), y: Math.round(r.y), bottom: Math.round(r.bottom), h: Math.round(r.height), pos: cs.position, top: cs.top });
      if (r.top >= -6 && r.top <= 8 && r.bottom > 20) pinned = Math.max(pinned, Math.round(r.bottom));
    };
    heads.forEach((h) => {
      consider(h);
      Array.from(h.children).forEach(consider);
      Array.from(h.querySelectorAll("header, [data-island], [class*='site-header'], [class*='header'], [class*='toolbar']")).slice(0, 24).forEach(consider);
    });
    const seen = new Set(); const uniq = rows.filter((x) => { const k = x.tag + "|" + x.cls + "|" + x.y + "|" + x.h; if (seen.has(k)) return false; seen.add(k); return true; });
    return { pinned, rows: uniq.slice(0, 16) };
  });
  const headerStateTop = await measureHeads();
  await page.evaluate(() => window.scrollTo({ top: 300, behavior: "instant" }));
  await sleep(900);
  const headerStateDown = await measureHeads();
  await page.evaluate(() => window.scrollTo({ top: 250, behavior: "instant" }));
  await sleep(800);
  const headerStateUp = await measureHeads();
  const pinnedHeader = headerStateDown.pinned || 0;
  const revealedPinned = headerStateUp.pinned || 0;
  const autoHideHeader = revealedPinned > pinnedHeader + 10;
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await sleep(350);

  const sections = await page.evaluate(() => {
    const nodes = Array.from(document.querySelectorAll(".shopify-section"));
    const vw = document.documentElement.clientWidth, vh = innerHeight;
    const list = [];
    nodes.forEach((el, index) => {
      const cs = getComputedStyle(el); const id = el.id || ""; const cls = String(el.className || "");
      let group = "main";
      if (/shopify-section-group-header-group/.test(cls)) group = "header";
      else if (/shopify-section-group-footer-group/.test(cls)) group = "footer";
      else if (/shopify-section-group-[a-z0-9-]+-group/.test(cls)) group = "overlay";
      let type = "unknown", typeRaw = "";
      const m1 = id.match(/__([a-zA-Z0-9_-]+)_([a-zA-Z0-9]+)$/);
      if (m1 && !/^[a-f0-9]{8,}$/i.test(m1[2])) { type = m1[1]; typeRaw = m1[1]; }
      else if (id.includes("__header")) type = "header";
      else if (id.includes("__footer")) type = "footer";
      else if (id.includes("__utility-bar")) type = "utility-bar";
      else if (id.includes("__popup")) type = "popup";
      else if (m1) { typeRaw = m1[1]; type = /^\d/.test(m1[1]) ? `custom-${m1[1].slice(0, 10)}` : m1[1]; }
      else {
        const m2 = id.match(/__([a-zA-Z0-9_-]+)$/) || id.match(/^shopify-section-([a-zA-Z0-9_-]+)$/);
        typeRaw = m2 ? m2[1] : "";
        if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(typeRaw)) type = `custom-${typeRaw.slice(0, 8)}`;
        else if (/^\d/.test(typeRaw)) type = `custom-${typeRaw.slice(0, 10)}`;
        else type = typeRaw || "unknown";
      }
      const prevStyle = el.getAttribute("style"); const pos = cs.position;
      if (pos === "sticky" || pos === "fixed") el.style.setProperty("position", "relative", "important");
      const rect = el.getBoundingClientRect();
      let flowTop = rect.top + scrollY, bottom = rect.bottom;
      if (rect.height < 2 && cs.display !== "contents") {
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
  const headerProbe = { headerStateTop, headerStateDown, headerStateUp, pinnedHeader, revealedPinned, autoHideHeader };
  const out = { ...sections, viewportName: vpName, viewportCfg: vpCfg, gotoWarn, headerProbe, popups: popupLogGlobal.filter((p) => p.viewport === vpName), capturedAt: new Date().toISOString() };
  await fs.writeFile(`${ROOT}/sections.${vpName}.json`, JSON.stringify(out, null, 2), "utf8");
  console.log(vpName, "viewport:", JSON.stringify(sections.viewport), "pinnedHeader:", pinnedHeader, "revealedPinned:", revealedPinned, "autoHide:", autoHideHeader, "gotoWarn:", gotoWarn);
  console.log("  popups:", popupLogGlobal.filter((p) => p.viewport === vpName).map((p) => `${p.at}:${p.overlays ? p.overlays.length + (p.persistentBars && p.persistentBars.length ? "(persist " + p.persistentBars.length + ")" : "") + (p.suspectedHiddenOverlay ? " SUSPECTED_LOCK" : "") : (p.close ? "clicked=" + p.close.clicked + ",ageGate=" + p.close.ageGateConfirmed + ",force=" + p.close.forceClosed : "")}`).join(" | "));
  for (const s of sections.sections) console.log(`  ${String(s.index).padStart(2, "0")} | ${s.type} | ${s.group} | vis=${s.visible} | top=${s.flowTop} h=${s.height} | sticky=${s.stickyKids.length} runway=${s.isRunway} | ${s.textSample.slice(0, 58)}`);
}
await fs.writeFile(`${ROOT}/popups.json`, JSON.stringify({ timeline: popupLogGlobal, overlayGroupSections: await overlayGroupSummary(), capturedAt: new Date().toISOString() }, null, 2), "utf8");
await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" })).catch(() => null);
await page.cdp("Emulation.clearDeviceMetricsOverride").catch(() => null);
console.log("inventory done");
