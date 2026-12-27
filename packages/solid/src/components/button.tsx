import {
  bindButtonMotion,
  buttonDefaults,
  type ButtonVariant,
} from "@internal/shared";
import {
  Button as Primitive,
  type ButtonProps as PrimitiveProps,
} from "@ui-sdk/solid/button";
import { omit, onCleanup } from "solid-js";
import type { JSX } from "@solidjs/web";

export type ButtonProps = Omit<PrimitiveProps, "class"> & {
  variant?: ButtonVariant;
  class?: string;
};

export type IconButtonProps = ButtonProps;
export type FloatingActionButtonProps = Omit<ButtonProps, "variant"> & {
  label?: string;
  expanded?: boolean;
};

export function IconButton(props: IconButtonProps): JSX.Element {
  return (
    <Button
      {...omit(props, "variant", "class")}
      variant={props.variant ?? buttonDefaults.iconVariant}
      class={
        props.class
          ? `celadon-icon-button ${props.class}`
          : "celadon-icon-button"
      }
    />
  );
}

export function FloatingActionButton(
  props: FloatingActionButtonProps,
): JSX.Element {
  return (
    <Button
      aria-label={props.label}
      {...omit(props, "expanded", "label", "class", "children")}
      class={
        props.class
          ? `celadon-floating-action-button ${props.class}`
          : "celadon-floating-action-button"
      }
      data-expanded={
        (props.expanded ?? buttonDefaults.expanded) && props.label
          ? ""
          : undefined
      }
    >
      {(state) => (
        <>
          <span class="celadon-fab-icon" aria-hidden="true">
            {typeof props.children === "function"
              ? props.children(state)
              : props.children}
          </span>
          {props.label && (
            <span class="celadon-fab-label" aria-hidden="true">
              <span>{props.label}</span>
            </span>
          )}
        </>
      )}
    </Button>
  );
}

export function Button(props: ButtonProps): JSX.Element {
  const bind = (button: HTMLButtonElement) => {
    const dispose = bindButtonMotion(button);
    if (dispose) onCleanup(dispose);
  };
  return (
    <Primitive
      {...omit(props, "variant", "class", "type", "ref", "children")}
      ref={[props.ref, bind]}
      type={props.type ?? buttonDefaults.type}
      data-variant={props.variant ?? buttonDefaults.variant}
      class={props.class ? `celadon-button ${props.class}` : "celadon-button"}
    >
      {(state) => (
        <span class="celadon-button-surface">
          <span class="celadon-button-face" aria-hidden="true" />
          {typeof props.children === "function"
            ? props.children(state)
            : props.children}
        </span>
      )}
    </Primitive>
  );
}
