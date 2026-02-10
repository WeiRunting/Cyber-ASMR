# Copilot 使用说明（供 AI 代理）

目的：让 AI 编码代理立即在此仓库中高效工作 — 重点是项目架构、关键工作流、约定与可操作示例。

1) 概览（大局）
- 这是一个基于 Vite + React + TypeScript 的前端单页应用（入口：[src/main.tsx](src/main.tsx)）。
- UI 由一组可复用原子组件构成，位于 [src/components/ui](src/components/ui)。这些组件使用 Radix UI、Tailwind 以及 `class-variance-authority`/`clsx` 组合样式。

2) 启动 / 构建 / 检查（必须精准）
- 本地开发：`npm run dev`（启动 Vite dev server，热重载/快速刷新）。
- 生产构建：`npm run build`（先执行 `tsc -b` 做 TypeScript 项目引用构建，再执行 `vite build`）。
- 预览构建产物：`npm run preview`。
- 代码风格检查：`npm run lint`（项目根的 `eslint.config.js` 控制规则）。

3) 关键目录与示例文件
- 入口与样式：[src/main.tsx](src/main.tsx)、[src/index.css](src/index.css)、[tailwind.config.js](tailwind.config.js)
- 可复用 UI：`src/components/ui/`（例如 `button.tsx`, `input.tsx`, `card.tsx`）— 新增基础组件请放在此目录。
- 页面/区块：`src/sections/`（例如 `VisualSleepSection.tsx`, `WhiteNoiseSection.tsx`）展示如何组合 UI 原子组件。
- 业务工具与钩子：`src/lib/utils.ts`、`src/hooks/use-mobile.ts`。

4) 常见模式与约定（可直接应用）
- 样式：使用 Tailwind 原子类与 `class-variance-authority` 作变体管理，优先在组件内部归一化 class 逻辑。
- 组件位置：将通用且无状态的 UI 组件放 `src/components/ui`；如果是某个页面专用的组合组件，放到 `src/sections` 或页面目录下。
- 表单：使用 `react-hook-form` + `@hookform/resolvers`，查看现有 `input.tsx` 与 `form.tsx` 的用法作为参考。
- 状态/主题：仓库使用 `next-themes` 处理主题切换（参考 `App.tsx` 中的主题初始化）。

5) 集成点与外部依赖（可查验）
- Radix UI：大量低级可访问性组件（见 `src/components/ui` 中的实现）。
- 可视化：`recharts` 在项目中用于图表。若改图表，请遵循 `chart.tsx` 的数据结构。
- 其他：`vaul`、`sonner`、`lucide-react` 等第三方包用于密钥/通知/图标，修改时检查 `package.json` 依赖。

6) TypeScript / ESLint / 构建细节
- TypeScript 项目配置分为 `tsconfig.app.json` 与 `tsconfig.node.json`；构建脚本会调用 `tsc -b`，因此在修改 `tsconfig` 或新增引用项目时请先运行 `tsc -b` 验证增量构建。
- ESLint 配置在 `eslint.config.js`；本仓库未包含测试框架（无 jest/vitest 配置），不要假定存在自动化测试脚本。

7) 搜索与修改建议（具体可操作示例）
- 查找某个组件被使用的位置：全局搜索组件名（例如 `Button` 或文件名 `button.tsx`）以确保同时更新使用处。
- 新建组件示例：在 `src/components/ui/button.tsx` 创建组件并在需要的 `sections` 中直接导入使用。
- 修改构建流程：若需改变 `build` 步骤，请同时更新 `package.json` 的 `build` 脚本并确保 `tsc -b` 与 `vite build` 在本地可成功运行。

8) 不要假设的事（重要）
- 仓库没有 tests 脚本或后端服务；不要生成或修改与后端交互的代码，除非新文件中明确添加了 API 调用并附带注释说明。
- 不要改动 `tailwind.config.js` 或 `postcss.config.js` 除非你确定样式问题需全局调整。

如需我把内容合并到现有 `.github/copilot-instructions.md`（若存在），或把部分点扩展为示例 PR/代码片段，请告诉我想先聚焦的部分。谢谢！
