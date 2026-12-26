---
layout: ../../../../layouts/DocsLayout.astro
title: Noctide Docs
version: 0.11.0
back: /projects/tools/noctide
backLabel: Noctide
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
- `duration`: In ms. The default is 0, which applies the values at once.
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

## Properties

- `x, y`: Movement in px.
- `rotate`: Degrees.
- `scale, scaleX, scaleY`: 1 is the normal size.
- `opacity`: 0 to 1.
- `blur`: In px.
- `brightness, contrast, saturate, grayscale, sepia`: Filters, as numbers.
- `--name`: CSS variables, numbers only.

Other CSS lengths and colors also work, such as `width: '50%'` or `backgroundColor: '#0a84ff'`. `oklch()` and `lab()` are not supported. Don’t mix units on the same property.

Movement uses the CSS `translate`, `rotate` and `scale` properties, so your own `transform` stays as it is.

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

`onView` accepts `threshold`, `rootMargin` and `root`. `onScroll` accepts `root` and `range`: `cover` (default, from entering to fully leaving) or `contain` (while fully visible).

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

## Reach and aim

`reach` brings the tip of a two-part limb to a point. `aim` turns a single part, and `chain` takes any number of segments.

```ts
import { reach, pivot, pose } from 'noctide';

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
import { rope } from 'noctide';

const cable = rope(points, { pin: [0, points.length - 1] });
cable.step(16);
draw(cable.points);
```

## Effects

Effects add movement on top of an element without changing its values. `shake`, `float` and `breathe` are built in.

```ts
noctide.play({ fx: 'float', actor: logo });
noctide.play({ stopFx: 'float', actor: logo });

noctide.play({ fx: 'shake', actor: stage, duration: 450, params: { intensity: 18 } });

noctide.defineFx('sway', (ms) => ({ rotate: Math.sin(ms / 500) * 3 }));
```

Without `duration`, an effect runs until `stopFx`. A custom effect returns `x`, `y`, `rotate` or `scale` and should depend only on time and its parameters.

## Commands

Run your own code from a sequence.

```ts
noctide.command('open', (arg, { skipping }) => openPanel(arg));

noctide.play({ seq: [{ wait: 300 }, { call: 'open', arg: 'menu' }] });
```

Commands still run when you skip, unless the step has `onSkip: 'omit'`.

## Typewriter

```ts
const typing = noctide.type(box, 'Hello, {wave}world{/}!', { speed: 40 });
typing.skip();
```

`speed` is in characters per second (default 45). `{wave}` and `{shake}` animate part of the text. Screen readers get the full text. Other options: `pauses`, `layer` and `onChar`.

## Presets

Functions that return animations you pass to `play()`.

```ts
import { enter, stagger } from 'noctide';

noctide.play(enter(card, 'left'));
noctide.play(stagger(items, { from: { opacity: 0 }, to: { opacity: 1 }, duration: 300 }, 80));
```

- `enter(actor, side, duration)`: Slides and fades in.
- `exit(actor, side, duration)`: Slides and fades out.
- `crossfade(out, in, duration)`: One fades out while the other fades in.
- `flash(overlay, duration)`: Quick flash with a white overlay.
- `throughBlack(overlay, command, arg, duration)`: Fade out, run a command, fade back in.
- `impact(stage, overlay)`: Flash and shake.
- `camera(layers, shot, duration)`: Parallax camera over named actors.
- `focus(speaker, cast, duration)`: Blurs and dims the others.
- `stagger(actors, step, gap)`: Same animation, one after another.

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

## Reduced motion and browsers

By default Noctide follows `prefers-reduced-motion`: movement, rotation and scale jump to the end, and effects stay still.

Chrome and Edge 104+, Firefox 72+, Safari 14.1+. The typewriter needs Firefox 125+. So far it has only been tested manually in Chromium.
