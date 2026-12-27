import {
  bindNumberPicker,
  messageShortcut,
  pickerView,
  sendMessage,
} from "@internal/shared";
import { createMemo, createSignal, omit, onSettled } from "solid-js";
import type { ComponentProps, JSX } from "@solidjs/web";

export type MessageInputProps = Omit<
  ComponentProps<"textarea">,
  "children" | "rows" | "onSubmit" | "value" | "defaultValue" | "ref"
> & {
  value?: string;
  defaultValue?: string;
  leading?: JSX.Element;
  onSend?: (text: string) => void;
};

export function MessageInput(props: MessageInputProps): JSX.Element {
  const [local, setLocal] = createSignal(props.defaultValue ?? "");
  const canSend = () =>
    !props.disabled && !props.readonly && !!(props.value ?? local()).trim();
  return (
    <div class={["celadon-message-input", props.class]}>
      {props.leading}
      <div
        class="celadon-message-compose"
        onInput={(event) => {
          if (event.target instanceof HTMLTextAreaElement)
            setLocal(event.target.value);
        }}
        onKeyDown={(e) => messageShortcut(e, props.onSend)}
      >
        <textarea
          aria-label={props.placeholder || "消息"}
          {...omit(props, "class", "leading", "onSend", "placeholder")}
          placeholder={props.placeholder ?? "消息"}
          rows={1}
        />
        <button
          type="button"
          aria-label="发送"
          class="celadon-message-send"
          disabled={!canSend()}
          hidden={!canSend()}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) =>
            sendMessage(
              e.currentTarget.previousElementSibling as HTMLTextAreaElement,
              props.onSend,
            )
          }
        />
      </div>
    </div>
  );
}

export type NumberPickerProps = Omit<
  ComponentProps<"div">,
  "children" | "defaultValue" | "ref"
> & {
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  disabled?: boolean;
  name?: string;
  onValueChange?: (value: number) => void;
};
export function NumberPicker(props: NumberPickerProps): JSX.Element {
  const [local, setLocal] = createSignal(props.defaultValue ?? props.min ?? 0);
  const view = createMemo(() =>
    pickerView(props.value ?? local(), props.min, props.max),
  );
  function bind(node: HTMLDivElement) {
    onSettled(() =>
      bindNumberPicker(node, (next) => {
        if (props.value === undefined) setLocal(next);
        props.onValueChange?.(next);
      }),
    );
  }
  return (
    <div
      aria-label="数字"
      {...omit(
        props,
        "class",
        "min",
        "max",
        "value",
        "defaultValue",
        "name",
        "disabled",
        "onValueChange",
      )}
      ref={bind}
      class={["celadon-number-picker", props.class]}
      role="spinbutton"
      tabindex={props.disabled ? -1 : 0}
      aria-disabled={props.disabled ? "true" : undefined}
      aria-valuemin={view().min}
      aria-valuemax={view().max}
      aria-valuenow={view().now}
    >
      <span aria-hidden="true">
        <span>{view().text}</span>
      </span>
      <span aria-hidden="true">
        <span>{view().text}</span>
      </span>
      {props.name && (
        <input
          type="hidden"
          name={props.name}
          value={view().now}
          disabled={props.disabled}
        />
      )}
    </div>
  );
}
