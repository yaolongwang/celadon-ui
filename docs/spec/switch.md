# Switch 开关

保留 [基础控件](controls.md) 的受控、非受控、禁用、键盘与表单约定。轨道 44×24，白色圆点直径 18、边距 3、行程 20，命中区域 44×44。颜色随进度在关闭底色和强调色间混合；按住叠加 20% 白，不在轨道外绘制光斑。

- 点击、空格和外部更新：以开启进度计，圆点宽度在 34.7% 行程达到 23.4，随后复圆，越过终点时微压缩。RTL 镜像。
- 主指针水平位移达到 5 CSS px 后转为拖动；从初始端点按相对位移移动，在两端截断。拖动及释放吸附时不拉伸。慢放按最近端决定，过半开启；快速甩动按末段速度方向决定，阈值约 629 CSS px/s。向原端拖动不切换。纵向滚动、指针取消、失焦或捕获丢失均不提交。禁用和只读不响应拖动。
- 释放需改变状态时只走一次 SDK 激活；受控方拒绝时回到实际值，不直接写 ARIA 或隐藏字段。减少动态效果时去掉弹跳与形变，保留直接拖动。验收三端分别覆盖跨界拖动、折返、取消、键盘、连续点击、RTL、表单提交和重置。

## 等待结果

`loading` 是外部控制的布尔值，默认关闭。例如 `<Switch name="sync" checked={enabled} loading={saving} onCheckedChange={save} />`。等待时保留焦点、当前值与表单字段，标记 `aria-busy="true"` 并临时只读，不接受点击、空格或拖动切换。上层仍可更新 `checked`；等待结束后恢复原先的只读或可交互状态。显式 `disabled` 仍按照禁用字段处理。

按 [Iris Switch 的等待态](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-inputs/src/main/kotlin/dev/irisui/inputs/Switch.kt) 校准：白点在中心缩小，270° 白色渐变圆弧从半径的一半放大，最终外径 18px、线宽 2px，每圈 800ms；进入 500ms，退出 150ms。Web 用渐变与蒙版近似描边，放大时线宽随之缩放。减少动态效果时显示静止圆弧。三端分别验收：等待期间无切换通知，已开启的具名开关仍可提交，结束后可继续交互。

## 校准依据与边界

[Iris 暗色图册](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/docs/media/catalog/dark/Switch.png) 宽 540，列表轨道约 65×36、白点约 27，对应约 1.49 图像像素 / dp。按 1 dp ≈ 1 CSS px，采用 [COUI SwitchMotion](https://github.com/suqi8/coui/blob/HEAD/coui-ui/src/commonMain/kotlin/io/github/suqi8/coui/kmp/basic/Switch.kt) 的形变和速度换算 `(1000 / 3.5) × 44 / 20`。Web 以 CSS 采样曲线近似弹簧，不保留中断速度；使用固定手势阈值、释放即提交，不模拟 Android 触觉或取消后自动吸附提交。

[Iris 动图](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/docs/media/switch.gif) 第一行白点中心横截面第 0、1、2、5、7 帧约为 23、27、27、23、22 图像像素（20 fps，近白阈值 RGB 各通道 >225）。[Iris](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-inputs/src/main/kotlin/dev/irisui/inputs/Switch.kt) 用双边弹簧相差 29ms，拖动过中点即通知；这里采用 COUI 按位置形变与释放判定，避免折返途中多次提交表单。
