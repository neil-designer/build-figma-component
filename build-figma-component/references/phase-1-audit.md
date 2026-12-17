# Phase 1: Audit (plan only)

Paste `scripts/audit.js` into a `use_figma` call, set `PAGE_ID` and `ROOT_ID` to the target screen or section, and run it. It reads exact values and stops at existing instances. Nothing in the file changes.

Show the user a compact table, not prose:

| Layer | Now | Maps to | Status |
|---|---|---|---|
| Add module btn | frame, #0A0B09, Mulish Bold 14 | Buttons/Button · Ghost · Default · Medium | ✅ exact |
| Row divider | #DBDBDB | Fill/#DADADA? | ⚠️ near-match, flag |
| Leave chart | frame | — | ❌ no component |

Also list, depending on the job:

- **Full and Styles only:** **colours by job** (background, text, border, icon, status) with layer counts, for example `#BFBFBF → border 42, disabled text 6`. Recommend role tokens when one colour does more than one job or the project will be coded with shadcn or gluestack. Skip them when every colour has a single job. The user decides, and the decision goes in the reference doc.
- **Full and Build and document:** **missing pieces**, meaning variables, styles and components that would need to be created.
- **Swap only:** which layers will become instances, which plain layers will get an existing style, and what's flagged. Skip the colours-by-job list.

Wait for the user to confirm the plan before the next phase of the job. Nothing from the audit goes into the reference doc.
