# 搜索、音乐进度与单选组

```tsx
<SearchBar aria-label="搜索歌曲" placeholder="搜索歌曲" />
<MusicProgress aria-label="播放进度" defaultValue={41} max={214} elapsed="0:41" remaining="-2:53" />
<RadioGroup aria-label="音质" name="quality" defaultValue="high">
  <RadioGroupItem value="high">高清</RadioGroupItem>
  <RadioGroupItem value="lossless">无损</RadioGroupItem>
</RadioGroup>
```

默认非受控，`defaultValue` 只指定初始值。持续控制时，React、Solid 分别按 [Input、Slider 的绑定约定](forms.md) 控制 SearchBar、MusicProgress；RadioGroup 用字符串 `value` 和 `onValueChange`。Vue 均用 `v-model`。支持 `name`、`disabled`，应为搜索框、滑块和组提供可访问名称。

## SearchBar

- 原生单行搜索输入，默认空值，占位文字默认“搜索”。搜索胶囊高 40px，左侧图标 20px；焦点进入时右端收窄并分离出同高的“取消”胶囊，留出 12px 间隙。离开整个组件时合拢，保留输入。
- 有内容才显示“清除”按钮，清空并将焦点交还输入框。“取消”或在输入框按 Escape 清空、退出焦点并通知 `onCancel`（Vue `@cancel`）。只读时不提供清空和取消。
- Enter 退出编辑并保留内容，`onSearch`（Vue `@search`）接收当前字符串；有搜索处理器时不重复提交表单。输入法组字期间不拦截确认或取消。

## MusicProgress

- 单值范围，默认 `min=0`、`max=100`、`step=1`，初始位于最小值。点击定位、拖动和方向键调整。组件不计时；播放位置和可选的 `elapsed`、`remaining` 字符串由播放器更新。时间采用等宽数字，距轨道 8px。
- 参考 [Iris 的音乐进度](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-inputs/src/main/kotlin/dev/irisui/inputs/MusicProgress.kt)：轨道静止 4px、按住 6px。`playing` 默认开启，末端向已播放方向拖出约 110px 的渐宽光锥，最后至多 20% 轨长渐白。拖动时缩短为约 38px 窄光束和 10% 渐白，整行随手指轻移，松手复位。暂停收光但仍可定位，禁用不发光。RTL 镜像。

## RadioGroup

- 默认不选中。每个 RadioGroupItem 的 `value` 必须是组内唯一字符串；子内容即标签，整项可点。组内只选一项，方向键移至下一可用项，禁用项不可选。命名的组通过表单提交选中值。
- 24px 图标区，未选为细环，选中为 20px 强调色圆盘和 12px 白心。按住只显示圆形底光；切换时圆环和圆盘交叉渐变、白心缩放，约 300ms 完成一次 1 → 1.08 → 1 的脉冲。

## 验收

三端分别检查受控回写和非受控初值，搜索输入法、清空与取消、表单隐式提交，音乐轨道端点、暂停后拖动及键盘定位，单选跳过禁用项及表单值。检查明暗主题、键盘焦点和强制颜色；减少动态效果时去掉过渡和跟手位移，保留静态状态反馈。
