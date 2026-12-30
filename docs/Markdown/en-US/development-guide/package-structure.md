# Development Guide: Package Structure

This document describes the static `lib` release package structure for `office-sdk` and explains the role of each directory and file during integration.

## Directory Structure

`lib/` is the static asset directory used at deployment time. A typical structure is:

```text
lib/
├── UI.js
├── UI.d.ts
├── preload.js
├── style.css
├── manifest.json
├── package.json
├── manifestLoader.js
├── office.core.js
├── office.locale.js
├── index_browser.js
├── compat-globals.js
├── ApiBase.js
├── UI.runtime.js
├── mountDocxApp.js
├── mountXlsxApp.js
├── mountPptxApp.js
├── DropdownPopoverList.js
├── fileType.js
├── licenseDefault.js
├── service-worker.js
├── vendor-loader.js
├── vendor-urls.js
├── widths.bin
├── xsd.zip
├── assets/
├── canvaskit/
├── shearwater/
├── worker/
│   ├── index.js
│   ├── licenseWorker.worker.js
│   ├── sharedWorkerStorage.worker.js
│   ├── sqliteSharedWorker.js
│   └── wasm/
├── locale-assets/
│   ├── locale.js
│   └── deploy/
│       ├── i18n/
│       └── sample/
└── vendor/
    ├── formator/
    ├── manifest.json
    ├── xregexp-all-min.js
    └── zepto.min.js
```

## Entry Files

- `UI.js`
  Main public entry. Use it to call `openfile(...)` or `createfile(...)`.
- `preload.js`
  Optional preload entry. Importing it requests key JavaScript runtime files, worker entries, and document app modules to reduce part of the first-open loading latency. It does not preload every `.wasm` binary or all deployed locale files.
- `style.css`
  The SDK loads this stylesheet automatically on the first render. You can also load it earlier in the page head.
- `UI.d.ts`
  TypeScript declaration file. It provides type hints in TypeScript projects and is not loaded by the browser.
  It includes public types such as `OfficeSdkOpenOptions`, `OfficeSdkUiOptions`, and `OfficeSdkOpenMode`.

## Runtime Core Files

- `office.core.js`
  Office core runtime code.
- `office.locale.js`
  Runtime code related to language and localization.
- `worker/`
  Worker runtime resource directory. Document loading depends on scripts and `wasm/` resources in this directory.
- `locale-assets/`
  Language resources are under `locale-assets/deploy/i18n/`. Blank templates for new documents are under `locale-assets/deploy/sample/`.
- `vendor/`
  Third-party scripts required by the runtime.

## Split Runtime Modules

The following files are split runtime modules of the SDK:

- `UI.runtime.js`
- `ApiBase.js`
- `index_browser.js`
- `compat-globals.js`
- `mountDocxApp.js`
- `mountXlsxApp.js`
- `mountPptxApp.js`
- `DropdownPopoverList.js`

You do not need to import these files manually, but they must remain deployed together with the rest of the assets. Otherwise `UI.js` may fail to load runtime dependencies by relative path.

## Supporting Files

- `manifest.json`
  Deploy all files in `runtimeFiles` and every directory in `runtimeDirectories`, including `assets/`, `canvaskit/`, and `shearwater/`.
- `package.json`
  Build tools use this file to read the package name, version, entry points, type declarations, and stylesheet path.

## Deployment Recommendations

Keep the complete directory structure when deploying. Avoid:

- Copying only `UI.js`
- Changing the relative locations of `worker/`, `locale-assets/`, or `vendor/`
- Manually deleting runtime modules that do not appear to be directly referenced

Map the complete `lib/` directory to one static path, for example:

```text
/office-sdk/
```
