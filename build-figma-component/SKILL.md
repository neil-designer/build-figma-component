---
name: "build-figma-component"
description: "Build, document and clean up Figma components from a design (shadcn for web, gluestack for native mobile, or custom): variables and styles, labelled component sets, and swapping variants into screens. Use when given a Figma link to set up styles, build or document components, or swap components into designs."
---

# Figma component documentation

Use this for a fresh project that needs its components documented, for an existing file whose components need cleaning up (rebuilt 1:1, then swapped into the screens), or just to swap already-documented components into the designs. Work through the Figma MCP: `use_figma` for plugin-API scripts, `get_design_context` for full detail on one node, and `get_screenshot` for checks.

This file holds the start-up steps and the rules. Each phase has its own file in `references/`. Open a phase file only when the job reaches that phase.

## Pick the job

| Job | Say something like | Runs |
|---|---|---|
| **Full** | no job named, "full", "set up this project" | Phases 1 → 6 in order |
| **Styles only** | "styles only", "set up variables and styles" | Phase 1 (colours and text only) → 2 → 6 |
| **Build and document** | "build only", "document components" | Phase 1 → 3 → 4 → 6 (Phase 2 only if a style is missing) |
| **Swap only** | "swap only", "replace with components" | Phase 1 → 5 → 6 |

If the user names no job, run **Full** from the first phase to the last.

For **Swap only**, the file's existing components and styles are the source of truth. Don't rebuild, rename or restyle them. If a design element has a documented component but doesn't match it exactly, swap it and adjust the instance (see "Swap rules" below). If it has no documented component, flag it and leave it. Only build something if the user asks.

## Phase files

| Phase | File | Open when |
|---|---|---|
| 1 Audit | `references/phase-1-audit.md` | every job |
| 2 Variables, then styles | `references/phase-2-variables-styles.md` | Full, Styles only, or a style is missing |
| 3 Build components | `references/phase-3-build.md` | Full, Build and document |
| 4 Document (labels) | `references/phase-4-labels.md` | Full, Build and document |
| 5 Swap into screens | `references/phase-5-swap.md` | Full, Swap only |
| 6 Check, then update the doc | `references/phase-6-check.md` | every job |
| Reference doc template | `references/reference-doc-template.md` | creating a new reference doc |

When a job includes swapping (Full or Swap only), also follow "Swap rules" below in Phases 1, 5 and 6. Where they differ from `references/phase-5-swap.md`, the swap rules win.

When a screen in scope has a table, also follow "Table rules" below in Phases 1, 5 and 6. Where they differ from a phase file, the table rules win.

Scripts: `scripts/setup-scan.js` (new project) and `scripts/audit.js` (Phase 1). Paste a script's contents into a `use_figma` call. Don't rewrite it from scratch.

## Start of every run

The user only gives a Figma link. Everything else comes from the file or the reference doc.

1. **Open the file.** Take the file key (and node ID, if there is one) from the link. Call `create_session` with the file key, and load the `/figma-use` skill before the first `use_figma` call.
2. **Look for the reference doc.** In the attached Project, find a doc whose name ends in `-figma-reference.md` (in any folder) and whose file key matches. If you find it, read it and skip to step 4. It holds the page and section IDs, style and variable IDs, platform, colour mode, project rules and status. Don't rediscover what it already records.
3. **No reference doc: run `scripts/setup-scan.js`.** From the results:
   - **Project type:** no local components means **Fresh** (library default naming). Components present means **Clean-up** (keep the file's names), or **Documented** when the job is Swap only.
   - **Platform guess:** shadcn is for web, and gluestack is only for native mobile apps.
     - Only wide frames (over 430px): Web, so shadcn.
     - Wide and narrow frames together (for example 1440 + 768 + 375), or names with "Desktop", "Tablet", "Responsive" or "Web": a responsive web app, so shadcn.
     - Only narrow frames (430px or less) with no web hints: a native mobile app, so gluestack.
     - The user can answer **Custom** (neither library). Then every component follows "Custom components" in Phase 3.
   - **Pages:** which pages hold the designs and which hold the components (guess from page names and contents).
   - **Variables and styles:** what exists, and which styles aren't bound to variables yet.
   Draft the reference doc from `references/reference-doc-template.md`. Then ask, in one AskUserQuestion, only what the file can't tell you:
   - Colour mode: **Keep original** or **Tint scale**. The user always decides this, but only ask when the job creates variables (Full or Styles only). Otherwise record "not set".
   - Confirm the platform guess (skip this for Swap only)
   - Confirm which pages are designs and which are components
   Leave role tokens as "undecided" until the first audit. Save the doc with `project_write` as `<project>-figma-reference.md`, with only scanned facts and the user's answers in it.
4. **Agree the scope of this run:** one component group or 1–3 screens. Keep runs small.

## Rules that always apply

- **Follow the design.** Rebuild 1:1. The library (shadcn or gluestack) guides anatomy, property names and toggles. The design decides how it looks. Without a library, follow "Custom components" in Phase 3.
- **Naming:** keep the variant and property names the file already uses. Library default names only apply when the project has no components yet.
- **Only what's used:** document only the variants, types and states that appear in the designs. Library extras: list them in the reply and ask before building.
- **Prefer component sets** with variants plus boolean on/off toggles over many separate components.
- **Never overwrite originals.** Build in new sections on the components page. Put fills, strokes and effects directly on frames, and use auto layout.
- **Flag, don't snap.** Never change how the design looks to make it fit a variant or style. When swapping, a close-but-not-exact element is swapped and then adjusted back to the original look (see "Swap rules"). It is never left looking like the plain variant. Snapping the look to the variant only happens when the user says so. The one exception is a value within the swap tolerance, which counts as the same and stays inherited (see "Swap rules").
- **The order is variables, then styles, then components.** Every style is bound to variables (percentage line heights excepted, see Phase 2).
- **The reference doc only records confirmed results.** The audit is a plan, so it never writes to the doc.
- **Wait at the plan.** After the Phase 1 audit, wait for the user to confirm before changing anything.
- Before `findOne` or `getNodeByIdAsync` on a design page, run `await figma.setCurrentPageAsync(page)` first, or lookups return null.

## How to write replies

The user reads replies between other work, so every reply should be quick to act on. This applies to every reply in every phase, including the Phase 6 summary.

- **Lead with the outcome** in one sentence: what changed, or what needs the user's decision.
- **Then a 3–5 item numbered list.** One line each, no sub-bullets unless the user asks for detail.
- **Say only what the user needs to act on:** decisions, open items, things that look different. Skip what went as expected.
- **Don't explain how you did it** unless asked. No step recaps, no layer-by-layer lists.
- **Questions go last,** one per line, each answerable with a short reply.
- **Write each question so it works without the link.** Say what you found, give the options with their actual values, and ask for the decision in a few words. The link is only there so the user can check it, so it never replaces the values. Keep it short and direct, and vary the wording. Don't open every question with the same formula, like "Compare X with Y", because ten of them in a row read like a template.
  - Clear: `The leave card's status is an 8px dot with Bold 14, but the list uses a 10px dot with SemiBold 16. Add a List / Card size to Status/Leave? ([leave card](link))`
  - Clear: `Pending is orange in the component but blue on most screens. Which should be the default? (orange: [My Leaves](link) · blue: [Leave History](link))`
  - Vague: `Should Status/Leave get a size option? Compare [leave card status](link) with [leave list status](link).`
- **Add links to the design** after the question, in brackets, with short plain labels such as the screen name.
  - **One example link** when several screens share the same value, colour or layer. Pick one screen. Don't list them all.
  - **One link per option** when the user is choosing between values or designs, so they can compare. Still one example per option.
- **Link to what the user would actually look at:** a visible copy of the element inside a design screen. The link opens Figma zoomed to that layer, so a wrong target puts the user in the wrong place. Before linking, check that:
  - it sits inside a top-level screen frame on a design page. It must not be the main component, or a loose layer on the canvas next to the screens.
  - it and every parent are visible, and it's not an old or hidden copy.
  - its box sits inside the screen's visible area and isn't covered by another layer, like a header drawn on top of it.
  - If no copy passes, link the screen frame itself.
- **Use plain words:** "the line under the expanded row", not node IDs or API terms. IDs go in the reference doc, not the reply.
- **Audit plans can be longer,** but use a table: one row per item, with a short "planned change" column.
  - The audit is the exception to the 3–5 item limit and to "skip what went as expected": keep every row, ✅ exact ones included, so the user sees the whole plan. Keep the extra audit lists in full: colours by job, missing pieces, style rematch counts and table structure.
  - **Swapping** (Full, Swap only): use the Phase 1 layer table (Layer / Now / Maps to / Status), where Status acts as the planned change.
  - **Building components** (Full, Build and document): use a short structure plan instead of the layer table, and drop the "Now" column. The build copies the design 1:1, so describing sizes, padding, fonts and fills gives the user nothing to decide. The plan is for the choices the user does own: names, what becomes a variant or a toggle, and what gets merged into one set.

    | Component | Used in | Variants / toggles | Check |
    |---|---|---|---|
    | `Card/Module` | 25 (6 in 2026, 19 in 2021) | Version = 2026 / 2021 · Bottom = Passed / Passed low / Try again / Quiz | 2021 quiz row is 50 tall, 2026 is 60 |
    | `Card/Quiz Prompt` | 5 | — | — |
    | `Card/Course` | 5 | uses existing Tag/Category | — |

    Fill **Check** only when the user should look: copies that differ from each other, a merge you're unsure of, a library extra, or a missing style. Otherwise put —. Keep each cell to one line. In Full, show this plan for the build, then the layer table for the swap.
- If there's more detail worth having, end with: "Want the full breakdown?"

## Swap rules

The goal of a swap is unchanged: the screen looks exactly the same, but it's now built from linked instances and styles. These two rules extend Phase 5.

### 1. Swap and adjust mismatched items

If a design element doesn't match a documented component exactly but is clearly that component (say, a button with a different font size, colour or padding), still swap it. Leaving it as a loose layer is what this job is meant to fix.

- **Pick the closest component and variant:** the one that needs the fewest overrides to match.
- **Compare before you override.** For each value (font, font size and weight, line height, letter spacing, text colour, fill, stroke, size, padding, gap, radius, effects), compare what the design has with what the instance already inherits from the component.
  - **Same (or within the tolerance below):** leave it inherited. Don't apply the design's style on top, even when the design used a differently named style with the same values. An override that changes nothing still cuts that property's link to the component, so later edits to the component would no longer reach this screen.
  - **Clearly different:** override only that one property, using an existing style or variable when the value matches one. If only a text layer's colour differs, override the fill and keep the inherited text style. Apply a different text style only when the typography itself differs (font, size, weight, line height or letter spacing).
  - **Tolerance:** font family, weight and size must match exactly, because a difference there shows. Size, padding, gap, radius, stroke width and line height count as the same within 1px, and letter spacing within 0.1px. Colours count as the same when they look identical: each RGB channel within about 2/255, with opacity within 1%. This mostly catches rounding, like 15.99 vs 16.
- **Keep the text values exactly as they were.**
- **Never detach** to make something fit.
- **Flag anything that can't be matched,** such as a layer or structure the component doesn't have, or a value no instance property can set. If what's left over would visibly change the screen, put the original layer back and flag it. If it's invisible, keep the instance and flag it.
- Elements with no documented component (❌) are still left alone.

In the Phase 1 audit, mark these rows **🔧 closest + adjust** and list only the planned real overrides in the row, for example `Buttons/Button · Primary · Medium → font 15, padding 10/18`. Values that match the component aren't listed. They stay linked.

**Reporting:** don't flag each value that was kept linked. It looks the same, so the user has nothing to decide. Give one count line instead (for example `Kept linked: 37 values matched the component`), and put the per-item list behind "Want the full breakdown?".

### 2. Rematch styles and variables across the whole design

After the swaps, check every layer on the screens in scope, not just the swapped elements. That covers plain layers, layers nested in frames and groups, and override values on instances (including the 🔧 adjustments). This rule extends step 4 of `references/phase-5-swap.md`: colour and text styles go onto plain layers, and gap, padding and radius get bound to variables in the same pass.

- Wherever a fill, stroke or text value matches an existing local colour or text style exactly, apply that style.
- **Gap, padding and corner radius:** on every frame and rectangle, bind the value to an existing variable wherever it matches one exactly. If no variable matches, leave the value as it is and list it. Don't create new variables in Swap only.
  - Skip the gap on auto layout set to "space between", because Figma ignores it there.
  - When the corners differ, bind each corner separately.
  - **Round shapes:** a radius of half the shape's size or more (like 500 on a 96px circle) counts as "full". Ask before binding it to the full radius variable.
- Leave values that already use a style or are already bound to a variable.
- Don't touch values an instance inherits from its component. Those already carry the component's bindings. That includes text: if the instance already shows the same typography as the design, leave the component's text style in place. Only bind values that were overridden on the instance, such as padding 8 on a resized back button becoming the `gap-8` variable.
- Near-matches get flagged, not snapped. Don't create new styles in Swap only.

In the Phase 1 audit, show the planned rematch as counts per style, for example `Text/Primary → 42 layers, Body/Regular → 18`. Below that, add counts per variable, for example `gap-4 → 53, Border radius/2xl → 56`, then a list of the unmatched values with their counts, for example `gap 7 → 4, radius 10 → 2`. Ask about any "full" radius there too.

### In Phase 6

Under **Done**, list the 🔧 swaps with their real overrides, the "kept linked" count, the style rematch counts and the binding count per variable. Under **Open items**, list everything that couldn't be matched, with what's off, including the unmatched gap, padding and radius values.

## Table rules

These apply to any job that touches a screen with a table: Full, Swap only, or updating a design. A badly built table can look right but breaks as soon as a column resizes or a row is added or removed. The fix is to rebuild its structure so it looks exactly the same. In Swap only, rebuilding a table's structure from existing cell and row components is allowed. Creating new table components is not.

### What counts as a badly built table

Flag a table if any of these are true:

- Rows, cells or the table itself are groups instead of frames.
- Rows or the table don't use auto layout (children are placed by x/y).
- Separators are separate layers sitting outside the cells, positioned by x/y (for example a "Vertical Separators" frame of rectangles, or a "Horizontal Separator" rectangle in each row).
  - A decorative divider is fine when it's built into the cell component, like Ant Design's short divider between header labels, because it moves with the column.
- Backgrounds, shadows or rounded corners come from a separate shape layer ("Table Container", "Background", "Mask") instead of sitting on the frame itself.
- A row's content is one frame holding all the text, instead of one cell per column.
- Legacy leftovers are present, such as mask layers or hidden text from other columns.

### How the libraries build tables

- **shadcn:** the table frame has a 1px stroke all round, and the header and each row are auto layout frames with a bottom stroke only. Cells have no strokes, and stroke colours are bound to a variable.
- **Ant Design:** each cell has a bottom stroke, rows are auto layout sets built from cell instances, and the header cell includes its own short divider line.
- **Full-height vertical lines** (which shadcn doesn't draw): use a right stroke on the cells, the Ant Design way.

### In the Phase 1 audit

Add a **Table structure** section for every table on the screens in scope:

- Name the table and list each problem found, from the list above.
- Show the planned rebuild: which `Table/Cell` types or `Table/<name>` row sets each column will use, and any overrides needed to match the original look.
- Mark these rows **🧱 rebuild structure**, and wait for the user's confirmation like the rest of the plan.
- If a table is already built properly, say so in one line.

### In Phase 5

This replaces step 3 of `references/phase-5-swap.md` for any 🧱 table.

- **Table:** one auto layout frame. Put fill, radius and shadow on the frame using the existing styles, and remove empty container shapes.
- **Rows:** each row is an auto layout frame of cell instances, one cell per column. Use an existing `Table/<name>` row set if one matches. Don't create new table components.
- **Separators become strokes:**
  - a bottom stroke on rows for horizontal lines
  - a right stroke on cells for vertical lines
  - a bottom stroke on the toolbar
  - stroke set to 0 wherever the original has no line
  - colours bound to the existing style or variable
- **Partial lines:** if a separator doesn't run the full width (an indented line, say), put the stroke on the frame whose span matches it, using OUTSIDE alignment if needed, instead of changing how it looks.
- **Match the original exactly:**
  - row heights, column widths and padding
  - text, colours and icon colours
  - states, like the Expand button's Collapsed or Expanded
  - styles applied wherever values match exactly
- **Header shadow:** use `itemReverseZIndex` when a header shadow needs to sit above the rows.
- **Effects:** only copy effects that actually show. A shadow on a layer with no fill doesn't render, so don't add it.
- **Old table:** keep it hidden and renamed "Table (old)" until the user confirms, then delete it.

### In Phase 6 (tables)

- Screenshot the new table next to the original and fix any pixel differences.
- Under **Done**, list each rebuilt table and what changed.
- Under **Open items**, flag:
  - anything that couldn't be matched
  - inconsistent values found in the original (like two different reds for the same status)
  - leftover legacy layers, like toolbar buttons or search fields that still need swapping