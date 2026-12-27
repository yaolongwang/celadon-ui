import { useState } from "react";
import { createRoot } from "react-dom/client";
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
} from "@celadon-ui/react";
import { albums, id, questions, root, submit } from "../../showcase/demo";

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
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}
function PhotoActions() {
  const [count, setCount] = useState(3);
  const [current, setCurrent] = useState(1);
  return (
    <div className="demo-row">
      <IconButton
        aria-label="添加照片"
        variant="default"
        onClick={() => setCount(count + 1)}
      >
        {icon("plus")}
      </IconButton>
      <output>
        {current} / {count}
      </output>
      <IconButton
        aria-label="下一张"
        onClick={() => setCurrent((current % count) + 1)}
      >
        {icon("next")}
      </IconButton>
    </div>
  );
}
function NewAlbum() {
  const [expanded, setExpanded] = useState(true);
  return (
    <div className="demo-row">
      <FloatingActionButton
        label="新建相册"
        expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        {icon("plus")}
      </FloatingActionButton>
    </div>
  );
}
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
function Search() {
  const [query, setQuery] = useState("");
  return (
    <>
      <SearchBar
        aria-label="搜索歌曲"
        placeholder="搜索歌曲"
        onChange={(event) => setQuery(event.currentTarget.value)}
        onSearch={setQuery}
        onCancel={() => setQuery("")}
      />
      <output className="demo-summary">{results(query)}</output>
    </>
  );
}
function Music() {
  const [position, setPosition] = useState(41);
  return (
    <div className="demo-music">
      <MusicProgress
        aria-label="播放进度"
        defaultValue={41}
        max={214}
        playing
        elapsed={time(position)}
        remaining={"-" + time(214 - position)}
        onValueChange={setPosition}
      />
    </div>
  );
}
function SortMenu() {
  const [order, setOrder] = useState("拍摄时间");
  return (
    <>
      <div className="demo-row">
        <DropdownMenu>
          <DropdownMenuTrigger>排序方式</DropdownMenuTrigger>
          <DropdownMenuContent>
            {orders.map((label) => (
              <DropdownMenuItem key={label} onSelect={() => setOrder(label)}>
                {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <output className="demo-summary">按{order}排序</output>
    </>
  );
}
function Sheet() {
  const [notify, setNotify] = useState(true);
  return (
    <div className="demo-row">
      <BottomSheet>
        <BottomSheetTrigger>相册设置</BottomSheetTrigger>
        <BottomSheetContent>
          <BottomSheetHandle aria-label="调整面板" />
          <BottomSheetTitle>共享提醒</BottomSheetTitle>
          <BottomSheetDescription>
            成员添加照片时通知我。
          </BottomSheetDescription>
          <div className="demo-row">
            <Switch
              aria-label="共享提醒"
              checked={notify}
              onCheckedChange={setNotify}
            />
          </div>
          <BottomSheetClose>完成</BottomSheetClose>
        </BottomSheetContent>
      </BottomSheet>
    </div>
  );
}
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
function AlbumBar() {
  const [status, setStatus] = useState("周末徒步");
  return (
    <>
      <TopBar
        title="相册"
        subtitle="12 张"
        onBack={() => setStatus("已返回图库")}
      >
        <TextButton onClick={() => setStatus("请选择照片")}>选择</TextButton>
      </TopBar>
      <output className="demo-summary">{status}</output>
    </>
  );
}
function Recent() {
  const [all, setAll] = useState(false);
  return (
    <>
      <SectionHeader title="最近">
        <TextButton onClick={() => setAll(!all)}>
          {all ? "收起" : "全部"}
        </TextButton>
      </SectionHeader>
      <output className="demo-summary">
        {names.slice(0, all ? 4 : 2).join(" · ")}
      </output>
    </>
  );
}
function PhotoTools() {
  const [selected, setSelected] = useState("");
  return (
    <>
      <output className="demo-summary">{actionStatus(selected)}</output>
      <FloatingToolbar
        aria-label="照片操作"
        items={actions}
        maxVisible={4}
        onAction={setSelected}
      />
    </>
  );
}
function Favorite() {
  const [favorite, setFavorite] = useState(false);
  return (
    <div className="demo-row">
      <TextButton onClick={() => setFavorite(!favorite)}>
        {favorite ? "取消收藏" : "收藏"}
      </TextButton>
    </div>
  );
}
function Minutes() {
  const [minute, setMinute] = useState(30);
  return (
    <>
      <div className="demo-row">
        <NumberPicker
          aria-label="分钟"
          min={0}
          max={59}
          defaultValue={30}
          onValueChange={setMinute}
        />
      </div>
      <output className="demo-summary">{minute} 分钟</output>
    </>
  );
}
function Messages() {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState("");
  function send(text: string) {
    setSent(text);
    setDraft("");
  }
  return (
    <>
      <output className="demo-summary">
        {sent ? "已发送：" + sent : "周末一起去徒步吗？"}
      </output>
      <MessageInput
        aria-label="发送消息"
        placeholder="发送消息"
        value={draft}
        onChange={(event) => setDraft(event.currentTarget.value)}
        onSend={send}
      />
    </>
  );
}
function Demo() {
  switch (id) {
    case "top-bar":
      return <AlbumBar />;
    case "section-header":
      return <Recent />;
    case "floating-toolbar":
      return <PhotoTools />;
    case "text-button":
      return <Favorite />;
    case "number-picker":
      return <Minutes />;
    case "message-input":
      return <Messages />;
    case "icon-button":
      return <PhotoActions />;
    case "floating-action-button":
      return <NewAlbum />;
    case "list-group":
      return (
        <ListGroup aria-label="相册设置">
          {settings.map((label, i) => (
            <ListItem key={label}>
              <div>{label}</div>
              <Switch aria-label={label} defaultChecked={i !== 1} />
            </ListItem>
          ))}
        </ListGroup>
      );
    case "progress-ring":
      return (
        <div className="demo-row">
          <ProgressRing aria-label="同步进度" value={64} max={100} />
          已同步 64%
        </div>
      );
    case "bottom-navigation":
      return (
        <Tabs defaultValue="photos">
          {sections.map(([value, , text]) => (
            <TabsContent key={value} value={value}>
              {text}
            </TabsContent>
          ))}
          <BottomNavigation aria-label="主导航">
            {sections.map(([value, label]) => (
              <BottomNavigationItem key={value} value={value}>
                {icon(value)}
                {label}
              </BottomNavigationItem>
            ))}
          </BottomNavigation>
        </Tabs>
      );
    case "large-title":
      return (
        <div className="demo-scroll" tabIndex={0}>
          <LargeTitle title="相册" />
          <ListGroup>
            {names.map((name) => (
              <ListItem key={name}>
                {icon("albums")}
                <div>{name}</div>
              </ListItem>
            ))}
          </ListGroup>
        </div>
      );
    case "radio-group":
      return (
        <RadioGroup aria-label="音质" name="quality" defaultValue="high">
          <RadioGroupItem value="standard">标准</RadioGroupItem>
          <RadioGroupItem value="high">高清</RadioGroupItem>
          <RadioGroupItem value="lossless">无损</RadioGroupItem>
        </RadioGroup>
      );
    case "button":
      return (
        <div className="demo-row">
          <Button>保存</Button>
          <Button variant="secondary">取消</Button>
          <Button disabled>删除</Button>
        </div>
      );
    case "switch":
      return (
        <div className="demo-row">
          <Switch aria-label="自动同步" defaultChecked />
          <Switch aria-label="仅限无线网络" />
          <Switch aria-label="后台上传" disabled />
        </div>
      );
    case "input":
      return (
        <Input aria-label="昵称" defaultValue="林晓" placeholder="输入昵称" />
      );
    case "textarea":
      return (
        <Textarea aria-label="简介" rows={3} placeholder="写一段相册简介" />
      );
    case "checkbox":
      return (
        <div className="demo-row">
          <Checkbox defaultChecked>同步照片</Checkbox>
          <Checkbox>同步视频</Checkbox>
        </div>
      );
    case "slider":
      return (
        <>
          <Slider aria-label="亮度" defaultValue={65} />
          {ticks && (
            <Slider aria-label="对比度" defaultValue={40} step={10} showTicks />
          )}
        </>
      );
    case "card":
      return (
        <Card>
          <div className="demo-stack">
            <strong>共享相册</strong>
            <small>周末徒步 · 3 位成员 · 28 张照片</small>
          </div>
        </Card>
      );
    case "list-item":
      return (
        <Card>
          <ul>
            <ListItem>
              <Avatar aria-hidden="true">林</Avatar>
              <div>
                林晓<small>分享了 3 张照片</small>
              </div>
              <Badge>3</Badge>
            </ListItem>
          </ul>
        </Card>
      );
    case "avatar":
      return (
        <div className="demo-row">
          <Avatar>林</Avatar>
          <Avatar>周</Avatar>
          <Avatar>沈</Avatar>
        </div>
      );
    case "badge":
      return (
        <div className="demo-row">
          <Badge>已同步</Badge>
          <Badge>12</Badge>
        </div>
      );
    case "separator":
      return (
        <>
          <span>今天</span>
          <Separator />
          <span>昨天</span>
        </>
      );
    case "spinner":
      return (
        <div className="demo-row">
          <Spinner aria-label="正在同步" />
          正在同步
        </div>
      );
    case "progress":
      return (
        <>
          <span>已同步 64%</span>
          <Progress aria-label="同步进度" value={64} max={100} />
        </>
      );
    case "skeleton":
      return (
        <>
          <Skeleton />
          <Skeleton />
          <div style={{ width: "60%" }}>
            <Skeleton />
          </div>
        </>
      );
    case "tabs":
      return (
        <Tabs defaultValue="all">
          <TabsList aria-label="照片范围">
            {albums.map(({ value, label }) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          {albums.map(({ value, content }) => (
            <TabsContent key={value} value={value}>
              {content}
            </TabsContent>
          ))}
        </Tabs>
      );
    case "accordion":
      return (
        <Accordion>
          {questions.map(({ value, title, content }) => (
            <AccordionItem key={value} value={value}>
              <AccordionTrigger>{title}</AccordionTrigger>
              <AccordionContent>{content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      );
    case "search-bar":
      return <Search />;
    case "music-progress":
      return <Music />;
    case "dropdown-menu":
      return <SortMenu />;
    case "bottom-sheet":
      return <Sheet />;
    case "dialog":
      return (
        <div className="demo-row">
          <Dialog>
            <DialogTrigger>查看详情</DialogTrigger>
            <DialogContent>
              <DialogTitle>共享相册</DialogTitle>
              <DialogDescription>
                只有受邀成员可以查看和添加照片。
              </DialogDescription>
              <DialogFooter>
                <DialogClose>取消</DialogClose>
                <DialogClose>知道了</DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      );
    case "popover":
      return (
        <div className="demo-row">
          <Popover>
            <PopoverTrigger>同步状态</PopoverTrigger>
            <PopoverContent>
              <PopoverTitle>同步完成</PopoverTitle>
              <PopoverDescription>已备份全部 128 张照片。</PopoverDescription>
              <PopoverClose>知道了</PopoverClose>
            </PopoverContent>
          </Popover>
        </div>
      );
    case "tooltip":
      return (
        <div className="demo-row">
          <Tooltip toggleable>
            <TooltipTrigger>原图</TooltipTrigger>
            <TooltipContent>保留照片的原始画质</TooltipContent>
          </Tooltip>
        </div>
      );
    case "form":
      return (
        <form className="demo-form" onSubmit={submit}>
          <Switch name="notify" aria-label="提醒" />
          <Button type="submit">提交</Button>
          <Button type="reset" variant="secondary">
            重置
          </Button>
          <output />
        </form>
      );
    default:
      return null;
  }
}
createRoot(root).render(<Demo />);
