import type { ComponentProps, JSX } from "@solidjs/web";
import { omit } from "solid-js";
import { bottomSheetPhysics } from "@internal/shared";
import * as Sheet from "@ui-sdk/solid/drawer";
import * as Menu from "@ui-sdk/solid/menu";
import * as DialogPrimitive from "@ui-sdk/solid/dialog";
import * as PopoverPrimitive from "@ui-sdk/solid/popover";
import * as TooltipPrimitive from "@ui-sdk/solid/tooltip";

type PartProps<T> = Omit<T, "class" | "render"> & { class?: string };

function classes(base: string, extra?: string) {
  return extra ? `${base} ${extra}` : base;
}

export type DialogFooterProps = PartProps<ComponentProps<"div">>;
export function DialogFooter(props: DialogFooterProps): JSX.Element {
  return (
    <div
      {...omit(props, "class")}
      class={classes("celadon-dialog-footer", props.class)}
    />
  );
}

export type BottomSheetProps = Pick<
  Sheet.DrawerProps,
  | "open"
  | "defaultOpen"
  | "onOpenChange"
  | "children"
  | "snapPoints"
  | "defaultSnapPoint"
>;
export function BottomSheet(props: BottomSheetProps): JSX.Element {
  return (
    <Sheet.Drawer {...props} driver="pointer" physics={bottomSheetPhysics} />
  );
}

export type BottomSheetTriggerProps = PartProps<
  ComponentProps<typeof Sheet.DrawerTrigger>
>;
export function BottomSheetTrigger(
  props: BottomSheetTriggerProps,
): JSX.Element {
  return (
    <Sheet.DrawerTrigger
      {...omit(props, "class")}
      class={classes("celadon-bottom-sheet-trigger", props.class)}
    />
  );
}

export type BottomSheetContentProps = PartProps<
  ComponentProps<typeof Sheet.DrawerContent>
>;
export function BottomSheetContent(
  props: BottomSheetContentProps,
): JSX.Element {
  return (
    <>
      <Sheet.DrawerBackdrop class="celadon-bottom-sheet-backdrop" />
      <Sheet.DrawerContent
        {...omit(props, "class")}
        class={classes("celadon-bottom-sheet-content", props.class)}
      />
    </>
  );
}

export type BottomSheetHandleProps = PartProps<
  ComponentProps<typeof Sheet.DrawerHandle>
>;
export function BottomSheetHandle(props: BottomSheetHandleProps): JSX.Element {
  return (
    <Sheet.DrawerHandle
      aria-label="调整面板"
      {...omit(props, "class")}
      class={classes("celadon-bottom-sheet-handle", props.class)}
    />
  );
}

export type BottomSheetTitleProps = PartProps<
  ComponentProps<typeof Sheet.DrawerTitle>
>;
export function BottomSheetTitle(props: BottomSheetTitleProps): JSX.Element {
  return (
    <Sheet.DrawerTitle
      {...omit(props, "class")}
      class={classes("celadon-bottom-sheet-title", props.class)}
    />
  );
}

export type BottomSheetDescriptionProps = PartProps<
  ComponentProps<typeof Sheet.DrawerDescription>
>;
export function BottomSheetDescription(
  props: BottomSheetDescriptionProps,
): JSX.Element {
  return (
    <Sheet.DrawerDescription
      {...omit(props, "class")}
      class={classes("celadon-bottom-sheet-description", props.class)}
    />
  );
}

export type BottomSheetCloseProps = PartProps<
  ComponentProps<typeof Sheet.DrawerClose>
>;
export function BottomSheetClose(props: BottomSheetCloseProps): JSX.Element {
  return (
    <Sheet.DrawerClose
      {...omit(props, "class")}
      class={classes("celadon-bottom-sheet-close", props.class)}
    />
  );
}

export type DropdownMenuProps = Pick<
  Menu.MenuProps,
  "open" | "defaultOpen" | "onOpenChange" | "children"
>;
export function DropdownMenu(props: DropdownMenuProps): JSX.Element {
  return <Menu.Menu {...props} />;
}

export type DropdownMenuTriggerProps = PartProps<
  ComponentProps<typeof Menu.MenuTrigger>
>;
export function DropdownMenuTrigger(
  props: DropdownMenuTriggerProps,
): JSX.Element {
  return (
    <Menu.MenuTrigger
      {...omit(props, "class")}
      class={classes("celadon-dropdown-menu-trigger", props.class)}
    />
  );
}

export type DropdownMenuContentProps = PartProps<
  ComponentProps<typeof Menu.MenuContent>
>;
export function DropdownMenuContent(
  props: DropdownMenuContentProps,
): JSX.Element {
  return (
    <Menu.MenuContent
      {...omit(props, "class", "sideOffset")}
      sideOffset={props.sideOffset ?? 8}
      class={classes("celadon-dropdown-menu-content", props.class)}
    />
  );
}

export type DropdownMenuItemProps = PartProps<
  ComponentProps<typeof Menu.MenuItem>
>;
export function DropdownMenuItem(props: DropdownMenuItemProps): JSX.Element {
  return (
    <Menu.MenuItem
      {...omit(props, "class")}
      class={classes("celadon-dropdown-menu-item", props.class)}
    />
  );
}

export type DialogProps = Pick<
  ComponentProps<typeof DialogPrimitive.Dialog>,
  "open" | "defaultOpen" | "onOpenChange" | "children"
>;
export function Dialog(props: DialogProps): JSX.Element {
  return <DialogPrimitive.Dialog {...props} />;
}

export type DialogTriggerProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogTrigger>
>;
export function DialogTrigger(props: DialogTriggerProps): JSX.Element {
  return (
    <DialogPrimitive.DialogTrigger
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-dialog-trigger ${props.class}`
          : "celadon-dialog-trigger"
      }
    />
  );
}

export type DialogContentProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogContent>
>;
export function DialogContent(props: DialogContentProps): JSX.Element {
  return (
    <>
      <DialogPrimitive.DialogBackdrop class="celadon-dialog-backdrop" />
      <DialogPrimitive.DialogContent
        {...omit(props, "class")}
        class={
          props.class
            ? `celadon-dialog-content ${props.class}`
            : "celadon-dialog-content"
        }
      />
    </>
  );
}

export type DialogTitleProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogTitle>
>;
export function DialogTitle(props: DialogTitleProps): JSX.Element {
  return (
    <DialogPrimitive.DialogTitle
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-dialog-title ${props.class}`
          : "celadon-dialog-title"
      }
    />
  );
}

export type DialogDescriptionProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogDescription>
>;
export function DialogDescription(props: DialogDescriptionProps): JSX.Element {
  return (
    <DialogPrimitive.DialogDescription
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-dialog-description ${props.class}`
          : "celadon-dialog-description"
      }
    />
  );
}

export type DialogCloseProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogClose>
>;
export function DialogClose(props: DialogCloseProps): JSX.Element {
  return (
    <DialogPrimitive.DialogClose
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-dialog-close ${props.class}`
          : "celadon-dialog-close"
      }
    />
  );
}

export type PopoverProps = Pick<
  ComponentProps<typeof PopoverPrimitive.Popover>,
  "open" | "defaultOpen" | "onOpenChange" | "children"
>;
export function Popover(props: PopoverProps): JSX.Element {
  return <PopoverPrimitive.Popover {...props} />;
}

export type PopoverTriggerProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverTrigger>
>;
export function PopoverTrigger(props: PopoverTriggerProps): JSX.Element {
  return (
    <PopoverPrimitive.PopoverTrigger
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-popover-trigger ${props.class}`
          : "celadon-popover-trigger"
      }
    />
  );
}

export type PopoverContentProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverContent>
>;
export function PopoverContent(props: PopoverContentProps): JSX.Element {
  return (
    <PopoverPrimitive.PopoverContent
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-popover-content ${props.class}`
          : "celadon-popover-content"
      }
    />
  );
}

export type PopoverTitleProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverTitle>
>;
export function PopoverTitle(props: PopoverTitleProps): JSX.Element {
  return (
    <PopoverPrimitive.PopoverTitle
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-popover-title ${props.class}`
          : "celadon-popover-title"
      }
    />
  );
}

export type PopoverDescriptionProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverDescription>
>;
export function PopoverDescription(
  props: PopoverDescriptionProps,
): JSX.Element {
  return (
    <PopoverPrimitive.PopoverDescription
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-popover-description ${props.class}`
          : "celadon-popover-description"
      }
    />
  );
}

export type PopoverCloseProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverClose>
>;
export function PopoverClose(props: PopoverCloseProps): JSX.Element {
  return (
    <PopoverPrimitive.PopoverClose
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-popover-close ${props.class}`
          : "celadon-popover-close"
      }
    />
  );
}

export type TooltipProps = Pick<
  ComponentProps<typeof TooltipPrimitive.Tooltip>,
  "open" | "defaultOpen" | "onOpenChange" | "children" | "delay" | "toggleable"
>;
export function Tooltip(props: TooltipProps): JSX.Element {
  return <TooltipPrimitive.Tooltip {...props} />;
}

export type TooltipTriggerProps = PartProps<
  ComponentProps<typeof TooltipPrimitive.TooltipTrigger>
>;
export function TooltipTrigger(props: TooltipTriggerProps): JSX.Element {
  return (
    <TooltipPrimitive.TooltipTrigger
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-tooltip-trigger ${props.class}`
          : "celadon-tooltip-trigger"
      }
    />
  );
}

export type TooltipContentProps = PartProps<
  ComponentProps<typeof TooltipPrimitive.TooltipContent>
>;
export function TooltipContent(props: TooltipContentProps): JSX.Element {
  return (
    <TooltipPrimitive.TooltipContent
      {...omit(props, "class")}
      class={
        props.class
          ? `celadon-tooltip-content ${props.class}`
          : "celadon-tooltip-content"
      }
    />
  );
}
