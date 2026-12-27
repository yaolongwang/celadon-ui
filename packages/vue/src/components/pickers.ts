import {
  bindNumberPicker,
  messageShortcut,
  pickerView,
  sendMessage,
} from "@internal/shared";
import { Textarea } from "@ui-sdk/vue/textarea";
import { defineComponent, h, onMounted, onBeforeUnmount, ref } from "vue";

export const MessageInput = defineComponent({
  name: "MessageInput",
  inheritAttrs: false,
  props: {
    modelValue: String,
    defaultValue: String,
    disabled: Boolean,
    readonly: Boolean,
    placeholder: { type: String, default: "消息" },
  },
  emits: {
    "update:modelValue": (value: string) => typeof value === "string",
    send: (text: string) => typeof text === "string",
  },
  setup(props, { attrs, emit, slots }) {
    const local = ref(props.defaultValue ?? "");
    function send(text: string) {
      emit("send", text);
    }
    return () => {
      const { class: classes, ...rest } = attrs;
      const canSend =
        !props.disabled &&
        !props.readonly &&
        !!(props.modelValue ?? local.value).trim();
      return h("div", { class: ["celadon-message-input", classes] }, [
        slots.leading?.(),
        h(
          "div",
          {
            class: "celadon-message-compose",
            onKeydown: (event: KeyboardEvent) => messageShortcut(event, send),
          },
          [
            h(Textarea, {
              "aria-label": props.placeholder || "消息",
              ...rest,
              placeholder: props.placeholder,
              disabled: props.disabled,
              readOnly: props.readonly,
              modelValue: props.modelValue,
              defaultValue: props.defaultValue,
              "onUpdate:modelValue": (text: string) => {
                local.value = text;
                emit("update:modelValue", text);
              },
              rows: 1,
              autoResize: true,
            }),
            h("button", {
              type: "button",
              "aria-label": "发送",
              class: "celadon-message-send",
              hidden: !canSend,
              disabled: !canSend,
              onMousedown: (e: MouseEvent) => e.preventDefault(),
              onClick: (e: MouseEvent) =>
                sendMessage(
                  (e.currentTarget as HTMLButtonElement)
                    .previousElementSibling as HTMLTextAreaElement,
                  send,
                ),
            }),
          ],
        ),
      ]);
    };
  },
});

export const NumberPicker = defineComponent({
  name: "NumberPicker",
  props: {
    min: Number,
    max: Number,
    modelValue: Number,
    defaultValue: Number,
    name: String,
    disabled: Boolean,
  },
  emits: { "update:modelValue": (value: number) => typeof value === "number" },
  setup(props, { emit }) {
    const local = ref(props.defaultValue ?? props.min ?? 0);
    const root = ref<HTMLDivElement>();
    let cleanup: (() => void) | undefined;
    onMounted(() => {
      cleanup = bindNumberPicker(root.value!, (next) => {
        if (props.modelValue === undefined) local.value = next;
        emit("update:modelValue", next);
      });
    });
    onBeforeUnmount(() => cleanup?.());
    return () => {
      const view = pickerView(
        props.modelValue ?? local.value,
        props.min,
        props.max,
      );
      const layer = () =>
        h("span", { "aria-hidden": "true" }, [h("span", view.text)]);
      return h(
        "div",
        {
          ref: root,
          class: "celadon-number-picker",
          role: "spinbutton",
          tabindex: props.disabled ? -1 : 0,
          "aria-label": "数字",
          "aria-disabled": props.disabled,
          "aria-valuemin": view.min,
          "aria-valuemax": view.max,
          "aria-valuenow": view.now,
        },
        [
          layer(),
          layer(),
          props.name
            ? h("input", {
                type: "hidden",
                name: props.name,
                value: view.now,
                disabled: props.disabled,
              })
            : null,
        ],
      );
    };
  },
});
