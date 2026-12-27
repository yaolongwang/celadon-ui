export * from "./chrome.js";
export * from "./pickers.js";
export * from "./pages.js";
export * from "./music.js";
export * from "./navigation.js";
export { bindSliderMotion, sliderSteps } from "./slider.js";
export { bindSwitchMotion } from "./switch.js";

export const bottomSheetPhysics = {
  response: 0.4,
  dampingRatio: 1,
  momentumDampingRatio: 0.69,
  rubberBandDimension: 28,
} as const;

export type ButtonVariant = "default" | "secondary";
export const buttonDefaults = {
  variant: "default",
  iconVariant: "secondary",
  expanded: true,
  type: "button",
} as const;

// Geometry and periods: Iris TouchMotion measurements, see docs/spec/motion.md.
function ease(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return 3 * Math.cbrt(t) ** 2 - 2 * t;
}

function pressedScale(area: number, aspect: number) {
  const size = 0.85 + 0.12 * ease((area - 400) / 22100);
  if (aspect <= 2) return size;
  return (size + 0.85 + 0.15 * ease((aspect - 2) / 13)) / 2;
}

function rubber(distance: number) {
  return (28 * distance) / (560 + Math.abs(distance));
}

// Invert the x coordinate of the measured hand-up Bezier once per press.
function handUpPeriod(area: number) {
  if (area <= 3136) return 0.42;
  if (area >= 10000) return 0.45;
  const fraction = (area - 3136) / 6864;
  let t = fraction;
  for (let i = 0; i < 5; i++) {
    const x = t * (1.650795 - t * (0.626988 + 0.023807 * t));
    t -= (x - fraction) / (1.650795 - t * (1.253976 + 0.071421 * t));
  }
  return 0.42 + 0.03 * t * t * (0.563493 + 0.436507 * t);
}

// A drag along either axis compresses its perpendicular by the reciprocal.
function stretchRatio(dx: number, dy: number, limit: number) {
  const a = Math.abs(dx);
  const b = Math.abs(dy);
  const contribution = (d: number) =>
    d * Math.log1p((limit * d) / (150 / 0.55 + d));
  return a === b ? 1 : Math.exp((contribution(a) - contribution(b)) / (a + b));
}

// Closed-form damped oscillator. Switching targets never restarts the trajectory.
class Spring {
  velocity = 0;
  target: number;
  value: number;

  constructor(
    initial: number,
    readonly precision = 0.0005,
  ) {
    this.value = this.target = initial;
  }

  reset(value: number) {
    this.value = this.target = value;
    this.velocity = 0;
  }

  step(seconds: number, period: number, damping: number) {
    const x = this.value - this.target;
    const v = this.velocity;
    if (!x && !v) return;
    const omega = (2 * Math.PI) / period;
    const decay = omega * damping;
    const frequency = omega * Math.sqrt(1 - damping ** 2);
    const envelope = Math.exp(-decay * seconds);
    const c = envelope * Math.cos(frequency * seconds);
    // At critical damping sin(wt)/w tends to t.
    const s =
      envelope *
      (frequency ? Math.sin(frequency * seconds) / frequency : seconds);
    this.value = this.target + c * x + s * (v + decay * x);
    this.velocity = c * v - s * (decay * v + omega ** 2 * x);
    if (
      Math.abs(this.value - this.target) < this.precision &&
      Math.abs(this.velocity) < this.precision * 62.5
    ) {
      this.value = this.target;
      this.velocity = 0;
    }
  }
}

/** Attach only to the stable hit target, never the moving surface. */
export function bindButtonMotion(button: HTMLElement) {
  const view = button.ownerDocument.defaultView;
  if (!view?.requestAnimationFrame) return;
  const reduced = view.matchMedia?.("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  const scale = new Spring(1);
  const x = new Spring(0, 0.025);
  const y = new Spring(0, 0.025);
  const sx = new Spring(1);
  const sy = new Spring(1);
  const glow = new Spring(0, 0.002);
  const spotX = new Spring(0, 0.1);
  const spotY = new Spring(0, 0.1);
  const drag = [x, y, sx, sy];
  const springs = [scale, ...drag, glow, spotX, spotY];
  const style = button.style;
  let input: number | string | undefined;
  let bounds: DOMRect;
  let startX = 0;
  let startY = 0;
  let wide = false;
  let dragging = false;
  let returnPeriod = 0.42;
  let limit = 0.2;
  let tracking: AbortController | undefined;
  let frame: number | undefined;
  let previous = 0;

  function clearSurface() {
    for (const part of ["transform", "at", "radius", "light"]) {
      style.removeProperty(`--celadon-press-${part}`);
    }
  }

  const advance = (now: number) => {
    const dt = Math.max(0, now - previous) / 1000;
    previous = now;
    if (input === undefined) scale.step(dt, 0.5, wide ? 0.5 : 0.4);
    else scale.step(dt, wide ? 0.3 : 0.25, 1);
    for (const axis of drag) {
      if (dragging) axis.step(dt, 0.15, 0.85);
      else axis.step(dt, returnPeriod, 0.35);
    }
    spotX.step(dt, 0.35, 0.85);
    spotY.step(dt, 0.35, 0.85);
    glow.step(dt, input === undefined ? 0.4 : 0.15, 1);
  };

  const animate = (now: number) => {
    advance(now);
    const moving = springs.some(
      (s) => s.value !== s.target || s.velocity !== 0,
    );
    if (!moving && input === undefined) {
      clearSurface();
    } else {
      const scaleX = scale.value * sx.value;
      const scaleY = scale.value * sy.value;
      style.setProperty(
        "--celadon-press-transform",
        `translate(${x.value}px, ${y.value}px) scale(${scaleX}, ${scaleY})`,
      );
      // Undo the surface transform so a stationary finger keeps the light still.
      const px = bounds.width / 2 + (spotX.value - x.value) / scaleX;
      const py = bounds.height / 2 + (spotY.value - y.value) / scaleY;
      style.setProperty("--celadon-press-at", `${px}px ${py}px`);
      const level = Math.min(1, Math.max(0, glow.value));
      const radius =
        input === undefined ? 1100 - 600 * level : 100 + 400 * level;
      const height = Math.min(1, 200 / radius);
      const attenuation = (1 - height) ** 2 * (1 + 2 * height);
      // Project the sphere onto the face, normalized by its fully lit radius.
      const reach = Math.sqrt(
        Math.max(0, radius ** 2 - 200 ** 2) / (500 ** 2 - 200 ** 2),
      );
      style.setProperty(
        "--celadon-press-radius",
        String(Math.max(0.01, reach)),
      );
      style.setProperty(
        "--celadon-press-light",
        String((level * attenuation) / 0.648),
      );
    }
    frame = moving ? view.requestAnimationFrame(animate) : undefined;
  };

  const wake = () => {
    if (frame !== undefined) return;
    previous = view.performance.now();
    frame = view.requestAnimationFrame(animate);
  };

  function release() {
    if (input === undefined) return;
    // Preserve quick taps whose down and up occur within a single display frame.
    if (frame !== undefined && view) advance(view.performance.now());
    tracking?.abort();
    tracking = undefined;
    input = undefined;
    observer.disconnect();
    button.removeAttribute("data-celadon-press");
    scale.target = sx.target = sy.target = 1;
    glow.target = x.target = y.target = 0;
    if (dragging) {
      // Hand-up starts with nearly zero kick, independent of flick speed.
      dragging = false;
      for (const axis of drag) axis.velocity = 0;
    }
    if (reduced?.matches) {
      for (const spring of springs) {
        spring.value = spring.target;
        spring.velocity = 0;
      }
      clearSurface();
      return;
    }
    wake();
  }

  const disabled = () => button.matches(':disabled, [aria-disabled="true"]');
  const observer = new MutationObserver(() => {
    if (disabled()) release();
  });

  function follow(e: PointerEvent) {
    if (input !== e.pointerId) return;
    if (!(e.buttons & 1)) return release();
    if (reduced?.matches) return;
    spotX.target = e.clientX - bounds.left - bounds.width / 2;
    spotY.target = e.clientY - bounds.top - bounds.height / 2;
    wake();
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (!dragging && Math.max(Math.abs(dx), Math.abs(dy)) < 5) return;
    dragging = true;
    x.target = rubber(dx);
    y.target = rubber(dy);
    sx.target = stretchRatio(dx, dy, limit);
    sy.target = 1 / sx.target;
  }

  function press(id: number | string, pointer?: PointerEvent) {
    if (input !== undefined || disabled()) return;
    bounds = button.getBoundingClientRect();
    const { width, height } = bounds;
    if (!width || !height) return;
    input = id;
    observer.observe(button, {
      attributeFilter: ["aria-disabled", "disabled"],
    });
    button.setAttribute("data-celadon-press", "");
    startX = pointer?.clientX ?? bounds.left + width / 2;
    startY = pointer?.clientY ?? bounds.top + height / 2;
    tracking = new AbortController();
    const active = { signal: tracking.signal, passive: true, capture: true };
    view?.addEventListener("blur", release, { ...active, capture: false });
    if (pointer) {
      view?.addEventListener("pointermove", follow, active);
      for (const event of ["pointerup", "pointercancel"] as const) {
        view?.addEventListener(
          event,
          (e) => {
            if (e.pointerId === input) release();
          },
          active,
        );
      }
    }
    if (reduced?.matches) return;
    spotX.reset(startX - bounds.left - width / 2);
    spotY.reset(startY - bounds.top - height / 2);
    glow.target = 1;
    const aspect = Math.max(width / height, height / width);
    wide = aspect > 2;
    returnPeriod = handUpPeriod(width * height);
    const area = width * height * (view?.devicePixelRatio ?? 1) ** 2;
    limit =
      area <= 38416
        ? 0.2
        : Math.max(
            0.03,
            0.2 - 0.17 * (0.35 * Math.log(area / 38416) + 0.015 * (aspect - 1)),
          );
    scale.target = pressedScale(width * height, aspect);
    wake();
  }

  button.addEventListener(
    "pointerdown",
    (e) => {
      if (e.isPrimary && e.button === 0) press(e.pointerId, e);
    },
    options,
  );
  for (const type of ["pointerleave", "lostpointercapture"] as const) {
    button.addEventListener(
      type,
      (e) => {
        if (
          type === "pointerleave" &&
          button.classList.contains("celadon-floating-action-button")
        )
          return;
        if (e.pointerId === input) release();
      },
      options,
    );
  }
  button.addEventListener(
    "keydown",
    (e) => {
      if (!e.repeat && (e.key === " " || e.key === "Enter")) press(e.key);
      if (e.key === "Escape") release();
    },
    options,
  );
  button.addEventListener(
    "keyup",
    (e) => {
      if (input === e.key) release();
    },
    options,
  );
  button.addEventListener("blur", release, options);

  return () => {
    tracking?.abort();
    controller.abort();
    observer.disconnect();
    if (frame !== undefined) view.cancelAnimationFrame(frame);
    button.removeAttribute("data-celadon-press");
    clearSurface();
  };
}
