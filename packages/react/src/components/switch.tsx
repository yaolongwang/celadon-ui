import { Switch as Primitive, SwitchThumb } from "@ui-sdk/react/switch";
import type { ComponentProps } from "react";
import { bindSwitchMotion } from "@internal/shared";

function bindTrack(track: HTMLSpanElement | null) {
  if (track?.parentElement) return bindSwitchMotion(track.parentElement);
}

export type SwitchProps = Omit<
  ComponentProps<typeof Primitive>,
  "children" | "className" | "render"
> & {
  className?: string;
  loading?: boolean;
};

export function Switch({ className, loading, ...props }: SwitchProps) {
  return (
    <Primitive
      {...props}
      readOnly={loading || props.readOnly}
      data-loading={loading ? "" : undefined}
      aria-busy={loading || props["aria-busy"]}
      className={className ? `celadon-switch ${className}` : "celadon-switch"}
    >
      <span ref={bindTrack} className="celadon-switch-track" aria-hidden="true">
        <SwitchThumb className="celadon-switch-thumb" />
      </span>
    </Primitive>
  );
}
