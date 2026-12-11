# CODEBUDDY.md — 项目总纲

> 本文件是 CodeBuddy 在本项目的协作入口，只保留核心事实与红线。人读门面说明见 [`README.md`](README.md)。

## 1. 项目定位

- 本项目是**独立前端项目**，与后端 API 项目 `ceaseless-growth`（同级目录 `../ceaseless-growth`）前后端分离，通过 HTTP API 通信。
- 当前阶段只编译到 **H5**；同一套 H5 面向移动端与桌面浏览器，通过宽屏适配支持 PC。PC 指桌面浏览器访问，**不是**独立桌面客户端。
- App、小程序等平台未启用；`manifest.json` 中保留的配置仅表示框架具备相应能力，不代表已支持。
- 本项目不包含后端代码，不重复实现后端业务规则。

## 2. 技术基线

- 框架：uni-app x（Vue 3），蒸汽模式（vapor），视图层目标为 bytecode（`manifest.json`）。
- 工程工具：HBuilderX，不是 Vite CLI 工程；运行与构建通过 HBuilderX 菜单完成。
- 依赖管理：npm（`package.json` + `package-lock.json`）+ uni_modules（DCloud 插件市场）。
- 代码入口：`main.js`；根组件 `App.uvue`；页面位于 `pages/`，路由配置在 `pages.json`。
- 代码规范：ESLint 9 扁平配置 + Prettier 3；commitlint + Husky + lint-staged 约束提交。

## 3. 配置与数据流边界

- H5 请求目标由 `config/env.js` 的 `apiBaseUrl` 提供；当前尚未封装请求、未配置认证。
- `config/env.js` 基于 `process.env.NODE_ENV`：`运行` 对应 `development`，`发行` 对应 `production`；uni-app x 不支持自定义环境变量。
- 开发环境 `apiBaseUrl` 默认为 `http://localhost:8000`；生产地址待部署方案确认后填写。
- 后端演示接口 `/divine_number` 不代表正式业务契约；新增接口需与后端约定地址、参数、鉴权与响应格式。

## 4. 当前关键约束

- H5 路由模式为 `history`（`manifest.json` 的 `web.router.mode`）。部署时必须配置 SPA fallback，将非静态资源请求回退到 `index.html`，否则刷新子路由会 404；若静态托管不支持 rewrite，需改回 `hash` 并同步文档。
- `node_modules/`、`unpackage/`、`coverage/`、`*.log`、`.env.local` 已在 `.gitignore` 中忽略，不要提交。
- `.uvue` 文件暂不纳入 ESLint/Prettier 自动格式化范围，避免误格式化。
- 宽屏适配断点、状态管理方案、测试与 CI 均待后续确认，不作为当前已实现事实。

## 5. 协作红线

1. 未经明确授权，不升级依赖、不修改 `manifest.json` 的平台开关、不启用 App/小程序等未确认目标。
2. 不改变业务行为、API 契约、路由与构建产物结构；`history` 模式已明确确认，后续调整需再次确认。
3. 不主动执行 `npm install`、构建命令或任何安装命令；依赖安装与构建由用户完成。
4. Git 写操作（`add` / `commit` / `push` / `reset` 等）全部由用户完成，AI 不代为执行。
5. 不主动引入状态管理库、UI 组件库或第三方 SDK；如需引入，先说明方案与兼容性并获得确认。
6. 变更涉及路由、环境配置、依赖、平台策略或目录结构时，同步更新 `README.md` 与本文件。
7. 测试结果区分「通过 / 失败 / 未执行 / 环境受限」，不得虚报。

## 6. 常用命令（由用户自行执行）

```bash
npm install          # 安装 devDependencies 并初始化 Husky
npm run lint         # ESLint 检查
npm run lint:fix     # ESLint 修复
npm run format       # Prettier 格式化
```

HBuilderX 操作：「运行到浏览器」用于开发调试；「发行 → 网站-H5」用于构建。

> 若本文件与 `README.md` 冲突，以 `README.md` 中已确认的项目事实为准，并指出差异等待确认。
