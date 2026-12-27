import type { ComponentProps } from "react";
import { bottomSheetPhysics } from "@internal/shared";
import * as Sheet from "@ui-sdk/react/drawer";
import * as Menu from "@ui-sdk/react/menu";
import * as DialogPrimitive from "@ui-sdk/react/dialog";
import * as PopoverPrimitive from "@ui-sdk/react/popover";
import * as TooltipPrimitive from "@ui-sdk/react/tooltip";

type PartProps<T> = Omit<T, "className" | "render"> & { className?: string };

function classes(base: string, extra?: string) {
  return extra ? `${base} ${extra}` : base;
}

export type DialogFooterProps = ComponentProps<"div">;
export function DialogFooter({ className, ...props }: DialogFooterProps) {
  return (
    <div {...props} className={classes("celadon-dialog-footer", className)} />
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
export function BottomSheet(props: BottomSheetProps) {
  return (
    <Sheet.Drawer {...props} driver="pointer" physics={bottomSheetPhysics} />
  );
}

export type BottomSheetTriggerProps = PartProps<
  ComponentProps<typeof Sheet.DrawerTrigger>
>;
export function BottomSheetTrigger({
  className,
  ...props
}: BottomSheetTriggerProps) {
  return (
    <Sheet.DrawerTrigger
      {...props}
      className={classes("celadon-bottom-sheet-trigger", className)}
    />
  );
}

export type BottomSheetContentProps = PartProps<
  ComponentProps<typeof Sheet.DrawerContent>
>;
export function BottomSheetContent({
  className,
  ...props
}: BottomSheetContentProps) {
  return (
    <>
      <Sheet.DrawerBackdrop className="celadon-bottom-sheet-backdrop" />
      <Sheet.DrawerContent
        {...props}
        className={classes("celadon-bottom-sheet-content", className)}
      />
    </>
  );
}

export type BottomSheetHandleProps = PartProps<
  ComponentProps<typeof Sheet.DrawerHandle>
>;
export function BottomSheetHandle({
  className,
  ...props
}: BottomSheetHandleProps) {
  return (
    <Sheet.DrawerHandle
      aria-label="调整面板"
      {...props}
      className={classes("celadon-bottom-sheet-handle", className)}
    />
  );
}

export type BottomSheetTitleProps = PartProps<
  ComponentProps<typeof Sheet.DrawerTitle>
>;
export function BottomSheetTitle({
  className,
  ...props
}: BottomSheetTitleProps) {
  return (
    <Sheet.DrawerTitle
      {...props}
      className={classes("celadon-bottom-sheet-title", className)}
    />
  );
}

export type BottomSheetDescriptionProps = PartProps<
  ComponentProps<typeof Sheet.DrawerDescription>
>;
export function BottomSheetDescription({
  className,
  ...props
}: BottomSheetDescriptionProps) {
  return (
    <Sheet.DrawerDescription
      {...props}
      className={classes("celadon-bottom-sheet-description", className)}
    />
  );
}

export type BottomSheetCloseProps = PartProps<
  ComponentProps<typeof Sheet.DrawerClose>
>;
export function BottomSheetClose({
  className,
  ...props
}: BottomSheetCloseProps) {
  return (
    <Sheet.DrawerClose
      {...props}
      className={classes("celadon-bottom-sheet-close", className)}
    />
  );
}

export type DropdownMenuProps = Pick<
  Menu.MenuProps,
  "open" | "defaultOpen" | "onOpenChange" | "children"
>;
export function DropdownMenu(props: DropdownMenuProps) {
  return <Menu.Menu {...props} />;
}

export type DropdownMenuTriggerProps = PartProps<
  ComponentProps<typeof Menu.MenuTrigger>
>;
export function DropdownMenuTrigger({
  className,
  ...props
}: DropdownMenuTriggerProps) {
  return (
    <Menu.MenuTrigger
      {...props}
      className={classes("celadon-dropdown-menu-trigger", className)}
    />
  );
}

export type DropdownMenuContentProps = PartProps<
  ComponentProps<typeof Menu.MenuContent>
>;
export function DropdownMenuContent({
  className,
  sideOffset = 8,
  ...props
}: DropdownMenuContentProps) {
  return (
    <Menu.MenuContent
      {...props}
      sideOffset={sideOffset}
      className={classes("celadon-dropdown-menu-content", className)}
    />
  );
}

export type DropdownMenuItemProps = PartProps<
  ComponentProps<typeof Menu.MenuItem>
>;
export function DropdownMenuItem({
  className,
  ...props
}: DropdownMenuItemProps) {
  return (
    <Menu.MenuItem
      {...props}
      className={classes("celadon-dropdown-menu-item", className)}
    />
  );
}

export type DialogProps = Pick<
  ComponentProps<typeof DialogPrimitive.Dialog>,
  "open" | "defaultOpen" | "onOpenChange" | "children"
>;
export function Dialog(props: DialogProps) {
  return <DialogPrimitive.Dialog {...props} />;
}

export type DialogTriggerProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogTrigger>
>;
export function DialogTrigger({ className, ...props }: DialogTriggerProps) {
  return (
    <DialogPrimitive.DialogTrigger
      {...props}
      className={
        className
          ? `celadon-dialog-trigger ${className}`
          : "celadon-dialog-trigger"
      }
    />
  );
}

export type DialogContentProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogContent>
>;
export function DialogContent({ className, ...props }: DialogContentProps) {
  return (
    <>
      <DialogPrimitive.DialogBackdrop className="celadon-dialog-backdrop" />
      <DialogPrimitive.DialogContent
        {...props}
        className={
          className
            ? `celadon-dialog-content ${className}`
            : "celadon-dialog-content"
        }
      />
    </>
  );
}

export type DialogTitleProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogTitle>
>;
export function DialogTitle({ className, ...props }: DialogTitleProps) {
  return (
    <DialogPrimitive.DialogTitle
      {...props}
      className={
        className ? `celadon-dialog-title ${className}` : "celadon-dialog-title"
      }
    />
  );
}

export type DialogDescriptionProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogDescription>
>;
export function DialogDescription({
  className,
  ...props
}: DialogDescriptionProps) {
  return (
    <DialogPrimitive.DialogDescription
      {...props}
      className={
        className
          ? `celadon-dialog-description ${className}`
          : "celadon-dialog-description"
      }
    />
  );
}

export type DialogCloseProps = PartProps<
  ComponentProps<typeof DialogPrimitive.DialogClose>
>;
export function DialogClose({ className, ...props }: DialogCloseProps) {
  return (
    <DialogPrimitive.DialogClose
      {...props}
      className={
        className ? `celadon-dialog-close ${className}` : "celadon-dialog-close"
      }
    />
  );
}

export type PopoverProps = Pick<
  ComponentProps<typeof PopoverPrimitive.Popover>,
  "open" | "defaultOpen" | "onOpenChange" | "children"
>;
export function Popover(props: PopoverProps) {
  return <PopoverPrimitive.Popover {...props} />;
}

export type PopoverTriggerProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverTrigger>
>;
export function PopoverTrigger({ className, ...props }: PopoverTriggerProps) {
  return (
    <PopoverPrimitive.PopoverTrigger
      {...props}
      className={
        className
          ? `celadon-popover-trigger ${className}`
          : "celadon-popover-trigger"
      }
    />
  );
}

export type PopoverContentProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverContent>
>;
export function PopoverContent({ className, ...props }: PopoverContentProps) {
  return (
    <PopoverPrimitive.PopoverContent
      {...props}
      className={
        className
          ? `celadon-popover-content ${className}`
          : "celadon-popover-content"
      }
    />
  );
}

export type PopoverTitleProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverTitle>
>;
export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return (
    <PopoverPrimitive.PopoverTitle
      {...props}
      className={
        className
          ? `celadon-popover-title ${className}`
          : "celadon-popover-title"
      }
    />
  );
}

export type PopoverDescriptionProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverDescription>
>;
export function PopoverDescription({
  className,
  ...props
}: PopoverDescriptionProps) {
  return (
    <PopoverPrimitive.PopoverDescription
      {...props}
      className={
        className
          ? `celadon-popover-description ${className}`
          : "celadon-popover-description"
      }
    />
  );
}

export type PopoverCloseProps = PartProps<
  ComponentProps<typeof PopoverPrimitive.PopoverClose>
>;
export function PopoverClose({ className, ...props }: PopoverCloseProps) {
  return (
    <PopoverPrimitive.PopoverClose
      {...props}
      className={
        className
          ? `celadon-popover-close ${className}`
          : "celadon-popover-close"
      }
    />
  );
}

export type TooltipProps = Pick<
  ComponentProps<typeof TooltipPrimitive.Tooltip>,
  "open" | "defaultOpen" | "onOpenChange" | "children" | "delay" | "toggleable"
>;
export function Tooltip(props: TooltipProps) {
  return <TooltipPrimitive.Tooltip {...props} />;
}

export type TooltipTriggerProps = PartProps<
  ComponentProps<typeof TooltipPrimitive.TooltipTrigger>
>;
export function TooltipTrigger({ className, ...props }: TooltipTriggerProps) {
  return (
    <TooltipPrimitive.TooltipTrigger
      {...props}
      className={
        className
          ? `celadon-tooltip-trigger ${className}`
          : "celadon-tooltip-trigger"
      }
    />
  );
}

export type TooltipContentProps = PartProps<
  ComponentProps<typeof TooltipPrimitive.TooltipContent>
>;
export function TooltipContent({ className, ...props }: TooltipContentProps) {
  return (
    <TooltipPrimitive.TooltipContent
      {...props}
      className={
        className
          ? `celadon-tooltip-content ${className}`
          : "celadon-tooltip-content"
      }
    />
  );
}
