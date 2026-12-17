// Audit: run with use_figma for Phase 1. Read-only.
// Set PAGE_ID and ROOT_ID. Stops at instances to keep the output small.
const PAGE_ID = "…", ROOT_ID = "…";
await figma.setCurrentPageAsync(figma.root.children.find(p => p.id === PAGE_ID));
const hex = c => "#" + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
const solids = ps => Array.isArray(ps)
  ? ps.filter(p => p.type === "SOLID" && p.visible !== false).map(p => hex(p.color)).join(",")
  : "mixed";
const out = [];
async function walk(n) {
  const r = { id: n.id, n: n.name, t: n.type };
  if (n.type === "INSTANCE") {
    const mc = await n.getMainComponentAsync();
    r.comp = mc && mc.parent && mc.parent.type === "COMPONENT_SET" ? mc.parent.name + " / " + mc.name : mc && mc.name;
    out.push(r); return; // don't descend into instances
  }
  if ("fills" in n) { r.fill = solids(n.fills); if (n.fillStyleId) r.fs = n.fillStyleId; }
  if ("strokes" in n && n.strokes.length) { r.stroke = solids(n.strokes); if (n.strokeStyleId) r.ss = n.strokeStyleId; }
  if ("effects" in n && n.effects.length) r.fx = n.effectStyleId || n.effects.length + " effects";
  if ("cornerRadius" in n && n.cornerRadius) r.rad = n.cornerRadius;
  if (n.type === "TEXT") {
    const f = n.fontName, lh = n.lineHeight;
    r.font = f === figma.mixed ? "mixed" : f.family + " " + f.style + " " + String(n.fontSize);
    r.lh = lh === figma.mixed ? "mixed" : lh.unit === "AUTO" ? "auto" : lh.value + (lh.unit === "PERCENT" ? "%" : "px");
    if (n.textStyleId) r.ts = n.textStyleId;
  }
  if ("layoutMode" in n && n.layoutMode !== "NONE") r.al = n.layoutMode;
  out.push(r);
  if ("children" in n) for (const c of n.children) await walk(c);
}
await walk(await figma.getNodeByIdAsync(ROOT_ID));
return out;
