# 服务端渲染（SSR）

在仓库根目录安装工作区依赖后，先构建组件包，再运行测试：

```sh
pnpm run build
bun test tests/ssr.test.ts
```

测试从各框架的预览应用解析 `@celadon-ui/*` 公共入口，读取已构建的包，不直接导入组件源码。若修改了组件或导出列表，请重新构建；旧产物可能缺少组件或掩盖回归。

## 验证范围

React、Vue 和 Solid 2 分别使用同一组 HTML 断言，不要求属性顺序、布尔属性写法或框架注释完全一致。

| 组件                          | 检查项                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------- |
| Button                        | 原生按钮、默认 `type="button"`、文本中的 `<` 已转义                             |
| Switch                        | `role="switch"`；打开和关闭时，`aria-checked` 与表单复选框的 `checked` 状态一致 |
| Card、Avatar、Badge、ListItem | 子文本与对应的 CSS 类名                                                         |
| Separator、Skeleton、Spinner  | 原生分隔线、骨架屏隐藏语义、带标签的加载指示器具有 `status` 角色                |
| Progress                      | 原生进度元素及其 `value`、`max`                                                 |

React 使用 `react-dom/server`，Vue 使用 `vue/server-renderer`。两者都调用 `renderToString`。

Solid 2 包保留 JSX，需要让服务端构建工具编译，不能按普通 JavaScript 直接加载。测试使用 `@solidjs/vite-plugin` 的 `solid({ ssr: true })`，在 Vite 的默认服务端解析条件上增加 `solid`，并用 `ssr.noExternal` 把 `@celadon-ui/solid` 留在编译流程内。组件、`solid-js` 和 `@solidjs/web` 通过同一个 SSR runner 加载，再调用 `createComponent` 和 `renderToString`。Vite 仅在中间件模式运行，不监听端口，测试结束时关闭。

## 水合边界

另运行 `bun tests/preview.ts` 验证三端 Switch 的浏览器水合：动态编译消费端入口，确认原始 DOM 节点未被替换、无水合错误、点击后可访问状态改变。Solid 2 测试使用 `generateHydrationScript()` 提供引导脚本，宿主框架已提供该脚本时不应重复注入。

此项不覆盖其他组件的水合、流式渲染或所有 SSR 框架。服务端与客户端首屏应使用相同的初始属性和内容；例如，开关状态若来自浏览器存储，应在水合后再更新。
