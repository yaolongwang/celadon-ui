import { bindMusicPull } from "@internal/shared";
import { Radio, RadioGroup as Group } from "@ui-sdk/vue/radio";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from "@ui-sdk/vue/slider";
import {
  defineComponent,
  h,
  ref,
  mergeProps,
  withDirectives,
  vModelText,
  type PropType,
} from "vue";

const formProps = {
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  required: Boolean,
  name: String,
  form: String,
};

export const SearchBar = defineComponent({
  name: "SearchBar",
  inheritAttrs: false,
  props: {
    ...formProps,
    modelValue: String,
    defaultValue: String,
    placeholder: { type: String, default: "搜索" },
    onSearch: Function as PropType<(query: string) => void>,
  },
  emits: {
    "update:modelValue": (value: string) => typeof value === "string",
    cancel: () => true,
  },
  setup(props, { attrs, emit }) {
    const input = ref<HTMLInputElement>();
    const local = ref(props.defaultValue ?? "");
    function update(next: string) {
      if (props.modelValue === undefined) local.value = next;
      emit("update:modelValue", next);
    }
    function reset(cancel: boolean) {
      const field = input.value;
      if (!field || field.disabled || field.readOnly) return;
      if (field.value) {
        field.value = "";
        field.dispatchEvent(new Event("input", { bubbles: true }));
      }
      if (cancel) {
        field.blur();
        emit("cancel");
      } else field.focus();
    }
    function keydown(event: KeyboardEvent) {
      const field = input.value;
      if (
        !field ||
        event.defaultPrevented ||
        event.isComposing ||
        event.keyCode === 229
      )
        return;
      if (event.key === "Escape" && !field.readOnly) {
        event.preventDefault();
        reset(true);
      }
      if (event.key === "Enter") {
        if (props.onSearch) event.preventDefault();
        props.onSearch?.(field.value);
        field.blur();
      }
    }
    return () => {
      const { class: classes, style, ...rest } = attrs;
      const { placeholder, modelValue, defaultValue, onSearch, ...form } =
        props;
      const disabled = props.disabled || props.readOnly;
      const button = {
        type: "button",
        disabled,
        onMousedown: (e: MouseEvent) => e.preventDefault(),
      };
      return h("div", { class: ["celadon-search-bar", classes], style }, [
        h("div", { class: "celadon-search-field" }, [
          withDirectives(
            h(
              "input",
              mergeProps(
                {
                  enterkeyhint: "search",
                  "aria-label": placeholder || "搜索",
                  ...form,
                },
                rest,
                {
                  type: "search",
                  placeholder: placeholder || " ",
                  ref: input,
                  onKeydown: keydown,
                  "onUpdate:modelValue": update,
                },
              ),
            ),
            [[vModelText, modelValue ?? local.value]],
          ),
          h("button", {
            ...button,
            class: "celadon-search-clear",
            "aria-label": "清除",
            onClick: () => reset(false),
          }),
        ]),
        h(
          "button",
          {
            ...button,
            class: "celadon-search-cancel",
            onClick: (e: MouseEvent) => {
              (e.currentTarget as HTMLButtonElement).blur();
              reset(true);
            },
          },
          "取消",
        ),
      ]);
    };
  },
});
export type SearchBarProps = InstanceType<typeof SearchBar>["$props"];

export const RadioGroup = defineComponent({
  name: "RadioGroup",
  props: {
    ...formProps,
    modelValue: String,
    defaultValue: String,
    loop: { type: Boolean, default: undefined },
  },
  emits: { "update:modelValue": (value: string) => typeof value === "string" },
  setup(props, { emit, slots }) {
    return () =>
      h(
        Group<string>,
        {
          ...props,
          class: "celadon-radio-group",
          "onUpdate:modelValue": (value: string | null) => {
            if (value !== null) emit("update:modelValue", value);
          },
        },
        slots,
      );
  },
});
export type RadioGroupProps = InstanceType<typeof RadioGroup>["$props"];

export const RadioGroupItem = defineComponent({
  name: "RadioGroupItem",
  props: {
    value: { type: String, required: true },
    disabled: formProps.disabled,
  },
  setup(props, { slots }) {
    return () =>
      h(Radio, { ...props, class: "celadon-radio-group-item" }, () => [
        h("span", { "aria-hidden": "true", class: "celadon-radio-mark" }),
        slots.default?.(),
      ]);
  },
});
export type RadioGroupItemProps = InstanceType<typeof RadioGroupItem>["$props"];

export const MusicProgress = defineComponent({
  name: "MusicProgress",
  props: {
    ...formProps,
    modelValue: Number,
    defaultValue: Number,
    min: Number,
    max: Number,
    step: Number,
    playing: { type: Boolean, default: true },
    elapsed: String,
    remaining: String,
    ariaLabel: String,
    ariaLabelledby: String,
    ariaDescribedby: String,
  },
  emits: { "update:modelValue": (value: number) => typeof value === "number" },
  setup(props, { emit }) {
    const time = (text?: string) =>
      text != null ? h("span", { class: "celadon-music-time" }, text) : null;
    return () => {
      const {
        playing,
        elapsed,
        remaining,
        ariaLabel,
        ariaLabelledby,
        ariaDescribedby,
        ...rest
      } = props;
      return h(
        Slider<number>,
        {
          ...rest,
          class: "celadon-music-progress",
          "data-playing": playing ? "" : undefined,
          "onUpdate:modelValue": (value: number) =>
            emit("update:modelValue", value),
        },
        () => [
          time(elapsed),
          h(
            SliderControl,
            {
              class: "celadon-music-control",
              onPointerdown: (e: PointerEvent) =>
                bindMusicPull(e.currentTarget as HTMLElement, e),
            },
            () =>
              h(SliderTrack, { class: "celadon-music-track" }, () => [
                h(SliderIndicator, { class: "celadon-music-fill" }, () =>
                  h("span", { class: "celadon-music-light" }),
                ),
                h(SliderThumb, {
                  class: "celadon-music-thumb",
                  "aria-label": ariaLabel,
                  "aria-labelledby": ariaLabelledby,
                  "aria-describedby": ariaDescribedby,
                }),
              ]),
          ),
          time(remaining),
        ],
      );
    };
  },
});
export type MusicProgressProps = InstanceType<typeof MusicProgress>["$props"];
