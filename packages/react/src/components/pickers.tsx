import {
  bindNumberPicker,
  messageShortcut,
  pickerView,
  sendMessage,
} from "@internal/shared";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

export type MessageInputProps = Omit<
  ComponentPropsWithoutRef<"textarea">,
  "children" | "rows" | "onSubmit" | "value" | "defaultValue"
> & {
  value?: string;
  defaultValue?: string;
  leading?: ReactNode;
  onSend?: (text: string) => void;
};

export function MessageInput({
  className,
  leading,
  onSend,
  placeholder = "消息",
  value,
  defaultValue,
  ...props
}: MessageInputProps) {
  const [local, setLocal] = useState(defaultValue ?? "");
  const canSend =
    !props.disabled && !props.readOnly && !!(value ?? local).trim();
  return (
    <div
      className={["celadon-message-input", className].filter(Boolean).join(" ")}
    >
      {leading}
      <div
        className="celadon-message-compose"
        onKeyDown={(e) => messageShortcut(e.nativeEvent, onSend)}
      >
        <textarea
          aria-label={placeholder || "消息"}
          {...props}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={(event) => {
            if (value === undefined) setLocal(event.currentTarget.value);
            props.onChange?.(event);
          }}
          rows={1}
        />
        <button
          type="button"
          aria-label="发送"
          className="celadon-message-send"
          disabled={!canSend}
          hidden={!canSend}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) =>
            sendMessage(
              e.currentTarget.previousElementSibling as HTMLTextAreaElement,
              onSend,
            )
          }
        />
      </div>
    </div>
  );
}

export type NumberPickerProps = Omit<
  ComponentPropsWithoutRef<"div">,
  "children" | "defaultValue"
> & {
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  disabled?: boolean;
  name?: string;
  onValueChange?: (value: number) => void;
};
export function NumberPicker({
  className,
  min,
  max,
  value,
  defaultValue,
  disabled,
  name,
  onValueChange,
  ...props
}: NumberPickerProps) {
  const [local, setLocal] = useState(defaultValue ?? min ?? 0);
  const view = pickerView(value ?? local, min, max);
  const root = useRef<HTMLDivElement>(null);
  const change = useEffectEvent((next: number) => {
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  });
  useEffect(() => bindNumberPicker(root.current!, change), []);
  return (
    <div
      aria-label="数字"
      {...props}
      ref={root}
      className={["celadon-number-picker", className].filter(Boolean).join(" ")}
      role="spinbutton"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      aria-valuemin={view.min}
      aria-valuemax={view.max}
      aria-valuenow={view.now}
    >
      <span aria-hidden="true">
        <span>{view.text}</span>
      </span>
      <span aria-hidden="true">
        <span>{view.text}</span>
      </span>
      {name && (
        <input type="hidden" name={name} value={view.now} disabled={disabled} />
      )}
    </div>
  );
}
