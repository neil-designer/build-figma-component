# Phase 4: Document (labels)

Label every set with text outside the component set, so each variant can be named:

```
Button                                                ← group title
                 Small   Medium   Large               ← column headers (one per value laid out across)
               ┌ - - - - - - - - - - - - - - - ┐
Primary · With text   [btn]   [btn]   [btn]           ← row labels on the left
Ghost · Destructive    Btn     Btn     Btn
               └ - - - - - - - - - - - - - - - ┘      ← dashed set outline
```

- Use a group title, column headers and row labels. With more than two properties, combine them in the row label (`Type · Button · Tone`) or add a sub-title per group.
- Also label the support components and any "Examples from the designs".
- The label text style, set outline and divider style come from the reference doc. The default is a bold 16px label, a dashed `#9747FF` outline with radius 8, and optional 2px `#D9D9D9` dividers.
- Whenever variants are added or removed, update the labels.
