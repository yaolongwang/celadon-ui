import { bindMusicPull } from "@internal/shared";
import { Radio, RadioGroup as Group } from "@ui-sdk/react/radio";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/react/slider";
import { useRef, type ComponentProps, type ReactNode } from "react";

export type SearchBarProps = Omit<
  ComponentProps<"input">,
  | "type"
  | "children"
  | "value"
  | "defaultValue"
  | "onSearch"
  | "onCancel"
  | "ref"
> & {
  value?: string;
  defaultValue?: string;
  onSearch?: (query: string) => void;
  onCancel?: () => void;
};

export function SearchBar({
  className,
  placeholder = "搜索",
  onSearch,
  onCancel,
  onKeyDown,
  ...props
}: SearchBarProps) {
  const field = useRef<HTMLInputElement>(null);
  function reset(cancel: boolean) {
    const input = field.current;
    if (!input || input.disabled || input.readOnly) return;
    if (input.value) {
      // Let React observe the edit through its normal input/change path.
      Object.getOwnPropertyDescriptor(
        HTMLInputElement.prototype,
        "value",
      )?.set?.call(input, "");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (cancel) {
      input.blur();
      onCancel?.();
    } else input.focus();
  }
  return (
    <div
      className={
        className ? `celadon-search-bar ${className}` : "celadon-search-bar"
      }
    >
      <div className="celadon-search-field">
        <input
          enterKeyHint="search"
          aria-label={placeholder || "搜索"}
          {...props}
          type="search"
          placeholder={placeholder || " "}
          ref={field}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            if (
              event.defaultPrevented ||
              event.nativeEvent.isComposing ||
              event.keyCode === 229
            )
              return;
            if (event.key === "Escape" && !props.readOnly) {
              event.preventDefault();
              reset(true);
            }
            if (event.key === "Enter") {
              if (onSearch) event.preventDefault();
              onSearch?.(event.currentTarget.value);
              event.currentTarget.blur();
            }
          }}
        />
        <button
          type="button"
          className="celadon-search-clear"
          disabled={props.disabled || props.readOnly}
          aria-label="清除"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => reset(false)}
        />
      </div>
      <button
        type="button"
        className="celadon-search-cancel"
        disabled={props.disabled || props.readOnly}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          e.currentTarget.blur();
          reset(true);
        }}
      >
        取消
      </button>
    </div>
  );
}

export type RadioGroupProps = Omit<
  ComponentProps<typeof Group<string>>,
  "className" | "render" | "controller"
> & { className?: string };
export type RadioGroupItemProps = Omit<
  ComponentProps<typeof Radio>,
  "className" | "render" | "children"
> & { className?: string; children?: ReactNode };

export function RadioGroup({ className, ...props }: RadioGroupProps) {
  return (
    <Group
      {...props}
      className={
        className ? `celadon-radio-group ${className}` : "celadon-radio-group"
      }
    />
  );
}
export function RadioGroupItem({
  className,
  children,
  ...props
}: RadioGroupItemProps) {
  return (
    <Radio
      {...props}
      className={
        className
          ? `celadon-radio-group-item ${className}`
          : "celadon-radio-group-item"
      }
    >
      <span aria-hidden="true" className="celadon-radio-mark" />
      {children}
    </Radio>
  );
}

export type MusicProgressProps = Omit<
  ComponentProps<typeof Slider<number>>,
  | "className"
  | "children"
  | "render"
  | "orientation"
  | "minStepsBetweenThumbs"
  | "controller"
  | "thumbAlignment"
> & {
  className?: string;
  playing?: boolean;
  elapsed?: string;
  remaining?: string;
};

export function MusicProgress({
  className,
  playing = true,
  elapsed,
  remaining,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: MusicProgressProps) {
  return (
    <Slider<number>
      {...props}
      className={
        className
          ? `celadon-music-progress ${className}`
          : "celadon-music-progress"
      }
      data-playing={playing ? "" : undefined}
    >
      {elapsed != null && <span className="celadon-music-time">{elapsed}</span>}
      <SliderControl
        className="celadon-music-control"
        onPointerDown={(e) => bindMusicPull(e.currentTarget, e.nativeEvent)}
      >
        <SliderTrack className="celadon-music-track">
          <SliderIndicator className="celadon-music-fill">
            <span className="celadon-music-light" />
          </SliderIndicator>
          <SliderThumb
            className="celadon-music-thumb"
            aria-label={label}
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
          />
        </SliderTrack>
      </SliderControl>
      {remaining != null && (
        <span className="celadon-music-time">{remaining}</span>
      )}
    </Slider>
  );
}
