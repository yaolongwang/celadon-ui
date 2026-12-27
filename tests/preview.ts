import { ids } from "../apps/showcase/catalog";
import { exerciseReference, galleryCheck } from "./reference";
import { strict as assert } from "node:assert";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium, firefox, webkit, type Page } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import { checkHydration } from "./hydration";

await mkdir("tmp/screens", { recursive: true });
const server = Bun.serve({
  hostname: "127.0.0.1",
  port: 0,
  fetch(req) {
    const { pathname } = new URL(req.url);
    if (
      !/^\/(react|solid|vue|docs)\/[\w./-]*$/.test(pathname) ||
      pathname.includes("..")
    )
      return new Response(null, { status: 404 });
    const [name, ...parts] = pathname.slice(1).split("/");
    return new Response(
      Bun.file(`apps/${name}/dist/${parts.join("/") || "index.html"}`),
    );
  },
});
const engine = process.env.BROWSER_ENGINE ?? "chromium";
const browserHome = resolve("tmp/browser-home");
if (engine === "firefox")
  await mkdir(`${browserHome}/Library/Application Support/Firefox`, {
    recursive: true,
  });
const browser = await (engine === "webkit"
  ? webkit.launch()
  : engine === "firefox"
    ? firefox.launch({
        env: {
          ...process.env,
          HOME: browserHome,
          CFFIXED_USER_HOME: browserHome,
        },
      })
    : chromium.launch({ channel: process.env.CHROME_CHANNEL || "chrome" }));
const failures: string[] = [];
async function waitChecked(page: Page, value: boolean) {
  await page
    .locator(`[role=switch][aria-checked="${value}"]`)
    .first()
    .waitFor();
}
async function exercise(page: Page, id: string, framework: string) {
  const byText = (s: string) => page.getByText(s, { exact: true });
  const toggle = page.getByRole("switch").first();
  if (!id) {
    const thumb = toggle.locator(".celadon-switch-thumb");
    const track = toggle.locator(".celadon-switch-track");
    const save = page.getByRole("button", { name: "保存设置" });
    assert.equal(await save.getAttribute("type"), "button");
    assert.match(
      await save
        .locator(".celadon-button-face")
        .evaluate((el) => getComputedStyle(el).backgroundImage),
      /linear-gradient/,
    );
    const box = await track.boundingBox();
    assert.equal(box?.width, 44);
    assert.equal(box.height, 24);
    assert.equal((await thumb.boundingBox())?.width, 18);
    await page.screenshot({ path: `tmp/screens/${engine}-${framework}.png` });
    await toggle.press("Space");
    await waitChecked(page, true);
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".celadon-switch-thumb")!)
          .left === "23px",
    );
    await page.getByRole("radio", { name: "晚霞橙" }).check();
    await save.click();
    await byText("已保存到此浏览器").waitFor();
    await page.reload({ waitUntil: "networkidle" });
    await waitChecked(page, true);
    assert(await page.getByRole("radio", { name: "晚霞橙" }).isChecked());
    await page.setViewportSize({ width: 390, height: 844 });
    assert.equal(
      await page
        .locator("body")
        .evaluate((el) => getComputedStyle(el).backgroundColor),
      "rgb(0, 0, 0)",
    );
    await page.screenshot({
      path: `tmp/screens/${engine}-${framework}-mobile.png`,
      fullPage: true,
    });
    await page.emulateMedia({ reducedMotion: "reduce" });
    assert.equal(
      await thumb.evaluate((el) => getComputedStyle(el).transitionDuration),
      "0s",
    );
    await toggle.tap();
    await waitChecked(page, false);
    await toggle.tap();
    await waitChecked(page, true);
    await byText("恢复默认").tap();
    await waitChecked(page, false);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    return;
  }
  if (id === "form") {
    await toggle.click();
    await byText("提交").click();
    await byText("notify=on").waitFor();
    await byText("重置").click();
    await waitChecked(page, false);
    await byText("提交").click();
    await byText("notify=off").waitFor();
  } else if (id === "button") {
    assert(
      (await byText("删除").isDisabled()) ||
        (await page.getByRole("button", { name: "删除" }).isDisabled()),
    );
    const save = page.getByRole("button", { name: "保存" });
    await save.hover();
    await page.mouse.down();
    await page.waitForFunction(
      () =>
        getComputedStyle(document.querySelector(".celadon-button-surface")!)
          .transform !== "none",
    );
    await page.mouse.up();
  } else if (id === "switch") {
    assert(await toggle.isChecked());
    assert(await page.getByRole("switch").last().isDisabled());
  } else if (id === "checkbox") {
    const box = page.getByRole("checkbox").first();
    assert(await box.isChecked());
    await box.click();
    assert(!(await box.isChecked()));
  } else if (id === "slider") {
    const slider = page.getByRole("slider");
    await slider.press("ArrowRight");
    await page.waitForFunction(
      () =>
        document.querySelector<HTMLInputElement>("input[type=range]")?.value ===
          "66" || !!document.querySelector('[aria-valuenow="66"]'),
    );
  } else if (id === "tabs") {
    await byText("收藏").click();
    await byText("12 张照片").waitFor();
  } else if (id === "accordion") {
    await byText("如何同步照片？").click();
    await byText("在相册设置中开启自动同步。").waitFor();
  } else if (id === "dialog" || id === "popover") {
    const trigger = page.locator(`.celadon-${id}-trigger`);
    await trigger.click();
    await byText("知道了").waitFor();
    await page.keyboard.press("Escape");
    await byText("知道了").waitFor({ state: "hidden" });
  } else if (id === "tooltip") {
    await byText("原图").hover();
    await byText("保留照片的原始画质").first().waitFor();
  } else if (id === "input" || id === "textarea") {
    const field = page.getByRole("textbox");
    await field.fill("春日");
    assert.equal(await field.inputValue(), "春日");
  }
}
try {
  for (const framework of ["react", "solid", "vue"] as const) {
    await checkHydration(browser, framework);
    const context = await browser.newContext({
      viewport: { width: 1180, height: 820 },
      hasTouch: true,
    });
    const page = await context.newPage();
    page.setDefaultTimeout(3500);
    page.on("pageerror", (e) =>
      failures.push(`${framework} ${page.url()} ${e.message}`),
    );
    for (const id of ["", ...ids, "form"]) {
      try {
        await page.goto(
          `${server.url}${framework}/${id ? "?demo=" + id : ""}`,
          { waitUntil: "domcontentloaded" },
        );
        await page.locator("main > *").first().waitFor({ state: "attached" });
        await exercise(page, id, framework);
        await exerciseReference(page, id);
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          "horizontal overflow",
        );
        if (["form", "button", "switch", "slider", "tabs"].includes(id)) {
          const { violations } = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa"])
            .analyze();
          assert.deepEqual(
            violations
              .filter((v) => v.impact === "serious" || v.impact === "critical")
              .map((v) => v.id),
            [],
          );
        }
      } catch (error) {
        failures.push(`${framework}/${id} ${String(error).slice(0, 360)}`);
      }
    }
    try {
      await galleryCheck(page, server.url.href, engine, framework);
    } catch (error) {
      failures.push(`${framework}/gallery ${String(error).slice(0, 360)}`);
    }
    await context.close();
    console.log(`${framework}: ${ids.length + 2} pages checked`);
  }
  const docs = await browser.newPage({
    viewport: { width: 1360, height: 920 },
    colorScheme: "light",
  });
  docs.setDefaultTimeout(5000);
  docs.on("pageerror", (e) => failures.push(`docs: ${e.message}`));
  await docs.goto(`${server.url}docs/`, { waitUntil: "networkidle" });
  await docs
    .frameLocator("iframe")
    .first()
    .getByRole("switch")
    .first()
    .waitFor();
  await docs.screenshot({ path: `tmp/screens/${engine}-docs.png` });
  for (const framework of ["react", "solid", "vue"]) {
    await docs.selectOption("select", framework);
    await docs.locator("input[type=search]").fill("对话框");
    await docs.locator('nav a[href="#dialog"]').click();
    const frame = docs.frameLocator('.demo iframe[title="对话框示例"]');
    await frame.getByText("查看详情").click();
    await frame.getByText("知道了").click();
    assert(
      (await docs.locator("code").first().textContent())?.includes(
        `@celadon-ui/${framework}`,
      ),
    );
    assert((await fetch(`${server.url}docs/r/${framework}/overlays.json`)).ok);
    await docs.locator(".brand").click();
    await docs.locator(".gallery").waitFor();
  }
  await docs.setViewportSize({ width: 390, height: 844 });
  await docs.locator("#theme").click();
  await docs
    .frameLocator("iframe")
    .first()
    .getByRole("switch")
    .first()
    .waitFor();
  await docs
    .frameLocator("iframe")
    .nth(1)
    .getByRole("slider")
    .waitFor({ state: "attached" });
  await docs.screenshot({ path: `tmp/screens/${engine}-mobile.png` });
  await docs.locator("#menu").click();
  await docs.locator('a[href="#tabs"]').first().click();
  await docs.frameLocator(".demo iframe").getByText("收藏").click();
  await docs.frameLocator(".demo iframe").getByText("12 张照片").waitFor();
  await docs.close();
} finally {
  await browser.close();
  server.stop(true);
}
assert.deepEqual(failures, []);
