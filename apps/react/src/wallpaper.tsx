import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button, Switch } from "@celadon-ui/react";
import { setup } from "../../showcase/index";

const { primary, secondary, toggle, save, reset, dark, setDark } =
  setup("React");

function ThemeToggle() {
  const [checked, setChecked] = useState(dark);
  useEffect(() => {
    const restore = () => setChecked(false);
    window.addEventListener("showcase-reset", restore);
    return () => window.removeEventListener("showcase-reset", restore);
  }, []);
  return (
    <Switch
      aria-label="深色模式"
      checked={checked}
      onCheckedChange={(next) => {
        setChecked(next);
        setDark(next);
      }}
    />
  );
}

createRoot(primary).render(<Button onClick={save}>保存设置</Button>);
createRoot(secondary).render(
  <Button variant="secondary" onClick={reset}>
    恢复默认
  </Button>,
);
createRoot(toggle).render(<ThemeToggle />);
