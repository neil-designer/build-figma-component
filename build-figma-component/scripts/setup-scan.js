// Setup scan: run once per new project with use_figma. Read-only.
// Returns pages (component sets, loose components, frame widths), variables and styles.
await figma.loadAllPagesAsync();
const hex = c => "#" + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
const pages = figma.root.children.map(p => {
  const sets = p.findAllWithCriteria({ types: ["COMPONENT_SET"] }).map(s => s.name);
  const comps = p.findAllWithCriteria({ types: ["COMPONENT"] }).filter(c => c.parent.type !== "COMPONENT_SET").length;
  const widths = [...new Set(p.children
    .filter(n => n.type === "FRAME" || n.type === "SECTION")
    .flatMap(n => n.type === "SECTION"
      ? n.children.filter(c => c.type === "FRAME").map(c => Math.round(c.width))
      : [Math.round(n.width)]))].slice(0, 10);
  return { id: p.id, name: p.name, sets: sets.slice(0, 60), setCount: sets.length, looseComponents: comps, frameWidths: widths };
});
const cols = (await figma.variables.getLocalVariableCollectionsAsync())
  .map(c => ({ id: c.id, name: c.name, modes: c.modes.map(m => m.name), count: c.variableIds.length }));
const vars = (await figma.variables.getLocalVariablesAsync())
  .map(v => ({ id: v.id, name: v.name, type: v.resolvedType }));
const paint = (await figma.getLocalPaintStylesAsync()).map(s => {
  const p = s.paints[0];
  return { id: s.id, name: s.name, hex: p && p.type === "SOLID" ? hex(p.color) : p && p.type, bound: !!(p && p.boundVariables && p.boundVariables.color) };
});
const text = (await figma.getLocalTextStylesAsync()).map(s => ({
  id: s.id, name: s.name,
  font: s.fontName.family + " " + s.fontName.style, size: s.fontSize,
  lh: s.lineHeight.unit === "AUTO" ? "auto" : s.lineHeight.value + (s.lineHeight.unit === "PERCENT" ? "%" : "px"),
  bound: Object.keys(s.boundVariables || {})
}));
const fx = (await figma.getLocalEffectStylesAsync()).map(s => ({ id: s.id, name: s.name }));
return { pages, cols, vars, paint, text, fx };
