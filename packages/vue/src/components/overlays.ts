import * as D from "@ui-sdk/vue/dialog";
import { bottomSheetPhysics } from "@internal/shared";
import * as Sheet from "@ui-sdk/vue/drawer";
import * as Menu from "@ui-sdk/vue/menu";
import * as P from "@ui-sdk/vue/popover";
import * as T from "@ui-sdk/vue/tooltip";
import type { Side } from "@ui-sdk/core";
import {
  defineComponent,
  h,
  mergeProps,
  type Component,
  type PropType,
} from "vue";

const optionalBoolean = { type: Boolean, default: undefined };
const stateProps = { open: optionalBoolean, defaultOpen: optionalBoolean };
const stateEvents = {
  "update:open": (open: boolean) => typeof open === "boolean",
};

function root(name: string, primitive: Component) {
  return defineComponent({
    name,
    inheritAttrs: false,
    props: stateProps,
    emits: stateEvents,
    setup(props, { slots, emit }) {
      return () =>
        h(
          primitive,
          {
            ...props,
            "onUpdate:open": (open: boolean) => emit("update:open", open),
          },
          slots,
        );
    },
  });
}

export const Dialog = root("Dialog", D.Dialog);
export const Popover = root("Popover", P.Popover);
export const Tooltip = defineComponent({
  name: "Tooltip",
  inheritAttrs: false,
  props: { ...stateProps, delay: Number, toggleable: optionalBoolean },
  emits: stateEvents,
  setup(props, { slots, emit }) {
    return () =>
      h(
        T.Tooltip,
        {
          ...props,
          "onUpdate:open": (open: boolean) => emit("update:open", open),
        },
        slots,
      );
  },
});

function part(name: string, primitive: Component, base: string) {
  return defineComponent({
    name,
    setup(_, { slots }) {
      return () => h(primitive, { class: base }, slots);
    },
  });
}

const positionProps = {
  side: String as PropType<Side>,
  align: String as PropType<"start" | "center" | "end">,
  sideOffset: Number,
};
const focusProps = {
  initialFocus: [String, Object, Function] as PropType<D.DialogInitialFocus>,
  finalFocus: [String, Object, Function] as PropType<D.DialogFinalFocus>,
};

export const DialogFooter = defineComponent({
  name: "DialogFooter",
  setup(_, { slots }) {
    return () =>
      h("div", { class: "celadon-dialog-footer" }, slots.default?.());
  },
});

export const BottomSheet = defineComponent({
  name: "BottomSheet",
  inheritAttrs: false,
  props: {
    ...stateProps,
    snapPoints: Array as PropType<Sheet.SnapPoint[]>,
    defaultSnapPoint: [Number, String] as PropType<Sheet.SnapPoint>,
  },
  emits: stateEvents,
  setup(props, { slots, emit }) {
    return () =>
      h(
        Sheet.Drawer,
        {
          ...props,
          driver: "pointer",
          physics: bottomSheetPhysics,
          "onUpdate:open": (open: boolean) => emit("update:open", open),
        },
        slots,
      );
  },
});
export const BottomSheetTrigger = part(
  "BottomSheetTrigger",
  Sheet.DrawerTrigger,
  "celadon-bottom-sheet-trigger",
);
export const BottomSheetContent = defineComponent({
  name: "BottomSheetContent",
  inheritAttrs: false,
  props: focusProps,
  setup(props, { attrs, slots }) {
    return () => [
      h(Sheet.DrawerBackdrop, { class: "celadon-bottom-sheet-backdrop" }),
      h(
        Sheet.DrawerContent,
        mergeProps({ class: "celadon-bottom-sheet-content", ...props }, attrs),
        slots,
      ),
    ];
  },
});
export const BottomSheetHandle = defineComponent({
  name: "BottomSheetHandle",
  setup(_, { slots }) {
    return () =>
      h(
        Sheet.DrawerHandle,
        { class: "celadon-bottom-sheet-handle", "aria-label": "调整面板" },
        slots,
      );
  },
});
export const BottomSheetTitle = part(
  "BottomSheetTitle",
  Sheet.DrawerTitle,
  "celadon-bottom-sheet-title",
);
export const BottomSheetDescription = part(
  "BottomSheetDescription",
  Sheet.DrawerDescription,
  "celadon-bottom-sheet-description",
);
export const BottomSheetClose = part(
  "BottomSheetClose",
  Sheet.DrawerClose,
  "celadon-bottom-sheet-close",
);

export const DropdownMenu = root("DropdownMenu", Menu.Menu);
export const DropdownMenuTrigger = part(
  "DropdownMenuTrigger",
  Menu.MenuTrigger,
  "celadon-dropdown-menu-trigger",
);
export const DropdownMenuContent = defineComponent({
  name: "DropdownMenuContent",
  props: { ...positionProps, sideOffset: { type: Number, default: 8 } },
  setup(props, { slots }) {
    return () =>
      h(
        Menu.MenuContent,
        { ...props, class: "celadon-dropdown-menu-content" },
        slots,
      );
  },
});
export const DropdownMenuItem = defineComponent({
  name: "DropdownMenuItem",
  props: {
    disabled: optionalBoolean,
    destructive: optionalBoolean,
    onSelect: Function as PropType<
      InstanceType<typeof Menu.MenuItem>["$props"]["onSelect"]
    >,
  },
  setup(props, { slots }) {
    return () =>
      h(
        Menu.MenuItem,
        { ...props, class: "celadon-dropdown-menu-item" },
        slots,
      );
  },
});

export const DialogTrigger = part(
  "DialogTrigger",
  D.DialogTrigger,
  "celadon-dialog-trigger",
);
export const DialogTitle = part(
  "DialogTitle",
  D.DialogTitle,
  "celadon-dialog-title",
);
export const DialogDescription = part(
  "DialogDescription",
  D.DialogDescription,
  "celadon-dialog-description",
);
export const DialogClose = part(
  "DialogClose",
  D.DialogClose,
  "celadon-dialog-close",
);
export const DialogContent = defineComponent({
  name: "DialogContent",
  inheritAttrs: false,
  props: focusProps,
  setup(props, { attrs, slots }) {
    return () => [
      h(D.DialogBackdrop, { class: "celadon-dialog-backdrop" }),
      h(
        D.DialogContent,
        mergeProps({ class: "celadon-dialog-content", ...props }, attrs),
        slots,
      ),
    ];
  },
});

export const PopoverTrigger = part(
  "PopoverTrigger",
  P.PopoverTrigger,
  "celadon-popover-trigger",
);
export const PopoverTitle = part(
  "PopoverTitle",
  P.PopoverTitle,
  "celadon-popover-title",
);
export const PopoverDescription = part(
  "PopoverDescription",
  P.PopoverDescription,
  "celadon-popover-description",
);
export const PopoverClose = part(
  "PopoverClose",
  P.PopoverClose,
  "celadon-popover-close",
);
export const PopoverContent = defineComponent({
  name: "PopoverContent",
  props: { ...positionProps, ...focusProps },
  setup(props, { slots }) {
    return () =>
      h(
        P.PopoverContent,
        { ...props, class: "celadon-popover-content" },
        slots,
      );
  },
});

export const TooltipTrigger = part(
  "TooltipTrigger",
  T.TooltipTrigger,
  "celadon-tooltip-trigger",
);
export const TooltipContent = defineComponent({
  name: "TooltipContent",
  props: positionProps,
  setup(props, { slots }) {
    return () =>
      h(
        T.TooltipContent,
        { ...props, class: "celadon-tooltip-content" },
        slots,
      );
  },
});

export type DialogProps = InstanceType<typeof Dialog>["$props"];
export type DialogFooterProps = InstanceType<typeof DialogFooter>["$props"];
export type BottomSheetProps = InstanceType<typeof BottomSheet>["$props"];
export type BottomSheetTriggerProps = InstanceType<
  typeof BottomSheetTrigger
>["$props"];
export type BottomSheetContentProps = InstanceType<
  typeof BottomSheetContent
>["$props"];
export type BottomSheetHandleProps = InstanceType<
  typeof BottomSheetHandle
>["$props"];
export type BottomSheetTitleProps = InstanceType<
  typeof BottomSheetTitle
>["$props"];
export type BottomSheetDescriptionProps = InstanceType<
  typeof BottomSheetDescription
>["$props"];
export type BottomSheetCloseProps = InstanceType<
  typeof BottomSheetClose
>["$props"];
export type DropdownMenuProps = InstanceType<typeof DropdownMenu>["$props"];
export type DropdownMenuTriggerProps = InstanceType<
  typeof DropdownMenuTrigger
>["$props"];
export type DropdownMenuContentProps = InstanceType<
  typeof DropdownMenuContent
>["$props"];
export type DropdownMenuItemProps = InstanceType<
  typeof DropdownMenuItem
>["$props"];
export type DialogTriggerProps = InstanceType<typeof DialogTrigger>["$props"];
export type DialogContentProps = InstanceType<typeof DialogContent>["$props"];
export type DialogTitleProps = InstanceType<typeof DialogTitle>["$props"];
export type DialogDescriptionProps = InstanceType<
  typeof DialogDescription
>["$props"];
export type DialogCloseProps = InstanceType<typeof DialogClose>["$props"];
export type PopoverProps = InstanceType<typeof Popover>["$props"];
export type PopoverTriggerProps = InstanceType<typeof PopoverTrigger>["$props"];
export type PopoverContentProps = InstanceType<typeof PopoverContent>["$props"];
export type PopoverTitleProps = InstanceType<typeof PopoverTitle>["$props"];
export type PopoverDescriptionProps = InstanceType<
  typeof PopoverDescription
>["$props"];
export type PopoverCloseProps = InstanceType<typeof PopoverClose>["$props"];
export type TooltipProps = InstanceType<typeof Tooltip>["$props"];
export type TooltipTriggerProps = InstanceType<typeof TooltipTrigger>["$props"];
export type TooltipContentProps = InstanceType<typeof TooltipContent>["$props"];
