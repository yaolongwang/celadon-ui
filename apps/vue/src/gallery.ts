import { createApp, h, ref } from "vue";
import { bindPageStack, Switch, Slider } from "@celadon-ui/vue";
import { gallery } from "../../showcase/gallery";
gallery({
  stack: bindPageStack,
  pending(host, label) {
    let timer: number | undefined;
    const checked = ref(false);
    const loading = ref(false);
    const app = createApp(() =>
      h(Switch, {
        "aria-label": label,
        checked: checked.value,
        loading: loading.value,
        "onUpdate:checked": (next: boolean) => {
          loading.value = true;
          timer = window.setTimeout(() => {
            checked.value = next;
            loading.value = false;
          }, 1600);
        },
      }),
    );
    app.mount(host);
    return () => {
      window.clearTimeout(timer);
      app.unmount();
    };
  },
  toggle(el, label, initial, change, disabled) {
    const app = createApp(() =>
      h(Switch, {
        disabled,
        "aria-label": label,
        defaultChecked: initial,
        "onUpdate:checked": change,
      }),
    );
    app.mount(el);
    return () => app.unmount();
  },
  slider(el, label, max, initial, change) {
    const app = createApp(() =>
      h(Slider, {
        "aria-label": label,
        min: max === 100 ? 0 : 1,
        max,
        defaultValue: initial,
        showTicks: max === 3 || max === 5,
        "onUpdate:modelValue": change,
      }),
    );
    app.mount(el);
    return () => app.unmount();
  },
});
