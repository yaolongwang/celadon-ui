import { createSignal, createMemo, For, omit, onSettled } from "solid-js";
import type { ComponentProps, JSX } from "@solidjs/web";
import { Button, type ButtonProps } from "@ui-sdk/solid/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/solid/menu";
import {
  bindButtonMotion,
  bindToolbarSize,
  splitToolbar,
  type ToolbarItem,
  type ToolbarSize,
} from "@internal/shared";

function motion(face: HTMLSpanElement) {
  onSettled(() => {
    if (face.parentElement) return bindButtonMotion(face.parentElement);
  });
}

export type TextButtonProps = Omit<ButtonProps, "children" | "class" | "as"> & {
  children?: JSX.Element;
  class?: string;
};
export function TextButton(props: TextButtonProps): JSX.Element {
  return (
    <Button
      {...omit(props, "class", "children", "type")}
      type={props.type ?? "button"}
      class={`celadon-text-button ${props.class ?? ""}`}
    >
      <span ref={motion} class="celadon-chrome-face">
        {props.children}
      </span>
    </Button>
  );
}

export type TopBarProps = ComponentProps<"header"> & {
  title: string;
  subtitle?: string;
  onBack?: () => void;
};
export function TopBar(props: TopBarProps): JSX.Element {
  return (
    <header
      {...omit(props, "title", "subtitle", "onBack", "children", "class")}
      class={`celadon-top-bar ${props.class ?? ""}`}
    >
      {props.onBack && (
        <TextButton
          class="celadon-top-back"
          aria-label="返回"
          onClick={() => props.onBack?.()}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M21 12H3m7.5-7.5L3 12l7.5 7.5" />
          </svg>
        </TextButton>
      )}
      <div class="celadon-top-heading">
        <h1>{props.title}</h1>
        {props.subtitle && <p>{props.subtitle}</p>}
      </div>
      {props.children}
    </header>
  );
}

export type SectionHeaderProps = ComponentProps<"div"> & { title: string };
export function SectionHeader(props: SectionHeaderProps): JSX.Element {
  return (
    <div
      {...omit(props, "title", "children", "class")}
      class={`celadon-section-header ${props.class ?? ""}`}
    >
      <h2>{props.title}</h2>
      {props.children}
    </div>
  );
}

export type FloatingToolbarItem = ToolbarItem<JSX.Element>;
export type FloatingToolbarProps = Omit<
  ComponentProps<"div">,
  "children" | "ref"
> & {
  items: readonly FloatingToolbarItem[];
  maxVisible?: number;
  onAction?: (value: string) => void;
};
export function FloatingToolbar(props: FloatingToolbarProps): JSX.Element {
  const [slots, setSlots] = createSignal<ToolbarSize>();
  const measure = (node: HTMLDivElement) =>
    onSettled(() => bindToolbarSize(node, setSlots));
  const layout = createMemo(() =>
    splitToolbar(props.items, props.maxVisible, slots()),
  );
  return (
    <div
      ref={measure}
      hidden={!props.items.length}
      role="group"
      aria-label="操作"
      {...omit(props, "items", "maxVisible", "onAction", "class")}
      class={`celadon-floating-toolbar ${props.class ?? ""}`}
    >
      <div
        class="celadon-toolbar-pill celadon-glass"
        data-compact={layout().compact ? "" : undefined}
      >
        <For each={layout().visible}>
          {(item) => (
            <TextButton
              disabled={item.disabled}
              aria-label={item.label}
              onClick={() => props.onAction?.(item.value)}
            >
              {item.icon}
              <span>{item.label}</span>
            </TextButton>
          )}
        </For>
        {layout().overflow.length > 0 && (
          <Menu
            presentation="popover"
            onAction={(value) => {
              props.onAction?.(value);
            }}
          >
            <MenuTrigger class="celadon-toolbar-more" aria-label="更多">
              <span ref={motion} class="celadon-chrome-face">
                <span aria-hidden="true" class="celadon-toolbar-dots" />
                {!layout().compact && <span>更多</span>}
              </span>
            </MenuTrigger>
            <MenuContent
              class="celadon-toolbar-menu celadon-glass celadon-smooth"
              side="top"
              align="end"
              sideOffset={12}
            >
              <For each={layout().overflow}>
                {(item) => (
                  <MenuItem
                    value={item.value}
                    label={item.label}
                    disabled={item.disabled}
                  >
                    {item.icon}
                    {item.label}
                  </MenuItem>
                )}
              </For>
            </MenuContent>
          </Menu>
        )}
      </div>
    </div>
  );
}
