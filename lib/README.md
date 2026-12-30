# @fylar/office-sdk

Commercial browser SDK for viewing and editing DOCX, XLSX, and PPTX documents.

## Installation

```bash
npm install @fylar/office-sdk
```

## Usage

For Vite, register the Runtime deployment plugin once in `vite.config.js`:

```js
import { defineConfig } from "vite";
import officeSdk from "@fylar/office-sdk/vite";

export default defineConfig({
  plugins: [officeSdk()]
});
```

Give the `#office-container` element a width and height. In this example,
`fileBlob` is a `File` or `Blob` containing an existing document.

```ts
import OfficeSdk from "@fylar/office-sdk";

const { widget } = await OfficeSdk.openfile({
  fileName: "demo.docx",
  file: fileBlob
});

const app = await widget.render("#office-container");
if (app) {
  app.Document.setZoom(100);
}
```

Call `await widget.close()` before navigating away or opening another file.

To create a blank DOCX, XLSX, or PPTX document, pass `1`, `2`, or `3`:

```ts
const { widget } = await OfficeSdk.createfile(1);
const app = await widget.render("#office-container");
```

For a reusable widget controller, use `await OfficeSdk.createWidget(options)`.
It provides `openFile(fileData, options)`, `createFile(docType, fileName)`, and
`addCreateFileCallback(callback)`. Access the local document list with
`await OfficeSdk.getFileList()`.

## Upgrading to 1.3.0

Use `await widget.render(target)` in place of the deprecated
`widget.mount(target).render()`. If the document closes while opening,
`render(target)` returns `null`.

Pass `onClose(reason)` in the open options to handle close requests from the
UI. Your application then decides when to call `await widget.close()`, which
releases resources directly without invoking `onClose`.

See the [release notes](https://github.com/FylarOpen/fylar-office-sdk/blob/main/CHANGELOG.md)
for the complete list of changes.

## Runtime assets

Optional runtime preloading is available from the deployed Runtime directory:

```ts
const preloadUrl = new URL("/fylar-office-sdk/preload.js", window.location.origin).href;
void import(/* @vite-ignore */ preloadUrl);
```

The SDK loads `style.css` automatically when rendering. You can also load it
early from `/fylar-office-sdk/style.css`.

The Vite integration serves the Runtime from `/fylar-office-sdk/` during development
and copies it unchanged to `dist/fylar-office-sdk/` during production builds. The
Runtime, Worker, WASM, locale, and vendor files are not bundled into application code.

## Runtime requirements

The SDK is browser-only and requires a modern environment with ES modules,
dynamic imports, Web Workers, Shared Workers, WebAssembly, IndexedDB, `Blob`,
and `ArrayBuffer` support.

Keep the deployed Runtime directory structure unchanged. The adapter loads `UI.js`
from `/fylar-office-sdk/`, and the Runtime resolves its workers, WebAssembly modules,
locale data, and styles relative to that static location.

## Documentation

Full documentation, examples, and bilingual guides are available in the
[GitHub repository](https://github.com/FylarOpen/fylar-office-sdk).

## License

This is proprietary commercial software with a limited free-use allowance.
See [legal.txt](./legal.txt) and
[THIRD_PARTY_NOTICES](./THIRD_PARTY_NOTICES) for the applicable terms and
third-party notices.
