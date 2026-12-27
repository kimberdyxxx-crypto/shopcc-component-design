// round-01-resolve-demo.mjs — 从 Shopify 主题链接解析真实演示站（参考审计工具包，2026-12-28 修正版）
// 修正：① preset 链接只保留同主题（排除其它主题交叉推荐与 /reviews、/modal_version_details 子页）；
//       ② demoOrigin 优先取点击 View demo 后被激活的 iframe.src（页面 HTML 里可能混入其它主题的演示域名）；
//       ③ 保留候选列表供核对。用法：改 ROOT 后 ego-browser nodejs -e "await import('file:///.../round-01-resolve-demo.mjs')"
const ROOT = "C:/Users/<you>/ego/ref-audit/<theme>-<preset>"; // ★ 改成审计目录（需先放 audit.config.json）
const fs = await import("node:fs/promises");
const cfg = JSON.parse(await fs.readFile(`${ROOT}/audit.config.json`, "utf8"));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await fs.mkdir(`${ROOT}/shots/popups`, { recursive: true });

const task = await createTaskSpace(cfg.spaceName);
const page = task.page("p1");
let themeGotoWarn = "";
try { await page.goto(cfg.themeUrl); } catch (e) { themeGotoWarn = String(e).slice(0, 180); }
await sleep(3000);

const before = await page.evaluate(() => {
  const themeMatch = location.pathname.match(/^\/themes\/([^/]+)\//);
  const themeSlug = themeMatch ? themeMatch[1] : "";
  const presets = Array.from(new Set(Array.from(document.querySelectorAll("a[href*='/presets/']")).map((a) => a.href.split("?")[0]).filter((u) => u.includes(`/themes/${themeSlug}/presets/`) && !/\/(reviews|modal_version_details)$/.test(u))));
  const demoUrls = Array.from(new Set((document.documentElement.innerHTML.match(/https?:\/\/[a-z0-9-]+\.myshopify\.com[^"'\s<>\\]*/gi) || []).map((u) => { try { return new URL(u).origin; } catch { return ""; } }).filter(Boolean)));
  const viewDemoBtn = (() => {
    const b = Array.from(document.querySelectorAll("button")).find((x) => /view demo/i.test(x.innerText || ""));
    return b ? { text: (b.innerText || "").trim(), action: b.getAttribute("data-action"), disabled: b.disabled } : null;
  })();
  return { title: document.title, themeSlug, presets, demoUrls, iframeSrc: Array.from(document.querySelectorAll("iframe")).map((f) => f.src), viewDemoBtn };
});

const clicked = await page.evaluate(() => {
  const b = Array.from(document.querySelectorAll("button")).find((x) => /view demo/i.test(x.innerText || ""));
  if (!b) return false;
  b.click();
  return true;
});
await sleep(4000);

const after = await page.evaluate(() => ({
  iframeSrc: Array.from(document.querySelectorAll("iframe")).map((f) => f.src),
  shopifyOrigins: Array.from(new Set((document.documentElement.innerHTML.match(/https?:\/\/[a-z0-9-]+\.myshopify\.com[^"'\s<>\\]*/gi) || []).map((u) => { try { return new URL(u).origin; } catch { return ""; } }).filter(Boolean))),
}));

const originOf = (u) => { try { return new URL(u).origin; } catch { return ""; } };
const fromIframe = after.iframeSrc.map(originOf).find((o) => o.includes(".myshopify.com"));
const demoOrigin = fromIframe || before.demoUrls[0] || after.shopifyOrigins[0] || "";
const manifest = {
  theme: cfg.theme || before.themeSlug,
  preset: cfg.preset,
  themeUrl: cfg.themeUrl,
  themeGotoWarn,
  before,
  clickedViewDemo: clicked,
  after,
  candidateDemoOrigins: Array.from(new Set([fromIframe, ...before.demoUrls, ...after.shopifyOrigins].filter(Boolean))),
  demoOrigin,
  demoOriginSource: fromIframe ? "iframe.src after View demo click" : (before.demoUrls[0] ? "theme page HTML regex (fallback)" : "none"),
  capturedAt: new Date().toISOString(),
};
await fs.writeFile(`${ROOT}/resolve-demo.json`, JSON.stringify(manifest, null, 2), "utf8");
console.log(JSON.stringify({ demoOrigin, demoOriginSource: manifest.demoOriginSource, candidateDemoOrigins: manifest.candidateDemoOrigins, sameThemePresets: before.presets, viewDemoBtn: before.viewDemoBtn, clicked, iframeSrcAfter: after.iframeSrc }, null, 1));
