import { expect, test } from "bun:test";
import { resolve } from "node:path";

const app = (name: string) => resolve(import.meta.dir, "../apps", name);
const load = (name: string, id: string) =>
  import(Bun.resolveSync(id, app(name)));

type Render = (
  name: string,
  props: Record<string, unknown>,
  text?: string,
) => Promise<string>;

async function checkMarkup(render: Render) {
  const button = await render("Button", {}, "Save <draft>");
  expect(button).toMatch(/<button\b[^>]*data-slot="button"/);
  expect(button).toContain('type="button"');
  expect(button).toContain("Save &lt;draft");

  for (const checked of [true, false]) {
    const html = await render("Switch", { checked });
    expect(html).toMatch(/<button\b[^>]*role="switch"/);
    expect(html).toContain(`aria-checked="${checked}"`);
    const input = html.match(/<input\b[^>]*>/)?.[0] ?? "";
    expect(input).toContain('type="checkbox"');
    expect(/\schecked(?:[\s=>])/.test(input)).toBe(checked);
  }

  for (const [name, suffix] of Object.entries({
    Card: "card",
    Avatar: "avatar",
    Badge: "badge",
    ListItem: "list-item",
  })) {
    const html = await render(name, {}, `Hello ${name}`);
    expect(html).toContain(`Hello ${name}`);
    expect(html).toContain(`class="celadon-${suffix}"`);
  }
  expect(await render("Separator", {})).toContain("<hr");
  expect(await render("Skeleton", {})).toContain('aria-hidden="true"');
  expect(await render("Spinner", { "aria-label": "Loading" })).toContain(
    'role="status"',
  );
  const progress = await render("Progress", { value: 42, max: 100 });
  expect(progress).toContain("<progress");
  expect(progress).toContain('value="42"');
  expect(progress).toContain('max="100"');
}

test("React SSR: Button, Switch and content", async () => {
  const { createElement } = await load("react", "react");
  const { renderToString } = await load("react", "react-dom/server");
  const ui = await load("react", "@celadon-ui/react");
  await checkMarkup(async (name, props, text) =>
    renderToString(createElement(ui[name], props, text)),
  );
});

test("Vue SSR: Button, Switch and content", async () => {
  const { h } = await load("vue", "vue");
  const { renderToString } = await load("vue", "vue/server-renderer");
  const ui = await load("vue", "@celadon-ui/vue");
  await checkMarkup((name, props, text) =>
    renderToString(h(ui[name], props, text && { default: () => text })),
  );
});

test("Solid 2 SSR: Button, Switch and content", async () => {
  const { createServer, defaultServerConditions } = await load("solid", "vite");
  const { default: solid } = await load("solid", "@solidjs/vite-plugin");
  // Keep the package's preserved JSX in Vite's SSR transform pipeline.
  const server = await createServer({
    root: app("solid"),
    configFile: false,
    cacheDir: "../../tmp/ssr/cache",
    plugins: [solid({ ssr: true })],
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
    ssr: {
      noExternal: ["@celadon-ui/solid"],
      resolve: { conditions: ["solid", ...defaultServerConditions] },
    },
  });
  try {
    const { runner } = server.environments.ssr;
    const ui = await runner.import("@celadon-ui/solid");
    const { createComponent } = await runner.import("solid-js");
    const { renderToString } = await runner.import("@solidjs/web");
    await checkMarkup(async (name, props, children) =>
      renderToString(
        () =>
          createComponent(ui[name], children ? { ...props, children } : props),
        { noScripts: true },
      ),
    );
  } finally {
    await server.close();
  }
}, 15000);
