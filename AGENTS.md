# 项目协作指南

本仓库是独立实现的 ColorOS 17 风格 Web 组件库。面向消费级产品，优先保持设计一致、默认可用、API 可预测。不要把临时项目名扩散到新的内部模块或工具名中。

## 工作顺序

1. 先读 [技术决策](docs/DECISIONS.md)、[工程说明](docs/monorepo.md) 和 [规范索引](docs/spec/README.md)。按任务阅读对应组件和交互规范。
2. 规范驱动开发：先写明行为与验收条件，再改实现；架构和进度说明写在 `docs/`，不要放入 `docs/spec/`。未确定的产品选项不要写成规范。
3. 按组件贯穿三端，同一项变更同时维护 React、Solid、Vue 的实现、示例和测试。多人并行时明确文件边界，由集成人员统一更新入口、依赖和锁文件。不得覆盖其他人的工作。
4. 在任务范围内主动推进到验证完成。报告实际执行结果和未验证边界，不能把成功编译等同于浏览器交互或真机还原。未经授权不发布、不推送、不代选开源许可证。

## 工程边界

- `packages/{react,solid,vue}/src/components/` 分别使用相应的 UI SDK 适配器。先查已安装版本的类型和实际 DOM，不假设三个适配器的签名相同。
- `packages/styles/src/` 维护共享 CSS；无全局 Preflight。`packages/shared/src/` 只放框架无关代码。避免跨包相对导入、同义属性和第二套手写 Registry 源码。
- 新增组件组要联动三个包入口、样式入口、`tooling/registry/build.ts`、`apps/showcase/catalog.ts`、三端预览及浏览器测试。不可直接编辑 `dist/`。
- 根 README 供访客阅读。调试、构建细节放在 [开发指南](docs/development.md)。所有临时文件、截图和本地资料仅放 `tmp/` 或 `local/`，不要提交。

## 工具和验收

- 仅用 pnpm 管理依赖与 Pipeline。依赖版号统一写入 `pnpm-workspace.yaml`，包清单使用 `catalog:` 或 `workspace:*`。优先最新稳定且兼容的版本，禁止引入其他锁文件。发布包从根版本同步，运行 `pnpm versions:sync`。
- 项目脚本、测试和自动化使用 Bun + TypeScript，不用 Python 或 Node.js 运行脚本。用 `bun check` 做类型检查、`bun lint` 做静态分析、`bun fmt` 做格式化；TypeScript 编译器用于生成 JS 和声明。
- 首次运行 `pnpm install --frozen-lockfile`，然后 `pnpm pipeline --full`。局部开发用 `pnpm --filter @celadon-ui/react... run build` 等。改动后执行 `pnpm verify`；并行协作期间只格式化负责的文件。
