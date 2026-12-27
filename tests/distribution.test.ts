import { expect, test } from "bun:test";
import { cp, mkdir, mkdtemp, writeFile, rm, realpath } from "node:fs/promises";
import { dirname, basename, join } from "node:path";
import { resolveCatalog } from "../tooling/catalog";

// Use a nested workspace so pnpm installs the tarball rather than a workspace link.
for (const name of ["react", "solid", "vue"]) {
  test(`${name}: pack, install and build without the workspace`, async () => {
    await mkdir("tmp", { recursive: true });
    const temp = await realpath("tmp");
    const prefix = `ui-consumer-${name}-`;
    const dir = await mkdtemp(join(temp, prefix));
    try {
      const app = join(dir, name);
      const run = (cwd: string, ...args: string[]) => {
        const result = Bun.spawnSync(["pnpm", ...args], { cwd });
        if (result.exitCode !== 0)
          throw new Error(`${cwd}: ${result.stdout}\n${result.stderr}`);
      };
      run(`packages/${name}`, "pack", "--pack-destination", dir);
      const [archive] = Array.from(new Bun.Glob("*.tgz").scanSync(dir));
      expect(archive).toBeDefined();
      await cp("apps/showcase", join(dir, "showcase"), { recursive: true });
      await cp(`apps/${name}`, app, {
        recursive: true,
        filter: (path) =>
          !/\/(node_modules|dist|package.json|tsconfig.json)$/.test(path),
      });
      const pkg = await Bun.file(`apps/${name}/package.json`).json();
      resolveCatalog(pkg);
      await writeFile(join(app, "pnpm-workspace.yaml"), 'packages: ["."]\n');
      pkg.dependencies[`@celadon-ui/${name}`] = `file:../${archive}`;
      await writeFile(join(app, "package.json"), JSON.stringify(pkg));
      run(app, "install", "--ignore-scripts", "--prefer-offline");
      run(app, "run", "build");
      const css = await Bun.file(
        join(app, `node_modules/@celadon-ui/${name}/dist/styles.css`),
      ).text();
      expect(css).toContain(".celadon-switch");
      expect(css).not.toMatch(/@apply|@reference|@tailwind|@internal\//);
    } finally {
      if (
        dirname(dir) === temp &&
        basename(dir).startsWith(prefix) &&
        (await realpath(dir)) === dir
      ) {
        await rm(dir, { recursive: true });
      }
    }
  }, 90000);
}
