# 对话框、底部面板、菜单与提示

按[公共 API 规范](api.md)从对应包根（`@celadon-ui/react`、`@celadon-ui/solid`、`@celadon-ui/vue`）具名导入示例中的组件，并在应用入口引入该包的 `styles.css`。下面的结构可直接用于 JSX 或 Vue 模板。

```jsx
<Dialog>
  <DialogTrigger>了解备份</DialogTrigger>
  <DialogContent>
    <DialogTitle>自动备份</DialogTitle>
    <DialogDescription>
      连接无线网络并充电时，设备会备份照片。
    </DialogDescription>
    <DialogFooter>
      <DialogClose>取消</DialogClose>
      <DialogClose>开启</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

```jsx
<BottomSheet>
  <BottomSheetTrigger>查看详情</BottomSheetTrigger>
  <BottomSheetContent>
    <BottomSheetHandle aria-label="调整面板" />
    <BottomSheetTitle>备份详情</BottomSheetTitle>
    <BottomSheetDescription>已备份 126 张照片。</BottomSheetDescription>
    <BottomSheetClose>完成</BottomSheetClose>
  </BottomSheetContent>
</BottomSheet>
```

```jsx
<DropdownMenu>
  <DropdownMenuTrigger>更多操作</DropdownMenuTrigger>
  <DropdownMenuContent align="end">
    <DropdownMenuItem>分享</DropdownMenuItem>
    <DropdownMenuItem disabled>下载</DropdownMenuItem>
    <DropdownMenuItem destructive>删除</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

```jsx
<Popover>
  <PopoverTrigger>查看进度</PopoverTrigger>
  <PopoverContent side="bottom" align="start">
    <PopoverTitle>正在备份</PopoverTitle>
    <PopoverDescription>还有 8 张照片。</PopoverDescription>
    <PopoverClose>收起</PopoverClose>
  </PopoverContent>
</Popover>
```

```jsx
<Tooltip toggleable>
  <TooltipTrigger>备份条件</TooltipTrigger>
  <TooltipContent>需要无线网络和电源。</TooltipContent>
</Tooltip>
```

## 状态与交互

根组件不产生布局元素。默认关闭；非受控时只读取一次 `defaultOpen`。受控时由父级提供 `open`，收到请求后回写下一状态（布尔值）。以 Dialog 为例，其余根的绑定方式相同：

| 框架  | 根组件开始标签                                  |
| ----- | ----------------------------------------------- |
| React | `<Dialog open={open} onOpenChange={setOpen}>`   |
| Solid | `<Dialog open={open()} onOpenChange={setOpen}>` |
| Vue   | `<Dialog v-model:open="open">`                  |

- `Trigger` 和 `Close` 已渲染按钮，传文字或图标，不嵌套按钮。图标按钮提供 `aria-label`。`Content` 自动处理浮层挂载，不要求手写 Portal。使用 `Title` 命名对话框和面板，`Description` 补充描述；没有可见标题时为 `Content` 提供可访问名称。
- Dialog 是模态窗口。打开后焦点进入内容，Tab 在内部循环；关闭按钮、Esc 或按下并松开遮罩关闭，焦点返回触发器。Popover 不锁住页面，支持外部点击、Esc 和关闭按钮；焦点已移至页面其他控件时不抢回焦点。两者的 `Content` 可用 `initialFocus` 和 `finalFocus` 指定焦点目标。
- Tooltip 只放非交互提示。键盘聚焦或悬停显示，移开、失焦或 Esc 关闭，不移动焦点。`delay` 为悬停等待毫秒数（默认 600）；独立帮助按钮可开启 `toggleable`（默认关闭）以支持触屏点按。
- 单个 `DialogClose` 可直接放在内容末尾。两个操作放在 `DialogFooter` 内，取消在前、确认在后，默认同色等宽，空间不足时换行；二者均请求关闭，业务逻辑由调用方绑定。
- BottomSheet 使用 UI SDK Drawer，沿用 Dialog 模态、命名和焦点规则。手柄放在首位并提供可访问名称，向下拖动可关闭，未达关闭条件时弹回；正文滚动不能误关。根默认按内容高度展开。多档示例：React、Solid `snapPoints={[160, "content"]}`，Vue `:snap-points="[160, 'content']"`，内容需高于 160px。默认打开到第一档，可用 `defaultSnapPoint` 改为另一档。多档时按手柄循环，上下箭头逐档移动，Home / End 直达首尾。
- DropdownMenu 用于动作列表，不复用 Popover 的对话框语义。`DropdownMenuContent` 接受 `side`、`align`、`sideOffset`，默认下方起始对齐、相距 8px。菜单从触发器方向弹开，缩放使用周期 0.4 秒、阻尼比 0.8 的弹簧近似，关闭时无过冲；减少动态效果时直接显示和隐藏。方向键导航，Enter 或点击执行 `DropdownMenuItem` 的 `onSelect`（Vue `@select`），默认关闭；`disabled` 项不能执行，`destructive` 标识危险操作。Esc 取消并返回触发器。
- Popover 和 Tooltip 的 `Content` 接受 `side`（`top`、`bottom`、`left`、`right`）、`align`（`start`、`center`、`end`）和 `sideOffset`（像素）。默认分别在下方、上方，居中、间距 4px，空间不足时由 SDK 避让。

## Solid 服务端渲染

使用 `@solidjs/vite-plugin` 的 `solid({ ssr: true })` 编译 JSX，确保解析 `solid` 条件导出。不要让 Node 直接加载 `@ui-sdk/solid` 的默认浏览器构建；如果宿主将依赖外置，请将 `@ui-sdk/solid` 加入 Vite 的 `ssr.noExternal`。

## 外观与验收

遵循[组件样式规范](styles.md)。部件保留 React `className` 或 Solid、Vue `class`。Dialog 桌面居中，视口宽度不超过 640px 时贴近底部并留出安全区。以细亮边、半透明表面与柔和投影区分浮层；不支持背景模糊时使用实色。长内容内部滚动；减少动态效果时取消过渡。验收覆盖受控与非受控开关、键盘焦点往返、外部关闭、窄屏布局、暗色与服务端无 DOM 导入。

按 COUI 的布局与 [Iris 玻璃配方](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-effects/src/main/kotlin/dev/irisui/effects/GlassMaterial.kt) 做 Web 近似，非设备像素承诺。窗口模糊按 480 dpi 折算，先模糊再混色，最后叠加轮廓。对话框最大宽 360px、圆角 45px，操作区外距 16px、间隔 8px、按钮至少 44px 高。底部面板最大宽 540px，顶部圆角 45px，手柄可见条 36×4px，拖动与遮罩同步。菜单宽 168–256px（受可用空间限制）、圆角 28px。比较深浅背景上的模糊、混色与轮廓，检查减少透明度回退实色、强制颜色下的边界和焦点；额外验收面板短拖回弹、长拖关闭、键盘换档和菜单禁用项。
