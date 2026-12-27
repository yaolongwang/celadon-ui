# 表单控件

```tsx
<Input aria-label="昵称" placeholder="输入昵称" />
<Textarea aria-label="简介" rows={3} />
<Checkbox defaultChecked>同步照片</Checkbox>
<Slider aria-label="亮度" defaultValue={65} />
<Slider aria-label="级别" min={1} max={5} step={1} defaultValue={3} showTicks />
```

默认非受控：文本为空，复选框未选中，滑块位于最小值。`defaultValue`（复选框用 `defaultChecked`）指定初始值；需要持续控制时改用下表的绑定，不混用两种模式。

| 组件            | React                         | Solid               | Vue               |
| --------------- | ----------------------------- | ------------------- | ----------------- |
| Input、Textarea | `value` + `onChange`          | `value` + `onInput` | `v-model`         |
| Checkbox        | `checked` + `onCheckedChange` | 同 React            | `v-model:checked` |
| Slider          | `value` + `onValueChange`     | 同 React            | `v-model`         |

输入框保留原生输入事件，JSX 从 `event.currentTarget.value` 取文本。Checkbox 的回调直接接收布尔值，文字通过子内容传入。Slider 为水平单滑块，回调接收数字；`min`、`max`、`step` 默认分别为 0、100、1。Vue 的模型更新传递对应值。

用 `name` 参与表单提交，`disabled` 禁用。输入框应关联标签，无文字的复选框和滑块须提供 `aria-label` 或 `aria-labelledby`。滑块的名称和 `aria-describedby` 传给实际接收焦点的范围输入框。自定义类与默认样式共存；键盘焦点可见，按压动画遵循减少动态效果偏好。

## 视觉与验收

- Input、Textarea 正文与占位符同为 16px / 24px，左右留白 16px，单行高度 52px，圆角 16px。聚焦时强调色内描边，`aria-invalid="true"` 时使用错误色，不移动基线；保留原生输入法、选择和多行 `rows` 行为。
- Checkbox 在 24px 图标框内画 18px 圆角方块，圆角 5px，按压提示直径 40px。选中时填色并由短边开始描出 1.33px 的对勾，禁用和只读不响应按压。操作区域至少 44×44px。
- Slider 可见轨道高 20px，圆点静止直径 12px、按压时 16px，端点中心距轨道边缘 10px。按住时轨道内光晕跟随圆点，操作区域至少高 44px。`showTicks` 默认关闭；开启后按现有 `min`、`max`、`step` 绘制直径 6px 的档点，包含首尾，已过档点变白，不改变键盘或表单数值。范围须能整分且为 1 至 100 段，否则省略档点。检查 1–5 档拖动、方向键、禁用、只读、深浅主题和减少动态效果。

依据 [Iris 暗色图册](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/tree/main/docs/media/catalog/dark) 的 540px 宽截图，按约 1.49 图像像素 / dp 折算：TextField 高约 77、左距 24，Checkbox 方块约 27，Slider 轨道高约 30、圆点约 18、档点约 9。参考 [COUI Checkbox](https://github.com/suqi8/coui/blob/HEAD/coui-ui/src/commonMain/kotlin/io/github/suqi8/coui/kmp/basic/Checkbox.kt) 的图标视口和按压范围。Web 保留系统字体与原生输入基线，字型和光栅化随平台变化；Slider 由 SDK 决定吸附取值，不模拟原生惯性与触觉。

[Iris 输入组件源码](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/tree/main/iris-inputs/src/main/kotlin/dev/irisui/inputs) 中的填充框、勾线坐标与光效是细节依据。按 [Slider 动图](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/docs/media/slider.gif) 第 0、1、2、4 帧首条轨道中心行取样，近白区域宽约 15、18、20、21 图像像素（20 fps，触点覆盖和 GIF 量化有误差）。光晕半径 160px，约 100ms 亮起，350ms 熄灭；Web 以裁剪的径向渐变与颜色减淡混合近似。

显示档点时，拖动预览在两档之间按指针位移的 61.5% 跟随，经过档点重新对齐，释放吸附到 SDK 的实际值。该比例只影响视觉，拖动中的回调和表单值仍按原步长取整。减少动态效果时跳过分档追随和过渡。
