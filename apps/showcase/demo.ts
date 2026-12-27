import "./demo.css";

const params = new URLSearchParams(location.search);
export const id = params.get("demo");
document.documentElement.dataset.theme =
  params.get("theme") === "dark" ? "dark" : "light";
document.title = `${id} · Celadon UI`;
export const root = document.body.appendChild(document.createElement("main"));
root.dataset.demo = id ?? "";

export const albums = [
  { value: "all", label: "全部", content: "128 张照片" },
  { value: "starred", label: "收藏", content: "12 张照片" },
];
export const questions = [
  {
    value: "sync",
    title: "如何同步照片？",
    content: "在相册设置中开启自动同步。",
  },
  {
    value: "view",
    title: "在哪里查看？",
    content: "打开相册，选择「云端照片」。",
  },
];

export function submit(event: {
  preventDefault(): void;
  currentTarget: EventTarget | null;
}) {
  event.preventDefault();
  const form = event.currentTarget;
  if (form instanceof HTMLFormElement) {
    const data = new FormData(form);
    form.querySelector("output")!.value =
      `notify=${data.get("notify") ?? "off"}`;
  }
}
