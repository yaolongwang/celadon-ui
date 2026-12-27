// Observe the SDK's pointer capture without moving its hit target or changing its seek values.
export function bindMusicPull(control: HTMLElement, down: PointerEvent) {
  const row = control.parentElement;
  if (
    !row ||
    !down.isPrimary ||
    down.button !== 0 ||
    control.matches("[data-disabled], [data-readonly]")
  )
    return;
  const { clientX, clientY, pointerId } = down;
  const pull = (d: number) => `${(28 * d) / (560 + Math.abs(d))}px`;
  const move = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    const dx = event.clientX - clientX;
    if (Math.abs(dx) < 4 && !row.hasAttribute("data-scrubbing")) return;
    row.setAttribute("data-scrubbing", "");
    row.style.setProperty(
      "--celadon-pull",
      `${pull(dx)} ${pull(event.clientY - clientY)}`,
    );
  };
  const stop = (event: PointerEvent) => {
    if (event.pointerId !== pointerId) return;
    control.removeEventListener("pointermove", move);
    control.removeEventListener("lostpointercapture", stop);
    row.removeAttribute("data-scrubbing");
    row.style.removeProperty("--celadon-pull");
  };
  control.addEventListener("pointermove", move);
  control.addEventListener("lostpointercapture", stop);
}
