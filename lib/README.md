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

Then use the package default export in application code:

```ts
import OfficeSdk from "@fylar/office-sdk";

const { widget } = await OfficeSdk.openfile({
  fileName: "demo.docx",
  file: fileBlob
});

const app = await widget.mount("#office-container").render();

// Close the current document before navigating away or opening another file.
await widget.close();
```

To create a blank DOCX, XLSX, or PPTX document, pass `1`, `2`, or `3`:

```ts
const { widget } = await OfficeSdk.createfile(1, options);
const app = await widget.mount("#office-container").render();
```

For a reusable widget controller, use `await OfficeSdk.createWidget(options)`.
It provides `openFile(fileData, options)`, `createFile(docType, fileName)`, and
`addCreateFileCallback(callback)`. Access the local document list with
`await OfficeSdk.getFileList()`.

When upgrading to 1.2.0, rename `userData.nickName` to `userData.commonName`.

Optional runtime preloading is available from the deployed Runtime directory:

```ts
const preloadUrl = new URL("/fylar-office-sdk/preload.js", window.location.origin).href;
void import(/* @vite-ignore */ preloadUrl);
```

`UI.js` loads `style.css` automatically. The stylesheet can also be loaded
explicitly from `/fylar-office-sdk/style.css` when early loading is preferred.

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
