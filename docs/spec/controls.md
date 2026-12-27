# 按钮与开关

参数参考 [COUI](https://github.com/suqi8/coui) 和 [Iris](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose) 的社区测量，不代表 OPPO 官方规范。按 1 dp 对 1 CSS px 试校。

- 三种按钮均使用 UI SDK Button，默认 `type="button"`，允许显式提交。保留原生点击、禁用、类名和可访问名称，共享[按压反馈](motion.md)。
- Button：使用 [Iris 独立操作胶囊](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-buttons/src/main/kotlin/dev/irisui/buttons/Buttons.kt) 的 50px 最小高度、水平和垂直内边距 28、12px，字级 17/22px；保留 COUI 的 132px 最小宽度。`variant` 为 `default`（默认，强调色）或 `secondary`（中性）。
- IconButton：40px 圆形图标按钮，默认 `secondary` 为中性玻璃，`default` 为带底部光晕的强调色渐变。图标通过子节点或默认插槽提供，使用 `aria-label` 或 `aria-labelledby` 命名。
- FloatingActionButton：参考 [Iris Fab](https://github.com/Markus-Q/ColorOS-17-Jetpack-Compose/blob/main/iris-buttons/src/main/kotlin/dev/irisui/buttons/Fab.kt) 的 56px 圆形，强调色渐变和常驻同色光晕随表面运动；图标同 IconButton 传入，图形 26px。提供 `label` 时默认展开成文字胶囊，字级 15/20px，末端内边距 22px。外部设置 `expanded=false` 折叠为图标，不代表打开菜单。检查折叠前后名称和焦点不变、无文字时仍是圆形；无 `label` 时需另行提供可访问名称。
- Switch 支持横向拖动，详见 [Switch](switch.md)。
- 均支持深浅色、可见键盘焦点及减少动态效果。验证指针和键盘切换、受控更新、禁用不响应、表单行为以及三个框架的视觉一致性。
