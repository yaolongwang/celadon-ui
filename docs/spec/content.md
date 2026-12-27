# 内容与反馈组件

普通内容放入卡片，设置项使用分组列表。以下示例从各框架包根入口按名称导入组件，并已加载公共样式。

```jsx
<ListGroup aria-label="照片">
  <ListItem arrow>
    <ListItemIcon aria-hidden="true">
      <img src="/album.svg" alt="" />
      <Badge dot />
    </ListItemIcon>
    <div>
      <a href="/albums">共享相册</a>
      <small>最近更新于今天</small>
    </div>
    <ListItemTrailing>3 张照片</ListItemTrailing>
  </ListItem>
  <ListItem>
    <Avatar aria-hidden="true">林</Avatar>
    <div>
      林晓<small>未读邀请</small>
    </div>
    <Badge>3</Badge>
  </ListItem>
</ListGroup>
```

React、Solid 使用子节点，Vue 使用默认插槽。原生属性、事件、样式和自定义类传给根元素。所有组件均可直接服务端渲染，不读取屏幕尺寸或生成随机 ID。

## 内容

- `Card` 渲染 `div`，提供表面色和 16px 内边距。直接放入的普通 `ul`、`ol` 不带默认间距和标记。卡片和列表使用连续圆角，不支持时回退到圆弧。
- `ListGroup` 本身是带背景的 `ul`，不必再套卡片。行间细线从上一行的标题起点到距尾端 16px，末行无线；按住可操作行时，行底色变化、相邻细线淡出。
- `ListItem` 渲染 `li`，仍可放在普通 `ul` 或 `ol` 中。行高至少 54px，分组内水平留白 16px。直接子元素 `div` 占剩余宽度，可放 `small` 作为说明，长文本换行。`ListItemIcon` 为 24px 的前置图标容器，可放图像和叠加徽标。`ListItemTrailing` 为尾部状态，过长时单行省略。两个容器均为 `span`。
- `arrow` 在行尾绘制随阅读方向翻转的装饰箭头，不会把 `li` 变成按钮。跳转行在标题中放一个原生链接，链接热区扩展到整行；这种行内不要再嵌入其他操作。其他行的交互由行内控件承担。`aria-disabled="true"` 仅调整行的外观和语义，使用者还需禁用相应控件。
- `Avatar` 渲染圆形 `span`，放简称或 `<img src="/lin.jpg" alt="林晓" />`。图片填满并居中裁切；旁边已有姓名时用空 `alt`，装饰性简称加 `aria-hidden="true"`。
- `Badge` 渲染红色 `span`，最小 16px，内容为短标签或计数，传入 `0` 仍可见。`dot` 只显示 6px 红点，不显示子节点。未读等信息需另有文字说明，不能仅依赖颜色。
- `Separator` 渲染 `hr`，用于主题分隔。纯视觉的分隔线加 `aria-hidden="true"`。

## 反馈

```jsx
<Spinner aria-label="正在读取照片" />
<ProgressRing aria-label="照片同步" value={64} max={100} />
<Progress aria-label="等待同步" />
<Skeleton />
```

Vue 中上例的数值写作 `:value="64" :max="100"`。

- `Spinner` 是包含装饰图形的 `span`，默认 24px，270° 圆头弧每秒转一圈。有 `aria-label` 或 `aria-labelledby` 时默认使用 `role="status"`，已有可见加载文案时省略名称。通过 `font-size` 调整大小。
- `Progress` 使用原生 `progress`。8px 高的圆角轨道内，已知进度的填充前缘为直线，未知进度以 30% 宽的色块沿阅读方向扫过。省略 `value` 表示进度未知；`value={0}` 表示已知且尚未开始。`max` 默认为 HTML 规定的 `1`，应大于零。使用者更新 `value`，百分比场景需明确 `max={100}`。用 `label` 或 ARIA 为它命名。
- `ProgressRing` 是 `role="progressbar"` 的 SVG，用 ARIA 命名。数值约定同 `Progress`，非正或非有限 `max` 按 1，非有限 `value` 按未知。默认 48px、线宽 4px，从正上方顺时针填充；可视值和 `aria-valuenow` 都限制在 0 到 `max`，零值只有轨道。未知时省略 `aria-valuenow`，显示每秒旋转、弧长在 60° 到 120° 间变化的弧线。
- `Skeleton` 是默认对辅助技术隐藏的空 `span`，占一行高度，宽高和圆角用 CSS 调整。在实际加载区域上设置 `aria-busy`，完成后移除占位并更新该状态。

减少动态效果时，旋转、扫光和未知进度动画停止；已知进度仍按原生数值显示。组件不安排定时器，也不自行决定何时加载结束。

## 验收

三端检查明暗主题、RTL、窄屏长标题与尾部省略、单行组和带图标组的分隔线、键盘聚焦及按压链接。检查数字零与红点切换，进度未知、零、半满、超上限及动态更新，核对读屏语义、减少动态效果和强制颜色。SSR 保持原有类名、子节点和原生 `progress` 属性。
