import { createSignal, onCleanup } from "solid-js";
import { render } from "@solidjs/web";
import { Button, Switch } from "@celadon-ui/solid";
import { setup } from "../../showcase/index";

const { primary, secondary, toggle, save, reset, setDark, dark } =
  setup("Solid");

function DarkMode() {
  const [checked, setChecked] = createSignal(dark);
  const restore = () => setChecked(false);
  window.addEventListener("showcase-reset", restore);
  onCleanup(() => window.removeEventListener("showcase-reset", restore));
  return (
    <Switch
      aria-label="深色模式"
      checked={checked()}
      onCheckedChange={(next) => {
        setChecked(next);
        setDark(next);
      }}
    />
  );
}

render(() => <Button onClick={save}>保存设置</Button>, primary);
render(
  () => (
    <Button variant="secondary" onClick={reset}>
      恢复默认
    </Button>
  ),
  secondary,
);
render(() => <DarkMode />, toggle);
