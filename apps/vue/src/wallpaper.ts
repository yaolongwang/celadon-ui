import { createApp, h, ref } from "vue";
import { Button, Switch } from "@celadon-ui/vue";
import { setup } from "../../showcase/index";

const { primary, secondary, toggle, save, reset, dark, setDark } = setup("Vue");
const checked = ref(dark);
window.addEventListener("showcase-reset", () => {
  checked.value = false;
});

createApp(() => h(Button, { onClick: save }, () => "保存设置")).mount(primary);
createApp(() =>
  h(Button, { variant: "secondary", onClick: reset }, () => "恢复默认"),
).mount(secondary);
createApp(() =>
  h(Switch, {
    "aria-label": "深色模式",
    checked: checked.value,
    "onUpdate:checked": (next: boolean) => {
      checked.value = next;
      setDark(next);
    },
  }),
).mount(toggle);
