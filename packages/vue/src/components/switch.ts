import { Switch as Primitive, SwitchThumb } from "@ui-sdk/vue/switch";
import { defineComponent, h, onBeforeUnmount, onMounted, ref } from "vue";
import { bindSwitchMotion } from "@internal/shared";

export const Switch = defineComponent({
  name: "Switch",
  props: {
    // Preserve undefined so an omitted checked prop keeps the SDK uncontrolled.
    checked: { type: Boolean, default: undefined },
    defaultChecked: { type: Boolean, default: undefined },
    disabled: { type: Boolean, default: undefined },
    readOnly: { type: Boolean, default: undefined },
    loading: Boolean,
    name: String,
    value: String,
    form: String,
    required: Boolean,
  },
  emits: {
    "update:checked": (checked: boolean) => typeof checked === "boolean",
  },
  setup(props, { emit }) {
    const track = ref<HTMLSpanElement>();
    let dispose: (() => void) | undefined;
    onMounted(() => {
      if (track.value?.parentElement)
        dispose = bindSwitchMotion(track.value.parentElement);
    });
    onBeforeUnmount(() => dispose?.());
    return () => {
      const { loading, ...rest } = props;
      return h(
        Primitive,
        {
          ...rest,
          readOnly: loading || rest.readOnly,
          "data-loading": loading ? "" : undefined,
          "aria-busy": loading || undefined,
          class: "celadon-switch",
          "onUpdate:checked": (checked: boolean) =>
            emit("update:checked", checked),
        },
        () =>
          h(
            "span",
            {
              ref: track,
              class: "celadon-switch-track",
              "aria-hidden": "true",
            },
            [h(SwitchThumb, { class: "celadon-switch-thumb" })],
          ),
      );
    };
  },
});

export type SwitchProps = InstanceType<typeof Switch>["$props"];
