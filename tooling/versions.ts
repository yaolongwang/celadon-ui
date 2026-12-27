import { resolveCatalog } from "./catalog";

const { version } = await Bun.file("package.json").json();
if (!Bun.semver.satisfies(version, version))
  throw Error("Invalid workspace version");
for (const file of [
  "package.json",
  ...new Bun.Glob("{apps,packages}/*/package.json").scanSync("."),
]) {
  const pkg = await Bun.file(file).json();
  if (file.startsWith("packages/") && pkg.version !== version) {
    if (!Bun.argv.includes("--write"))
      throw Error(`Run pnpm versions:sync to update ${file}`);
    pkg.version = version;
    await Bun.write(file, JSON.stringify(pkg, null, 2) + "\n");
  }
  for (const group of [
    pkg.dependencies,
    pkg.devDependencies,
    pkg.peerDependencies,
  ]) {
    for (const [name, spec] of Object.entries(group ?? {})) {
      if (spec !== "catalog:" && !String(spec).startsWith("workspace:"))
        throw Error(`${file}: manage ${name} through the pnpm catalog`);
    }
  }
  resolveCatalog(pkg);
}
