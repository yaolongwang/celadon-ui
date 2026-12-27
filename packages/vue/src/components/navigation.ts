import { bindNavigationTrack, bindTitleScroll } from "@internal/shared";
import * as A from "@ui-sdk/vue/accordion";
import * as T from "@ui-sdk/vue/tabs";
import {
  defineComponent,
  h,
  mergeProps,
  onMounted,
  onBeforeUnmount,
  ref,
  type PropType,
} from "vue";

function useSurface(bind: typeof bindNavigationTrack, name: string) {
  const surface = ref<HTMLSpanElement | null>(null);
  let dispose: (() => void) | undefined;
  onMounted(() => {
    dispose = bind(surface.value);
  });
  onBeforeUnmount(() => dispose?.());
  return () => h("span", { ref: surface, class: name, "aria-hidden": "true" });
}

const optionalBoolean = { type: Boolean, default: undefined };
const itemValue = { type: String, required: true } as const;
const tabValue = String as PropType<string | null>;
const expandedValues = Array as PropType<string[]>;

export const Tabs = defineComponent({
  name: "Tabs",
  props: {
    value: tabValue,
    defaultValue: tabValue,
    activation: String as PropType<"automatic" | "manual">,
    loop: optionalBoolean,
  },
  emits: {
    "update:value": (value: string | null) =>
      value === null || typeof value === "string",
  },
  setup(props, { slots, emit }) {
    return () =>
      h(
        T.Tabs,
        {
          ...props,
          class: "celadon-tabs",
          "onUpdate:value": (value: string | null) =>
            emit("update:value", value),
        },
        slots,
      );
  },
});

export const TabsList = defineComponent({
  name: "TabsList",
  setup(_, { slots }) {
    const glow = useSurface(bindNavigationTrack, "celadon-navigation-glow");
    return () =>
      h(T.TabsList, { class: "celadon-tabs-list" }, () => [
        slots.default?.(),
        glow(),
        h(T.TabsIndicator, { class: "celadon-tabs-indicator" }),
      ]);
  },
});

export const TabsTrigger = defineComponent({
  name: "TabsTrigger",
  props: { value: itemValue, disabled: optionalBoolean },
  setup(props, { slots }) {
    return () =>
      h(T.TabsTab, { ...props, class: "celadon-tabs-trigger" }, slots);
  },
});

export const TabsContent = defineComponent({
  name: "TabsContent",
  props: { value: itemValue, keepMounted: optionalBoolean },
  setup(props, { slots }) {
    return () =>
      h(T.TabsPanel, { ...props, class: "celadon-tabs-content" }, slots);
  },
});

export const BottomNavigation = defineComponent({
  name: "BottomNavigation",
  setup(_, { slots }) {
    const glow = useSurface(bindNavigationTrack, "celadon-navigation-glow");
    return () =>
      h(
        T.TabsList,
        { class: "celadon-bottom-navigation celadon-glass" },
        () => [slots.default?.(), glow()],
      );
  },
});

export const BottomNavigationItem = defineComponent({
  name: "BottomNavigationItem",
  props: { value: itemValue, disabled: optionalBoolean },
  setup(props, { slots }) {
    return () =>
      h(
        T.TabsTab,
        { ...props, class: "celadon-bottom-navigation-item" },
        slots,
      );
  },
});

export const LargeTitle = defineComponent({
  name: "LargeTitle",
  props: { title: { type: String, required: true }, scrollProgress: Number },
  setup(props, { slots }) {
    const glass = useSurface(
      bindTitleScroll,
      "celadon-title-glass celadon-glass",
    );
    return () =>
      h(
        "header",
        {
          class: "celadon-large-title",
          style: { "--celadon-title-progress": props.scrollProgress },
        },
        [
          glass(),
          h("h1", { class: "celadon-title-expanded" }, props.title),
          h(
            "span",
            { class: "celadon-title-compact", "aria-hidden": "true" },
            props.title,
          ),
          slots.default?.(),
        ],
      );
  },
});

export const Accordion = defineComponent({
  name: "Accordion",
  props: {
    value: expandedValues,
    defaultValue: expandedValues,
    multiple: optionalBoolean,
    collapsible: optionalBoolean,
    disabled: optionalBoolean,
    keepMounted: optionalBoolean,
  },
  emits: { "update:value": (value: string[]) => Array.isArray(value) },
  setup(props, { slots, emit }) {
    return () =>
      h(
        A.Accordion,
        {
          ...props,
          class: "celadon-accordion",
          "onUpdate:value": (value: string[]) => emit("update:value", value),
        },
        slots,
      );
  },
});

export const AccordionItem = defineComponent({
  name: "AccordionItem",
  props: { value: itemValue, disabled: optionalBoolean },
  setup(props, { slots }) {
    return () =>
      h(A.AccordionItem, { ...props, class: "celadon-accordion-item" }, slots);
  },
});

export const AccordionTrigger = defineComponent({
  name: "AccordionTrigger",
  inheritAttrs: false,
  setup(_, { attrs, slots }) {
    return () =>
      h(A.AccordionHeader, { class: "celadon-accordion-header" }, () =>
        h(
          A.AccordionTrigger,
          mergeProps({ class: "celadon-accordion-trigger" }, attrs),
          slots,
        ),
      );
  },
});

export const AccordionContent = defineComponent({
  name: "AccordionContent",
  props: { keepMounted: optionalBoolean },
  setup(props, { slots }) {
    return () =>
      h(
        A.AccordionPanel,
        { ...props, class: "celadon-accordion-content" },
        () => h("div", { class: "celadon-accordion-body" }, slots.default?.()),
      );
  },
});

export type TabsProps = InstanceType<typeof Tabs>["$props"];
export type TabsListProps = InstanceType<typeof TabsList>["$props"];
export type TabsTriggerProps = InstanceType<typeof TabsTrigger>["$props"];
export type TabsContentProps = InstanceType<typeof TabsContent>["$props"];
export type BottomNavigationProps = InstanceType<
  typeof BottomNavigation
>["$props"];
export type BottomNavigationItemProps = InstanceType<
  typeof BottomNavigationItem
>["$props"];
export type LargeTitleProps = InstanceType<typeof LargeTitle>["$props"];
export type AccordionProps = InstanceType<typeof Accordion>["$props"];
export type AccordionItemProps = InstanceType<typeof AccordionItem>["$props"];
export type AccordionTriggerProps = InstanceType<
  typeof AccordionTrigger
>["$props"];
export type AccordionContentProps = InstanceType<
  typeof AccordionContent
>["$props"];
