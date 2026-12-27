# Celadon UI 技术决策

## 产品定位

Celadon UI 是面向消费级产品（C 端）的多框架 UI 组件库。组件范围以消费级产品的实际需求为准，不追求全面覆盖企业后台（B 端）场景。

Celadon UI 以自身的设计语言为核心。使用者无需配置主题即可获得完整、一致的默认体验。允许适度定制，但不以搭建任意设计系统为目标。新增公开定制能力前，先确认它解决了哪些实际使用需求，以及是否值得长期维护。内部样式参数不自动成为公开配置项。

交互设计兼顾触屏与桌面使用场景，关键操作不能依赖鼠标悬停。以通用 Web 能力为基础，不针对特定应用容器单独设计 API。

## 首期支持范围

React、Solid 和 Vue 是首期同等优先的三个框架。三者提供一致的核心功能和交互行为，调用方式遵循各框架的原生习惯。

| 使用环境 | UI SDK 适配器   |
| -------- | --------------- |
| React    | `@ui-sdk/react` |
| Solid    | `@ui-sdk/solid` |
| Vue      | `@ui-sdk/vue`   |

React、Solid 和 Vue 均只支持各自的最新稳定版，不为旧版框架提供兼容适配。

Web Components 作为独立接入方式单独评估，不纳入三个框架的同等支持承诺。

## 技术基础

- **组件交互**：采用 [Vercel UI SDK](https://github.com/vercel-labs/ui)，由其提供键盘导航、焦点管理、选择和浮层等基础交互能力。
- **组件样式**：使用 [Tailwind CSS v4](https://tailwindcss.com/) 编译三端共享的组件 CSS，通过部件类名与状态属性表达变体。npm 优先提供可直接使用的 CSS，Registry 复用同一份源码，不另建运行时变体系统。详见[组件样式规范](spec/styles.md)。
- **组件开发**：按组件选择实现方式。适合复用的组件基于 shadcn/ui 的 UI SDK 版本二次开发；不适合的组件直接基于 UI SDK 实现。

## 工程组织与工具链

- **Monorepo**：采用 D2 方案，React、Solid、Vue 各自独立发布，样式与共享逻辑分别维护在 `styles` 和 `shared` 工作区包中。官方文档站放在 `apps/docs/`。详见 [Monorepo 工程结构说明](monorepo.md)。
- **包管理与任务编排**：统一使用 pnpm Workspaces 管理依赖、锁文件及跨包任务，不使用 Turborepo。
- **运行时**：仓库的开发、构建和自动化脚本使用 Bun，不以 Node.js 作为项目运行时。此选择不要求组件库使用者安装 Bun。
- **格式化**：使用 [Bun 内置格式化工具](https://bun.com/docs/format)，本地执行 `bun fmt`，持续集成执行 `bun fmt --check`。

## 公共 API 设计原则

面向使用 AI 辅助编程的开发者，以 shadcn/ui 的使用习惯为主要参考，不承诺完全兼容其全部 API。具体规则与验收依据见[公共 API 设计规范](spec/api.md)。

## 分发优先级

1. **首要方式：npm 包。** 每个平台独立发布，提供预编译 CSS，使用者无需安装 Tailwind CSS。
2. **次要方式：shadcn Registry。** 使用者按需将组件源码添加到自己的项目中，直接修改和维护，并在项目中使用 Tailwind CSS v4 编译样式。
