import { createApp, ref, h, type VNodeChild } from "vue";
import {
  TopBar,
  SectionHeader,
  FloatingToolbar,
  TextButton,
  MessageInput,
  NumberPicker,
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Avatar,
  Badge,
  IconButton,
  FloatingActionButton,
  ListGroup,
  ProgressRing,
  BottomNavigation,
  BottomNavigationItem,
  LargeTitle,
  RadioGroup,
  RadioGroupItem,
  SearchBar,
  MusicProgress,
  Button,
  Card,
  Checkbox,
  DialogFooter,
  BottomSheet,
  BottomSheetTrigger,
  BottomSheetContent,
  BottomSheetHandle,
  BottomSheetTitle,
  BottomSheetDescription,
  BottomSheetClose,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
  Input,
  ListItem,
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverTitle,
  PopoverDescription,
  PopoverClose,
  Progress,
  Separator,
  Skeleton,
  Slider,
  Spinner,
  Switch,
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  Textarea,
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@celadon-ui/vue";
import { albums, id, questions, root, submit } from "../../showcase/demo";

const row = (...children: VNodeChild[]) =>
  h("div", { class: "demo-row" }, children);

const icons = {
  share: "M12 15V3m-5 5 5-5 5 5M5 11H4v10h16V11h-1",
  edit: "M4 16 16 4a2.8 2.8 0 0 1 4 4L8 20l-5 1Zm10-10 4 4",
  copy: "M9 8h11v13H9zM5 16H3V3h11v1",
  move: "M3 19V5h7l2 2h9v12zM8 13h8m-3-3 3 3-3 3",

  plus: "M12 4v16M4 12h16",
  next: "M4 12h16m-7-7 7 7-7 7",
  photos:
    "M5 3.5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-5 5 6M15 8h.1",
  albums:
    "M6 3h12M4 7h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z",
  favorites: "M12 21 4 13C-2 6 6 0 12 6c6-6 14 0 8 7Z",
};
const sections = [
  ["photos", "照片", "128 张照片"],
  ["albums", "相册", "8 个相册"],
  ["favorites", "收藏", "12 张照片"],
] as const;
const names = [
  "周末徒步",
  "海边日落",
  "城市夜景",
  "春日花园",
  "家人",
  "朋友",
  "旅行",
  "随手拍",
];
const settings = ["自动同步", "同步视频", "共享提醒"];
const ticks = new URLSearchParams(location.search).get("ticks") === "1";
function icon(name: keyof typeof icons) {
  return h(
    "svg",
    {
      width: 24,
      height: 24,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": 2,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true",
    },
    [h("path", { d: icons[name] })],
  );
}
const count = ref(3),
  current = ref(1),
  expanded = ref(true);
const songs = ["微光", "山间来信", "海风"];
function results(query: string) {
  return (
    songs.filter((song) => song.includes(query.trim())).join(" · ") ||
    "未找到歌曲"
  );
}
function time(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}
const orders = ["拍摄时间", "添加时间", "文件名"];
const position = ref(41),
  query = ref(""),
  order = ref("拍摄时间"),
  notify = ref(true);
const actions = [
  { value: "share", icon: icon("share"), label: "分享", priority: 9 },
  { value: "edit", icon: icon("edit"), label: "编辑", priority: 10 },
  { value: "favorite", icon: icon("favorites"), label: "收藏", priority: 8 },
  { value: "copy", icon: icon("copy"), label: "复制" },
  { value: "move", icon: icon("move"), label: "移动" },
];
function actionStatus(value: string) {
  const action = actions.find((item) => item.value === value);
  return action ? "已选择：" + action.label : "已选 1 张照片";
}
const status = ref("周末徒步"),
  all = ref(false),
  selected = ref(""),
  favorite = ref(false);
const minute = ref(30),
  draft = ref(""),
  sent = ref("");
function Demo() {
  switch (id) {
    case "top-bar":
      return [
        h(
          TopBar,
          {
            title: "相册",
            subtitle: "12 张",
            onBack: () => {
              status.value = "已返回图库";
            },
          },
          () =>
            h(
              TextButton,
              {
                onClick: () => {
                  status.value = "请选择照片";
                },
              },
              () => "选择",
            ),
        ),
        h("output", { class: "demo-summary" }, status.value),
      ];
    case "section-header":
      return [
        h(SectionHeader, { title: "最近" }, () =>
          h(
            TextButton,
            {
              onClick: () => {
                all.value = !all.value;
              },
            },
            () => (all.value ? "收起" : "全部"),
          ),
        ),
        h(
          "output",
          { class: "demo-summary" },
          names.slice(0, all.value ? 4 : 2).join(" · "),
        ),
      ];
    case "floating-toolbar":
      return [
        h("output", { class: "demo-summary" }, actionStatus(selected.value)),
        h(FloatingToolbar, {
          "aria-label": "照片操作",
          items: actions,
          maxVisible: 4,
          onAction: (value: string) => {
            selected.value = value;
          },
        }),
      ];
    case "text-button":
      return row(
        h(
          TextButton,
          {
            onClick: () => {
              favorite.value = !favorite.value;
            },
          },
          () => (favorite.value ? "取消收藏" : "收藏"),
        ),
      );
    case "number-picker":
      return [
        row(
          h(NumberPicker, {
            "aria-label": "分钟",
            min: 0,
            max: 59,
            defaultValue: 30,
            "onUpdate:modelValue": (next: number) => {
              minute.value = next;
            },
          }),
        ),
        h("output", { class: "demo-summary" }, minute.value + " 分钟"),
      ];
    case "message-input":
      return [
        h(
          "output",
          { class: "demo-summary" },
          sent.value ? "已发送：" + sent.value : "周末一起去徒步吗？",
        ),
        h(MessageInput, {
          "aria-label": "发送消息",
          placeholder: "发送消息",
          modelValue: draft.value,
          "onUpdate:modelValue": (text: string) => {
            draft.value = text;
          },
          onSend: (text: string) => {
            sent.value = text;
            draft.value = "";
          },
        }),
      ];
    case "icon-button":
      return row(
        h(
          IconButton,
          {
            "aria-label": "添加照片",
            variant: "default",
            onClick: () => count.value++,
          },
          () => icon("plus"),
        ),
        h("output", current.value + " / " + count.value),
        h(
          IconButton,
          {
            "aria-label": "下一张",
            onClick: () => (current.value = (current.value % count.value) + 1),
          },
          () => icon("next"),
        ),
      );
    case "floating-action-button":
      return row(
        h(
          FloatingActionButton,
          {
            label: "新建相册",
            expanded: expanded.value,
            onClick: () => (expanded.value = !expanded.value),
          },
          () => icon("plus"),
        ),
      );
    case "list-group":
      return h(ListGroup, { "aria-label": "相册设置" }, () =>
        settings.map((label, i) =>
          h(ListItem, { key: label }, () => [
            h("div", label),
            h(Switch, { "aria-label": label, defaultChecked: i !== 1 }),
          ]),
        ),
      );
    case "progress-ring":
      return row(
        h(ProgressRing, { "aria-label": "同步进度", value: 64, max: 100 }),
        "已同步 64%",
      );
    case "bottom-navigation":
      return h(Tabs, { defaultValue: "photos" }, () => [
        ...sections.map(([value, , text]) =>
          h(TabsContent, { value }, () => text),
        ),
        h(BottomNavigation, { "aria-label": "主导航" }, () =>
          sections.map(([value, label]) =>
            h(BottomNavigationItem, { value }, () => [icon(value), label]),
          ),
        ),
      ]);
    case "large-title":
      return h("div", { class: "demo-scroll", tabindex: 0 }, [
        h(LargeTitle, { title: "相册" }),
        h(ListGroup, () =>
          names.map((name) =>
            h(ListItem, { key: name }, () => [icon("albums"), h("div", name)]),
          ),
        ),
      ]);
    case "radio-group":
      return h(
        RadioGroup,
        { "aria-label": "音质", name: "quality", defaultValue: "high" },
        () => [
          h(RadioGroupItem, { value: "standard" }, () => "标准"),
          h(RadioGroupItem, { value: "high" }, () => "高清"),
          h(RadioGroupItem, { value: "lossless" }, () => "无损"),
        ],
      );
    case "button":
      return row(
        h(Button, () => "保存"),
        h(Button, { variant: "secondary" }, () => "取消"),
        h(Button, { disabled: true }, () => "删除"),
      );
    case "switch":
      return row(
        h(Switch, { "aria-label": "自动同步", defaultChecked: true }),
        h(Switch, { "aria-label": "仅限无线网络" }),
        h(Switch, { "aria-label": "后台上传", disabled: true }),
      );
    case "input":
      return h(Input, {
        "aria-label": "昵称",
        defaultValue: "林晓",
        placeholder: "输入昵称",
      });
    case "textarea":
      return h(Textarea, {
        "aria-label": "简介",
        rows: 3,
        placeholder: "写一段相册简介",
      });
    case "checkbox":
      return row(
        h(Checkbox, { defaultChecked: true }, () => "同步照片"),
        h(Checkbox, () => "同步视频"),
      );
    case "slider":
      return [
        h(Slider, { "aria-label": "亮度", defaultValue: 65 }),
        ticks &&
          h(Slider, {
            "aria-label": "对比度",
            defaultValue: 40,
            step: 10,
            showTicks: true,
          }),
      ];
    case "card":
      return h(Card, () =>
        h("div", { class: "demo-stack" }, [
          h("strong", "共享相册"),
          h("small", "周末徒步 · 3 位成员 · 28 张照片"),
        ]),
      );
    case "list-item":
      return h(Card, () =>
        h("ul", [
          h(ListItem, () => [
            h(Avatar, { "aria-hidden": "true" }, () => "林"),
            h("div", ["林晓", h("small", "分享了 3 张照片")]),
            h(Badge, () => "3"),
          ]),
        ]),
      );
    case "avatar":
      return row(
        h(Avatar, () => "林"),
        h(Avatar, () => "周"),
        h(Avatar, () => "沈"),
      );
    case "badge":
      return row(
        h(Badge, () => "已同步"),
        h(Badge, () => "12"),
      );
    case "separator":
      return [h("span", "今天"), h(Separator), h("span", "昨天")];
    case "spinner":
      return row(h(Spinner, { "aria-label": "正在同步" }), "正在同步");
    case "progress":
      return [
        h("span", "已同步 64%"),
        h(Progress, { "aria-label": "同步进度", value: 64, max: 100 }),
      ];
    case "skeleton":
      return [
        h(Skeleton),
        h(Skeleton),
        h("div", { style: { width: "60%" } }, [h(Skeleton)]),
      ];
    case "tabs":
      return h(Tabs, { defaultValue: "all" }, () => [
        h(TabsList, { "aria-label": "照片范围" }, () =>
          albums.map(({ value, label }) =>
            h(TabsTrigger, { value }, () => label),
          ),
        ),
        ...albums.map(({ value, content }) =>
          h(TabsContent, { value }, () => content),
        ),
      ]);
    case "accordion":
      return h(Accordion, () =>
        questions.map(({ value, title, content }) =>
          h(AccordionItem, { value }, () => [
            h(AccordionTrigger, () => title),
            h(AccordionContent, () => content),
          ]),
        ),
      );
    case "search-bar":
      return [
        h(SearchBar, {
          "aria-label": "搜索歌曲",
          placeholder: "搜索歌曲",
          "onUpdate:modelValue": (value: string) => (query.value = value),
          onSearch: (value: string) => (query.value = value),
          onCancel: () => (query.value = ""),
        }),
        h("output", { class: "demo-summary" }, results(query.value)),
      ];
    case "music-progress":
      return h("div", { class: "demo-music" }, [
        h(MusicProgress, {
          "aria-label": "播放进度",
          defaultValue: 41,
          max: 214,
          playing: true,
          elapsed: time(position.value),
          remaining: "-" + time(214 - position.value),
          "onUpdate:modelValue": (next: number) => (position.value = next),
        }),
      ]);
    case "dropdown-menu":
      return [
        row(
          h(DropdownMenu, () => [
            h(DropdownMenuTrigger, () => "排序方式"),
            h(DropdownMenuContent, () =>
              orders.map((label) =>
                h(
                  DropdownMenuItem,
                  {
                    key: label,
                    onSelect: () => {
                      order.value = label;
                    },
                  },
                  () => label,
                ),
              ),
            ),
          ]),
        ),
        h("output", { class: "demo-summary" }, "按" + order.value + "排序"),
      ];
    case "bottom-sheet":
      return row(
        h(BottomSheet, () => [
          h(BottomSheetTrigger, () => "相册设置"),
          h(BottomSheetContent, () => [
            h(BottomSheetHandle, { "aria-label": "调整面板" }),
            h(BottomSheetTitle, () => "共享提醒"),
            h(BottomSheetDescription, () => "成员添加照片时通知我。"),
            row(
              h(Switch, {
                "aria-label": "共享提醒",
                checked: notify.value,
                "onUpdate:checked": (next: boolean) => (notify.value = next),
              }),
            ),
            h(BottomSheetClose, () => "完成"),
          ]),
        ]),
      );
    case "dialog":
      return row(
        h(Dialog, () => [
          h(DialogTrigger, () => "查看详情"),
          h(DialogContent, () => [
            h(DialogTitle, () => "共享相册"),
            h(DialogDescription, () => "只有受邀成员可以查看和添加照片。"),
            h(DialogFooter, () => [
              h(DialogClose, () => "取消"),
              h(DialogClose, () => "知道了"),
            ]),
          ]),
        ]),
      );
    case "popover":
      return row(
        h(Popover, () => [
          h(PopoverTrigger, () => "同步状态"),
          h(PopoverContent, () => [
            h(PopoverTitle, () => "同步完成"),
            h(PopoverDescription, () => "已备份全部 128 张照片。"),
            h(PopoverClose, () => "知道了"),
          ]),
        ]),
      );
    case "tooltip":
      return row(
        h(Tooltip, { toggleable: true }, () => [
          h(TooltipTrigger, () => "原图"),
          h(TooltipContent, () => "保留照片的原始画质"),
        ]),
      );
    case "form":
      return h("form", { class: "demo-form", onSubmit: submit }, [
        h(Switch, { name: "notify", "aria-label": "提醒" }),
        h(Button, { type: "submit" }, () => "提交"),
        h(Button, { type: "reset", variant: "secondary" }, () => "重置"),
        h("output"),
      ]);
    default:
      return null;
  }
}
createApp(Demo).mount(root);
