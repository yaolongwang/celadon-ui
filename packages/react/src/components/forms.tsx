import { Checkbox as Check, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import {
  Slider as Range,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "@ui-sdk/react/slider";
import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { bindSliderMotion, sliderSteps } from "@internal/shared";

export type InputProps = ComponentProps<"input">;
export type TextareaProps = ComponentProps<"textarea">;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={className ? `celadon-input ${className}` : "celadon-input"}
    />
  );
}

export function Textarea({ className, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      className={
        className ? `celadon-textarea ${className}` : "celadon-textarea"
      }
    />
  );
}

export type CheckboxProps = Omit<
  ComponentProps<typeof Check>,
  | "className"
  | "children"
  | "render"
  | "checked"
  | "defaultChecked"
  | "onCheckedChange"
  | "controller"
  | "parent"
> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  className?: string;
  children?: ReactNode;
};

export function Checkbox({
  className,
  children,
  onCheckedChange,
  ...props
}: CheckboxProps) {
  return (
    <Check
      {...props}
      className={
        className ? `celadon-checkbox ${className}` : "celadon-checkbox"
      }
      onCheckedChange={(next) => onCheckedChange?.(next === true)}
    >
      <span aria-hidden="true" className="celadon-checkbox-box">
        <CheckboxIndicator keepMounted className="celadon-checkbox-mark">
          <svg viewBox="0 0 18 18" width="18" height="18">
            <path d="M3.96 9 7.92 12.6 14.58 5.58" pathLength="1" />
          </svg>
        </CheckboxIndicator>
      </span>
      {children}
    </Check>
  );
}

export type SliderProps = Omit<
  ComponentProps<typeof Range<number>>,
  | "className"
  | "children"
  | "render"
  | "orientation"
  | "minStepsBetweenThumbs"
  | "controller"
  | "thumbAlignment"
> & { className?: string; showTicks?: boolean };

function bindControl(control: HTMLDivElement | null) {
  if (control) return bindSliderMotion(control);
}

export function Slider({
  className,
  showTicks,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: SliderProps) {
  const steps = sliderSteps({
    showTicks,
    min: props.min,
    max: props.max,
    step: props.step,
  });
  return (
    <Range<number>
      {...props}
      className={className ? `celadon-slider ${className}` : "celadon-slider"}
    >
      <SliderControl ref={bindControl} className="celadon-slider-control">
        <SliderTrack
          className="celadon-slider-track"
          data-ticks={steps}
          style={{ "--celadon-steps": steps } as CSSProperties}
        >
          <SliderIndicator className="celadon-slider-indicator" />
          <SliderThumb
            className="celadon-slider-thumb"
            aria-label={label}
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
          />
        </SliderTrack>
      </SliderControl>
    </Range>
  );
}
