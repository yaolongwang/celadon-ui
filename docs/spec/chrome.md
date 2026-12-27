# 顶部栏、分组标题与浮动工具栏

```tsx
<TopBar title="照片" subtitle="共 12 张" onBack={goBack}>
  <TextButton onClick={select}>选择</TextButton>
</TopBar>
<SectionHeader title="最近添加">
  <TextButton onClick={showAll}>全部</TextButton>
</SectionHeader>
<FloatingToolbar aria-label="照片操作" maxVisible={3} onAction={run} items={[
  { value: "share", label: "分享", priority: 2 },
  { value: "copy", label: "复制" },
  { value: "edit", label: "编辑", priority: 1 },
  { value: "delete", label: "删除", disabled: true },
]} />
```

## TopBar、SectionHeader 与 TextButton

- `TopBar` 是 52px 的紧凑页头，显示一级标题 `title` 和可选副标题 `subtitle`。提供 `onBack`（Vue `@back`）才显示「返回」按钮；不操作浏览器历史。`SectionHeader` 显示二级标题。两者均将子内容（Vue 默认插槽）排在行末，长标题单行省略。
- `TextButton` 使用强调色文字和透明底。保留原生 `type`（默认 `button`）、`disabled` 和点击事件，按下只移动内层，不改变命中框。

## FloatingToolbar

- 操作项用唯一字符串 `value` 标识，`label` 为完整名称。提供装饰性 `icon` 节点时图标在上、文字在下；不传则仅显示文字。直接触发和菜单选择均以 `onAction(value)`（Vue `@action`）通知一次；`disabled` 项不可执行。
- 参照 [Iris FloatingToolbar](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-popups/src/main/kotlin/dev/irisui/popups/FloatingToolbar.kt)，图文胶囊高 56px、图标 24px、标签 10px，每项 72px；左右各留 16px，胶囊内侧各留 8px。全为文字时采用 COUI 紧凑高度 44px。工具栏由父布局定位。`maxVisible` 默认 6，至少 1，包含「更多」。容器不足或超出上限时先收起较小的 `priority`（默认 0），同权从末尾收起。可见项与菜单内部均按传入顺序排列。全部放得下时不显示「更多」。
- 验收：示例在空间充足时显示「分享、编辑、更多」，菜单有「复制、删除」。缩窄容器至只能容纳更多，再放宽，检查操作可达且顺序恢复。验证方向键、Enter、Esc 及焦点返回、外部关闭；检查禁用项、深浅主题、减少动态效果、长文案和自定义类名。
