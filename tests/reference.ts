import { strict as assert } from "node:assert";
import type { Page } from "playwright";

export async function exerciseReference(page: Page, id: string) {
  const text = (s: string) => page.getByText(s, { exact: true });
  const button = (s: string) =>
    page.getByRole("button", { name: s, exact: true });
  switch (id) {
    case "floating-action-button": {
      const control = button("新建相册");
      assert((await control.boundingBox())!.width > 56);
      await control.click();
      await page.waitForFunction(
        () =>
          document.querySelector(".celadon-floating-action-button")!
            .clientWidth === 56,
      );
      break;
    }
    case "icon-button":
      await button("添加照片").click();
      await text("1 / 4").waitFor();
      break;
    case "text-button":
      await button("收藏").click();
      await button("取消收藏").waitFor();
      break;
    case "top-bar":
      await button("选择").click();
      await text("请选择照片").waitFor();
      break;
    case "section-header":
      await button("全部").click();
      await button("收起").waitFor();
      break;
    case "list-group":
      assert.equal(await page.getByRole("switch").count(), 3);
      break;
    case "search-bar": {
      const input = page.locator("input[type=search]");
      await input.fill("海");
      await text("海风").waitFor();
      await page.locator(".celadon-search-clear").click();
      assert.equal(await input.inputValue(), "");
      await page.locator(".celadon-search-cancel").click();
      break;
    }
    case "message-input": {
      const field = page.locator("textarea");
      await field.pressSequentially("Hello");
      await field.press("Enter");
      await text("已发送：Hello").waitFor();
      assert.equal(await field.inputValue(), "");
      break;
    }
    case "number-picker":
      await page.getByRole("spinbutton").press("ArrowUp");
      await text("31 分钟").waitFor();
      break;
    case "music-progress": {
      const slider = page.getByRole("slider");
      await slider.press("ArrowRight");
      await text("0:42").waitFor();
      break;
    }
    case "radio-group":
      await text("无损").click();
      assert(await page.getByRole("radio", { name: "无损" }).isChecked());
      break;
    case "bottom-navigation":
      await text("收藏").click();
      await text("12 张照片").waitFor();
      break;
    case "bottom-sheet":
      await text("相册设置").click();
      await page.getByRole("switch").tap();
      await text("完成").click();
      await text("完成").waitFor({ state: "hidden" });
      break;
    case "dropdown-menu":
      await text("排序方式").click();
      await page.getByRole("menuitem", { name: "文件名" }).click();
      await text("文件名").waitFor();
      break;
    case "floating-toolbar":
      await button("更多").click();
      await page.getByRole("menuitem", { name: "复制" }).click();
      await text("已选择：复制").waitFor();
      break;
    case "large-title":
      assert(
        await page
          .locator(".demo-scroll")
          .evaluate((el) => el.scrollHeight > el.clientHeight),
      );
      break;
    case "progress-ring":
      await page.getByRole("progressbar").waitFor();
      break;
  }
}

// Iris catalog PNG: 540×1117. Use logical CSS geometry; font ink varies by host.
export async function galleryCheck(
  page: Page,
  base: string,
  engine: string,
  framework: string,
) {
  await page.setViewportSize({ width: 363, height: 751 });
  await page.goto(`${base}${framework}/?catalog#switch`, {
    waitUntil: "networkidle",
  });
  const detail = page.locator(".celadon-page-detail");
  const sw = detail.getByRole("switch", { name: "飞行模式" });
  await sw.waitFor();
  const rect = await detail
    .locator(".celadon-list-group")
    .first()
    .boundingBox();
  assert(rect);
  const close = (value: number, expected: number) =>
    assert(
      Math.abs((value * 540) / 363 - expected) < 3,
      `${value} CSS px does not match ${expected} reference pixels`,
    );
  close(rect.x, 24);
  close(rect.width, 492);
  close(rect.y, 275);
  close(rect.height, 250);
  const track = await sw.locator(".celadon-switch-track").boundingBox();
  assert(track);
  close(track.x, 427);
  close(track.y, 298);
  close(track.width, 65);
  close(track.height, 36);
  await page.screenshot({
    path: `tmp/screens/${engine}-${framework}-switch.png`,
  });
  await sw.click();
  assert(await sw.isChecked());
  const pending = detail.getByRole("switch", { name: "使用移动数据同步" });
  await pending.click();
  await detail.locator("[role=switch][aria-busy=true]").waitFor();
  assert(!(await pending.isChecked()));
  await detail
    .locator("[data-toggle=net] [role=switch][aria-checked=true]")
    .waitFor();
  await detail.getByRole("switch", { name: "深色模式" }).click();
  assert.equal(await page.locator("html").getAttribute("data-theme"), "dark");
  await detail.getByRole("button", { name: "返回" }).click();
  await page.locator('a[href="#slider"]').click();
  await page.getByRole("slider", { name: "亮度" }).waitFor();
  await detail.evaluate(async (el) => {
    await Promise.allSettled(el.getAnimations().map((a) => a.finished));
  });
  const value = page.getByRole("slider", { name: "五档调节" });
  await value.press("ArrowRight");
  await page.getByText("第 4 档，共 5 档").waitFor();
  const first = await detail.locator(".celadon-card").first().boundingBox();
  assert(first);
  close(first.height, 116);
  const tickCard = await detail.locator(".celadon-card").nth(1).boundingBox();
  assert(tickCard);
  close(tickCard.y, 463);
  close(tickCard.height, 142);
  await page.mouse.move(4, 142);
  await page.mouse.down();
  await page.mouse.move(110, 142, { steps: 9 });
  await page.mouse.up();
  await page.locator(".celadon-page-home:not([inert])").waitFor();
}
