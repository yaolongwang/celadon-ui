import {
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  type PropType,
  type VNodeChild,
} from "vue";
import { Button } from "@ui-sdk/vue/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/vue/menu";
import {
  bindButtonMotion,
  bindToolbarSize,
  splitToolbar,
  type ToolbarItem,
  type ToolbarSize,
} from "@internal/shared";

const Face = defineComponent({
  setup(_, { slots }) {
    const face = ref<HTMLSpanElement>();
    let dispose: (() => void) | undefined;
    onMounted(() => {
      if (face.value?.parentElement)
        dispose = bindButtonMotion(face.value.parentElement);
    });
    onBeforeUnmount(() => dispose?.());
    return () =>
      h("span", { ref: face, class: "celadon-chrome-face" }, slots.default?.());
  },
});

export const TextButton = defineComponent({
  name: "TextButton",
  props: {
    type: {
      type: String as PropType<"button" | "submit" | "reset">,
      default: "button",
    },
    disabled: { type: Boolean, default: undefined },
  },
  setup(props, { slots }) {
    return () =>
      h(Button, { ...props, class: "celadon-text-button" }, () =>
        h(Face, null, slots),
      );
  },
});
export type TextButtonProps = InstanceType<typeof TextButton>["$props"];

export const TopBar = defineComponent({
  name: "TopBar",
  props: {
    title: { type: String, required: true },
    subtitle: String,
    onBack: Function as PropType<() => void>,
  },
  setup(props, { slots }) {
    return () =>
      h("header", { class: "celadon-top-bar" }, [
        props.onBack &&
          h(
            TextButton,
            {
              class: "celadon-top-back",
              "aria-label": "返回",
              onClick: () => props.onBack?.(),
            },
            () =>
              h("svg", { "aria-hidden": "true", viewBox: "0 0 24 24" }, [
                h("path", { d: "M21 12H3m7.5-7.5L3 12l7.5 7.5" }),
              ]),
          ),
        h("div", { class: "celadon-top-heading" }, [
          h("h1", props.title),
          props.subtitle && h("p", props.subtitle),
        ]),
        slots.default?.(),
      ]);
  },
});
export type TopBarProps = InstanceType<typeof TopBar>["$props"];

export const SectionHeader = defineComponent({
  name: "SectionHeader",
  props: { title: { type: String, required: true } },
  setup(props, { slots }) {
    return () =>
      h("div", { class: "celadon-section-header" }, [
        h("h2", props.title),
        slots.default?.(),
      ]);
  },
});
export type SectionHeaderProps = InstanceType<typeof SectionHeader>["$props"];

export type FloatingToolbarItem = ToolbarItem<VNodeChild>;
export const FloatingToolbar = defineComponent({
  name: "FloatingToolbar",
  props: {
    items: {
      type: Array as PropType<readonly FloatingToolbarItem[]>,
      required: true,
    },
    maxVisible: Number,
  },
  emits: { action: (_value: string) => true },
  setup(props, { emit }) {
    const capacity = ref<ToolbarSize>();
    const row = ref<HTMLDivElement>();
    let dispose: (() => void) | undefined;
    onMounted(() => {
      if (row.value)
        dispose = bindToolbarSize(row.value, (n) => {
          capacity.value = n;
        });
    });
    onBeforeUnmount(() => dispose?.());
    const run = (value: string) => emit("action", value);
    return () => {
      const { visible, overflow, compact } = splitToolbar(
        props.items,
        props.maxVisible,
        capacity.value,
      );
      return h(
        "div",
        {
          ref: row,
          role: "group",
          "aria-label": "操作",
          class: "celadon-floating-toolbar",
          hidden: !props.items.length,
        },
        [
          h(
            "div",
            {
              class: "celadon-toolbar-pill celadon-glass",
              "data-compact": compact ? "" : undefined,
            },
            [
              ...visible.map((item) =>
                h(
                  TextButton,
                  {
                    key: item.value,
                    disabled: item.disabled,
                    "aria-label": item.label,
                    onClick: () => run(item.value),
                  },
                  () => [item.icon, h("span", item.label)],
                ),
              ),
              overflow.length > 0 &&
                h(Menu, { presentation: "popover", onAction: run }, () => [
                  h(
                    MenuTrigger,
                    { class: "celadon-toolbar-more", "aria-label": "更多" },
                    () =>
                      h(Face, null, () => [
                        h("span", {
                          "aria-hidden": "true",
                          class: "celadon-toolbar-dots",
                        }),
                        !compact && h("span", "更多"),
                      ]),
                  ),
                  h(
                    MenuContent,
                    {
                      class:
                        "celadon-toolbar-menu celadon-glass celadon-smooth",
                      side: "top",
                      align: "end",
                      sideOffset: 12,
                    },
                    () =>
                      overflow.map((item) =>
                        h(
                          MenuItem,
                          {
                            key: item.value,
                            value: item.value,
                            label: item.label,
                            disabled: item.disabled,
                          },
                          () => [item.icon, item.label],
                        ),
                      ),
                  ),
                ]),
            ],
          ),
        ],
      );
    };
  },
});
export type FloatingToolbarProps = InstanceType<
  typeof FloatingToolbar
>["$props"];
