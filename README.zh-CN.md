# Fylar Office SDK 示例与文档

> **版本**: 1.3.0 | **最后更新**: 2026-12-30

[English](./README.md) · 简体中文

[1.3.0 更新日志](./CHANGELOG.zh-CN.md) · [API 参考](./docs/Markdown/zh-CN/api-reference/README.md)

## 通过 npm 安装

```bash
npm install @fylar/office-sdk
```

该包面向现代浏览器，包含所需的 Worker、WebAssembly、语言资源和样式文件。
使用 Vite 时，先在 `vite.config.js` 中注册一次 Runtime 部署插件：

```js
import { defineConfig } from "vite";
import officeSdk from "@fylar/office-sdk/vite";

export default defineConfig({
  plugins: [officeSdk()]
});
```

在页面中准备一个有明确宽高的 `#office-container` 容器。以下示例中的 `fileBlob` 是已有文档的 `File` 或 `Blob` 对象。

```ts
import OfficeSdk from "@fylar/office-sdk";

const { widget } = await OfficeSdk.openfile({
  fileName: "demo.docx",
  file: fileBlob
});

const app = await widget.render("#office-container");
```

Vite 集成会在开发环境通过 `/fylar-office-sdk/` 提供 Runtime，并在生产构建时
将其原样复制到 `dist/fylar-office-sdk/`。Runtime、Worker、WebAssembly、语言
和 vendor 文件不会被打包进应用代码。

如果需要提前加载 Runtime，可以从已部署目录动态引入：

```ts
const preloadUrl = new URL("/fylar-office-sdk/preload.js", window.location.origin).href;
void import(/* @vite-ignore */ preloadUrl);
```

如果需要部署到其他路径，应给 Vite 插件和 SDK adapter 配置相同的
`runtimeBaseUrl`：

```js
// vite.config.js
officeSdk({ runtimeBaseUrl: "/assets/office-sdk/" });
```

```ts
// 应用入口
OfficeSdk.configure({ runtimeBaseUrl: "/assets/office-sdk/" });
```

## 目录说明

| 目录 | 说明 |
| --- | --- |
| `lib/` | Office SDK 运行时产物，部署时需要保持目录结构不变。 |
| `docs/HTML/` | 静态 HTML 文档，默认打开中文文档；英文文档保留在 `docs/HTML/en-US/`。 |
| `docs/Markdown/` | 中英文 Markdown 格式的开发指南和 API 参考。 |
| `examples/full-evaluation/` | 交互式示例，可在本地试用打开、新建、API 调用和事件订阅。 |
| `examples/html/` | 原生 HTML 示例，可直接通过静态服务器访问。 |
| `examples/vue/` | Vue 3 + Vite 示例，演示组件化接入方式。 |
| `examples/react/` | React 18 + Vite 示例，演示组件化接入方式。 |
| `shared/` | 跨示例复用的文件校验、打开参数和 widget 生命周期 helper。 |

## 文档入口

完整文档已经生成在 `docs/HTML/`，默认进入中文文档，并可在文档页面内切换英文。建议和示例一起通过 HTTP 静态服务访问：

```text
http://127.0.0.1:8000/docs/HTML/
```

英文文档也可以直接访问：

```text
http://127.0.0.1:8000/docs/HTML/en-US/
```

如果需要查看或同步源文档，可以使用 `docs/Markdown/zh-CN/` 和 `docs/Markdown/en-US/`。

## 启动 HTML 示例

需要在仓库根目录启动静态服务器，不能直接用 `file://` 打开：

```bash
python3 -m http.server 8000
```

或：

```bash
npx http-server -p 8000
```

服务启动后访问：

```text
http://127.0.0.1:8000/examples/html/
```

HTML 示例内置了文件类型校验、DOCX/XLSX/PPTX 新建入口、语言/只读/工具栏选项、失败提示和重新打开前的实例销毁逻辑，可作为原生 JS 接入参考。

完整验证示例访问：

```text
http://127.0.0.1:8000/examples/full-evaluation/
```

该页面是打包后的静态产物，适合用来验证 SDK 打开/新建文档、API 调用、事件订阅和双语文档读取。

## 启动 Vue / React 示例

Vue 示例：

```bash
cd examples/vue
npm install
npm run dev
```

默认开发地址 `http://127.0.0.1:5173/`。如需预览构建产物，可运行 `npm run build && npm run preview`，默认预览地址为 `http://127.0.0.1:4173/`。

React 示例：

```bash
cd examples/react
npm install
npm run dev
```

默认开发地址 `http://127.0.0.1:5174/`。如需预览构建产物，可运行 `npm run build && npm run preview`，默认预览地址为 `http://127.0.0.1:4174/`。

## 静态目录接入

```ts
import OfficeSdk from "./lib/UI.js";

const { widget } = await OfficeSdk.openfile({
  fileName: "demo.docx",
  file: fileBlob
});

const app = await widget.render("#office-container");
```

页面切换、组件销毁或重新打开文件前，请调用 `await widget.close()` 释放资源。

SDK 在渲染时自动加载与 `UI.js` 同目录的 `style.css`。也可以在页面头部通过 `<link rel="stylesheet" href="./lib/style.css">` 提前加载样式。

新建空白文档时，传入 `1`、`2`、`3` 分别创建 DOCX、XLSX、PPTX：

```ts
const { widget } = await OfficeSdk.createfile(1);
const app = await widget.render("#office-container");
```

也可以复用 `shared/officeWidget.js` 中的 controller，统一处理重新打开文件前的实例关闭、容器 resize 后的可视区域刷新，以及常见错误提示分类。更多说明见 `shared/README.md`。

如果页面进入后需要马上打开文档，可以额外预加载：

```ts
import "./lib/preload.js";
```

`preload.js` 只是提前加载 SDK runtime、worker 和文档应用 chunk；不引入它时，`UI.js` 仍会按需加载。

## API

### openfile 接口

#### 方法签名

`openfile(...)` 用于创建一个待挂载的 Office 文档 widget：

```ts
const result = await OfficeSdk.openfile(fileData, options);
```

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `fileData` | `OfficeWidgetFileData` | 文件信息对象，包含文件名、文件内容或文件 URL。 |
| `options` | `OfficeSdkOpenOptions` | 可选配置，包含用户信息、界面、打开模式和关闭回调。 |

#### 完整示例

```ts
import OfficeSdk from "./lib/UI.js";

const { widget } = await OfficeSdk.openfile(
  {
    fileName: "demo.docx",
    file
  },
  {
    userData: {
      userId: "u1",
      commonName: "Alice"
    },
    uiOptions: {
      showTopBar: true,
      showBottomBar: true
    },
    mode: {
      lang: "zh-CN",
      readOnly: false
    }
  }
);

const app = await widget.render("#office-container");
```

#### fileData 参数

打开已有文档时，`file` 必须是文件内容或浏览器可访问的 URL，不能传 `null` 或 `undefined`。以下类型展示打开已有文档时的取值范围。新建空白文档请使用 `createfile(...)`。

```ts
type OfficeWidgetFileData = {
  docId?: string;
  fileName: string;
  file: Blob | ArrayBuffer | ArrayBufferView | string;
};
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `docId` | `string` | 可选。文档 ID，用于缓存和实例生命周期标识；不传时 SDK 会根据文件信息自动生成本地 ID。 |
| `fileName` | `string` | 必填。用于识别文档类型，建议始终显式传入。 |
| `file` | <code>Blob \| ArrayBuffer \| ArrayBufferView \| string</code> | 必填。支持二进制文件数据、TypedArray 和字符串形式的 URL。 |

#### options 参数

`openfile(...)` 的第二个参数为可选配置对象：

```ts
type OfficeSdkOpenOptions = {
  userData?: OfficeSdkUser | null;
  uiOptions?: OfficeSdkUiOptions;
  mode?: OfficeSdkOpenMode;
  onClose?: (reason: string) => void | Promise<void>;
};
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `userData` | `OfficeSdkUser \| null` | 可选。当前用户信息；不传时 SDK 会自动补充一个默认本地用户。 |
| `uiOptions` | `OfficeSdkUiOptions` | 可选。控制顶部工具栏和底部状态栏显示。 |
| `mode` | `OfficeSdkOpenMode` | 可选。控制只读状态和打开语言。 |
| `onClose` | `(reason: string) => void \| Promise<void>` | 可选。接管界面发起的关闭请求。传入后由应用决定何时调用 `widget.close()`。 |

#### userData 参数

```ts
type OfficeSdkUser = {
  clientId?: string;
  userId?: string;
  commonName?: string;
  avatar?: string;
  opts?: Record<string, unknown>;
};
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `clientId` | `string` | 可选。客户端标识。 |
| `userId` | `string` | 可选。用户 ID。 |
| `commonName` | `string` | 可选。用户昵称。 |
| `avatar` | `string` | 可选。用户头像地址。 |
| `opts` | `Record<string, unknown>` | 可选。业务侧扩展字段。 |

#### mode 参数

`mode` 用于传递文档打开模式配置：

```ts
type OfficeSdkOpenMode = {
  readOnly?: boolean;
  lang?: "zh-CN" | "en-US" | (string & {});
};
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `readOnly` | `boolean` | 可选。为 `true` 时，SDK 会以只读模式打开文档，默认 `false`。 |
| `lang` | `"zh-CN" \| "en-US" \| string` | 可选。指定文档打开语言；不传时会依次回退到 `window.lang`、`<html lang>`、浏览器语言。 |

#### uiOptions 参数

`uiOptions` 用于控制 SDK 自带的顶部工具栏和底部状态栏：

```ts
type OfficeSdkUiOptions = {
  showTopBar?: boolean;
  showBottomBar?: boolean;
};
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `showTopBar` | `boolean` | 可选。是否显示顶部工具栏，默认 `true`。 |
| `showBottomBar` | `boolean` | 可选。是否显示底部状态栏，默认 `true`。 |

如果只想传 UI 配置，可以直接写：

```ts
const { widget } = await OfficeSdk.openfile(
  {
    fileName: "demo.xlsx",
    file
  },
  {
    uiOptions: {
      showTopBar: true,
      showBottomBar: false
    }
  }
);
```

### 返回值

`openfile(...)` 返回：

```ts
type OfficeWidgetOpenResult = {
  docType: number;
  widget: OfficeWidgetApp;
};
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `docType` | `number` | 数字类型的文档类型标识。 |
| `widget` | `OfficeWidgetApp` | 可挂载、可渲染、可关闭的实例对象。 |

### widget 实例

`widget` 提供以下能力：

| 成员 | 类型 | 说明 |
| --- | --- | --- |
| `render(target)` | `(target: string \| HTMLElement) => Promise<OfficeSdkRenderedApp \| null>` | 将文档挂载到指定容器，等待文档就绪。打开过程中关闭文档时返回 `null`。 |
| `close()` | `() => Promise<void>` | 关闭当前实例并释放运行时资源。 |
| `docId` | `string` | 当前文档 ID。 |
| `docType` | `number` | 当前文档类型。 |
| `docTypeName` | `string \| null` | 当前文档类型名。 |

### 实例生命周期

推荐的实例生命周期如下：

1. 调用 `openfile(...)` 创建待挂载实例
2. 调用 `await widget.render(target)`，确认返回值非空后再使用文档 API
3. 在页面切换、组件销毁或重新打开文件前调用 `await widget.close()`

旧写法 `widget.mount(target).render()` 在 1.3.0 仍可用，但已弃用。关闭请求和事件接管的示例见 [公共 API 文档](./docs/Markdown/zh-CN/api-reference/common.md)。

### 重新打开文件

在重新打开文件前，建议先关闭旧实例：

```ts
let currentWidget = null;

async function replaceFile(file) {
  await currentWidget?.close();

  const { widget } = await OfficeSdk.openfile({
    fileName: file.name,
    file
  });

  const app = await widget.render("#office-container");
  currentWidget = app ? widget : null;
}
```

## 部署注意事项

- 需要通过 HTTP/HTTPS 静态服务访问，不支持直接 `file://` 打开示例。
- npm 默认导出为 bundler adapter，Runtime 默认地址为 `/fylar-office-sdk/`。
- 使用 Vite 时，需要将 `@fylar/office-sdk/vite` 加入 Vite 插件列表；它会在开发环境提供 Runtime 文件，并在生产构建时复制到输出目录。
- 使用其他构建工具时，需要部署 `lib/manifest.json` 中 `runtimeFiles` 和 `runtimeDirectories` 列出的内容，并通过 `OfficeSdk.configure({ runtimeBaseUrl })` 配置对应 URL。
- 直接以静态目录接入时，需要完整部署 `lib/`，并导入 `lib/UI.js`，而不是使用 npm 包的默认入口。
- 服务器需要能正确返回 `.wasm` 文件；推荐 MIME 为 `application/wasm`。
- `lib/manifest.json` 记录了 Runtime 文件和目录、入口、worker、wasm 和内部 chunk，可用于部署侧白名单校验。
- `lib/package.json` 记录了静态资源包的名称、版本、入口、类型声明和样式入口，便于交付识别和工具侧读取元信息。
- 建议将运行时资源与页面同源部署。跨域部署时请先确认 SharedWorker 的同源要求，详见 [CSP 部署指南](./docs/Markdown/zh-CN/development-guide/csp.md)。
