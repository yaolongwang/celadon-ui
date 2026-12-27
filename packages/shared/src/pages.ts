type Trace = {
  id: number;
  x: number;
  y: number;
  edge: number;
  width: number;
  axis?: "back" | "scroll";
};

function canTrack(page: HTMLElement, target: EventTarget | null) {
  if (!(target instanceof Element) || !page.contains(target)) return false;
  for (
    let node: Element | null = target;
    node && node !== page;
    node = node.parentElement
  ) {
    if (
      node.matches(
        'a,button,input,select,textarea,label,summary,video,audio,iframe,[contenteditable],[draggable="true"],[tabindex],[role]:not([role="list"],[role="listitem"],[role="group"])',
      )
    )
      return false;
    const style = getComputedStyle(node);
    if (
      (node.scrollHeight > node.clientHeight &&
        /auto|scroll/.test(style.overflowY)) ||
      (node.scrollWidth > node.clientWidth &&
        /auto|scroll/.test(style.overflowX))
    )
      return false;
  }
  return true;
}

/** Observe gestures without claiming native scrolling, zoom or system navigation. */
export function bindPageStack(
  host: HTMLElement,
  home: HTMLElement,
  detail: HTMLElement,
  onBack: () => void,
) {
  const view = host.ownerDocument.defaultView ?? window;
  const motion = view.matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const options = { passive: true, signal: controller.signal };
  const original = [home.inert, detail.inert];
  let current = home;
  let trace: Trace | undefined;
  let pull = 0;
  let wheelTimer: number | undefined;

  home.inert = false;
  detail.inert = true;
  home.classList.add("celadon-page-home");
  detail.classList.add("celadon-page-detail");

  function release() {
    view.clearTimeout(wheelTimer);
    pull = 0;
    current.removeAttribute("data-page-pull");
    current.style.removeProperty("--celadon-page-pull");
  }

  function cancel() {
    trace = undefined;
    release();
    for (const page of [home, detail]) {
      page.removeAttribute("data-page-drag");
      page.style.removeProperty("--celadon-page-drag");
    }
  }

  function show(page: HTMLElement) {
    if (controller.signal.aborted || current === page) return;
    cancel();
    detail.setAttribute("data-page-ready", "");
    current.inert = true;
    current = page;
    current.inert = false;
    if (page === detail) detail.scrollTop = 0;
  }

  function overscroll(dy: number, wheel?: WheelEvent) {
    if (motion.matches || !dy) return;
    const max = current.scrollHeight - current.clientHeight;
    const top = current.scrollTop;
    if (
      max <= 0 ||
      top < 0 ||
      top > max ||
      (dy > 0 ? top > 0.5 : max - top > 0.5)
    ) {
      if (pull) release();
      return;
    }
    // Only walk the wheel target's ancestors at an actual boundary.
    if (wheel && !canTrack(current, wheel.target)) return;
    pull += dy;
    const offset = (107 * pull) / (320 + Math.abs(pull));
    current.style.setProperty("--celadon-page-pull", `${offset}px`);
    current.setAttribute("data-page-pull", "");
  }

  function start(id: number, point: Touch | PointerEvent) {
    cancel();
    if (!canTrack(current, point.target)) return;
    const { left, width } = host.getBoundingClientRect();
    const x = point.clientX - left;
    const edge = current === home ? 0 : x <= 32 ? 1 : x >= width - 32 ? -1 : 0;
    trace = { id, edge, width, x: point.clientX, y: point.clientY };
  }

  function move(id: number, point: Touch | PointerEvent) {
    if (!trace || trace.id !== id) return;
    const dx = (point.clientX - trace.x) * trace.edge;
    const dy = point.clientY - trace.y;
    if (!trace.axis) {
      const horizontal = Math.abs(point.clientX - trace.x);
      if (Math.max(horizontal, Math.abs(dy)) < 6) return;
      if (horizontal > Math.abs(dy)) {
        if (dx <= 0 || !trace.width) return cancel();
        trace.axis = "back";
      } else trace.axis = "scroll";
    }
    if (trace.axis === "scroll") {
      trace.y = point.clientY;
      overscroll(dy);
    } else if (!motion.matches) {
      const progress = String(Math.min(1, Math.max(0, dx / trace.width)));
      for (const page of [home, detail]) {
        page.style.setProperty("--celadon-page-drag", progress);
        page.setAttribute("data-page-drag", "");
      }
    }
  }

  function end(id: number, point: Touch | PointerEvent) {
    if (!trace || trace.id !== id) return;
    if (trace.axis === "back" && (point.clientX - trace.x) * trace.edge >= 45) {
      show(home);
      onBack();
    } else cancel();
  }

  // Touch events keep reporting boundary pulls after native pans cancel pointer events.
  function trackPointer(e: PointerEvent) {
    return e.pointerType !== "touch" || !("TouchEvent" in view);
  }

  host.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1 || e.defaultPrevented) return cancel();
      start(e.touches[0].identifier, e.touches[0]);
    },
    options,
  );
  host.addEventListener(
    "touchmove",
    (e) => {
      if (e.touches.length !== 1 || e.defaultPrevented) return cancel();
      move(e.touches[0].identifier, e.touches[0]);
    },
    options,
  );
  host.addEventListener(
    "touchend",
    (e) => {
      if (e.touches.length || e.defaultPrevented) return cancel();
      end(e.changedTouches[0].identifier, e.changedTouches[0]);
    },
    options,
  );
  host.addEventListener("touchcancel", cancel, options);
  host.addEventListener(
    "pointerdown",
    (e) => {
      if (trackPointer(e) && e.isPrimary && !e.button && !e.defaultPrevented)
        start(e.pointerId, e);
    },
    options,
  );
  view.addEventListener(
    "pointermove",
    (e) => {
      if (trackPointer(e) && trace?.id === e.pointerId) {
        if (!e.buttons || e.defaultPrevented) return cancel();
        move(e.pointerId, e);
      }
    },
    options,
  );
  view.addEventListener(
    "pointerup",
    (e) => {
      if (trackPointer(e)) end(e.pointerId, e);
    },
    options,
  );
  view.addEventListener(
    "pointercancel",
    (e) => {
      if (trackPointer(e) && trace?.id === e.pointerId) cancel();
    },
    options,
  );
  host.addEventListener(
    "wheel",
    (e) => {
      if (
        trace ||
        motion.matches ||
        e.ctrlKey ||
        e.shiftKey ||
        e.defaultPrevented ||
        Math.abs(e.deltaY) <= Math.abs(e.deltaX)
      )
        return;
      const unit =
        e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? current.clientHeight : 1;
      overscroll(-e.deltaY * unit, e);
      if (pull) {
        view.clearTimeout(wheelTimer);
        wheelTimer = view.setTimeout(release, 90);
      }
    },
    options,
  );
  view.addEventListener("blur", cancel, options);
  motion.addEventListener("change", cancel, options);

  return {
    push: () => show(detail),
    pop: () => show(home),
    destroy() {
      if (controller.signal.aborted) return;
      controller.abort();
      cancel();
      detail.removeAttribute("data-page-ready");
      home.classList.remove("celadon-page-home");
      detail.classList.remove("celadon-page-detail");
      [home.inert, detail.inert] = original;
    },
  };
}
