# Phase 5: Swap into screens

Goal: the screen looks exactly the same, but its elements are now linked component instances and every plain layer uses an existing style.

1. Before the first change on a screen, save a checkpoint with `figma.saveVersionHistoryAsync("Before swap: <screen>")`.
2. For each ✅ row from the audit:
   - Create the instance and insert it at the same parent index.
   - Copy x, y, `layoutPositioning`, `layoutSizingHorizontal` and `layoutSizingVertical`, and constraints.
   - Set the variant with `setProperties`, then copy the text content into the text props or overrides.
   - Remove the old layer only after the new instance is in place.
3. Rebuild tables from cell instances: one row at a time, keeping the column widths.
4. Apply the existing colour and text styles to everything that stays a plain layer, so every value stays linked to its variable.
5. Instances keep the component's own bindings. Only override what the design actually differs in (text, icon swap, a toggle). Never detach an instance.
6. Skip ⚠️ and ❌ rows and leave them as they are.
