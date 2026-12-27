import { render } from "@solidjs/web";
import { createSignal, onCleanup } from "solid-js";
import { bindPageStack, Switch, Slider } from "@celadon-ui/solid";
import { gallery } from "../../showcase/gallery";
gallery({
  stack: bindPageStack,
  pending: (host, label) =>
    render(() => {
      let timer: number | undefined;
      const [enabled, commit] = createSignal(false);
      const [loading, busy] = createSignal(false);
      onCleanup(() => window.clearTimeout(timer));
      return (
        <Switch
          aria-label={label}
          checked={enabled()}
          loading={loading()}
          onCheckedChange={(next) => {
            busy(true);
            timer = window.setTimeout(() => {
              commit(next);
              busy(false);
            }, 1600);
          }}
        />
      );
    }, host),
  toggle: (el, label, initial, change, disabled) =>
    render(
      () => (
        <Switch
          disabled={disabled}
          aria-label={label}
          defaultChecked={initial}
          onCheckedChange={change}
        />
      ),
      el,
    ),
  slider: (el, label, max, initial, change) =>
    render(
      () => (
        <Slider
          aria-label={label}
          min={max === 100 ? 0 : 1}
          max={max}
          defaultValue={initial}
          showTicks={max === 3 || max === 5}
          onValueChange={change}
        />
      ),
      el,
    ),
});
