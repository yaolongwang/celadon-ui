/** Keep ordinary taps and keyboard navigation entirely in the SDK. */
export function bindNavigationTrack(surface: HTMLElement | null) {
  const list = surface?.parentElement;
  if (!list || !surface) return;
  const controller = new AbortController();
  const { signal } = controller;
  let pointer: number | undefined;
  let startX = 0;
  let startY = 0;
  let dragging = false;
  let previous: HTMLElement | undefined;

  const measure = () => {
    list.toggleAttribute(
      "data-scrollable",
      list.scrollWidth > list.clientWidth,
    );
  };
  const resize =
    typeof ResizeObserver === "undefined"
      ? undefined
      : new ResizeObserver(measure);
  const observe = () => {
    resize?.disconnect();
    resize?.observe(list);
    for (const tab of list.querySelectorAll(':scope > [role="tab"]'))
      resize?.observe(tab);
    measure();
  };
  const changes = new MutationObserver(observe);
  changes.observe(list, { childList: true });
  observe();

  function reset(event?: PointerEvent) {
    if (event && event.pointerId !== pointer) return;
    pointer = undefined;
    previous = undefined;
    dragging = false;
    list?.removeAttribute("data-pressing");
  }

  list.addEventListener(
    "pointerdown",
    (event) => {
      if (
        !event.isPrimary ||
        event.button !== 0 ||
        event.defaultPrevented ||
        pointer !== undefined
      )
        return;
      const tab =
        event.target instanceof Element &&
        event.target.closest<HTMLElement>('[role="tab"]');
      if (
        !tab ||
        tab.parentElement !== list ||
        tab.matches('[aria-disabled="true"], :disabled')
      )
        return;
      pointer = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      list.setAttribute("data-pressing", "");
      surface.style.setProperty(
        "--celadon-touch-x",
        `${startX - list.getBoundingClientRect().left}px`,
      );
    },
    { signal },
  );

  const view = list.ownerDocument.defaultView;
  view?.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerId !== pointer || list.hasAttribute("data-scrollable"))
        return;
      if (!dragging) {
        const dx = Math.abs(event.clientX - startX);
        const dy = Math.abs(event.clientY - startY);
        if (Math.max(dx, dy) < 5) return;
        if (dy > dx || !event.buttons) return reset(event);
        // Capture on the list, not the initial button, so release cannot reselect it.
        list.setPointerCapture(pointer);
        dragging = true;
      }
      const rect = list.getBoundingClientRect();
      const x = Math.max(rect.left, Math.min(rect.right, event.clientX));
      surface.style.setProperty("--celadon-touch-x", `${x - rect.left}px`);
      if (event.clientY < rect.top || event.clientY > rect.bottom) return;
      for (const tab of list.querySelectorAll<HTMLElement>(
        ':scope > [role="tab"]',
      )) {
        const box = tab.getBoundingClientRect();
        if (x < box.left || x > box.right) continue;
        if (
          tab !== previous &&
          !tab.matches(
            '[aria-selected="true"], [aria-disabled="true"], :disabled',
          )
        )
          tab.click();
        previous = tab;
        break;
      }
    },
    { signal },
  );
  view?.addEventListener("pointerup", reset, { signal, capture: true });
  view?.addEventListener("pointercancel", reset, { signal, capture: true });
  view?.addEventListener("blur", () => reset(), { signal });
  return () => {
    controller.abort();
    resize?.disconnect();
    changes.disconnect();
    reset();
  };
}

/** The toolbar stays sticky; only its visual layers respond to scroll. */
export function bindTitleScroll(glass: HTMLElement | null) {
  const header = glass?.parentElement;
  if (!header) return;
  let parent = header.parentElement;
  while (
    parent &&
    !/^(auto|scroll|hidden|overlay)$/.test(getComputedStyle(parent).overflowY)
  ) {
    parent = parent.parentElement;
  }
  if (parent === header.ownerDocument.scrollingElement) parent = null;
  const source = parent ?? header.ownerDocument;
  const update = () => {
    const offset =
      parent?.scrollTop ?? header.ownerDocument.defaultView?.scrollY ?? 0;
    header.style.setProperty(
      "--celadon-title-scroll",
      String(Math.min(1, Math.max(0, offset / 72))),
    );
  };
  update();
  source.addEventListener("scroll", update, { passive: true });
  return () => source.removeEventListener("scroll", update);
}
