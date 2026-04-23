# Reveal Animation with GSAP & ScrollTrigger

## Setup

### Dependencies

Include GSAP and ScrollTrigger before your script:

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>
```

---

## Basic Usage

### 1. Without clip-path

Use a two-level structure — the outer `[data-reveal]` slides in, the inner `[data-reveal-image]` counter-slides:

```html
<div data-reveal>
  <img data-reveal-image src="photo.jpg" />
</div>
```

### 2. With clip-path

If your image has a `clip-path` applied, add a middle wrapper `[data-reveal-inner]`. This prevents the clip-path from fighting the animation — the wrapper slides instead of the image itself:

```html
<div data-reveal>
  <div data-reveal-inner>
    <img data-reveal-image src="photo.jpg" style="clip-path: inset(0 0 20% 0);" />
  </div>
</div>
```

> **Why?** `clip-path` is anchored to the element's original position. Animating `xPercent` directly on a clipped image causes a mismatch — the clipping region stays put while the image moves. The `[data-reveal-inner]` wrapper absorbs the animation, leaving the clip-path untouched.

---

## CSS

Only layout and sizing belong in CSS. Animation state is fully controlled by GSAP:

```css
[data-reveal] {
  width: 80%;
  height: 80%;
  max-width: 500px;
}
```

Do **not** add `overflow`, `visibility`, or `position` here — GSAP sets those automatically.

---

## JavaScript

```js
const revealContainers = document.querySelectorAll("[data-reveal]");

revealContainers.forEach((container) => {
  const inner = container.querySelector("[data-reveal-inner]");
  const image = container.querySelector("[data-reveal-image]");

  gsap.set(container, {
    autoAlpha: 0,
    overflow: "hidden",
    position: "relative"
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      toggleActions: "restart none none reset"
    }
  });

  tl.set(container, { autoAlpha: 1 });
  tl.from(container, 1.5, {
    xPercent: -100,
    ease: Power2.out
  });
  tl.from(inner, 1.5, {
    xPercent: 100,
    scale: 1.3,
    delay: -1.5,
    ease: Power2.out
  });
});
```

---

## What GSAP Controls

| Property | Set by | Reason |
|---|---|---|
| `autoAlpha` | `gsap.set()` | Manages both `opacity` and `visibility` together |
| `overflow: hidden` | `gsap.set()` | Clips the sliding animation |
| `position: relative` | `gsap.set()` | Keeps inner elements in context |
| `xPercent` | timeline | Drives the slide-in effect |
| `scale` | timeline | Zoom-out effect on the image |

---

## Clip-path: Do's and Don'ts

### Do — wrap the clipped image

```html
<!-- correct -->
<div data-reveal>
  <div data-reveal-inner>
    <img data-reveal-image src="photo.jpg" style="clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%);" />
  </div>
</div>
```

### Don't — animate the clipped element directly

```html
<!-- incorrect — clip-path will break the animation -->
<div data-reveal>
  <img data-reveal-image src="photo.jpg" style="clip-path: polygon(0 0, 100% 0, 100% 80%, 0 100%);" />
</div>
```

### Don't — apply clip-path on `[data-reveal]` or `[data-reveal-inner]`

```html
<!-- incorrect — never put clip-path on the animated containers -->
<div data-reveal style="clip-path: inset(0);">
  <div data-reveal-inner style="clip-path: inset(0);">
    <img data-reveal-image src="photo.jpg" />
  </div>
</div>
```

> Clip-path should only ever live on `[data-reveal-image]` — the innermost element that is not directly animated.

---

## Data Attributes Reference

| Attribute | Element | Required | Description |
|---|---|---|---|
| `data-reveal` | outer wrapper | always | marks the container, triggers the scroll animation |
| `data-reveal-inner` | middle wrapper | only with clip-path | absorbs the counter-slide so clip-path is undisturbed |
| `data-reveal-image` | `<img>` | always | the image being revealed |
