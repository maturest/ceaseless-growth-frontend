# ceaseless-growth-frontend

> 易学推演服务的独立前端项目。当前阶段以 H5 为唯一编译目标，同一套 H5 面向移动端与桌面浏览器，不包含后端代码，也不打包独立桌面客户端。

## 1. 项目定位

- 本项目是**独立前端项目**，与后端 API 项目 `ceaseless-growth`（同级目录 `../ceaseless-growth`）分离，二者通过 HTTP API 通信。
- 当前阶段只计划编译到 **H5**，并在桌面浏览器中通过宽屏适配获得可用的 PC 体验。
- “支持 PC”指同一套 H5 在桌面浏览器可用并做宽屏适配，**不是**打包为 Windows/macOS 桌面客户端。
- `manifest.json` 中保留了 App、小程序等平台配置，仅表示框架具备相应能力；这些平台当前尚未启用，也不作为已支持状态。

## 2. 技术栈

| 项 | 说明 | 依据 |
|---|---|---|
| 框架 | uni-app x（Vue 3） | `manifest.json`、`main.js`、`.uvue` 文件 |
| 渲染模式 | 蒸汽模式（vapor），视图层目标为 bytecode | `manifest.json` 的 `uni-app-x` 配置 |
| 工程工具 | HBuilderX（项目未采用 Vite CLI 工程结构） | 根目录无 CLI 构建配置 |
| 依赖管理 | npm + uni_modules | `package.json`、DCloud 插件市场 |
| 样式 | `uni.scss` 提供主题变量，页面使用局部样式 | `uni.scss`、`App.uvue` |
| 当前目标平台 | H5（含桌面浏览器宽屏适配） | 本文第 6 节 |

## 3. 环境要求

- HBuilderX：需支持 uni-app x 蒸汽模式。
- Node.js 与 npm：`package.json` 已声明 lint / 提交规范相关开发依赖，需执行 `npm install` 后使用 `npm run lint`、`npm run format` 与 Git 提交钩子。
- 后端项目不是前端运行的前提；只有在联调 API 时才需要启动 `../ceaseless-growth`。

## 4. 快速开始

### 4.1 打开项目

用 HBuilderX 打开项目根目录（`ceaseless-growth-frontend`）。

### 4.2 安装依赖

```bash
npm install
```

该命令会安装 `package.json` 中声明的开发依赖，并生成 `package-lock.json`；`prepare` 脚本会在安装后初始化 Husky 钩子。

> `node_modules/` 已在 `.gitignore` 中忽略，不要提交依赖目录。

### 4.3 运行到 H5

在 HBuilderX 中使用「运行到浏览器」选择目标浏览器，即可调试 H5 页面。

### 4.4 构建 H5

在 HBuilderX 中使用「发行 → 网站-H5」生成 H5 产物。产物位于 `unpackage/` 下，具体目录以所用 HBuilderX 版本为准；`unpackage/` 已被 `.gitignore` 忽略。

### 4.5 环境与 API 配置

- `config/env.js` 集中管理 `apiBaseUrl` 与当前环境标识。HBuilderX 中「运行」对应 `development`，「发行」对应 `production`；uni-app x 不支持自定义环境变量。
- 开发环境 `apiBaseUrl` 默认指向后端本地地址 `http://localhost:8000`；生产环境地址待部署方案确认后填写。
- H5 路由模式为 `history`（见 `manifest.json`）。部署时服务器必须配置 SPA fallback：非静态资源请求回退到 `index.html`，否则刷新子路由会返回 404。

## 5. 依赖管理约定

- **纯 JS 第三方库**：在项目根目录执行 `npm install <package> --save`，代码中按包名导入。
- **uni-app x 插件 / UI 组件**：优先从 DCloud 插件市场导入，插件落在 `uni_modules/`，并按插件文档使用。
- 蒸汽模式下，依赖 `window`、`document` 或完整浏览器 CSS 的库，在 App 端通常不可用；当前目标为 H5，风险较低，但仍应在目标浏览器中验证。
- 依赖版本由 `package.json` 与 `package-lock.json` 维护；`node_modules/` 不提交。
- `devDependencies` 中的 ESLint、Prettier、commitlint、Husky、lint-staged 用于代码规范与提交校验；安装依赖后可执行 `npm run lint`、`npm run lint:fix` 和 `npm run format`。`.uvue` 文件暂不纳入自动格式化范围。

## 6. 平台策略

| 平台 | 当前状态 | 说明 |
|---|---|---|
| H5（移动浏览器） | 当前目标 | 主要构建与验证目标 |
| H5（桌面浏览器 / PC） | 当前目标 | 与移动浏览器共用一套 H5 构建，通过宽屏适配支持 |
| App（Android / iOS / 鸿蒙） | 未启用 | `manifest.json` 保留配置，尚未配置图标、基座等发布信息 |
| 小程序 | 未启用 | `manifest.json` 保留配置，`appid` 为空 |

宽屏适配规则（布局断点、最大宽度、栅格等）待页面开发时确定，并同步更新本文档。

H5 使用 `history` 路由模式，部署时必须配置 SPA fallback（见 4.5）；静态托管平台若不支持 rewrite，需要改用 `hash` 模式。

## 7. 目录结构（启动阶段）

```text
App.uvue                 # 应用根组件与全局生命周期
main.js                  # 应用入口，创建 Vue 应用
pages.json               # 页面路由与窗口配置
manifest.json            # 应用与平台配置（H5 路由为 history）
index.html               # H5 模板
uni.scss                 # 全局样式变量
config/
└── env.js               # development / production 环境配置
pages/
└── index/
    └── index.uvue       # 当前唯一页面（脚手架欢迎页）
static/
└── logo.png             # 静态资源

# 工程配置
.editorconfig            # 编辑器基础格式规则
.gitattributes           # 换行符与二进制文件规则
.gitignore               # 忽略 unpackage/、node_modules/ 等
.prettierignore          # Prettier 忽略规则
.prettierrc.json         # Prettier 规则
.vscode/settings.json    # 工作区格式化设置
commitlint.config.cjs    # 提交信息校验规则
eslint.config.mjs        # ESLint 扁平配置
jsconfig.json            # @/ 路径别名与编辑器识别
.husky/                  # Git 钩子（npm install 后初始化）
package.json             # 依赖清单与脚本
package-lock.json        # 执行 npm install 后生成，建议提交
CODEBUDDY.md             # CodeBuddy 协作总纲与红线
README.md                # 本文档
unpackage/               # 构建与运行产物，已忽略
```

## 8. 与后端的关系

- 后端项目：`../ceaseless-growth`，仅提供 API。
- 前端当前为脚手架欢迎页，尚未封装请求、配置 API 地址或实现认证。
- 后端演示接口 `/divine_number` 仅用于验证领域包调用链，不代表正式业务接口契约。后续新增正式接口时，再由双方约定地址、参数、鉴权与响应格式。

## 9. 待补充事项

> 以下为待办方向，不作为当前已实现或已确认的事实。

- API 地址、认证方式与请求封装。
- 页面结构与页面间跳转（基于 `pages.json` 与 uni 路由 API）。
- H5 桌面宽屏适配规则与断点设计。
- 状态管理方案。
- 错误处理、加载态与基础测试。
- H5 构建产物的部署方式（含 `history` 路由的 SPA fallback）。
- CI 配置（已选定 GitHub Actions，待确定可脚本化构建方式后实施）。
- 测试 / 预发布等自定义环境配置（uni-app x 暂不支持自定义环境变量）。

新增页面、依赖或平台目标时，请同步更新本文档。
