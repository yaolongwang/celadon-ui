# Monorepo 工程结构说明

按框架划分编译和发布边界，组件样式与框架无关的逻辑分别集中维护。开发一个组件时，以相同的组件标识关联各包源码、规范和测试。

## 目录职责

以下是目标结构，不要求预建空目录。`button` 仅用来示例跨包路径。

```text
.
├── apps/
│   ├── docs/                       # 面向使用者的官方文档网站
│   ├── react/                      # React 开发与验证应用
│   ├── solid/                      # Solid 开发与验证应用
│   └── vue/                        # Vue 开发与验证应用
├── packages/
│   ├── react/src/components/button.tsx
│   ├── solid/src/components/button.tsx
│   ├── vue/src/components/button.vue
│   ├── styles/src/
│   │   ├── components/button.css    # 三端共用的组件样式
│   │   ├── tokens/
│   │   ├── themes/
│   │   ├── animations/
│   │   ├── utilities/
│   │   └── index.css
│   └── shared/src/
│       ├── components/button.ts    # 共享的变体类型、默认值及纯逻辑
│       ├── primitives/
│       ├── types/
│       └── utils/
├── docs/
│   ├── DECISIONS.md                # 产品与技术决策
│   ├── monorepo.md                 # 工程结构说明
│   └── spec/                       # 开发规范与验收依据
├── tooling/
│   ├── build/                      # 共用构建工具
│   └── registry/                   # Registry 生成与校验
├── tests/                          # 跨框架行为及分发集成测试
├── scripts/                        # 仓库维护脚本
├── .github/
├── package.json
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── tsconfig.json
└── bunfig.toml
```

## 包边界

- `react`、`solid`、`vue` 是三个独立的工作区包和 npm 发布单元，各自声明框架与 UI SDK 适配器依赖，分别处理 JSX、Vue 单文件组件、类型检查和构建。三个包不得互相依赖。
- `styles` 是独立的样式工作区包，按[组件样式规范](spec/styles.md)维护 CSS，不依赖框架运行时。`shared` 只放确实跨端复用的类型、常量和逻辑，不导入框架包或框架专用的 UI SDK 适配器。
- 工作区包通过 `workspace:` 协议声明本地依赖，使用包入口引用，不通过相对路径访问其他包的 `src`。内部包名、目录、类型和工具函数不绑定临时品牌名。
- 简单组件使用单文件；需要拆分时改为同名目录并提供统一入口。框架特有的辅助逻辑留在对应框架包内。没有共享逻辑的组件不创建占位模块。

## 任务执行与分发

- 使用 pnpm Workspaces 管理工作区和根锁文件。跨包构建与检查使用 [pnpm pipeline](https://pnpm.io/cli/pipeline)，不引入 Turborepo。`pipelines` 定义任务集合，`tasks.dependsOn` 决定执行顺序，`outputs` 声明可缓存的输出。该命令自 pnpm 12.4.0 起提供，目前仍属实验性功能；根包通过 `engines.pnpm` 要求 pnpm >= 12.4.0，不锁定具体小版本。
- `pnpm pipeline` 先按冻结锁文件安装依赖，默认检查受变更影响的项目及其下游。全量验证使用 `pnpm pipeline --full`；本地只运行个别包的脚本时可用 `pnpm --filter`。
- pnpm 负责任务调度，包脚本显式使用 Bun 执行项目代码。格式化使用 `bun fmt`，只读检查使用 `bun fmt --check`。
- npm 包和 shadcn Registry 从同一份框架源码、共享模块和 CSS 生成。Registry 构建负责转换导入路径、收集依赖和生成分发文件，不手工维护第二份组件实现。

## 验收

- [x] 可选择任一框架包及其依赖独立构建，不要求先构建其他框架或文档站。
- [x] 在干净项目中安装任一框架发布包，不需要安装其他框架；JS、类型声明及 CSS 不引用未发布的内部包或仓库路径。
- [x] 同一组件的跨端实现、样式、规范与测试可通过统一标识定位。修改共享样式后，npm 和 Registry 产物均反映该修改。
