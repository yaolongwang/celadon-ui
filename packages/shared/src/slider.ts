export function sliderSteps({
  showTicks,
  min = 0,
  max = 100,
  step = 1,
}: {
  showTicks?: boolean;
  min?: number;
  max?: number;
  step?: number;
}) {
  if (!showTicks || !(step > 0)) return;
  const steps = (max - min) / step;
  const count = Math.round(steps);
  if (count >= 1 && count <= 100 && Math.abs(count - steps) < 1e-7)
    return count;
}

/** Visual interpolation only: the range input, focus and form value belong to the SDK. */
export function bindSliderMotion(control: HTMLElement) {
  const view = control.ownerDocument.defaultView;
  if (!view?.requestAnimationFrame) return;
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };

  const start = (event: PointerEvent) => {
    if (
      !event.isPrimary ||
      event.button !== 0 ||
      control.matches("[data-disabled], [data-readonly]")
    )
      return;
    const track = control.querySelector<HTMLElement>(
      ".celadon-slider-track[data-ticks]",
    );
    const indicator = control.querySelector<HTMLElement>(
      ".celadon-slider-indicator",
    );
    const count = Number(track?.dataset.ticks);
    if (
      !track ||
      !indicator ||
      !count ||
      view.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const box = track.getBoundingClientRect();
    if (!box.width) return;
    const rtl = getComputedStyle(track).direction === "rtl";
    const position = (x: number) =>
      (rtl ? box.right - x : x - box.left) / box.width;
    const gesture = new AbortController();
    const drag = { signal: gesture.signal, passive: true };
    let previous = Math.min(1, Math.max(0, position(event.clientX)));
    let anchor = previous;
    let target = Math.round(anchor * count) / count;
    let frame = 0;

    const move = (e: PointerEvent) => {
      if (e.pointerId !== event.pointerId) return;
      const finger = Math.min(1, Math.max(0, position(e.clientX)));
      // When crossing a mark, move the origin to that mark rather than accumulating lag.
      const quantize = finger > previous ? Math.floor : Math.ceil;
      const mark = quantize(finger * count) / count;
      if ((previous - mark) * (finger - mark) <= 0 && previous !== mark) {
        target = anchor = mark;
      }
      previous = finger;
      if (frame) return;
      frame = view.requestAnimationFrame(() => {
        frame = 0;
        if (!track.hasAttribute("data-dragging")) return stop();
        const preview = Math.max(
          0,
          Math.min(1, target + (previous - anchor) * 0.615),
        );
        const value =
          parseFloat(
            indicator.style.getPropertyValue("--slider-indicator-size"),
          ) / 100;
        track.style.setProperty(
          "--celadon-slider-shift",
          `${(preview - value) * 100}cqw`,
        );
      });
    };

    const stop = () => {
      gesture.abort();
      view.cancelAnimationFrame(frame);
      track.style.removeProperty("--celadon-slider-shift");
      listeners.signal.removeEventListener("abort", stop);
    };

    listeners.signal.addEventListener("abort", stop);
    view.addEventListener("pointermove", move, drag);
    for (const type of ["pointerup", "pointercancel"] as const) {
      view.addEventListener(
        type,
        (e) => {
          if (e.pointerId === event.pointerId) stop();
        },
        drag,
      );
    }
    view.addEventListener("blur", stop, drag);
    control.addEventListener("keydown", stop, drag);
  };

  control.addEventListener("pointerdown", start, options);
  return () => listeners.abort();
}
