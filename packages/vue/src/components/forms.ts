import { Checkbox as Check, CheckboxIndicator } from "@ui-sdk/vue/checkbox";
import {
  Slider as Range,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
} from "@ui-sdk/vue/slider";
import {
  defineComponent,
  h,
  onBeforeUnmount,
  ref,
  vModelText,
  withDirectives,
  type VNode,
} from "vue";
import { bindSliderMotion, sliderSteps } from "@internal/shared";

function textControl(tag: "input" | "textarea") {
  return defineComponent({
    name: tag === "input" ? "Input" : "Textarea",
    props: { modelValue: String, defaultValue: String },
    emits: {
      "update:modelValue": (value: string) => typeof value === "string",
    },
    setup(props, { emit }) {
      const local = ref(props.defaultValue ?? "");
      function update(value: string) {
        if (props.modelValue === undefined) local.value = value;
        emit("update:modelValue", value);
      }
      // Use Vue's native text directive so IME composition isn't interrupted.
      return () =>
        withDirectives(
          h(tag, { class: `celadon-${tag}`, "onUpdate:modelValue": update }),
          [[vModelText, props.modelValue ?? local.value]],
        );
    },
  });
}

export const Input = textControl("input");
export const Textarea = textControl("textarea");
export type InputProps = InstanceType<typeof Input>["$props"];
export type TextareaProps = InstanceType<typeof Textarea>["$props"];

const formProps = {
  disabled: { type: Boolean, default: undefined },
  readOnly: { type: Boolean, default: undefined },
  required: Boolean,
  name: String,
  form: String,
};

export const Checkbox = defineComponent({
  name: "Checkbox",
  props: {
    ...formProps,
    checked: { type: Boolean, default: undefined },
    defaultChecked: { type: Boolean, default: undefined },
    value: String,
  },
  emits: {
    "update:checked": (checked: boolean) => typeof checked === "boolean",
  },
  setup(props, { emit, slots }) {
    return () =>
      h(
        Check,
        {
          ...props,
          class: "celadon-checkbox",
          "onUpdate:checked": (next: boolean | "indeterminate") =>
            emit("update:checked", next === true),
        },
        () => [
          h("span", { class: "celadon-checkbox-box", "aria-hidden": "true" }, [
            h(
              CheckboxIndicator,
              { keepMounted: true, class: "celadon-checkbox-mark" },
              () =>
                h("svg", { viewBox: "0 0 18 18", width: 18, height: 18 }, [
                  h("path", {
                    d: "M3.96 9 7.92 12.6 14.58 5.58",
                    pathLength: 1,
                  }),
                ]),
            ),
          ]),
          slots.default?.(),
        ],
      );
  },
});
export type CheckboxProps = InstanceType<typeof Checkbox>["$props"];

export const Slider = defineComponent({
  name: "Slider",
  props: {
    ...formProps,
    ariaLabel: String,
    ariaLabelledby: String,
    ariaDescribedby: String,
    modelValue: Number,
    defaultValue: Number,
    min: Number,
    max: Number,
    step: Number,
    showTicks: Boolean,
  },
  emits: { "update:modelValue": (value: number) => typeof value === "number" },
  setup(props, { emit }) {
    let dispose: (() => void) | undefined;
    const bind = (node: VNode) => {
      if (node.el instanceof HTMLElement) dispose = bindSliderMotion(node.el);
    };
    onBeforeUnmount(() => dispose?.());
    return () => {
      const { ariaLabel, ariaLabelledby, ariaDescribedby, showTicks, ...rest } =
        props;
      const steps = sliderSteps({
        showTicks,
        min: rest.min,
        max: rest.max,
        step: rest.step,
      });
      return h(
        Range<number>,
        {
          ...rest,
          class: "celadon-slider",
          "onUpdate:modelValue": (value: number) =>
            emit("update:modelValue", value),
        },
        () =>
          h(
            SliderControl,
            { class: "celadon-slider-control", onVnodeMounted: bind },
            () =>
              h(
                SliderTrack,
                {
                  class: "celadon-slider-track",
                  "data-ticks": steps,
                  style: { "--celadon-steps": steps },
                },
                () => [
                  h(SliderIndicator, { class: "celadon-slider-indicator" }),
                  h(SliderThumb, {
                    class: "celadon-slider-thumb",
                    "aria-label": ariaLabel,
                    "aria-labelledby": ariaLabelledby,
                    "aria-describedby": ariaDescribedby,
                  }),
                ],
              ),
          ),
      );
    };
  },
});
export type SliderProps = InstanceType<typeof Slider>["$props"];
