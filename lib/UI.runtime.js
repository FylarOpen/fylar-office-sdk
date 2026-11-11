var ye = Object.defineProperty;
var we = (e, n, o) => n in e ? ye(e, n, { enumerable: !0, configurable: !0, writable: !0, value: o }) : e[n] = o;
var S = (e, n, o) => we(e, typeof n != "symbol" ? n + "" : n, o);
import { appendBuildTimestamp as re, preloadManifest as ie } from "./manifestLoader.js?t=1794389610292";
const U = {
  WORD: 1,
  EXCEL: 2,
  PPT: 3
}, Re = "FILE_READ_ERROR", Me = "FILE_TYPE_ERROR", Ue = "FILE_UNKNOWN_ERROR", se = "ASK_FILE_PASSWORD", ce = "FILE_PASSWORD_ERROR", le = "FILE_PASSWORD_OK", Xe = "FILE_PASSWORD_CANCELLED", Fe = "LE", g = "DOCUMENT_EXPORT_READY", p = "UNDO_REDO_STATE_CHANGE", G = "DOCUMENT_EDITING_ENABLED", k = "DOCUMENT_EDITING_DISABLED", H = "SEE", B = "ASK_UPLOAD_BINARY", be = "OPEN_FILE", ge = "OPEN_FILE_InList", W = "ask_open_mode_editor", pe = "Save_Document", Ge = "Export_PDF", ke = "DOCX_PAGE_POSITION_CHANGE", He = "DOCX_FIRST_PART_LOADING", Be = "DOCX_PART_LOADING", We = "DOCX_END_LOADING", $e = "DOCX_ZOOM_CHANGE", ve = "DOCX_FORMAT_PAINTER_ACTIVE", Ke = "DOCX_OPEN_FIND_UI", xe = "DOCX_OUTLINE_CHANGE", Ye = "DOCX_OUTLINE_SELECTION_CHANGE", qe = "DOCX_PAGE_THUMBNAIL_CHANGE", Ve = "DOCX_PAGE_SELECTION_CHANGE", ze = "DOCX_COMMENTS_CHANGE", je = "DOCX_COMMENTS_PAGE_UPDATE", Ze = "DOCX_COMMENTS_SELECTION", Je = "DOCX_COMMENTS_LOADED", Qe = "DOCX_COMMENTS_HAS_CONTENT", en = "XLSX_WORKSHEET_LOADED", nn = "XLSX_WORKSHEET_CHANGE", on = "XLSX_END_LOADING", tn = "XLSX_EDITING_STATUS_CHANGE", rn = "XLSX_ZOOM_CHANGE", sn = "XLSX_OPEN_FIND_UI", cn = "XLSX_WORKSHEET_LOADING_RATIO", ln = "XLSX_FIRST_PART_LOADING", an = "ASK_XLSX_SHEET_DELETE", un = "XLSX_FILTER_COLUMN_CLICK", dn = "XLSX_FILL_RANGE_INFO", fn = "XLSX_TABLE_PROPERTY_UNDO_REDO_CHANGED", En = "XLSX_TABLE_STYLE_PROPERTY_UNDO_REDO_CHANGED", _n = "XLSX_THREADED_COMMENT_MODIFY", On = "XLSX_COMMENT_MODIFY", Dn = "XLSX_SHOW_ERROR_CHECK_OPTIONS", mn = "XLSX_LOCATE_DIALOG", Cn = "PPTX_LAYOUT_SET_CHANGE", Nn = "PPTX_SECTION_SET_CHANGE", Sn = "PPTX_SLIDE_MASTER_STATE_CHANGE", An = "PPTX_SLIDE_MASTER_UPDATE_PRESERVE", Tn = "PPTX_OPEN_FIND_UI", Pn = "PPTX_DELETE_SECTION", In = "PPTX_UPDATE_COMMENT_HEIGHT_LIGHT", Ln = "PPTX_SHOW_HIDE_COMMENT", $ = "SELECTION_CHANGE", v = "EDITOR_INTERACTION", hn = "Drawing_Selection_Changed", yn = "FormatBrush_Status_Changed", wn = "VIEW_CHANGE", Rn = "DOCUMENT_READY", Mn = "PPTX_SLIDES_CHANGED", Un = "PPTX_ZOOM_CHANGE", Xn = "PPTX_START_LOADING", Fn = "PPTX_FIRST_PAGE_LOADED", bn = "PPTX_FORMAT_PAINTER_CHANGE", gn = "PPTX_SEARCH_INPUT_FOCUS", pn = "COMMENT_UPDATE", Gn = "PPTX_CHECKALL_COMMENT";
function kn(e, n) {
  const o = [], t = (r, E, O) => {
    r.addEventListener(E, O), o.push(() => r.removeEventListener(E, O));
  };
  let i = e.Document;
  t(i, g, () => {
    l("ExportReady", void 0, n);
  }), t(i, ke, () => {
    l("PagePositionChange", void 0, n);
  }), t(i, He, () => {
    l("DocumentReady", void 0, n);
  }), t(i, We, (r) => {
    l("LoadAllPageEnd", { count: r }, n);
  }), t(i, $e, () => {
    l("ZoomChange", void 0, n);
  }), t(i, ve, (r) => {
    "" + r, l("FormatPainterActive", { active: r }, n);
  }), t(i, Be, (r, E) => {
    const O = Math.trunc(E * 100);
    l("DocumentLoading", { pageIndex: r, formatRatio: O }, n);
  }), t(i, G, () => {
    l("EditorEnable", void 0, n);
  }), t(i, k, () => {
    l("EditorDisable", void 0, n);
  }), t(i, H, (r) => {
    l("SecurityError", { action: r }, n);
  }), t(i, v, (r, E, O) => {
    l("EditorInteraction", { trigger: r, x: E, y: O }, n);
  });
  let a = e.Uploader;
  t(a, B, (r) => new Promise((E, O) => {
    l("UploadImage", { info: r, resolve: E, reject: O }, n);
  }));
  let u = e.Finder;
  t(u, Ke, () => {
    l("OpenFindDialog", void 0, n);
  });
  let f = e.Selection;
  t(f, $, (r) => {
    l("SelectionChange", r, n);
  });
  let _ = e.UndoRedo;
  t(_, p, () => {
    l("UndoRedoChange", void 0, n);
  });
  let s = e.Outline;
  t(s, xe, (r) => {
    l("OutlineChange", { action: r }, n);
  }), t(s, Ye, (r) => {
    l("OutlineSelectionChange", { currentParaId: r }, n);
  });
  let c = e.Thumbnail;
  t(c, qe, (r) => {
    l("ThumbnailChange", { action: r }, n);
  }), t(c, Ve, (r) => {
    l("PageSelectionChange", { action: r }, n);
  });
  let d = e.Comments;
  return t(d, ze, (r) => {
    l("CommentsChange", { commentId: r }, n);
  }), t(d, je, (r, E, O, D) => {
    "" + r + O, l("CommentsPageUpdate", { pageIndex: r, container: E, zoom: O, comments: D }, n);
  }), t(d, Ze, (r) => {
    l("CommentsSelection", { commentId: r }, n);
  }), t(d, Je, (r) => {
    "" + r, l("CommentsLoaded", { hasComment: r }, n);
  }), t(d, Qe, (r) => {
    "" + r, l("CommentsHasContent", { hasComment: r }, n);
  }), t(i, W, (r) => {
    l("AskOpenModeEditor", { id: r }, n);
  }), () => o.forEach((r) => r());
}
function Hn(e, n) {
  const o = [], t = (r, E, O) => {
    r.addEventListener(E, O), o.push(() => r.removeEventListener(E, O));
  };
  let i = e.Document;
  t(i, Rn, () => {
    l("DocumentReady", void 0, n);
  }), t(i, g, () => {
    l("ExportReady", void 0, n);
  }), t(i, Un, (r) => {
    l("ZoomChange", void 0, n);
  }), t(i, Mn, (r, E, O, D) => {
    l("CurrentPage", { currentPage: r + E - 1 }, n), l("PageCount", { totalPages: r + O - 1, slideShow: D, firstNum: r }, n);
  }), t(i, Xn, () => {
  }), t(i, Fn, () => {
    l("FirstPageLoaded", void 0, n);
  }), t(i, G, () => {
    l("EditorEnable", void 0, n);
  }), t(i, k, () => {
    l("EditorDisable", void 0, n);
  }), t(i, H, (r) => {
    l("SecurityError", { action: r }, n);
  }), t(i, Cn, (r, E) => {
    l("LayoutSetChange", { enabled: r, target: E }, n);
  }), t(i, Nn, (r, E, O) => {
    l("SectionSetChange", { state: r, sectionName: E, expand: O }, n);
  }), t(i, v, (r, E, O) => {
    l("EditorInteraction", { trigger: r, x: E, y: O }, n);
  }), t(i, Pn, (r) => {
    l("DeleteSection", r, n);
  }), t(i, bn, (r) => {
    l("FormatPainterChange", { info: r }, n);
  });
  let a = e.UndoRedo;
  t(a, p, () => {
    l("UndoRedoChange", void 0, n);
  });
  let u = e.Selection;
  t(u, $, (r) => {
    l("SelectionChange", r, n);
  });
  let f = e.View;
  t(f, wn, (r) => {
    l("ViewChange", r, n);
  });
  let _ = e.Master;
  t(_, Sn, (r) => {
    l("SlideMasterStateChange", r, n);
  }), t(_, An, (r) => {
    l("SlideMasterUpdatePreserve", r, n);
  });
  let s = e.Comment;
  t(s, pn, (r) => {
    l("CommentUpdate", r, n);
  }), t(s, Gn, (r) => {
    l("CheckAllComments", { info: r }, n);
  }), t(s, In, (r) => {
    l("UpdateCommentHeightLight", { info: r }, n);
  }), t(s, Ln, (r) => {
    l("ShowHideCommentResolve", { info: r }, n);
  });
  let c = e.Uploader;
  t(c, B, (r) => new Promise((E, O) => {
    l("UploadImage", { info: r, resolve: E, reject: O }, n);
  }));
  let d = e.Finder;
  return t(d, Tn, () => {
    l("OpenFindDialog", void 0, n);
  }), t(d, gn, (r) => {
    l("SearchInputFocus", { info: r }, n);
  }), t(i, W, (r) => {
    l("AskOpenModeEditor", { id: r }, n);
  }), () => o.forEach((r) => r());
}
function Bn(e, n) {
  const o = [], t = (s, c, d) => {
    s.addEventListener(c, d), o.push(() => s.removeEventListener(c, d));
  };
  let i = e.Document;
  t(i, g, () => {
    l("ExportReady", void 0, n);
  }), t(i, en, () => {
    l("WorksheetLoaded", void 0, n);
  }), t(i, on, () => {
    l("EndLoading", void 0, n);
  }), t(i, tn, (s) => {
    l("EditingStatusChange", { status: s }, n);
  }), t(i, rn, () => {
    l("ZoomChange", void 0, n);
  }), t(i, cn, (s) => {
    const c = Math.trunc(s * 100);
    l("DocumentLoading", { formatRatio: c }, n);
  }), t(i, ln, () => {
    l("DocumentReady", void 0, n);
  }), t(i, nn, (s) => {
    l("SheetChange", s, n);
  }), t(i, un, (s) => {
    l("FilterColumnClick", s, n);
  }), t(i, Dn, () => {
    l("ShowErrorCheckOptions", void 0, n);
  }), t(i, mn, (s) => {
    l("LocateDialog", { refs: s }, n);
  }), t(i, _n, (s) => {
    l("XLSX_THREADED_COMMENT_MODIFY", s, n);
  }), t(i, On, (s) => {
    l("XLSX_COMMENT_MODIFY", s, n);
  }), t(i, dn, (s) => {
    l("FillRange", s, n);
  }), t(i, fn, (s, c) => {
    l("XLSX_TABLE_PROPERTY_UNDO_REDO_CHANGED", c, n);
  }), t(i, En, (s, c) => {
    l("XLSX_TABLE_STYLE_PROPERTY_UNDO_REDO_CHANGED", c, n);
  }), t(i, G, () => {
    l("EditorEnable", void 0, n);
  }), t(i, k, () => {
    l("EditorDisable", void 0, n);
  }), t(i, H, (s) => {
    l("SecurityError", { action: s }, n);
  }), t(i, an, (s) => new Promise((c) => {
    l("AskDeleteSheet", { resolve: c }, n);
  })), t(i, v, (s, c, d) => {
    l("EditorInteraction", { trigger: s, x: c, y: d }, n);
  }), t(i, hn, (s, c) => {
    l("DrawingSelectionChanged", { selected: s, types: c }, n);
  }), t(i, yn, (s) => {
    l("FormatBrushStatusChanged", { status: s }, n);
  });
  let a = e.Uploader;
  t(a, B, (s) => new Promise((c, d) => {
    l("UploadImage", { info: s, resolve: c, reject: d }, n);
  }));
  let u = e.Selection;
  t(u, $, (s) => {
    l("SelectionChange", s, n);
  });
  let f = e.UndoRedo;
  t(f, p, () => {
    l("UndoRedoChange", void 0, n);
  });
  let _ = e.Finder;
  return t(_, sn, () => {
    l("OpenFindDialog", void 0, n);
  }), t(i, W, (s) => {
    l("AskOpenModeEditor", { id: s }, n);
  }), () => o.forEach((s) => s());
}
function Wn(e) {
  return e ?? window;
}
function l(e, n, o) {
  let t = new CustomEvent(e, {
    detail: {
      ...n
    }
  });
  Wn(o).dispatchEvent(t);
}
function $n(e, n, o, t) {
  let i = e.Document, a = e.License;
  const u = [], f = (c, d, r, E) => {
    c.addEventListener(d, r, E), u.push(() => c.removeEventListener(d, r, E));
  }, _ = async (c, d) => {
    const r = document.createElement("a"), E = window.URL.createObjectURL(c);
    try {
      r.href = E, r.download = d.title, r.style.display = "none", document.body.appendChild(r), r.click();
    } finally {
      setTimeout(() => window.URL.revokeObjectURL(E), 0), r.remove();
    }
  };
  f(i, pe, _, { default: !0 }), f(i, Ge, _, { default: !0 }), f(i, se, (c) => new Promise((d, r) => {
    l("AskFilePassword", { resolve: d, reject: r }, o);
  })), f(i, ce, (c) => new Promise((d, r) => {
    l("FilePassWordError", { resolve: d, reject: r }, o);
  })), f(i, le, (c) => {
    l("FilePassWordOK", null, o);
  }), f(i, be, (c) => new Promise((d, r) => {
    l("OpenFile", { fileTypes: c, resolve: d, reject: r }, o);
  }));
  const s = e.File;
  return f(s, ge, async (c) => {
    const d = await s.getFileList(), r = d == null ? void 0 : d.find((D) => D.docId === c);
    if (!r)
      throw new Error(t("fileHistory.contentMissing"));
    const E = await s.getFileContent(c);
    if (!(E != null && E.byteLength))
      throw new Error(t("fileHistory.contentMissing"));
    const O = new File([E], r.title);
    await new Promise((D, A) => {
      l("OpenFile", { file: O, docId: c, resolve: D, reject: A }, o);
    });
  }), f(a, Fe, (c) => {
    var d;
    Promise.resolve((d = e.setReadOnly) == null ? void 0 : d.call(e, !0)).catch((r) => {
    }), l("LicenseVerifyError", { error: c }, o);
  }), () => u.forEach((c) => c());
}
function vn(e, n, o, t) {
  switch (o && typeof o.dispatchEvent == "function" && !t && (t = o, o = void 0), e) {
    case Me:
    case Re:
    case Ue:
      l("FileError", { callback: n, type: e }, t);
      break;
    case se:
      l("AskFilePassWord", { callback: n, cancel: o, type: e }, t);
      break;
    case ce:
      l("FilePassWordError", { callback: n, cancel: o, type: e }, t);
      break;
    case le:
      l("FilePassWordOK", void 0, t);
      break;
  }
}
const L = {
  addInitEvent: $n,
  addXLSEvent: Bn,
  addDocEvent: kn,
  addPPTEvent: Hn,
  beforeMiddleware: vn
}, Kn = {
  loadBrowser: () => import("./index_browser.js?t=1794389610292"),
  loadLocale: () => import("./office.locale.js?t=1794389610292")
};
let R = { ...Kn };
async function ae(e) {
  const n = await e();
  return {
    ...n,
    default: await (n.default ?? n)
  };
}
function xn(e = {}) {
  R = {
    ...R,
    ...e
  };
}
function Yn() {
  return ae(R.loadBrowser);
}
function qn() {
  return ae(R.loadLocale);
}
const Vn = Object.freeze({
  /** 文档正常 */
  NORMAL: 0,
  /** 原文档位置的文件不存在 */
  FILE_NOT_FOUND: 1,
  /* 新建的文档，还未保存，将提示保存位置，逻辑等同于另存为*/
  NEW_DOCUMENT: 2
});
function ue(e) {
  const n = e == null ? void 0 : e.session;
  return {
    type: (n == null ? void 0 : n.type) ?? 1,
    status: (n == null ? void 0 : n.status) ?? 0
  };
}
function zn(e) {
  return e === Vn.NEW_DOCUMENT;
}
async function de(e = {}) {
  var c, d, r;
  const [n, o] = await Promise.all([
    qn(),
    Yn()
  ]), t = n.default, i = o.default, a = jn(e.user), u = await Jn(e), f = {
    ...Zn(e.coreExt),
    mode: {
      lang: ((d = (c = e.widgetMode) == null ? void 0 : c.lang) == null ? void 0 : d.trim()) || t.getLocale(),
      readOnly: ((r = e.widgetMode) == null ? void 0 : r.readOnly) === !0
    }
  }, { app: _, docType: s } = await i.openFile(u, a, t, f, (E, O, D) => {
    L.beforeMiddleware(E, O, D, e.eventTarget);
  });
  return (e.title ?? u.fileName) && (document.title = e.title ?? u.fileName), {
    app: _,
    docType: s,
    docId: u.docId,
    fileData: u,
    userData: a
  };
}
function jn(e) {
  return {
    ...e,
    commonName: (e == null ? void 0 : e.commonName) ?? "Local User",
    avatar: (e == null ? void 0 : e.avatar) ?? "",
    opts: (e == null ? void 0 : e.opts) ?? { color: "#2F80ED" }
  };
}
function Zn(e) {
  let n = {};
  !e || !e.coediting ? n = {
    enableCoEditing: !1
  } : n = {
    ...e.coediting,
    enableCoEditing: !0
  };
  let { status: o, type: t } = ue(e), i = (e == null ? void 0 : e.license) || {};
  return {
    coediting: n,
    license: i,
    watermark: e == null ? void 0 : e.watermark,
    fileOpts: e == null ? void 0 : e.fileOpts,
    session: {
      status: o,
      type: t
    }
  };
}
async function Jn(e = {}) {
  const n = e.fileName;
  if (!n)
    throw new Error("bootup requires fileName");
  if (!e.docId)
    throw new Error("bootup requires docId");
  const o = e.file ?? e.fileUrl;
  let { status: t } = ue(e.coreExt);
  const i = zn(t);
  if (!o && !i)
    throw new Error("bootup requires file/fileUrl");
  let a;
  return o ? a = typeof o.arrayBuffer == "function" ? await o.arrayBuffer() : o : a = null, {
    docId: e.docId,
    fileName: n,
    file: a
  };
}
const fe = "__documentModeController";
function V(e) {
  return !!e && typeof e.then == "function";
}
function Qn(e) {
  if (!e || typeof e != "object")
    return !1;
  const n = e;
  return typeof n.setReadOnly == "function" && typeof n.isReadOnly == "function" && typeof n.onChange == "function";
}
class eo {
  constructor(n) {
    S(this, "app");
    S(this, "readOnly", !1);
    S(this, "operationId", 0);
    S(this, "listeners", /* @__PURE__ */ new Set());
    S(this, "setReadOnlyAlias", (n) => this.setReadOnly(n));
    S(this, "isReadOnlyAlias", () => this.isReadOnly());
    this.app = n, this.installAliases(n), this.readOnly = this.readFromCore(!1);
  }
  onChange(n) {
    return this.listeners.add(n), () => {
      this.listeners.delete(n);
    };
  }
  isReadOnly() {
    return this.readOnly = this.readFromCore(this.readOnly), this.readOnly;
  }
  async setReadOnly(n) {
    const o = ++this.operationId, t = this.readOnly, i = !!n, a = this.getDocumentCallFun();
    if (!a)
      return this.readOnly;
    const u = a(i ? "startReadOnly" : "endReadOnly");
    return V(u) && await u, o !== this.operationId ? this.readOnly : (this.readOnly = this.readFromCore(i), this.readOnly !== t && this.emitChange(), this.readOnly);
  }
  installAliases(n) {
    try {
      Object.defineProperty(n, fe, {
        value: this,
        enumerable: !1,
        configurable: !0
      }), n.setReadOnly = this.setReadOnlyAlias, n.isReadOnly = this.isReadOnlyAlias;
    } catch {
    }
  }
  getDocumentCallFun() {
    var o, t, i;
    const n = (t = (o = this.app) == null ? void 0 : o.Document) == null ? void 0 : t.callFun;
    return typeof n == "function" ? n.bind((i = this.app) == null ? void 0 : i.Document) : null;
  }
  readFromCore(n = this.readOnly) {
    const o = this.getDocumentCallFun();
    if (!o)
      return n;
    const t = o("isReadOnly");
    return typeof t == "boolean" ? t : (V(t), n);
  }
  emitChange() {
    this.listeners.forEach((n) => {
      try {
        n(this.readOnly);
      } catch {
      }
    });
  }
}
function no(e) {
  if (!e || typeof e != "object")
    return null;
  const n = e, o = n[fe];
  return Qn(o) ? o : new eo(n);
}
const oo = Symbol(), h = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), X = /* @__PURE__ */ new WeakMap();
let Ee;
function At(e) {
  Ee = e;
}
function to(e) {
  return e ?? window;
}
function F(e) {
  const n = X.get(e);
  n && (n(), X.delete(e));
}
function ro(e) {
  if (!e || e.__officeSdkDocumentEventsDisposePatched)
    return;
  const n = e.dispose, o = e.destroy;
  typeof n == "function" && (e.dispose = function(...t) {
    return F(e), n.apply(this, t);
  }), typeof o == "function" && o !== n && (e.destroy = function(...t) {
    return F(e), o.apply(this, t);
  }), Object.defineProperty(e, "__officeSdkDocumentEventsDisposePatched", {
    value: !0,
    enumerable: !1,
    configurable: !1,
    writable: !1
  });
}
function y(e) {
  var n, o, t;
  return !!((n = e == null ? void 0 : e.isDisposed) != null && n.call(e) || (t = (o = e == null ? void 0 : e.__internalApp) == null ? void 0 : o.isDisposed) != null && t.call(o));
}
function io(e) {
  if (document.visibilityState === "hidden" || y(e))
    return;
  const n = e.Document || e.Viewer;
  typeof (n == null ? void 0 : n.updateVisibleArea) == "function" && requestAnimationFrame(() => {
    if (!(document.visibilityState === "hidden" || y(e)))
      try {
        Promise.resolve(n.updateVisibleArea()).catch((o) => {
          y(e);
        });
      } catch (o) {
        y(e);
      }
  });
}
function so(e, n, o, t) {
  F(e);
  const i = [], a = (f) => {
    typeof f == "function" && i.push(f);
  };
  switch (a(L.addInitEvent(e, o, t, Ee.global.t)), n) {
    case U.WORD: {
      a(L.addDocEvent(e, t));
      break;
    }
    case U.EXCEL: {
      a(L.addXLSEvent(e, t));
      break;
    }
    case U.PPT: {
      a(L.addPPTEvent(e, t));
      break;
    }
  }
  const u = () => {
    io(e);
  };
  document.addEventListener("visibilitychange", u), X.set(e, () => {
    document.removeEventListener("visibilitychange", u), i.forEach((f) => {
      try {
        f();
      } catch (_) {
      }
    });
  }), ro(e);
}
function co(e = {}) {
  return {
    docId: e.docId,
    mainDom: e.mainDom,
    eventTarget: to(e.eventTarget)
  };
}
function lo(e) {
  e != null && e.docId && h.set(e.docId, e);
}
function ao(e, n) {
  !e || !n || (P.set(e, n), n.finally(() => {
    P.get(e) === n && P.delete(e);
  }).catch(() => {
  }));
}
function uo(e) {
  if (!e || !h.has(e))
    return null;
  const n = h.get(e);
  return h.delete(e), n;
}
async function fo(e) {
  if (!e || !P.has(e))
    return null;
  const n = P.get(e);
  try {
    const o = await n;
    return o != null && o.docId && h.delete(o.docId), o;
  } catch {
    return null;
  }
}
function _e(e = {}) {
  return {
    docId: e.docId,
    eventTarget: e.eventTarget,
    title: e.title,
    user: e.user,
    file: e.file,
    fileUrl: e.fileUrl,
    fileName: e.fileName,
    widgetMode: e.widgetMode,
    coreExt: e.coreExt,
    probeOnly: e.probeOnly
  };
}
async function Eo(e, n) {
  !e || !n || !Object.prototype.hasOwnProperty.call(n, "readOnly") || await e.setReadOnly(!!n.readOnly);
}
function _o(e) {
  return e == null ? void 0 : e[oo];
}
async function Oo(e = {}) {
  const n = P.get(e.docId);
  if (n)
    return n;
  const o = de(_e(e)).then((t) => (lo(t), t));
  return ao(e.docId, o), o;
}
async function Oe(e = {}) {
  const { docId: n, mainDom: o, eventTarget: t } = co(e);
  if (e.probeOnly) {
    const c = await Oo({
      ...e,
      eventTarget: t
    });
    return {
      docId: c.docId,
      docType: c.docType
    };
  }
  if (!o)
    throw new Error("OpenDocument requires a mount element");
  let i = uo(n);
  i || (i = await fo(n)), i || (i = await de(_e({
    ...e,
    docId: n,
    eventTarget: t
  })));
  const { app: a, docType: u } = i, f = no(a);
  a.mount(o), so(a, u, o, t);
  const _ = _o(e);
  typeof (_ == null ? void 0 : _.beforeRender) == "function" && await _.beforeRender(a, {
    docId: i.docId ?? n,
    docType: u
  }), await Eo(f, e.widgetMode);
  const s = await a.render();
  return {
    docId: i.docId ?? n,
    docType: u,
    app: a,
    cancelled: s === Xe
  };
}
const m = {
  WORD: 1,
  EXCEL: 2,
  PPT: 3,
  PDF: 4,
  OFD: 5,
  TXT: 6
}, K = Object.freeze({
  /** 文档正常 */
  NORMAL: 0,
  /** 原文档位置的文件不存在 */
  FILE_NOT_FOUND: 1,
  /* 新建的文档，还未保存，将提示保存位置，逻辑等同于另存为*/
  NEW_DOCUMENT: 2
}), Do = Object.freeze({
  /** 未知类型，创建会话时使用该默认值 */
  UNKNOW: 0,
  /** SDK 创建的会话 */
  SDK: 1,
  /** 在线文档会话 */
  ONLINE: 2,
  /** PC 应用创建的会话 */
  PCAPP: 3
});
function mo() {
  return {
    docx: () => import("./mountDocxApp.js?t=1794389610292").then((e) => e.k),
    xlsx: () => import("./mountXlsxApp.js?t=1794389610292"),
    pptx: () => import("./mountPptxApp.js?t=1794389610292").then((e) => e.x)
  };
}
function Co(e) {
  return {
    ...mo(),
    ...e
  };
}
function No(e) {
  switch (e) {
    case m.WORD:
      return "docx";
    case m.EXCEL:
      return "xlsx";
    case m.PPT:
      return "pptx";
    default:
      throw new Error(`office sdk does not support docType ${e}`);
  }
}
async function So(e, n, o, t, i) {
  const a = No(e), u = t[a];
  if (typeof u != "function")
    throw new Error(`office sdk app loader is not configured for ${a}`);
  const f = await u();
  if (typeof f.mount != "function")
    throw new Error(`office sdk app module for ${a} does not export mount(...)`);
  return f.mount(n, o, i);
}
const Ao = "Local User", To = "#2F80ED";
function De(e) {
  return {
    ...e,
    commonName: (e == null ? void 0 : e.commonName) ?? Ao,
    avatar: (e == null ? void 0 : e.avatar) ?? "",
    opts: (e == null ? void 0 : e.opts) ?? { color: To }
  };
}
let b = null, C = null;
function me(e) {
  return e.replace(/\/$/, "");
}
function Po(e) {
  const n = new URL(e, window.location.href), o = new URL("./sharedWorkerStorage.worker.js", n);
  return o.search = n.search, o.href;
}
function Ce() {
  if (!b)
    throw new Error(
      "Office SDK runtime is not ready. Please verify the SDK assets are deployed correctly and retry opening the document."
    );
  return b;
}
function Io(e) {
  const n = Ce();
  return {
    ...e,
    user: De(e.user),
    lang: e.lang ?? n.lang,
    assetBaseUrl: e.assetBaseUrl ?? n.assetBaseUrl,
    workerUrl: e.workerUrl ?? n.workerUrl,
    localeAssetRoot: e.localeAssetRoot ?? n.localeAssetRoot
  };
}
function Lo(e) {
  b = {
    ...e,
    appLoaders: Co(e.appLoaders)
  }, xn({
    loadBrowser: async () => ({ default: e.core }),
    loadLocale: async () => ({ default: e.locale })
  });
}
function ho(e) {
  return {
    core: e.core,
    locale: e.locale,
    mount(n) {
      return Lo(e), Jo(n);
    }
  };
}
function yo(e) {
  if (e.target instanceof HTMLElement)
    return e.target;
  if (typeof e.target == "string") {
    const n = document.querySelector(e.target);
    if (!n)
      throw new Error(`mount target "${e.target}" not found`);
    return n;
  }
  if (e.domId) {
    const n = document.getElementById(e.domId);
    if (!n)
      throw new Error(`mount target #${e.domId} not found`);
    return n;
  }
  throw new Error("mount target is required");
}
function wo(e) {
  e.replaceChildren();
  const n = document.createElement("div");
  return n.className = "office-sdk-root", e.appendChild(n), n;
}
function Ro() {
  const e = import.meta.url;
  return me(new URL("./", e).href);
}
function Mo(e) {
  const n = me(e.assetBaseUrl ?? Ro()), o = e.workerUrl ?? `${n}/worker/index.js`;
  return {
    apibase: e.apibase ?? window.location.origin,
    uriprefix: e.uriprefix ?? "",
    lang: e.lang ?? window.navigator.language,
    assetBaseUrl: n,
    localeAssetRoot: e.localeAssetRoot ?? `${n}/locale-assets`,
    workerUrl: re(o)
  };
}
function Ne(e, n) {
  const o = window;
  Po(e.workerUrl), o.__OFFICE_SDK_RUNTIME__ = {
    // assetBaseUrl: config.assetBaseUrl,
    // localeAssetRoot: config.localeAssetRoot,
    // workerUrl: config.workerUrl,
    // storageWorkerUrl
  }, o.__OFFICE_SDK_MOUNT__ = !0, o.__OFFICE_SDK_MOUNT_COUNT__ = (C == null ? void 0 : C.mountCount) ?? 0, n && (document.title = n);
}
function Uo(e, n) {
  return e.apibase === n.apibase && e.uriprefix === n.uriprefix && e.lang === n.lang && e.assetBaseUrl === n.assetBaseUrl && e.localeAssetRoot === n.localeAssetRoot && e.workerUrl === n.workerUrl;
}
function Xo(e, n) {
  const o = Mo(n);
  if (C) {
    if (C.core !== e.core || C.locale !== e.locale || !Uo(C.config, o))
      throw new Error(
        "office sdk can mount multiple active instances only when they share the same runtime and page-level config (apibase, uriprefix, lang, worker and asset roots)"
      );
  } else
    C = {
      config: o,
      core: e.core,
      locale: e.locale,
      mountCount: 0
    };
  C.mountCount += 1, Ne(o, n.title);
}
function z() {
  if (!C)
    return;
  if (C.mountCount -= 1, C.mountCount > 0) {
    Ne(C.config);
    return;
  }
  const e = window;
  delete e.__OFFICE_SDK_RUNTIME__, delete e.__OFFICE_SDK_MOUNT__, delete e.__OFFICE_SDK_MOUNT_COUNT__, C = null;
}
function Fo(e) {
  var o;
  const n = e.includes(".") ? ((o = e.split(".").pop()) == null ? void 0 : o.toLowerCase()) ?? "" : "";
  if (["xls", "xlsx", "xltm", "xltx", "xlsm", "es"].includes(n))
    return "xlsx";
  if (["ppt", "pptx", "pptm", "ppsm", "ppsx", "potm", "potx"].includes(n))
    return "pptx";
  if (["doc", "docx", "docm", "dotm", "dotx", "docxf", "oform", "wps"].includes(n))
    return "docx";
}
function bo(e) {
  switch (e) {
    case "docx":
      return m.WORD;
    case "xlsx":
      return m.EXCEL;
    case "pptx":
      return m.PPT;
    default:
      return null;
  }
}
function go(e) {
  let n = 0;
  for (let o = 0; o < e.length; o += 1)
    n = (n << 5) - n + e.charCodeAt(o), n |= 0;
  return `widget-${Math.abs(n)}`;
}
function po(e, n, o) {
  return typeof o == "string" && o ? `${e}:${o}` : typeof File < "u" && n instanceof File ? `${e}:${n.size}:${n.lastModified}:${n.type}` : typeof Blob < "u" && n instanceof Blob ? `${e}:${n.size}:${n.type}` : n instanceof ArrayBuffer ? `${e}:${n.byteLength}:arraybuffer` : ArrayBuffer.isView(n) ? `${e}:${n.byteLength}:view` : typeof n == "string" ? `${e}:${n}` : `${e}:local`;
}
function Go(e) {
  return e instanceof ArrayBuffer ? e.slice(0) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength).slice().buffer : e;
}
function ko(e, n, o) {
  Oe({
    probeOnly: !0,
    docId: o.docId,
    file: Go(o.file),
    fileUrl: o.fileUrl,
    fileName: o.fileName,
    user: e.user,
    eventTarget: n == null ? void 0 : n.eventTarget,
    title: e.title,
    widgetMode: e.widgetMode,
    coreExt: e.coreExt
  }).catch((t) => {
  });
}
async function Ho(e, n) {
  var _, s, c;
  const o = ((s = (_ = e.coreExt) == null ? void 0 : _.session) == null ? void 0 : s.status) === K.NEW_DOCUMENT;
  if (!e.fileUrl && !e.file && !o)
    throw new Error('mount option "file" or "fileUrl" is required');
  const t = e.fileUrl ? new URL(e.fileUrl, window.location.href).href : void 0, i = (c = e.fileName) == null ? void 0 : c.trim();
  if (!i)
    throw new Error('mount option "fileName" is required');
  const a = Fo(i), u = bo(a), f = e.docId ?? go(po(i, e.file, t));
  return u ? (ko(e, n, {
    docId: f,
    file: e.file,
    fileUrl: t,
    fileName: i
  }), {
    docId: f,
    docType: u,
    file: e.file,
    fileUrl: t,
    fileName: i
  }) : Oe({
    probeOnly: !0,
    docId: f,
    file: e.file,
    fileUrl: t,
    fileName: i,
    user: e.user,
    eventTarget: n == null ? void 0 : n.eventTarget,
    title: e.title,
    widgetMode: e.widgetMode
  });
}
async function Bo(e, n, o, t, i) {
  if ([m.PDF, m.OFD, m.TXT].includes(e))
    throw new Error(`office sdk does not support docType ${e}`);
  return So(e, n, o, t, i);
}
function Wo(e) {
  const n = Object.entries(m).find(([, o]) => o === e);
  return n ? n[0] : null;
}
function $o(e, n) {
  var o, t;
  return ((t = (o = e.store.state.file) == null ? void 0 : o.fileInfo) == null ? void 0 : t.docId) ?? n.docId ?? "";
}
const j = /* @__PURE__ */ new WeakMap();
function vo(e) {
  return !!(e && typeof e.then == "function");
}
function Ko(e) {
  return !!(e && typeof e == "object" && (typeof e.callFun == "function" || typeof e.addEventListener == "function"));
}
function Z(e, n, o) {
  var t, i;
  try {
    (i = (t = e.store) == null ? void 0 : t.commit) == null || i.call(t, n, o);
  } catch {
  }
}
function xo(e, n) {
  var o, t;
  try {
    (t = (o = e.commandService) == null ? void 0 : o.refreshSome) == null || t.call(o, n);
  } catch {
  }
}
function Yo(e, n) {
  var t, i;
  const o = (i = (t = e.store) == null ? void 0 : t.getters) == null ? void 0 : i["command/getVal"];
  return typeof o == "function" ? o(n) : void 0;
}
function x(e, n, o) {
  Z(e, "command/setState", {
    cmd: n,
    ui: { value: o }
  }), Z(e, "command/setEnabled", {
    cmd: n,
    enabled: !0
  });
}
function Se(e, n) {
  return e === "callFun" && typeof n[0] == "string" ? {
    methodName: n[0],
    args: n.slice(1)
  } : {
    methodName: String(e),
    args: n
  };
}
function J(e, n) {
  var t, i;
  const o = (i = (t = e == null ? void 0 : e.Document) == null ? void 0 : t.getZoom) == null ? void 0 : i.call(t);
  if (typeof o == "number" && Number.isFinite(o)) {
    x(n, "zoom", Math.round(o));
    return;
  }
  xo(n, ["zoom"]);
}
function qo(e, n) {
  var a, u, f;
  const o = e == null ? void 0 : e.Document, t = Yo(n, "paraSymbol"), i = {
    ...t && typeof t == "object" ? t : {},
    ParagraphMarks: !!((a = o == null ? void 0 : o.getShowParagraphMarks) != null && a.call(o)),
    PageBreak: !!((u = o == null ? void 0 : o.getShowPageBreak) != null && u.call(o)),
    SectionBreak: !!((f = o == null ? void 0 : o.getShowSectionBreak) != null && f.call(o))
  };
  x(n, "paraSymbol", i);
}
function Vo(e, n, o, t, i, a) {
  const { methodName: u, args: f } = Se(i, a), _ = n;
  if (t === "Document")
    switch (u) {
      case "setZoom":
        J(_, o);
        break;
      case "setPageView": {
        if (e !== m.WORD)
          break;
        const s = f[0];
        (s === "single" || s === "multi" || s === "wide") && x(o, "pageViewSwitch", s), J(_, o);
        break;
      }
      case "setShowParagraphMarks":
      case "setShowPageBreak":
      case "setShowSectionBreak":
        e === m.WORD && qo(_, o);
        break;
    }
}
function Q(e, n, o, t, i, a) {
  var f;
  const u = () => {
    var _, s, c, d;
    ((_ = o.api) == null ? void 0 : _.docApp) !== n || (d = (c = (s = o.api) == null ? void 0 : s.docApp) == null ? void 0 : c.isDisposed) != null && d.call(c) || Vo(
      e,
      n,
      o,
      t,
      i,
      a
    );
  };
  u(), typeof queueMicrotask == "function" ? queueMicrotask(u) : Promise.resolve().then(u), (f = window.requestAnimationFrame) == null || f.call(window, u), window.setTimeout(u, 0);
}
function zo(e, n, o) {
  return new Proxy(
    {},
    {
      get(t, i) {
        var f, _;
        const a = (_ = (f = n.api) == null ? void 0 : f.docApp) == null ? void 0 : _[o], u = a == null ? void 0 : a[i];
        return typeof u != "function" ? u : (...s) => {
          var D, A;
          const c = (D = n.api) == null ? void 0 : D.docApp, { methodName: d } = Se(i, s);
          if (d === "updateVisibleArea" && ((A = c == null ? void 0 : c.isDisposed) != null && A.call(c)))
            return;
          const r = c == null ? void 0 : c[o], E = r == null ? void 0 : r[i];
          if (typeof E != "function")
            throw new Error(`component method ${String(i)} is not available`);
          const O = Reflect.apply(E, r, s);
          return vo(O) ? Promise.resolve(O).finally(() => {
            Q(e, c, n, o, i, s);
          }) : (Q(e, c, n, o, i, s), O);
        };
      },
      has(t, i) {
        var a, u;
        return i in (((u = (a = n.api) == null ? void 0 : a.docApp) == null ? void 0 : u[o]) ?? {});
      }
    }
  );
}
function jo(e, n) {
  var u;
  const o = (u = n.api) == null ? void 0 : u.docApp;
  if (!o || typeof o != "object")
    return o ?? null;
  const t = j.get(n);
  if (t)
    return t;
  const i = /* @__PURE__ */ new Map(), a = new Proxy({}, {
    get(f, _) {
      var d;
      const s = (d = n.api) == null ? void 0 : d.docApp, c = s == null ? void 0 : s[_];
      if (Ko(c)) {
        let r = i.get(_);
        return (!r || r.component !== c) && (r = {
          component: c,
          facade: zo(e, n, _)
        }, i.set(_, r)), r.facade;
      }
      return typeof c == "function" ? (...r) => {
        var D;
        const E = (D = n.api) == null ? void 0 : D.docApp, O = E == null ? void 0 : E[_];
        if (typeof O != "function")
          throw new Error(`app method ${String(_)} is not available`);
        return Reflect.apply(O, E, r);
      } : c;
    },
    has(f, _) {
      var s;
      return _ in (((s = n.api) == null ? void 0 : s.docApp) ?? {});
    },
    ownKeys() {
      var f;
      return Reflect.ownKeys(((f = n.api) == null ? void 0 : f.docApp) ?? {});
    },
    getOwnPropertyDescriptor(f, _) {
      var c;
      const s = Reflect.getOwnPropertyDescriptor(((c = n.api) == null ? void 0 : c.docApp) ?? {}, _);
      return s ? { ...s, configurable: !0 } : void 0;
    }
  });
  return j.set(n, a), a;
}
function Zo(e, n) {
  return jo(n, e);
}
async function Jo(e) {
  const n = Io(e), o = Ce(), t = {
    eventTarget: new EventTarget(),
    uiOptions: n.uiOptions,
    widgetMode: n.widgetMode,
    coreExt: n.coreExt,
    requestCreateFile: n.requestCreateFile,
    requestOpenFile: n.requestOpenFile
  };
  Xo(o, n);
  const i = yo(n), a = wo(i);
  let u = null, f = null, _ = !1, s = null;
  function c() {
    return _ = !0, s || (s = (async () => {
      try {
        if (!u && f && (u = await f), u) {
          const d = u.destroy ?? u.close ?? u.unmount;
          await (d == null ? void 0 : d.call(u));
        }
      } finally {
        a.replaceChildren(), a.remove(), z();
      }
    })(), s);
  }
  t.requestClose = async (d = "license-error") => {
    try {
      await c();
    } finally {
      i.dispatchEvent(
        new CustomEvent("office-sdk-closed", {
          bubbles: !0,
          detail: { reason: d }
        })
      );
    }
  };
  try {
    const d = await Ho(n, t), r = (d == null ? void 0 : d.docId) ?? n.docId;
    t.docId = r, t.file = n.file, t.user = n.user, t.fileUrl = d && "fileUrl" in d ? d.fileUrl : n.fileUrl, t.fileName = d && "fileName" in d ? d.fileName : n.fileName, t.widgetMode = n.widgetMode;
    const { docType: E } = d;
    f = Bo(
      E,
      a,
      n.lang,
      o.appLoaders,
      t
    );
    const O = await f;
    return u = O, {
      get docId() {
        return $o(O, {
          ...n,
          docId: r
        });
      },
      docType: E,
      docTypeName: Wo(E),
      root: a,
      get closed() {
        return _;
      },
      core: o.core,
      get app() {
        return Zo(O, E);
      },
      api: O.api,
      eventTarget: t.eventTarget,
      ready: O.ready,
      destroy: c,
      close: c,
      unmount: c
    };
  } catch (d) {
    throw a.replaceChildren(), a.remove(), z(), d;
  }
}
function Qo(e) {
  return e ? {
    ...e
  } : {};
}
function ee(e) {
  var t;
  const n = e != null && e.mode ? { ...e.mode } : void 0, o = ((t = n == null ? void 0 : n.lang) == null ? void 0 : t.trim()) || void 0;
  return {
    userData: De(e == null ? void 0 : e.userData),
    uiOptions: e == null ? void 0 : e.uiOptions,
    mode: n && Object.keys(n).length > 0 ? n : void 0,
    lang: o,
    coreExt: Qo(e == null ? void 0 : e.coreExt)
  };
}
let ne = 0;
function Ae(e, n) {
  let o;
  switch (e) {
    case m.WORD:
      o = "blank.docx";
      break;
    case m.EXCEL:
      o = "blank.xlsx";
      break;
    case m.PPT:
      o = "blank.pptx";
      break;
    default:
      throw new Error(`office sdk createfile does not support docType ${e}`);
  }
  return (n == null ? void 0 : n.trim()) || o;
}
function et(e, n) {
  const o = Ae(e, n);
  return ne += 1, {
    docId: `new-${e}-${Date.now()}-${ne}`,
    fileName: o,
    file: null
  };
}
function Te(e, n) {
  const o = e.coreExt ? { ...e.coreExt } : e.coreExt;
  return o && delete o.fileOpts, {
    userData: {
      ...e.userData,
      opts: e.userData.opts ? { ...e.userData.opts } : e.userData.opts
    },
    uiOptions: e.uiOptions ? { ...e.uiOptions } : void 0,
    mode: e.mode ? { ...e.mode } : void 0,
    lang: n,
    coreExt: o
  };
}
function nt(e) {
  const n = Te(e, e.lang);
  return {
    ...n,
    coreExt: {
      ...n.coreExt,
      // 新建文档通过 NEW_DOCUMENT 状态标识。
      session: { status: K.NEW_DOCUMENT, type: Do.SDK }
    }
  };
}
let w = null, T = null;
function ot() {
  return typeof document < "u";
}
function tt(e) {
  const n = import.meta.url, o = new URL(`./${e}`, n).href;
  return re(o);
}
function rt(e) {
  return Array.from(document.querySelectorAll("link")).some((n) => n.href === e && n.relList.contains("stylesheet"));
}
async function it() {
  if (!ot())
    return Promise.resolve();
  if (T)
    return T;
  await ie();
  const e = tt("style.css");
  return rt(e) ? (T = Promise.resolve(), T) : (T = new Promise((n, o) => {
    const t = document.createElement("link");
    t.rel = "stylesheet", t.href = e, t.dataset.officeSdkStyle = "true", t.onload = () => n(), t.onerror = () => o(new Error("Failed to load office-sdk stylesheet")), (document.head ?? document.documentElement).appendChild(t);
  }), T);
}
function Pe(e) {
  var o;
  const n = (o = e.fileName) == null ? void 0 : o.trim();
  if (n)
    return n;
  throw new Error("office sdk openfile requires fileData.fileName");
}
function st(e) {
  let n = 0;
  for (let o = 0; o < e.length; o += 1)
    n = (n << 5) - n + e.charCodeAt(o), n |= 0;
  return `widget-${Math.abs(n)}`;
}
function ct(e, n) {
  return typeof File < "u" && n instanceof File ? `${e}:${n.size}:${n.lastModified}:${n.type}` : typeof Blob < "u" && n instanceof Blob ? `${e}:${n.size}:${n.type}` : n instanceof ArrayBuffer ? `${e}:${n.byteLength}:arraybuffer` : ArrayBuffer.isView(n) ? `${e}:${n.byteLength}:view` : typeof n == "string" ? `${e}:${n}` : `${e}:local`;
}
function lt(e, n) {
  var t;
  const o = (t = e.docId) == null ? void 0 : t.trim();
  return o || st(ct(n, e.file));
}
function at(e) {
  var o;
  switch (e.includes(".") ? ((o = e.split(".").pop()) == null ? void 0 : o.toLowerCase()) ?? "" : "") {
    case "doc":
    case "docx":
    case "docm":
    case "dotm":
    case "dotx":
    case "docxf":
    case "oform":
    case "wps":
      return m.WORD;
    case "xls":
    case "xlsx":
    case "xltm":
    case "xltx":
    case "xlsm":
    case "es":
      return m.EXCEL;
    case "ppt":
    case "pptx":
    case "pptm":
    case "ppsm":
    case "ppsx":
    case "potm":
    case "potx":
      return m.PPT;
    default:
      throw new Error(`office sdk openfile does not support file "${e || "(unknown)"}"`);
  }
}
function oe(e = { fallback: "zh-CN", onlyMain: !1 }) {
  var i;
  const { fallback: n = "zh-CN", onlyMain: o = !1 } = e;
  let t = ((i = navigator.languages) == null ? void 0 : i[0]) || navigator.language || n;
  return typeof t != "string" ? n : (t = t.trim(), o ? t.split(/[-_]/)[0] || n : t.replace(/^([a-z]{2})-([a-z]{2})$/i, (a, u, f) => u.toLowerCase() + "-" + f.toUpperCase()));
}
function ut(e) {
  return /^(blob:|data:|https?:\/\/|file:|\/|\.\/|\.\.\/)/i.test(e);
}
function dt(e) {
  return typeof Blob < "u" && e instanceof Blob ? e : e instanceof ArrayBuffer ? new Blob([e]) : ArrayBuffer.isView(e) ? new Blob([e]) : typeof e == "string" ? new Blob([e]) : null;
}
function ft(e, n = !1) {
  if (e == null && n)
    return { file: null, fileUrl: void 0, revoke: null };
  if (typeof e == "string" && ut(e))
    return {
      fileUrl: e,
      file: void 0,
      revoke: null
    };
  if (typeof Blob < "u" && e instanceof Blob || e instanceof ArrayBuffer || ArrayBuffer.isView(e))
    return {
      file: e,
      fileUrl: void 0,
      revoke: null
    };
  const o = e == null ? null : dt(e);
  if (!o)
    throw new Error("office sdk openfile requires fileData.file to be a URL, Blob, ArrayBuffer, or TypedArray");
  return {
    file: o,
    fileUrl: void 0,
    revoke: null
  };
}
function Et(e) {
  if (typeof HTMLElement < "u" && e instanceof HTMLElement)
    return { target: e };
  if (typeof e != "string" || !e.trim())
    throw new Error("office sdk widget.mount(...) requires a target dom id or HTMLElement");
  const n = e.trim();
  return n.startsWith("#") || n.startsWith(".") || n.startsWith("[") ? { target: n } : { domId: n };
}
async function te(e) {
  return e.default ?? e;
}
async function Ie() {
  return w || (w = (async () => (await ie(), Promise.all([
    import("./index_browser.js?t=1794389610292"),
    import("./office.locale.js?t=1794389610292")
  ]).then(async ([e, n]) => ({
    core: await te(e),
    locale: await te(n)
  })).catch((e) => {
    throw w = null, e;
  })))()), w;
}
function _t(e, n, o, t, i, a, u, f, _) {
  const s = {
    handle: null,
    handlePromise: null,
    mountTarget: null,
    revokeFileUrl: null
  };
  async function c() {
    const r = s.handle ?? (s.handlePromise ? await s.handlePromise.catch(() => null) : null);
    s.handle = null, s.handlePromise = null;
    try {
      const E = (r == null ? void 0 : r.destroy) ?? (r == null ? void 0 : r.close) ?? (r == null ? void 0 : r.unmount);
      await (E == null ? void 0 : E.call(r));
    } finally {
      s.revokeFileUrl && (s.revokeFileUrl(), s.revokeFileUrl = null);
    }
  }
  return {
    mount(r) {
      return s.mountTarget = r, this;
    },
    async render() {
      var E;
      if (!s.mountTarget)
        throw new Error("office sdk app.render() requires app.mount(...) to be called first");
      if (await it(), !s.handlePromise) {
        const O = Pe(n), D = ((E = _ == null ? void 0 : _.session) == null ? void 0 : E.status) === K.NEW_DOCUMENT, { file: A, fileUrl: Le, revoke: he } = ft(n.file, D);
        s.revokeFileUrl = he, s.handlePromise = e.mount({
          ...Et(s.mountTarget),
          docId: n.docId,
          file: A,
          fileUrl: Le,
          fileName: O,
          user: o,
          coreExt: _,
          uiOptions: u,
          widgetMode: f,
          requestCreateFile: async (N, M) => {
            var q;
            const I = await i(N, M);
            I && ((q = s.handle) == null || q.root.dispatchEvent(new CustomEvent("office-sdk-create-file", {
              bubbles: !0,
              detail: I
            })));
          },
          // 打开其他类型文件：沿用新建文件的事件，由宿主替换当前挂载的文档
          requestOpenFile: async (N) => {
            var I;
            const M = await a(N);
            (I = s.handle) == null || I.root.dispatchEvent(new CustomEvent("office-sdk-create-file", {
              bubbles: !0,
              detail: M
            }));
          }
        }).then((N) => (s.handle = N, N)).catch((N) => {
          throw s.handlePromise = null, s.revokeFileUrl && (s.revokeFileUrl(), s.revokeFileUrl = null), N;
        });
      }
      const r = await s.handlePromise;
      return await r.ready, r.closed ? null : r.app;
    },
    async destroy() {
      await c();
    },
    async close() {
      await c();
    },
    async unmount() {
      await c();
    },
    get fileData() {
      return n;
    },
    get docId() {
      var r;
      return ((r = s.handle) == null ? void 0 : r.docId) ?? n.docId ?? "";
    },
    get docType() {
      var r;
      return ((r = s.handle) == null ? void 0 : r.docType) ?? t;
    },
    get docTypeName() {
      var r;
      return ((r = s.handle) == null ? void 0 : r.docTypeName) ?? null;
    }
  };
}
async function Ot(e, n, o, t, i, a) {
  const { core: u, locale: f } = await Ie(), {
    userData: _,
    uiOptions: s,
    mode: c,
    coreExt: d
  } = o, r = ho({
    core: u,
    locale: f,
    lang: t
  });
  return _t(
    r,
    e,
    _,
    n,
    i,
    a,
    s,
    c,
    d
  );
}
async function Y(e) {
  const n = ee(e);
  let o = {
    ...n,
    lang: n.lang ?? oe()
  }, t = null;
  const i = {
    async openFile(a, u) {
      const f = Pe(a), _ = lt(a, f), s = at(f), c = ee(u ?? {
        userData: o.userData,
        uiOptions: o.uiOptions,
        mode: o.mode,
        coreExt: o.coreExt
      }), d = c.lang ?? oe(), r = await Ot(
        { ...a, docId: _, fileName: f },
        s,
        c,
        d,
        i.createFile,
        i.openFile
      );
      return o = Te(c, d), r;
    },
    addCreateFileCallback(a) {
      t = a;
    },
    async createFile(a, u) {
      const f = Ae(a, u);
      if (t) {
        await t(a, f);
        return;
      }
      const _ = nt(o);
      return i.openFile(et(a, f), {
        userData: _.userData,
        uiOptions: _.uiOptions,
        mode: _.mode,
        coreExt: _.coreExt
      });
    }
  };
  return i;
}
async function Dt(e, n) {
  const t = await (await Y(n)).openFile(e, n);
  return {
    docType: t.docType,
    fileData: t.fileData,
    widget: t
  };
}
async function mt(e, n) {
  const t = await (await Y(n)).createFile(e);
  return { docType: t.docType, fileData: t.fileData, widget: t };
}
async function Ct() {
  const { core: e } = await Ie();
  return e.getFileList();
}
const Tt = {
  createWidget: Y,
  openfile: Dt,
  createfile: mt,
  getFileList: Ct
};
export {
  Oe as O,
  no as a,
  Y as b,
  oo as c,
  l as d,
  mt as e,
  Dt as f,
  Ct as g,
  Tt as o,
  At as s
};
