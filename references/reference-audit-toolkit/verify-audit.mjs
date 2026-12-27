// verify-audit.mjs — 校验参考审计证据完整性（纯 Node，不依赖 ego）
// 用法：node verify-audit.mjs <auditRoot>
// 检查：manifest/tokens/popups；首页两端的区块清单中每个 visible 非 overlay 区块必须有 shots、styles、verified:true；
//       所有截图文件存在且 PNG 宽高与视口设定一致；内页清单的 topScreenshot 存在。
const fs = await import("node:fs/promises");
const path = await import("node:path");
const ROOT = path.resolve(process.argv[2] || ".");
const readJson = async (rel) => JSON.parse(await fs.readFile(path.join(ROOT, rel), "utf8"));
const pngSize = async (file) => { const b = await fs.readFile(file); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), bytes: b.length }; };
const errors = [];
const warn = [];

for (const f of ["manifest.json", "tokens.json", "popups.json", "sections.desktop.json", "sections.mobile.json"]) {
  try { await fs.stat(path.join(ROOT, f)); } catch { errors.push(`missing ${f}`); }
}
const manifest = await readJson("manifest.json").catch(() => ({}));
const viewportDims = {};
for (const [k, v] of Object.entries(manifest.viewports || {})) viewportDims[k] = { width: v.width || v.innerWidth, height: v.height || v.innerHeight };

let totalShots = 0, verifiedSections = 0, visibleSections = 0;
for (const vp of ["desktop", "mobile"]) {
  let doc;
  try { doc = await readJson(`sections.${vp}.json`); } catch { errors.push(`missing/invalid sections.${vp}.json`); continue; }
  const dims = viewportDims[vp] || (vp === "mobile" ? { width: 390, height: 844 } : { width: 1440, height: 900 });
  for (const s of doc.sections || []) {
    if (!s.visible || s.height <= 0 || s.group === "overlay") continue;
    visibleSections++;
    const shots = s.shots || [];
    if (!shots.length) { errors.push(`${vp} section ${s.index} (${s.type}) has no shots`); continue; }
    if (!s.styles) errors.push(`${vp} section ${s.index} (${s.type}) has no styles`);
    if (s.verified !== true) errors.push(`${vp} section ${s.index} (${s.type}) not verified (view screenshots then set verified:true)`);
    else verifiedSections++;
    for (const fp of shots) {
      const full = path.isAbsolute(fp) ? fp : path.join(ROOT, fp);
      try {
        const sz = await pngSize(full);
        totalShots++;
        if (sz.w !== dims.width || sz.h !== dims.height) errors.push(`${vp} section ${s.index} shot ${path.basename(full)} is ${sz.w}x${sz.h}, expected ${dims.width}x${dims.height}`);
        if (sz.bytes < 8000) warn.push(`${path.basename(full)} only ${sz.bytes} bytes (possible blank screenshot)`);
      } catch { errors.push(`${vp} section ${s.index} missing shot ${fp}`); }
    }
  }
}
// states & pages
let stateShots = 0, pageFiles = 0;
try { const files = await fs.readdir(path.join(ROOT, "shots", "states")); stateShots = files.filter((f) => f.endsWith(".png")).length; } catch { warn.push("no shots/states directory"); }
try {
  const pdir = path.join(ROOT, "pages");
  const files = (await fs.readdir(pdir)).filter((f) => f.endsWith(".json"));
  pageFiles = files.length;
  for (const f of files) {
    const d = JSON.parse(await fs.readFile(path.join(pdir, f), "utf8"));
    if (d.topScreenshot) { try { await fs.stat(d.topScreenshot); } catch { errors.push(`pages/${f} topScreenshot missing: ${d.topScreenshot}`); } }
    for (const s of d.sections || []) for (const sh of s.shots || []) { try { await fs.stat(sh); } catch { errors.push(`pages/${f} section ${s.index} missing shot ${sh}`); } }
  }
} catch { warn.push("no pages directory"); }

console.log(JSON.stringify({ root: ROOT, visibleSections, verifiedSections, homeSectionShots: totalShots, stateShots, pageManifests: pageFiles, warnings: warn.length, errors: errors.length }, null, 2));
for (const w of warn) console.log("WARN:", w);
for (const e of errors) console.log("ERROR:", e);
if (errors.length) process.exit(1);
console.log("AUDIT_EVIDENCE_OK");
