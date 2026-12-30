var jh = Object.defineProperty;
var Uh = (e, t, n) => t in e ? jh(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var Dn = (e, t, n) => Uh(e, typeof t != "symbol" ? t + "" : t, n);
import { vendorBaseUrl as Xh, globalScripts as Wh } from "./vendor-urls.js?t=1798598428276";
import { g as Vh, a as su } from "./assets/fileType-BLk4DvK0.js?t=1798598428276";
import { appendBuildTimestamp as nl, preloadManifest as lu } from "./manifestLoader.js?t=1798598428276";
const $o = /* @__PURE__ */ new Map();
function Gh(e) {
  if ($o.has(e))
    return $o.get(e);
  const t = Array.from(document.scripts).find(
    (r) => r.dataset.officeSdkVendorSrc === e
  );
  if ((t == null ? void 0 : t.dataset.officeSdkVendorLoaded) === "true")
    return Promise.resolve();
  const n = t ?? document.createElement("script"), o = new Promise((r, i) => {
    n.addEventListener("load", () => {
      n.dataset.officeSdkVendorLoaded = "true", r();
    }, { once: !0 }), n.addEventListener("error", () => {
      i(new Error(`failed to load vendor script: ${e}`));
    }, { once: !0 }), t || (n.src = e, n.async = !1, n.dataset.officeSdkVendorSrc = e, document.head.appendChild(n));
  }).catch((r) => {
    throw $o.delete(e), n.remove(), r;
  });
  return $o.set(e, o), o;
}
async function Kh(e) {
  var t;
  if (!(typeof document > "u" || typeof window > "u")) {
    for (const { global: n, url: o } of e)
      if (typeof globalThis[n] > "u" && (await Gh(o), typeof globalThis[n] > "u"))
        throw $o.delete(o), (t = Array.from(document.scripts).find((r) => r.dataset.officeSdkVendorSrc === o)) == null || t.remove(), new Error(`vendor script did not expose global ${n}: ${o}`);
    globalThis.jQuery ?? (globalThis.jQuery = globalThis.$);
  }
}
const ts = {
  WORD: 1,
  EXCEL: 2,
  PPT: 3
}, qh = "FILE_READ_ERROR", Yh = "FILE_TYPE_ERROR", Zh = "FILE_UNKNOWN_ERROR", au = "ASK_FILE_PASSWORD", cu = "FILE_PASSWORD_ERROR", uu = "FILE_PASSWORD_OK", Jh = "FILE_PASSWORD_CANCELLED", Qh = "LE", ol = "DOCUMENT_EXPORT_READY", rl = "UNDO_REDO_STATE_CHANGE", il = "DOCUMENT_EDITING_ENABLED", sl = "DOCUMENT_EDITING_DISABLED", ll = "SEE", al = "ASK_UPLOAD_BINARY", ep = "OPEN_FILE", na = "CLOSE_FILE", tp = "OPEN_FILE_InList", cl = "ask_open_mode_editor", np = "Save_Document", op = "Export_PDF", rp = "Save_As_Document", ip = "ask_csv_convert", sp = "DOCX_PAGE_POSITION_CHANGE", lp = "DOCX_FIRST_PART_LOADING", ap = "DOCX_PART_LOADING", cp = "DOCX_END_LOADING", up = "DOCX_ZOOM_CHANGE", fp = "DOCX_FORMAT_PAINTER_ACTIVE", dp = "DOCX_OPEN_FIND_UI", TS = "DOCX_HYPERLINK_CONFIRM", hp = "DOCX_HYPERLINK_UPDATE", pp = "DOCX_OUTLINE_CHANGE", gp = "DOCX_OUTLINE_SELECTION_CHANGE", mp = "DOCX_PAGE_THUMBNAIL_CHANGE", vp = "DOCX_PAGE_SELECTION_CHANGE", bp = "DOCX_COMMENTS_CHANGE", yp = "DOCX_COMMENTS_PAGE_UPDATE", Cp = "DOCX_COMMENTS_SELECTION", _p = "DOCX_COMMENTS_LOADED", Ep = "DOCX_COMMENTS_HAS_CONTENT", xp = "DOCX_BOOKMARKS_CHANGE", wp = "DOCX_BOOKMARK_SELECT", Sp = "DOCX_VIEW_OPTIONS_CHANGE", Op = "DOCX_PAGE_INFO_NOTIFY", Tp = "DOCX_HEADER_FOOTER_MENU_DOM_NOTIFY", oa = "DOCX_PAGE_ERROR_NOTIFY", fu = "DOCX_EDIT_MATH", Pp = "XLSX_WORKSHEET_LOADED", Ap = "XLSX_WORKSHEET_CHANGE", Rp = "XLSX_END_LOADING", Ip = "XLSX_EDITING_STATUS_CHANGE", Dp = "XLSX_ZOOM_CHANGE", $p = "XLSX_OPEN_FIND_UI", Fp = "XLSX_WORKSHEET_LOADING_RATIO", Lp = "XLSX_FIRST_PART_LOADING", Mp = "ASK_XLSX_SHEET_DELETE", Np = "XLSX_FILTER_COLUMN_CLICK", Bp = "XLSX_FILL_RANGE_INFO", kp = "XLSX_TABLE_PROPERTY_UNDO_REDO_CHANGED", Hp = "XLSX_TABLE_STYLE_PROPERTY_UNDO_REDO_CHANGED", zp = "XLSX_THREADED_COMMENT_MODIFY", jp = "XLSX_COMMENT_MODIFY", Up = "XLSX_EXPORT_PDF_PROGRESS", Xp = "XLSX_SHOW_ERROR_CHECK_OPTIONS", Wp = "XLSX_LOCATE_DIALOG", Vp = "XLSX_PIVOT_DATAFIELDSETTING_CLICK", Gp = "XLSX_PIVOT_GROUP_CLICK", Kp = "XLSX_PIVOT_FIELDDETAIL_CLICK", qp = "XLSX_EDIT_MATH", Yp = "PPTX_LAYOUT_SET_CHANGE", Zp = "PPTX_SECTION_SET_CHANGE", Jp = "PPTX_SLIDE_MASTER_STATE_CHANGE", Qp = "PPTX_SLIDE_MASTER_UPDATE_PRESERVE", eg = "PPTX_OPEN_FIND_UI", tg = "PPTX_DELETE_SECTION", ng = "PPTX_UPDATE_COMMENT_HEIGHT_LIGHT", og = "PPTX_SHOW_HIDE_COMMENT", ul = "SELECTION_CHANGE", fl = "EDITOR_INTERACTION", rg = "Drawing_Selection_Changed", ig = "FormatBrush_Status_Changed", sg = "VIEW_CHANGE", lg = "DOCUMENT_READY", ag = "PPTX_SLIDES_CHANGED", cg = "PPTX_ZOOM_CHANGE", ug = "PPTX_START_LOADING", fg = "PPTX_FIRST_PAGE_LOADED", dg = "PPTX_FORMAT_PAINTER_CHANGE", hg = "PPTX_SEARCH_INPUT_FOCUS", pg = "PPTX_PRINT_PREVIEW", gg = "COMMENT_UPDATE", mg = "PPTX_CHECKALL_COMMENT", ra = "CONNECTION_UPDATE", ia = "USER_UPDATE", ho = "forceLeave", vg = "permission_revoked", bg = "permission_downgraded", yg = "file_deleted", Cg = "logout";
function _g(e, t) {
  const n = [], o = (d, b, y) => {
    d.addEventListener(b, y), n.push(() => d.removeEventListener(b, y));
  };
  let r = e.Document;
  o(r, ol, () => {
    D("ExportReady", void 0, t);
  }), o(r, sp, () => {
    D("PagePositionChange", void 0, t);
  }), o(r, lp, () => {
    D("DocumentReady", void 0, t);
  }), o(r, cp, (d) => {
    D("LoadAllPageEnd", { count: d }, t);
  }), o(r, up, () => {
    D("ZoomChange", void 0, t);
  }), o(r, fp, (d) => {
    "" + d, D("FormatPainterActive", { active: d }, t);
  }), o(r, ap, (d, b) => {
    const y = Math.trunc(b * 100);
    D("DocumentLoading", { pageIndex: d, formatRatio: y }, t);
  }), o(r, il, () => {
    D("EditorEnable", void 0, t);
  }), o(r, sl, () => {
    D("EditorDisable", void 0, t);
  }), o(r, ll, (d) => {
    D("SecurityError", { action: d }, t);
  }), o(r, fl, (d, b, y) => {
    D("EditorInteraction", { trigger: d, x: b, y }, t);
  }), o(r, Sp, (d) => {
    D("ViewOptionsChange", { viewOptions: d }, t);
  }), o(r, fu, (d, b) => {
    D("EditMath", { context: d, latex: b }, t);
  });
  let i = e.Uploader;
  o(i, al, (d) => new Promise((b, y) => {
    D("UploadImage", { info: d, resolve: b, reject: y }, t);
  }));
  let s = e.Finder;
  o(s, dp, () => {
    D("OpenFindDialog", void 0, t);
  });
  let l = e.Selection;
  o(l, ul, (d) => {
    D("SelectionChange", d, t);
  });
  let a = e.UndoRedo;
  o(a, rl, () => {
    D("UndoRedoChange", void 0, t);
  });
  let c = e.Outline;
  o(c, pp, (d) => {
    D("OutlineChange", { action: d }, t);
  }), o(c, gp, (d) => {
    D("OutlineSelectionChange", { currentParaId: d }, t);
  });
  let u = e.Thumbnail;
  o(u, mp, (d) => {
    D("ThumbnailChange", { action: d }, t);
  }), o(u, vp, (d) => {
    D("PageSelectionChange", { action: d }, t);
  });
  let f = e.Comments;
  o(f, bp, (d) => {
    D("CommentsChange", { commentId: d }, t);
  }), o(f, yp, (d, b, y, E) => {
    "" + d + y, D("CommentsPageUpdate", { pageIndex: d, container: b, zoom: y, comments: E }, t);
  }), o(f, Cp, (d) => {
    D("CommentsSelection", { commentId: d }, t);
  }), o(f, _p, (d) => {
    "" + d, D("CommentsLoaded", { hasComment: d }, t);
  }), o(f, Ep, (d) => {
    "" + d, D("CommentsHasContent", { hasComment: d }, t);
  });
  let g = e.Bookmarks;
  o(g, xp, () => {
    D("BookmarkChange", {}, t);
  }), o(g, wp, (d) => {
    "" + d, D("BookmarkSelect", { name: d }, t);
  });
  let h = e.Hyperlink;
  o(h, hp, (d) => {
    D("hyperlinkUpdate", { data: d }, t);
  }), o(h, oa, (d) => {
    D("PageErrorNotify", { error: d }, t);
  }), o(r, cl, (d) => {
    D("AskOpenModeEditor", { id: d }, t);
  });
  let p = e.Section;
  return o(p, Op, (d) => {
    D("PageInfoNotify", { info: d }, t);
  }), o(p, Tp, (d = null, { isHeader: b, isPageNumber: y, continuedFromPrevEnabled: E, headerFooterOptions: A, isFirstSection: T, headerFooterMargin: w } = {}) => {
    D("HeaderFooterMenuDomNotify", { info: { target: d, isHeader: b, isPageNumber: y, continuedFromPrevEnabled: E, headerFooterOptions: A, isFirstSection: T, headerFooterMargin: w } }, t);
  }), o(p, oa, (d) => {
    D("PageErrorNotify", { error: d }, t);
  }), () => n.forEach((d) => d());
}
function Eg(e, t) {
  const n = [], o = (h, p, d) => {
    h.addEventListener(p, d), n.push(() => h.removeEventListener(p, d));
  };
  let r = e.Document;
  o(r, lg, () => {
    D("DocumentReady", void 0, t);
  }), o(r, ol, () => {
    D("ExportReady", void 0, t);
  }), o(r, cg, (h) => {
    D("ZoomChange", void 0, t);
  }), o(r, ag, (h, p, d, b) => {
    D("CurrentPage", { currentPage: h + p - 1 }, t), D("PageCount", { totalPages: h + d - 1, slideShow: b, firstNum: h }, t);
  }), o(r, ug, () => {
  }), o(r, fg, () => {
    D("FirstPageLoaded", void 0, t);
  }), o(r, il, () => {
    D("EditorEnable", void 0, t);
  }), o(r, sl, () => {
    D("EditorDisable", void 0, t);
  }), o(r, ll, (h) => {
    D("SecurityError", { action: h }, t);
  }), o(r, Yp, (h, p) => {
    D("LayoutSetChange", { enabled: h, target: p }, t);
  }), o(r, Zp, (h, p, d) => {
    D("SectionSetChange", { state: h, sectionName: p, expand: d }, t);
  }), o(r, fl, (h, p, d) => {
    D("EditorInteraction", { trigger: h, x: p, y: d }, t);
  }), o(r, tg, (h) => {
    D("DeleteSection", h, t);
  }), o(r, dg, (h) => {
    D("FormatPainterChange", { info: h }, t);
  }), o(r, fu, (h, p) => {
    D("EditMath", { context: h, latex: p }, t);
  });
  let i = e.UndoRedo;
  o(i, rl, () => {
    D("UndoRedoChange", void 0, t);
  });
  let s = e.Selection;
  o(s, ul, (h) => {
    D("SelectionChange", h, t);
  });
  let l = e.View;
  o(l, sg, (h) => {
    D("ViewChange", h, t);
  });
  let a = e.Master;
  o(a, Jp, (h) => {
    D("SlideMasterStateChange", h, t);
  }), o(a, Qp, (h) => {
    D("SlideMasterUpdatePreserve", h, t);
  });
  let c = e.Comment;
  o(c, gg, (h) => {
    D("CommentUpdate", h, t);
  }), o(c, mg, (h) => {
    D("CheckAllComments", { info: h }, t);
  }), o(c, ng, (h) => {
    D("UpdateCommentHeightLight", { info: h }, t);
  }), o(c, og, (h) => {
    D("ShowHideCommentResolve", { info: h }, t);
  });
  let u = e.Uploader;
  o(u, al, (h) => new Promise((p, d) => {
    D("UploadImage", { info: h, resolve: p, reject: d }, t);
  }));
  let f = e.Finder;
  o(f, eg, () => {
    D("OpenFindDialog", void 0, t);
  }), o(f, hg, (h) => {
    D("SearchInputFocus", { info: h }, t);
  }), o(r, cl, (h) => {
    D("AskOpenModeEditor", { id: h }, t);
  });
  let g = e.Printer;
  return o(g, pg, (h, p, d, b, y, E, A) => {
    D("PrintPreview", { firstSlideNum: h, firstPage: p, currentPage: d, prevCount: b, pageTotal: y, selectSlideNum: E, printContent: A }, t);
  }), () => n.forEach((h) => h());
}
function xg(e, t) {
  const n = [], o = (c, u, f) => {
    c.addEventListener(u, f), n.push(() => c.removeEventListener(u, f));
  };
  let r = e.Document;
  o(r, ol, () => {
    D("ExportReady", void 0, t);
  }), o(r, Pp, () => {
    D("WorksheetLoaded", void 0, t);
  }), o(r, Rp, () => {
    D("EndLoading", void 0, t);
  }), o(r, Ip, (c) => {
    D("EditingStatusChange", { status: c }, t);
  }), o(r, Dp, () => {
    D("ZoomChange", void 0, t);
  }), o(r, Fp, (c) => {
    const u = Math.trunc(c * 100);
    D("DocumentLoading", { formatRatio: u }, t);
  }), o(r, Lp, () => {
    D("DocumentReady", void 0, t);
  }), o(r, Ap, (c) => {
    D("SheetChange", c, t);
  }), o(r, Np, (c) => {
    D("FilterColumnClick", c, t);
  }), o(r, Xp, () => {
    D("ShowErrorCheckOptions", void 0, t);
  }), o(r, Wp, (c) => {
    D("LocateDialog", { refs: c }, t);
  }), o(r, zp, (c) => {
    D("XLSX_THREADED_COMMENT_MODIFY", c, t);
  }), o(r, jp, (c) => {
    D("XLSX_COMMENT_MODIFY", c, t);
  }), o(r, Up, (c) => {
    D("XLSX_EXPORT_PDF_PROGRESS", c, t);
  }), o(r, Bp, (c) => {
    D("FillRange", c, t);
  }), o(r, kp, (c, u) => {
    D("XLSX_TABLE_PROPERTY_UNDO_REDO_CHANGED", u, t);
  }), o(r, Hp, (c, u) => {
    D("XLSX_TABLE_STYLE_PROPERTY_UNDO_REDO_CHANGED", u, t);
  }), o(r, Kp, (c) => {
    D("XLSX_PIVOT_FIELDDETAIL_CLICK", c, t);
  }), o(r, Gp, (c) => {
    D("XLSX_PIVOT_GROUP_CLICK", c, t);
  }), o(r, Vp, (c) => {
    D("XLSX_PIVOT_DATAFIELDSETTING_CLICK", typeof c == "number" ? { dataIndex: c } : c, t);
  }), o(r, il, () => {
    D("EditorEnable", void 0, t);
  }), o(r, sl, () => {
    D("EditorDisable", void 0, t);
  }), o(r, ll, (c) => {
    D("SecurityError", { action: c }, t);
  }), o(r, Mp, (c) => new Promise((u) => {
    D("AskDeleteSheet", { resolve: u }, t);
  })), o(r, fl, (c, u, f) => {
    D("EditorInteraction", { trigger: c, x: u, y: f }, t);
  }), o(r, rg, (c, u) => {
    D("DrawingSelectionChanged", { selected: c, types: u }, t);
  }), o(r, ig, (c) => {
    D("FormatBrushStatusChanged", { status: c }, t);
  });
  let i = e.Uploader;
  o(i, al, (c) => new Promise((u, f) => {
    D("UploadImage", { info: c, resolve: u, reject: f }, t);
  }));
  let s = e.Selection;
  o(s, ul, (c) => {
    D("SelectionChange", c, t);
  });
  let l = e.UndoRedo;
  o(l, rl, () => {
    D("UndoRedoChange", void 0, t);
  });
  let a = e.Finder;
  return o(a, $p, () => {
    D("OpenFindDialog", void 0, t);
  }), o(r, cl, (c) => {
    D("AskOpenModeEditor", { id: c }, t);
  }), o(r, qp, (c, u) => {
    D("EditMath", { context: c, latex: u }, t);
  }), () => n.forEach((c) => c());
}
const sa = {
  VerifyOverload: 1,
  VerifyUnsupported: 2,
  VerifyAuthError: 3,
  VerifyExpire: 4,
  VerifyHostError: 5,
  VerifyArgError: 6,
  VerifyLicenseError: 7,
  VerifyComponentError: 8,
  VerifyOverloadMax: 9,
  VerifyOverloadClosed: 10
}, wg = /* @__PURE__ */ new Set([2, 3, 4, 5, 6, 7, 8, 9, 10]), Sg = /* @__PURE__ */ new Set([2, 3, 4, 5, 6, 7, 8, 10]);
function la(e) {
  if (typeof e == "string" && sa[e] !== void 0)
    return sa[e];
  if (typeof e != "string" && typeof e != "number")
    return null;
  const t = Number(e);
  return Number.isInteger(t) && t >= 1 && t <= 10 ? t : null;
}
function du(e) {
  const t = la(e);
  if (t !== null || !e || typeof e != "object")
    return t;
  const n = e, o = [
    n.status,
    n.licenseStatus,
    n.code,
    n.error
  ];
  for (const r of o) {
    const i = la(r);
    if (i !== null)
      return i;
  }
  return null;
}
function PS(e) {
  return e !== null && wg.has(e);
}
function Og(e) {
  return e !== null && Sg.has(e);
}
function AS(e) {
  const t = du(e);
  if (t !== null)
    return String(t);
  if (typeof e == "number")
    return String(e);
  if (!e || typeof e != "object" || Array.isArray(e))
    return "";
  const n = e, o = n.code ?? n.status ?? n.licenseStatus;
  return typeof o == "string" || typeof o == "number" ? String(o) : "";
}
const RS = Object.freeze({
  /** 连接正常 */
  CONNECTED: 0,
  /** 正在重新连接 */
  RECONNECTING: 1,
  /** 连接已断开 */
  DISCONNECTED: 2
}), _n = Object.freeze({
  /** 加入编辑 */
  JOIN: 0,
  /** 离开编辑 */
  LEAVE: 1,
  /** 离线 */
  OFFLINE: 2,
  /** 用户信息更新 */
  UPDATE: 3
});
function hu(e) {
  return e == null ? "" : String(e).trim();
}
function yr(e, t) {
  const n = e[t];
  if (typeof n == "function")
    try {
      return n.call(e);
    } catch {
      return;
    }
}
function Cr(...e) {
  for (const t of e) {
    const n = hu(t);
    if (n)
      return n;
  }
  return "";
}
function aa(e, t = "") {
  const n = Cr(
    yr(e, "getUserId"),
    e.userId,
    e.uid,
    e.id
  ), o = Cr(
    yr(e, "getClientId"),
    e.clientId,
    t
  ), r = Cr(
    yr(e, "getCommonName"),
    e.commonName,
    e.name,
    e.displayName
  ), i = Cr(
    yr(e, "getAvatar"),
    e.avatar,
    e.avatarUrl
  ), s = n || o || r || i;
  return s ? {
    id: s,
    clientId: o || s,
    userId: n || o || s,
    commonName: r,
    avatar: i
  } : null;
}
function dl(e, t) {
  if (e == null)
    return null;
  if (typeof e == "object")
    return aa(e);
  const n = hu(e);
  if (!n)
    return null;
  if (typeof t == "function") {
    let o;
    try {
      o = t(n);
    } catch {
      o = void 0;
    }
    if (o && typeof o == "object")
      return aa(o, n);
  }
  return {
    id: n,
    clientId: n,
    userId: n,
    commonName: "",
    avatar: ""
  };
}
function Tg(e) {
  if (e == null || typeof e == "string")
    return [];
  if (Array.isArray(e))
    return e;
  if (Object.prototype.toString.call(e) === "[object Map]")
    return Array.from(e.values());
  if (typeof e == "object") {
    if (typeof e[Symbol.iterator] == "function")
      try {
        return Array.from(e);
      } catch {
        return [];
      }
    return Object.values(e);
  }
  return [];
}
function hl(e, t) {
  const n = [], o = /* @__PURE__ */ new Set();
  for (const r of Tg(e)) {
    const i = dl(r, t);
    !i || o.has(i.id) || (o.add(i.id), n.push(i));
  }
  return n;
}
function Pg(e) {
  if (typeof e == "number" && Number.isFinite(e))
    return e;
  if (typeof e == "string")
    switch (e.trim().toLowerCase()) {
      case "join":
        return _n.JOIN;
      case "leave":
        return _n.LEAVE;
      case "offline":
        return _n.OFFLINE;
      case "update":
        return _n.UPDATE;
      default: {
        const t = Number(e);
        return Number.isFinite(t) ? t : Number.NaN;
      }
    }
  return Number.NaN;
}
function IS(e, t, n) {
  const o = Array.isArray(e) ? [...e] : [], r = t ?? {};
  if (r.userList !== void 0 && r.userList !== null)
    return hl(r.userList, n);
  const i = dl(r.currentUser, n);
  if (!i)
    return o;
  const s = Pg(r.userStatus);
  if (s === _n.LEAVE || s === _n.OFFLINE)
    return o.filter((l) => l.id !== i.id);
  if (s === _n.JOIN || s === _n.UPDATE || Number.isNaN(s)) {
    const l = o.findIndex((a) => a.id === i.id);
    l >= 0 ? o[l] = i : o.push(i);
  }
  return o;
}
function DS(e) {
  if (!e)
    return { active: !1, users: [] };
  let t = !1;
  if (typeof e.bCoEditing == "function")
    try {
      t = !!e.bCoEditing();
    } catch {
      t = !1;
    }
  const n = typeof e.getUser == "function" ? (r) => e.getUser(r) : void 0;
  let o = [];
  if (typeof e.getUserList == "function")
    try {
      o = hl(e.getUserList(), n);
    } catch {
      o = [];
    }
  return { active: t, users: o };
}
function Ag(e, t, n, o) {
  return {
    currentUser: dl(e, o),
    userStatus: t,
    userList: n == null ? void 0 : hl(n, o)
  };
}
async function ns(e, t) {
  let n;
  try {
    n = typeof e == "function" ? await e() : e;
  } catch (i) {
    return;
  }
  if (!n)
    return;
  const o = document.createElement("a"), r = window.URL.createObjectURL(n);
  try {
    o.href = r, o.download = (t == null ? void 0 : t.title) ?? "", o.style.display = "none", document.body.appendChild(o), o.click();
  } finally {
    setTimeout(() => window.URL.revokeObjectURL(r), 0), o.remove();
  }
}
function Rg(e) {
  return e ?? window;
}
function D(e, t, n) {
  let o = new CustomEvent(e, {
    detail: {
      ...t
    }
  });
  Rg(n).dispatchEvent(o);
}
function Ig(e, t, n, o, r, i) {
  let s = e.Document, l = e.License;
  const a = [], c = (d, b, y, E) => {
    d.addEventListener(b, y, E), a.push(() => d.removeEventListener(b, y, E));
  };
  c(s, np, ns, { default: !0 }), c(s, op, ns, { default: !0 }), c(s, rp, ns, { default: !0 }), c(s, na, async (d) => {
    r && await r(d), (!r || d === "file-open-failed") && window.close();
  }), i && c(s, na, i, !0), c(s, au, (d) => new Promise((b, y) => {
    D("AskFilePassword", { resolve: b, reject: y }, n);
  })), c(s, ip, (d) => new Promise((b, y) => {
    D(
      "AskCsvConvert",
      {
        buffer: d.buffer,
        encoding: d.encoding,
        delimiter: d.delimiter,
        resolve: b,
        reject: y
      },
      n
    );
  })), c(s, cu, (d) => new Promise((b, y) => {
    D("FilePassWordError", { resolve: b, reject: y }, n);
  })), c(s, uu, (d) => {
    D("FilePassWordOK", null, n);
  }), c(s, ep, (d) => {
    var y;
    const b = ((y = Vh(d)) == null ? void 0 : y.getAllSupport()) || [];
    return new Promise((E, A) => {
      D("OpenFile", { fileTypes: b, resolve: E, reject: A }, n);
    });
  });
  const u = e.File;
  c(u, tp, async (d) => {
    const b = await u.getFileByDocId(d);
    if (!b)
      throw new Error(o("fileHistory.contentMissing"));
    const y = await u.getFileContent(d);
    if (!y)
      throw new Error(o("fileHistory.contentMissing"));
    const E = new File([y], b.title, { type: "application/localfile" });
    return new Promise((A, T) => {
      D("OpenFile", { file: E, docId: d, resolve: A, reject: T }, n);
    });
  }), c(l, Qh, (d) => {
    var E;
    const b = du(d);
    let y;
    Og(b) ? y = () => {
      const A = typeof e.destroy == "function" ? e.destroy : e.dispose;
      return A == null ? void 0 : A.call(e);
    } : Promise.resolve((E = e.setReadOnly) == null ? void 0 : E.call(e, !0)).catch((A) => {
    }), D("LicenseVerifyError", { error: d, onConfirm: y }, n);
  });
  const f = (d) => {
    var b, y;
    if (typeof d == "string")
      return d;
    if (d && typeof d == "object") {
      const E = d.reason ?? ((b = d.detail) == null ? void 0 : b.reason) ?? ((y = d.ct) == null ? void 0 : y.reason);
      if (typeof E == "string")
        return E;
    }
    return "";
  }, g = (...d) => {
    const b = d.map(f).find((y) => y !== "") || "";
    D(ho, { reason: b }, n);
  }, h = (d) => {
    !d || typeof d.addEventListener != "function" || c(d, ho, g);
  };
  h(s);
  const p = e.CoEditing;
  if (p && typeof p.addEventListener == "function") {
    const d = (b) => typeof p.getUser == "function" ? p.getUser(b) : null;
    c(p, ra, (b) => {
      D(ra, { connectStatus: b }, n);
    }), c(p, ia, (b, y, E) => {
      const A = Ag(
        b,
        y,
        E,
        d
      );
      D(ia, A, n);
    }), h(p);
  }
  return () => a.forEach((d) => d());
}
function Dg(e, t, n, o, ...r) {
  switch (n && typeof n.dispatchEvent == "function" && !o && (o = n, n = void 0), e) {
    case Yh:
    case qh:
    case Zh:
      D("FileError", { callback: t, type: e }, o);
      break;
    case au:
      D("AskFilePassWord", { callback: t, cancel: n, type: e }, o);
      break;
    case cu:
      D("FilePassWordError", { callback: t, cancel: n, type: e }, o);
      break;
    case uu:
      D("FilePassWordOK", void 0, o);
      break;
    case ho: {
      const i = [t, n, ...r].map((s) => typeof s == "string" ? s : s == null ? void 0 : s.reason).find((s) => typeof s == "string" && s !== "") || "";
      D(ho, { reason: i }, o);
      break;
    }
  }
}
const Fo = {
  addInitEvent: Ig,
  addXLSEvent: xg,
  addDocEvent: _g,
  addPPTEvent: Eg,
  beforeMiddleware: Dg
}, $g = {
  loadBrowser: () => import("./index_browser.js?t=1798598428276"),
  loadLocale: () => import("./office.locale.js?t=1798598428276")
};
let Kr = { ...$g };
async function pu(e) {
  const t = await e();
  return {
    ...t,
    default: await (t.default ?? t)
  };
}
function Fg(e = {}) {
  Kr = {
    ...Kr,
    ...e
  };
}
function Lg() {
  return pu(Kr.loadBrowser);
}
function Mg() {
  return pu(Kr.loadLocale);
}
const Ng = Object.freeze({
  /** 文档正常 */
  NORMAL: 0,
  /** 原文档位置的文件不存在 */
  FILE_NOT_FOUND: 1,
  /* 新建的文档，还未保存，将提示保存位置，逻辑等同于另存为*/
  NEW_DOCUMENT: 2
}), $S = Object.freeze({
  /** 未知类型，创建会话时使用该默认值 */
  UNKNOW: 0,
  /** SDK 创建的会话 */
  SDK: 1,
  /** 在线文档会话 */
  ONLINE: 2,
  /** PC 应用创建的会话 */
  PCAPP: 3
});
function gu(e) {
  const t = e == null ? void 0 : e.session;
  return {
    type: (t == null ? void 0 : t.type) ?? 1,
    status: (t == null ? void 0 : t.status) ?? 0
  };
}
function Bg(e) {
  return e === Ng.NEW_DOCUMENT;
}
async function mu(e = {}) {
  var u, f, g;
  const [t, n] = await Promise.all([
    Mg(),
    Lg()
  ]), o = t.default, r = n.default, i = kg(e.user), s = await zg(e), l = {
    ...Hg(e.coreExt),
    mode: {
      lang: ((f = (u = e.widgetMode) == null ? void 0 : u.lang) == null ? void 0 : f.trim()) || o.Locale.getLocale(),
      readOnly: ((g = e.widgetMode) == null ? void 0 : g.readOnly) === !0
    }
  }, { app: a, docType: c } = await r.openFile(s, i, o, l, (h, p, d, ...b) => {
    Fo.beforeMiddleware(h, p, d, e.eventTarget, ...b);
  });
  return (e.title ?? s.fileName) && (document.title = e.title ?? s.fileName), {
    app: a,
    docType: c,
    docId: s.docId,
    fileData: s,
    userData: i
  };
}
function kg(e) {
  return {
    ...e,
    commonName: (e == null ? void 0 : e.commonName) ?? "Local User",
    avatar: (e == null ? void 0 : e.avatar) ?? "",
    opts: (e == null ? void 0 : e.opts) ?? { color: "#2F80ED" }
  };
}
function Hg(e) {
  let t = {};
  !e || !e.coediting ? t = {
    enableCoEditing: !1
  } : t = {
    ...e.coediting,
    enableCoEditing: !0
  };
  let { status: n, type: o } = gu(e), r = (e == null ? void 0 : e.license) || {};
  return {
    coediting: t,
    license: r,
    watermark: e == null ? void 0 : e.watermark,
    fileOpts: e == null ? void 0 : e.fileOpts,
    vendorBaseUrl: e == null ? void 0 : e.vendorBaseUrl,
    session: {
      status: n,
      type: o
    }
  };
}
async function zg(e = {}) {
  const t = e.fileName;
  if (!t)
    throw new Error("bootup requires fileName");
  if (!e.docId)
    throw new Error("bootup requires docId");
  const n = e.file ?? e.fileUrl;
  let { status: o } = gu(e.coreExt);
  const r = Bg(o);
  if (!n && !r)
    throw new Error("bootup requires file/fileUrl");
  return {
    docId: e.docId,
    fileName: t,
    file: n
  };
}
const vu = "__documentModeController";
function ca(e) {
  return !!e && typeof e.then == "function";
}
function jg(e) {
  return !e || typeof e != "object" ? !1 : typeof e.setReadOnly == "function" && typeof e.isReadOnly == "function" && typeof e.onChange == "function";
}
class Ug {
  constructor(t) {
    Dn(this, "app");
    Dn(this, "readOnly", !1);
    Dn(this, "operationId", 0);
    Dn(this, "listeners", /* @__PURE__ */ new Set());
    Dn(this, "setReadOnlyAlias", (t) => this.setReadOnly(t));
    Dn(this, "isReadOnlyAlias", () => this.isReadOnly());
    this.app = t, this.installAliases(t), this.readOnly = this.readFromCore(!1);
  }
  onChange(t) {
    return this.listeners.add(t), () => {
      this.listeners.delete(t);
    };
  }
  isReadOnly() {
    return this.readOnly = this.readFromCore(this.readOnly), this.readOnly;
  }
  async setReadOnly(t) {
    const n = ++this.operationId, o = this.readOnly, r = !!t, i = this.getDocumentCallFun();
    if (!i)
      return this.readOnly;
    const s = i(r ? "startReadOnly" : "endReadOnly");
    return ca(s) && await s, n !== this.operationId ? this.readOnly : (this.readOnly = this.readFromCore(r), this.readOnly !== o && this.emitChange(), this.readOnly);
  }
  installAliases(t) {
    try {
      Object.defineProperty(t, vu, {
        value: this,
        enumerable: !1,
        configurable: !0
      }), t.setReadOnly = this.setReadOnlyAlias, t.isReadOnly = this.isReadOnlyAlias;
    } catch (n) {
    }
  }
  getDocumentCallFun() {
    var n, o, r;
    const t = (o = (n = this.app) == null ? void 0 : n.Document) == null ? void 0 : o.callFun;
    return typeof t == "function" ? t.bind((r = this.app) == null ? void 0 : r.Document) : null;
  }
  readFromCore(t = this.readOnly) {
    const n = this.getDocumentCallFun();
    if (!n)
      return t;
    const o = n("isReadOnly");
    return typeof o == "boolean" ? o : (ca(o), t);
  }
  emitChange() {
    this.listeners.forEach((t) => {
      try {
        t(this.readOnly);
      } catch (n) {
      }
    });
  }
}
function Xg(e) {
  if (!e || typeof e != "object")
    return null;
  const t = e[vu];
  return jg(t) ? t : new Ug(e);
}
function Wg(e) {
  let t = ".", n = "__", o = "--", r;
  if (e) {
    let p = e.blockPrefix;
    p && (t = p), p = e.elementPrefix, p && (n = p), p = e.modifierPrefix, p && (o = p);
  }
  const i = {
    install(p) {
      r = p.c;
      const d = p.context;
      d.bem = {}, d.bem.b = null, d.bem.els = null;
    }
  };
  function s(p) {
    let d, b;
    return {
      before(y) {
        d = y.bem.b, b = y.bem.els, y.bem.els = null;
      },
      after(y) {
        y.bem.b = d, y.bem.els = b;
      },
      $({ context: y, props: E }) {
        return p = typeof p == "string" ? p : p({ context: y, props: E }), y.bem.b = p, `${(E == null ? void 0 : E.bPrefix) || t}${y.bem.b}`;
      }
    };
  }
  function l(p) {
    let d;
    return {
      before(b) {
        d = b.bem.els;
      },
      after(b) {
        b.bem.els = d;
      },
      $({ context: b, props: y }) {
        return p = typeof p == "string" ? p : p({ context: b, props: y }), b.bem.els = p.split(",").map((E) => E.trim()), b.bem.els.map((E) => `${(y == null ? void 0 : y.bPrefix) || t}${b.bem.b}${n}${E}`).join(", ");
      }
    };
  }
  function a(p) {
    return {
      $({ context: d, props: b }) {
        p = typeof p == "string" ? p : p({ context: d, props: b });
        const y = p.split(",").map((T) => T.trim());
        function E(T) {
          return y.map((w) => `&${(b == null ? void 0 : b.bPrefix) || t}${d.bem.b}${T !== void 0 ? `${n}${T}` : ""}${o}${w}`).join(", ");
        }
        const A = d.bem.els;
        return A !== null ? E(A[0]) : E();
      }
    };
  }
  function c(p) {
    return {
      $({ context: d, props: b }) {
        p = typeof p == "string" ? p : p({ context: d, props: b });
        const y = d.bem.els;
        return `&:not(${(b == null ? void 0 : b.bPrefix) || t}${d.bem.b}${y !== null && y.length > 0 ? `${n}${y[0]}` : ""}${o}${p})`;
      }
    };
  }
  return Object.assign(i, {
    cB: ((...p) => r(s(p[0]), p[1], p[2])),
    cE: ((...p) => r(l(p[0]), p[1], p[2])),
    cM: ((...p) => r(a(p[0]), p[1], p[2])),
    cNotM: ((...p) => r(c(p[0]), p[1], p[2]))
  }), i;
}
function Vg(e) {
  let t = 0;
  for (let n = 0; n < e.length; ++n)
    e[n] === "&" && ++t;
  return t;
}
const bu = /\s*,(?![^(]*\))\s*/g, Gg = /\s+/g;
function Kg(e, t) {
  const n = [];
  return t.split(bu).forEach((o) => {
    let r = Vg(o);
    if (r) {
      if (r === 1) {
        e.forEach((s) => {
          n.push(o.replace("&", s));
        });
        return;
      }
    } else {
      e.forEach((s) => {
        n.push(
          // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
          (s && s + " ") + o
        );
      });
      return;
    }
    let i = [
      o
    ];
    for (; r--; ) {
      const s = [];
      i.forEach((l) => {
        e.forEach((a) => {
          s.push(l.replace("&", a));
        });
      }), i = s;
    }
    i.forEach((s) => n.push(s));
  }), n;
}
function qg(e, t) {
  const n = [];
  return t.split(bu).forEach((o) => {
    e.forEach((r) => {
      n.push((r && r + " ") + o);
    });
  }), n;
}
function Yg(e) {
  let t = [""];
  return e.forEach((n) => {
    n = n && n.trim(), // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
    n && (n.includes("&") ? t = Kg(t, n) : t = qg(t, n));
  }), t.join(", ").replace(Gg, " ");
}
function ua(e) {
  if (!e)
    return;
  const t = e.parentElement;
  t && t.removeChild(e);
}
function mi(e, t) {
  return (t ?? document.head).querySelector(`style[cssr-id="${e}"]`);
}
function Zg(e) {
  const t = document.createElement("style");
  return t.setAttribute("cssr-id", e), t;
}
function _r(e) {
  return e ? /^\s*@(s|m)/.test(e) : !1;
}
const Jg = /[A-Z]/g;
function yu(e) {
  return e.replace(Jg, (t) => "-" + t.toLowerCase());
}
function Qg(e, t = "  ") {
  return typeof e == "object" && e !== null ? ` {
` + Object.entries(e).map((n) => t + `  ${yu(n[0])}: ${n[1]};`).join(`
`) + `
` + t + "}" : `: ${e};`;
}
function em(e, t, n) {
  return typeof e == "function" ? e({
    context: t.context,
    props: n
  }) : e;
}
function fa(e, t, n, o) {
  if (!t)
    return "";
  const r = em(t, n, o);
  if (!r)
    return "";
  if (typeof r == "string")
    return `${e} {
${r}
}`;
  const i = Object.keys(r);
  if (i.length === 0)
    return n.config.keepEmptyBlock ? e + ` {
}` : "";
  const s = e ? [
    e + " {"
  ] : [];
  return i.forEach((l) => {
    const a = r[l];
    if (l === "raw") {
      s.push(`
` + a + `
`);
      return;
    }
    l = yu(l), a != null && s.push(`  ${l}${Qg(a)}`);
  }), e && s.push("}"), s.join(`
`);
}
function ws(e, t, n) {
  e && e.forEach((o) => {
    if (Array.isArray(o))
      ws(o, t, n);
    else if (typeof o == "function") {
      const r = o(t);
      Array.isArray(r) ? ws(r, t, n) : r && n(r);
    } else o && n(o);
  });
}
function Cu(e, t, n, o, r) {
  const i = e.$;
  let s = "";
  if (!i || typeof i == "string")
    _r(i) ? s = i : t.push(i);
  else if (typeof i == "function") {
    const c = i({
      context: o.context,
      props: r
    });
    _r(c) ? s = c : t.push(c);
  } else if (i.before && i.before(o.context), !i.$ || typeof i.$ == "string")
    _r(i.$) ? s = i.$ : t.push(i.$);
  else if (i.$) {
    const c = i.$({
      context: o.context,
      props: r
    });
    _r(c) ? s = c : t.push(c);
  }
  const l = Yg(t), a = fa(l, e.props, o, r);
  s ? n.push(`${s} {`) : a.length && n.push(a), e.children && ws(e.children, {
    context: o.context,
    props: r
  }, (c) => {
    if (typeof c == "string") {
      const u = fa(l, { raw: c }, o, r);
      n.push(u);
    } else
      Cu(c, t, n, o, r);
  }), t.pop(), s && n.push("}"), i && i.after && i.after(o.context);
}
function tm(e, t, n) {
  const o = [];
  return Cu(e, [], o, t, n), o.join(`

`);
}
function Yo(e) {
  for (var t = 0, n, o = 0, r = e.length; r >= 4; ++o, r -= 4)
    n = e.charCodeAt(o) & 255 | (e.charCodeAt(++o) & 255) << 8 | (e.charCodeAt(++o) & 255) << 16 | (e.charCodeAt(++o) & 255) << 24, n = /* Math.imul(k, m): */
    (n & 65535) * 1540483477 + ((n >>> 16) * 59797 << 16), n ^= /* k >>> r: */
    n >>> 24, t = /* Math.imul(k, m): */
    (n & 65535) * 1540483477 + ((n >>> 16) * 59797 << 16) ^ /* Math.imul(h, m): */
    (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  switch (r) {
    case 3:
      t ^= (e.charCodeAt(o + 2) & 255) << 16;
    case 2:
      t ^= (e.charCodeAt(o + 1) & 255) << 8;
    case 1:
      t ^= e.charCodeAt(o) & 255, t = /* Math.imul(h, m): */
      (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16);
  }
  return t ^= t >>> 13, t = /* Math.imul(h, m): */
  (t & 65535) * 1540483477 + ((t >>> 16) * 59797 << 16), ((t ^ t >>> 15) >>> 0).toString(36);
}
typeof window < "u" && (window.__cssrContext = {});
function nm(e, t, n, o) {
  const { els: r } = t;
  if (n === void 0)
    r.forEach(ua), t.els = [];
  else {
    const i = mi(n, o);
    i && r.includes(i) && (ua(i), t.els = r.filter((s) => s !== i));
  }
}
function da(e, t) {
  e.push(t);
}
function om(e, t, n, o, r, i, s, l, a) {
  let c;
  if (n === void 0 && (c = t.render(o), n = Yo(c)), a) {
    a.adapter(n, c ?? t.render(o));
    return;
  }
  l === void 0 && (l = document.head);
  const u = mi(n, l);
  if (u !== null && !i)
    return u;
  const f = u ?? Zg(n);
  if (c === void 0 && (c = t.render(o)), f.textContent = c, u !== null)
    return u;
  if (s) {
    const g = l.querySelector(`meta[name="${s}"]`);
    if (g)
      return l.insertBefore(f, g), da(t.els, f), f;
  }
  return r ? l.insertBefore(f, l.querySelector("style, link")) : l.appendChild(f), da(t.els, f), f;
}
function rm(e) {
  return tm(this, this.instance, e);
}
function im(e = {}) {
  const { id: t, ssr: n, props: o, head: r = !1, force: i = !1, anchorMetaName: s, parent: l } = e;
  return om(this.instance, this, t, o, r, i, s, l, n);
}
function sm(e = {}) {
  const { id: t, parent: n } = e;
  nm(this.instance, this, t, n);
}
const Er = function(e, t, n, o) {
  return {
    instance: e,
    $: t,
    props: n,
    children: o,
    els: [],
    render: rm,
    mount: im,
    unmount: sm
  };
}, lm = function(e, t, n, o) {
  return Array.isArray(t) ? Er(e, { $: null }, null, t) : Array.isArray(n) ? Er(e, t, null, n) : Array.isArray(o) ? Er(e, t, n, o) : Er(e, t, n, null);
};
function am(e = {}) {
  const t = {
    c: ((...n) => lm(t, ...n)),
    use: (n, ...o) => n.install(t, ...o),
    find: mi,
    context: {},
    config: e
  };
  return t;
}
function cm(e, t) {
  if (e === void 0)
    return !1;
  if (t) {
    const { context: { ids: n } } = t;
    return n.has(e);
  }
  return mi(e) !== null;
}
const um = "n", Zo = `.${um}-`, fm = "__", dm = "--", _u = am(), Eu = Wg({
  blockPrefix: Zo,
  elementPrefix: fm,
  modifierPrefix: dm
});
_u.use(Eu);
const {
  c: L,
  find: FS
} = _u, {
  cB: V,
  cE: q,
  cM: K,
  cNotM: Ss
} = Eu;
function xu(e) {
  return L(({
    props: {
      bPrefix: t
    }
  }) => `${t || Zo}modal, ${t || Zo}drawer`, [e]);
}
function hm(e) {
  return L(({
    props: {
      bPrefix: t
    }
  }) => `${t || Zo}popover`, [e]);
}
function wu(e) {
  return L(({
    props: {
      bPrefix: t
    }
  }) => `&${t || Zo}modal`, e);
}
const LS = (...e) => L(">", [V(...e)]);
function re(e, t) {
  return e + (t === "default" ? "" : t.replace(/^[a-z]/, (n) => n.toUpperCase()));
}
function pl(e) {
  return e.composedPath()[0] || null;
}
function ha(e) {
  return typeof e == "string" ? e.endsWith("px") ? Number(e.slice(0, e.length - 2)) : Number(e) : e;
}
function pm(e) {
  if (e != null)
    return typeof e == "number" ? `${e}px` : e.endsWith("px") ? e : `${e}px`;
}
function En(e, t) {
  const n = e.trim().split(/\s+/g), o = {
    top: n[0]
  };
  switch (n.length) {
    case 1:
      o.right = n[0], o.bottom = n[0], o.left = n[0];
      break;
    case 2:
      o.right = n[1], o.left = n[1], o.bottom = n[0];
      break;
    case 3:
      o.right = n[1], o.bottom = n[2], o.left = n[1];
      break;
    case 4:
      o.right = n[1], o.bottom = n[2], o.left = n[3];
      break;
    default:
      throw new Error("[seemly/getMargin]:" + e + " is not a valid value.");
  }
  return t === void 0 ? o : o[t];
}
function MS(e, t) {
  const [n, o] = e.split(" ");
  return {
    row: n,
    col: o || n
  };
}
const pa = {
  aliceblue: "#F0F8FF",
  antiquewhite: "#FAEBD7",
  aqua: "#0FF",
  aquamarine: "#7FFFD4",
  azure: "#F0FFFF",
  beige: "#F5F5DC",
  bisque: "#FFE4C4",
  black: "#000",
  blanchedalmond: "#FFEBCD",
  blue: "#00F",
  blueviolet: "#8A2BE2",
  brown: "#A52A2A",
  burlywood: "#DEB887",
  cadetblue: "#5F9EA0",
  chartreuse: "#7FFF00",
  chocolate: "#D2691E",
  coral: "#FF7F50",
  cornflowerblue: "#6495ED",
  cornsilk: "#FFF8DC",
  crimson: "#DC143C",
  cyan: "#0FF",
  darkblue: "#00008B",
  darkcyan: "#008B8B",
  darkgoldenrod: "#B8860B",
  darkgray: "#A9A9A9",
  darkgrey: "#A9A9A9",
  darkgreen: "#006400",
  darkkhaki: "#BDB76B",
  darkmagenta: "#8B008B",
  darkolivegreen: "#556B2F",
  darkorange: "#FF8C00",
  darkorchid: "#9932CC",
  darkred: "#8B0000",
  darksalmon: "#E9967A",
  darkseagreen: "#8FBC8F",
  darkslateblue: "#483D8B",
  darkslategray: "#2F4F4F",
  darkslategrey: "#2F4F4F",
  darkturquoise: "#00CED1",
  darkviolet: "#9400D3",
  deeppink: "#FF1493",
  deepskyblue: "#00BFFF",
  dimgray: "#696969",
  dimgrey: "#696969",
  dodgerblue: "#1E90FF",
  firebrick: "#B22222",
  floralwhite: "#FFFAF0",
  forestgreen: "#228B22",
  fuchsia: "#F0F",
  gainsboro: "#DCDCDC",
  ghostwhite: "#F8F8FF",
  gold: "#FFD700",
  goldenrod: "#DAA520",
  gray: "#808080",
  grey: "#808080",
  green: "#008000",
  greenyellow: "#ADFF2F",
  honeydew: "#F0FFF0",
  hotpink: "#FF69B4",
  indianred: "#CD5C5C",
  indigo: "#4B0082",
  ivory: "#FFFFF0",
  khaki: "#F0E68C",
  lavender: "#E6E6FA",
  lavenderblush: "#FFF0F5",
  lawngreen: "#7CFC00",
  lemonchiffon: "#FFFACD",
  lightblue: "#ADD8E6",
  lightcoral: "#F08080",
  lightcyan: "#E0FFFF",
  lightgoldenrodyellow: "#FAFAD2",
  lightgray: "#D3D3D3",
  lightgrey: "#D3D3D3",
  lightgreen: "#90EE90",
  lightpink: "#FFB6C1",
  lightsalmon: "#FFA07A",
  lightseagreen: "#20B2AA",
  lightskyblue: "#87CEFA",
  lightslategray: "#778899",
  lightslategrey: "#778899",
  lightsteelblue: "#B0C4DE",
  lightyellow: "#FFFFE0",
  lime: "#0F0",
  limegreen: "#32CD32",
  linen: "#FAF0E6",
  magenta: "#F0F",
  maroon: "#800000",
  mediumaquamarine: "#66CDAA",
  mediumblue: "#0000CD",
  mediumorchid: "#BA55D3",
  mediumpurple: "#9370DB",
  mediumseagreen: "#3CB371",
  mediumslateblue: "#7B68EE",
  mediumspringgreen: "#00FA9A",
  mediumturquoise: "#48D1CC",
  mediumvioletred: "#C71585",
  midnightblue: "#191970",
  mintcream: "#F5FFFA",
  mistyrose: "#FFE4E1",
  moccasin: "#FFE4B5",
  navajowhite: "#FFDEAD",
  navy: "#000080",
  oldlace: "#FDF5E6",
  olive: "#808000",
  olivedrab: "#6B8E23",
  orange: "#FFA500",
  orangered: "#FF4500",
  orchid: "#DA70D6",
  palegoldenrod: "#EEE8AA",
  palegreen: "#98FB98",
  paleturquoise: "#AFEEEE",
  palevioletred: "#DB7093",
  papayawhip: "#FFEFD5",
  peachpuff: "#FFDAB9",
  peru: "#CD853F",
  pink: "#FFC0CB",
  plum: "#DDA0DD",
  powderblue: "#B0E0E6",
  purple: "#800080",
  rebeccapurple: "#663399",
  red: "#F00",
  rosybrown: "#BC8F8F",
  royalblue: "#4169E1",
  saddlebrown: "#8B4513",
  salmon: "#FA8072",
  sandybrown: "#F4A460",
  seagreen: "#2E8B57",
  seashell: "#FFF5EE",
  sienna: "#A0522D",
  silver: "#C0C0C0",
  skyblue: "#87CEEB",
  slateblue: "#6A5ACD",
  slategray: "#708090",
  slategrey: "#708090",
  snow: "#FFFAFA",
  springgreen: "#00FF7F",
  steelblue: "#4682B4",
  tan: "#D2B48C",
  teal: "#008080",
  thistle: "#D8BFD8",
  tomato: "#FF6347",
  turquoise: "#40E0D0",
  violet: "#EE82EE",
  wheat: "#F5DEB3",
  white: "#FFF",
  whitesmoke: "#F5F5F5",
  yellow: "#FF0",
  yellowgreen: "#9ACD32",
  transparent: "#0000"
};
function NS(e, t, n) {
  t /= 100, n /= 100;
  const o = t * Math.min(n, 1 - n) + n;
  return [e, o ? (2 - 2 * n / o) * 100 : 0, o * 100];
}
function BS(e, t, n) {
  t /= 100, n /= 100;
  const o = n - n * t / 2, r = Math.min(o, 1 - o);
  return [e, r ? (n - o) / r * 100 : 0, o * 100];
}
function gm(e, t, n) {
  t /= 100, n /= 100;
  let o = (r, i = (r + e / 60) % 6) => n - n * t * Math.max(Math.min(i, 4 - i, 1), 0);
  return [o(5) * 255, o(3) * 255, o(1) * 255];
}
function kS(e, t, n) {
  e /= 255, t /= 255, n /= 255;
  let o = Math.max(e, t, n), r = o - Math.min(e, t, n), i = r && (o == e ? (t - n) / r : o == t ? 2 + (n - e) / r : 4 + (e - t) / r);
  return [60 * (i < 0 ? i + 6 : i), o && r / o * 100, o * 100];
}
function HS(e, t, n) {
  e /= 255, t /= 255, n /= 255;
  let o = Math.max(e, t, n), r = o - Math.min(e, t, n), i = 1 - Math.abs(o + o - r - 1), s = r && (o == e ? (t - n) / r : o == t ? 2 + (n - e) / r : 4 + (e - t) / r);
  return [60 * (s < 0 ? s + 6 : s), i ? r / i * 100 : 0, (o + o - r) * 50];
}
function mm(e, t, n) {
  t /= 100, n /= 100;
  let o = t * Math.min(n, 1 - n), r = (i, s = (i + e / 30) % 12) => n - o * Math.max(Math.min(s - 3, 9 - s, 1), -1);
  return [r(0) * 255, r(8) * 255, r(4) * 255];
}
const qt = "^\\s*", Yt = "\\s*$", Sn = "\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))%\\s*", ft = "\\s*((\\.\\d+)|(\\d+(\\.\\d*)?))\\s*", Hn = "([0-9A-Fa-f])", zn = "([0-9A-Fa-f]{2})", Su = new RegExp(`${qt}hsl\\s*\\(${ft},${Sn},${Sn}\\)${Yt}`), Ou = new RegExp(`${qt}hsv\\s*\\(${ft},${Sn},${Sn}\\)${Yt}`), Tu = new RegExp(`${qt}hsla\\s*\\(${ft},${Sn},${Sn},${ft}\\)${Yt}`), Pu = new RegExp(`${qt}hsva\\s*\\(${ft},${Sn},${Sn},${ft}\\)${Yt}`), vm = new RegExp(`${qt}rgb\\s*\\(${ft},${ft},${ft}\\)${Yt}`), bm = new RegExp(`${qt}rgba\\s*\\(${ft},${ft},${ft},${ft}\\)${Yt}`), gl = new RegExp(`${qt}#${Hn}${Hn}${Hn}${Yt}`), ml = new RegExp(`${qt}#${zn}${zn}${zn}${Yt}`), vl = new RegExp(`${qt}#${Hn}${Hn}${Hn}${Hn}${Yt}`), bl = new RegExp(`${qt}#${zn}${zn}${zn}${zn}${Yt}`);
function st(e) {
  return parseInt(e, 16);
}
function ym(e) {
  try {
    let t;
    if (t = Tu.exec(e))
      return [
        Xt(t[1]),
        Ne(t[5]),
        Ne(t[9]),
        rn(t[13])
      ];
    if (t = Su.exec(e))
      return [Xt(t[1]), Ne(t[5]), Ne(t[9]), 1];
    throw new Error(`[seemly/hsla]: Invalid color value ${e}.`);
  } catch (t) {
    throw t;
  }
}
function Cm(e) {
  try {
    let t;
    if (t = Pu.exec(e))
      return [
        Xt(t[1]),
        Ne(t[5]),
        Ne(t[9]),
        rn(t[13])
      ];
    if (t = Ou.exec(e))
      return [Xt(t[1]), Ne(t[5]), Ne(t[9]), 1];
    throw new Error(`[seemly/hsva]: Invalid color value ${e}.`);
  } catch (t) {
    throw t;
  }
}
function On(e) {
  try {
    let t;
    if (t = ml.exec(e))
      return [st(t[1]), st(t[2]), st(t[3]), 1];
    if (t = vm.exec(e))
      return [$e(t[1]), $e(t[5]), $e(t[9]), 1];
    if (t = bm.exec(e))
      return [
        $e(t[1]),
        $e(t[5]),
        $e(t[9]),
        rn(t[13])
      ];
    if (t = gl.exec(e))
      return [
        st(t[1] + t[1]),
        st(t[2] + t[2]),
        st(t[3] + t[3]),
        1
      ];
    if (t = bl.exec(e))
      return [
        st(t[1]),
        st(t[2]),
        st(t[3]),
        rn(st(t[4]) / 255)
      ];
    if (t = vl.exec(e))
      return [
        st(t[1] + t[1]),
        st(t[2] + t[2]),
        st(t[3] + t[3]),
        rn(st(t[4] + t[4]) / 255)
      ];
    if (e in pa)
      return On(pa[e]);
    if (Su.test(e) || Tu.test(e)) {
      const [n, o, r, i] = ym(e);
      return [...mm(n, o, r), i];
    } else if (Ou.test(e) || Pu.test(e)) {
      const [n, o, r, i] = Cm(e);
      return [...gm(n, o, r), i];
    }
    throw new Error(`[seemly/rgba]: Invalid color value ${e}.`);
  } catch (t) {
    throw t;
  }
}
function _m(e) {
  return e > 1 ? 1 : e < 0 ? 0 : e;
}
function Em(e, t, n) {
  return `rgb(${$e(e)}, ${$e(t)}, ${$e(n)})`;
}
function Os(e, t, n, o) {
  return `rgba(${$e(e)}, ${$e(t)}, ${$e(n)}, ${_m(o)})`;
}
function os(e, t, n, o, r) {
  return $e((e * t * (1 - o) + n * o) / r);
}
function yl(e, t) {
  Array.isArray(e) || (e = On(e)), Array.isArray(t) || (t = On(t));
  const n = e[3], o = t[3], r = rn(n + o - n * o);
  return Os(os(e[0], n, t[0], o, r), os(e[1], n, t[1], o, r), os(e[2], n, t[2], o, r), r);
}
function xr(e, t) {
  const [n, o, r, i = 1] = Array.isArray(e) ? e : On(e);
  return typeof t.alpha == "number" ? Os(n, o, r, t.alpha) : Os(n, o, r, i);
}
function wr(e, t) {
  const [n, o, r, i = 1] = Array.isArray(e) ? e : On(e), { lightness: s = 1, alpha: l = 1 } = t;
  return xm([n * s, o * s, r * s, i * l]);
}
function rn(e) {
  const t = Math.round(Number(e) * 100) / 100;
  return t > 1 ? 1 : t < 0 ? 0 : t;
}
function Xt(e) {
  const t = Math.round(Number(e));
  return t >= 360 || t < 0 ? 0 : t;
}
function $e(e) {
  const t = Math.round(Number(e));
  return t > 255 ? 255 : t < 0 ? 0 : t;
}
function Ne(e) {
  const t = Math.round(Number(e));
  return t > 100 ? 100 : t < 0 ? 0 : t;
}
function zS(e) {
  const [t, n, o] = Array.isArray(e) ? e : On(e);
  return Em(t, n, o);
}
function xm(e) {
  const [t, n, o] = e;
  return 3 in e ? `rgba(${$e(t)}, ${$e(n)}, ${$e(o)}, ${rn(e[3])})` : `rgba(${$e(t)}, ${$e(n)}, ${$e(o)}, 1)`;
}
function jS(e) {
  return `hsv(${Xt(e[0])}, ${Ne(e[1])}%, ${Ne(e[2])}%)`;
}
function US(e) {
  const [t, n, o] = e;
  return 3 in e ? `hsva(${Xt(t)}, ${Ne(n)}%, ${Ne(o)}%, ${rn(e[3])})` : `hsva(${Xt(t)}, ${Ne(n)}%, ${Ne(o)}%, 1)`;
}
function XS(e) {
  return `hsl(${Xt(e[0])}, ${Ne(e[1])}%, ${Ne(e[2])}%)`;
}
function WS(e) {
  const [t, n, o] = e;
  return 3 in e ? `hsla(${Xt(t)}, ${Ne(n)}%, ${Ne(o)}%, ${rn(e[3])})` : `hsla(${Xt(t)}, ${Ne(n)}%, ${Ne(o)}%, 1)`;
}
function VS(e) {
  if (typeof e == "string") {
    let o;
    if (o = ml.exec(e))
      return `${o[0]}FF`;
    if (o = bl.exec(e))
      return o[0];
    if (o = gl.exec(e))
      return `#${o[1]}${o[1]}${o[2]}${o[2]}${o[3]}${o[3]}FF`;
    if (o = vl.exec(e))
      return `#${o[1]}${o[1]}${o[2]}${o[2]}${o[3]}${o[3]}${o[4]}${o[4]}`;
    throw new Error(`[seemly/toHexString]: Invalid hex value ${e}.`);
  }
  const t = `#${e.slice(0, 3).map((o) => $e(o).toString(16).toUpperCase().padStart(2, "0")).join("")}`, n = e.length === 3 ? "FF" : $e(e[3] * 255).toString(16).padStart(2, "0").toUpperCase();
  return t + n;
}
function GS(e) {
  if (typeof e == "string") {
    let t;
    if (t = ml.exec(e))
      return t[0];
    if (t = bl.exec(e))
      return t[0].slice(0, 7);
    if (t = gl.exec(e) || vl.exec(e))
      return `#${t[1]}${t[1]}${t[2]}${t[2]}${t[3]}${t[3]}`;
    throw new Error(`[seemly/toHexString]: Invalid hex value ${e}.`);
  }
  return `#${e.slice(0, 3).map((t) => $e(t).toString(16).toUpperCase().padStart(2, "0")).join("")}`;
}
function dr(e = 8) {
  return Math.random().toString(16).slice(2, 2 + e);
}
function KS(e, t) {
  const n = [];
  for (let o = 0; o < e; ++o)
    n.push(t);
  return n;
}
/**
* @vue/shared v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function Cl(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const pe = {}, jn = [], zt = () => {
}, Au = () => !1, vi = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), bi = (e) => e.startsWith("onUpdate:"), Pe = Object.assign, _l = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, wm = Object.prototype.hasOwnProperty, ge = (e, t) => wm.call(e, t), Q = Array.isArray, xn = (e) => hr(e) === "[object Map]", an = (e) => hr(e) === "[object Set]", ga = (e) => hr(e) === "[object Date]", le = (e) => typeof e == "function", Se = (e) => typeof e == "string", gt = (e) => typeof e == "symbol", me = (e) => e !== null && typeof e == "object", Ru = (e) => (me(e) || le(e)) && le(e.then) && le(e.catch), Iu = Object.prototype.toString, hr = (e) => Iu.call(e), Sm = (e) => hr(e).slice(8, -1), Du = (e) => hr(e) === "[object Object]", yi = (e) => Se(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, zo = /* @__PURE__ */ Cl(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), Ci = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return ((n) => t[n] || (t[n] = e(n)));
}, Om = /-\w/g, Ze = /* @__PURE__ */ Ci((e) => e.replace(Om, (t) => t.slice(1).toUpperCase())), Tm = /\B([A-Z])/g, fn = /* @__PURE__ */ Ci(
  (e) => e.replace(Tm, "-$1").toLowerCase()
), _i = /* @__PURE__ */ Ci((e) => e.charAt(0).toUpperCase() + e.slice(1)), rs = /* @__PURE__ */ Ci((e) => e ? `on${_i(e)}` : ""), Ue = (e, t) => !Object.is(e, t), Ur = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, $u = (e, t, n, o = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: o,
    value: n
  });
}, pr = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, Pm = (e) => {
  const t = Se(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ma;
const Ei = () => ma || (ma = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function xi(e) {
  if (Q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const o = e[n], r = Se(o) ? Dm(o) : xi(o);
      if (r)
        for (const i in r)
          t[i] = r[i];
    }
    return t;
  } else if (Se(e) || me(e))
    return e;
}
const Am = /;(?![^(]*\))/g, Rm = /:([^]+)/, Im = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function Dm(e) {
  const t = {};
  return e.replace(Im, (n) => n.startsWith("/*") ? "" : n).split(Am).forEach((n) => {
    if (n) {
      const o = n.split(Rm);
      o.length > 1 && (t[o[0].trim()] = o[1].trim());
    }
  }), t;
}
function Gn(e) {
  let t = "";
  if (Se(e))
    t = e;
  else if (Q(e))
    for (let n = 0; n < e.length; n++) {
      const o = Gn(e[n]);
      o && (t += o + " ");
    }
  else if (me(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
function qS(e) {
  if (!e) return null;
  let { class: t, style: n } = e;
  return t && !Se(t) && (e.class = Gn(t)), n && (e.style = xi(n)), e;
}
const $m = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", Fm = /* @__PURE__ */ Cl($m);
function Fu(e) {
  return !!e || e === "";
}
function Lm(e, t, n) {
  if (e.length !== t.length) return !1;
  let o = !0;
  for (let r = 0; o && r < e.length; r++)
    o = Rt(e[r], t[r], n);
  return o;
}
function va(e, t, n) {
  if (e.size !== t.size) return !1;
  const o = Array.from(t), r = new Uint8Array(o.length);
  for (const i of e) {
    let s = -1;
    for (let l = 0; l < o.length; l++)
      if (!r[l] && Rt(i, o[l], n)) {
        s = l;
        break;
      }
    if (s < 0) return !1;
    r[s] = 1;
  }
  return !0;
}
function Mm(e, t, n) {
  let o = xn(e), r = xn(t);
  if (o || r || (o = an(e), r = an(t), o || r))
    return o && r ? va(e, t, n) : !1;
  const i = Object.keys(e).length, s = Object.keys(t).length;
  if (i !== s)
    return !1;
  for (const l in e) {
    const a = e.hasOwnProperty(l), c = t.hasOwnProperty(l);
    if (a && !c || !a && c || !Rt(e[l], t[l], n))
      return !1;
  }
  return String(e) === String(t);
}
function ba(e, t, n, o) {
  n || (n = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()]);
  const [r, i] = n;
  if (r.has(e) || i.has(t))
    return r.get(e) === t && i.get(t) === e;
  r.set(e, t), i.set(t, e);
  const s = o(e, t, n);
  return r.delete(e), i.delete(t), s;
}
function Rt(e, t, n) {
  if (e === t) return !0;
  let o = ga(e), r = ga(t);
  return o || r ? o && r ? e.getTime() === t.getTime() : !1 : (o = gt(e), r = gt(t), o || r ? e === t : (o = Q(e), r = Q(t), o || r ? o && r ? ba(e, t, n, Lm) : !1 : (o = me(e), r = me(t), o || r ? !o || !r ? !1 : ba(e, t, n, Mm) : String(e) === String(t))));
}
function El(e, t) {
  return e.findIndex((n) => Rt(n, t));
}
const Lu = (e) => !!(e && e.__v_isRef === !0), Nm = (e) => Se(e) ? e : e == null ? "" : Q(e) || me(e) && (e.toString === Iu || !le(e.toString)) ? Lu(e) ? Nm(e.value) : JSON.stringify(e, Mu, 2) : String(e), Mu = (e, t) => Lu(t) ? Mu(e, t.value) : xn(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [o, r], i) => (n[is(o, i) + " =>"] = r, n),
    {}
  )
} : an(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => is(n))
} : gt(t) ? is(t) : me(t) && !Q(t) && !Du(t) ? String(t) : t, is = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    gt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Me;
class Nu {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Me && (Me.active ? (this.parent = Me, this.index = (Me.scopes || (Me.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes) {
        const o = this.scopes.slice();
        for (t = 0, n = o.length; t < n; t++)
          o[t].pause();
      }
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes) {
        const r = this.scopes.slice();
        for (t = 0, n = r.length; t < n; t++)
          r[t].resume();
      }
      const o = this.effects.slice();
      for (t = 0, n = o.length; t < n; t++)
        o[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Me;
      try {
        return Me = this, t();
      } finally {
        Me = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Me, Me = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Me === this)
        Me = this.prevScope;
      else {
        let t = Me;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, o;
      for (n = 0, o = this.effects.length; n < o; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, o = this.cleanups.length; n < o; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        const r = this.scopes.slice();
        for (n = 0, o = r.length; n < o; n++)
          r[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function YS(e) {
  return new Nu(e);
}
function Bm() {
  return Me;
}
function ZS(e, t = !1) {
  Me && (Me.active ? Me.cleanups.push(e) : e());
}
let xe;
const ss = /* @__PURE__ */ new WeakSet();
class Bu {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Me && (Me.active ? Me.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, ss.has(this) && (ss.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Hu(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, ya(this), zu(this);
    const t = xe, n = At;
    xe = this, At = !0;
    try {
      return this.fn();
    } finally {
      ju(this), xe = t, At = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        Sl(t);
      this.deps = this.depsTail = void 0, ya(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? ss.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Ts(this) && this.run();
  }
  get dirty() {
    return Ts(this);
  }
}
let ku = 0, jo, Uo;
function Hu(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Uo, Uo = e;
    return;
  }
  e.next = jo, jo = e;
}
function xl() {
  ku++;
}
function wl() {
  if (--ku > 0)
    return;
  if (Uo) {
    let t = Uo;
    for (Uo = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; jo; ) {
    let t = jo;
    for (jo = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (o) {
          e || (e = o);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function zu(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function ju(e) {
  let t, n = e.depsTail, o = n;
  for (; o; ) {
    const r = o.prevDep;
    o.version === -1 ? (o === n && (n = r), Sl(o), km(o)) : t = o, o.dep.activeLink = o.prevActiveLink, o.prevActiveLink = void 0, o = r;
  }
  e.deps = t, e.depsTail = n;
}
function Ts(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (Uu(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function Uu(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Jo) || (e.globalVersion = Jo, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Ts(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = xe, o = At;
  xe = e, At = !0;
  try {
    zu(e);
    const r = e.fn(e._value);
    (t.version === 0 || Ue(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    xe = n, At = o, ju(e), e.flags &= -3;
  }
}
function Sl(e, t = !1) {
  const { dep: n, prevSub: o, nextSub: r } = e;
  if (o && (o.nextSub = r, e.prevSub = void 0), r && (r.prevSub = o, e.nextSub = void 0), n.subs === e && (n.subs = o, !o && n.computed)) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep)
      Sl(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function km(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let At = !0;
const Xu = [];
function Wt() {
  Xu.push(At), At = !1;
}
function Vt() {
  const e = Xu.pop();
  At = e === void 0 ? !0 : e;
}
function ya(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = xe;
    xe = void 0;
    try {
      t();
    } finally {
      xe = n;
    }
  }
}
let Jo = 0;
class Hm {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class wi {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!xe || !At || xe === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== xe)
      n = this.activeLink = new Hm(xe, this), xe.deps ? (n.prevDep = xe.depsTail, xe.depsTail.nextDep = n, xe.depsTail = n) : xe.deps = xe.depsTail = n, Wu(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const o = n.nextDep;
      o.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = o), n.prevDep = xe.depsTail, n.nextDep = void 0, xe.depsTail.nextDep = n, xe.depsTail = n, xe.deps === n && (xe.deps = o);
    }
    return n;
  }
  trigger(t) {
    this.version++, Jo++, this.notify(t);
  }
  notify(t) {
    xl();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      wl();
    }
  }
}
function Wu(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let o = t.deps; o; o = o.nextDep)
        Wu(o);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const qr = /* @__PURE__ */ new WeakMap(), Xn = /* @__PURE__ */ Symbol(
  ""
), Ps = /* @__PURE__ */ Symbol(
  ""
), Qo = /* @__PURE__ */ Symbol(
  ""
);
function Ke(e, t, n) {
  if (At && xe) {
    let o = qr.get(e);
    o || qr.set(e, o = /* @__PURE__ */ new Map());
    let r = o.get(n);
    r || (o.set(n, r = new wi()), r.map = o, r.key = n), r.track();
  }
}
function tn(e, t, n, o, r, i) {
  const s = qr.get(e);
  if (!s) {
    Jo++;
    return;
  }
  const l = (a) => {
    a && a.trigger();
  };
  if (xl(), t === "clear")
    s.forEach(l);
  else {
    const a = Q(e), c = a && yi(n);
    if (a && n === "length") {
      const u = Number(o);
      s.forEach((f, g) => {
        (g === "length" || g === Qo || !gt(g) && g >= u) && l(f);
      });
    } else
      switch ((n !== void 0 || s.has(void 0)) && l(s.get(n)), c && l(s.get(Qo)), t) {
        case "add":
          a ? c && l(s.get("length")) : (l(s.get(Xn)), xn(e) && l(s.get(Ps)));
          break;
        case "delete":
          a || (l(s.get(Xn)), xn(e) && l(s.get(Ps)));
          break;
        case "set":
          xn(e) && l(s.get(Xn));
          break;
      }
  }
  wl();
}
function zm(e, t) {
  const n = qr.get(e);
  return n && n.get(t);
}
function no(e) {
  const t = /* @__PURE__ */ fe(e);
  return t === e || (Ke(t, "iterate", Qo), /* @__PURE__ */ pt(e)) ? t : /* @__PURE__ */ Kt(e) ? /* @__PURE__ */ wn(e) ? t.map((n) => Tn(Et(n))) : t.map(Tn) : t.map(Et);
}
function Si(e) {
  return Ke(e = /* @__PURE__ */ fe(e), "iterate", Qo), e;
}
function Bt(e, t) {
  return /* @__PURE__ */ Kt(e) ? Tn(/* @__PURE__ */ wn(e) ? Et(t) : t) : Et(t);
}
const jm = {
  __proto__: null,
  [Symbol.iterator]() {
    return ls(this, Symbol.iterator, (e) => Bt(this, e));
  },
  concat(...e) {
    return no(this).concat(
      ...e.map((t) => Q(t) ? no(t) : t)
    );
  },
  entries() {
    return ls(this, "entries", (e) => (e[1] = Bt(this, e[1]), e));
  },
  every(e, t) {
    return Jt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Jt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((o) => Bt(this, o)),
      arguments
    );
  },
  find(e, t) {
    return Jt(
      this,
      "find",
      e,
      t,
      (n) => Bt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return Jt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Jt(
      this,
      "findLast",
      e,
      t,
      (n) => Bt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Jt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Jt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return as(this, "includes", e);
  },
  indexOf(...e) {
    return as(this, "indexOf", e);
  },
  join(e) {
    return no(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return as(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Jt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Oo(this, "pop");
  },
  push(...e) {
    return Oo(this, "push", e);
  },
  reduce(e, ...t) {
    return _a(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return _a(this, "reduceRight", e, t);
  },
  shift() {
    return Oo(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Jt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Oo(this, "splice", e);
  },
  toReversed() {
    return no(this).toReversed();
  },
  toSorted(e) {
    return no(this).toSorted(e);
  },
  toSpliced(...e) {
    return no(this).toSpliced(...e);
  },
  unshift(...e) {
    return Oo(this, "unshift", e);
  },
  values() {
    return ls(this, "values", (e) => Bt(this, e));
  }
};
function ls(e, t, n) {
  const o = Si(e), r = o[t], i = r.call(o);
  if (o !== e && !/* @__PURE__ */ pt(e)) {
    if (i[Symbol.toStringTag] === "Array Iterator") {
      const s = Object.create(Object.getPrototypeOf(i));
      return s.next = () => Ca(i.next(), n), r !== Vu[t] && Object.defineProperties(s, {
        return: {
          get() {
            const l = i.return;
            return typeof l == "function" ? l.bind(i) : l;
          }
        },
        throw: {
          get() {
            const l = i.throw;
            return typeof l == "function" ? l.bind(i) : l;
          }
        }
      }), s;
    }
    i._next = i.next, i.next = () => Ca(i._next(), n);
  }
  return i;
}
function Ca(e, t) {
  return e.done || (e.value = t(e.value)), e;
}
const Vu = Array.prototype;
function Jt(e, t, n, o, r, i) {
  const s = Si(e), l = s !== e && !/* @__PURE__ */ pt(e), a = s[t];
  if (a !== Vu[t]) {
    const f = a.apply(e, i);
    return l ? Et(f) : f;
  }
  let c = n;
  s !== e && (l ? c = function(f, g) {
    return n.call(this, Bt(e, f), g, e);
  } : n.length > 2 && (c = function(f, g) {
    return n.call(this, f, g, e);
  }));
  const u = a.call(s, c, o);
  return l && r ? r(u) : u;
}
function _a(e, t, n, o) {
  const r = Si(e), i = r !== e && !/* @__PURE__ */ pt(e);
  let s = n, l = !1;
  r !== e && (i ? (l = o.length === 0, s = function(c, u, f) {
    return l && (l = !1, c = Bt(e, c)), n.call(this, c, Bt(e, u), f, e);
  }) : n.length > 3 && (s = function(c, u, f) {
    return n.call(this, c, u, f, e);
  }));
  const a = r[t](s, ...o);
  return l ? Bt(e, a) : a;
}
function as(e, t, n) {
  const o = /* @__PURE__ */ fe(e);
  Ke(o, "iterate", Qo);
  const r = o[t](...n);
  return (r === -1 || r === !1) && /* @__PURE__ */ Oi(n[0]) ? (n[0] = /* @__PURE__ */ fe(n[0]), o[t](...n)) : r;
}
function Oo(e, t, n = []) {
  Wt(), xl();
  const o = (/* @__PURE__ */ fe(e))[t].apply(e, n);
  return wl(), Vt(), o;
}
const Um = /* @__PURE__ */ Cl("__proto__,__v_isRef,__isVue"), Gu = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(gt)
);
function Xm(e) {
  gt(e) || (e = String(e));
  const t = /* @__PURE__ */ fe(this);
  return Ke(t, "has", e), t.hasOwnProperty(e);
}
class Ku {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, o) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, i = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return i;
    if (n === "__v_raw")
      return o === (r ? i ? ev : Ju : i ? Zu : Yu).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(o) ? t : void 0;
    const s = Q(t);
    if (!r) {
      let a;
      if (s && (a = jm[n]))
        return a;
      if (n === "hasOwnProperty")
        return Xm;
    }
    const l = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ He(t) ? t : o
    );
    if ((gt(n) ? Gu.has(n) : Um(n)) || (r || Ke(t, "get", n), i))
      return l;
    if (/* @__PURE__ */ He(l)) {
      const a = s && yi(n) ? l : l.value;
      return r && me(a) ? /* @__PURE__ */ Gt(a) : a;
    }
    return me(l) ? r ? /* @__PURE__ */ Gt(l) : /* @__PURE__ */ Zn(l) : l;
  }
}
class qu extends Ku {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, o, r) {
    let i = t[n];
    const s = Q(t) && yi(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ Kt(i);
      if (!/* @__PURE__ */ pt(o) && !/* @__PURE__ */ Kt(o) && (i = /* @__PURE__ */ fe(i), o = /* @__PURE__ */ fe(o)), !s && /* @__PURE__ */ He(i) && !/* @__PURE__ */ He(o))
        return c || (i.value = o), !0;
    }
    const l = s ? Number(n) < t.length : ge(t, n), a = Reflect.set(
      t,
      n,
      o,
      /* @__PURE__ */ He(t) ? t : r
    );
    return t === /* @__PURE__ */ fe(r) && a && (l ? Ue(o, i) && tn(t, "set", n, o) : tn(t, "add", n, o)), a;
  }
  deleteProperty(t, n) {
    const o = ge(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && o && tn(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const o = Reflect.has(t, n);
    return (!gt(n) || !Gu.has(n)) && Ke(t, "has", n), o;
  }
  ownKeys(t) {
    return Ke(
      t,
      "iterate",
      Q(t) ? "length" : Xn
    ), Reflect.ownKeys(t);
  }
}
class Wm extends Ku {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Vm = /* @__PURE__ */ new qu(), Gm = /* @__PURE__ */ new Wm(), Km = /* @__PURE__ */ new qu(!0);
const As = (e) => e, Sr = (e) => Reflect.getPrototypeOf(e);
function qm(e, t, n) {
  return function(...o) {
    const r = this.__v_raw, i = /* @__PURE__ */ fe(r), s = xn(i), l = e === "entries" || e === Symbol.iterator && s, a = e === "keys" && s, c = r[e](...o), u = n ? As : t ? Tn : Et;
    return !t && Ke(
      i,
      "iterate",
      a ? Ps : Xn
    ), Pe(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: f, done: g } = c.next();
          return g ? { value: f, done: g } : {
            value: l ? [u(f[0]), u(f[1])] : u(f),
            done: g
          };
        }
      }
    );
  };
}
function Or(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Ym(e, t) {
  const n = {
    get(r) {
      const i = this.__v_raw, s = /* @__PURE__ */ fe(i), l = /* @__PURE__ */ fe(r);
      e || (Ue(r, l) && Ke(s, "get", r), Ke(s, "get", l));
      const { has: a } = Sr(s), c = t ? As : e ? Tn : Et;
      if (a.call(s, r))
        return c(i.get(r));
      if (a.call(s, l))
        return c(i.get(l));
      i !== s && i.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && Ke(/* @__PURE__ */ fe(r), "iterate", Xn), r.size;
    },
    has(r) {
      const i = this.__v_raw, s = /* @__PURE__ */ fe(i), l = /* @__PURE__ */ fe(r);
      return e || (Ue(r, l) && Ke(s, "has", r), Ke(s, "has", l)), r === l ? i.has(r) : i.has(r) || i.has(l);
    },
    forEach(r, i) {
      const s = this, l = s.__v_raw, a = /* @__PURE__ */ fe(l), c = t ? As : e ? Tn : Et;
      return !e && Ke(a, "iterate", Xn), l.forEach((u, f) => r.call(i, c(u), c(f), s));
    }
  };
  return Pe(
    n,
    e ? {
      add: Or("add"),
      set: Or("set"),
      delete: Or("delete"),
      clear: Or("clear")
    } : {
      add(r) {
        const i = /* @__PURE__ */ fe(this), s = Sr(i), l = /* @__PURE__ */ fe(r), a = !t && !/* @__PURE__ */ pt(r) && !/* @__PURE__ */ Kt(r) ? l : r;
        return s.has.call(i, a) || Ue(r, a) && s.has.call(i, r) || Ue(l, a) && s.has.call(i, l) || (i.add(a), tn(i, "add", a, a)), this;
      },
      set(r, i) {
        !t && !/* @__PURE__ */ pt(i) && !/* @__PURE__ */ Kt(i) && (i = /* @__PURE__ */ fe(i));
        const s = /* @__PURE__ */ fe(this), { has: l, get: a } = Sr(s);
        let c = l.call(s, r);
        c || (r = /* @__PURE__ */ fe(r), c = l.call(s, r));
        const u = a.call(s, r);
        return s.set(r, i), c ? Ue(i, u) && tn(s, "set", r, i) : tn(s, "add", r, i), this;
      },
      delete(r) {
        const i = /* @__PURE__ */ fe(this), { has: s, get: l } = Sr(i);
        let a = s.call(i, r);
        a || (r = /* @__PURE__ */ fe(r), a = s.call(i, r)), l && l.call(i, r);
        const c = i.delete(r);
        return a && tn(i, "delete", r, void 0), c;
      },
      clear() {
        const r = /* @__PURE__ */ fe(this), i = r.size !== 0, s = r.clear();
        return i && tn(
          r,
          "clear",
          void 0,
          void 0
        ), s;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    n[r] = qm(r, e, t);
  }), n;
}
function Ol(e, t) {
  const n = Ym(e, t);
  return (o, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_isShallow" ? t : r === "__v_raw" ? o : Reflect.get(
    ge(n, r) && r in o ? n : o,
    r,
    i
  );
}
const Zm = {
  get: /* @__PURE__ */ Ol(!1, !1)
}, Jm = {
  get: /* @__PURE__ */ Ol(!1, !0)
}, Qm = {
  get: /* @__PURE__ */ Ol(!0, !1)
};
const Yu = /* @__PURE__ */ new WeakMap(), Zu = /* @__PURE__ */ new WeakMap(), Ju = /* @__PURE__ */ new WeakMap(), ev = /* @__PURE__ */ new WeakMap();
function tv(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
  return /* @__PURE__ */ Kt(e) ? e : Tl(
    e,
    !1,
    Vm,
    Zm,
    Yu
  );
}
// @__NO_SIDE_EFFECTS__
function nv(e) {
  return Tl(
    e,
    !1,
    Km,
    Jm,
    Zu
  );
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
  return Tl(
    e,
    !0,
    Gm,
    Qm,
    Ju
  );
}
function Tl(e, t, n, o, r) {
  if (!me(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const i = r.get(e);
  if (i)
    return i;
  const s = tv(Sm(e));
  if (s === 0)
    return e;
  const l = new Proxy(
    e,
    s === 2 ? o : n
  );
  return r.set(e, l), l;
}
// @__NO_SIDE_EFFECTS__
function wn(e) {
  return /* @__PURE__ */ Kt(e) ? /* @__PURE__ */ wn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function pt(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Oi(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function fe(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ fe(t) : e;
}
function Rs(e) {
  return !ge(e, "__v_skip") && Object.isExtensible(e) && $u(e, "__v_skip", !0), e;
}
const Et = (e) => me(e) ? /* @__PURE__ */ Zn(e) : e, Tn = (e) => me(e) ? /* @__PURE__ */ Gt(e) : e;
// @__NO_SIDE_EFFECTS__
function He(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function ee(e) {
  return ef(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Qu(e) {
  return ef(e, !0);
}
function ef(e, t) {
  return /* @__PURE__ */ He(e) ? e : new ov(e, t);
}
class ov {
  constructor(t, n) {
    this.dep = new wi(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ fe(t), this._value = n ? t : Et(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, o = this.__v_isShallow || /* @__PURE__ */ pt(t) || /* @__PURE__ */ Kt(t);
    t = o ? t : /* @__PURE__ */ fe(t), Ue(t, n) && (this._rawValue = t, this._value = o ? t : Et(t), this.dep.trigger());
  }
}
function Yr(e) {
  return /* @__PURE__ */ He(e) ? e.value : e;
}
const rv = {
  get: (e, t, n) => t === "__v_raw" ? e : Yr(Reflect.get(e, t, n)),
  set: (e, t, n, o) => {
    const r = e[t];
    return /* @__PURE__ */ He(r) && !/* @__PURE__ */ He(n) ? (r.value = n, !0) : Reflect.set(e, t, n, o);
  }
};
function tf(e) {
  return /* @__PURE__ */ wn(e) ? e : new Proxy(e, rv);
}
class iv {
  constructor(t) {
    this.__v_isRef = !0, this._value = void 0;
    const n = this.dep = new wi(), { get: o, set: r } = t(n.track.bind(n), n.trigger.bind(n));
    this._get = o, this._set = r;
  }
  get value() {
    return this._value = this._get();
  }
  set value(t) {
    this._set(t);
  }
}
function sv(e) {
  return new iv(e);
}
class lv {
  constructor(t, n, o) {
    this._object = t, this._defaultValue = o, this.__v_isRef = !0, this._value = void 0, this._key = gt(n) ? n : String(n), this._raw = /* @__PURE__ */ fe(t);
    let r = !0, i = t;
    if (!Q(t) || gt(this._key) || !yi(this._key))
      do
        r = !/* @__PURE__ */ Oi(i) || /* @__PURE__ */ pt(i);
      while (r && (i = i.__v_raw));
    this._shallow = r;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = Yr(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ He(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ He(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return zm(this._raw, this._key);
  }
}
class av {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function jt(e, t, n) {
  return /* @__PURE__ */ He(e) ? e : le(e) ? new av(e) : me(e) && arguments.length > 1 ? cv(e, t, n) : /* @__PURE__ */ ee(e);
}
function cv(e, t, n) {
  return new lv(e, t, n);
}
class uv {
  constructor(t, n, o) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new wi(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Jo - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = o;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    xe !== this)
      return Hu(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return Uu(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function fv(e, t, n = !1) {
  let o, r;
  return le(e) ? o = e : (o = e.get, r = e.set), new uv(o, r, n);
}
const Tr = {}, Zr = /* @__PURE__ */ new WeakMap();
let Nn;
function dv(e, t = !1, n = Nn) {
  if (n) {
    let o = Zr.get(n);
    o || Zr.set(n, o = []), o.push(e);
  }
}
function hv(e, t, n = pe) {
  const { immediate: o, deep: r, once: i, scheduler: s, augmentJob: l, call: a } = n, c = (T) => r ? T : /* @__PURE__ */ pt(T) || r === !1 || r === 0 ? nn(T, 1) : nn(T);
  let u, f, g, h, p = !1, d = !1;
  if (/* @__PURE__ */ He(e) ? (f = () => e.value, p = /* @__PURE__ */ pt(e)) : /* @__PURE__ */ wn(e) ? (f = () => c(e), p = !0) : Q(e) ? (d = !0, p = e.some((T) => /* @__PURE__ */ wn(T) || /* @__PURE__ */ pt(T)), f = () => e.map((T) => {
    if (/* @__PURE__ */ He(T))
      return T.value;
    if (/* @__PURE__ */ wn(T))
      return c(T);
    if (le(T))
      return a ? a(T, 2) : T();
  })) : le(e) ? t ? f = a ? () => a(e, 2) : e : f = () => {
    if (g) {
      Wt();
      try {
        g();
      } finally {
        Vt();
      }
    }
    const T = Nn;
    Nn = u;
    try {
      return a ? a(e, 3, [h]) : e(h);
    } finally {
      Nn = T;
    }
  } : f = zt, t && r) {
    const T = f, w = r === !0 ? 1 / 0 : r;
    f = () => nn(T(), w);
  }
  const b = Bm(), y = () => {
    u.stop(), b && b.active && _l(b.effects, u);
  };
  if (i && t) {
    const T = t;
    t = (...w) => {
      try {
        return T(...w);
      } finally {
        y();
      }
    };
  }
  let E = d ? new Array(e.length).fill(Tr) : Tr;
  const A = (T) => {
    if (!(!(u.flags & 1) || !u.dirty && !T))
      if (t) {
        const w = u.run();
        if (T || r || p || (d ? w.some((P, _) => Ue(P, E[_])) : Ue(w, E))) {
          const P = Nn;
          Wt();
          try {
            g && g(), Nn = u;
            const _ = [
              w,
              // pass undefined as the old value when it's changed for the first time
              E === Tr ? void 0 : d && E[0] === Tr ? [] : E,
              h
            ];
            E = w, a ? a(t, 3, _) : (
              // @ts-expect-error
              t(..._)
            );
          } finally {
            Nn = P, Vt();
          }
        }
      } else
        u.run();
  };
  return l && l(A), u = new Bu(f), u.scheduler = s ? () => s(A, !1) : A, h = (T) => dv(T, !1, u), g = u.onStop = () => {
    const T = Zr.get(u);
    if (T) {
      if (a)
        a(T, 4);
      else
        for (const w of T) w();
      Zr.delete(u);
    }
  }, t ? o ? A(!0) : E = u.run() : s ? s(A.bind(null, !0), !0) : u.run(), y.pause = u.pause.bind(u), y.resume = u.resume.bind(u), y.stop = y, y;
}
function nn(e, t = 1 / 0, n) {
  if (t <= 0 || !me(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ He(e))
    nn(e.value, t, n);
  else if (Q(e))
    for (let o = 0; o < e.length; o++)
      nn(e[o], t, n);
  else if (an(e) || xn(e))
    e.forEach((o) => {
      nn(o, t, n);
    });
  else if (Du(e)) {
    for (const o in e)
      nn(e[o], t, n);
    for (const o of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, o) && nn(e[o], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function gr(e, t, n, o) {
  try {
    return o ? e(...o) : e();
  } catch (r) {
    Ti(r, t, n);
  }
}
function xt(e, t, n, o) {
  if (le(e)) {
    const r = gr(e, t, n, o);
    return r && Ru(r) && r.catch((i) => {
      Ti(i, t, n, void 0, !0);
    }), r;
  }
  if (Q(e)) {
    const r = [];
    for (let i = 0; i < e.length; i++)
      r.push(xt(e[i], t, n, o));
    return r;
  }
}
function Ti(e, t, n, o = !0, r = !1) {
  const i = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: l } = t && t.appContext.config || pe;
  if (t) {
    let a = t.parent;
    const c = t.proxy, u = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const f = a.ec;
      if (f && !a.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!r || a.scope.active)) {
        for (let g = 0; g < f.length; g++)
          if (f[g](e, c, u) === !1)
            return;
      }
      a = a.parent;
    }
    if (s) {
      Wt(), gr(s, null, 10, [
        e,
        c,
        u
      ]), Vt();
      return;
    }
  }
  pv(e, n, i, o, l);
}
function pv(e, t, n, o = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const tt = [];
let Tt = -1;
const kt = [];
let Cn = null, lo = 0;
const nf = /* @__PURE__ */ Promise.resolve();
let Jr = null;
function Ct(e) {
  const t = Jr || nf;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function gv(e) {
  let t = Tt + 1, n = tt.length;
  for (; t < n; ) {
    const o = t + n >>> 1, r = tt[o], i = er(r);
    i < e || i === e && r.flags & 2 ? t = o + 1 : n = o;
  }
  return t;
}
function Pi(e) {
  if (!(e.flags & 1)) {
    const t = er(e), n = tt[tt.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= er(n) ? tt.push(e) : tt.splice(gv(t), 0, e), e.flags |= 1, of();
  }
}
function of() {
  Jr || (Jr = nf.then(lf));
}
function mv(e) {
  if (!Q(e))
    Cn && e.id === -1 ? Cn.splice(lo + 1, 0, e) : e.flags & 1 || (kt.push(e), e.flags |= 1);
  else
    for (let t = 0; t < e.length; t++)
      kt.push(e[t]);
  of();
}
function rf(e, t, n, o = Tt + 1) {
  for (; o < tt.length; o++) {
    const r = tt[o];
    if (r && r.flags & 2) {
      if (e && r.id !== e.uid || t !== void 0 && !(r.id >= t))
        continue;
      tt.splice(o, 1), o = e ? o - 1 : Tt, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2);
    }
  }
}
function sf(e, t, n = 0) {
  if (kt.length) {
    let o = kt, r = 0;
    if (t) {
      o = [];
      for (let s = 0; s < kt.length; s++) {
        const l = kt[s];
        (l.i !== void 0 ? !l.i || l.i.uid < n : t.has(l)) ? kt[r++] = l : o.push(l);
      }
    }
    const i = [...new Set(o)].sort((s, l) => er(s) - er(l));
    if (kt.length = r, Cn) {
      for (let s = 0; s < i.length; s++)
        Cn.push(i[s]);
      return;
    }
    for (Cn = i, lo = 0; lo < Cn.length; lo++) {
      const s = Cn[lo];
      s.flags & 4 && (s.flags &= -2), s.flags & 8 || s(), s.flags &= -2;
    }
    Cn = null, lo = 0;
  }
}
let cs = !1;
function vv(e, t) {
  if (cs) {
    e();
    return;
  }
  const n = t === void 0 ? void 0 : new Set(kt);
  e(), cs = !0;
  try {
    rf(void 0, t), sf(void 0, n, t);
  } finally {
    cs = !1;
  }
}
const er = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function lf(e) {
  try {
    for (Tt = 0; Tt < tt.length; Tt++) {
      const t = tt[Tt];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), gr(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; Tt < tt.length; Tt++) {
      const t = tt[Tt];
      t && (t.flags &= -2);
    }
    Tt = -1, tt.length = 0, sf(), Jr = null, (tt.length || kt.length) && lf();
  }
}
let Xe = null, af = null;
function Qr(e) {
  const t = Xe;
  return Xe = e, af = e && e.type.__scopeId || null, t;
}
function bv(e, t = Xe, n) {
  if (!t || e._n)
    return e;
  const o = (...r) => {
    o._d && ii(-1);
    const i = Qr(t), s = ln.length;
    let l;
    try {
      l = e(...r);
    } finally {
      for (let a = ln.length; a > s; a--) Dl();
      Qr(i), o._d && ii(1);
    }
    return l;
  };
  return o._n = !0, o._c = !0, o._d = !0, o;
}
function ei(e, t) {
  if (Xe === null)
    return e;
  const n = Mi(Xe), o = e.dirs || (e.dirs = []);
  for (let r = 0; r < t.length; r++) {
    let [i, s, l, a = pe] = t[r];
    i && (le(i) && (i = {
      mounted: i,
      updated: i
    }), i.deep && nn(s), o.push({
      dir: i,
      instance: n,
      value: s,
      oldValue: void 0,
      arg: l,
      modifiers: a
    }));
  }
  return e;
}
function $n(e, t, n, o) {
  let r = e;
  if (o === "beforeMount")
    e._mount = e;
  else if (o === "beforeUpdate") {
    const l = t && t._mount;
    l && (l._latest = e, e._mount = l);
  } else if (o === "mounted") {
    const l = e._latest;
    e._mount = e._latest = void 0, l && (r = l, l._mount = void 0);
  }
  const i = r.dirs, s = t && t.dirs;
  for (let l = 0; l < i.length; l++) {
    let a = i[l];
    s ? a.oldValue = s[l].value : o === "mounted" && a.oldValue !== void 0 && (a = Pe({}, a, { oldValue: void 0 }));
    let c = a.dir[o];
    c && (Wt(), xt(c, n, 8, [
      e.el,
      a,
      r,
      t
    ]), Vt());
  }
}
function ze(e, t) {
  if (qe) {
    let n = qe.provides;
    const o = qe.parent && qe.parent.provides;
    o === n && (n = qe.provides = Object.create(o)), n[e] = t;
  }
}
function _e(e, t, n = !1) {
  const o = Qn();
  if (o || co) {
    let r = co ? co._context.provides : o ? o.parent == null || o.ce ? o.vnode.appContext && o.vnode.appContext.provides : o.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && le(t) ? t.call(o && o.proxy) : t;
  }
}
const yv = /* @__PURE__ */ Symbol.for("v-scx"), Cv = () => _e(yv);
function Ai(e, t) {
  return Ri(e, null, t);
}
function _v(e, t) {
  return Ri(
    e,
    null,
    { flush: "sync" }
  );
}
function Ut(e, t, n) {
  return Ri(e, t, n);
}
function Ri(e, t, n = pe) {
  const { immediate: o, deep: r, flush: i, once: s } = n, l = Pe({}, n), a = t && o || !t && i !== "post";
  let c;
  if (lr) {
    if (i === "sync") {
      const h = Cv();
      c = h.__watcherHandles || (h.__watcherHandles = []);
    } else if (!a) {
      const h = () => {
      };
      return h.stop = zt, h.resume = zt, h.pause = zt, h;
    }
  }
  const u = qe;
  l.call = (h, p, d) => xt(h, u, p, d);
  let f = !1;
  i === "post" ? l.scheduler = (h) => {
    h.i = u, Ge(h, u && u.suspense);
  } : i !== "sync" && (f = !0, l.scheduler = (h, p) => {
    p ? h() : Pi(h);
  }), l.augmentJob = (h) => {
    t && (h.flags |= 4), f && (h.flags |= 2, u && (h.id = u.uid, h.i = u));
  };
  const g = hv(e, t, l);
  return lr && (c ? c.push(g) : a && g()), g;
}
function Ev(e, t, n) {
  const o = this.proxy, r = Se(e) ? e.includes(".") ? cf(o, e) : () => o[e] : e.bind(o, o);
  let i;
  le(t) ? i = t : (i = t.handler, n = t);
  const s = mr(this), l = Ri(r, i.bind(o), n);
  return s(), l;
}
function cf(e, t) {
  const n = t.split(".");
  return () => {
    let o = e;
    for (let r = 0; r < n.length && o; r++)
      o = o[n[r]];
    return o;
  };
}
const bn = /* @__PURE__ */ new WeakMap(), uf = /* @__PURE__ */ Symbol("_vte"), Ii = (e) => e.__isTeleport, Bn = (e) => e && (e.disabled || e.disabled === ""), xv = (e) => e && (e.defer || e.defer === ""), Ea = (e) => typeof SVGElement < "u" && e instanceof SVGElement, xa = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Is = (e, t) => {
  const n = e && e.to;
  return Se(n) ? t ? t(n) : null : n;
}, wv = {
  name: "Teleport",
  __isTeleport: !0,
  process(e, t, n, o, r, i, s, l, a, c) {
    const {
      mc: u,
      pc: f,
      pbc: g,
      o: { insert: h, querySelector: p, createText: d, createComment: b, parentNode: y }
    } = c, E = Bn(t.props);
    let { dynamicChildren: A } = t;
    const T = (_, m, O) => {
      _.shapeFlag & 16 && u(
        _.children,
        m,
        O,
        r,
        i,
        s,
        l,
        a
      );
    }, w = (_ = t) => {
      const m = Bn(_.props), O = _.target = Is(_.props, p), N = Ds(O, _, d, h);
      O && (s !== "svg" && Ea(O) ? s = "svg" : s !== "mathml" && xa(O) && (s = "mathml"), r && r.isCE && (r.ce._teleportTargets || (r.ce._teleportTargets = /* @__PURE__ */ new Set())).add(O), m || (T(_, O, N), Lo(_, !1)));
    }, P = (_) => {
      const m = () => {
        if (bn.get(_) === m) {
          if (bn.delete(_), Bn(_.props)) {
            const O = y(_.el) || n;
            T(_, O, _.anchor), Lo(_, !0);
          }
          w(_);
        }
      };
      bn.set(_, m), Ge(m, i);
    };
    if (e == null) {
      const _ = t.el = d(""), m = t.anchor = d("");
      if (h(_, n, o), h(m, n, o), xv(t.props) || i && i.pendingBranch) {
        P(t);
        return;
      }
      E && (T(t, n, m), Lo(t, !0)), w();
    } else {
      t.el = e.el;
      const _ = t.anchor = e.anchor, m = bn.get(e);
      if (m) {
        m.flags |= 8, bn.delete(e), P(t);
        return;
      }
      t.targetStart = e.targetStart;
      const O = t.target = e.target, N = t.targetAnchor = e.targetAnchor, z = Bn(e.props), I = z ? n : O, G = z ? _ : N;
      if (s === "svg" || Ea(O) ? s = "svg" : (s === "mathml" || xa(O)) && (s = "mathml"), A ? (g(
        e.dynamicChildren,
        A,
        I,
        r,
        i,
        s,
        l
      ), Il(e, t, !0)) : a || f(
        e,
        t,
        I,
        G,
        r,
        i,
        s,
        l,
        !1
      ), E)
        z ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Pr(
          t,
          n,
          _,
          c,
          1
        );
      else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
        const ie = Is(t.props, p);
        ie && (t.target = ie, Pr(
          t,
          ie,
          null,
          c,
          0
        ));
      } else z && Pr(
        t,
        O,
        N,
        c,
        1
      );
      Lo(t, E);
    }
  },
  remove(e, t, n, { um: o, o: { remove: r } }, i) {
    const {
      shapeFlag: s,
      children: l,
      anchor: a,
      targetStart: c,
      targetAnchor: u,
      target: f,
      props: g
    } = e, h = Bn(g), p = i || !h, d = bn.get(e);
    if (d && (d.flags |= 8, bn.delete(e)), f && (r(c), r(u)), i && r(a), !d && (h || f) && s & 16)
      for (let b = 0; b < l.length; b++) {
        const y = l[b];
        o(
          y,
          t,
          n,
          p,
          !!y.dynamicChildren
        );
      }
  },
  move: Pr,
  hydrate: Sv
};
function Pr(e, t, n, { o: { insert: o }, m: r }, i = 2) {
  i === 0 && (e.targetStart && o(e.targetStart, t, n), o(e.targetAnchor, t, n), n = e.targetAnchor);
  const { el: s, anchor: l, shapeFlag: a, children: c, props: u } = e, f = i === 2;
  if (f && o(s, t, n), !bn.has(e) && (!f || Bn(u)) && a & 16)
    for (let g = 0; g < c.length; g++)
      r(
        c[g],
        t,
        n,
        2
      );
  f && o(l, t, n);
}
function Sv(e, t, n, o, r, i, {
  o: { nextSibling: s, parentNode: l, querySelector: a, insert: c, createText: u }
}, f) {
  function g(b, y) {
    let E = y;
    for (; E; ) {
      if (E && E.nodeType === 8) {
        if (E.data === "teleport start anchor")
          t.targetStart = E;
        else if (E.data === "teleport anchor") {
          t.targetAnchor = E, b._lpa = t.targetAnchor && s(t.targetAnchor);
          break;
        }
      }
      E = s(E);
    }
  }
  function h(b, y) {
    y.anchor = f(
      s(b),
      y,
      l(b),
      n,
      o,
      r,
      i
    );
  }
  const p = t.target = Is(
    t.props,
    a
  ), d = Bn(t.props);
  if (p) {
    const b = p._lpa || p.firstChild;
    t.shapeFlag & 16 && (d ? (h(e, t), g(p, b), t.targetAnchor || Ds(
      p,
      t,
      u,
      c,
      // if target is the same as the main view, insert anchors before current node
      // to avoid hydrating mismatch
      l(e) === p ? e : null
    )) : (t.anchor = s(e), g(p, b), t.targetAnchor || Ds(p, t, u, c), f(
      b && s(b),
      t,
      p,
      n,
      o,
      r,
      i
    ))), Lo(t, d);
  } else d && t.shapeFlag & 16 && (h(e, t), t.targetStart = e, t.targetAnchor = s(e));
  return t.anchor && s(t.anchor);
}
const Di = wv;
function Lo(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let o, r;
    for (t ? (o = e.el, r = e.anchor) : (o = e.targetStart, r = e.targetAnchor); o && o !== r; )
      o.nodeType === 1 && o.setAttribute("data-v-owner", n.uid), o = o.nextSibling;
    n.ut();
  }
}
function Ds(e, t, n, o, r = null) {
  const i = t.targetStart = n(""), s = t.targetAnchor = n("");
  return i[uf] = s, e && (o(i, e, r), o(s, e, r)), s;
}
const bt = /* @__PURE__ */ Symbol("_leaveCb"), To = /* @__PURE__ */ Symbol("_enterCb");
function ff() {
  const e = {
    isMounted: !1,
    isLeaving: !1,
    isUnmounting: !1,
    leavingVNodes: /* @__PURE__ */ new Map()
  };
  return hn(() => {
    e.isMounted = !0;
  }), It(() => {
    e.isUnmounting = !0;
  }), e;
}
const vt = [Function, Array], df = {
  mode: String,
  appear: Boolean,
  persisted: Boolean,
  // enter
  onBeforeEnter: vt,
  onEnter: vt,
  onAfterEnter: vt,
  onEnterCancelled: vt,
  // leave
  onBeforeLeave: vt,
  onLeave: vt,
  onAfterLeave: vt,
  onLeaveCancelled: vt,
  // appear
  onBeforeAppear: vt,
  onAppear: vt,
  onAfterAppear: vt,
  onAppearCancelled: vt
}, Ov = {
  name: "BaseTransition",
  props: df,
  setup(e, { slots: t }) {
    const n = Qn(), o = ff();
    return () => {
      const r = t.default && Pl(t.default(), !0), i = r && r.length ? hf(r) : (
        // Keep explicit default-slot conditionals on the same transition path
        // as regular v-if branches, which render a comment placeholder.
        n.subTree ? ub() : void 0
      );
      if (!i)
        return;
      const s = /* @__PURE__ */ fe(e), { mode: l } = s;
      if (o.isLeaving)
        return us(i);
      const a = ti(i);
      if (!a)
        return us(i);
      const c = tr(
        a,
        s,
        o,
        n
      );
      a.type !== Be && sn(a, c);
      let u = n.subTree && ti(n.subTree);
      if (u && u.type !== Be && !kn(u, a) && nr(n.subTree)) {
        let f = tr(
          u,
          s,
          o,
          n
        );
        if (sn(u, f), l === "out-in" && a.type !== Be)
          return o.isLeaving = !0, f.afterLeave = () => {
            if (o.isLeaving = !1, !(n.job.flags & 8))
              if (n.effect.flags & 2) {
                const g = () => {
                  n.job.flags & 8 || n.update();
                };
                g.i = n, Pi(g);
              } else
                n.update();
            delete f.afterLeave, u = void 0;
          }, us(i);
        l === "in-out" && a.type !== Be ? f.delayLeave = (g, h, p) => {
          const d = pf(
            o,
            u
          );
          d[String(u.key)] = u, g[bt] = () => {
            h(), g[bt] = void 0, delete c.delayedLeave, u = void 0;
          }, c.delayedLeave = () => {
            p(), delete c.delayedLeave, u = void 0;
          };
        } : u = void 0;
      } else u && (u = void 0);
      return i;
    };
  }
};
function hf(e) {
  let t = e[0];
  if (e.length > 1) {
    for (const n of e)
      if (n.type !== Be) {
        t = n;
        break;
      }
  }
  return t;
}
const Tv = Ov;
function pf(e, t) {
  const { leavingVNodes: n } = e;
  let o = n.get(t.type);
  return o || (o = /* @__PURE__ */ Object.create(null), n.set(t.type, o)), o;
}
function tr(e, t, n, o) {
  const {
    appear: r,
    mode: i,
    persisted: s = !1,
    onBeforeEnter: l,
    onEnter: a,
    onAfterEnter: c,
    onEnterCancelled: u,
    onBeforeLeave: f,
    onLeave: g,
    onAfterLeave: h,
    onLeaveCancelled: p,
    onBeforeAppear: d,
    onAppear: b,
    onAfterAppear: y,
    onAppearCancelled: E
  } = t, A = String(e.key), T = pf(n, e), w = (m, O) => {
    m && xt(
      m,
      o,
      9,
      O
    );
  }, P = (m, O) => {
    const N = O[1];
    w(m, O), Q(m) ? m.every((z) => z.length <= 1) && N() : m.length <= 1 && N();
  }, _ = {
    mode: i,
    persisted: s,
    beforeEnter(m) {
      let O = l;
      if (!n.isMounted)
        if (r)
          O = d || l;
        else
          return;
      m[bt] && m[bt](
        !0
        /* cancelled */
      );
      const N = T[A];
      if (N && kn(e, N)) {
        let z = N.el[bt];
        if (!z) {
          const I = nr(N);
          z = I && I.el[bt];
        }
        z && z();
      }
      w(O, [m]);
    },
    enter(m) {
      if (T[A] === e) return;
      let O = a, N = c, z = u;
      if (!n.isMounted)
        if (r)
          O = b || a, N = y || c, z = E || u;
        else
          return;
      let I = !1;
      m[To] = (ie) => {
        I || (I = !0, ie ? w(z, [m]) : w(N, [m]), _.delayedLeave && _.delayedLeave(), m[To] = void 0);
      };
      const G = m[To].bind(null, !1);
      O ? P(O, [m, G]) : G();
    },
    leave(m, O) {
      const N = String(e.key);
      if (m[To] && m[To](
        !0
        /* cancelled */
      ), n.isUnmounting)
        return O();
      w(f, [m]);
      let z = !1;
      m[bt] = (G) => {
        z || (z = !0, O(), G ? w(p, [m]) : w(h, [m]), m[bt] = void 0, T[N] === e && delete T[N]);
      };
      const I = m[bt].bind(null, !1);
      T[N] = e, g ? P(g, [m, I]) : I();
    },
    clone(m) {
      const O = tr(m, t, n, o);
      return O.afterLeave = () => {
        _.afterLeave && _.afterLeave();
      }, O.delayLeave = (N, z, I) => {
        _.delayLeave ? _.delayLeave(N, z, I) : I();
      }, O.delayedLeave = () => {
        _.delayedLeave && _.delayedLeave();
      }, O;
    }
  };
  return _;
}
function us(e) {
  if ($i(e))
    return e = cn(e), e.children = null, e;
}
function ti(e) {
  if (!$i(e))
    return Ii(e.type) && e.children ? hf(e.children) : e;
  if (e.component)
    return e.component.subTree;
  const { shapeFlag: t, children: n } = e;
  if (n) {
    if (t & 16)
      return n[0];
    if (t & 32 && le(n.default))
      return n.default();
  }
}
function sn(e, t) {
  if (e.shapeFlag & 6 && e.component) {
    e.transition = t;
    const n = e.component.subTree;
    sn(
      Ii(n.type) && ti(n) || n,
      t
    );
  } else if (e.shapeFlag & 128) {
    const n = e.suspense;
    if (n) {
      const o = n.isHydrating ? n.pendingBranch : n.activeBranch;
      o && sn(o, t.clone(o));
    } else
      e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
  } else if (e.transition = t, e.type === we && Q(e.children)) {
    const n = Rf(e.children, !1);
    n && sn(n, t);
  }
}
function Pl(e, t = !1, n) {
  let o = [], r = 0;
  for (let i = 0; i < e.length; i++) {
    let s = e[i];
    const l = n == null ? s.key : String(n) + String(s.key != null ? s.key : i);
    s.type === we ? (s.patchFlag & 128 && r++, o = o.concat(
      Pl(s.children, t, l)
    )) : (t || s.type !== Be) && o.push(l != null ? cn(s, { key: l }) : s);
  }
  if (r > 1)
    for (let i = 0; i < o.length; i++)
      o[i].patchFlag = -2;
  return o;
}
function nr(e) {
  if (e.component)
    return nr(e.component.subTree);
  if (e.type === we) {
    const t = Q(e.children) && Rf(e.children, !1);
    return t ? nr(t) : void 0;
  }
  if (e.type !== Be)
    return e;
}
// @__NO_SIDE_EFFECTS__
function de(e, t) {
  return le(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Pe({ name: e.name }, t, { setup: e })
  ) : e;
}
function gf(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function wa(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const ni = /* @__PURE__ */ new WeakMap();
function Xo(e, t, n, o, r = !1) {
  if (Q(e)) {
    e.forEach(
      (d, b) => Xo(
        d,
        t && (Q(t) ? t[b] : t),
        n,
        o,
        r
      )
    );
    return;
  }
  if (ao(o) && !r) {
    o.shapeFlag & 512 && o.type.__asyncResolved && o.component.subTree.component && Xo(e, t, n, o.component.subTree);
    return;
  }
  const i = o.shapeFlag & 4 ? Mi(o.component) : o.el, s = r ? null : i, { i: l, r: a } = e, c = t && t.r, u = l.refs === pe ? l.refs = {} : l.refs, f = l.setupState, g = /* @__PURE__ */ fe(f), h = f === pe ? Au : (d) => wa(u, d) ? !1 : ge(g, d), p = (d, b) => !(b && wa(u, b));
  if (c != null && c !== a) {
    if (Sa(t), Se(c))
      u[c] = null, h(c) && (f[c] = null);
    else if (/* @__PURE__ */ He(c)) {
      const d = t;
      p(c, d.k) && (c.value = null), d.k && (u[d.k] = null);
    }
  }
  if (le(a))
    gr(a, l, 12, [s, u]);
  else {
    const d = Se(a), b = /* @__PURE__ */ He(a);
    if (d || b) {
      const y = () => {
        if (e.f) {
          const E = d ? h(a) ? f[a] : u[a] : p() || !e.k ? a.value : u[e.k];
          if (r)
            Q(E) && _l(E, i);
          else if (Q(E))
            E.includes(i) || E.push(i);
          else if (d)
            u[a] = [i], h(a) && (f[a] = u[a]);
          else {
            const A = [i];
            p(a, e.k) && (a.value = A), e.k && (u[e.k] = A);
          }
        } else d ? (u[a] = s, h(a) && (f[a] = s)) : b && (p(a, e.k) && (a.value = s), e.k && (u[e.k] = s));
      };
      if (s) {
        const E = () => {
          y(), ni.delete(e);
        };
        E.id = -1, ni.set(e, E), Ge(E, n);
      } else
        Sa(e), y();
    }
  }
}
function Sa(e) {
  const t = ni.get(e);
  t && (t.flags |= 8, ni.delete(e));
}
Ei().requestIdleCallback;
Ei().cancelIdleCallback;
const ao = (e) => !!e.type.__asyncLoader, $i = (e) => e.type.__isKeepAlive;
function mf(e, t) {
  bf(e, "a", t);
}
function vf(e, t) {
  bf(e, "da", t);
}
function bf(e, t, n = qe) {
  const o = e.__wdc || (e.__wdc = () => {
    let r = n;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (or(t, o, n), n) {
    let r = n.parent;
    for (; r && r.parent; )
      $i(r.parent.vnode) && Pv(o, t, n, r), r = r.parent;
  }
}
function Pv(e, t, n, o) {
  const r = or(
    t,
    e,
    o,
    !0
    /* prepend */
  ), i = or(
    "um",
    () => _l(o[t], r),
    n
  );
  i.flags = 16;
}
function or(e, t, n = qe, o = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), i = t.__weh || (t.__weh = (...s) => {
      Wt();
      const l = mr(n), a = xt(t, n, e, s);
      return l(), Vt(), a;
    });
    return o ? r.unshift(i) : r.push(i), i;
  }
}
const dn = (e) => (t, n = qe) => {
  (!lr || e === "sp") && or(e, (...o) => t(...o), n);
}, Jn = dn("bm"), hn = dn("m"), Av = dn(
  "bu"
), yf = dn("u"), It = dn(
  "bum"
), Cf = dn("um"), Rv = dn(
  "sp"
), Iv = dn("rtg"), Dv = dn("rtc");
function $v(e, t = qe) {
  or("ec", e, t);
}
const _f = "components";
function JS(e, t) {
  return xf(_f, e, !0, t) || e;
}
const Ef = /* @__PURE__ */ Symbol.for("v-ndc");
function QS(e) {
  return Se(e) ? xf(_f, e, !1) || e : e || Ef;
}
function xf(e, t, n = !0, o = !1) {
  const r = Xe || qe;
  if (r) {
    const i = r.type;
    {
      const l = vb(
        i,
        !1
      );
      if (l && (l === t || l === Ze(t) || l === _i(Ze(t))))
        return i;
    }
    const s = (
      // local registration
      // check instance[type] first which is resolved for options API
      Oa(r[e] || i[e], t) || // global registration
      Oa(r.appContext[e], t)
    );
    return !s && o ? i : s;
  }
}
function Oa(e, t) {
  return e && (e[t] || e[Ze(t)] || e[_i(Ze(t))]);
}
function e1(e, t, n, o) {
  let r;
  const i = n, s = Q(e);
  if (s || Se(e)) {
    const l = s && /* @__PURE__ */ wn(e);
    let a = !1, c = !1;
    l && (a = !/* @__PURE__ */ pt(e), c = /* @__PURE__ */ Kt(e), e = Si(e)), r = new Array(e.length);
    for (let u = 0, f = e.length; u < f; u++)
      r[u] = t(
        a ? c ? Tn(Et(e[u])) : Et(e[u]) : e[u],
        u,
        void 0,
        i
      );
  } else if (typeof e == "number")
    if (!Number.isInteger(e) || e < 0)
      r = [];
    else {
      r = new Array(e);
      for (let l = 0; l < e; l++)
        r[l] = t(l + 1, l, void 0, i);
    }
  else if (me(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (l, a) => t(l, a, void 0, i)
      );
    else {
      const l = Object.keys(e);
      r = new Array(l.length);
      for (let a = 0, c = l.length; a < c; a++) {
        const u = l[a];
        r[a] = t(e[u], u, a, i);
      }
    }
  else
    r = [];
  return r;
}
function t1(e, t) {
  for (let n = 0; n < t.length; n++) {
    const o = t[n];
    if (Q(o))
      for (let r = 0; r < o.length; r++)
        e[o[r].name] = o[r].fn;
    else o && (e[o.name] = o.key ? (...r) => {
      const i = o.fn(...r);
      return i && (i.key = o.key), i;
    } : o.fn);
  }
  return e;
}
function Fv(e, t, n, o, r, i) {
  if (n == null && (n = {}), Xe.ce || Xe.parent && ao(Xe.parent) && Xe.parent.ce) {
    const c = i != null && n.key == null ? Pe({}, n, { key: i }) : n, u = Object.keys(c).length > 0;
    return t !== "default" && (c.name = t), Ns(), Bs(
      we,
      null,
      [Ye("slot", c, o && o())],
      u ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1);
  const l = ln.length;
  Ns();
  let a;
  try {
    const c = s && wf(s(n)), u = n.key || i || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    c && c.key;
    a = Bs(
      we,
      {
        key: (u && !gt(u) ? u : `_${t}`) + // #7256 force differentiate fallback content from actual content
        (!c && o ? "_fb" : "")
      },
      c || (o ? o() : []),
      c && e._ === 1 ? 64 : -2
    );
  } catch (c) {
    for (let u = ln.length; u > l; u--) Dl();
    throw c;
  } finally {
    s && s._c && (s._d = !0);
  }
  return !r && a.scopeId && (a.slotScopeIds = [a.scopeId + "-s"]), a;
}
function wf(e) {
  return e.some((t) => Kn(t) ? !(t.type === Be || t.type === we && !wf(t.children)) : !0) ? e : null;
}
const $s = (e) => e ? Vf(e) ? Mi(e) : $s(e.parent) : null, Wo = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Pe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => $s(e.parent),
    $root: (e) => $s(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Of(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      Pi(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = Ct.bind(e.proxy)),
    $watch: (e) => Ev.bind(e)
  })
), fs = (e, t) => e !== pe && !e.__isScriptSetup && ge(e, t), Lv = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: o, data: r, props: i, accessCache: s, type: l, appContext: a } = e;
    if (t[0] !== "$") {
      const g = s[t];
      if (g !== void 0)
        switch (g) {
          case 1:
            return o[t];
          case 2:
            return r[t];
          case 4:
            return n[t];
          case 3:
            return i[t];
        }
      else {
        if (fs(o, t))
          return s[t] = 1, o[t];
        if (r !== pe && ge(r, t))
          return s[t] = 2, r[t];
        if (ge(i, t))
          return s[t] = 3, i[t];
        if (n !== pe && ge(n, t))
          return s[t] = 4, n[t];
        Fs && (s[t] = 0);
      }
    }
    const c = Wo[t];
    let u, f;
    if (c)
      return t === "$attrs" && Ke(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (u = l.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== pe && ge(n, t))
      return s[t] = 4, n[t];
    if (
      // global properties
      f = a.config.globalProperties, ge(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, n) {
    const { data: o, setupState: r, ctx: i } = e;
    return fs(r, t) ? (r[t] = n, !0) : o !== pe && ge(o, t) ? (o[t] = n, !0) : ge(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: o, appContext: r, props: i, type: s }
  }, l) {
    let a;
    return !!(n[l] || e !== pe && l[0] !== "$" && ge(e, l) || fs(t, l) || ge(i, l) || ge(o, l) || ge(Wo, l) || ge(r.config.globalProperties, l) || (a = s.__cssModules) && a[l]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : ge(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function n1() {
  return Mv().slots;
}
function Mv(e) {
  const t = Qn();
  return t.setupContext || (t.setupContext = qf(t));
}
function oi(e) {
  return Q(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
function o1(e, t) {
  return !e || !t ? e || t : Q(e) && Q(t) ? e.concat(t) : Pe({}, oi(e), oi(t));
}
let Fs = !0;
function Nv(e) {
  const t = Of(e), n = e.proxy, o = e.ctx;
  Fs = !1, t.beforeCreate && Ta(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: i,
    methods: s,
    watch: l,
    provide: a,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: f,
    mounted: g,
    beforeUpdate: h,
    updated: p,
    activated: d,
    deactivated: b,
    beforeDestroy: y,
    beforeUnmount: E,
    destroyed: A,
    unmounted: T,
    render: w,
    renderTracked: P,
    renderTriggered: _,
    errorCaptured: m,
    serverPrefetch: O,
    // public API
    expose: N,
    inheritAttrs: z,
    // assets
    components: I,
    directives: G,
    filters: ie
  } = t;
  if (c && Bv(c, o, null), s)
    for (const te in s) {
      const W = s[te];
      le(W) && (o[te] = W.bind(n));
    }
  if (r) {
    const te = r.call(n, n);
    me(te) && (e.data = /* @__PURE__ */ Zn(te));
  }
  if (Fs = !0, i)
    for (const te in i) {
      const W = i[te], Ee = le(W) ? W.bind(n, n) : le(W.get) ? W.get.bind(n, n) : zt, Ae = !le(W) && le(W.set) ? W.set.bind(n) : zt, ve = Z({
        get: Ee,
        set: Ae
      });
      Object.defineProperty(o, te, {
        enumerable: !0,
        configurable: !0,
        get: () => ve.value,
        set: (Re) => ve.value = Re
      });
    }
  if (l)
    for (const te in l)
      Sf(l[te], o, n, te);
  if (a) {
    const te = le(a) ? a.call(n) : a;
    Reflect.ownKeys(te).forEach((W) => {
      ze(W, te[W]);
    });
  }
  u && Ta(u, e, "c");
  function se(te, W) {
    Q(W) ? W.forEach((Ee) => te(Ee.bind(n))) : W && te(W.bind(n));
  }
  if (se(Jn, f), se(hn, g), se(Av, h), se(yf, p), se(mf, d), se(vf, b), se($v, m), se(Dv, P), se(Iv, _), se(It, E), se(Cf, T), se(Rv, O), Q(N))
    if (N.length) {
      const te = e.exposed || (e.exposed = {});
      N.forEach((W) => {
        Object.defineProperty(te, W, {
          get: () => n[W],
          set: (Ee) => n[W] = Ee,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  w && e.render === zt && (e.render = w), z != null && (e.inheritAttrs = z), I && (e.components = I), G && (e.directives = G), O && gf(e);
}
function Bv(e, t, n = zt) {
  Q(e) && (e = Ls(e));
  for (const o in e) {
    const r = e[o];
    let i;
    me(r) ? "default" in r ? i = _e(
      r.from || o,
      r.default,
      !0
    ) : i = _e(r.from || o) : i = _e(r), /* @__PURE__ */ He(i) ? Object.defineProperty(t, o, {
      enumerable: !0,
      configurable: !0,
      get: () => i.value,
      set: (s) => i.value = s
    }) : t[o] = i;
  }
}
function Ta(e, t, n) {
  xt(
    Q(e) ? e.map((o) => o.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Sf(e, t, n, o) {
  let r = o.includes(".") ? cf(n, o) : () => n[o];
  if (Se(e)) {
    const i = t[e];
    le(i) && Ut(r, i);
  } else if (le(e))
    Ut(r, e.bind(n));
  else if (me(e))
    if (Q(e))
      e.forEach((i) => Sf(i, t, n, o));
    else {
      const i = le(e.handler) ? e.handler.bind(n) : t[e.handler];
      le(i) && Ut(r, i, e);
    }
}
function Of(e) {
  const t = e.type, { mixins: n, extends: o } = t, {
    mixins: r,
    optionsCache: i,
    config: { optionMergeStrategies: s }
  } = e.appContext, l = i.get(t);
  let a;
  return l ? a = l : !r.length && !n && !o ? a = t : (a = {}, r.length && r.forEach(
    (c) => ri(a, c, s, !0)
  ), ri(a, t, s)), me(t) && i.set(t, a), a;
}
function ri(e, t, n, o = !1) {
  const { mixins: r, extends: i } = t;
  i && ri(e, i, n, !0), r && r.forEach(
    (s) => ri(e, s, n, !0)
  );
  for (const s in t)
    if (!(o && s === "expose")) {
      const l = kv[s] || n && n[s];
      e[s] = l ? l(e[s], t[s]) : t[s];
    }
  return e;
}
const kv = {
  data: Pa,
  props: Aa,
  emits: Aa,
  // objects
  methods: Mo,
  computed: Mo,
  // lifecycle
  beforeCreate: et,
  created: et,
  beforeMount: et,
  mounted: et,
  beforeUpdate: et,
  updated: et,
  beforeDestroy: et,
  beforeUnmount: et,
  destroyed: et,
  unmounted: et,
  activated: et,
  deactivated: et,
  errorCaptured: et,
  serverPrefetch: et,
  // assets
  components: Mo,
  directives: Mo,
  // watch
  watch: zv,
  // provide / inject
  provide: Pa,
  inject: Hv
};
function Pa(e, t) {
  return t ? e ? function() {
    return Pe(
      le(e) ? e.call(this, this) : e,
      le(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function Hv(e, t) {
  return Mo(Ls(e), Ls(t));
}
function Ls(e) {
  if (Q(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function et(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Mo(e, t) {
  return e ? Pe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Aa(e, t) {
  return e ? Q(e) && Q(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Pe(
    /* @__PURE__ */ Object.create(null),
    oi(e),
    oi(t ?? {})
  ) : t;
}
function zv(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Pe(/* @__PURE__ */ Object.create(null), e);
  for (const o in t)
    n[o] = et(e[o], t[o]);
  return n;
}
function Tf() {
  return {
    app: null,
    config: {
      isNativeTag: Au,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let jv = 0;
function Uv(e, t) {
  return function(o, r = null) {
    le(o) || (o = Pe({}, o)), r != null && !me(r) && (r = null);
    const i = Tf(), s = /* @__PURE__ */ new WeakSet(), l = [];
    let a = !1;
    const c = i.app = {
      _uid: jv++,
      _component: o,
      _props: r,
      _container: null,
      _context: i,
      _instance: null,
      version: yb,
      get config() {
        return i.config;
      },
      set config(u) {
      },
      use(u, ...f) {
        return s.has(u) || (u && le(u.install) ? (s.add(u), u.install(c, ...f)) : le(u) && (s.add(u), u(c, ...f))), c;
      },
      mixin(u) {
        return i.mixins.includes(u) || i.mixins.push(u), c;
      },
      component(u, f) {
        return f ? (i.components[u] = f, c) : i.components[u];
      },
      directive(u, f) {
        return f ? (i.directives[u] = f, c) : i.directives[u];
      },
      mount(u, f, g) {
        if (!a) {
          const h = c._ceVNode || Ye(o, r);
          return h.appContext = i, g === !0 ? g = "svg" : g === !1 && (g = void 0), e(h, u, g), a = !0, c._container = u, u.__vue_app__ = c, Mi(h.component);
        }
      },
      onUnmount(u) {
        l.push(u);
      },
      unmount() {
        a && (xt(
          l,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, f) {
        return i.provides[u] = f, c;
      },
      runWithContext(u) {
        const f = co;
        co = c;
        try {
          return u();
        } finally {
          co = f;
        }
      }
    };
    return c;
  };
}
let co = null;
function r1(e, t, n = pe) {
  const o = Qn(), r = Ze(t), i = fn(t), s = Pf(e, r), l = sv((a, c) => {
    let u, f = pe, g;
    return _v(() => {
      const h = e[r];
      Ue(u, h) && (u = h, c());
    }), {
      get() {
        return a(), n.get ? n.get(u) : u;
      },
      set(h) {
        const p = n.set ? n.set(h) : h;
        if (!Ue(p, u) && !(f !== pe && Ue(h, f)))
          return;
        const d = o.vnode.props, b = !!(d && // check if parent has passed v-model
        (t in d || r in d || i in d) && (`onUpdate:${t}` in d || `onUpdate:${r}` in d || `onUpdate:${i}` in d));
        b || (u = h, c()), o.emit(`update:${t}`, p), Ue(h, f) && (Ue(h, p) && !Ue(p, g) || // #13524: browsers differ in when they flush microtasks between
        // event listeners. If a v-model listener emits an intermediate value
        // and a following listener restores the model to its previous prop
        // value before parent updates are flushed, the parent render can be
        // deduped as having no prop change. Force a local update so DOM state
        // such as an input's value is synchronized back to the current model.
        b && f !== pe && !Ue(p, u)) && c(), f = h, g = p;
      }
    };
  });
  return l[Symbol.iterator] = () => {
    let a = 0;
    return {
      next() {
        return a < 2 ? { value: a++ ? s || pe : l, done: !1 } : { done: !0 };
      }
    };
  }, l;
}
const Pf = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ze(t)}Modifiers`] || e[`${fn(t)}Modifiers`];
function Xv(e, t, ...n) {
  if (e.isUnmounted) return;
  const o = e.vnode.props || pe;
  let r = n;
  const i = t.startsWith("update:"), s = i && Pf(o, t.slice(7));
  s && (s.trim && (r = n.map((u) => Se(u) ? u.trim() : u)), s.number && (r = r.map(pr)));
  let l, a = o[l = rs(t)] || // also try camelCase event handler (#2249)
  o[l = rs(Ze(t))];
  !a && i && (a = o[l = rs(fn(t))]), a && xt(
    a,
    e,
    6,
    r
  );
  const c = o[l + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[l])
      return;
    e.emitted[l] = !0, xt(
      c,
      e,
      6,
      r
    );
  }
}
const Wv = /* @__PURE__ */ new WeakMap();
function Af(e, t, n = !1) {
  const o = n ? Wv : t.emitsCache, r = o.get(e);
  if (r !== void 0)
    return r;
  const i = e.emits;
  let s = {}, l = !1;
  if (!le(e)) {
    const a = (c) => {
      const u = Af(c, t, !0);
      u && (l = !0, Pe(s, u));
    };
    !n && t.mixins.length && t.mixins.forEach(a), e.extends && a(e.extends), e.mixins && e.mixins.forEach(a);
  }
  return !i && !l ? (me(e) && o.set(e, null), null) : (Q(i) ? i.forEach((a) => s[a] = null) : Pe(s, i), me(e) && o.set(e, s), s);
}
function Fi(e, t) {
  return !e || !vi(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), ge(e, t[0].toLowerCase() + t.slice(1)) || ge(e, fn(t)) || ge(e, t));
}
function Ra(e) {
  const {
    type: t,
    vnode: n,
    proxy: o,
    withProxy: r,
    propsOptions: [i],
    slots: s,
    attrs: l,
    emit: a,
    render: c,
    renderCache: u,
    props: f,
    data: g,
    setupState: h,
    ctx: p,
    inheritAttrs: d
  } = e, b = Qr(e);
  let y, E;
  try {
    if (n.shapeFlag & 4) {
      const T = r || o, w = T;
      y = Ht(
        c.call(
          w,
          T,
          u,
          f,
          h,
          g,
          p
        )
      ), E = l;
    } else {
      const T = t;
      y = Ht(
        T.length > 1 ? T(
          f,
          { attrs: l, slots: s, emit: a }
        ) : T(
          f,
          null
        )
      ), E = t.props ? l : Vv(l);
    }
  } catch (T) {
    ln.length = 0, Ti(T, e, 1), y = Ye(Be);
  }
  let A = y;
  if (E && d !== !1) {
    const T = Object.keys(E), { shapeFlag: w } = A;
    T.length && w & 7 && (i && T.some(bi) && (E = Gv(
      E,
      i
    )), A = cn(A, E, !1, !0));
  }
  if (n.dirs && (A = cn(A, null, !1, !0), A.dirs = A.dirs ? A.dirs.concat(n.dirs) : n.dirs), n.transition) {
    const T = Ii(A.type) && ti(A) || A;
    sn(T, n.transition);
  }
  return y = A, Qr(b), y;
}
function Rf(e, t = !0) {
  let n;
  for (let o = 0; o < e.length; o++) {
    const r = e[o];
    if (Kn(r)) {
      if (r.type !== Be || r.children === "v-if") {
        if (n)
          return;
        n = r;
      }
    } else
      return;
  }
  return n;
}
const Vv = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || vi(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Gv = (e, t) => {
  const n = {};
  for (const o in e)
    (!bi(o) || !(o.slice(9) in t)) && (n[o] = e[o]);
  return n;
};
function Kv(e, t, n) {
  const { props: o, children: r, component: i } = e, { props: s, children: l, patchFlag: a } = t, c = i.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && a >= 0) {
    if (a & 1024)
      return !0;
    if (a & 16)
      return o ? Ia(o, s, c) : !!s;
    if (a & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const g = u[f];
        if (If(s, o, g) && !Fi(c, g))
          return !0;
      }
    }
  } else
    return (r || l) && (!l || !l.$stable) ? !0 : o === s ? !1 : o ? s ? Ia(o, s, c) : !0 : !!s;
  return !1;
}
function Ia(e, t, n) {
  const o = Object.keys(t);
  if (o.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < o.length; r++) {
    const i = o[r];
    if (!ge(e, i) || If(t, e, i) && !Fi(n, i))
      return !0;
  }
  return !1;
}
function If(e, t, n) {
  const o = e[n], r = t[n];
  return n === "style" && me(o) && me(r) ? !Rt(o, r) : o !== r;
}
function qv({ vnode: e, parent: t, suspense: n }, o) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = o, e = r), r === e)
      (e = t.vnode).el = o, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = o);
}
const Df = {}, $f = () => Object.create(Df), Ff = (e) => Object.getPrototypeOf(e) === Df;
function Yv(e, t, n, o = !1) {
  const r = {}, i = $f();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), Lf(e, t, r, i);
  for (const s in e.propsOptions[0])
    s in r || (r[s] = void 0);
  n ? e.props = o ? r : /* @__PURE__ */ nv(r) : e.type.props ? e.props = r : e.props = i, e.attrs = i;
}
function Zv(e, t, n, o) {
  const {
    props: r,
    attrs: i,
    vnode: { patchFlag: s }
  } = e, l = /* @__PURE__ */ fe(r), [a] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (o || s > 0) && !(s & 16)
  ) {
    if (s & 8) {
      const u = e.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let g = u[f];
        if (Fi(e.emitsOptions, g))
          continue;
        const h = t[g];
        if (a)
          if (ge(i, g))
            h !== i[g] && (i[g] = h, c = !0);
          else {
            const p = Ze(g);
            r[p] = Ms(
              a,
              l,
              p,
              h,
              e,
              !1
            );
          }
        else
          h !== i[g] && (i[g] = h, c = !0);
      }
    }
  } else {
    Lf(e, t, r, i) && (c = !0);
    let u;
    for (const f in l)
      (!t || // for camelCase
      !ge(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = fn(f)) === f || !ge(t, u))) && (a ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[u] !== void 0) && (r[f] = Ms(
        a,
        l,
        f,
        void 0,
        e,
        !0
      )) : delete r[f]);
    if (i !== l)
      for (const f in i)
        (!t || !ge(t, f)) && (delete i[f], c = !0);
  }
  c && tn(e.attrs, "set", "");
}
function Lf(e, t, n, o) {
  const [r, i] = e.propsOptions;
  let s = !1, l;
  if (t)
    for (let a in t) {
      if (zo(a))
        continue;
      const c = t[a];
      let u;
      r && ge(r, u = Ze(a)) ? !i || !i.includes(u) ? n[u] = c : (l || (l = {}))[u] = c : Fi(e.emitsOptions, a) || (!(a in o) || c !== o[a]) && (o[a] = c, s = !0);
    }
  if (i) {
    const a = /* @__PURE__ */ fe(n), c = l || pe;
    for (let u = 0; u < i.length; u++) {
      const f = i[u];
      n[f] = Ms(
        r,
        a,
        f,
        c[f],
        e,
        !ge(c, f)
      );
    }
  }
  return s;
}
function Ms(e, t, n, o, r, i) {
  const s = e[n];
  if (s != null) {
    const l = ge(s, "default");
    if (l && o === void 0) {
      const a = s.default;
      if (s.type !== Function && !s.skipFactory && le(a)) {
        const { propsDefaults: c } = r;
        if (n in c)
          o = c[n];
        else {
          const u = mr(r);
          o = c[n] = a.call(
            null,
            t
          ), u();
        }
      } else
        o = a;
      r.ce && r.ce._setProp(n, o);
    }
    s[
      0
      /* shouldCast */
    ] && (i && !l ? o = !1 : s[
      1
      /* shouldCastTrue */
    ] && (o === "" || o === fn(n)) && (o = !0));
  }
  return o;
}
const Jv = /* @__PURE__ */ new WeakMap();
function Mf(e, t, n = !1) {
  const o = n ? Jv : t.propsCache, r = o.get(e);
  if (r)
    return r;
  const i = e.props, s = {}, l = [];
  let a = !1;
  if (!le(e)) {
    const u = (f) => {
      a = !0;
      const [g, h] = Mf(f, t, !0);
      Pe(s, g), h && l.push(...h);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!i && !a)
    return me(e) && o.set(e, jn), jn;
  if (Q(i))
    for (let u = 0; u < i.length; u++) {
      const f = Ze(i[u]);
      Da(f) && (s[f] = pe);
    }
  else if (i)
    for (const u in i) {
      const f = Ze(u);
      if (Da(f)) {
        const g = i[u], h = s[f] = Q(g) || le(g) ? { type: g } : Pe({}, g), p = h.type;
        let d = !1, b = !0;
        if (Q(p))
          for (let y = 0; y < p.length; ++y) {
            const E = p[y], A = le(E) && E.name;
            if (A === "Boolean") {
              d = !0;
              break;
            } else A === "String" && (b = !1);
          }
        else
          d = le(p) && p.name === "Boolean";
        h[
          0
          /* shouldCast */
        ] = d, h[
          1
          /* shouldCastTrue */
        ] = b, (d || ge(h, "default")) && l.push(f);
      }
    }
  const c = [s, l];
  return me(e) && o.set(e, c), c;
}
function Da(e) {
  return e[0] !== "$" && !zo(e);
}
const Al = (e) => e === "_" || e === "_ctx" || e === "$stable", Rl = (e) => Q(e) ? e.map(Ht) : [Ht(e)], Qv = (e, t, n) => {
  if (t._n)
    return t;
  const o = bv((...r) => Rl(t(...r)), n);
  return o._c = !1, o;
}, Nf = (e, t, n) => {
  const o = e._ctx;
  for (const r in e) {
    if (Al(r)) continue;
    const i = e[r];
    if (le(i))
      t[r] = Qv(r, i, o);
    else if (i != null) {
      const s = Rl(i);
      t[r] = () => s;
    }
  }
}, Bf = (e, t) => {
  const n = Rl(t);
  e.slots.default = () => n;
}, kf = (e, t, n) => {
  for (const o in t)
    (n || !Al(o)) && (e[o] = t[o]);
}, eb = (e, t, n) => {
  const o = e.slots = $f();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (kf(o, t, n), n && $u(o, "_", r, !0)) : Nf(t, o);
  } else t && Bf(e, t);
}, tb = (e, t, n) => {
  const { vnode: o, slots: r } = e;
  let i = !0, s = pe;
  if (o.shapeFlag & 32) {
    const l = t._;
    l ? n && l === 1 ? i = !1 : kf(r, t, n) : (i = !t.$stable, Nf(t, r)), s = t;
  } else t && (Bf(e, t), s = { default: 1 });
  if (i)
    for (const l in r)
      !Al(l) && s[l] == null && delete r[l];
}, Ge = lb;
function nb(e) {
  return ob(e);
}
function ob(e, t) {
  const n = Ei();
  n.__VUE__ = !0;
  const {
    insert: o,
    remove: r,
    patchProp: i,
    createElement: s,
    createText: l,
    createComment: a,
    setText: c,
    setElementText: u,
    parentNode: f,
    nextSibling: g,
    setScopeId: h = zt,
    insertStaticContent: p
  } = e, d = (v, C, S, M = null, R = null, F = null, U = void 0, j = null, H = !!C.dynamicChildren) => {
    if (v === C)
      return;
    v && !kn(v, C) && (M = Ce(v), Re(v, R, F, !0), v = null), C.patchFlag === -2 && (H = !1, C.dynamicChildren = null), C.dynamicChildren && v && v.dynamicChildren && v.dynamicChildren.hasOnce && (C.dynamicChildren === jn && (C.dynamicChildren = []), C.dynamicChildren.hasOnce = !0);
    const { type: $, ref: X, shapeFlag: B } = C;
    switch ($) {
      case Li:
        b(v, C, S, M);
        break;
      case Be:
        y(v, C, S, M);
        break;
      case Xr:
        v == null && E(C, S, M, U);
        break;
      case we:
        I(
          v,
          C,
          S,
          M,
          R,
          F,
          U,
          j,
          H
        );
        break;
      default:
        B & 1 ? w(
          v,
          C,
          S,
          M,
          R,
          F,
          U,
          j,
          H
        ) : B & 6 ? G(
          v,
          C,
          S,
          M,
          R,
          F,
          U,
          j,
          H
        ) : (B & 64 || B & 128) && $.process(
          v,
          C,
          S,
          M,
          R,
          F,
          U,
          j,
          H,
          wt
        );
    }
    X != null && R ? Xo(X, v && v.ref, F, C || v, !C) : X == null && v && v.ref != null && Xo(v.ref, null, F, v, !0);
  }, b = (v, C, S, M) => {
    if (v == null)
      o(
        C.el = l(C.children),
        S,
        M
      );
    else {
      const R = C.el = v.el;
      C.children !== v.children && c(R, C.children);
    }
  }, y = (v, C, S, M) => {
    v == null ? o(
      C.el = a(C.children || ""),
      S,
      M
    ) : C.el = v.el;
  }, E = (v, C, S, M) => {
    [v.el, v.anchor] = p(
      v.children,
      C,
      S,
      M,
      v.el,
      v.anchor
    );
  }, A = ({ el: v, anchor: C }, S, M) => {
    let R;
    for (; v && v !== C; )
      R = g(v), o(v, S, M), v = R;
    o(C, S, M);
  }, T = ({ el: v, anchor: C }) => {
    let S;
    for (; v && v !== C; )
      S = g(v), r(v), v = S;
    r(C);
  }, w = (v, C, S, M, R, F, U, j, H) => {
    if (C.type === "svg" ? U = "svg" : C.type === "math" && (U = "mathml"), v == null)
      P(
        C,
        S,
        M,
        R,
        F,
        U,
        j,
        H
      );
    else {
      const $ = v.el && v.el._isVueCE ? v.el : null;
      try {
        $ && $._beginPatch(), O(
          v,
          C,
          R,
          F,
          U,
          j,
          H
        );
      } finally {
        $ && $._endPatch();
      }
    }
  }, P = (v, C, S, M, R, F, U, j) => {
    let H, $;
    const { props: X, shapeFlag: B, transition: Y, dirs: oe } = v;
    if (H = v.el = s(
      v.type,
      F,
      X && X.is,
      X
    ), B & 8 ? u(H, v.children) : B & 16 && m(
      v.children,
      H,
      null,
      M,
      R,
      ds(v, F),
      U,
      j
    ), oe && $n(v, null, M, "created"), _(H, v, v.scopeId, U, M), X) {
      for (const be in X)
        be !== "value" && !zo(be) && i(H, be, null, X[be], F, M);
      "value" in X && i(H, "value", null, X.value, F), ($ = X.onVnodeBeforeMount) && Ft($, M, v);
    }
    oe && $n(v, null, M, "beforeMount");
    const ue = rb(R, Y);
    ue ? Y.beforeEnter(H) : Y && !Y.persisted && (H[sb] = !0), o(H, C, S), (($ = X && X.onVnodeMounted) || ue || oe) && Ge(() => {
      try {
        $ && Ft($, M, v), ue && Y.enter(H), oe && $n(v, null, M, "mounted");
      } finally {
      }
    }, R);
  }, _ = (v, C, S, M, R) => {
    if (S && h(v, S), M)
      for (let F = 0; F < M.length; F++)
        h(v, M[F]);
    if (R) {
      let F = R.subTree;
      if (C === F || zf(F.type) && (F.ssContent === C || F.ssFallback === C)) {
        const U = R.vnode;
        _(
          v,
          U,
          U.scopeId,
          U.slotScopeIds,
          R.parent
        );
      }
    }
  }, m = (v, C, S, M, R, F, U, j, H = 0) => {
    for (let $ = H; $ < v.length; $++) {
      const X = v[$] = j ? en(v[$]) : Ht(v[$]);
      d(
        null,
        X,
        C,
        S,
        M,
        R,
        F,
        U,
        j
      );
    }
  }, O = (v, C, S, M, R, F, U) => {
    const j = C.el = v.el;
    let { patchFlag: H, dynamicChildren: $, dirs: X } = C;
    H |= v.patchFlag & 16;
    const B = v.props || pe, Y = C.props || pe;
    let oe;
    if (S && Fn(S, !1), (oe = Y.onVnodeBeforeUpdate) && Ft(oe, S, C, v), X && $n(C, v, S, "beforeUpdate"), S && Fn(S, !0), // #6385 the old vnode may be a user-wrapped non-isomorphic block
    // Force full diff when block metadata is unstable.
    $ && (!v.dynamicChildren || v.dynamicChildren.length !== $.length) && (H = 0, U = !1, $ = null), (B.innerHTML && Y.innerHTML == null || B.textContent && Y.textContent == null) && u(j, ""), $ ? N(
      v.dynamicChildren,
      $,
      j,
      S,
      M,
      ds(C, R),
      F
    ) : U || W(
      v,
      C,
      j,
      null,
      S,
      M,
      ds(C, R),
      F,
      !1
    ), H > 0) {
      if (H & 16)
        z(j, B, Y, S, R);
      else if (H & 2 && B.class !== Y.class && i(j, "class", null, Y.class, R), H & 4 && i(j, "style", B.style, Y.style, R), H & 8) {
        const ue = C.dynamicProps;
        for (let be = 0; be < ue.length; be++) {
          const ye = ue[be], Ie = B[ye], Fe = Y[ye];
          (Fe !== Ie || ye === "value") && i(j, ye, Ie, Fe, R, S);
        }
      }
      H & 1 && v.children !== C.children && u(j, C.children);
    } else !U && $ == null && z(j, B, Y, S, R);
    ((oe = Y.onVnodeUpdated) || X) && Ge(() => {
      oe && Ft(oe, S, C, v), X && $n(C, v, S, "updated");
    }, M);
  }, N = (v, C, S, M, R, F, U) => {
    for (let j = 0; j < C.length; j++) {
      const H = v[j], $ = C[j], X = H.el || Vo(H), B = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        X && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (H.type === we || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !kn(H, $) || // - In the case of a component, it could contain anything.
        H.shapeFlag & 198) ? f(X) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          S
        )
      );
      d(
        H,
        $,
        B,
        null,
        M,
        R,
        F,
        U,
        !0
      );
    }
  }, z = (v, C, S, M, R) => {
    if (C !== S) {
      if (C !== pe)
        for (const F in C)
          !zo(F) && !(F in S) && i(
            v,
            F,
            C[F],
            null,
            R,
            M
          );
      for (const F in S) {
        if (zo(F)) continue;
        const U = S[F], j = C[F];
        U !== j && F !== "value" && i(v, F, j, U, R, M);
      }
      "value" in S && i(v, "value", C.value, S.value, R);
    }
  }, I = (v, C, S, M, R, F, U, j, H) => {
    const $ = C.el = v ? v.el : l(""), X = C.anchor = v ? v.anchor : l("");
    let { patchFlag: B, dynamicChildren: Y, slotScopeIds: oe } = C;
    oe && (j = j ? j.concat(oe) : oe), v == null ? (o($, S, M), o(X, S, M), m(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      C.children || [],
      S,
      X,
      R,
      F,
      U,
      j,
      H
    )) : B > 0 && B & 64 && Y && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    v.dynamicChildren && v.dynamicChildren.length === Y.length ? (N(
      v.dynamicChildren,
      Y,
      S,
      R,
      F,
      U,
      j
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (C.key != null || R && C === R.subTree) && Il(
      v,
      C,
      !0
      /* shallow */
    )) : W(
      v,
      C,
      S,
      X,
      R,
      F,
      U,
      j,
      H
    );
  }, G = (v, C, S, M, R, F, U, j, H) => {
    C.slotScopeIds = j, v == null ? C.shapeFlag & 512 ? R.ctx.activate(
      C,
      S,
      M,
      U,
      H
    ) : ie(
      C,
      S,
      M,
      R,
      F,
      U,
      H
    ) : ce(v, C, H);
  }, ie = (v, C, S, M, R, F, U) => {
    const j = v.component = hb(
      v,
      M,
      R
    );
    if ($i(v) && (j.ctx.renderer = wt), pb(j, !1, U), j.asyncDep) {
      if (R && R.registerDep(
        j,
        se,
        U,
        F
      ), !v.el) {
        const H = j.subTree = Ye(Be);
        y(null, H, C, S), v.placeholder = H.el;
      }
    } else
      se(
        j,
        v,
        C,
        S,
        R,
        F,
        U
      );
  }, ce = (v, C, S) => {
    const M = C.component = v.component;
    if (Kv(v, C, S))
      if (M.asyncDep && !M.asyncResolved) {
        C.el = v.el, C.placeholder = v.placeholder, te(M, C, S);
        return;
      } else
        M.next = C, M.update();
    else
      C.el = v.el, C.placeholder = v.placeholder, M.vnode = C;
  }, se = (v, C, S, M, R, F, U) => {
    const j = () => {
      if (v.isMounted) {
        let { next: B, bu: Y, u: oe, parent: ue, vnode: be } = v;
        {
          const rt = Hf(v);
          if (rt) {
            B && (B.el = be.el, te(v, B, U)), rt.asyncDep.then(() => {
              const ct = () => {
                v.job.flags & 8 || (R && R.pendingBranch ? Ge(ct, R) : $());
              };
              ct.flags = 48, Ge(ct, R);
            });
            return;
          }
        }
        let ye = B, Ie;
        Fn(v, !1), B ? (B.el = be.el, te(v, B, U)) : B = be, Y && Ur(Y), (Ie = B.props && B.props.onVnodeBeforeUpdate) && Ft(Ie, ue, B, be), Fn(v, !0);
        const Fe = Ra(v), at = v.subTree;
        v.subTree = Fe, d(
          at,
          Fe,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          f(
            at.el || Vo(at)
          ),
          // anchor may have changed if it's in a fragment
          Ce(at),
          v,
          R,
          F
        ), B.el = Fe.el, ye === null && qv(v, Fe.el), oe && Ge(oe, R), (Ie = B.props && B.props.onVnodeUpdated) && Ge(
          () => Ft(Ie, ue, B, be),
          R
        );
      } else {
        let B;
        const { el: Y, props: oe } = C, { bm: ue, m: be, parent: ye, root: Ie, type: Fe } = v, at = ao(C);
        Fn(v, !1), ue && Ur(ue), !at && (B = oe && oe.onVnodeBeforeMount) && Ft(B, ye, C), Fn(v, !0);
        {
          Ie.ce && Ie.ce._hasShadowRoot() && Ie.ce._injectChildStyle(
            Fe,
            v.parent ? v.parent.type : void 0
          );
          const rt = v.subTree = Ra(v);
          d(
            null,
            rt,
            S,
            M,
            v,
            R,
            F
          ), C.el = rt.el;
        }
        if (be && Ge(be, R), !at && (B = oe && oe.onVnodeMounted)) {
          const rt = C;
          Ge(
            () => Ft(B, ye, rt),
            R
          );
        }
        (C.shapeFlag & 256 || ye && ao(ye.vnode) && ye.vnode.shapeFlag & 256) && v.a && Ge(v.a, R), v.isMounted = !0, C = S = M = null;
      }
    };
    v.scope.on();
    const H = v.effect = new Bu(j);
    v.scope.off();
    const $ = v.update = H.run.bind(H), X = v.job = H.runIfDirty.bind(H);
    X.i = v, X.id = v.uid, H.scheduler = () => Pi(X), Fn(v, !0), $();
  }, te = (v, C, S) => {
    C.component = v;
    const M = v.vnode.props;
    v.vnode = C, v.next = null, Zv(v, C.props, M, S), tb(v, C.children, S), Wt(), rf(v), Vt();
  }, W = (v, C, S, M, R, F, U, j, H = !1) => {
    const $ = v && v.children, X = v ? v.shapeFlag : 0, B = C.children, { patchFlag: Y, shapeFlag: oe } = C;
    if (Y > 0) {
      if (Y & 128) {
        Ae(
          $,
          B,
          S,
          M,
          R,
          F,
          U,
          j,
          H
        );
        return;
      } else if (Y & 256) {
        Ee(
          $,
          B,
          S,
          M,
          R,
          F,
          U,
          j,
          H
        );
        return;
      }
    }
    oe & 8 ? (X & 16 && Qe($, R, F), B !== $ && u(S, B)) : X & 16 ? oe & 16 ? Ae(
      $,
      B,
      S,
      M,
      R,
      F,
      U,
      j,
      H
    ) : Qe($, R, F, !0) : (X & 8 && u(S, ""), oe & 16 && m(
      B,
      S,
      M,
      R,
      F,
      U,
      j,
      H
    ));
  }, Ee = (v, C, S, M, R, F, U, j, H) => {
    v = v || jn, C = C || jn;
    const $ = v.length, X = C.length, B = Math.min($, X);
    let Y;
    for (Y = 0; Y < B; Y++) {
      const oe = C[Y] = H ? en(C[Y]) : Ht(C[Y]);
      d(
        v[Y],
        oe,
        S,
        null,
        R,
        F,
        U,
        j,
        H
      );
    }
    $ > X ? Qe(
      v,
      R,
      F,
      !0,
      !1,
      B
    ) : m(
      C,
      S,
      M,
      R,
      F,
      U,
      j,
      H,
      B
    );
  }, Ae = (v, C, S, M, R, F, U, j, H) => {
    let $ = 0;
    const X = C.length;
    let B = v.length - 1, Y = X - 1;
    for (; $ <= B && $ <= Y; ) {
      const oe = v[$], ue = C[$] = H ? en(C[$]) : Ht(C[$]);
      if (kn(oe, ue))
        d(
          oe,
          ue,
          S,
          null,
          R,
          F,
          U,
          j,
          H
        );
      else
        break;
      $++;
    }
    for (; $ <= B && $ <= Y; ) {
      const oe = v[B], ue = C[Y] = H ? en(C[Y]) : Ht(C[Y]);
      if (kn(oe, ue))
        d(
          oe,
          ue,
          S,
          null,
          R,
          F,
          U,
          j,
          H
        );
      else
        break;
      B--, Y--;
    }
    if ($ > B) {
      if ($ <= Y) {
        const oe = Y + 1, ue = oe < X ? C[oe].el : M;
        for (; $ <= Y; )
          d(
            null,
            C[$] = H ? en(C[$]) : Ht(C[$]),
            S,
            ue,
            R,
            F,
            U,
            j,
            H
          ), $++;
      }
    } else if ($ > Y)
      for (; $ <= B; )
        Re(v[$], R, F, !0), $++;
    else {
      const oe = $, ue = $, be = /* @__PURE__ */ new Map();
      for ($ = ue; $ <= Y; $++) {
        const Le = C[$] = H ? en(C[$]) : Ht(C[$]);
        Le.key != null && be.set(Le.key, $);
      }
      let ye, Ie = 0;
      const Fe = Y - ue + 1;
      let at = !1, rt = 0;
      const ct = new Array(Fe);
      for ($ = 0; $ < Fe; $++) ct[$] = 0;
      for ($ = oe; $ <= B; $++) {
        const Le = v[$];
        if (Ie >= Fe) {
          Re(Le, R, F, !0);
          continue;
        }
        let St;
        if (Le.key != null)
          St = be.get(Le.key);
        else
          for (ye = ue; ye <= Y; ye++)
            if (ct[ye - ue] === 0 && kn(Le, C[ye])) {
              St = ye;
              break;
            }
        St === void 0 ? Re(Le, R, F, !0) : (ct[St - ue] = $ + 1, St >= rt ? rt = St : at = !0, d(
          Le,
          C[St],
          S,
          null,
          R,
          F,
          U,
          j,
          H
        ), Ie++);
      }
      const So = at ? ib(ct) : jn;
      for (ye = So.length - 1, $ = Fe - 1; $ >= 0; $--) {
        const Le = ue + $, St = C[Le], k = C[Le + 1], J = Le + 1 < X ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          k.el || Vo(k)
        ) : M;
        ct[$] === 0 ? d(
          null,
          St,
          S,
          J,
          R,
          F,
          U,
          j,
          H
        ) : at && (ye < 0 || $ !== So[ye] ? ve(St, S, J, 2) : ye--);
      }
    }
  }, ve = (v, C, S, M, R = null) => {
    const { el: F, type: U, transition: j, children: H, shapeFlag: $ } = v;
    if ($ & 6) {
      ve(v.component.subTree, C, S, M);
      return;
    }
    if ($ & 128) {
      v.suspense.move(C, S, M);
      return;
    }
    if ($ & 64) {
      U.move(v, C, S, wt);
      return;
    }
    if (U === we) {
      o(F, C, S);
      for (let B = 0; B < H.length; B++)
        ve(H[B], C, S, M);
      o(v.anchor, C, S);
      return;
    }
    if (U === Xr) {
      A(v, C, S);
      return;
    }
    if (M !== 2 && $ & 1 && j)
      if (M === 0)
        j.persisted && !F[bt] ? o(F, C, S) : (j.beforeEnter(F), o(F, C, S), Ge(() => j.enter(F), R));
      else {
        const { leave: B, delayLeave: Y, afterLeave: oe } = j, ue = () => {
          v.ctx.isUnmounted ? r(F) : o(F, C, S);
        }, be = () => {
          const ye = F._isLeaving || !!F[bt];
          F._isLeaving && F[bt](
            !0
            /* cancelled */
          ), j.persisted && !ye ? ue() : B(F, () => {
            ue(), oe && oe();
          });
        };
        Y ? Y(F, ue, be) : be();
      }
    else
      o(F, C, S);
  }, Re = (v, C, S, M = !1, R = !1) => {
    const {
      type: F,
      props: U,
      ref: j,
      children: H,
      dynamicChildren: $,
      shapeFlag: X,
      patchFlag: B,
      dirs: Y,
      cacheIndex: oe,
      memo: ue
    } = v;
    if ((B === -2 || $ && $.hasOnce) && (R = !1), j != null && (Wt(), Xo(j, null, S, v, !0), Vt()), oe != null && (!v.ctx || v.ctx === C) && (C.renderCache[oe] = void 0), X & 256 && C.ctx.deactivate(v))
      return;
    const be = X & 1 && Y, ye = !ao(v);
    let Ie;
    if (ye && (Ie = U && U.onVnodeBeforeUnmount) && Ft(Ie, C, v), X & 6)
      Zt(v.component, S, M);
    else {
      if (X & 128) {
        v.suspense.unmount(S, M);
        return;
      }
      be && $n(v, null, C, "beforeUnmount"), X & 64 ? v.type.remove(
        v,
        C,
        S,
        wt,
        M
      ) : $ && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !$.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (F !== we || B > 0 && B & 64) ? Qe(
        $,
        C,
        S,
        !1,
        !0
      ) : (F === we && B & 384 || !R && X & 16) && Qe(H, C, S), M && ot(v);
    }
    const Fe = ue != null && oe == null;
    (ye && (Ie = U && U.onVnodeUnmounted) || be || Fe) && Ge(() => {
      Ie && Ft(Ie, C, v), be && $n(v, null, C, "unmounted"), Fe && (v.el = null);
    }, S);
  }, ot = (v) => {
    const { type: C, el: S, anchor: M, transition: R } = v, F = C === we;
    if (F && !R) {
      Je(S, M);
      return;
    }
    if (C === Xr) {
      T(v), R && !R.persisted && R.afterLeave && R.afterLeave();
      return;
    }
    const U = F ? nr(v) : v, j = () => {
      F ? f(S) && Je(S, M) : r(S), R && !R.persisted && R.afterLeave && R.afterLeave();
    };
    if (U && U.shapeFlag & 1 && R && !R.persisted) {
      const { leave: H, delayLeave: $ } = R, X = U.el, B = () => H(X, j);
      $ ? $(X, j, B) : B();
    } else
      j();
  }, Je = (v, C) => {
    let S;
    for (; v !== C; )
      S = g(v), r(v), v = S;
    r(C);
  }, Zt = (v, C, S) => {
    const { bum: M, scope: R, job: F, subTree: U, um: j, m: H, a: $ } = v;
    $a(H), $a($), M && Ur(M), R.stop(), F ? (F.flags |= 8, Re(U, v, C, S)) : U && (U.transition = v.vnode.transition, Re(U, v, C, S)), j && Ge(j, C);
    const X = () => {
      v.isUnmounted = !0;
    };
    X.flags = 16, Ge(X, C);
  }, Qe = (v, C, S, M = !1, R = !1, F = 0) => {
    for (let U = F; U < v.length; U++)
      Re(v[U], C, S, M, R);
  }, Ce = (v) => {
    if (v.shapeFlag & 6)
      return Ce(v.component.subTree);
    if (v.shapeFlag & 128)
      return v.suspense.next();
    const C = g(v.anchor || v.el), S = C && C[uf];
    return S ? g(S) : C;
  }, $t = (v, C, S) => {
    const M = v && C._vnode ? void 0 : v && v.component ? v.component.uid : db();
    vv(() => {
      v == null ? C._vnode && Re(C._vnode, null, null, !0) : d(
        C._vnode || null,
        v,
        C,
        null,
        null,
        null,
        S
      ), C._vnode = v;
    }, M);
  }, wt = {
    p: d,
    um: Re,
    m: ve,
    r: ot,
    mt: ie,
    mc: m,
    pc: W,
    pbc: N,
    n: Ce,
    o: e
  };
  return {
    render: $t,
    hydrate: void 0,
    createApp: Uv($t)
  };
}
function ds({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Fn({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function rb(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Il(e, t, n = !1) {
  const o = e.children, r = t.children;
  if (Q(o) && Q(r))
    for (let i = 0; i < o.length; i++) {
      const s = o[i];
      let l = r[i];
      l.shapeFlag & 1 && !l.dynamicChildren && ((l.patchFlag <= 0 || l.patchFlag === 32) && (l = r[i] = en(r[i]), l.el = s.el), !n && l.patchFlag !== -2 && Il(s, l)), l.type === Li && (l.patchFlag === -1 && (l = r[i] = en(l)), l.el = s.el), l.type === Be && !l.el && (l.el = s.el);
    }
}
function ib(e) {
  const t = e.slice(), n = [0];
  let o, r, i, s, l;
  const a = e.length;
  for (o = 0; o < a; o++) {
    const c = e[o];
    if (c !== 0) {
      if (r = n[n.length - 1], e[r] < c) {
        t[o] = r, n.push(o);
        continue;
      }
      for (i = 0, s = n.length - 1; i < s; )
        l = i + s >> 1, e[n[l]] < c ? i = l + 1 : s = l;
      c < e[n[i]] && (i > 0 && (t[o] = n[i - 1]), n[i] = o);
    }
  }
  for (i = n.length, s = n[i - 1]; i-- > 0; )
    n[i] = s, s = t[s];
  return n;
}
function Hf(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : Hf(t);
}
function $a(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function Vo(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  if (t)
    return Vo(t.subTree);
  const n = e.suspense;
  return n && n.activeBranch ? Vo(n.activeBranch) : null;
}
const zf = (e) => e.__isSuspense, sb = /* @__PURE__ */ Symbol("_deferredEnter");
function lb(e, t) {
  t && t.pendingBranch ? Q(e) ? t.effects.push(...e) : t.effects.push(e) : mv(e);
}
const we = /* @__PURE__ */ Symbol.for("v-fgt"), Li = /* @__PURE__ */ Symbol.for("v-txt"), Be = /* @__PURE__ */ Symbol.for("v-cmt"), Xr = /* @__PURE__ */ Symbol.for("v-stc"), ln = [];
let dt = null;
function Ns(e = !1) {
  ln.push(dt = e ? null : []);
}
function Dl() {
  ln.pop(), dt = ln[ln.length - 1] || null;
}
let rr = 1;
function ii(e, t = !1) {
  rr += e, e < 0 && dt && t && (dt.hasOnce = !0);
}
function jf(e) {
  return e.dynamicChildren = rr > 0 ? dt || jn : null, Dl(), rr > 0 && dt && dt.push(e), e;
}
function i1(e, t, n, o, r, i) {
  return jf(
    Xf(
      e,
      t,
      n,
      o,
      r,
      i,
      !0
    )
  );
}
function Bs(e, t, n, o, r) {
  return jf(
    Ye(
      e,
      t,
      n,
      o,
      r,
      !0
    )
  );
}
function Kn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function kn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Uf = ({ key: e }) => e ?? null, Wr = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Se(e) || /* @__PURE__ */ He(e) || le(e) ? { i: Xe, r: e, k: t, f: !!n } : e : null);
function Xf(e, t = null, n = null, o = 0, r = null, i = e === we ? 0 : 1, s = !1, l = !1) {
  const a = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Uf(t),
    ref: t && Wr(t),
    scopeId: af,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: i,
    patchFlag: o,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: Xe
  };
  return l ? (si(a, n), i & 128 && e.normalize(a)) : n && (a.shapeFlag |= Se(n) ? 8 : 16), rr > 0 && // avoid a block node from tracking itself
  !s && // has current parent block
  dt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (a.patchFlag > 0 || i & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  a.patchFlag !== 32 && dt.push(a), a;
}
const Ye = ab;
function ab(e, t = null, n = null, o = 0, r = null, i = !1) {
  if ((!e || e === Ef) && (e = Be), Kn(e)) {
    const l = cn(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && si(l, n), rr > 0 && !i && dt && (l.shapeFlag & 6 ? dt[dt.indexOf(e)] = l : dt.push(l)), l.patchFlag = -2, l;
  }
  if (bb(e) && (e = e.__vccOpts), t) {
    t = cb(t);
    let { class: l, style: a } = t;
    l && !Se(l) && (t.class = Gn(l)), me(a) && (/* @__PURE__ */ Oi(a) && !Q(a) && (a = Pe({}, a)), t.style = xi(a));
  }
  const s = Se(e) ? 1 : zf(e) ? 128 : Ii(e) ? 64 : me(e) ? 4 : le(e) ? 2 : 0;
  return Xf(
    e,
    t,
    n,
    o,
    r,
    s,
    i,
    !0
  );
}
function cb(e) {
  return e ? /* @__PURE__ */ Oi(e) ? Pe({}, e) : Ff(e) ? Pe({}, e[Kf] || e) : e : null;
}
function cn(e, t, n = !1, o = !1) {
  const { props: r, ref: i, patchFlag: s, children: l, transition: a } = e, c = t ? $l(r || {}, t) : r, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && Uf(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && i ? Q(i) ? i.concat(Wr(t)) : [i, Wr(t)] : Wr(t)
    ) : i,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: l,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== we ? s === -1 ? 16 : s | 16 : s,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: a,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && cn(e.ssContent),
    ssFallback: e.ssFallback && cn(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce,
    cacheIndex: e.cacheIndex
  };
  return a && o && sn(
    u,
    a.clone(u)
  ), u;
}
function ir(e = " ", t = 0) {
  return Ye(Li, null, e, t);
}
function s1(e, t) {
  const n = Ye(Xr, null, e);
  return n.staticCount = t, n;
}
function ub(e = "", t = !1) {
  return t ? (Ns(), Bs(Be, null, e)) : Ye(Be, null, e);
}
function Ht(e) {
  return e == null || typeof e == "boolean" ? Ye(Be) : Q(e) ? Ye(
    we,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : Kn(e) ? en(e) : Ye(Li, null, String(e));
}
function en(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : cn(e);
}
function si(e, t) {
  let n = 0;
  const { shapeFlag: o } = e;
  if (t == null)
    t = null;
  else if (Q(t))
    n = 16;
  else if (typeof t == "object")
    if (o & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), si(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !Ff(t) ? t._ctx = Xe : r === 3 && Xe && (Xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else if (le(t)) {
    if (o & 65) {
      si(e, { default: t });
      return;
    }
    t = { default: t, _ctx: Xe }, n = 32;
  } else
    t = String(t), o & 64 ? (n = 16, t = [ir(t)]) : n = 8;
  e.children = t, e.shapeFlag |= n;
}
function $l(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const o = e[n];
    for (const r in o)
      if (r === "class")
        t.class !== o.class && (t.class = Gn([t.class, o.class]));
      else if (r === "style")
        t.style = xi([t.style, o.style]);
      else if (vi(r)) {
        const i = t[r], s = o[r];
        s && i !== s && !(Q(i) && i.includes(s)) ? t[r] = i ? [].concat(i, s) : s : s == null && i == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !bi(r) && (t[r] = s);
      } else r !== "" && (t[r] = o[r]);
  }
  return t;
}
function Ft(e, t, n, o = null) {
  xt(e, t, 7, [
    n,
    o
  ]);
}
const fb = /* @__PURE__ */ Tf();
let Wf = 0;
function db() {
  return Wf;
}
function hb(e, t, n) {
  const o = e.type, r = (t ? t.appContext : e.appContext) || fb, i = {
    uid: Wf++,
    vnode: e,
    type: o,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new Nu(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: Mf(o, r),
    emitsOptions: Af(o, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: pe,
    // inheritAttrs
    inheritAttrs: o.inheritAttrs,
    // state
    ctx: pe,
    data: pe,
    props: pe,
    attrs: pe,
    slots: pe,
    refs: pe,
    setupState: pe,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return i.ctx = { _: i }, i.root = t ? t.root : i, i.emit = Xv.bind(null, i), e.ce && e.ce(i), i;
}
let qe = null;
const Qn = () => qe || Xe;
let li, sr;
{
  const e = Ei(), t = (n, o) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(o), (i) => {
      r.length > 1 ? r.forEach((s) => s(i)) : r[0](i);
    };
  };
  li = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => qe = n
  ), sr = t(
    "__VUE_SSR_SETTERS__",
    (n) => lr = n
  );
}
const mr = (e) => {
  const t = qe;
  return li(e), e.scope.on(), () => {
    e.scope.off(), li(t);
  };
}, Fa = () => {
  qe && qe.scope.off(), li(null);
};
function Vf(e) {
  return e.vnode.shapeFlag & 4;
}
let lr = !1;
function pb(e, t = !1, n = !1) {
  t && sr(t);
  const { props: o, children: r } = e.vnode, i = Vf(e);
  Yv(e, o, i, t), eb(e, r, n || t);
  const s = i ? gb(e, t) : void 0;
  return t && sr(!1), s;
}
function gb(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Lv);
  const { setup: o } = n;
  if (o) {
    Wt();
    const r = e.setupContext = o.length > 1 ? qf(e) : null, i = mr(e), s = gr(
      o,
      e,
      0,
      [
        e.props,
        r
      ]
    ), l = Ru(s);
    if (Vt(), i(), (l || e.sp) && !ao(e) && gf(e), l) {
      if (s.then(Fa, Fa), t)
        return s.then((a) => {
          sr(!0);
          try {
            La(e, a, t);
          } finally {
            sr(!1);
          }
        }).catch((a) => {
          Ti(a, e, 0, void 0, !0), e.ssrRender = (c, u) => u("<!---->");
        });
      e.asyncDep = s;
    } else
      La(e, s);
  } else
    Gf(e);
}
function La(e, t, n) {
  le(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : me(t) && (e.setupState = tf(t)), Gf(e);
}
function Gf(e, t, n) {
  const o = e.type;
  e.render || (e.render = o.render || zt);
  {
    const r = mr(e);
    Wt();
    try {
      Nv(e);
    } finally {
      Vt(), r();
    }
  }
}
const Kf = /* @__PURE__ */ Symbol(), mb = {
  get(e, t) {
    return Ke(e, "get", ""), t === Kf ? e : e[t];
  }
};
function qf(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, mb),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Mi(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(tf(Rs(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in Wo)
        return Wo[n](e);
    },
    has(t, n) {
      return n in t || n in Wo;
    }
  })) : e.proxy;
}
function vb(e, t = !0) {
  return le(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function bb(e) {
  return le(e) && "__vccOpts" in e;
}
const Z = (e, t) => /* @__PURE__ */ fv(e, t, lr);
function x(e, t, n) {
  try {
    ii(-1);
    const o = arguments.length;
    return o === 2 ? me(t) && !Q(t) ? Kn(t) ? Ye(e, null, [t]) : Ye(e, t) : Ye(e, null, t) : (o > 3 ? n = Array.prototype.slice.call(arguments, 2) : o === 3 && Kn(n) && (n = [n]), Ye(e, t, n));
  } finally {
    ii(1);
  }
}
const yb = "3.5.45";
/**
* @vue/runtime-dom v3.5.45
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let ks;
const Ma = typeof window < "u" && window.trustedTypes;
if (Ma)
  try {
    ks = /* @__PURE__ */ Ma.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const Yf = ks ? (e) => ks.createHTML(e) : (e) => e, Cb = "http://www.w3.org/2000/svg", _b = "http://www.w3.org/1998/Math/MathML", Qt = typeof document < "u" ? document : null, Na = Qt && /* @__PURE__ */ Qt.createElement("template"), Eb = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, o) => {
    const r = t === "svg" ? Qt.createElementNS(Cb, e) : t === "mathml" ? Qt.createElementNS(_b, e) : n ? Qt.createElement(e, { is: n }) : Qt.createElement(e);
    return e === "select" && o && o.multiple != null && r.setAttribute("multiple", o.multiple), r;
  },
  createText: (e) => Qt.createTextNode(e),
  createComment: (e) => Qt.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Qt.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, o, r, i) {
    const s = n ? n.previousSibling : t.lastChild;
    if (r && (r === i || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), n), !(r === i || !(r = r.nextSibling)); )
        ;
    else {
      Na.innerHTML = Yf(
        o === "svg" ? `<svg>${e}</svg>` : o === "mathml" ? `<math>${e}</math>` : e
      );
      const l = Na.content;
      if (o === "svg" || o === "mathml") {
        const a = l.firstChild;
        for (; a.firstChild; )
          l.appendChild(a.firstChild);
        l.removeChild(a);
      }
      t.insertBefore(l, n);
    }
    return [
      // first
      s ? s.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, mn = "transition", Po = "animation", po = /* @__PURE__ */ Symbol("_vtc"), Zf = {
  name: String,
  type: String,
  css: {
    type: Boolean,
    default: !0
  },
  duration: [String, Number, Object],
  enterFromClass: String,
  enterActiveClass: String,
  enterToClass: String,
  appearFromClass: String,
  appearActiveClass: String,
  appearToClass: String,
  leaveFromClass: String,
  leaveActiveClass: String,
  leaveToClass: String
}, Jf = /* @__PURE__ */ Pe(
  {},
  df,
  Zf
), xb = (e) => (e.displayName = "Transition", e.props = Jf, e), Pn = /* @__PURE__ */ xb(
  (e, { slots: t }) => x(Tv, Qf(e), t)
), Ln = (e, t = []) => {
  Q(e) ? e.forEach((n) => n(...t)) : e && e(...t);
}, Ba = (e) => e ? Q(e) ? e.some((t) => t.length > 1) : e.length > 1 : !1;
function Qf(e) {
  const t = {};
  for (const I in e)
    I in Zf || (t[I] = e[I]);
  if (e.css === !1)
    return t;
  const {
    name: n = "v",
    type: o,
    duration: r,
    enterFromClass: i = `${n}-enter-from`,
    enterActiveClass: s = `${n}-enter-active`,
    enterToClass: l = `${n}-enter-to`,
    appearFromClass: a = i,
    appearActiveClass: c = s,
    appearToClass: u = l,
    leaveFromClass: f = `${n}-leave-from`,
    leaveActiveClass: g = `${n}-leave-active`,
    leaveToClass: h = `${n}-leave-to`
  } = e, p = wb(r), d = p && p[0], b = p && p[1], {
    onBeforeEnter: y,
    onEnter: E,
    onEnterCancelled: A,
    onLeave: T,
    onLeaveCancelled: w,
    onBeforeAppear: P = y,
    onAppear: _ = E,
    onAppearCancelled: m = A
  } = t, O = (I, G, ie, ce) => {
    I._enterCancelled = ce, yn(I, G ? u : l), yn(I, G ? c : s), ie && ie();
  }, N = (I, G) => {
    I._isLeaving = !1, yn(I, f), yn(I, h), yn(I, g), G && G();
  }, z = (I) => (G, ie) => {
    const ce = I ? _ : E, se = () => O(G, I, ie);
    Ln(ce, [G, se]), ka(() => {
      yn(G, I ? a : i), Nt(G, I ? u : l), Ba(ce) || Ha(G, o, d, se);
    });
  };
  return Pe(t, {
    onBeforeEnter(I) {
      Ln(y, [I]), Nt(I, i), Nt(I, s);
    },
    onBeforeAppear(I) {
      Ln(P, [I]), Nt(I, a), Nt(I, c);
    },
    onEnter: z(!1),
    onAppear: z(!0),
    onLeave(I, G) {
      I._isLeaving = !0;
      const ie = () => N(I, G);
      Nt(I, f), I._enterCancelled ? (Nt(I, g), Hs(I)) : (Hs(I), Nt(I, g)), ka(() => {
        I._isLeaving && (yn(I, f), Nt(I, h), Ba(T) || Ha(I, o, b, ie));
      }), Ln(T, [I, ie]);
    },
    onEnterCancelled(I) {
      O(I, !1, void 0, !0), Ln(A, [I]);
    },
    onAppearCancelled(I) {
      O(I, !0, void 0, !0), Ln(m, [I]);
    },
    onLeaveCancelled(I) {
      N(I), Ln(w, [I]);
    }
  });
}
function wb(e) {
  if (e == null)
    return null;
  if (me(e))
    return [hs(e.enter), hs(e.leave)];
  {
    const t = hs(e);
    return [t, t];
  }
}
function hs(e) {
  return Pm(e);
}
function Nt(e, t) {
  t.split(/\s+/).forEach((n) => n && e.classList.add(n)), (e[po] || (e[po] = /* @__PURE__ */ new Set())).add(t);
}
function yn(e, t) {
  t.split(/\s+/).forEach((o) => o && e.classList.remove(o));
  const n = e[po];
  n && (n.delete(t), n.size || (e[po] = void 0));
}
function ka(e) {
  requestAnimationFrame(() => {
    requestAnimationFrame(e);
  });
}
let Sb = 0;
function Ha(e, t, n, o) {
  const r = e._endId = ++Sb, i = () => {
    r === e._endId && o();
  };
  if (n != null)
    return setTimeout(i, n);
  const { type: s, timeout: l, propCount: a } = ed(e, t);
  if (!s)
    return o();
  const c = s + "end";
  let u = 0;
  const f = () => {
    e.removeEventListener(c, g), i();
  }, g = (h) => {
    h.target === e && ++u >= a && f();
  };
  setTimeout(() => {
    u < a && f();
  }, l + 1), e.addEventListener(c, g);
}
function ed(e, t) {
  const n = window.getComputedStyle(e), o = (p) => (n[p] || "").split(", "), r = o(`${mn}Delay`), i = o(`${mn}Duration`), s = za(r, i), l = o(`${Po}Delay`), a = o(`${Po}Duration`), c = za(l, a);
  let u = null, f = 0, g = 0;
  t === mn ? s > 0 && (u = mn, f = s, g = i.length) : t === Po ? c > 0 && (u = Po, f = c, g = a.length) : (f = Math.max(s, c), u = f > 0 ? s > c ? mn : Po : null, g = u ? u === mn ? i.length : a.length : 0);
  const h = u === mn && /\b(?:transform|all)(?:,|$)/.test(
    o(`${mn}Property`).toString()
  );
  return {
    type: u,
    timeout: f,
    propCount: g,
    hasTransform: h
  };
}
function za(e, t) {
  for (; e.length < t.length; )
    e = e.concat(e);
  return Math.max(...t.map((n, o) => ja(n) + ja(e[o])));
}
function ja(e) {
  return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Hs(e) {
  return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Ob(e, t, n) {
  const o = e[po];
  o && (t = (t ? [t, ...o] : [...o]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const ai = /* @__PURE__ */ Symbol("_vod"), Fl = /* @__PURE__ */ Symbol("_vsh"), zs = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(e, { value: t }, { transition: n }) {
    e[ai] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ao(e, t);
  },
  mounted(e, { value: t }, { transition: n }) {
    n && t && n.enter(e);
  },
  updated(e, { value: t, oldValue: n }, { transition: o }) {
    !t != !n && (o ? t ? (o.beforeEnter(e), Ao(e, !0), o.enter(e)) : o.leave(e, () => {
      Ao(e, !1);
    }) : Ao(e, t));
  },
  beforeUnmount(e, { value: t }) {
    Ao(e, t);
  }
};
function Ao(e, t) {
  e.style.display = t ? e[ai] : "none", e[Fl] = !t;
}
const Tb = /* @__PURE__ */ Symbol(""), Pb = /(?:^|;)\s*display\s*:/;
function Ab(e, t, n) {
  const o = e.style, r = Se(n);
  let i = !1;
  if (n && !r) {
    if (t)
      if (Se(t))
        for (const s of t.split(";")) {
          const l = s.slice(0, s.indexOf(":")).trim();
          n[l] == null && No(o, l, "");
        }
      else
        for (const s in t)
          n[s] == null && No(o, s, "");
    for (const s in n) {
      s === "display" && (i = !0);
      const l = n[s];
      l != null ? Ib(
        e,
        s,
        !Se(t) && t ? t[s] : void 0,
        l
      ) || No(o, s, l) : No(o, s, "");
    }
  } else if (r) {
    if (t !== n) {
      const s = o[Tb];
      s && (n += ";" + s), o.cssText = n, i = Pb.test(n);
    }
  } else t && e.removeAttribute("style");
  ai in e && ((!r || t !== n) && (e[ai] = i ? o.display : ""), e[Fl] && (o.display = "none"));
}
const Ar = /\s*!important$/;
function No(e, t, n) {
  if (Q(n))
    n.forEach((o) => No(e, t, o));
  else if (n == null && (n = ""), t.startsWith("--"))
    Ar.test(n) ? e.setProperty(t, n.replace(Ar, ""), "important") : e.setProperty(t, n);
  else {
    const o = Rb(e, t);
    Ar.test(n) ? e.setProperty(
      fn(o),
      n.replace(Ar, ""),
      "important"
    ) : e[o] = n;
  }
}
const Ua = ["Webkit", "Moz", "ms"], ps = {};
function Rb(e, t) {
  const n = ps[t];
  if (n)
    return n;
  let o = Ze(t);
  if (o !== "filter" && o in e)
    return ps[t] = o;
  o = _i(o);
  for (let r = 0; r < Ua.length; r++) {
    const i = Ua[r] + o;
    if (i in e)
      return ps[t] = i;
  }
  return t;
}
function Ib(e, t, n, o) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Se(o) && n === o;
}
const Xa = "http://www.w3.org/1999/xlink";
function Wa(e, t, n, o, r, i = Fm(t)) {
  o && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Xa, t.slice(6, t.length)) : e.setAttributeNS(Xa, t, n) : n == null || i && !Fu(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    i ? "" : gt(n) ? String(n) : n
  );
}
function Va(e, t, n, o, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Yf(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && // custom elements may use _value internally
  !i.includes("-")) {
    const l = i === "OPTION" ? e.getAttribute("value") || "" : e.value, a = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (l !== a || !("_value" in e)) && (e.value = a), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let s = !1;
  if (n === "" || n == null) {
    const l = typeof e[t];
    l === "boolean" ? n = Fu(n) : n == null && l === "string" ? (n = "", s = !0) : l === "number" && (n = 0, s = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  s && e.removeAttribute(r || t);
}
function on(e, t, n, o) {
  e.addEventListener(t, n, o);
}
function Db(e, t, n, o) {
  e.removeEventListener(t, n, o);
}
const Ga = /* @__PURE__ */ Symbol("_vei");
function $b(e, t, n, o, r = null) {
  const i = e[Ga] || (e[Ga] = {}), s = i[t];
  if (o && s)
    s.value = o;
  else {
    const [l, a] = Mb(t);
    if (o) {
      const c = i[t] = kb(
        o,
        r
      );
      on(e, l, c, a);
    } else s && (Db(e, l, s, a), i[t] = void 0);
  }
}
const Fb = /(Once|Passive|Capture)$/, Lb = /^on:?(?:Once|Passive|Capture)$/;
function Mb(e) {
  let t, n;
  for (; (n = e.match(Fb)) && !Lb.test(e); )
    t || (t = {}), e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
  return [e[2] === ":" ? e.slice(3) : fn(e.slice(2)), t];
}
let gs = 0;
const Nb = /* @__PURE__ */ Promise.resolve(), Bb = () => gs || (Nb.then(() => gs = 0), gs = Date.now());
function kb(e, t) {
  const n = (o) => {
    if (!o._vts)
      o._vts = Date.now();
    else if (o._vts <= n.attached)
      return;
    const r = n.value;
    if (Q(r)) {
      const i = o.stopImmediatePropagation;
      o.stopImmediatePropagation = () => {
        i.call(o), o._stopped = !0;
      };
      const s = r.slice(), l = [o];
      for (let a = 0; a < s.length && !o._stopped; a++) {
        const c = s[a];
        c && xt(
          c,
          t,
          5,
          l
        );
      }
    } else
      xt(
        r,
        t,
        5,
        [o]
      );
  };
  return n.value = e, n.attached = Bb(), n;
}
const Ka = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Hb = (e, t, n, o, r, i) => {
  const s = r === "svg";
  t === "class" ? Ob(e, o, s) : t === "style" ? Ab(e, n, o) : vi(t) ? bi(t) || $b(e, t, n, o, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : zb(e, t, o, s)) ? (Va(e, t, o), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Wa(e, t, o, s, i, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (jb(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Se(o))) ? Va(e, Ze(t), o, i, t) : (t === "true-value" ? e._trueValue = o : t === "false-value" && (e._falseValue = o), Wa(e, t, o, s));
};
function zb(e, t, n, o) {
  if (o)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ka(t) && le(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Ka(t) && Se(n) ? !1 : t in e;
}
function jb(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const o = Ze(t);
  return Array.isArray(n) ? n.some((r) => Ze(r) === o) : Object.keys(n).some((r) => Ze(r) === o);
}
const td = /* @__PURE__ */ new WeakMap(), nd = /* @__PURE__ */ new WeakMap(), ci = /* @__PURE__ */ Symbol("_moveCb"), qa = /* @__PURE__ */ Symbol("_enterCb"), js = /* @__PURE__ */ new WeakMap(), Ub = (e) => (delete e.props.mode, e), Xb = /* @__PURE__ */ Ub({
  name: "TransitionGroup",
  props: /* @__PURE__ */ Pe({}, Jf, {
    tag: String,
    moveClass: String
  }),
  setup(e, { slots: t }) {
    const n = Qn(), o = ff();
    let r, i, s, l;
    const a = () => (l === void 0 && (l = r.length > 0 && Jb(
      r[0].el,
      n.vnode.el,
      Ya(e)
    )), l);
    return yf(() => {
      if (js.delete(n), !a()) {
        r = [], s = void 0;
        return;
      }
      const c = Ya(e);
      r.forEach(Vb);
      const u = s && Zb(s, n.vnode.el);
      s = void 0, r.forEach((g) => Gb(g, u));
      const f = r.filter(Kb);
      Hs(n.vnode.el), f.forEach((g) => {
        const h = g.el, p = h.style;
        Nt(h, c), p.transform = p.webkitTransform = p.transitionDuration = "";
        const d = h[ci] = (b) => {
          b && b.target !== h || (!b || b.propertyName.endsWith("transform")) && (h.removeEventListener("transitionend", d), h[ci] = null, yn(h, c));
        };
        h.addEventListener("transitionend", d);
      }), r = [];
    }), () => {
      const c = /* @__PURE__ */ fe(e), u = Qf(c);
      let f = c.tag || we;
      if (r = [], l = void 0, i)
        for (let g = 0; g < i.length; g++) {
          const h = i[g];
          h.el && h.el instanceof Element && // Hidden v-show nodes have no previous layout box to animate from.
          !h.el[Fl] && (r.push(h), sn(
            h,
            tr(
              h,
              u,
              o,
              n
            )
          ), td.set(h, Ni(h.el)));
        }
      i = t.default ? Pl(t.default()) : [];
      for (let g = 0; g < i.length; g++) {
        const h = i[g];
        h.key != null && sn(
          h,
          tr(h, u, o, n)
        );
      }
      return r.length && (s = qb(n), js.set(n, a)), Ye(f, null, i);
    };
  }
}), Wb = Xb;
function Vb(e) {
  const t = e.el;
  t[ci] && t[ci](), t[qa] && t[qa]();
}
function Ya(e) {
  return e.moveClass || `${e.name || "v"}-move`;
}
function Gb(e, t) {
  nd.set(e, Ni(e.el, t));
}
function Kb(e) {
  const t = td.get(e), n = nd.get(e), o = t.left - n.left, r = t.top - n.top;
  if (o || r) {
    const i = e.el, s = i.style, l = i.getBoundingClientRect();
    let a = 1, c = 1;
    return i.offsetWidth && (a = l.width / i.offsetWidth), i.offsetHeight && (c = l.height / i.offsetHeight), (!Number.isFinite(a) || a === 0) && (a = 1), (!Number.isFinite(c) || c === 0) && (c = 1), Math.abs(a - 1) < 0.01 && (a = 1), Math.abs(c - 1) < 0.01 && (c = 1), s.transform = s.webkitTransform = `translate(${o / a}px,${r / c}px)`, s.transitionDuration = "0s", e;
  }
}
function Ni(e, t) {
  const n = e.getBoundingClientRect();
  return {
    left: n.left - (t ? t.left : 0),
    top: n.top - (t ? t.top : 0)
  };
}
function qb(e) {
  let t;
  for (let n = e.parent; n; n = n.parent) {
    const o = js.get(n);
    if (o) {
      const r = Yb(n.vnode.el, e.vnode.el);
      r && (t || (t = [])).push(
        Pe(Ni(r), { item: r, willMove: o })
      );
    }
  }
  return t;
}
function Yb(e, t) {
  const n = e.nodeType === 1 ? e : e.parentNode;
  for (; t && t.parentNode !== n; )
    t = t.parentNode;
  if (t && t.nodeType === 1)
    return t;
}
function Zb(e, t) {
  const n = e.find((o) => o.willMove() && o.item.contains(t));
  return n && Ni(n.item, n);
}
function Jb(e, t, n) {
  const o = e.cloneNode(), r = e[po];
  r && r.forEach((l) => {
    l.split(/\s+/).forEach((a) => a && o.classList.remove(a));
  }), n.split(/\s+/).forEach((l) => l && o.classList.add(l)), o.style.display = "none";
  const i = t.nodeType === 1 ? t : t.parentNode;
  i.appendChild(o);
  const { hasTransform: s } = ed(o);
  return i.removeChild(o), s;
}
const An = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return Q(t) ? (n) => Ur(t, n) : t;
};
function Qb(e) {
  e.target.composing = !0;
}
function Za(e) {
  const t = e.target;
  t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
const ht = /* @__PURE__ */ Symbol("_assign"), Rr = /* @__PURE__ */ Symbol("_initialValue");
function ms(e, t, n) {
  return t && (e = e.trim()), n && (e = pr(e)), e;
}
const l1 = {
  created(e, { modifiers: { lazy: t, trim: n, number: o } }, r) {
    e.parentNode && (e.type === "text" ? e[Rr] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Rr] = e.defaultValue.replace(/\r\n?/g, `
`))), e[ht] = An(r);
    const i = o || r.props && r.props.type === "number";
    on(e, t ? "change" : "input", (s) => {
      s.target.composing || e[ht](ms(e.value, n, i));
    }), (n || i) && on(e, "change", () => {
      e.value = ms(e.value, n, i);
    }), t || (on(e, "compositionstart", Qb), on(e, "compositionend", Za), on(e, "change", Za));
  },
  // set value on mounted so it's after min/max for type="range"
  mounted(e, { value: t, modifiers: { trim: n, number: o } }) {
    const r = t ?? "", i = e[Rr];
    delete e[Rr], i !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== i ? e[ht](ms(e.value, n, o)) : e.value = r;
  },
  beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: o, trim: r, number: i } }, s) {
    if (e[ht] = An(s), e.composing) return;
    const l = (i || e.type === "number") && !/^0\d/.test(e.value) ? pr(e.value) : e.value, a = t ?? "";
    if (l === a)
      return;
    const c = e.getRootNode();
    (c instanceof Document || c instanceof ShadowRoot) && c.activeElement === e && e.type !== "range" && (o && t === n || r && e.value.trim() === a) || (e.value = a);
  }
}, a1 = {
  // #4096 array checkboxes need to be deep traversed
  deep: !0,
  created(e, t, n) {
    e[ht] = An(n), on(e, "change", () => {
      const o = e._modelValue, r = go(e), i = e.checked, s = e[ht];
      if (Q(o)) {
        const l = El(o, r), a = l !== -1;
        if (i && !a)
          s(o.concat(r));
        else if (!i && a) {
          const c = [...o];
          c.splice(l, 1), s(c);
        }
      } else if (an(o)) {
        const l = new Set(o);
        i ? l.add(r) : l.delete(r), s(l);
      } else
        s(od(e, i));
    });
  },
  // set initial checked on mount to wait for true-value/false-value
  mounted: Ja,
  beforeUpdate(e, t, n) {
    e[ht] = An(n), Ja(e, t, n);
  }
};
function Ja(e, { value: t, oldValue: n }, o) {
  e._modelValue = t;
  let r;
  if (Q(t))
    r = El(t, o.props.value) > -1;
  else if (an(t))
    r = t.has(o.props.value);
  else {
    if (t === n) return;
    r = Rt(t, od(e, !0));
  }
  e.checked !== r && (e.checked = r);
}
const c1 = {
  created(e, { value: t }, n) {
    e.checked = Rt(t, n.props.value), e[ht] = An(n), on(e, "change", () => {
      e[ht](go(e));
    });
  },
  beforeUpdate(e, { value: t, oldValue: n }, o) {
    e[ht] = An(o), t !== n && (e.checked = Rt(t, o.props.value));
  }
}, u1 = {
  // <select multiple> value need to be deep traversed
  deep: !0,
  created(e, { value: t, modifiers: { number: n } }, o) {
    e._modelValue = t, on(e, "change", () => {
      const r = Array.prototype.filter.call(e.options, (a) => a.selected).map(
        (a) => n ? pr(go(a)) : go(a)
      ), i = e.multiple, s = i ? an(e._modelValue) ? new Set(r) : r : r[0], l = e._pendingValue = [
        i,
        i ? Q(s) ? r.slice() : r : s
      ];
      try {
        e[ht](s);
      } finally {
        Ct(() => {
          e._pendingValue === l && (e._pendingValue = void 0);
        });
      }
    }), e[ht] = An(o);
  },
  // set value in mounted & updated because <select> relies on its children
  // <option>s.
  mounted(e, { value: t, modifiers: { number: n } }) {
    Qa(e, t, n);
  },
  beforeUpdate(e, { value: t }, n) {
    e._modelValue = t, e[ht] = An(n);
  },
  updated(e, { value: t, modifiers: { number: n } }) {
    const o = e._pendingValue;
    e._pendingValue = void 0, (!o || o[0] !== e.multiple || !e0(t, o[1], o[0])) && Qa(e, t, n);
  }
};
function e0(e, t, n) {
  if (!n || Q(e)) return Rt(e, t);
  if (an(e)) {
    if (e.size !== t.length) return !1;
    for (const o of t)
      if (!e.has(o)) return !1;
    return !0;
  }
  return !1;
}
function Qa(e, t, n = !1) {
  const o = e.multiple, r = Q(t);
  if (!(o && !r && !an(t))) {
    for (let i = 0, s = e.options.length; i < s; i++) {
      const l = e.options[i], a = go(l);
      if (o)
        if (r) {
          const c = typeof a;
          c === "string" || c === "number" ? l.selected = t.some((u) => String(u) === String(a)) : l.selected = El(t, a) > -1;
        } else
          l.selected = t.has(a) || n && typeof a == "string" && t.has(pr(a));
      else if (Rt(go(l), t)) {
        e.selectedIndex !== i && (e.selectedIndex = i);
        return;
      }
    }
    !o && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function go(e) {
  return "_value" in e ? e._value : e.value;
}
function od(e, t) {
  const n = t ? "_trueValue" : "_falseValue";
  return n in e ? e[n] : t;
}
const t0 = ["ctrl", "shift", "alt", "meta"], n0 = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => t0.some((n) => e[`${n}Key`] && !t.includes(n))
}, f1 = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), o = t.join(".");
  return n[o] || (n[o] = ((r, ...i) => {
    for (let s = 0; s < t.length; s++) {
      const l = n0[t[s]];
      if (l && l(r, t)) return;
    }
    return e(r, ...i);
  }));
}, o0 = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, d1 = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), o = t.join(".");
  return n[o] || (n[o] = ((r) => {
    if (!("key" in r))
      return;
    const i = fn(r.key);
    if (t.some(
      (s) => s === i || o0[s] === i
    ))
      return e(r);
  }));
}, r0 = /* @__PURE__ */ Pe({ patchProp: Hb }, Eb);
let ec;
function i0() {
  return ec || (ec = nb(r0));
}
const s0 = ((...e) => {
  const t = i0().createApp(...e), { mount: n } = t;
  return t.mount = (o) => {
    const r = a0(o);
    if (!r) return;
    const i = t._component;
    !le(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const s = n(r, !1, l0(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), s;
  }, t;
});
function l0(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function a0(e) {
  return Se(e) ? document.querySelector(e) : e;
}
function Vr(e) {
  return e.composedPath()[0];
}
const c0 = {
  mousemoveoutside: /* @__PURE__ */ new WeakMap(),
  clickoutside: /* @__PURE__ */ new WeakMap()
};
function u0(e, t, n) {
  if (e === "mousemoveoutside") {
    const o = (r) => {
      t.contains(Vr(r)) || n(r);
    };
    return {
      mousemove: o,
      touchstart: o
    };
  } else if (e === "clickoutside") {
    let o = !1;
    const r = (s) => {
      o = !t.contains(Vr(s));
    }, i = (s) => {
      o && (t.contains(Vr(s)) || n(s));
    };
    return {
      mousedown: r,
      mouseup: i,
      touchstart: r,
      touchend: i
    };
  }
  return console.error(
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
    `[evtd/create-trap-handler]: name \`${e}\` is invalid. This could be a bug of evtd.`
  ), {};
}
function rd(e, t, n) {
  const o = c0[e];
  let r = o.get(t);
  r === void 0 && o.set(t, r = /* @__PURE__ */ new WeakMap());
  let i = r.get(n);
  return i === void 0 && r.set(n, i = u0(e, t, n)), i;
}
function f0(e, t, n, o) {
  if (e === "mousemoveoutside" || e === "clickoutside") {
    const r = rd(e, t, n);
    return Object.keys(r).forEach((i) => {
      nt(i, document, r[i], o);
    }), !0;
  }
  return !1;
}
function d0(e, t, n, o) {
  if (e === "mousemoveoutside" || e === "clickoutside") {
    const r = rd(e, t, n);
    return Object.keys(r).forEach((i) => {
      je(i, document, r[i], o);
    }), !0;
  }
  return !1;
}
function h0() {
  if (typeof window > "u")
    return {
      on: () => {
      },
      off: () => {
      }
    };
  const e = /* @__PURE__ */ new WeakMap(), t = /* @__PURE__ */ new WeakMap();
  function n() {
    e.set(this, !0);
  }
  function o() {
    e.set(this, !0), t.set(this, !0);
  }
  function r(_, m, O) {
    const N = _[m];
    return _[m] = function() {
      return O.apply(_, arguments), N.apply(_, arguments);
    }, _;
  }
  function i(_, m) {
    _[m] = Event.prototype[m];
  }
  const s = /* @__PURE__ */ new WeakMap(), l = Object.getOwnPropertyDescriptor(Event.prototype, "currentTarget");
  function a() {
    var _;
    return (_ = s.get(this)) !== null && _ !== void 0 ? _ : null;
  }
  function c(_, m) {
    l !== void 0 && Object.defineProperty(_, "currentTarget", {
      configurable: !0,
      enumerable: !0,
      get: m ?? l.get
    });
  }
  const u = {
    bubble: {},
    capture: {}
  }, f = {};
  function g() {
    const _ = function(m) {
      const { type: O, eventPhase: N, bubbles: z } = m, I = Vr(m);
      if (N === 2)
        return;
      const G = N === 1 ? "capture" : "bubble";
      let ie = I;
      const ce = [];
      for (; ie === null && (ie = window), ce.push(ie), ie !== window; )
        ie = ie.parentNode || null;
      const se = u.capture[O], te = u.bubble[O];
      if (r(m, "stopPropagation", n), r(m, "stopImmediatePropagation", o), c(m, a), G === "capture") {
        if (se === void 0)
          return;
        for (let W = ce.length - 1; W >= 0 && !e.has(m); --W) {
          const Ee = ce[W], Ae = se.get(Ee);
          if (Ae !== void 0) {
            s.set(m, Ee);
            for (const ve of Ae) {
              if (t.has(m))
                break;
              ve(m);
            }
          }
          if (W === 0 && !z && te !== void 0) {
            const ve = te.get(Ee);
            if (ve !== void 0)
              for (const Re of ve) {
                if (t.has(m))
                  break;
                Re(m);
              }
          }
        }
      } else if (G === "bubble") {
        if (te === void 0)
          return;
        for (let W = 0; W < ce.length && !e.has(m); ++W) {
          const Ee = ce[W], Ae = te.get(Ee);
          if (Ae !== void 0) {
            s.set(m, Ee);
            for (const ve of Ae) {
              if (t.has(m))
                break;
              ve(m);
            }
          }
        }
      }
      i(m, "stopPropagation"), i(m, "stopImmediatePropagation"), c(m);
    };
    return _.displayName = "evtdUnifiedHandler", _;
  }
  function h() {
    const _ = function(m) {
      const { type: O, eventPhase: N } = m;
      if (N !== 2)
        return;
      const z = f[O];
      z !== void 0 && z.forEach((I) => I(m));
    };
    return _.displayName = "evtdUnifiedWindowEventHandler", _;
  }
  const p = g(), d = h();
  function b(_, m) {
    const O = u[_];
    return O[m] === void 0 && (O[m] = /* @__PURE__ */ new Map(), window.addEventListener(m, p, _ === "capture")), O[m];
  }
  function y(_) {
    return f[_] === void 0 && (f[_] = /* @__PURE__ */ new Set(), window.addEventListener(_, d)), f[_];
  }
  function E(_, m) {
    let O = _.get(m);
    return O === void 0 && _.set(m, O = /* @__PURE__ */ new Set()), O;
  }
  function A(_, m, O, N) {
    const z = u[m][O];
    if (z !== void 0) {
      const I = z.get(_);
      if (I !== void 0 && I.has(N))
        return !0;
    }
    return !1;
  }
  function T(_, m) {
    const O = f[_];
    return !!(O !== void 0 && O.has(m));
  }
  function w(_, m, O, N) {
    let z;
    if (typeof N == "object" && N.once === !0 ? z = (se) => {
      P(_, m, z, N), O(se);
    } : z = O, f0(_, m, z, N))
      return;
    const G = N === !0 || typeof N == "object" && N.capture === !0 ? "capture" : "bubble", ie = b(G, _), ce = E(ie, m);
    if (ce.has(z) || ce.add(z), m === window) {
      const se = y(_);
      se.has(z) || se.add(z);
    }
  }
  function P(_, m, O, N) {
    if (d0(_, m, O, N))
      return;
    const I = N === !0 || typeof N == "object" && N.capture === !0, G = I ? "capture" : "bubble", ie = b(G, _), ce = E(ie, m);
    if (m === window && !A(m, I ? "bubble" : "capture", _, O) && T(_, O)) {
      const te = f[_];
      te.delete(O), te.size === 0 && (window.removeEventListener(_, d), f[_] = void 0);
    }
    ce.has(O) && ce.delete(O), ce.size === 0 && ie.delete(m), ie.size === 0 && (window.removeEventListener(_, p, G === "capture"), u[G][_] = void 0);
  }
  return {
    on: w,
    off: P
  };
}
const { on: nt, off: je } = h0();
function p0(e) {
  const t = /* @__PURE__ */ ee(!!e.value);
  if (t.value)
    return /* @__PURE__ */ Gt(t);
  const n = Ut(e, (o) => {
    o && (t.value = !0, n());
  });
  return /* @__PURE__ */ Gt(t);
}
function Us(e) {
  const t = Z(e), n = /* @__PURE__ */ ee(t.value);
  return Ut(t, (o) => {
    n.value = o;
  }), typeof e == "function" ? n : {
    __v_isRef: !0,
    get value() {
      return n.value;
    },
    set value(o) {
      e.set(o);
    }
  };
}
function id() {
  return Qn() !== null;
}
const sd = typeof window < "u", Bo = /* @__PURE__ */ ee(null);
function tc(e) {
  if (e.clientX > 0 || e.clientY > 0)
    Bo.value = {
      x: e.clientX,
      y: e.clientY
    };
  else {
    const { target: t } = e;
    if (t instanceof Element) {
      const { left: n, top: o, width: r, height: i } = t.getBoundingClientRect();
      n > 0 || o > 0 ? Bo.value = {
        x: n + r / 2,
        y: o + i / 2
      } : Bo.value = { x: 0, y: 0 };
    } else
      Bo.value = null;
  }
}
let Ir = 0, nc = !0;
function Ll() {
  if (!sd)
    return /* @__PURE__ */ Gt(/* @__PURE__ */ ee(null));
  Ir === 0 && nt("click", document, tc, !0);
  const e = () => {
    Ir += 1;
  };
  return nc && (nc = id()) ? (Jn(e), It(() => {
    Ir -= 1, Ir === 0 && je("click", document, tc, !0);
  })) : e(), /* @__PURE__ */ Gt(Bo);
}
const g0 = /* @__PURE__ */ ee(void 0);
let Dr = 0;
function oc() {
  g0.value = Date.now();
}
let rc = !0;
function Ml(e) {
  if (!sd)
    return /* @__PURE__ */ Gt(/* @__PURE__ */ ee(!1));
  const t = /* @__PURE__ */ ee(!1);
  let n = null;
  function o() {
    n !== null && window.clearTimeout(n);
  }
  function r() {
    o(), t.value = !0, n = window.setTimeout(() => {
      t.value = !1;
    }, e);
  }
  Dr === 0 && nt("click", window, oc, !0);
  const i = () => {
    Dr += 1, nt("click", window, r, !0);
  };
  return rc && (rc = id()) ? (Jn(i), It(() => {
    Dr -= 1, Dr === 0 && je("click", window, oc, !0), je("click", window, r, !0), o();
  })) : i(), /* @__PURE__ */ Gt(t);
}
function Nl() {
  const e = /* @__PURE__ */ ee(!1);
  return hn(() => {
    e.value = !0;
  }), /* @__PURE__ */ Gt(e);
}
const m0 = (typeof window > "u" ? !1 : /iPad|iPhone|iPod/.test(navigator.platform) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) && // eslint-disable-next-line @typescript-eslint/strict-boolean-expressions
!window.MSStream;
function v0() {
  return m0;
}
function h1(e) {
  return e;
}
const b0 = "n-drawer-body", y0 = "n-modal-body", C0 = "n-modal-provider", ld = "n-modal", _0 = "n-popover-body", bo = typeof document < "u" && typeof window < "u", Bl = /* @__PURE__ */ ee(!1);
function ic() {
  Bl.value = !0;
}
function sc() {
  Bl.value = !1;
}
let Ro = 0;
function E0() {
  return bo && (Jn(() => {
    Ro || (window.addEventListener("compositionstart", ic), window.addEventListener("compositionend", sc)), Ro++;
  }), It(() => {
    Ro <= 1 ? (window.removeEventListener("compositionstart", ic), window.removeEventListener("compositionend", sc), Ro = 0) : Ro--;
  })), Bl;
}
let oo = 0, lc = "", ac = "", cc = "", uc = "";
const fc = /* @__PURE__ */ ee("0px");
function x0(e) {
  if (typeof document > "u") return;
  const t = document.documentElement;
  let n, o = !1;
  const r = () => {
    t.style.marginRight = lc, t.style.overflow = ac, t.style.overflowX = cc, t.style.overflowY = uc, fc.value = "0px";
  };
  hn(() => {
    n = Ut(e, (i) => {
      if (i) {
        if (!oo) {
          const s = window.innerWidth - t.offsetWidth;
          s > 0 && (lc = t.style.marginRight, t.style.marginRight = `${s}px`, fc.value = `${s}px`), ac = t.style.overflow, cc = t.style.overflowX, uc = t.style.overflowY, t.style.overflow = "hidden", t.style.overflowX = "hidden", t.style.overflowY = "hidden";
        }
        o = !0, oo++;
      } else
        oo--, oo || r(), o = !1;
    }, {
      immediate: !0
    });
  }), It(() => {
    n == null || n(), o && (oo--, oo || r(), o = !1);
  });
}
function w0(e) {
  const t = {
    isDeactivated: !1
  };
  let n = !1;
  return mf(() => {
    if (t.isDeactivated = !1, !n) {
      n = !0;
      return;
    }
    e();
  }), vf(() => {
    t.isDeactivated = !0, n || (n = !0);
  }), t;
}
function dc(e, t, n = "default") {
  const o = t[n];
  if (o === void 0)
    throw new Error(`[vueuc/${e}]: slot[${n}] is empty.`);
  return o();
}
function Xs(e, t = !0, n = []) {
  return e.forEach((o) => {
    if (o !== null) {
      if (typeof o != "object") {
        (typeof o == "string" || typeof o == "number") && n.push(ir(String(o)));
        return;
      }
      if (Array.isArray(o)) {
        Xs(o, t, n);
        return;
      }
      if (o.type === we) {
        if (o.children === null)
          return;
        Array.isArray(o.children) && Xs(o.children, t, n);
      } else (o.type !== Be || !t) && n.push(o);
    }
  }), n;
}
function p1(e, t, n = "default") {
  const o = t[n];
  if (o === void 0)
    throw new Error(`[vueuc/${e}]: slot[${n}] is empty.`);
  const r = Xs(o());
  if (r.length === 1)
    return r[0];
  throw new Error(`[vueuc/${e}]: slot[${n}] should have exactly one child.`);
}
const ro = "@@coContext", S0 = {
  mounted(e, { value: t, modifiers: n }) {
    e[ro] = {
      handler: void 0
    }, typeof t == "function" && (e[ro].handler = t, nt("clickoutside", e, t, {
      capture: n.capture
    }));
  },
  updated(e, { value: t, modifiers: n }) {
    const o = e[ro];
    typeof t == "function" ? o.handler ? o.handler !== t && (je("clickoutside", e, o.handler, {
      capture: n.capture
    }), o.handler = t, nt("clickoutside", e, t, {
      capture: n.capture
    })) : (e[ro].handler = t, nt("clickoutside", e, t, {
      capture: n.capture
    })) : o.handler && (je("clickoutside", e, o.handler, {
      capture: n.capture
    }), o.handler = void 0);
  },
  unmounted(e, { modifiers: t }) {
    const { handler: n } = e[ro];
    n && je("clickoutside", e, n, {
      capture: t.capture
    }), e[ro].handler = void 0;
  }
};
function O0(e, t) {
  console.error(`[vdirs/${e}]: ${t}`);
}
class T0 {
  constructor() {
    this.elementZIndex = /* @__PURE__ */ new Map(), this.nextZIndex = 2e3;
  }
  get elementCount() {
    return this.elementZIndex.size;
  }
  ensureZIndex(t, n) {
    const { elementZIndex: o } = this;
    if (n !== void 0) {
      t.style.zIndex = `${n}`, o.delete(t);
      return;
    }
    const { nextZIndex: r } = this;
    o.has(t) && o.get(t) + 1 === this.nextZIndex || (t.style.zIndex = `${r}`, o.set(t, r), this.nextZIndex = r + 1, this.squashState());
  }
  unregister(t, n) {
    const { elementZIndex: o } = this;
    o.has(t) ? o.delete(t) : n === void 0 && O0("z-index-manager/unregister-element", "Element not found when unregistering."), this.squashState();
  }
  squashState() {
    const { elementCount: t } = this;
    t || (this.nextZIndex = 2e3), this.nextZIndex - t > 2500 && this.rearrange();
  }
  rearrange() {
    const t = Array.from(this.elementZIndex.entries());
    t.sort((n, o) => n[1] - o[1]), this.nextZIndex = 2e3, t.forEach((n) => {
      const o = n[0], r = this.nextZIndex++;
      `${r}` !== o.style.zIndex && (o.style.zIndex = `${r}`);
    });
  }
}
const vs = new T0(), io = "@@ziContext", P0 = {
  mounted(e, t) {
    const { value: n = {} } = t, { zIndex: o, enabled: r } = n;
    e[io] = {
      enabled: !!r,
      initialized: !1
    }, r && (vs.ensureZIndex(e, o), e[io].initialized = !0);
  },
  updated(e, t) {
    const { value: n = {} } = t, { zIndex: o, enabled: r } = n, i = e[io].enabled;
    r && !i && (vs.ensureZIndex(e, o), e[io].initialized = !0), e[io].enabled = !!r;
  },
  unmounted(e, t) {
    if (!e[io].initialized)
      return;
    const { value: n = {} } = t, { zIndex: o } = n;
    vs.unregister(e, o);
  }
}, A0 = "@css-render/vue3-ssr";
function R0(e, t) {
  return `<style cssr-id="${e}">
${t}
</style>`;
}
function I0(e, t, n) {
  const { styles: o, ids: r } = n;
  r.has(e) || o !== null && (r.add(e), o.push(R0(e, t)));
}
const D0 = typeof document < "u";
function Bi() {
  if (D0)
    return;
  const e = _e(A0, null);
  if (e !== null)
    return {
      adapter: (t, n) => I0(t, n, e),
      context: e
    };
}
function hc(e, t) {
  console.error(`[vueuc/${e}]: ${t}`);
}
function pc(e) {
  var t;
  return typeof e == "string" ? document.querySelector(e) : (t = e()) !== null && t !== void 0 ? t : null;
}
const $0 = /* @__PURE__ */ de({
  name: "LazyTeleport",
  props: {
    to: {
      type: [String, Object],
      default: void 0
    },
    disabled: Boolean,
    show: {
      type: Boolean,
      required: !0
    }
  },
  setup(e) {
    return {
      showTeleport: p0(/* @__PURE__ */ jt(e, "show")),
      mergedTo: Z(() => {
        const { to: t } = e;
        return t ?? "body";
      })
    };
  },
  render() {
    return this.showTeleport ? this.disabled ? dc("lazy-teleport", this.$slots) : x(Di, {
      disabled: this.disabled,
      to: this.mergedTo
    }, dc("lazy-teleport", this.$slots)) : null;
  }
});
var Wn = [], F0 = function() {
  return Wn.some(function(e) {
    return e.activeTargets.length > 0;
  });
}, L0 = function() {
  return Wn.some(function(e) {
    return e.skippedTargets.length > 0;
  });
}, gc = "ResizeObserver loop completed with undelivered notifications.", M0 = function() {
  var e;
  typeof ErrorEvent == "function" ? e = new ErrorEvent("error", {
    message: gc
  }) : (e = document.createEvent("Event"), e.initEvent("error", !1, !1), e.message = gc), window.dispatchEvent(e);
}, ar;
(function(e) {
  e.BORDER_BOX = "border-box", e.CONTENT_BOX = "content-box", e.DEVICE_PIXEL_CONTENT_BOX = "device-pixel-content-box";
})(ar || (ar = {}));
var Vn = function(e) {
  return Object.freeze(e);
}, N0 = /* @__PURE__ */ (function() {
  function e(t, n) {
    this.inlineSize = t, this.blockSize = n, Vn(this);
  }
  return e;
})(), ad = (function() {
  function e(t, n, o, r) {
    return this.x = t, this.y = n, this.width = o, this.height = r, this.top = this.y, this.left = this.x, this.bottom = this.top + this.height, this.right = this.left + this.width, Vn(this);
  }
  return e.prototype.toJSON = function() {
    var t = this, n = t.x, o = t.y, r = t.top, i = t.right, s = t.bottom, l = t.left, a = t.width, c = t.height;
    return { x: n, y: o, top: r, right: i, bottom: s, left: l, width: a, height: c };
  }, e.fromRect = function(t) {
    return new e(t.x, t.y, t.width, t.height);
  }, e;
})(), kl = function(e) {
  return e instanceof SVGElement && "getBBox" in e;
}, cd = function(e) {
  if (kl(e)) {
    var t = e.getBBox(), n = t.width, o = t.height;
    return !n && !o;
  }
  var r = e, i = r.offsetWidth, s = r.offsetHeight;
  return !(i || s || e.getClientRects().length);
}, mc = function(e) {
  var t;
  if (e instanceof Element)
    return !0;
  var n = (t = e == null ? void 0 : e.ownerDocument) === null || t === void 0 ? void 0 : t.defaultView;
  return !!(n && e instanceof n.Element);
}, B0 = function(e) {
  switch (e.tagName) {
    case "INPUT":
      if (e.type !== "image")
        break;
    case "VIDEO":
    case "AUDIO":
    case "EMBED":
    case "OBJECT":
    case "CANVAS":
    case "IFRAME":
    case "IMG":
      return !0;
  }
  return !1;
}, Go = typeof window < "u" ? window : {}, $r = /* @__PURE__ */ new WeakMap(), vc = /auto|scroll/, k0 = /^tb|vertical/, H0 = /msie|trident/i.test(Go.navigator && Go.navigator.userAgent), Lt = function(e) {
  return parseFloat(e || "0");
}, uo = function(e, t, n) {
  return e === void 0 && (e = 0), t === void 0 && (t = 0), n === void 0 && (n = !1), new N0((n ? t : e) || 0, (n ? e : t) || 0);
}, bc = Vn({
  devicePixelContentBoxSize: uo(),
  borderBoxSize: uo(),
  contentBoxSize: uo(),
  contentRect: new ad(0, 0, 0, 0)
}), ud = function(e, t) {
  if (t === void 0 && (t = !1), $r.has(e) && !t)
    return $r.get(e);
  if (cd(e))
    return $r.set(e, bc), bc;
  var n = getComputedStyle(e), o = kl(e) && e.ownerSVGElement && e.getBBox(), r = !H0 && n.boxSizing === "border-box", i = k0.test(n.writingMode || ""), s = !o && vc.test(n.overflowY || ""), l = !o && vc.test(n.overflowX || ""), a = o ? 0 : Lt(n.paddingTop), c = o ? 0 : Lt(n.paddingRight), u = o ? 0 : Lt(n.paddingBottom), f = o ? 0 : Lt(n.paddingLeft), g = o ? 0 : Lt(n.borderTopWidth), h = o ? 0 : Lt(n.borderRightWidth), p = o ? 0 : Lt(n.borderBottomWidth), d = o ? 0 : Lt(n.borderLeftWidth), b = f + c, y = a + u, E = d + h, A = g + p, T = l ? e.offsetHeight - A - e.clientHeight : 0, w = s ? e.offsetWidth - E - e.clientWidth : 0, P = r ? b + E : 0, _ = r ? y + A : 0, m = o ? o.width : Lt(n.width) - P - w, O = o ? o.height : Lt(n.height) - _ - T, N = m + b + w + E, z = O + y + T + A, I = Vn({
    devicePixelContentBoxSize: uo(Math.round(m * devicePixelRatio), Math.round(O * devicePixelRatio), i),
    borderBoxSize: uo(N, z, i),
    contentBoxSize: uo(m, O, i),
    contentRect: new ad(f, a, m, O)
  });
  return $r.set(e, I), I;
}, fd = function(e, t, n) {
  var o = ud(e, n), r = o.borderBoxSize, i = o.contentBoxSize, s = o.devicePixelContentBoxSize;
  switch (t) {
    case ar.DEVICE_PIXEL_CONTENT_BOX:
      return s;
    case ar.BORDER_BOX:
      return r;
    default:
      return i;
  }
}, z0 = /* @__PURE__ */ (function() {
  function e(t) {
    var n = ud(t);
    this.target = t, this.contentRect = n.contentRect, this.borderBoxSize = Vn([n.borderBoxSize]), this.contentBoxSize = Vn([n.contentBoxSize]), this.devicePixelContentBoxSize = Vn([n.devicePixelContentBoxSize]);
  }
  return e;
})(), dd = function(e) {
  if (cd(e))
    return 1 / 0;
  for (var t = 0, n = e.parentNode; n; )
    t += 1, n = n.parentNode;
  return t;
}, j0 = function() {
  var e = 1 / 0, t = [];
  Wn.forEach(function(s) {
    if (s.activeTargets.length !== 0) {
      var l = [];
      s.activeTargets.forEach(function(c) {
        var u = new z0(c.target), f = dd(c.target);
        l.push(u), c.lastReportedSize = fd(c.target, c.observedBox), f < e && (e = f);
      }), t.push(function() {
        s.callback.call(s.observer, l, s.observer);
      }), s.activeTargets.splice(0, s.activeTargets.length);
    }
  });
  for (var n = 0, o = t; n < o.length; n++) {
    var r = o[n];
    r();
  }
  return e;
}, yc = function(e) {
  Wn.forEach(function(n) {
    n.activeTargets.splice(0, n.activeTargets.length), n.skippedTargets.splice(0, n.skippedTargets.length), n.observationTargets.forEach(function(r) {
      r.isActive() && (dd(r.target) > e ? n.activeTargets.push(r) : n.skippedTargets.push(r));
    });
  });
}, U0 = function() {
  var e = 0;
  for (yc(e); F0(); )
    e = j0(), yc(e);
  return L0() && M0(), e > 0;
}, bs, hd = [], X0 = function() {
  return hd.splice(0).forEach(function(e) {
    return e();
  });
}, W0 = function(e) {
  if (!bs) {
    var t = 0, n = document.createTextNode(""), o = { characterData: !0 };
    new MutationObserver(function() {
      return X0();
    }).observe(n, o), bs = function() {
      n.textContent = "".concat(t ? t-- : t++);
    };
  }
  hd.push(e), bs();
}, V0 = function(e) {
  W0(function() {
    requestAnimationFrame(e);
  });
}, Gr = 0, G0 = function() {
  return !!Gr;
}, K0 = 250, q0 = { attributes: !0, characterData: !0, childList: !0, subtree: !0 }, Cc = [
  "resize",
  "load",
  "transitionend",
  "animationend",
  "animationstart",
  "animationiteration",
  "keyup",
  "keydown",
  "mouseup",
  "mousedown",
  "mouseover",
  "mouseout",
  "blur",
  "focus"
], _c = function(e) {
  return e === void 0 && (e = 0), Date.now() + e;
}, ys = !1, Y0 = (function() {
  function e() {
    var t = this;
    this.stopped = !0, this.listener = function() {
      return t.schedule();
    };
  }
  return e.prototype.run = function(t) {
    var n = this;
    if (t === void 0 && (t = K0), !ys) {
      ys = !0;
      var o = _c(t);
      V0(function() {
        var r = !1;
        try {
          r = U0();
        } finally {
          if (ys = !1, t = o - _c(), !G0())
            return;
          r ? n.run(1e3) : t > 0 ? n.run(t) : n.start();
        }
      });
    }
  }, e.prototype.schedule = function() {
    this.stop(), this.run();
  }, e.prototype.observe = function() {
    var t = this, n = function() {
      return t.observer && t.observer.observe(document.body, q0);
    };
    document.body ? n() : Go.addEventListener("DOMContentLoaded", n);
  }, e.prototype.start = function() {
    var t = this;
    this.stopped && (this.stopped = !1, this.observer = new MutationObserver(this.listener), this.observe(), Cc.forEach(function(n) {
      return Go.addEventListener(n, t.listener, !0);
    }));
  }, e.prototype.stop = function() {
    var t = this;
    this.stopped || (this.observer && this.observer.disconnect(), Cc.forEach(function(n) {
      return Go.removeEventListener(n, t.listener, !0);
    }), this.stopped = !0);
  }, e;
})(), Ws = new Y0(), Ec = function(e) {
  !Gr && e > 0 && Ws.start(), Gr += e, !Gr && Ws.stop();
}, Z0 = function(e) {
  return !kl(e) && !B0(e) && getComputedStyle(e).display === "inline";
}, J0 = (function() {
  function e(t, n) {
    this.target = t, this.observedBox = n || ar.CONTENT_BOX, this.lastReportedSize = {
      inlineSize: 0,
      blockSize: 0
    };
  }
  return e.prototype.isActive = function() {
    var t = fd(this.target, this.observedBox, !0);
    return Z0(this.target) && (this.lastReportedSize = t), this.lastReportedSize.inlineSize !== t.inlineSize || this.lastReportedSize.blockSize !== t.blockSize;
  }, e;
})(), Q0 = /* @__PURE__ */ (function() {
  function e(t, n) {
    this.activeTargets = [], this.skippedTargets = [], this.observationTargets = [], this.observer = t, this.callback = n;
  }
  return e;
})(), Fr = /* @__PURE__ */ new WeakMap(), xc = function(e, t) {
  for (var n = 0; n < e.length; n += 1)
    if (e[n].target === t)
      return n;
  return -1;
}, Lr = (function() {
  function e() {
  }
  return e.connect = function(t, n) {
    var o = new Q0(t, n);
    Fr.set(t, o);
  }, e.observe = function(t, n, o) {
    var r = Fr.get(t), i = r.observationTargets.length === 0;
    xc(r.observationTargets, n) < 0 && (i && Wn.push(r), r.observationTargets.push(new J0(n, o && o.box)), Ec(1), Ws.schedule());
  }, e.unobserve = function(t, n) {
    var o = Fr.get(t), r = xc(o.observationTargets, n), i = o.observationTargets.length === 1;
    r >= 0 && (i && Wn.splice(Wn.indexOf(o), 1), o.observationTargets.splice(r, 1), Ec(-1));
  }, e.disconnect = function(t) {
    var n = this, o = Fr.get(t);
    o.observationTargets.slice().forEach(function(r) {
      return n.unobserve(t, r.target);
    }), o.activeTargets.splice(0, o.activeTargets.length);
  }, e;
})(), ey = (function() {
  function e(t) {
    if (arguments.length === 0)
      throw new TypeError("Failed to construct 'ResizeObserver': 1 argument required, but only 0 present.");
    if (typeof t != "function")
      throw new TypeError("Failed to construct 'ResizeObserver': The callback provided as parameter 1 is not a function.");
    Lr.connect(this, t);
  }
  return e.prototype.observe = function(t, n) {
    if (arguments.length === 0)
      throw new TypeError("Failed to execute 'observe' on 'ResizeObserver': 1 argument required, but only 0 present.");
    if (!mc(t))
      throw new TypeError("Failed to execute 'observe' on 'ResizeObserver': parameter 1 is not of type 'Element");
    Lr.observe(this, t, n);
  }, e.prototype.unobserve = function(t) {
    if (arguments.length === 0)
      throw new TypeError("Failed to execute 'unobserve' on 'ResizeObserver': 1 argument required, but only 0 present.");
    if (!mc(t))
      throw new TypeError("Failed to execute 'unobserve' on 'ResizeObserver': parameter 1 is not of type 'Element");
    Lr.unobserve(this, t);
  }, e.prototype.disconnect = function() {
    Lr.disconnect(this);
  }, e.toString = function() {
    return "function ResizeObserver () { [polyfill code] }";
  }, e;
})();
class ty {
  constructor() {
    this.handleResize = this.handleResize.bind(this), this.observer = new (typeof window < "u" && window.ResizeObserver || ey)(this.handleResize), this.elHandlersMap = /* @__PURE__ */ new Map();
  }
  handleResize(t) {
    for (const n of t) {
      const o = this.elHandlersMap.get(n.target);
      o !== void 0 && o(n);
    }
  }
  registerHandler(t, n) {
    this.elHandlersMap.set(t, n), this.observer.observe(t);
  }
  unregisterHandler(t) {
    this.elHandlersMap.has(t) && (this.elHandlersMap.delete(t), this.observer.unobserve(t));
  }
}
const wc = new ty(), Sc = /* @__PURE__ */ de({
  name: "ResizeObserver",
  props: {
    onResize: Function
  },
  setup(e) {
    let t = !1;
    const n = Qn().proxy;
    function o(r) {
      const { onResize: i } = e;
      i !== void 0 && i(r);
    }
    hn(() => {
      const r = n.$el;
      if (r === void 0) {
        hc("resize-observer", "$el does not exist.");
        return;
      }
      if (r.nextElementSibling !== r.nextSibling && r.nodeType === 3 && r.nodeValue !== "") {
        hc("resize-observer", "$el can not be observed (it may be a text node).");
        return;
      }
      r.nextElementSibling !== null && (wc.registerHandler(r.nextElementSibling, o), t = !0);
    }), It(() => {
      t && wc.unregisterHandler(n.$el.nextElementSibling);
    });
  },
  render() {
    return Fv(this.$slots, "default");
  }
});
function pd(e) {
  return e instanceof HTMLElement;
}
function gd(e) {
  for (let t = 0; t < e.childNodes.length; t++) {
    const n = e.childNodes[t];
    if (pd(n) && (vd(n) || gd(n)))
      return !0;
  }
  return !1;
}
function md(e) {
  for (let t = e.childNodes.length - 1; t >= 0; t--) {
    const n = e.childNodes[t];
    if (pd(n) && (vd(n) || md(n)))
      return !0;
  }
  return !1;
}
function vd(e) {
  if (!ny(e))
    return !1;
  try {
    e.focus({ preventScroll: !0 });
  } catch {
  }
  return document.activeElement === e;
}
function ny(e) {
  if (e.tabIndex > 0 || e.tabIndex === 0 && e.getAttribute("tabIndex") !== null)
    return !0;
  if (e.getAttribute("disabled"))
    return !1;
  switch (e.nodeName) {
    case "A":
      return !!e.href && e.rel !== "ignore";
    case "INPUT":
      return e.type !== "hidden" && e.type !== "file";
    case "SELECT":
    case "TEXTAREA":
      return !0;
    default:
      return !1;
  }
}
let Io = [];
const oy = /* @__PURE__ */ de({
  name: "FocusTrap",
  props: {
    disabled: Boolean,
    active: Boolean,
    autoFocus: {
      type: Boolean,
      default: !0
    },
    onEsc: Function,
    initialFocusTo: [String, Function],
    finalFocusTo: [String, Function],
    returnFocusOnDeactivated: {
      type: Boolean,
      default: !0
    }
  },
  setup(e) {
    const t = dr(), n = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(null);
    let r = !1, i = !1;
    const s = typeof document > "u" ? null : document.activeElement;
    function l() {
      return Io[Io.length - 1] === t;
    }
    function a(b) {
      var y;
      b.code === "Escape" && l() && ((y = e.onEsc) === null || y === void 0 || y.call(e, b));
    }
    hn(() => {
      Ut(() => e.active, (b) => {
        b ? (f(), nt("keydown", document, a)) : (je("keydown", document, a), r && g());
      }, {
        immediate: !0
      });
    }), It(() => {
      je("keydown", document, a), r && g();
    });
    function c(b) {
      if (!i && l()) {
        const y = u();
        if (y === null || y.contains(pl(b)))
          return;
        h("first");
      }
    }
    function u() {
      const b = n.value;
      if (b === null)
        return null;
      let y = b;
      for (; y = y.nextSibling, !(y === null || y instanceof Element && y.tagName === "DIV"); )
        ;
      return y;
    }
    function f() {
      var b;
      if (!e.disabled) {
        if (Io.push(t), e.autoFocus) {
          const { initialFocusTo: y } = e;
          y === void 0 ? h("first") : (b = pc(y)) === null || b === void 0 || b.focus({ preventScroll: !0 });
        }
        r = !0, document.addEventListener("focus", c, !0);
      }
    }
    function g() {
      var b;
      if (e.disabled || (document.removeEventListener("focus", c, !0), Io = Io.filter((E) => E !== t), l()))
        return;
      const { finalFocusTo: y } = e;
      y !== void 0 ? (b = pc(y)) === null || b === void 0 || b.focus({ preventScroll: !0 }) : e.returnFocusOnDeactivated && s instanceof HTMLElement && (i = !0, s.focus({ preventScroll: !0 }), i = !1);
    }
    function h(b) {
      if (l() && e.active) {
        const y = n.value, E = o.value;
        if (y !== null && E !== null) {
          const A = u();
          if (A == null || A === E) {
            i = !0, y.focus({ preventScroll: !0 }), i = !1;
            return;
          }
          i = !0;
          const T = b === "first" ? gd(A) : md(A);
          i = !1, T || (i = !0, y.focus({ preventScroll: !0 }), i = !1);
        }
      }
    }
    function p(b) {
      if (i)
        return;
      const y = u();
      y !== null && (b.relatedTarget !== null && y.contains(b.relatedTarget) ? h("last") : h("first"));
    }
    function d(b) {
      i || (b.relatedTarget !== null && b.relatedTarget === n.value ? h("last") : h("first"));
    }
    return {
      focusableStartRef: n,
      focusableEndRef: o,
      focusableStyle: "position: absolute; height: 0; width: 0;",
      handleStartFocus: p,
      handleEndFocus: d
    };
  },
  render() {
    const { default: e } = this.$slots;
    if (e === void 0)
      return null;
    if (this.disabled)
      return e();
    const { active: t, focusableStyle: n } = this;
    return x(we, null, [
      x("div", {
        "aria-hidden": "true",
        tabindex: t ? "0" : "-1",
        ref: "focusableStartRef",
        style: n,
        onFocus: this.handleStartFocus
      }),
      e(),
      x("div", {
        "aria-hidden": "true",
        style: n,
        ref: "focusableEndRef",
        tabindex: t ? "0" : "-1",
        onFocus: this.handleEndFocus
      })
    ]);
  }
});
function Oc(e) {
  return e.replace(/#|\(|\)|,|\s|\./g, "_");
}
function Tc(e) {
  const {
    left: t,
    right: n,
    top: o,
    bottom: r
  } = En(e);
  return `${o} ${t} ${r} ${n}`;
}
const bd = /* @__PURE__ */ new WeakSet();
function g1(e) {
  bd.add(e);
}
function ry(e) {
  return !bd.has(e);
}
function mo(e, t) {
  console.error(`[naive/${e}]: ${t}`);
}
function yo(e, t) {
  throw new Error(`[naive/${e}]: ${t}`);
}
function Un(e, ...t) {
  if (Array.isArray(e))
    e.forEach((n) => Un(n, ...t));
  else
    return e(...t);
}
function ui(e, t = !0, n = []) {
  return e.forEach((o) => {
    if (o !== null) {
      if (typeof o != "object") {
        (typeof o == "string" || typeof o == "number") && n.push(ir(String(o)));
        return;
      }
      if (Array.isArray(o)) {
        ui(o, t, n);
        return;
      }
      if (o.type === we) {
        if (o.children === null) return;
        Array.isArray(o.children) && ui(o.children, t, n);
      } else {
        if (o.type === Be && t) return;
        n.push(o);
      }
    }
  }), n;
}
function m1(e, t = "default", n = void 0) {
  const o = e[t];
  if (!o)
    return mo("getFirstSlotVNode", `slot[${t}] is empty`), null;
  const r = ui(o(n));
  return r.length === 1 ? r[0] : (mo("getFirstSlotVNode", `slot[${t}] should have exactly one child`), null);
}
function iy(e, t, n) {
  if (!t)
    return null;
  const o = ui(t(n));
  return o.length === 1 ? o[0] : (mo("getFirstSlotVNode", `slot[${e}] should have exactly one child`), null);
}
function cr(e, t = [], n) {
  const o = {};
  return t.forEach((r) => {
    o[r] = e[r];
  }), Object.assign(o, n);
}
function ki(e) {
  return Object.keys(e);
}
function Hi(e, t = [], n) {
  const o = {};
  return Object.getOwnPropertyNames(e).forEach((i) => {
    t.includes(i) || (o[i] = e[i]);
  }), Object.assign(o, n);
}
function ut(e, ...t) {
  return typeof e == "function" ? e(...t) : typeof e == "string" ? ir(e) : typeof e == "number" ? ir(String(e)) : null;
}
function yt(e) {
  return e.some((t) => Kn(t) ? !(t.type === Be || t.type === we && !yt(t.children)) : !0) ? e : null;
}
function Pc(e, t) {
  return e && yt(e()) || t();
}
function v1(e, t, n) {
  return e && yt(e(t)) || n(t);
}
function Pt(e, t) {
  const n = e && yt(e());
  return t(n || null);
}
function b1(e, t, n) {
  const o = e && yt(e(t));
  return n(o || null);
}
function sy(e) {
  return !(e && yt(e()));
}
const Ac = /* @__PURE__ */ de({
  render() {
    var e, t;
    return (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e);
  }
}), un = "n-config-provider", fi = "n";
function Dt(e = {}, t = {
  defaultBordered: !0
}) {
  const n = _e(un, null);
  return {
    // NConfigProvider,
    inlineThemeDisabled: n == null ? void 0 : n.inlineThemeDisabled,
    mergedRtlRef: n == null ? void 0 : n.mergedRtlRef,
    mergedComponentPropsRef: n == null ? void 0 : n.mergedComponentPropsRef,
    mergedBreakpointsRef: n == null ? void 0 : n.mergedBreakpointsRef,
    mergedBorderedRef: Z(() => {
      var o, r;
      const {
        bordered: i
      } = e;
      return i !== void 0 ? i : (r = (o = n == null ? void 0 : n.mergedBorderedRef.value) !== null && o !== void 0 ? o : t.defaultBordered) !== null && r !== void 0 ? r : !0;
    }),
    mergedClsPrefixRef: n ? n.mergedClsPrefixRef : /* @__PURE__ */ Qu(fi),
    namespaceRef: Z(() => n == null ? void 0 : n.mergedNamespaceRef.value)
  };
}
function y1() {
  const e = _e(un, null);
  return e ? e.mergedClsPrefixRef : /* @__PURE__ */ Qu(fi);
}
function Rn(e, t, n, o) {
  n || yo("useThemeClass", "cssVarsRef is not passed");
  const r = _e(un, null), i = r == null ? void 0 : r.mergedThemeHashRef, s = r == null ? void 0 : r.styleMountTarget, l = /* @__PURE__ */ ee(""), a = Bi();
  let c;
  const u = `__${e}`, f = () => {
    let g = u;
    const h = t ? t.value : void 0, p = i == null ? void 0 : i.value;
    p && (g += `-${p}`), h && (g += `-${h}`);
    const {
      themeOverrides: d,
      builtinThemeOverrides: b
    } = o;
    d && (g += `-${Yo(JSON.stringify(d))}`), b && (g += `-${Yo(JSON.stringify(b))}`), l.value = g, c = () => {
      const y = n.value;
      let E = "";
      for (const A in y)
        E += `${A}: ${y[A]};`;
      L(`.${g}`, E).mount({
        id: g,
        ssr: a,
        parent: s
      }), c = void 0;
    };
  };
  return Ai(() => {
    f();
  }), {
    themeClass: l,
    onRender: () => {
      c == null || c();
    }
  };
}
const Rc = "n-form-item";
function ly(e, {
  defaultSize: t = "medium",
  mergedSize: n,
  mergedDisabled: o
} = {}) {
  const r = _e(Rc, null);
  ze(Rc, null);
  const i = Z(n ? () => n(r) : () => {
    const {
      size: a
    } = e;
    if (a) return a;
    if (r) {
      const {
        mergedSize: c
      } = r;
      if (c.value !== void 0)
        return c.value;
    }
    return t;
  }), s = Z(o ? () => o(r) : () => {
    const {
      disabled: a
    } = e;
    return a !== void 0 ? a : r ? r.disabled.value : !1;
  }), l = Z(() => {
    const {
      status: a
    } = e;
    return a || (r == null ? void 0 : r.mergedValidationStatus.value);
  });
  return It(() => {
    r && r.restoreValidation();
  }), {
    mergedSizeRef: i,
    mergedDisabledRef: s,
    mergedStatusRef: l,
    nTriggerFormBlur() {
      r && r.handleContentBlur();
    },
    nTriggerFormChange() {
      r && r.handleContentChange();
    },
    nTriggerFormFocus() {
      r && r.handleContentFocus();
    },
    nTriggerFormInput() {
      r && r.handleContentInput();
    }
  };
}
var yd = typeof global == "object" && global && global.Object === Object && global, ay = typeof self == "object" && self && self.Object === Object && self, Co = yd || ay || Function("return this")(), vo = Co.Symbol, Cd = Object.prototype, cy = Cd.hasOwnProperty, uy = Cd.toString, Do = vo ? vo.toStringTag : void 0;
function fy(e) {
  var t = cy.call(e, Do), n = e[Do];
  try {
    e[Do] = void 0;
    var o = !0;
  } catch {
  }
  var r = uy.call(e);
  return o && (t ? e[Do] = n : delete e[Do]), r;
}
var dy = Object.prototype, hy = dy.toString;
function py(e) {
  return hy.call(e);
}
var gy = "[object Null]", my = "[object Undefined]", Ic = vo ? vo.toStringTag : void 0;
function vr(e) {
  return e == null ? e === void 0 ? my : gy : Ic && Ic in Object(e) ? fy(e) : py(e);
}
function _o(e) {
  return e != null && typeof e == "object";
}
var vy = "[object Symbol]";
function by(e) {
  return typeof e == "symbol" || _o(e) && vr(e) == vy;
}
function yy(e, t) {
  for (var n = -1, o = e == null ? 0 : e.length, r = Array(o); ++n < o; )
    r[n] = t(e[n], n, e);
  return r;
}
var di = Array.isArray, Dc = vo ? vo.prototype : void 0, $c = Dc ? Dc.toString : void 0;
function _d(e) {
  if (typeof e == "string")
    return e;
  if (di(e))
    return yy(e, _d) + "";
  if (by(e))
    return $c ? $c.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -1 / 0 ? "-0" : t;
}
function eo(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
function Ed(e) {
  return e;
}
var Cy = "[object AsyncFunction]", _y = "[object Function]", Ey = "[object GeneratorFunction]", xy = "[object Proxy]";
function Hl(e) {
  if (!eo(e))
    return !1;
  var t = vr(e);
  return t == _y || t == Ey || t == Cy || t == xy;
}
var Cs = Co["__core-js_shared__"], Fc = (function() {
  var e = /[^.]+$/.exec(Cs && Cs.keys && Cs.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
})();
function wy(e) {
  return !!Fc && Fc in e;
}
var Sy = Function.prototype, Oy = Sy.toString;
function Ty(e) {
  if (e != null) {
    try {
      return Oy.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var Py = /[\\^$.*+?()[\]{}|]/g, Ay = /^\[object .+?Constructor\]$/, Ry = Function.prototype, Iy = Object.prototype, Dy = Ry.toString, $y = Iy.hasOwnProperty, Fy = RegExp(
  "^" + Dy.call($y).replace(Py, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function Ly(e) {
  if (!eo(e) || wy(e))
    return !1;
  var t = Hl(e) ? Fy : Ay;
  return t.test(Ty(e));
}
function My(e, t) {
  return e == null ? void 0 : e[t];
}
function zl(e, t) {
  var n = My(e, t);
  return Ly(n) ? n : void 0;
}
var Lc = Object.create, Ny = /* @__PURE__ */ (function() {
  function e() {
  }
  return function(t) {
    if (!eo(t))
      return {};
    if (Lc)
      return Lc(t);
    e.prototype = t;
    var n = new e();
    return e.prototype = void 0, n;
  };
})();
function By(e, t, n) {
  switch (n.length) {
    case 0:
      return e.call(t);
    case 1:
      return e.call(t, n[0]);
    case 2:
      return e.call(t, n[0], n[1]);
    case 3:
      return e.call(t, n[0], n[1], n[2]);
  }
  return e.apply(t, n);
}
function ky(e, t) {
  var n = -1, o = e.length;
  for (t || (t = Array(o)); ++n < o; )
    t[n] = e[n];
  return t;
}
var Hy = 800, zy = 16, jy = Date.now;
function Uy(e) {
  var t = 0, n = 0;
  return function() {
    var o = jy(), r = zy - (o - n);
    if (n = o, r > 0) {
      if (++t >= Hy)
        return arguments[0];
    } else
      t = 0;
    return e.apply(void 0, arguments);
  };
}
function Xy(e) {
  return function() {
    return e;
  };
}
var hi = (function() {
  try {
    var e = zl(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
})(), Wy = hi ? function(e, t) {
  return hi(e, "toString", {
    configurable: !0,
    enumerable: !1,
    value: Xy(t),
    writable: !0
  });
} : Ed, Vy = Uy(Wy), Gy = 9007199254740991, Ky = /^(?:0|[1-9]\d*)$/;
function xd(e, t) {
  var n = typeof e;
  return t = t ?? Gy, !!t && (n == "number" || n != "symbol" && Ky.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
function jl(e, t, n) {
  t == "__proto__" && hi ? hi(e, t, {
    configurable: !0,
    enumerable: !0,
    value: n,
    writable: !0
  }) : e[t] = n;
}
function zi(e, t) {
  return e === t || e !== e && t !== t;
}
var qy = Object.prototype, Yy = qy.hasOwnProperty;
function Zy(e, t, n) {
  var o = e[t];
  (!(Yy.call(e, t) && zi(o, n)) || n === void 0 && !(t in e)) && jl(e, t, n);
}
function Jy(e, t, n, o) {
  var r = !n;
  n || (n = {});
  for (var i = -1, s = t.length; ++i < s; ) {
    var l = t[i], a = void 0;
    a === void 0 && (a = e[l]), r ? jl(n, l, a) : Zy(n, l, a);
  }
  return n;
}
var Mc = Math.max;
function Qy(e, t, n) {
  return t = Mc(t === void 0 ? e.length - 1 : t, 0), function() {
    for (var o = arguments, r = -1, i = Mc(o.length - t, 0), s = Array(i); ++r < i; )
      s[r] = o[t + r];
    r = -1;
    for (var l = Array(t + 1); ++r < t; )
      l[r] = o[r];
    return l[t] = n(s), By(e, this, l);
  };
}
function eC(e, t) {
  return Vy(Qy(e, t, Ed), e + "");
}
var tC = 9007199254740991;
function wd(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= tC;
}
function Ul(e) {
  return e != null && wd(e.length) && !Hl(e);
}
function nC(e, t, n) {
  if (!eo(n))
    return !1;
  var o = typeof t;
  return (o == "number" ? Ul(n) && xd(t, n.length) : o == "string" && t in n) ? zi(n[t], e) : !1;
}
function oC(e) {
  return eC(function(t, n) {
    var o = -1, r = n.length, i = r > 1 ? n[r - 1] : void 0, s = r > 2 ? n[2] : void 0;
    for (i = e.length > 3 && typeof i == "function" ? (r--, i) : void 0, s && nC(n[0], n[1], s) && (i = r < 3 ? void 0 : i, r = 1), t = Object(t); ++o < r; ) {
      var l = n[o];
      l && e(t, l, o, i);
    }
    return t;
  });
}
var rC = Object.prototype;
function Sd(e) {
  var t = e && e.constructor, n = typeof t == "function" && t.prototype || rC;
  return e === n;
}
function iC(e, t) {
  for (var n = -1, o = Array(e); ++n < e; )
    o[n] = t(n);
  return o;
}
var sC = "[object Arguments]";
function Nc(e) {
  return _o(e) && vr(e) == sC;
}
var Od = Object.prototype, lC = Od.hasOwnProperty, aC = Od.propertyIsEnumerable, Vs = Nc(/* @__PURE__ */ (function() {
  return arguments;
})()) ? Nc : function(e) {
  return _o(e) && lC.call(e, "callee") && !aC.call(e, "callee");
};
function cC() {
  return !1;
}
var Td = typeof exports == "object" && exports && !exports.nodeType && exports, Bc = Td && typeof module == "object" && module && !module.nodeType && module, uC = Bc && Bc.exports === Td, kc = uC ? Co.Buffer : void 0, fC = kc ? kc.isBuffer : void 0, Pd = fC || cC, dC = "[object Arguments]", hC = "[object Array]", pC = "[object Boolean]", gC = "[object Date]", mC = "[object Error]", vC = "[object Function]", bC = "[object Map]", yC = "[object Number]", CC = "[object Object]", _C = "[object RegExp]", EC = "[object Set]", xC = "[object String]", wC = "[object WeakMap]", SC = "[object ArrayBuffer]", OC = "[object DataView]", TC = "[object Float32Array]", PC = "[object Float64Array]", AC = "[object Int8Array]", RC = "[object Int16Array]", IC = "[object Int32Array]", DC = "[object Uint8Array]", $C = "[object Uint8ClampedArray]", FC = "[object Uint16Array]", LC = "[object Uint32Array]", Te = {};
Te[TC] = Te[PC] = Te[AC] = Te[RC] = Te[IC] = Te[DC] = Te[$C] = Te[FC] = Te[LC] = !0;
Te[dC] = Te[hC] = Te[SC] = Te[pC] = Te[OC] = Te[gC] = Te[mC] = Te[vC] = Te[bC] = Te[yC] = Te[CC] = Te[_C] = Te[EC] = Te[xC] = Te[wC] = !1;
function MC(e) {
  return _o(e) && wd(e.length) && !!Te[vr(e)];
}
function NC(e) {
  return function(t) {
    return e(t);
  };
}
var Ad = typeof exports == "object" && exports && !exports.nodeType && exports, Ko = Ad && typeof module == "object" && module && !module.nodeType && module, BC = Ko && Ko.exports === Ad, _s = BC && yd.process, Hc = (function() {
  try {
    var e = Ko && Ko.require && Ko.require("util").types;
    return e || _s && _s.binding && _s.binding("util");
  } catch {
  }
})(), zc = Hc && Hc.isTypedArray, Rd = zc ? NC(zc) : MC, kC = Object.prototype, HC = kC.hasOwnProperty;
function zC(e, t) {
  var n = di(e), o = !n && Vs(e), r = !n && !o && Pd(e), i = !n && !o && !r && Rd(e), s = n || o || r || i, l = s ? iC(e.length, String) : [], a = l.length;
  for (var c in e)
    (t || HC.call(e, c)) && !(s && // Safari 9 has enumerable `arguments.length` in strict mode.
    (c == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    r && (c == "offset" || c == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    i && (c == "buffer" || c == "byteLength" || c == "byteOffset") || // Skip index properties.
    xd(c, a))) && l.push(c);
  return l;
}
function jC(e, t) {
  return function(n) {
    return e(t(n));
  };
}
function UC(e) {
  var t = [];
  if (e != null)
    for (var n in Object(e))
      t.push(n);
  return t;
}
var XC = Object.prototype, WC = XC.hasOwnProperty;
function VC(e) {
  if (!eo(e))
    return UC(e);
  var t = Sd(e), n = [];
  for (var o in e)
    o == "constructor" && (t || !WC.call(e, o)) || n.push(o);
  return n;
}
function Id(e) {
  return Ul(e) ? zC(e, !0) : VC(e);
}
var ur = zl(Object, "create");
function GC() {
  this.__data__ = ur ? ur(null) : {}, this.size = 0;
}
function KC(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var qC = "__lodash_hash_undefined__", YC = Object.prototype, ZC = YC.hasOwnProperty;
function JC(e) {
  var t = this.__data__;
  if (ur) {
    var n = t[e];
    return n === qC ? void 0 : n;
  }
  return ZC.call(t, e) ? t[e] : void 0;
}
var QC = Object.prototype, e_ = QC.hasOwnProperty;
function t_(e) {
  var t = this.__data__;
  return ur ? t[e] !== void 0 : e_.call(t, e);
}
var n_ = "__lodash_hash_undefined__";
function o_(e, t) {
  var n = this.__data__;
  return this.size += this.has(e) ? 0 : 1, n[e] = ur && t === void 0 ? n_ : t, this;
}
function qn(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
qn.prototype.clear = GC;
qn.prototype.delete = KC;
qn.prototype.get = JC;
qn.prototype.has = t_;
qn.prototype.set = o_;
function r_() {
  this.__data__ = [], this.size = 0;
}
function ji(e, t) {
  for (var n = e.length; n--; )
    if (zi(e[n][0], t))
      return n;
  return -1;
}
var i_ = Array.prototype, s_ = i_.splice;
function l_(e) {
  var t = this.__data__, n = ji(t, e);
  if (n < 0)
    return !1;
  var o = t.length - 1;
  return n == o ? t.pop() : s_.call(t, n, 1), --this.size, !0;
}
function a_(e) {
  var t = this.__data__, n = ji(t, e);
  return n < 0 ? void 0 : t[n][1];
}
function c_(e) {
  return ji(this.__data__, e) > -1;
}
function u_(e, t) {
  var n = this.__data__, o = ji(n, e);
  return o < 0 ? (++this.size, n.push([e, t])) : n[o][1] = t, this;
}
function pn(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
pn.prototype.clear = r_;
pn.prototype.delete = l_;
pn.prototype.get = a_;
pn.prototype.has = c_;
pn.prototype.set = u_;
var Dd = zl(Co, "Map");
function f_() {
  this.size = 0, this.__data__ = {
    hash: new qn(),
    map: new (Dd || pn)(),
    string: new qn()
  };
}
function d_(e) {
  var t = typeof e;
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function Ui(e, t) {
  var n = e.__data__;
  return d_(t) ? n[typeof t == "string" ? "string" : "hash"] : n.map;
}
function h_(e) {
  var t = Ui(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
function p_(e) {
  return Ui(this, e).get(e);
}
function g_(e) {
  return Ui(this, e).has(e);
}
function m_(e, t) {
  var n = Ui(this, e), o = n.size;
  return n.set(e, t), this.size += n.size == o ? 0 : 1, this;
}
function Eo(e) {
  var t = -1, n = e == null ? 0 : e.length;
  for (this.clear(); ++t < n; ) {
    var o = e[t];
    this.set(o[0], o[1]);
  }
}
Eo.prototype.clear = f_;
Eo.prototype.delete = h_;
Eo.prototype.get = p_;
Eo.prototype.has = g_;
Eo.prototype.set = m_;
function v_(e) {
  return e == null ? "" : _d(e);
}
var $d = jC(Object.getPrototypeOf, Object), b_ = "[object Object]", y_ = Function.prototype, C_ = Object.prototype, Fd = y_.toString, __ = C_.hasOwnProperty, E_ = Fd.call(Object);
function x_(e) {
  if (!_o(e) || vr(e) != b_)
    return !1;
  var t = $d(e);
  if (t === null)
    return !0;
  var n = __.call(t, "constructor") && t.constructor;
  return typeof n == "function" && n instanceof n && Fd.call(n) == E_;
}
function w_(e, t, n) {
  var o = -1, r = e.length;
  t < 0 && (t = -t > r ? 0 : r + t), n = n > r ? r : n, n < 0 && (n += r), r = t > n ? 0 : n - t >>> 0, t >>>= 0;
  for (var i = Array(r); ++o < r; )
    i[o] = e[o + t];
  return i;
}
function S_(e, t, n) {
  var o = e.length;
  return n = n === void 0 ? o : n, !t && n >= o ? e : w_(e, t, n);
}
var O_ = "\\ud800-\\udfff", T_ = "\\u0300-\\u036f", P_ = "\\ufe20-\\ufe2f", A_ = "\\u20d0-\\u20ff", R_ = T_ + P_ + A_, I_ = "\\ufe0e\\ufe0f", D_ = "\\u200d", $_ = RegExp("[" + D_ + O_ + R_ + I_ + "]");
function Ld(e) {
  return $_.test(e);
}
function F_(e) {
  return e.split("");
}
var Md = "\\ud800-\\udfff", L_ = "\\u0300-\\u036f", M_ = "\\ufe20-\\ufe2f", N_ = "\\u20d0-\\u20ff", B_ = L_ + M_ + N_, k_ = "\\ufe0e\\ufe0f", H_ = "[" + Md + "]", Gs = "[" + B_ + "]", Ks = "\\ud83c[\\udffb-\\udfff]", z_ = "(?:" + Gs + "|" + Ks + ")", Nd = "[^" + Md + "]", Bd = "(?:\\ud83c[\\udde6-\\uddff]){2}", kd = "[\\ud800-\\udbff][\\udc00-\\udfff]", j_ = "\\u200d", Hd = z_ + "?", zd = "[" + k_ + "]?", U_ = "(?:" + j_ + "(?:" + [Nd, Bd, kd].join("|") + ")" + zd + Hd + ")*", X_ = zd + Hd + U_, W_ = "(?:" + [Nd + Gs + "?", Gs, Bd, kd, H_].join("|") + ")", V_ = RegExp(Ks + "(?=" + Ks + ")|" + W_ + X_, "g");
function G_(e) {
  return e.match(V_) || [];
}
function K_(e) {
  return Ld(e) ? G_(e) : F_(e);
}
function q_(e) {
  return function(t) {
    t = v_(t);
    var n = Ld(t) ? K_(t) : void 0, o = n ? n[0] : t.charAt(0), r = n ? S_(n, 1).join("") : t.slice(1);
    return o[e]() + r;
  };
}
var Y_ = q_("toUpperCase");
function Z_() {
  this.__data__ = new pn(), this.size = 0;
}
function J_(e) {
  var t = this.__data__, n = t.delete(e);
  return this.size = t.size, n;
}
function Q_(e) {
  return this.__data__.get(e);
}
function eE(e) {
  return this.__data__.has(e);
}
var tE = 200;
function nE(e, t) {
  var n = this.__data__;
  if (n instanceof pn) {
    var o = n.__data__;
    if (!Dd || o.length < tE - 1)
      return o.push([e, t]), this.size = ++n.size, this;
    n = this.__data__ = new Eo(o);
  }
  return n.set(e, t), this.size = n.size, this;
}
function xo(e) {
  var t = this.__data__ = new pn(e);
  this.size = t.size;
}
xo.prototype.clear = Z_;
xo.prototype.delete = J_;
xo.prototype.get = Q_;
xo.prototype.has = eE;
xo.prototype.set = nE;
var jd = typeof exports == "object" && exports && !exports.nodeType && exports, jc = jd && typeof module == "object" && module && !module.nodeType && module, oE = jc && jc.exports === jd, Uc = oE ? Co.Buffer : void 0;
Uc && Uc.allocUnsafe;
function rE(e, t) {
  return e.slice();
}
var Xc = Co.Uint8Array;
function iE(e) {
  var t = new e.constructor(e.byteLength);
  return new Xc(t).set(new Xc(e)), t;
}
function sE(e, t) {
  var n = iE(e.buffer);
  return new e.constructor(n, e.byteOffset, e.length);
}
function lE(e) {
  return typeof e.constructor == "function" && !Sd(e) ? Ny($d(e)) : {};
}
function aE(e) {
  return function(t, n, o) {
    for (var r = -1, i = Object(t), s = o(t), l = s.length; l--; ) {
      var a = s[++r];
      if (n(i[a], a, i) === !1)
        break;
    }
    return t;
  };
}
var cE = aE();
function qs(e, t, n) {
  (n !== void 0 && !zi(e[t], n) || n === void 0 && !(t in e)) && jl(e, t, n);
}
function uE(e) {
  return _o(e) && Ul(e);
}
function Ys(e, t) {
  if (!(t === "constructor" && typeof e[t] == "function") && t != "__proto__")
    return e[t];
}
function fE(e) {
  return Jy(e, Id(e));
}
function dE(e, t, n, o, r, i, s) {
  var l = Ys(e, n), a = Ys(t, n), c = s.get(a);
  if (c) {
    qs(e, n, c);
    return;
  }
  var u = i ? i(l, a, n + "", e, t, s) : void 0, f = u === void 0;
  if (f) {
    var g = di(a), h = !g && Pd(a), p = !g && !h && Rd(a);
    u = a, g || h || p ? di(l) ? u = l : uE(l) ? u = ky(l) : h ? (f = !1, u = rE(a)) : p ? (f = !1, u = sE(a)) : u = [] : x_(a) || Vs(a) ? (u = l, Vs(l) ? u = fE(l) : (!eo(l) || Hl(l)) && (u = lE(a))) : f = !1;
  }
  f && (s.set(a, u), r(u, a, o, i, s), s.delete(a)), qs(e, n, u);
}
function Ud(e, t, n, o, r) {
  e !== t && cE(t, function(i, s) {
    if (r || (r = new xo()), eo(i))
      dE(e, t, s, n, Ud, o, r);
    else {
      var l = o ? o(Ys(e, s), i, s + "", e, t, r) : void 0;
      l === void 0 && (l = i), qs(e, s, l);
    }
  }, Id);
}
var ko = oC(function(e, t, n) {
  Ud(e, t, n);
});
const fr = "naive-ui-style";
function wo(e, t, n) {
  if (!t) return;
  const o = Bi(), r = Z(() => {
    const {
      value: l
    } = t;
    if (!l)
      return;
    const a = l[e];
    if (a)
      return a;
  }), i = _e(un, null), s = () => {
    Ai(() => {
      const {
        value: l
      } = n, a = `${l}${e}Rtl`;
      if (cm(a, o)) return;
      const {
        value: c
      } = r;
      c && c.style.mount({
        id: a,
        head: !0,
        anchorMetaName: fr,
        props: {
          bPrefix: l ? `.${l}-` : void 0
        },
        ssr: o,
        parent: i == null ? void 0 : i.styleMountTarget
      });
    });
  };
  return o ? s() : Jn(s), r;
}
const to = {
  fontFamily: 'v-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol"',
  fontFamilyMono: "v-mono, SFMono-Regular, Menlo, Consolas, Courier, monospace",
  fontWeight: "400",
  fontWeightStrong: "500",
  cubicBezierEaseInOut: "cubic-bezier(.4, 0, .2, 1)",
  cubicBezierEaseOut: "cubic-bezier(0, 0, .2, 1)",
  cubicBezierEaseIn: "cubic-bezier(.4, 0, 1, 1)",
  borderRadius: "3px",
  borderRadiusSmall: "2px",
  fontSize: "14px",
  fontSizeMini: "12px",
  fontSizeTiny: "12px",
  fontSizeSmall: "14px",
  fontSizeMedium: "14px",
  fontSizeLarge: "15px",
  fontSizeHuge: "16px",
  lineHeight: "1.6",
  heightMini: "16px",
  // private now, it's too small
  heightTiny: "22px",
  heightSmall: "28px",
  heightMedium: "34px",
  heightLarge: "40px",
  heightHuge: "46px"
}, {
  fontSize: hE,
  fontFamily: pE,
  lineHeight: gE
} = to, Xd = L("body", `
 margin: 0;
 font-size: ${hE};
 font-family: ${pE};
 line-height: ${gE};
 -webkit-text-size-adjust: 100%;
 -webkit-tap-highlight-color: transparent;
`, [L("input", `
 font-family: inherit;
 font-size: inherit;
 `)]);
function Xi(e, t, n) {
  if (!t)
    return;
  const o = Bi(), r = _e(un, null), i = () => {
    const s = n.value;
    t.mount({
      id: s === void 0 ? e : s + e,
      head: !0,
      anchorMetaName: fr,
      props: {
        bPrefix: s ? `.${s}-` : void 0
      },
      ssr: o,
      parent: r == null ? void 0 : r.styleMountTarget
    }), r != null && r.preflightStyleDisabled || Xd.mount({
      id: "n-global",
      head: !0,
      anchorMetaName: fr,
      ssr: o,
      parent: r == null ? void 0 : r.styleMountTarget
    });
  };
  o ? i() : Jn(i);
}
function C1(e) {
  return e;
}
function We(e, t, n, o, r, i) {
  const s = Bi(), l = _e(un, null);
  if (n) {
    const c = () => {
      const u = i == null ? void 0 : i.value;
      n.mount({
        id: u === void 0 ? t : u + t,
        head: !0,
        props: {
          bPrefix: u ? `.${u}-` : void 0
        },
        anchorMetaName: fr,
        ssr: s,
        parent: l == null ? void 0 : l.styleMountTarget
      }), l != null && l.preflightStyleDisabled || Xd.mount({
        id: "n-global",
        head: !0,
        anchorMetaName: fr,
        ssr: s,
        parent: l == null ? void 0 : l.styleMountTarget
      });
    };
    s ? c() : Jn(c);
  }
  return Z(() => {
    var c;
    const {
      theme: {
        common: u,
        self: f,
        peers: g = {}
      } = {},
      themeOverrides: h = {},
      builtinThemeOverrides: p = {}
    } = r, {
      common: d,
      peers: b
    } = h, {
      common: y = void 0,
      [e]: {
        common: E = void 0,
        self: A = void 0,
        peers: T = {}
      } = {}
    } = (l == null ? void 0 : l.mergedThemeRef.value) || {}, {
      common: w = void 0,
      [e]: P = {}
    } = (l == null ? void 0 : l.mergedThemeOverridesRef.value) || {}, {
      common: _,
      peers: m = {}
    } = P, O = ko({}, u || E || y || o.common, w, _, d), N = ko(
      // {}, executed every time, no need for empty obj
      (c = f || A || o.self) === null || c === void 0 ? void 0 : c(O),
      p,
      P,
      h
    );
    return {
      common: O,
      self: N,
      peers: ko({}, o.peers, T, g),
      peerOverrides: ko({}, p.peers, m, b)
    };
  });
}
We.props = {
  theme: Object,
  themeOverrides: Object,
  builtinThemeOverrides: Object
};
const mE = V("base-icon", `
 height: 1em;
 width: 1em;
 line-height: 1em;
 text-align: center;
 display: inline-block;
 position: relative;
 fill: currentColor;
`, [L("svg", `
 height: 1em;
 width: 1em;
 `)]), Wi = /* @__PURE__ */ de({
  name: "BaseIcon",
  props: {
    role: String,
    ariaLabel: String,
    ariaDisabled: {
      type: Boolean,
      default: void 0
    },
    ariaHidden: {
      type: Boolean,
      default: void 0
    },
    clsPrefix: {
      type: String,
      required: !0
    },
    onClick: Function,
    onMousedown: Function,
    onMouseup: Function
  },
  setup(e) {
    Xi("-base-icon", mE, /* @__PURE__ */ jt(e, "clsPrefix"));
  },
  render() {
    return x("i", {
      class: `${this.clsPrefix}-base-icon`,
      onClick: this.onClick,
      onMousedown: this.onMousedown,
      onMouseup: this.onMouseup,
      role: this.role,
      "aria-label": this.ariaLabel,
      "aria-hidden": this.ariaHidden,
      "aria-disabled": this.ariaDisabled
    }, this.$slots);
  }
}), Xl = /* @__PURE__ */ de({
  name: "BaseIconSwitchTransition",
  setup(e, {
    slots: t
  }) {
    const n = Nl();
    return () => x(Pn, {
      name: "icon-switch-transition",
      appear: n.value
    }, t);
  }
});
function br(e, t) {
  const n = /* @__PURE__ */ de({
    render() {
      return t();
    }
  });
  return /* @__PURE__ */ de({
    name: Y_(e),
    setup() {
      var o;
      const r = (o = _e(un, null)) === null || o === void 0 ? void 0 : o.mergedIconsRef;
      return () => {
        var i;
        const s = (i = r == null ? void 0 : r.value) === null || i === void 0 ? void 0 : i[e];
        return s ? s() : x(n, null);
      };
    }
  });
}
const vE = br("close", () => x("svg", {
  viewBox: "0 0 12 12",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": !0
}, x("g", {
  stroke: "none",
  "stroke-width": "1",
  fill: "none",
  "fill-rule": "evenodd"
}, x("g", {
  fill: "currentColor",
  "fill-rule": "nonzero"
}, x("path", {
  d: "M2.08859116,2.2156945 L2.14644661,2.14644661 C2.32001296,1.97288026 2.58943736,1.95359511 2.7843055,2.08859116 L2.85355339,2.14644661 L6,5.293 L9.14644661,2.14644661 C9.34170876,1.95118446 9.65829124,1.95118446 9.85355339,2.14644661 C10.0488155,2.34170876 10.0488155,2.65829124 9.85355339,2.85355339 L6.707,6 L9.85355339,9.14644661 C10.0271197,9.32001296 10.0464049,9.58943736 9.91140884,9.7843055 L9.85355339,9.85355339 C9.67998704,10.0271197 9.41056264,10.0464049 9.2156945,9.91140884 L9.14644661,9.85355339 L6,6.707 L2.85355339,9.85355339 C2.65829124,10.0488155 2.34170876,10.0488155 2.14644661,9.85355339 C1.95118446,9.65829124 1.95118446,9.34170876 2.14644661,9.14644661 L5.293,6 L2.14644661,2.85355339 C1.97288026,2.67998704 1.95359511,2.41056264 2.08859116,2.2156945 L2.14644661,2.14644661 L2.08859116,2.2156945 Z"
}))))), Wl = br("error", () => x("svg", {
  viewBox: "0 0 48 48",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg"
}, x("g", {
  stroke: "none",
  "stroke-width": "1",
  "fill-rule": "evenodd"
}, x("g", {
  "fill-rule": "nonzero"
}, x("path", {
  d: "M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M17.8838835,16.1161165 L17.7823881,16.0249942 C17.3266086,15.6583353 16.6733914,15.6583353 16.2176119,16.0249942 L16.1161165,16.1161165 L16.0249942,16.2176119 C15.6583353,16.6733914 15.6583353,17.3266086 16.0249942,17.7823881 L16.1161165,17.8838835 L22.233,24 L16.1161165,30.1161165 L16.0249942,30.2176119 C15.6583353,30.6733914 15.6583353,31.3266086 16.0249942,31.7823881 L16.1161165,31.8838835 L16.2176119,31.9750058 C16.6733914,32.3416647 17.3266086,32.3416647 17.7823881,31.9750058 L17.8838835,31.8838835 L24,25.767 L30.1161165,31.8838835 L30.2176119,31.9750058 C30.6733914,32.3416647 31.3266086,32.3416647 31.7823881,31.9750058 L31.8838835,31.8838835 L31.9750058,31.7823881 C32.3416647,31.3266086 32.3416647,30.6733914 31.9750058,30.2176119 L31.8838835,30.1161165 L25.767,24 L31.8838835,17.8838835 L31.9750058,17.7823881 C32.3416647,17.3266086 32.3416647,16.6733914 31.9750058,16.2176119 L31.8838835,16.1161165 L31.7823881,16.0249942 C31.3266086,15.6583353 30.6733914,15.6583353 30.2176119,16.0249942 L30.1161165,16.1161165 L24,22.233 L17.8838835,16.1161165 L17.7823881,16.0249942 L17.8838835,16.1161165 Z"
}))))), pi = br("info", () => x("svg", {
  viewBox: "0 0 28 28",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg"
}, x("g", {
  stroke: "none",
  "stroke-width": "1",
  "fill-rule": "evenodd"
}, x("g", {
  "fill-rule": "nonzero"
}, x("path", {
  d: "M14,2 C20.6274,2 26,7.37258 26,14 C26,20.6274 20.6274,26 14,26 C7.37258,26 2,20.6274 2,14 C2,7.37258 7.37258,2 14,2 Z M14,11 C13.4477,11 13,11.4477 13,12 L13,12 L13,20 C13,20.5523 13.4477,21 14,21 C14.5523,21 15,20.5523 15,20 L15,20 L15,12 C15,11.4477 14.5523,11 14,11 Z M14,6.75 C13.3096,6.75 12.75,7.30964 12.75,8 C12.75,8.69036 13.3096,9.25 14,9.25 C14.6904,9.25 15.25,8.69036 15.25,8 C15.25,7.30964 14.6904,6.75 14,6.75 Z"
}))))), Vl = br("success", () => x("svg", {
  viewBox: "0 0 48 48",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg"
}, x("g", {
  stroke: "none",
  "stroke-width": "1",
  "fill-rule": "evenodd"
}, x("g", {
  "fill-rule": "nonzero"
}, x("path", {
  d: "M24,4 C35.045695,4 44,12.954305 44,24 C44,35.045695 35.045695,44 24,44 C12.954305,44 4,35.045695 4,24 C4,12.954305 12.954305,4 24,4 Z M32.6338835,17.6161165 C32.1782718,17.1605048 31.4584514,17.1301307 30.9676119,17.5249942 L30.8661165,17.6161165 L20.75,27.732233 L17.1338835,24.1161165 C16.6457281,23.6279612 15.8542719,23.6279612 15.3661165,24.1161165 C14.9105048,24.5717282 14.8801307,25.2915486 15.2749942,25.7823881 L15.3661165,25.8838835 L19.8661165,30.3838835 C20.3217282,30.8394952 21.0415486,30.8698693 21.5323881,30.4750058 L21.6338835,30.3838835 L32.6338835,19.3838835 C33.1220388,18.8957281 33.1220388,18.1042719 32.6338835,17.6161165 Z"
}))))), Gl = br("warning", () => x("svg", {
  viewBox: "0 0 24 24",
  version: "1.1",
  xmlns: "http://www.w3.org/2000/svg"
}, x("g", {
  stroke: "none",
  "stroke-width": "1",
  "fill-rule": "evenodd"
}, x("g", {
  "fill-rule": "nonzero"
}, x("path", {
  d: "M12,2 C17.523,2 22,6.478 22,12 C22,17.522 17.523,22 12,22 C6.477,22 2,17.522 2,12 C2,6.478 6.477,2 12,2 Z M12.0018002,15.0037242 C11.450254,15.0037242 11.0031376,15.4508407 11.0031376,16.0023869 C11.0031376,16.553933 11.450254,17.0010495 12.0018002,17.0010495 C12.5533463,17.0010495 13.0004628,16.553933 13.0004628,16.0023869 C13.0004628,15.4508407 12.5533463,15.0037242 12.0018002,15.0037242 Z M11.99964,7 C11.4868042,7.00018474 11.0642719,7.38637706 11.0066858,7.8837365 L11,8.00036004 L11.0018003,13.0012393 L11.00857,13.117858 C11.0665141,13.6151758 11.4893244,14.0010638 12.0021602,14.0008793 C12.514996,14.0006946 12.9375283,13.6145023 12.9951144,13.1171428 L13.0018002,13.0005193 L13,7.99964009 L12.9932303,7.8830214 C12.9352861,7.38570354 12.5124758,6.99981552 11.99964,7 Z"
}))))), {
  cubicBezierEaseInOut: bE
} = to;
function gi({
  originalTransform: e = "",
  left: t = 0,
  top: n = 0,
  transition: o = `all .3s ${bE} !important`
} = {}) {
  return [L("&.icon-switch-transition-enter-from, &.icon-switch-transition-leave-to", {
    transform: `${e} scale(0.75)`,
    left: t,
    top: n,
    opacity: 0
  }), L("&.icon-switch-transition-enter-to, &.icon-switch-transition-leave-from", {
    transform: `scale(1) ${e}`,
    left: t,
    top: n,
    opacity: 1
  }), L("&.icon-switch-transition-enter-active, &.icon-switch-transition-leave-active", {
    transformOrigin: "center",
    position: "absolute",
    left: t,
    top: n,
    transition: o
  })];
}
const yE = V("base-close", `
 display: flex;
 align-items: center;
 justify-content: center;
 cursor: pointer;
 background-color: transparent;
 color: var(--n-close-icon-color);
 border-radius: var(--n-close-border-radius);
 height: var(--n-close-size);
 width: var(--n-close-size);
 font-size: var(--n-close-icon-size);
 outline: none;
 border: none;
 position: relative;
 padding: 0;
`, [K("absolute", `
 height: var(--n-close-icon-size);
 width: var(--n-close-icon-size);
 `), L("&::before", `
 content: "";
 position: absolute;
 width: var(--n-close-size);
 height: var(--n-close-size);
 left: 50%;
 top: 50%;
 transform: translateY(-50%) translateX(-50%);
 transition: inherit;
 border-radius: inherit;
 `), Ss("disabled", [L("&:hover", `
 color: var(--n-close-icon-color-hover);
 `), L("&:hover::before", `
 background-color: var(--n-close-color-hover);
 `), L("&:focus::before", `
 background-color: var(--n-close-color-hover);
 `), L("&:active", `
 color: var(--n-close-icon-color-pressed);
 `), L("&:active::before", `
 background-color: var(--n-close-color-pressed);
 `)]), K("disabled", `
 cursor: not-allowed;
 color: var(--n-close-icon-color-disabled);
 background-color: transparent;
 `), K("round", [L("&::before", `
 border-radius: 50%;
 `)])]), Vi = /* @__PURE__ */ de({
  name: "BaseClose",
  props: {
    isButtonTag: {
      type: Boolean,
      default: !0
    },
    clsPrefix: {
      type: String,
      required: !0
    },
    disabled: {
      type: Boolean,
      default: void 0
    },
    focusable: {
      type: Boolean,
      default: !0
    },
    round: Boolean,
    onClick: Function,
    absolute: Boolean
  },
  setup(e) {
    return Xi("-base-close", yE, /* @__PURE__ */ jt(e, "clsPrefix")), () => {
      const {
        clsPrefix: t,
        disabled: n,
        absolute: o,
        round: r,
        isButtonTag: i
      } = e;
      return x(i ? "button" : "div", {
        type: i ? "button" : void 0,
        tabindex: n || !e.focusable ? -1 : 0,
        "aria-disabled": n,
        "aria-label": "close",
        role: i ? void 0 : "button",
        disabled: n,
        class: [`${t}-base-close`, o && `${t}-base-close--absolute`, n && `${t}-base-close--disabled`, r && `${t}-base-close--round`],
        onMousedown: (l) => {
          e.focusable || l.preventDefault();
        },
        onClick: e.onClick
      }, x(Wi, {
        clsPrefix: t
      }, {
        default: () => x(vE, null)
      }));
    };
  }
}), Wd = /* @__PURE__ */ de({
  name: "FadeInExpandTransition",
  props: {
    appear: Boolean,
    group: Boolean,
    mode: String,
    onLeave: Function,
    onAfterLeave: Function,
    onAfterEnter: Function,
    width: Boolean,
    // reverse mode is only used in tree
    // it make it from expanded to collapsed after mounted
    reverse: Boolean
  },
  setup(e, {
    slots: t
  }) {
    function n(l) {
      e.width ? l.style.maxWidth = `${l.offsetWidth}px` : l.style.maxHeight = `${l.offsetHeight}px`, l.offsetWidth;
    }
    function o(l) {
      e.width ? l.style.maxWidth = "0" : l.style.maxHeight = "0", l.offsetWidth;
      const {
        onLeave: a
      } = e;
      a && a();
    }
    function r(l) {
      e.width ? l.style.maxWidth = "" : l.style.maxHeight = "";
      const {
        onAfterLeave: a
      } = e;
      a && a();
    }
    function i(l) {
      if (l.style.transition = "none", e.width) {
        const a = l.offsetWidth;
        l.style.maxWidth = "0", l.offsetWidth, l.style.transition = "", l.style.maxWidth = `${a}px`;
      } else if (e.reverse)
        l.style.maxHeight = `${l.offsetHeight}px`, l.offsetHeight, l.style.transition = "", l.style.maxHeight = "0";
      else {
        const a = l.offsetHeight;
        l.style.maxHeight = "0", l.offsetWidth, l.style.transition = "", l.style.maxHeight = `${a}px`;
      }
      l.offsetWidth;
    }
    function s(l) {
      var a;
      e.width ? l.style.maxWidth = "" : e.reverse || (l.style.maxHeight = ""), (a = e.onAfterEnter) === null || a === void 0 || a.call(e);
    }
    return () => {
      const {
        group: l,
        width: a,
        appear: c,
        mode: u
      } = e, f = l ? Wb : Pn, g = {
        name: a ? "fade-in-width-expand-transition" : "fade-in-height-expand-transition",
        appear: c,
        onEnter: i,
        onAfterEnter: s,
        onBeforeLeave: n,
        onLeave: o,
        onAfterLeave: r
      };
      return l || (g.mode = u), x(f, g, t);
    };
  }
}), CE = L([L("@keyframes rotator", `
 0% {
 -webkit-transform: rotate(0deg);
 transform: rotate(0deg);
 }
 100% {
 -webkit-transform: rotate(360deg);
 transform: rotate(360deg);
 }`), V("base-loading", `
 position: relative;
 line-height: 0;
 width: 1em;
 height: 1em;
 `, [q("transition-wrapper", `
 position: absolute;
 width: 100%;
 height: 100%;
 `, [gi()]), q("placeholder", `
 position: absolute;
 left: 50%;
 top: 50%;
 transform: translateX(-50%) translateY(-50%);
 `, [gi({
  left: "50%",
  top: "50%",
  originalTransform: "translateX(-50%) translateY(-50%)"
})]), q("container", `
 animation: rotator 3s linear infinite both;
 `, [q("icon", `
 height: 1em;
 width: 1em;
 `)])])]), Es = "1.6s", _E = {
  strokeWidth: {
    type: Number,
    default: 28
  },
  stroke: {
    type: String,
    default: void 0
  },
  scale: {
    type: Number,
    default: 1
  },
  radius: {
    type: Number,
    default: 100
  }
}, Vd = /* @__PURE__ */ de({
  name: "BaseLoading",
  props: Object.assign({
    clsPrefix: {
      type: String,
      required: !0
    },
    show: {
      type: Boolean,
      default: !0
    }
  }, _E),
  setup(e) {
    Xi("-base-loading", CE, /* @__PURE__ */ jt(e, "clsPrefix"));
  },
  render() {
    const {
      clsPrefix: e,
      radius: t,
      strokeWidth: n,
      stroke: o,
      scale: r
    } = this, i = t / r;
    return x("div", {
      class: `${e}-base-loading`,
      role: "img",
      "aria-label": "loading"
    }, x(Xl, null, {
      default: () => this.show ? x("div", {
        key: "icon",
        class: `${e}-base-loading__transition-wrapper`
      }, x("div", {
        class: `${e}-base-loading__container`
      }, x("svg", {
        class: `${e}-base-loading__icon`,
        viewBox: `0 0 ${2 * i} ${2 * i}`,
        xmlns: "http://www.w3.org/2000/svg",
        style: {
          color: o
        }
      }, x("g", null, x("animateTransform", {
        attributeName: "transform",
        type: "rotate",
        values: `0 ${i} ${i};270 ${i} ${i}`,
        begin: "0s",
        dur: Es,
        fill: "freeze",
        repeatCount: "indefinite"
      }), x("circle", {
        class: `${e}-base-loading__icon`,
        fill: "none",
        stroke: "currentColor",
        "stroke-width": n,
        "stroke-linecap": "round",
        cx: i,
        cy: i,
        r: t - n / 2,
        "stroke-dasharray": 5.67 * t,
        "stroke-dashoffset": 18.48 * t
      }, x("animateTransform", {
        attributeName: "transform",
        type: "rotate",
        values: `0 ${i} ${i};135 ${i} ${i};450 ${i} ${i}`,
        begin: "0s",
        dur: Es,
        fill: "freeze",
        repeatCount: "indefinite"
      }), x("animate", {
        attributeName: "stroke-dashoffset",
        values: `${5.67 * t};${1.42 * t};${5.67 * t}`,
        begin: "0s",
        dur: Es,
        fill: "freeze",
        repeatCount: "indefinite"
      })))))) : x("div", {
        key: "placeholder",
        class: `${e}-base-loading__placeholder`
      }, this.$slots)
    }));
  }
}), {
  cubicBezierEaseInOut: Wc
} = to;
function Kl({
  name: e = "fade-in",
  enterDuration: t = "0.2s",
  leaveDuration: n = "0.2s",
  enterCubicBezier: o = Wc,
  leaveCubicBezier: r = Wc
} = {}) {
  return [L(`&.${e}-transition-enter-active`, {
    transition: `all ${t} ${o}!important`
  }), L(`&.${e}-transition-leave-active`, {
    transition: `all ${n} ${r}!important`
  }), L(`&.${e}-transition-enter-from, &.${e}-transition-leave-to`, {
    opacity: 0
  }), L(`&.${e}-transition-leave-from, &.${e}-transition-enter-to`, {
    opacity: 1
  })];
}
const ne = {
  neutralBase: "#FFF",
  neutralInvertBase: "#000",
  neutralTextBase: "#000",
  neutralPopover: "#fff",
  neutralCard: "#fff",
  neutralModal: "#fff",
  neutralBody: "#fff",
  alpha1: "0.82",
  alpha2: "0.72",
  alpha3: "0.38",
  alpha4: "0.24",
  // disabled text, placeholder, icon
  alpha5: "0.18",
  // disabled placeholder
  alphaClose: "0.6",
  alphaDisabled: "0.5",
  alphaAvatar: "0.2",
  alphaProgressRail: ".08",
  alphaInput: "0",
  alphaScrollbar: "0.25",
  alphaScrollbarHover: "0.4",
  // primary
  primaryHover: "#36ad6a",
  primaryDefault: "#18a058",
  primaryActive: "#0c7a43",
  primarySuppl: "#36ad6a",
  // info
  infoHover: "#4098fc",
  infoDefault: "#2080f0",
  infoActive: "#1060c9",
  infoSuppl: "#4098fc",
  // error
  errorHover: "#de576d",
  errorDefault: "#d03050",
  errorActive: "#ab1f3f",
  errorSuppl: "#de576d",
  // warning
  warningHover: "#fcb040",
  warningDefault: "#f0a020",
  warningActive: "#c97c10",
  warningSuppl: "#fcb040",
  // success
  successHover: "#36ad6a",
  successDefault: "#18a058",
  successActive: "#0c7a43",
  successSuppl: "#36ad6a"
}, EE = On(ne.neutralBase), Gd = On(ne.neutralInvertBase), xE = `rgba(${Gd.slice(0, 3).join(", ")}, `;
function Vc(e) {
  return `${xE + String(e)})`;
}
function Ve(e) {
  const t = Array.from(Gd);
  return t[3] = Number(e), yl(EE, t);
}
const In = Object.assign(Object.assign({
  name: "common"
}, to), {
  baseColor: ne.neutralBase,
  // primary color
  primaryColor: ne.primaryDefault,
  primaryColorHover: ne.primaryHover,
  primaryColorPressed: ne.primaryActive,
  primaryColorSuppl: ne.primarySuppl,
  // info color
  infoColor: ne.infoDefault,
  infoColorHover: ne.infoHover,
  infoColorPressed: ne.infoActive,
  infoColorSuppl: ne.infoSuppl,
  // success color
  successColor: ne.successDefault,
  successColorHover: ne.successHover,
  successColorPressed: ne.successActive,
  successColorSuppl: ne.successSuppl,
  // warning color
  warningColor: ne.warningDefault,
  warningColorHover: ne.warningHover,
  warningColorPressed: ne.warningActive,
  warningColorSuppl: ne.warningSuppl,
  // error color
  errorColor: ne.errorDefault,
  errorColorHover: ne.errorHover,
  errorColorPressed: ne.errorActive,
  errorColorSuppl: ne.errorSuppl,
  // text color
  textColorBase: ne.neutralTextBase,
  textColor1: "rgb(31, 34, 37)",
  textColor2: "rgb(51, 54, 57)",
  textColor3: "rgb(118, 124, 130)",
  // textColor4: neutral(base.alpha4), // disabled, placeholder, icon
  // textColor5: neutral(base.alpha5),
  textColorDisabled: Ve(ne.alpha4),
  placeholderColor: Ve(ne.alpha4),
  placeholderColorDisabled: Ve(ne.alpha5),
  iconColor: Ve(ne.alpha4),
  iconColorHover: wr(Ve(ne.alpha4), {
    lightness: 0.75
  }),
  iconColorPressed: wr(Ve(ne.alpha4), {
    lightness: 0.9
  }),
  iconColorDisabled: Ve(ne.alpha5),
  opacity1: ne.alpha1,
  opacity2: ne.alpha2,
  opacity3: ne.alpha3,
  opacity4: ne.alpha4,
  opacity5: ne.alpha5,
  dividerColor: "rgb(239, 239, 245)",
  borderColor: "rgb(224, 224, 230)",
  // close
  closeIconColor: Ve(Number(ne.alphaClose)),
  closeIconColorHover: Ve(Number(ne.alphaClose)),
  closeIconColorPressed: Ve(Number(ne.alphaClose)),
  closeColorHover: "rgba(0, 0, 0, .09)",
  closeColorPressed: "rgba(0, 0, 0, .13)",
  // clear
  clearColor: Ve(ne.alpha4),
  clearColorHover: wr(Ve(ne.alpha4), {
    lightness: 0.75
  }),
  clearColorPressed: wr(Ve(ne.alpha4), {
    lightness: 0.9
  }),
  scrollbarColor: Vc(ne.alphaScrollbar),
  scrollbarColorHover: Vc(ne.alphaScrollbarHover),
  scrollbarWidth: "5px",
  scrollbarHeight: "5px",
  scrollbarBorderRadius: "5px",
  progressRailColor: Ve(ne.alphaProgressRail),
  railColor: "rgb(219, 219, 223)",
  popoverColor: ne.neutralPopover,
  tableColor: ne.neutralCard,
  cardColor: ne.neutralCard,
  modalColor: ne.neutralModal,
  bodyColor: ne.neutralBody,
  tagColor: "#eee",
  avatarColor: Ve(ne.alphaAvatar),
  invertedColor: "rgb(0, 20, 40)",
  inputColor: Ve(ne.alphaInput),
  codeColor: "rgb(244, 244, 248)",
  tabColor: "rgb(247, 247, 250)",
  actionColor: "rgb(250, 250, 252)",
  tableHeaderColor: "rgb(250, 250, 252)",
  hoverColor: "rgb(243, 243, 245)",
  // use color with alpha since it can be nested with header filter & sorter effect
  tableColorHover: "rgba(0, 0, 100, 0.03)",
  tableColorStriped: "rgba(0, 0, 100, 0.02)",
  pressedColor: "rgb(237, 237, 239)",
  opacityDisabled: ne.alphaDisabled,
  inputColorDisabled: "rgb(250, 250, 252)",
  // secondary button color
  // can also be used in tertiary button & quaternary button
  buttonColor2: "rgba(46, 51, 56, .05)",
  buttonColor2Hover: "rgba(46, 51, 56, .09)",
  buttonColor2Pressed: "rgba(46, 51, 56, .13)",
  boxShadow1: "0 1px 2px -2px rgba(0, 0, 0, .08), 0 3px 6px 0 rgba(0, 0, 0, .06), 0 5px 12px 4px rgba(0, 0, 0, .04)",
  boxShadow2: "0 3px 6px -4px rgba(0, 0, 0, .12), 0 6px 16px 0 rgba(0, 0, 0, .08), 0 9px 28px 8px rgba(0, 0, 0, .05)",
  boxShadow3: "0 6px 16px -9px rgba(0, 0, 0, .08), 0 9px 28px 0 rgba(0, 0, 0, .05), 0 12px 48px 16px rgba(0, 0, 0, .03)"
}), wE = {
  railInsetHorizontalBottom: "auto 2px 4px 2px",
  railInsetHorizontalTop: "4px 2px auto 2px",
  railInsetVerticalRight: "2px 4px 2px auto",
  railInsetVerticalLeft: "2px auto 2px 4px",
  railColor: "transparent"
};
function SE(e) {
  const {
    scrollbarColor: t,
    scrollbarColorHover: n,
    scrollbarHeight: o,
    scrollbarWidth: r,
    scrollbarBorderRadius: i
  } = e;
  return Object.assign(Object.assign({}, wE), {
    height: o,
    width: r,
    borderRadius: i,
    color: t,
    colorHover: n
  });
}
const ql = {
  name: "Scrollbar",
  common: In,
  self: SE
}, OE = V("scrollbar", `
 overflow: hidden;
 position: relative;
 z-index: auto;
 height: 100%;
 width: 100%;
`, [L(">", [V("scrollbar-container", `
 width: 100%;
 overflow: scroll;
 height: 100%;
 min-height: inherit;
 max-height: inherit;
 scrollbar-width: none;
 `, [L("&::-webkit-scrollbar, &::-webkit-scrollbar-track-piece, &::-webkit-scrollbar-thumb", `
 width: 0;
 height: 0;
 display: none;
 `), L(">", [
  // We can't set overflow hidden since it affects positioning.
  V("scrollbar-content", `
 box-sizing: border-box;
 min-width: 100%;
 `)
])])]), L(">, +", [V("scrollbar-rail", `
 position: absolute;
 pointer-events: none;
 user-select: none;
 background: var(--n-scrollbar-rail-color);
 -webkit-user-select: none;
 `, [K("horizontal", `
 height: var(--n-scrollbar-height);
 `, [L(">", [q("scrollbar", `
 height: var(--n-scrollbar-height);
 border-radius: var(--n-scrollbar-border-radius);
 right: 0;
 `)])]), K("horizontal--top", `
 top: var(--n-scrollbar-rail-top-horizontal-top); 
 right: var(--n-scrollbar-rail-right-horizontal-top); 
 bottom: var(--n-scrollbar-rail-bottom-horizontal-top); 
 left: var(--n-scrollbar-rail-left-horizontal-top); 
 `), K("horizontal--bottom", `
 top: var(--n-scrollbar-rail-top-horizontal-bottom); 
 right: var(--n-scrollbar-rail-right-horizontal-bottom); 
 bottom: var(--n-scrollbar-rail-bottom-horizontal-bottom); 
 left: var(--n-scrollbar-rail-left-horizontal-bottom); 
 `), K("vertical", `
 width: var(--n-scrollbar-width);
 `, [L(">", [q("scrollbar", `
 width: var(--n-scrollbar-width);
 border-radius: var(--n-scrollbar-border-radius);
 bottom: 0;
 `)])]), K("vertical--left", `
 top: var(--n-scrollbar-rail-top-vertical-left); 
 right: var(--n-scrollbar-rail-right-vertical-left); 
 bottom: var(--n-scrollbar-rail-bottom-vertical-left); 
 left: var(--n-scrollbar-rail-left-vertical-left); 
 `), K("vertical--right", `
 top: var(--n-scrollbar-rail-top-vertical-right); 
 right: var(--n-scrollbar-rail-right-vertical-right); 
 bottom: var(--n-scrollbar-rail-bottom-vertical-right); 
 left: var(--n-scrollbar-rail-left-vertical-right); 
 `), K("disabled", [L(">", [q("scrollbar", "pointer-events: none;")])]), L(">", [q("scrollbar", `
 z-index: 1;
 position: absolute;
 cursor: pointer;
 pointer-events: all;
 background-color: var(--n-scrollbar-color);
 transition: background-color .2s var(--n-scrollbar-bezier);
 `, [Kl(), L("&:hover", "background-color: var(--n-scrollbar-color-hover);")])])])])]), TE = Object.assign(Object.assign({}, We.props), {
  duration: {
    type: Number,
    default: 0
  },
  scrollable: {
    type: Boolean,
    default: !0
  },
  xScrollable: Boolean,
  trigger: {
    type: String,
    default: "hover"
  },
  useUnifiedContainer: Boolean,
  triggerDisplayManually: Boolean,
  // If container is set, resize observer won't not attached
  container: Function,
  content: Function,
  containerClass: String,
  containerStyle: [String, Object],
  contentClass: [String, Array],
  contentStyle: [String, Object],
  horizontalRailStyle: [String, Object],
  verticalRailStyle: [String, Object],
  onScroll: Function,
  onWheel: Function,
  onResize: Function,
  internalOnUpdateScrollLeft: Function,
  internalHoistYRail: Boolean,
  internalExposeWidthCssVar: Boolean,
  yPlacement: {
    type: String,
    default: "right"
  },
  xPlacement: {
    type: String,
    default: "bottom"
  }
}), Gi = /* @__PURE__ */ de({
  name: "Scrollbar",
  props: TE,
  inheritAttrs: !1,
  setup(e) {
    const {
      mergedClsPrefixRef: t,
      inlineThemeDisabled: n,
      mergedRtlRef: o
    } = Dt(e), r = wo("Scrollbar", o, t), i = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), a = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(null), u = /* @__PURE__ */ ee(null), f = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(null), h = /* @__PURE__ */ ee(null), p = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), b = /* @__PURE__ */ ee(0), y = /* @__PURE__ */ ee(0), E = /* @__PURE__ */ ee(!1), A = /* @__PURE__ */ ee(!1);
    let T = !1, w = !1, P, _, m = 0, O = 0, N = 0, z = 0;
    const I = v0(), G = We("Scrollbar", "-scrollbar", OE, ql, e, t), ie = Z(() => {
      const {
        value: k
      } = g, {
        value: J
      } = u, {
        value: ae
      } = p;
      return k === null || J === null || ae === null ? 0 : Math.min(k, ae * k / J + ha(G.value.self.width) * 1.5);
    }), ce = Z(() => `${ie.value}px`), se = Z(() => {
      const {
        value: k
      } = h, {
        value: J
      } = f, {
        value: ae
      } = d;
      return k === null || J === null || ae === null ? 0 : ae * k / J + ha(G.value.self.height) * 1.5;
    }), te = Z(() => `${se.value}px`), W = Z(() => {
      const {
        value: k
      } = g, {
        value: J
      } = b, {
        value: ae
      } = u, {
        value: Oe
      } = p;
      if (k === null || ae === null || Oe === null)
        return 0;
      {
        const ke = ae - k;
        return ke ? J / ke * (Oe - ie.value) : 0;
      }
    }), Ee = Z(() => `${W.value}px`), Ae = Z(() => {
      const {
        value: k
      } = h, {
        value: J
      } = y, {
        value: ae
      } = f, {
        value: Oe
      } = d;
      if (k === null || ae === null || Oe === null)
        return 0;
      {
        const ke = ae - k;
        return ke ? J / ke * (Oe - se.value) : 0;
      }
    }), ve = Z(() => `${Ae.value}px`), Re = Z(() => {
      const {
        value: k
      } = g, {
        value: J
      } = u;
      return k !== null && J !== null && J > k;
    }), ot = Z(() => {
      const {
        value: k
      } = h, {
        value: J
      } = f;
      return k !== null && J !== null && J > k;
    }), Je = Z(() => {
      const {
        trigger: k
      } = e;
      return k === "none" || E.value;
    }), Zt = Z(() => {
      const {
        trigger: k
      } = e;
      return k === "none" || A.value;
    }), Qe = Z(() => {
      const {
        container: k
      } = e;
      return k ? k() : s.value;
    }), Ce = Z(() => {
      const {
        content: k
      } = e;
      return k ? k() : l.value;
    }), $t = (k, J) => {
      if (!e.scrollable) return;
      if (typeof k == "number") {
        S(k, J ?? 0, 0, !1, "auto");
        return;
      }
      const {
        left: ae,
        top: Oe,
        index: ke,
        elSize: it,
        position: Ot,
        behavior: De,
        el: mt,
        debounce: gn = !0
      } = k;
      (ae !== void 0 || Oe !== void 0) && S(ae ?? 0, Oe ?? 0, 0, !1, De), mt !== void 0 ? S(0, mt.offsetTop, mt.offsetHeight, gn, De) : ke !== void 0 && it !== void 0 ? S(0, ke * it, it, gn, De) : Ot === "bottom" ? S(0, Number.MAX_SAFE_INTEGER, 0, !1, De) : Ot === "top" && S(0, 0, 0, !1, De);
    }, wt = w0(() => {
      e.container || $t({
        top: b.value,
        left: y.value
      });
    }), he = () => {
      wt.isDeactivated || ue();
    }, v = (k) => {
      if (wt.isDeactivated) return;
      const {
        onResize: J
      } = e;
      J && J(k), ue();
    }, C = (k, J) => {
      if (!e.scrollable) return;
      const {
        value: ae
      } = Qe;
      ae && (typeof k == "object" ? ae.scrollBy(k) : ae.scrollBy(k, J || 0));
    };
    function S(k, J, ae, Oe, ke) {
      const {
        value: it
      } = Qe;
      if (it) {
        if (Oe) {
          const {
            scrollTop: Ot,
            offsetHeight: De
          } = it;
          if (J > Ot) {
            J + ae <= Ot + De || it.scrollTo({
              left: k,
              top: J + ae - De,
              behavior: ke
            });
            return;
          }
        }
        it.scrollTo({
          left: k,
          top: J,
          behavior: ke
        });
      }
    }
    function M() {
      H(), $(), ue();
    }
    function R() {
      F();
    }
    function F() {
      U(), j();
    }
    function U() {
      _ !== void 0 && window.clearTimeout(_), _ = window.setTimeout(() => {
        A.value = !1;
      }, e.duration);
    }
    function j() {
      P !== void 0 && window.clearTimeout(P), P = window.setTimeout(() => {
        E.value = !1;
      }, e.duration);
    }
    function H() {
      P !== void 0 && window.clearTimeout(P), E.value = !0;
    }
    function $() {
      _ !== void 0 && window.clearTimeout(_), A.value = !0;
    }
    function X(k) {
      const {
        onScroll: J
      } = e;
      J && J(k), B();
    }
    function B() {
      const {
        value: k
      } = Qe;
      k && (b.value = k.scrollTop, y.value = k.scrollLeft * (r != null && r.value ? -1 : 1));
    }
    function Y() {
      const {
        value: k
      } = Ce;
      k && (u.value = k.offsetHeight, f.value = k.offsetWidth);
      const {
        value: J
      } = Qe;
      J && (g.value = J.offsetHeight, h.value = J.offsetWidth);
      const {
        value: ae
      } = c, {
        value: Oe
      } = a;
      ae && (d.value = ae.offsetWidth), Oe && (p.value = Oe.offsetHeight);
    }
    function oe() {
      const {
        value: k
      } = Qe;
      k && (b.value = k.scrollTop, y.value = k.scrollLeft * (r != null && r.value ? -1 : 1), g.value = k.offsetHeight, h.value = k.offsetWidth, u.value = k.scrollHeight, f.value = k.scrollWidth);
      const {
        value: J
      } = c, {
        value: ae
      } = a;
      J && (d.value = J.offsetWidth), ae && (p.value = ae.offsetHeight);
    }
    function ue() {
      e.scrollable && (e.useUnifiedContainer ? oe() : (Y(), B()));
    }
    function be(k) {
      var J;
      return !(!((J = i.value) === null || J === void 0) && J.contains(pl(k)));
    }
    function ye(k) {
      k.preventDefault(), k.stopPropagation(), w = !0, nt("mousemove", window, Ie, !0), nt("mouseup", window, Fe, !0), O = y.value, N = r != null && r.value ? window.innerWidth - k.clientX : k.clientX;
    }
    function Ie(k) {
      if (!w) return;
      P !== void 0 && window.clearTimeout(P), _ !== void 0 && window.clearTimeout(_);
      const {
        value: J
      } = h, {
        value: ae
      } = f, {
        value: Oe
      } = se;
      if (J === null || ae === null) return;
      const it = (r != null && r.value ? window.innerWidth - k.clientX - N : k.clientX - N) * (ae - J) / (J - Oe), Ot = ae - J;
      let De = O + it;
      De = Math.min(Ot, De), De = Math.max(De, 0);
      const {
        value: mt
      } = Qe;
      if (mt) {
        mt.scrollLeft = De * (r != null && r.value ? -1 : 1);
        const {
          internalOnUpdateScrollLeft: gn
        } = e;
        gn && gn(De);
      }
    }
    function Fe(k) {
      k.preventDefault(), k.stopPropagation(), je("mousemove", window, Ie, !0), je("mouseup", window, Fe, !0), w = !1, ue(), be(k) && F();
    }
    function at(k) {
      k.preventDefault(), k.stopPropagation(), T = !0, nt("mousemove", window, rt, !0), nt("mouseup", window, ct, !0), m = b.value, z = k.clientY;
    }
    function rt(k) {
      if (!T) return;
      P !== void 0 && window.clearTimeout(P), _ !== void 0 && window.clearTimeout(_);
      const {
        value: J
      } = g, {
        value: ae
      } = u, {
        value: Oe
      } = ie;
      if (J === null || ae === null) return;
      const it = (k.clientY - z) * (ae - J) / (J - Oe), Ot = ae - J;
      let De = m + it;
      De = Math.min(Ot, De), De = Math.max(De, 0);
      const {
        value: mt
      } = Qe;
      mt && (mt.scrollTop = De);
    }
    function ct(k) {
      k.preventDefault(), k.stopPropagation(), je("mousemove", window, rt, !0), je("mouseup", window, ct, !0), T = !1, ue(), be(k) && F();
    }
    Ai(() => {
      const {
        value: k
      } = ot, {
        value: J
      } = Re, {
        value: ae
      } = t, {
        value: Oe
      } = c, {
        value: ke
      } = a;
      Oe && (k ? Oe.classList.remove(`${ae}-scrollbar-rail--disabled`) : Oe.classList.add(`${ae}-scrollbar-rail--disabled`)), ke && (J ? ke.classList.remove(`${ae}-scrollbar-rail--disabled`) : ke.classList.add(`${ae}-scrollbar-rail--disabled`));
    }), hn(() => {
      e.container || ue();
    }), It(() => {
      P !== void 0 && window.clearTimeout(P), _ !== void 0 && window.clearTimeout(_), je("mousemove", window, rt, !0), je("mouseup", window, ct, !0);
    });
    const So = Z(() => {
      const {
        common: {
          cubicBezierEaseInOut: k
        },
        self: {
          color: J,
          colorHover: ae,
          height: Oe,
          width: ke,
          borderRadius: it,
          railInsetHorizontalTop: Ot,
          railInsetHorizontalBottom: De,
          railInsetVerticalRight: mt,
          railInsetVerticalLeft: gn,
          railColor: Sh
        }
      } = G.value, {
        top: Oh,
        right: Th,
        bottom: Ph,
        left: Ah
      } = En(Ot), {
        top: Rh,
        right: Ih,
        bottom: Dh,
        left: $h
      } = En(De), {
        top: Fh,
        right: Lh,
        bottom: Mh,
        left: Nh
      } = En(r != null && r.value ? Tc(mt) : mt), {
        top: Bh,
        right: kh,
        bottom: Hh,
        left: zh
      } = En(r != null && r.value ? Tc(gn) : gn);
      return {
        "--n-scrollbar-bezier": k,
        "--n-scrollbar-color": J,
        "--n-scrollbar-color-hover": ae,
        "--n-scrollbar-border-radius": it,
        "--n-scrollbar-width": ke,
        "--n-scrollbar-height": Oe,
        "--n-scrollbar-rail-top-horizontal-top": Oh,
        "--n-scrollbar-rail-right-horizontal-top": Th,
        "--n-scrollbar-rail-bottom-horizontal-top": Ph,
        "--n-scrollbar-rail-left-horizontal-top": Ah,
        "--n-scrollbar-rail-top-horizontal-bottom": Rh,
        "--n-scrollbar-rail-right-horizontal-bottom": Ih,
        "--n-scrollbar-rail-bottom-horizontal-bottom": Dh,
        "--n-scrollbar-rail-left-horizontal-bottom": $h,
        "--n-scrollbar-rail-top-vertical-right": Fh,
        "--n-scrollbar-rail-right-vertical-right": Lh,
        "--n-scrollbar-rail-bottom-vertical-right": Mh,
        "--n-scrollbar-rail-left-vertical-right": Nh,
        "--n-scrollbar-rail-top-vertical-left": Bh,
        "--n-scrollbar-rail-right-vertical-left": kh,
        "--n-scrollbar-rail-bottom-vertical-left": Hh,
        "--n-scrollbar-rail-left-vertical-left": zh,
        "--n-scrollbar-rail-color": Sh
      };
    }), Le = n ? Rn("scrollbar", void 0, So, e) : void 0;
    return Object.assign(Object.assign({}, {
      scrollTo: $t,
      scrollBy: C,
      sync: ue,
      syncUnifiedContainer: oe,
      handleMouseEnterWrapper: M,
      handleMouseLeaveWrapper: R
    }), {
      mergedClsPrefix: t,
      rtlEnabled: r,
      containerScrollTop: b,
      wrapperRef: i,
      containerRef: s,
      contentRef: l,
      yRailRef: a,
      xRailRef: c,
      needYBar: Re,
      needXBar: ot,
      yBarSizePx: ce,
      xBarSizePx: te,
      yBarTopPx: Ee,
      xBarLeftPx: ve,
      isShowXBar: Je,
      isShowYBar: Zt,
      isIos: I,
      handleScroll: X,
      handleContentResize: he,
      handleContainerResize: v,
      handleYScrollMouseDown: at,
      handleXScrollMouseDown: ye,
      containerWidth: h,
      cssVars: n ? void 0 : So,
      themeClass: Le == null ? void 0 : Le.themeClass,
      onRender: Le == null ? void 0 : Le.onRender
    });
  },
  render() {
    var e;
    const {
      $slots: t,
      mergedClsPrefix: n,
      triggerDisplayManually: o,
      rtlEnabled: r,
      internalHoistYRail: i,
      yPlacement: s,
      xPlacement: l,
      xScrollable: a
    } = this;
    if (!this.scrollable) return (e = t.default) === null || e === void 0 ? void 0 : e.call(t);
    const c = this.trigger === "none", u = (h, p) => x("div", {
      ref: "yRailRef",
      class: [`${n}-scrollbar-rail`, `${n}-scrollbar-rail--vertical`, `${n}-scrollbar-rail--vertical--${s}`, h],
      "data-scrollbar-rail": !0,
      style: [p || "", this.verticalRailStyle],
      "aria-hidden": !0
    }, x(c ? Ac : Pn, c ? null : {
      name: "fade-in-transition"
    }, {
      default: () => this.needYBar && this.isShowYBar && !this.isIos ? x("div", {
        class: `${n}-scrollbar-rail__scrollbar`,
        style: {
          height: this.yBarSizePx,
          top: this.yBarTopPx
        },
        onMousedown: this.handleYScrollMouseDown
      }) : null
    })), f = () => {
      var h, p;
      return (h = this.onRender) === null || h === void 0 || h.call(this), x("div", $l(this.$attrs, {
        role: "none",
        ref: "wrapperRef",
        class: [`${n}-scrollbar`, this.themeClass, r && `${n}-scrollbar--rtl`],
        style: this.cssVars,
        onMouseenter: o ? void 0 : this.handleMouseEnterWrapper,
        onMouseleave: o ? void 0 : this.handleMouseLeaveWrapper
      }), [this.container ? (p = t.default) === null || p === void 0 ? void 0 : p.call(t) : x("div", {
        role: "none",
        ref: "containerRef",
        class: [`${n}-scrollbar-container`, this.containerClass],
        style: [this.containerStyle, this.internalExposeWidthCssVar ? {
          "--n-scrollbar-current-width": pm(this.containerWidth)
        } : void 0],
        onScroll: this.handleScroll,
        onWheel: this.onWheel
      }, x(Sc, {
        onResize: this.handleContentResize
      }, {
        default: () => x("div", {
          ref: "contentRef",
          role: "none",
          style: [{
            width: this.xScrollable ? "fit-content" : null
          }, this.contentStyle],
          class: [`${n}-scrollbar-content`, this.contentClass]
        }, t)
      })), i ? null : u(void 0, void 0), a && x("div", {
        ref: "xRailRef",
        class: [`${n}-scrollbar-rail`, `${n}-scrollbar-rail--horizontal`, `${n}-scrollbar-rail--horizontal--${l}`],
        style: this.horizontalRailStyle,
        "data-scrollbar-rail": !0,
        "aria-hidden": !0
      }, x(c ? Ac : Pn, c ? null : {
        name: "fade-in-transition"
      }, {
        default: () => this.needXBar && this.isShowXBar && !this.isIos ? x("div", {
          class: `${n}-scrollbar-rail__scrollbar`,
          style: {
            width: this.xBarSizePx,
            right: r ? this.xBarLeftPx : void 0,
            left: r ? void 0 : this.xBarLeftPx
          },
          onMousedown: this.handleXScrollMouseDown
        }) : null
      }))]);
    }, g = this.container ? f() : x(Sc, {
      onResize: this.handleContainerResize
    }, {
      default: f
    });
    return i ? x(we, null, g, u(this.themeClass, this.cssVars)) : g;
  }
}), _1 = Gi, {
  cubicBezierEaseIn: Gc,
  cubicBezierEaseOut: Kc
} = to;
function PE({
  transformOrigin: e = "inherit",
  duration: t = ".2s",
  enterScale: n = ".9",
  originalTransform: o = "",
  originalTransition: r = ""
} = {}) {
  return [L("&.fade-in-scale-up-transition-leave-active", {
    transformOrigin: e,
    transition: `opacity ${t} ${Gc}, transform ${t} ${Gc} ${r && `,${r}`}`
  }), L("&.fade-in-scale-up-transition-enter-active", {
    transformOrigin: e,
    transition: `opacity ${t} ${Kc}, transform ${t} ${Kc} ${r && `,${r}`}`
  }), L("&.fade-in-scale-up-transition-enter-from, &.fade-in-scale-up-transition-leave-to", {
    opacity: 0,
    transform: `${o} scale(${n})`
  }), L("&.fade-in-scale-up-transition-leave-from, &.fade-in-scale-up-transition-enter-to", {
    opacity: 1,
    transform: `${o} scale(1)`
  })];
}
const {
  cubicBezierEaseInOut: vn
} = to;
function AE({
  duration: e = ".2s",
  delay: t = ".1s"
} = {}) {
  return [L("&.fade-in-width-expand-transition-leave-from, &.fade-in-width-expand-transition-enter-to", {
    opacity: 1
  }), L("&.fade-in-width-expand-transition-leave-to, &.fade-in-width-expand-transition-enter-from", `
 opacity: 0!important;
 margin-left: 0!important;
 margin-right: 0!important;
 `), L("&.fade-in-width-expand-transition-leave-active", `
 overflow: hidden;
 transition:
 opacity ${e} ${vn},
 max-width ${e} ${vn} ${t},
 margin-left ${e} ${vn} ${t},
 margin-right ${e} ${vn} ${t};
 `), L("&.fade-in-width-expand-transition-enter-active", `
 overflow: hidden;
 transition:
 opacity ${e} ${vn} ${t},
 max-width ${e} ${vn},
 margin-left ${e} ${vn},
 margin-right ${e} ${vn};
 `)];
}
const RE = V("base-wave", `
 position: absolute;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 border-radius: inherit;
`), IE = /* @__PURE__ */ de({
  name: "BaseWave",
  props: {
    clsPrefix: {
      type: String,
      required: !0
    }
  },
  setup(e) {
    Xi("-base-wave", RE, /* @__PURE__ */ jt(e, "clsPrefix"));
    const t = /* @__PURE__ */ ee(null), n = /* @__PURE__ */ ee(!1);
    let o = null;
    return It(() => {
      o !== null && window.clearTimeout(o);
    }), {
      active: n,
      selfRef: t,
      play() {
        o !== null && (window.clearTimeout(o), n.value = !1, o = null), Ct(() => {
          var r;
          (r = t.value) === null || r === void 0 || r.offsetHeight, n.value = !0, o = window.setTimeout(() => {
            n.value = !1, o = null;
          }, 1e3);
        });
      }
    };
  },
  render() {
    const {
      clsPrefix: e
    } = this;
    return x("div", {
      ref: "selfRef",
      "aria-hidden": !0,
      class: [`${e}-base-wave`, this.active && `${e}-base-wave--active`]
    });
  }
}), {
  cubicBezierEaseInOut: Mt,
  cubicBezierEaseOut: DE,
  cubicBezierEaseIn: $E
} = to;
function FE({
  overflow: e = "hidden",
  duration: t = ".3s",
  originalTransition: n = "",
  leavingDelay: o = "0s",
  foldPadding: r = !1,
  enterToProps: i = void 0,
  leaveToProps: s = void 0,
  reverse: l = !1
} = {}) {
  const a = l ? "leave" : "enter", c = l ? "enter" : "leave";
  return [L(`&.fade-in-height-expand-transition-${c}-from,
 &.fade-in-height-expand-transition-${a}-to`, Object.assign(Object.assign({}, i), {
    opacity: 1
  })), L(`&.fade-in-height-expand-transition-${c}-to,
 &.fade-in-height-expand-transition-${a}-from`, Object.assign(Object.assign({}, s), {
    opacity: 0,
    marginTop: "0 !important",
    marginBottom: "0 !important",
    paddingTop: r ? "0 !important" : void 0,
    paddingBottom: r ? "0 !important" : void 0
  })), L(`&.fade-in-height-expand-transition-${c}-active`, `
 overflow: ${e};
 transition:
 max-height ${t} ${Mt} ${o},
 opacity ${t} ${DE} ${o},
 margin-top ${t} ${Mt} ${o},
 margin-bottom ${t} ${Mt} ${o},
 padding-top ${t} ${Mt} ${o},
 padding-bottom ${t} ${Mt} ${o}
 ${n ? `,${n}` : ""}
 `), L(`&.fade-in-height-expand-transition-${a}-active`, `
 overflow: ${e};
 transition:
 max-height ${t} ${Mt},
 opacity ${t} ${$E},
 margin-top ${t} ${Mt},
 margin-bottom ${t} ${Mt},
 padding-top ${t} ${Mt},
 padding-bottom ${t} ${Mt}
 ${n ? `,${n}` : ""}
 `)];
}
const LE = bo && "chrome" in window;
bo && navigator.userAgent.includes("Firefox");
const ME = bo && navigator.userAgent.includes("Safari") && !LE;
function Mn(e) {
  return yl(e, [255, 255, 255, 0.16]);
}
function Mr(e) {
  return yl(e, [0, 0, 0, 0.12]);
}
const NE = "n-button-group", BE = {
  paddingTiny: "0 6px",
  paddingSmall: "0 10px",
  paddingMedium: "0 14px",
  paddingLarge: "0 18px",
  paddingRoundTiny: "0 10px",
  paddingRoundSmall: "0 14px",
  paddingRoundMedium: "0 18px",
  paddingRoundLarge: "0 22px",
  iconMarginTiny: "6px",
  iconMarginSmall: "6px",
  iconMarginMedium: "6px",
  iconMarginLarge: "6px",
  iconSizeTiny: "14px",
  iconSizeSmall: "18px",
  iconSizeMedium: "18px",
  iconSizeLarge: "20px",
  rippleDuration: ".6s"
};
function kE(e) {
  const {
    heightTiny: t,
    heightSmall: n,
    heightMedium: o,
    heightLarge: r,
    borderRadius: i,
    fontSizeTiny: s,
    fontSizeSmall: l,
    fontSizeMedium: a,
    fontSizeLarge: c,
    opacityDisabled: u,
    textColor2: f,
    textColor3: g,
    primaryColorHover: h,
    primaryColorPressed: p,
    borderColor: d,
    primaryColor: b,
    baseColor: y,
    infoColor: E,
    infoColorHover: A,
    infoColorPressed: T,
    successColor: w,
    successColorHover: P,
    successColorPressed: _,
    warningColor: m,
    warningColorHover: O,
    warningColorPressed: N,
    errorColor: z,
    errorColorHover: I,
    errorColorPressed: G,
    fontWeight: ie,
    buttonColor2: ce,
    buttonColor2Hover: se,
    buttonColor2Pressed: te,
    fontWeightStrong: W
  } = e;
  return Object.assign(Object.assign({}, BE), {
    heightTiny: t,
    heightSmall: n,
    heightMedium: o,
    heightLarge: r,
    borderRadiusTiny: i,
    borderRadiusSmall: i,
    borderRadiusMedium: i,
    borderRadiusLarge: i,
    fontSizeTiny: s,
    fontSizeSmall: l,
    fontSizeMedium: a,
    fontSizeLarge: c,
    opacityDisabled: u,
    // secondary
    colorOpacitySecondary: "0.16",
    colorOpacitySecondaryHover: "0.22",
    colorOpacitySecondaryPressed: "0.28",
    colorSecondary: ce,
    colorSecondaryHover: se,
    colorSecondaryPressed: te,
    // tertiary
    colorTertiary: ce,
    colorTertiaryHover: se,
    colorTertiaryPressed: te,
    // quaternary
    colorQuaternary: "#0000",
    colorQuaternaryHover: se,
    colorQuaternaryPressed: te,
    // default type
    color: "#0000",
    colorHover: "#0000",
    colorPressed: "#0000",
    colorFocus: "#0000",
    colorDisabled: "#0000",
    textColor: f,
    textColorTertiary: g,
    textColorHover: h,
    textColorPressed: p,
    textColorFocus: h,
    textColorDisabled: f,
    textColorText: f,
    textColorTextHover: h,
    textColorTextPressed: p,
    textColorTextFocus: h,
    textColorTextDisabled: f,
    textColorGhost: f,
    textColorGhostHover: h,
    textColorGhostPressed: p,
    textColorGhostFocus: h,
    textColorGhostDisabled: f,
    border: `1px solid ${d}`,
    borderHover: `1px solid ${h}`,
    borderPressed: `1px solid ${p}`,
    borderFocus: `1px solid ${h}`,
    borderDisabled: `1px solid ${d}`,
    rippleColor: b,
    // primary
    colorPrimary: b,
    colorHoverPrimary: h,
    colorPressedPrimary: p,
    colorFocusPrimary: h,
    colorDisabledPrimary: b,
    textColorPrimary: y,
    textColorHoverPrimary: y,
    textColorPressedPrimary: y,
    textColorFocusPrimary: y,
    textColorDisabledPrimary: y,
    textColorTextPrimary: b,
    textColorTextHoverPrimary: h,
    textColorTextPressedPrimary: p,
    textColorTextFocusPrimary: h,
    textColorTextDisabledPrimary: f,
    textColorGhostPrimary: b,
    textColorGhostHoverPrimary: h,
    textColorGhostPressedPrimary: p,
    textColorGhostFocusPrimary: h,
    textColorGhostDisabledPrimary: b,
    borderPrimary: `1px solid ${b}`,
    borderHoverPrimary: `1px solid ${h}`,
    borderPressedPrimary: `1px solid ${p}`,
    borderFocusPrimary: `1px solid ${h}`,
    borderDisabledPrimary: `1px solid ${b}`,
    rippleColorPrimary: b,
    // info
    colorInfo: E,
    colorHoverInfo: A,
    colorPressedInfo: T,
    colorFocusInfo: A,
    colorDisabledInfo: E,
    textColorInfo: y,
    textColorHoverInfo: y,
    textColorPressedInfo: y,
    textColorFocusInfo: y,
    textColorDisabledInfo: y,
    textColorTextInfo: E,
    textColorTextHoverInfo: A,
    textColorTextPressedInfo: T,
    textColorTextFocusInfo: A,
    textColorTextDisabledInfo: f,
    textColorGhostInfo: E,
    textColorGhostHoverInfo: A,
    textColorGhostPressedInfo: T,
    textColorGhostFocusInfo: A,
    textColorGhostDisabledInfo: E,
    borderInfo: `1px solid ${E}`,
    borderHoverInfo: `1px solid ${A}`,
    borderPressedInfo: `1px solid ${T}`,
    borderFocusInfo: `1px solid ${A}`,
    borderDisabledInfo: `1px solid ${E}`,
    rippleColorInfo: E,
    // success
    colorSuccess: w,
    colorHoverSuccess: P,
    colorPressedSuccess: _,
    colorFocusSuccess: P,
    colorDisabledSuccess: w,
    textColorSuccess: y,
    textColorHoverSuccess: y,
    textColorPressedSuccess: y,
    textColorFocusSuccess: y,
    textColorDisabledSuccess: y,
    textColorTextSuccess: w,
    textColorTextHoverSuccess: P,
    textColorTextPressedSuccess: _,
    textColorTextFocusSuccess: P,
    textColorTextDisabledSuccess: f,
    textColorGhostSuccess: w,
    textColorGhostHoverSuccess: P,
    textColorGhostPressedSuccess: _,
    textColorGhostFocusSuccess: P,
    textColorGhostDisabledSuccess: w,
    borderSuccess: `1px solid ${w}`,
    borderHoverSuccess: `1px solid ${P}`,
    borderPressedSuccess: `1px solid ${_}`,
    borderFocusSuccess: `1px solid ${P}`,
    borderDisabledSuccess: `1px solid ${w}`,
    rippleColorSuccess: w,
    // warning
    colorWarning: m,
    colorHoverWarning: O,
    colorPressedWarning: N,
    colorFocusWarning: O,
    colorDisabledWarning: m,
    textColorWarning: y,
    textColorHoverWarning: y,
    textColorPressedWarning: y,
    textColorFocusWarning: y,
    textColorDisabledWarning: y,
    textColorTextWarning: m,
    textColorTextHoverWarning: O,
    textColorTextPressedWarning: N,
    textColorTextFocusWarning: O,
    textColorTextDisabledWarning: f,
    textColorGhostWarning: m,
    textColorGhostHoverWarning: O,
    textColorGhostPressedWarning: N,
    textColorGhostFocusWarning: O,
    textColorGhostDisabledWarning: m,
    borderWarning: `1px solid ${m}`,
    borderHoverWarning: `1px solid ${O}`,
    borderPressedWarning: `1px solid ${N}`,
    borderFocusWarning: `1px solid ${O}`,
    borderDisabledWarning: `1px solid ${m}`,
    rippleColorWarning: m,
    // error
    colorError: z,
    colorHoverError: I,
    colorPressedError: G,
    colorFocusError: I,
    colorDisabledError: z,
    textColorError: y,
    textColorHoverError: y,
    textColorPressedError: y,
    textColorFocusError: y,
    textColorDisabledError: y,
    textColorTextError: z,
    textColorTextHoverError: I,
    textColorTextPressedError: G,
    textColorTextFocusError: I,
    textColorTextDisabledError: f,
    textColorGhostError: z,
    textColorGhostHoverError: I,
    textColorGhostPressedError: G,
    textColorGhostFocusError: I,
    textColorGhostDisabledError: z,
    borderError: `1px solid ${z}`,
    borderHoverError: `1px solid ${I}`,
    borderPressedError: `1px solid ${G}`,
    borderFocusError: `1px solid ${I}`,
    borderDisabledError: `1px solid ${z}`,
    rippleColorError: z,
    waveOpacity: "0.6",
    fontWeight: ie,
    fontWeightStrong: W
  });
}
const Kd = {
  name: "Button",
  common: In,
  self: kE
}, HE = L([V("button", `
 margin: 0;
 font-weight: var(--n-font-weight);
 line-height: 1;
 font-family: inherit;
 padding: var(--n-padding);
 height: var(--n-height);
 font-size: var(--n-font-size);
 border-radius: var(--n-border-radius);
 color: var(--n-text-color);
 background-color: var(--n-color);
 width: var(--n-width);
 white-space: nowrap;
 outline: none;
 position: relative;
 z-index: auto;
 border: none;
 display: inline-flex;
 flex-wrap: nowrap;
 flex-shrink: 0;
 align-items: center;
 justify-content: center;
 user-select: none;
 -webkit-user-select: none;
 text-align: center;
 cursor: pointer;
 text-decoration: none;
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `, [K("color", [q("border", {
  borderColor: "var(--n-border-color)"
}), K("disabled", [q("border", {
  borderColor: "var(--n-border-color-disabled)"
})]), Ss("disabled", [L("&:focus", [q("state-border", {
  borderColor: "var(--n-border-color-focus)"
})]), L("&:hover", [q("state-border", {
  borderColor: "var(--n-border-color-hover)"
})]), L("&:active", [q("state-border", {
  borderColor: "var(--n-border-color-pressed)"
})]), K("pressed", [q("state-border", {
  borderColor: "var(--n-border-color-pressed)"
})])])]), K("disabled", {
  backgroundColor: "var(--n-color-disabled)",
  color: "var(--n-text-color-disabled)"
}, [q("border", {
  border: "var(--n-border-disabled)"
})]), Ss("disabled", [L("&:focus", {
  backgroundColor: "var(--n-color-focus)",
  color: "var(--n-text-color-focus)"
}, [q("state-border", {
  border: "var(--n-border-focus)"
})]), L("&:hover", {
  backgroundColor: "var(--n-color-hover)",
  color: "var(--n-text-color-hover)"
}, [q("state-border", {
  border: "var(--n-border-hover)"
})]), L("&:active", {
  backgroundColor: "var(--n-color-pressed)",
  color: "var(--n-text-color-pressed)"
}, [q("state-border", {
  border: "var(--n-border-pressed)"
})]), K("pressed", {
  backgroundColor: "var(--n-color-pressed)",
  color: "var(--n-text-color-pressed)"
}, [q("state-border", {
  border: "var(--n-border-pressed)"
})])]), K("loading", "cursor: wait;"), V("base-wave", `
 pointer-events: none;
 top: 0;
 right: 0;
 bottom: 0;
 left: 0;
 animation-iteration-count: 1;
 animation-duration: var(--n-ripple-duration);
 animation-timing-function: var(--n-bezier-ease-out), var(--n-bezier-ease-out);
 `, [K("active", {
  zIndex: 1,
  animationName: "button-wave-spread, button-wave-opacity"
})]), bo && "MozBoxSizing" in document.createElement("div").style ? L("&::moz-focus-inner", {
  border: 0
}) : null, q("border, state-border", `
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 border-radius: inherit;
 transition: border-color .3s var(--n-bezier);
 pointer-events: none;
 `), q("border", `
 border: var(--n-border);
 `), q("state-border", `
 border: var(--n-border);
 border-color: #0000;
 z-index: 1;
 `), q("icon", `
 margin: var(--n-icon-margin);
 margin-left: 0;
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 max-width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 position: relative;
 flex-shrink: 0;
 `, [V("icon-slot", `
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 position: absolute;
 left: 0;
 top: 50%;
 transform: translateY(-50%);
 display: flex;
 align-items: center;
 justify-content: center;
 `, [gi({
  top: "50%",
  originalTransform: "translateY(-50%)"
})]), AE()]), q("content", `
 display: flex;
 align-items: center;
 flex-wrap: nowrap;
 min-width: 0;
 `, [L("~", [q("icon", {
  margin: "var(--n-icon-margin)",
  marginRight: 0
})])]), K("block", `
 display: flex;
 width: 100%;
 `), K("dashed", [q("border, state-border", {
  borderStyle: "dashed !important"
})]), K("disabled", {
  cursor: "not-allowed",
  opacity: "var(--n-opacity-disabled)"
})]), L("@keyframes button-wave-spread", {
  from: {
    boxShadow: "0 0 0.5px 0 var(--n-ripple-color)"
  },
  to: {
    // don't use exact 5px since chrome will display the animation with glitches
    boxShadow: "0 0 0.5px 4.5px var(--n-ripple-color)"
  }
}), L("@keyframes button-wave-opacity", {
  from: {
    opacity: "var(--n-wave-opacity)"
  },
  to: {
    opacity: 0
  }
})]), zE = Object.assign(Object.assign({}, We.props), {
  color: String,
  textColor: String,
  text: Boolean,
  block: Boolean,
  loading: Boolean,
  disabled: Boolean,
  circle: Boolean,
  size: String,
  ghost: Boolean,
  round: Boolean,
  secondary: Boolean,
  tertiary: Boolean,
  quaternary: Boolean,
  strong: Boolean,
  focusable: {
    type: Boolean,
    default: !0
  },
  keyboard: {
    type: Boolean,
    default: !0
  },
  tag: {
    type: String,
    default: "button"
  },
  type: {
    type: String,
    default: "default"
  },
  dashed: Boolean,
  renderIcon: Function,
  iconPlacement: {
    type: String,
    default: "left"
  },
  attrType: {
    type: String,
    default: "button"
  },
  bordered: {
    type: Boolean,
    default: !0
  },
  onClick: [Function, Array],
  nativeFocusBehavior: {
    type: Boolean,
    default: !ME
  },
  spinProps: Object
}), Yn = /* @__PURE__ */ de({
  name: "Button",
  props: zE,
  slots: Object,
  setup(e) {
    const t = /* @__PURE__ */ ee(null), n = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(!1), r = Us(() => !e.quaternary && !e.tertiary && !e.secondary && !e.text && (!e.color || e.ghost || e.dashed) && e.bordered), i = _e(NE, {}), {
      inlineThemeDisabled: s,
      mergedClsPrefixRef: l,
      mergedRtlRef: a,
      mergedComponentPropsRef: c
    } = Dt(e), {
      mergedSizeRef: u
    } = ly({}, {
      defaultSize: "medium",
      mergedSize: (w) => {
        var P, _;
        const {
          size: m
        } = e;
        if (m) return m;
        const {
          size: O
        } = i;
        if (O) return O;
        const {
          mergedSize: N
        } = w || {};
        if (N) return N.value;
        const z = (_ = (P = c == null ? void 0 : c.value) === null || P === void 0 ? void 0 : P.Button) === null || _ === void 0 ? void 0 : _.size;
        return z || "medium";
      }
    }), f = Z(() => e.focusable && !e.disabled), g = (w) => {
      var P;
      f.value || w.preventDefault(), !e.nativeFocusBehavior && (w.preventDefault(), !e.disabled && f.value && ((P = t.value) === null || P === void 0 || P.focus({
        preventScroll: !0
      })));
    }, h = (w) => {
      var P;
      if (!e.disabled && !e.loading) {
        const {
          onClick: _
        } = e;
        _ && Un(_, w), e.text || (P = n.value) === null || P === void 0 || P.play();
      }
    }, p = (w) => {
      switch (w.key) {
        case "Enter":
          if (!e.keyboard)
            return;
          o.value = !1;
      }
    }, d = (w) => {
      switch (w.key) {
        case "Enter":
          if (!e.keyboard || e.loading) {
            w.preventDefault();
            return;
          }
          o.value = !0;
      }
    }, b = () => {
      o.value = !1;
    }, y = We("Button", "-button", HE, Kd, e, l), E = wo("Button", a, l), A = Z(() => {
      const w = y.value, {
        common: {
          cubicBezierEaseInOut: P,
          cubicBezierEaseOut: _
        },
        self: m
      } = w, {
        rippleDuration: O,
        opacityDisabled: N,
        fontWeight: z,
        fontWeightStrong: I
      } = m, G = u.value, {
        dashed: ie,
        type: ce,
        ghost: se,
        text: te,
        color: W,
        round: Ee,
        circle: Ae,
        textColor: ve,
        secondary: Re,
        tertiary: ot,
        quaternary: Je,
        strong: Zt
      } = e, Qe = {
        "--n-font-weight": Zt ? I : z
      };
      let Ce = {
        "--n-color": "initial",
        "--n-color-hover": "initial",
        "--n-color-pressed": "initial",
        "--n-color-focus": "initial",
        "--n-color-disabled": "initial",
        "--n-ripple-color": "initial",
        "--n-text-color": "initial",
        "--n-text-color-hover": "initial",
        "--n-text-color-pressed": "initial",
        "--n-text-color-focus": "initial",
        "--n-text-color-disabled": "initial"
      };
      const $t = ce === "tertiary", wt = ce === "default", he = $t ? "default" : ce;
      if (te) {
        const X = ve || W;
        Ce = {
          "--n-color": "#0000",
          "--n-color-hover": "#0000",
          "--n-color-pressed": "#0000",
          "--n-color-focus": "#0000",
          "--n-color-disabled": "#0000",
          "--n-ripple-color": "#0000",
          "--n-text-color": X || m[re("textColorText", he)],
          "--n-text-color-hover": X ? Mn(X) : m[re("textColorTextHover", he)],
          "--n-text-color-pressed": X ? Mr(X) : m[re("textColorTextPressed", he)],
          "--n-text-color-focus": X ? Mn(X) : m[re("textColorTextHover", he)],
          "--n-text-color-disabled": X || m[re("textColorTextDisabled", he)]
        };
      } else if (se || ie) {
        const X = ve || W;
        Ce = {
          "--n-color": "#0000",
          "--n-color-hover": "#0000",
          "--n-color-pressed": "#0000",
          "--n-color-focus": "#0000",
          "--n-color-disabled": "#0000",
          "--n-ripple-color": W || m[re("rippleColor", he)],
          "--n-text-color": X || m[re("textColorGhost", he)],
          "--n-text-color-hover": X ? Mn(X) : m[re("textColorGhostHover", he)],
          "--n-text-color-pressed": X ? Mr(X) : m[re("textColorGhostPressed", he)],
          "--n-text-color-focus": X ? Mn(X) : m[re("textColorGhostHover", he)],
          "--n-text-color-disabled": X || m[re("textColorGhostDisabled", he)]
        };
      } else if (Re) {
        const X = wt ? m.textColor : $t ? m.textColorTertiary : m[re("color", he)], B = W || X, Y = ce !== "default" && ce !== "tertiary";
        Ce = {
          "--n-color": Y ? xr(B, {
            alpha: Number(m.colorOpacitySecondary)
          }) : m.colorSecondary,
          "--n-color-hover": Y ? xr(B, {
            alpha: Number(m.colorOpacitySecondaryHover)
          }) : m.colorSecondaryHover,
          "--n-color-pressed": Y ? xr(B, {
            alpha: Number(m.colorOpacitySecondaryPressed)
          }) : m.colorSecondaryPressed,
          "--n-color-focus": Y ? xr(B, {
            alpha: Number(m.colorOpacitySecondaryHover)
          }) : m.colorSecondaryHover,
          "--n-color-disabled": m.colorSecondary,
          "--n-ripple-color": "#0000",
          "--n-text-color": B,
          "--n-text-color-hover": B,
          "--n-text-color-pressed": B,
          "--n-text-color-focus": B,
          "--n-text-color-disabled": B
        };
      } else if (ot || Je) {
        const X = wt ? m.textColor : $t ? m.textColorTertiary : m[re("color", he)], B = W || X;
        ot ? (Ce["--n-color"] = m.colorTertiary, Ce["--n-color-hover"] = m.colorTertiaryHover, Ce["--n-color-pressed"] = m.colorTertiaryPressed, Ce["--n-color-focus"] = m.colorSecondaryHover, Ce["--n-color-disabled"] = m.colorTertiary) : (Ce["--n-color"] = m.colorQuaternary, Ce["--n-color-hover"] = m.colorQuaternaryHover, Ce["--n-color-pressed"] = m.colorQuaternaryPressed, Ce["--n-color-focus"] = m.colorQuaternaryHover, Ce["--n-color-disabled"] = m.colorQuaternary), Ce["--n-ripple-color"] = "#0000", Ce["--n-text-color"] = B, Ce["--n-text-color-hover"] = B, Ce["--n-text-color-pressed"] = B, Ce["--n-text-color-focus"] = B, Ce["--n-text-color-disabled"] = B;
      } else
        Ce = {
          "--n-color": W || m[re("color", he)],
          "--n-color-hover": W ? Mn(W) : m[re("colorHover", he)],
          "--n-color-pressed": W ? Mr(W) : m[re("colorPressed", he)],
          "--n-color-focus": W ? Mn(W) : m[re("colorFocus", he)],
          "--n-color-disabled": W || m[re("colorDisabled", he)],
          "--n-ripple-color": W || m[re("rippleColor", he)],
          "--n-text-color": ve || (W ? m.textColorPrimary : $t ? m.textColorTertiary : m[re("textColor", he)]),
          "--n-text-color-hover": ve || (W ? m.textColorHoverPrimary : m[re("textColorHover", he)]),
          "--n-text-color-pressed": ve || (W ? m.textColorPressedPrimary : m[re("textColorPressed", he)]),
          "--n-text-color-focus": ve || (W ? m.textColorFocusPrimary : m[re("textColorFocus", he)]),
          "--n-text-color-disabled": ve || (W ? m.textColorDisabledPrimary : m[re("textColorDisabled", he)])
        };
      let v = {
        "--n-border": "initial",
        "--n-border-hover": "initial",
        "--n-border-pressed": "initial",
        "--n-border-focus": "initial",
        "--n-border-disabled": "initial"
      };
      te ? v = {
        "--n-border": "none",
        "--n-border-hover": "none",
        "--n-border-pressed": "none",
        "--n-border-focus": "none",
        "--n-border-disabled": "none"
      } : v = {
        "--n-border": m[re("border", he)],
        "--n-border-hover": m[re("borderHover", he)],
        "--n-border-pressed": m[re("borderPressed", he)],
        "--n-border-focus": m[re("borderFocus", he)],
        "--n-border-disabled": m[re("borderDisabled", he)]
      };
      const {
        [re("height", G)]: C,
        [re("fontSize", G)]: S,
        [re("padding", G)]: M,
        [re("paddingRound", G)]: R,
        [re("iconSize", G)]: F,
        [re("borderRadius", G)]: U,
        [re("iconMargin", G)]: j,
        waveOpacity: H
      } = m, $ = {
        "--n-width": Ae && !te ? C : "initial",
        "--n-height": te ? "initial" : C,
        "--n-font-size": S,
        "--n-padding": Ae || te ? "initial" : Ee ? R : M,
        "--n-icon-size": F,
        "--n-icon-margin": j,
        "--n-border-radius": te ? "initial" : Ae || Ee ? C : U
      };
      return Object.assign(Object.assign(Object.assign(Object.assign({
        "--n-bezier": P,
        "--n-bezier-ease-out": _,
        "--n-ripple-duration": O,
        "--n-opacity-disabled": N,
        "--n-wave-opacity": H
      }, Qe), Ce), v), $);
    }), T = s ? Rn("button", Z(() => {
      let w = "";
      const {
        dashed: P,
        type: _,
        ghost: m,
        text: O,
        color: N,
        round: z,
        circle: I,
        textColor: G,
        secondary: ie,
        tertiary: ce,
        quaternary: se,
        strong: te
      } = e;
      P && (w += "a"), m && (w += "b"), O && (w += "c"), z && (w += "d"), I && (w += "e"), ie && (w += "f"), ce && (w += "g"), se && (w += "h"), te && (w += "i"), N && (w += `j${Oc(N)}`), G && (w += `k${Oc(G)}`);
      const {
        value: W
      } = u;
      return w += `l${W[0]}`, w += `m${_[0]}`, w;
    }), A, e) : void 0;
    return {
      selfElRef: t,
      waveElRef: n,
      mergedClsPrefix: l,
      mergedFocusable: f,
      mergedSize: u,
      showBorder: r,
      enterPressed: o,
      rtlEnabled: E,
      handleMousedown: g,
      handleKeydown: d,
      handleBlur: b,
      handleKeyup: p,
      handleClick: h,
      customColorCssVars: Z(() => {
        const {
          color: w
        } = e;
        if (!w) return null;
        const P = Mn(w);
        return {
          "--n-border-color": w,
          "--n-border-color-hover": P,
          "--n-border-color-pressed": Mr(w),
          "--n-border-color-focus": P,
          "--n-border-color-disabled": w
        };
      }),
      cssVars: s ? void 0 : A,
      themeClass: T == null ? void 0 : T.themeClass,
      onRender: T == null ? void 0 : T.onRender
    };
  },
  render() {
    const {
      mergedClsPrefix: e,
      tag: t,
      onRender: n
    } = this;
    n == null || n();
    const o = Pt(this.$slots.default, (r) => r && x("span", {
      class: `${e}-button__content`
    }, r));
    return x(t, {
      ref: "selfElRef",
      class: [
        this.themeClass,
        `${e}-button`,
        `${e}-button--${this.type}-type`,
        `${e}-button--${this.mergedSize}-type`,
        this.rtlEnabled && `${e}-button--rtl`,
        this.disabled && `${e}-button--disabled`,
        this.block && `${e}-button--block`,
        this.enterPressed && `${e}-button--pressed`,
        !this.text && this.dashed && `${e}-button--dashed`,
        this.color && `${e}-button--color`,
        this.secondary && `${e}-button--secondary`,
        this.loading && `${e}-button--loading`,
        this.ghost && `${e}-button--ghost`
        // required for button group border collapse
      ],
      tabindex: this.mergedFocusable ? 0 : -1,
      type: this.attrType,
      style: this.cssVars,
      disabled: this.disabled,
      onClick: this.handleClick,
      onBlur: this.handleBlur,
      onMousedown: this.handleMousedown,
      onKeyup: this.handleKeyup,
      onKeydown: this.handleKeydown
    }, this.iconPlacement === "right" && o, x(Wd, {
      width: !0
    }, {
      default: () => Pt(this.$slots.icon, (r) => (this.loading || this.renderIcon || r) && x("span", {
        class: `${e}-button__icon`,
        style: {
          margin: sy(this.$slots.default) ? "0" : ""
        }
      }, x(Xl, null, {
        default: () => this.loading ? x(Vd, Object.assign({
          clsPrefix: e,
          key: "loading",
          class: `${e}-icon-slot`,
          strokeWidth: 20
        }, this.spinProps)) : x("div", {
          key: "icon",
          class: `${e}-icon-slot`,
          role: "none"
        }, this.renderIcon ? this.renderIcon() : r)
      })))
    }), this.iconPlacement === "left" && o, this.text ? null : x(IE, {
      ref: "waveElRef",
      clsPrefix: e
    }), this.showBorder ? x("div", {
      "aria-hidden": !0,
      class: `${e}-button__border`,
      style: this.customColorCssVars
    }) : null, this.showBorder ? x("div", {
      "aria-hidden": !0,
      class: `${e}-button__state-border`,
      style: this.customColorCssVars
    }) : null);
  }
}), E1 = Yn, jE = {
  paddingSmall: "12px 16px 12px",
  paddingMedium: "19px 24px 20px",
  paddingLarge: "23px 32px 24px",
  paddingHuge: "27px 40px 28px",
  titleFontSizeSmall: "16px",
  titleFontSizeMedium: "18px",
  titleFontSizeLarge: "18px",
  titleFontSizeHuge: "18px",
  closeIconSize: "18px",
  closeSize: "22px"
};
function UE(e) {
  const {
    primaryColor: t,
    borderRadius: n,
    lineHeight: o,
    fontSize: r,
    cardColor: i,
    textColor2: s,
    textColor1: l,
    dividerColor: a,
    fontWeightStrong: c,
    closeIconColor: u,
    closeIconColorHover: f,
    closeIconColorPressed: g,
    closeColorHover: h,
    closeColorPressed: p,
    modalColor: d,
    boxShadow1: b,
    popoverColor: y,
    actionColor: E
  } = e;
  return Object.assign(Object.assign({}, jE), {
    lineHeight: o,
    color: i,
    colorModal: d,
    colorPopover: y,
    colorTarget: t,
    colorEmbedded: E,
    colorEmbeddedModal: E,
    colorEmbeddedPopover: E,
    textColor: s,
    titleTextColor: l,
    borderColor: a,
    actionColor: E,
    titleFontWeight: c,
    closeColorHover: h,
    closeColorPressed: p,
    closeBorderRadius: n,
    closeIconColor: u,
    closeIconColorHover: f,
    closeIconColorPressed: g,
    fontSizeSmall: r,
    fontSizeMedium: r,
    fontSizeLarge: r,
    fontSizeHuge: r,
    boxShadow: b,
    borderRadius: n
  });
}
const qd = {
  name: "Card",
  common: In,
  self: UE
}, qc = V("card-content", `
 flex: 1;
 min-width: 0;
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
`), XE = L([V("card", `
 font-size: var(--n-font-size);
 line-height: var(--n-line-height);
 display: flex;
 flex-direction: column;
 width: 100%;
 box-sizing: border-box;
 position: relative;
 border-radius: var(--n-border-radius);
 background-color: var(--n-color);
 color: var(--n-text-color);
 word-break: break-word;
 transition: 
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `, [wu({
  background: "var(--n-color-modal)"
}), K("hoverable", [L("&:hover", "box-shadow: var(--n-box-shadow);")]), K("content-segmented", [L(">", [V("card-content", `
 padding-top: var(--n-padding-bottom);
 `), q("content-scrollbar", [L(">", [V("scrollbar-container", [L(">", [V("card-content", `
 padding-top: var(--n-padding-bottom);
 `)])])])])])]), K("content-soft-segmented", [L(">", [V("card-content", `
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `), q("content-scrollbar", [L(">", [V("scrollbar-container", [L(">", [V("card-content", `
 margin: 0 var(--n-padding-left);
 padding: var(--n-padding-bottom) 0;
 `)])])])])])]), K("footer-segmented", [L(">", [q("footer", `
 padding-top: var(--n-padding-bottom);
 `)])]), K("footer-soft-segmented", [L(">", [q("footer", `
 padding: var(--n-padding-bottom) 0;
 margin: 0 var(--n-padding-left);
 `)])]), L(">", [V("card-header", `
 box-sizing: border-box;
 display: flex;
 align-items: center;
 font-size: var(--n-title-font-size);
 padding:
 var(--n-padding-top)
 var(--n-padding-left)
 var(--n-padding-bottom)
 var(--n-padding-left);
 `, [q("main", `
 font-weight: var(--n-title-font-weight);
 transition: color .3s var(--n-bezier);
 flex: 1;
 min-width: 0;
 color: var(--n-title-text-color);
 `), q("extra", `
 display: flex;
 align-items: center;
 font-size: var(--n-font-size);
 font-weight: 400;
 transition: color .3s var(--n-bezier);
 color: var(--n-text-color);
 `), q("close", `
 margin: 0 0 0 8px;
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]), q("action", `
 box-sizing: border-box;
 transition:
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 background-clip: padding-box;
 background-color: var(--n-action-color);
 `), qc, V("card-content", [L("&:first-child", `
 padding-top: var(--n-padding-bottom);
 `)]), q("content-scrollbar", `
 display: flex;
 flex-direction: column;
 `, [L(">", [V("scrollbar-container", [L(">", [qc])])]), L("&:first-child >", [V("scrollbar-container", [L(">", [V("card-content", `
 padding-top: var(--n-padding-bottom);
 `)])])])]), q("footer", `
 box-sizing: border-box;
 padding: 0 var(--n-padding-left) var(--n-padding-bottom) var(--n-padding-left);
 font-size: var(--n-font-size);
 `, [L("&:first-child", `
 padding-top: var(--n-padding-bottom);
 `)]), q("action", `
 background-color: var(--n-action-color);
 padding: var(--n-padding-bottom) var(--n-padding-left);
 border-bottom-left-radius: var(--n-border-radius);
 border-bottom-right-radius: var(--n-border-radius);
 `)]), V("card-cover", `
 overflow: hidden;
 width: 100%;
 border-radius: var(--n-border-radius) var(--n-border-radius) 0 0;
 `, [L("img", `
 display: block;
 width: 100%;
 `)]), K("bordered", `
 border: 1px solid var(--n-border-color);
 `, [L("&:target", "border-color: var(--n-color-target);")]), K("action-segmented", [L(">", [q("action", [L("&:not(:first-child)", `
 border-top: 1px solid var(--n-border-color);
 `)])])]), K("content-segmented, content-soft-segmented", [L(">", [V("card-content", `
 transition: border-color 0.3s var(--n-bezier);
 `, [L("&:not(:first-child)", `
 border-top: 1px solid var(--n-border-color);
 `)]), q("content-scrollbar", `
 transition: border-color 0.3s var(--n-bezier);
 `, [L("&:not(:first-child)", `
 border-top: 1px solid var(--n-border-color);
 `)])])]), K("footer-segmented, footer-soft-segmented", [L(">", [q("footer", `
 transition: border-color 0.3s var(--n-bezier);
 `, [L("&:not(:first-child)", `
 border-top: 1px solid var(--n-border-color);
 `)])])]), K("embedded", `
 background-color: var(--n-color-embedded);
 `)]), xu(V("card", `
 background: var(--n-color-modal);
 `, [K("embedded", `
 background-color: var(--n-color-embedded-modal);
 `)])), hm(V("card", `
 background: var(--n-color-popover);
 `, [K("embedded", `
 background-color: var(--n-color-embedded-popover);
 `)]))]), Yl = {
  title: [String, Function],
  contentClass: String,
  contentStyle: [Object, String],
  contentScrollable: Boolean,
  headerClass: String,
  headerStyle: [Object, String],
  headerExtraClass: String,
  headerExtraStyle: [Object, String],
  footerClass: String,
  footerStyle: [Object, String],
  embedded: Boolean,
  segmented: {
    type: [Boolean, Object],
    default: !1
  },
  size: String,
  bordered: {
    type: Boolean,
    default: !0
  },
  closable: Boolean,
  hoverable: Boolean,
  role: String,
  onClose: [Function, Array],
  tag: {
    type: String,
    default: "div"
  },
  cover: Function,
  content: [String, Function],
  footer: Function,
  action: Function,
  headerExtra: Function,
  closeFocusable: Boolean
}, WE = ki(Yl), VE = Object.assign(Object.assign({}, We.props), Yl), GE = /* @__PURE__ */ de({
  name: "Card",
  props: VE,
  slots: Object,
  setup(e) {
    const t = () => {
      const {
        onClose: f
      } = e;
      f && Un(f);
    }, {
      inlineThemeDisabled: n,
      mergedClsPrefixRef: o,
      mergedRtlRef: r,
      mergedComponentPropsRef: i
    } = Dt(e), s = We("Card", "-card", XE, qd, e, o), l = wo("Card", r, o), a = Z(() => {
      var f, g;
      return e.size || ((g = (f = i == null ? void 0 : i.value) === null || f === void 0 ? void 0 : f.Card) === null || g === void 0 ? void 0 : g.size) || "medium";
    }), c = Z(() => {
      const f = a.value, {
        self: {
          color: g,
          colorModal: h,
          colorTarget: p,
          textColor: d,
          titleTextColor: b,
          titleFontWeight: y,
          borderColor: E,
          actionColor: A,
          borderRadius: T,
          lineHeight: w,
          closeIconColor: P,
          closeIconColorHover: _,
          closeIconColorPressed: m,
          closeColorHover: O,
          closeColorPressed: N,
          closeBorderRadius: z,
          closeIconSize: I,
          closeSize: G,
          boxShadow: ie,
          colorPopover: ce,
          colorEmbedded: se,
          colorEmbeddedModal: te,
          colorEmbeddedPopover: W,
          [re("padding", f)]: Ee,
          [re("fontSize", f)]: Ae,
          [re("titleFontSize", f)]: ve
        },
        common: {
          cubicBezierEaseInOut: Re
        }
      } = s.value, {
        top: ot,
        left: Je,
        bottom: Zt
      } = En(Ee);
      return {
        "--n-bezier": Re,
        "--n-border-radius": T,
        "--n-color": g,
        "--n-color-modal": h,
        "--n-color-popover": ce,
        "--n-color-embedded": se,
        "--n-color-embedded-modal": te,
        "--n-color-embedded-popover": W,
        "--n-color-target": p,
        "--n-text-color": d,
        "--n-line-height": w,
        "--n-action-color": A,
        "--n-title-text-color": b,
        "--n-title-font-weight": y,
        "--n-close-icon-color": P,
        "--n-close-icon-color-hover": _,
        "--n-close-icon-color-pressed": m,
        "--n-close-color-hover": O,
        "--n-close-color-pressed": N,
        "--n-border-color": E,
        "--n-box-shadow": ie,
        // size
        "--n-padding-top": ot,
        "--n-padding-bottom": Zt,
        "--n-padding-left": Je,
        "--n-font-size": Ae,
        "--n-title-font-size": ve,
        "--n-close-size": G,
        "--n-close-icon-size": I,
        "--n-close-border-radius": z
      };
    }), u = n ? Rn("card", Z(() => a.value[0]), c, e) : void 0;
    return {
      rtlEnabled: l,
      mergedClsPrefix: o,
      mergedTheme: s,
      handleCloseClick: t,
      cssVars: n ? void 0 : c,
      themeClass: u == null ? void 0 : u.themeClass,
      onRender: u == null ? void 0 : u.onRender
    };
  },
  render() {
    const {
      segmented: e,
      bordered: t,
      hoverable: n,
      mergedClsPrefix: o,
      rtlEnabled: r,
      onRender: i,
      embedded: s,
      tag: l,
      $slots: a
    } = this;
    return i == null || i(), x(l, {
      class: [`${o}-card`, this.themeClass, s && `${o}-card--embedded`, {
        [`${o}-card--rtl`]: r,
        [`${o}-card--content-scrollable`]: this.contentScrollable,
        [`${o}-card--content${typeof e != "boolean" && e.content === "soft" ? "-soft" : ""}-segmented`]: e === !0 || e !== !1 && e.content,
        [`${o}-card--footer${typeof e != "boolean" && e.footer === "soft" ? "-soft" : ""}-segmented`]: e === !0 || e !== !1 && e.footer,
        [`${o}-card--action-segmented`]: e === !0 || e !== !1 && e.action,
        [`${o}-card--bordered`]: t,
        [`${o}-card--hoverable`]: n
      }],
      style: this.cssVars,
      role: this.role
    }, Pt(a.cover, (c) => {
      const u = this.cover ? yt([this.cover()]) : c;
      return u && x("div", {
        class: `${o}-card-cover`,
        role: "none"
      }, u);
    }), Pt(a.header, (c) => {
      const {
        title: u
      } = this, f = u ? yt(typeof u == "function" ? [u()] : [u]) : c;
      return f || this.closable ? x("div", {
        class: [`${o}-card-header`, this.headerClass],
        style: this.headerStyle,
        role: "heading"
      }, x("div", {
        class: `${o}-card-header__main`,
        role: "heading"
      }, f), Pt(a["header-extra"], (g) => {
        const h = this.headerExtra ? yt([this.headerExtra()]) : g;
        return h && x("div", {
          class: [`${o}-card-header__extra`, this.headerExtraClass],
          style: this.headerExtraStyle
        }, h);
      }), this.closable && x(Vi, {
        clsPrefix: o,
        class: `${o}-card-header__close`,
        onClick: this.handleCloseClick,
        focusable: this.closeFocusable,
        absolute: !0
      })) : null;
    }), Pt(a.default, (c) => {
      const {
        content: u
      } = this, f = u ? yt(typeof u == "function" ? [u()] : [u]) : c;
      return f ? this.contentScrollable ? x(Gi, {
        class: `${o}-card__content-scrollbar`,
        contentClass: [`${o}-card-content`, this.contentClass],
        contentStyle: this.contentStyle
      }, f) : x("div", {
        class: [`${o}-card-content`, this.contentClass],
        style: this.contentStyle,
        role: "none"
      }, f) : null;
    }), Pt(a.footer, (c) => {
      const u = this.footer ? yt([this.footer()]) : c;
      return u && x("div", {
        class: [`${o}-card__footer`, this.footerClass],
        style: this.footerStyle,
        role: "none"
      }, u);
    }), Pt(a.action, (c) => {
      const u = this.action ? yt([this.action()]) : c;
      return u && x("div", {
        class: `${o}-card__action`,
        role: "none"
      }, u);
    }));
  }
}), KE = {
  abstract: Boolean,
  bordered: {
    type: Boolean,
    default: void 0
  },
  clsPrefix: String,
  locale: Object,
  dateLocale: Object,
  namespace: String,
  rtl: Array,
  tag: {
    type: String,
    default: "div"
  },
  hljs: Object,
  katex: Object,
  theme: Object,
  themeOverrides: Object,
  componentOptions: Object,
  icons: Object,
  breakpoints: Object,
  preflightStyleDisabled: Boolean,
  styleMountTarget: Object,
  inlineThemeDisabled: {
    type: Boolean,
    default: void 0
  },
  // deprecated
  as: {
    type: String,
    validator: () => (mo("config-provider", "`as` is deprecated, please use `tag` instead."), !0),
    default: void 0
  }
}, qE = /* @__PURE__ */ de({
  name: "ConfigProvider",
  alias: ["App"],
  props: KE,
  setup(e) {
    const t = _e(un, null), n = Z(() => {
      const {
        theme: d
      } = e;
      if (d === null) return;
      const b = t == null ? void 0 : t.mergedThemeRef.value;
      return d === void 0 ? b : b === void 0 ? d : Object.assign({}, b, d);
    }), o = Z(() => {
      const {
        themeOverrides: d
      } = e;
      if (d !== null) {
        if (d === void 0)
          return t == null ? void 0 : t.mergedThemeOverridesRef.value;
        {
          const b = t == null ? void 0 : t.mergedThemeOverridesRef.value;
          return b === void 0 ? d : ko({}, b, d);
        }
      }
    }), r = Us(() => {
      const {
        namespace: d
      } = e;
      return d === void 0 ? t == null ? void 0 : t.mergedNamespaceRef.value : d;
    }), i = Us(() => {
      const {
        bordered: d
      } = e;
      return d === void 0 ? t == null ? void 0 : t.mergedBorderedRef.value : d;
    }), s = Z(() => {
      const {
        icons: d
      } = e;
      return d === void 0 ? t == null ? void 0 : t.mergedIconsRef.value : d;
    }), l = Z(() => {
      const {
        componentOptions: d
      } = e;
      return d !== void 0 ? d : t == null ? void 0 : t.mergedComponentPropsRef.value;
    }), a = Z(() => {
      const {
        clsPrefix: d
      } = e;
      return d !== void 0 ? d : t ? t.mergedClsPrefixRef.value : fi;
    }), c = Z(() => {
      var d;
      const {
        rtl: b
      } = e;
      if (b === void 0)
        return t == null ? void 0 : t.mergedRtlRef.value;
      const y = {};
      for (const E of b)
        y[E.name] = Rs(E), (d = E.peers) === null || d === void 0 || d.forEach((A) => {
          A.name in y || (y[A.name] = Rs(A));
        });
      return y;
    }), u = Z(() => e.breakpoints || (t == null ? void 0 : t.mergedBreakpointsRef.value)), f = e.inlineThemeDisabled || (t == null ? void 0 : t.inlineThemeDisabled), g = e.preflightStyleDisabled || (t == null ? void 0 : t.preflightStyleDisabled), h = e.styleMountTarget || (t == null ? void 0 : t.styleMountTarget), p = Z(() => {
      const {
        value: d
      } = n, {
        value: b
      } = o, y = b && Object.keys(b).length !== 0, E = d == null ? void 0 : d.name;
      return E ? y ? `${E}-${Yo(JSON.stringify(o.value))}` : E : y ? Yo(JSON.stringify(o.value)) : "";
    });
    return ze(un, {
      mergedThemeHashRef: p,
      mergedBreakpointsRef: u,
      mergedRtlRef: c,
      mergedIconsRef: s,
      mergedComponentPropsRef: l,
      mergedBorderedRef: i,
      mergedNamespaceRef: r,
      mergedClsPrefixRef: a,
      mergedLocaleRef: Z(() => {
        const {
          locale: d
        } = e;
        if (d !== null)
          return d === void 0 ? t == null ? void 0 : t.mergedLocaleRef.value : d;
      }),
      mergedDateLocaleRef: Z(() => {
        const {
          dateLocale: d
        } = e;
        if (d !== null)
          return d === void 0 ? t == null ? void 0 : t.mergedDateLocaleRef.value : d;
      }),
      mergedHljsRef: Z(() => {
        const {
          hljs: d
        } = e;
        return d === void 0 ? t == null ? void 0 : t.mergedHljsRef.value : d;
      }),
      mergedKatexRef: Z(() => {
        const {
          katex: d
        } = e;
        return d === void 0 ? t == null ? void 0 : t.mergedKatexRef.value : d;
      }),
      mergedThemeRef: n,
      mergedThemeOverridesRef: o,
      inlineThemeDisabled: f || !1,
      preflightStyleDisabled: g || !1,
      styleMountTarget: h
    }), {
      mergedClsPrefix: a,
      mergedBordered: i,
      mergedNamespace: r,
      mergedTheme: n,
      mergedThemeOverrides: o
    };
  },
  render() {
    var e, t, n, o;
    return this.abstract ? (o = (n = this.$slots).default) === null || o === void 0 ? void 0 : o.call(n) : x(this.as || this.tag, {
      class: `${this.mergedClsPrefix || fi}-config-provider`
    }, (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e));
  }
}), Yd = "n-dialog-provider", Zd = "n-dialog-api", YE = "n-dialog-reactive-list";
function ZE() {
  const e = _e(Zd, null);
  return e === null && yo("use-dialog", "No outer <n-dialog-provider /> founded."), e;
}
const JE = {
  titleFontSize: "18px",
  padding: "16px 28px 20px 28px",
  iconSize: "28px",
  actionSpace: "12px",
  contentMargin: "8px 0 16px 0",
  iconMargin: "0 4px 0 0",
  iconMarginIconTop: "4px 0 8px 0",
  closeSize: "22px",
  closeIconSize: "18px",
  closeMargin: "20px 26px 0 0",
  closeMarginIconTop: "10px 16px 0 0"
};
function QE(e) {
  const {
    textColor1: t,
    textColor2: n,
    modalColor: o,
    closeIconColor: r,
    closeIconColorHover: i,
    closeIconColorPressed: s,
    closeColorHover: l,
    closeColorPressed: a,
    infoColor: c,
    successColor: u,
    warningColor: f,
    errorColor: g,
    primaryColor: h,
    dividerColor: p,
    borderRadius: d,
    fontWeightStrong: b,
    lineHeight: y,
    fontSize: E
  } = e;
  return Object.assign(Object.assign({}, JE), {
    fontSize: E,
    lineHeight: y,
    border: `1px solid ${p}`,
    titleTextColor: t,
    textColor: n,
    color: o,
    closeColorHover: l,
    closeColorPressed: a,
    closeIconColor: r,
    closeIconColorHover: i,
    closeIconColorPressed: s,
    closeBorderRadius: d,
    iconColor: h,
    iconColorInfo: c,
    iconColorSuccess: u,
    iconColorWarning: f,
    iconColorError: g,
    borderRadius: d,
    titleFontWeight: b
  });
}
const Jd = {
  name: "Dialog",
  common: In,
  peers: {
    Button: Kd
  },
  self: QE
}, Ki = {
  icon: Function,
  type: {
    type: String,
    default: "default"
  },
  title: [String, Function],
  closable: {
    type: Boolean,
    default: !0
  },
  negativeText: String,
  positiveText: String,
  positiveButtonProps: Object,
  negativeButtonProps: Object,
  content: [String, Function],
  action: Function,
  showIcon: {
    type: Boolean,
    default: !0
  },
  loading: Boolean,
  bordered: Boolean,
  iconPlacement: String,
  titleClass: [String, Array],
  titleStyle: [String, Object],
  contentClass: [String, Array],
  contentStyle: [String, Object],
  actionClass: [String, Array],
  actionStyle: [String, Object],
  onPositiveClick: Function,
  onNegativeClick: Function,
  onClose: Function,
  closeFocusable: Boolean
}, Qd = ki(Ki), ex = L([V("dialog", `
 --n-icon-margin: var(--n-icon-margin-top) var(--n-icon-margin-right) var(--n-icon-margin-bottom) var(--n-icon-margin-left);
 word-break: break-word;
 line-height: var(--n-line-height);
 position: relative;
 background: var(--n-color);
 color: var(--n-text-color);
 box-sizing: border-box;
 margin: auto;
 border-radius: var(--n-border-radius);
 padding: var(--n-padding);
 transition: 
 border-color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `, [q("icon", `
 color: var(--n-icon-color);
 `), K("bordered", `
 border: var(--n-border);
 `), K("icon-top", [q("close", `
 margin: var(--n-close-margin);
 `), q("icon", `
 margin: var(--n-icon-margin);
 `), q("content", `
 text-align: center;
 `), q("title", `
 justify-content: center;
 `), q("action", `
 justify-content: center;
 `)]), K("icon-left", [q("icon", `
 margin: var(--n-icon-margin);
 `), K("closable", [q("title", `
 padding-right: calc(var(--n-close-size) + 6px);
 `)])]), q("close", `
 position: absolute;
 right: 0;
 top: 0;
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 z-index: 1;
 `), q("content", `
 font-size: var(--n-font-size);
 margin: var(--n-content-margin);
 position: relative;
 word-break: break-word;
 `, [K("last", "margin-bottom: 0;")]), q("action", `
 display: flex;
 justify-content: flex-end;
 `, [L("> *:not(:last-child)", `
 margin-right: var(--n-action-space);
 `)]), q("icon", `
 font-size: var(--n-icon-size);
 transition: color .3s var(--n-bezier);
 `), q("title", `
 transition: color .3s var(--n-bezier);
 display: flex;
 align-items: center;
 font-size: var(--n-title-font-size);
 font-weight: var(--n-title-font-weight);
 color: var(--n-title-text-color);
 `), V("dialog-icon-container", `
 display: flex;
 justify-content: center;
 `)]), xu(V("dialog", `
 width: 446px;
 max-width: calc(100vw - 32px);
 `)), V("dialog", [wu(`
 width: 446px;
 max-width: calc(100vw - 32px);
 `)])]), tx = {
  default: () => x(pi, null),
  info: () => x(pi, null),
  success: () => x(Vl, null),
  warning: () => x(Gl, null),
  error: () => x(Wl, null)
}, eh = /* @__PURE__ */ de({
  name: "Dialog",
  alias: [
    "NimbusConfirmCard",
    // deprecated
    "Confirm"
    // deprecated
  ],
  props: Object.assign(Object.assign({}, We.props), Ki),
  slots: Object,
  setup(e) {
    const {
      mergedComponentPropsRef: t,
      mergedClsPrefixRef: n,
      inlineThemeDisabled: o,
      mergedRtlRef: r
    } = Dt(e), i = wo("Dialog", r, n), s = Z(() => {
      var h, p;
      const {
        iconPlacement: d
      } = e;
      return d || ((p = (h = t == null ? void 0 : t.value) === null || h === void 0 ? void 0 : h.Dialog) === null || p === void 0 ? void 0 : p.iconPlacement) || "left";
    });
    function l(h) {
      const {
        onPositiveClick: p
      } = e;
      p && p(h);
    }
    function a(h) {
      const {
        onNegativeClick: p
      } = e;
      p && p(h);
    }
    function c() {
      const {
        onClose: h
      } = e;
      h && h();
    }
    const u = We("Dialog", "-dialog", ex, Jd, e, n), f = Z(() => {
      const {
        type: h
      } = e, p = s.value, {
        common: {
          cubicBezierEaseInOut: d
        },
        self: {
          fontSize: b,
          lineHeight: y,
          border: E,
          titleTextColor: A,
          textColor: T,
          color: w,
          closeBorderRadius: P,
          closeColorHover: _,
          closeColorPressed: m,
          closeIconColor: O,
          closeIconColorHover: N,
          closeIconColorPressed: z,
          closeIconSize: I,
          borderRadius: G,
          titleFontWeight: ie,
          titleFontSize: ce,
          padding: se,
          iconSize: te,
          actionSpace: W,
          contentMargin: Ee,
          closeSize: Ae,
          [p === "top" ? "iconMarginIconTop" : "iconMargin"]: ve,
          [p === "top" ? "closeMarginIconTop" : "closeMargin"]: Re,
          [re("iconColor", h)]: ot
        }
      } = u.value, Je = En(ve);
      return {
        "--n-font-size": b,
        "--n-icon-color": ot,
        "--n-bezier": d,
        "--n-close-margin": Re,
        "--n-icon-margin-top": Je.top,
        "--n-icon-margin-right": Je.right,
        "--n-icon-margin-bottom": Je.bottom,
        "--n-icon-margin-left": Je.left,
        "--n-icon-size": te,
        "--n-close-size": Ae,
        "--n-close-icon-size": I,
        "--n-close-border-radius": P,
        "--n-close-color-hover": _,
        "--n-close-color-pressed": m,
        "--n-close-icon-color": O,
        "--n-close-icon-color-hover": N,
        "--n-close-icon-color-pressed": z,
        "--n-color": w,
        "--n-text-color": T,
        "--n-border-radius": G,
        "--n-padding": se,
        "--n-line-height": y,
        "--n-border": E,
        "--n-content-margin": Ee,
        "--n-title-font-size": ce,
        "--n-title-font-weight": ie,
        "--n-title-text-color": A,
        "--n-action-space": W
      };
    }), g = o ? Rn("dialog", Z(() => `${e.type[0]}${s.value[0]}`), f, e) : void 0;
    return {
      mergedClsPrefix: n,
      rtlEnabled: i,
      mergedIconPlacement: s,
      mergedTheme: u,
      handlePositiveClick: l,
      handleNegativeClick: a,
      handleCloseClick: c,
      cssVars: o ? void 0 : f,
      themeClass: g == null ? void 0 : g.themeClass,
      onRender: g == null ? void 0 : g.onRender
    };
  },
  render() {
    var e;
    const {
      bordered: t,
      mergedIconPlacement: n,
      cssVars: o,
      closable: r,
      showIcon: i,
      title: s,
      content: l,
      action: a,
      negativeText: c,
      positiveText: u,
      positiveButtonProps: f,
      negativeButtonProps: g,
      handlePositiveClick: h,
      handleNegativeClick: p,
      mergedTheme: d,
      loading: b,
      type: y,
      mergedClsPrefix: E
    } = this;
    (e = this.onRender) === null || e === void 0 || e.call(this);
    const A = i ? x(Wi, {
      clsPrefix: E,
      class: `${E}-dialog__icon`
    }, {
      default: () => Pt(this.$slots.icon, (w) => w || (this.icon ? ut(this.icon) : tx[this.type]()))
    }) : null, T = Pt(this.$slots.action, (w) => w || u || c || a ? x("div", {
      class: [`${E}-dialog__action`, this.actionClass],
      style: this.actionStyle
    }, w || (a ? [ut(a)] : [this.negativeText && x(Yn, Object.assign({
      theme: d.peers.Button,
      themeOverrides: d.peerOverrides.Button,
      ghost: !0,
      size: "small",
      onClick: p
    }, g), {
      default: () => ut(this.negativeText)
    }), this.positiveText && x(Yn, Object.assign({
      theme: d.peers.Button,
      themeOverrides: d.peerOverrides.Button,
      size: "small",
      type: y === "default" ? "primary" : y,
      disabled: b,
      loading: b,
      onClick: h
    }, f), {
      default: () => ut(this.positiveText)
    })])) : null);
    return x("div", {
      class: [`${E}-dialog`, this.themeClass, this.closable && `${E}-dialog--closable`, `${E}-dialog--icon-${n}`, t && `${E}-dialog--bordered`, this.rtlEnabled && `${E}-dialog--rtl`],
      style: o,
      role: "dialog"
    }, r ? Pt(this.$slots.close, (w) => {
      const P = [`${E}-dialog__close`, this.rtlEnabled && `${E}-dialog--rtl`];
      return w ? x("div", {
        class: P
      }, w) : x(Vi, {
        focusable: this.closeFocusable,
        clsPrefix: E,
        class: P,
        onClick: this.handleCloseClick
      });
    }) : null, i && n === "top" ? x("div", {
      class: `${E}-dialog-icon-container`
    }, A) : null, x("div", {
      class: [`${E}-dialog__title`, this.titleClass],
      style: this.titleStyle
    }, i && n === "left" ? A : null, Pc(this.$slots.header, () => [ut(s)])), x("div", {
      class: [`${E}-dialog__content`, T ? "" : `${E}-dialog__content--last`, this.contentClass],
      style: this.contentStyle
    }, Pc(this.$slots.default, () => [ut(l)])), T);
  }
});
function nx(e) {
  const {
    modalColor: t,
    textColor2: n,
    boxShadow3: o
  } = e;
  return {
    color: t,
    textColor: n,
    boxShadow: o
  };
}
const ox = {
  name: "Modal",
  common: In,
  peers: {
    Scrollbar: ql,
    Dialog: Jd,
    Card: qd
  },
  self: nx
}, rx = "n-modal-provider", th = "n-modal-api", ix = "n-modal-reactive-list";
function sx() {
  const e = _e(th, null);
  return e === null && yo("use-modal", "No outer <n-modal-provider /> founded."), e;
}
const Zs = "n-draggable";
function lx(e, t) {
  let n;
  const o = Z(() => e.value !== !1), r = Z(() => o.value ? Zs : ""), i = Z(() => {
    const a = e.value;
    return a === !0 || a === !1 ? !0 : a ? a.bounds !== "none" : !0;
  });
  function s(a) {
    const c = a.querySelector(`.${Zs}`);
    if (!c || !r.value)
      return;
    let u = 0, f = 0, g = 0, h = 0, p = 0, d = 0, b, y = null, E = null;
    function A(_) {
      _.preventDefault(), b = _;
      const {
        x: m,
        y: O,
        right: N,
        bottom: z
      } = a.getBoundingClientRect();
      f = m, h = O, u = window.innerWidth - N, g = window.innerHeight - z;
      const {
        left: I,
        top: G
      } = a.style;
      p = +G.slice(0, -2), d = +I.slice(0, -2);
    }
    function T() {
      E && (a.style.top = `${E.y}px`, a.style.left = `${E.x}px`, E = null), y = null;
    }
    function w(_) {
      if (!b) return;
      const {
        clientX: m,
        clientY: O
      } = b;
      let N = _.clientX - m, z = _.clientY - O;
      i.value && (N > u ? N = u : -N > f && (N = -f), z > g ? z = g : -z > h && (z = -h));
      const I = N + d, G = z + p;
      E = {
        x: I,
        y: G
      }, y || (y = requestAnimationFrame(T));
    }
    function P() {
      b = void 0, y && (cancelAnimationFrame(y), y = null), E && (a.style.top = `${E.y}px`, a.style.left = `${E.x}px`, E = null), t.onEnd(a);
    }
    nt("mousedown", c, A), nt("mousemove", window, w), nt("mouseup", window, P), n = () => {
      y && cancelAnimationFrame(y), je("mousedown", c, A), je("mousemove", window, w), je("mouseup", window, P);
    };
  }
  function l() {
    n && (n(), n = void 0);
  }
  return Cf(l), {
    stopDrag: l,
    startDrag: s,
    draggableRef: o,
    draggableClassRef: r
  };
}
const Zl = Object.assign(Object.assign({}, Yl), Ki), ax = ki(Zl), cx = /* @__PURE__ */ de({
  name: "ModalBody",
  inheritAttrs: !1,
  slots: Object,
  props: Object.assign(Object.assign({
    show: {
      type: Boolean,
      required: !0
    },
    preset: String,
    displayDirective: {
      type: String,
      required: !0
    },
    trapFocus: {
      type: Boolean,
      default: !0
    },
    autoFocus: {
      type: Boolean,
      default: !0
    },
    blockScroll: Boolean,
    draggable: {
      type: [Boolean, Object],
      default: !1
    },
    maskHidden: Boolean
  }, Zl), {
    renderMask: Function,
    // events
    onClickoutside: Function,
    onBeforeLeave: {
      type: Function,
      required: !0
    },
    onAfterLeave: {
      type: Function,
      required: !0
    },
    onPositiveClick: {
      type: Function,
      required: !0
    },
    onNegativeClick: {
      type: Function,
      required: !0
    },
    onClose: {
      type: Function,
      required: !0
    },
    onAfterEnter: Function,
    onEsc: Function
  }),
  setup(e) {
    const t = /* @__PURE__ */ ee(null), n = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(e.show), r = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null), s = _e(ld);
    let l = null;
    Ut(/* @__PURE__ */ jt(e, "show"), (m) => {
      m && (l = s.getMousePosition());
    }, {
      immediate: !0
    });
    const {
      stopDrag: a,
      startDrag: c,
      draggableRef: u,
      draggableClassRef: f
    } = lx(/* @__PURE__ */ jt(e, "draggable"), {
      onEnd: (m) => {
        d(m);
      }
    }), g = Z(() => Gn([e.titleClass, f.value])), h = Z(() => Gn([e.headerClass, f.value]));
    Ut(/* @__PURE__ */ jt(e, "show"), (m) => {
      m && (o.value = !0);
    }), x0(Z(() => e.blockScroll && o.value));
    function p() {
      if (s.transformOriginRef.value === "center")
        return "";
      const {
        value: m
      } = r, {
        value: O
      } = i;
      if (m === null || O === null)
        return "";
      if (n.value) {
        const N = n.value.containerScrollTop;
        return `${m}px ${O + N}px`;
      }
      return "";
    }
    function d(m) {
      if (s.transformOriginRef.value === "center" || !l || !n.value) return;
      const O = n.value.containerScrollTop, {
        offsetLeft: N,
        offsetTop: z
      } = m, I = l.y, G = l.x;
      r.value = -(N - G), i.value = -(z - I - O), m.style.transformOrigin = p();
    }
    function b(m) {
      Ct(() => {
        d(m);
      });
    }
    function y(m) {
      m.style.transformOrigin = p(), e.onBeforeLeave();
    }
    function E(m) {
      const O = m;
      u.value && c(O), e.onAfterEnter && e.onAfterEnter(O);
    }
    function A() {
      o.value = !1, r.value = null, i.value = null, a(), e.onAfterLeave();
    }
    function T() {
      const {
        onClose: m
      } = e;
      m && m();
    }
    function w() {
      e.onNegativeClick();
    }
    function P() {
      e.onPositiveClick();
    }
    const _ = /* @__PURE__ */ ee(null);
    return Ut(_, (m) => {
      m && Ct(() => {
        const O = m.el;
        O && t.value !== O && (t.value = O);
      });
    }), ze(y0, t), ze(b0, null), ze(_0, null), {
      mergedTheme: s.mergedThemeRef,
      appear: s.appearRef,
      isMounted: s.isMountedRef,
      mergedClsPrefix: s.mergedClsPrefixRef,
      bodyRef: t,
      scrollbarRef: n,
      draggableClass: f,
      displayed: o,
      childNodeRef: _,
      cardHeaderClass: h,
      dialogTitleClass: g,
      handlePositiveClick: P,
      handleNegativeClick: w,
      handleCloseClick: T,
      handleAfterEnter: E,
      handleAfterLeave: A,
      handleBeforeLeave: y,
      handleEnter: b
    };
  },
  render() {
    const {
      $slots: e,
      $attrs: t,
      handleEnter: n,
      handleAfterEnter: o,
      handleAfterLeave: r,
      handleBeforeLeave: i,
      preset: s,
      mergedClsPrefix: l
    } = this;
    let a = null;
    if (!s) {
      if (a = iy("default", e.default, {
        draggableClass: this.draggableClass
      }), !a) {
        mo("modal", "default slot is empty");
        return;
      }
      a = cn(a), a.props = $l({
        class: `${l}-modal`
      }, t, a.props || {});
    }
    return this.displayDirective === "show" || this.displayed || this.show ? ei(x("div", {
      role: "none",
      class: [`${l}-modal-body-wrapper`, this.maskHidden && `${l}-modal-body-wrapper--mask-hidden`]
    }, x(Gi, {
      ref: "scrollbarRef",
      theme: this.mergedTheme.peers.Scrollbar,
      themeOverrides: this.mergedTheme.peerOverrides.Scrollbar,
      contentClass: `${l}-modal-scroll-content`
    }, {
      default: () => {
        var c;
        return [(c = this.renderMask) === null || c === void 0 ? void 0 : c.call(this), x(oy, {
          disabled: !this.trapFocus || this.maskHidden,
          active: this.show,
          onEsc: this.onEsc,
          autoFocus: this.autoFocus
        }, {
          default: () => {
            var u;
            return x(Pn, {
              name: "fade-in-scale-up-transition",
              appear: (u = this.appear) !== null && u !== void 0 ? u : this.isMounted,
              onEnter: n,
              onAfterEnter: o,
              onAfterLeave: r,
              onBeforeLeave: i
            }, {
              default: () => {
                const f = [[zs, this.show]], {
                  onClickoutside: g
                } = this;
                return g && f.push([S0, this.onClickoutside, void 0, {
                  capture: !0
                }]), ei(this.preset === "confirm" || this.preset === "dialog" ? x(eh, Object.assign({}, this.$attrs, {
                  class: [`${l}-modal`, this.$attrs.class],
                  ref: "bodyRef",
                  theme: this.mergedTheme.peers.Dialog,
                  themeOverrides: this.mergedTheme.peerOverrides.Dialog
                }, cr(this.$props, Qd), {
                  titleClass: this.dialogTitleClass,
                  "aria-modal": "true"
                }), e) : this.preset === "card" ? x(GE, Object.assign({}, this.$attrs, {
                  ref: "bodyRef",
                  class: [`${l}-modal`, this.$attrs.class],
                  theme: this.mergedTheme.peers.Card,
                  themeOverrides: this.mergedTheme.peerOverrides.Card
                }, cr(this.$props, WE), {
                  headerClass: this.cardHeaderClass,
                  "aria-modal": "true",
                  role: "dialog"
                }), e) : this.childNodeRef = a, f);
              }
            });
          }
        })];
      }
    })), [[zs, this.displayDirective === "if" || this.displayed || this.show]]) : null;
  }
}), ux = L([V("modal-container", `
 position: fixed;
 left: 0;
 top: 0;
 height: 0;
 width: 0;
 display: flex;
 `), V("modal-mask", `
 position: fixed;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 background-color: rgba(0, 0, 0, .4);
 `, [Kl({
  enterDuration: ".25s",
  leaveDuration: ".25s",
  enterCubicBezier: "var(--n-bezier-ease-out)",
  leaveCubicBezier: "var(--n-bezier-ease-out)"
})]), V("modal-body-wrapper", `
 position: fixed;
 left: 0;
 right: 0;
 top: 0;
 bottom: 0;
 overflow: visible;
 `, [V("modal-scroll-content", `
 min-height: 100%;
 display: flex;
 position: relative;
 `), K("mask-hidden", "pointer-events: none;", [V("modal-scroll-content", [L("> *", `
 pointer-events: all;
 `)])])]), V("modal", `
 position: relative;
 align-self: center;
 color: var(--n-text-color);
 margin: auto;
 box-shadow: var(--n-box-shadow);
 `, [PE({
  duration: ".25s",
  enterScale: ".5"
}), L(`.${Zs}`, `
 cursor: move;
 user-select: none;
 `)])]), nh = Object.assign(Object.assign(Object.assign(Object.assign({}, We.props), {
  show: Boolean,
  showMask: {
    type: Boolean,
    default: !0
  },
  maskClosable: {
    type: Boolean,
    default: !0
  },
  preset: String,
  to: [String, Object],
  displayDirective: {
    type: String,
    default: "if"
  },
  transformOrigin: {
    type: String,
    default: "mouse"
  },
  zIndex: Number,
  autoFocus: {
    type: Boolean,
    default: !0
  },
  trapFocus: {
    type: Boolean,
    default: !0
  },
  closeOnEsc: {
    type: Boolean,
    default: !0
  },
  blockScroll: {
    type: Boolean,
    default: !0
  }
}), Zl), {
  draggable: [Boolean, Object],
  // events
  onEsc: Function,
  "onUpdate:show": [Function, Array],
  onUpdateShow: [Function, Array],
  onAfterEnter: Function,
  onBeforeLeave: Function,
  onAfterLeave: Function,
  onClose: Function,
  onPositiveClick: Function,
  onNegativeClick: Function,
  onMaskClick: Function,
  // private
  internalDialog: Boolean,
  internalModal: Boolean,
  internalAppear: {
    type: Boolean,
    default: void 0
  },
  // deprecated
  overlayStyle: [String, Object],
  onBeforeHide: Function,
  onAfterHide: Function,
  onHide: Function,
  unstableShowMask: {
    type: Boolean,
    default: void 0
  }
}), oh = /* @__PURE__ */ de({
  name: "Modal",
  inheritAttrs: !1,
  props: nh,
  slots: Object,
  setup(e) {
    const t = /* @__PURE__ */ ee(null), {
      mergedClsPrefixRef: n,
      namespaceRef: o,
      inlineThemeDisabled: r
    } = Dt(e), i = We("Modal", "-modal", ux, ox, e, n), s = Ml(64), l = Ll(), a = Nl(), c = e.internalDialog ? _e(Yd, null) : null, u = e.internalModal ? _e(C0, null) : null, f = E0();
    function g(P) {
      const {
        onUpdateShow: _,
        "onUpdate:show": m,
        onHide: O
      } = e;
      _ && Un(_, P), m && Un(m, P), O && !P && O(P);
    }
    function h() {
      const {
        onClose: P
      } = e;
      P ? Promise.resolve(P()).then((_) => {
        _ !== !1 && g(!1);
      }) : g(!1);
    }
    function p() {
      const {
        onPositiveClick: P
      } = e;
      P ? Promise.resolve(P()).then((_) => {
        _ !== !1 && g(!1);
      }) : g(!1);
    }
    function d() {
      const {
        onNegativeClick: P
      } = e;
      P ? Promise.resolve(P()).then((_) => {
        _ !== !1 && g(!1);
      }) : g(!1);
    }
    function b() {
      const {
        onBeforeLeave: P,
        onBeforeHide: _
      } = e;
      P && Un(P), _ && _();
    }
    function y() {
      const {
        onAfterLeave: P,
        onAfterHide: _
      } = e;
      P && Un(P), _ && _();
    }
    function E(P) {
      var _;
      const {
        onMaskClick: m
      } = e;
      m && m(P), e.maskClosable && !((_ = t.value) === null || _ === void 0) && _.contains(pl(P)) && g(!1);
    }
    function A(P) {
      var _;
      (_ = e.onEsc) === null || _ === void 0 || _.call(e), e.show && e.closeOnEsc && ry(P) && (f.value || g(!1));
    }
    ze(ld, {
      getMousePosition: () => {
        const P = c || u;
        if (P) {
          const {
            clickedRef: _,
            clickedPositionRef: m
          } = P;
          if (_.value && m.value)
            return m.value;
        }
        return s.value ? l.value : null;
      },
      mergedClsPrefixRef: n,
      mergedThemeRef: i,
      isMountedRef: a,
      appearRef: /* @__PURE__ */ jt(e, "internalAppear"),
      transformOriginRef: /* @__PURE__ */ jt(e, "transformOrigin")
    });
    const T = Z(() => {
      const {
        common: {
          cubicBezierEaseOut: P
        },
        self: {
          boxShadow: _,
          color: m,
          textColor: O
        }
      } = i.value;
      return {
        "--n-bezier-ease-out": P,
        "--n-box-shadow": _,
        "--n-color": m,
        "--n-text-color": O
      };
    }), w = r ? Rn("theme-class", void 0, T, e) : void 0;
    return {
      mergedClsPrefix: n,
      namespace: o,
      isMounted: a,
      containerRef: t,
      presetProps: Z(() => cr(e, ax)),
      handleEsc: A,
      handleAfterLeave: y,
      handleClickoutside: E,
      handleBeforeLeave: b,
      doUpdateShow: g,
      handleNegativeClick: d,
      handlePositiveClick: p,
      handleCloseClick: h,
      cssVars: r ? void 0 : T,
      themeClass: w == null ? void 0 : w.themeClass,
      onRender: w == null ? void 0 : w.onRender
    };
  },
  render() {
    const {
      mergedClsPrefix: e
    } = this;
    return x($0, {
      to: this.to,
      show: this.show
    }, {
      default: () => {
        var t;
        (t = this.onRender) === null || t === void 0 || t.call(this);
        const {
          showMask: n
        } = this;
        return ei(x("div", {
          role: "none",
          ref: "containerRef",
          class: [`${e}-modal-container`, this.themeClass, this.namespace],
          style: this.cssVars
        }, x(cx, Object.assign({
          style: this.overlayStyle
        }, this.$attrs, {
          ref: "bodyWrapper",
          displayDirective: this.displayDirective,
          show: this.show,
          preset: this.preset,
          autoFocus: this.autoFocus,
          trapFocus: this.trapFocus,
          draggable: this.draggable,
          blockScroll: this.blockScroll,
          maskHidden: !n
        }, this.presetProps, {
          onEsc: this.handleEsc,
          onClose: this.handleCloseClick,
          onNegativeClick: this.handleNegativeClick,
          onPositiveClick: this.handlePositiveClick,
          onBeforeLeave: this.handleBeforeLeave,
          onAfterEnter: this.onAfterEnter,
          onAfterLeave: this.handleAfterLeave,
          onClickoutside: n ? void 0 : this.handleClickoutside,
          renderMask: n ? () => {
            var o;
            return x(Pn, {
              name: "fade-in-transition",
              key: "mask",
              appear: (o = this.internalAppear) !== null && o !== void 0 ? o : this.isMounted
            }, {
              default: () => this.show ? x("div", {
                "aria-hidden": !0,
                ref: "containerRef",
                class: `${e}-modal-mask`,
                onClick: this.handleClickoutside
              }) : null
            });
          } : void 0
        }), this.$slots)), [[P0, {
          zIndex: this.zIndex,
          enabled: this.show
        }]]);
      }
    });
  }
}), fx = Object.assign(Object.assign({}, Ki), {
  onAfterEnter: Function,
  onAfterLeave: Function,
  transformOrigin: String,
  blockScroll: {
    type: Boolean,
    default: !0
  },
  closeOnEsc: {
    type: Boolean,
    default: !0
  },
  onEsc: Function,
  autoFocus: {
    type: Boolean,
    default: !0
  },
  internalStyle: [String, Object],
  maskClosable: {
    type: Boolean,
    default: !0
  },
  zIndex: Number,
  onPositiveClick: Function,
  onNegativeClick: Function,
  onClose: Function,
  onMaskClick: Function,
  draggable: [Boolean, Object]
}), dx = /* @__PURE__ */ de({
  name: "DialogEnvironment",
  props: Object.assign(Object.assign({}, fx), {
    internalKey: {
      type: String,
      required: !0
    },
    to: [String, Object],
    // private
    onInternalAfterLeave: {
      type: Function,
      required: !0
    }
  }),
  setup(e) {
    const t = /* @__PURE__ */ ee(!0);
    function n() {
      const {
        onInternalAfterLeave: u,
        internalKey: f,
        onAfterLeave: g
      } = e;
      u && u(f), g && g();
    }
    function o(u) {
      const {
        onPositiveClick: f
      } = e;
      f ? Promise.resolve(f(u)).then((g) => {
        g !== !1 && a();
      }) : a();
    }
    function r(u) {
      const {
        onNegativeClick: f
      } = e;
      f ? Promise.resolve(f(u)).then((g) => {
        g !== !1 && a();
      }) : a();
    }
    function i() {
      const {
        onClose: u
      } = e;
      u ? Promise.resolve(u()).then((f) => {
        f !== !1 && a();
      }) : a();
    }
    function s(u) {
      const {
        onMaskClick: f,
        maskClosable: g
      } = e;
      f && (f(u), g && a());
    }
    function l() {
      const {
        onEsc: u
      } = e;
      u && u();
    }
    function a() {
      t.value = !1;
    }
    function c(u) {
      t.value = u;
    }
    return {
      show: t,
      hide: a,
      handleUpdateShow: c,
      handleAfterLeave: n,
      handleCloseClick: i,
      handleNegativeClick: r,
      handlePositiveClick: o,
      handleMaskClick: s,
      handleEsc: l
    };
  },
  render() {
    const {
      handlePositiveClick: e,
      handleUpdateShow: t,
      handleNegativeClick: n,
      handleCloseClick: o,
      handleAfterLeave: r,
      handleMaskClick: i,
      handleEsc: s,
      to: l,
      zIndex: a,
      maskClosable: c,
      show: u
    } = this;
    return x(oh, {
      show: u,
      onUpdateShow: t,
      onMaskClick: i,
      onEsc: s,
      to: l,
      zIndex: a,
      maskClosable: c,
      onAfterEnter: this.onAfterEnter,
      onAfterLeave: r,
      closeOnEsc: this.closeOnEsc,
      blockScroll: this.blockScroll,
      autoFocus: this.autoFocus,
      transformOrigin: this.transformOrigin,
      draggable: this.draggable,
      internalAppear: !0,
      internalDialog: !0
    }, {
      default: ({
        draggableClass: f
      }) => x(eh, Object.assign({}, cr(this.$props, Qd), {
        titleClass: Gn([this.titleClass, f]),
        style: this.internalStyle,
        onClose: o,
        onNegativeClick: n,
        onPositiveClick: e
      }))
    });
  }
}), hx = {
  injectionKey: String,
  to: [String, Object]
}, px = /* @__PURE__ */ de({
  name: "DialogProvider",
  props: hx,
  setup() {
    const e = /* @__PURE__ */ ee([]), t = {};
    function n(l = {}) {
      const a = dr(), c = /* @__PURE__ */ Zn(Object.assign(Object.assign({}, l), {
        key: a,
        destroy: () => {
          var u;
          (u = t[`n-dialog-${a}`]) === null || u === void 0 || u.hide();
        }
      }));
      return e.value.push(c), c;
    }
    const o = ["info", "success", "warning", "error"].map((l) => (a) => n(Object.assign(Object.assign({}, a), {
      type: l
    })));
    function r(l) {
      const {
        value: a
      } = e;
      a.splice(a.findIndex((c) => c.key === l), 1);
    }
    function i() {
      Object.values(t).forEach((l) => {
        l == null || l.hide();
      });
    }
    const s = {
      create: n,
      destroyAll: i,
      info: o[0],
      success: o[1],
      warning: o[2],
      error: o[3]
    };
    return ze(Zd, s), ze(Yd, {
      clickedRef: Ml(64),
      clickedPositionRef: Ll()
    }), ze(YE, e), Object.assign(Object.assign({}, s), {
      dialogList: e,
      dialogInstRefs: t,
      handleAfterLeave: r
    });
  },
  render() {
    var e, t;
    return x(we, null, [this.dialogList.map((n) => x(dx, Hi(n, ["destroy", "style"], {
      internalStyle: n.style,
      to: this.to,
      ref: (o) => {
        o === null ? delete this.dialogInstRefs[`n-dialog-${n.key}`] : this.dialogInstRefs[`n-dialog-${n.key}`] = o;
      },
      internalKey: n.key,
      onInternalAfterLeave: this.handleAfterLeave
    }))), (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e)]);
  }
}), rh = "n-loading-bar", ih = "n-loading-bar-api";
function gx(e) {
  const {
    primaryColor: t,
    errorColor: n
  } = e;
  return {
    colorError: n,
    colorLoading: t,
    height: "2px"
  };
}
const mx = {
  common: In,
  self: gx
}, vx = V("loading-bar-container", `
 z-index: 5999;
 position: fixed;
 top: 0;
 left: 0;
 right: 0;
 height: 2px;
`, [Kl({
  enterDuration: "0.3s",
  leaveDuration: "0.8s"
}), V("loading-bar", `
 width: 100%;
 transition:
 max-width 4s linear,
 background .2s linear;
 height: var(--n-height);
 `, [K("starting", `
 background: var(--n-color-loading);
 `), K("finishing", `
 background: var(--n-color-loading);
 transition:
 max-width .2s linear,
 background .2s linear;
 `), K("error", `
 background: var(--n-color-error);
 transition:
 max-width .2s linear,
 background .2s linear;
 `)])]);
var Nr = function(e, t, n, o) {
  function r(i) {
    return i instanceof n ? i : new n(function(s) {
      s(i);
    });
  }
  return new (n || (n = Promise))(function(i, s) {
    function l(u) {
      try {
        c(o.next(u));
      } catch (f) {
        s(f);
      }
    }
    function a(u) {
      try {
        c(o.throw(u));
      } catch (f) {
        s(f);
      }
    }
    function c(u) {
      u.done ? i(u.value) : r(u.value).then(l, a);
    }
    c((o = o.apply(e, t || [])).next());
  });
};
function Br(e, t) {
  return `${t}-loading-bar ${t}-loading-bar--${e}`;
}
const bx = /* @__PURE__ */ de({
  name: "LoadingBar",
  props: {
    containerClass: String,
    containerStyle: [String, Object]
  },
  setup() {
    const {
      inlineThemeDisabled: e
    } = Dt(), {
      props: t,
      mergedClsPrefixRef: n
    } = _e(rh), o = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(!1);
    let a = !1;
    const c = /* @__PURE__ */ ee(!1), u = Z(() => {
      const {
        loadingBarStyle: w
      } = t;
      return w ? w[c.value ? "error" : "loading"] : "";
    });
    function f() {
      return Nr(this, void 0, void 0, function* () {
        r.value = !1, s.value = !1, a = !1, c.value = !1, l.value = !0, yield Ct(), l.value = !1;
      });
    }
    function g() {
      return Nr(this, arguments, void 0, function* (w = 0, P = 80, _ = "starting") {
        if (i.value = !0, yield f(), a) return;
        s.value = !0, yield Ct();
        const m = o.value;
        m && (m.style.maxWidth = `${w}%`, m.style.transition = "none", m.offsetWidth, m.className = Br(_, n.value), m.style.transition = "", m.style.maxWidth = `${P}%`);
      });
    }
    function h() {
      return Nr(this, void 0, void 0, function* () {
        if (a || c.value) return;
        i.value && (yield Ct()), a = !0;
        const w = o.value;
        w && (w.className = Br("finishing", n.value), w.style.maxWidth = "100%", w.offsetWidth, s.value = !1);
      });
    }
    function p() {
      if (!(a || c.value))
        if (!s.value)
          g(100, 100, "error").then(() => {
            c.value = !0;
            const w = o.value;
            w && (w.className = Br("error", n.value), w.offsetWidth, s.value = !1);
          });
        else {
          c.value = !0;
          const w = o.value;
          if (!w) return;
          w.className = Br("error", n.value), w.style.maxWidth = "100%", w.offsetWidth, s.value = !1;
        }
    }
    function d() {
      r.value = !0;
    }
    function b() {
      r.value = !1;
    }
    function y() {
      return Nr(this, void 0, void 0, function* () {
        yield f();
      });
    }
    const E = We("LoadingBar", "-loading-bar", vx, mx, t, n), A = Z(() => {
      const {
        self: {
          height: w,
          colorError: P,
          colorLoading: _
        }
      } = E.value;
      return {
        "--n-height": w,
        "--n-color-loading": _,
        "--n-color-error": P
      };
    }), T = e ? Rn("loading-bar", void 0, A, t) : void 0;
    return {
      mergedClsPrefix: n,
      loadingBarRef: o,
      started: i,
      loading: s,
      entering: r,
      transitionDisabled: l,
      start: g,
      error: p,
      finish: h,
      handleEnter: d,
      handleAfterEnter: b,
      handleAfterLeave: y,
      mergedLoadingBarStyle: u,
      cssVars: e ? void 0 : A,
      themeClass: T == null ? void 0 : T.themeClass,
      onRender: T == null ? void 0 : T.onRender
    };
  },
  render() {
    if (!this.started) return null;
    const {
      mergedClsPrefix: e
    } = this;
    return x(Pn, {
      name: "fade-in-transition",
      appear: !0,
      onEnter: this.handleEnter,
      onAfterEnter: this.handleAfterEnter,
      onAfterLeave: this.handleAfterLeave,
      css: !this.transitionDisabled
    }, {
      default: () => {
        var t;
        return (t = this.onRender) === null || t === void 0 || t.call(this), ei(x("div", {
          class: [`${e}-loading-bar-container`, this.themeClass, this.containerClass],
          style: this.containerStyle
        }, x("div", {
          ref: "loadingBarRef",
          class: [`${e}-loading-bar`],
          style: [this.cssVars, this.mergedLoadingBarStyle]
        })), [[zs, this.loading || !this.loading && this.entering]]);
      }
    });
  }
}), yx = Object.assign(Object.assign({}, We.props), {
  to: {
    type: [String, Object, Boolean],
    default: void 0
  },
  containerClass: String,
  containerStyle: [String, Object],
  loadingBarStyle: {
    type: Object
  }
}), Cx = /* @__PURE__ */ de({
  name: "LoadingBarProvider",
  props: yx,
  setup(e) {
    const t = Nl(), n = /* @__PURE__ */ ee(null), o = {
      start() {
        var i;
        t.value ? (i = n.value) === null || i === void 0 || i.start() : Ct(() => {
          var s;
          (s = n.value) === null || s === void 0 || s.start();
        });
      },
      error() {
        var i;
        t.value ? (i = n.value) === null || i === void 0 || i.error() : Ct(() => {
          var s;
          (s = n.value) === null || s === void 0 || s.error();
        });
      },
      finish() {
        var i;
        t.value ? (i = n.value) === null || i === void 0 || i.finish() : Ct(() => {
          var s;
          (s = n.value) === null || s === void 0 || s.finish();
        });
      }
    }, {
      mergedClsPrefixRef: r
    } = Dt(e);
    return ze(ih, o), ze(rh, {
      props: e,
      mergedClsPrefixRef: r
    }), Object.assign(o, {
      loadingBarRef: n
    });
  },
  render() {
    var e, t;
    return x(we, null, x(Di, {
      disabled: this.to === !1,
      to: this.to || "body"
    }, x(bx, {
      ref: "loadingBarRef",
      containerStyle: this.containerStyle,
      containerClass: this.containerClass
    })), (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e));
  }
});
function _x() {
  const e = _e(ih, null);
  return e === null && yo("use-loading-bar", "No outer <n-loading-bar-provider /> founded."), e;
}
const sh = "n-message-api", lh = "n-message-provider", Ex = {
  margin: "0 0 8px 0",
  padding: "10px 20px",
  maxWidth: "720px",
  minWidth: "420px",
  iconMargin: "0 10px 0 0",
  closeMargin: "0 0 0 10px",
  closeSize: "20px",
  closeIconSize: "16px",
  iconSize: "20px",
  fontSize: "14px"
};
function xx(e) {
  const {
    textColor2: t,
    closeIconColor: n,
    closeIconColorHover: o,
    closeIconColorPressed: r,
    infoColor: i,
    successColor: s,
    errorColor: l,
    warningColor: a,
    popoverColor: c,
    boxShadow2: u,
    primaryColor: f,
    lineHeight: g,
    borderRadius: h,
    closeColorHover: p,
    closeColorPressed: d
  } = e;
  return Object.assign(Object.assign({}, Ex), {
    closeBorderRadius: h,
    textColor: t,
    textColorInfo: t,
    textColorSuccess: t,
    textColorError: t,
    textColorWarning: t,
    textColorLoading: t,
    color: c,
    colorInfo: c,
    colorSuccess: c,
    colorError: c,
    colorWarning: c,
    colorLoading: c,
    boxShadow: u,
    boxShadowInfo: u,
    boxShadowSuccess: u,
    boxShadowError: u,
    boxShadowWarning: u,
    boxShadowLoading: u,
    iconColor: t,
    iconColorInfo: i,
    iconColorSuccess: s,
    iconColorWarning: a,
    iconColorError: l,
    iconColorLoading: f,
    closeColorHover: p,
    closeColorPressed: d,
    closeIconColor: n,
    closeIconColorHover: o,
    closeIconColorPressed: r,
    closeColorHoverInfo: p,
    closeColorPressedInfo: d,
    closeIconColorInfo: n,
    closeIconColorHoverInfo: o,
    closeIconColorPressedInfo: r,
    closeColorHoverSuccess: p,
    closeColorPressedSuccess: d,
    closeIconColorSuccess: n,
    closeIconColorHoverSuccess: o,
    closeIconColorPressedSuccess: r,
    closeColorHoverError: p,
    closeColorPressedError: d,
    closeIconColorError: n,
    closeIconColorHoverError: o,
    closeIconColorPressedError: r,
    closeColorHoverWarning: p,
    closeColorPressedWarning: d,
    closeIconColorWarning: n,
    closeIconColorHoverWarning: o,
    closeIconColorPressedWarning: r,
    closeColorHoverLoading: p,
    closeColorPressedLoading: d,
    closeIconColorLoading: n,
    closeIconColorHoverLoading: o,
    closeIconColorPressedLoading: r,
    loadingColor: f,
    lineHeight: g,
    borderRadius: h,
    border: "0"
  });
}
const wx = {
  common: In,
  self: xx
}, ah = {
  icon: Function,
  type: {
    type: String,
    default: "info"
  },
  content: [String, Number, Function],
  showIcon: {
    type: Boolean,
    default: !0
  },
  closable: Boolean,
  keepAliveOnHover: Boolean,
  spinProps: Object,
  onClose: Function,
  onMouseenter: Function,
  onMouseleave: Function
}, Sx = L([V("message-wrapper", `
 margin: var(--n-margin);
 z-index: 0;
 transform-origin: top center;
 display: flex;
 `, [FE({
  overflow: "visible",
  originalTransition: "transform .3s var(--n-bezier)",
  enterToProps: {
    transform: "scale(1)"
  },
  leaveToProps: {
    transform: "scale(0.85)"
  }
})]), V("message", `
 box-sizing: border-box;
 display: flex;
 align-items: center;
 transition:
 color .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier),
 margin-bottom .3s var(--n-bezier);
 padding: var(--n-padding);
 border-radius: var(--n-border-radius);
 border: var(--n-border);
 flex-wrap: nowrap;
 overflow: hidden;
 max-width: var(--n-max-width);
 color: var(--n-text-color);
 background-color: var(--n-color);
 box-shadow: var(--n-box-shadow);
 `, [q("content", `
 display: inline-block;
 line-height: var(--n-line-height);
 font-size: var(--n-font-size);
 `), q("icon", `
 position: relative;
 margin: var(--n-icon-margin);
 height: var(--n-icon-size);
 width: var(--n-icon-size);
 font-size: var(--n-icon-size);
 flex-shrink: 0;
 `, [["default", "info", "success", "warning", "error", "loading"].map((e) => K(`${e}-type`, [L("> *", `
 color: var(--n-icon-color-${e});
 transition: color .3s var(--n-bezier);
 `)])), L("> *", `
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `, [gi()])]), q("close", `
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 flex-shrink: 0;
 `, [L("&:hover", `
 color: var(--n-close-icon-color-hover);
 `), L("&:active", `
 color: var(--n-close-icon-color-pressed);
 `)])]), V("message-container", `
 z-index: 6000;
 position: fixed;
 height: 0;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: center;
 `, [K("top", `
 top: 12px;
 left: 0;
 right: 0;
 `), K("top-left", `
 top: 12px;
 left: 12px;
 right: 0;
 align-items: flex-start;
 `), K("top-right", `
 top: 12px;
 left: 0;
 right: 12px;
 align-items: flex-end;
 `), K("bottom", `
 bottom: 4px;
 left: 0;
 right: 0;
 justify-content: flex-end;
 `), K("bottom-left", `
 bottom: 4px;
 left: 12px;
 right: 0;
 justify-content: flex-end;
 align-items: flex-start;
 `), K("bottom-right", `
 bottom: 4px;
 left: 0;
 right: 12px;
 justify-content: flex-end;
 align-items: flex-end;
 `)])]), Ox = {
  info: () => x(pi, null),
  success: () => x(Vl, null),
  warning: () => x(Gl, null),
  error: () => x(Wl, null),
  default: () => null
}, Tx = /* @__PURE__ */ de({
  name: "Message",
  props: Object.assign(Object.assign({}, ah), {
    render: Function
  }),
  setup(e) {
    const {
      inlineThemeDisabled: t,
      mergedRtlRef: n
    } = Dt(e), {
      props: o,
      mergedClsPrefixRef: r
    } = _e(lh), i = wo("Message", n, r), s = We("Message", "-message", Sx, wx, o, r), l = Z(() => {
      const {
        type: c
      } = e, {
        common: {
          cubicBezierEaseInOut: u
        },
        self: {
          padding: f,
          margin: g,
          maxWidth: h,
          iconMargin: p,
          closeMargin: d,
          closeSize: b,
          iconSize: y,
          fontSize: E,
          lineHeight: A,
          borderRadius: T,
          border: w,
          iconColorInfo: P,
          iconColorSuccess: _,
          iconColorWarning: m,
          iconColorError: O,
          iconColorLoading: N,
          closeIconSize: z,
          closeBorderRadius: I,
          [re("textColor", c)]: G,
          [re("boxShadow", c)]: ie,
          [re("color", c)]: ce,
          [re("closeColorHover", c)]: se,
          [re("closeColorPressed", c)]: te,
          [re("closeIconColor", c)]: W,
          [re("closeIconColorPressed", c)]: Ee,
          [re("closeIconColorHover", c)]: Ae
        }
      } = s.value;
      return {
        "--n-bezier": u,
        "--n-margin": g,
        "--n-padding": f,
        "--n-max-width": h,
        "--n-font-size": E,
        "--n-icon-margin": p,
        "--n-icon-size": y,
        "--n-close-icon-size": z,
        "--n-close-border-radius": I,
        "--n-close-size": b,
        "--n-close-margin": d,
        "--n-text-color": G,
        "--n-color": ce,
        "--n-box-shadow": ie,
        "--n-icon-color-info": P,
        "--n-icon-color-success": _,
        "--n-icon-color-warning": m,
        "--n-icon-color-error": O,
        "--n-icon-color-loading": N,
        "--n-close-color-hover": se,
        "--n-close-color-pressed": te,
        "--n-close-icon-color": W,
        "--n-close-icon-color-pressed": Ee,
        "--n-close-icon-color-hover": Ae,
        "--n-line-height": A,
        "--n-border-radius": T,
        "--n-border": w
      };
    }), a = t ? Rn("message", Z(() => e.type[0]), l, {}) : void 0;
    return {
      mergedClsPrefix: r,
      rtlEnabled: i,
      messageProviderProps: o,
      handleClose() {
        var c;
        (c = e.onClose) === null || c === void 0 || c.call(e);
      },
      cssVars: t ? void 0 : l,
      themeClass: a == null ? void 0 : a.themeClass,
      onRender: a == null ? void 0 : a.onRender,
      placement: o.placement
    };
  },
  render() {
    const {
      render: e,
      type: t,
      closable: n,
      content: o,
      mergedClsPrefix: r,
      cssVars: i,
      themeClass: s,
      onRender: l,
      icon: a,
      handleClose: c,
      showIcon: u
    } = this;
    l == null || l();
    let f;
    return x("div", {
      class: [`${r}-message-wrapper`, s],
      onMouseenter: this.onMouseenter,
      onMouseleave: this.onMouseleave,
      style: [{
        alignItems: this.placement.startsWith("top") ? "flex-start" : "flex-end"
      }, i]
    }, e ? e(this.$props) : x("div", {
      class: [`${r}-message ${r}-message--${t}-type`, this.rtlEnabled && `${r}-message--rtl`]
    }, (f = Px(a, t, r, this.spinProps)) && u ? x("div", {
      class: `${r}-message__icon ${r}-message__icon--${t}-type`
    }, x(Xl, null, {
      default: () => f
    })) : null, x("div", {
      class: `${r}-message__content`
    }, ut(o)), n ? x(Vi, {
      clsPrefix: r,
      class: `${r}-message__close`,
      onClick: c,
      absolute: !0
    }) : null));
  }
});
function Px(e, t, n, o) {
  if (typeof e == "function")
    return e();
  {
    const r = t === "loading" ? x(Vd, Object.assign({
      clsPrefix: n,
      strokeWidth: 24,
      scale: 0.85
    }, o)) : Ox[t]();
    return r ? x(Wi, {
      clsPrefix: n,
      key: t
    }, {
      default: () => r
    }) : null;
  }
}
const Ax = /* @__PURE__ */ de({
  name: "MessageEnvironment",
  props: Object.assign(Object.assign({}, ah), {
    duration: {
      type: Number,
      default: 3e3
    },
    onAfterLeave: Function,
    onLeave: Function,
    internalKey: {
      type: String,
      required: !0
    },
    // private
    onInternalAfterLeave: Function,
    // deprecated
    onHide: Function,
    onAfterHide: Function
  }),
  setup(e) {
    let t = null;
    const n = /* @__PURE__ */ ee(!0);
    hn(() => {
      o();
    });
    function o() {
      const {
        duration: u
      } = e;
      u && (t = window.setTimeout(s, u));
    }
    function r(u) {
      u.currentTarget === u.target && t !== null && (window.clearTimeout(t), t = null);
    }
    function i(u) {
      u.currentTarget === u.target && o();
    }
    function s() {
      const {
        onHide: u
      } = e;
      n.value = !1, t && (window.clearTimeout(t), t = null), u && u();
    }
    function l() {
      const {
        onClose: u
      } = e;
      u && u(), s();
    }
    function a() {
      const {
        onAfterLeave: u,
        onInternalAfterLeave: f,
        onAfterHide: g,
        internalKey: h
      } = e;
      u && u(), f && f(h), g && g();
    }
    function c() {
      s();
    }
    return {
      show: n,
      hide: s,
      handleClose: l,
      handleAfterLeave: a,
      handleMouseleave: i,
      handleMouseenter: r,
      deactivate: c
    };
  },
  render() {
    return x(Wd, {
      appear: !0,
      onAfterLeave: this.handleAfterLeave,
      onLeave: this.onLeave
    }, {
      default: () => [this.show ? x(Tx, {
        content: this.content,
        type: this.type,
        icon: this.icon,
        showIcon: this.showIcon,
        closable: this.closable,
        spinProps: this.spinProps,
        onClose: this.handleClose,
        onMouseenter: this.keepAliveOnHover ? this.handleMouseenter : void 0,
        onMouseleave: this.keepAliveOnHover ? this.handleMouseleave : void 0
      }) : null]
    });
  }
}), Rx = Object.assign(Object.assign({}, We.props), {
  to: [String, Object],
  duration: {
    type: Number,
    default: 3e3
  },
  keepAliveOnHover: Boolean,
  max: Number,
  placement: {
    type: String,
    default: "top"
  },
  closable: Boolean,
  containerClass: String,
  containerStyle: [String, Object]
}), Ix = /* @__PURE__ */ de({
  name: "MessageProvider",
  props: Rx,
  setup(e) {
    const {
      mergedClsPrefixRef: t
    } = Dt(e), n = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee({}), r = {
      create(a, c) {
        return i(a, Object.assign({
          type: "default"
        }, c));
      },
      info(a, c) {
        return i(a, Object.assign(Object.assign({}, c), {
          type: "info"
        }));
      },
      success(a, c) {
        return i(a, Object.assign(Object.assign({}, c), {
          type: "success"
        }));
      },
      warning(a, c) {
        return i(a, Object.assign(Object.assign({}, c), {
          type: "warning"
        }));
      },
      error(a, c) {
        return i(a, Object.assign(Object.assign({}, c), {
          type: "error"
        }));
      },
      loading(a, c) {
        return i(a, Object.assign(Object.assign({}, c), {
          type: "loading"
        }));
      },
      destroyAll: l
    };
    ze(lh, {
      props: e,
      mergedClsPrefixRef: t
    }), ze(sh, r);
    function i(a, c) {
      const u = dr(), f = /* @__PURE__ */ Zn(Object.assign(Object.assign({}, c), {
        content: a,
        key: u,
        destroy: () => {
          var h;
          (h = o.value[u]) === null || h === void 0 || h.hide();
        }
      })), {
        max: g
      } = e;
      return g && n.value.length >= g && n.value.shift(), n.value.push(f), f;
    }
    function s(a) {
      n.value.splice(n.value.findIndex((c) => c.key === a), 1), delete o.value[a];
    }
    function l() {
      Object.values(o.value).forEach((a) => {
        a.hide();
      });
    }
    return Object.assign({
      mergedClsPrefix: t,
      messageRefs: o,
      messageList: n,
      handleAfterLeave: s
    }, r);
  },
  render() {
    var e, t, n;
    return x(we, null, (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e), this.messageList.length ? x(Di, {
      to: (n = this.to) !== null && n !== void 0 ? n : "body"
    }, x("div", {
      class: [`${this.mergedClsPrefix}-message-container`, `${this.mergedClsPrefix}-message-container--${this.placement}`, this.containerClass],
      key: "message-container",
      style: this.containerStyle
    }, this.messageList.map((o) => x(Ax, Object.assign({
      ref: (r) => {
        r && (this.messageRefs[o.key] = r);
      },
      internalKey: o.key,
      onInternalAfterLeave: this.handleAfterLeave
    }, Hi(o, ["destroy"], void 0), {
      duration: o.duration === void 0 ? this.duration : o.duration,
      keepAliveOnHover: o.keepAliveOnHover === void 0 ? this.keepAliveOnHover : o.keepAliveOnHover,
      closable: o.closable === void 0 ? this.closable : o.closable
    }))))) : null);
  }
});
function Dx() {
  const e = _e(sh, null);
  return e === null && yo("use-message", "No outer <n-message-provider /> founded. See prerequisite in https://www.naiveui.com/en-US/os-theme/components/message for more details. If you want to use `useMessage` outside setup, please check https://www.naiveui.com/zh-CN/os-theme/components/message#Q-&-A."), e;
}
const $x = /* @__PURE__ */ de({
  name: "ModalEnvironment",
  props: Object.assign(Object.assign({}, nh), {
    internalKey: {
      type: String,
      required: !0
    },
    // private
    onInternalAfterLeave: {
      type: Function,
      required: !0
    }
  }),
  setup(e) {
    const t = /* @__PURE__ */ ee(!0);
    function n() {
      const {
        onInternalAfterLeave: u,
        internalKey: f,
        onAfterLeave: g
      } = e;
      u && u(f), g && g();
    }
    function o() {
      const {
        onPositiveClick: u
      } = e;
      u ? Promise.resolve(u()).then((f) => {
        f !== !1 && a();
      }) : a();
    }
    function r() {
      const {
        onNegativeClick: u
      } = e;
      u ? Promise.resolve(u()).then((f) => {
        f !== !1 && a();
      }) : a();
    }
    function i() {
      const {
        onClose: u
      } = e;
      u ? Promise.resolve(u()).then((f) => {
        f !== !1 && a();
      }) : a();
    }
    function s(u) {
      const {
        onMaskClick: f,
        maskClosable: g
      } = e;
      f && (f(u), g && a());
    }
    function l() {
      const {
        onEsc: u
      } = e;
      u && u();
    }
    function a() {
      t.value = !1;
    }
    function c(u) {
      t.value = u;
    }
    return {
      show: t,
      hide: a,
      handleUpdateShow: c,
      handleAfterLeave: n,
      handleCloseClick: i,
      handleNegativeClick: r,
      handlePositiveClick: o,
      handleMaskClick: s,
      handleEsc: l
    };
  },
  render() {
    const {
      handleUpdateShow: e,
      handleAfterLeave: t,
      handleMaskClick: n,
      handleEsc: o,
      show: r
    } = this;
    return x(oh, Object.assign({}, this.$props, {
      show: r,
      onUpdateShow: e,
      onMaskClick: n,
      onEsc: o,
      onAfterLeave: t,
      internalAppear: !0,
      internalModal: !0
    }), this.$slots);
  }
}), Fx = {
  to: [String, Object]
}, Lx = /* @__PURE__ */ de({
  name: "ModalProvider",
  props: Fx,
  setup() {
    const e = /* @__PURE__ */ ee([]), t = {};
    function n(s = {}) {
      const l = dr(), a = /* @__PURE__ */ Zn(Object.assign(Object.assign({}, s), {
        key: l,
        destroy: () => {
          var c;
          (c = t[`n-modal-${l}`]) === null || c === void 0 || c.hide();
        }
      }));
      return e.value.push(a), a;
    }
    function o(s) {
      const {
        value: l
      } = e;
      l.splice(l.findIndex((a) => a.key === s), 1);
    }
    function r() {
      Object.values(t).forEach((s) => {
        s == null || s.hide();
      });
    }
    const i = {
      create: n,
      destroyAll: r
    };
    return ze(th, i), ze(rx, {
      clickedRef: Ml(64),
      clickedPositionRef: Ll()
    }), ze(ix, e), Object.assign(Object.assign({}, i), {
      modalList: e,
      modalInstRefs: t,
      handleAfterLeave: o
    });
  },
  render() {
    var e, t;
    return x(we, null, [this.modalList.map((n) => {
      var o;
      return x($x, Hi(n, ["destroy", "render"], {
        to: (o = n.to) !== null && o !== void 0 ? o : this.to,
        ref: (r) => {
          r === null ? delete this.modalInstRefs[`n-modal-${n.key}`] : this.modalInstRefs[`n-modal-${n.key}`] = r;
        },
        internalKey: n.key,
        onInternalAfterLeave: this.handleAfterLeave
      }), {
        default: n.render
      });
    }), (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e)]);
  }
}), Mx = {
  closeMargin: "16px 12px",
  closeSize: "20px",
  closeIconSize: "16px",
  width: "365px",
  padding: "16px",
  titleFontSize: "16px",
  metaFontSize: "12px",
  descriptionFontSize: "12px"
};
function Nx(e) {
  const {
    textColor2: t,
    successColor: n,
    infoColor: o,
    warningColor: r,
    errorColor: i,
    popoverColor: s,
    closeIconColor: l,
    closeIconColorHover: a,
    closeIconColorPressed: c,
    closeColorHover: u,
    closeColorPressed: f,
    textColor1: g,
    textColor3: h,
    borderRadius: p,
    fontWeightStrong: d,
    boxShadow2: b,
    lineHeight: y,
    fontSize: E
  } = e;
  return Object.assign(Object.assign({}, Mx), {
    borderRadius: p,
    lineHeight: y,
    fontSize: E,
    headerFontWeight: d,
    iconColor: t,
    iconColorSuccess: n,
    iconColorInfo: o,
    iconColorWarning: r,
    iconColorError: i,
    color: s,
    textColor: t,
    closeIconColor: l,
    closeIconColorHover: a,
    closeIconColorPressed: c,
    closeBorderRadius: p,
    closeColorHover: u,
    closeColorPressed: f,
    headerTextColor: g,
    descriptionTextColor: h,
    actionTextColor: t,
    boxShadow: b
  });
}
const Bx = {
  name: "Notification",
  common: In,
  peers: {
    Scrollbar: ql
  },
  self: Nx
}, qi = "n-notification-provider", kx = /* @__PURE__ */ de({
  name: "NotificationContainer",
  props: {
    scrollable: {
      type: Boolean,
      required: !0
    },
    placement: {
      type: String,
      required: !0
    }
  },
  setup() {
    const {
      mergedThemeRef: e,
      mergedClsPrefixRef: t,
      wipTransitionCountRef: n
    } = _e(qi), o = /* @__PURE__ */ ee(null);
    return Ai(() => {
      var r, i;
      n.value > 0 ? (r = o == null ? void 0 : o.value) === null || r === void 0 || r.classList.add("transitioning") : (i = o == null ? void 0 : o.value) === null || i === void 0 || i.classList.remove("transitioning");
    }), {
      selfRef: o,
      mergedTheme: e,
      mergedClsPrefix: t,
      transitioning: n
    };
  },
  render() {
    const {
      $slots: e,
      scrollable: t,
      mergedClsPrefix: n,
      mergedTheme: o,
      placement: r
    } = this;
    return x("div", {
      ref: "selfRef",
      class: [`${n}-notification-container`, t && `${n}-notification-container--scrollable`, `${n}-notification-container--${r}`]
    }, t ? x(Gi, {
      theme: o.peers.Scrollbar,
      themeOverrides: o.peerOverrides.Scrollbar,
      contentStyle: {
        overflow: "hidden"
      }
    }, e) : e);
  }
}), Hx = {
  info: () => x(pi, null),
  success: () => x(Vl, null),
  warning: () => x(Gl, null),
  error: () => x(Wl, null),
  default: () => null
}, Jl = {
  closable: {
    type: Boolean,
    default: !0
  },
  type: {
    type: String,
    default: "default"
  },
  avatar: Function,
  title: [String, Function],
  description: [String, Function],
  content: [String, Function],
  meta: [String, Function],
  action: [String, Function],
  onClose: {
    type: Function,
    required: !0
  },
  keepAliveOnHover: Boolean,
  onMouseenter: Function,
  onMouseleave: Function
}, zx = ki(Jl), jx = /* @__PURE__ */ de({
  name: "Notification",
  props: Jl,
  setup(e) {
    const {
      mergedClsPrefixRef: t,
      mergedThemeRef: n,
      props: o
    } = _e(qi), {
      inlineThemeDisabled: r,
      mergedRtlRef: i
    } = Dt(), s = wo("Notification", i, t), l = Z(() => {
      const {
        type: c
      } = e, {
        self: {
          color: u,
          textColor: f,
          closeIconColor: g,
          closeIconColorHover: h,
          closeIconColorPressed: p,
          headerTextColor: d,
          descriptionTextColor: b,
          actionTextColor: y,
          borderRadius: E,
          headerFontWeight: A,
          boxShadow: T,
          lineHeight: w,
          fontSize: P,
          closeMargin: _,
          closeSize: m,
          width: O,
          padding: N,
          closeIconSize: z,
          closeBorderRadius: I,
          closeColorHover: G,
          closeColorPressed: ie,
          titleFontSize: ce,
          metaFontSize: se,
          descriptionFontSize: te,
          [re("iconColor", c)]: W
        },
        common: {
          cubicBezierEaseOut: Ee,
          cubicBezierEaseIn: Ae,
          cubicBezierEaseInOut: ve
        }
      } = n.value, {
        left: Re,
        right: ot,
        top: Je,
        bottom: Zt
      } = En(N);
      return {
        "--n-color": u,
        "--n-font-size": P,
        "--n-text-color": f,
        "--n-description-text-color": b,
        "--n-action-text-color": y,
        "--n-title-text-color": d,
        "--n-title-font-weight": A,
        "--n-bezier": ve,
        "--n-bezier-ease-out": Ee,
        "--n-bezier-ease-in": Ae,
        "--n-border-radius": E,
        "--n-box-shadow": T,
        "--n-close-border-radius": I,
        "--n-close-color-hover": G,
        "--n-close-color-pressed": ie,
        "--n-close-icon-color": g,
        "--n-close-icon-color-hover": h,
        "--n-close-icon-color-pressed": p,
        "--n-line-height": w,
        "--n-icon-color": W,
        "--n-close-margin": _,
        "--n-close-size": m,
        "--n-close-icon-size": z,
        "--n-width": O,
        "--n-padding-left": Re,
        "--n-padding-right": ot,
        "--n-padding-top": Je,
        "--n-padding-bottom": Zt,
        "--n-title-font-size": ce,
        "--n-meta-font-size": se,
        "--n-description-font-size": te
      };
    }), a = r ? Rn("notification", Z(() => e.type[0]), l, o) : void 0;
    return {
      mergedClsPrefix: t,
      showAvatar: Z(() => e.avatar || e.type !== "default"),
      handleCloseClick() {
        e.onClose();
      },
      rtlEnabled: s,
      cssVars: r ? void 0 : l,
      themeClass: a == null ? void 0 : a.themeClass,
      onRender: a == null ? void 0 : a.onRender
    };
  },
  render() {
    var e;
    const {
      mergedClsPrefix: t
    } = this;
    return (e = this.onRender) === null || e === void 0 || e.call(this), x("div", {
      class: [`${t}-notification-wrapper`, this.themeClass],
      onMouseenter: this.onMouseenter,
      onMouseleave: this.onMouseleave,
      style: this.cssVars
    }, x("div", {
      class: [`${t}-notification`, this.rtlEnabled && `${t}-notification--rtl`, this.themeClass, {
        [`${t}-notification--closable`]: this.closable,
        [`${t}-notification--show-avatar`]: this.showAvatar
      }],
      style: this.cssVars
    }, this.showAvatar ? x("div", {
      class: `${t}-notification__avatar`
    }, this.avatar ? ut(this.avatar) : this.type !== "default" ? x(Wi, {
      clsPrefix: t
    }, {
      default: () => Hx[this.type]()
    }) : null) : null, this.closable ? x(Vi, {
      clsPrefix: t,
      class: `${t}-notification__close`,
      onClick: this.handleCloseClick
    }) : null, x("div", {
      ref: "bodyRef",
      class: `${t}-notification-main`
    }, this.title ? x("div", {
      class: `${t}-notification-main__header`
    }, ut(this.title)) : null, this.description ? x("div", {
      class: `${t}-notification-main__description`
    }, ut(this.description)) : null, this.content ? x("pre", {
      class: `${t}-notification-main__content`
    }, ut(this.content)) : null, this.meta || this.action ? x("div", {
      class: `${t}-notification-main-footer`
    }, this.meta ? x("div", {
      class: `${t}-notification-main-footer__meta`
    }, ut(this.meta)) : null, this.action ? x("div", {
      class: `${t}-notification-main-footer__action`
    }, ut(this.action)) : null) : null)));
  }
}), Ux = Object.assign(Object.assign({}, Jl), {
  duration: Number,
  onClose: Function,
  onLeave: Function,
  onAfterEnter: Function,
  onAfterLeave: Function,
  /** @deprecated */
  onHide: Function,
  /** @deprecated */
  onAfterShow: Function,
  /** @deprecated */
  onAfterHide: Function
}), Xx = /* @__PURE__ */ de({
  name: "NotificationEnvironment",
  props: Object.assign(Object.assign({}, Ux), {
    // private
    internalKey: {
      type: String,
      required: !0
    },
    onInternalAfterLeave: {
      type: Function,
      required: !0
    }
  }),
  setup(e) {
    const {
      wipTransitionCountRef: t
    } = _e(qi), n = /* @__PURE__ */ ee(!0);
    let o = null;
    function r() {
      n.value = !1, o && window.clearTimeout(o);
    }
    function i(p) {
      t.value++, Ct(() => {
        p.style.height = `${p.offsetHeight}px`, p.style.maxHeight = "0", p.style.transition = "none", p.offsetHeight, p.style.transition = "", p.style.maxHeight = p.style.height;
      });
    }
    function s(p) {
      t.value--, p.style.height = "", p.style.maxHeight = "";
      const {
        onAfterEnter: d,
        onAfterShow: b
      } = e;
      d && d(), b && b();
    }
    function l(p) {
      t.value++, p.style.maxHeight = `${p.offsetHeight}px`, p.style.height = `${p.offsetHeight}px`, p.offsetHeight;
    }
    function a(p) {
      const {
        onHide: d
      } = e;
      d && d(), p.style.maxHeight = "0", p.offsetHeight;
    }
    function c() {
      t.value--;
      const {
        onAfterLeave: p,
        onInternalAfterLeave: d,
        onAfterHide: b,
        internalKey: y
      } = e;
      p && p(), d(y), b && b();
    }
    function u() {
      const {
        duration: p
      } = e;
      p && (o = window.setTimeout(r, p));
    }
    function f(p) {
      p.currentTarget === p.target && o !== null && (window.clearTimeout(o), o = null);
    }
    function g(p) {
      p.currentTarget === p.target && u();
    }
    function h() {
      const {
        onClose: p
      } = e;
      p ? Promise.resolve(p()).then((d) => {
        d !== !1 && r();
      }) : r();
    }
    return hn(() => {
      e.duration && (o = window.setTimeout(r, e.duration));
    }), {
      show: n,
      hide: r,
      handleClose: h,
      handleAfterLeave: c,
      handleLeave: a,
      handleBeforeLeave: l,
      handleAfterEnter: s,
      handleBeforeEnter: i,
      handleMouseenter: f,
      handleMouseleave: g
    };
  },
  render() {
    return x(Pn, {
      name: "notification-transition",
      appear: !0,
      // convert to any since Element is not compatible with HTMLElement
      onBeforeEnter: this.handleBeforeEnter,
      onAfterEnter: this.handleAfterEnter,
      onBeforeLeave: this.handleBeforeLeave,
      onLeave: this.handleLeave,
      onAfterLeave: this.handleAfterLeave
    }, {
      default: () => this.show ? x(jx, Object.assign({}, cr(this.$props, zx), {
        onClose: this.handleClose,
        onMouseenter: this.duration && this.keepAliveOnHover ? this.handleMouseenter : void 0,
        onMouseleave: this.duration && this.keepAliveOnHover ? this.handleMouseleave : void 0
      })) : null
    });
  }
}), Wx = L([V("notification-container", `
 z-index: 4000;
 position: fixed;
 overflow: visible;
 display: flex;
 flex-direction: column;
 align-items: flex-end;
 `, [L(">", [V("scrollbar", `
 width: initial;
 overflow: visible;
 height: -moz-fit-content !important;
 height: fit-content !important;
 max-height: 100vh !important;
 `, [L(">", [V("scrollbar-container", `
 height: -moz-fit-content !important;
 height: fit-content !important;
 max-height: 100vh !important;
 `, [V("scrollbar-content", `
 padding-top: 12px;
 padding-bottom: 33px;
 `)])])])]), K("top, top-right, top-left", `
 top: 12px;
 `, [L("&.transitioning >", [V("scrollbar", [L(">", [V("scrollbar-container", `
 min-height: 100vh !important;
 `)])])])]), K("bottom, bottom-right, bottom-left", `
 bottom: 12px;
 `, [L(">", [V("scrollbar", [L(">", [V("scrollbar-container", [V("scrollbar-content", `
 padding-bottom: 12px;
 `)])])])]), V("notification-wrapper", `
 display: flex;
 align-items: flex-end;
 margin-bottom: 0;
 margin-top: 12px;
 `)]), K("top, bottom", `
 left: 50%;
 transform: translateX(-50%);
 `, [V("notification-wrapper", [L("&.notification-transition-enter-from, &.notification-transition-leave-to", `
 transform: scale(0.85);
 `), L("&.notification-transition-leave-from, &.notification-transition-enter-to", `
 transform: scale(1);
 `)])]), K("top", [V("notification-wrapper", `
 transform-origin: top center;
 `)]), K("bottom", [V("notification-wrapper", `
 transform-origin: bottom center;
 `)]), K("top-right, bottom-right", [V("notification", `
 margin-left: 28px;
 margin-right: 16px;
 `)]), K("top-left, bottom-left", [V("notification", `
 margin-left: 16px;
 margin-right: 28px;
 `)]), K("top-right", `
 right: 0;
 `, [kr("top-right")]), K("top-left", `
 left: 0;
 `, [kr("top-left")]), K("bottom-right", `
 right: 0;
 `, [kr("bottom-right")]), K("bottom-left", `
 left: 0;
 `, [kr("bottom-left")]), K("scrollable", [K("top-right", `
 top: 0;
 `), K("top-left", `
 top: 0;
 `), K("bottom-right", `
 bottom: 0;
 `), K("bottom-left", `
 bottom: 0;
 `)]), V("notification-wrapper", `
 margin-bottom: 12px;
 `, [L("&.notification-transition-enter-from, &.notification-transition-leave-to", `
 opacity: 0;
 margin-top: 0 !important;
 margin-bottom: 0 !important;
 `), L("&.notification-transition-leave-from, &.notification-transition-enter-to", `
 opacity: 1;
 `), L("&.notification-transition-leave-active", `
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier-ease-in),
 max-height .3s var(--n-bezier),
 margin-top .3s linear,
 margin-bottom .3s linear,
 box-shadow .3s var(--n-bezier);
 `), L("&.notification-transition-enter-active", `
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 transform .3s var(--n-bezier-ease-out),
 max-height .3s var(--n-bezier),
 margin-top .3s linear,
 margin-bottom .3s linear,
 box-shadow .3s var(--n-bezier);
 `)]), V("notification", `
 background-color: var(--n-color);
 color: var(--n-text-color);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier),
 opacity .3s var(--n-bezier),
 box-shadow .3s var(--n-bezier);
 font-family: inherit;
 font-size: var(--n-font-size);
 font-weight: 400;
 position: relative;
 display: flex;
 overflow: hidden;
 flex-shrink: 0;
 padding-left: var(--n-padding-left);
 padding-right: var(--n-padding-right);
 width: var(--n-width);
 max-width: calc(100vw - 16px - 16px);
 border-radius: var(--n-border-radius);
 box-shadow: var(--n-box-shadow);
 box-sizing: border-box;
 opacity: 1;
 `, [q("avatar", [V("icon", `
 color: var(--n-icon-color);
 `), V("base-icon", `
 color: var(--n-icon-color);
 `)]), K("show-avatar", [V("notification-main", `
 margin-left: 40px;
 width: calc(100% - 40px); 
 `)]), K("closable", [V("notification-main", [L("> *:first-child", `
 padding-right: 20px;
 `)]), q("close", `
 position: absolute;
 top: 0;
 right: 0;
 margin: var(--n-close-margin);
 transition:
 background-color .3s var(--n-bezier),
 color .3s var(--n-bezier);
 `)]), q("avatar", `
 position: absolute;
 top: var(--n-padding-top);
 left: var(--n-padding-left);
 width: 28px;
 height: 28px;
 font-size: 28px;
 display: flex;
 align-items: center;
 justify-content: center;
 `, [V("icon", "transition: color .3s var(--n-bezier);")]), V("notification-main", `
 padding-top: var(--n-padding-top);
 padding-bottom: var(--n-padding-bottom);
 box-sizing: border-box;
 display: flex;
 flex-direction: column;
 margin-left: 8px;
 width: calc(100% - 8px);
 `, [V("notification-main-footer", `
 display: flex;
 align-items: center;
 justify-content: space-between;
 margin-top: 12px;
 `, [q("meta", `
 font-size: var(--n-meta-font-size);
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-description-text-color);
 `), q("action", `
 cursor: pointer;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-action-text-color);
 `)]), q("header", `
 font-weight: var(--n-title-font-weight);
 font-size: var(--n-title-font-size);
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-title-text-color);
 `), q("description", `
 margin-top: 8px;
 font-size: var(--n-description-font-size);
 white-space: pre-wrap;
 word-wrap: break-word;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-description-text-color);
 `), q("content", `
 line-height: var(--n-line-height);
 margin: 12px 0 0 0;
 font-family: inherit;
 white-space: pre-wrap;
 word-wrap: break-word;
 transition: color .3s var(--n-bezier-ease-out);
 color: var(--n-text-color);
 `, [L("&:first-child", "margin: 0;")])])])])]);
function kr(e) {
  const n = e.split("-")[1] === "left" ? "calc(-100%)" : "calc(100%)";
  return V("notification-wrapper", [L("&.notification-transition-enter-from, &.notification-transition-leave-to", `
 transform: translate(${n}, 0);
 `), L("&.notification-transition-leave-from, &.notification-transition-enter-to", `
 transform: translate(0, 0);
 `)]);
}
const ch = "n-notification-api", Vx = Object.assign(Object.assign({}, We.props), {
  containerClass: String,
  containerStyle: [String, Object],
  to: [String, Object],
  scrollable: {
    type: Boolean,
    default: !0
  },
  max: Number,
  placement: {
    type: String,
    default: "top-right"
  },
  keepAliveOnHover: Boolean
}), Gx = /* @__PURE__ */ de({
  name: "NotificationProvider",
  props: Vx,
  setup(e) {
    const {
      mergedClsPrefixRef: t
    } = Dt(e), n = /* @__PURE__ */ ee([]), o = {}, r = /* @__PURE__ */ new Set();
    function i(h) {
      const p = dr(), d = () => {
        r.add(p), o[p] && o[p].hide();
      }, b = /* @__PURE__ */ Zn(Object.assign(Object.assign({}, h), {
        key: p,
        destroy: d,
        hide: d,
        deactivate: d
      })), {
        max: y
      } = e;
      if (y && n.value.length - r.size >= y) {
        let E = !1, A = 0;
        for (const T of n.value) {
          if (!r.has(T.key)) {
            o[T.key] && (T.destroy(), E = !0);
            break;
          }
          A++;
        }
        E || n.value.splice(A, 1);
      }
      return n.value.push(b), b;
    }
    const s = ["info", "success", "warning", "error"].map((h) => (p) => i(Object.assign(Object.assign({}, p), {
      type: h
    })));
    function l(h) {
      r.delete(h), n.value.splice(n.value.findIndex((p) => p.key === h), 1);
    }
    const a = We("Notification", "-notification", Wx, Bx, e, t), c = {
      create: i,
      info: s[0],
      success: s[1],
      warning: s[2],
      error: s[3],
      open: f,
      destroyAll: g
    }, u = /* @__PURE__ */ ee(0);
    ze(ch, c), ze(qi, {
      props: e,
      mergedClsPrefixRef: t,
      mergedThemeRef: a,
      wipTransitionCountRef: u
    });
    function f(h) {
      return i(h);
    }
    function g() {
      Object.values(n.value).forEach((h) => {
        h.hide();
      });
    }
    return Object.assign({
      mergedClsPrefix: t,
      notificationList: n,
      notificationRefs: o,
      handleAfterLeave: l
    }, c);
  },
  render() {
    var e, t, n;
    const {
      placement: o
    } = this;
    return x(we, null, (t = (e = this.$slots).default) === null || t === void 0 ? void 0 : t.call(e), this.notificationList.length ? x(Di, {
      to: (n = this.to) !== null && n !== void 0 ? n : "body"
    }, x(kx, {
      class: this.containerClass,
      style: this.containerStyle,
      scrollable: this.scrollable && o !== "top" && o !== "bottom",
      placement: o
    }, {
      default: () => this.notificationList.map((r) => x(Xx, Object.assign({
        ref: (i) => {
          const s = r.key;
          i === null ? delete this.notificationRefs[s] : this.notificationRefs[s] = i;
        }
      }, Hi(r, ["destroy", "hide", "deactivate"]), {
        internalKey: r.key,
        onInternalAfterLeave: this.handleAfterLeave,
        keepAliveOnHover: r.keepAliveOnHover === void 0 ? this.keepAliveOnHover : r.keepAliveOnHover
      })))
    })) : null);
  }
});
function Kx() {
  const e = _e(ch, null);
  return e === null && yo("use-notification", "No outer `n-notification-provider` found."), e;
}
const qx = /* @__PURE__ */ de({
  name: "InjectionExtractor",
  props: {
    onSetup: Function
  },
  setup(e, {
    slots: t
  }) {
    var n;
    return (n = e.onSetup) === null || n === void 0 || n.call(e), () => {
      var o;
      return (o = t.default) === null || o === void 0 ? void 0 : o.call(t);
    };
  }
}), Yx = {
  message: Dx,
  notification: Kx,
  loadingBar: _x,
  dialog: ZE,
  modal: sx
};
function Zx({
  providersAndProps: e,
  configProviderProps: t
}) {
  let n = s0(r);
  const o = {
    app: n
  };
  function r() {
    return x(qE, Yr(t), {
      default: () => e.map(({
        type: l,
        Provider: a,
        props: c
      }) => x(a, Yr(c), {
        default: () => x(qx, {
          onSetup: () => o[l] = Yx[l]()
        })
      }))
    });
  }
  let i;
  return bo && (i = document.createElement("div"), document.body.appendChild(i), n.mount(i)), Object.assign({
    unmount: () => {
      var l;
      if (n === null || i === null) {
        mo("discrete", "unmount call no need because discrete app has been unmounted");
        return;
      }
      n.unmount(), (l = i.parentNode) === null || l === void 0 || l.removeChild(i), i = null, n = null;
    }
  }, o);
}
function Jx(e, {
  configProviderProps: t,
  messageProviderProps: n,
  dialogProviderProps: o,
  notificationProviderProps: r,
  loadingBarProviderProps: i,
  modalProviderProps: s
} = {}) {
  const l = [];
  return e.forEach((c) => {
    switch (c) {
      case "message":
        l.push({
          type: c,
          Provider: Ix,
          props: n
        });
        break;
      case "notification":
        l.push({
          type: c,
          Provider: Gx,
          props: r
        });
        break;
      case "dialog":
        l.push({
          type: c,
          Provider: px,
          props: o
        });
        break;
      case "loadingBar":
        l.push({
          type: c,
          Provider: Cx,
          props: i
        });
        break;
      case "modal":
        l.push({
          type: c,
          Provider: Lx,
          props: s
        });
    }
  }), Zx({
    providersAndProps: l,
    configProviderProps: t
  });
}
const { modal: Yi } = Jx(["modal"]), Zi = 10050;
function x1(e) {
  const t = Yi.create({
    preset: "card",
    closable: !1,
    zIndex: Zi,
    style: {
      width: "300px",
      textAlign: "center"
    },
    content: e,
    contentStyle: {
      whiteSpace: "pre-wrap"
    },
    footer: () => x(Yn, { type: "primary", style: { marginTop: "10px" }, onClick: () => t.destroy() }, () => "确定")
  });
}
function w1(e, t) {
  const n = Yi.create({
    title: e,
    preset: "card",
    closable: !1,
    zIndex: Zi,
    style: {
      width: "320px",
      textAlign: "center"
    },
    contentStyle: {
      whiteSpace: "pre-wrap"
    },
    content: t,
    footer: () => x(Yn, { type: "primary", style: { marginTop: "10px" }, onClick: () => n.destroy() }, () => "确定")
  });
}
function S1(e, t) {
  const n = Yi.create({
    preset: "card",
    title: e,
    closable: !0,
    zIndex: Zi,
    style: { width: "420px" },
    // 标题前的警告图标
    headerExtra: void 0,
    content: t,
    contentStyle: { whiteSpace: "pre-wrap", textAlign: "left", lineHeight: "1.7" },
    footerStyle: { display: "flex", justifyContent: "flex-end" },
    footer: () => x(Yn, { type: "primary", onClick: () => n.destroy() }, () => "确定")
  });
}
function Qx(e) {
  const t = Yi.create({
    preset: "card",
    title: e.title,
    closable: !1,
    maskClosable: !1,
    closeOnEsc: !1,
    zIndex: Zi,
    style: { width: "420px" },
    content: e.content,
    contentStyle: { whiteSpace: "pre-wrap", textAlign: "left", lineHeight: "1.7" },
    footerStyle: { display: "flex", justifyContent: "flex-end" },
    footer: () => x("div", { style: "display: flex; gap: 10px; justify-content: flex-end;" }, [
      x(
        Yn,
        {
          type: "primary",
          onClick: async () => {
            var n;
            t.destroy();
            try {
              await ((n = e.onConfirm) == null ? void 0 : n.call(e));
            } catch {
            }
          }
        },
        () => e.confirmText || "确定"
      )
    ])
  });
}
const Ql = "close", uh = "reload", Ji = "file-delete", Qi = "logout", ew = {
  [vg]: Ql,
  [bg]: uh,
  [yg]: Ji,
  [Cg]: Qi
};
function tw(e) {
  return ew[e] ?? null;
}
function nw(e, t) {
  if (!e || typeof t != "function")
    return () => {
    };
  const n = (o) => {
    var i;
    const r = typeof o == "string" ? o : ((i = o == null ? void 0 : o.detail) == null ? void 0 : i.reason) ?? (o == null ? void 0 : o.reason) ?? "";
    t(r);
  };
  return e.addEventListener(ho, n), () => {
    e.removeEventListener(ho, n);
  };
}
function Yc(e = {}) {
  if (typeof e.closeWindow == "function") {
    e.closeWindow();
    return;
  }
  typeof window < "u" && typeof window.close == "function" && window.close();
}
async function ow(e, t = {}) {
  var n;
  if (e === Ji) {
    Yc(t);
    return;
  }
  if (e === Ql) {
    typeof t.requestClose == "function" ? await t.requestClose("force-close") : typeof t.onClose == "function" ? await t.onClose("force-close") : Yc(t);
    return;
  }
  (e === uh || e === Qi) && (typeof t.reload == "function" ? t.reload() : typeof window < "u" && ((n = window.location) != null && n.reload) && window.location.reload());
}
function rw(e, t) {
  if (e === Ji)
    return {
      close: !0,
      titleKey: "dialog.forceAction.fileDeleteTitle",
      messageKey: "dialog.forceAction.fileDeleteMessage"
    };
  if (e === Qi)
    return {
      close: !0,
      titleKey: "dialog.forceAction.logoutTitle",
      messageKey: "dialog.forceAction.logoutMessage"
    };
  const n = e === Ql, o = t === !0;
  return n ? {
    close: !0,
    titleKey: "dialog.forceAction.closeTitle",
    messageKey: o ? "dialog.forceAction.closeMessageExternal" : "dialog.forceAction.closeMessage"
  } : {
    close: !1,
    titleKey: "dialog.forceAction.readTitle",
    messageKey: o ? "dialog.forceAction.readMessageExternal" : "dialog.forceAction.readMessage"
  };
}
function iw(e = {}) {
  const t = String(e.officeUriPrefix || "").replace(/\/+$/, ""), n = String(e.docId || "").trim();
  return `${t}/office-api/documents/${encodeURIComponent(n)}/permission-requests`;
}
function sw(e = {}) {
  const t = String(e.officeUriPrefix || "").replace(/\/+$/, ""), n = String(e.docId || "").trim(), o = e.mode === "edit" ? "?mode=edit" : "";
  return `${t}/office-api/documents/${encodeURIComponent(n)}/reopen-url${o}`;
}
function fh(e = {}, t = {}) {
  const n = typeof t.fetchImpl == "function" ? t.fetchImpl : (...s) => fetch(...s), o = typeof t.getToken == "function" ? t.getToken : dh, r = { Accept: "application/json" }, i = o();
  return i && (r.Authorization = `Bearer ${i}`), Promise.resolve(n(sw(e), {
    method: "GET",
    headers: r
  })).then(Js).then((s) => s && typeof s.url == "string" ? s.url.trim() : "");
}
function dh() {
  try {
    return sessionStorage.getItem("office_tab_token") || "";
  } catch {
    return "";
  }
}
async function Js(e) {
  let t = null;
  try {
    t = await e.json();
  } catch {
    t = null;
  }
  if (e && e.ok)
    return t;
  const n = t && typeof t == "object" ? t.error : null, o = typeof n == "string" ? n : n && typeof n.message == "string" && n.message ? n.message : `request failed (${e ? e.status : "unknown"})`, r = new Error(o);
  throw r.status = e ? e.status : 0, r.code = n && typeof n == "object" && n.code ? n.code : "permission_request_failed", r;
}
function lw(e = {}, t = {}) {
  const n = typeof t.fetchImpl == "function" ? t.fetchImpl : (...s) => fetch(...s), o = typeof t.getToken == "function" ? t.getToken : dh, r = iw(e);
  function i(s) {
    const l = { Accept: "application/json" }, a = o();
    return a && (l.Authorization = `Bearer ${a}`), s && (l["Content-Type"] = "application/json"), l;
  }
  return {
    permissionRequest(s, l, a = "") {
      const c = new URLSearchParams({
        resourceURI: String(s || ""),
        resourceType: String(Number(l) || 0)
      }), u = String(a || e.action || "").trim();
      return u && c.set("action", u), Promise.resolve(n(`${r}?${c.toString()}`, {
        method: "GET",
        headers: i(!1)
      })).then(Js);
    },
    createPermissionRequest(s = {}) {
      const l = {
        resourceURI: String(s.resourceURI || ""),
        resourceType: Number(s.resourceType) || 2,
        permission: String(s.permission || ""),
        reason: String(s.reason || "")
      }, a = String(s.action || e.action || "").trim();
      return a && (l.action = a), Promise.resolve(n(r, {
        method: "POST",
        headers: i(!0),
        body: JSON.stringify(l)
      })).then(Js);
    }
  };
}
let Hr = null;
async function aw(e, t = "", n = {}) {
  if (!e)
    throw new Error("permission apply script url is required");
  if (Hr && Hr.scriptUrl === e)
    return Hr.module;
  if (typeof document < "u" && t && !document.querySelector('link[data-fylar-drive-permission="style"]')) {
    const s = document.createElement("link");
    s.rel = "stylesheet", s.href = t, s.setAttribute("data-fylar-drive-permission", "style"), (document.head || document.body).appendChild(s);
  }
  const r = await (typeof n.importModule == "function" ? n.importModule : (s) => import(
    /* @vite-ignore */
    s
  ))(e), i = r && typeof r.openPermissionApply == "function" ? r : r && r.default && typeof r.default.openPermissionApply == "function" ? r.default : null;
  if (!i)
    throw new Error("drive permission apply api is unavailable");
  return Hr = { scriptUrl: e, module: i }, i;
}
async function cw(e = {}, t = {}) {
  return (await aw(e.scriptUrl || "", e.styleUrl || "", t)).openPermissionApply({
    api: e.api,
    resourceURI: e.resourceURI || "",
    resourceName: e.resourceName || "",
    resourceType: Number(e.resourceType) || 2,
    action: e.action,
    lang: e.lang,
    onApplied: e.onApplied,
    onApproved: e.onApproved
  });
}
async function O1(e, t = "", n = {}) {
  let o = !1;
  const r = String(e.action || "edit").trim(), i = { ...e, action: r };
  if (await cw({
    ...i,
    api: lw(i, n),
    resourceURI: e.docId,
    resourceName: t,
    onApproved: () => {
      o = !0;
    }
  }, n), !o) return null;
  const s = await fh({ ...e, mode: "edit" }, n);
  if (!s) throw new Error("document reopen url is unavailable");
  return s;
}
function xs(e, t) {
  if (typeof e != "function")
    return t;
  try {
    const n = e(t);
    return typeof n == "string" && n.trim() && n !== t ? n : t;
  } catch {
    return t;
  }
}
function uw(e, t = {}) {
  let n = !1, o = !1;
  const r = t.external === !0;
  async function i() {
    if (!t.docId)
      return !1;
    try {
      const l = await fh({
        officeUriPrefix: t.officeUriPrefix || "",
        docId: t.docId || ""
      });
      return l ? (typeof window < "u" && window.location && (typeof window.location.assign == "function" ? window.location.assign(l) : window.location.href = l), !0) : !1;
    } catch (l) {
      return !1;
    }
  }
  const s = nw(e, (l) => {
    if (n || o)
      return;
    const a = tw(l);
    if (!a)
      return;
    o = !0;
    const c = rw(a, r), u = c.titleKey || (c.close ? "dialog.forceAction.closeTitle" : "dialog.forceAction.readTitle"), f = xs(t.t, u), g = xs(t.t, c.messageKey), h = xs(t.t, "common.confirm");
    Qx({
      title: f,
      content: g,
      confirmText: h,
      onConfirm: async () => {
        try {
          if (a !== Ji && a !== Qi && !r && await i())
            return;
          await ow(a, t);
        } catch (p) {
        } finally {
          o = !1;
        }
      }
    });
  });
  return () => {
    n = !0, s();
  };
}
const fw = Symbol(), qo = /* @__PURE__ */ new Map(), fo = /* @__PURE__ */ new Map(), Qs = /* @__PURE__ */ new WeakMap();
let Ho;
function T1(e) {
  Ho = e;
}
function dw(e) {
  return e ?? window;
}
function el(e) {
  const t = Qs.get(e);
  t && (t(), Qs.delete(e));
}
function hw(e) {
  if (!e || e.__officeSdkDocumentEventsDisposePatched)
    return;
  const t = e.dispose, n = e.destroy;
  typeof t == "function" && (e.dispose = function(...o) {
    return el(e), t.apply(this, o);
  }), typeof n == "function" && n !== t && (e.destroy = function(...o) {
    return el(e), n.apply(this, o);
  }), Object.defineProperty(e, "__officeSdkDocumentEventsDisposePatched", {
    value: !0,
    enumerable: !1,
    configurable: !1,
    writable: !1
  });
}
function zr(e) {
  var t, n, o;
  return !!((t = e == null ? void 0 : e.isDisposed) != null && t.call(e) || (o = (n = e == null ? void 0 : e.__internalApp) == null ? void 0 : n.isDisposed) != null && o.call(n));
}
function pw(e) {
  if (document.visibilityState === "hidden" || zr(e))
    return;
  const t = e.Document || e.Viewer;
  typeof (t == null ? void 0 : t.updateVisibleArea) == "function" && requestAnimationFrame(() => {
    if (!(document.visibilityState === "hidden" || zr(e)))
      try {
        Promise.resolve(t.updateVisibleArea()).catch((n) => {
          zr(e);
        });
      } catch (n) {
        zr(e);
      }
  });
}
function gw(e, t, n, o, r) {
  var c;
  el(e);
  const i = [], s = (u) => {
    typeof u == "function" && i.push(u);
  };
  s(Fo.addInitEvent(e, n, o, Ho.global.t, r.requestClose, r.onClose));
  const l = r.coreExt && typeof r.coreExt == "object" ? r.coreExt : {};
  switch (s(uw(o, {
    t: (c = Ho == null ? void 0 : Ho.global) == null ? void 0 : c.t,
    requestClose: r.requestClose,
    onClose: r.onClose,
    pickerScriptUrl: r.pickerScriptUrl || l.pickerScriptUrl || "",
    pickerStyleUrl: r.pickerStyleUrl || l.pickerStyleUrl || "",
    fileUri: r.fileUri || l.fileUri || "",
    fileName: r.fileName || l.fileName || "",
    external: r.external === !0 || l.external === !0,
    docId: r.docId || "",
    officeUriPrefix: l.officeUriPrefix || l.uriPrefix || ""
  })), t) {
    case ts.WORD: {
      s(Fo.addDocEvent(e, o));
      break;
    }
    case ts.EXCEL: {
      s(Fo.addXLSEvent(e, o));
      break;
    }
    case ts.PPT: {
      s(Fo.addPPTEvent(e, o));
      break;
    }
  }
  const a = () => {
    pw(e);
  };
  document.addEventListener("visibilitychange", a), Qs.set(e, () => {
    document.removeEventListener("visibilitychange", a), i.forEach((u) => {
      try {
        u();
      } catch (f) {
      }
    });
  }), hw(e);
}
function mw(e = {}) {
  return {
    docId: e.docId,
    mainDom: e.mainDom,
    eventTarget: dw(e.eventTarget)
  };
}
function vw(e) {
  e != null && e.docId && qo.set(e.docId, e);
}
function bw(e, t) {
  !e || !t || (fo.set(e, t), t.finally(() => {
    fo.get(e) === t && fo.delete(e);
  }).catch(() => {
  }));
}
function yw(e) {
  if (!e || !qo.has(e))
    return null;
  const t = qo.get(e);
  return qo.delete(e), t;
}
async function Cw(e) {
  if (!e || !fo.has(e))
    return null;
  const t = fo.get(e);
  try {
    const n = await t;
    return n != null && n.docId && qo.delete(n.docId), n;
  } catch {
    return null;
  }
}
function hh(e = {}) {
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
async function _w(e, t) {
  !e || !t || !Object.prototype.hasOwnProperty.call(t, "readOnly") || await e.setReadOnly(!!t.readOnly);
}
function Ew(e) {
  return e == null ? void 0 : e[fw];
}
async function xw(e = {}) {
  const t = fo.get(e.docId);
  if (t)
    return t;
  const n = mu(hh(e)).then((o) => (vw(o), o));
  return bw(e.docId, n), n;
}
async function ph(e = {}) {
  const { docId: t, mainDom: n, eventTarget: o } = mw(e);
  if (e.probeOnly) {
    const u = await xw({
      ...e,
      eventTarget: o
    });
    return {
      docId: u.docId,
      docType: u.docType
    };
  }
  if (!n)
    throw new Error("OpenDocument requires a mount element");
  let r = yw(t);
  r || (r = await Cw(t)), r || (r = await mu(hh({
    ...e,
    docId: t,
    eventTarget: o
  })));
  const { app: i, docType: s } = r, l = Xg(i);
  i.mount(n), gw(i, s, n, o, e);
  const a = Ew(e);
  typeof (a == null ? void 0 : a.beforeRender) == "function" && await a.beforeRender(i, {
    docId: r.docId ?? t,
    docType: s
  }), await _w(l, e.widgetMode);
  const c = await i.render();
  return {
    docId: r.docId ?? t,
    docType: s,
    app: i,
    cancelled: c === Jh
  };
}
const _t = {
  WORD: 1,
  EXCEL: 2,
  PPT: 3,
  PDF: 4,
  OFD: 5,
  TXT: 6
}, es = Object.freeze({
  /** 文档正常 */
  NORMAL: 0,
  /** 原文档位置的文件不存在 */
  FILE_NOT_FOUND: 1,
  /* 新建的文档，还未保存，将提示保存位置，逻辑等同于另存为*/
  NEW_DOCUMENT: 2
}), ww = Object.freeze({
  /** 未知类型，创建会话时使用该默认值 */
  UNKNOW: 0,
  /** SDK 创建的会话 */
  SDK: 1,
  /** 在线文档会话 */
  ONLINE: 2,
  /** PC 应用创建的会话 */
  PCAPP: 3
});
function Sw() {
  return {
    docx: () => import("./mountDocxApp.js?t=1798598428276").then((e) => e.E),
    xlsx: () => import("./mountXlsxApp.js?t=1798598428276"),
    pptx: () => import("./mountPptxApp.js?t=1798598428276").then((e) => e.y)
  };
}
function Ow(e) {
  return {
    ...Sw(),
    ...e
  };
}
function Tw(e) {
  switch (e) {
    case _t.WORD:
      return "docx";
    case _t.EXCEL:
      return "xlsx";
    case _t.PPT:
      return "pptx";
    default:
      throw new Error(`office sdk does not support docType ${e}`);
  }
}
async function Pw(e, t, n, o, r) {
  const i = Tw(e), s = o[i];
  if (typeof s != "function")
    throw new Error(`office sdk app loader is not configured for ${i}`);
  const l = await s();
  if (typeof l.mount != "function")
    throw new Error(`office sdk app module for ${i} does not export mount(...)`);
  return l.mount(t, n, r);
}
const Aw = "Local User", Rw = "#2F80ED";
function gh(e) {
  return {
    ...e,
    commonName: (e == null ? void 0 : e.commonName) ?? Aw,
    avatar: (e == null ? void 0 : e.avatar) ?? "",
    opts: (e == null ? void 0 : e.opts) ?? { color: Rw }
  };
}
function mh(e) {
  return {
    ...e,
    vendorBaseUrl: Xh
  };
}
let tl = null, lt = null;
function vh(e) {
  return e.replace(/\/$/, "");
}
function Iw(e) {
  const t = new URL(e, window.location.href), n = new URL("./licenseWorker.worker.js", t);
  return n.search = t.search, n.href;
}
function bh() {
  if (!tl)
    throw new Error(
      "Office SDK runtime is not ready. Please verify the SDK assets are deployed correctly and retry opening the document."
    );
  return tl;
}
function Dw(e) {
  const t = bh();
  return {
    ...e,
    coreExt: mh(e.coreExt),
    user: gh(e.user),
    lang: e.lang ?? t.lang,
    assetBaseUrl: e.assetBaseUrl ?? t.assetBaseUrl,
    workerUrl: e.workerUrl ?? t.workerUrl,
    localeAssetRoot: e.localeAssetRoot ?? t.localeAssetRoot
  };
}
function $w(e) {
  tl = {
    ...e,
    appLoaders: Ow(e.appLoaders)
  }, Fg({
    loadBrowser: async () => ({ default: e.core }),
    loadLocale: async () => ({ default: e.locale })
  });
}
function Fw(e) {
  return {
    core: e.core,
    locale: e.locale,
    mount(t) {
      return $w(e), rS(t);
    }
  };
}
function Lw(e) {
  if (e.target instanceof HTMLElement)
    return e.target;
  if (typeof e.target == "string") {
    const t = document.querySelector(e.target);
    if (!t)
      throw new Error(`mount target "${e.target}" not found`);
    return t;
  }
  if (e.domId) {
    const t = document.getElementById(e.domId);
    if (!t)
      throw new Error(`mount target #${e.domId} not found`);
    return t;
  }
  throw new Error("mount target is required");
}
function Mw(e) {
  e.replaceChildren();
  const t = document.createElement("div");
  return t.className = "office-sdk-root", e.appendChild(t), t;
}
function Nw() {
  const e = import.meta.url;
  return vh(new URL("./", e).href);
}
function Bw(e) {
  const t = vh(e.assetBaseUrl ?? Nw()), n = e.workerUrl ?? `${t}/worker/index.js`;
  return {
    apibase: e.apibase ?? window.location.origin,
    uriprefix: e.uriprefix ?? "",
    lang: e.lang ?? window.navigator.language,
    assetBaseUrl: t,
    localeAssetRoot: e.localeAssetRoot ?? `${t}/locale-assets`,
    workerUrl: nl(n)
  };
}
function yh(e, t) {
  const n = window;
  Iw(e.workerUrl), n.__OFFICE_SDK_RUNTIME__ = {
    // assetBaseUrl: config.assetBaseUrl,
    // localeAssetRoot: config.localeAssetRoot,
    // workerUrl: config.workerUrl,
    // licenseWorkerUrl
  }, n.__OFFICE_SDK_MOUNT__ = !0, n.__OFFICE_SDK_MOUNT_COUNT__ = (lt == null ? void 0 : lt.mountCount) ?? 0, t && (document.title = t);
}
function kw(e, t) {
  return e.apibase === t.apibase && e.uriprefix === t.uriprefix && e.lang === t.lang && e.assetBaseUrl === t.assetBaseUrl && e.localeAssetRoot === t.localeAssetRoot && e.workerUrl === t.workerUrl;
}
function Hw(e, t) {
  const n = Bw(t);
  if (lt) {
    if (lt.core !== e.core || lt.locale !== e.locale || !kw(lt.config, n))
      throw new Error(
        "office sdk can mount multiple active instances only when they share the same runtime and page-level config (apibase, uriprefix, lang, worker and asset roots)"
      );
  } else
    lt = {
      config: n,
      core: e.core,
      locale: e.locale,
      mountCount: 0
    };
  lt.mountCount += 1, yh(n, t.title);
}
function Zc() {
  if (!lt)
    return;
  if (lt.mountCount -= 1, lt.mountCount > 0) {
    yh(lt.config);
    return;
  }
  const e = window;
  delete e.__OFFICE_SDK_RUNTIME__, delete e.__OFFICE_SDK_MOUNT__, delete e.__OFFICE_SDK_MOUNT_COUNT__, lt = null;
}
function zw(e) {
  let t = 0;
  for (let n = 0; n < e.length; n += 1)
    t = (t << 5) - t + e.charCodeAt(n), t |= 0;
  return `widget-${Math.abs(t)}`;
}
function jw(e, t, n) {
  return typeof n == "string" && n ? `${e}:${n}` : typeof File < "u" && t instanceof File ? `${e}:${t.size}:${t.lastModified}:${t.type}` : typeof Blob < "u" && t instanceof Blob ? `${e}:${t.size}:${t.type}` : t instanceof ArrayBuffer ? `${e}:${t.byteLength}:arraybuffer` : ArrayBuffer.isView(t) ? `${e}:${t.byteLength}:view` : typeof t == "string" ? `${e}:${t}` : `${e}:local`;
}
function Uw(e) {
  return e instanceof ArrayBuffer ? e.slice(0) : ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength).slice().buffer : e;
}
function Xw(e, t, n) {
  ph({
    probeOnly: !0,
    docId: n.docId,
    file: Uw(n.file),
    fileUrl: n.fileUrl,
    fileName: n.fileName,
    user: e.user,
    eventTarget: t == null ? void 0 : t.eventTarget,
    title: e.title,
    widgetMode: e.widgetMode,
    coreExt: e.coreExt
  }).catch((o) => {
  });
}
async function Ww(e, t) {
  var l, a, c, u;
  const n = ((a = (l = e.coreExt) == null ? void 0 : l.session) == null ? void 0 : a.status) === es.NEW_DOCUMENT;
  if (!e.fileUrl && !e.file && !n)
    throw new Error('mount option "file" or "fileUrl" is required');
  const o = e.fileUrl || void 0, r = (c = e.fileName) == null ? void 0 : c.trim();
  if (!r)
    throw new Error('mount option "fileName" is required');
  const i = (u = su(r)) == null ? void 0 : u.docType, s = e.docId ?? zw(jw(r, e.file, o));
  return i ? (Xw(e, t, {
    docId: s,
    file: e.file,
    fileUrl: o,
    fileName: r
  }), {
    docId: s,
    docType: i,
    file: e.file,
    fileUrl: o,
    fileName: r
  }) : ph({
    probeOnly: !0,
    docId: s,
    file: e.file,
    fileUrl: o,
    fileName: r,
    user: e.user,
    eventTarget: t == null ? void 0 : t.eventTarget,
    title: e.title,
    widgetMode: e.widgetMode
  });
}
async function Vw(e, t, n, o, r) {
  if ([_t.PDF, _t.OFD, _t.TXT].includes(e))
    throw new Error(`office sdk does not support docType ${e}`);
  return Pw(e, t, n, o, r);
}
function Gw(e) {
  const t = Object.entries(_t).find(([, n]) => n === e);
  return t ? t[0] : null;
}
function Kw(e, t) {
  var n, o;
  return ((o = (n = e.store.state.file) == null ? void 0 : n.fileInfo) == null ? void 0 : o.docId) ?? t.docId ?? "";
}
const Jc = /* @__PURE__ */ new WeakMap();
function qw(e) {
  return !!(e && typeof e.then == "function");
}
function Yw(e) {
  return !!(e && typeof e == "object" && (typeof e.callFun == "function" || typeof e.addEventListener == "function"));
}
function Qc(e, t, n) {
  var o, r;
  try {
    (r = (o = e.store) == null ? void 0 : o.commit) == null || r.call(o, t, n);
  } catch {
  }
}
function Zw(e, t) {
  var n, o;
  try {
    (o = (n = e.commandService) == null ? void 0 : n.refreshSome) == null || o.call(n, t);
  } catch {
  }
}
function Jw(e, t) {
  var o, r;
  const n = (r = (o = e.store) == null ? void 0 : o.getters) == null ? void 0 : r["command/getVal"];
  return typeof n == "function" ? n(t) : void 0;
}
function ea(e, t, n) {
  Qc(e, "command/setState", {
    cmd: t,
    ui: { value: n }
  }), Qc(e, "command/setEnabled", {
    cmd: t,
    enabled: !0
  });
}
function Ch(e, t) {
  return e === "callFun" && typeof t[0] == "string" ? {
    methodName: t[0],
    args: t.slice(1)
  } : {
    methodName: String(e),
    args: t
  };
}
function eu(e, t) {
  var o, r;
  const n = (r = (o = e == null ? void 0 : e.Document) == null ? void 0 : o.getZoom) == null ? void 0 : r.call(o);
  if (typeof n == "number" && Number.isFinite(n)) {
    ea(t, "zoom", Math.round(n));
    return;
  }
  Zw(t, ["zoom"]);
}
function Qw(e, t) {
  var i, s, l;
  const n = e == null ? void 0 : e.Document, o = Jw(t, "paraSymbol"), r = {
    ...o && typeof o == "object" ? o : {},
    ParagraphMarks: !!((i = n == null ? void 0 : n.getShowParagraphMarks) != null && i.call(n)),
    PageBreak: !!((s = n == null ? void 0 : n.getShowPageBreak) != null && s.call(n)),
    SectionBreak: !!((l = n == null ? void 0 : n.getShowSectionBreak) != null && l.call(n))
  };
  ea(t, "paraSymbol", r);
}
function eS(e, t, n, o, r, i) {
  const { methodName: s, args: l } = Ch(r, i), a = t;
  if (o === "Document")
    switch (s) {
      case "setZoom":
        eu(a, n);
        break;
      case "setPageView": {
        if (e !== _t.WORD)
          break;
        const c = l[0];
        (c === "single" || c === "multi" || c === "wide") && ea(n, "pageViewSwitch", c), eu(a, n);
        break;
      }
      case "setShowParagraphMarks":
      case "setShowPageBreak":
      case "setShowSectionBreak":
        e === _t.WORD && Qw(a, n);
        break;
    }
}
function tu(e, t, n, o, r, i) {
  var l;
  const s = () => {
    var a, c, u, f;
    ((a = n.api) == null ? void 0 : a.docApp) !== t || (f = (u = (c = n.api) == null ? void 0 : c.docApp) == null ? void 0 : u.isDisposed) != null && f.call(u) || eS(
      e,
      t,
      n,
      o,
      r,
      i
    );
  };
  s(), typeof queueMicrotask == "function" ? queueMicrotask(s) : Promise.resolve().then(s), (l = window.requestAnimationFrame) == null || l.call(window, s), window.setTimeout(s, 0);
}
function tS(e, t, n) {
  return new Proxy(
    {},
    {
      get(o, r) {
        var l, a;
        const i = (a = (l = t.api) == null ? void 0 : l.docApp) == null ? void 0 : a[n], s = i == null ? void 0 : i[r];
        return typeof s != "function" ? s : (...c) => {
          var d, b;
          const u = (d = t.api) == null ? void 0 : d.docApp, { methodName: f } = Ch(r, c);
          if (f === "updateVisibleArea" && ((b = u == null ? void 0 : u.isDisposed) != null && b.call(u)))
            return;
          const g = u == null ? void 0 : u[n], h = g == null ? void 0 : g[r];
          if (typeof h != "function")
            throw new Error(`component method ${String(r)} is not available`);
          const p = Reflect.apply(h, g, c);
          return qw(p) ? Promise.resolve(p).finally(() => {
            tu(e, u, t, n, r, c);
          }) : (tu(e, u, t, n, r, c), p);
        };
      },
      has(o, r) {
        var i, s;
        return r in (((s = (i = t.api) == null ? void 0 : i.docApp) == null ? void 0 : s[n]) ?? {});
      }
    }
  );
}
function nS(e, t) {
  var s;
  const n = (s = t.api) == null ? void 0 : s.docApp;
  if (!n || typeof n != "object")
    return n ?? null;
  const o = Jc.get(t);
  if (o)
    return o;
  const r = /* @__PURE__ */ new Map(), i = new Proxy({}, {
    get(l, a) {
      var f;
      const c = (f = t.api) == null ? void 0 : f.docApp, u = c == null ? void 0 : c[a];
      if (Yw(u)) {
        let g = r.get(a);
        return (!g || g.component !== u) && (g = {
          component: u,
          facade: tS(e, t, a)
        }, r.set(a, g)), g.facade;
      }
      return typeof u == "function" ? (...g) => {
        var d;
        const h = (d = t.api) == null ? void 0 : d.docApp, p = h == null ? void 0 : h[a];
        if (typeof p != "function")
          throw new Error(`app method ${String(a)} is not available`);
        return Reflect.apply(p, h, g);
      } : u;
    },
    has(l, a) {
      var c;
      return a in (((c = t.api) == null ? void 0 : c.docApp) ?? {});
    },
    ownKeys() {
      var l;
      return Reflect.ownKeys(((l = t.api) == null ? void 0 : l.docApp) ?? {});
    },
    getOwnPropertyDescriptor(l, a) {
      var u;
      const c = Reflect.getOwnPropertyDescriptor(((u = t.api) == null ? void 0 : u.docApp) ?? {}, a);
      return c ? { ...c, configurable: !0 } : void 0;
    }
  });
  return Jc.set(t, i), i;
}
function oS(e, t) {
  return nS(t, e);
}
async function rS(e) {
  const t = Dw(e), n = bh(), o = {
    eventTarget: new EventTarget(),
    uiOptions: t.uiOptions,
    widgetMode: t.widgetMode,
    coreExt: t.coreExt,
    onClose: t.onClose,
    requestCreateFile: t.requestCreateFile,
    requestOpenFile: t.requestOpenFile
  }, r = Lw(t);
  Hw(n, t);
  const i = Mw(r);
  let s = null, l = null, a = !1, c = null;
  function u() {
    return a = !0, c || (c = (async () => {
      try {
        if (!s && l && (s = await l), s) {
          const f = s.destroy ?? s.close ?? s.unmount;
          await (f == null ? void 0 : f.call(s));
        }
      } finally {
        i.replaceChildren(), i.remove(), Zc();
      }
    })(), c);
  }
  o.requestClose = async (f = "license-error") => {
    try {
      await u();
    } finally {
      r.dispatchEvent(
        new CustomEvent("office-sdk-closed", {
          bubbles: !0,
          detail: { reason: f }
        })
      );
    }
  };
  try {
    const f = await Ww(t, o), g = (f == null ? void 0 : f.docId) ?? t.docId;
    o.docId = g, o.file = t.file, o.user = t.user, o.fileUrl = f && "fileUrl" in f ? f.fileUrl : t.fileUrl, o.fileName = f && "fileName" in f ? f.fileName : t.fileName, o.widgetMode = t.widgetMode;
    const { docType: h } = f;
    l = Vw(
      h,
      i,
      t.lang,
      n.appLoaders,
      o
    );
    const p = await l;
    return s = p, {
      get docId() {
        return Kw(p, {
          ...t,
          docId: g
        });
      },
      docType: h,
      docTypeName: Gw(h),
      root: i,
      get closed() {
        return a;
      },
      core: n.core,
      get app() {
        return oS(p, h);
      },
      api: p.api,
      eventTarget: o.eventTarget,
      ready: p.ready,
      destroy: u,
      close: u,
      unmount: u
    };
  } catch (f) {
    throw i.replaceChildren(), i.remove(), Zc(), f;
  }
}
function iS(e) {
  if (typeof HTMLElement < "u" && e instanceof HTMLElement)
    return { target: e };
  if (typeof e != "string" || !e.trim())
    throw new Error("office sdk render(target) requires an HTMLElement, element ID or selector");
  const t = e.trim();
  return t.startsWith("#") || t.startsWith(".") || t.startsWith("[") ? { target: t } : { domId: t };
}
function nu(e) {
  var o;
  const t = e != null && e.mode ? { ...e.mode } : void 0, n = ((o = t == null ? void 0 : t.lang) == null ? void 0 : o.trim()) || void 0;
  return {
    userData: gh(e == null ? void 0 : e.userData),
    uiOptions: e == null ? void 0 : e.uiOptions,
    onClose: e == null ? void 0 : e.onClose,
    mode: t && Object.keys(t).length > 0 ? t : void 0,
    lang: n,
    coreExt: mh(e == null ? void 0 : e.coreExt)
  };
}
let ou = 0;
function _h(e, t) {
  let n;
  switch (e) {
    case _t.WORD:
      n = "blank.docx";
      break;
    case _t.EXCEL:
      n = "blank.xlsx";
      break;
    case _t.PPT:
      n = "blank.pptx";
      break;
    default:
      throw new Error(`office sdk createfile does not support docType ${e}`);
  }
  return (t == null ? void 0 : t.trim()) || n;
}
function sS(e, t) {
  const n = _h(e, t);
  return ou += 1, {
    docId: `new-${e}-${Date.now()}-${ou}`,
    fileName: n,
    file: null
  };
}
function Eh(e, t) {
  const n = e.coreExt ? { ...e.coreExt } : e.coreExt;
  return n && (delete n.fileOpts, n.session = { ...n.session, status: es.NORMAL }), {
    userData: {
      ...e.userData,
      opts: e.userData.opts ? { ...e.userData.opts } : e.userData.opts
    },
    uiOptions: e.uiOptions ? { ...e.uiOptions } : void 0,
    onClose: e.onClose,
    mode: e.mode ? { ...e.mode } : void 0,
    lang: t,
    coreExt: n
  };
}
function lS(e) {
  const t = Eh(e, e.lang);
  return {
    ...t,
    coreExt: {
      ...t.coreExt,
      // 新建文档通过 NEW_DOCUMENT 状态标识。
      session: { status: es.NEW_DOCUMENT, type: ww.SDK }
    }
  };
}
let jr = null, so = null;
function aS() {
  return typeof document < "u";
}
function cS(e) {
  const t = import.meta.url, n = new URL(`./${e}`, t).href;
  return nl(n);
}
function uS(e) {
  return Array.from(document.querySelectorAll("link")).some((t) => t.href === e && t.relList.contains("stylesheet"));
}
async function fS() {
  if (!aS())
    return Promise.resolve();
  if (so)
    return so;
  await lu();
  const e = cS("style.css");
  return uS(e) ? (so = Promise.resolve(), so) : (so = new Promise((t, n) => {
    const o = document.createElement("link");
    o.rel = "stylesheet", o.href = e, o.dataset.officeSdkStyle = "true", o.onload = () => t(), o.onerror = () => n(new Error("Failed to load office-sdk stylesheet")), (document.head ?? document.documentElement).appendChild(o);
  }), so);
}
function xh(e) {
  var n;
  const t = (n = e.fileName) == null ? void 0 : n.trim();
  if (t)
    return t;
  throw new Error("office sdk openfile requires fileData.fileName");
}
function dS(e) {
  let t = 0;
  for (let n = 0; n < e.length; n += 1)
    t = (t << 5) - t + e.charCodeAt(n), t |= 0;
  return `widget-${Math.abs(t)}`;
}
function hS(e, t) {
  return typeof File < "u" && t instanceof File ? `${e}:${t.size}:${t.lastModified}:${t.type}` : typeof Blob < "u" && t instanceof Blob ? `${e}:${t.size}:${t.type}` : t instanceof ArrayBuffer ? `${e}:${t.byteLength}:arraybuffer` : ArrayBuffer.isView(t) ? `${e}:${t.byteLength}:view` : typeof t == "string" ? `${e}:${t}` : `${e}:local`;
}
function pS(e, t) {
  var o;
  const n = (o = e.docId) == null ? void 0 : o.trim();
  return n || dS(hS(t, e.file));
}
function gS(e) {
  const t = su(e);
  if (t)
    return t.docType;
  throw new Error(`office sdk openfile does not support file "${e || "(unknown)"}"`);
}
function ru(e = { fallback: "zh-CN", onlyMain: !1 }) {
  var r;
  const { fallback: t = "zh-CN", onlyMain: n = !1 } = e;
  let o = ((r = navigator.languages) == null ? void 0 : r[0]) || navigator.language || t;
  return typeof o != "string" ? t : (o = o.trim(), n ? o.split(/[-_]/)[0] || t : o.replace(/^([a-z]{2})-([a-z]{2})$/i, (i, s, l) => s.toLowerCase() + "-" + l.toUpperCase()));
}
function mS(e) {
  return typeof Blob < "u" && e instanceof Blob ? e : e instanceof ArrayBuffer ? new Blob([e]) : ArrayBuffer.isView(e) ? new Blob([e]) : typeof e == "string" ? new Blob([e]) : null;
}
function vS(e, t = !1) {
  if (e == null && t)
    return { file: null, fileUrl: void 0, revoke: null };
  if (typeof e == "string")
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
  const n = e == null ? null : mS(e);
  if (!n)
    throw new Error("office sdk openfile requires fileData.file to be a URL, Blob, ArrayBuffer, or TypedArray");
  return {
    file: n,
    fileUrl: void 0,
    revoke: null
  };
}
async function iu(e) {
  return e.default ?? e;
}
async function wh() {
  return jr || (jr = (async () => {
    await lu(), await Kh(Wh.map((n) => ({
      ...n,
      url: nl(n.url)
    })));
    const [e, t] = await Promise.all([
      import("./index_browser.js?t=1798598428276"),
      import("./office.locale.js?t=1798598428276")
    ]);
    return {
      core: await iu(e),
      locale: await iu(t)
    };
  })().catch((e) => {
    throw jr = null, e;
  })), jr;
}
function bS(e, t, n, o, r, i, s, l, a, c) {
  const u = {
    handle: null,
    handlePromise: null,
    mountTarget: null,
    revokeFileUrl: null
  };
  async function f() {
    const h = u.handle ?? (u.handlePromise ? await u.handlePromise.catch(() => null) : null);
    u.handle = null, u.handlePromise = null;
    try {
      const p = (h == null ? void 0 : h.destroy) ?? (h == null ? void 0 : h.close) ?? (h == null ? void 0 : h.unmount);
      await (p == null ? void 0 : p.call(h));
    } finally {
      u.revokeFileUrl && (u.revokeFileUrl(), u.revokeFileUrl = null);
    }
  }
  return {
    mount(h) {
      return u.mountTarget = h, this;
    },
    async render(h = u.mountTarget) {
      var b;
      const p = iS(h);
      if (await fS(), !u.handlePromise) {
        u.mountTarget = h;
        const y = xh(t), E = ((b = a == null ? void 0 : a.session) == null ? void 0 : b.status) === es.NEW_DOCUMENT, { file: A, fileUrl: T, revoke: w } = vS(t.file, E);
        u.revokeFileUrl = w, u.handlePromise = e.mount({
          ...p,
          docId: t.docId,
          file: A,
          fileUrl: T,
          fileName: y,
          user: n,
          coreExt: a,
          uiOptions: s,
          widgetMode: l,
          onClose: c,
          requestCreateFile: async (P, _) => {
            var O;
            const m = await r(P, _);
            m && ((O = u.handle) == null || O.root.dispatchEvent(new CustomEvent("office-sdk-create-file", {
              bubbles: !0,
              detail: m
            })));
          },
          // 沿用新建文件的事件，由宿主替换当前挂载的文档。
          requestOpenFile: async (P) => {
            var m;
            const _ = await i(P);
            (m = u.handle) == null || m.root.dispatchEvent(new CustomEvent("office-sdk-create-file", {
              bubbles: !0,
              detail: _
            }));
          }
        }).then((P) => (u.handle = P, P)).catch((P) => {
          throw u.handlePromise = null, u.revokeFileUrl && (u.revokeFileUrl(), u.revokeFileUrl = null), P;
        });
      }
      const d = await u.handlePromise;
      return await d.ready, d.closed ? null : d.app;
    },
    async destroy() {
      await f();
    },
    async close() {
      await f();
    },
    async unmount() {
      await f();
    },
    get fileData() {
      return t;
    },
    get docId() {
      var h;
      return ((h = u.handle) == null ? void 0 : h.docId) ?? t.docId ?? "";
    },
    get docType() {
      var h;
      return ((h = u.handle) == null ? void 0 : h.docType) ?? o;
    },
    get docTypeName() {
      var h;
      return ((h = u.handle) == null ? void 0 : h.docTypeName) ?? null;
    }
  };
}
async function yS(e, t, n, o, r, i) {
  const { core: s, locale: l } = await wh(), {
    userData: a,
    uiOptions: c,
    mode: u,
    coreExt: f,
    onClose: g
  } = n, h = Fw({
    core: s,
    locale: l,
    lang: o
  });
  return bS(
    h,
    e,
    a,
    t,
    r,
    i,
    c,
    u,
    f,
    g
  );
}
async function ta(e) {
  const t = nu(e);
  let n = {
    ...t,
    lang: t.lang ?? ru()
  }, o = null;
  const r = {
    async openFile(i, s) {
      const l = xh(i), a = pS(i, l), c = gS(l), u = nu(s ?? {
        userData: n.userData,
        uiOptions: n.uiOptions,
        mode: n.mode,
        onClose: n.onClose,
        coreExt: n.coreExt
      }), f = u.lang ?? ru(), g = await yS(
        { ...i, docId: a, fileName: l },
        c,
        u,
        f,
        r.createFile,
        r.openFile
      );
      return n = Eh(u, f), g;
    },
    addCreateFileCallback(i) {
      o = i;
    },
    async createFile(i, s) {
      const l = _h(i, s);
      if (o) {
        await o(i, l);
        return;
      }
      const a = lS(n);
      return r.openFile(sS(i, l), {
        userData: a.userData,
        uiOptions: a.uiOptions,
        mode: a.mode,
        onClose: a.onClose,
        coreExt: a.coreExt
      });
    }
  };
  return r;
}
async function CS(e, t) {
  const o = await (await ta(t)).openFile(e, t);
  return {
    docType: o.docType,
    fileData: o.fileData,
    widget: o
  };
}
async function _S(e, t) {
  const o = await (await ta(t)).createFile(e);
  return { docType: o.docType, fileData: o.fileData, widget: o };
}
async function ES() {
  const { core: e } = await wh();
  return e.getFileList();
}
const P1 = {
  createWidget: ta,
  openfile: CS,
  createfile: _S,
  getFileList: ES
};
export {
  JS as $,
  En as A,
  Pc as B,
  ha as C,
  Dt as D,
  wo as E,
  We as F,
  Ai as G,
  Ut as H,
  Ct as I,
  jt as J,
  Un as K,
  ze as L,
  Rn as M,
  Xl as N,
  Ns as O,
  i1 as P,
  Xf as Q,
  It as R,
  xi as S,
  Fv as T,
  Xg as U,
  Ye as V,
  Yr as W,
  _1 as X,
  bv as Y,
  d1 as Z,
  Nm as _,
  In as a,
  Nl as a$,
  we as a0,
  e1 as a1,
  $l as a2,
  r1 as a3,
  o1 as a4,
  ir as a5,
  Bs as a6,
  f1 as a7,
  Gn as a8,
  D as a9,
  PS as aA,
  s0 as aB,
  T1 as aC,
  s1 as aD,
  c1 as aE,
  a1 as aF,
  x1 as aG,
  Qn as aH,
  w1 as aI,
  He as aJ,
  sx as aK,
  S1 as aL,
  u1 as aM,
  sd as aN,
  id as aO,
  Gt as aP,
  nt as aQ,
  je as aR,
  y0 as aS,
  b0 as aT,
  _0 as aU,
  dc as aV,
  p1 as aW,
  am as aX,
  $0 as aY,
  P0 as aZ,
  Bi as a_,
  Rs as aa,
  Qu as ab,
  Di as ac,
  ub as ad,
  Zn as ae,
  Dx as af,
  Cf as ag,
  ph as ah,
  fw as ai,
  Yn as aj,
  GE as ak,
  qE as al,
  Ix as am,
  Cx as an,
  oh as ao,
  Lx as ap,
  QS as aq,
  ei as ar,
  zs as as,
  t1 as at,
  l1 as au,
  TS as av,
  qS as aw,
  cb as ax,
  Jn as ay,
  du as az,
  xr as b,
  On as b$,
  Sc as b0,
  mf as b1,
  vf as b2,
  wc as b3,
  by as b4,
  eo as b5,
  zl as b6,
  Co as b7,
  jC as b8,
  Sd as b9,
  PE as bA,
  Pt as bB,
  Gi as bC,
  LS as bD,
  sy as bE,
  oy as bF,
  S0 as bG,
  pl as bH,
  m1 as bI,
  cn as bJ,
  Li as bK,
  cr as bL,
  Vi as bM,
  Oc as bN,
  Ac as bO,
  v1 as bP,
  ME as bQ,
  ly as bR,
  yl as bS,
  xu as bT,
  hm as bU,
  NE as bV,
  dr as bW,
  p0 as bX,
  b1 as bY,
  yo as bZ,
  Kd as b_,
  Ul as ba,
  zC as bb,
  di as bc,
  Eo as bd,
  v_ as be,
  vr as bf,
  Ty as bg,
  Dd as bh,
  vo as bi,
  zi as bj,
  Xc as bk,
  Pd as bl,
  xo as bm,
  Rd as bn,
  _o as bo,
  wd as bp,
  xd as bq,
  Vs as br,
  Ed as bs,
  cE as bt,
  yy as bu,
  un as bv,
  br as bw,
  Xi as bx,
  re as by,
  Pn as bz,
  C1 as c,
  WS as c0,
  Cm as c1,
  BS as c2,
  xm as c3,
  gm as c4,
  VS as c5,
  ym as c6,
  US as c7,
  NS as c8,
  mm as c9,
  Hi as cA,
  Wb as cB,
  YS as cC,
  n1 as cD,
  Kn as cE,
  Bm as cF,
  ZS as cG,
  AS as cH,
  RS as cI,
  DS as cJ,
  ra as cK,
  ia as cL,
  IS as cM,
  O1 as cN,
  gu as cO,
  $S as cP,
  fe as cQ,
  ta as cR,
  _S as cS,
  P1 as cT,
  ES as cU,
  CS as cV,
  kS as ca,
  HS as cb,
  GS as cc,
  XS as cd,
  zS as ce,
  jS as cf,
  mo as cg,
  g1 as ch,
  ui as ci,
  y1 as cj,
  E1 as ck,
  Be as cl,
  MS as cm,
  ki as cn,
  to as co,
  Rc as cp,
  ko as cq,
  w0 as cr,
  pi as cs,
  Gl as ct,
  Wl as cu,
  Vl as cv,
  Yo as cw,
  Av as cx,
  Kl as cy,
  _E as cz,
  de as d,
  h1 as e,
  ut as f,
  Vd as g,
  x as h,
  _e as i,
  Wi as j,
  Z as k,
  bo as l,
  KS as m,
  Wd as n,
  hn as o,
  pm as p,
  V as q,
  ee as r,
  ql as s,
  L as t,
  Us as u,
  K as v,
  FE as w,
  q as x,
  Ss as y,
  gi as z
};
