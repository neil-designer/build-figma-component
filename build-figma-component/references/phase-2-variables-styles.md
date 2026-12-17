# Phase 2: Variables, then styles

Create variables first, then styles bound to them.

## Colours

- **Keep original:** one variable per colour (`fill/accent-7`), then a paint style bound to it.
- **Tint scale:** each brand colour becomes a `<name>/50…950` scale. The exact design hex is pinned to the step that fits its lightness (usually 500), and the other steps are generated around it. One variable per step, with styles bound to the steps the designs actually use.
- **Role tokens (if chosen):** a variable that points at the colour variable, named the library's way. Components and styles bind to the role. Create only the roles the designs use.
  - shadcn (also the default for Custom projects): `primary`, `secondary`, `muted`, `accent`, `destructive`, `border`, `input`, `ring`, `background`, `foreground`
  - gluestack: `primary-0…950`, `background-*`, `outline-*`, `typography-*`

## Text

Create variables for font family (string), font style (string, for example "Bold") and font size (number), and bind each text style's `fontFamily`, `fontStyle` and `fontSize` to them.

Line height depends on its unit:
- **Pixels in the design:** create a number variable (`font/line-height/24`) and bind it.
- **Percent in the design:** keep it as a percentage on the style and don't bind it. Figma number variables only work as pixels for line height, so binding would turn 160% into a fixed value that no longer scales with the font size.
- **Auto:** leave it as Auto.

Note the unbound percentage line heights in the reference doc, so it's clear they're on purpose.

## Radius, border width and spacing

Variables only (`radius/sm`, `border-width/1`), with no style.

## Clean-up projects

For every existing style that isn't bound to a variable, create the variable and bind it to the existing style. The style ID stays the same, so every layer using the style keeps its link and nothing changes on screen.

## If binding fails

If binding fails inside `use_figma`, keep the style's raw values, list the bindings still needed under Open items, and tell the user they can bind them in the Styles panel.

## Applying styles to layers

- Colour: only on an exact hex match.
- Text: same family, weight and size, then pick the closest line height. If no style matches that font and size, leave the text as it is and flag it.
