# Product DESIGN.md Template

Use one `DESIGN.md` per product (repo root or `docs/DESIGN.md`) when a project needs
its own design system instead of `ignyte-scheme.md`. Tokens first (W3C Design Tokens
format), short rules second.

````markdown
# <Product> design

## Who and what

One paragraph: who uses this, on what device, to do what. Marketing mode or product mode.

## Tokens

```json
{
  "color": {
    "bg":      { "$type": "color", "$value": "#f7f9fb" },
    "surface": { "$type": "color", "$value": "#ffffff" },
    "text":    { "$type": "color", "$value": "#0f172a" },
    "muted":   { "$type": "color", "$value": "#64748b" },
    "accent":  { "$type": "color", "$value": "#c25510" },
    "danger":  { "$type": "color", "$value": "#dc2626" }
  },
  "font": {
    "body":    { "$type": "fontFamily", "$value": ["Figtree", "system-ui", "sans-serif"] },
    "display": { "$type": "fontFamily", "$value": ["Figtree", "system-ui", "sans-serif"] },
    "mono":    { "$type": "fontFamily", "$value": ["ui-monospace", "Consolas", "monospace"] }
  },
  "radius":  { "control": { "$type": "dimension", "$value": "8px" } },
  "motion":  { "fast": { "$type": "duration", "$value": "150ms" } }
}
```

## Rules

- Five or fewer concrete rules: what this product never does, and the one place it is bold.
- Floor: AA contrast, visible focus rings, `prefers-reduced-motion`, usable at 360px.

## Done looks like

Two or three reference screens or routes that already feel right.
````
