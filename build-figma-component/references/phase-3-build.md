# Phase 3: Build components

- Pull `get_design_context` only for the component being built.
- Build with auto layout. Use bound styles and variables for every fill, stroke, text, effect, radius, border, gap and padding.
- Properties: variant props for type, size and state, booleans for optional parts (icons, badges), instance swap for icons, and text props for labels.
- Support pieces (menu item, option, segment) become their own small components, nested as instances.
- Build in a new section on the components page. Never overwrite the original.

## Custom components

This applies to a Custom project, or to a component with no library match, such as a shift bar or a stats card. These get the same standard as library components:

- **Anatomy first.** Name the parts (container, leading icon, label, value, trailing action) and build each part as a named auto-layout layer.
- **Compose from what exists.** Use instances of existing buttons, icons, tags and badges inside it. Don't redraw them.
- **The same property pattern:** `Type`, `Size` and `State` as variants, `Show <part>` as booleans, instance swap for icons, and text props for labels. Use the names the file already uses, and Title Case values.
- **States:** only the ones the designs show, in the usual order: Default, Hover, Pressed, Focus, Disabled, then any custom ones (for example Active, Error).
- **Naming:** `Category/Name`, matching the file's existing categories (for example `Feedback/Shift Bar`).
- **The same tokens and labels:** bound variables and styles, and labelled sets with the same layout as everything else.
- **In the reference doc**, note it as "Custom" with a one-line description of what it's for, so the developers know there's no library component behind it.
