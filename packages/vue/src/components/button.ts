import { Button as Primitive } from "@ui-sdk/vue/button";
import {
  defineComponent,
  h,
  onMounted,
  onBeforeUnmount,
  ref,
  type PropType,
} from "vue";
import {
  bindButtonMotion,
  buttonDefaults,
  type ButtonVariant,
} from "@internal/shared";

const nativeButtonProps = {
  type: {
    type: String as PropType<"button" | "reset" | "submit">,
    default: buttonDefaults.type,
  },
  disabled: { type: Boolean, default: undefined },
};

export const Button = defineComponent({
  name: "Button",
  props: {
    ...nativeButtonProps,
    variant: {
      type: String as PropType<ButtonVariant>,
      default: buttonDefaults.variant,
    },
  },
  setup(props, { slots }) {
    const surface = ref<HTMLSpanElement>();
    let dispose: (() => void) | undefined;
    onMounted(() => {
      if (surface.value?.parentElement)
        dispose = bindButtonMotion(surface.value.parentElement);
    });
    onBeforeUnmount(() => dispose?.());
    return () =>
      h(
        Primitive,
        {
          class: "celadon-button",
          "data-variant": props.variant,
          type: props.type,
          disabled: props.disabled,
        },
        {
          ...slots,
          default: (state: unknown) =>
            h("span", { ref: surface, class: "celadon-button-surface" }, [
              h("span", {
                class: "celadon-button-face",
                "aria-hidden": "true",
              }),
              slots.default?.(state),
            ]),
        },
      );
  },
});

export type ButtonProps = InstanceType<typeof Button>["$props"];

export const IconButton = defineComponent({
  name: "IconButton",
  props: {
    ...nativeButtonProps,
    variant: {
      type: String as PropType<ButtonVariant>,
      default: buttonDefaults.iconVariant,
    },
  },
  setup(props, { slots }) {
    return () => h(Button, { ...props, class: "celadon-icon-button" }, slots);
  },
});

export const FloatingActionButton = defineComponent({
  name: "FloatingActionButton",
  props: {
    label: String,
    expanded: { type: Boolean, default: buttonDefaults.expanded },
    ...nativeButtonProps,
  },
  setup(props, { slots }) {
    return () =>
      h(
        Button,
        {
          class: "celadon-floating-action-button",
          type: props.type,
          disabled: props.disabled,
          "aria-label": props.label,
          "data-expanded": props.expanded && props.label ? "" : undefined,
        },
        {
          default: (state: unknown) => [
            h(
              "span",
              { class: "celadon-fab-icon", "aria-hidden": "true" },
              slots.default?.(state),
            ),
            props.label &&
              h("span", { class: "celadon-fab-label", "aria-hidden": "true" }, [
                h("span", props.label),
              ]),
          ],
        },
      );
  },
});

export type IconButtonProps = InstanceType<typeof IconButton>["$props"];
export type FloatingActionButtonProps = InstanceType<
  typeof FloatingActionButton
>["$props"];
