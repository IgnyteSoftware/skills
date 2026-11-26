# DESIGN.md

One file per product, at the repo root or under `docs/`. Tokens first, in the W3C
Design Tokens format (2025.10), so Style Dictionary can compile them to CSS custom
properties, Swift, Android, and Flutter; a .NET target needs a small custom output.
Prose second, short. The file is the source of truth; a change to the look is a change
here first.

~~~markdown
# <Product> design

## Tokens

```json
{
  "color": {
    "bg":      { "$type": "color", "$value": "#101418" },
    "surface": { "$type": "color", "$value": "#182028" },
    "text":    { "$type": "color", "$value": "#e8edf2" },
    "muted":   { "$type": "color", "$value": "#8a97a6" },
    "accent":  { "$type": "color", "$value": "#f0a030" },
    "danger":  { "$type": "color", "$value": "#e5484d" }
  },
  "font": {
    "body":    { "$type": "fontFamily", "$value": ["Figtree", "system-ui", "sans-serif"] },
    "display": { "$type": "fontFamily", "$value": ["Figtree", "system-ui", "sans-serif"] }
  },
  "radius":  { "control": { "$type": "dimension", "$value": "6px" } },
  "shadow":  { "raised":  { "$type": "shadow", "$value": { "offsetX": "0px", "offsetY": "2px", "blur": "8px", "spread": "0px", "color": "#0000001f" } } },
  "motion":  { "fast":    { "$type": "duration", "$value": "120ms" } }
}
```

## Who and what

One paragraph: who uses this, on what device, to do what. Product mode or
marketing mode.

## Rules

- Five or fewer. Things this product never does, and the one place it is bold.
- Web browser policy: Baseline widely available, or name the floor.

## Done looks like

Two or three reference screens, as images or links, that already feel right.
~~~
