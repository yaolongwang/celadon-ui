import {
  useCallback,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { Button, type ButtonProps } from "@ui-sdk/react/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import {
  bindButtonMotion,
  bindToolbarSize,
  splitToolbar,
  type ToolbarItem,
  type ToolbarSize,
} from "@internal/shared";

function motion(face: HTMLSpanElement | null) {
  if (face?.parentElement) return bindButtonMotion(face.parentElement);
}

export type TextButtonProps = Omit<
  ButtonProps,
  "children" | "className" | "render"
> & { children?: ReactNode; className?: string };
export function TextButton({
  children,
  className = "",
  type = "button",
  ...props
}: TextButtonProps) {
  return (
    <Button
      {...props}
      type={type}
      className={`celadon-text-button ${className}`}
    >
      <span ref={motion} className="celadon-chrome-face">
        {children}
      </span>
    </Button>
  );
}

export type TopBarProps = ComponentProps<"header"> & {
  title: string;
  subtitle?: string;
  onBack?: () => void;
};
export function TopBar({
  title,
  subtitle,
  onBack,
  children,
  className = "",
  ...props
}: TopBarProps) {
  return (
    <header {...props} className={`celadon-top-bar ${className}`}>
      {onBack && (
        <TextButton
          className="celadon-top-back"
          aria-label="返回"
          onClick={() => onBack()}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M21 12H3m7.5-7.5L3 12l7.5 7.5" />
          </svg>
        </TextButton>
      )}
      <div className="celadon-top-heading">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {children}
    </header>
  );
}

export type SectionHeaderProps = ComponentProps<"div"> & { title: string };
export function SectionHeader({
  title,
  children,
  className = "",
  ...props
}: SectionHeaderProps) {
  return (
    <div {...props} className={`celadon-section-header ${className}`}>
      <h2>{title}</h2>
      {children}
    </div>
  );
}

export type FloatingToolbarItem = ToolbarItem<ReactNode>;
export type FloatingToolbarProps = Omit<
  ComponentProps<"div">,
  "children" | "ref"
> & {
  items: readonly FloatingToolbarItem[];
  maxVisible?: number;
  onAction?: (value: string) => void;
};
export function FloatingToolbar({
  items,
  maxVisible,
  onAction,
  className = "",
  ...props
}: FloatingToolbarProps) {
  const [slots, setSlots] = useState<ToolbarSize>();
  const measure = useCallback((node: HTMLDivElement | null) => {
    if (node) return bindToolbarSize(node, setSlots);
  }, []);
  const { visible, overflow, compact } = splitToolbar(items, maxVisible, slots);
  if (!items.length) return null;
  return (
    <div
      ref={measure}
      role="group"
      aria-label="操作"
      {...props}
      className={`celadon-floating-toolbar ${className}`}
    >
      <div
        className="celadon-toolbar-pill celadon-glass"
        data-compact={compact ? "" : undefined}
      >
        {visible.map((item) => (
          <TextButton
            key={item.value}
            disabled={item.disabled}
            aria-label={item.label}
            onClick={() => onAction?.(item.value)}
          >
            {item.icon}
            <span>{item.label}</span>
          </TextButton>
        ))}
        {overflow.length > 0 && (
          <Menu
            presentation="popover"
            onAction={(value) => {
              onAction?.(value);
            }}
          >
            <MenuTrigger className="celadon-toolbar-more" aria-label="更多">
              <span ref={motion} className="celadon-chrome-face">
                <span aria-hidden="true" className="celadon-toolbar-dots" />
                {!compact && <span>更多</span>}
              </span>
            </MenuTrigger>
            <MenuContent
              className="celadon-toolbar-menu celadon-glass celadon-smooth"
              side="top"
              align="end"
              sideOffset={12}
            >
              {overflow.map((item) => (
                <MenuItem
                  key={item.value}
                  value={item.value}
                  label={item.label}
                  disabled={item.disabled}
                >
                  {item.icon}
                  {item.label}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
      </div>
    </div>
  );
}
