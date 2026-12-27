import { cp, mkdir, realpath, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { buildRegistry } from "../../tooling/registry/build";

const root = await realpath(resolve(import.meta.dir, "../.."));
const site = resolve(root, "tmp/site");
await mkdir(resolve(root, "tmp"), { recursive: true });
if ((await realpath(resolve(root, "tmp"))) !== resolve(root, "tmp"))
  throw Error("Invalid output path");
await rm(site, { force: true, recursive: true });
await mkdir(site, { recursive: true });
await buildRegistry(resolve(site, "r"));
for (const framework of ["react", "solid", "vue"]) {
  await cp(resolve(root, `apps/${framework}/dist`), resolve(site, framework), {
    recursive: true,
  });
}
