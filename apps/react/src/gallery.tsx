import { createRoot } from "react-dom/client";
import { useState } from "react";
import { bindPageStack, Switch, Slider } from "@celadon-ui/react";
import { gallery } from "../../showcase/gallery";
gallery({
  stack: bindPageStack,
  pending(host, label) {
    const root = createRoot(host);
    let timer: number | undefined;
    function Pending() {
      const [enabled, commit] = useState(false);
      const [loading, busy] = useState(false);
      return (
        <Switch
          aria-label={label}
          checked={enabled}
          loading={loading}
          onCheckedChange={(next) => {
            busy(true);
            timer = window.setTimeout(() => {
              commit(next);
              busy(false);
            }, 1600);
          }}
        />
      );
    }
    root.render(<Pending />);
    return () => {
      window.clearTimeout(timer);
      root.unmount();
    };
  },
  toggle(el, label, initial, change, disabled) {
    const root = createRoot(el);
    root.render(
      <Switch
        disabled={disabled}
        aria-label={label}
        defaultChecked={initial}
        onCheckedChange={change}
      />,
    );
    return () => root.unmount();
  },
  slider(el, label, max, initial, change) {
    const root = createRoot(el);
    root.render(
      <Slider
        aria-label={label}
        min={max === 100 ? 0 : 1}
        max={max}
        defaultValue={initial}
        showTicks={max === 3 || max === 5}
        onValueChange={change}
      />,
    );
    return () => root.unmount();
  },
});
