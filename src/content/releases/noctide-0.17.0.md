---
project: "noctide"
version: "0.17.0"
date: 2026-12-29T01:25:53Z
type: "Development"
summary: "Many edge case fixes, stricter errors, and pin inside scrolling containers."
downloadLink: "https://registry.npmjs.org/noctide/-/noctide-0.17.0.tgz"
repoLink: "https://github.com/LunetsuWorks/noctide/tree/v0.17.0"
---

## Added

- `pin` works inside containers that scroll on their own, and accepts a `signal`.
- `quickTo` takes the fields of a plain object or of a `bind()` actor.

## Changed

- Giving an element a second actor name now throws. Call `removeActor()` first.
- A selector that matches nothing in `stagger()` now throws.
- Invalid values now throw: layer speed, negative `inertia`, `typewrite` speed, `columns` and `from` in `stagger()`, and rope `damping`.
- `pivot()` throws on the outer `<svg>`.
- With reduced motion, `typewrite` shows the whole text at once, without calling `onChar`.
- `destroy()` runs the cleanups returned by `context()`.

## Fixed

- `context().revert()`, `restore()` and snapshots keep the values that were there before.
- Loops, function values, `from`, segment eases and unit conversion in several edge cases.
- `drag` under scaled or scrolled containers, and `pinch` with another `transform-origin`.
- `flip` with uniform scale or percentage corners, `sortable` flickering and `splitText` lines.
