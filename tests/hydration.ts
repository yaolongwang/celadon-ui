import { resolve } from "node:path";
import { strict as assert } from "node:assert";
import type { Browser } from "playwright";

// Build the browser side with the consumer's own toolchain. Entries are virtual:
// the fixtures must not become published exports or inputs to a framework package.
const renderers = {
  react: `import {createElement as h} from 'react';
    import {hydrateRoot} from 'react-dom/client';
    hydrateRoot(root, h(Switch, props), {onRecoverableError: error => console.error(error.message)});`,
  vue: `import {createSSRApp,h} from 'vue';createSSRApp({render:()=>h(Switch,props)}).mount(root);`,
  solid: `import {createComponent} from 'solid-js';import {hydrate} from '@solidjs/web';hydrate(()=>createComponent(Switch,props),root);`,
};
export async function checkHydration(
  browser: Browser,
  name: keyof typeof renderers,
) {
  const cwd = resolve(import.meta.dir, "../apps", name);
  const load = (key: string) => import(Bun.resolveSync(key, cwd));
  const { build, createServer, defaultServerConditions } = await load("vite");
  const solid =
    name === "solid" ? (await load("@solidjs/vite-plugin")).default : null;
  const props = { "aria-label": "自动同步", defaultChecked: true };
  const lib = `@celadon-ui/${name}`;
  const entry = resolve(cwd, "hydration.entry.js");
  const config = {
    root: cwd,
    configFile: false,
    logLevel: "error",
    cacheDir: `../../tmp/hydration/${name}`,
  };
  let html: string;
  if (name === "react") {
    const { createElement } = await load("react");
    const { renderToString } = await load("react-dom/server");
    html = renderToString(createElement((await load(lib)).Switch, props));
  } else if (name === "vue") {
    const { h } = await load("vue");
    const { renderToString } = await load("vue/server-renderer");
    html = await renderToString(h((await load(lib)).Switch, props));
  } else {
    const server = await createServer({
      ...config,
      plugins: [solid({ ssr: true })],
      server: { middlewareMode: true, hmr: false, watch: null },
      optimizeDeps: { noDiscovery: true },
      ssr: {
        noExternal: [lib],
        resolve: { conditions: ["solid", ...defaultServerConditions] },
      },
    });
    try {
      const { runner } = server.environments.ssr;
      const { Switch } = await runner.import(lib);
      const { createComponent } = await runner.import("solid-js");
      const { renderToString, generateHydrationScript } =
        await runner.import("@solidjs/web");
      html =
        generateHydrationScript() +
        (await renderToString(() => createComponent(Switch, props)));
    } finally {
      await server.close();
    }
  }
  const result = await build({
    ...config,
    plugins: [
      solid?.({ ssr: true }),
      {
        name: "hydration-fixture",
        resolveId(id: string) {
          if (id === entry) return id;
        },
        load(id: string) {
          if (id === entry)
            return `import {Switch} from '${lib}'; const root=document.querySelector('main'); const props=${JSON.stringify(props)}; ${renderers[name]};`;
        },
      },
    ],
    build: {
      write: false,
      rolldownOptions: { input: entry, output: { codeSplitting: false } },
    },
  });
  const script = result.output.find(
    (chunk: { isEntry: boolean }) => chunk.isEntry,
  ).code;
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" || /hydration mismatch/i.test(m.text()))
      errors.push(m.text());
  });
  try {
    await page.setContent(`<!doctype html><main>${html}</main>`);
    const target = await page
      .getByRole("switch")
      .elementHandle({ timeout: 2000 });
    await page.addScriptTag({ type: "module", content: script });
    await page.evaluate(
      () =>
        new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
    assert(
      await target.evaluate(
        (el) => el === document.querySelector("[role=switch]"),
      ),
      `${name} replaced server markup: ${errors.join(", ")}`,
    );
    await target.click({ timeout: 2500 });
    await page
      .locator("[role=switch][aria-checked=false]")
      .waitFor({ timeout: 2500 });
    assert.deepEqual(errors, []);
    console.log(
      `${name}: hydrated server switch and toggled without replacement`,
    );
  } finally {
    await page.close();
  }
}
