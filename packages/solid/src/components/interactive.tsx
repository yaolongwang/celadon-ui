import { bindMusicPull } from "@internal/shared";
import { Radio, RadioGroup as Group } from "@ui-sdk/solid/radio";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/solid/slider";
import type { ComponentProps, JSX } from "@solidjs/web";
import { omit } from "solid-js";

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

export function SearchBar(props: SearchBarProps): JSX.Element {
  let input: HTMLInputElement;
  function reset(cancel: boolean) {
    if (input.disabled || input.readOnly) return;
    if (input.value) {
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (cancel) {
      input.blur();
      props.onCancel?.();
    } else input.focus();
  }
  return (
    <div class={["celadon-search-bar", props.class]}>
      <div
        class="celadon-search-field"
        onKeyDown={(event) => {
          if (
            event.target !== input ||
            event.defaultPrevented ||
            event.isComposing ||
            event.keyCode === 229
          )
            return;
          if (event.key === "Escape" && !input.readOnly) {
            event.preventDefault();
            reset(true);
          }
          if (event.key === "Enter") {
            if (props.onSearch) event.preventDefault();
            props.onSearch?.(input.value);
            input.blur();
          }
        }}
      >
        <input
          enterkeyhint="search"
          aria-label={props.placeholder || "搜索"}
          {...omit(props, "class", "placeholder", "onSearch", "onCancel")}
          type="search"
          placeholder={(props.placeholder ?? "搜索") || " "}
          ref={(el) => {
            input = el;
          }}
        />
        <button
          type="button"
          class="celadon-search-clear"
          disabled={props.disabled || props.readonly}
          aria-label="清除"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => reset(false)}
        />
      </div>
      <button
        type="button"
        class="celadon-search-cancel"
        disabled={props.disabled || props.readonly}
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
  "class" | "controller"
> & { class?: string };
export type RadioGroupItemProps = Omit<
  ComponentProps<typeof Radio>,
  "class" | "children"
> & { class?: string; children?: JSX.Element };

export function RadioGroup(props: RadioGroupProps): JSX.Element {
  return (
    <Group
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-radio-group ${props.class}`
          : "celadon-radio-group"
      }
    />
  );
}
export function RadioGroupItem(props: RadioGroupItemProps): JSX.Element {
  return (
    <Radio
      {...omit(props, "class", "children")}
      class={
        props.class
          ? `celadon-radio-group-item ${props.class}`
          : "celadon-radio-group-item"
      }
    >
      <span aria-hidden="true" class="celadon-radio-mark" />
      {props.children}
    </Radio>
  );
}

export type MusicProgressProps = Omit<
  ComponentProps<typeof Slider<number>>,
  | "class"
  | "children"
  | "orientation"
  | "minStepsBetweenThumbs"
  | "controller"
  | "thumbAlignment"
> & { class?: string; playing?: boolean; elapsed?: string; remaining?: string };

export function MusicProgress(props: MusicProgressProps): JSX.Element {
  return (
    <Slider<number>
      {...omit(
        props,
        "class",
        "playing",
        "elapsed",
        "remaining",
        "aria-label",
        "aria-labelledby",
        "aria-describedby",
      )}
      class={
        props.class
          ? `celadon-music-progress ${props.class}`
          : "celadon-music-progress"
      }
      data-playing={props.playing !== false ? "" : undefined}
    >
      {props.elapsed != null && (
        <span class="celadon-music-time">{props.elapsed}</span>
      )}
      <SliderControl
        class="celadon-music-control"
        onPointerDown={(e) => bindMusicPull(e.currentTarget, e)}
      >
        <SliderTrack class="celadon-music-track">
          <SliderIndicator class="celadon-music-fill">
            <span class="celadon-music-light" />
          </SliderIndicator>
          <SliderThumb
            class="celadon-music-thumb"
            aria-label={props["aria-label"]}
            aria-labelledby={props["aria-labelledby"]}
            aria-describedby={props["aria-describedby"]}
          />
        </SliderTrack>
      </SliderControl>
      {props.remaining != null && (
        <span class="celadon-music-time">{props.remaining}</span>
      )}
    </Slider>
  );
}
