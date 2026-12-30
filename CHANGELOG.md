# Changelog

English · [简体中文](./CHANGELOG.zh-CN.md)

## 1.3.0

### SDK integration changes

- Use `await widget.render(target)` to mount a document and wait until it is
  ready. It returns `null` if the document closes while opening. The previous
  `widget.mount(target).render()` pattern still works but is deprecated.
- Pass `onClose(reason)` when opening a document to handle close requests from
  the UI. After rendering, you can also listen for `CLOSE_FILE` or call
  `app.Document.closeFile(reason)` to request a close. Calling `widget.close()`
  releases resources directly without invoking close handlers.
- Component `addEventListener` methods now accept an optional third argument,
  `takeover`. By default, listeners are appended. Passing `true` replaces all
  existing handlers for that event, including the default handler.
- `openfile(...)` now recognizes the `.et`, `.ett`, and `.dps` extensions.
  It no longer treats `.es` as a spreadsheet extension.

See the [common API reference](./docs/Markdown/en-US/api-reference/common.md)
for integration examples.

### Features

#### Shared features

- Use **File** > **Print Preview** to check page layout before printing DOCX,
  XLSX, and PPTX documents.

#### DOCX

- **References** lets you insert and update a table of contents, add footnotes
  and endnotes, and move between notes.
- **Insert** adds blank pages, bookmarks, hyperlinks, and symbols. When editing
  a header or footer, you can set page numbers and link to the previous section.
- **Layout** adds page margins, columns, line numbers, page borders, background
  colors, and watermarks.
- Select a shape to adjust its fill, outline, size, alignment, and stacking
  order with the drawing tools.

#### XLSX

- Use **Page Layout** and **View** to set margins, paper orientation, print
  areas, and scaling, and to switch between Normal and Page Break Preview.
- Select a PivotTable to open **PivotTable Analyze**. Refresh data, clear
  filters, and manage calculated fields and items.
- Select a sparkline to edit its data range, switch between line, column,
  and win/loss types, and adjust its style and axis settings.
- **Chart Design** adds dialogs for selecting source data and moving charts.

#### PPTX

- Choose the number of rows and columns when inserting a table from **Insert**
  or splitting cells in an existing table.
- Browse, apply, and clear table styles in the new **Table Styles** gallery.

## 1.2.0

### Added

- Exposed `createWidget()` and `getFileList()` through the npm adapter, matching
  the new Runtime exports and TypeScript declarations.
- Included image editor chunks, SQLite workers and WebAssembly modules, and
  localized blank document samples in the published Runtime.

### Changed

- Updated the SDK Runtime to the build generated on 2026-11-11.
- Renamed `userData.nickName` to `userData.commonName`. Existing integrations
  must update this field when upgrading.
- Updated the HTML, React, Vue, and full evaluation examples to handle documents
  created from the SDK UI, and synchronized the bundled API documentation.
- Extended the Runtime deployment manifest and npm file list to include the
  new manifest loader and `assets/` directory.

## 1.1.0

### Added

- Added a bundler adapter as the default npm entry point.
- Added the `@fylar/office-sdk/vite` integration to serve Runtime assets during
  development and copy them into production builds.
- Added Runtime file and directory allowlists to `lib/manifest.json` for
  deterministic deployment.

### Changed

- Runtime, Worker, WebAssembly, locale, and vendor assets are deployed as a
  static directory instead of being bundled into application code.
- Updated the npm package documentation for the new Vite integration and
  configurable Runtime base URL.

## 1.0.1

### Fixed

- Updated the default license service URL to `https://openlicense.fylar.ai`.

## 1.0.0

### Changed

- The SDK, examples, and documentation are available together. Deploy the
  standalone `lib/` directory to serve runtime files, locale assets, workers,
  and WebAssembly modules using relative paths.

### Features

- First public release.
- Open and render `.docx`, `.xlsx`, and `.pptx` documents in the browser.
- Configure licensing with `configureLicense()`.
- Open a file and obtain a widget instance with `openfile()`.
- Manage the widget lifecycle with `widget.mount()`, `render()`, and `close()`.
- Show or hide the top toolbar and bottom status bar with `uiOptions`.
- Set read-only mode with `mode.readOnly` and switch languages with `mode.lang`.
- DOCX APIs include Document, Paragraph, Table, Selection, Finder, and UndoRedo.
- XLSX APIs include Document, Workbook, Worksheet, Selection, Finder, Cursor,
  and UndoRedo.
- PPTX APIs include Document, Paragraph, TextBox, Player, Selection, Viewer,
  and UndoRedo.
- Included HTML, Vue 3, and React 18 example projects.
- Included TypeScript declarations in `UI.d.ts`.
- Added an optional `preload.js` entry point for preloading.
- Provided full developer documentation in Markdown and HTML.
