---
project: "noctide"
version: "0.15.0"
date: 2026-12-28T03:50:00Z
type: "Development"
summary: "Hover, press and pinch gestures, drop zones, sortable lists, layout correction and native scroll."
downloadLink: "https://registry.npmjs.org/noctide/-/noctide-0.15.0.tgz"
repoLink: "https://github.com/LunetsuWorks/noctide/tree/v0.15.0"
---

## Added

- `hover()`, `press()` and `pinch()`.
- `zones` in `drag()`, to drop on elements.
- `noctide/sort`, to reorder a list by dragging.
- `flip()` accepts an asynchronous change, and a function that returns the targets.
- `native` in `onScroll()`, using `ViewTimeline`.

## Changed

- `flip()` keeps the children and rounded corners of a scaled element from stretching (`correct: false` turns it off).
- A drag stays under the pointer when the layout moves the element.

## Fixed

- `removeActor` now stops additive (`add`) animations, including infinite ones.
