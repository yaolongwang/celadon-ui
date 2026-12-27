export type ToolbarItem<Icon> = {
  value: string;
  label: string;
  icon?: Icon;
  priority?: number;
  disabled?: boolean;
};

export type ToolbarSize = number;

// Measure the containing row, never the shrink-to-fit pill. Publish only slot changes.
export function bindToolbarSize(
  row: HTMLElement,
  update: (slots: ToolbarSize) => void,
) {
  let last = 0;
  const measure = (width: number) => {
    if (!width) return;
    // Two 16px outer margins and two 8px insets around 72px slots.
    const slots = Math.max(1, Math.floor((width - 48) / 72));
    if (slots === last) return;
    last = slots;
    update(slots);
  };
  measure(row.clientWidth);
  if (typeof ResizeObserver === "undefined") return;
  const observer = new ResizeObserver(([entry]) =>
    measure(entry.contentRect.width),
  );
  observer.observe(row);
  return () => observer.disconnect();
}

export function splitToolbar<T extends ToolbarItem<unknown>>(
  items: readonly T[],
  maxVisible = 6,
  slots: ToolbarSize = Infinity,
) {
  const limit = Math.max(1, Math.min(Math.floor(maxVisible) || 1, slots));
  const compact = !items.some((item) => item.icon != null);
  if (items.length <= limit)
    return { compact, visible: items, overflow: [] as T[] };
  // Stable sort selects winners, not their presentation order. Reserve the last slot for More.
  const ranked = [...items].sort(
    (a, b) => (b.priority ?? 0) - (a.priority ?? 0),
  );
  const selected = new Set(
    ranked.slice(0, limit - 1).map((item) => item.value),
  );
  return {
    compact,
    visible: items.filter((item) => selected.has(item.value)),
    overflow: items.filter((item) => !selected.has(item.value)),
  };
}
