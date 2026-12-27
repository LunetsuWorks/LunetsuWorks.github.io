---
project: "noctide"
version: "0.12.0"
date: 2026-12-27T05:48:00Z
type: "Development"
summary: "Text splitting, object and SVG binding, reusable scenes and separate modules."
downloadLink: "https://registry.npmjs.org/noctide/-/noctide-0.12.0.tgz"
repoLink: "https://github.com/LunetsuWorks/noctide/tree/v0.12.0"
---

## Added

- `splitText()`, `bind()` for plain objects and SVG attributes, and `onFrame()`.
- `repeat` and `yoyo` for `seq` and `par`.
- `onStart`, `onUpdate` and `onComplete` in cues, and functions in `call`.
- Relative values: `'+=50'`, `'-=10'` and `'*=2'`.
- Strings with numbers inside, such as `clip-path` and `box-shadow`.
- `lab()`, `lch()`, `oklab()` and `oklch()` colors.
- `leave` option in `onView()` and `axis` option in `onScroll()`.
- `defineCue()` and `{ cue, with }`, to reuse scenes by name, also from JSON.

## Changed

- `stagger()` also takes any iterable and a delay function.
- `noctide.type()` is now `typewrite(noctide, ...)`.
- `reach` and its helpers are imported from `noctide/reach`, and `rope` and `segments` from `noctide/rope`.
- `typewrite` is imported from `noctide/typewriter`.
- `{name}` in `typewrite()` adds the class `name`. `wave` and `shake` no longer come with CSS. Each of those characters gets `--i` instead of an animation delay.

## Fixed

- `grad` hues in `hsl()`.
- A step with no duration now waits for its `delay`.
- `typewrite()` no longer needs `Intl.Segmenter`.

## Removed

- `enter`, `exit`, `crossfade`, `flash`, `throughBlack`, `impact`, `camera` and `focus`. Write them as functions that return a cue.
- The built-in `shake`, `float` and `breathe` effects. Write them with `defineFx()`.
