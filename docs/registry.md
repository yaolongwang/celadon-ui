# 通过 shadcn 安装 Celadon 源码

适用于已配置 TypeScript、Tailwind CSS v4 和 shadcn `components.json` 的项目。使用官方 `shadcn` CLI（验证版本 4.24.1）。React、Solid 2（含 `@solidjs/web` 与 JSX 编译器）、Vue 3 由宿主项目提供。CLI 只负责复制源码和添加依赖，不负责配置框架。

## 安装

在消费项目中把 `BASE` 换成静态目录的实际地址。下例使用本地预览服务，不代表已有公开站点。

```sh
BASE=http://127.0.0.1:4174
FRAMEWORK=react # 或 solid、vue；同一项目只选一种
bunx shadcn@4.24.1 add "$BASE/$FRAMEWORK/button.json" "$BASE/$FRAMEWORK/forms.json"
```

可用组为 `button`、`switch`、`forms`、`overlays`、`content`、`navigation`、`interactive`、`chrome`、`pickers`，一个 URL 添加一个模块的全部导出。可在命令后附加 `--dry-run` 先查看改动。各 URL 自包含，不必填写 `registries` 或注册命名空间。需要 UI SDK 的组会声明对应适配器及 `@ui-sdk/core`。

文件写入 `components.json` 的 `aliases.ui` 所指目录下的 `celadon/`。例如 `aliases.ui` 为 `@/components/ui` 时，应用入口导入一次样式，在页面按需导入组件：

```ts
import "@/components/ui/celadon/styles/index.css";
import { Button } from "@/components/ui/celadon/button";
import { Input } from "@/components/ui/celadon/forms";
```

样式是 Tailwind v4 源文件，需经过项目的 CSS 编译流程。每组携带相同的完整样式树，依赖共享逻辑的组件还会带上同目录的 `shared.ts`。安装后可直接修改；再次添加或升级时注意先用 `--diff` 检查本地改动，尤其是共享文件，不要盲目覆盖。

## 生成与预览

在本仓库根目录执行：

```sh
bun tooling/registry/build.ts
bun -e 'Bun.serve({hostname:"127.0.0.1",port:4174,fetch(req){const p=new URL(req.url).pathname;return /^\/(react|solid|vue)\/[a-z]+\.json$/.test(p)?new Response(Bun.file("tmp/registry"+p)):new Response(null,{status:404})}})'
```

发布时将 `tmp/registry/` 内的三个框架目录原样复制到静态站点即可。每次发布都从框架模块、共享逻辑及样式入口的本地导入重新生成，依赖版本取根工作区 catalog，不维护另一份组件源码。React 模块补上包入口的 `"use client"` 指令。使用 [registry-item schema](https://ui.shadcn.com/schema/registry-item.json) 中的 `registry:item` 和带 `target` 的 `registry:file`，让 CLI 保留框架源码与相对路径；`@ui/` 是 CLI 内置目标占位符，不是用户命名空间。

## 验证

```sh
# 离线检查全部条目、依赖版本、源码一致性和样式完整性
bun test tests/registry.test.ts

# 可选：仅在 tmp 下准备 CLI，启动临时 HTTP 服务并用真实 CLI 预演三端安装
mkdir -p tmp/registry-check
(cd tmp/registry-check && bun init -y --minimal && bun add --ignore-scripts shadcn@4.24.1)
SHADCN_CLI=tmp/registry-check/node_modules/shadcn/dist/index.js bun test tests/registry.test.ts
```
