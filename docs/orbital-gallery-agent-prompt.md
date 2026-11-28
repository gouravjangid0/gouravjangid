# Reusable Agent Prompt: Scroll-Pinned Orbital Project Gallery

> How to use this file: open a new agent session in the target repository and paste this entire document as the brief. The reference implementation of this exact animation is in `src/components/Projects.astro` and `src/components/ProjectCard.astro` of the `gourav_portfolio@` repo; if that repository is available, read those files as the source of truth. Everything needed is also written below so the brief works standalone.

---

You are implementing a scroll-driven, pinned project gallery with a circular/orbital card motion in an existing portfolio website. This is a visual upgrade to the Projects section only. Reproduce the approved behavior below exactly; do not redesign unrelated sections.

## 0. Non-negotiable requirements

1. Scope: only the Projects section markup/styles and its project-card component. Do not modify global theme files, layout, header, hero, about, contact, case-study pages, or project data/content.
2. Preserve every project's title, category, metric, tagline, tech chips, screenshot, and GitHub/Live/Case Study URLs.
3. No new dependencies. Plain markup, scoped CSS, and a small vanilla inline script.
4. The gallery must work without JavaScript as a normal responsive grid.
5. `prefers-reduced-motion: reduce` must show the same normal grid, with no pinning and no transforms.
6. When the animation is enabled, the resting composition at each project stop must be: active project centered and largest; previous (already viewed) project upper-right, smaller, tilted; next (upcoming) project lower-left, smaller, tilted; older/farther cards faded.
7. Resting positions and arrangement must not change from the approved design. Only the in-between motion path changes to an orbital arc.
8. Verify with `astro check` / `npm run check`, a production build, screenshots at rest and mid-transition, filters, reduced motion, and console-error checks. Stop any preview server you start.

## 1. Desired feel

The cards should not slide along a straight diagonal rail. Each card travels on a curved, circular orbit around the active card position: it swings in from below/center, settles as the centered front card, then sweeps up and around to the right as it retires, shrinking, tilting and fading like a sheet of paper on a cylindrical carousel. The overall motion should read as a rotating carousel / planet orbit, while the stop-state layout looks exactly like a diagonal deck.

Paper-like cards: cream sheet, slightly bowed top and bottom edges (elliptical border radii), screenshot flush to the top, compact metadata block below, thin chips and text links.

## 2. Markup

Use the existing project data. The structure should be:

```html
<section id="projects">
  <div class="intro">
    <p class="eyebrow">Projects</p>
    <h2>Featured Projects</h2>
    <p class="lead">...</p>
    <div role="group" aria-label="Filter projects by category">
      <button type="button" data-category-btn="All Projects" aria-pressed="true">All Projects</button>
      <!-- one button per distinct category; first pressed; use aria-pressed, not a class -->
    </div>
  </div>

  <div class="gallery-shell" data-gallery>
    <div class="gallery-pin">
      <div class="gallery-ghost" aria-hidden="true">
        <span>Selected</span>
        <span>Work</span>
      </div>

      <div class="gallery-stage" data-gallery-stage>
        <!-- one wrapper per project, in display order -->
        <div class="gallery-item" data-gallery-item data-category-item="BI & Dashboards">
          <!-- existing project card component goes here -->
        </div>
      </div>

      <div class="gallery-hud" aria-hidden="true">
        <div class="gallery-hud-count">
          <span class="gallery-hud-numbers">
            <span data-gallery-current>01</span>
            <span>/</span>
            <span data-gallery-total>05</span>
          </span>
          <span class="gallery-hud-track"><span data-gallery-bar></span></span>
        </div>
        <span class="gallery-hud-hint" data-gallery-hint>Scroll to explore</span>
      </div>

      <aside class="gallery-rail" aria-hidden="true">
        <span>GJ</span>
        <span>Selected Work</span>
      </aside>
    </div>
  </div>
</section>
```

Important: the per-project wrapper, not the card's internals, receives the transforms and opacity. Never transform card content directly; this keeps links and screenshots crisp and lets the card component stay reusable.

## 3. CSS: default state is a normal grid

Define the non-enhanced state first. Ghost, HUD and rail are hidden by default, so no-JS users see a clean responsive grid.

```css
.gallery-shell { position: relative; }

.gallery-pin { padding: 0 1.25rem; }

.gallery-stage {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
  gap: 1.25rem;
  max-width: 76rem;
  margin: 0 auto;
}

.gallery-item { min-width: 0; }

.gallery-ghost,
.gallery-hud,
.gallery-rail { display: none; }
```

All the pinned/orbital CSS is scoped under `.gallery-shell.is-enhanced`, which the script adds at runtime.

## 4. CSS: pinned stage and transformed items

```css
.gallery-shell.is-enhanced .gallery-pin {
  position: sticky;
  top: 0;
  display: flex;
  align-items: center;
  height: 100vh;   /* fallback */
  height: 100svh;
  padding: 0;
  overflow: hidden;
}

.gallery-shell.is-enhanced .gallery-stage {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  max-width: none;
  margin: 0;
  padding: 0;
  perspective: clamp(1200px, 130vw, 2200px);
  perspective-origin: 50% 45%;
}

.gallery-shell.is-enhanced .gallery-item {
  position: absolute;
  top: 50%;
  left: 50%;
  width: min(clamp(15rem, 58svh, 36rem), 84vw);
  max-width: none;
  transform:
    translate3d(calc(-50% + var(--gx, 0px)), calc(-50% + var(--gy, 0px)), 0)
    rotateX(var(--grx, 0deg))
    rotateY(var(--gry, 0deg))
    rotateZ(var(--grz, 0deg))
    scale(var(--gs, 1));
  opacity: var(--go, 1);
  transform-origin: 50% 50%;
  will-change: transform, opacity;
}

.gallery-shell.is-enhanced .gallery-item[hidden] { display: none; }
```

The transform order is exact: translate, then rotateX, rotateY, rotateZ, then scale. Keep the custom-property fallbacks. Use `calc(-50% + var(--gx))` so each item stays centered before its offset is applied.

Optional atmosphere that worked well: a large ghost heading behind the stage (`selected work` in very low-contrast text), a small counter/progress bar in the bottom-left, a hint line reading "scroll to explore" that fades after the first movement, and a small fixed vertical paper rail on the right. Mark them `aria-hidden="true"` and `pointer-events: none`. Their styling must not affect the layout.

### Paper-card styling that complements the orbit

- Card wrapper: cream background, dark ink text, elliptical paper curvature: `border-radius: 50% / 2.6%;` with a soft shadow.
- Screenshot area at the top, cropped with `object-fit: cover; object-position: top center;`.
- Compact metadata: category, metric, title, tagline, tech chips, then text links.
- Use a container query (`container-type: inline-size` on the card) to hide lower-priority tech chips when the card is narrow (e.g. under 340px container width). This prevents overflow in the scaled side cards.
- Keep card internals free of scroll listeners and transforms.

## 5. CSS: reduced motion fallback

Even though the script checks the media query, include the CSS fallback:

```css
@media (prefers-reduced-motion: reduce) {
  .gallery-shell.is-enhanced .gallery-pin {
    position: static;
    height: auto;
    padding: 0 1.25rem;
    overflow: visible;
  }

  .gallery-shell.is-enhanced .gallery-stage {
    position: static;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr));
    gap: 1.25rem;
    max-width: 76rem;
    margin: 0 auto;
    perspective: none;
  }

  .gallery-shell.is-enhanced .gallery-item {
    position: static;
    width: auto;
    transform: none;
    opacity: 1;
  }

  .gallery-shell.is-enhanced .gallery-ghost,
  .gallery-shell.is-enhanced .gallery-hud,
  .gallery-shell.is-enhanced .gallery-rail { display: none; }
}
```

## 6. Scroll runway geometry

The pin is only `100svh` tall, so the scroll distance must come from an explicit runway height on the gallery root. Treat the extra height as scroll budget, not content.

```js
const vh = window.innerHeight;
perStep = Math.round(clamp(vh * 0.52, 280, 620)); // scroll distance per project
holdStart = Math.round(perStep * 0.18);           // dead zone before motion starts
holdEnd = Math.round(perStep * 0.55);             // dead zone after last card arrives
const steps = Math.max(visible.length - 1, 0);

root.style.height = `${vh + holdStart + steps * perStep + holdEnd}px`;
```

Progress must compensate for the sticky offset:

```js
const rect = root.getBoundingClientRect();
const travelled = -rect.top - holdStart;
const progress = clamp(travelled / (steps * perStep), 0, 1);
```

This gives `progress = k / (n - 1)` when project `k` is centered at rest. The hold zones keep the first and last compositions readable.

Recompute all of this whenever the visible project list changes (filtering) and after resizing. Snap progress to the measured value on refresh so the deck does not animate from a stale position.

## 7. The orbit motion (the core logic)

Define `rel = index - active`, where `active = current * (visible.length - 1)` and `current` is the eased 0..1 scroll progress.

- `rel = 0`: the active card, centered.
- `rel < 0`: past projects, on the upper-right.
- `rel > 0`: upcoming projects, on the lower-left.
- `distance = |rel|`.

A straight diagonal motion (the thing to avoid) uses offsets proportional to distance:

```js
x = (past ? 1 : -1) * xRest * distance;
y = (past ? -1 : 1) * yRest * distance;
```

Replace that with a quarter-circle/orbital parameterization. Interpret distance as an angle from 0 to 90 degrees per adjacent slot:

```js
const distance = Math.abs(rel);
const past = rel < 0;
const rise = smooth(Math.min(distance, 1));
const beyond = Math.max(distance - 1, 0);
const angle = distance * (Math.PI / 2);

const xSpread = stageW < 700 ? 0.43 : 0.3;
const xRest = stageW * xSpread;
const yRest = stageH * (past ? 0.185 : 0.15);

const x = (past ? 1 : -1) * xRest * Math.sin(angle);
const y = (past ? -1 : 1) * yRest * (1 - Math.cos(angle));

const scale = 1 / (1 + 0.58 * Math.pow(distance, 0.95));
const ry = (past ? 24 : 14) * rise + (past ? 8 : 10) * beyond;
const rz = (past ? 3.2 : 1.8) * rise + (past ? 2 : 1.2) * beyond;
const rx = 1.4 * rise;
const opacity = distance <= 1 ? 1 : clamp(1 - (distance - 1) * 1.15, 0, 1);

return { x, y, scale, ry, rz, rx, opacity, distance };
```

Why this is circular:

- `x ∝ sin(angle)` moves the card sideways.
- `y ∝ 1 - cos(angle)` moves it vertically with a curved profile: initially mostly sideways, then settling vertically near the neighbor slot.
- Together they trace a circular/elliptical arc. `sin` and `1 - cos` are the standard parametric coordinates of a point moving around a circle.
- At `distance = 0`: `sin(0) = 0`, `1 - cos(0) = 0`, so the active card is exactly centered.
- At `distance = 1`: `sin(90°) = 1` and `1 - cos(90°) = 1`, so the resting neighbor is exactly at the approved upper-right/lower-left offset. This is why the resting layout does not change.
- Past `distance = 1`, the angle keeps increasing: the card curls back inward horizontally while moving further vertically, then fades out. This is the "orbit around and behind" part that makes the motion read as a carousel rather than a slide. It is invisible by about `distance = 1.87` because of the opacity fade.

Do not try to solve for a mathematically perfect circle through the center and both rest points. Those three points are nearly collinear, and the resulting radius is enormous, which recreates the straight-line look. Keep the quarter-arc per side and preserve the rest endpoints.

The horizontal and vertical radii are deliberately different (`0.3 * stageW` vs `0.15-0.185 * stageH`), so the path is technically an ellipse. It still reads as a circular orbit and preserves the approved diagonal composition. Treat these as tuning constants.

Why the other properties:

- `scale`: 1 at center, about 0.63 at the neighbor rest, about 0.46 one slot further. Depth cue.
- `ry`: rotateY grows with distance. Past cards tilt more (24°) than upcoming cards (14°), with a small extra tilt beyond the rest slot. This asymmetry creates the paper-train perspective.
- `rz`: a few degrees of roll, also asymmetric, giving the sheets a floating paper feel.
- `rx`: a tiny forward/back tilt so the card does not look perfectly flat.
- `opacity`: full until the neighbor rest, then linear fade. At ~1.87 it is fully transparent.
- `zIndex`: `distance < 0.5 ? 40 : distance < 1.5 ? 30 : 20`, so the nearest cards paint above the receding ones.
- Pointer events: because the orbit curls faded cards back near the center, set `el.style.pointerEvents = p.opacity < 0.02 ? 'none' : ''` so invisible cards never intercept clicks.

Rotation driving uses `smooth(min(distance, 1))`, while position uses the raw angle. Do not add a second smoothing pass over positions; the scroll easing below already provides inertia.

## 8. Rendering and the scroll loop

Set CSS custom properties from the pose, not inline transform strings. This keeps the CSS transform chain in one place and avoids parsing.

```js
const render = () => {
  const count = visible.length;
  if (!count) return;
  const active = current * (count - 1);
  const nearestIndex = Math.round(active);

  visible.forEach((el, index) => {
    const p = pose(index - active);
    el.style.setProperty('--gx', `${p.x.toFixed(1)}px`);
    el.style.setProperty('--gy', `${p.y.toFixed(1)}px`);
    el.style.setProperty('--gs', p.scale.toFixed(3));
    el.style.setProperty('--gry', `${p.ry.toFixed(2)}deg`);
    el.style.setProperty('--grz', `${p.rz.toFixed(2)}deg`);
    el.style.setProperty('--grx', `${p.rx.toFixed(2)}deg`);
    el.style.setProperty('--go', p.opacity.toFixed(3));
    el.style.pointerEvents = p.opacity < 0.02 ? 'none' : '';
    el.style.zIndex = String(p.distance < 0.5 ? 40 : p.distance < 1.5 ? 30 : 20);
  });

  if (currentEl) currentEl.textContent = pad(nearestIndex + 1);
  if (totalEl) totalEl.textContent = pad(count);
  if (barEl) barEl.style.transform = `scaleX(${current.toFixed(4)})`;
  if (hintEl) hintEl.style.opacity = current > 0.06 ? '0' : '1';

  const ghostX = -(current - 0.5) * stageW * 0.06;
  const ghostY = (current - 0.5) * stageH * 0.025;
  root.style.setProperty('--ghost-x', `${ghostX.toFixed(1)}px`);
  root.style.setProperty('--ghost-y', `${ghostY.toFixed(1)}px`);
};
```

Ease the scroll target in a requestAnimationFrame loop. Never do transform math directly in the scroll event.

```js
const tick = () => {
  frame = null;
  const diff = target - current;
  if (Math.abs(diff) < 0.0004) {
    current = target;
  } else {
    current += diff * 0.16; // inertia; tune 0.12-0.2
  }
  render();
  if (current !== target) frame = requestAnimationFrame(tick);
};

const requestTick = () => {
  if (!frame) frame = requestAnimationFrame(tick);
};

const sync = (snap) => {
  target = readProgress();
  if (snap) current = target;
  requestTick();
};
```

On scroll, call `sync(false)` with `{ passive: true }`. On resize and filter changes, call `refresh(true)` which rebuilds the visible list, measures the stage, resets the runway, snaps progress, and renders synchronously.

## 9. Lifecycle, filters, and initialization

```js
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let motion = null;

const filterBy = (category) => {
  items.forEach((el) => {
    const show = category === 'All Projects'
      || el.getAttribute('data-category-item') === category;
    el.hidden = !show;
  });
  if (motion) motion.refresh();
};

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const category = button.getAttribute('data-category-btn');
    buttons.forEach((other) => {
      other.setAttribute('aria-pressed', other === button ? 'true' : 'false');
    });
    filterBy(category);
  });
});

if (!reduceMotion.matches) {
  motion = initMotion();
}
```

Inside `initMotion`:

1. Query `stage`, counter, total, bar and hint elements. Return `null` if none.
2. Add `root.classList.add('is-enhanced')` **before measuring**; the stage only becomes the full viewport in the enhanced CSS.
3. Read the stage rect for `stageW`/`stageH`.
4. Set the runway height and initial progress.
5. Listen to scroll and resize as described.
6. Return `{ refresh }` for the filter handler.

Use `visible = items.filter((el) => !el.hidden)` for indexing; always work with the filtered list, and recompute the runway when the count changes. If only one project is visible, progress is 0 and the card sits centered.

Keep the script inline (`<script is:inline>` in Astro or an equivalent plain script in other stacks) so it does not depend on framework hydration.

## 10. Exact pre-tuning constants

Use these to match the approved look:

| Constant | Value |
| --- | --- |
| Card width | `min(clamp(15rem, 58svh, 36rem), 84vw)` |
| Desktop horizontal spread | `0.30 * stageW` |
| Mobile horizontal spread (< 700px stage) | `0.43 * stageW` |
| Past vertical spread | `0.185 * stageH` |
| Upcoming vertical spread | `0.15 * stageH` |
| Scale | `1 / (1 + 0.58 * distance^0.95)` |
| RotateY at rest | past 24deg, upcoming 14deg |
| Extra rotateY beyond rest | past 8deg, upcoming 10deg per unit |
| RotateZ at rest | past 3.2deg, upcoming 1.8deg |
| Extra rotateZ beyond rest | past 2deg, upcoming 1.2deg per unit |
| RotateX | `1.4deg * smooth(min(distance, 1))` |
| Fade | full through 1, then `1 - (distance - 1) * 1.15` |
| Scroll per step | `clamp(0.52 * vh, 280px, 620px)` |
| Start hold | `0.18 * perStep` |
| End hold | `0.55 * perStep` |
| Inertia factor | `0.16` per frame |

## 11. Verification checklist

Run the project's check/build commands first. Then start a preview server and verify with Playwright or the browser.

To screenshot a known state, compute:

```js
const rootTop = root.getBoundingClientRect().top + scrollY;
const vh = innerHeight;
const perStep = Math.round(Math.min(Math.max(vh * 0.52, 280), 620));
const holdStart = Math.round(perStep * 0.18);
const steps = visibleCount - 1;

const progress = stateIndex / steps;             // rest states
const midProgress = (stateIndex + 0.5) / steps;  // mid-orbit states
scrollTo(0, rootTop + holdStart + progress * steps * perStep);
```

Wait about 1 second after scrolling for the inertia to settle, then screenshot.

Check:

1. At every rest state (`progress = 0, 1/(n-1), ..., 1`): active card exactly centered; previous upper-right; next lower-left; older/farther cards invisible; scaling/tilts match the reference composition.
2. At half-step states: cards visibly follow curved arcs, not a straight diagonal. A past card should move further up and curl inward as it fades; an upcoming card should fade in while swinging out from below.
3. Filter each category: correct number of cards, `aria-pressed` updates, counter total updates, gallery remains usable, hidden cards removed from the deck and from the runway math.
4. Reduced motion (emulate `prefers-reduced-motion: reduce`): normal stacked/grid layout, no pinning, no HUD/ghost/rail, all cards visible and links usable.
5. No JavaScript errors in the console.
6. Fully faded cards report `pointer-events: none` and do not intercept clicks.
7. Viewports: at least one desktop (e.g. 1440x900), one shorter desktop (e.g. 1241x606), one tablet-ish width, and one mobile (390x844).
8. Final `npm run check` and `npm run build` pass; stop the preview server afterward.

## 12. Common pitfalls

1. Measuring the stage before adding the enhanced class gives zero size; add the class first.
2. Omitting `holdStart` from the progress calculation shifts every state and makes the deck feel out of sync.
3. Using proportional x/y (a diagonal) is the original bug. Only `sin`/`1 - cos` gives the orbital curve.
4. Trying to force an exact circle through all three resting points produces a near-straight 7000px-radius arc. Preserve the quarter-arc endpoints and the tuned elliptical radii.
5. Forgetting `[hidden] { display: none; }` in the enhanced layout leaves filtered-out cards visible as absolute-positioned children.
6. Forgetting `pointer-events: none` for fully faded cards can create invisible click traps near the center; the orbit deliberately brings them back inward before they vanish.
7. Mixing up signs: `rel < 0` is a past project and must go right/up; `rel > 0` is upcoming and must go left/down. Check this first if the deck moves backward.
8. Applying transforms to the card's inner content instead of the wrapper breaks screenshot sharpness and link hit areas.
9. Using scroll position directly without easing feels mechanical and jittery; always ease in a rAF loop.
10. Mutating the DOM height in every scroll event causes jank; set the runway only on init/resize/filter changes.
11. Reusing the unfiltered item list for `active` after filtering makes the wrong card "active".
12. Forgetting `passive: true` on the scroll listener; it is a cheap win.
13. Starting the last state too close to the section end; the `holdEnd` runway keeps the final card pinned for its hold period.

## 13. Final acceptance summary

The gallery is correct when the stop-state composition is indistinguishable from the approved diagonal layout, but during scrolling each card follows a visible circular arc with increasing tilt, shrinking scale, and fading opacity; the orbit continues behind the active card before the card disappears; filtering, reduced motion, no-JS fallback, keyboard links, and mobile layout all still work; and the build/type checks pass with zero errors.
