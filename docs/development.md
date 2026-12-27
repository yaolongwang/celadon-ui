# 本地开发

本地使用满足根包 `engines` 要求的 pnpm（>=12.4.0）与 Bun（>=1.5.0）版本，不锁定具体小版本、不自动下载切换工具版本。预览站使用本地构建的三套框架包，无需发布、登录或配置 API 密钥。

```sh
pnpm install --frozen-lockfile
pnpm pipeline --full
pnpm dev
```

打开终端中的本机地址。文档站收录 36 个组件示例（分 6 组导航），右上角切换框架和明暗主题；按 `/` 搜索。首页的「打开完整示例」仅把壁纸偏好保存在浏览器，不修改系统设置。

## 迭代

`pnpm dev` 运行文档站，引用三端已构建的静态页面。仅修改文档前端时支持热更新。改组件后先运行 `pnpm build`，再刷新页面。单端开发可用 `pnpm --filter @celadon-ui/solid... run build` 后执行 `pnpm --filter @preview/solid run dev`，替换框架名即可切换目标。

普通组件包导入一次 `@celadon-ui/<框架>/styles.css` 即可，宿主不需要 Tailwind。Solid 2 需配置 `@solidjs/vite-plugin` 处理 JSX。仓库开发命令不代表已将包发布到 npm。另见 [Registry 接入](registry.md)、[SSR 范围](ssr.md)。

## 验收和版本

- `pnpm verify` 校验版本、格式、Lint，运行全量 Pipeline、工具类型检查、打包安装、Registry、SSR 和浏览器测试。安装 Chrome 后可直接执行。浏览器回归通过 `bun tests/preview.ts` 单独运行；截图只写入 `tmp/screens/`。
- `pnpm pipeline --full` 不依赖已配置远程仓库。`pnpm pipeline` 的增量模式依赖 Git 基线；首次构建或检出历史不完整时请使用全量模式。
- `bun check` 负责类型诊断，`tsc` 仅在发布构建中生成 ESM、JSX 和类型声明。Solid 预览使用 `@solidjs/vite-plugin` 默认的原生编译器处理 JSX。
- 依赖版本只改根工作区 `catalog`。框架的开发依赖与 `peerDependencies` 共用版本范围，升级时需确认对外兼容范围。更新后运行 `pnpm install` 并检查锁文件。各包的发布版本从根清单的 `version` 同步：修改该字段后执行 `pnpm versions:sync`。
- `pnpm --filter '@celadon-ui/*' -r pack --pack-destination "$PWD/tmp"` 生成本地压缩包。公开发布前需另行确定品牌、包名、授权、账号权限和正式版号。

默认浏览器回归使用 Chrome。额外引擎可安装到本地临时目录并使用同一套 TypeScript 测试：

```sh
export PLAYWRIGHT_BROWSERS_PATH="$PWD/tmp/browsers"
bun --bun playwright install webkit firefox
BROWSER_ENGINE=webkit bun tests/preview.ts
BROWSER_ENGINE=firefox bun tests/preview.ts
```

三端全量目录下，Chrome、WebKit 和 Firefox 均应完成每端 38 页（首页 + 36 个组件示例 + 表单联动页）的检查。若在已有的命令沙箱环境中运行 Firefox 遇到内容进程 `sandbox_init` 失败导致的 `Target crashed`，可附加 `MOZ_DISABLE_CONTENT_SANDBOX=1 MOZ_DISABLE_GMP_SANDBOX=1 MOZ_DISABLE_RDD_SANDBOX=1` 关闭其嵌套沙箱后再运行（仅限本地测试）。

移动视口和触摸模拟不等于 ColorOS 真机校准，没有据此声称像素或动效完全一致。
