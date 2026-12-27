import { copyFile, mkdir } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";

// Ship a self-contained package: workspace-only imports must not escape into JS or declarations.
const dist = resolve("dist");
const shared = resolve(dist, "_shared");
await mkdir(shared, { recursive: true });
await copyFile("../styles/dist/styles.css", resolve(dist, "styles.css"));
for await (const file of new Bun.Glob("**/*.{js,jsx,d.ts}").scan({
  cwd: "../shared/dist",
  onlyFiles: true,
})) {
  const target = resolve(shared, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(resolve("../shared/dist", file), target);
}
for await (const file of new Bun.Glob("**/*.{js,jsx,d.ts}").scan({
  cwd: dist,
  absolute: true,
  onlyFiles: true,
})) {
  const path = relative(dirname(file), resolve(shared, "index.js")).replaceAll(
    "\\",
    "/",
  );
  const text = await Bun.file(file).text();
  const result = text.replace(
    /(['"])@internal\/shared\1/g,
    `"${path.startsWith(".") ? path : "./" + path}"`,
  );
  if (result.includes("@internal/"))
    throw new Error(`Unresolved workspace dependency in ${file}`);
  if (result !== text) await Bun.write(file, result);
}
