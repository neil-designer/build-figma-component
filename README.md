# build-figma-component

A Claude skill that builds, documents and cleans up Figma components from your designs. It sets up variables and styles, builds labelled component sets, and swaps them into your screens. Works with shadcn (web), gluestack (native mobile), or a custom setup.

You give Claude a Figma link. The skill does the rest, one small batch at a time, and always shows you a plan before it changes anything.

## What it can do

| Job | Say something like | What happens |
|---|---|---|
| **Full** | "set up this project" (or name no job) | Audit → variables and styles → build → document → swap → check |
| **Styles only** | "styles only" | Sets up colour and text variables, then styles bound to them |
| **Build and document** | "document components" | Rebuilds components 1:1 as labelled component sets |
| **Swap only** | "swap only" | Replaces plain layers in your screens with your existing components |

## How it works

1. **Audit:** reads the exact values in the screen or section you pick, then shows a short plan. Nothing changes until you confirm.
2. **Variables, then styles:** creates variables first, then styles bound to them.
3. **Build:** rebuilds each component 1:1 with auto layout, variants and on/off toggles.
4. **Document:** labels every variant so each one is easy to find.
5. **Swap:** saves a version checkpoint, then swaps components into the screens so they look exactly the same.
6. **Check:** compares before and after screenshots, fixes anything that moved, then updates the project's reference doc.

## Ground rules

- **The design wins.** The library guides structure and naming. Your design decides how things look.
- **Originals stay put.** New work goes into new sections, never over existing layers.
- **It flags mismatches.** If something doesn't fit a variant, it tells you rather than quietly changing your design.
- **Only what's used.** It documents the variants and states that actually appear in your designs.
- **Small runs.** One component group or 1–3 screens at a time.

## What you need

- Claude with the **Figma connector** (it uses `use_figma`, `get_design_context` and `get_screenshot`)
- Edit access to the Figma file
- A Claude Project (recommended). The skill saves a `<project>-figma-reference.md` doc there, so later runs pick up where the last one stopped.

## Install

1. Download this repo as a ZIP (**Code → Download ZIP**).
2. Upload the ZIP as a skill in Claude's settings.
3. Share a Figma link and say which job you want.

## Files

```
SKILL.md                      Start-up steps and the rules
references/
  phase-1-audit.md            Phase 1: audit (plan only)
  phase-2-variables-styles.md Phase 2: variables, then styles
  phase-3-build.md            Phase 3: build components
  phase-4-labels.md           Phase 4: document (labels)
  phase-5-swap.md             Phase 5: swap into screens
  phase-6-check.md            Phase 6: check, then update the doc
  reference-doc-template.md   Template for the project's reference doc
scripts/
  setup-scan.js               First scan of a new file (read-only)
  audit.js                    Phase 1 audit (read-only)
```

## Related

**component-foundations** is a companion skill for when you only need the typography and colour tokens. Run it first, then use this skill to build the components.
