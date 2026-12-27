<div align="center">
  <img src="apps/docs/src/bloom.svg" width="168" alt="" />
  <h1>Celadon UI</h1>
  <p>把 ColorOS 17 的轻盈触感带到 Web。</p>
  <p><strong>React · Solid · Vue</strong></p>
  <p><a href="docs/development.md">本地体验</a> · <a href="docs/registry.md">安装源码</a> · <a href="docs/spec/README.md">设计与规范</a></p>
</div>

从松手时轻轻回弹的按钮，到随切换拉伸的开关，Celadon UI 为三个框架提供一致的视觉和交互，同时保留各自的原生写法。

```tsx
import { Button, Switch } from "@celadon-ui/react";
import "@celadon-ui/react/styles.css";

export function Settings() {
  return (
    <form>
      <Switch name="sync" aria-label="自动同步" defaultChecked />
      <Button type="submit">保存</Button>
    </form>
  );
}
```

**开发预览** · 尚未发布到 npm。可在本地文档站切换框架、试用组件，或通过 shadcn Registry 将源码加入项目。

基于 [UI SDK](https://ui-sdk.dev/) 和 [Tailwind CSS](https://tailwindcss.com/)。感谢 [COUI](https://github.com/suqi8/coui) 与 [Iris UI Kit](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose) 的公开研究。此项目为社区独立实现，与 OPPO 无隶属关系。
