import "./style.css";
import {
  catalog,
  code,
  groups,
  ids,
  title,
  type Id,
} from "../../showcase/catalog";
const main = document.querySelector("main")!;
const nav = document.querySelector("nav")!;
const menu = document.querySelector("#menu")!;
const search = document.querySelector("input")!;
const framework = document.querySelector("select")!;
const theme = document.querySelector("#theme")!;
const initial = new URLSearchParams(location.search).get("framework");
if (["react", "solid", "vue"].includes(initial ?? ""))
  framework.value = initial!;
let dark = matchMedia("(prefers-color-scheme:dark)").matches;
const mode = () => (dark ? "dark" : "light");
const escape = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const block = (source: string, label: string) =>
  `<section class="snippet"><div>${label}<button class="copy">复制</button></div><pre><code>${escape(source)}</code></pre></section>`;
const arrow =
  '<svg viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
function links() {
  const query = search.value.toLowerCase().trim();
  const matches = Object.entries(groups)
    .map(([group, items]) => {
      const links = (items as Id[])
        .filter((id) =>
          [id, title(id), catalog[id][0], group]
            .join(" ")
            .toLowerCase()
            .includes(query),
        )
        .map(
          (id) =>
            `<a href="#${id}">${title(id)} <span>${catalog[id][0]}</span></a>`,
        )
        .join("");
      return links ? `<h3>${group}</h3>${links}` : "";
    })
    .join("");
  nav.innerHTML =
    (query ? "" : '<a href="#home">概览</a><a href="#install">快速开始</a>') +
    (matches || "<p>未找到组件</p>");
  nav.querySelectorAll("a").forEach((a) => {
    if (a.hash === (location.hash || "#home"))
      a.setAttribute("aria-current", "page");
  });
}
function demo(id: Id, height: number) {
  return `<iframe title="${catalog[id][0]}示例" src="./${framework.value}/index.html?demo=${id}&theme=${mode()}" height="${height}"></iframe>`;
}
function home() {
  return `<section class="hero"><div><h1>Celadon UI</h1><p>把 ColorOS 17 的轻盈触感带到 Web。</p><a href="#install">快速开始 ${arrow}</a><a class="launch" href="./${framework.value}/index.html?catalog&theme=${mode()}#switch" target="_blank" rel="noopener">体验 ColorOS 17 ${arrow}</a></div></section>
<div class="heading"><h2>交互体验</h2><a href="./${framework.value}/index.html" target="_blank" rel="noopener">打开完整示例 ↗</a></div>
<div class="gallery">${(["switch", "slider", "button", "tabs"] as Id[]).map((id) => `<section><a href="#${id}">${title(id)} <span>${catalog[id][0]}</span>${arrow}</a>${demo(id, 148)}</section>`).join("")}</div>`;
}
function installation() {
  return `<h1>快速开始</h1><p>当前为本地开发预览，尚未发布到 npm。先在仓库根目录构建，再将压缩包安装到你的 ${title(framework.value)} 项目。</p>${block(`pnpm install --frozen-lockfile\npnpm pipeline --full\npnpm --filter @celadon-ui/${framework.value} pack --pack-destination "$PWD/tmp"`, "仓库 · Shell")}
${block(`pnpm add /path/to/tmp/celadon-ui-${framework.value}-*.tgz`, "使用项目 · Shell")}<h2>引入组件</h2><p>在应用入口加载一次预编译样式，无需安装 Tailwind。${framework.value === "solid" ? "使用 Solid 2 和 @solidjs/vite-plugin 编译 JSX。" : ""}</p>${block(`import '@celadon-ui/${framework.value}/styles.css'`, "入口")}${block(code("button", framework.value), title(framework.value))}<h2>外观</h2><p>默认为浅色。在页面根元素上使用 <code>data-theme="dark"</code> 切换深色，或用 <code>data-theme="light"</code> 恢复浅色。</p><a class="next" href="#button">查看 Button ${arrow}</a>`;
}
function detail(id: Id) {
  const [cn, intro, , group, hint] = catalog[id];
  const next = ids[(ids.indexOf(id) + 1) % ids.length];
  const url = new URL(`./r/${framework.value}/${group}.json`, location.href)
    .href;
  return `<h1>${title(id)} <span>${cn}</span></h1><p>${intro}</p><section class="demo">${demo(id, group === "overlays" ? 450 : ["large-title", "floating-toolbar"].includes(id) ? 340 : 252)}</section>
 <h2>用法</h2><p>${hint}</p>${block(code(id, framework.value), title(framework.value))}
 <details><summary>通过 shadcn 添加源码</summary><p>适用于已配置 Tailwind CSS v4 和 shadcn 的项目。该命令添加 ${group} 组件组和共享样式；在入口导入组件目录下的 celadon/styles/index.css，并改用本地组件路径。</p>${block(`pnpm dlx shadcn@latest add "${url}"`, "Shell")}</details>
 <a class="next" href="#${next}">${title(next)} · ${catalog[next][0]} ${arrow}</a>`;
}
function render() {
  const hash = location.hash.slice(1);
  const id = ids.find((i) => i === hash);
  document.documentElement.dataset.theme = mode();
  theme.setAttribute("aria-pressed", String(dark));
  document.title =
    (id ? title(id) : hash === "install" ? "快速开始" : "概览") +
    " · Celadon UI";
  main.innerHTML = id
    ? detail(id)
    : hash === "install"
      ? installation()
      : home();
  links();
}
framework.onchange = () => {
  const url = new URL(location.href);
  url.searchParams.set("framework", framework.value);
  history.replaceState(null, "", url);
  render();
};
theme.addEventListener("click", () => {
  dark = !dark;
  render();
});
main.onclick = async (event) => {
  const button = (event.target as Element).closest("button.copy");
  if (!button) return;
  const code = button.closest("section")!.querySelector("code")!;
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    button.textContent = "请手动复制";
  }
  setTimeout(() => (button.textContent = "复制"), 1800);
};
function drawer(value: boolean) {
  menu.setAttribute("aria-expanded", String(value));
  document.body.classList.toggle("open", value);
}
menu.addEventListener("click", () =>
  drawer(!document.body.classList.contains("open")),
);
nav.onclick = (event) => {
  if ((event.target as Element).closest("a")) drawer(false);
};
search.oninput = links;
window.onhashchange = () => {
  search.value = "";
  render();
  window.scrollTo(0, 0);
};
window.onkeydown = (e) => {
  if (e.key === "/" && document.activeElement !== search) {
    e.preventDefault();
    if (matchMedia("(max-width: 760px)").matches) drawer(true);
    search.focus();
  } else if (e.key === "Escape") {
    search.value = "";
    links();
    search.blur();
    drawer(false);
  } else if (e.key === "Enter" && document.activeElement === search)
    nav.querySelector("a")?.click();
};
render();
