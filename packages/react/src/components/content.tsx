import type { ComponentPropsWithRef } from "react";

export type CardProps = ComponentPropsWithRef<"div">;
export type ListGroupProps = ComponentPropsWithRef<"ul">;
export type ListItemProps = ComponentPropsWithRef<"li"> & { arrow?: boolean };
export type ListItemIconProps = ComponentPropsWithRef<"span">;
export type ListItemTrailingProps = ComponentPropsWithRef<"span">;
export type AvatarProps = ComponentPropsWithRef<"span">;
export type BadgeProps = ComponentPropsWithRef<"span"> & { dot?: boolean };
export type SeparatorProps = Omit<ComponentPropsWithRef<"hr">, "children">;
export type ProgressProps = ComponentPropsWithRef<"progress">;
export type ProgressRingProps = Omit<
  ComponentPropsWithRef<"svg">,
  "children" | "value" | "max"
> & {
  value?: number;
  max?: number;
};
export type SpinnerProps = Omit<ComponentPropsWithRef<"span">, "children">;
export type SkeletonProps = Omit<ComponentPropsWithRef<"span">, "children">;

function classes(base: string, extra?: string) {
  return extra ? `${base} ${extra}` : base;
}

export function Card({ className, ...props }: CardProps) {
  return <div className={classes("celadon-card", className)} {...props} />;
}

export function ListGroup({ className, ...props }: ListGroupProps) {
  return <ul className={classes("celadon-list-group", className)} {...props} />;
}

export function ListItem({ className, arrow, ...props }: ListItemProps) {
  return (
    <li
      className={classes("celadon-list-item", className)}
      data-arrow={arrow || undefined}
      {...props}
    />
  );
}

export function ListItemIcon({ className, ...props }: ListItemIconProps) {
  return (
    <span className={classes("celadon-list-item-icon", className)} {...props} />
  );
}

export function ListItemTrailing({
  className,
  ...props
}: ListItemTrailingProps) {
  return (
    <span
      className={classes("celadon-list-item-trailing", className)}
      {...props}
    />
  );
}

export function Avatar({ className, ...props }: AvatarProps) {
  return <span className={classes("celadon-avatar", className)} {...props} />;
}

export function Badge({ className, dot, children, ...props }: BadgeProps) {
  return (
    <span
      className={classes("celadon-badge", className)}
      data-dot={dot || undefined}
      {...props}
    >
      {dot ? null : children}
    </span>
  );
}

export function Separator({ className, ...props }: SeparatorProps) {
  return <hr className={classes("celadon-separator", className)} {...props} />;
}

export function Progress({ className, ...props }: ProgressProps) {
  return (
    <progress className={classes("celadon-progress", className)} {...props} />
  );
}

export function ProgressRing({
  className,
  value,
  max = 1,
  ...props
}: ProgressRingProps) {
  const limit = Number.isFinite(max) && max > 0 ? max : 1;
  const now =
    value !== undefined && Number.isFinite(value)
      ? Math.min(limit, Math.max(0, value))
      : undefined;
  return (
    <svg
      {...props}
      className={classes("celadon-progress-ring", className)}
      viewBox="0 0 48 48"
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={limit}
      aria-valuenow={now}
    >
      <circle cx="24" cy="24" r="22" />
      <circle
        cx="24"
        cy="24"
        r="22"
        pathLength="100"
        strokeDashoffset={now === undefined ? 75 : 100 - (now / limit) * 100}
      />
    </svg>
  );
}

export function Spinner({ className, ...props }: SpinnerProps) {
  const named = props["aria-label"] || props["aria-labelledby"];
  return (
    <span
      className={classes("celadon-spinner", className)}
      role={named ? "status" : undefined}
      {...props}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10.75" pathLength="100" />
      </svg>
    </span>
  );
}

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <span
      className={classes("celadon-skeleton", className)}
      aria-hidden="true"
      {...props}
    />
  );
}
