# 按压、回弹与玻璃材质

React、Solid、Vue 的 Button 使用同一套按压逻辑。参数参考 Iris 的 [OnePlus 15 逐帧对比](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose#how-close-is-it-to-the-real-thing) 和 [TouchMotion 测量模型](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-effects/src/main/kotlin/dev/irisui/effects/TouchMotion.kt)，不是官方规范。按 1 dp ≈ 1 CSS px 校准，以下为 Web 目标，不是浏览器实测结果。

## Button、IconButton、FloatingActionButton

- 命中框和焦点环不变，只移动内层表面。每次按下读取未变换的宽高。面积在 20² 到 150² 之间归一化、截断到 [0,1]，以 `3t^(2/3) − 2t` 插值 0.85 到 0.97。长短边比超过 2 时，再和比例 2 到 15 对应的 0.85 到 1 插值取平均。56×56 的目标约 0.91，328×55 约 0.964。
- 触点光参考 COUI `SpotLightShader`，按下定位，跟随、亮起、扩散熄灭分别使用周期与阻尼比 `(0.35, 0.85)`、`(0.15, 1)`、`(0.4, 1)`。将起止半径 100、500 和光高 200 转为相对扩散比例，按 [Iris 光场](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-effects/src/main/kotlin/dev/irisui/effects/Glow.kt) 的强度和半径绘制双层白光。主、次按钮分别为 28%、14%（140px），玻璃和强调色图标分别为 13.5%（140px）、28%（50px），FAB 为 30%（70px）。触点光裁剪在表面内，独立于底部常驻光晕。
- 任一轴移动达到 5 CSS px 后，每轴偏移 `28d / (560 + |d|)`，上限 28px。各轴按 `0.55|d| / (150 + 0.55|d|)` 分配最大伸长量，垂直方向取倒数，按两轴移动距离加权几何平均。45° 不拉伸，较大和较长的按钮形变更小（最大伸长量由 20% 降至最低 3%）。
- 弹簧参数为自然周期（秒）和阻尼比，不是固定播放时长。紧凑 / 宽按钮按下 `(0.25, 1)` / `(0.30, 1)`，松开 `(0.50, 0.4)` / `(0.50, 0.5)`；跟随 `(0.15, 0.85)`，归位 `(0.42–0.45, 0.35)`。回弹中再按从当前位置、速度继续。静止后停止请求帧，卸载清理。
- 仅观察本按钮的主指针、Enter 和空格。键盘光晕居中。松开、取消、失焦时复位；禁用时无反馈。普通按钮与图标按钮移出复位，FAB 可拖出边界，仍按原始命中框处理点击。不主动捕获指针、不阻止默认行为、不生成点击。与 Android 版不同，页面可从按钮上开始滚动。减少动态效果时仅保留静态按压提示。
- 开关支持横向拖动，详见 [Switch](switch.md)。

## 材质

在浮层或工具条上组合 `class="celadon-glass celadon-smooth"`。`--celadon-glass-tint` 为不透明底色，`--celadon-glass-blur` 默认 25px。支持背景模糊时使用半透明底色和边缘光；不支持或要求减少透明度时使用实色。强制颜色模式使用系统色。`celadon-smooth` 不设半径，只在支持 `corner-shape` 时平滑组件已有圆角；胶囊和圆形无需加此类。

## 验收

三端分别检查：按住短、长按钮对比缩放；缓慢横移观察光晕及位移，松手回弹中再次按住；从按钮发起页面滚动，确认取消后复位；边缘点击、键盘和表单提交各触发一次，禁用不触发。检查减少动态效果、强制颜色、深浅主题，及按压中卸载。
