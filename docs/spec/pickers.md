# 消息输入与数字滚轮

```tsx
<MessageInput placeholder="发送消息" onSend={send} />
<NumberPicker aria-label="分钟" max={59} defaultValue={30} />
```

两者默认非受控，`defaultValue` 只指定初值。受控时按[表单](forms.md)中 Textarea 和 Slider 的约定绑定：React、Solid 文本分别用 `value` + `onChange`、`value` + `onInput`，数字用 `value` + `onValueChange(number)`；Vue 均用 `v-model`。支持 `disabled`、`name` 和无障碍名称。

## MessageInput

- 参考 [Iris 消息栏](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-inputs/src/main/kotlin/dev/irisui/inputs/MessageInputBar.kt) 与[图册](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/docs/media/catalog/light/MessageInput.png)：截图中约 65px 高的输入框按约 1.49 倍折为 44px。外间距水平 12px、垂直 8px，部件底部对齐、间隔 8px。可选 `leading`（Vue `#leading`）放附件入口。
- 原生多行框留白水平 16px、垂直 10px，22px 圆角。随自动折行、换行和删除增减高度，超过五行内部滚动。空值与纯空白不显示发送按钮；可编辑且有正文时出现 44px 上箭头按钮。
- 点击发送或按 Enter 通知 `onSend`（Vue `@send`），保留原文和首尾空白，由调用者决定是否清空。Shift+Enter 换行；输入法确认不发送。

## NumberPicker

- 参考 [COUI NumberPicker](https://github.com/suqi8/coui/blob/HEAD/coui-ui/src/commonMain/kotlin/io/github/suqi8/coui/kmp/basic/NumberPicker.kt)：默认宽 80px，三行各 45px；中心 48px 带内为 20px 主文字，带外 16px 弱文字，滚动中按带边裁切。Web 用有界整数，默认 `min=0`、`max=10`，初值为最小值，端点不循环。
- 点击上下行分别减一、加一。鼠标或触摸拖动跟手，向上拖或向下滚动滚轮增大数值。越过半行更新取值，释放后约 300ms 吸附。减少动态效果时立即归位。
- 单一 `spinbutton` 焦点，方向上/右加一，下/左减一，Home/End 到边界，PageUp/PageDown 增减十。变化同步可访问值与表单值，越界不重复通知。

## 验收

三端检查多行撑开、缩回、长文本滚动、受控清空、输入法、空白与禁用；滚轮检查拖动、滚轮、点击、键盘、取消手势、动态边界及受控回写。明暗主题和强制颜色下保持焦点与选中值可辨。
