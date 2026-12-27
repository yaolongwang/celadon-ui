import workspace from "../pnpm-workspace.yaml";

type Dependencies = Record<string, string>;
export function resolveCatalog(pkg: {
  dependencies?: Dependencies;
  devDependencies?: Dependencies;
  peerDependencies?: Dependencies;
}) {
  for (const group of [
    pkg.dependencies,
    pkg.devDependencies,
    pkg.peerDependencies,
  ]) {
    if (!group) continue;
    for (const [name, value] of Object.entries(group)) {
      if (value !== "catalog:") continue;
      const version = workspace.catalog[name];
      if (!version) throw Error(`Missing catalog entry: ${name}`);
      group[name] = version;
    }
  }
}
