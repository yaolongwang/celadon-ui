import type { JSX } from "@solidjs/web";
import { omit } from "solid-js";

type Native<Tag extends keyof JSX.IntrinsicElements> = Omit<
  JSX.IntrinsicElements[Tag],
  "class"
> & {
  class?: JSX.ClassValue;
};

export type CardProps = Native<"div">;
export type ListGroupProps = Native<"ul">;
export type ListItemProps = Native<"li"> & { arrow?: boolean };
export type ListItemIconProps = Native<"span">;
export type ListItemTrailingProps = Native<"span">;
export type AvatarProps = Native<"span">;
export type BadgeProps = Native<"span"> & { dot?: boolean };
export type SeparatorProps = Omit<Native<"hr">, "children">;
export type ProgressProps = Native<"progress">;
export type ProgressRingProps = Omit<
  Native<"svg">,
  "children" | "value" | "max"
> & {
  value?: number;
  max?: number;
};
export type SpinnerProps = Omit<Native<"span">, "children">;
export type SkeletonProps = Omit<Native<"span">, "children">;

export function Card(props: CardProps): JSX.Element {
  return (
    <div {...omit(props, "class")} class={["celadon-card", props.class]} />
  );
}

export function ListGroup(props: ListGroupProps): JSX.Element {
  return (
    <ul {...omit(props, "class")} class={["celadon-list-group", props.class]} />
  );
}

export function ListItem(props: ListItemProps): JSX.Element {
  return (
    <li
      {...omit(props, "class", "arrow")}
      data-arrow={props.arrow || undefined}
      class={["celadon-list-item", props.class]}
    />
  );
}

export function ListItemIcon(props: ListItemIconProps): JSX.Element {
  return (
    <span
      {...omit(props, "class")}
      class={["celadon-list-item-icon", props.class]}
    />
  );
}

export function ListItemTrailing(props: ListItemTrailingProps): JSX.Element {
  return (
    <span
      {...omit(props, "class")}
      class={["celadon-list-item-trailing", props.class]}
    />
  );
}

export function Avatar(props: AvatarProps): JSX.Element {
  return (
    <span {...omit(props, "class")} class={["celadon-avatar", props.class]} />
  );
}

export function Badge(props: BadgeProps): JSX.Element {
  return (
    <span
      {...omit(props, "class", "children", "dot")}
      class={["celadon-badge", props.class]}
      data-dot={props.dot || undefined}
    >
      {props.dot ? null : props.children}
    </span>
  );
}

export function Separator(props: SeparatorProps): JSX.Element {
  return (
    <hr {...omit(props, "class")} class={["celadon-separator", props.class]} />
  );
}

export function Progress(props: ProgressProps): JSX.Element {
  return (
    <progress
      {...omit(props, "class")}
      class={["celadon-progress", props.class]}
    />
  );
}

export function ProgressRing(props: ProgressRingProps): JSX.Element {
  const limit = () =>
    props.max !== undefined && Number.isFinite(props.max) && props.max > 0
      ? props.max
      : 1;
  const now = () =>
    props.value !== undefined && Number.isFinite(props.value)
      ? Math.min(limit(), Math.max(0, props.value))
      : undefined;
  const offset = () => {
    const value = now();
    return value === undefined ? 75 : 100 - (value / limit()) * 100;
  };
  return (
    <svg
      {...omit(props, "class", "value", "max")}
      class={["celadon-progress-ring", props.class]}
      viewBox="0 0 48 48"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={limit()}
      aria-valuenow={now()}
    >
      <circle cx="24" cy="24" r="22" />
      <circle
        cx="24"
        cy="24"
        r="22"
        pathLength="100"
        stroke-dashoffset={offset()}
      />
    </svg>
  );
}

export function Spinner(props: SpinnerProps): JSX.Element {
  return (
    <span
      role={
        props["aria-label"] || props["aria-labelledby"] ? "status" : undefined
      }
      {...omit(props, "class")}
      class={["celadon-spinner", props.class]}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10.75" pathLength="100" />
      </svg>
    </span>
  );
}

export function Skeleton(props: SkeletonProps): JSX.Element {
  return (
    <span
      aria-hidden="true"
      {...omit(props, "class")}
      class={["celadon-skeleton", props.class]}
    />
  );
}
