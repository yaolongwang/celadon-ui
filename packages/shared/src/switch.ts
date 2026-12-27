const travel = 20;
const flingSpeed = (1000 / 3.5) * (44 / travel);

/** The SDK owns checkedness, keyboard activation and the form field. */
export function bindSwitchMotion(button: HTMLElement) {
  const view = button.ownerDocument.defaultView;
  if (!view) return;
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const checked = () => button.getAttribute("aria-checked") === "true";
  const locked = () =>
    button.matches(":disabled, [data-disabled], [data-readonly]");
  let pointer: number | undefined;
  let startX = 0,
    startY = 0,
    origin = 0,
    direction = 1;
  let lastX = 0,
    lastTime = 0,
    velocity = 0;
  let dragging = false,
    suppressClick = false;
  let settleTimer: number | undefined;

  function settled() {
    view?.clearTimeout(settleTimer);
    button.removeAttribute("data-attaching");
  }

  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0 || pointer !== undefined) return;
    suppressClick = false;
    if (event.defaultPrevented || locked()) return;
    settled();
    startX = lastX = event.clientX;
    startY = event.clientY;
    lastTime = event.timeStamp;
    velocity = 0;
    origin = Number(checked());
    direction = getComputedStyle(button).direction === "rtl" ? -1 : 1;
    pointer = event.pointerId;
    button.setPointerCapture(pointer);
  }

  function fraction(x: number) {
    return Math.min(
      1,
      Math.max(0, origin + (direction * (x - startX)) / travel),
    );
  }

  function move(event: PointerEvent) {
    if (pointer !== event.pointerId) return;
    if (locked()) return cancel();
    const dx = Math.abs(event.clientX - startX);
    if (!dragging) {
      const dy = Math.abs(event.clientY - startY);
      if (dy >= 5 && dy > dx) return cancel();
      if (dx < 5) return;
      dragging = true;
      button.setAttribute("data-dragging", "");
    }
    const dt = event.timeStamp - lastTime;
    if (dt > 0) {
      velocity = (direction * (event.clientX - lastX) * 1000) / dt;
      lastX = event.clientX;
      lastTime = event.timeStamp;
    }
    button.style.setProperty(
      "--celadon-switch-drag",
      String(fraction(event.clientX)),
    );
  }

  function release() {
    const id = pointer;
    pointer = undefined;
    if (id !== undefined && button.hasPointerCapture(id))
      button.releasePointerCapture(id);
    if (!dragging) return;
    dragging = false;
    button.removeAttribute("data-dragging");
    button.style.removeProperty("--celadon-switch-drag");
    button.setAttribute("data-attaching", "");
    settleTimer = view?.setTimeout(settled, 500);
  }

  function cancel() {
    if (pointer === undefined) return;
    suppressClick = true;
    release();
  }

  function up(event: PointerEvent) {
    if (event.pointerId !== pointer) return;
    if (!dragging) return release();
    const fling =
      event.timeStamp - lastTime < 60 && Math.abs(velocity) >= flingSpeed;
    const next = fling ? velocity > 0 : fraction(event.clientX) > 0.5;
    // Touch UAs can omit click after a drag. Activate once even in that case.
    suppressClick = true;
    release();
    if (!locked() && next !== checked()) button.click();
  }

  button.addEventListener("pointerdown", down, options);
  button.addEventListener("pointermove", move, options);
  button.addEventListener("pointerup", up, options);
  for (const type of ["pointercancel", "lostpointercapture"] as const) {
    button.addEventListener(
      type,
      (event) => {
        if (event.pointerId === pointer) cancel();
      },
      options,
    );
  }
  view.addEventListener("blur", cancel, options);
  button.addEventListener("keydown", settled, options);
  button.addEventListener(
    "click",
    (event) => {
      if (suppressClick && event.detail > 0) {
        suppressClick = false;
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    },
    { ...options, capture: true },
  );
  return () => {
    listeners.abort();
    release();
    settled();
  };
}
