import type { ComponentProps, JSX } from "@solidjs/web";
import { Checkbox as Check, CheckboxIndicator } from "@ui-sdk/solid/checkbox";
import {
  Slider as Range,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "@ui-sdk/solid/slider";
import { omit, onCleanup } from "solid-js";
import { bindSliderMotion, sliderSteps } from "@internal/shared";

export type InputProps = ComponentProps<"input">;
export type TextareaProps = ComponentProps<"textarea">;

export function Input(props: InputProps): JSX.Element {
  return (
    <input {...omit(props, "class")} class={["celadon-input", props.class]} />
  );
}

export function Textarea(props: TextareaProps): JSX.Element {
  return (
    <textarea
      {...omit(props, "class")}
      class={["celadon-textarea", props.class]}
    />
  );
}

export type CheckboxProps = Omit<
  ComponentProps<typeof Check>,
  | "class"
  | "children"
  | "checked"
  | "defaultChecked"
  | "onCheckedChange"
  | "controller"
  | "parent"
> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  class?: string;
  children?: JSX.Element;
};

export function Checkbox(props: CheckboxProps): JSX.Element {
  return (
    <Check
      {...omit(props, "class", "children", "onCheckedChange")}
      class={
        props.class ? `celadon-checkbox ${props.class}` : "celadon-checkbox"
      }
      onCheckedChange={(next) => props.onCheckedChange?.(next === true)}
    >
      <span aria-hidden="true" class="celadon-checkbox-box">
        <CheckboxIndicator keepMounted class="celadon-checkbox-mark">
          <svg viewBox="0 0 18 18" width="18" height="18">
            <path d="M3.96 9 7.92 12.6 14.58 5.58" pathLength="1" />
          </svg>
        </CheckboxIndicator>
      </span>
      {props.children}
    </Check>
  );
}

export type SliderProps = Omit<
  ComponentProps<typeof Range<number>>,
  | "class"
  | "children"
  | "orientation"
  | "minStepsBetweenThumbs"
  | "controller"
  | "thumbAlignment"
> & { class?: string; showTicks?: boolean };

export function Slider(props: SliderProps): JSX.Element {
  const bind = (control: HTMLDivElement) => {
    const dispose = bindSliderMotion(control);
    if (dispose) onCleanup(dispose);
  };
  return (
    <Range<number>
      {...omit(
        props,
        "class",
        "aria-label",
        "aria-labelledby",
        "aria-describedby",
        "showTicks",
      )}
      class={props.class ? `celadon-slider ${props.class}` : "celadon-slider"}
    >
      <SliderControl class="celadon-slider-control" ref={bind}>
        <SliderTrack
          class="celadon-slider-track"
          data-ticks={sliderSteps(props)}
          style={{ "--celadon-steps": sliderSteps(props) }}
        >
          <SliderIndicator class="celadon-slider-indicator" />
          <SliderThumb
            class="celadon-slider-thumb"
            aria-label={props["aria-label"]}
            aria-labelledby={props["aria-labelledby"]}
            aria-describedby={props["aria-describedby"]}
          />
        </SliderTrack>
      </SliderControl>
    </Range>
  );
}
