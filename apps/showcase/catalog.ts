// Shared, executable examples use matching IDs in each framework's preview app.
export const groups = {
  导航: [
    "bottom-navigation",
    "top-bar",
    "large-title",
    "tabs",
    "floating-toolbar",
  ],
  按钮: ["button", "icon-button", "floating-action-button", "text-button"],
  表单: [
    "switch",
    "checkbox",
    "radio-group",
    "slider",
    "input",
    "textarea",
    "search-bar",
    "message-input",
    "number-picker",
  ],
  内容: [
    "card",
    "list-item",
    "list-group",
    "section-header",
    "accordion",
    "avatar",
    "badge",
    "separator",
  ],
  反馈: ["progress", "progress-ring", "music-progress", "spinner", "skeleton"],
  浮层: ["dialog", "bottom-sheet", "dropdown-menu", "popover", "tooltip"],
};
export const catalog = {
  "bottom-navigation": [
    "底部导航",
    "滑动切换照片分类，选中的图标和文字直接着色。",
    `<Tabs defaultValue="photos">
  <TabsContent value="photos">照片</TabsContent>
  <TabsContent value="albums">相册</TabsContent>
  <BottomNavigation aria-label="主导航">
    <BottomNavigationItem value="photos">照片</BottomNavigationItem>
    <BottomNavigationItem value="albums">相册</BottomNavigationItem>
  </BottomNavigation>
</Tabs>`,
    "navigation",
    "导航与内容共用 Tabs 状态。图标可放在文字前。",
  ],
  "top-bar": [
    "顶部栏",
    "紧凑标题栏与返回、辅助操作。",
    '<TopBar title="相册" subtitle="12 张"><TextButton>选择</TextButton></TopBar>',
    "chrome",
    "通过 onBack 处理返回，默认插槽放置页面操作。",
  ],
  "large-title": [
    "大标题",
    "在示例中向上滚动，观察标题如何折入顶栏。",
    '<LargeTitle title="相册" />',
    "navigation",
    "放在可滚动容器的开头，或使用 0 到 1 的 scrollProgress。",
  ],
  "floating-toolbar": [
    "浮动工具栏",
    "将高优先级操作保留在胶囊中，其余收进更多菜单。",
    `<FloatingToolbar items={[{value:'share',label:'分享'}, {value:'edit',label:'编辑'}]} />`,
    "chrome",
    "通过 onAction 接收选中项的 value。maxVisible 包含更多入口。",
  ],
  "icon-button": [
    "图标按钮",
    "按住并拖动圆形玻璃表面，观察光晕与回弹。",
    '<IconButton aria-label="添加">＋</IconButton>',
    "button",
    "提供 aria-label 描述动作。图标放到子内容中。",
  ],
  "floating-action-button": [
    "悬浮按钮",
    "轻触在圆形与展开的胶囊之间切换。",
    '<FloatingActionButton label="新建相册">＋</FloatingActionButton>',
    "button",
    "用 expanded 控制是否显示文字，折叠时仍保留可访问名称。",
  ],
  "text-button": [
    "文字按钮",
    "用于轻量的文本操作。",
    "<TextButton>收藏</TextButton>",
    "chrome",
    "和原生按钮一样接受点击、禁用和键盘操作。",
  ],
  "search-bar": [
    "搜索栏",
    "聚焦后分出取消按钮，输入关键字过滤歌曲。",
    '<SearchBar aria-label="搜索歌曲" placeholder="搜索歌曲" />',
    "interactive",
    "提交时 onSearch 收到查询文本，取消时触发 onCancel。",
  ],
  "message-input": [
    "消息栏",
    "输入多行内容，输入区随文字增加而增高。",
    '<MessageInput placeholder="发送消息" />',
    "pickers",
    "Enter 发送，Shift + Enter 换行。onSend 传回原文，由应用决定何时清空。",
  ],
  "number-picker": [
    "数字滚轮",
    "上下滚动或使用方向键选择分钟数。",
    '<NumberPicker aria-label="分钟" min={0} max={59} defaultValue={30} />',
    "pickers",
    "数值受 min、max 限制。Vue 可使用 v-model。",
  ],
  "music-progress": [
    "音乐进度",
    "拖动定位播放位置，光束跟随位置变化。",
    '<MusicProgress aria-label="播放进度" defaultValue={41} max={214} elapsed="0:41" remaining="-2:53" />',
    "interactive",
    "与 Slider 使用相同的数字值约定。通过 playing 控制播放光效。",
  ],
  "radio-group": [
    "单选组",
    "一组设置中仅选择一种音质。",
    `<RadioGroup aria-label="音质" defaultValue="high">
  <RadioGroupItem value="high">高清</RadioGroupItem>
  <RadioGroupItem value="lossless">无损</RadioGroupItem>
</RadioGroup>`,
    "interactive",
    "每个选项的 value 是唯一字符串，name 用于表单提交。",
  ],
  "progress-ring": [
    "环形进度",
    "在有限的空间中显示操作进度。",
    '<ProgressRing aria-label="同步进度" value={64} max={100} />',
    "content",
    "省略 value 表示进度未知；max 默认为 1。",
  ],
  "list-group": [
    "分组列表",
    "把相关设置放在同一个连续曲率的表面内。",
    `<ListGroup>
  <ListItem><div>自动同步</div><Switch aria-label="自动同步" /></ListItem>
  <ListItem arrow><div>更多设置</div></ListItem>
</ListGroup>`,
    "content",
    "每行可组合 ListItemIcon、主副标题及 ListItemTrailing。",
  ],
  "section-header": [
    "分组标题",
    "用次级文字标识相关内容，右侧可以放操作。",
    '<SectionHeader title="最近"><TextButton>全部</TextButton></SectionHeader>',
    "chrome",
    "与 ListGroup 并列放置，不嵌入列表内。",
  ],
  "bottom-sheet": [
    "底部面板",
    "从底部展开，可拖动调整高度或向下关闭。",
    `<BottomSheet>
  <BottomSheetTrigger>相册设置</BottomSheetTrigger>
  <BottomSheetContent>
    <BottomSheetHandle aria-label="调整面板" />
    <BottomSheetTitle>相册设置</BottomSheetTitle>
    <BottomSheetDescription>设置相册共享方式。</BottomSheetDescription>
    <BottomSheetClose>完成</BottomSheetClose>
  </BottomSheetContent>
</BottomSheet>`,
    "overlays",
    "拖动顶部手柄，或用键盘在 snapPoints 定义的停靠位置之间移动。",
  ],
  "dropdown-menu": [
    "弹出菜单",
    "从触发位置展开菜单，使用方向键移动并按回车选择。",
    `<DropdownMenu>
  <DropdownMenuTrigger>排序方式</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>拍摄时间</DropdownMenuItem>
    <DropdownMenuItem>文件名</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>`,
    "overlays",
    "通过 onSelect 处理选择。危险操作可使用 destructive。",
  ],
  button: [
    "按钮",
    "按下时，表面跟随指尖轻微移动。松开后回弹，点击区域保持不变。",
    "<Button>保存</Button>",
    "button",
    'variant="secondary" 用于次要操作。默认为普通按钮，在表单中显式指定 type="submit"。',
  ],
  switch: [
    "开关",
    "即时开启或关闭一项设置。轻触轨道或聚焦后按空格键切换。",
    '<Switch aria-label="自动同步" defaultChecked />',
    "switch",
    "使用 defaultChecked 设置初始值；受控时用 checked 与 onCheckedChange，Vue 使用 v-model:checked。",
  ],
  input: [
    "输入框",
    "输入单行文本。优先关联可见标签，不用占位符代替名称。",
    '<Input aria-label="昵称" placeholder="输入昵称" />',
    "forms",
    "支持原生输入属性和表单。React 使用 onChange，Solid 使用 onInput，Vue 使用 v-model。",
  ],
  textarea: [
    "多行输入",
    "为描述、备注等较长内容提供输入区域。",
    '<Textarea aria-label="简介" placeholder="写一段相册简介" />',
    "forms",
    "通过 rows 指定初始行数。用 name 提交字段，disabled 禁用编辑。",
  ],
  checkbox: [
    "复选框",
    "独立选择一项或多项内容。点击文字也能切换。",
    "<Checkbox defaultChecked>同步照片</Checkbox>",
    "forms",
    "使用 checked、onCheckedChange 控制状态；Vue 使用 v-model:checked。",
  ],
  slider: [
    "滑块",
    "拖动滑块或用方向键调整一个范围内的数值。",
    '<Slider aria-label="亮度" defaultValue={65} />',
    "forms",
    "min、max、step 默认为 0、100、1。value 是数字，Vue 使用 v-model。",
  ],
  card: [
    "卡片",
    "使用连续圆角表面承载一组相关内容。",
    "<Card>共享相册</Card>",
    "content",
    "将信息和相关操作放入子内容。通过 class 调整宿主布局。",
  ],
  "list-item": [
    "列表项",
    "把头像、主要文字和尾部状态排列在同一行。",
    "<ul>\n  <ListItem><Avatar>林</Avatar><div>林晓</div><Badge>3</Badge></ListItem>\n</ul>",
    "content",
    "渲染为 li，应放在 ul 或 ol 内。",
  ],
  avatar: [
    "头像",
    "展示照片或文字头像。",
    "<Avatar>林</Avatar>",
    "content",
    "图片使用带有 alt 的 img；相邻已有姓名时可用 aria-hidden 避免重复朗读。",
  ],
  badge: [
    "徽标",
    "显示简短状态或未读数量。",
    "<Badge>已同步</Badge>",
    "content",
    "用文本直接表达状态，不要只靠颜色传递含义。",
  ],
  separator: [
    "分隔线",
    "在相邻的内容组之间建立轻量分隔。",
    "<Separator />",
    "content",
    "用于内容分组，不作为可交互控件。",
  ],
  spinner: [
    "加载指示",
    "在任务时长未知时提供等待反馈。",
    '<Spinner aria-label="正在同步" />',
    "content",
    "旁边已有状态文字时可以省略 aria-label。",
  ],
  skeleton: [
    "骨架屏",
    "在内容加载时预留空间，减轻布局跳动。",
    "<Skeleton />",
    "content",
    "骨架本身为装饰，请在实际内容容器中表达加载状态。",
  ],
  progress: [
    "进度条",
    "显示任务的完成比例。",
    '<Progress aria-label="同步进度" value={64} max={100} />',
    "content",
    "若已知总量，使用 value 和 max。值为 0 时仍表示确定进度。",
  ],
  tabs: [
    "分段标签",
    "在同一上下文中切换不同内容。",
    `<Tabs defaultValue="all">
  <TabsList aria-label="照片范围">
    <TabsTrigger value="all">全部</TabsTrigger>
    <TabsTrigger value="starred">收藏</TabsTrigger>
  </TabsList>
  <TabsContent value="all">128 张照片</TabsContent>
  <TabsContent value="starred">12 张照片</TabsContent>
</Tabs>`,
    "navigation",
    "触发器与对应内容使用一致的 value。",
  ],
  accordion: [
    "折叠面板",
    "按需展开和收起详细说明。",
    `<Accordion>
  <AccordionItem value="sync">
    <AccordionTrigger>如何同步照片？</AccordionTrigger>
    <AccordionContent>在相册设置中开启自动同步。</AccordionContent>
  </AccordionItem>
</Accordion>`,
    "navigation",
    "默认收起，multiple 允许同时展开多项。",
  ],
  dialog: [
    "对话框",
    "在当前界面上集中处理一项任务。宽屏居中，窄屏靠底。",
    `<Dialog>
  <DialogTrigger>查看详情</DialogTrigger>
  <DialogContent>
    <DialogTitle>共享相册</DialogTitle>
    <DialogDescription>只有受邀成员可以查看和添加照片。</DialogDescription>
    <DialogFooter>
      <DialogClose>取消</DialogClose>
      <DialogClose>知道了</DialogClose>
    </DialogFooter>
  </DialogContent>
</Dialog>`,
    "overlays",
    "Trigger 与 Close 已包含按钮。提供标题供读屏软件使用。",
  ],
  popover: [
    "气泡卡片",
    "在触发元素附近显示补充信息或简短操作。",
    `<Popover>
  <PopoverTrigger>同步状态</PopoverTrigger>
  <PopoverContent>
    <PopoverTitle>同步完成</PopoverTitle>
    <PopoverDescription>已备份全部 128 张照片。</PopoverDescription>
    <PopoverClose>知道了</PopoverClose>
  </PopoverContent>
</Popover>`,
    "overlays",
    "按 Escape 或点击外部即可收起。",
  ],
  tooltip: [
    "文字提示",
    "悬停、聚焦或轻触查看补充说明。",
    `<Tooltip toggleable>
  <TooltipTrigger>原图</TooltipTrigger>
  <TooltipContent>保留照片的原始画质</TooltipContent>
</Tooltip>`,
    "overlays",
    "触屏场景使用 toggleable。必要信息应直接显示在页面上。",
  ],
} as const;
export type Id = keyof typeof catalog;
export const ids = Object.values(groups).flat() as Id[];
export const title = (id: string) =>
  id
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join("");
export function code(id: Id, framework: string) {
  const markup = catalog[id][2];
  const names = [
    ...new Set([...markup.matchAll(/<([A-Z]\w*)/g)].map((m) => m[1])),
  ];
  const imports = `import { ${names.join(", ")} } from '@celadon-ui/${framework}'`;
  const indent = (s: string) => s.replace(/^/gm, "  ");
  if (framework === "vue")
    return `<script setup lang="ts">\n${imports}\n</script>\n\n<template>\n${indent(markup.replace(/(\w+)=\{(\d+|\[.*\])\}/g, ':$1="$2"'))}\n</template>`;
  return `${imports}\n\nexport function Example() {\n  return (\n${indent(indent(markup))}\n  )\n}`;
}
