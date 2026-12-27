export function sendMessage(
  field: HTMLTextAreaElement,
  send?: (text: string) => void,
) {
  if (field.disabled || field.readOnly || !field.value.trim()) return;
  field.focus({ preventScroll: true });
  send?.(field.value);
}

export function messageShortcut(
  event: KeyboardEvent,
  send?: (text: string) => void,
) {
  if (
    event.defaultPrevented ||
    event.isComposing ||
    event.keyCode === 229 ||
    event.key !== "Enter" ||
    event.shiftKey ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    !(event.target instanceof HTMLTextAreaElement)
  )
    return;
  event.preventDefault();
  if (!event.repeat) sendMessage(event.target, send);
}

export function pickerView(value?: number, min = 0, max = 10) {
  min = Number.isSafeInteger(min) ? min : 0;
  max = Number.isSafeInteger(max) ? Math.max(min, max) : Math.max(min, 10);
  const now = Math.max(min, Math.min(max, Math.round(value ?? min) || 0));
  // Two buffer rows let both clipped text passes move without exposing a gap.
  const text = [-2, -1, 0, 1, 2]
    .map((offset) => {
      const row = now + offset;
      return row >= min && row <= max ? row : "";
    })
    .join("\n");
  return { min, max, now, text };
}

export function bindNumberPicker(
  root: HTMLElement,
  change: (value: number) => void,
) {
  const controller = new AbortController();
  const { signal } = controller;
  const row = () => root.getBoundingClientRect().height / 3 || 45;
  const disabled = () => root.getAttribute("aria-disabled") === "true";
  const current = () => Number(root.getAttribute("aria-valuenow"));
  const clamp = (n: number) =>
    Math.max(
      Number(root.getAttribute("aria-valuemin")),
      Math.min(Number(root.getAttribute("aria-valuemax")), n),
    );
  let drag:
    { id: number; y: number; start: number; moved: boolean } | undefined;
  let offset = 0;
  let wheelDelta = 0;
  let lastWheel = -Infinity;
  function translate(px: number, snap = false) {
    offset = px;
    root.toggleAttribute("data-snapping", snap);
    root.style.setProperty("--celadon-picker-offset", `${px}px`);
  }
  function select(next: number) {
    const previous = current();
    const value = clamp(next);
    if (disabled() || previous === value) return;
    change(value);
    if (!drag && Math.abs(value - previous) === 1) {
      translate((value - previous) * row());
      // Commit the new row's starting position before animating to center.
      void root.offsetHeight;
      translate(0, true);
    }
  }
  root.addEventListener(
    "keydown",
    (e) => {
      if (
        disabled() ||
        drag ||
        e.defaultPrevented ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey
      )
        return;
      const n = current();
      const targets: Record<string, number> = {
        ArrowUp: n + 1,
        ArrowRight: n + 1,
        ArrowDown: n - 1,
        ArrowLeft: n - 1,
        PageUp: n + 10,
        PageDown: n - 10,
        Home: -Infinity,
        End: Infinity,
      };
      if (!Object.hasOwn(targets, e.key)) return;
      e.preventDefault();
      select(targets[e.key]!);
    },
    { signal },
  );
  root.addEventListener(
    "wheel",
    (e) => {
      if (
        disabled() ||
        drag ||
        e.defaultPrevented ||
        e.ctrlKey ||
        !e.deltaY ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY)
      )
        return;
      e.preventDefault();
      if (e.timeStamp - lastWheel > 180 || wheelDelta * e.deltaY < 0)
        wheelDelta = 0;
      lastWheel = e.timeStamp;
      wheelDelta += e.deltaMode ? Math.sign(e.deltaY) * row() : e.deltaY;
      if (Math.abs(wheelDelta) >= row() / 2) {
        select(current() + Math.sign(wheelDelta));
        wheelDelta = 0;
      }
    },
    { signal, passive: false },
  );
  root.addEventListener(
    "pointerdown",
    (e) => {
      if (
        disabled() ||
        drag ||
        !e.isPrimary ||
        e.button !== 0 ||
        e.defaultPrevented
      )
        return;
      root.focus({ preventScroll: true });
      root.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, y: e.clientY, start: current(), moved: false };
      translate(0);
    },
    { signal },
  );
  root.addEventListener(
    "pointermove",
    (e) => {
      if (!drag || drag.id !== e.pointerId || disabled()) return;
      const distance = drag.y - e.clientY;
      if (!drag.moved && Math.abs(distance) < 4) return;
      drag.moved = true;
      const height = row();
      const position = clamp(drag.start + distance / height);
      const value = Math.round(position);
      translate((value - position) * height);
      select(value);
    },
    { signal },
  );
  function release(e: PointerEvent) {
    if (!drag || drag.id !== e.pointerId) return;
    const tap = !drag.moved && e.type === "pointerup";
    drag = undefined;
    if (offset) translate(0, true);
    if (tap) {
      const fromCenter =
        e.clientY - root.getBoundingClientRect().top - 1.5 * row();
      if (Math.abs(fromCenter) > row() / 2)
        select(current() + Math.sign(fromCenter));
    }
  }
  root.addEventListener("pointerup", release, { signal });
  root.addEventListener("pointercancel", release, { signal });
  root.addEventListener("lostpointercapture", release, { signal });
  return () => controller.abort();
}
