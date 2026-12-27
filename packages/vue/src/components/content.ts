import {
  defineComponent,
  h,
  type HTMLAttributes,
  type LiHTMLAttributes,
  type ProgressHTMLAttributes,
  type SVGAttributes,
} from "vue";

// Vue merges fallthrough attributes (including class and listeners) onto the single root.
function container<Props extends HTMLAttributes = HTMLAttributes>(
  name: string,
  tag: string,
  base: string,
) {
  return defineComponent(
    (_: Props, { slots }) =>
      () =>
        h(tag, { class: base }, slots.default?.()),
    { name },
  );
}

export const Card = container("Card", "div", "celadon-card");
export const ListGroup = container("ListGroup", "ul", "celadon-list-group");
export const ListItem = defineComponent(
  (props: ListItemProps, { slots }) =>
    () =>
      h(
        "li",
        { class: "celadon-list-item", "data-arrow": props.arrow || undefined },
        slots.default?.(),
      ),
  { name: "ListItem", props: { arrow: Boolean } },
);
export const ListItemIcon = container(
  "ListItemIcon",
  "span",
  "celadon-list-item-icon",
);
export const ListItemTrailing = container(
  "ListItemTrailing",
  "span",
  "celadon-list-item-trailing",
);
export const Avatar = container("Avatar", "span", "celadon-avatar");
export const Badge = defineComponent(
  (props: BadgeProps, { slots }) =>
    () =>
      h(
        "span",
        { class: "celadon-badge", "data-dot": props.dot || undefined },
        props.dot ? undefined : slots.default?.(),
      ),
  { name: "Badge", props: { dot: Boolean } },
);
export const Progress = container<ProgressProps>(
  "Progress",
  "progress",
  "celadon-progress",
);

export const Separator = defineComponent({
  name: "Separator",
  setup: () => () => h("hr", { class: "celadon-separator" }),
});

export const ProgressRing = defineComponent({
  name: "ProgressRing",
  props: { value: Number, max: { type: Number, default: 1 } },
  setup(props) {
    return () => {
      const { value, max } = props;
      const limit = Number.isFinite(max) && max > 0 ? max : 1;
      const now =
        value !== undefined && Number.isFinite(value)
          ? Math.min(limit, Math.max(0, value))
          : undefined;
      const circle = { cx: 24, cy: 24, r: 22 };
      return h(
        "svg",
        {
          class: "celadon-progress-ring",
          viewBox: "0 0 48 48",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": limit,
          "aria-valuenow": now,
        },
        [
          h("circle", circle),
          h("circle", {
            ...circle,
            pathLength: 100,
            "stroke-dashoffset":
              now === undefined ? 75 : 100 - (now / limit) * 100,
          }),
        ],
      );
    };
  },
});

export const Spinner = defineComponent({
  name: "Spinner",
  setup(_, { attrs }) {
    return () =>
      h(
        "span",
        {
          class: "celadon-spinner",
          role:
            attrs["aria-label"] || attrs["aria-labelledby"]
              ? "status"
              : undefined,
        },
        [
          h("svg", { "aria-hidden": "true", viewBox: "0 0 24 24" }, [
            h("circle", { cx: 12, cy: 12, r: 10.75, pathLength: 100 }),
          ]),
        ],
      );
  },
});

export const Skeleton = defineComponent({
  name: "Skeleton",
  setup: () => () =>
    h("span", { class: "celadon-skeleton", "aria-hidden": "true" }),
});

export type CardProps = HTMLAttributes;
export type ListGroupProps = HTMLAttributes;
export type ListItemProps = LiHTMLAttributes & { arrow?: boolean };
export type ListItemIconProps = HTMLAttributes;
export type ListItemTrailingProps = HTMLAttributes;
export type AvatarProps = HTMLAttributes;
export type BadgeProps = HTMLAttributes & { dot?: boolean };
export type ProgressProps = ProgressHTMLAttributes;
export type ProgressRingProps = Omit<SVGAttributes, "value" | "max"> & {
  value?: number;
  max?: number;
};
export type SeparatorProps = HTMLAttributes;
export type SpinnerProps = HTMLAttributes;
export type SkeletonProps = HTMLAttributes;
