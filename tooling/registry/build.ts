import { join, posix } from "node:path";

const root = join(import.meta.dir, "../..");
const frameworks = ["react", "solid", "vue"] as const;
const groups = [
  "button",
  "switch",
  "forms",
  "overlays",
  "content",
  "navigation",
  "interactive",
  "chrome",
  "pickers",
];

function file(path: string, content: string) {
  // Raw files keep framework-specific JSX, directives and CSS imports intact.
  return {
    type: "registry:file",
    path,
    target: `@ui/celadon/${path}`,
    content,
  };
}

async function styles() {
  const files = new Map<string, ReturnType<typeof file>>();
  async function visit(path: string) {
    if (files.has(path)) return;
    const css = await Bun.file(join(root, "packages/styles/src", path)).text();
    files.set(path, file(`styles/${path}`, css));
    for (const [, specifier] of css.matchAll(/@import\s+["']([^"']+)["']/g)) {
      const child = posix.join(posix.dirname(path), specifier);
      if (!specifier.startsWith(".") || child.startsWith("../")) {
        throw new Error(
          `Expected a local style import: ${specifier} in ${path}`,
        );
      }
      await visit(child);
    }
  }
  await visit("index.css");
  return [...files.values()];
}

export async function buildRegistry(out = join(root, "tmp/registry")) {
  const { catalog } = Bun.YAML.parse(
    await Bun.file(join(root, "pnpm-workspace.yaml")).text(),
  ) as {
    catalog: Record<string, string>;
  };
  function dependency(name: string) {
    if (!catalog[name]) throw new Error(`Missing catalog entry: ${name}`);
    return `${name}@${catalog[name]}`;
  }
  const css = await styles();
  const shared = file(
    "shared/index.ts",
    await Bun.file(join(root, "packages/shared/src/index.ts")).text(),
  );
  const modules = [shared];
  for (const match of shared.content.matchAll(/from "\.\/([\w-]+)\.js"/g)) {
    const path = `${match[1]}.ts`;
    modules.push(
      file(
        `shared/${path}`,
        await Bun.file(join(root, "packages/shared/src", path)).text(),
      ),
    );
  }
  for (const framework of frameworks) {
    const dependencies = ["@ui-sdk/core", `@ui-sdk/${framework}`].map(
      dependency,
    );
    for (const name of groups) {
      const path = `${name}.${framework === "vue" ? "ts" : "tsx"}`;
      const source = await Bun.file(
        join(root, "packages", framework, "src/components", path),
      ).text();
      const code = source.replaceAll(
        /(["'])@internal\/shared\1/g,
        '"./shared"',
      );
      const client =
        framework === "react" && !/^["']use client["']/.test(code)
          ? '"use client";\n\n'
          : "";
      const files = [file(path, client + code), ...css];
      if (code.includes('"./shared"')) files.push(...modules);
      const item = {
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
        name,
        type: "registry:item",
        dependencies: code.includes("@ui-sdk/") ? dependencies : [],
        files,
      };
      await Bun.write(
        join(out, framework, `${name}.json`),
        JSON.stringify(item, null, 2) + "\n",
      );
    }
  }
}

if (import.meta.main) await buildRegistry();
