# 分段标签、底部导航、大标题与折叠面板

## Tabs

```tsx
<Tabs>
  <TabsList aria-label="照片分类">
    <TabsTrigger value="all">全部</TabsTrigger>
    <TabsTrigger value="starred">收藏</TabsTrigger>
  </TabsList>
  <TabsContent value="all">所有照片</TabsContent>
  <TabsContent value="starred">已收藏的照片</TabsContent>
</Tabs>
```

同组触发器用唯一字符串 `value` 与内容一一配对。列表应通过 `aria-label` 或 `aria-labelledby` 命名。默认选中首个可用项，可用 `defaultValue="starred"` 指定初始项。左右方向键移动焦点并自动切换，跳过 `disabled` 项。设置 `activation="manual"` 后用 Enter 或空格确认。

分段轨道高 40px，内缩 4px，选中块高 32px。标签保持同色；切换时前缘先走、后缘跟进，向左时交换两边的速度。按住可用项时轨道轻微收缩，不改变布局占位。窄屏内容放不下时保留横向滚动。

## BottomNavigation

```tsx
<Tabs defaultValue="photos">
  <TabsContent value="photos">所有照片</TabsContent>
  <TabsContent value="albums">我的相册</TabsContent>
  <BottomNavigation aria-label="图库">
    <BottomNavigationItem value="photos">照片</BottomNavigationItem>
    <BottomNavigationItem value="albums">相册</BottomNavigationItem>
  </BottomNavigation>
</Tabs>
```

用于同页切换面板，不是跨页链接。在一个 `Tabs` 内用它替代 `TabsList`，`BottomNavigationItem` 的值、禁用和键盘行为与 `TabsTrigger` 相同。建议在文字前传一个继承 `currentColor` 的装饰性 SVG（`aria-hidden="true"`），图标 24px。选中项加深前景，可通过 `[aria-selected="true"]` 切换自备图标；不绘制第二层选中胶囊。玻璃条高 56px，距滚动容器底部 16px，考虑安全区；放在面板之后，所在 `Tabs` 应覆盖整个内容高度。

两种列表未溢出时，主指针从可用项横移至少 5px 可滑过选择；进入新项时通过其按钮点击交给 SDK 处理，已选中或禁用的项不重复触发。普通轻触保留 Web 点击时机，纵向滚动、取消或失焦停止跟踪；列表横向溢出时不抢原生滚动。验收时检查跨过禁用项、拖回原项、释放不误选和受控回写。

## LargeTitle

```tsx
<div className="photo-scroll">
  <LargeTitle title="照片">
    <button type="button">选择</button>
  </LargeTitle>
  <PhotoList />
</div>
```

把标题放在滚动容器的第一项（例如 `.photo-scroll { height: 400px; overflow: auto }`），操作按钮作为子内容放在行末。顶部栏高 52px，左右留白 16px。32px 大标题上移淡出，滚动前 6px 渐显玻璃底，滚动 40–72px 时小标题淡入，回滚恢复。只暴露一个可访问的一级标题，长标题单行省略，不遮挡操作。

也可传 `scrollProgress={offset / 72}`（Vue `:scroll-progress="offset / 72"`）由外部滚动状态控制，值限制在 0–1。检查 0、0.5、1、超出范围、回滚和标题更新。

## Accordion

```tsx
<Accordion>
  <AccordionItem value="sync">
    <AccordionTrigger>照片何时同步？</AccordionTrigger>
    <AccordionContent>连接无线网络后自动同步。</AccordionContent>
  </AccordionItem>
</Accordion>
```

`AccordionItem` 的 `value` 在组内唯一。触发按钮自带标题层级和展开箭头，内部不要嵌套按钮。默认全部收起，一次展开一项，再次点击可收起。用 `defaultValue={["sync"]}` 指定初始展开项；用 `multiple` 允许同时展开多项。可在组或单项上设置 `disabled`。

## 状态与样式验收

两组组件默认由 UI SDK 管理状态，`defaultValue` 仅初始化时生效。受控用法在根组件传 `value` 和 `onValueChange`（React、Solid），或绑定 `v-model:value`（Vue）。回调首参是新的选中值（Tabs：`string | null`，`null` 表示无选中项）或展开值数组（Accordion：`string[]`，单开模式也用数组）；由调用方回写。原生点击事件不代表值已改变。

- 分段胶囊跟随 SDK 测量的选中项；底部导航检查深浅色、按压光晕及滚动时的粘附位置。折叠组使用圆角表面、内缩分隔线及随展开状态旋转的箭头。
- 三端都检查键盘焦点、禁用态、触发器与面板的无障碍关联、减少动态效果偏好，以及自定义 `className`（React）或 `class`（Solid、Vue）是否保留。
