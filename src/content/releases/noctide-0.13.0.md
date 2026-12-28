---
project: "noctide"
version: "0.13.0"
date: 2026-12-27T23:59:00Z
type: "Development"
summary: "Infinite repeat, more playback controls, 3D transforms, cleanup and the path and morph modules."
downloadLink: "https://registry.npmjs.org/noctide/-/noctide-0.13.0.tgz"
repoLink: "https://github.com/LunetsuWorks/noctide/tree/v0.13.0"
---

## Added

- Infinite `repeat` (`Infinity` or `-1`) for animations and groups.
- `speed`, `progress` and `restart()` on a playback.
- Lists of targets in `actor`.
- Functions for values and `delay`, called for each target.
- Percentages in `x` and `y`.
- `z`, `rotateX`, `rotateY`, `skewX` and `skewY`.
- Elastic and bounce easings, `{ steps }` and functions in `ease`.
- `times` and `eases` for keyframes.
- `from` and `columns` options in `stagger()`.
- `duration` and `bounce` for springs.
- `quickTo()`, `context()` and `media()`.
- `inertia` in `drag()`.
- `height: 'auto'` and `width: 'auto'`.
- `motionPath()` in `noctide/path`.
- `morph()` in `noctide/morph`.
- `start`, `end`, `smooth` and `snap` in `onScroll()`.

## Changed

- `seek()` also works on a finished playback.
- `onScroll()` rejects a cue that repeats forever.

## Fixed

- A `translate` in percentages from CSS is kept.
- `seek()` on a held playback now renders right away.
