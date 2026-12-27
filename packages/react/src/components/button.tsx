import {
  Button as Primitive,
  type ButtonProps as PrimitiveProps,
} from "@ui-sdk/react/button";
import {
  bindButtonMotion,
  buttonDefaults,
  type ButtonVariant,
} from "@internal/shared";

function bindSurface(surface: HTMLSpanElement | null) {
  if (surface?.parentElement) return bindButtonMotion(surface.parentElement);
}

export type ButtonProps = Omit<PrimitiveProps, "className" | "render"> & {
  variant?: ButtonVariant;
  className?: string;
};

export type IconButtonProps = ButtonProps;
export type FloatingActionButtonProps = Omit<ButtonProps, "variant"> & {
  label?: string;
  expanded?: boolean;
};

export function IconButton({
  variant = buttonDefaults.iconVariant,
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      {...props}
      variant={variant}
      className={
        className ? `celadon-icon-button ${className}` : "celadon-icon-button"
      }
    />
  );
}

export function FloatingActionButton({
  expanded = buttonDefaults.expanded,
  label,
  className,
  children,
  ...props
}: FloatingActionButtonProps) {
  return (
    <Button
      aria-label={label}
      {...props}
      className={
        className
          ? `celadon-floating-action-button ${className}`
          : "celadon-floating-action-button"
      }
      data-expanded={expanded && label ? "" : undefined}
    >
      {(state) => (
        <>
          <span className="celadon-fab-icon" aria-hidden="true">
            {typeof children === "function" ? children(state) : children}
          </span>
          {label && (
            <span className="celadon-fab-label" aria-hidden="true">
              <span>{label}</span>
            </span>
          )}
        </>
      )}
    </Button>
  );
}

export function Button({
  variant = buttonDefaults.variant,
  type = buttonDefaults.type,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <Primitive
      {...props}
      type={type}
      data-variant={variant}
      className={className ? `celadon-button ${className}` : "celadon-button"}
    >
      {(state) => (
        <span ref={bindSurface} className="celadon-button-surface">
          <span className="celadon-button-face" aria-hidden="true" />
          {typeof children === "function" ? children(state) : children}
        </span>
      )}
    </Primitive>
  );
}
