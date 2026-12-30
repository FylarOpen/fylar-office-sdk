# 更新日志

[English](./CHANGELOG.md) · 简体中文

## 1.3.0

### SDK 接入变更

- 推荐使用 `await widget.render(target)` 挂载文档并等待就绪。如果文档在打开期间关闭，返回值为 `null`。原有的 `widget.mount(target).render()` 仍可使用，已标记为弃用。
- 打开文档时可通过 `onClose(reason)` 接管界面的关闭请求。渲染后也可监听 `CLOSE_FILE` 事件，或调用 `app.Document.closeFile(reason)` 发起关闭请求。`widget.close()` 仍直接释放资源，不触发关闭回调。
- 组件的 `addEventListener` 新增可选的第三个参数 `takeover`。默认追加监听器，传入 `true` 会替换该事件的所有已有处理器，包括默认处理器。
- `openfile(...)` 新增对 `.et`、`.ett` 和 `.dps` 扩展名的识别，不再将 `.es` 识别为电子表格。

接入示例见 [公共 API 文档](./docs/Markdown/zh-CN/api-reference/common.md)。

### 新增功能

#### 通用功能

- DOCX、XLSX 和 PPTX 的「文件」菜单新增「打印预览」，可在打印前查看页面效果。

#### DOCX

- 新增「引用」菜单，可插入和更新目录，插入脚注、尾注，并在各条脚注或尾注之间跳转。
- 「插入」新增空白页、书签、超链接和符号。编辑页眉或页脚时，可设置页码，并选择是否链接到上一节。
- 「布局」新增页边距、分栏、行号、页面边框、背景色和水印设置。
- 选中形状时可使用「绘图工具」调整填充、轮廓、大小、对齐方式和图层顺序。

#### XLSX

- 新增「页面」和「视图」菜单，可设置页边距、纸张方向、打印区域和缩放比例，并在普通视图和分页预览之间切换。
- 选中数据透视表时新增「分析」菜单，可刷新数据、清除筛选、管理计算字段和计算项。
- 选中迷你图时可编辑数据范围，在折线、柱形和盈亏类型之间切换，并调整样式和坐标轴。
- 「图表设计」新增选择数据源和移动图表的对话框。

#### PPTX

- 可从「插入」菜单选择行列数并插入表格。拆分单元格时，可在对话框中指定行数和列数。
- 「表格样式」新增样式库，可浏览、应用和清除表格样式。

## 1.2.0

### 新增功能

- npm 适配层新增 `createWidget()` 和 `getFileList()`，与运行时导出和 TypeScript 类型声明保持一致。
- 发布包新增图片编辑器模块、SQLite Worker、WebAssembly 模块和多语言空白文档样例。

### 变更

- SDK 运行时更新至 2026-11-11 的构建版本。
- 用户显示名字段由 `userData.nickName` 改为 `userData.commonName`。已有接入代码升级时需更新该字段。
- 更新 HTML、React、Vue 和完整评估示例，支持处理从 SDK 界面新建的文档，并同步随包提供的 API 文档。
- 运行时部署清单和 npm 文件列表新增清单加载器及 `assets/` 目录。

## 1.1.0

### 新增功能

- 新增构建工具适配层，作为 npm 包的默认入口。
- 新增 `@fylar/office-sdk/vite` 插件，在开发时提供运行时资源，在生产构建时将资源复制到输出目录。
- 在 `lib/manifest.json` 中新增运行时文件和目录白名单，明确部署范围。

### 变更

- 运行时、Worker、WebAssembly、语言资源和第三方依赖改为按静态目录部署，不再打包到应用代码中。
- 更新 npm 包文档，补充 Vite 插件用法及运行时基础 URL 的配置说明。

## 1.0.1

### 修复

- 将默认授权服务地址更新为 `https://openlicense.fylar.ai`。

## 1.0.0

### 变更

- SDK 随附示例和文档。可独立部署 `lib/` 目录，运行时文件、语言资源、Worker 和 WebAssembly 模块均通过相对路径加载。

### 新增功能

- 首次公开发布。
- 支持在浏览器中打开和渲染 `.docx`、`.xlsx`、`.pptx` 文档。
- 提供 `configureLicense()` 授权配置接口。
- 提供 `openfile()` 打开文件并获取 widget 实例。
- 支持 `widget.mount()`、`render()` 和 `close()` 实例生命周期管理。
- 支持顶部工具栏和底部状态栏显示控制（`uiOptions`）。
- 支持只读模式（`mode.readOnly`）和多语言切换（`mode.lang`）。
- DOCX API 包括 Document、Paragraph、Table、Selection、Finder 和 UndoRedo。
- XLSX API 包括 Document、Workbook、Worksheet、Selection、Finder、Cursor 和 UndoRedo。
- PPTX API 包括 Document、Paragraph、TextBox、Player、Selection、Viewer 和 UndoRedo。
- 提供 HTML、Vue 3、React 18 三种示例工程。
- 提供 TypeScript 类型声明文件（`UI.d.ts`）。
- 提供可选的 `preload.js` 预加载入口。
- 提供 Markdown 和 HTML 两种格式的完整开发者文档。
