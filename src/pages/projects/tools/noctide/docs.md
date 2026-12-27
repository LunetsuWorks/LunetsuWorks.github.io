---
layout: ../../../../layouts/DocsLayout.astro
title: Noctide Docs
version: 0.12.0
back: /projects/tools/noctide
backLabel: Noctide
groups:
  "Install": "Start"
  "Animation options": "Animations"
  "Scroll": "On the page"
  "Effects": "Extend"
  "Typewriter": "Modules"
  "Reduced motion and browsers": "More"
---

## Install

```bash
npm install noctide
```

Noctide has no runtime dependencies and ships with TypeScript types.

## First animation

```ts
import { Noctide } from 'noctide';

const noctide = new Noctide();
const card = document.querySelector<HTMLElement>('.card')!;

const run = noctide.play({
  actor: card,
  from: { opacity: 0, y: 24 },
  to: { opacity: 1, y: 0 },
  duration: 400,
});

await run.finished;
```

Without `from`, the animation starts at the current CSS value. Don’t use CSS `transition` on the properties that Noctide animates.

## Animation options

- `actor`: The element, or a name registered with `actor()`.
- `to`: Target values. An array is read as keyframes.
- `from`: Start values. Each one needs a matching value in `to`.
- `duration`: In ms. The default is 0, which applies the values as soon as the delay ends.
- `delay`: Wait before starting, in ms.
- `ease`: Easing name or cubic-bezier array. Default `outCubic`.
- `repeat`: Extra times to play. A whole number.
- `yoyo`: Every second repeat plays backwards.
- `spring`: `true` or a spring config. Replaces `duration` and `ease`. No keyframes.

A newer animation takes over only the properties it shares with an older one.

## Sequences

Animations are plain objects. Combine them with `seq` (one after another), `par` (together) and `wait`.

```ts
noctide.play({
  seq: [
    { actor: title, to: { opacity: 1 }, duration: 400 },
    { wait: 200 },
    {
      par: [
        { actor: photo, to: { x: 0 }, spring: true },
        { actor: button, to: { scale: 1 }, duration: 300, ease: 'outBack' },
      ],
    },
  ],
});
```

Inside a group, `at` places a step: a time in ms, a label, `<` (start of the previous step) or `>` (end of it), with an optional offset such as `intro+200` or `>-100`. Declare a `label` before using it.

One sequence can’t animate the same property of an element twice at the same time.

To reuse an animation, write a function that returns it:

```ts
import type { Cue, Target } from 'noctide';

const crossfade = (out: Target, into: Target, duration = 700): Cue => ({
  par: [
    { actor: out, to: { opacity: 0 }, duration },
    { actor: into, from: { opacity: 0 }, to: { opacity: 1 }, duration },
  ],
});

noctide.play(crossfade(first, second));
```

Register a scene to use it by name, also from JSON. Labels inside it are only visible inside it:

```ts
noctide.defineCue('pop', ({ actor }: { actor: string }) => ({
  actor, from: { scale: 0.8, opacity: 0 }, to: { scale: 1, opacity: 1 }, duration: 250,
}));

noctide.actor('card', document.querySelector('.card')!);
noctide.play({ seq: [{ cue: 'pop', with: { actor: 'card' } }, { wait: 500 }] });
```

## Groups and callbacks

```ts
noctide.play({
  seq: [
    { actor: card, to: { x: '+=100' }, duration: 300 },
    { call: () => console.log('halfway') },
    { actor: card, to: { rotate: 90 }, duration: 300, onUpdate: (progress) => console.log(progress) },
  ],
  repeat: 2,
  yoyo: true,
});
```

`repeat` and `yoyo` work on `seq` and `par` too. Every cue accepts `onStart`, `onUpdate` and `onComplete`. `onStart`, `onComplete` and `call` don't run with `reverse()`. In a `yoyo` group they run again on the way back, in reverse order.

To run code on every frame, paused together with the animations:

```ts
const stop = noctide.onFrame((dt) => cable.step(dt)); // a rope, see Modules
```

## Properties

- Transforms: `x`, `y` (px), `rotate` (degrees), `scale`, `scaleX`, `scaleY`
- Filters: `blur` (px), `brightness`, `contrast`, `saturate`, `grayscale`, `sepia`
- `opacity`
- CSS variables (numbers only)
- Other CSS lengths and colors, such as `width: '50%'` or `backgroundColor: '#0a84ff'`, including `lab()` and `oklch()`
- Strings with numbers inside, such as `clip-path` and `box-shadow`: both values need the same shape

A value can be relative to where it starts: `'+=50'`, `'-=10'` or `'*=2'`.

Don’t mix units on the same property. Movement uses the CSS `translate`, `rotate` and `scale` properties, so your own `transform` stays as it is.

## Easing and springs

Names: `linear`, then `in`, `out` and `inOut` versions of `Quad`, `Cubic`, `Quart`, `Sine`, `Expo` and `Back` (for example `inOutSine`).

```ts
{ actor: card, to: { x: 200 }, duration: 500, ease: [0.2, 0.8, 0.2, 1] }
{ actor: card, to: { x: 0 }, spring: { stiffness: 170, damping: 18, mass: 1 } }
```

The spring values above are the defaults.

## Controls

`play()` returns a run.

```ts
run.pause();
run.resume();
run.seek(800);   // ms or a label
run.reverse();
run.skip();      // jump to the end
run.cancel();    // stop where it is
```

`run.finished` always resolves, with `completed`, `skipped`, `cancelled`, `interrupted` or `reversed`. `reverse()` doesn’t undo commands or effects.

For everything at once: `noctide.skip()`, `noctide.cancelAll()` and `noctide.busy`. Animations go to the `scene` layer unless you pass `layer: 'ui'`, and `noctide.speed.scene = 0` pauses one layer.

## Scroll

```ts
// Play once when the element enters the viewport
noctide.onView(card, { actor: card, from: { opacity: 0 }, to: { opacity: 1 }, duration: 400 });

// Tie the animation to the scroll position
noctide.onScroll(article, {
  actor: bar,
  from: { width: '0%' },
  to: { width: '100%' },
  duration: 1000,
  ease: 'linear',
});
```

`onView` accepts `threshold`, `rootMargin`, `root` and `leave`. With `leave: 'reverse'` it plays back when the element leaves, and again when it returns. `'reset'` jumps to the start instead, and calls run again. `onScroll` accepts `root`, `axis` (`'x'` for horizontal) and `range`: `cover` (default, from entering to fully leaving) or `contain` (while fully visible).

## Layout changes (FLIP)

```ts
noctide.flip(list.children, () => list.append(list.firstElementChild!));

// Also animate added and removed elements
noctide.flip(list.children, () => item.remove(), { enter: true, leave: true });
```

The change must be synchronous (in React, use `flushSync`).

- `duration`: Default 300.
- `ease, spring`: Same as in animations.
- `scale`: Animate size changes. Default true.
- `enter, leave`: Off by default. `true` fades and scales, or pass values such as `{ opacity: 0, x: -40 }`.

`enter` needs a live collection, such as `list.children`. A removed element stays in its parent until its animation ends or the next `flip` on that list.

## Drag

```ts
const stop = noctide.drag(card, {
  bounds: board,
  snap: true,
  onEnd: ({ x, y, vx, vy }) => console.log(x, y, vx, vy),
});

stop(); // remove the listeners
```

Works with mouse, touch and pen.

- `axis`: `x` or `y` locks the other axis.
- `bounds`: Keeps the element inside another one.
- `snap`: Springs back on release. `true` or a spring config.
- `onStart, onMove, onEnd`: Receive the position and the speed in px per second.

## Text and stagger

```ts
import { Noctide, stagger, splitText, bind } from 'noctide';

const noctide = new Noctide();
const title = splitText(document.querySelector('h1')!);
noctide.play(stagger(title.chars, { from: { opacity: 0, y: 24 }, to: { opacity: 1, y: 0 } }, 30));
// there is also title.words, and title.lines() groups the words by line
// instead of a gap, stagger also takes (i) => delay in ms

// values of a plain object, or attributes of an SVG element
const camera = { zoom: 1 };
bind(noctide, 'camera', camera, ['zoom']);
noctide.play({ actor: 'camera', to: { zoom: 2 } });

// colors and path data work too, on attributes the element already has
bind(noctide, 'shape', document.querySelector('path')!, ['d', 'fill']);
noctide.play({ actor: 'shape', to: { d: 'M0 0L20 40', fill: '#0a84ff' } });
```

Call `title.revert()` before splitting the same element again.

## Effects

An effect adds `x`, `y`, `rotate` or `scale` on top of an element, without changing its values. It gets the time in ms and returns the offset.

```ts
noctide.defineFx('float', (ms) => ({ y: Math.sin(ms / 500) * 6 }));

// fades out over its duration
noctide.defineFx('shake', (ms, { duration = 400 }) => ({
  x: Math.sin(ms / 12) * 14 * Math.max(0, 1 - ms / duration),
}));

noctide.play({ fx: 'float', actor: card }); // until { stopFx: 'float', actor: card }
noctide.play({ fx: 'shake', actor: button, duration: 400 });
```

Without `duration`, an effect runs until `stopFx`. An effect should depend only on time and its parameters.

## Commands

Run your own code from a sequence.

```ts
noctide.command('open', (arg, { skipping }) => openPanel(arg));

noctide.play({ seq: [{ wait: 300 }, { call: 'open', arg: 'menu' }] });
```

Commands still run when you skip, unless the step has `onSkip: 'omit'`.

## Save and restore

Only named actors are saved.

```ts
noctide.actor('hero', heroElement);

const save = noctide.snapshot(); // plain object
noctide.restore(save);           // register the actors first
```

## Instance options

```ts
const noctide = new Noctide({
  reducedMotion: false,
  autoStart: false, // call noctide.update(ms) from your own loop
  onError: (error, source) => report(error, source),
});
```

Call `noctide.destroy()` when you no longer need the instance.

## Typewriter

```ts
import { typewrite } from 'noctide/typewriter';

typewrite(noctide, element, 'It {wave}floats{/} and {shake}trembles{/}.', { speed: 40 });
```

`{name}...{/}` adds the class `name` to those characters, so the effect is your CSS. Each of them also gets its position in `--i`. The element gets `noctide-paused` while paused.

```css
.wave, .shake { position: relative; }
.wave { animation: wave 1.2s ease-in-out infinite; }
.shake { animation: shake .25s steps(2) infinite; }
.wave, .shake { animation-delay: calc(var(--i) * -70ms); }
@keyframes wave { 50% { top: -.18em; } }
@keyframes shake {
  25% { top: .05em; left: -.05em; }
  75% { top: -.05em; left: .05em; }
}
.noctide-paused :is(.wave, .shake) { animation-play-state: paused; }
```

`speed` is in characters per second (default 45). Screen readers get the full text. Other options: `pauses`, `layer` and `onChar`.

## Reach and aim

`reach` brings the tip of a two-part limb to a point. `aim` turns a single part, and `chain` takes any number of segments.

```ts
import { reach, pivot, pose } from 'noctide/reach';

const arm = { root: { x: 0, y: 0 }, joint: { x: -40, y: 60 }, tip: { x: -30, y: 130 } };
pivot(shoulder, arm.root);
pivot(elbow, arm.joint);
const turn = reach(arm, { x: 50, y: 80 });
noctide.play(pose([shoulder, elbow], [turn.root, turn.joint], { duration: 300 }));
```

The elbow element is inside the shoulder element. For two sibling elements use `flat`. `reach` and `chain` accept angle limits.

## Rope

`rope` computes the points of a rope that falls and swings. You draw them, and you call `step` on every frame.

```ts
import { rope } from 'noctide/rope';

const cable = rope(points, { pin: [0, points.length - 1] });
cable.step(16);
draw(cable.points);
```

## Reduced motion and browsers

By default Noctide follows `prefers-reduced-motion`: movement, rotation and scale jump to the end, and effects stay still.

Chrome and Edge 104+, Firefox 72+, Safari 14.1+. Before Firefox 125, `typewrite` and `splitText` may split some emoji. So far it has only been tested manually in Chromium.
