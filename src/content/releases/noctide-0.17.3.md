---
project: "noctide"
version: "0.17.3"
date: 2026-12-30T11:00:21Z
type: "Development"
summary: "Less memory in context(), SVG attribute defaults, async flip and a lighter drag."
downloadLink: "https://registry.npmjs.org/noctide/-/noctide-0.17.3.tgz"
repoLink: "https://github.com/LunetsuWorks/noctide/tree/v0.17.3"
---

## Added

- `flat()` can start from the pose the parts are in.

## Fixed

- Finished animations of a `context()` are no longer kept in memory.
- A missing SVG attribute starts at the value the browser shows, such as 1 for `fill-opacity`.
- With an asynchronous `flip()`, children stay corrected while it waits.

## Changed

- `drag` and `pinch` do much less work on each pointer move.
