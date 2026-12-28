---
project: "noctide"
version: "0.14.0"
date: 2026-12-28T03:00:00Z
type: "Development"
summary: "Native mode, additive animations, plain objects in play(), more units and shared element flip."
downloadLink: "https://registry.npmjs.org/noctide/-/noctide-0.14.0.tgz"
repoLink: "https://github.com/LunetsuWorks/noctide/tree/v0.14.0"
---

## Added

- CSS variables with lengths and colors.
- Any length unit in `x`, `y` and `z`.
- Plain objects and SVG attributes (`attr:`) in `play()`, without `bind()`.
- `add`, to stack animations on the same property.
- `modifier`, to change values before they are applied.
- `key` in `flip()`, to pair different elements.
- `native` in `play()`, to show motion through the Web Animations API.

## Changed

- `reducedMotion` follows changes of the system setting, unless set in the options.
- Targets that iterate numbers, such as vectors, are treated as one object.

## Fixed

- `revert()` restores the values of bound objects and attributes.
