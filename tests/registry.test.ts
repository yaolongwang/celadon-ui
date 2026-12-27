import { beforeAll, expect, test } from "bun:test";
import { join, resolve } from "node:path";
import { buildRegistry } from "../tooling/registry/build";

const root = join(import.meta.dir, "..");
const out = join(root, "tmp/registry");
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

type RegistryFile = {
  path: string;
  type: string;
  target: string;
  content: string;
};

beforeAll(() => buildRegistry(out));

test("each shadcn URL carries the module, local imports and shared Tailwind source", async () => {
  const { catalog } = Bun.YAML.parse(
    await Bun.file(join(root, "pnpm-workspace.yaml")).text(),
  ) as {
    catalog: Record<string, string>;
  };
  const cssRoot = join(root, "packages/styles/src");
  const styles = [...new Bun.Glob("**/*.css").scanSync(cssRoot)].sort();
  for (const framework of ["react", "solid", "vue"]) {
    const sdk = `@ui-sdk/${framework}`;
    for (const name of groups) {
      const json = Bun.file(join(out, framework, `${name}.json`));
      const item = await json.json();
      expect(item).toMatchObject({
        name,
        type: "registry:item",
        $schema: "https://ui.shadcn.com/schema/registry-item.json",
      });
      expect(item.registryDependencies).toBeUndefined();
      expect(JSON.stringify(item)).not.toMatch(
        /@internal\/|@celadon-ui\/|workspace:|catalog:/,
      );
      const files = new Map<string, string>();
      for (const file of item.files as RegistryFile[]) {
        expect(file.type).toBe("registry:file");
        expect(file.target).toBe(`@ui/celadon/${file.path}`);
        expect(files.has(file.path)).toBe(false);
        files.set(file.path, file.content);
      }
      const path = `${name}.${framework === "vue" ? "ts" : "tsx"}`;
      const code = files.get(path)!;
      if (framework === "react") expect(code).toStartWith('"use client";');
      const source = await Bun.file(
        join(root, "packages", framework, "src/components", path),
      ).text();
      expect(code.replaceAll('"./shared"', '"@internal/shared"')).toEndWith(
        source,
      );
      expect(item.dependencies).toEqual(
        source.includes("@ui-sdk/")
          ? ["@ui-sdk/core", sdk].map((pkg) => `${pkg}@${catalog[pkg]}`)
          : [],
      );
      if (source.includes("@internal/shared")) {
        for (const [, module] of files
          .get("shared/index.ts")!
          .matchAll(/from "\.\/([\w-]+)\.js"/g))
          expect(files.has(`shared/${module}.ts`)).toBe(true);
        expect(files.get("shared/index.ts")).toBe(
          await Bun.file(join(root, "packages/shared/src/index.ts")).text(),
        );
      }
      for (const style of styles) {
        expect(files.get(`styles/${style}`)).toBe(
          await Bun.file(join(cssRoot, style)).text(),
        );
      }
    }
  }
});

// Optional: exercise the real CLI without making shadcn a workspace dependency.
const cli = process.env.SHADCN_CLI;
if (cli)
  test("shadcn resolves all HTTP items under a custom UI alias", async () => {
    const cwd = join(root, "tmp/registry-consumer");
    await Bun.write(
      join(cwd, "package.json"),
      JSON.stringify({ name: "consumer", private: true }),
    );
    await Bun.write(join(cwd, "src/app.css"), "");
    await Bun.write(
      join(cwd, "tsconfig.json"),
      JSON.stringify({ compilerOptions: { paths: { "@/*": ["./src/*"] } } }),
    );
    await Bun.write(
      join(cwd, "components.json"),
      JSON.stringify({
        style: "new-york",
        tsx: true,
        rsc: false,
        tailwind: {
          config: "",
          css: "src/app.css",
          baseColor: "neutral",
          cssVariables: true,
        },
        aliases: {
          ui: "@/controls",
          components: "@/components",
          utils: "@/lib/utils",
        },
      }),
    );
    using server = Bun.serve({
      hostname: "127.0.0.1",
      port: 0,
      fetch(request) {
        const { pathname } = new URL(request.url);
        if (!/^\/(react|solid|vue)\/[a-z]+\.json$/.test(pathname))
          return new Response(null, { status: 404 });
        return new Response(Bun.file(join(out, pathname)));
      },
    });
    for (const framework of ["react", "solid", "vue"]) {
      const urls = groups.map(
        (name) => `${server.url}${framework}/${name}.json`,
      );
      const proc = Bun.spawn(
        [process.execPath, resolve(cli), "add", ...urls, "--dry-run", "-y"],
        { cwd, stdout: "pipe", stderr: "inherit" },
      );
      const output = await new Response(proc.stdout).text();
      expect(await proc.exited).toBe(0);
      for (const name of groups)
        expect(output).toContain(
          `src/controls/celadon/${name}.${framework === "vue" ? "ts" : "tsx"}`,
        );
      expect(output).toContain("src/controls/celadon/shared/index.ts");
      expect(
        output.match(/src\/controls\/celadon\/styles\/index\.css/g),
      ).toHaveLength(1);
      expect(output).toContain(`@ui-sdk/${framework}@`);
    }
  }, 30000);
