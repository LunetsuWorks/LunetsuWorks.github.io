---
project: "noctide"
version: "0.17.2"
date: 2026-12-29T23:28:31Z
type: "Development"
summary: "Fixes for missing fields, reach, SVG attributes, split lines and native seek."
downloadLink: "https://registry.npmjs.org/noctide/-/noctide-0.17.2.tgz"
repoLink: "https://github.com/LunetsuWorks/noctide/tree/v0.17.2"
---

## Fixed

- A color animated on a missing field throws again, instead of writing `NaN`.
- `reach` reports `reached` by where the tip ends up.
- `revert()` removes an SVG attribute that did not exist before.
- `splitText().lines()` with positioned elements inside the text.
- A short `seek()` reaches the browser animation of `native: true`.
