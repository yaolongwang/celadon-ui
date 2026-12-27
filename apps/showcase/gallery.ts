import { catalog, groups, ids, title, type Id } from "./catalog";
import "./gallery.css";

interface Controls {
  stack: (
    container: HTMLElement,
    home: HTMLElement,
    detail: HTMLElement,
    back: () => void,
  ) => { push(): void; pop(): void };
  pending: (host: HTMLElement, label: string) => () => void;
  toggle: (
    el: HTMLElement,
    label: string,
    initial: boolean,
    change: (next: boolean) => void,
    disabled?: boolean,
  ) => () => void;
  slider: (
    el: HTMLElement,
    label: string,
    max: number,
    initial: number,
    change: (next: number) => void,
  ) => () => void;
}
const symbols = {
  plane:
    "M12 3l2.5 6 6.4.5-4.9 4.2 1.6 6.4L12 16.6l-5.6 3.5L8 13.7 3.1 9.5 9.5 9Z",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15L6 16ZM11 20h2",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5",
  moon: "M20 14.5A9 9 0 0 1 9.5 4 9 9 0 1 0 20 14.5Z",
  net: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3c-5 4-5 14 0 18M12 3c5 4 5 14 0 18M5 7h14M5 17h14",
  back: "M21 12H3m7-7-7 7 7 7",
};
function icon(name: keyof typeof symbols) {
  return `<svg width="24" height="24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${symbols[name]}"/></svg>`;
}
const heading = (text: string, summary: string) =>
  `<div class="os-title"><h1>${text}</h1><p>${summary}</p></div>`;
const section = (text: string) => `<h2>${text}</h2>`;
const label = (id: Id) => catalog[id][0];
function row(name: string, key: keyof typeof symbols, summary = "") {
  return `<li class="celadon-list-item"><span class="celadon-list-item-icon">${icon(key === "moon" ? "bell" : key)}</span><div>${name}${summary ? `<small>${summary}</small>` : ""}</div><span data-toggle="${key}"></span></li>`;
}
export function gallery({ stack, toggle, slider, pending }: Controls) {
  const params = new URLSearchParams(location.search);
  const root = document.documentElement;
  root.dataset.theme = params.get("theme") === "dark" ? "dark" : "light";
  const host = document.body.appendChild(document.createElement("main"));
  host.className = "os-shell";
  const home = host.appendChild(document.createElement("section"));
  const detail = host.appendChild(document.createElement("section"));
  const body = (target: HTMLElement) =>
    target.querySelector<HTMLElement>(".os-content")!;
  const bar = (name: string, button: string) =>
    `<div class="os-bar">${button}<b>${name}</b></div>`;
  const themeButton = `<button class="os-theme" aria-label="切换深浅模式">${icon("moon")}</button>`;
  home.innerHTML =
    bar("组件图册", themeButton) +
    `<div class="os-content">${heading("组件图册", "ColorOS 17 · Web 交互体验")}${Object.entries(
      groups,
    )
      .map(
        ([name, items]) =>
          section(name) +
          `<ul class="celadon-list-group">${(items as Id[]).map((id) => `<li class="celadon-list-item" data-arrow><div><a href="#${id}">${label(id)}</a></div></li>`).join("")}</ul>`,
      )
      .join("")}</div>`;
  const setDark = (value: boolean) => {
    root.dataset.theme = value ? "dark" : "light";
    home.querySelector(".os-theme")!.innerHTML = icon(value ? "sun" : "moon");
  };
  setDark(root.dataset.theme === "dark");
  home.querySelector("button")!.onclick = () =>
    setDark(root.dataset.theme !== "dark");
  for (const page of [home, detail])
    page.onscroll = () =>
      page.toggleAttribute("data-collapsed", page.scrollTop > 68);
  let active: Id | undefined;
  const nav = stack(host, home, detail, () => {
    history.replaceState(null, "", location.pathname + location.search);
    active = undefined;
    document.title = "组件图册";
  });
  const dispose: Array<() => void> = [];
  function show() {
    const id = ids.find((i) => i === location.hash.slice(1));
    if (!id) {
      if (active) {
        nav.pop();
        home
          .querySelector<HTMLElement>(`a[href="#${active}"]`)
          ?.focus({ preventScroll: true });
      }
      active = undefined;
      document.title = "组件图册";
      return;
    }
    active = id;
    document.title = `${label(id)} · 组件图册`;
    for (const release of dispose.splice(0)) release();
    const intro =
      id === "switch"
        ? "轻触或拖动开关，感受弹性形变"
        : id === "slider"
          ? "按住滑块，光晕会跟随手指移动"
          : title(id);
    detail.innerHTML =
      bar(
        label(id),
        `<button class="os-back" aria-label="返回">${icon("back")}</button>`,
      ) + `<div class="os-content">${heading(label(id), intro)}</div>`;
    const block = body(detail);
    if (id === "switch") {
      block.insertAdjacentHTML(
        "beforeend",
        section("列表开关") +
          `<ul class="celadon-list-group">${row("飞行模式", "plane")}${row("自动调节亮度", "sun")}${row("深色模式", "moon", "夜间使用更舒适")}</ul>` +
          section("等待操作完成") +
          `<ul class="celadon-list-group os-elevated">${row("使用移动数据同步", "net", "开关会等待设置保存完成后再改变状态")}</ul>` +
          section("独立开关"),
      );
      for (const target of block.querySelectorAll<HTMLElement>(
        "[data-toggle]",
      )) {
        const key = target.dataset.toggle;
        const label = target.previousElementSibling!.firstChild!.textContent!;
        target.closest("li")!.onclick = (e) => {
          if (!target.contains(e.target as Node))
            target.querySelector<HTMLElement>("[role=switch]")?.click();
        };
        if (key === "net") {
          dispose.push(pending(target, label));
          continue;
        }
        dispose.push(
          toggle(
            target,
            label,
            key === "sun" || (key === "moon" && root.dataset.theme === "dark"),
            (value) => {
              if (key === "moon") setDark(value);
            },
          ),
        );
      }
      const loose = block.appendChild(document.createElement("div"));
      loose.className = "os-switches";
      for (const [i, name] of [
        "关闭示例",
        "开启示例",
        "禁用关闭",
        "禁用开启",
      ].entries()) {
        const slot = loose.appendChild(document.createElement("span"));
        dispose.push(toggle(slot, name, i % 2 === 1, () => {}, i >= 2));
      }
    } else if (id === "slider") {
      for (const [name, max, initial] of [
        ["亮度", 100, 55],
        ["三档调节", 3, 2],
        ["五档调节", 5, 3],
        ["图标大小", 7, 4],
        ["音量", 100, 30],
      ] as const) {
        block.insertAdjacentHTML(
          "beforeend",
          section(name) +
            `<div class="celadon-card"><div class="os-range">${name === "亮度" ? icon("sun") : ""}<div class="os-slider"></div>${name === "亮度" ? icon("sun") : ""}</div><output></output></div>`,
        );
        const node = block.lastElementChild!;
        const update = (v: number) =>
          (node.querySelector("output")!.value =
            max === 100
              ? `${v} %`
              : max === 7 && v === 4
                ? "默认"
                : `第 ${v} 档，共 ${max} 档`);
        if (max === 3) {
          node.classList.add("os-stepped");
          node.insertAdjacentHTML(
            "beforeend",
            '<div class="os-caption">拖动时，圆点会在每个刻度处追上手指。</div>',
          );
        }
        update(initial);
        dispose.push(
          slider(node.querySelector(".os-slider")!, name, max, initial, update),
        );
      }
    } else block.insertAdjacentHTML("beforeend", section("交互示例"));
    if (id !== "slider" && id !== "switch") {
      const frame = document.createElement("iframe");
      frame.title = label(id);
      frame.src = `./index.html?demo=${id}&theme=${root.dataset.theme}`;
      frame.height = String(
        catalog[id][3] === "overlays"
          ? 465
          : ["floating-toolbar", "large-title"].includes(id)
            ? 320
            : 252,
      );
      block.append(frame);
    }
    block.insertAdjacentHTML(
      "beforeend",
      `<p class="os-hint">${catalog[id][1]}</p>`,
    );
    detail.querySelector("button")!.onclick = () => {
      history.replaceState(null, "", location.pathname + location.search);
      show();
    };
    detail.scrollTop = 0;
    detail.removeAttribute("data-collapsed");
    nav.push();
  }
  window.addEventListener("hashchange", show);
  window.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && active)
      detail.querySelector("button")?.click();
  });
  show();
}
