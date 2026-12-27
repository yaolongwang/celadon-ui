import type { ComponentProps, JSX } from "@solidjs/web";
import { Switch as Primitive, SwitchThumb } from "@ui-sdk/solid/switch";
import { omit, onCleanup } from "solid-js";
import { bindSwitchMotion } from "@internal/shared";

export type SwitchProps = Omit<
  ComponentProps<typeof Primitive>,
  "class" | "children"
> & {
  class?: string;
  loading?: boolean;
};

export function Switch(props: SwitchProps): JSX.Element {
  const bind = (button: HTMLButtonElement) => {
    const dispose = bindSwitchMotion(button);
    if (dispose) onCleanup(dispose);
  };
  return (
    <Primitive
      {...omit(props, "class", "ref", "loading", "readOnly", "aria-busy")}
      readOnly={props.loading || props.readOnly}
      data-loading={props.loading ? "" : undefined}
      aria-busy={props.loading ? "true" : props["aria-busy"]}
      ref={[props.ref, bind]}
      class={props.class ? `celadon-switch ${props.class}` : "celadon-switch"}
    >
      <span class="celadon-switch-track" aria-hidden="true">
        <SwitchThumb class="celadon-switch-thumb" />
      </span>
    </Primitive>
  );
}
