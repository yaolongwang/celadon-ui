import "./showcase.css";

const colors = ["晴空蓝", "薄荷青", "晚霞橙", "云雾紫"];
const fonts = ["纤细", "浑圆", "衬线"];
const key = "wallpaper-demo:v1";
const defaults = { color: 0, font: 0, dark: false };

function load() {
  try {
    const { color, font, dark } = JSON.parse(localStorage.getItem(key) || "{}");
    if (
      Number.isInteger(color) &&
      colors[color] &&
      Number.isInteger(font) &&
      fonts[font]
    ) {
      return { color: Number(color), font: Number(font), dark: dark === true };
    }
  } catch {
    // Private browsing and corrupt local preferences must not prevent a preview.
  }
  return { ...defaults };
}

function options(name: string, titles: string[]) {
  return titles
    .map(
      (title, i) => `
    <label class="option">
      <input type="radio" name="${name}" aria-label="${title}" value="${i}">
      ${
        name === "color"
          ? `<span class="silk" data-color="${i}"></span>`
          : `<span class="type-sample" data-font="${i}" aria-hidden="true">12</span>`
      }
    </label>`,
    )
    .join("");
}

export function setup(framework: "React" | "Vue" | "Solid") {
  const prefs = load();
  const page = document.createElement("main");
  page.className = "studio";
  page.innerHTML = `
    <header>
      <h1>壁纸与个性化</h1>
      <p>ColorOS 17 · ${framework} 组件预览</p>
    </header>
    <section class="lockscreen" aria-label="锁屏预览">
      <div class="silk"></div>
      <div class="clock">
        <time></time>
        <div class="today"></div>
      </div>
    </section>
    <div class="settings">
      <section class="panel wallpapers">
        <h2 id="wallpaper">壁纸色彩</h2>
        <span class="selection"></span>
        <div role="radiogroup" aria-labelledby="wallpaper">${options("color", colors)}</div>
      </section>
      <section class="panel appearance">
        <div class="setting-row">
          <h2 id="typeface">时钟字体</h2>
          <div role="radiogroup" aria-labelledby="typeface">${options("font", fonts)}</div>
        </div>
        <div class="setting-row">
          <h2>深色模式</h2>
          <div id="toggle"></div>
        </div>
      </section>
      <div class="actions"><div id="secondary"></div><div id="primary"></div></div>
    </div>
    <div class="notice" role="status"></div>`;
  document.body.replaceChildren(page);
  document.title = `壁纸与个性化 · ${framework}`;
  const el = (selector: string) => page.querySelector<HTMLElement>(selector)!;
  const date = new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "long",
  });
  function tick() {
    const now = new Date();
    el("time").textContent = now.toTimeString().slice(0, 5);
    el(".today").textContent = date.format(now).replace("星期", "  星期");
    window.setTimeout(
      tick,
      60000 - now.getSeconds() * 1000 - now.getMilliseconds(),
    );
  }
  tick();

  function setDark(dark: boolean) {
    prefs.dark = dark;
    const mode = dark ? "dark" : "light";
    document.documentElement.dataset.theme = mode;
  }
  function refresh() {
    el(".lockscreen .silk").dataset.color = String(prefs.color);
    el(".clock").dataset.font = String(prefs.font);
    el(".selection").textContent = colors[prefs.color]!;
    for (const input of page.querySelectorAll<HTMLInputElement>(
      "input[type=radio]",
    )) {
      input.checked =
        Number(input.value) === prefs[input.name as "color" | "font"];
    }
  }
  page.addEventListener("change", (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== "radio") return;
    if (input.name === "color" || input.name === "font") {
      prefs[input.name] = Number(input.value);
      refresh();
    }
  });
  setDark(prefs.dark);
  refresh();

  let timeout: number;
  function notify(message: string) {
    const notice = el(".notice");
    notice.textContent = message;
    window.clearTimeout(timeout);
    timeout = window.setTimeout(() => {
      notice.textContent = "";
    }, 1800);
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(prefs));
      notify("已保存到此浏览器");
    } catch {
      notify("此浏览器无法保存设置");
    }
  }
  function reset() {
    Object.assign(prefs, defaults);
    setDark(false);
    refresh();
    window.dispatchEvent(new Event("showcase-reset"));
    try {
      localStorage.removeItem(key);
      notify("已恢复默认设置");
    } catch {
      notify("仅本次预览已重置");
    }
  }
  return {
    primary: el("#primary"),
    secondary: el("#secondary"),
    toggle: el("#toggle"),
    dark: prefs.dark,
    setDark,
    save,
    reset,
  };
}
