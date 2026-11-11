var l1 = Object.defineProperty;
var n1 = (e, t, a) => t in e ? l1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[t] = a;
var Ae = (e, t, a) => n1(e, typeof t != "symbol" ? t + "" : t, a);
import { ad as o1, d as $, i as le, a4 as me, P as q, _ as D, $ as O, a5 as s, a6 as Z, a7 as Ee, a8 as v, a9 as i1, aa as Me, a2 as F, ab as U, ac as ue, r as R, n as j, a3 as ne, aA as st, bA as Fe, aG as Mt, af as pe, ag as be, aD as ae, bM as qt, ap as X, aE as We, ai as ye, ar as fe, bw as Lt, bC as Oe, aj as Ye, ak as Ea, al as r1, am as s1, an as d1, ao as m1, aq as h1, as as u1, at as c1, au as p1, av as Se, az as v1, aw as g1, ax as Ge, ay as Fa, aC as G, a0 as ve, aF as re, ae as ke, p as It, Z as Yt, aB as f1, bs as qe, aI as Xt, aJ as za, aK as va, h as wt, Q as Ce, bJ as _t, by as $t, bx as ea, aR as Dt, bv as ta, bt as At, bu as Bt, bq as b1, br as w1, bN as M1, bO as S1, bK as y1, bL as k1, bH as x1, bI as Z1, aL as H1, aM as V1, aN as C1, aO as D1, aP as A1, aQ as B1, aS as N1, aT as R1, aU as T1, aV as P1, aW as L1, aX as I1, aY as E1, aZ as F1, a_ as z1, a$ as O1, b0 as j1, b1 as U1, b2 as G1, b3 as W1, b4 as Q1, b5 as K1, b6 as J1, b7 as q1, b8 as Y1, b9 as X1, ba as _1, bb as $1, bc as el, bd as tl, be as al, bf as ll, bg as nl, bh as ol, bi as il, bj as rl, bl as sl, bk as dl, N as ml, bm as hl, bn as ul, bo as cl, bp as jt, bE as ge, bF as pl, bG as vl, bD as gl, U as fl, bP as bl, bQ as wl, bR as Ml, bS as Sl, bT as yl, bU as kl, bV as ga, bW as xl, bX as Zl, bY as Hl, bZ as Vl, b_ as Cl, b$ as Dl, c0 as Al, c1 as Bl } from "./ApiBase.js?t=1794389610292";
import { a as Nl, d as Nt, O as fa, c as ba, s as Rl } from "./UI.runtime.js?t=1794389610292";
import { S as Tl } from "./assets/SimpleDropdown-B9nGQe9G.js?t=1794389610292";
import { N as Pl, a as Ll, b as Il, c as El } from "./assets/Form-CQxyo_fW.js?t=1794389610292";
const P = {
  Init: "init",
  // 文档初始化时
  SelectionChange: "selectionChange",
  // selection改变时
  UndoRedoChange: "UndoRedoChange",
  // undo redo 操作列表发生改变时
  ExportReady: "ExportReady",
  // 文档准备好导出时
  ZoomChange: "ZoomChange",
  // zoom 改变
  ViewChange: "ViewChange",
  // 页面视图模式改变
  LayoutSetChange: "LayoutSetChange"
  // 允许使用新建版式和重建
}, l = {
  SearchReplaceWord: "searchReplaceWord",
  //styles
  Bold: "bold",
  Underline: "underline",
  Strikeout: "strikeout",
  Italic: "italic",
  FontSize: "fontSize",
  IncreaseFontSize: "increaseFontSize",
  DecreaseFontSize: "decreaseFontSize",
  FontColor: "fontColor",
  FontName: "fontName",
  Color: "color",
  HeightLightColor: "highlightColor",
  UnderlineColor: "underlineColor",
  AlignHorizontal: "alignHorizontal",
  AlignVertical: "alignVertical",
  Superscript: "superscript",
  Subscript: "subscript",
  Shadow: "shadow",
  FontSetting: "fontSetting",
  ParagraphSetting: "paragraphSetting",
  ExitTextEdit: "exitTextEdit",
  // editor
  Undo: "undo",
  Redo: "redo",
  // 粘贴
  Paste: "paste",
  // 剪切
  Cut: "cut",
  // 复制
  Copy: "copy",
  // 格式刷
  FormatPaint: "formatPaint",
  NewSlide: "newSlide",
  DeleteSlide: "deleteSlide",
  // 版式
  InsertLayout: "insertLayout",
  // 重置
  ResetSlide: "resetSlide",
  // 节
  Section: "section",
  // 清除所有格式
  ClearAllFormatting: "clearAllFormatting",
  // 符号列表
  Bullet: "bullet",
  // 有序列表
  Numbering: "numbering",
  // 行距
  LineSpacing: "lineSpacing",
  // 文本方向
  TextDirection: "textDirection",
  // 列表左缩进
  DecreaseListLevel: "decreaseListLevel",
  // 列表右缩进
  IncreaseListLevel: "increaseListLevel",
  // 文本垂直对齐
  AlignText: "alignText",
  IncreaseLineSpacing: "increaseLineSpacing",
  ReduceLineSpacing: "reduceLineSpacing",
  Zoom: "zoom",
  AutoZoom: "autoZoom",
  Export: "export",
  ExportPDF: "exportPDF",
  Open: "open",
  Play: "play",
  GoToPage: "goToPage",
  GetLayoutList: "getLayoutList",
  GetBulletList: "getBulletList",
  GetShapeTypeList: "getShapeTypeList",
  GetNumberingList: "getNumberingList",
  ArrangeGroupMenu: "arrangeGroupMenu",
  Close: "close",
  // view
  // OutlineView: "outlineView",
  NormalView: "normalView",
  SlideSorter: "slideSorter",
  NotesPage: "notesPage",
  ReadingView: "readingView",
  SlideMaster: "slideMaster",
  HandoutMaster: "handoutMaster",
  NotesMaster: "notesMaster",
  SetViewSetting: "setViewSetting",
  // dropdown
  SlideOptions: "slideOptions",
  // insert 插入菜单
  InsertTable: "insertTable",
  // 插入表格
  InsertPicture: "insertPicture",
  // 插入图片
  InsertShape: "insertShape",
  // 插入形状
  InsertTextBox: "insertTextBox",
  // 插入文本框
  InsertVideo: "insertVideo",
  // 插入视频
  InsertAudio: "insertAudio",
  // 插入音频
  InsertFormula: "insertFormula",
  // 插入公式
  InsertSymbol: "insertSymbol",
  // 插入符号
  InsertHeaderFooter: "insertHeaderFooter",
  // 插入页眉页脚
  InsertComment: "insertComment",
  // 插入批注
  InsertLink: "insertLink",
  // 插入链接
  InsertAccessory: "insertAccessory",
  // 插入附件
  // 幻灯片母版菜单
  SlideMasterInsert: "slideMasterInsert",
  // 插入母版
  SlideMasterInsertLayout: "slideMasterInsertLayout",
  // 插入版式
  SlideMasterDelete: "slideMasterDelete",
  // 删除母版
  SlideMasterRename: "slideMasterRename",
  // 重命名母版
  SlideMasterPreserve: "slideMasterPreserve",
  // 保护母版
  SlideMasterInsertPlaceHolder: "slideMasterInsertPlaceHolder",
  // 插入占位符
  SlideMasterLayout: "slideMasterLayout",
  // 母版版式
  SlideGetPlaceholder: "slideGetPlaceholder",
  // 获取占位符位置
  GetPaperSizeOption: "getPaperSizeOption",
  // 获取纸张大小选项
  // 备注母版菜单
  NotesPageDirection: "notesPageDirection",
  // 备注方向
  NotesSlideSize: "notesSlideSize",
  // 备注幻灯片大小
  NotesSlidePlaceholder: "notesSlidePlaceholder",
  // 备注幻灯片占位符
  SetNotesSlideSizeOption: "setNotesSlideSizeOption",
  // 设置备注幻灯片大小选项
  // 讲义母版菜单
  HandoutMasterPageDirection: "handoutMasterPageDirection",
  // 讲义方向
  HandoutMasterSlideSize: "handoutMasterSlideSize",
  // 讲义幻灯片大小
  HandoutSlidePerPage: "handoutSlidePerPage",
  // 每页幻灯片数
  HandoutMasterSlidePlaceholder: "handoutMasterSlidePlaceholder",
  // 讲义幻灯片占位符
  // 绘图工具菜单
  ShapeEditShape: "shapeEditShape",
  // 编辑形状
  ShapeEditVertex: "shapeEditVertex",
  // 编辑形状顶点
  ShapeMerge: "shapeMerge",
  // 合并形状
  ShapeFill: "shapeFill",
  // 填充形状
  ShapeStroke: "shapeStroke",
  ShapeGroup: "shapeGroup",
  // 组合形状
  ShapeRotate: "shapeRotate",
  // 旋转形状
  ShapeAlign: "shapeAlign",
  // 对齐形状
  ShapeBringToFront: "shapeBringToFront",
  // 前置形状
  ShapeSendToBack: "shapeSendToBack",
  // 后置形状
  ShapeSetWidth: "shapeSetWidth",
  // 设置形状宽度
  ShapeSetHeight: "shapeSetHeight",
  // 设置形状高度
  ShapeFontFill: "shapeFontFill",
  // 设置形状字体颜色
  GetShapeAlign: "getShapeAlign",
  // 获取形状对齐方式
  // 右侧菜单
  RightShapeSetSize: "rightShapeSetSize",
  // 设置形状大小
  RightShapeSetPosition: "rightShapeSetPosition",
  // 设置形状位置
  RightShapeSetTextBox: "rightShapeSetTextBox",
  // 设置形状文本框
  RightResetPictureSize: "rightResetPictureSize",
  //重置图片大小
  // 弹窗
  GetDateTimeList: "getDateTimeList",
  // 获取日期时间列表
  GetNotesHandoutDateTimeList: "getNotesHandoutDateTimeList",
  // 获取备注讲义日期时间列表
  GetSlideLayoutData: "getSlideLayoutData",
  // 获取幻灯片版式数据
  GetNotesHandoutData: "getNotesHandoutData",
  // 获取备注讲义数据
  GetPixelRatio: "getPixelRatio",
  // 获取像素比
  SetHeaderFooter: "setHeaderFooter",
  // 设置页眉页脚
  // 批注
  CommentUpdate: "commentUpdate",
  // 更新批注
  DeleteComment: "deleteComment",
  // 删除批注
  NextComment: "nextComment",
  // 下一个批注
  PreviousComment: "previousComment",
  // 上一个批注
  ShowHideComment: "showHideComment",
  // 显示隐藏批注
  ShowHideCommentFlag: "showHideCommentFlag",
  // 显示隐藏批注标志
  // 放映
  ShowHideSlide: "showHideSlide",
  // 显示隐藏幻灯片
  // 表格工具
  TableDelete: "tableDelete",
  // 删除表格
  InsertRow: "insertRow",
  // 插入行
  InsertColumn: "insertColumn",
  // 插入列
  CellMargin: "cellMargin",
  // 单元格边距
  MergeCells: "mergeCells",
  // 合并单元格
  SplitCells: "splitCells",
  // 分裂单元格
  EqualRowHeight: "equalRowHeight",
  // 等高行
  EqualColumnWidth: "equalColumnWidth",
  // 等宽列
  ColWidth: "colWidth",
  // 设置列宽度
  RowHeight: "rowHeight",
  // 设置行高度
  TableSelect: "tableSelect",
  // 选择表格
  // 表格样式
  TableFill: "tableFill",
  // 表格填充
  TableFillColor: "tableFillColor",
  // 表格填充颜色
  TableBorderStroke: "tableBorderStroke",
  // 表格边框
  TableStrokeColor: "tableStrokeColor",
  // 表格边框颜色
  TableBorderSize: "tableBorderSize",
  // 表格边框粗细
  TableBorderType: "tableBorderType",
  // 表格边框类型
  ClearTableStyle: "clearTableStyle",
  // 清除表格样式
  // 右侧菜单
  ShapeDelete: "shapeDelete",
  // 删除形状
  ShapeEditText: "shapeEditText",
  // 编辑文字
  PlaySlideShow: "playSlideShow",
  // 播放幻灯片
  SetScreen: "setScreen",
  //黑白屏
  EndSlideShow: "endSlideShow",
  // 结束放映
  NotesLayout: "notesLayout"
}, Fl = /* @__PURE__ */ new Set([
  l.NormalView,
  // Commands.OutlineView,
  l.SlideSorter,
  l.NotesPage,
  l.ReadingView,
  l.SlideMaster,
  l.HandoutMaster,
  l.NotesMaster
]), Ut = /* @__PURE__ */ new Set([
  l.Open,
  l.Export,
  l.ExportPDF,
  l.Copy,
  l.Play,
  l.GoToPage,
  l.GetLayoutList,
  l.Zoom,
  l.AutoZoom,
  l.SlideGetPlaceholder,
  l.ShowHideComment,
  l.ShowHideCommentFlag,
  l.NextComment,
  l.PreviousComment,
  l.CommentUpdate,
  l.Close,
  l.SearchReplaceWord,
  ...Fl
]);
var ce = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.ADD_SECTION = 1] = "ADD_SECTION", e[e.RENAME_SECTION = 2] = "RENAME_SECTION", e[e.REMOVE_SECTION = 4] = "REMOVE_SECTION", e[e.REMOVE_ALL_SECTION = 8] = "REMOVE_ALL_SECTION", e[e.REMOVE_ALL_SECTION_AND_SLIDE = 16] = "REMOVE_ALL_SECTION_AND_SLIDE", e[e.COLLAPSE_SECTION = 32] = "COLLAPSE_SECTION", e[e.EXPAND_SECTION = 64] = "EXPAND_SECTION", e[e.MOVE_UP_SECTION = 128] = "MOVE_UP_SECTION", e[e.MOVE_DOWN_SECTION = 256] = "MOVE_DOWN_SECTION", e))(ce || {}), et = /* @__PURE__ */ ((e) => (e.ALL_INSERT_LAYOUT = "all_insert_layout", e.INSERT_AND_RENAME = "insert_and_rename", e.INSERT_AND_RENAME_AND_PRESERVE = "insert_rename_and_preserve", e.INSERT_AND_REMOVE_AND_RENAME = "insert_remove_and_rename", e.ALL_ENABLED = "all_enabled", e.ONLY_INSERT_MASTER = "only_insert_master", e))(et || {}), Ke = /* @__PURE__ */ ((e) => (e[e.ALL_DISABLED = 0] = "ALL_DISABLED", e[e.INSERT_MASTER = 1] = "INSERT_MASTER", e[e.INSERT_LAYOUT = 2] = "INSERT_LAYOUT", e[e.INSERT_PLACEHOLDER = 4] = "INSERT_PLACEHOLDER", e[e.DELETE_LAYOUT_OR_MASTER = 8] = "DELETE_LAYOUT_OR_MASTER", e[e.PRESERVE_MASTER = 16] = "PRESERVE_MASTER", e[e.RENAME_MASTER_OR_LAYOUT = 32] = "RENAME_MASTER_OR_LAYOUT", e[e.SET_MASTER_PLACEHOLDER = 64] = "SET_MASTER_PLACEHOLDER", e))(Ke || {}), zl = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.HEADER = 1] = "HEADER", e[e.SLIDE_IMAGE = 2] = "SLIDE_IMAGE", e[e.FOOTER = 4] = "FOOTER", e[e.DATE = 8] = "DATE", e[e.BODY = 16] = "BODY", e[e.PAGE_NUMBER = 32] = "PAGE_NUMBER", e))(zl || {}), Ol = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.HEADER = 1] = "HEADER", e[e.FOOTER = 2] = "FOOTER", e[e.DATE = 4] = "DATE", e[e.PAGE_NUMBER = 8] = "PAGE_NUMBER", e))(Ol || {}), u = /* @__PURE__ */ ((e) => (e[e.Nil = 0] = "Nil", e[e.Table = 1] = "Table", e[e.Shape = 2] = "Shape", e[e.Text = 4] = "Text", e[e.SmartArt = 8] = "SmartArt", e[e.Chart = 16] = "Chart", e[e.Picture = 32] = "Picture", e[e.Notes = 64] = "Notes", e[e.Connector = 128] = "Connector", e[e.GroupAllConnector = 256] = "GroupAllConnector", e[e.HiddenRotate = 512] = "HiddenRotate", e[e.Placeholder = 1024] = "Placeholder", e[e.GroupShape = 2048] = "GroupShape", e[e.TableCell = 4096] = "TableCell", e[e.BlankPlaceholder = 8192] = "BlankPlaceholder", e))(u || {}), jl = /* @__PURE__ */ ((e) => (e[e.None = 0] = "None", e[e.GRID_LINE = 1] = "GRID_LINE", e[e.TASK_WINDOW = 2] = "TASK_WINDOW", e[e.RULER_LINE = 4] = "RULER_LINE", e[e.GUIDES_LINE = 8] = "GUIDES_LINE", e))(jl || {}), Ze = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.TITLE = 1] = "TITLE", e[e.TEXT = 2] = "TEXT", e[e.DATE = 4] = "DATE", e[e.SLIDE_NUMBER = 8] = "SLIDE_NUMBER", e[e.FOOTER = 16] = "FOOTER", e))(Ze || {}), Ul = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.DELETE_CURRENT_COMMENT = 1] = "DELETE_CURRENT_COMMENT", e[e.DELETE_CURRENT_SLIDE = 2] = "DELETE_CURRENT_SLIDE", e[e.DELETE_ALL_COMMENTS = 4] = "DELETE_ALL_COMMENTS", e))(Ul || {}), ot = /* @__PURE__ */ ((e) => (e.Start = "start", e.Insert = "insert", e.View = "view", e.Review = "review", e.SlideShow = "slideShow", e))(ot || {}), Re = /* @__PURE__ */ ((e) => (e.SlideMaster = "slideMaster", e.HandoutMaster = "handoutMaster", e.NotesMaster = "notesMaster", e.Shape = "shape", e.TableTools = "tableTools", e.TableStyle = "tableStyle", e))(Re || {}), Gl = /* @__PURE__ */ ((e) => (e.Font = "FontSetting", e.Paragraph = "ParagraphSetting", e.Shape = "shape", e))(Gl || {});
const zt = {
  start: {
    name: "start",
    label: "toolbar.start.title",
    component: "StartBarGroup"
  },
  insert: {
    name: "insert",
    label: "toolbar.insert.title",
    component: "InsertGroup"
  },
  view: {
    name: "view",
    label: "toolbar.view.title",
    component: "ViewGroup"
  },
  review: {
    name: "review",
    label: "toolbar.review.title",
    component: "ReviewGroup"
  },
  slideShow: {
    name: "slideShow",
    label: "toolbar.slideShow.title",
    component: "SlideShowGroup"
  }
}, Rt = {
  slideMaster: {
    name: "slideMaster",
    label: "toolbar.slideMaster.title",
    component: "SlideMasterGroup"
  },
  handoutMaster: {
    name: "handoutMaster",
    label: "toolbar.handoutMaster.title",
    component: "HandoutMasterGroup"
  },
  notesMaster: {
    name: "notesMaster",
    label: "toolbar.notesMaster.title",
    component: "NotesMasterGroup"
  },
  shape: {
    name: "shape",
    label: "toolbar.shapeToolbar.title",
    component: "ShapeToolGroup"
  },
  tableTools: {
    name: "tableTools",
    label: "toolbar.tableTools.title",
    component: "TableToolGroup"
  },
  tableStyle: {
    name: "tableStyle",
    label: "toolbar.tableStyle.title",
    component: "TableStyleGroup"
  }
};
var Vt = /* @__PURE__ */ ((e) => (e.Lines = "Lines", e.Rectangles = "Rectangles", e.Basic = "Basic Shapes", e.Arrows = "Block Arrows", e.Equation = "Equation Shpae", e.Chart = "Flowchart", e.Stars = "Stars and Banners", e.Callouts = "Callouts", e.Action = "Action Buttons", e))(Vt || {}), lt = /* @__PURE__ */ ((e) => (e.SINGLE = "Single", e.BETWEEN_RELATIVE = "Between_Relative", e.MULTIPLE = "Multiple", e.NONE = "None", e))(lt || {}), nt = /* @__PURE__ */ ((e) => (e.NONE = "None", e.GROUP = "Group", e.UNGROUP = "UnGroup", e.GROUP_OR_UNGROUP = "Group_Or_UnGroup", e))(nt || {}), T = /* @__PURE__ */ ((e) => (e.NormalView = "Normal_View", e.SlideSorter = "Slide_Sorter", e.NotesPage = "Notes_Page", e.ReadingView = "Reading_View", e.SlideMaster = "Slide_Master", e.HandoutMaster = "Handout_Master", e.NotesMaster = "Notes_Master", e))(T || {}), Be = /* @__PURE__ */ ((e) => (e.INTERNAL = "Internal", e.EXTERNAL = "External", e))(Be || {}), he = /* @__PURE__ */ ((e) => (e.COMMENT_CREATE = "comment_create", e.COMMENT_DELETE = "comment_delete", e.COMMENT_UPDATE = "comment_update", e.COMMENT_ADD_REPLY = "comment_add_reply", e.COMMENT_ACTIVE_CHANGE = "comment_active_change", e.COMMENT_RESOLVE = "comment_resolve", e.COMMENT_LIKE = "comment_like", e))(he || {}), te = /* @__PURE__ */ ((e) => (e.GET = "get", e.SET = "set", e))(te || {}), pt = /* @__PURE__ */ ((e) => (e.SEARCH = "search", e.NEXT = "next", e.PREV = "prev", e.FOCUS_EDITOR = "focusEditor", e))(pt || {}), Oa = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.DELETE_ROW = 1] = "DELETE_ROW", e[e.DELETE_COLUMN = 2] = "DELETE_COLUMN", e))(Oa || {}), Wl = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.FIRST_ROW_FILL = 1] = "FIRST_ROW_FILL", e[e.INTERLEAVING_ROW_FILL = 2] = "INTERLEAVING_ROW_FILL", e[e.FIRST_COLUMN_FILL = 4] = "FIRST_COLUMN_FILL", e[e.LAST_ROW_FILL = 8] = "LAST_ROW_FILL", e[e.INTERLEAVING_COLUMN_FILL = 16] = "INTERLEAVING_COLUMN_FILL", e[e.LAST_COLUMN_FILL = 32] = "LAST_COLUMN_FILL", e))(Wl || {}), Ql = /* @__PURE__ */ ((e) => (e[e.NO_BORDER = 0] = "NO_BORDER", e[e.ALL_BORDER = 1] = "ALL_BORDER", e[e.OUTER_BORDER = 2] = "OUTER_BORDER", e[e.INNER_BORDER = 4] = "INNER_BORDER", e[e.TOP_BORDER = 8] = "TOP_BORDER", e[e.BOTTOM_BORDER = 16] = "BOTTOM_BORDER", e[e.LEFT_BORDER = 32] = "LEFT_BORDER", e[e.RIGHT_BORDER = 64] = "RIGHT_BORDER", e[e.INNER_HORIZONTAL_BORDER = 128] = "INNER_HORIZONTAL_BORDER", e[e.INNER_VERTICAL_BORDER = 256] = "INNER_VERTICAL_BORDER", e[e.DECLINE_BORDER = 512] = "DECLINE_BORDER", e[e.INCREASE_BORDER = 1024] = "INCREASE_BORDER", e))(Ql || {});
function wa(e) {
  return Object.values({
    Start: "start",
    Insert: "insert",
    View: "view",
    Review: "review",
    SlideShow: "slideShow"
  }).includes(e);
}
var Ne = /* @__PURE__ */ ((e) => (e.None = "", e.THUMBNAIL = "Thumbnail", e.THUMBNAIL_GAP_LINE = "ThumbnailGapLine", e.SORTER_THUMBNAIL = "SorterThumbnail", e.SORTER_THUMBNAIL_GAP_LINE = "SorterThumbnailGapLine", e.SECTION = "Section", e.SLIDE_MAIN = "SlideMain", e.NOTES_VIEW = "NotesView", e.SLIDE_SORTER = "SlideSorter", e.NOTES_PAGE = "NotesPage", e.SLIDE_MASTER_THUMBNAIL = "SlideMasterThumbnail", e.SLIDE_LAYOUT_THUMBNAIL = "SlideLayoutThumbnail", e.SLIDE_MASTER_THUMBNAIL_TOPGAP = "SlideMasterThumbnailTopGapLine", e.SLIDE_LAYOUT_THUMBNAIL_GAP_LINE = "SlideLayoutThumbnailGapLine", e.SLIDE_MASTER_MAIN = "SlideMasterMain", e.NOTES_MASTER = "NotesMaster", e.PLAY_MAIN = "PlayMain", e))(Ne || {}), vt = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.MARGE = 1] = "MARGE", e[e.SPLIT = 2] = "SPLIT", e))(vt || {}), tt = /* @__PURE__ */ ((e) => (e[e.NONE = 0] = "NONE", e[e.SLIDE_IMAGE = 1] = "SLIDE_IMAGE", e[e.NOTES_CONTENT = 2] = "NOTES_CONTENT", e[e.RESET_MASTER = 4] = "RESET_MASTER", e))(tt || {});
const rt = {
  SetShapeAndTextPanel: "SetShapeAndTextPanel",
  CommentPanel: "CommentPanel"
}, yt = o1(), Kl = {
  namespaced: yt.namespaced,
  state: () => ({
    ...yt.state,
    commentId: null,
    showHideComment: !1,
    showCommentAdvanced: !1,
    commentSelectedId: null
  }),
  getters: {
    ...yt.getters,
    commentId: (e) => e.commentId,
    showHideComment: (e) => e.showHideComment,
    commentSelectedId: (e) => e.commentSelectedId,
    showCommentAdvanced: (e) => e.showCommentAdvanced
  },
  mutations: {
    ...yt.mutations,
    setCommentId(e, t) {
      e.commentId = t;
    },
    setShowHideComment(e, t) {
      e.showHideComment = t, t || (e.commentSelectedId = null);
    },
    setCommentSelectedId(e, t) {
      e.commentSelectedId = t;
    },
    setShowCommentAdvanced(e, t) {
      e.showCommentAdvanced = t;
    }
  }
};
var Ue = /* @__PURE__ */ ((e) => (e.Slides = "slides", e.Notes = "notes", e.SlideMaster = "slideMaster", e.Handout = "handout", e.NotesMaster = "notesMaster", e))(Ue || {});
const Jl = {
  namespaced: !0,
  state: () => ({
    hasError: !1,
    isReady: !1,
    connected: !1,
    message: null,
    rawEvent: null,
    fileInfo: { title: "", docId: "" },
    currentPage: 0,
    pageCount: 0,
    firstNum: 1,
    showType: "slides",
    recentColors: {
      [l.FontColor]: [],
      [l.ShapeFill]: [],
      [l.ShapeStroke]: [],
      [l.UnderlineColor]: [],
      [l.HeightLightColor]: [],
      [l.TableFillColor]: [],
      [l.TableStrokeColor]: []
    },
    recentSymbols: [],
    slideLayoutList: [],
    loadingRatio: 0,
    loadingStepTime: 1e3,
    showLoadingProgressBar: !0,
    showFindDialog: !1
  }),
  getters: {
    title: (e) => e.fileInfo.title,
    currentPage: (e) => e.currentPage,
    pageCount: (e) => e.pageCount,
    firstNum: (e) => e.firstNum,
    recentColors: (e) => (t) => e.recentColors[t],
    recentSymbols: (e) => e.recentSymbols,
    slideLayoutList: (e) => e.slideLayoutList,
    loadingRatio: (e) => e.loadingRatio,
    loadingStepTime: (e) => e.loadingStepTime,
    showLoadingProgressBar: (e) => e.showLoadingProgressBar,
    showType: (e) => e.showType,
    showFindDialog: (e) => e.showFindDialog
  },
  mutations: {
    setError(e, t) {
      e.hasError = !0, e.message = t.message, e.rawEvent = t.event ?? null;
    },
    clearError(e) {
      e.hasError = !1, e.message = null, e.rawEvent = null;
    },
    setReady(e, t = !0) {
      e.isReady = t;
    },
    setConnected(e, t) {
      e.connected = t;
    },
    setFileInfo(e, t) {
      e.fileInfo.title = t.title, e.fileInfo.docId = t.docId;
    },
    setCurrentPage(e, t) {
      e.currentPage = t;
    },
    setPageCount(e, t) {
      e.pageCount = t;
    },
    setFirstNum(e, t) {
      e.firstNum = t;
    },
    setShowType(e, t) {
      e.showType = t;
    },
    addRecentColors(e, t) {
      typeof t.recentColor != "string" && (t.recentColor = t.recentColor.hex);
      let a = t.cmd;
      const n = e.recentColors[a].findIndex(
        (o) => o === t.recentColor
      );
      n !== -1 && e.recentColors[a].splice(n, 1), e.recentColors[a].unshift(t.recentColor), e.recentColors[a].length > 10 && (e.recentColors[a].length = 10);
    },
    addRecentSymbols(e, t) {
      const a = e.recentSymbols.findIndex((n) => n === t);
      a !== -1 && e.recentSymbols.splice(a, 1), e.recentSymbols.unshift(t), e.recentSymbols.length > 10 && (e.recentSymbols.length = 10);
    },
    setSlideLayoutList(e, t) {
      e.slideLayoutList = t;
    },
    setLoadingRatio(e, t) {
      e.loadingRatio = t;
    },
    setLoadingStepTime(e, t) {
      e.loadingStepTime = t;
    },
    setShowLoadingProgressBar(e, t) {
      e.showLoadingProgressBar = t;
    },
    setShowFindDialog(e, t) {
      e.showFindDialog = t;
    }
  },
  actions: {
    onError({ commit: e }, t) {
      e("setError", {
        message: "文件处理失败",
        event: t
      });
    },
    onOpening({ commit: e }) {
      e("clearError"), e("setReady", !1), e("setConnected", !1), e("setLoadingRatio", 0), e("setShowLoadingProgressBar", !0);
    },
    onReady({ commit: e }, t) {
      e("setReady");
    },
    onConnected({ commit: e }, t) {
      e("setConnected", !0), e("setFileInfo", t);
    },
    onLoadPageEnd({ commit: e }, t) {
      e("setLoadingRatio", 100), setTimeout(() => {
        e("setShowLoadingProgressBar", !1);
      }, 1e3);
    },
    onExportReady({ commit: e }, t) {
    },
    onFilePassWord({ commit: e }, t) {
    }
  }
};
function ql(e, t, a = window) {
  let n = null;
  const o = () => {
    n && (clearInterval(n), n = null);
  }, r = (E) => {
    e.dispatch("file/onError", E);
  };
  a.addEventListener("FileError", r);
  const i = (E) => {
    e.dispatch("file/onReady", E), e.dispatch("file/onLoadPageEnd", E), e.commit("command/setLoadEnd", !0), t.refresh(P.Init);
  };
  a.addEventListener("DocumentReady", i);
  const m = (E) => {
    t.refresh(P.ZoomChange);
  };
  a.addEventListener("ZoomChange", m);
  const p = (E) => {
    e.dispatch("file/onExportReady", E), t.refresh(P.ExportReady);
  };
  a.addEventListener("ExportReady", p);
  const h = (E) => {
    t.refresh(P.UndoRedoChange);
  };
  a.addEventListener("UndoRedoChange", h);
  const b = (E) => {
    const { currentPage: Q } = (E == null ? void 0 : E.detail) || {};
    e.commit("file/setCurrentPage", Q);
  };
  a.addEventListener("CurrentPage", b);
  const d = (E) => {
    const { totalPages: Q, slideShow: ee, firstNum: K } = (E == null ? void 0 : E.detail) || {};
    e.commit("file/setPageCount", Q), e.commit("file/setFirstNum", K), e.commit("command/setEnabled", {
      cmd: l.Play,
      enabled: Q > 0
    }), e.commit("command/setEnabled", {
      cmd: l.ShowHideSlide,
      enabled: Q > 0
    }), e.commit("command/setActive", { ui: { value: !ee }, cmd: l.ShowHideSlide }), aa(e), t.refresh(P.SelectionChange);
  };
  a.addEventListener("PageCount", d);
  const k = (E) => {
    let Q = (E == null ? void 0 : E.detail) || {};
    e.commit("command/setSelectType", Q.selectType || u.Nil);
    const ee = t.api.Paragraph.callFun("getSingleTextSelection"), K = (ee == null ? void 0 : ee.bCollapsed) === !1;
    Yl(e, Q, t), Xl(e, Q), an(e, Q), ln(e, Q, t.api), ya(K, e), t.refresh(P.SelectionChange);
  };
  a.addEventListener("SelectionChange", k);
  const x = (E) => {
    on(e, E.detail, t), t.refresh(P.ViewChange);
  };
  a.addEventListener("ViewChange", x);
  const w = (E) => {
    const Q = t.api.Paragraph.callFun("getSingleTextSelection"), ee = (Q == null ? void 0 : Q.bCollapsed) === !1;
    rn(e, E.detail), ya(ee, e, E.detail.enabled);
  };
  a.addEventListener("LayoutSetChange", w);
  const f = (E) => {
    sn(e, E.detail);
  };
  a.addEventListener("SectionSetChange", f);
  const y = (E) => {
    dn(e, E.detail);
  };
  a.addEventListener("SlideMasterStateChange", y);
  const M = (E) => {
    e.commit("command/setState", { ui: { value: E.detail }, cmd: l.SlideMasterPreserve });
  };
  a.addEventListener("SlideMasterUpdatePreserve", M);
  const H = (E) => {
    mn(e, E.detail);
  };
  a.addEventListener("CommentUpdate", H);
  const B = (E) => {
    var K;
    let Q = (K = E.detail) == null ? void 0 : K.info;
    e.commit("command/setCommentBnEnabled", Q), e.getters["command/viewName"] !== T.NormalView && (Q = !1), Gt(e, Q);
  };
  a.addEventListener("CheckAllComments", B);
  const S = (E) => {
    e.dispatch("file/onReady", E), o();
    function Q(xe, ze) {
      return Math.floor(Math.random() * (ze - xe + 1)) + xe;
    }
    let ee = 0, K = 50;
    const De = () => {
      const xe = Q(ee, K);
      e.commit("file/setLoadingStepTime", xe), ee = K, K = Math.min(K + Q(20, 50), 100), ee >= 100 && (ee = 0, K = 50);
    };
    n = window.setInterval(() => {
      if ((e == null ? void 0 : e.getters["file/loadingRatio"]) === 100) {
        o(), e.commit("file/setLoadingStepTime", 1e3);
        return;
      }
      De();
    }, 3e3), De();
  };
  a.addEventListener("FirstPageLoaded", S);
  const c = () => {
    t.enableEditor();
  };
  a.addEventListener("EditorEnable", c);
  const V = (E) => {
    e.getters["file/showFindDialog"] || e.commit("file/setShowFindDialog", !0);
  };
  a.addEventListener("OpenFindDialog", V);
  const L = () => {
    t.disableEditor();
  };
  a.addEventListener("EditorDisable", L);
  const g = (E) => {
    var Q;
    t.notifySecurityError(((Q = E.detail) == null ? void 0 : Q.action) || "");
  };
  a.addEventListener("SecurityError", g);
  const C = (E) => {
    var xe, ze;
    (xe = E.detail) != null && xe.info;
    let { info: Q, resolve: ee, reject: K } = E.detail || {}, De = (Q == null ? void 0 : Q.join(",")) || "";
    (ze = t.api.uploadLocalImage(De)) == null || ze.then((Qe) => {
      ee(Qe);
    }).catch((Qe) => {
      K(Qe);
    });
  };
  a.addEventListener("UploadImage", C);
  const J = (E) => {
    e.commit("command/setWarningDialogShow", !0);
  };
  a.addEventListener("DeleteSection", J);
  const z = (E) => {
    let { info: Q } = E.detail || {};
    e.commit("panel/setCommentSelectedId", Q);
  };
  a.addEventListener("UpdateCommentHeightLight", z);
  const I = (E) => {
    let Q = e.getters["panel/showHideComment"];
    Q = !Q, e.commit("panel/setShowHideComment", Q), t.api.showHideComment(Q), Q || t.api.showHideCommentFlag(!1), Q ? e.commit("panel/openPanel", rt.CommentPanel) : e.commit("panel/closePanel", rt.CommentPanel);
  };
  a.addEventListener("ShowHideCommentResolve", I);
  const A = (E) => {
    let { info: Q } = E.detail || {};
    e.commit("command/setState", { cmd: l.FormatPaint, ui: { value: Q } });
  };
  a.addEventListener("FormatPainterChange", A);
  const N = (E) => {
    let { info: Q } = E.detail || {};
    e.commit("command/setFindInputFocus", Q);
  };
  return a.addEventListener("SearchInputFocus", N), () => {
    a.removeEventListener("FileError", r), a.removeEventListener("DocumentReady", i), a.removeEventListener("Zoom_Changed", m), a.removeEventListener("ExportReady", p), a.removeEventListener("UndoRedoChange", h), a.removeEventListener("CurrentPage", b), a.removeEventListener("PageCount", d), a.removeEventListener("FirstPageLoaded", S), a.removeEventListener("EditorEnable", c), a.removeEventListener("EditorDisable", L), a.removeEventListener("SecurityError", g), a.removeEventListener("UploadImage", C), a.removeEventListener("OpenFindDialog", V), a.removeEventListener("CommentUpdate", H), a.removeEventListener("SlideMasterUpdatePreserve", M), a.removeEventListener("SlideMasterStateChange", y), a.removeEventListener("SectionSetChange", f), a.removeEventListener("LayoutSetChange", w), a.removeEventListener("ViewChange", x), a.removeEventListener("SelectionChange", k), a.removeEventListener("CheckAllComments", B), a.removeEventListener("DeleteSection", J), a.removeEventListener("UpdateCommentHeightLight", z), a.removeEventListener("ShowHideCommentResolve", I), a.removeEventListener("FormatPainterChange", A), a.removeEventListener("SearchInputFocus", N), o();
  };
}
function Yl(e, t, a) {
  t && (Ka(e, t, a), aa(e), e.commit("command/setFormatPaintEndabled", t.selectType !== u.Nil));
}
function Xl(e, t) {
  if (!Wa(t)) return;
  const a = t.tableMergeSplitType;
  e.commit("command/setEnabled", {
    cmd: l.MergeCells,
    enabled: (a & vt.MARGE) === vt.MARGE
  }), e.commit("command/setEnabled", {
    cmd: l.SplitCells,
    enabled: (a & vt.SPLIT) === vt.SPLIT
  });
}
function _l(e) {
  return (Number(e.selectType) & u.Notes) === u.Notes;
}
function Et(e) {
  return (Number(e.selectType) & u.Text) === u.Text;
}
function $l(e) {
  return (Number(e.selectType) & u.Shape) === u.Shape;
}
function ja(e) {
  return Number(e.selectType) === u.Connector;
}
function Ua(e) {
  return (Number(e.selectType) & u.Picture) === u.Picture;
}
function Ga(e) {
  return Number(e.selectType) === u.GroupAllConnector;
}
function Wa(e) {
  return (Number(e.selectType) & u.Table) === u.Table;
}
function Ma(e) {
  return Number(e.selectType & u.BlankPlaceholder) === u.BlankPlaceholder;
}
function en(e) {
  return Number(e.selectType & u.Shape) === u.Shape || Number(e.selectType & u.Connector) === u.Connector || Number(e.selectType & u.Picture) === u.Picture;
}
function Qa(e) {
  return Number(e.selectType & u.GroupShape) === u.GroupShape;
}
function tn(e) {
  return Number(e.selectType & u.Placeholder) === u.Placeholder;
}
function an(e, t) {
  if ($l(t) || Ua(t) || Ga(t) || ja(t) || Et(t) || Wa(t) || Qa(t))
    e.dispatch("menu/setSelectedElement", { value: Number(t.selectType) }), t.commentId && e.commit("panel/setCommentId", t.commentId);
  else {
    if (e.getters["command/active"](l.NotesPage)) return;
    e.dispatch("menu/setSelectedElement", { value: u.Nil });
  }
  e.getters["command/alignTarget"];
  const a = e.getters["command/changeAlignTarget"], n = t.shapeAlign === lt.SINGLE;
  t.shapeAlign === lt.SINGLE ? e.commit("command/setAlignTarget", "alignSlide") : (t.shapeAlign === lt.MULTIPLE || t.shapeAlign === lt.BETWEEN_RELATIVE) && !n && !a && e.commit("command/setAlignTarget", "alignSelectedObject"), e.commit("command/setGroupState", t.groupState), e.commit("command/setShapeAlign", t.shapeAlign);
  let o = typeof t.shapeSize.width == "string" ? "" : Number((t.shapeSize.width / 10).toFixed(2)), r = typeof t.shapeSize.height == "string" ? "" : Number((t.shapeSize.height / 10).toFixed(2));
  e.commit("command/setState", {
    cmd: l.ShapeSetWidth,
    ui: {
      value: o
    }
  }), e.commit("command/setState", {
    cmd: l.ShapeSetHeight,
    ui: {
      value: r
    }
  });
}
function ln(e, t, a) {
  if (!t || ja(t) || Ua(t) || t.selectType === u.Nil || Ga(t)) return;
  let n = Number(t.listLevel);
  e.commit("command/setListLevel", n), Et(t) && (e.commit("command/setEnabled", {
    cmd: l.DecreaseListLevel,
    enabled: n >= 1 && n <= 8
  }), e.commit("command/setEnabled", {
    cmd: l.IncreaseListLevel,
    enabled: n < 8 && n >= 0
  }));
  let o = {
    algn: t.paragraphData.algn,
    bullet: t.paragraphData.bullet,
    indFirstLine: ct(t.paragraphData.indFirstLine) ? t.paragraphData.indFirstLine : Number(((t.paragraphData.indFirstLine || 0) / 10).toFixed(2)),
    //转cm
    indLeft: ct(t.paragraphData.indLeft) ? t.paragraphData.indLeft : Number(((t.paragraphData.indLeft || 0) / 10).toFixed(2)),
    //转cm
    spaceBefore: ct(t.paragraphData.spaceBefore) ? t.paragraphData.spaceBefore : Number(a.getUnitValue(t.paragraphData.spaceBefore ?? 0, "mm", "pt").toFixed(2)),
    //转磅
    spaceAfter: ct(t.paragraphData.spaceAfter) ? t.paragraphData.spaceAfter : Number(a.getUnitValue(t.paragraphData.spaceAfter ?? 0, "mm", "pt").toFixed(2)),
    //转磅
    spaceLineRule: t.paragraphData.spaceLineRule,
    spaceLine: ct(t.paragraphData.spaceLine) ? t.paragraphData.spaceLine : t.paragraphData.spaceLineRule === 2 ? Number(a.getUnitValue(t.paragraphData.spaceLine ?? 0, "mm", "pt").toFixed(2)) : t.paragraphData.spaceLine,
    lvl: t.paragraphData.lvl
  };
  e.commit("command/setParagraphData", o), e.commit("command/setTextPropertyData", t.textPropertyData), e.commit("command/setState", {
    cmd: l.UnderlineColor,
    ui: {
      value: t.textPropertyData.underlineColor || ""
    }
  }), e.commit("command/setEnabled", {
    cmd: l.UnderlineColor,
    enabled: t.textPropertyData.underline !== "none" && t.textPropertyData.underline !== ""
  }), nn(e, t, o);
}
function ct(e) {
  return e === null || e === -1 || e === "";
}
function nn(e, t, a) {
  var o;
  const n = {
    [l.AlignText]: { value: ["top", "center", "bottom"].indexOf(t.alignVertical) },
    [l.LineSpacing]: { value: { 1: "one", 1.5: "oneHalf", 2: "two", 2.5: "twoHalf", 3: "three" }[a.spaceLine] },
    [l.TextDirection]: { value: t.textDirection }
  };
  for (let r in n)
    e.commit("command/setState", {
      cmd: r,
      ui: {
        value: ((o = n[r]) == null ? void 0 : o.value) ?? ""
      }
    });
}
function on(e, t, a) {
  [
    { cmd: l.NormalView, key: "viewName", name: T.NormalView },
    { cmd: l.SlideSorter, key: "viewName", name: T.SlideSorter },
    { cmd: l.NotesPage, key: "viewName", name: T.NotesPage },
    { cmd: l.ReadingView, key: "viewName", name: T.ReadingView },
    { cmd: l.SlideMaster, key: "viewName", name: T.SlideMaster },
    { cmd: l.HandoutMaster, key: "viewName", name: T.HandoutMaster },
    { cmd: l.NotesMaster, key: "viewName", name: T.NotesMaster }
  ].forEach(({ cmd: m, key: p, name: h }) => {
    e.commit("command/setActive", {
      cmd: m,
      ui: {
        value: t[p] === h
      }
    });
  }), e.commit("command/setViewName", t.viewName);
  let o = e.getters["file/showType"], r = !1, i = l.NormalView;
  if (t.viewName === T.NotesMaster && o !== Ue.NotesMaster ? (e.commit("menu/setTempTabs", { [l.NotesMaster]: Rt[l.NotesMaster] }), i = l.NotesMaster, r = !0) : t.viewName === T.SlideMaster && o !== Ue.SlideMaster ? (e.commit("menu/setTempTabs", { [l.SlideMaster]: Rt[l.SlideMaster] }), i = l.SlideMaster, r = !0) : t.viewName === T.NormalView && o !== Ue.Slides && (e.commit("menu/setTempTabs", {}), i = l.NormalView, r = !0), r && Promise.resolve().then(() => {
    switch (e.commit("menu/setActiveTab", i), i) {
      case l.SlideMaster:
        e.commit("file/setShowType", Ue.SlideMaster);
        break;
      case l.NotesMaster:
        e.commit("file/setShowType", Ue.NotesMaster);
        break;
      case l.NormalView:
        e.commit("file/setShowType", Ue.Slides);
        break;
    }
  }), t.viewName === T.NotesMaster ? e.commit("menu/setHideMenu", { tabs: ot.SlideShow, hide: !0 }) : e.commit("menu/setHideMenu", { tabs: ot.SlideShow, hide: !1 }), Ka(e, t, a), aa(e), t.viewName !== T.NormalView)
    Gt(e, !1);
  else {
    let m = e.getters["command/commentBnEnabled"];
    Gt(e, m);
  }
}
function rn(e, t) {
  if (!t) return;
  const a = [
    { cmd: l.InsertLayout, key: "enabled" },
    { cmd: l.ResetSlide, key: "enabled" }
  ];
  if (e.commit("command/setLayoutSetTarget", t.target), a.forEach(({ cmd: o, key: r }) => {
    e.commit("command/setEnabled", {
      cmd: o,
      enabled: t.enabled
    });
  }), e.getters["menu/selectedElement"] === u.Nil) {
    e.commit("command/setFormatPaintEndabled", !1);
    return;
  }
  e.commit("command/setFormatPaintEndabled", t.enabled);
}
function sn(e, t) {
  if (!t) return;
  let a = { add: !1, rename: !1, remove: !1, removeAll: !1, removeAndRemoveSlide: !1, collapse: !1, expand: !1, moveUp: !1, moveDown: !1 };
  if (t.state === ce.NONE) {
    e.commit("command/setEnabled", {
      cmd: l.Section,
      enabled: !1
    });
    return;
  }
  e.commit("command/setSectionInfo", t), a.add = (t.state & ce.ADD_SECTION) === ce.ADD_SECTION, a.rename = (t.state & ce.RENAME_SECTION) === ce.RENAME_SECTION, a.remove = (t.state & ce.REMOVE_SECTION) === ce.REMOVE_SECTION, a.removeAll = (t.state & ce.REMOVE_ALL_SECTION) === ce.REMOVE_ALL_SECTION, a.collapse = (t.state & ce.COLLAPSE_SECTION) === ce.COLLAPSE_SECTION, a.expand = (t.state & ce.EXPAND_SECTION) === ce.EXPAND_SECTION, a.removeAndRemoveSlide = (t.state & ce.REMOVE_ALL_SECTION_AND_SLIDE) === ce.REMOVE_ALL_SECTION_AND_SLIDE, a.moveUp = (t.state & ce.MOVE_UP_SECTION) === ce.MOVE_UP_SECTION, a.moveDown = (t.state & ce.MOVE_DOWN_SECTION) === ce.MOVE_DOWN_SECTION, e.commit("command/setEnabledList", {
    cmd: l.Section,
    enabledList: a
  }), e.commit("command/setEnabled", {
    cmd: l.Section,
    enabled: !0
  });
}
function dn(e, t) {
  if (!t) return;
  if (typeof t.state == "number") {
    [
      { cmd: l.SlideMasterInsert, key: Ke.INSERT_MASTER },
      { cmd: l.SlideMasterInsertLayout, key: Ke.INSERT_LAYOUT },
      { cmd: l.SlideMasterInsertPlaceHolder, key: Ke.INSERT_PLACEHOLDER },
      { cmd: l.SlideMasterDelete, key: Ke.DELETE_LAYOUT_OR_MASTER },
      { cmd: l.SlideMasterPreserve, key: Ke.PRESERVE_MASTER },
      { cmd: l.SlideMasterRename, key: Ke.RENAME_MASTER_OR_LAYOUT },
      { cmd: l.SlideMasterLayout, key: Ke.SET_MASTER_PLACEHOLDER }
    ].forEach((r) => {
      e.commit("command/setEnabled", {
        cmd: r.cmd,
        enabled: (t.state & r.key) === r.key
      });
    });
    return;
  }
  let a = [], n = [
    l.SlideMasterInsertLayout,
    l.SlideMasterDelete,
    l.SlideMasterPreserve,
    l.SlideMasterRename,
    l.SlideMasterInsertPlaceHolder,
    l.SlideMasterLayout
  ];
  switch (t.state) {
    case et.ALL_INSERT_LAYOUT:
      a = [l.SlideMasterInsertLayout];
      break;
    case et.INSERT_AND_RENAME:
      a = [l.SlideMasterInsertLayout, l.SlideMasterRename, l.SlideMasterInsertPlaceHolder];
      break;
    case et.INSERT_AND_RENAME_AND_PRESERVE:
      a = [l.SlideMasterInsertLayout, l.SlideMasterRename, l.SlideMasterPreserve, l.SlideMasterLayout];
      break;
    case et.INSERT_AND_REMOVE_AND_RENAME:
      a = [l.SlideMasterInsertLayout, l.SlideMasterDelete, l.SlideMasterRename, l.SlideMasterInsertPlaceHolder];
      break;
    case et.ALL_ENABLED:
      a = [l.SlideMasterInsertLayout, l.SlideMasterDelete, l.SlideMasterPreserve, l.SlideMasterRename, l.SlideMasterLayout];
      break;
    case et.ONLY_INSERT_MASTER:
      a = [];
      break;
    default:
      a = [];
      break;
  }
  n.forEach((o) => {
    e.commit("command/setEnabled", {
      cmd: o,
      enabled: a.includes(o)
    });
  });
}
function mn(e, t) {
  t && (e.commit("command/setUserInfo", t.user), e.commit("command/setState", {
    cmd: l.CommentUpdate,
    ui: {
      value: t.comments
    }
  }), e.commit("command/setCommentAuthorList", t.authorList));
}
function Ka(e, t, a) {
  if (!t) return;
  const n = e.getters["command/map"], o = a.api.Paragraph.callFun("getSingleTextSelection");
  Object.keys(n).forEach((r) => {
    const i = n[r];
    if (i.special)
      Sa(e, r, t, i);
    else {
      let m = !1;
      if (i.enabledElement.length > 0 ? m = i.enabledElement.some((p) => (Number(t.selectType) & p) === p) : m = !0, m)
        if (i.disabledView.length > 0) {
          let p = t.viewName;
          p || (p = e.getters["command/viewName"]), m = !i.disabledView.some((h) => p === h);
        } else m = !0;
      m = hn(e, t, r, m), e.commit("command/setEnabled", {
        cmd: r,
        enabled: m
      }), (r === l.Cut || r === l.Copy) && (Et(t) || _l(t)) && (m = (o == null ? void 0 : o.bCollapsed) === !1, e.commit("command/setEnabled", {
        cmd: r,
        enabled: m
      })), m ? Sa(e, r, t, i) : e.commit("command/clearState", { cmd: r });
    }
  });
}
function Sa(e, t, a, n) {
  if (a[t] === void 0) return;
  let o;
  n.getVal ? o = n.getVal(a[t]) : o = a[t], e.commit("command/setState", { cmd: t, ui: { value: o } });
}
function hn(e, t, a, n) {
  const o = e.getters["command/viewName"], r = e.getters["menu/selectedElement"];
  if (a === l.InsertLink)
    switch (!0) {
      case (Ma(t) && !Et(t)):
      case (!en(t) && Qa(t)):
      case (r === u.GroupShape || t.selectType === u.GroupShape):
      case (o === T.SlideMaster && (tn(t) || Ma(t))):
      case o === T.NotesMaster:
        return !1;
    }
  return a === l.ShapeRotate ? n && (r & u.HiddenRotate) !== u.HiddenRotate : (o === T.NotesMaster || o === T.NotesPage) && (t.selectType & u.HiddenRotate) === u.HiddenRotate && [
    l.FontSetting,
    l.ParagraphSetting,
    l.FontColor,
    l.FontSize,
    l.FontName,
    l.Bold,
    l.Italic,
    l.Underline,
    l.Underline,
    l.Strikeout,
    l.DecreaseFontSize,
    l.IncreaseFontSize,
    l.ClearAllFormatting,
    l.Subscript,
    l.Superscript,
    l.IncreaseListLevel,
    l.DecreaseListLevel,
    l.TextDirection,
    l.AlignHorizontal,
    l.AlignVertical,
    l.Bullet,
    l.Numbering,
    l.LineSpacing,
    l.AlignText
  ].includes(a) ? !1 : n;
}
function aa(e) {
  let t = e.getters["command/viewName"];
  t === T.NormalView || t === T.SlideSorter || t === T.NotesPage ? e.getters["file/pageCount"] === 0 && (e.commit("panel/closePanel"), e.commit("panel/setShowHideComment", !1), e.commit("panel/closePanel"), [l.InsertLayout, l.ResetSlide, l.InsertAccessory, l.InsertAudio, l.InsertVideo, l.InsertTable, l.InsertShape, l.InsertTextBox, l.InsertPicture, l.InsertSymbol, l.InsertComment, l.InsertHeaderFooter, l.InsertLink, l.DeleteComment, l.NextComment, l.PreviousComment, l.ShowHideComment, l.ShowHideCommentFlag, l.ShowHideSlide].forEach((o) => {
    e.commit("command/setEnabled", {
      cmd: o,
      enabled: !1
    });
  })) : e.commit("command/setEnabled", {
    cmd: l.InsertHeaderFooter,
    enabled: !0
  });
}
function ya(e, t, a = !1) {
  let n = t.getters["command/layoutSetTarget"], o = t.getters["menu/selectedElement"];
  n === "thumbnail" && (a = !0);
  let r = [
    u.GroupShape,
    u.SmartArt,
    u.HiddenRotate,
    u.Chart,
    u.Picture,
    u.Table,
    u.TableCell
  ];
  n === "slide" && (o === u.Nil || r.reduce((i, m) => (o & m) === m ? !0 : i, !1) || (o & u.Text) === u.Text && !e ? a = !1 : a = !0), t.commit("command/setEnabled", {
    cmd: l.Cut,
    enabled: a
  }), t.commit("command/setEnabled", {
    cmd: l.Copy,
    enabled: a
  });
}
function Gt(e, t) {
  e.commit("command/setEnabled", {
    cmd: l.PreviousComment,
    enabled: t
  }), e.commit("command/setEnabled", {
    cmd: l.NextComment,
    enabled: t
  }), e.commit("command/setEnabled", {
    cmd: l.ShowHideCommentFlag,
    enabled: t
  });
}
const se = Symbol("CommandService");
class un {
  constructor(t) {
    Ae(this, "store");
    Ae(this, "api");
    Ae(this, "pptReady");
    Ae(this, "eventTarget");
    Ae(this, "removeListeners");
    Ae(this, "handlers");
    Ae(this, "refreshers");
    Ae(this, "securityErrorHandler");
    Ae(this, "modeController");
    Ae(this, "removeModeListener");
    this.store = t.store, this.api = t.api, this.pptReady = !1, this.eventTarget = t.eventTarget ?? window, this.removeListeners = () => {
    }, this.handlers = {}, this.refreshers = {}, this.securityErrorHandler = () => {
    }, this.modeController = null, this.removeModeListener = () => {
    };
  }
  initApi(t) {
    var a, n;
    this.pptReady = !1, this.store.commit("command/resetCommandState"), (a = this.removeListeners) == null || a.call(this), (n = this.removeModeListener) == null || n.call(this), this.api.initApi(t), this.bindDocumentMode(t), this.syncReadOnlyState(), this.removeListeners = ql(this.store, this, this.eventTarget);
  }
  initApp(t) {
    this.initApi(t);
  }
  destroy() {
    var t, a;
    (t = this.removeListeners) == null || t.call(this), (a = this.removeModeListener) == null || a.call(this), this.modeController = null, this.removeListeners = () => {
    }, this.removeModeListener = () => {
    };
  }
  dispose() {
    this.destroy();
  }
  setSecurityErrorHandler(t) {
    this.securityErrorHandler = t || (() => {
    });
  }
  notifySecurityError(t) {
    this.securityErrorHandler(t);
  }
  updatePopup() {
    this.eventTarget.dispatchEvent(new Event("EditorPopupUpdate"));
  }
  enableEditor() {
    this.pptReady = !0, this.refresh(P.Init);
  }
  disableEditor() {
    this.pptReady = !1, this.refresh(P.Init);
  }
  canRefreshCommand(t) {
    return this.pptReady ? !0 : this.isReadOnly() && this.store.getters["command/loadEnd"] === !0 && Ut.has(t);
  }
  //refresheres
  registerHandler(t, a) {
    this.handlers[t], this.handlers[t] = a;
  }
  registerRefresher(t, a) {
    this.refreshers[t] = a;
  }
  refreshAll() {
    this.syncReadOnlyState(), this.refreshSome(Object.values(l));
  }
  refresh(t) {
    var n, o, r;
    this.syncReadOnlyState();
    const a = Object.values(l);
    for (const i of a) {
      const m = this.handlers[i];
      m && ((n = m.refresh) != null && n.has(t)) && ((r = (o = this.refreshers)[i]) == null || r.call(o, this));
    }
  }
  refreshSome(t) {
    var a, n;
    this.syncReadOnlyState();
    for (const o of t)
      (n = (a = this.refreshers)[o]) == null || n.call(a, this);
  }
  bindDocumentMode(t) {
    var a;
    this.modeController = Nl(t), this.removeModeListener = ((a = this.modeController) == null ? void 0 : a.onChange((n) => {
      this.store.commit("command/setReadOnly", n), n && this.disableEditor();
    })) ?? (() => {
    });
  }
  isReadOnly() {
    var t;
    return ((t = this.modeController) == null ? void 0 : t.isReadOnly()) ?? !1;
  }
  syncReadOnlyState() {
    this.store.commit("command/setReadOnly", this.isReadOnly());
  }
  canRunInReadOnly(t) {
    return Ut.has(t);
  }
  /** 执行命令：统一入口 */
  async run(t, a) {
    this.syncReadOnlyState();
    const n = this.handlers[t];
    if (!n) {
      console.error(`[CommandService] no handler registered for "${t}"`);
      return;
    }
    this.isReadOnly() && !this.canRunInReadOnly(t) || await this.store.dispatch("command/run", {
      cmd: t,
      param: a,
      fn: async (o) => {
        await n.run(this.api, o);
      }
    });
  }
}
var de = /* @__PURE__ */ ((e) => (e[e.NONE = 1] = "NONE", e[e.SINGLE_STRIKE = 2] = "SINGLE_STRIKE", e[e.DOUBLE_STRIKE = 4] = "DOUBLE_STRIKE", e[e.HALF_STRIKE = 8] = "HALF_STRIKE", e))(de || {}), Te = /* @__PURE__ */ ((e) => (e.LEFT_TOP = "leftTop", e.CENTER_MIDDLE = "centerMiddle", e))(Te || {}), Je = /* @__PURE__ */ ((e) => (e.HORIZONTAL = "horizontal", e.VERTICAL = "vertical", e.ROTATE_90 = "rotate90", e.ROTATE_270 = "rotate270", e.STACKED = "stacked", e))(Je || {}), je = /* @__PURE__ */ ((e) => (e.NONE = "none", e.NARROW_MARGIN = "narrowMargin", e.NORMAL_MARGIN = "normalMargin", e.WIDE_MARGIN = "wideMargin", e.INCREASE_MARGIN = "increaseMargin", e.CUSTOM_MARGIN = "customMargin", e))(je || {}), gt = /* @__PURE__ */ ((e) => (e.PHTYPE_BODY = "body", e.PHTYPE_CHART = "chart", e.PHTYPE_CLIPART = "clipArt", e.PHTYPE_CTRTITLE = "ctrTitle", e.PHTYPE_DGM = "dgm", e.PHTYPE_DT = "dt", e.PHTYPE_FTR = "ftr", e.PHTYPE_HDR = "hdr", e.PHTYPE_MEDIA = "media", e.PHTYPE_OBJ = "obj", e.PHTYPE_PIC = "pic", e.PHTYPE_SLDIMG = "sldImg", e.PHTYPE_SLDNUM = "sldNum", e.PHTYPE_SUBTITLE = "subTitle", e.PHTYPE_TBL = "tbl", e.PHTYPE_TITLE = "title", e))(gt || {});
const kt = {
  none: { leftMargin: 0, rightMargin: 0, topMargin: 0, bottomMargin: 0 },
  narrowMargin: { leftMargin: 0.13, rightMargin: 0.13, topMargin: 0.13, bottomMargin: 0.13 },
  normalMargin: { leftMargin: 0.25, rightMargin: 0.25, topMargin: 0.13, bottomMargin: 0.13 },
  wideMargin: { leftMargin: 0.38, rightMargin: 0.38, topMargin: 0.38, bottomMargin: 0.38 },
  increaseMargin: { leftMargin: 0.75, rightMargin: 0.75, topMargin: 0.38, bottomMargin: 0.38 },
  customMargin: null
}, Ed = {
  "#000000": "black",
  "#0000FF": "blue",
  "#00FFFF": "cyan",
  "#00FF00": "green",
  "#FF00FF": "magenta",
  "#FF0000": "red",
  "#FFFF00": "yellow",
  "#FFFFFF": "white",
  "#00008B": "darkBlue",
  "#008B8B": "darkCyan",
  "#006400": "darkGreen",
  "#8B008B": "darkMagenta",
  "#8B0000": "darkRed",
  "#9B870C": "darkYellow",
  "#A9A9A9": "darkGray",
  "#D3D3D3": "lightGray",
  "#00000000": "none"
};
var Pe = /* @__PURE__ */ ((e) => (e.ALL = "all", e.RESOLVED = "resolved", e.UNRESOLVED = "unresolved", e))(Pe || {}), ft = /* @__PURE__ */ ((e) => (e.INPUT = "input", e.NEXT = "next", e.PREV = "prev", e.NONE = "none", e))(ft || {});
function Ot() {
  return {
    [l.SearchReplaceWord]: {
      enabled: !0,
      running: !1,
      disabledView: [],
      enabledElement: [],
      special: !0,
      ui: {
        value: {
          keyword: "",
          allFounds: !0,
          currentIndex: 0,
          totalCount: 0,
          loop: !0,
          currentSelect: !0,
          countNum: 0
        }
      }
    },
    [l.Close]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.Undo]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.Redo]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.Paste]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.Cut]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.Connector], special: !0 },
    [l.Copy]: {
      enabled: !1,
      running: !1,
      ui: {
        value: {
          copy: !1,
          duplicate: !1
        }
      },
      special: !0,
      disabledView: [],
      enabledElement: [u.Shape, u.Connector]
    },
    [l.FormatPaint]: { enabled: !1, running: !1, ui: { value: !1 }, disabledView: [T.SlideSorter], enabledElement: [], special: !0 },
    [l.InsertLayout]: { enabled: !1, running: !1, disabledView: [T.SlideMaster, T.NotesMaster], enabledElement: [] },
    [l.DeleteSlide]: { enabled: !0, running: !1, disabledView: [T.SlideMaster, T.NotesMaster], enabledElement: [] },
    [l.ResetSlide]: { enabled: !1, running: !1, disabledView: [T.SlideSorter, T.SlideMaster], enabledElement: [] },
    [l.ParagraphSetting]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [u.Text, u.Shape, u.Notes, u.TableCell] },
    [l.Section]: {
      enabled: !1,
      running: !1,
      ui: {
        value: {
          add: !0,
          rename: !1,
          remove: !1,
          removeAll: !1,
          collapse: !1,
          expand: !1,
          removeAndRemoveSlide: !1,
          moveUp: !1,
          moveDown: !1
        }
      },
      disabledView: [T.SlideMaster, T.NotesMaster, T.NotesPage],
      enabledElement: []
    },
    [l.ClearAllFormatting]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [u.Text, u.Shape, u.Notes] },
    [l.Bullet]: { enabled: !1, running: !1, ui: { value: null }, disabledView: [T.SlideSorter], enabledElement: [u.Text, u.Shape, u.Notes] },
    [l.Numbering]: { enabled: !1, running: !1, ui: { value: null }, disabledView: [T.SlideSorter], enabledElement: [u.Text, u.Shape, u.Notes] },
    [l.DecreaseListLevel]: {
      enabled: !1,
      running: !1,
      ui: {
        value: 0
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Notes]
    },
    [l.IncreaseListLevel]: {
      enabled: !1,
      running: !1,
      ui: {
        value: 0
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Notes]
    },
    [l.LineSpacing]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.TextDirection]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape]
    },
    [l.AlignText]: {
      enabled: !1,
      running: !1,
      ui: {
        value: 0
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.Bold]: {
      enabled: !1,
      running: !1,
      ui: {
        value: !1
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.Superscript]: {
      enabled: !1,
      running: !1,
      ui: {
        value: !1
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.Subscript]: {
      enabled: !1,
      running: !1,
      ui: {
        value: !1
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.Shadow]: {
      enabled: !1,
      running: !1,
      ui: {
        value: !1
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.Underline]: {
      enabled: !1,
      running: !1,
      ui: {
        value: !1
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.Strikeout]: {
      enabled: !1,
      running: !1,
      ui: {
        value: de.NONE
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.FontSetting]: {
      enabled: !1,
      running: !1,
      ui: {
        value: {}
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes, u.Table]
    },
    [l.ExitTextEdit]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [u.Text, u.Notes] },
    [l.Italic]: {
      enabled: !1,
      running: !1,
      ui: {
        value: !1
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.FontSize]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      getVal: (e) => {
        const t = e ? String(e) : "";
        return t != "0" ? t : "";
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.DecreaseFontSize]: {
      enabled: !1,
      running: !1,
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.IncreaseFontSize]: {
      enabled: !1,
      running: !1,
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.FontColor]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.UnderlineColor]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.FontName]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.AlignHorizontal]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.AlignVertical]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape]
    },
    [l.Color]: {
      enabled: !1,
      running: !1,
      ui: {
        value: "0xFFFFFF"
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.HeightLightColor]: {
      enabled: !1,
      running: !1,
      ui: {
        value: ""
      },
      disabledView: [T.SlideSorter],
      enabledElement: [u.Text, u.Shape, u.Notes]
    },
    [l.ArrangeGroupMenu]: {
      enabled: !1,
      running: !1,
      disabledView: [T.SlideSorter],
      enabledElement: [u.Shape, u.Chart, u.Connector, u.GroupAllConnector, u.Picture, u.SmartArt, u.Table, u.GroupShape]
    },
    [l.Zoom]: {
      enabled: !1,
      running: !1,
      ui: {
        value: 100
      },
      disabledView: [],
      enabledElement: []
    },
    [l.AutoZoom]: {
      enabled: !1,
      running: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.Export]: {
      enabled: !1,
      running: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.ExportPDF]: {
      enabled: !1,
      running: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.Open]: {
      enabled: !1,
      running: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.Play]: {
      enabled: !1,
      running: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.NewSlide]: {
      enabled: !1,
      running: !1,
      disabledView: [T.SlideMaster, T.NotesMaster],
      enabledElement: []
    },
    [l.GoToPage]: {
      enabled: !1,
      running: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.GetLayoutList]: {
      running: !1,
      enabled: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    // 讲义母版菜单
    [l.GetBulletList]: {
      running: !1,
      enabled: !0,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.GetNumberingList]: {
      running: !1,
      enabled: !0,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.SlideOptions]: {
      running: !1,
      enabled: !1,
      disabledView: [],
      enabledElement: [],
      special: !0
    },
    [l.NormalView]: { enabled: !0, running: !0, ui: { value: !0 }, disabledView: [], enabledElement: [], special: !0 },
    // [Commands.OutlineView]: { enabled: true, running: false , ui:{value: false}},
    [l.SlideSorter]: { enabled: !0, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.NotesPage]: { enabled: !0, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.ReadingView]: { enabled: !0, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideMaster]: { enabled: !0, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.HandoutMaster]: { enabled: !0, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.NotesMaster]: { enabled: !0, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.SetViewSetting]: { enabled: !0, running: !1, ui: { value: 0 }, disabledView: [], enabledElement: [], special: !0 },
    [l.GetPaperSizeOption]: { enabled: !0, running: !1, ui: { value: { slideSizeOption: [], paperSizeOption: [] } }, disabledView: [], enabledElement: [], special: !0 },
    // 插入菜单的内
    [l.InsertFormula]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [] },
    [l.InsertSymbol]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [u.Text] },
    [l.InsertVideo]: { enabled: !1, running: !1, disabledView: [T.SlideMaster, T.NotesMaster, T.SlideSorter], enabledElement: [] },
    [l.InsertAudio]: { enabled: !1, running: !1, disabledView: [T.SlideMaster, T.NotesMaster, T.SlideSorter], enabledElement: [] },
    [l.InsertTable]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [] },
    [l.InsertPicture]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [] },
    [l.InsertShape]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [] },
    [l.InsertTextBox]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [] },
    [l.InsertHeaderFooter]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.InsertComment]: { enabled: !1, running: !1, disabledView: [T.SlideSorter, T.NotesPage, T.NotesMaster, T.SlideMaster], enabledElement: [] },
    [l.InsertLink]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [T.SlideSorter, T.NotesPage], enabledElement: [u.Shape, u.Text, u.Picture, u.Connector] },
    [l.InsertAccessory]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [] },
    // 幻灯片母版
    [l.SlideMasterInsert]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideMasterInsertLayout]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideMasterInsertPlaceHolder]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideMasterDelete]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideMasterRename]: { enabled: !1, running: !1, ui: { value: { currentName: "", list: [] } }, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideMasterPreserve]: { enabled: !1, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideMasterLayout]: { enabled: !1, running: !1, ui: { value: 0 }, disabledView: [], enabledElement: [], special: !0 },
    [l.SlideGetPlaceholder]: { enabled: !1, running: !1, ui: { value: 0 }, disabledView: [], enabledElement: [], special: !0 },
    // 备注页
    [l.NotesLayout]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    // 备注母版菜单
    [l.NotesPageDirection]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.NotesSlideSize]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.NotesSlidePlaceholder]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.SetNotesSlideSizeOption]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [], enabledElement: [], special: !0 },
    // 讲义母版菜单
    [l.HandoutMasterPageDirection]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.HandoutMasterSlideSize]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.HandoutSlidePerPage]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.HandoutMasterSlidePlaceholder]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    // 绘图工具菜单
    [l.ShapeEditShape]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape] },
    [l.ShapeEditVertex]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.Connector, u.GroupAllConnector] },
    [l.ShapeMerge]: { enabled: !1, running: !1, disabledView: [], enabledElement: [] },
    [l.ShapeFill]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.GroupShape] },
    [l.ShapeStroke]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.ShapeGroup]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.ShapeRotate]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.Picture, u.Connector, u.GroupAllConnector, u.GroupShape] },
    [l.ShapeAlign]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.Connector, u.GroupAllConnector, u.Picture, u.Table, u.GroupShape] },
    [l.ShapeBringToFront]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.Connector, u.GroupAllConnector, u.Picture, u.Table, u.SmartArt] },
    [l.ShapeSendToBack]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.Connector, u.GroupAllConnector, u.Picture, u.Table, u.SmartArt] },
    [l.ShapeFontFill]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Shape, u.Text] },
    [l.ShapeSetWidth]: { enabled: !1, running: !1, ui: { value: "" }, disabledView: [], enabledElement: [u.Shape, u.Connector, u.GroupAllConnector, u.Picture, u.Table] },
    [l.ShapeSetHeight]: { enabled: !1, running: !1, ui: { value: "" }, disabledView: [], enabledElement: [u.Shape, u.Connector, u.GroupAllConnector, u.Picture, u.Table] },
    [l.GetShapeTypeList]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.GetShapeAlign]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    // 右侧栏
    [l.RightShapeSetTextBox]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [], enabledElement: [], special: !0 },
    [l.RightShapeSetSize]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [], enabledElement: [], special: !0 },
    [l.RightShapeSetPosition]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [], enabledElement: [], special: !0 },
    [l.RightResetPictureSize]: { enabled: !1, running: !1, ui: { value: !1 }, disabledView: [], enabledElement: [], special: !0 },
    // 弹窗
    [l.GetDateTimeList]: { enabled: !1, running: !1, ui: { value: [] }, disabledView: [], enabledElement: [], special: !0 },
    [l.GetNotesHandoutDateTimeList]: { enabled: !1, running: !1, ui: { value: [] }, disabledView: [], enabledElement: [], special: !0 },
    [l.GetSlideLayoutData]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [], enabledElement: [], special: !0 },
    [l.GetNotesHandoutData]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [], enabledElement: [], special: !0 },
    [l.GetPixelRatio]: { enabled: !1, running: !1, ui: { value: 1 }, disabledView: [], enabledElement: [], special: !0 },
    [l.SetHeaderFooter]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    // 批注
    [l.CommentUpdate]: { enabled: !1, running: !1, ui: { value: [] }, disabledView: [T.SlideSorter, T.NotesPage, T.NotesMaster, T.SlideMaster], enabledElement: [] },
    [l.DeleteComment]: { enabled: !1, running: !1, ui: { value: 0 }, disabledView: [T.SlideSorter, T.NotesPage, T.NotesMaster, T.SlideMaster], enabledElement: [] },
    [l.NextComment]: { enabled: !1, running: !1, disabledView: [T.SlideSorter, T.NotesPage, T.NotesMaster, T.SlideMaster], enabledElement: [], special: !0 },
    [l.PreviousComment]: { enabled: !1, running: !1, disabledView: [T.SlideSorter, T.NotesPage, T.NotesMaster, T.SlideMaster], enabledElement: [], special: !0 },
    [l.ShowHideComment]: { enabled: !1, running: !1, ui: { value: !1 }, disabledView: [T.SlideSorter, T.NotesPage, T.NotesMaster, T.SlideMaster], enabledElement: [] },
    [l.ShowHideCommentFlag]: { enabled: !1, running: !1, ui: { value: !1 }, disabledView: [T.SlideSorter, T.NotesPage, T.NotesMaster, T.SlideMaster], enabledElement: [], special: !0 },
    // 放映
    [l.ShowHideSlide]: { enabled: !1, running: !1, ui: { value: !1 }, disabledView: [T.SlideMaster, T.NotesMaster], enabledElement: [] },
    // 表格工具
    [l.TableDelete]: { enabled: !1, running: !1, ui: { value: Oa.NONE }, disabledView: [], enabledElement: [], special: !0 },
    [l.InsertRow]: { enabled: !1, running: !1, disabledView: [], enabledElement: [] },
    //选中单元格时
    [l.InsertColumn]: { enabled: !1, running: !1, disabledView: [], enabledElement: [] },
    //选中单元格时
    [l.IncreaseLineSpacing]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [u.Text, u.Shape] },
    [l.ReduceLineSpacing]: { enabled: !1, running: !1, disabledView: [T.SlideSorter], enabledElement: [u.Text, u.Shape] },
    [l.CellMargin]: { enabled: !0, running: !1, ui: { value: 0 }, disabledView: [], enabledElement: [], special: !0 },
    [l.MergeCells]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.SplitCells]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.EqualRowHeight]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.EqualColumnWidth]: { enabled: !1, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.ColWidth]: { enabled: !0, running: !1, ui: { value: 0 }, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.RowHeight]: { enabled: !0, running: !1, ui: { value: 0 }, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.TableSelect]: { enabled: !0, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.TableFill]: { enabled: !0, running: !1, ui: { value: 0 }, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.TableFillColor]: { enabled: !0, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.TableBorderStroke]: { enabled: !0, running: !1, ui: { value: "none" }, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.TableStrokeColor]: { enabled: !0, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.TableBorderSize]: { enabled: !0, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.TableBorderType]: { enabled: !0, running: !1, ui: { value: { disabled: 0, active: 0 } }, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    [l.ClearTableStyle]: { enabled: !0, running: !1, disabledView: [], enabledElement: [u.Table] },
    //选中单元格时
    // 右侧菜单
    [l.ShapeDelete]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    //选中形状时
    [l.ShapeEditText]: { enabled: !0, running: !1, disabledView: [], enabledElement: [u.Shape, u.Table] },
    //选中形状时
    [l.PlaySlideShow]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.SetScreen]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [l.EndSlideShow]: { enabled: !0, running: !1, disabledView: [], enabledElement: [], special: !0 }
  };
}
const cn = {
  namespaced: !0,
  state: () => ({
    map: Ot(),
    readOnly: !1,
    loadEnd: !1,
    bulletList: [],
    numberingList: [],
    groupState: nt.NONE,
    shapeAlign: lt.SINGLE,
    formatPaintEndabled: !1,
    listLevel: 0,
    viewName: T.NormalView,
    paragraphData: {
      algn: 1,
      //默认左对齐
      bullet: null,
      indFirstLine: 0,
      indLeft: 0,
      spaceBefore: 0,
      spaceAfter: 0,
      spaceLine: 0,
      spaceLineRule: 1,
      lvl: 0
    },
    textPropertyData: {
      latinFontName: "",
      easianFontName: "",
      fontSize: "",
      fontStyle: "",
      fontColor: "",
      underline: "none",
      underlineColor: "",
      strike: 0,
      smallCaps: !1,
      allCaps: !1,
      offset: 0,
      textSpace: 0
    },
    shapeList: [],
    alignTarget: "alignSlide",
    prevView: T.NormalView,
    userInfo: {
      userId: "",
      name: "",
      avatar: "",
      color: ""
    },
    sectionInfo: { name: "", expand: !0 },
    shapeLock: null,
    selectType: u.Nil,
    warningDialogShow: !1,
    changeAlignTarget: !1,
    findInputFocus: "none",
    layoutSetTarget: "",
    commentBnEnabled: !1,
    commentAuthorList: [],
    addCommentComposing: !1
  }),
  getters: {
    map: (e) => e.map,
    can: (e) => (t) => {
      var a;
      return ((a = e.map[t]) == null ? void 0 : a.enabled) !== !0 ? !1 : e.readOnly ? e.loadEnd && Ut.has(t) : !0;
    },
    isRunning: (e) => (t) => {
      var a;
      return ((a = e.map[t]) == null ? void 0 : a.running) === !0;
    },
    active: (e) => (t) => {
      var n;
      const a = (n = e.map[t]) == null ? void 0 : n.ui;
      return !!a && a.value === !0;
    },
    enabledList: (e) => (t) => {
      var n;
      const a = (n = e.map[t]) == null ? void 0 : n.ui;
      return !!a && a.value;
    },
    getVal: (e) => (t) => {
      var n;
      const a = (n = e.map[t]) == null ? void 0 : n.ui;
      return !!a && a.value;
    },
    loadEnd: (e) => e.loadEnd,
    bullet: (e) => (t) => {
      var a, n;
      return (n = (a = e.map[t]) == null ? void 0 : a.ui) == null ? void 0 : n.value;
    },
    shapeList: (e) => e.shapeList,
    shapeAlign: (e) => e.shapeAlign,
    groupState: (e) => e.groupState,
    bulletList: (e) => e.bulletList,
    numberingList: (e) => e.numberingList,
    formatPaintEndabled: (e) => e.readOnly ? !1 : e.formatPaintEndabled,
    listLevel: (e) => e.listLevel,
    paragraphData: (e) => e.paragraphData,
    textPropertyData: (e) => e.textPropertyData,
    alignTarget: (e) => e.alignTarget,
    prevView: (e) => e.prevView,
    userInfo: (e) => e.userInfo,
    viewName: (e) => e.viewName,
    sectionInfo: (e) => e.sectionInfo,
    shapeLock: (e) => e.shapeLock,
    selectType: (e) => e.selectType,
    warningDialogShow: (e) => e.warningDialogShow,
    changeAlignTarget: (e) => e.changeAlignTarget,
    findInputFocus: (e) => e.findInputFocus,
    layoutSetTarget: (e) => e.layoutSetTarget,
    commentBnEnabled: (e) => e.commentBnEnabled,
    commentAuthorList: (e) => e.commentAuthorList,
    addCommentComposing: (e) => e.addCommentComposing
  },
  mutations: {
    resetCommandState(e) {
      e.map = Ot(), e.readOnly = !1, e.loadEnd = !1;
    },
    setLoadEnd(e, t) {
      e.loadEnd = t;
    },
    setReadOnly(e, t) {
      e.readOnly = t;
    },
    setEnabled(e, t) {
      e.loadEnd == !1 && (t.enabled = !1), e.map[t.cmd].enabled = t.enabled;
    },
    setEnabledList(e, t) {
      e.loadEnd == !1 && (t.enabledList = t.enabledList), e.map[t.cmd].ui = {
        value: t.enabledList
      };
    },
    setRunning(e, t) {
      e.map[t.cmd].running = t.running;
    },
    setState(e, t) {
      const a = e.map[t.cmd];
      if (!a) return;
      const n = t.ui;
      if (n === void 0) {
        a.ui = void 0;
        return;
      }
      a.ui = { ...a.ui ?? {}, ...n };
    },
    clearState(e, t) {
      const a = Ot()[t.cmd];
      a && (e.map[t.cmd] = JSON.parse(JSON.stringify(a)));
    },
    setBulletList(e, t) {
      e.bulletList = t;
    },
    setNumberingList(e, t) {
      e.numberingList = t;
    },
    setActive(e, t) {
      e.map[t.cmd].ui = { value: t.ui.value };
    },
    setShapeAlign(e, t) {
      e.shapeAlign = t;
    },
    setGroupState(e, t) {
      e.groupState = t;
    },
    setFormatPaintEndabled(e, t) {
      e.formatPaintEndabled = t, e.map[l.FormatPaint].enabled = t;
    },
    setListLevel(e, t) {
      e.listLevel = t;
    },
    setParagraphData(e, t) {
      e.paragraphData = t;
    },
    setTextPropertyData(e, t) {
      e.textPropertyData = t;
    },
    setShapeTypeList(e, t) {
      e.shapeList = t;
    },
    setAlignTarget(e, t) {
      e.alignTarget = t;
    },
    setPrevView(e, t) {
      e.prevView = t;
    },
    setUserInfo(e, t) {
      e.userInfo = t;
    },
    setViewName(e, t) {
      e.viewName = t;
    },
    setSectionInfo(e, t) {
      e.sectionInfo = t;
    },
    setShapeLock(e, t) {
      e.shapeLock = t;
    },
    setSelectType(e, t) {
      e.selectType = t;
    },
    setWarningDialogShow(e, t) {
      e.warningDialogShow = t;
    },
    setChangeAlignTarget(e, t) {
      e.changeAlignTarget = t;
    },
    setFindInputFocus(e, t) {
      e.findInputFocus = t;
    },
    setLayoutSetTarget(e, t) {
      e.layoutSetTarget = t;
    },
    setCommentBnEnabled(e, t) {
      e.commentBnEnabled = t;
    },
    setCommentAuthorList(e, t) {
      e.commentAuthorList = t;
    },
    setAddCommentComposing(e, t) {
      e.addCommentComposing = t;
    }
  },
  actions: {
    async run({ commit: e, getters: t }, a) {
      const { cmd: n, fn: o, param: r } = a;
      if (t.can(n)) {
        e("setRunning", { cmd: n, running: !0 });
        try {
          await o(r);
        } catch (i) {
          console.error(i);
        } finally {
          e("setRunning", { cmd: n, running: !1 });
        }
      }
    }
  }
}, pn = { class: "global-basic-display-text count" }, vn = /* @__PURE__ */ $({
  __name: "SearchContentDialog",
  emits: ["update:show"],
  setup(e, { emit: t }) {
    const a = le(se), n = R(null), o = R(null), r = me(), i = R(""), m = R(0), p = R(0), h = R(null), b = j(() => r == null ? void 0 : r.getters["file/showFindDialog"]), d = j(() => r == null ? void 0 : r.getters["command/findInputFocus"]);
    q(b, (c) => {
      c && M();
    }), q(() => d.value, (c) => {
      var V, L, g;
      switch (c) {
        case ft.INPUT:
          (V = h.value) == null || V.focus();
          break;
        case ft.NEXT:
          (L = n.value) == null || L.focus();
          break;
        case ft.PREV:
          (g = o.value) == null || g.focus();
          break;
      }
      r.commit("command/setFindInputFocus", ft.NONE);
    }, { immediate: !0 });
    function k(c) {
      const V = { value: c };
      a.run(l.SearchReplaceWord, V);
    }
    function x() {
      if (!i.value) {
        p.value = 0, m.value = 0;
        return;
      }
      k({
        action: "search",
        val: i.value
      }), y();
    }
    function w() {
      m.value >= p.value || (k({
        action: "next"
      }), y());
    }
    function f() {
      m.value <= 1 || (k({
        action: "prev"
      }), y());
    }
    function y() {
      var c, V;
      m.value = ((c = r == null ? void 0 : r.getters["command/getVal"](l.SearchReplaceWord)) == null ? void 0 : c.countNum) || 0, p.value = ((V = r == null ? void 0 : r.getters["command/getVal"](l.SearchReplaceWord)) == null ? void 0 : V.totalCount) || 0;
    }
    function M() {
      i.value = a.api.getSearchSelectedWord() || "", setTimeout(B, 100), x();
    }
    function H() {
      k({
        action: "focusEditor"
      }), i.value = "", p.value = 0, m.value = 0, r.commit("file/setShowFindDialog", !1);
    }
    function B() {
      var c;
      (c = h == null ? void 0 : h.value) == null || c.focus();
    }
    function S(c) {
      c || H();
    }
    return (c, V) => (D(), O("div", null, [
      s(Z(Ee), {
        show: b.value,
        "onUpdate:show": S,
        title: c.$t("dialogs.search.name"),
        width: 300,
        "show-mask": !1,
        draggable: !0
      }, {
        action: v(() => [
          s(Z(ue), {
            label: c.$t("dialogs.search.prev"),
            onClickButton: V[2] || (V[2] = (L) => f()),
            type: "standard",
            ref_key: "prevBtnRef",
            ref: o
          }, null, 8, ["label"]),
          s(Z(ue), {
            label: c.$t("dialogs.search.next"),
            onClickButton: V[3] || (V[3] = (L) => w()),
            ref_key: "nextBtnRef",
            ref: n
          }, null, 8, ["label"])
        ]),
        default: v(() => [
          s(Z(i1), {
            value: i.value,
            "onUpdate:value": V[0] || (V[0] = (L) => i.value = L),
            placeholder: c.$t("dialogs.search.findPlaceHolder"),
            onInput: V[1] || (V[1] = (L) => x()),
            onKeydown: Me(w, ["enter"]),
            ref_key: "inputInstRef",
            ref: h
          }, {
            suffix: v(() => [
              F("span", pn, U(m.value) + "/" + U(p.value), 1)
            ]),
            _: 1
          }, 8, ["value", "placeholder"])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), gn = /* @__PURE__ */ ne(vn, [["__scopeId", "data-v-6af0e3ee"]]);
function ka(e) {
  const t = e.Paragraph.callFun("getSingleTextSelection");
  return (t == null ? void 0 : t.bCollapsed) === !1;
}
function fn(e) {
  return e.Selection.callFun("updateSelectionType");
}
const bn = { style: { width: "350px", "font-size": "12px" } }, wn = { class: "global-basic-display-text panel-title shape-panel-title" }, Mn = { class: "shape-lines-container" }, Sn = { style: { display: "flex", "align-items": "center" } }, yn = { class: "shape-item" }, kn = /* @__PURE__ */ $({
  __name: "ShapePopupContent",
  props: /* @__PURE__ */ Oe({
    cmd: {},
    title: {},
    iconSize: { default: 16 },
    iconColor: { default: "var(--icon-primary)" },
    noLine: { type: Boolean, default: !1 }
  }, {
    show: {
      default: !1,
      type: Boolean
    },
    showModifiers: {}
  }),
  emits: /* @__PURE__ */ Oe(["trigger"], ["update:show"]),
  setup(e, { emit: t }) {
    const a = le(st, null), n = le(se), o = j(() => r == null ? void 0 : r.getters["command/shapeLock"]), r = me(), i = e, m = t, p = Fe(e, "show"), h = j(() => r == null ? void 0 : r.getters["command/shapeList"]), b = j(() => i.cmd === l.ShapeEditShape ? d() : h.value.filter((f) => f.group !== Vt.Action));
    function d() {
      return h.value.reduce((f, y) => {
        let M = JSON.parse(JSON.stringify({ ...y }));
        return !M.group || (M.group === "Basic Shapes" && (M.elements = M.elements.filter((H) => !["text", "vertText"].includes(H.presetType))), i.noLine && M.group === Vt.Lines) || M.group === Vt.Action || f.push(M), f;
      }, []);
    }
    function k(f, y) {
      Nt("EditorPopupClose", {}, a == null ? void 0 : a.eventTarget), m("trigger"), p.value = !1, f = JSON.parse(JSON.stringify({ ...f })), i.cmd === l.InsertShape ? n.run(i.cmd, { value: { ...f, group: y.group }, isLock: !1 }) : n.run(i.cmd, { value: { ...f, group: y.group } }), r.commit("command/setShapeLock", null);
    }
    function x(f, y) {
      var H;
      let M = y.group;
      return M = ((H = M.match(/\S+/g)) == null ? void 0 : H.map((B) => B[0].toUpperCase() + B.slice(1)).join("")) + "", M = M[0].toLowerCase() + M.slice(1), M + "--" + f.id;
    }
    function w(f, y, M) {
      i.cmd === l.InsertShape && (r.commit("command/setShapeLock", {
        isLock: !1,
        group: M.group,
        item: y,
        callBack: () => {
          p.value = !1;
        }
      }), Nt("EditorInteraction", { trigger: "contextMenu", x: f.clientX, y: f.clientY }, a.eventTarget));
    }
    return (f, y) => (D(), O("div", bn, [
      s(Z(Mt), { "max-height": 400 }, {
        default: v(() => [
          F("div", wn, U(e.title), 1),
          (D(!0), O(pe, null, be(b.value, (M) => (D(), O("div", {
            key: M.group
          }, [
            F("div", Mn, [
              F("div", Sn, [
                ae(U(M.UIName) + " ", 1),
                s(Z(qt), {
                  vertical: !1,
                  margin: "0px 8px",
                  style: { "flex-grow": "1" }
                })
              ]),
              F("div", yn, [
                (D(!0), O(pe, null, be(M.elements, (H) => (D(), X(Z(Lt), {
                  key: H.id || H.presetType,
                  onClick: (B) => k(H, M),
                  onContextmenu: fe((B) => w(B, H, M), ["prevent"])
                }, {
                  trigger: v(() => [
                    F("div", {
                      class: We(["icon-style", { iconStylePress: o.value && o.value.isLock && o.value.item.id === H.id }])
                    }, [
                      s(Z(ye), {
                        scope: "common",
                        name: x(H, M),
                        "icon-color": e.iconColor,
                        size: e.iconSize || 18
                      }, null, 8, ["name", "icon-color", "size"])
                    ], 2)
                  ]),
                  default: v(() => [
                    ae(" " + U(H.UIName), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick", "onContextmenu"]))), 128))
              ])
            ])
          ]))), 128))
        ]),
        _: 1
      })
    ]));
  }
}), xn = /* @__PURE__ */ ne(kn, [["__scopeId", "data-v-c1f5eadd"]]), Zn = typeof navigator < "u" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform), la = (e) => Zn ? `⌘${e}` : `Ctrl+${e}`;
function xa(e) {
  const t = Ye(ye);
  if (e.iconName)
    return {
      component: t,
      props: { name: e.iconName, size: e.size ?? 16 }
    };
}
function Hn(e, t) {
  function a(i) {
    return e.getters["command/active"](i) === !0;
  }
  function n(i) {
    return e.getters["command/can"](i) === !0;
  }
  function o(i) {
    return e.getters["command/getVal"](i);
  }
  function r(i, m) {
    return t.run(i, m);
  }
  return function(i) {
    const m = i.active ?? (i.toggle ? a(i.command) : i.activeValue !== void 0 ? o(i.command) === i.activeValue : void 0);
    return {
      id: i.id,
      label: i.label,
      tooltip: i.label,
      icon: i.iconName ? xa(i) : void 0,
      showLeading: i.showLeading,
      showTrailing: i.showTrailing,
      activeIcon: i.activeIconName ? xa({
        iconName: i.activeIconName,
        size: i.activeIconSize ?? i.size
      }) : void 0,
      shortcut: i.shortcut,
      disabled: i.disabled ?? !n(i.command),
      active: m,
      showActiveBackground: i.showActiveBackground,
      loading: e.getters["command/isRunning"](i.command) === !0,
      onTrigger: () => {
        if (i.triggrHeandler) {
          i.triggrHeandler();
          return;
        }
        r(i.command, {
          value: i.toggle ? !a(i.command) : i.value
        });
      }
    };
  };
}
function Vn(e) {
  return {
    latinFontName: e.latinFontName,
    fontStyle: e.fontStyle,
    size: e.fontSize || null,
    asianFontName: e.easianFontName,
    fontColor: e.fontColor,
    underline: e.underline,
    underlineColor: e.underlineColor,
    effect: {
      strikethrough: e.strike,
      smallCaps: e.smallCaps,
      allCaps: e.allCaps,
      equalize: !1
    },
    offset: e.offset,
    spacing: e.textSpace > 0 ? "expanded" : e.textSpace < 0 ? "condensed" : "normal",
    by: e.textSpace,
    kerning: !0,
    kerningValue: 12
  };
}
function Cn(e) {
  let t = "";
  e.spaceLineRule === null ? t = null : e.spaceLineRule === 2 ? t = "fixed" : [1, 1.5, 2].includes(e.spaceLine) ? t = { 1: "single", 1.5: "oneHalf", 2: "double" }[e.spaceLine] || "" : e.spaceLine >= 0 && (t = "multiple");
  let a = "none";
  return e.indFirstLine == null ? a = null : e.indFirstLine === 0 ? a = "none" : Number(e.indFirstLine) > 0 ? a = "firstLine" : a = "hang", {
    alignment: e.algn,
    indentBeforeText: e.indLeft,
    special: a,
    by: e.indFirstLine == null ? null : Math.abs(Number(e.indFirstLine)),
    spaceBefore: e.spaceBefore,
    spaceAfter: e.spaceAfter,
    lineSpace: t,
    at: t === null ? null : /fixed|multiple/.test(t) ? e.spaceLine : 0
  };
}
function He(e) {
  const t = e.action;
  return t({ id: "copy", label: e.t("toolbar.start.copy.title"), command: l.Copy, iconName: "copy_24", value: !0, shortcut: la("C"), size: 24 });
}
function we(e) {
  const t = e.action;
  return t({ id: "paste", label: e.t("toolbar.start.paste.title"), command: l.Paste, iconName: "paste_24", size: 24, value: !0, shortcut: la("V") });
}
function Ve(e) {
  const t = e.action;
  return t({ id: "cut", label: e.t("toolbar.start.cut"), command: l.Cut, iconName: "cut_24", value: !0, shortcut: la("X"), size: 24 });
}
function dt(e) {
  const t = e.action;
  return t({ id: "delete", label: e.t("contextMenu.delete"), command: l.ShapeDelete, iconName: "delete_16", value: !0, shortcut: "Delete" });
}
function Dn(e) {
  const t = e.action;
  return t({ id: "editVertex", label: e.t("toolbar.shapeToolbar.editShape.editVertex"), command: l.ShapeEditVertex, iconName: "editShape_16", value: !0 });
}
function mt(e) {
  const t = e.store.getters["command/groupState"], a = e.action;
  return {
    ...a({
      id: "group-1",
      label: e.t("toolbar.shapeToolbar.group.name"),
      command: l.ShapeGroup,
      iconName: "group_16",
      value: !0,
      disabled: t == nt.NONE || t == nt.UNGROUP,
      triggrHeandler: () => {
        e.commandService.run(l.ShapeGroup, { value: "group" });
      }
    }),
    kind: "split-action",
    secondaryAction: a({
      id: "group-2",
      label: "",
      command: l.ShapeGroup,
      iconName: "ungroup_16",
      value: !0,
      disabled: t == nt.NONE || t == nt.GROUP,
      triggrHeandler: () => {
        e.commandService.run(l.ShapeGroup, { value: "ungroup" });
      }
    })
  };
}
function ht(e) {
  const t = e.action;
  return {
    ...t({
      id: "bringToFront-1",
      label: e.t("toolbar.shapeToolbar.bringToFront.bringToFront"),
      command: l.ShapeBringToFront,
      iconName: "bringToFront_16",
      value: !0,
      triggrHeandler: () => {
        e.commandService.run(l.ShapeBringToFront, { value: { value: "front" } });
      }
    }),
    kind: "split-action",
    secondaryAction: t({
      id: "bringToFront-2",
      label: "",
      command: l.ShapeBringToFront,
      iconName: "bringForward_16",
      value: !0,
      triggrHeandler: () => {
        e.commandService.run(l.ShapeBringToFront, { value: { value: "up" } });
      }
    })
  };
}
function ut(e) {
  const t = e.action;
  return {
    ...t({
      id: "sendToBack-1",
      label: e.t("toolbar.shapeToolbar.sendBackward.sendToBack"),
      command: l.ShapeSendToBack,
      iconName: "sendBackward_16",
      value: !0,
      triggrHeandler: () => {
        e.commandService.run(l.ShapeSendToBack, { value: { value: "behind" } });
      }
    }),
    kind: "split-action",
    secondaryAction: t({
      id: "sendToBack-2",
      label: "",
      command: l.ShapeSendToBack,
      iconName: "sendToBack_16",
      value: !0,
      triggrHeandler: () => {
        e.commandService.run(l.ShapeSendToBack, { value: { value: "down" } });
      }
    })
  };
}
function na(e) {
  const t = e.action, a = e.store.getters["command/textPropertyData"];
  return t({
    id: "font",
    label: e.t("toolbar.start.font") + "...",
    command: l.FontSetting,
    iconName: "font_16",
    triggrHeandler: () => {
      var o;
      let n = new Event("FontSetting");
      n.defaultValue = Vn(a), (o = e.eventTarget) == null || o.dispatchEvent(n);
    }
  });
}
function oa(e) {
  const t = e.action, a = e.store.getters["command/paragraphData"];
  return t({
    id: "paragraph",
    label: e.t("toolbar.start.paragraph") + "...",
    command: l.ParagraphSetting,
    iconName: "paragraph_16",
    triggrHeandler: () => {
      var o;
      let n = new Event("ParagraphSetting");
      n.defaultValue = Cn(a), (o = e.eventTarget) == null || o.dispatchEvent(n);
    }
  });
}
function St(e) {
  const t = e.action;
  return t({
    id: "link-1",
    label: e.t("toolbar.insert.link.name") + "...",
    command: l.InsertLink,
    iconName: "hyperlink_16",
    triggrHeandler: () => {
      var n;
      let a = new Event("LinkSetting");
      (n = e.eventTarget) == null || n.dispatchEvent(a);
    }
  });
}
function at(e) {
  const t = e.action;
  return t({
    id: "object-1",
    label: e.t("toolbar.shapeToolbar.setFormatObject") + "...",
    command: l.RightShapeSetSize,
    iconName: "formatObject_16",
    triggrHeandler: () => {
      e.store.commit("panel/openPanel", rt.SetShapeAndTextPanel);
    }
  });
}
function Ja(e, t = !1) {
  const a = e.action;
  return {
    ...a({
      id: "editShape",
      label: e.t("toolbar.shapeToolbar.editShape.changeShape"),
      command: l.ShapeEditShape,
      iconName: "chagngeShapes_16"
    }),
    kind: "submenu",
    menu: {
      width: 370,
      groups: [
        {
          id: "editShape-1",
          items: [
            {
              kind: "control",
              id: "from-editor-change",
              closeOnTrigger: "popup",
              control: {
                component: Ye(xn),
                props: {
                  title: e.t("toolbar.shapeToolbar.editShape.changeShape"),
                  cmd: l.ShapeEditShape,
                  noLine: t
                }
              }
            }
          ]
        }
      ]
    }
  };
}
function An(e) {
  const t = e.action;
  return t({
    id: "insert-comment",
    label: e.t("toolbar.insert.comment.title"),
    command: l.InsertComment,
    iconName: "insertComment_16",
    triggrHeandler: () => {
      e.store.commit("panel/openPanel", rt.CommentPanel), e.store.commit("panel/setShowHideComment", !0);
    }
  });
}
const Bn = {
  common: {
    httpsOnly: "Please use this feature in an HTTPS environment",
    clipboardShortcutTip: "Browser security restrictions blocked this button action. Please use the {shortcut} keyboard shortcut.",
    allApply: "Apply to All",
    apply: "Apply",
    tooltipBegin: "Input from",
    tooltipTo: "to",
    tooltipEnd: "value"
  },
  editorPopup: {
    miniToolbar: "Selection mini toolbar",
    contextMenu: "Selection context menu"
  },
  unit: {
    pt: "pt",
    cm: "cm"
  },
  toolbar: {
    file: {
      title: "File",
      export: "Export",
      exportDocument: "Save As",
      exportPDF: "Save As PDF",
      open: "Open"
    },
    start: {
      title: "Home",
      font: "Font",
      paragraph: "Paragraph",
      undo: "Undo",
      redo: "Redo",
      exitTextEdit: "Exit Text Edit",
      paste: {
        title: "Paste",
        option: "Paste Option",
        theme: "Use Destination Theme",
        format: "Keep Source Formatting",
        text: "Keep Text Only",
        special: "Paste Special..."
      },
      cut: "Cut",
      copy: {
        title: "Copy",
        copy: "Copy",
        duplicate: "Duplicate"
      },
      formatPainter: "Format Painter",
      new: "New",
      layout: "Layout",
      reset: "Reset",
      newSlide: "New Slide",
      copySlide: "Copy Slide",
      deleteSlide: "Delete Slide",
      hideSlide: "Hide Slide",
      newBlankSlide: "New Blank Slide",
      fromLayout: "From Layout",
      resetSlide: "Reset Slide",
      section: {
        title: "Section",
        add: "Add Section",
        rename: "Rename Section",
        remove: "Remove Section",
        removeAll: "Remove All Sections",
        collapse: "Collapse Section",
        expand: "Expand Section"
      },
      textShadow: "Text Shadow",
      characterSpacing: {
        title: "Character Spacing",
        veryTight: "Very Tight",
        tight: "Tight",
        medium: "Medium",
        loose: "Loose",
        veryLoose: "Very Loose",
        other: "Other Spacing"
      },
      changeCase: {
        title: "Change Case",
        sentence: "Sentence case",
        lower: "lowercase",
        upper: "UPPERCASE",
        capitalize: "Capitalize Each Word",
        toggle: "tOGGLE cASE"
      },
      increaseFontSize: "Increase Font Size",
      decreaseFontSize: "Decrease Font Size",
      clearAllFormatting: "Clear All Formatting",
      textHeightLightColor: "Text Highlight Color",
      bullet: {
        title: "Bullets",
        none: "None",
        round: "Large Filled Round Bullets",
        square: "Large Filled Square Bullets",
        diamond: "Filled Diamond Bullets",
        hollowSquare: "Bold Hollow Square Bullets",
        checkmark: "Checkmark Bullets",
        arrow: "Arrow Bullets",
        filledRound: "Filled Round Bullets",
        option: "Bullet And Numbering"
      },
      numbering: {
        title: "Numbering",
        none: "None",
        number: "1.2.3.",
        circled: "Circled Numbers",
        roman: "Ⅰ.Ⅱ.Ⅲ.",
        upper: "A.B.C.",
        lowerBracket: "a) b) c).",
        lower: "a.b.c.",
        ideographic: "Ideographic Numbering,wide period",
        option: "option"
      },
      increaseListLevel: "Increase List Level",
      decreaseListLevel: "Decrease List Level",
      lineSpacing: {
        title: "Line Spacing",
        one: "1.0",
        oneHalf: "1.5",
        two: "2.0",
        twoHalf: "2.5",
        three: "3.0",
        option: "Line Spacing Option"
      },
      addOrRemoveColumns: {
        title: "Add or Remove Columns",
        one: "One Column",
        two: "Two Columns",
        three: "Three Columns",
        more: "More Columns"
      },
      textDirection: {
        title: "Text Direction",
        horizontal: "Horizontal",
        vertical: "Vertical",
        rotate90: "Rotate all text 90°",
        rotate270: "Rotate all text 270°",
        stacked: "Stacked",
        option: "More Option"
      },
      alignText: {
        title: "Align Text",
        top: "Top",
        middle: "Middle",
        bottom: "Bottom",
        left: "Left",
        right: "Right",
        option: "More Option"
      },
      convertToSmartArtGraphic: "Convert to Smart Art Graphic",
      newFromLayout: "New from Layout",
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      strikeout: "Strikeout",
      fontClolor: "Font Clolor",
      highlightColor: "Highlight Color",
      textHighlightNone: "None",
      increaseLineSpacing: "Increase Line Spacing",
      reduceLineSpacing: "Decrease Line Spacing",
      verticalAlignTop: "Align Top",
      verticalAlignCenter: "Align Center",
      verticalAlignBottom: "Align Bottom",
      horizontalAlignLeft: "Align Left",
      horizontalAlignCenter: "Align Center",
      horizontalAlignRight: "Align Right",
      horizontalAlignJustify: "Align Justify",
      horizontalAlignDistribute: "Align Distribute",
      superscript: "Superscript",
      subscript: "Subscript"
    },
    insert: {
      title: "Insert",
      new: "New",
      table: {
        name: "Table",
        title: "Add a Table",
        optionName: "Insert Table",
        insert: "Insert Table",
        draw: "Draw Table",
        excel: "Excel Spreadsheet",
        row: "Row",
        column: "Column",
        moreRowColumn: "More Rows Columns"
      },
      picture: {
        name: "Pictures",
        title: "Insert Pictures",
        optionName: "Insert Pictures From",
        device: "This Device...",
        stock: "Stock Images...",
        online: "Online Pictures..."
      },
      shapes: {
        name: "Shapes",
        title: "Shapes",
        recently: "Recently Used Shapes",
        lines: "Lines",
        rectangles: "Rectangles",
        basic: "Basic Shapes",
        arrows: "Block Arrows",
        equation: "Equation",
        chart: "Flowchart",
        stars: "Stars and Banners",
        callouts: "Callouts",
        action: "Action Buttons"
      },
      textBox: {
        name: "Text Box",
        title: "Draw Horizontal Text Box",
        horizontal: "Draw Horizontal Text Box",
        vertical: "Vertical Text Box"
      },
      video: {
        name: "Video",
        title: "Insert Video",
        optionName: "Insert Video From",
        device: "Insert Video",
        link: "Link to Video"
      },
      audio: {
        name: "Audio",
        title: "Insert Audio",
        device: "Insert Audio",
        link: "Link to Audio",
        deviceBg: "Insert Background Music",
        linkBg: "Link Background Music"
      },
      // 公式
      equation: {
        name: "Equation",
        title: "Insert Equation",
        area: "Area Of Circle",
        binomial: "Binomial Theorem",
        expansion: "Expansion of a Sum",
        fourier: "Fourier Series",
        pythagorean: "Pythagorean Theorem",
        quadratic: "Quadratic Equation",
        taylor: "Taylor Expansion",
        trig1: "Trig Identity 1",
        trig2: "Trig Identity 2",
        insert: "Insert New Equation",
        lnk: "lnk Equation"
      },
      symbol: {
        name: "Symbol",
        title: "Insert Symbol",
        recent: "Recently Used Symbols",
        current: "Current Symbol",
        all: "All Symbols",
        other: "Other Symbols"
      },
      comment: {
        name: "Comment",
        title: "Insert Comment"
      },
      headerAndFooter: {
        name: "Header and Footer",
        title: "Header & Footer",
        slideNumber: "Slide Number",
        date: "Date And Time"
      },
      link: {
        name: "Link",
        title: "Add a hyperlink"
      },
      accessory: {
        name: "Accessory",
        title: "Insert Accessory",
        accessory: "Insert Accessory",
        object: "Insert Object"
      }
    },
    view: {
      title: "View",
      normal: "Normal",
      outlineView: "Outline View",
      slideSorter: "Slide Sorter",
      notesPage: "Notes Page",
      readingView: "Reading View",
      slideMaster: "Slide Master",
      handoutMaster: "Handout Master",
      notesMaster: "Notes Master",
      ruler: "Ruler",
      gridlines: "Gridlines",
      guides: "Guides",
      taskWindow: "Task Window",
      fit: "Fit to Window"
    },
    review: {
      title: "Review",
      insertComment: "New Comment",
      deleteComment: "Delete Comment",
      deleteCurrentComment: "Delete",
      deleteCurrentSlide: "Delete All Comments on Slide",
      deleteAllComments: "Delete All Comments in This Presentation",
      nextComment: "Next",
      previousComment: "Previous",
      showComment: "Show Markup",
      hideComment: "Hide Markup",
      commentPanel: "Comment Panel",
      showMarkup: "Show Markup",
      showAdvanceMarkup: "Show Advanced Markup",
      commentList: "Comments"
    },
    slideShow: {
      title: "Slide Show",
      playFromStart: "Play From Beginning",
      playFromCurrent: "Play From Current Slide",
      hideSlide: "Hide Slide",
      showSlide: "Unhide Slide"
    },
    slideMaster: {
      title: "Slide Master",
      insert: "Insert Slide Master",
      insertLayout: "Insert Layout",
      delete: "Delete",
      rename: "Rename",
      preserve: "Preserve",
      masterLayout: "Master Layout",
      placeHolder: {
        name: "Insert Placeholder",
        content: "Content",
        contentVertical: "Content (Vertical)",
        text: "Text",
        textVertical: "Text (Vertical)",
        pictureFill: "Picture (Fill)",
        pictureFit: "Picture (Fit)",
        chart: "Chart",
        table: "Table",
        smartArt: "SmartArt",
        video: "Media",
        cameo: "Cameo"
      },
      close: "Close Master View"
    },
    notesMaster: {
      title: "Notes Master",
      orientation: {
        name: "Notes Page Orientation",
        title: "Notes Page Orientation",
        portrait: "Portrait",
        landscape: "Landscape"
      },
      slideSize: {
        name: "Slide Size",
        title: "Slide Size",
        standard: "Standard (4:3)",
        widescreen: "Widescreen (16:9)",
        custom: "Custom Side Size..."
      },
      header: "Header",
      slideImage: "Slide Image",
      footer: "Footer",
      date: "Date",
      body: "Body",
      pageNumber: "Page Number",
      close: "Close Master View"
    },
    handoutMaster: {
      title: "Handout Master",
      orientation: {
        name: "Handout Orientation",
        title: "Handout Orientation",
        landscape: "Landscape",
        portrait: "Portrait"
      },
      slideSize: {
        name: "Slide Size",
        title: "Slide Size",
        standard: "Standard (4:3)",
        widescreen: "Widescreen (16:9)",
        custom: "Custom Side Size..."
      },
      slidePerPage: {
        name: "Slides Per Page",
        onePer: "1 Slide",
        twoPer: "2 Slides",
        threePer: "3 Slides",
        fourPer: "4 Slides",
        sixPer: "6 Slides",
        ninePer: "9 Slides",
        slideOutline: "Slide Outline"
      },
      header: "Header",
      footer: "Footer",
      date: "Date",
      pageNumber: "Page Number",
      close: "Close"
    },
    shapeToolbar: {
      title: "Shape Format",
      formatPainter: "Format Painter",
      selectAll: "Select All",
      arrange: "Arrange",
      setFormatObject: "Set Format Object",
      stroke: "Stroke",
      textBox: {
        name: "Text Box",
        horizontal: "Draw Horizontal Text Box",
        vertical: "Vertical Text Box"
      },
      shapes: {
        name: "Shapes",
        title: "Presets",
        recently: "Recently Used Shapes",
        lines: "Lines",
        rectangles: "Rectangles",
        basic: "Basic Shapes",
        arrows: "Arrows",
        equation: "Symbols",
        chart: "Chart",
        stars: "Stars",
        callouts: "Callouts",
        action: "Action Buttons"
      },
      editShape: {
        name: "Edit Shape",
        changeShape: "Change Shape",
        editVertex: "Edit Points"
      },
      mergeShapes: {
        name: "Merge Shapes",
        union: "Union",
        combine: "Combine",
        fragment: "Fragment",
        intersect: "Intersect",
        subtract: "Subtract"
      },
      fill: {
        name: "Shape Fill",
        noFill: "No Fill",
        theme: "Theme Colors",
        standard: "Standard Colors",
        more: "More Fill Colors..."
      },
      group: {
        name: "Group",
        group: "Group",
        ungroup: "Ungroup"
      },
      rotate: {
        name: "Rotate",
        rotateRight90: "Rotate Right 90°",
        rotateLeft90: "Rotate Left 90°",
        horizontal: "Flip Horizontal",
        vertical: "Flip Vertical"
      },
      align: {
        name: "Align",
        left: "Align Left",
        center: "Align Center",
        right: "Align Right",
        top: "Align Top",
        bottom: "Align Bottom",
        middle: "Align Middle",
        horizontal: "Distribute Horizontally",
        vertical: "Distribute Vertically",
        equalWidth: "Equal Width",
        equalHeight: "Equal Height",
        equalSize: "Equal Size",
        alignSlide: "Align to Slide",
        alignSelectedObject: "Align Selected Objects"
      },
      bringToFront: {
        name: "Bring Forward",
        bringForward: "Bring Forward",
        bringToFront: "Bring to Front"
      },
      sendBackward: {
        name: "Send Backward",
        sendBackward: "Send Backward",
        sendToBack: "Send to Back"
      },
      fontColor: {
        name: "Font Color",
        theme: "Theme",
        standard: "Standard",
        more: "More"
      }
    },
    tableTools: {
      title: "Table Tools",
      delete: "Delete",
      deleteColumn: "Delete Column",
      deleteRow: "Delete Row",
      insert: "Insert",
      insertRowByTop: "Insert Row By Top",
      insertRowByBottom: "Insert Row By Bottom",
      insertColumnByLeft: "Insert Column By Left",
      insertColumnByRight: "Insert Column By Right",
      cellMargin: "Cell Margin",
      normal: "Normal",
      noMargin: "No Margin",
      thinMargin: "Thin Margin",
      thickMargin: "Thick Margin",
      customMargin: "Custom Margin",
      mergeCells: "Merge Cells",
      splitCells: "Split Cells",
      equalRowHeight: "Equal Row Height",
      equalColumnWidth: "Equal Column Width",
      select: "Select",
      selectTable: "Select Table",
      selectColumn: "Select Column",
      selectRow: "Select Row"
    },
    tableStyle: {
      title: "Table Style",
      firstRowFill: "First Row Fill",
      interleavingRowFill: "Interleaving Row Fill",
      firstColumnFill: "First Column Fill",
      lastRowFill: "Last Row Fill",
      interleavingColumnFill: "Interleaving Column Fill",
      lastColumnFill: "Last Column Fill",
      border: "Border",
      noBorder: "No Border",
      allBorder: "All Border",
      outerBorder: "Outer Border",
      innerBorder: "Inner Border",
      topBorder: "Top Border",
      bottomBorder: "Bottom Border",
      leftBorder: "Left Border",
      rightBorder: "Right Border",
      innerHorizontalBorder: "Inner Horizontal Border",
      innerVerticalBorder: "Inner Vertical Border",
      declineBorder: "Decline Border",
      increaseBorder: "Increase Border",
      clearTableStyle: "Clear Table Style",
      applyTo: "Apply To:"
    }
  },
  statusBar: {
    fullscreen: "Full Screen",
    play: "Play",
    playFromStart: "Play From Beginning",
    playFromCurrent: "Play From Current Slide",
    autoZoom: "Auto Zoom",
    slides: "Slides",
    notes: "Notes",
    slideMaster: "Slide Master",
    handout: "Handout",
    notesMaster: "Notes Master"
  },
  dropDown: {
    slide: {
      new: "New Slide",
      delete: "Delete Slide"
    }
  },
  dialogs: {
    rename: "Rename",
    errorNameLength: "Name length cannot exceed 255 characters",
    pageSelector: {
      title: "Jump To",
      jumpTo: "Jump to the specified page",
      pageCountError: "Page number is incorrect, please re-enter it."
    },
    insertTable: {
      title: "Insert Table",
      row: "Row",
      column: "Column",
      rowErrorMessage: "The number must be between 1 and 75",
      columnErrorMessage: "The number must be between 1 and 75"
    },
    section: {
      add: "Add Section",
      title: "Rename Section",
      name: "Section Name",
      defaultName: "Untitled Section",
      deleteSection: "Delete Section and Slides",
      deleteInfo: "Are you sure you want to delete the selected slides and the section? This action cannot be undone.",
      confirmName: "Yes",
      cancelName: "Cancel"
    },
    paragraph: {
      name: "Paragraph",
      indent: {
        name: "Indent and Spacing",
        common: {
          name: "General",
          align: "Alignment:",
          left: "Left",
          center: "Centered",
          right: "Right",
          justify: "Justify",
          distribute: "Distributed"
        },
        indent: {
          name: "Indentation",
          before: "Before Text:",
          uint: "cm",
          special: "Special:",
          none: "(None)",
          firstLine: "First Line",
          hang: "Hanging",
          metric: "By:"
        },
        spacing: {
          name: "Spacing",
          uint: "pt",
          paragraphBefore: "Before:",
          paragraphAfter: "After:",
          lineSpacing: "Line Spacing:",
          single: "Single",
          oneHalf: "1.5 lines",
          double: "Double",
          fixed: "Exactly",
          multiple: "Multiple",
          metric: "At:"
        }
      },
      chineseFormat: {
        name: "Asian Typography",
        common: {
          name: "General",
          firstAndLastCharacters: "Use Asian rules for controlling first and last characters",
          latinLineFeed: "Allow Latin text to wrap in the middle of a word",
          excessivePunctuationMarks: "Allow hanging punctuation",
          align: "Text alignment",
          top: "Top",
          middle: "Center",
          base: "Baseline",
          bottom: "Bottom",
          auto: "Auto"
        }
      }
    },
    font: {
      name: "Font",
      font: {
        name: "Font",
        latinFontName: "Latin text font:",
        fontStyle: {
          name: "Font style:",
          regular: "Regular",
          italic: "Italic",
          bold: "Bold",
          boldItalic: "Bold Italic"
        },
        size: "Size:",
        asianFontName: "Asian text font:",
        alltext: {
          title: "All text",
          fontColor: "Font color:",
          underline: "Underline style:",
          underlineColor: "Underline color:",
          underlineType: {
            none: "(none)",
            single: "Single line",
            double: "Double line",
            heavy: "Heavy line",
            dotted: "Dotted line",
            dottedHeavy: "Dotted heavy line ",
            dash: "Dash line",
            dashHeavy: "Dash heavy line ",
            dashLong: "Dash long line",
            dashLongHeavy: "Dash long heavy line",
            dotDash: "Dot dash line",
            dotDashHeavy: "Dot dash heavy line ",
            dotdotDash: "Dot dot dash line",
            dotdotDashHeavy: "Dot dot dash heavy line ",
            wavy: "Wavy line",
            wavyHeavy: "Wavy heavy line ",
            wavyDouble: "Wavy double line"
          }
        },
        effect: {
          title: "Effect",
          strikethrough: "Strikethrough",
          doubleStrike: "Double Strikethrough",
          superscript: "Superscript",
          subscript: "Subscript",
          offset: "Offset:",
          smallCaps: "Small Caps",
          allCaps: "All Caps",
          equalize: "Equalize Character Height"
        }
      },
      character: {
        name: "Character Spacing",
        spacing: {
          name: "Spacing:",
          normal: "Normal",
          expanded: "Expanded",
          condensed: "Condensed"
        },
        by: {
          name: "By:",
          unit: "points"
        },
        kerning: {
          name: "Kerning for fonts:",
          unit: "Points and above"
        }
      }
    },
    layoutRename: {
      title: "Rename Layout",
      name: "Layout Name",
      defalutName: "Title Slide",
      warningText: "The name '$' is already in use, Please modify the name by changing at least 1 of the first 20 characters of '$'."
    },
    layoutPlaceHolder: {
      title: "Master Layout",
      notesTilte: "Notes Layout",
      name: "Placeholders",
      placeHolderTitle: "Title",
      placeHolderText: "Text",
      placeHolderDate: "Date",
      placeHolderSlideNumber: "Slide number",
      placeHolderFooter: "Footer",
      slideImage: "Slide image",
      content: "Body",
      resetMaster: "Reapply master"
    },
    insertLink: {
      title: "Link Settings",
      linkType: "Link Type",
      deleteLink: "Delete Link",
      internal: {
        name: "Internal Link",
        nextSlide: "Next Slide",
        previousSlide: "Previous Slide",
        firstSlide: "First Slide",
        lastSlide: "Last Slide",
        toSlide: "Slide",
        show: "Show",
        screenHintInfo: "Screen Hint Info"
      },
      external: {
        name: "External Link",
        url: "URL",
        show: "Show",
        screenHintInfo: "Screen Hint Info",
        urlRequired: "Please enter the link address"
      }
    },
    headerFooter: {
      name: "Header Footer Settings",
      preview: "Preview",
      cn: "Chinese(China)",
      en: "English(USA)",
      slide: {
        name: "Slide",
        title: "Slide Content",
        date: "Date and Time",
        datePlaceholder: "Please enter date format",
        autoUpdate: "Auto Update",
        language: "Language",
        fixed: "Fixed",
        slideNumber: "Slide Number",
        footer: "Footer",
        footerPlaceholder: "Please enter footer content",
        blank: "Title and slides not displayed"
      },
      notesHandout: {
        name: "Notes and Handout",
        title: "Page Content",
        date: "Date and Time",
        datePlaceholder: "Please enter date format",
        autoUpdate: "Auto Update",
        language: "Language",
        fixed: "Fixed",
        header: "Header",
        headerPlaceholder: "Please enter header content",
        pagination: "Pagination",
        footer: "Footer",
        footerPlaceholder: "Please enter footer content"
      },
      warningText: 'You cannot use a date format that is inconsistent with the slide master language. The current master uses the Chinese (China) date format. To change the master, use "Apply to All" instead of "Apply".'
    },
    pageSetting: {
      name: "Page Settings",
      pageSize: "Page Size",
      pageDirection: "Page Direction",
      width: "Width",
      height: "Height",
      cm: "Centimeters",
      numberBegin: "Slide Number Begin",
      paperSize: "Paper Size",
      directionSlide: "Slide",
      directionNotesHandout: "Notes and Handout",
      horizontal: "Horizontal",
      vertical: "Vertical",
      slideSizeOption: {
        screen4x3: "Screen (4:3)",
        screen16x9: "Screen (16:9)",
        screen16x10: "Screen (16:10)",
        letter: "Letter Paper (8.5×11 in)",
        ledger: "Legal Paper (11×17 in)",
        A3: "A3 Paper (297×420 mm)",
        A4: "A4 Paper (210×297 mm)",
        B4ISO: "B4 (ISO) Paper (250×353 mm)",
        B5ISO: "B5 (ISO) Paper (176×250 mm)",
        "35mm": "35mm Slide",
        overhead: "Overhead Slide",
        banner: "Banner",
        custom: "Custom",
        screen16x9_1: "Wide Screen"
      }
    },
    preserveMaster: {
      name: "Cancel Master Protection",
      content: "The selected master slides are not used by any slides. Do you want to delete them?"
    },
    search: {
      name: "Find",
      findPlaceHolder: "Enter search text",
      next: "Next",
      prev: "Previous"
    }
  },
  rightPanel: {
    title: "Object Properties",
    shape: {
      title: "Shape Options",
      sizeProperty: "Size Property",
      size: {
        name: "Size",
        height: "Height",
        width: "Width",
        rotate: "Rotation",
        scaleHeight: "Scale Height",
        scaleWidth: "Scale Width",
        lockAspectRatio: "Lock aspect ratio",
        relativeImageOriginSize: "Relative to original picture size",
        slideOptimalProportion: "Best scale for slide show",
        dpi: "Resolution",
        reset: "Reset"
      },
      position: {
        name: "Position",
        horizontal: "Horizontal position",
        relativeTo: "Relative to",
        vertical: "Vertical position",
        leftTop: "Top Left Corner",
        center: "Center"
      },
      textBox: {
        name: "Text Box",
        verticalAlign: "Vertical alignment",
        top: "Top",
        middle: "Middle",
        bottom: "Bottom",
        topCenter: "Top Centered",
        middleCenter: "Middle Centered",
        bottomCenter: "Bottom Centered",
        textDirection: "Text direction",
        horizontal: "Horizontal",
        vertical: "Vertical",
        verticalRToL: "Vertical Right to Left",
        verticalLToR: "Vertical Left to Right",
        rotate90: "Rotate all text 90°",
        rotate270: "Rotate all text 270°",
        stacked: "Stacked",
        textMargin: "Text Margin",
        noMargin: "None",
        narrowMargin: "Narrow",
        normalMargin: "Normal",
        wideMargin: "Wide",
        increaseMargin: "Increase",
        customMargin: "Custom",
        leftMargin: "Left margin",
        topMargin: "Top margin",
        rightMargin: "Right margin",
        bottomMargin: "Bottom margin",
        textAutoFit: "Text Auto Fit",
        noAutoFit: "Do not Autofit",
        overflowTextIndent: "Shrink text on overflow",
        shapeForTextSize: "Resize shape to fit text",
        shapeAutoWrap: "Wrap text in shape",
        column: "Column",
        left: "Left",
        center: "Center",
        right: "Right",
        middleRight: "Right Middle",
        middleMiddle: "Center Middle",
        middleLeft: "Left Middle"
      }
    },
    text: {
      title: "Text Options",
      textBox: {
        name: "Text Box",
        textBox: {
          name: "Text Box",
          verticalAlign: "Vertical Alignment",
          top: "Top Alignment",
          middle: "Middle Alignment",
          bottom: "Bottom Alignment",
          topCenter: "Top Center Alignment",
          middleCenter: "Middle Center Alignment",
          bottomCenter: "Bottom Center Alignment",
          textDirection: "Text Direction",
          horizontal: "Horizontal",
          verticalRToL: "Vertical Right to Left",
          verticalLToR: "Vertical Left to Right",
          rotate90: "90°",
          rotate270: "270°",
          stacked: "Stacked",
          textMargin: "Text Margin",
          noMargin: "No Margin",
          narrowMargin: "Narrow Margin",
          normalMargin: "Normal Margin",
          wideMargin: "Wide Margin",
          increaseMargin: "Increase Margin",
          customMargin: "Custom Margin",
          leftMargin: "Left Margin",
          topMargin: "Top Margin",
          rightMargin: "Right Margin",
          bottomMargin: "Bottom Margin",
          textAutoFit: "Text Auto Fit",
          noAutoFit: "No Auto Fit",
          overflowTextIndent: "Overflow Text Indent",
          shapeForTextSize: "Text Size",
          shapeAutoWrap: "Shape Auto Wrap",
          column: "Column"
        }
      }
    },
    comment: {
      allComments: "All",
      resolvedComments: "Resolved",
      unresolvedComments: "Unresolved",
      filterTitle: "Reviewer",
      filterAll: "All",
      filterTime: "Review Time",
      commentPlaceholder: "Enter comment content, press Enter to send, Shift+Enter to line break",
      replyPlaceholder: "Reply, press Enter to send, Shift+Enter to line break",
      title: "Comments",
      empty: "There are no comments on the current worksheet",
      emptyTitle: "No comments yet",
      emptyDesc: "Add your first comment",
      insert: "Insert comment",
      processingOther: "Another comment is in progress",
      continueProcessing: "Continue",
      anonymous: "Unknown user",
      loadFailed: "Failed to load comments",
      reply: "Reply, press Enter to send, Shift+Enter for a new line",
      replyCount: "{count} more replies",
      placeholder: "Enter a comment",
      cancel: "Cancel",
      send: "Send",
      save: "Save",
      more: "More actions",
      close: "Close thread",
      reopen: "Reopen thread",
      delete: "Delete thread",
      resolve: "Resolve",
      resolved: "Resolved",
      unresolved: "Unresolved",
      all: "All",
      filter: "Filter",
      sort: "Sort",
      sortByTime: "Sort by time",
      sortByPosition: "Sort by position",
      reviewer: "Reviewer",
      reviewTime: "Review time",
      reset: "Reset",
      confirm: "Confirm",
      selectPlaceholder: "Select",
      noMatch: "No comments match the filters",
      noMatchDesc: "Try switching tabs or adjusting the filters"
    }
  },
  contextMenu: {
    delete: "Delete",
    editText: "Edit Text",
    nextPage: "Next Page",
    firstPage: "First Page",
    prevPage: "Previous Page",
    lastPage: "Last Page",
    screen: "Screen",
    blackScreen: "Black Screen",
    whiteScreen: "White Screen",
    endSlideShow: "End Slide Show",
    createSlideMaster: "Create Slide Master",
    insertSlideLayout: "Insert Slide Layout",
    deleteSlideMaster: "Delete Slide Master",
    renameSlideMaster: "Rename Slide Master",
    preserveSlideMaster: "Preserve Slide Master",
    masterLayout: "Master Layout",
    deleteSlideLayout: "Delete Slide Layout",
    renameSlideLayout: "Rename Slide Layout",
    renameSection: "Rename Section",
    deleteSection: "Delete Section",
    deleteSectionAndSlide: "Delete Section and Slide",
    deleteAllSections: "Delete All Sections",
    moveUpSection: "Move Up Section",
    moveDownSection: "Move Down Section",
    collapseSection: "Collapse All",
    expandSection: "Expand All",
    notesLayout: "Notes Layout",
    lock: "Lock Drawing Mode"
  }
}, Nn = Ea(r1, Bn), qa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nn
}, Symbol.toStringTag, { value: "Module" })), Rn = {
  common: {
    httpsOnly: "请在https环境下使用该功能",
    clipboardShortcutTip: "受浏览器安全限制，无法通过按钮完成该操作，请使用快捷键 {shortcut}。",
    allApply: "全部应用",
    apply: "应用",
    tooltipBegin: "输入从",
    tooltipTo: "到",
    tooltipEnd: "的值"
  },
  editorPopup: {
    miniToolbar: "所选内容快捷工具栏",
    contextMenu: "所选内容上下文菜单"
  },
  unit: {
    pt: "磅",
    cm: "厘米"
  },
  toolbar: {
    file: {
      title: "文件",
      export: "导出",
      exportDocument: "另存为",
      exportPDF: "另存为PDF",
      open: "打开"
    },
    start: {
      title: "开始",
      font: "字体",
      paragraph: "段落",
      undo: "撤销",
      redo: "重做",
      exitTextEdit: "退出文本编辑",
      paste: {
        title: "粘贴",
        option: "粘贴选项",
        theme: "使用目标主题",
        format: "保持源格式",
        text: "只保持文本",
        special: "选择性粘贴..."
      },
      cut: "剪切",
      copy: {
        title: "复制",
        copy: "复制",
        duplicate: "复制为图片"
      },
      formatPainter: "格式刷",
      new: "新建",
      layout: "版式",
      reset: "重置",
      newSlide: "新建幻灯片",
      copySlide: "复制幻灯片",
      deleteSlide: "删除幻灯片",
      hideSlide: "隐藏幻灯片",
      newBlankSlide: "新建空白页",
      fromLayout: "从版式新建",
      resetSlide: "重设幻灯片",
      section: {
        title: "节",
        add: "新增节",
        rename: "重命名节",
        remove: "删除节",
        removeAll: "删除所有节",
        collapse: "全部折叠",
        expand: "全部展开"
      },
      textShadow: "文本阴影",
      characterSpacing: {
        title: "字符间距",
        veryTight: "很紧",
        tight: "紧密",
        medium: "常规",
        loose: "稀疏",
        veryLoose: "很松",
        other: "其他间距"
      },
      changeCase: {
        title: "更改大小写",
        sentence: "句首字母大写",
        lower: "小写母",
        upper: "大写母",
        capitalize: "每个单词首字母大写",
        toggle: "切换大小写"
      },
      increaseFontSize: "增大字号",
      decreaseFontSize: "减小字号",
      clearAllFormatting: "清除所有格式",
      textHeightLightColor: "文本突出显示颜色",
      bullet: {
        title: "项目符号",
        none: "无",
        round: "带填充效果大圆形项目符号",
        square: "带填充效果大方形项目符号",
        diamond: "带填充效果钻石形项目符号",
        hollowSquare: "加粗空心方形项目符号",
        checkmark: "选中标记项目符号",
        arrow: "箭头项目符号",
        filledRound: "带填充效果圆形项目符号",
        option: "其它项目符号"
      },
      numbering: {
        title: "编号",
        none: "无",
        number: "1.2.3.",
        circled: "带圆圈编号",
        roman: "Ⅰ.Ⅱ.Ⅲ.",
        upper: "A.B.C.",
        lowerBracket: "a) b) c).",
        lower: "a.b.c.",
        ideographic: "象形符号，宽句号",
        option: "其它编号"
      },
      increaseListLevel: "提升列表级别",
      decreaseListLevel: "降低列表级别",
      lineSpacing: {
        title: "行距",
        one: "1.0",
        oneHalf: "1.5",
        two: "2.0",
        twoHalf: "2.5",
        three: "3.0",
        option: "行距选项"
      },
      addOrRemoveColumns: {
        title: "添加或删除栏",
        one: "一栏",
        two: "两栏",
        three: "三栏",
        more: "更多栏..."
      },
      textDirection: {
        title: "文本方向",
        horizontal: "横排",
        vertical: "竖排",
        rotate90: "所有文字旋转90°",
        rotate270: "所有文字旋转270°",
        stacked: "堆积",
        option: "其他选项..."
      },
      alignText: {
        title: "文本对齐",
        top: "顶端对齐",
        middle: "中部对齐",
        bottom: "底端对齐",
        left: "左对齐",
        right: "右对齐",
        option: "其他选项..."
      },
      convertToSmartArtGraphic: "转换为SmartArt",
      newFromLayout: "从版式新建",
      bold: "粗体",
      italic: "斜体",
      underline: "下划线",
      strikeout: "删除线",
      fontClolor: "字体颜色",
      highlightColor: "突出显示",
      textHighlightNone: "无",
      increaseLineSpacing: "增大段落行距",
      reduceLineSpacing: "减小段落行距",
      verticalAlignTop: "顶端对齐",
      verticalAlignCenter: "垂直居中",
      verticalAlignBottom: "底部对齐",
      horizontalAlignLeft: "左对齐",
      horizontalAlignCenter: "居中对齐",
      horizontalAlignRight: "右对齐",
      horizontalAlignJustify: "两端对齐",
      horizontalAlignDistribute: "分散对齐",
      superscript: "上标",
      subscript: "下标"
    },
    insert: {
      title: "插入",
      new: "新建幻灯片",
      table: {
        name: "表格",
        title: "添加表格",
        optionName: "插入表格",
        insert: "插入表格",
        draw: "绘制表格",
        excel: "Excel 电子表格",
        row: "行",
        column: "列",
        moreRowColumn: "更多行列"
      },
      picture: {
        name: "图片",
        title: "插入图片",
        optionName: "插入图片来自",
        device: "此设备...",
        stock: "图像集...",
        online: "联机图片..."
      },
      shapes: {
        name: "形状",
        title: "预设样式",
        recently: "最近使用的形状",
        lines: "线条",
        rectangles: "矩形",
        basic: "基本形状",
        arrows: "箭头汇总",
        equation: "公式形状",
        chart: "流程图",
        stars: "星和旗帜",
        callouts: "标注",
        action: "动作按钮"
      },
      textBox: {
        name: "文本框",
        title: "绘制横排文本框",
        optionName: "从...插入视频",
        horizontal: "横向文本框",
        vertical: "竖向文本框"
      },
      video: {
        name: "视频",
        title: "插入视频",
        device: "嵌入视频",
        link: "链接到视频"
      },
      audio: {
        name: "音频",
        title: "插入音频",
        device: "嵌入音频",
        link: "链接到音频",
        deviceBg: "嵌入背景音乐",
        linkBg: "链接背景音乐"
      },
      // 公式
      equation: {
        name: "公式",
        title: "插入公式",
        area: "圆的面积",
        binomial: "二项式定理",
        expansion: "和的展开式",
        fourier: "傅里叶级数",
        pythagorean: "勾股定理",
        quadratic: "二次公式",
        taylor: "泰勒展开式",
        trig1: "三角恒等式1",
        trig2: "三角恒等式2",
        insert: "插入新公式",
        lnk: "墨迹公式"
      },
      symbol: {
        name: "符号",
        title: "插入符号",
        recent: "近期使用的符号",
        current: "当前符号",
        all: "符号大全",
        other: "其他符号"
      },
      comment: {
        name: "批注",
        title: "插入批注"
      },
      headerAndFooter: {
        name: "页眉页脚",
        title: "页眉页脚",
        slideNumber: "幻灯片编号",
        date: "日期和时间"
      },
      link: {
        name: "超链接",
        title: "添加超链接"
      },
      accessory: {
        name: "附件",
        title: "插入附件",
        accessory: "插入附件",
        object: "插入对象"
      }
    },
    view: {
      title: "视图",
      normal: "普通",
      outlineView: "视图大纲",
      slideSorter: "幻灯片浏览",
      notesPage: "备注页",
      readingView: "阅读视图",
      slideMaster: "幻灯片母版",
      handoutMaster: "讲义母版",
      notesMaster: "备注母版",
      ruler: "标尺",
      gridlines: "网格线",
      guides: "参考线",
      taskWindow: "任务窗口",
      fit: "适应窗口大小"
    },
    review: {
      title: "审阅",
      insertComment: "插入批注",
      deleteComment: "删除批注",
      deleteCurrentComment: "删除批注",
      deleteCurrentSlide: "删除当前幻灯片中所有标记",
      deleteAllComments: "删除演示文稿中所有标记",
      nextComment: "下一条",
      previousComment: "上一条",
      showComment: "显示批注标记",
      hideComment: "隐藏批注标记",
      commentPanel: "批注窗格",
      showMarkup: "显示标记",
      showAdvanceMarkup: "显示高级标记",
      commentList: "批注列表"
    },
    slideShow: {
      title: "放映",
      playFromStart: "从头开始",
      playFromCurrent: "当页开始",
      hideSlide: "隐藏幻灯片",
      showSlide: "显示幻灯片"
    },
    slideMaster: {
      title: "幻灯片母版",
      insert: "插入母版",
      insertLayout: "插入版式",
      delete: "删除",
      rename: "重命名",
      preserve: "保留母版",
      masterLayout: "母版版式",
      placeHolder: {
        name: "插入占位符",
        content: "内容",
        contentVertical: "内容 (竖排)",
        text: "文本",
        textVertical: "文本 (竖排)",
        pictureFill: "图片",
        pictureFit: "联机图像",
        chart: "图表",
        table: "表格",
        smartArt: "SmartArt图形",
        video: "媒体",
        cameo: "浮雕"
      },
      close: "关闭"
    },
    notesMaster: {
      title: "备注母版",
      orientation: {
        name: "备注页方向",
        title: "备注页方向",
        portrait: "纵向",
        landscape: "横向"
      },
      slideSize: {
        name: "幻灯片大小",
        title: "幻灯片大小",
        standard: "标准 (4:3)",
        widescreen: "宽屏 (16:9)",
        custom: "自定义..."
      },
      header: "页眉",
      slideImage: "幻灯片图像",
      footer: "页脚",
      date: "日期",
      body: "正文",
      pageNumber: "页码",
      close: "关闭"
    },
    handoutMaster: {
      title: "讲义母版",
      orientation: {
        name: "讲义方向",
        title: "讲义方向",
        landscape: "横向",
        portrait: "纵向"
      },
      slideSize: {
        name: "幻灯片大小",
        title: "幻灯片大小",
        standard: "标准 (4:3)",
        widescreen: "宽屏 (16:9)",
        custom: "自定义大小..."
      },
      slidePerPage: {
        name: "每页张数",
        onePer: "1张幻灯片",
        twoPer: "2张幻灯片",
        threePer: "3张幻灯片",
        fourPer: "4张幻灯片",
        sixPer: "6张幻灯片",
        ninePer: "9张幻灯片",
        slideOutline: "幻灯片大纲"
      },
      header: "页眉",
      footer: "页脚",
      date: "日期",
      pageNumber: "页码",
      close: "关闭"
    },
    shapeToolbar: {
      title: "绘图工具",
      formatPainter: "格式刷",
      selectAll: "全选",
      arrange: "排列",
      setFormatObject: "设置对象格式",
      stroke: "轮廓",
      textBox: {
        name: "文本框",
        horizontal: "绘制横排文本框",
        vertical: "竖排文本框"
      },
      shapes: {
        name: "形状",
        title: "预设",
        recently: "最近使用的形状",
        lines: "线条",
        rectangles: "矩形",
        basic: "基本形状",
        arrows: "箭头汇总",
        equation: "公式形状",
        chart: "流程图",
        stars: "星和旗帜",
        callouts: "标注",
        action: "动作按钮"
      },
      editShape: {
        name: "编辑形状",
        changeShape: "更改形状",
        editVertex: "编辑顶点"
      },
      mergeShapes: {
        name: "合并形状",
        union: "结合",
        combine: "组合",
        fragment: "拆分",
        intersect: "相交",
        subtract: "剪除"
      },
      fill: {
        name: "填充",
        noFill: "无填充颜色",
        theme: "主题颜色",
        standard: "标准颜色",
        more: "更多颜色"
      },
      group: {
        name: "组合",
        group: "组合",
        ungroup: "取消组合"
      },
      rotate: {
        name: "旋转",
        rotateRight90: "向右旋转90°",
        rotateLeft90: "向左旋转90°",
        horizontal: "水平翻转",
        vertical: "垂直翻转"
      },
      align: {
        name: "对齐",
        left: "左对齐",
        center: "水平居中",
        right: "右对齐",
        top: "顶端对齐",
        bottom: "底端对齐",
        middle: "垂直居中",
        horizontal: "横向分布",
        vertical: "纵向分布",
        equalWidth: "等宽",
        equalHeight: "等高",
        equalSize: "等尺寸",
        alignSlide: "对齐幻灯片",
        alignSelectedObject: "对齐所选对象"
      },
      bringToFront: {
        name: "上移",
        bringForward: "上移一层",
        bringToFront: "置于顶部"
      },
      sendBackward: {
        name: "下移",
        sendBackward: "下移一层",
        sendToBack: "置于底部"
      },
      fontColor: {
        name: "文本填充",
        theme: "主题颜色",
        standard: "标准颜色",
        more: "更多颜色"
      }
    },
    tableTools: {
      title: "表格工具",
      delete: "删除",
      deleteColumn: "删除列",
      deleteRow: "删除行",
      insert: "插入",
      insertRowByTop: "在上方插入行",
      insertRowByBottom: "在下方插入行",
      insertColumnByLeft: "在左侧插入列",
      insertColumnByRight: "在右侧插入列",
      cellMargin: "单元格边距",
      normal: "正常",
      noMargin: "无边距",
      thinMargin: "窄边距",
      thickMargin: "宽边距",
      customMargin: "自定义边距",
      mergeCells: "合并单元格",
      splitCells: "拆分单元格",
      equalRowHeight: "均分行高",
      equalColumnWidth: "均分列宽",
      select: "选择",
      selectTable: "选择表格",
      selectColumn: "选择列",
      selectRow: "选择行"
    },
    tableStyle: {
      title: "表格样式",
      firstRowFill: "首行填充",
      interleavingRowFill: "隔行填充",
      firstColumnFill: "首列填充",
      lastRowFill: "末行填充",
      interleavingColumnFill: "隔列填充",
      lastColumnFill: "末列填充",
      strokeColor: "笔触颜色",
      border: "边框",
      noBorder: "无边框",
      allBorder: "所有边框",
      outerBorder: "外侧边框",
      innerBorder: "内部边框",
      topBorder: "上边框",
      bottomBorder: "下边框",
      leftBorder: "左边框",
      rightBorder: "右边框",
      innerHorizontalBorder: "内部横框线",
      innerVerticalBorder: "内部竖框线",
      declineBorder: "斜下框线",
      increaseBorder: "斜上框线",
      clearTableStyle: "清除表格样式",
      applyTo: "应用至:"
    }
  },
  statusBar: {
    fullscreen: "全屏",
    play: "播放",
    playFromStart: "从首页开始",
    playFromCurrent: "从当前页开始",
    autoZoom: "最佳显示比例",
    slides: "幻灯片",
    notes: "备注",
    slideMaster: "幻灯片母版",
    handout: "讲义母版",
    notesMaster: "备注母版"
  },
  dropDown: {
    slide: {
      new: "新建幻灯片",
      delete: "删除幻灯片"
    }
  },
  dialogs: {
    rename: "重命名",
    errorNameLength: "名称长度不能超过255个字符",
    pageSelector: {
      title: "跳转",
      jumpTo: "跳转到指定页码",
      pageCountError: "当前页码有误，请重新输入"
    },
    insertTable: {
      title: "插入表格",
      row: "行",
      column: "列",
      rowErrorMessage: "数字必须介于1和75之间",
      columnErrorMessage: "数字必须介于1和75之间"
    },
    section: {
      add: "新增节",
      title: "重命名节",
      name: "节名",
      defaultName: "无标题节",
      deleteSection: "删除节和幻灯片",
      deleteInfo: "您在已折叠节中选择了幻灯片。这些幻灯片将被删除。是否继续?",
      confirmName: "是",
      cancelName: "取消"
    },
    paragraph: {
      name: "段落",
      indent: {
        name: "缩进和间距",
        common: {
          name: "常规",
          align: "对齐方式:",
          left: "左对齐",
          center: "居中",
          right: "右对齐",
          justify: "两端对齐",
          distribute: "分散对齐"
        },
        indent: {
          name: "缩进",
          before: "文本之前:",
          uint: "厘米",
          special: "特殊:",
          none: "(无)",
          firstLine: "首行",
          hang: "悬挂",
          metric: "度量值:"
        },
        spacing: {
          name: "间距",
          uint: "磅",
          paragraphBefore: "段前:",
          paragraphAfter: "段后:",
          lineSpacing: "行距:",
          single: "单倍行距",
          oneHalf: "1.5倍行距",
          double: "2倍行距",
          fixed: "固定行距",
          multiple: "多倍行距",
          metric: "设置值:"
        }
      },
      chineseFormat: {
        name: "中文版式",
        common: {
          name: "常规",
          firstAndLastCharacters: "按中文习惯控制首尾字符",
          latinLineFeed: "允许西文在单词中间换行",
          excessivePunctuationMarks: "允许标点溢出边界",
          align: "文本对齐方式",
          top: "顶端",
          middle: "居中",
          base: "基线",
          bottom: "底部",
          auto: "自动"
        }
      }
    },
    font: {
      name: "字体",
      font: {
        name: "字体",
        latinFontName: "西文字体:",
        fontStyle: {
          name: "字体样式:",
          regular: "常规",
          italic: "倾斜",
          bold: "加粗",
          boldItalic: "加粗 倾斜"
        },
        size: "大小:",
        asianFontName: "中文字体:",
        alltext: {
          title: "所有文本",
          fontColor: "字体颜色:",
          underline: "下划线线型:",
          underlineColor: "下划线颜色:",
          underlineType: {
            none: "(无)",
            single: "单线",
            double: "双线",
            heavy: "粗线",
            dotted: "点虚线",
            dottedHeavy: "粗点虚线",
            dash: "划线",
            dashHeavy: "粗划线",
            dashLong: "长划线",
            dashLongHeavy: "粗长划线",
            dotDash: "点划线",
            dotDashHeavy: "粗点划线",
            dotdotDash: "双点划线",
            dotdotDashHeavy: "粗双点划线",
            wavy: "波浪线",
            wavyHeavy: "粗波浪线",
            wavyDouble: "双波浪线"
          }
        },
        effect: {
          title: "效果",
          strikethrough: "删除线",
          doubleStrike: "双删除线",
          superscript: "上标",
          subscript: "下标",
          offset: "偏移量:",
          smallCaps: "小型大写字母",
          allCaps: "全部大写字母",
          equalize: "等高字符"
        }
      },
      character: {
        name: "字符间距",
        spacing: {
          name: "间距:",
          normal: "普通",
          expanded: "加宽",
          condensed: "紧缩"
        },
        by: {
          name: "度量值:",
          unit: "磅"
        },
        kerning: {
          name: "为字体调整字间距:",
          unit: "大于或等于(磅)"
        }
      }
    },
    layoutRename: {
      title: "重命名版式",
      name: "版式名称",
      defalutName: "标题幻灯片",
      warningText: '名称"$"已在使用，请至少修改"$"的名称前20个字母中的1个字母。'
    },
    layoutPlaceHolder: {
      title: "母版版式",
      notesTilte: "备注版式",
      name: "占位符",
      placeHolderTitle: "标题",
      placeHolderText: "文本",
      placeHolderDate: "日期",
      placeHolderSlideNumber: "幻灯片编号",
      placeHolderFooter: "页脚",
      slideImage: "幻灯片图像",
      content: "正文",
      resetMaster: "重新应用母版"
    },
    insertLink: {
      title: "超链接设置",
      linkType: "链接类型",
      deleteLink: "删除超链接",
      internal: {
        name: "内部链接",
        nextSlide: "下一张幻灯片",
        previousSlide: "上一张幻灯片",
        firstSlide: "第一张幻灯片",
        lastSlide: "最后一张幻灯片",
        toSlide: "幻灯片",
        show: "展示",
        screenHintInfo: "屏幕提示文字"
      },
      external: {
        name: "外部链接",
        url: "链接到",
        show: "展示",
        screenHintInfo: "屏幕提示文字",
        urlRequired: "请输入链接地址"
      }
    },
    headerFooter: {
      name: "页眉和页脚",
      preview: "预览",
      cn: "中文(中国)",
      en: "英文(美国)",
      slide: {
        name: "幻灯片",
        title: "幻灯片包含内容",
        date: "日期和时间",
        datePlaceholder: "请输入日期格式",
        autoUpdate: "自动更新",
        language: "语言（国家/地区）",
        fixed: "固定",
        slideNumber: "幻灯片编号",
        footer: "页脚",
        footerPlaceholder: "请输入页脚内容",
        blank: "标题幻灯片中不显示"
      },
      notesHandout: {
        name: "备注页",
        title: "页面包含内容",
        date: "日期和时间",
        datePlaceholder: "请输入日期格式",
        autoUpdate: "自动更新",
        language: "语言（国家/地区）",
        fixed: "固定",
        header: "页眉",
        headerPlaceholder: "请输入页眉内容",
        pagination: "页码",
        footer: "页脚",
        footerPlaceholder: "请输入页脚内容"
      },
      warningTextZH: "您不能使用与幻灯片母版语言不一致的日期格式。当前母版的日期是中文(中国)的格式。要改变母版，请用“全部应用”而不是“应用”。",
      warningTextEN: "您不能使用与幻灯片母版语言不一致的日期格式。当前母版的日期是英文(美国)的格式。要改变母版，请用“全部应用”而不是“应用”。"
    },
    pageSetting: {
      name: "页面设置",
      pageSize: "幻灯片大小",
      pageDirection: "方向",
      width: "宽度",
      height: "高度",
      cm: "厘米",
      numberBegin: "幻灯片编号起始值",
      paperSize: "纸张大小",
      directionSlide: "幻灯片",
      directionNotesHandout: "备注",
      horizontal: "横向",
      vertical: "纵向",
      slideSizeOption: {
        screen4x3: "全屏显示 (4:3)",
        screen16x9: "全屏显示 (16:9)",
        screen16x10: "全屏显示 (16:10)",
        letter: "Letter 纸张 (8.5×11 英寸)",
        ledger: "分类账纸张 (11×17 英寸)",
        A3: "A3 纸张 (297×420 毫米)",
        A4: "A4 纸张 (210×297 毫米)",
        B4ISO: "B4 (ISO) 纸张 (250×353 毫米)",
        B5ISO: "B5 (ISO) 纸张 (176×250 毫米)",
        "35mm": "35 毫米幻灯片",
        overhead: "顶置",
        banner: "横幅",
        custom: "自定义",
        screen16x9_1: "宽屏"
      }
    },
    preserveMaster: {
      name: "取消母版保护",
      content: "您选中不保留的母版未被幻灯片所用，您是否希望删除这些母版？"
    },
    search: {
      name: "搜索",
      findPlaceHolder: "请输入查找内容",
      next: "下一个",
      prev: "上一个"
    }
  },
  rightPanel: {
    title: "对象属性",
    shape: {
      title: "形状选项",
      sizeProperty: "大小属性",
      size: {
        name: "大小",
        height: "高度",
        width: "宽度",
        rotate: "旋转",
        scaleHeight: "缩放高度",
        scaleWidth: "缩放宽度",
        lockAspectRatio: "锁定纵横比",
        relativeImageOriginSize: "相对于图片原始尺寸",
        slideOptimalProportion: "幻灯片最佳比例",
        dpi: "分辨率",
        reset: "重设"
      },
      position: {
        name: "位置",
        horizontal: "水平位置",
        relativeTo: "相对于",
        vertical: "垂直位置",
        leftTop: "左上角",
        center: "居中"
      },
      textBox: {
        name: "文本框",
        verticalAlign: "垂直对齐方式",
        top: "顶端对齐",
        middle: "中部对齐",
        bottom: "底端对齐",
        topCenter: "顶部居中",
        middleCenter: "中部居中",
        bottomCenter: "底部居中",
        textDirection: "文本方向",
        horizontal: "横排",
        vertical: "竖排",
        verticalRToL: "竖排(从右向左)",
        verticalLToR: "竖排(从左向右)",
        rotate90: "所有文字旋转90°",
        rotate270: "所有文字旋转270°",
        stacked: "堆积",
        textMargin: "文本边距",
        noMargin: "无边距",
        narrowMargin: "窄边距",
        normalMargin: "标准边距",
        wideMargin: "宽边距",
        increaseMargin: "加宽边距",
        customMargin: "自定义边距",
        leftMargin: "左边距",
        topMargin: "上边距",
        rightMargin: "右边距",
        bottomMargin: "下边距",
        textAutoFit: "文字自动调整",
        noAutoFit: "不自动调整",
        overflowTextIndent: "溢出时缩排文字",
        shapeForTextSize: "根据文字调整形状大小",
        shapeAutoWrap: "形状中的文字自动换行",
        column: "分栏",
        left: "左对齐",
        center: "居中",
        right: "右对齐",
        middleRight: "中部靠右",
        middleMiddle: "中部居中",
        middleLeft: "中部靠左"
      }
    },
    text: {
      title: "文本选项",
      textBox: {
        name: "文本框",
        textBox: {
          name: "文本框",
          verticalAlign: "垂直对齐方式",
          top: "顶部对齐",
          middle: "中部对齐",
          bottom: "底部对齐",
          topCenter: "顶部居中",
          middleCenter: "中部居中",
          bottomCenter: "底部居中",
          textDirection: "文本方向",
          horizontal: "横排",
          verticalRToL: "竖排(从右向左)",
          verticalLToR: "竖排(从左向右)",
          rotate90: "所有文字旋转90°",
          rotate270: "所有文字旋转270°",
          stacked: "堆积",
          textMargin: "文本边距",
          noMargin: "无边距",
          narrowMargin: "窄边距",
          normalMargin: "标准边距",
          wideMargin: "宽边距",
          increaseMargin: "加宽边距",
          customMargin: "自定义边距",
          leftMargin: "左边距",
          topMargin: "上边距",
          rightMargin: "右边距",
          bottomMargin: "下边距",
          textAutoFit: "文字自动调整",
          noAutoFit: "不自动调整",
          overflowTextIndent: "溢出时缩排文字",
          shapeForTextSize: "根据文字调整形状大小",
          shapeAutoWrap: "形状中的文字自动换行",
          column: "分栏"
        }
      }
    },
    comment: {
      allComments: "全部",
      resolvedComments: "已解决",
      unresolvedComments: "待解决",
      filterTitle: "审阅人",
      filterAll: "全部",
      filterTime: "审阅时间",
      commentPlaceholder: "输入批注，按Enter发送，Shift+Enter换行",
      replyPlaceholder: "回复，按Enter发送，Shift+Enter换行",
      title: "批注",
      empty: "当前工作表暂无批注",
      emptyTitle: "暂无批注",
      emptyDesc: "添加你的第一条批注",
      insert: "点击插入批注",
      processingOther: "正在处理其他批注",
      continueProcessing: "跳转继续处理",
      anonymous: "未知用户",
      loadFailed: "批注列表加载失败",
      reply: "回复，按 Enter 发送，Shift+enter换行",
      replyCount: "展开{count}条回复",
      placeholder: "输入批注内容",
      cancel: "取消",
      send: "发送",
      save: "保存",
      more: "更多操作",
      close: "关闭会话",
      reopen: "重新打开",
      delete: "删除",
      resolve: "解决",
      resolved: "已解决",
      unresolved: "未解决",
      all: "全部",
      filter: "筛选",
      sort: "排序",
      sortByTime: "按时间排序",
      sortByPosition: "按位置排序",
      reviewer: "审阅人",
      reviewTime: "审阅时间",
      reset: "重置",
      confirm: "确定",
      selectPlaceholder: "请选择",
      noMatch: "暂无相关条件的批注",
      noMatchDesc: "试试切换分类或调整筛选条件"
    }
  },
  contextMenu: {
    delete: "删除",
    editText: "编辑文字",
    nextPage: "下一页",
    firstPage: "第一页",
    prevPage: "上一页",
    lastPage: "最后一页",
    screen: "屏幕",
    blackScreen: "黑屏",
    whiteScreen: "白屏",
    endSlideShow: "结束放映",
    createSlideMaster: "新建幻灯片母版",
    insertSlideLayout: "新建幻灯片版式",
    deleteSlideMaster: "删除母版",
    renameSlideMaster: "重命名母版",
    preserveSlideMaster: "保留母版",
    masterLayout: "母版版式",
    deleteSlideLayout: "删除版式",
    renameSlideLayout: "重命名版式",
    renameSection: "重命名节",
    deleteSection: "删除节",
    deleteSectionAndSlide: "删除节和幻灯片",
    deleteAllSections: "删除所有节",
    moveUpSection: "向上移动节",
    moveDownSection: "向下移动节",
    collapseSection: "全部折叠",
    expandSection: "全部展开",
    notesLayout: "备注版式",
    lock: "锁定绘图模式"
  }
}, Tn = Ea(s1, Rn), Ya = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tn
}, Symbol.toStringTag, { value: "Module" })), Pn = /* @__PURE__ */ Object.assign({ "./en-US.ts": qa, "./zh-CN.ts": Ya }), Ln = /* @__PURE__ */ Object.assign({ "./en-US.ts": qa, "./zh-CN.ts": Ya });
function In() {
  let e = {};
  return Za(Pn, e), Za(Ln, e), e;
}
function Za(e, t) {
  for (let a in e)
    if (e[a].default) {
      let n = a.substr(a.lastIndexOf("/") + 1, 5);
      t[n] ? t[n] = {
        ...e[n],
        ...e[a].default
      } : t[n] = e[a].default;
    }
}
let bt = "zh-CN";
function En(e) {
  return bt = e || bt, d1({
    legacy: !1,
    locale: bt,
    messages: In(),
    globalInjection: !0
  });
}
const Wt = /* @__PURE__ */ $({
  __name: "CommandColorPaletteSmallButton",
  props: {
    cmd: {},
    tooltip: {},
    iconName: {},
    showFill: { type: Boolean },
    showAuto: { type: Boolean },
    defaultColor: {},
    recentColors: {},
    showTheme: { type: Boolean, default: !0 },
    showMoreColor: { type: Boolean, default: !0 },
    isSelectEvent: { type: Boolean },
    to: { type: [Boolean, String] }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const a = me(), n = le(se), { standardColors: o, themeColors: r, ensureLoaded: i } = m1(), m = R(!1), p = t, h = e, b = h.cmd ? j(() => a == null ? void 0 : a.getters["command/can"](h.cmd)) : R(!0), d = h.cmd ? j(() => a == null ? void 0 : a.getters["command/getVal"](h.cmd)) : j(() => h.defaultColor || ""), k = j(() => c1(d.value)), x = j(() => a == null ? void 0 : a.getters["file/recentColors"](h.cmd)), w = j(
      () => p1(d.value) ?? void 0
    );
    function f(M) {
      if (a.commit("file/addRecentColors", { cmd: h.cmd, recentColor: M }), h.isSelectEvent) {
        p("select", M), h.cmd && a.commit("command/setState", { cmd: h.cmd, ui: { value: M } });
        return;
      }
      const H = { value: M };
      h.cmd && n.run(h.cmd, H);
    }
    function y(M) {
      m.value = M, M && i();
    }
    return (M, H) => (D(), X(Z(u1), {
      val: k.value,
      "standard-colors": Z(o),
      "theme-colors": Z(r),
      "recent-colors": x.value,
      showFill: e.showFill,
      "show-auto": e.showAuto,
      onSelect: f,
      onShow: y,
      "selected-color-pos": w.value,
      to: e.to,
      "show-theme": e.showTheme,
      "show-more-color": e.showMoreColor
    }, {
      default: v(() => [
        s(Z(h1), {
          "icon-name": e.iconName,
          disabled: !Z(b),
          tooltip: e.tooltip,
          "sub-showing": m.value,
          "show-color-cube": !0,
          "icon-color": e.showFill ? k.value : k.value || "rgb(0, 0, 0)",
          onClick: H[0] || (H[0] = fe(() => {
          }, ["stop"]))
        }, null, 8, ["icon-name", "disabled", "tooltip", "sub-showing", "icon-color"])
      ]),
      _: 1
    }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "showFill", "show-auto", "selected-color-pos", "to", "show-theme", "show-more-color"]));
  }
}), Fn = /* @__PURE__ */ $({
  __name: "CommandEditableSelect",
  props: {
    cmd: {},
    options: {},
    width: {},
    type: {},
    maxHeight: {},
    validateInput: { type: Function }
  },
  setup(e) {
    const t = me(), a = e, n = j(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), o = j(() => t == null ? void 0 : t.getters["command/getVal"](a.cmd)), r = le(se);
    function i(m) {
      const p = { value: m };
      r.run(a.cmd, p), t.commit("command/setState", {
        cmd: a.cmd,
        ui: { value: m }
      });
    }
    return (m, p) => (D(), X(Z(Se), {
      "model-value": o.value,
      "onUpdate:modelValue": i,
      options: e.options,
      disabled: !n.value,
      width: e.width,
      "validate-input": e.validateInput,
      type: e.type,
      maxHeight: e.maxHeight
    }, null, 8, ["model-value", "options", "disabled", "width", "validate-input", "type", "maxHeight"]));
  }
}), Ha = Ye(Fn), zn = Ye(Wt), Ct = R([]), On = v1("pptx", bt);
async function jn() {
  var e;
  if ((e = Ge) != null && e.length || await Fa(), Ge && Ge.length !== Ct.value.length) {
    const t = Ge.map(({ fullName: a }) => ({
      label: a,
      value: a
    }));
    Ct.value.splice(0, Ct.value.length, ...t);
  }
}
function Un(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.miniToolbar"),
    rows: [
      {
        id: "font-row",
        groups: [
          {
            id: "font-controls",
            gap: 4,
            items: [
              {
                kind: "control",
                id: "font-name",
                class: "pptx-popup-font-name",
                control: {
                  component: Ha,
                  props: {
                    cmd: l.FontName,
                    options: Ct.value,
                    width: 150,
                    type: "font",
                    maxHeight: 200,
                    onClick: jn
                  }
                }
              },
              {
                kind: "control",
                id: "font-size",
                control: {
                  component: Ha,
                  props: {
                    cmd: l.FontSize,
                    options: On,
                    width: 64,
                    maxHeight: 200,
                    validateInput: g1
                  }
                }
              },
              t({ id: "increaseFontSize", label: e.t("toolbar.start.increaseFontSize"), command: l.IncreaseFontSize, iconName: "increaseFontSize_16", toggle: !0 }),
              t({ id: "decreaseFontSize", label: e.t("toolbar.start.decreaseFontSize"), command: l.DecreaseFontSize, iconName: "decreaseFontSize_16", toggle: !0 })
            ]
          }
        ]
      },
      {
        id: "format-row",
        groups: [
          {
            id: "text-style",
            gap: 2,
            divider: !0,
            items: [
              t({ id: "bold", label: e.t("toolbar.start.bold"), command: l.Bold, iconName: "bold_16", toggle: !0 }),
              t({ id: "italic", label: e.t("toolbar.start.italic"), command: l.Italic, iconName: "italic_16", toggle: !0 }),
              t({ id: "underline", label: e.t("toolbar.start.underline"), command: l.Underline, iconName: "underline_16", toggle: !0 }),
              t({ id: "strikeout", label: e.t("toolbar.start.strikeout"), command: l.Strikeout, iconName: "strikethrough_16", toggle: !0 })
            ]
          },
          {
            id: "color",
            gap: 2,
            divider: !0,
            items: [
              {
                kind: "control",
                id: "font-color",
                control: {
                  component: zn,
                  props: {
                    cmd: l.FontColor,
                    iconName: "fontColor_16",
                    tooltip: e.t("toolbar.start.fontClolor"),
                    to: !1
                  }
                }
              }
            ]
          },
          {
            id: "paragraph",
            gap: 2,
            divider: !0,
            items: [
              t({ id: "align-left", label: e.t("toolbar.start.horizontalAlignLeft"), command: l.AlignHorizontal, iconName: "ribbonAlignLeft_16", value: 1, activeValue: "left" }),
              t({ id: "align-center", label: e.t("toolbar.start.horizontalAlignCenter"), command: l.AlignHorizontal, iconName: "ribbonAlignCenter_16", value: 2, activeValue: "center" }),
              t({ id: "align-right", label: e.t("toolbar.start.horizontalAlignRight"), command: l.AlignHorizontal, iconName: "ribbonAlignRight_16", value: 0, activeValue: "right" })
            ]
          },
          {
            id: "cleanup",
            items: [
              t({ id: "clear-formatting", label: e.t("toolbar.start.clearAllFormatting"), command: l.ClearAllFormatting, iconName: "clearFormatting_16", value: !0 })
            ]
          }
        ]
      }
    ]
  };
}
function Gn(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "edit",
        items: [
          na(e),
          oa(e),
          t({ id: "exit-text-edit", label: e.t("toolbar.start.exitTextEdit"), command: l.ExitTextEdit, iconName: "exitTextEditing_16", value: !0 })
        ]
      },
      {
        id: "link",
        items: [
          St(e)
        ]
      },
      {
        id: "object",
        items: [
          at(e)
        ]
      }
    ]
  };
}
function Wn(e) {
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "delete",
        items: [
          dt(e)
        ]
      },
      {
        id: "arrange",
        items: [
          mt(e),
          ht(e),
          ut(e)
        ]
      },
      {
        id: "edit",
        items: [
          na(e),
          oa(e)
        ]
      },
      {
        id: "link",
        items: [
          St(e)
        ]
      },
      {
        id: "object",
        items: [
          at(e)
        ]
      }
    ]
  };
}
const Qn = { class: "global-basic-display-text panel-title" }, Kn = { class: "master-title" }, Jn = ["onClick"], qn = ["src"], Yn = /* @__PURE__ */ $({
  __name: "LayoutPopupContent",
  props: {
    title: {},
    cmd: {},
    maxWidth: { default: 400 }
  },
  emits: ["update:show", "close-popup"],
  setup(e, { emit: t }) {
    const a = me(), n = le(se), o = j(() => a == null ? void 0 : a.getters["file/slideLayoutList"]), r = t, i = e, m = j(() => ({
      gridTemplateColumns: "repeat(4, 1fr)"
      // 每行4模板
    }));
    function p(b) {
      r("update:show", !1), r("close-popup");
      let d = {};
      d.masterIndex = b.slideMasterIndex, d.layoutIndex = b.layoutIndex, n.run(i.cmd, { value: d });
    }
    function h(b, d) {
      return d < 1 ? !1 : b < d - 1;
    }
    return (b, d) => {
      const k = G("n-ellipsis");
      return D(), O("div", {
        style: ve({ maxWidth: e.maxWidth + "px" })
      }, [
        F("div", Qn, U(e.title), 1),
        s(Z(Mt), { "max-height": 400 }, {
          default: v(() => [
            (D(!0), O(pe, null, be(o.value.list, (x, w) => (D(), O("div", { key: w }, [
              s(Z(Lt), null, {
                trigger: v(() => [
                  F("div", Kn, U(x.name || ""), 1)
                ]),
                default: v(() => [
                  ae(" " + U(x.name || ""), 1)
                ]),
                _: 2
              }, 1024),
              F("div", {
                class: "grid",
                style: ve(m.value)
              }, [
                (D(!0), O(pe, null, be(x.layoutlist, (f, y) => (D(), O("div", {
                  key: f.id,
                  class: We(["layout", { active: y === o.value.layoutIndex && w === o.value.masterIndex && e.cmd === Z(l).InsertLayout }]),
                  onClick: (M) => p(f)
                }, [
                  F("img", {
                    src: f.img,
                    class: "layout-img"
                  }, null, 8, qn),
                  s(k, {
                    class: "global-basic-display-text",
                    style: {
                      color: "var(--primary-text)",
                      lineHeight: "normal",
                      maxWidth: "70px"
                    }
                  }, {
                    default: v(() => [
                      ae(U(f.name || ""), 1)
                    ]),
                    _: 2
                  }, 1024)
                ], 10, Jn))), 128))
              ], 4),
              h(Number(w), o.value.list.length) ? (D(), X(Z(qt), {
                key: 0,
                margin: "15px 0px"
              })) : re("", !0)
            ]))), 128))
          ]),
          _: 1
        })
      ], 4);
    };
  }
}), Tt = /* @__PURE__ */ ne(Yn, [["__scopeId", "data-v-e937231d"]]), Xn = typeof navigator < "u" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform), Pt = (e) => Xn ? `⌘${e}` : `Ctrl+${e}`;
function Va(e) {
  var r, i;
  const t = e.action, a = (i = (r = e.store) == null ? void 0 : r.getters) == null ? void 0 : i["command/enabledList"](l.Section), n = t({
    id: "create-slide-1",
    label: e.t("toolbar.start.newSlide"),
    command: l.NewSlide,
    iconName: "newSlide_16",
    value: null,
    shortcut: Pt("M")
  }), o = t({
    id: "create-slide-layout",
    label: e.t("toolbar.start.fromLayout"),
    command: l.InsertLayout,
    iconName: "layout_16"
  });
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "editor-slide",
        items: [
          {
            ...n,
            kind: "split-submenu",
            menu: {
              width: 600,
              groups: [
                {
                  id: "create-from-layout-1",
                  items: [
                    {
                      kind: "control",
                      id: "from-layout-create",
                      class: "pptx-popup-font-name",
                      control: {
                        component: Ye(Tt),
                        props: {
                          title: e.t("toolbar.start.fromLayout"),
                          cmd: l.NewSlide
                        }
                      }
                    }
                  ]
                }
              ]
            }
          },
          t({ id: "copy-slide", label: e.t("toolbar.start.copySlide"), command: l.Copy, iconName: "duplicateSlide_16", toggle: !0, shortcut: Pt("C") }),
          t({ id: "delete-slide", label: e.t("toolbar.start.deleteSlide"), command: l.DeleteSlide, iconName: "deleteSlide_16", toggle: !0, shortcut: "Delete" }),
          t({ id: "hide-slide", label: e.t("toolbar.start.hideSlide"), command: l.ShowHideSlide, iconName: "hideSlide_16", toggle: !0 }),
          t({
            id: "new-section",
            label: e.t("toolbar.start.section.add"),
            command: l.Section,
            iconName: "addSection_16",
            disabled: !a.add,
            triggrHeandler: () => {
              var p;
              let m = new Event("Rename");
              m.callback = (h) => {
                e.commandService.run(l.Section, { value: { name: h, cmd: "add" } });
              }, m.options = {
                name: e.t("dialogs.section.name"),
                defaultValue: e.t("dialogs.section.defaultName"),
                confirmName: e.t("common.confirm"),
                title: e.t("toolbar.start.section.add")
              }, (p = e.eventTarget) == null || p.dispatchEvent(m);
            }
          })
        ]
      },
      {
        id: "layout",
        items: [
          {
            ...o,
            label: e.t("toolbar.start.layout"),
            kind: "submenu",
            menu: {
              width: 600,
              groups: [
                {
                  id: "create-from-layout-2",
                  items: [
                    {
                      kind: "control",
                      id: "from-layout-change",
                      class: "pptx-popup-font-name",
                      control: {
                        component: Ye(Tt),
                        props: {
                          title: e.t("toolbar.start.layout"),
                          cmd: l.InsertLayout
                        }
                      }
                    }
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  };
}
function Ca(e) {
  var o, r;
  const t = e.action, a = (r = (o = e.store) == null ? void 0 : o.getters) == null ? void 0 : r["command/enabledList"](l.Section);
  e.commandService.run(l.GetLayoutList, { value: !1 });
  const n = t({
    id: "create-slide-1",
    label: e.t("toolbar.start.newSlide"),
    command: l.NewSlide,
    iconName: "newSlide_16",
    value: null,
    shortcut: Pt("M")
  });
  return t({
    id: "create-slide-layout",
    label: e.t("toolbar.start.fromLayout"),
    command: l.InsertLayout,
    iconName: "layout_16"
  }), {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      t({ id: "paste", label: e.t("toolbar.start.paste.title"), command: l.Paste, iconName: "paste_24", size: 24, value: !0, shortcut: Pt("V") })
    ],
    groups: [
      {
        id: "editor-slide",
        items: [
          {
            ...n,
            kind: "split-submenu",
            menu: {
              width: 600,
              groups: [
                {
                  id: "create-from-layout-1",
                  items: [
                    {
                      kind: "control",
                      id: "from-layout-create",
                      class: "pptx-popup-font-name",
                      control: {
                        component: Ye(Tt),
                        props: {
                          title: e.t("toolbar.start.fromLayout"),
                          cmd: l.NewSlide
                        }
                      }
                    }
                  ]
                }
              ]
            }
          },
          t({
            id: "new-section",
            label: e.t("toolbar.start.section.add"),
            command: l.Section,
            iconName: "addSection_16",
            disabled: !a.add,
            triggrHeandler: () => {
              var m;
              let i = new Event("Rename");
              i.callback = (p) => {
                e.commandService.run(l.Section, { value: { name: p, cmd: "add" } });
              }, i.options = {
                name: e.t("dialogs.section.name"),
                defaultValue: e.t("dialogs.section.defaultName"),
                confirmName: e.t("common.confirm"),
                title: e.t("toolbar.start.section.add")
              }, (m = e.eventTarget) == null || m.dispatchEvent(i);
            }
          })
        ]
      }
    ]
  };
}
function _n(e) {
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "delete",
        items: [
          dt(e)
        ]
      },
      {
        id: "arrange",
        items: [
          mt(e),
          ht(e),
          ut(e)
        ]
      },
      {
        id: "link",
        items: [
          St(e)
        ]
      },
      {
        id: "object",
        items: [
          at(e)
        ]
      }
    ]
  };
}
function Da(e) {
  const t = e.action, a = t({
    id: "create-slide-layout",
    label: e.t("toolbar.start.layout"),
    command: l.InsertLayout,
    iconName: "layout_16"
  });
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      we(e)
    ],
    groups: [
      {
        id: "layout",
        items: [
          {
            ...a,
            kind: "submenu",
            menu: {
              width: 600,
              groups: [
                {
                  id: "create-from-layout-2",
                  items: [
                    {
                      kind: "control",
                      id: "from-layout-change",
                      class: "pptx-popup-font-name",
                      control: {
                        component: Ye(Tt),
                        props: {
                          title: e.t("toolbar.start.layout"),
                          cmd: l.InsertLayout
                        }
                      }
                    }
                  ]
                }
              ]
            }
          },
          t({ id: "reset-slide", label: e.t("toolbar.start.resetSlide"), command: l.ResetSlide, iconName: "resetSlide_16" })
        ]
      },
      {
        id: "comment",
        items: [
          An(e)
        ]
      }
    ]
  };
}
function $n(e) {
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "delete",
        items: [
          dt(e)
        ]
      },
      {
        id: "arrange",
        items: [
          mt(e),
          ht(e),
          ut(e)
        ]
      },
      {
        id: "object",
        items: [
          at(e)
        ]
      }
    ]
  };
}
function Aa(e) {
  return e.action, {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "delete",
        items: [
          dt(e)
        ]
      },
      {
        id: "arrange",
        items: [
          mt(e),
          ht(e),
          ut(e)
        ]
      },
      {
        id: "edit",
        items: [
          Ja(e, !0)
        ]
      },
      {
        id: "link",
        items: [
          St(e)
        ]
      },
      {
        id: "object",
        items: [
          at(e)
        ]
      }
    ]
  };
}
function Ba(e) {
  return e.action, {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "delete",
        items: [
          dt(e)
        ]
      },
      {
        id: "arrange",
        items: [
          mt(e),
          ht(e),
          ut(e)
        ]
      },
      {
        id: "edit",
        items: [
          Dn(e),
          Ja(e, !0)
        ]
      },
      {
        id: "object",
        items: [
          at(e)
        ]
      }
    ]
  };
}
function eo(e, t) {
  const a = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    minWidth: 110,
    quickActions: [],
    groups: [
      {
        id: "delete",
        items: [
          a({ id: "lock", label: e.t("contextMenu.lock"), showLeading: !1, showTrailing: !1, command: l.InsertShape, triggrHeandler: () => {
            var o;
            let n = JSON.parse(JSON.stringify({ ...t.item }));
            e.commandService.run(l.InsertShape, { value: { ...n, group: n.group }, isLock: !0 }), (o = e.store) == null || o.commit("command/setShapeLock", { isLock: !0, group: n.group, item: t.item, callBack: t.callBack }), t.callBack();
          } })
        ]
      }
    ]
  };
}
function to(e) {
  return e.action, {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "delete",
        items: [
          dt(e)
        ]
      },
      {
        id: "arrange",
        items: [
          mt(e),
          ht(e),
          ut(e)
        ]
      },
      {
        id: "link",
        items: [
          St(e)
        ]
      },
      {
        id: "object",
        items: [
          at(e)
        ]
      }
    ]
  };
}
function ao(e) {
  var i, m, p;
  const t = e.action, a = (i = e.store) == null ? void 0 : i.getters["file/currentPage"], n = (m = e.store) == null ? void 0 : m.getters["file/pageCount"], o = ((p = e.store) == null ? void 0 : p.getters["file/firstNum"]) || 1, r = t({ id: "screen", label: e.t("contextMenu.screen"), command: l.SetScreen, iconName: "screen_16" });
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    minWidth: 140,
    quickActions: [],
    groups: [
      {
        id: "next",
        items: [
          t({ id: "nextPage", label: e.t("contextMenu.nextPage"), command: l.PlaySlideShow, iconName: "nextPage_16", value: "nextPage", disabled: a >= n }),
          t({ id: "prevPage", label: e.t("contextMenu.prevPage"), command: l.PlaySlideShow, iconName: "previousPage_16", value: "prevPage", disabled: a <= o }),
          t({ id: "firstPage", label: e.t("contextMenu.firstPage"), command: l.PlaySlideShow, iconName: "firstPage_16", value: "firstPage", disabled: a <= o }),
          t({ id: "lastPage", label: e.t("contextMenu.lastPage"), command: l.PlaySlideShow, iconName: "lastPage_16", value: "lastPage", disabled: a >= n })
        ]
      },
      {
        id: "col-margin",
        items: [
          {
            ...r,
            kind: "submenu",
            menu: {
              groups: [
                {
                  id: "blackWhiteScreen",
                  items: [
                    t({ id: "whiteScreen", label: e.t("contextMenu.whiteScreen"), command: l.SetScreen, iconName: "whiteScreen_16", value: "white" }),
                    t({ id: "blackScreen", label: e.t("contextMenu.blackScreen"), command: l.SetScreen, iconName: "blackScreen_16", value: "black" })
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        id: "endSlideShow",
        items: [
          t({ id: "endSlideShow", label: e.t("contextMenu.endSlideShow"), command: l.EndSlideShow, iconName: "close_16" })
        ]
      }
    ]
  };
}
const lo = typeof navigator < "u" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform), Xa = (e) => lo ? `⌘${e}` : `Ctrl+${e}`;
function Na(e) {
  const t = e.action, a = t({
    id: "create-slide-1",
    label: e.t("toolbar.start.newSlide"),
    command: l.NewSlide,
    iconName: "newSlide_16",
    value: null,
    shortcut: Xa("M")
  });
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "editor-slide",
        items: [
          a,
          t({ id: "delete-slide", label: e.t("toolbar.start.deleteSlide"), command: l.DeleteSlide, iconName: "deleteSlide_16", toggle: !0, shortcut: "Delete" }),
          t({ id: "hide-slide", label: e.t("toolbar.start.hideSlide"), command: l.ShowHideSlide, iconName: "hideSlide_16", toggle: !0 }),
          t({
            id: "new-section",
            label: e.t("toolbar.start.section.add"),
            command: l.Section,
            iconName: "addSection_16",
            triggrHeandler: () => {
              var o;
              let n = new Event("Rename");
              n.callback = (r) => {
                e.commandService.run(l.Section, { value: { name: r, cmd: "add" } });
              }, n.options = {
                name: e.t("dialogs.section.name"),
                defaultValue: e.t("dialogs.section.defaultName"),
                confirmName: e.t("common.confirm"),
                title: e.t("toolbar.start.section.add")
              }, (o = e.eventTarget) == null || o.dispatchEvent(n);
            }
          })
        ]
      }
    ]
  };
}
function no(e) {
  var o, r;
  const t = e.action, a = (r = (o = e.store) == null ? void 0 : o.getters) == null ? void 0 : r["command/enabledList"](l.Section), n = t({
    id: "create-slide-1",
    label: e.t("toolbar.start.newSlide"),
    command: l.NewSlide,
    iconName: "newSlide_16",
    value: null,
    shortcut: Xa("M")
  });
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      we(e)
    ],
    groups: [
      {
        id: "editor-slide",
        items: [
          n,
          t({
            id: "new-section",
            label: e.t("toolbar.start.section.add"),
            command: l.Section,
            iconName: "addSection_16",
            disabled: !a.add,
            triggrHeandler: () => {
              var m;
              let i = new Event("Rename");
              i.callback = (p) => {
                e.commandService.run(l.Section, { value: { name: p, cmd: "add" } });
              }, i.options = {
                name: e.t("dialogs.section.name"),
                defaultValue: e.t("dialogs.section.defaultName"),
                confirmName: e.t("common.confirm"),
                title: e.t("toolbar.start.section.add")
              }, (m = e.eventTarget) == null || m.dispatchEvent(i);
            }
          })
        ]
      }
    ]
  };
}
function oo(e) {
  var n;
  const t = e.action, a = (n = e.store) == null ? void 0 : n.getters["command/getVal"](l.SlideMasterPreserve);
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "editor-slide",
        items: [
          t({ id: "create-master", label: e.t("contextMenu.createSlideMaster"), command: l.SlideMasterInsert, iconName: "newSlideMaster_16", toggle: !0 }),
          t({ id: "create-layout", label: e.t("contextMenu.insertSlideLayout"), command: l.SlideMasterInsertLayout, iconName: "newSlideFromLayout_16", toggle: !0 }),
          t({ id: "delete-master", label: e.t("contextMenu.deleteSlideMaster"), command: l.SlideMasterDelete, iconName: "deleteLayout_16", toggle: !0 }),
          t({
            id: "preserve-master",
            label: e.t("contextMenu.preserveSlideMaster"),
            command: l.SlideMasterPreserve,
            iconName: "preserveMaster_16",
            toggle: !1,
            active: a.isPreserve,
            triggrHeandler: () => {
              var o;
              if (a.isReference || !a.isPreserve)
                e.commandService.run(l.SlideMasterPreserve, { value: { isPreserve: !a.isPreserve, isDelete: !1 } });
              else {
                const r = new Event("MasterPreserve");
                r.callback = (i) => {
                  e.commandService.run(l.SlideMasterPreserve, { value: { isPreserve: !a.isPreserve, isDelete: i } });
                }, (o = e.eventTarget) == null || o.dispatchEvent(r);
              }
            }
          }),
          t({
            id: "rename-master",
            label: e.t("contextMenu.renameSlideMaster"),
            command: l.SlideMasterRename,
            iconName: "renameMaster_16",
            triggrHeandler: () => {
              var i;
              const o = e.commandService.api.getCurrentLayoutAndMasterName();
              let r = new Event("Rename");
              r.callback = (m) => {
                if (m === o.currentName) return !1;
                if (o.list.includes(m)) {
                  const p = e.eventTarget ?? window;
                  let h = new Event("Warning");
                  return h.title = e.t("common.warning"), h.warningContent = e.t("dialogs.layoutRename.warningText").replaceAll("$", m), h.confirmName = e.t("common.confirm"), p.dispatchEvent(h), !0;
                }
                return e.commandService.run(l.SlideMasterRename, { value: { name: m, cmd: "rename" }, type: te.SET }), !1;
              }, r.options = { title: e.t("dialogs.layoutRename.title"), name: e.t("dialogs.layoutRename.name"), defaultValue: o.currentName, confirmName: e.t("common.confirm") }, (i = e.eventTarget) == null || i.dispatchEvent(r);
            }
          })
        ]
      },
      {
        id: "master-option",
        items: [
          t({
            id: "master-layout",
            label: e.t("contextMenu.masterLayout"),
            command: l.SlideMasterLayout,
            iconName: "masterLayout_16",
            triggrHeandler: () => {
              var r;
              const o = new Event("LayoutPlaceHolder");
              o.cmd = l.SlideMasterLayout, (r = e.eventTarget) == null || r.dispatchEvent(o);
            }
          })
        ]
      }
    ]
  };
}
function io(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "editor-slide",
        items: [
          t({ id: "create-master", label: e.t("contextMenu.createSlideMaster"), command: l.SlideMasterInsert, iconName: "newSlideMaster_16", toggle: !0 }),
          t({ id: "create-layout", label: e.t("contextMenu.insertSlideLayout"), command: l.SlideMasterInsertLayout, iconName: "newSlideFromLayout_16", toggle: !0 }),
          t({ id: "delete-master", label: e.t("contextMenu.deleteSlideMaster"), command: l.SlideMasterDelete, iconName: "deleteLayout_16", toggle: !0 }),
          t({
            id: "rename-layout",
            label: e.t("contextMenu.renameSlideLayout"),
            command: l.SlideMasterRename,
            iconName: "renameLayout_16",
            triggrHeandler: () => {
              var o;
              const a = e.commandService.api.getCurrentLayoutAndMasterName();
              let n = new Event("Rename");
              n.callback = (r) => {
                if (r === a.currentName) return !1;
                if (a.list.includes(r)) {
                  const i = e.eventTarget ?? window;
                  let m = new Event("Warning");
                  return m.title = e.t("common.warning"), m.warningContent = e.t("dialogs.layoutRename.warningText").replaceAll("$", r), m.confirmName = e.t("common.confirm"), i.dispatchEvent(m), !0;
                }
                return e.commandService.run(l.SlideMasterRename, { value: { name: r, cmd: "rename" }, type: te.SET }), !1;
              }, n.options = { title: e.t("dialogs.layoutRename.title"), name: e.t("dialogs.layoutRename.name"), defaultValue: a.currentName, confirmName: e.t("common.confirm") }, (o = e.eventTarget) == null || o.dispatchEvent(n);
            }
          })
        ]
      },
      {
        id: "master-option",
        items: [
          t({
            id: "master-layout",
            label: e.t("contextMenu.masterLayout"),
            command: l.SlideMasterLayout,
            iconName: "masterLayout_16",
            triggrHeandler: () => {
              var n;
              const a = new Event("LayoutPlaceHolder");
              (n = e.eventTarget) == null || n.dispatchEvent(a);
            }
          })
        ]
      }
    ]
  };
}
function ro(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "editor-slide",
        items: [
          t({ id: "create-master", label: e.t("contextMenu.createSlideMaster"), command: l.SlideMasterInsert, iconName: "newSlideMaster_16", toggle: !0 }),
          t({ id: "create-layout", label: e.t("contextMenu.insertSlideLayout"), command: l.SlideMasterInsertLayout, iconName: "newSlideFromLayout_16", toggle: !0 })
        ]
      }
    ]
  };
}
function so(e) {
  var n, o;
  const t = e.action, a = (o = (n = e.store) == null ? void 0 : n.getters) == null ? void 0 : o["command/enabledList"](l.Section);
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [],
    groups: [
      {
        id: "rename",
        items: [
          t({
            id: "rename-section",
            label: e.t("contextMenu.renameSection"),
            command: l.Section,
            iconName: "renameSection_16",
            disabled: !a.rename,
            triggrHeandler: () => {
              var m, p, h;
              let r = ((p = (m = e.store) == null ? void 0 : m.getters["command/sectionInfo"]) == null ? void 0 : p.sectionName) || e.t("dialogs.section.defaultName"), i = new Event("Rename");
              i.callback = (b) => {
                e.commandService.run(l.Section, { value: { name: b, cmd: "rename" } });
              }, i.options = { title: e.t("dialogs.section.title"), name: e.t("dialogs.section.name"), defaultValue: r, confirmName: e.t("dialogs.rename") }, (h = e.eventTarget) == null || h.dispatchEvent(i);
            }
          })
        ]
      },
      {
        id: "remove",
        items: [
          t({ id: "remove-section", label: e.t("contextMenu.deleteSection"), command: l.Section, iconName: "deleteSection_16", disabled: !a.remove, value: { cmd: "remove" } }),
          t({ id: "remove-section-slide", label: e.t("contextMenu.deleteSectionAndSlide"), command: l.Section, iconName: "removeSectionAndSlides_16", disabled: !a.removeAndRemoveSlide, value: { cmd: "remove", deleteSlide: !0 }, triggrHeandler: () => {
            var p, h;
            if (((h = (p = e.store) == null ? void 0 : p.getters["command/sectionInfo"]) == null ? void 0 : h.expand) ?? !0) {
              e.commandService.run(l.Section, { value: { cmd: "remove", deleteSlide: !0 } });
              return;
            }
            const i = e.eventTarget ?? window;
            let m = new Event("Warning");
            m.title = e.t("dialogs.section.deleteSection"), m.warningContent = e.t("dialogs.section.deleteInfo"), m.confirmName = e.t("dialogs.section.confirmName"), m.cancelName = e.t("dialogs.section.cancelName"), m.callback = () => {
              e.commandService.run(l.Section, { value: { cmd: "remove", deleteSlide: !0 } });
            }, i.dispatchEvent(m);
          } }),
          t({ id: "remove-all-section", label: e.t("contextMenu.deleteAllSections"), command: l.Section, iconName: "deleteAllSections_16", disabled: !a.removeAll, value: { cmd: "deleteAll" } })
        ]
      },
      {
        id: "collapse",
        items: [
          t({ id: "collapse-section", label: e.t("contextMenu.collapseSection"), command: l.Section, iconName: "collapseAll_16", disabled: !a.collapse, value: { cmd: "collapse" } }),
          t({ id: "expand-section", label: e.t("contextMenu.expandSection"), command: l.Section, iconName: "expandAll_16", disabled: !a.expand, value: { cmd: "expand" } })
        ]
      },
      {
        id: "move",
        items: [
          t({ id: "move-up-section", label: e.t("contextMenu.moveUpSection"), command: l.Section, iconName: "moveSectionUp_16", disabled: !a.moveUp, value: { cmd: "upward" } }),
          t({ id: "move-down-section", label: e.t("contextMenu.moveDownSection"), command: l.Section, iconName: "moveSectionDown_16", disabled: !a.moveDown, value: { cmd: "downward" } })
        ]
      }
    ]
  };
}
function mo(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    minWidth: 160,
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "placeHolder",
        items: [
          t({
            id: "notesLayout",
            label: e.t("contextMenu.notesLayout"),
            command: l.ShapeEditText,
            iconName: "notesPageNotesLayout_16",
            triggrHeandler: () => {
              const a = e.eventTarget ?? window, n = new Event("LayoutPlaceHolder");
              n.cmd = l.NotesLayout, a.dispatchEvent(n);
            }
          })
        ]
      }
    ]
  };
}
function ho(e) {
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    minWidth: 160,
    quickActions: [
      He(e),
      Ve(e),
      we(e)
    ],
    groups: [
      {
        id: "edit",
        items: [
          na(e),
          oa(e)
        ]
      }
    ]
  };
}
const uo = /* @__PURE__ */ $({
  __name: "PptxEditorPopup",
  props: {
    eventTarget: {}
  },
  setup(e) {
    const t = e, a = le(st, null), n = le(se), o = me(), { t: r } = ke(), i = j(() => o.getters["command/loadEnd"]), m = qe(null), p = Hn(o, n), h = j(() => {
      var c;
      const H = m.value;
      if (!i.value || !H)
        return { miniToolbar: null, contextMenu: null, to: "body" };
      const B = {
        action: p,
        t: r,
        commandService: n,
        store: o,
        eventTarget: (a == null ? void 0 : a.eventTarget) ?? window
      }, S = o.getters["command/shapeLock"];
      return S && !S.isLock ? {
        miniToolbar: null,
        contextMenu: eo(B, S),
        to: "body"
      } : {
        miniToolbar: H.showMiniToolbar ? Un(B) : null,
        contextMenu: ((c = H.menu) == null ? void 0 : c.call(H, B)) ?? null,
        to: H.to
      };
    });
    function b() {
      m.value = null;
      const H = o.getters["command/shapeLock"];
      H && !H.isLock && (o == null || o.commit("command/setShapeLock", { isLock: !0, group: H.group, item: H.item, callBack: H.callBack }));
    }
    function d() {
      return !0;
    }
    function k(H) {
      const B = w(H);
      B && f(B);
    }
    function x() {
      const H = m.value;
      if (!H) return;
      const B = w(H.interaction);
      B && B.menu !== H.menu && f(B);
    }
    function w(H) {
      if (!i.value) return;
      const B = n.api.getCursorTargetType(), S = { interaction: H, menu: null, showMiniToolbar: !1, to: "body" }, c = o.getters["command/shapeLock"];
      if (c && !c.isLock)
        return m.value = S, S;
      switch (B) {
        case Ne.THUMBNAIL:
          S.menu = Va;
          break;
        case Ne.THUMBNAIL_GAP_LINE:
          S.menu = Ca;
          break;
        case Ne.SORTER_THUMBNAIL_GAP_LINE:
          S.menu = no;
          break;
        case Ne.SORTER_THUMBNAIL:
          S.menu = Na;
          break;
        case Ne.SLIDE_MASTER_THUMBNAIL:
          S.menu = oo;
          break;
        case Ne.SLIDE_LAYOUT_THUMBNAIL:
          S.menu = io;
          break;
        case Ne.SLIDE_LAYOUT_THUMBNAIL_GAP_LINE:
          S.menu = ro;
          break;
        case Ne.SECTION:
          S.menu = so;
          break;
        case Ne.NOTES_PAGE:
          S.menu = mo;
          break;
        case Ne.NOTES_VIEW:
          S.showMiniToolbar = H.trigger === "contextMenu" || ka(n.api), S.menu = ho;
          break;
        case Ne.PLAY_MAIN:
          S.to = "#playContainer", S.menu = ao;
          break;
        default:
          y(S, H.trigger);
      }
      return m.value = S, S;
    }
    function f(H) {
      switch (H.menu) {
        case Va:
        case Ca:
        case Na:
        case Da:
          n.run(l.GetLayoutList, { value: !1 });
          break;
        case Aa:
        case Ba:
          n.run(l.GetShapeTypeList, void 0);
          break;
      }
    }
    function y(H, B) {
      const S = fn(n.api);
      S === u.Nil && B === "contextMenu" ? H.menu = Da : (S & u.Text) === u.Text ? (H.showMiniToolbar = B === "contextMenu" || ka(n.api), H.menu = Gn) : (S & u.Placeholder) === u.Placeholder || (S & u.BlankPlaceholder) === u.BlankPlaceholder ? H.menu = Wn : (S & u.SmartArt) === u.SmartArt ? H.menu = $n : (S & u.Picture) === u.Picture ? H.menu = _n : (S & u.Connector) === u.Connector || (S & u.GroupAllConnector) === u.GroupAllConnector ? H.menu = to : (S & u.TableCell) === u.TableCell || (S & u.Table) === u.Table || ((S & u.GroupShape) === u.GroupShape && (S & u.Shape) !== u.Shape ? H.menu = Ba : (S & u.Shape) === u.Shape && (H.menu = Aa));
    }
    let M = null;
    return It(() => {
      M = t.eventTarget || window, M.addEventListener("SelectionChange", x);
    }), Yt(() => {
      M == null || M.removeEventListener("SelectionChange", x);
    }), (H, B) => (D(), X(Z(f1), {
      "event-target": e.eventTarget,
      "is-selection-expanded": d,
      "mini-toolbar": h.value.miniToolbar,
      "context-menu": h.value.contextMenu,
      onInteractionChanged: k,
      onClosed: b,
      to: h.value.to
    }, null, 8, ["event-target", "mini-toolbar", "context-menu", "to"]));
  }
}), co = /* @__PURE__ */ ne(uo, [["__scopeId", "data-v-18849726"]]), Ra = ".ppt,.pptx,.pptm,.ppsm,.ppsx,.potm,.potx", po = /* @__PURE__ */ $({
  __name: "edit",
  setup(e) {
    const t = me(), a = le(se), n = le(st, null), o = R(null), r = (n == null ? void 0 : n.eventTarget) || null, { t: i } = ke(), m = Xt();
    function p() {
      var M, H;
      try {
        (H = (M = a.api.docApp) == null ? void 0 : M.destroy) == null || H.call(M);
      } catch {
      }
    }
    function h(M) {
      M.preventDefault();
    }
    function b(M) {
      const H = {
        copy: "C",
        paste: "V",
        cut: "X"
      };
      return `${/Mac|iPhone|iPad|iPod/i.test(navigator.platform) ? "Command" : "Ctrl"}+${H[M] || "C/V/X"}`;
    }
    function d(M) {
      if (M === "https") {
        m.warning(i("common.httpsOnly"));
        return;
      }
      (M === "copy" || M === "paste" || M === "cut") && m.warning(
        i("common.clipboardShortcutTip", {
          shortcut: b(M)
        })
      );
    }
    function k(M) {
      return new Promise((H) => {
        const B = document.createElement("input");
        B.type = "file", B.accept = !M || M.length == 0 ? Ra : M, B.style.display = "none", B.addEventListener(
          "change",
          () => {
            var c;
            const S = ((c = B.files) == null ? void 0 : c[0]) || null;
            if (B.remove(), S && !va(S, B.accept)) {
              m.warning("不支持打开该文件类型"), H(null);
              return;
            }
            if (S && S.size <= 0) {
              m.warning(i("common.emptyFileUnsupported")), H(null);
              return;
            }
            H(S);
          },
          { once: !0 }
        ), B.addEventListener(
          "cancel",
          () => {
            B.remove(), H(null);
          },
          { once: !0 }
        ), document.body.appendChild(B), B.click();
      });
    }
    async function x(M, H) {
      var S;
      const B = M ?? await k();
      if (!(!B || !o.value)) {
        if (M && !va(B, Ra))
          throw new Error(i("fileHistory.unsupportedType"));
        if (M && B.size <= 0)
          throw new Error(i("common.emptyFileUnsupported"));
        try {
          t.dispatch("file/onOpening"), p(), (S = a.destroy) == null || S.call(a), o.value.innerHTML = "";
          const c = await fa({
            docId: H || `local-${Date.now()}`,
            file: B,
            fileName: B.name,
            user: n == null ? void 0 : n.user,
            widgetMode: n == null ? void 0 : n.widgetMode,
            coreExt: n == null ? void 0 : n.coreExt,
            mainDom: o.value,
            eventTarget: n == null ? void 0 : n.eventTarget,
            [ba]: {
              beforeRender: (V) => {
                a.initApi(V);
              }
            }
          });
          if (c.cancelled) {
            await y();
            return;
          }
          t.dispatch("file/onConnected", {
            title: document.title,
            docId: c.docId
          });
        } catch (c) {
          throw console.error("OpenDocument failed:", c), t.commit("file/setReady"), Nt(
            "OpenDocumentFailed",
            void 0,
            n == null ? void 0 : n.eventTarget
          ), c;
        }
      }
    }
    async function w(M) {
      const H = await k(M);
      return H ? {
        fileData: typeof H.arrayBuffer == "function" ? await H.arrayBuffer() : H,
        imageName: H.name
      } : {
        fileData: null,
        imageName: null
      };
    }
    function f(M) {
      const { file: H, docId: B, resolve: S, reject: c } = M.detail;
      x(H, B).then(S, c);
    }
    async function y() {
      var M, H, B, S;
      n != null && n.requestClose ? await n.requestClose("file-password-cancelled") : (await ((H = (M = a.api.docApp) == null ? void 0 : M.destroy) == null ? void 0 : H.call(M)), (B = a.destroy) == null || B.call(a), (S = o.value) == null || S.replaceChildren()), t.commit("file/setReady"), window.close();
    }
    return It(() => {
      a.setSecurityErrorHandler(d), ((n == null ? void 0 : n.eventTarget) ?? window).addEventListener("OpenFile", f), a.api.setUploadImageHandler(w), n != null && n.mainDom && (n.mainDom.value = o.value), fa({
        docId: n == null ? void 0 : n.docId,
        file: n == null ? void 0 : n.file,
        fileUrl: n == null ? void 0 : n.fileUrl,
        fileName: n == null ? void 0 : n.fileName,
        user: n == null ? void 0 : n.user,
        widgetMode: n == null ? void 0 : n.widgetMode,
        coreExt: n == null ? void 0 : n.coreExt,
        mainDom: o.value,
        eventTarget: n == null ? void 0 : n.eventTarget,
        [ba]: {
          beforeRender: (M) => {
            a.initApi(M);
          }
        }
      }).then(async ({ docId: M, cancelled: H }) => {
        if (H) {
          await y();
          return;
        }
        t.dispatch("file/onConnected", {
          title: document.title,
          docId: M
        });
      }).catch((M) => {
        console.error("OpenDocument failed:", M), t.dispatch("file/onError", M), Nt(
          "OpenDocumentFailed",
          void 0,
          n == null ? void 0 : n.eventTarget
        );
      });
    }), za(() => {
      ((n == null ? void 0 : n.eventTarget) ?? window).removeEventListener("OpenFile", f), a.setSecurityErrorHandler(null);
    }), (M, H) => (D(), O("div", {
      class: "main-container",
      onContextmenu: fe(h, ["prevent"])
    }, [
      s(gn),
      F("div", {
        ref_key: "mainRef",
        ref: o,
        class: "main"
      }, null, 512),
      s(co, { "event-target": Z(r) }, null, 8, ["event-target"])
    ], 32));
  }
}), _a = Symbol("LayoutRefs");
function vo() {
  const e = le(_a);
  if (!e) throw new Error("LayoutRefs not provided");
  return e;
}
const go = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAq9JREFUeAHFV01oE0EUfrOGkKZNmygi25M2YA/tQd3cVGhBb41HkVzqRXIUwfZok5uUCj0aT3rpQW+NtxYq6DEVLxUqNC2IyaHYTU1/Qii7vrdhwzY7s38t3Q82WWZ35vvem/czywCxPaM815lWwNskXAx2GLD3N+a/F9n27J05HfQChADkfSHhz1MICeiFOQn/r0N4SEoQMiK9AwNKFiKpYeGEVrWC1zr4RWwkA7G0Ao2VkrOAE7UGVx8XhQtpxzn4/XoKtFYT3ECGxMcmoB8vEtCub7oLIOtaWxVUm+EuKvUlYPB+zraQSRgbUSA6PGqQ9nrycOOLfQ6PRF0tgcwRQFbvf12Cf9+WumNkWUKZgvj4JEixBIhAnuWK5r1MXmhWypDIZE+N7X58hQvVDaLUwzwM3ss5klrJ66Vn3GcR0aS9zwvQPz5hEJBHTPVDSJpEci/EhH30Fs0VxYxQgHbccTepP1gvG4TXpt8YLveCdm0T/pYXXDMm4vSwsdqxmoJJzr9zTE+bAIx4CkbaqpO9Gux+KoBvAUHJCQPKI7w692q1JHzPtRIGIbdCFP2eBKQe5M9EThBFv6sAIqZoPwsoeyhtAwk4D3In15vgBiFZn1CyEBSUftZq6VsA1fMgoJxXV9766pZcAfGxSQhK7LVCOgroS7t7gIKrWVnung+s/UHFvQ+8BVH5ptAKIjrcWIMjvMzo5jUmSt8DbGaezgy2gcun897agq0L0smJuiWvNzidGWzv9g5E5dHuPVn8Z/GJ0RN6raFa79SYhu7mMJtk8C3ArHyUx1TFRIWkXftltFrhwuiFK9mX4AbbFhz9XMP2u+wplcgzl1yinrzgVA1Zdfa2DiEi9O8CEtCA8LAj6ZpehJCg6/oHRjdbM7cKjLFpuLjvxAZ+FBfT8z8W/wMSbCotUS3t0QAAAABJRU5ErkJggg==";
function Fd(e, t, a, n) {
  return function({ node: o, option: r }) {
    if (!a) return o;
    if (o.props = o.props || {}, n ? n(r) : r.key === t.value)
      if (r.activeIcon) {
        const i = Qt(o);
        i && (i.props || (i.props = {}), i.props.style = {
          ...i.props.style || {},
          backgroundColor: "var(--active-bg)"
        });
      } else
        o.props.style = {
          ...o.props.style || {},
          backgroundColor: "var(--active-bg)"
        };
    else if (r.activeIcon) {
      const i = Qt(o);
      if (i)
        return i.props || (i.props = {}), i.props.style = {
          ...i.props.style || {},
          backgroundColor: ""
        }, o;
    } else
      o.props.style = {
        ...o.props.style || {},
        backgroundColor: ""
      };
    return o;
  };
}
function Qt(e) {
  var t, a;
  if (e && ((a = (t = e.props) == null ? void 0 : t.class) != null && a.includes("icon-container")))
    return e;
  if (e && e.children && Array.isArray(e.children))
    for (let n = 0; n < e.children.length; n++) {
      const o = Qt(e.children[n]);
      if (o)
        return o;
    }
  return null;
}
function zd(e, t, a) {
  return j(() => t.value ? e.value.map((n) => (n.key === a.value && n.noIcon && !n.icon ? n.icon = () => wt(ye, { name: "right_16", size: 16 }) : n.key !== a.value && n.noIcon && n.icon && delete n.icon, n)) : [...e.value]);
}
function Od(e, t) {
  return () => wt(ye, { name: e, size: t ?? 16 });
}
function jd(e, t) {
  return () => wt("div", { class: "icon-container", style: { width: "20px", height: "20px", display: "flex", justifyContent: "center", alignItems: "center" } }, [
    wt(ye, { name: e, size: 16 })
  ]);
}
function ia(e) {
  It(() => {
    document.addEventListener("pointerdown", t, !0);
  }), Yt(() => {
    document.removeEventListener("pointerdown", t, !0);
  });
  function t(a) {
    var i;
    const n = a.target, o = (i = e.value) == null ? void 0 : i.$el, r = document.activeElement;
    !(n instanceof Node) || !(o instanceof HTMLElement) || !(r instanceof HTMLElement) || !o.contains(r) || o.contains(n) || r.blur();
  }
}
const fo = /* @__PURE__ */ $({
  __name: "MenuNavTab",
  props: {
    modelValue: {},
    tabs: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const a = e, n = R(null), o = t;
    function r() {
      return {
        common: {
          primaryColor: "#D1560D",
          // 主色
          primaryColorHover: "#D1560D",
          // hover 主色
          primaryColorPressed: "#D1560D",
          // 按下色
          primaryColorSuppl: "#D1560D"
          // 补充主色
        }
      };
    }
    const i = j({
      get: () => a.modelValue,
      set: (m) => o("update:modelValue", m)
    });
    return q(() => a.tabs, () => {
      Ce(() => {
        n.value && n.value.syncBarPosition();
      });
    }), (m, p) => {
      const h = G("n-tab-pane"), b = G("n-tabs"), d = G("n-config-provider");
      return D(), X(d, {
        "theme-overrides": r(),
        class: "toolbar-tabs-provider"
      }, {
        default: v(() => [
          s(b, {
            value: i.value,
            "onUpdate:value": p[0] || (p[0] = (k) => i.value = k),
            ref_key: "tabsRef",
            ref: n,
            "justify-content": "center",
            type: "bar",
            size: "small",
            class: "toolbar-tabs"
          }, {
            default: v(() => [
              (D(!0), O(pe, null, be(e.tabs, (k) => (D(), X(h, {
                key: k.name,
                name: k.name,
                tab: m.$t(k.label)
              }, null, 8, ["name", "tab"]))), 128))
            ]),
            _: 1
          }, 8, ["value"])
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), bo = /* @__PURE__ */ ne(fo, [["__scopeId", "data-v-af9b3689"]]), wo = /* @__PURE__ */ $({
  __name: "CommandSmallButton",
  props: {
    cmd: {},
    iconName: {},
    tooltip: {},
    commandHandler: { type: Function }
  },
  setup(e) {
    const t = me(), a = e, n = j(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), o = j(() => t == null ? void 0 : t.getters["command/active"](a.cmd)), r = le(se);
    function i() {
      if (a.commandHandler) {
        a.commandHandler();
        return;
      }
      const p = { value: !o.value };
      r.run(a.cmd, p);
    }
    return (m, p) => (D(), X(Z(_t), {
      onClick: i,
      disabled: !n.value,
      tooltip: e.tooltip,
      active: o.value,
      "icon-name": e.iconName
    }, null, 8, ["disabled", "tooltip", "active", "icon-name"]));
  }
}), Mo = { style: { position: "relative" } }, So = /* @__PURE__ */ $({
  __name: "UnitNumberInput",
  props: /* @__PURE__ */ Oe({
    unit: { default: "%" },
    width: { default: 120 },
    step: { default: 1 },
    disabled: { type: Boolean, default: !1 },
    min: { default: void 0 },
    max: { default: void 0 },
    precision: {},
    allowString: { type: Boolean, default: !1 }
  }, {
    modelValue: {
      default: 0
    },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Oe(["blur"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const a = t, n = Fe(e, "modelValue"), o = R(0), r = R(!1), i = e;
    q(() => n.value, (h) => {
      setTimeout(() => {
        if (r.value) {
          r.value = !1;
          return;
        }
        o.value++;
      }, 0);
    }), q(() => i.unit, (h, b) => {
      h != b && o.value++;
    });
    function m(h) {
      const b = h.replace(new RegExp(`,|${i.unit}|\\s`, "g"), "").trim();
      return /^(\d|\-)+(\.(\d+)?)?$/.test(b) ? i.min !== void 0 && Number(b) <= i.min ? (n.value = i.min, i.min) : i.max !== void 0 && Number(b) >= i.max ? (n.value = i.max, i.max) : (n.value = Number(b), Number(b)) : (i.allowString || (n.value = null), b === "" ? null : Number.NaN);
    }
    function p(h) {
      return h === null ? "" : `${h.toLocaleString("en-US")}${i.allowString && typeof n.value == "string" ? "" : i.unit}`;
    }
    return (h, b) => {
      const d = G("n-icon");
      return D(), O("div", Mo, [
        (D(), X(Z(Dt), {
          "default-value": n.value === null || n.value === "" ? null : Number(n.value),
          parse: m,
          class: "unit-input",
          format: p,
          disabled: e.disabled,
          size: "tiny",
          "button-placement": "right",
          step: e.step,
          min: e.min,
          max: e.max,
          precision: e.precision,
          key: o.value,
          onInput: b[0] || (b[0] = () => r.value = !0),
          onBlur: b[1] || (b[1] = () => r.value = !1),
          style: ve({ width: e.width + "px" }),
          "on-update:value": () => {
            r.value || a("blur");
          }
        }, {
          "add-icon": v(() => [
            s(d, { size: 10 }, {
              default: v(() => [
                s(Z(ea))
              ]),
              _: 1
            })
          ]),
          "minus-icon": v(() => [
            s(d, { size: 10 }, {
              default: v(() => [
                s(Z($t))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["default-value", "disabled", "step", "min", "max", "precision", "style", "on-update:value"]))
      ]);
    };
  }
}), Le = /* @__PURE__ */ ne(So, [["__scopeId", "data-v-1e3679ca"]]), yo = {
  key: 0,
  style: { width: "40px", margin: "0px 5px", overflow: "hidden" }
}, ko = {
  width: 160,
  height: 4,
  style: { transform: "scale(0.25,1)", "transform-origin": "left" }
}, xo = ["href"], Zo = ["onMousedown"], Ho = {
  class: "underline-img",
  style: { width: "160px" }
}, Vo = {
  width: 160,
  height: 4
}, Co = ["href"], Do = {
  key: 1,
  class: "underline-img",
  style: { width: "160px" }
}, Ao = {
  width: 160,
  height: 4
}, Bo = ["href"], No = /* @__PURE__ */ $({
  __name: "UnderlineMenu",
  props: {
    options: {},
    modelValue: {},
    placeholder: { default: "" },
    disabled: { type: Boolean, default: !1 },
    width: {},
    validateInput: {},
    type: { default: "" },
    size: { default: "medium" },
    maxHeight: {},
    showToolTips: { type: Boolean, default: !1 },
    showText: { type: Boolean, default: !0 },
    maxWidth: { default: 200 }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: t }) {
    const { t: a } = ke(), n = e, o = t, r = R(!1), i = R(null), m = R(null), p = R(null), h = {
      Input: {
        // default
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        heightMedium: "24px",
        fontSizeMedium: "12px",
        color: "var(--input-bg)",
        // 背景色
        textColor: "var(--button-text-standard)",
        iconColor: "var(--icon-secondary)",
        iconColorPressed: "var(--icon-secondary)",
        // hover
        borderHover: "1px solid var(--split-view-border)",
        iconColorHover: "var(--icon-secondary)",
        // focus
        borderFocus: "1px solid var(--accent-color-blue)",
        boxShadowFocus: "transparent",
        // disabled
        borderDisabled: "1px solid var(--disable-button-border)",
        textColorDisabled: "var(--disable-button-text)",
        iconColorDisabled: "var(--icon-disabled)"
      },
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    }, b = R("default"), d = j(() => b.value == "focus" || f.value == !0 ? {
      backgroundColor: "var(--disable-button-border)"
    } : {
      backgroundColor: "transparent"
    });
    q(
      () => n.modelValue,
      (V) => {
        if (V == null || V == null) i.value = null;
        else {
          const L = n.options.find((g) => g.value === String(V));
          i.value = L || null;
        }
      },
      { immediate: !0 }
    ), q(
      () => n.options,
      (V, L) => {
        L.length == 0 && setTimeout(() => {
          m && m.value && p.value && m.value.scrollIntoView({ block: "nearest" });
        }, 100);
      }
    );
    const k = j(() => ({
      display: "flex",
      border: "1px solid var(--button-border)",
      borderRadius: "4px",
      alignItems: "center",
      justifyContent: "space-between",
      width: n.width ? typeof n.width == "number" ? `${n.width}px` : n.width : "auto"
    })), x = R(null), w = R(null), f = j(() => n.options.length === 0 ? !1 : r.value);
    function y() {
      var V;
      n.disabled || (r.value ? (r.value = !1, (V = w.value) == null || V.blur()) : (r.value = !0, B()));
    }
    function M(V) {
      var L;
      i.value = V, S(), r.value = !1, (L = w.value) == null || L.blur();
    }
    function H(V) {
      var g;
      const L = V.relatedTarget;
      (g = x.value) != null && g.contains(L) || (r.value = !1);
    }
    function B() {
      Ce(() => {
        var L, g, C;
        (L = w.value) == null || L.focus();
        const V = (g = w.value) == null ? void 0 : g.inputElRef;
        (C = V == null ? void 0 : V.select) == null || C.call(V), m && m.value && p.value && m.value.scrollIntoView({ block: "nearest" });
      });
    }
    function S() {
      var C;
      const V = (C = i.value) == null ? void 0 : C.value, L = n.options.find((J) => J.value === V), g = L ? L.value : V;
      o("update:modelValue", g), o("change", g);
    }
    function c(V) {
      return V ? V.iconName !== void 0 ? { maxWidth: "60px" } : {
        width: "calc(100% - 24px)",
        textAlign: "center",
        display: "block",
        fontSize: "12px"
      } : {};
    }
    return (V, L) => {
      const g = G("n-ellipsis"), C = G("n-icon"), J = G("n-config-provider");
      return D(), O("div", null, [
        s(J, { "theme-overrides": h }, {
          default: v(() => [
            s(Z(ta), {
              show: f.value,
              trigger: "manual",
              placement: "bottom-start",
              "show-arrow": !1,
              to: "body",
              size: e.size,
              style: ve({ maxWidth: e.maxWidth + "px" }),
              onClickoutside: L[0] || (L[0] = (z) => r.value = !1)
            }, {
              trigger: v(() => {
                var z, I, A;
                return [
                  F("div", {
                    ref_key: "rootRef",
                    ref: x,
                    style: ve(k.value),
                    onFocusout: H,
                    onFocusin: B
                  }, [
                    ((z = i.value) == null ? void 0 : z.iconName) !== void 0 ? (D(), O("div", yo, [
                      (D(), O("svg", ko, [
                        F("use", {
                          href: "#pptx-icon-" + ((I = i.value) == null ? void 0 : I.iconName)
                        }, null, 8, xo)
                      ]))
                    ])) : re("", !0),
                    e.showText || ((A = i.value) == null ? void 0 : A.iconName) === void 0 ? (D(), X(g, {
                      key: 1,
                      style: ve(c(i.value))
                    }, {
                      default: v(() => {
                        var N;
                        return [
                          ae(U((N = i.value) == null ? void 0 : N.label), 1)
                        ];
                      }),
                      _: 1
                    }, 8, ["style"])) : re("", !0),
                    s(C, {
                      class: "arrow",
                      onMousedown: fe(y, ["prevent"]),
                      size: "12",
                      style: ve(d.value)
                    }, {
                      default: v(() => [
                        At(s(Z(ea), null, null, 512), [
                          [Bt, f.value]
                        ]),
                        At(s(Z($t), null, null, 512), [
                          [Bt, !f.value]
                        ])
                      ]),
                      _: 1
                    }, 8, ["style"])
                  ], 36)
                ];
              }),
              default: v(() => [
                s(Z(Mt), {
                  ref_key: "scrollbarRef",
                  ref: p,
                  "max-height": e.maxHeight
                }, {
                  default: v(() => [
                    (D(!0), O(pe, null, be(e.options, (z) => {
                      var I;
                      return D(), O("div", {
                        key: z.value,
                        class: We(["global-basic-display-text global-menu-list-item item", { active: z.value === ((I = i.value) == null ? void 0 : I.value) }]),
                        onMousedown: fe((A) => M(z), ["prevent"]),
                        ref_for: !0,
                        ref: (A) => {
                          var N;
                          z.value === ((N = i.value) == null ? void 0 : N.value) && (m.value = A);
                        }
                      }, [
                        z.iconName == null ? (D(), X(g, {
                          key: 0,
                          style: { "margin-left": "10px" }
                        }, {
                          default: v(() => [
                            ae(U(z.label), 1)
                          ]),
                          _: 2
                        }, 1024)) : (D(), O(pe, { key: 1 }, [
                          e.showToolTips ? (D(), X(Z(Lt), { key: 0 }, {
                            trigger: v(() => [
                              F("div", Ho, [
                                (D(), O("svg", Vo, [
                                  F("use", {
                                    href: "#pptx-icon-" + z.iconName
                                  }, null, 8, Co)
                                ]))
                              ])
                            ]),
                            default: v(() => [
                              ae(" " + U(z.label), 1)
                            ]),
                            _: 2
                          }, 1024)) : (D(), O("div", Do, [
                            (D(), O("svg", Ao, [
                              F("use", {
                                href: "#pptx-icon-" + z.iconName
                              }, null, 8, Bo)
                            ]))
                          ]))
                        ], 64))
                      ], 42, Zo);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["max-height"])
              ]),
              _: 1
            }, 8, ["show", "size", "style"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Ro = /* @__PURE__ */ ne(No, [["__scopeId", "data-v-5a2fbd82"]]), To = /* @__PURE__ */ $({
  __name: "PptRibbon",
  setup(e) {
    const t = me(), a = le(se), n = j(() => t == null ? void 0 : t.getters["file/title"]), o = j(() => t == null ? void 0 : t.getters["menu/activeTab"]), r = j(() => (t == null ? void 0 : t.getters["menu/tempTabs"]) || {}), i = j(() => (t == null ? void 0 : t.getters["menu/hideMenu"]) || []), m = qe(null), p = j(() => [...Object.values(zt), ...Object.values(r.value)].reduce((x, w) => (i.value.includes(w.name) || x.push(w), x), []));
    q(
      () => o.value,
      async (k) => {
        if (!k) {
          m.value = null;
          return;
        }
        let x = "";
        if (h(k) ? x = zt[k].component : r.value[k] && (x = r.value[k].component), !x) return;
        const w = await import("./assets/index-d6IfQSCE.js?t=1794389610292");
        m.value = w[x];
      },
      { immediate: !0 }
    );
    function h(k) {
      return k in zt;
    }
    function b(k) {
      if (h(k)) {
        let x = d();
        x ? t.commit("menu/setTempTabs", { ...x }) : t.commit("menu/setTempTabs", {});
      }
      Promise.resolve().then(() => {
        t.commit("menu/setActiveTab", k);
      });
    }
    function d() {
      return r.value || null;
    }
    return (k, x) => (D(), O("div", null, [
      s(Z(b1), {
        "document-title": n.value,
        "logo-src": Z(go),
        "command-service": Z(a),
        "file-icon-names": {
          open: "Ribbon_ppt_Open_24__clip_cell",
          export: "Ribbon_ppt_export_24__clip_cell",
          pdf: "Ribbon_ppt_export_pdf_24__clip_cell"
        },
        "undo-icon-name": "TopQuickToolbar_Undo_16__clip_cell",
        "redo-icon-name": "TopQuickToolbar_Redo_16__clip_cell",
        "show-export-pdf": !1
      }, {
        default: v(() => [
          s(Z(bo), {
            modelValue: o.value,
            "onUpdate:modelValue": b,
            tabs: p.value
          }, null, 8, ["modelValue", "tabs"])
        ]),
        _: 1
      }, 8, ["document-title", "logo-src", "command-service"]),
      F("div", null, [
        (D(), X(w1(m.value), { class: "ribbon-content-container" }))
      ])
    ]));
  }
}), Po = { class: "status-bar" }, Lo = { class: "left" }, Io = { class: "spacer" }, Eo = { class: "right" }, Fo = /* @__PURE__ */ $({
  __name: "StatusBar",
  setup(e) {
    const t = me(), a = j(() => t == null ? void 0 : t.getters["file/loadingRatio"]), n = j(() => t == null ? void 0 : t.getters["file/loadingStepTime"]), o = j(
      () => t == null ? void 0 : t.getters["file/showLoadingProgressBar"]
    ), r = R(null), i = j(() => t == null ? void 0 : t.getters["command/loadEnd"]), m = R(!1);
    function p(b) {
      var d;
      (d = r == null ? void 0 : r.value) == null || d.openPopover(
        {
          currentPage: b.info.currentPage,
          maxPage: b.info.maxPage
        },
        (k) => {
          b.callback(k.jumpePage);
        }
      );
    }
    function h() {
      m.value = S1(document.getElementById("main"));
    }
    return (b, d) => (D(), O("div", Po, [
      F("div", Lo, [
        s(Z(jo), {
          cmd: Z(l).GoToPage,
          onOpen: p
        }, null, 8, ["cmd"])
      ]),
      F("div", Io, [
        o.value ? (D(), X(Z(M1), {
          key: 0,
          percentage: a.value,
          loadingStepTime: n.value,
          class: "progress-bar"
        }, null, 8, ["percentage", "loadingStepTime"])) : re("", !0)
      ]),
      F("div", Eo, [
        s(Z(wo), {
          cmd: Z(l).AutoZoom,
          tooltip: b.$t("statusBar.autoZoom"),
          "icon-name": "fitWidth_16",
          class: "global-medium-icon-button"
        }, null, 8, ["cmd", "tooltip"]),
        s(Z(Uo), {
          cmd: Z(l).Play,
          trigger: "manual",
          tooltip: b.$t("statusBar.play"),
          "icon-name": "start_16",
          placement: "top",
          class: "global-medium-icon-button",
          dropdownOptions: [
            {
              key: "playFromStart",
              label: b.$t("statusBar.playFromStart")
            },
            {
              key: "playFromCurrent",
              label: b.$t("statusBar.playFromCurrent")
            }
          ]
        }, null, 8, ["cmd", "tooltip", "dropdownOptions"]),
        s(Z(qt), {
          vertical: !0,
          height: 12,
          margin: "0px"
        }),
        s(Z(Yo), {
          cmd: Z(l).Zoom,
          step: 1
        }, null, 8, ["cmd"]),
        s(Z(_t), {
          onClick: h,
          "icon-name": m.value ? "exitFullScreen_16" : "fullScreen_16",
          "button-size": 24,
          tooltip: b.$t("statusBar.fullscreen"),
          class: "global-medium-icon-button",
          disabled: !i.value
        }, null, 8, ["icon-name", "tooltip", "disabled"])
      ]),
      s(Z(Ko), {
        ref_key: "PageSelectorDialogRef",
        ref: r
      }, null, 512)
    ]));
  }
}), zo = /* @__PURE__ */ ne(Fo, [["__scopeId", "data-v-baa327d4"]]), Oo = /* @__PURE__ */ $({
  __name: "CommandPageSelectorButton",
  props: {
    disabled: { type: Boolean },
    cmd: {}
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const a = me(), n = e, o = j(() => a == null ? void 0 : a.getters["file/currentPage"]), r = j(() => a == null ? void 0 : a.getters["file/showType"]), i = j(() => a == null ? void 0 : a.getters["file/pageCount"]), m = j(() => a == null ? void 0 : a.getters["file/firstNum"]), p = j(() => a == null ? void 0 : a.getters["command/can"](n.cmd));
    return le(se), (h, b) => (D(), O("div", null, [
      s(Z(ue), {
        type: "quaternary",
        disabled: !p.value,
        class: "page-info-label",
        label: h.$t(`statusBar.${r.value}`) + ((r.value === Z(Ue).Slides || r.value === Z(Ue).Notes) && i.value > m.value - 1 ? m.value != 1 ? `:${o.value}/${m.value}...${i.value}` : " : " + o.value + "/" + i.value : "")
      }, null, 8, ["disabled", "label"])
    ]));
  }
}), jo = /* @__PURE__ */ ne(Oo, [["__scopeId", "data-v-8db6cad0"]]), Uo = /* @__PURE__ */ $({
  __name: "CommandSmallIconDropDownButton",
  props: /* @__PURE__ */ Oe({
    cmd: {},
    tooltip: {},
    placement: {},
    iconName: {},
    x: {},
    y: {},
    trigger: { default: "click" },
    commandHandler: {},
    dropdownOptions: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = me(), a = Fe(e, "modelValue"), n = e, o = j(() => t == null ? void 0 : t.getters["command/can"](n.cmd)), r = le(se);
    function i(p) {
      m(p), a.value = !1;
    }
    function m(p) {
      const h = { value: p };
      n.commandHandler ? n.commandHandler(h) : r.run(n.cmd, h);
    }
    return (p, h) => (D(), O("div", null, [
      s(Z(Tl), {
        trigger: e.trigger,
        placement: e.placement,
        options: e.dropdownOptions,
        onSelect: i,
        show: a.value,
        onClickoutside: h[1] || (h[1] = (b) => a.value = !1)
      }, {
        default: v(() => [
          F("span", null, [
            s(Z(_t), {
              tooltip: e.tooltip,
              disabled: !o.value,
              showArrow: !0,
              "icon-name": e.iconName,
              onClick: h[0] || (h[0] = (b) => a.value = !0)
            }, null, 8, ["tooltip", "disabled", "icon-name"])
          ])
        ]),
        _: 1
      }, 8, ["trigger", "placement", "options", "show"])
    ]));
  }
}), Go = { class: "custom-panel" }, Wo = { class: "global-basic-display-text text" }, Qo = /* @__PURE__ */ $({
  __name: "PageSelectorDialog",
  setup(e, { expose: t }) {
    const a = R(!1), n = R(!1), o = R(""), r = R(0), i = R(0), m = R(0);
    let p;
    function h(x) {
      const w = Number(x);
      if (x === "") {
        n.value = !1, o.value = "";
        return;
      }
      !isNaN(w) && w > 0 && w <= i.value ? (n.value = !1, o.value = "") : (n.value = !0, o.value = "error");
    }
    function b(x, w) {
      x && (r.value = x.currentPage, i.value = x.maxPage, m.value = x.currentPage), n.value = !1, o.value = "", p = w, a.value = !0;
    }
    function d() {
      m.value && (p && p({
        jumpePage: m.value
      }), a.value = !1);
    }
    function k() {
      a.value = !1;
    }
    return t({
      openPopover: b
    }), (x, w) => (D(), O("div", null, [
      s(Z(Ee), {
        show: a.value,
        "onUpdate:show": w[1] || (w[1] = (f) => a.value = f),
        title: x.$t("dialogs.pageSelector.title"),
        width: 240,
        draggable: !0
      }, {
        action: v(() => [
          s(Z(ue), {
            label: x.$t("common.cancel"),
            onClickButton: k,
            type: "standard"
          }, null, 8, ["label"]),
          s(Z(ue), {
            label: x.$t("common.confirm"),
            onClickButton: d
          }, null, 8, ["label"])
        ]),
        default: v(() => [
          F("div", Go, [
            F("div", Wo, U(x.$t("dialogs.pageSelector.jumpTo")), 1),
            s(Z(y1), {
              inputValidationStatus: o.value,
              feedback: n.value ? x.$t("dialogs.pageSelector.pageCountError") : ""
            }, {
              default: v(() => [
                s(Z(k1), {
                  value: m.value,
                  "onUpdate:value": w[0] || (w[0] = (f) => m.value = f),
                  class: "custom-input-num",
                  precision: 0,
                  max: i.value,
                  onInput: h,
                  onKeydown: Me(fe(d, ["prevent"]), ["enter"])
                }, null, 8, ["value", "max", "onKeydown"])
              ]),
              _: 1
            }, 8, ["inputValidationStatus", "feedback"])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), Ko = /* @__PURE__ */ ne(Qo, [["__scopeId", "data-v-b331f3fb"]]), Jo = { class: "zoom-wrapper" }, qo = /* @__PURE__ */ $({
  __name: "CommandZoom",
  props: {
    cmd: {},
    modelValue: {},
    min: { default: 10 },
    max: { default: 400 },
    step: {},
    disabled: { type: Boolean },
    width: { default: 200 }
  },
  setup(e) {
    const t = me(), a = e, n = j(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), o = j(() => t == null ? void 0 : t.getters["command/getVal"](a.cmd)), r = le(se);
    function i(m) {
      const p = { value: m };
      r.run(a.cmd, p), t.commit("command/setState", {
        cmd: l.Zoom,
        ui: {
          value: m
        }
      });
    }
    return (m, p) => (D(), O("div", Jo, [
      s(Z(x1), {
        modelValue: o.value,
        "onUpdate:modelValue": p[0] || (p[0] = (h) => o.value = h),
        onChange: i,
        min: e.min,
        max: e.max,
        width: e.width,
        disabled: !n.value
      }, null, 8, ["modelValue", "min", "max", "width", "disabled"]),
      s(Z(Z1), {
        modelValue: o.value,
        "onUpdate:modelValue": [
          p[1] || (p[1] = (h) => o.value = h),
          i
        ],
        disabled: !n.value,
        min: e.min,
        max: e.max
      }, null, 8, ["modelValue", "disabled", "min", "max"])
    ]));
  }
}), Yo = /* @__PURE__ */ ne(qo, [["__scopeId", "data-v-b04570bc"]]), Xo = H1({
  components: [
    V1,
    C1,
    D1,
    A1,
    B1,
    Dt,
    N1,
    R1,
    T1,
    P1,
    L1,
    I1,
    E1,
    F1,
    z1,
    O1,
    j1,
    U1,
    G1,
    W1,
    Q1,
    K1,
    J1,
    q1,
    Y1,
    X1,
    _1,
    $1,
    el,
    tl,
    al,
    ll,
    nl,
    ol,
    il,
    rl,
    sl,
    dl,
    ml,
    Pl,
    Ll,
    Il,
    El,
    hl,
    ul
  ]
});
function _o(e) {
  e.use(Xo);
}
function Kt() {
  switch (bt) {
    case "zh-CN":
      return jt;
    case "en-US":
      return cl;
  }
  return jt;
}
function $o() {
  return {
    // 通过应用内主题同步选项实际高度与虚拟列表行高，避免全局 CSS 影响其他编辑器。
    Select: {
      peers: {
        InternalSelectMenu: {
          optionHeightMedium: "24px",
          optionFontSizeMedium: "12px",
          // Select 的菜单默认使用 medium；保留原来的菜单最大高度。
          height: "calc(34px * 7.6)"
        }
      }
    },
    common: {
      primaryColor: "#0061CE",
      // 主色
      primaryColorHover: "#0049A8",
      // hover 主色
      primaryColorPressed: "#003482",
      // 按下色
      primaryColorSuppl: "#0061CE"
      // 补充主色
    }
  };
}
function ei(e) {
  e.registerHandler(l.Export, {
    run: async (t, a) => {
      await t.doExport("exportDocument");
    },
    refresh: /* @__PURE__ */ new Set([P.Init, P.ExportReady])
  }), e.registerHandler(l.ExportPDF, {
    run: async (t, a) => {
      await t.doExport("exportPDF");
    },
    refresh: /* @__PURE__ */ new Set([P.ExportReady])
  }), e.registerRefresher(l.Export, (t) => {
    t.canRefreshCommand(l.Export) && t.store.commit("command/setEnabled", {
      cmd: l.Export,
      enabled: !0
    });
  }), e.registerRefresher(l.ExportPDF, (t) => {
    t.canRefreshCommand(l.ExportPDF) && t.store.commit("command/setEnabled", {
      cmd: l.ExportPDF,
      enabled: !1
    });
  });
}
function ti(e) {
  e.registerHandler(l.Open, {
    run: (t, a) => t.openFile(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.Open, (t) => {
    t.canRefreshCommand(l.Open) && t.store.commit("command/setEnabled", {
      cmd: l.Open,
      enabled: !0
    });
  });
}
function ai(e) {
  e.registerHandler(l.Zoom, {
    run: (t, a) => t.setZoom(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init, P.ZoomChange])
  }), e.registerRefresher(l.Zoom, (t) => {
    t.canRefreshCommand(l.Zoom) && (t.store.commit("command/setState", {
      cmd: l.Zoom,
      ui: {
        value: t.api.getZoom()
      }
    }), t.store.commit("command/setEnabled", {
      cmd: l.Zoom,
      enabled: !0
    }));
  });
}
function li(e) {
  e.registerHandler(l.AutoZoom, {
    run: (t, a) => t.autoZoom(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.AutoZoom, (t) => {
    t.canRefreshCommand(l.AutoZoom) && t.store.commit("command/setEnabled", {
      cmd: l.AutoZoom,
      enabled: !0
    });
  });
}
function ni(e) {
  e.registerHandler(l.Play, {
    run: (t, a) => t.doPlay(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function oi(e) {
  e.registerHandler(l.ShowHideSlide, {
    run: (t, a) => t.doShowHideSlide(a.value),
    refresh: /* @__PURE__ */ new Set([P.SelectionChange])
  });
}
function ii(e) {
  e.registerHandler(l.PlaySlideShow, {
    run: (t, a) => t.playSlideShow(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function ri(e) {
  e.registerHandler(l.SetScreen, {
    run: (t, a) => t.setScreen(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function si(e) {
  e.registerHandler(l.EndSlideShow, {
    run: (t, a) => t.endSlideShow(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function di(e) {
  e.registerHandler(l.GoToPage, {
    run: (t, a) => t.goToPage(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GoToPage, (t) => {
    t.canRefreshCommand(l.GoToPage) && t.store.commit("command/setEnabled", {
      cmd: l.GoToPage,
      enabled: !0
    });
  });
}
function mi(e) {
  e.registerHandler(l.NewSlide, {
    run: (t, a) => t.newSlide(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.NewSlide, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.NewSlide,
      enabled: !0
    });
  });
}
function hi(e) {
  e.registerHandler(l.DeleteSlide, {
    run: (t, a) => t.deleteSlide(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.DeleteSlide, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.DeleteSlide,
      enabled: !0
    });
  });
}
function ui(e) {
  e.registerHandler(l.InsertLayout, {
    run: (t, a) => t.insertLayout(a.value),
    refresh: /* @__PURE__ */ new Set([P.LayoutSetChange])
  });
}
function ci(e) {
  e.registerHandler(l.ResetSlide, {
    run: (t, a) => t.resetSlide(),
    refresh: /* @__PURE__ */ new Set([P.LayoutSetChange])
  });
}
function pi(e) {
  e.registerHandler(l.Section, {
    run: (t, a) => t.setSection(a.value)
  });
}
function vi(e) {
  e.registerHandler(l.Bold, {
    run: (t, a) => t.setBold(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function gi(e) {
  e.registerHandler(l.Underline, {
    run: (t, a) => t.setUnderline(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function fi(e) {
  e.registerHandler(l.Strikeout, {
    run: (t, a) => {
      t.setStrikeThrough(!!a.value);
    },
    refresh: /* @__PURE__ */ new Set([])
  });
}
function bi(e) {
  e.registerHandler(l.Italic, {
    run: (t, a) => t.setItalic(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function wi(e) {
  e.registerHandler(l.FontSize, {
    run: (t, a) => t.setFontSize(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Mi(e) {
  e.registerHandler(l.DecreaseFontSize, {
    run: (t, a) => t.setDecreaseFontSize(),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Si(e) {
  e.registerHandler(l.IncreaseFontSize, {
    run: (t, a) => t.setIncreaseFontSize(),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function yi(e) {
  e.registerHandler(l.FontColor, {
    run: (t, a) => t.setFontColor(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function ki(e) {
  e.registerHandler(l.HeightLightColor, {
    run: (t, a) => t.setHighlightColor(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function xi(e) {
  e.registerHandler(l.AlignHorizontal, {
    run: (t, a) => t.setAlignHorizontalUI(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Zi(e) {
  e.registerHandler(l.AlignVertical, {
    run: (t, a) => t.setAlignVerticalUI(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Hi(e) {
  e.registerHandler(l.AlignText, {
    run: (t, a) => t.setAlignTextUI(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Vi(e) {
  e.registerHandler(l.LineSpacing, {
    run: (t, a) => t.setLineSpacingUI(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Ci(e) {
  e.registerHandler(l.TextDirection, {
    run: (t, a) => t.setTextDirectionUI(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Di(e) {
  e.registerHandler(l.ParagraphSetting, {
    run: (t, a) => t.setParagraphSetting(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Ai(e) {
  e.registerHandler(l.FontName, {
    run: (t, a) => t.setFontName(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Bi(e) {
  e.registerHandler(l.Undo, {
    run: (t) => t.undo(),
    refresh: /* @__PURE__ */ new Set([P.UndoRedoChange])
  }), e.registerRefresher(l.Undo, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.Undo,
      enabled: t.api.canUndo()
    });
  });
}
function Ni(e) {
  e.registerHandler(l.Redo, {
    run: (t) => t.redo(),
    refresh: /* @__PURE__ */ new Set([P.UndoRedoChange])
  }), e.registerRefresher(l.Redo, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.Redo,
      enabled: t.api.canRedo()
    });
  });
}
function Ri(e) {
  e.registerHandler(l.GetLayoutList, {
    run: (t, a) => {
      Ti(e, a.value);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetLayoutList, (t) => {
    t.canRefreshCommand(l.GetLayoutList) && t.store.commit("command/setEnabled", {
      cmd: l.GetLayoutList,
      enabled: !0
    });
  });
}
function Ti(e, t) {
  const a = e.api.getLayoutList(t);
  e.store.commit("file/setSlideLayoutList", a);
}
function Pi(e) {
  e.registerHandler(l.SlideOptions, {
    run: (t, a) => t.doSlideOperations(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.SlideOptions, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.SlideOptions,
      enabled: !0
    });
  });
}
function Li(e) {
  e.registerHandler(l.NormalView, {
    run: (t, a) => t.setChangeView(T.NormalView),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Ii(e) {
  e.registerHandler(l.SlideSorter, {
    run: (t, a) => t.setChangeView(T.SlideSorter),
    refresh: /* @__PURE__ */ new Set(["ViewChange"])
  });
}
function Ei(e) {
  e.registerHandler(l.NotesPage, {
    run: (t, a) => t.setChangeView(T.NotesPage),
    refresh: /* @__PURE__ */ new Set(["ViewChange"])
  });
}
function Fi(e) {
  e.registerHandler(l.ReadingView, {
    run: (t, a) => t.setChangeView(T.ReadingView),
    refresh: /* @__PURE__ */ new Set(["ViewChange"])
  });
}
function zi(e) {
  e.registerHandler(l.SlideMaster, {
    run: (t, a) => t.setChangeView(T.SlideMaster),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Oi(e) {
  e.registerHandler(l.HandoutMaster, {
    run: (t, a) => t.setChangeView(T.HandoutMaster),
    refresh: /* @__PURE__ */ new Set(["ViewChange"])
  });
}
function ji(e) {
  e.registerHandler(l.NotesMaster, {
    run: (t, a) => t.setChangeView(T.NotesMaster),
    refresh: /* @__PURE__ */ new Set(["ViewChange"])
  });
}
function Ui(e) {
  e.registerHandler(l.SetViewSetting, {
    run: (t, a) => {
      if (a.type === te.SET)
        t.setViewSetting(a.value);
      else if (a.type === te.GET) {
        const n = e.api.getViewSetting();
        e.store.commit("command/setState", { ui: { value: n }, cmd: l.SetViewSetting });
      }
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.SetViewSetting, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.SetViewSetting,
      enabled: !0
    });
  });
}
function Gi(e) {
  e.registerHandler(l.GetPaperSizeOption, {
    run: (t, a) => {
      const n = t.getPaperSizeOption();
      e.store.commit("command/setState", { ui: { value: n }, cmd: l.GetPaperSizeOption });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.SetViewSetting, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetPaperSizeOption,
      enabled: !0
    });
  });
}
function Wi(e) {
  e.registerHandler(l.Paste, {
    run: (t, a) => t.setPaste(a.value)
  });
}
function Qi(e) {
  e.registerHandler(l.Cut, {
    run: (t, a) => t.setCut(),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Ki(e) {
  e.registerHandler(l.Copy, {
    run: (t, a) => t.setCopy(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Ji(e) {
  e.registerHandler(l.FormatPaint, {
    run: (t, a) => t.setFormatPaint(a.value.isLock, a.value.isActive),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function qi(e) {
  e.registerHandler(l.ClearAllFormatting, {
    run: (t, a) => t.clearAllFormatting(),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Yi(e) {
  e.registerHandler(l.Bullet, {
    run: (t, a) => t.setBullet(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Xi(e) {
  e.registerHandler(l.Numbering, {
    run: (t, a) => t.setNumbering(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function _i(e) {
  e.registerHandler(l.GetBulletList, {
    run: (t, a) => {
      $i(e);
    },
    refresh: /* @__PURE__ */ new Set([])
  }), e.registerRefresher(l.GetBulletList, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetBulletList,
      enabled: !0
    });
  });
}
function $i(e) {
  const t = e.api.getBulletList();
  e.store.commit("command/setBulletList", t);
}
function e0(e) {
  e.registerHandler(l.GetNumberingList, {
    run: (t, a) => {
      t0(e);
    },
    refresh: /* @__PURE__ */ new Set([])
  }), e.registerRefresher(l.GetNumberingList, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetNumberingList,
      enabled: !0
    });
  });
}
function t0(e) {
  const t = e.api.getNumberingList();
  e.store.commit("command/setNumberingList", t);
}
function a0(e) {
  e.registerHandler(l.DecreaseListLevel, {
    run: (t, a) => t.setListLevelUI(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function l0(e) {
  e.registerHandler(l.IncreaseListLevel, {
    run: (t, a) => t.setListLevelUI(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function n0(e) {
  e.registerHandler(l.GetShapeTypeList, {
    run: (t, a) => {
      const n = e.api.getShapeTypeList();
      e.store.commit("command/setShapeTypeList", n);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetShapeTypeList, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetShapeTypeList,
      enabled: !0
    });
  });
}
function o0(e) {
  e.registerHandler(l.InsertShape, {
    run: (t, a) => t.insertShape(a.value, a.isLock),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function i0(e) {
  e.registerHandler(l.InsertTextBox, {
    run: (t, a) => t.insertTextBox(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function r0(e) {
  e.registerHandler(l.InsertPicture, {
    run: (t, a) => t.insertPicture(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function s0(e) {
  e.registerHandler(l.InsertTable, {
    run: (t, a) => t.insertTable(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function d0(e) {
  e.registerHandler(l.InsertVideo, {
    run: (t, a) => t.insertVideo(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function m0(e) {
  e.registerHandler(l.InsertAudio, {
    run: (t, a) => t.insertAudio(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function h0(e) {
  e.registerHandler(l.InsertFormula, {
    run: (t, a) => t.insertFormula(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function u0(e) {
  e.registerHandler(l.InsertSymbol, {
    run: (t, a) => t.insertSymbol(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function c0(e) {
  e.registerHandler(l.InsertHeaderFooter, {
    run: (t, a) => t.insertHeaderFooter(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.InsertHeaderFooter, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.InsertHeaderFooter,
      enabled: !0
    });
  });
}
function p0(e) {
  e.registerHandler(l.InsertComment, {
    run: (t, a) => t.insertComment(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.InsertComment, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.InsertComment,
      enabled: !0
    });
  });
}
function v0(e) {
  e.registerHandler(l.InsertLink, {
    run: (t, a) => t.insertLink(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function g0(e) {
  e.registerHandler(l.InsertAccessory, {
    run: (t, a) => t.insertAccessory(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.InsertAccessory, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.InsertAccessory,
      enabled: !0
    });
  });
}
function f0(e) {
  e.registerHandler(l.SlideMasterInsert, {
    run: (t, a) => t.slideMasterInsert(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.SlideMasterInsert, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.SlideMasterInsert,
      enabled: !0
    });
  });
}
function b0(e) {
  e.registerHandler(l.SlideMasterInsertLayout, {
    run: (t, a) => t.slideMasterInsertLayout(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function w0(e) {
  e.registerHandler(l.SlideMasterInsertPlaceHolder, {
    run: (t, a) => t.slideMasterInsertPlaceHolder(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function M0(e) {
  e.registerHandler(l.SlideMasterDelete, {
    run: (t, a) => t.slideMasterDelete(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function S0(e) {
  e.registerHandler(l.SlideMasterRename, {
    run: (t, a) => {
      if (a.type === te.GET) {
        const n = t.getCurrentLayoutAndMasterName();
        e.store.commit("command/setState", { ui: { value: n }, cmd: l.SlideMasterRename }), e.store.commit("command/setRunning", { cmd: l.SlideMasterRename, running: !1 });
      } else a.type === te.SET && t.slideMasterRename(a.value.name);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function y0(e) {
  e.registerHandler(l.SlideMasterPreserve, {
    run: (t, a) => t.slideMasterPreserve(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function k0(e) {
  e.registerHandler(l.SlideMasterLayout, {
    run: (t, a) => t.slideMasterLayout(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function x0(e) {
  e.registerHandler(l.SlideGetPlaceholder, {
    run: (t, a) => {
      const n = e.api.slideGetPlaceholder();
      e.store.commit("command/setState", { ui: { value: n }, cmd: l.SlideGetPlaceholder });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.SlideGetPlaceholder, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.SlideGetPlaceholder,
      enabled: !0
    });
  });
}
function Z0(e) {
  e.registerHandler(l.Close, {
    run: (t, a) => {
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.Close, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.Close,
      enabled: !0
    });
  });
}
function H0(e) {
  e.registerHandler(l.NotesPageDirection, {
    run: (t, a) => {
      if (a.type === te.SET)
        t.notesPageDirection(a.value);
      else if (a.type === te.GET) {
        const n = e.api.getNotesPageDirection();
        e.store.commit("command/setState", { ui: { value: n }, cmd: l.NotesPageDirection });
      }
    },
    refresh: /* @__PURE__ */ new Set([P.Init, P.UndoRedoChange])
  }), e.registerRefresher(l.NotesPageDirection, (t) => {
    if (!t.pptReady) return;
    t.store.commit("command/setEnabled", {
      cmd: l.NotesPageDirection,
      enabled: !0
    });
    const a = t.api.getNotesPageDirection();
    t.store.commit("command/setState", { ui: { value: a }, cmd: l.NotesPageDirection });
  });
}
function V0(e) {
  e.registerHandler(l.NotesSlideSize, {
    run: (t, a) => {
      if (a.type === te.GET) {
        const n = e.api.getNotesSlideSize();
        e.store.commit("command/setState", { ui: { value: n.oldSizeType }, cmd: l.NotesSlideSize });
      } else a.type === te.SET && t.notesSlideSize(a.value, a.viewName);
    },
    refresh: /* @__PURE__ */ new Set([P.Init, P.UndoRedoChange])
  }), e.registerRefresher(l.NotesSlideSize, (t) => {
    if (!t.pptReady) return;
    t.store.commit("command/setEnabled", {
      cmd: l.NotesSlideSize,
      enabled: !0
    });
    const a = t.api.getNotesSlideSize();
    t.store.commit("command/setState", { ui: { value: a.oldSizeType }, cmd: l.NotesSlideSize });
  });
}
function C0(e) {
  e.registerHandler(l.NotesSlidePlaceholder, {
    run: (t, a) => {
      if (a.type === te.SET)
        t.notesSlidePlaceholder(a.value);
      else if (a.type === te.GET) {
        const n = e.api.getNotesSlidePlaceholder();
        e.store.commit("command/setState", { ui: { value: n }, cmd: l.NotesSlidePlaceholder });
      }
    },
    refresh: /* @__PURE__ */ new Set([P.Init, P.UndoRedoChange])
  }), e.registerRefresher(l.NotesSlidePlaceholder, (t) => {
    if (!t.pptReady) return;
    t.store.commit("command/setEnabled", {
      cmd: l.NotesSlidePlaceholder,
      enabled: !0
    });
    const a = t.api.getNotesSlidePlaceholder();
    t.store.commit("command/setState", { ui: { value: a }, cmd: l.NotesSlidePlaceholder });
  });
}
function D0(e) {
  e.registerHandler(l.SetNotesSlideSizeOption, {
    run: (t, a) => {
      if (a.type === te.SET)
        t.setNotesSlideSizeSetting(a.value, a.viewName);
      else if (a.type === te.GET) {
        const n = e.api.getNotesSlideSizeSetting();
        e.store.commit("command/setState", { ui: { value: n }, cmd: l.SetNotesSlideSizeOption });
      }
    },
    refresh: /* @__PURE__ */ new Set([P.Init, P.UndoRedoChange])
  }), e.registerRefresher(l.SetNotesSlideSizeOption, (t) => {
    if (!t.pptReady) return;
    t.store.commit("command/setEnabled", {
      cmd: l.SetNotesSlideSizeOption,
      enabled: !0
    });
    const a = t.api.getNotesSlideSizeSetting();
    t.store.commit("command/setState", { ui: { value: a }, cmd: l.SetNotesSlideSizeOption });
  });
}
function A0(e) {
  e.registerHandler(l.NotesLayout, {
    run: (t, a) => {
      if (a.type === te.SET)
        t.setNotesLayout(a.value);
      else if (a.type === te.GET) {
        const n = e.api.getNotesLayout();
        e.store.commit("command/setState", { ui: { value: n }, cmd: l.NotesLayout });
      }
    },
    refresh: /* @__PURE__ */ new Set([P.Init, P.UndoRedoChange])
  }), e.registerRefresher(l.NotesLayout, (t) => {
    if (!t.pptReady) return;
    t.store.commit("command/setEnabled", {
      cmd: l.NotesLayout,
      enabled: !0
    });
    const a = t.api.getNotesLayout();
    t.store.commit("command/setState", { ui: { value: a }, cmd: l.NotesLayout });
  });
}
function B0(e) {
  e.registerHandler(l.HandoutMasterPageDirection, {
    run: (t, a) => t.handoutMasterPageDirection(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.HandoutMasterPageDirection, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.HandoutMasterPageDirection,
      enabled: !0
    });
  });
}
function N0(e) {
  e.registerHandler(l.HandoutMasterSlideSize, {
    run: (t, a) => t.handoutMasterSlideSize(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.HandoutMasterSlideSize, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.HandoutMasterSlideSize,
      enabled: !0
    });
  });
}
function R0(e) {
  e.registerHandler(l.HandoutSlidePerPage, {
    run: (t, a) => t.handoutSlidePerPage(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.HandoutSlidePerPage, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.HandoutSlidePerPage,
      enabled: !0
    });
  });
}
function T0(e) {
  e.registerHandler(l.HandoutMasterSlidePlaceholder, {
    run: (t, a) => {
      if (a.type === te.SET)
        t.handoutMasterSlidePlaceholder(a.value);
      else if (a.type === te.GET) {
        const n = e.api.getHandoutMasterSlidePlaceholder();
        e.store.commit("command/setState", { ui: { value: n }, cmd: l.HandoutMasterSlidePlaceholder });
      }
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.HandoutMasterSlidePlaceholder, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.HandoutMasterSlidePlaceholder,
      enabled: !0
    });
  });
}
function P0(e) {
  e.registerHandler(l.ShapeEditShape, {
    run: (t, a) => t.editShape(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeEditShape, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeEditShape,
      enabled: !0
    });
  });
}
function L0(e) {
  e.registerHandler(l.ShapeEditVertex, {
    run: (t, a) => t.editVertex(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeEditVertex, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeEditVertex,
      enabled: !0
    });
  });
}
function I0(e) {
  e.registerHandler(l.ShapeMerge, {
    run: (t, a) => t.mergeShape(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function E0(e) {
  e.registerHandler(l.ShapeFill, {
    run: (t, a) => t.setShapeFill(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeFill, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeFill,
      enabled: !0
    });
  });
}
function F0(e) {
  e.registerHandler(l.ShapeStroke, {
    run: (t, a) => t.setShapeStroke(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeStroke, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeStroke,
      enabled: !0
    });
  });
}
function z0(e) {
  e.registerHandler(l.ShapeSetWidth, {
    run: (t, a) => t.setShapeWidth(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeSetWidth, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeSetWidth,
      enabled: !0
    });
  });
}
function O0(e) {
  e.registerHandler(l.ShapeSetHeight, {
    run: (t, a) => t.setShapeHeight(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeSetHeight, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeSetHeight,
      enabled: !0
    });
  });
}
function j0(e) {
  e.registerHandler(l.ShapeGroup, {
    run: (t, a) => t.groupShape(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeGroup, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeGroup,
      enabled: !0
    });
  });
}
function U0(e) {
  e.registerHandler(l.ShapeRotate, {
    run: (t, a) => t.rotateShape(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeRotate, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeRotate,
      enabled: !0
    });
  });
}
function G0(e) {
  e.registerHandler(l.ShapeAlign, {
    run: (t, a) => t.alignShape(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeAlign, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeAlign,
      enabled: !0
    });
  });
}
function W0(e) {
  e.registerHandler(l.GetShapeAlign, {
    run: (t, a) => {
      const n = e.store.getters["command/alignTarget"];
      e.store.commit("command/setState", { ui: { value: n }, cmd: l.ShapeAlign });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetShapeAlign, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetShapeAlign,
      enabled: !0
    });
  });
}
function Q0(e) {
  e.registerHandler(l.ShapeBringToFront, {
    run: (t, a) => {
      t.bringToFront(a.value);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeBringToFront, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeBringToFront,
      enabled: !0
    });
  });
}
function K0(e) {
  e.registerHandler(l.ShapeSendToBack, {
    run: (t, a) => t.sendToBack(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ShapeSendToBack, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ShapeSendToBack,
      enabled: !0
    });
  });
}
function J0(e) {
  e.registerHandler(l.ArrangeGroupMenu, {
    run: (t, a) => {
      t.selectAll();
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function q0(e) {
  e.registerHandler(l.Shadow, {
    run: (t, a) => t.setShadow(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Y0(e) {
  e.registerHandler(l.FontSetting, {
    run: (t, a) => t.setFontSetting(a.value),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function X0(e) {
  e.registerHandler(l.Superscript, {
    run: (t, a) => {
      t.setSuperscript(a.value === !0 ? !0 : null);
    },
    refresh: /* @__PURE__ */ new Set([])
  });
}
function _0(e) {
  e.registerHandler(l.Subscript, {
    run: (t, a) => t.setSubscript(a.value === !0 ? !1 : null),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function $0(e) {
  e.registerHandler(l.RightShapeSetSize, {
    run: (t, a) => t.setShapeSizeProperty(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.RightShapeSetSize, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.RightShapeSetSize,
      enabled: !0
    });
  });
}
function er(e) {
  e.registerHandler(l.RightShapeSetPosition, {
    run: (t, a) => t.setShapePositionProperty(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.RightShapeSetPosition, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.RightShapeSetPosition,
      enabled: !0
    });
  });
}
function tr(e) {
  e.registerHandler(l.RightShapeSetTextBox, {
    run: (t, a) => t.setTextBoxProperty(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.RightShapeSetTextBox, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.RightShapeSetTextBox,
      enabled: !0
    });
  });
}
function ar(e) {
  e.registerHandler(l.RightResetPictureSize, {
    run: (t, a) => t.resetPictureSize(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.RightResetPictureSize, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.RightResetPictureSize,
      enabled: !0
    });
  });
}
function lr(e) {
  e.registerHandler(l.GetDateTimeList, {
    run: (t, a) => {
      let n = t.getDateTimeList(a.value || "zh-CN");
      n = n.reduce((o, r) => {
        let i = o.find((m) => m.label == r.label);
        return i ? i.keys.push(r.value) : o.push({ ...r, keys: [r.value] }), o;
      }, []), e.store.commit("command/setState", {
        cmd: l.GetDateTimeList,
        ui: { value: n }
      });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetDateTimeList, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetDateTimeList,
      enabled: !0
    });
  });
}
function nr(e) {
  e.registerHandler(l.GetNotesHandoutDateTimeList, {
    run: (t, a) => {
      let n = t.getNotesHandoutDateTimeList(a.value || "zh-CN");
      n = n.reduce((o, r) => {
        let i = o.find((m) => m.label == r.label);
        return i ? i.keys.push(r.value) : o.push({ ...r, keys: [r.value] }), o;
      }, []), e.store.commit("command/setState", {
        cmd: l.GetNotesHandoutDateTimeList,
        ui: { value: n }
      });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetNotesHandoutDateTimeList, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetNotesHandoutDateTimeList,
      enabled: !0
    });
  });
}
function or(e) {
  e.registerHandler(l.GetSlideLayoutData, {
    run: (t, a) => {
      let n = t.getSlideLayoutData();
      e.store.commit("command/setState", {
        cmd: l.GetSlideLayoutData,
        ui: { value: n }
      });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetSlideLayoutData, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetSlideLayoutData,
      enabled: !0
    });
  });
}
function ir(e) {
  e.registerHandler(l.GetNotesHandoutData, {
    run: (t, a) => {
      let n = t.getNotesHandoutData();
      e.store.commit("command/setState", {
        cmd: l.GetNotesHandoutData,
        ui: { value: n }
      });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetNotesHandoutData, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetNotesHandoutData,
      enabled: !0
    });
  });
}
function rr(e) {
  e.registerHandler(l.GetPixelRatio, {
    run: (t, a) => {
      let n = t.getPixelRatio();
      e.store.commit("command/setState", {
        cmd: l.GetPixelRatio,
        ui: { value: n }
      });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.GetPixelRatio, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.GetPixelRatio,
      enabled: !0
    });
  });
}
function sr(e) {
  e.registerHandler(l.SetHeaderFooter, {
    run: (t, a) => {
      if (a.type === te.SET)
        return t.setHeaderFooter(a.value);
      if (a.type === te.GET) {
        let n = t.getHeaderFooter();
        e.store.commit("command/setState", {
          cmd: l.SetHeaderFooter,
          ui: { value: n }
        });
      }
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.SetHeaderFooter, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.SetHeaderFooter,
      enabled: !0
    });
  });
}
function dr(e) {
  e.registerHandler(l.CommentUpdate, {
    run: (t, a) => {
      const n = [he.COMMENT_ADD_REPLY, he.COMMENT_CREATE, he.COMMENT_DELETE, he.COMMENT_UPDATE, he.COMMENT_LIKE, he.COMMENT_RESOLVE];
      e.isReadOnly() && n.includes(a.value.type) || t.commentUpdate(a.value);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function mr(e) {
  e.registerHandler(l.DeleteComment, {
    run: (t, a) => {
      if (a.type === te.GET) {
        let n = t.getDeleteCommentDisabled();
        e.store.commit("command/setState", {
          cmd: l.DeleteComment,
          ui: { value: n }
        });
      } else a.type === te.SET && t.deleteComment(a.value);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function hr(e) {
  e.registerHandler(l.NextComment, {
    run: (t, a) => t.nextComment(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function ur(e) {
  e.registerHandler(l.PreviousComment, {
    run: (t, a) => t.previousComment(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function cr(e) {
  e.registerHandler(l.ShowHideComment, {
    run: (t, a) => {
      a.type === te.GET || a.type === te.SET && t.showHideComment(a.value);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function pr(e) {
  e.registerHandler(l.ShowHideCommentFlag, {
    run: (t, a) => {
      a.type === te.GET || a.type === te.SET && t.showHideCommentFlag(a.value);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function vr(e) {
  e.registerHandler(l.SearchReplaceWord, {
    run: (t, a) => {
      if (!a) {
        e.store.commit("file/setShowFindDialog", !0);
        return;
      }
      const n = a.value;
      if (!n) return;
      switch (n.action) {
        case pt.SEARCH:
          t.searchWord(n.val), t.searchNext(!1);
          break;
        case pt.NEXT:
          t.searchNext(!0);
          break;
        case pt.PREV:
          t.searchPrevious();
          break;
        case pt.FOCUS_EDITOR:
          t.focusEditor();
          break;
      }
      const o = t.searchStatusInfo();
      e.store.commit("command/setState", {
        cmd: l.SearchReplaceWord,
        ui: {
          value: {
            countNum: o.currentIndex,
            totalCount: o.totalCount
          }
        }
      });
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.SearchReplaceWord, (t) => {
    t.canRefreshCommand(l.SearchReplaceWord) && t.store.commit("command/setEnabled", {
      cmd: l.SearchReplaceWord,
      enabled: !0
    });
  });
}
function gr(e) {
  e.registerHandler(l.TableDelete, {
    run: (t, a) => {
      if (a.type === te.GET) {
        let n = t.getTableDeleteType();
        e.store.commit("command/setRunning", {
          cmd: l.TableDelete,
          running: !1
        }), e.store.commit("command/setState", {
          cmd: l.TableDelete,
          ui: {
            value: n
          }
        });
      } else a.type === te.SET && t.deleteTable(a);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.TableDelete, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.TableDelete,
      enabled: !0
    });
  });
}
function fr(e) {
  e.registerHandler(l.InsertRow, {
    run: (t, a) => t.insertRow(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function br(e) {
  e.registerHandler(l.InsertColumn, {
    run: (t, a) => t.insertColumn(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function wr(e) {
  e.registerHandler(l.IncreaseLineSpacing, {
    run: (t, a) => t.setIncreaseLineSpacing(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Mr(e) {
  e.registerHandler(l.ReduceLineSpacing, {
    run: (t, a) => t.setReduceLineSpacing(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Sr(e) {
  e.registerHandler(l.CellMargin, {
    run: (t, a) => {
      if (a.type === te.GET) {
        let n = t.getCellMargin();
        e.store.commit("command/setRunning", {
          cmd: l.CellMargin,
          running: !1
        }), e.store.commit("command/setState", {
          cmd: l.CellMargin,
          ui: {
            value: n
          }
        });
      } else a.type === te.SET && t.setCellMargin(a.value);
    },
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.CellMargin, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.CellMargin,
      enabled: !0
    });
  });
}
function yr(e) {
  e.registerHandler(l.MergeCells, {
    run: (t, a) => t.mergeCells(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function kr(e) {
  e.registerHandler(l.SplitCells, {
    run: (t, a) => t.splitCells(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function xr(e) {
  e.registerHandler(l.EqualRowHeight, {
    run: (t, a) => t.equalRowHeight(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Zr(e) {
  e.registerHandler(l.EqualColumnWidth, {
    run: (t, a) => t.equalColumnWidth(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Hr(e) {
  e.registerHandler(l.ColWidth, {
    run: (t, a) => t.setColWidth(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.ColWidth, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.ColWidth,
      enabled: !0
    });
  });
}
function Vr(e) {
  e.registerHandler(l.RowHeight, {
    run: (t, a) => t.setRowHeight(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.RowHeight, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.RowHeight,
      enabled: !0
    });
  });
}
function Cr(e) {
  e.registerHandler(l.TableSelect, {
    run: (t, a) => t.setTableSelect(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.TableSelect, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.TableSelect,
      enabled: !0
    });
  });
}
function Dr(e) {
  e.registerHandler(l.TableFill, {
    run: (t, a) => t.setTableFill(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.TableFill, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.TableFill,
      enabled: !0
    });
  });
}
function Ar(e) {
  e.registerHandler(l.TableFillColor, {
    run: (t, a) => t.setTableFillColor(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  }), e.registerRefresher(l.TableFillColor, (t) => {
    t.pptReady && t.store.commit("command/setEnabled", {
      cmd: l.TableFillColor,
      enabled: !0
    });
  });
}
function Br(e) {
  e.registerHandler(l.TableBorderStroke, {
    run: (t, a) => t.setTableBorderStroke(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Nr(e) {
  e.registerHandler(l.TableStrokeColor, {
    run: (t, a) => t.setTableStrokeColor(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Rr(e) {
  e.registerHandler(l.TableBorderSize, {
    run: (t, a) => t.setTableBorderSize(a.value),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Tr(e) {
  e.registerHandler(l.TableBorderType, {
    run: (t, a) => t.setTableBorderType(a),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Pr(e) {
  e.registerHandler(l.ClearTableStyle, {
    run: (t, a) => t.clearTableStyle(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Lr(e) {
  e.registerHandler(l.ExitTextEdit, {
    run: (t, a) => t.exitTextEdit(),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Ir(e) {
  e.registerHandler(l.ShapeEditText, {
    run: (t, a) => t.shapeEditText(),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function Er(e) {
  e.registerHandler(l.ShapeDelete, {
    run: (t, a) => t.deleteShape(),
    refresh: /* @__PURE__ */ new Set([P.Init])
  });
}
function Fr() {
  const e = le(se);
  Z0(e), ti(e), ei(e), ai(e), li(e), ni(e), di(e), mi(e), hi(e), Bi(e), Ni(e), vi(e), q0(e), gi(e), fi(e), bi(e), wi(e), Mi(e), Si(e), yi(e), ki(e), xi(e), Zi(e), Hi(e), Vi(e), Ci(e), l0(e), a0(e), X0(e), _0(e), Ai(e), Ri(e), Pi(e), Li(e), Ii(e), Ei(e), Fi(e), zi(e), Oi(e), ji(e), ui(e), ci(e), pi(e), Wi(e), Qi(e), Ki(e), Ji(e), qi(e), Yi(e), Xi(e), _i(e), e0(e), Y0(e), Di(e), J0(e), Lr(e), h0(e), u0(e), d0(e), m0(e), s0(e), r0(e), o0(e), i0(e), c0(e), p0(e), v0(e), g0(e), A0(e), f0(e), b0(e), w0(e), y0(e), M0(e), S0(e), x0(e), k0(e), Ui(e), Gi(e), H0(e), V0(e), C0(e), D0(e), B0(e), N0(e), R0(e), T0(e), P0(e), L0(e), I0(e), E0(e), F0(e), j0(e), U0(e), G0(e), Q0(e), K0(e), z0(e), O0(e), n0(e), W0(e), $0(e), er(e), tr(e), ar(e), lr(e), nr(e), or(e), ir(e), rr(e), sr(e), dr(e), mr(e), hr(e), ur(e), cr(e), pr(e), vr(e), oi(e), gr(e), fr(e), br(e), wr(e), Mr(e), Sr(e), yr(e), kr(e), xr(e), Zr(e), Vr(e), Hr(e), Cr(e), Dr(e), Ar(e), Br(e), Nr(e), Rr(e), Tr(e), Pr(e), Er(e), Ir(e), ii(e), ri(e), si(e);
}
var oe = /* @__PURE__ */ ((e) => (e.MM_TO_CM = "mm_TO_cm", e.NUMBER_TO_PERCENT = "number_TO_percent", e.CM_TO_MM = "cm_TO_mm", e.PERCENT_TO_NUMBER = "percent_TO_number", e))(oe || {});
function ie(e, t) {
  switch (t) {
    case "mm_TO_cm":
      return Ta(e, 1);
    case "percent_TO_number":
      return Ta(e, 2);
    case "cm_TO_mm":
      return Pa(e, 1);
    case "number_TO_percent":
      return Pa(e, 2);
    default:
      return e;
  }
}
function Ta(e, t) {
  let a = String(e), n = "";
  if (a.startsWith("-") && (n = "-", a = a.slice(1)), a.indexOf(".") !== -1) {
    let [r, i] = a.split(".");
    return r === void 0 && (r = ""), r.length < t && (r = "0".repeat(t - r.length) + r), r = r.slice(0, -t) + "." + r.slice(-t), Number(n + r + i);
  } else
    return a.length < t && (a = "0".repeat(t - a.length) + a), +(n + a.slice(0, -t) + "." + a.slice(-t));
}
function Pa(e, t) {
  let a = String(e), n = "";
  if (a.startsWith("-") && (n = "-", a = a.slice(1)), a.indexOf(".") !== -1) {
    let [r, i] = a.split(".");
    return i === void 0 && (i = ""), i.length < t && (i += "0".repeat(t - i.length)), i = i.slice(0, t) + "." + i.slice(t), Number(n + r + i);
  } else
    return Number(n + a + "0".repeat(t));
}
const zr = { style: { position: "relative" } }, Ie = /* @__PURE__ */ $({
  __name: "NumberInput",
  props: /* @__PURE__ */ Oe({
    width: { default: 120 },
    step: { default: 1 },
    disabled: { type: Boolean, default: !1 },
    min: { default: void 0 },
    max: { default: void 0 },
    precision: { default: 0 },
    allowString: { type: Boolean, default: !1 },
    unit: { default: "%" },
    tooltip: {}
  }, {
    modelValue: { default: 0 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Oe(["blur"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const a = Fe(e, "modelValue"), n = t, o = R(!1), r = R(void 0), i = e, m = R(null), p = j({
      get() {
        return m.value !== null ? m.value : a.value;
      },
      set(x) {
        typeof x == "string" ? m.value = x === "" ? null : x : typeof x == "number" && !isNaN(x) && b(x);
      }
    });
    function h() {
      o.value = !0;
    }
    function b(x) {
      if (o.value) {
        a.value = d(x), m.value = null, o.value = !1, n("blur");
        return;
      }
      const w = a.value ?? 0, f = x < w, y = Math.round(w / i.step) * i.step;
      if (Math.abs(w - y) > 1e-10) {
        const M = f ? Math.floor(w / i.step) * i.step : Math.ceil(w / i.step) * i.step;
        a.value = d(M);
      } else
        a.value = d(x);
      m.value = null, n("blur");
    }
    function d(x) {
      return i.min !== void 0 && x < i.min ? i.min : i.max !== void 0 && x >= i.max ? (r.value = i.max, i.max) : (r.value = void 0, x);
    }
    function k(x) {
      return x === null ? "" : `${x.toFixed(i.precision)}`;
    }
    return q(a, () => {
      m.value = null;
    }), (x, w) => (D(), O("div", zr, [
      e.tooltip ? (D(), X(Z(Lt), { key: 0 }, {
        trigger: v(() => [
          s(Z(Dt), {
            value: p.value,
            "onUpdate:value": w[0] || (w[0] = (f) => p.value = f),
            class: "unit-input",
            format: k,
            disabled: e.disabled,
            size: "small",
            "button-placement": "both",
            step: e.step,
            min: e.min,
            max: r.value,
            precision: e.precision,
            onInput: h,
            style: ve({ width: e.width + "px" })
          }, {
            suffix: v(() => [
              ae(U(e.unit), 1)
            ]),
            _: 1
          }, 8, ["value", "disabled", "step", "min", "max", "precision", "style"])
        ]),
        default: v(() => [
          ae(" " + U(e.tooltip), 1)
        ]),
        _: 1
      })) : (D(), X(Z(Dt), {
        key: 1,
        value: p.value,
        "onUpdate:value": w[1] || (w[1] = (f) => p.value = f),
        class: "unit-input",
        format: k,
        disabled: e.disabled,
        size: "small",
        "button-placement": "both",
        step: e.step,
        min: e.min,
        max: r.value,
        precision: e.precision,
        onInput: h,
        style: ve({ width: e.width + "px" })
      }, {
        suffix: v(() => [
          ae(U(e.unit), 1)
        ]),
        _: 1
      }, 8, ["value", "disabled", "step", "min", "max", "precision", "style"]))
    ]));
  }
}), Or = /* @__PURE__ */ $({
  __name: "ShapeSizeProperty",
  setup(e) {
    const t = me(), a = le(se), n = j(() => t.getters["menu/selectedElement"]), o = j(() => n.value === u.Nil || (n.value & u.HiddenRotate) === u.HiddenRotate || (n.value & u.Table) === u.Table), r = j(() => (t == null ? void 0 : t.getters["command/getVal"](l.RightShapeSetSize)) || {}), i = R(null), m = ge({
      height: null,
      width: null,
      rotate: null,
      scaleHeight: null,
      scaleWidth: null,
      lockAspectRatio: !1,
      relativeImageOriginSize: !1,
      slideOptimalProportion: !1,
      dpi: 0
    });
    ia(i), q(() => r.value, (b) => {
      b && (Object.assign(m, {
        width: typeof b.width == "number" ? ie(b.width, oe.MM_TO_CM) : null,
        height: typeof b.height == "number" ? ie(b.height, oe.MM_TO_CM) : null,
        rotate: typeof b.rotate == "number" ? Number(b.rotate) : null,
        scaleHeight: typeof b.scaleHeight == "number" ? ie(b.scaleHeight, oe.NUMBER_TO_PERCENT) : null,
        scaleWidth: typeof b.scaleWidth == "number" ? ie(b.scaleWidth, oe.NUMBER_TO_PERCENT) : null,
        lockAspectRatio: b.lockAspectRatio
      }), m.rotate && m.rotate < 0 && (m.rotate += 360));
    }, { immediate: !0 });
    const p = ge({
      height: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      width: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      rotate: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      scaleHeight: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      scaleWidth: [{ type: "number", message: "请输入一个数值", trigger: "input" }]
    });
    function h(b) {
      let d = {};
      if (b === "rotate" && m.rotate != null) {
        let k = m.rotate;
        k = Number((m.rotate % 360).toFixed(2)), k < 0 && (k += 360), m.rotate = k, k !== r.value.rotate && (d.rotate = m.rotate);
      } else b === "lockAspectRatio" ? m.lockAspectRatio !== r.value.lockAspectRatio && (d.lockAspectRatio = m.lockAspectRatio) : b === "scaleHeight" || b === "scaleWidth" ? m[b] !== ie(r.value[b], oe.PERCENT_TO_NUMBER) && (b === "scaleHeight" && (d.scaleHeight = m[b] != null ? ie(m[b], oe.PERCENT_TO_NUMBER) : null), b === "scaleWidth" && (d.scaleWidth = m[b] != null ? ie(m[b], oe.PERCENT_TO_NUMBER) : null)) : (b === "width" || b === "height") && m[b] !== null && ie(m[b], oe.CM_TO_MM) !== r.value[b] && (b === "width" && (d.width = m[b] != null ? ie(m[b], oe.CM_TO_MM) : null), b === "height" && (d.height = m[b] != null ? ie(m[b], oe.CM_TO_MM) : null));
      Object.keys(d).length !== 0 && (d.originShapeSize = r.value.originShapeSize.map((k) => ({ bsId: k.bsId, width: k.width, height: k.height })), a.run(l.RightShapeSetSize, { value: d }));
    }
    return (b, d) => {
      const k = G("n-form-item"), x = G("n-checkbox"), w = G("n-space"), f = G("n-form");
      return D(), O(pe, null, [
        s(f, {
          ref_key: "panelRoot",
          ref: i,
          model: m,
          "label-placement": "left",
          "label-width": "auto",
          "label-align": "left",
          size: "small",
          style: { width: "90%" },
          rules: p,
          disabled: n.value === Z(u).Nil
        }, {
          default: v(() => [
            s(k, {
              label: b.$t("rightPanel.shape.size.height"),
              path: "height"
            }, {
              default: v(() => [
                s(Ie, {
                  modelValue: m.height,
                  "onUpdate:modelValue": d[0] || (d[0] = (y) => m.height = y),
                  min: 0,
                  max: 5963.92,
                  step: 0.1,
                  width: 170,
                  disabled: n.value === Z(u).Nil,
                  onBlur: d[1] || (d[1] = () => h("height")),
                  precision: 2,
                  onKeyup: d[2] || (d[2] = Me(() => h("height"), ["enter"])),
                  unit: b.$t("unit.cm"),
                  tooltip: b.$t("common.tooltipBegin") + 0 + b.$t("unit.cm") + b.$t("common.tooltipTo") + 5963.92 + b.$t("unit.cm") + b.$t("common.tooltipEnd")
                }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
              ]),
              _: 1
            }, 8, ["label"]),
            s(k, {
              label: b.$t("rightPanel.shape.size.width"),
              path: "width"
            }, {
              default: v(() => [
                s(Ie, {
                  modelValue: m.width,
                  "onUpdate:modelValue": d[3] || (d[3] = (y) => m.width = y),
                  min: 0,
                  max: 5963.92,
                  step: 0.1,
                  width: 170,
                  disabled: n.value === Z(u).Nil,
                  onBlur: d[4] || (d[4] = () => h("width")),
                  precision: 2,
                  onKeyup: d[5] || (d[5] = Me(() => h("width"), ["enter"])),
                  unit: b.$t("unit.cm"),
                  tooltip: b.$t("common.tooltipBegin") + 0 + b.$t("unit.cm") + b.$t("common.tooltipTo") + 5963.92 + b.$t("unit.cm") + b.$t("common.tooltipEnd")
                }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
              ]),
              _: 1
            }, 8, ["label"]),
            s(k, {
              label: b.$t("rightPanel.shape.size.rotate"),
              path: "rotate"
            }, {
              default: v(() => [
                s(Ie, {
                  modelValue: m.rotate,
                  "onUpdate:modelValue": d[6] || (d[6] = (y) => m.rotate = y),
                  step: 1,
                  width: 170,
                  onBlur: d[7] || (d[7] = () => h("rotate")),
                  onKeyup: d[8] || (d[8] = Me(() => h("rotate"), ["enter"])),
                  disabled: o.value,
                  min: -3600,
                  max: 3600,
                  unit: "°",
                  tooltip: b.$t("common.tooltipBegin") + -3600 + "°" + b.$t("common.tooltipTo") + 3600 + "°" + b.$t("common.tooltipEnd")
                }, null, 8, ["modelValue", "disabled", "tooltip"])
              ]),
              _: 1
            }, 8, ["label"]),
            s(k, {
              label: b.$t("rightPanel.shape.size.scaleHeight"),
              path: "scaleHeight"
            }, {
              default: v(() => [
                s(Ie, {
                  modelValue: m.scaleHeight,
                  "onUpdate:modelValue": d[9] || (d[9] = (y) => m.scaleHeight = y),
                  min: 1,
                  step: 1,
                  width: 170,
                  disabled: n.value === Z(u).Nil || m.width === 0 || m.height === 0,
                  onBlur: d[10] || (d[10] = () => h("scaleHeight")),
                  onKeyup: d[11] || (d[11] = Me(() => h("scaleHeight"), ["enter"])),
                  unit: "%",
                  max: 23480,
                  tooltip: b.$t("common.tooltipBegin") + 1 + "%" + b.$t("common.tooltipTo") + 23480 + "%" + b.$t("common.tooltipEnd")
                }, null, 8, ["modelValue", "disabled", "tooltip"])
              ]),
              _: 1
            }, 8, ["label"]),
            s(k, {
              label: b.$t("rightPanel.shape.size.scaleWidth"),
              path: "scaleWidth"
            }, {
              default: v(() => [
                s(Ie, {
                  modelValue: m.scaleWidth,
                  "onUpdate:modelValue": d[12] || (d[12] = (y) => m.scaleWidth = y),
                  min: 1,
                  step: 1,
                  width: 170,
                  disabled: n.value === Z(u).Nil || m.width === 0 || m.height === 0,
                  onBlur: d[13] || (d[13] = () => h("scaleWidth")),
                  onKeyup: d[14] || (d[14] = Me(() => h("scaleWidth"), ["enter"])),
                  unit: "%",
                  max: 23480,
                  tooltip: b.$t("common.tooltipBegin") + 1 + "%" + b.$t("common.tooltipTo") + 23480 + "%" + b.$t("common.tooltipEnd")
                }, null, 8, ["modelValue", "disabled", "tooltip"])
              ]),
              _: 1
            }, 8, ["label"]),
            s(w, { vertical: "" }, {
              default: v(() => [
                s(x, {
                  size: "small",
                  label: b.$t("rightPanel.shape.size.lockAspectRatio"),
                  indeterminate: m.lockAspectRatio === null,
                  disabled: n.value === Z(u).Nil || m.width === 0 || m.height === 0,
                  checked: m.lockAspectRatio,
                  "on-update:checked": (y) => {
                    m.lockAspectRatio = y, h("lockAspectRatio");
                  }
                }, null, 8, ["label", "indeterminate", "disabled", "checked", "on-update:checked"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        d[15] || (d[15] = F("div", { style: { "margin-top": "12px", display: "flex", "justify-content": "left", width: "100%", "margin-left": "30px" } }, null, -1))
      ], 64);
    };
  }
}), jr = /* @__PURE__ */ $({
  __name: "ShapePositionProperty",
  setup(e) {
    const t = R(null), a = me(), n = le(se), { t: o } = ke(), r = j(() => (a == null ? void 0 : a.getters["command/getVal"](l.RightShapeSetPosition)) || {}), i = j(() => a.getters["menu/selectedElement"]);
    ia(t);
    const m = ge({
      x: 0,
      y: 0
    }), p = ge({
      horizontal: 0,
      horizontalRelativeTo: Te.LEFT_TOP,
      vertical: 0,
      verticalRelativeTo: Te.LEFT_TOP
    }), h = ge({
      horizontal: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      vertical: [{ type: "number", message: "请输入一个数值", trigger: "input" }]
    }), b = R([
      {
        label: o("rightPanel.shape.position.leftTop"),
        value: Te.LEFT_TOP
      },
      {
        label: o("rightPanel.shape.position.center"),
        value: Te.CENTER_MIDDLE
      }
    ]), d = R([
      {
        label: o("rightPanel.shape.position.leftTop"),
        value: Te.LEFT_TOP
      },
      {
        label: o("rightPanel.shape.position.center"),
        value: Te.CENTER_MIDDLE
      }
    ]);
    q(() => r.value, (x) => {
      if (x) {
        let w = typeof x.x == "number" ? ie(x.x, oe.MM_TO_CM) : null, f = typeof x.y == "number" ? ie(x.y, oe.MM_TO_CM) : null, y = typeof x.centerX == "number" ? ie(x.centerX, oe.MM_TO_CM) : 0, M = typeof x.centerY == "number" ? ie(x.centerY, oe.MM_TO_CM) : 0;
        m.x = y, m.y = M, p.horizontalRelativeTo === Te.CENTER_MIDDLE && w !== null && (w = Number((w - y).toFixed(2))), p.verticalRelativeTo === Te.CENTER_MIDDLE && f !== null && (f = Number((f - M).toFixed(2))), Object.assign(p, {
          horizontal: w,
          vertical: f
        });
      }
    }, { immediate: !0 }), q(() => p.horizontalRelativeTo, (x, w) => {
      x !== w && k("x");
    }), q(() => p.verticalRelativeTo, (x, w) => {
      x !== w && k("y");
    });
    function k(x) {
      let w = {};
      if (x === "horizontal" || x === "x") {
        if (x === "x" || p[x] !== null && ie(p[x], oe.CM_TO_MM) !== r.value.x) {
          let f = p.horizontal;
          p.horizontalRelativeTo === Te.CENTER_MIDDLE && (f = Number((f + m.x).toFixed(2))), w.x = ie(f, oe.CM_TO_MM);
        }
      } else if ((x === "vertical" || x === "y") && (x === "y" || p[x] !== null && ie(p[x], oe.CM_TO_MM) !== r.value.y)) {
        let f = p.vertical;
        p.verticalRelativeTo === Te.CENTER_MIDDLE && (f = Number((f + m.y).toFixed(2))), w.y = ie(f, oe.CM_TO_MM);
      }
      Object.keys(w).length !== 0 && n.run(l.RightShapeSetPosition, { value: w });
    }
    return (x, w) => {
      const f = G("n-form-item"), y = G("n-form");
      return D(), X(y, {
        ref_key: "panelRoot",
        ref: t,
        model: p,
        "label-placement": "left",
        "label-width": "auto",
        "label-align": "left",
        size: "small",
        style: { width: "90%" },
        rules: h,
        disabled: i.value === Z(u).Nil
      }, {
        default: v(() => [
          s(f, {
            label: x.$t("rightPanel.shape.position.horizontal"),
            path: "horizontal"
          }, {
            default: v(() => [
              s(Ie, {
                modelValue: p.horizontal,
                "onUpdate:modelValue": w[0] || (w[0] = (M) => p.horizontal = M),
                width: 170,
                step: 0.1,
                disabled: i.value === Z(u).Nil,
                onBlur: w[1] || (w[1] = () => k("horizontal")),
                precision: 2,
                onKeyup: w[2] || (w[2] = Me(() => k("horizontal"), ["enter"])),
                min: -5963.92,
                max: 5963.92,
                unit: x.$t("unit.cm"),
                tooltip: x.$t("common.tooltipBegin") + -5963.92 + x.$t("unit.cm") + x.$t("common.tooltipTo") + 5963.92 + x.$t("unit.cm") + x.$t("common.tooltipEnd")
              }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(f, {
            label: x.$t("rightPanel.shape.position.relativeTo"),
            path: "horizontalRelativeTo"
          }, {
            default: v(() => [
              s(Z(Se), {
                size: "tiny",
                options: b.value,
                "model-value": p.horizontalRelativeTo,
                textAlign: "center",
                "min-width": 130,
                type: "font",
                valueIsNumber: !0,
                disabled: i.value === Z(u).Nil,
                "onUpdate:modelValue": w[3] || (w[3] = (M) => p.horizontalRelativeTo = String(M)),
                "max-height": 200,
                activeBgColor: "var(--active-bg)",
                activeTextColor: "#000000"
              }, null, 8, ["options", "model-value", "disabled"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(f, {
            label: x.$t("rightPanel.shape.position.vertical"),
            path: "vertical"
          }, {
            default: v(() => [
              s(Ie, {
                modelValue: p.vertical,
                "onUpdate:modelValue": w[4] || (w[4] = (M) => p.vertical = M),
                step: 0.1,
                width: 170,
                disabled: i.value === Z(u).Nil,
                onBlur: w[5] || (w[5] = () => k("vertical")),
                precision: 2,
                onKeyup: w[6] || (w[6] = Me(() => k("vertical"), ["enter"])),
                min: -5963.92,
                max: 5963.92,
                unit: x.$t("unit.cm"),
                tooltip: x.$t("common.tooltipBegin") + -5963.92 + x.$t("unit.cm") + x.$t("common.tooltipTo") + 5963.92 + x.$t("unit.cm") + x.$t("common.tooltipEnd")
              }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(f, {
            label: x.$t("rightPanel.shape.position.relativeTo"),
            path: "verticalRelativeTo"
          }, {
            default: v(() => [
              s(Z(Se), {
                size: "tiny",
                options: d.value,
                "model-value": p.verticalRelativeTo,
                textAlign: "center",
                "min-width": 130,
                type: "font",
                valueIsNumber: !0,
                disabled: i.value === Z(u).Nil,
                "onUpdate:modelValue": w[7] || (w[7] = (M) => p.verticalRelativeTo = String(M)),
                "max-height": 200,
                activeBgColor: "var(--active-bg)",
                activeTextColor: "#000000"
              }, null, 8, ["options", "model-value", "disabled"])
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["model", "rules", "disabled"]);
    };
  }
}), $a = /* @__PURE__ */ $({
  __name: "ShapeTextBoxProperty",
  setup(e) {
    const t = me(), a = le(se), { t: n } = ke(), o = j(() => t.getters["menu/selectedElement"]), r = j(() => (t == null ? void 0 : t.getters["command/getVal"](l.RightShapeSetTextBox)) || {}), i = R(null), m = R(0), p = j(() => (o.value & u.Shape) !== u.Shape && (o.value & u.Text) !== u.Text), h = ge({
      verticalAlign: 0,
      textDirection: Je.HORIZONTAL,
      textMargin: je.NORMAL_MARGIN,
      leftMargin: 0,
      rightMargin: 0,
      topMargin: 0,
      bottomMargin: 0,
      textAutoFit: 0,
      shapeAutoWrap: !0
    }), b = ge({
      leftMargin: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      rightMargin: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      topMargin: [{ type: "number", message: "请输入一个数值", trigger: "input" }],
      bottomMargin: [{ type: "number", message: "请输入一个数值", trigger: "input" }]
    }), d = R([
      {
        label: n("rightPanel.shape.textBox.noMargin"),
        value: je.NONE
      },
      {
        label: n("rightPanel.shape.textBox.narrowMargin"),
        value: je.NARROW_MARGIN
      },
      {
        label: n("rightPanel.shape.textBox.normalMargin"),
        value: je.NORMAL_MARGIN
      },
      {
        label: n("rightPanel.shape.textBox.wideMargin"),
        value: je.WIDE_MARGIN
      },
      {
        label: n("rightPanel.shape.textBox.increaseMargin"),
        value: je.INCREASE_MARGIN
      },
      {
        label: n("rightPanel.shape.textBox.customMargin"),
        value: je.CUSTOM_MARGIN
      }
    ]), k = j(() => h.textDirection === Je.HORIZONTAL ? [
      {
        label: n("rightPanel.shape.textBox.top"),
        value: 0
      },
      {
        label: n("rightPanel.shape.textBox.middle"),
        value: 1
      },
      {
        label: n("rightPanel.shape.textBox.bottom"),
        value: 2
      },
      {
        label: n("rightPanel.shape.textBox.topCenter"),
        value: 3
      },
      {
        label: n("rightPanel.shape.textBox.middleCenter"),
        value: 4
      },
      {
        label: n("rightPanel.shape.textBox.bottomCenter"),
        value: 5
      }
    ] : h.textDirection === Je.ROTATE_270 ? [
      {
        label: n("rightPanel.shape.textBox.left"),
        value: 0
      },
      {
        label: n("rightPanel.shape.textBox.middle"),
        value: 1
      },
      {
        label: n("rightPanel.shape.textBox.right"),
        value: 2
      },
      {
        label: n("rightPanel.shape.textBox.middleLeft"),
        value: 3
      },
      {
        label: n("rightPanel.shape.textBox.middleMiddle"),
        value: 4
      },
      {
        label: n("rightPanel.shape.textBox.middleRight"),
        value: 5
      }
    ] : [
      {
        label: n("rightPanel.shape.textBox.right"),
        value: 0
      },
      {
        label: n("rightPanel.shape.textBox.middle"),
        value: 1
      },
      {
        label: n("rightPanel.shape.textBox.left"),
        value: 2
      },
      {
        label: n("rightPanel.shape.textBox.middleRight"),
        value: 3
      },
      {
        label: n("rightPanel.shape.textBox.middleMiddle"),
        value: 4
      },
      {
        label: n("rightPanel.shape.textBox.middleLeft"),
        value: 5
      }
    ]), x = R([
      {
        label: n("rightPanel.shape.textBox.horizontal"),
        value: Je.HORIZONTAL
      },
      {
        label: n("rightPanel.shape.textBox.vertical"),
        value: Je.VERTICAL
      },
      {
        label: n("rightPanel.shape.textBox.rotate90"),
        value: Je.ROTATE_90
      },
      {
        label: n("rightPanel.shape.textBox.rotate270"),
        value: Je.ROTATE_270
      }
    ]), w = R([
      {
        label: n("rightPanel.shape.textBox.noAutoFit"),
        value: 0
      },
      {
        label: n("rightPanel.shape.textBox.overflowTextIndent"),
        value: 1
      },
      {
        label: n("rightPanel.shape.textBox.shapeForTextSize"),
        value: 2
      }
    ]);
    ia(i), q(() => r.value, (y) => {
      m.value++, y && Object.assign(h, {
        verticalAlign: y.verticalAlign,
        textDirection: y.textDirection,
        leftMargin: typeof y.leftMargin == "number" ? ie(y.leftMargin, oe.MM_TO_CM) : null,
        rightMargin: typeof y.rightMargin == "number" ? ie(y.rightMargin, oe.MM_TO_CM) : null,
        topMargin: typeof y.topMargin == "number" ? ie(y.topMargin, oe.MM_TO_CM) : null,
        bottomMargin: typeof y.bottomMargin == "number" ? ie(y.bottomMargin, oe.MM_TO_CM) : null,
        textAutoFit: y.textAutoFit,
        shapeAutoWrap: y.shapeAutoWrap
      });
    }, { immediate: !0 }), q(() => h.textMargin, (y) => {
      y && Object.assign(h, kt[y] || {}), f("textMargin");
    }), q(() => [h.leftMargin, h.rightMargin, h.topMargin, h.bottomMargin], ([y, M, H, B]) => {
      let S = h.textMargin;
      h.textMargin = Object.keys(kt).reduce((c, V) => {
        if (kt[V] != null) {
          let { leftMargin: L, rightMargin: g, topMargin: C, bottomMargin: J } = kt[V];
          if (L === y && g === M && C === H && J === B)
            return V;
        }
        return c;
      }, je.CUSTOM_MARGIN), y === null && M === null && H === null && B === null && (h.textMargin = ""), S !== h.textMargin && f("textMargin");
    });
    function f(y) {
      let M = {};
      y === "verticalAlign" || y === "textDirection" || y === "textAutoFit" || y === "shapeAutoWrap" ? h[y] !== r.value[y] && (y === "verticalAlign" ? M.verticalAlign = h[y] : y === "textDirection" ? M.textDirection = h[y] : y === "textAutoFit" ? M.textAutoFit = h[y] : y === "shapeAutoWrap" && (M.shapeAutoWrap = h[y])) : (h.leftMargin !== null && ie(h.leftMargin, oe.CM_TO_MM) !== r.value.leftMargin && (M.leftMargin = ie(h.leftMargin, oe.CM_TO_MM)), h.rightMargin !== null && ie(h.rightMargin, oe.CM_TO_MM) !== r.value.rightMargin && (M.rightMargin = ie(h.rightMargin, oe.CM_TO_MM)), h.topMargin !== null && ie(h.topMargin, oe.CM_TO_MM) !== r.value.topMargin && (M.topMargin = ie(h.topMargin, oe.CM_TO_MM)), h.bottomMargin !== null && ie(h.bottomMargin, oe.CM_TO_MM) !== r.value.bottomMargin && (M.bottomMargin = ie(h.bottomMargin, oe.CM_TO_MM))), Object.keys(M).length !== 0 && a.run(l.RightShapeSetTextBox, { value: M });
    }
    return (y, M) => {
      const H = G("n-form-item"), B = G("n-radio"), S = G("n-space"), c = G("n-radio-group"), V = G("n-checkbox"), L = G("n-form");
      return D(), X(L, {
        ref_key: "panelRoot",
        ref: i,
        model: h,
        "label-placement": "left",
        "label-width": "auto",
        "label-align": "left",
        size: "small",
        disabled: p.value,
        style: { width: "90%", "margin-bottom": "10px" },
        rules: b
      }, {
        default: v(() => [
          s(H, {
            label: y.$t("rightPanel.shape.textBox.verticalAlign"),
            path: "verticalAlign"
          }, {
            default: v(() => [
              (D(), X(Z(Se), {
                size: "tiny",
                options: k.value,
                "model-value": h.verticalAlign,
                textAlign: "center",
                "min-width": 130,
                type: "font",
                valueIsNumber: !0,
                disabled: p.value,
                key: m.value,
                "onUpdate:modelValue": M[0] || (M[0] = (g) => {
                  h.verticalAlign = Number(g), f("verticalAlign");
                }),
                "max-height": 200,
                activeBgColor: "var(--active-bg)",
                activeTextColor: "#000000"
              }, null, 8, ["options", "model-value", "disabled"]))
            ]),
            _: 1
          }, 8, ["label"]),
          s(H, {
            label: y.$t("rightPanel.shape.textBox.textDirection"),
            path: "textDirection"
          }, {
            default: v(() => [
              s(Z(Se), {
                size: "tiny",
                options: x.value,
                "model-value": h.textDirection,
                textAlign: "center",
                "min-width": 130,
                type: "font",
                valueIsNumber: !0,
                disabled: p.value,
                "onUpdate:modelValue": M[1] || (M[1] = (g) => {
                  h.textDirection = String(g), f("textDirection");
                }),
                "max-height": 200,
                activeBgColor: "var(--active-bg)",
                activeTextColor: "#000000"
              }, null, 8, ["options", "model-value", "disabled"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(H, {
            label: y.$t("rightPanel.shape.textBox.textMargin"),
            path: "textMargin"
          }, {
            default: v(() => [
              s(Z(Se), {
                size: "tiny",
                options: d.value,
                "model-value": h.textMargin,
                textAlign: "center",
                "min-width": 130,
                type: "font",
                valueIsNumber: !0,
                disabled: p.value,
                "onUpdate:modelValue": M[2] || (M[2] = (g) => h.textMargin = String(g)),
                "max-height": 200,
                activeBgColor: "var(--active-bg)",
                activeTextColor: "#000000"
              }, null, 8, ["options", "model-value", "disabled"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(H, {
            label: y.$t("rightPanel.shape.textBox.leftMargin"),
            path: "leftMargin"
          }, {
            default: v(() => [
              s(Ie, {
                modelValue: h.leftMargin,
                "onUpdate:modelValue": M[3] || (M[3] = (g) => h.leftMargin = g),
                min: 0,
                max: 55.88,
                disabled: p.value,
                width: 170,
                step: 0.1,
                onBlur: M[4] || (M[4] = () => f("leftMargin")),
                onKeyup: M[5] || (M[5] = Me(() => f("leftMargin"), ["enter"])),
                precision: 2,
                unit: y.$t("unit.cm"),
                tooltip: y.$t("common.tooltipBegin") + 0 + y.$t("unit.cm") + y.$t("common.tooltipTo") + 55.88 + y.$t("unit.cm") + y.$t("common.tooltipEnd")
              }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(H, {
            label: y.$t("rightPanel.shape.textBox.rightMargin"),
            path: "rightMargin"
          }, {
            default: v(() => [
              s(Ie, {
                modelValue: h.rightMargin,
                "onUpdate:modelValue": M[6] || (M[6] = (g) => h.rightMargin = g),
                min: 0,
                max: 55.88,
                disabled: p.value,
                width: 170,
                step: 0.1,
                onBlur: M[7] || (M[7] = () => f("rightMargin")),
                onKeyup: M[8] || (M[8] = Me(() => f("rightMargin"), ["enter"])),
                precision: 2,
                unit: y.$t("unit.cm"),
                tooltip: y.$t("common.tooltipBegin") + 0 + y.$t("unit.cm") + y.$t("common.tooltipTo") + 55.88 + y.$t("unit.cm") + y.$t("common.tooltipEnd")
              }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(H, {
            label: y.$t("rightPanel.shape.textBox.topMargin"),
            path: "topMargin"
          }, {
            default: v(() => [
              s(Ie, {
                modelValue: h.topMargin,
                "onUpdate:modelValue": M[9] || (M[9] = (g) => h.topMargin = g),
                min: 0,
                max: 55.88,
                disabled: p.value,
                width: 170,
                step: 0.1,
                onBlur: M[10] || (M[10] = () => f("topMargin")),
                onKeyup: M[11] || (M[11] = Me(() => f("topMargin"), ["enter"])),
                precision: 2,
                unit: y.$t("unit.cm"),
                tooltip: y.$t("common.tooltipBegin") + 0 + y.$t("unit.cm") + y.$t("common.tooltipTo") + 55.88 + y.$t("unit.cm") + y.$t("common.tooltipEnd")
              }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(H, {
            label: y.$t("rightPanel.shape.textBox.bottomMargin"),
            path: "bottomMargin"
          }, {
            default: v(() => [
              s(Ie, {
                modelValue: h.bottomMargin,
                "onUpdate:modelValue": M[12] || (M[12] = (g) => h.bottomMargin = g),
                min: 0,
                max: 55.88,
                disabled: p.value,
                width: 170,
                step: 0.1,
                onBlur: M[13] || (M[13] = () => f("bottomMargin")),
                precision: 2,
                onKeyup: M[14] || (M[14] = Me(() => f("bottomMargin"), ["enter"])),
                unit: y.$t("unit.cm"),
                tooltip: y.$t("common.tooltipBegin") + 0 + y.$t("unit.cm") + y.$t("common.tooltipTo") + 55.88 + y.$t("unit.cm") + y.$t("common.tooltipEnd")
              }, null, 8, ["modelValue", "disabled", "unit", "tooltip"])
            ]),
            _: 1
          }, 8, ["label"]),
          s(S, { vertical: "" }, {
            default: v(() => [
              F("div", null, U(y.$t("rightPanel.shape.textBox.textAutoFit")), 1),
              s(c, {
                value: h.textAutoFit,
                "onUpdate:value": M[15] || (M[15] = (g) => h.textAutoFit = g),
                name: "radiogroup",
                size: "small",
                disabled: p.value,
                onChange: M[16] || (M[16] = () => f("textAutoFit"))
              }, {
                default: v(() => [
                  s(S, { vertical: "" }, {
                    default: v(() => [
                      (D(!0), O(pe, null, be(w.value, (g) => (D(), X(B, {
                        key: g.value,
                        value: g.value,
                        size: "small",
                        class: "radio-item"
                      }, {
                        default: v(() => [
                          ae(U(g.label), 1)
                        ]),
                        _: 2
                      }, 1032, ["value"]))), 128))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["value", "disabled"]),
              s(V, {
                class: "checkbox-item",
                size: "small",
                label: y.$t("rightPanel.shape.textBox.shapeAutoWrap"),
                indeterminate: h.shapeAutoWrap === null,
                checked: h.shapeAutoWrap,
                "on-update:checked": (g) => {
                  h.shapeAutoWrap = g, f("shapeAutoWrap");
                },
                disabled: p.value
              }, null, 8, ["label", "indeterminate", "checked", "on-update:checked", "disabled"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["model", "disabled", "rules"]);
    };
  }
}), Ur = /* @__PURE__ */ $({
  __name: "ShapeSizePropertyTab",
  setup(e) {
    return (t, a) => {
      const n = G("n-collapse-item"), o = G("n-scrollbar"), r = G("n-collapse");
      return D(), X(r, {
        "default-expanded-names": ["size", "position", "textbox"],
        style: { height: "100%" }
      }, {
        default: v(() => [
          s(o, null, {
            default: v(() => [
              s(n, {
                title: t.$t("rightPanel.shape.size.name"),
                name: "size",
                class: "collapse-item"
              }, {
                default: v(() => [
                  s(Or)
                ]),
                _: 1
              }, 8, ["title"]),
              s(n, {
                title: t.$t("rightPanel.shape.position.name"),
                name: "position",
                style: { border: "none" },
                class: "collapse-item"
              }, {
                default: v(() => [
                  s(jr)
                ]),
                _: 1
              }, 8, ["title"]),
              s(n, {
                title: t.$t("rightPanel.text.textBox.name"),
                name: "textbox",
                style: { border: "none" },
                class: "collapse-item"
              }, {
                default: v(() => [
                  s($a)
                ]),
                _: 1
              }, 8, ["title"])
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
}), Gr = /* @__PURE__ */ ne(Ur, [["__scopeId", "data-v-fca4ebe0"]]), Wr = /* @__PURE__ */ $({
  __name: "TextBoxPropertyTab",
  setup(e) {
    return (t, a) => {
      const n = G("n-collapse-item"), o = G("n-scrollbar"), r = G("n-collapse");
      return D(), X(r, {
        "default-expanded-names": ["textbox"],
        style: { height: "100%" }
      }, {
        default: v(() => [
          s(o, null, {
            default: v(() => [
              s(n, {
                title: t.$t("rightPanel.text.textBox.name"),
                name: "textbox",
                style: { border: "none" },
                class: "collapse-item"
              }, {
                default: v(() => [
                  s($a)
                ]),
                _: 1
              }, 8, ["title"])
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
}), Qr = /* @__PURE__ */ ne(Wr, [["__scopeId", "data-v-05d395fc"]]), Kr = { style: { padding: "10px", height: "100%", position: "relative" } }, Jr = /* @__PURE__ */ $({
  __name: "SetShapeAndTextPanel",
  setup(e) {
    const t = me();
    function a() {
      t.commit("panel/closePanel");
    }
    return (n, o) => {
      const r = G("n-tab-pane"), i = G("n-tabs");
      return D(), O("div", Kr, [
        s(i, {
          type: "card",
          animated: "",
          class: "tabs",
          style: { height: "100%" }
        }, {
          default: v(() => [
            s(r, {
              name: "shape",
              tab: n.$t("rightPanel.shape.title"),
              style: { height: "calc(100% - 30px)" }
            }, {
              default: v(() => [
                s(Gr)
              ]),
              _: 1
            }, 8, ["tab"]),
            s(r, {
              name: "textBox",
              tab: n.$t("rightPanel.text.title"),
              style: { height: "calc(100% - 30px)" }
            }, {
              default: v(() => [
                s(Qr)
              ]),
              _: 1
            }, 8, ["tab"])
          ]),
          _: 1
        }),
        s(Z(ye), {
          style: { position: "absolute", right: "10px", top: "10px" },
          name: "close_16_1",
          size: 16,
          class: "close-icon",
          onClick: a
        })
      ]);
    };
  }
}), qr = /* @__PURE__ */ ne(Jr, [["__scopeId", "data-v-1dfc5b18"]]), La = "data:image/png;base64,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", Yr = /* @__PURE__ */ $({
  __name: "StatusIcon",
  props: {
    name: {},
    size: { default: 16 },
    selected: { type: Boolean, default: !1 },
    defaultColor: { default: "#757575" },
    hoverColor: { default: "#0061CE" },
    pressedColor: { default: "#0049A8" },
    selectedColor: { default: "#0061CE" },
    defaultBackground: { default: "rgba(0,0,0,0)" },
    hoverBackground: { default: "#E6E9F0" },
    pressedBackground: { default: "#D8DBE5" },
    selectedBackground: { default: "rgba(0,0,0,0)" },
    disabled: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, a = R(t.defaultColor), n = R(t.defaultBackground);
    function o(r) {
      if (!(t.selected || t.disabled))
        switch (r.type) {
          case "mouseleave":
            a.value = t.defaultColor, n.value = t.defaultBackground;
            break;
          case "mousedown":
            a.value = t.pressedColor, n.value = t.pressedBackground;
            break;
          case "mouseenter":
          case "mouseup":
            a.value = t.hoverColor, n.value = t.hoverBackground;
            break;
        }
    }
    return q(() => t.selected, (r) => {
      a.value = r ? t.selectedColor : t.defaultColor, n.value = r ? t.selectedBackground : t.defaultBackground;
    }, { immediate: !0 }), (r, i) => (D(), O("div", {
      class: "status-icon",
      style: ve({ backgroundColor: n.value }),
      onMouseenter: o,
      onMouseleave: o,
      onMousedown: o,
      onMouseup: o
    }, [
      s(Z(ye), {
        name: e.name,
        size: e.size,
        iconColor: a.value,
        disabled: e.disabled
      }, null, 8, ["name", "size", "iconColor", "disabled"])
    ], 36));
  }
}), it = /* @__PURE__ */ ne(Yr, [["__scopeId", "data-v-6b2c6d22"]]), Xr = {
  key: 0,
  style: { width: "250px", "font-size": "12px" },
  class: "show-panel"
}, _r = { class: "tag-group" }, $r = { style: { display: "flex", "justify-content": "start" } }, es = /* @__PURE__ */ $({
  __name: "FilterComment",
  props: /* @__PURE__ */ Oe({
    reviewerList: {
      type: Array,
      default: () => []
    },
    data: {
      type: Object,
      default: () => ({
        tags: null,
        time: null
      })
    },
    status: {
      type: String,
      default: "all"
    }
  }, {
    show: {
      type: Boolean,
      default: !1
    },
    showModifiers: {}
  }),
  emits: /* @__PURE__ */ Oe(["update-filter"], ["update:show"]),
  setup(e, { emit: t }) {
    const a = e, n = t, o = R(!1), r = ge({
      tags: a.data.tags,
      time: a.data.time
    }), i = Fe(e, "show");
    q(() => a.data, (k) => {
      r.tags = k.tags ?? a.reviewerList.map((x) => x), r.time = k.time, k.tags !== null || k.time !== null ? o.value = !0 : o.value = !1;
    }, { immediate: !0 });
    function m(k) {
      i.value = k;
    }
    function p(k, x) {
      var w, f, y;
      r.tags || (r.tags = [...a.reviewerList]), x ? (((w = r.tags) == null ? void 0 : w.length) === a.reviewerList.length && (r.tags.length = 0), (f = r.tags) != null && f.includes(k) || r.tags.push(k)) : r.tags = ((y = r.tags) == null ? void 0 : y.filter((M) => M !== k)) || null;
    }
    function h(k) {
      k ? r.tags = a.reviewerList.map((x) => x) : r.tags = [];
    }
    function b() {
      r.tags = a.reviewerList.map((k) => k), r.time = null, n("update-filter", r.tags ? [...r.tags] : null, r.time ? [...r.time] : null, a.status), i.value = !1;
    }
    function d(k) {
      n("update-filter", k.tags ? [...k.tags] : null, k.time ? [...k.time] : null, a.status), i.value = !1;
    }
    return (k, x) => {
      const w = G("n-tag"), f = G("n-date-picker"), y = G("n-config-provider"), M = G("n-button"), H = G("n-space");
      return D(), O("div", null, [
        s(Z(ta), {
          show: i.value,
          trigger: "click",
          placement: "bottom-end",
          "onUpdate:show": m
        }, {
          trigger: v(() => [
            s(it, {
              name: "filter_16",
              selected: o.value
            }, null, 8, ["selected"])
          ]),
          default: v(() => {
            var B;
            return [
              i.value ? (D(), O("div", Xr, [
                F("div", null, U(k.$t("rightPanel.comment.filterTitle")), 1),
                F("div", _r, [
                  s(w, {
                    bordered: !1,
                    size: "small",
                    type: "info",
                    checkable: "",
                    round: "",
                    secondary: "",
                    strong: "",
                    class: "tag-theme",
                    checked: ((B = r.tags) == null ? void 0 : B.length) === e.reviewerList.length,
                    "on-update:checked": h
                  }, {
                    default: v(() => [
                      ae(U(k.$t("rightPanel.comment.filterAll")), 1)
                    ]),
                    _: 1
                  }, 8, ["checked"]),
                  (D(!0), O(pe, null, be(e.reviewerList, (S) => {
                    var c, V;
                    return D(), X(w, {
                      key: String(S),
                      bordered: !1,
                      size: "small",
                      secondary: "",
                      strong: "",
                      checked: ((c = r.tags) == null ? void 0 : c.includes(S)) && ((V = r.tags) == null ? void 0 : V.length) !== e.reviewerList.length,
                      type: "success",
                      class: "tag-theme",
                      "on-update:checked": (L) => p(S, L),
                      checkable: "",
                      round: ""
                    }, {
                      default: v(() => [
                        ae(U(S), 1)
                      ]),
                      _: 2
                    }, 1032, ["checked", "on-update:checked"]);
                  }), 128))
                ]),
                F("div", null, U(k.$t("rightPanel.comment.filterTime")), 1),
                F("div", $r, [
                  s(y, {
                    locale: Z(Kt)(),
                    "date-locale": Z(Kt)() === Z(jt) ? Z(pl) : Z(vl)
                  }, {
                    default: v(() => [
                      s(f, {
                        value: r.time,
                        "onUpdate:value": x[0] || (x[0] = (S) => r.time = S),
                        format: "yyyy-MM-dd",
                        type: "daterange",
                        size: "small",
                        class: "date",
                        clearable: ""
                      }, null, 8, ["value"])
                    ]),
                    _: 1
                  }, 8, ["locale", "date-locale"])
                ]),
                s(H, {
                  justify: "end",
                  style: { width: "95%", "margin-top": "10px" }
                }, {
                  default: v(() => [
                    s(M, {
                      size: "tiny",
                      onClick: b
                    }, {
                      default: v(() => [
                        ae(U(k.$t("common.reset")), 1)
                      ]),
                      _: 1
                    }),
                    s(M, {
                      type: "info",
                      size: "tiny",
                      onClick: x[1] || (x[1] = (S) => d(r))
                    }, {
                      default: v(() => [
                        ae(U(k.$t("common.confirm")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ])) : re("", !0)
            ];
          }),
          _: 1
        }, 8, ["show"])
      ]);
    };
  }
}), ts = /* @__PURE__ */ ne(es, [["__scopeId", "data-v-9a83deb1"]]);
function as(e, t, a) {
  return e.resolved ? [
    {
      label: t("rightPanel.comment.reopen"),
      value: "reopen",
      key: "reopen"
    },
    {
      label: t("rightPanel.comment.delete"),
      value: "delete",
      key: "delete",
      disabled: a.isReadOnly()
    }
  ] : [
    {
      label: t("rightPanel.comment.delete"),
      value: "delete",
      key: "delete",
      disabled: a.isReadOnly()
    }
  ];
}
function $e(e) {
  return e ? String(e) : null;
}
const ls = { key: 0 }, ns = { key: 1 }, os = /* @__PURE__ */ $({
  __name: "CommentInput",
  props: {
    commentId: {},
    message: {},
    disabled: { type: Boolean }
  },
  emits: ["save", "cancel", "editing"],
  setup(e, { expose: t, emit: a }) {
    const n = e, o = a, r = le(se), i = R(n.message ?? ""), m = R();
    q(() => n.message, (f) => {
      f && f.trim().length > 0 ? i.value = f.replaceAll(/<\/br>/g, `
`) : i.value = "";
    }, { immediate: !0 }), q(() => m.value, (f) => {
      f && f.focus();
    }), q(() => i.value, (f) => {
      o("editing", f.length > 0);
    });
    function p() {
      Ce(() => {
        var f;
        (f = m.value) == null || f.focus(), w();
      });
    }
    function h(f) {
      if (f.shiftKey) {
        if (f.preventDefault(), !(f.target instanceof HTMLTextAreaElement)) return;
        const y = f.target, { selectionStart: M, selectionEnd: H, value: B } = y, S = B.slice(0, M), c = `
`, V = S.length + c.length;
        i.value = S + c + B.slice(H), Ce(() => {
          y.setSelectionRange(V, V), w();
        });
        return;
      }
      o("save", n.commentId, i.value), i.value = "";
    }
    function b() {
      o("save", n.commentId, i.value), i.value = "";
    }
    function d() {
      o("cancel", n.commentId, i.value, !0), i.value = "", p();
    }
    function k() {
      p();
    }
    function x() {
      d();
    }
    function w() {
      var y;
      const f = (y = m.value) == null ? void 0 : y.$el;
      f && (f.style.height = "auto", f.style.height = `${f.scrollHeight}px`);
    }
    return t({
      focus: k,
      blur: x,
      commentId: n.commentId
    }), (f, y) => {
      const M = G("n-input"), H = G("n-button"), B = G("n-space");
      return D(), O("div", {
        class: "comment-inputposer",
        style: ve({ padding: i.value.length === 0 ? "0px" : "0px 0px 10px", border: i.value.length === 0 ? "none" : "1px solid #d5d9e0" })
      }, [
        i.value.length === 0 ? (D(), O("div", ls, [
          s(M, {
            class: "comment-input-normal",
            value: i.value,
            "onUpdate:value": y[0] || (y[0] = (S) => i.value = S),
            type: "text",
            disabled: e.disabled,
            placeholder: f.$t("rightPanel.comment.placeholder")
          }, null, 8, ["value", "disabled", "placeholder"])
        ])) : (D(), O("div", ns, [
          s(M, {
            rows: 1,
            type: "textarea",
            class: "comment-input textarea-text",
            ref_key: "textAreaRef",
            ref: m,
            value: i.value,
            "onUpdate:value": y[1] || (y[1] = (S) => i.value = S),
            autosize: "",
            bordered: !1,
            autofocus: !0,
            placeholder: f.$t("rightPanel.comment.replyPlaceholder"),
            onKeydown: y[2] || (y[2] = Me((S) => h(S), ["enter"])),
            id: e.commentId,
            onInput: p,
            disabled: Z(r).isReadOnly() || e.disabled,
            onFocusout: y[3] || (y[3] = (S) => o("cancel", e.commentId, i.value, !1))
          }, null, 8, ["value", "placeholder", "id", "disabled"]),
          s(B, {
            justify: "end",
            style: { "margin-right": "5px" }
          }, {
            default: v(() => [
              s(H, {
                disabled: Z(r).isReadOnly(),
                size: "tiny",
                onClick: d
              }, {
                default: v(() => [
                  ae(U(f.$t("common.cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              s(H, {
                disabled: Z(r).isReadOnly(),
                size: "tiny",
                type: "info",
                onMousedownCapture: y[4] || (y[4] = fe((S) => b(), ["stop"]))
              }, {
                default: v(() => [
                  ae(U(f.$t("rightPanel.comment.send")), 1)
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            _: 1
          })
        ]))
      ], 4);
    };
  }
}), ra = /* @__PURE__ */ ne(os, [["__scopeId", "data-v-13de9b4f"]]), is = { style: { display: "flex", "justify-content": "space-between", "align-items": "center" } }, rs = { style: { display: "flex", "justify-content": "flex-start", "align-items": "center" } }, ss = ["src"], ds = {
  key: 2,
  class: "avatar-icon"
}, ms = { style: { "font-size": "10px" } }, hs = {
  key: 0,
  style: { padding: "5px 0px 5px 33px" }
}, us = {
  key: 1,
  style: { margin: "5px 0px" }
}, cs = ["innerHTML"], ps = {
  key: 2,
  class: "linkshow"
}, vs = { style: { "margin-right": "5px", color: "var(--accent-color-blue)" } }, gs = { style: { "max-width": "200px", "word-break": "break-all" } }, fs = /* @__PURE__ */ $({
  __name: "MainCommentItem",
  props: {
    item: {},
    userId: {},
    showInputId: {}
  },
  emits: ["likeComment", "changeResolve", "deleteComment", "replyComment"],
  setup(e, { expose: t, emit: a }) {
    const { t: n } = ke(), o = e, r = a, i = R(!1), m = le(se), p = le("editState"), h = R();
    function b(w, f) {
      r("replyComment", w, f), p.value = null, i.value = !1;
    }
    function d(w, f, y) {
      (p == null ? void 0 : p.value) === w && !y || (i.value = !1, p.value = null);
    }
    function k(w) {
      if (w === "reopen")
        r("changeResolve", o.item, !1);
      else if (w === "delete") {
        if (o.userId !== o.item.authorId) return;
        r("deleteComment", o.item.commentId);
      }
    }
    function x() {
      var w;
      (w = h.value) == null || w.focus();
    }
    return t({
      focus: x
    }), (w, f) => {
      const y = G("n-ellipsis"), M = G("n-space"), H = G("n-dropdown");
      return D(), O(pe, null, [
        F("div", is, [
          F("div", rs, [
            e.item.avatar ? (D(), O("img", {
              key: 0,
              src: e.item.avatar,
              alt: "",
              style: { width: "28px", height: "28px", "margin-right": "5px", display: "block" }
            }, null, 8, ss)) : e.item.author ? (D(), O("div", {
              key: 1,
              class: "avatar-icon",
              style: ve({ backgroundColor: e.item.authorColor ?? null })
            }, U(e.item.author.slice(0, 1)), 5)) : (D(), O("div", ds, [
              s(Z(ye), {
                name: "defaultAvatar",
                size: 24
              })
            ])),
            s(M, {
              vertical: "",
              style: { gap: "0px" }
            }, {
              default: v(() => [
                s(y, { style: { "font-weight": "700", "max-width": "115px" } }, {
                  default: v(() => [
                    ae(U(e.item.author), 1)
                  ]),
                  _: 1
                }),
                F("div", ms, U(new Date(e.item.date).toLocaleString()), 1)
              ]),
              _: 1
            })
          ]),
          F("div", {
            class: We({ "resolved-icon": !0, resolved: !e.item.resolved })
          }, U(e.item.resolved ? w.$t("rightPanel.comment.resolvedComments") : w.$t("rightPanel.comment.unresolvedComments")), 3),
          s(M, {
            horizontal: "",
            style: { gap: "0px", "justify-content": "flex-end", "flex-flow": "nowrap" }
          }, {
            default: v(() => [
              s(it, {
                name: "like_16",
                selected: e.item.liked,
                style: { "font-size": "10px" },
                onClick: f[0] || (f[0] = () => r("likeComment", !e.item.liked, e.item)),
                disabled: Z(m).isReadOnly()
              }, null, 8, ["selected", "disabled"]),
              e.item.resolved ? re("", !0) : (D(), X(it, {
                key: 0,
                name: "resolve_16",
                style: { "font-size": "10px" },
                selected: !1,
                disabled: Z(m).isReadOnly(),
                onClick: f[1] || (f[1] = () => r("changeResolve", e.item, !0)),
                class: "resolve-icon"
              }, null, 8, ["disabled"])),
              s(H, {
                size: "small",
                options: Z(as)(e.item, Z(n), Z(m)),
                trigger: "click",
                onSelect: f[2] || (f[2] = (B) => k(B)),
                "render-label": (B) => wt("span", { style: "font-size:12px" }, B.label)
              }, {
                default: v(() => [
                  s(it, {
                    name: "more_16",
                    style: { "font-size": "10px" },
                    selected: !1
                  })
                ]),
                _: 1
              }, 8, ["options", "render-label"])
            ]),
            _: 1
          })
        ]),
        i.value && e.userId === e.item.authorId ? (D(), O("div", hs, [
          s(ra, {
            commentId: String(e.item.commentId),
            message: e.item.message,
            onSave: b,
            ref_key: "currentReplyInput",
            ref: h,
            onCancel: d,
            onEditing: f[3] || (f[3] = (B) => p.value = B ? e.item.commentId : null),
            disabled: e.item.resolved
          }, null, 8, ["commentId", "message", "disabled"])
        ])) : (D(), O("div", us, [
          F("div", {
            style: { margin: "5px 0px 0px 33px", "line-height": "17px" },
            class: "message",
            onClick: f[4] || (f[4] = (B) => (Z(p) === null || Z(p) === e.item.commentId) && !e.item.resolved && (i.value = !0)),
            innerHTML: e.item.message
          }, null, 8, cs)
        ])),
        e.item.likeList && e.item.likeList.length > 0 ? (D(), O("div", ps, [
          s(Z(ye), { name: "liked_16" }),
          F("span", vs, U(e.item.likeList.length), 1),
          s(y, { style: { "max-width": "200px" } }, {
            tooltip: v(() => [
              F("div", gs, U(e.item.likeList.join("、")), 1)
            ]),
            default: v(() => [
              ae(U(e.item.likeList.join("、")) + " ", 1)
            ]),
            _: 1
          })
        ])) : re("", !0)
      ], 64);
    };
  }
}), bs = /* @__PURE__ */ ne(fs, [["__scopeId", "data-v-a5a1666b"]]), ws = { style: { "margin-left": "32px", "margin-bottom": "8px", position: "relative", "border-bottom": "1px solid #e5e5e5" } }, Ms = ["src"], Ss = {
  key: 2,
  class: "avatar-icon icon-small"
}, ys = {
  key: 3,
  style: { "font-size": "10px", "text-align": "right", "flex-grow": "1" }
}, ks = {
  key: 0,
  style: { padding: "5px 0px 5px 33px" }
}, xs = {
  key: 1,
  style: { margin: "5px 0px" }
}, Zs = ["innerHTML"], Hs = {
  key: 2,
  class: "linkshow"
}, Vs = { style: { "margin-right": "5px", color: "var(--accent-color-blue)" } }, Cs = { style: { "max-width": "200px", "word-break": "break-all" } }, Ds = /* @__PURE__ */ $({
  __name: "CommentReply",
  props: {
    replyComment: {},
    mainComment: {},
    userId: {},
    selected: { type: Boolean }
  },
  emits: ["likeComment", "deleteComment", "editComment"],
  setup(e, { expose: t, emit: a }) {
    const n = e, o = R(!1), r = R(!1), i = le("editState"), m = R(), p = le(se), h = a;
    function b(w, f) {
      h("editComment", n.mainComment, n.replyComment, f), i.value = null, r.value = !1;
    }
    function d(w, f, y) {
      if ((i == null ? void 0 : i.value) === w && !y) {
        r.value = !0;
        return;
      }
      r.value = !1, i.value = null;
    }
    function k() {
      n.userId === n.replyComment.authorId && (r.value = !0);
    }
    function x() {
      var w;
      (w = m.value) == null || w.focus();
    }
    return t({
      focus: x,
      replyCommentId: n.replyComment.commentId,
      mainCommentId: n.mainComment.commentId
    }), (w, f) => {
      const y = G("n-ellipsis"), M = G("n-space");
      return D(), O("div", ws, [
        F("div", null, [
          F("div", {
            style: { display: "flex", "align-items": "center", height: "20px" },
            onMouseenter: f[2] || (f[2] = (H) => o.value = !0),
            onMouseleave: f[3] || (f[3] = (H) => o.value = !1)
          }, [
            e.replyComment.avatar ? (D(), O("img", {
              key: 0,
              src: e.replyComment.avatar,
              alt: "",
              style: { width: "16px", height: "16px", "margin-right": "5px", display: "block" }
            }, null, 8, Ms)) : e.replyComment.author ? (D(), O("div", {
              key: 1,
              class: "avatar-icon icon-small",
              style: ve({ backgroundColor: e.replyComment.authorColor ?? null })
            }, U(e.replyComment.author.slice(0, 1)), 5)) : (D(), O("div", Ss, [
              s(Z(ye), {
                name: "defaultAvatar",
                size: 14
              })
            ])),
            s(y, { style: { "font-weight": "700", "max-width": "95px" } }, {
              default: v(() => [
                ae(U(e.replyComment.author), 1)
              ]),
              _: 1
            }),
            o.value ? (D(), X(M, {
              key: 4,
              horizontal: "",
              style: { gap: "0px", "flex-grow": "1", "align-items": "center" },
              justify: "flex-end"
            }, {
              default: v(() => [
                s(it, {
                  name: "like_16",
                  selected: e.replyComment.liked,
                  style: { "font-size": "10px", "margin-left": "5px" },
                  disabled: Z(p).isReadOnly(),
                  onClick: f[0] || (f[0] = () => h("likeComment", !e.replyComment.liked, e.mainComment, e.replyComment))
                }, null, 8, ["selected", "disabled"]),
                s(it, {
                  name: "deleteComment_16_1",
                  selected: !1,
                  style: { "font-size": "10px", "margin-left": "5px" },
                  disabled: Z(p).isReadOnly(),
                  onClick: f[1] || (f[1] = fe(() => e.replyComment.authorId === e.userId && h("deleteComment", e.mainComment, e.replyComment), ["stop"]))
                }, null, 8, ["disabled"])
              ]),
              _: 1
            })) : (D(), O("div", ys, U(new Date(e.replyComment.date).toLocaleString()), 1))
          ], 32),
          r.value ? (D(), O("div", ks, [
            s(ra, {
              commentId: String(e.replyComment.commentId),
              message: e.replyComment.message,
              onSave: b,
              onCancel: d,
              ref_key: "currentReplyInput",
              ref: m,
              disabled: e.replyComment.resolved,
              onEditing: f[4] || (f[4] = (H) => i.value = H ? e.replyComment.commentId : null)
            }, null, 8, ["commentId", "message", "disabled"])
          ])) : (D(), O("div", xs, [
            F("div", {
              style: { margin: "5px 0px 0px 33px", "line-height": "17px" },
              class: "message",
              onClick: f[5] || (f[5] = (H) => (Z(i) === null || Z(i) === e.replyComment.commentId) && !e.mainComment.resolved && k()),
              innerHTML: e.replyComment.message
            }, null, 8, Zs)
          ])),
          e.replyComment.likeList && e.replyComment.likeList.length > 0 ? (D(), O("div", Hs, [
            s(Z(ye), { name: "liked_16" }),
            F("span", Vs, U(e.replyComment.likeList.length), 1),
            s(y, { style: { "max-width": "180px" } }, {
              tooltip: v(() => [
                F("div", Cs, U(e.replyComment.likeList.join("、")), 1)
              ]),
              default: v(() => [
                ae(U(e.replyComment.likeList.join("、")) + " ", 1)
              ]),
              _: 1
            })
          ])) : re("", !0)
        ])
      ]);
    };
  }
}), Ia = /* @__PURE__ */ ne(Ds, [["__scopeId", "data-v-3114cedf"]]), As = { class: "comment-list" }, Bs = ["onMouseenter", "onClick"], Ns = { class: "comment-content" }, Rs = {
  key: 1,
  style: { margin: "5px 0px" }
}, Ts = {
  key: 0,
  style: { "margin-left": "20px" },
  class: "reply-count"
}, Ps = { key: 0 }, Ls = {
  key: 2,
  class: "composer-box composer-blocked"
}, Is = { class: "composer-blocked-text" }, Es = /* @__PURE__ */ $({
  __name: "CommentList",
  props: {
    commentList: {
      type: Array,
      default: () => []
    }
  },
  emits: ["continue"],
  setup(e, { expose: t, emit: a }) {
    const n = me(), o = le(se), r = j(() => {
      var z;
      return ((z = n == null ? void 0 : n.getters["command/userInfo"]) == null ? void 0 : z.userId) || "";
    }), i = R(""), m = R({}), p = j(() => n == null ? void 0 : n.getters["panel/commentId"]), h = R(""), b = j(() => n == null ? void 0 : n.getters["panel/commentSelectedId"]), d = R(), k = R(), x = R(), w = le("editState"), f = e;
    q(() => p.value, (z) => {
      h.value = z;
    }), q(() => f.commentList, (z) => {
      var A;
      m.value = {}, z.forEach((N) => {
        m.value[N.commentId] = "";
      });
      let I = (A = d.value) == null ? void 0 : A.find((N) => N.commentId === b.value);
      I && I.focus();
    }, { immediate: !0 });
    function y(z, I) {
      let A = f.commentList.find((E) => E.commentId === z), N = A == null ? void 0 : A.replyLst.find((E) => E.commentId === w.value);
      (w.value === z + "_new" || w.value === z || N) && (n.commit("command/setAddCommentComposing", !1), w.value = null), o.run(l.CommentUpdate, { value: { message: "", type: he.COMMENT_DELETE, replyCommentId: I, commentId: z } });
    }
    function M(z, I) {
      z && I.trim() !== "" && (I.endsWith(`
`) && (I = I.substring(0, I.length - 1)), o.run(l.CommentUpdate, { value: { message: I, type: he.COMMENT_UPDATE, replyCommentId: null, commentId: z } }));
    }
    function H(z, I) {
      o.run(l.CommentUpdate, { value: { message: I, type: he.COMMENT_ADD_REPLY, replyCommentId: null, commentId: z } });
    }
    function B(z) {
      if (h.value = z != null ? String(z) : "", !z) {
        b.value ? o.run(l.CommentUpdate, { value: { message: "", type: he.COMMENT_ACTIVE_CHANGE, replyCommentId: null, commentId: $e(b.value) } }) : o.run(l.CommentUpdate, { value: { message: "", type: he.COMMENT_ACTIVE_CHANGE, replyCommentId: null, commentId: null } });
        return;
      }
      o.run(l.CommentUpdate, { value: { message: "", type: he.COMMENT_ACTIVE_CHANGE, replyCommentId: null, commentId: z != null ? $e(z) : null, hover: z !== null } });
    }
    function S(z, I) {
      o.run(l.CommentUpdate, { value: { type: he.COMMENT_RESOLVE, resolve: I, commentId: $e(z.commentId), replyCommentId: null, message: "" } });
    }
    function c(z, I, A) {
      o.run(l.CommentUpdate, { value: { type: he.COMMENT_LIKE, commentId: $e(I.commentId), replyCommentId: $e(A == null ? void 0 : A.commentId), message: "", liked: z } });
    }
    function V(z) {
      z !== b.value && (h.value = String(z), n.commit("panel/setCommentSelectedId", String(z)));
    }
    function L(z, I, A) {
      o.run(l.CommentUpdate, { value: { message: A, type: he.COMMENT_UPDATE, replyCommentId: $e(I.commentId), commentId: $e(z.commentId) } });
    }
    function g(z, I) {
    }
    function C() {
      var A;
      let z = (A = d.value) == null ? void 0 : A.find((N) => N.commentId + "_new" === (w == null ? void 0 : w.value)), I = f.commentList.reduce((N, E, Q) => {
        if (N) return N;
        if (E.commentId === (w == null ? void 0 : w.value))
          return N = { mainIndex: -1, replyIndex: -1 }, N.mainIndex = Q, N;
        let K = E.replyLst.findIndex((De) => De.commentId === (w == null ? void 0 : w.value));
        return K > -1 && (N = { mainIndex: Q, replyIndex: K }), N;
      }, null);
      if (z)
        z.focus();
      else if (I) {
        if (I.mainIndex > -1 && I.replyIndex == -1)
          k.value[I.mainIndex].focus();
        else if (I.mainIndex > -1 && I.replyIndex > -1) {
          let N = x.value.find((E) => E.replyCommentId === (w == null ? void 0 : w.value));
          N && N.focus();
        }
      }
    }
    function J(z) {
      return !!((w == null ? void 0 : w.value) === z.commentId + "_new" || (w == null ? void 0 : w.value) === z.commentId || z.replyLst.find((I) => I.commentId === (w == null ? void 0 : w.value)));
    }
    return t({
      focus: C
    }), (z, I) => {
      const A = G("n-collapse-transition");
      return D(), X(Z(Mt), {
        class: "comment-scrollbar",
        "max-height": 3e3
      }, {
        default: v(() => [
          F("div", As, [
            (D(!0), O(pe, null, be(e.commentList, (N) => (D(), O("div", {
              key: N.commentId,
              class: We(["comment-item", { active: h.value === N.commentId, selected: b.value === N.commentId }]),
              onMouseenter: (E) => B(N.commentId),
              onMouseleave: I[11] || (I[11] = (E) => B(null)),
              onClick: fe((E) => V(N.commentId), ["stop"])
            }, [
              F("div", Ns, [
                s(bs, {
                  item: N,
                  userId: r.value,
                  showInputId: i.value,
                  ref_for: !0,
                  ref_key: "mainRef",
                  ref: k,
                  onLikeComment: I[0] || (I[0] = (E, Q) => c(E, Q)),
                  onChangeResolve: I[1] || (I[1] = (E, Q) => S(E, Q)),
                  onDeleteComment: I[2] || (I[2] = (E) => y(E, null)),
                  onReplyComment: I[3] || (I[3] = (E, Q) => M(E, Q))
                }, null, 8, ["item", "userId", "showInputId"]),
                N.replyLst.length > 0 ? (D(), X(Ia, {
                  key: 0,
                  replyComment: N.replyLst[0],
                  mainComment: N,
                  userId: r.value,
                  selected: b.value === N.commentId,
                  ref_for: !0,
                  ref_key: "replyRef",
                  ref: x,
                  onLikeComment: I[4] || (I[4] = (E, Q, ee) => c(E, Q, ee)),
                  onDeleteComment: I[5] || (I[5] = (E, Q) => y(String(E.commentId), String(Q.commentId))),
                  onEditComment: I[6] || (I[6] = (E, Q, ee) => L(E, Q, ee))
                }, null, 8, ["replyComment", "mainComment", "userId", "selected"])) : re("", !0),
                N.replyLst.length > 1 ? (D(), O("div", Rs, [
                  b.value === N.commentId || J(N) ? re("", !0) : (D(), O("div", Ts, " 展开" + U(N.replyLst.length - 1) + "条回复 ", 1))
                ])) : re("", !0),
                s(A, {
                  show: b.value === N.commentId || J(N)
                }, {
                  default: v(() => [
                    N.replyLst.length > 1 ? (D(), O("div", Ps, [
                      (D(!0), O(pe, null, be(N.replyLst.slice(1), (E) => (D(), X(Ia, {
                        key: E.commentId,
                        replyComment: E,
                        mainComment: N,
                        userId: r.value,
                        selected: b.value === N.commentId,
                        ref_for: !0,
                        ref_key: "replyRef",
                        ref: x,
                        onLikeComment: I[7] || (I[7] = (Q, ee, K) => c(Q, ee, K)),
                        onDeleteComment: I[8] || (I[8] = (Q, ee) => y(String(Q.commentId), String(ee.commentId))),
                        onEditComment: I[9] || (I[9] = (Q, ee, K) => L(Q, ee, K))
                      }, null, 8, ["replyComment", "mainComment", "userId", "selected"]))), 128))
                    ])) : re("", !0),
                    Z(w) === null || Z(w) === N.commentId + "_new" ? (D(), X(ra, {
                      key: 1,
                      commentId: String(N.commentId),
                      onSave: H,
                      onEditing: (E) => w.value = E ? N.commentId + "_new" : null,
                      onCancel: g,
                      ref_for: !0,
                      ref_key: "replyCommentInput",
                      ref: d,
                      disabled: N.resolved
                    }, null, 8, ["commentId", "onEditing", "disabled"])) : (D(), O("div", Ls, [
                      F("span", Is, U(z.$t("rightPanel.comment.processingOther")), 1),
                      F("button", {
                        type: "button",
                        class: "composer-blocked-link",
                        onClick: I[10] || (I[10] = fe((E) => z.$emit("continue"), ["stop"]))
                      }, U(z.$t("rightPanel.comment.continueProcessing")), 1)
                    ]))
                  ]),
                  _: 2
                }, 1032, ["show"])
              ])
            ], 42, Bs))), 128))
          ])
        ]),
        _: 1
      });
    };
  }
}), Fs = /* @__PURE__ */ ne(Es, [["__scopeId", "data-v-83b1cbc2"]]), zs = { class: "comment-input-area" }, Os = { class: "composer-card" }, js = { class: "composer-header" }, Us = ["src"], Gs = { class: "composer-name" }, Ws = ["aria-label", "title"], Qs = {
  key: 0,
  class: "composer-box composer-blocked"
}, Ks = { class: "composer-blocked-text" }, Js = {
  key: 1,
  class: "composer-box"
}, qs = ["value", "placeholder", "disabled"], Ys = {
  key: 0,
  class: "composer-actions"
}, Xs = ["disabled"], _s = ["disabled"], $s = /* @__PURE__ */ $({
  __name: "CommentComposer",
  props: {
    modelValue: {},
    disabled: { type: Boolean },
    blocked: { type: Boolean },
    user: {}
  },
  emits: ["update:modelValue", "send", "cancel", "continue"],
  setup(e, { expose: t, emit: a }) {
    const n = e, o = a, r = R(null);
    function i() {
      const d = r.value;
      d && (d.scrollHeight < 120 ? d.style.overflowY = "hidden" : d.scrollHeight > 120 && (d.style.overflowY = "auto"), d.style.height = "auto", d.style.height = `${d.scrollHeight}px`);
    }
    function m(d) {
      o("update:modelValue", d.target.value), Ce(() => i());
    }
    function p() {
      Ce(() => {
        var d;
        return (d = r.value) == null ? void 0 : d.focus();
      });
    }
    t({ focus: p });
    function h(d) {
      d.key !== "Enter" || d.shiftKey || d.isComposing || (d.preventDefault(), o("send"));
    }
    function b(d) {
      const k = d.trim().charAt(0);
      return k ? k.toUpperCase() : "?";
    }
    return q(() => n.modelValue, () => Ce(i)), (d, k) => {
      var x, w, f, y;
      return D(), O("footer", zs, [
        F("div", Os, [
          F("div", js, [
            (x = e.user) != null && x.avatar ? (D(), O("img", {
              key: 0,
              class: "composer-avatar",
              src: e.user.avatar,
              alt: ""
            }, null, 8, Us)) : (D(), O("span", {
              key: 1,
              class: "composer-avatar",
              style: ve({ background: ((w = e.user) == null ? void 0 : w.color) || "#5b8ff9" })
            }, U(b(((f = e.user) == null ? void 0 : f.name) ?? "")), 5)),
            F("strong", Gs, U((y = e.user) == null ? void 0 : y.name), 1),
            F("button", {
              type: "button",
              class: "composer-close",
              "aria-label": d.$t("rightPanel.comment.cancel"),
              title: d.$t("rightPanel.comment.cancel"),
              onClick: k[0] || (k[0] = fe((M) => d.$emit("cancel"), ["stop"]))
            }, [
              s(Z(gl), {
                name: "close_16_1",
                size: 16
              })
            ], 8, Ws)
          ]),
          e.blocked ? (D(), O("div", Qs, [
            F("span", Ks, U(d.$t("rightPanel.comment.processingOther")), 1),
            F("button", {
              type: "button",
              class: "composer-blocked-link",
              onClick: k[1] || (k[1] = fe((M) => d.$emit("continue"), ["stop"]))
            }, U(d.$t("rightPanel.comment.continueProcessing")), 1)
          ])) : (D(), O("div", Js, [
            F("textarea", {
              ref_key: "textareaRef",
              ref: r,
              class: We(["composer-textarea", { disabled: e.disabled }]),
              value: e.modelValue,
              placeholder: d.$t("rightPanel.comment.placeholder"),
              disabled: e.disabled,
              rows: "1",
              onInput: m,
              onKeydown: h
            }, null, 42, qs),
            e.modelValue.trim() ? (D(), O("div", Ys, [
              F("button", {
                type: "button",
                class: "composer-btn composer-cancel",
                disabled: e.disabled,
                onClick: k[2] || (k[2] = fe((M) => d.$emit("cancel"), ["stop"]))
              }, U(d.$t("rightPanel.comment.cancel")), 9, Xs),
              F("button", {
                type: "button",
                class: We(["composer-btn composer-send", { active: e.modelValue.trim() }]),
                disabled: e.disabled || !e.modelValue.trim(),
                onClick: k[3] || (k[3] = fe((M) => d.$emit("send"), ["stop"]))
              }, U(d.$t("rightPanel.comment.send")), 11, _s)
            ])) : re("", !0)
          ]))
        ])
      ]);
    };
  }
}), e5 = /* @__PURE__ */ ne($s, [["__scopeId", "data-v-c6352631"]]), t5 = { class: "comment-panel" }, a5 = { class: "comment-panel-header" }, l5 = { class: "comment-tab" }, n5 = ["aria-label"], o5 = { class: "comment-panel-body" }, i5 = {
  key: 0,
  class: "comment-toolbar"
}, r5 = { class: "comment-tabs" }, s5 = ["onClick"], d5 = { class: "comment-toolbar-actions" }, m5 = {
  key: 2,
  class: "panel-state comment-empty"
}, h5 = ["src"], u5 = { class: "comment-empty-title" }, c5 = { class: "comment-empty-desc" }, p5 = ["disabled"], v5 = {
  key: 3,
  class: "panel-state comment-empty"
}, g5 = ["src"], f5 = { class: "comment-empty-title" }, b5 = { class: "comment-empty-desc" }, w5 = /* @__PURE__ */ $({
  __name: "CommentPanel",
  setup(e) {
    const t = R(null), a = le(se), n = R(null);
    fl("editState", n);
    const o = me(), r = j(() => o == null ? void 0 : o.getters["command/addCommentComposing"]), i = [Pe.ALL, Pe.UNRESOLVED, Pe.RESOLVED], m = j(() => o == null ? void 0 : o.getters["command/getVal"](l.CommentUpdate)), p = j(() => {
      var c;
      return !((c = o.getters) != null && c["command/can"](l.InsertComment));
    }), h = j(() => o == null ? void 0 : o.getters["command/commentAuthorList"]), b = j(() => o == null ? void 0 : o.getters["command/userInfo"]), d = R(Pe.ALL), k = R(null), x = R(""), w = ge({
      list: [],
      filterData: {
        tags: null,
        time: null
      }
    });
    q(() => {
      var c;
      return (c = o.getters) == null ? void 0 : c["command/viewName"];
    }, (c) => {
      c !== T.NormalView && M();
    }), q(() => [m.value, d.value], (c) => {
      f(w.filterData.tags, w.filterData.time, d.value);
    }, { immediate: !0 });
    function f(c, V, L) {
      switch (V && V.length === 2 && (V[1] += 1440 * 60 * 1e3 - 1), L) {
        case Pe.ALL:
          c === null && V === null ? w.list = m.value.map((g) => g) : w.list = m.value.filter((g) => {
            let C = new Date(g.date).getTime(), J = ((c == null ? void 0 : c.includes(g.author)) ?? !0) && (V === null ? !0 : C >= V[0] && C <= V[1]), z = g.replyLst.filter((I) => {
              let A = new Date(I.date).getTime();
              return ((c == null ? void 0 : c.includes(I.author)) ?? !0) && (V === null ? !0 : A >= V[0] && A <= V[1]);
            });
            return J || z.length > 0;
          });
          break;
        case Pe.RESOLVED:
          c === null && V === null ? w.list = m.value.filter((g) => g.resolved) : w.list = m.value.filter((g) => {
            if (!g.resolved) return !1;
            let C = new Date(g.date).getTime(), J = ((c == null ? void 0 : c.includes(g.author)) ?? !0) && (V === null ? !0 : C >= V[0] && C <= V[1]), z = g.replyLst.filter((I) => {
              let A = new Date(I.date).getTime();
              return ((c == null ? void 0 : c.includes(I.author)) ?? !0) && (V === null ? !0 : A >= V[0] && A <= V[1]);
            });
            return J || z.length > 0;
          });
          break;
        case Pe.UNRESOLVED:
          c === null && V === null ? w.list = m.value.filter((g) => !g.resolved) : w.list = m.value.filter((g) => {
            if (g.resolved) return !1;
            let C = new Date(g.date).getTime(), J = ((c == null ? void 0 : c.includes(g.author)) ?? !0) && (V === null ? !0 : C >= V[0] && C <= V[1]), z = g.replyLst.filter((I) => {
              let A = new Date(I.date).getTime();
              return ((c == null ? void 0 : c.includes(I.author)) ?? !0) && (V === null ? !0 : A >= V[0] && A <= V[1]);
            });
            return J || z.length > 0;
          });
          break;
      }
      w.filterData = { tags: c ? [...c] : null, time: V ? [...V] : null };
    }
    function y() {
      o.commit("command/setAddCommentComposing", !0);
    }
    function M() {
      o.commit("panel/closePanel"), o.commit("panel/setShowHideComment", !1), x.value = "", a.run(l.ShowHideComment, { type: te.SET, value: !1 });
    }
    function H() {
      x.value.trim() !== "" && (x.value.endsWith(`
`) && (x.value = x.value.substring(0, x.value.length - 1)), a.run(l.CommentUpdate, { value: { message: x.value, type: he.COMMENT_CREATE, replyCommentId: null, commentId: null, resolve: !1 } }), x.value = "", o.commit("command/setAddCommentComposing", !1));
    }
    function B() {
      o.commit("command/setAddCommentComposing", !1), n.value = null, x.value = "";
    }
    function S() {
      var c, V;
      n.value === 0 ? (c = k.value) == null || c.focus() : n.value !== null && ((V = t.value) == null || V.focus());
    }
    return q(() => x.value, (c) => {
      c.length > 0 ? n.value = 0 : n.value = null;
    }, { immediate: !0 }), q(() => r.value, (c) => {
      c && Ce(() => {
        var V;
        (V = k.value) == null || V.focus();
      });
    }, { immediate: !0 }), za(() => {
      o.commit("panel/setShowHideComment", !1), a.run(l.ShowHideComment, { type: te.SET, value: !1 });
    }), (c, V) => (D(), O("section", t5, [
      F("header", a5, [
        F("div", l5, U(c.$t("rightPanel.comment.title")), 1),
        F("button", {
          class: "close-button",
          type: "button",
          "aria-label": c.$t("common.closePage"),
          onClick: M
        }, [
          s(Z(ye), {
            name: "close_16_1",
            size: 14
          })
        ], 8, n5)
      ]),
      F("div", o5, [
        w.list.length > 0 || d.value !== Z(Pe).ALL ? (D(), O("div", i5, [
          F("div", r5, [
            (D(), O(pe, null, be(i, (L) => F("button", {
              key: L,
              type: "button",
              class: We(["comment-tab-btn", { active: d.value === L }]),
              onClick: (g) => d.value = L
            }, U(c.$t(`rightPanel.comment.${L}`)), 11, s5)), 64))
          ])
        ])) : re("", !0),
        F("div", d5, [
          s(ts, {
            class: "filter-comment",
            data: w.filterData,
            status: d.value,
            reviewerList: h.value,
            onUpdateFilter: V[0] || (V[0] = (L, g, C) => f(L, g, C))
          }, null, 8, ["data", "status", "reviewerList"])
        ]),
        r.value ? (D(), X(e5, {
          key: 1,
          ref_key: "composerRef",
          ref: k,
          modelValue: x.value,
          "onUpdate:modelValue": V[1] || (V[1] = (L) => x.value = L),
          disabled: !1,
          blocked: n.value !== null && n.value !== 0,
          user: b.value,
          onSend: H,
          onCancel: B,
          onContinue: S
        }, null, 8, ["modelValue", "blocked", "user"])) : re("", !0),
        w.list.length === 0 && d.value === Z(Pe).ALL && !r.value ? (D(), O("div", m5, [
          F("img", {
            class: "comment-empty-image",
            src: Z(La),
            alt: ""
          }, null, 8, h5),
          F("div", u5, U(c.$t("rightPanel.comment.emptyTitle")), 1),
          F("div", c5, U(c.$t("rightPanel.comment.emptyDesc")), 1),
          F("button", {
            type: "button",
            class: "comment-empty-insert",
            disabled: p.value,
            onClick: y
          }, [
            s(Z(ye), {
              name: "insertComment_16",
              size: 16
            }),
            F("span", null, U(c.$t("rightPanel.comment.insert")), 1)
          ], 8, p5)
        ])) : w.list.length === 0 && d.value !== Z(Pe).ALL ? (D(), O("div", v5, [
          F("img", {
            class: "comment-empty-image",
            src: Z(La),
            alt: ""
          }, null, 8, g5),
          F("div", f5, U(c.$t("rightPanel.comment.noMatch")), 1),
          F("div", b5, U(c.$t("rightPanel.comment.noMatchDesc")), 1)
        ])) : re("", !0),
        w.list.length > 0 ? (D(), X(Fs, {
          key: 4,
          ref_key: "commentListRef",
          ref: t,
          commentList: w.list,
          onContinue: S
        }, null, 8, ["commentList"])) : re("", !0)
      ])
    ]));
  }
}), M5 = /* @__PURE__ */ ne(w5, [["__scopeId", "data-v-4e2c046d"]]), S5 = /* @__PURE__ */ $({
  __name: "RightPanelContent",
  setup(e) {
    const t = me(), a = j(() => t.getters["panel/activePanel"]);
    return (n, o) => (D(), O(pe, null, [
      a.value === Z(rt).SetShapeAndTextPanel ? (D(), X(qr, { key: 0 })) : re("", !0),
      a.value === Z(rt).CommentPanel ? (D(), X(M5, { key: 1 })) : re("", !0)
    ], 64));
  }
}), y5 = { class: "custom-panel" }, k5 = { style: { "font-size": "12px", "font-weight": "700" } }, x5 = { style: { "font-size": "12px", "font-weight": "700" } }, Z5 = /* @__PURE__ */ $({
  __name: "FontSettingDialog",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(e, { expose: t }) {
    const { t: a } = ke(), n = me(), o = le(se), r = Fe(e, "modelValue"), i = R([]), m = R([
      {
        label: a("dialogs.font.font.fontStyle.regular"),
        value: "regular"
      },
      {
        label: a("dialogs.font.font.fontStyle.italic"),
        value: "italic"
      },
      {
        label: a("dialogs.font.font.fontStyle.bold"),
        value: "bold"
      },
      {
        label: a("dialogs.font.font.fontStyle.boldItalic"),
        value: "boldItalic"
      }
    ]), p = R([
      {
        label: a("dialogs.font.character.spacing.normal"),
        value: "normal"
      },
      {
        label: a("dialogs.font.character.spacing.expanded"),
        value: "expanded"
      },
      {
        label: a("dialogs.font.character.spacing.condensed"),
        value: "condensed"
      }
    ]), h = R([
      {
        label: a("dialogs.font.font.alltext.underlineType.none"),
        value: "none"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.single"),
        value: "sng",
        iconName: "single"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.double"),
        value: "dbl",
        iconName: "double"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.heavy"),
        value: "heavy",
        iconName: "heavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dotted"),
        value: "dotted",
        iconName: "dotted"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dottedHeavy"),
        value: "dottedHeavy",
        iconName: "dottedHeavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dash"),
        value: "dash",
        iconName: "dash"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dashHeavy"),
        value: "dashHeavy",
        iconName: "dashHeavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dashLong"),
        value: "dashLong",
        iconName: "dashLong"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dashLongHeavy"),
        value: "dashLongHeavy",
        iconName: "dashLongHeavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dotDash"),
        value: "dotDash",
        iconName: "dotDash"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dotDashHeavy"),
        value: "dotDashHeavy",
        iconName: "dotDashHeavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dotdotDash"),
        value: "dotDotDash",
        iconName: "dotDotDash"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.dotdotDashHeavy"),
        value: "dotDotDashHeavy",
        iconName: "dotdotDashHeavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.wavy"),
        value: "wavy",
        iconName: "wavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.wavyHeavy"),
        value: "wavyHeavy",
        iconName: "wavyHeavy"
      },
      {
        label: a("dialogs.font.font.alltext.underlineType.wavyDouble"),
        value: "wavyDbl",
        iconName: "wavyDouble"
      }
    ]), b = R({ effect: { strikethrough: -1 } }), d = ge({});
    let k;
    const x = R(!1);
    q(() => d.offset, (g) => {
      g < 0 ? d.effect.subscript = !0 : g > 0 ? d.effect.superscript = !0 : g === 0 && (d.effect.superscript = !1, d.effect.subscript = !1);
    }), q(() => {
      var g, C;
      return [(g = d.effect) == null ? void 0 : g.subscript, (C = d.effect) == null ? void 0 : C.superscript];
    }, ([g, C]) => {
      !g && !C && (x.value && (d.offset = 0, x.value = !1), d.effect.superscript = !1, d.effect.subscript = !1);
    }), q(() => {
      var g;
      return (g = d.effect) == null ? void 0 : g.subscript;
    }, (g) => {
      g && (x.value && (d.offset = -25, x.value = !1), d.effect.superscript = !1);
    }), q(() => {
      var g;
      return (g = d.effect) == null ? void 0 : g.superscript;
    }, (g) => {
      g && (x.value && (d.offset = 30, x.value = !1), d.effect.subscript = !1);
    }), q(() => {
      var g;
      return (g = d.effect) == null ? void 0 : g.smallCaps;
    }, (g) => {
      g && (d.effect.allCaps = !1);
    }), q(() => {
      var g;
      return (g = d.effect) == null ? void 0 : g.allCaps;
    }, (g) => {
      g && (d.effect.smallCaps = !1);
    }), q(() => d.spacing, (g, C) => {
      C == "normal" && g !== "normal" && d.by === 0 ? d.by = 1 : g === "normal" && C !== "normal" && (d.by = 0);
    });
    function w(g, C) {
      b.value = g, k = C, r.value = !0, b.value && (Object.assign(d, b.value), d.effect = { ...b.value.effect }, d.by > 0 ? d.spacing = "expanded" : d.by < 0 && (d.spacing = "condensed", d.by = Math.abs(d.by)));
    }
    function f() {
      if (r.value = !1, k)
        return k();
      let g = y();
      o.run(l.FontSetting, { value: g });
    }
    function y() {
      let g = {};
      for (let C in d)
        if (C === "effect") {
          g.effect || (g.effect = {});
          for (let J in d.effect)
            d.effect[J] !== b.value.effect[J] && (g.effect[J] = typeof d.effect[J] == "object" ? JSON.parse(JSON.stringify(d.effect[J])) : d.effect[J]);
        } else d[C] !== b.value[C] && (g[C] = typeof d[C] == "object" ? JSON.parse(JSON.stringify(d[C])) : d[C]);
      return (g.spacing || g.spacing !== "normal") && !g.by && (g.by = d.by), g.by == 0 && (g.spacing = "normal"), g;
    }
    function M() {
      r.value = !1;
    }
    async function H() {
      (Ge == null || Ge.length == 0) && await Fa(), Ge && Ge.length !== i.value.length && (i.value = Ge.map(({ fullName: g }) => ({
        label: g,
        value: g
      })));
    }
    function B(g) {
      d.fontColor = g || "", n.commit("file/addRecentColors", { cmd: l.FontColor, recentColor: g });
    }
    function S(g) {
      d.underlineColor = g, n.commit("file/addRecentColors", { cmd: l.UnderlineColor, recentColor: g });
    }
    function c(g) {
      d.underline = String(g), n.commit("command/setEnabled", {
        cmd: l.UnderlineColor,
        enabled: d.underline !== "none" && d.underline !== ""
      });
    }
    function V(g) {
      var C;
      if (d.effect || (d.effect = {}), d.effect.strikethrough === de.NONE || d.effect.strikethrough === de.DOUBLE_STRIKE && g) {
        d.effect.strikethrough = de.SINGLE_STRIKE;
        return;
      }
      if (d.effect.strikethrough === ((C = b.value.effect) == null ? void 0 : C.strikethrough) && d.effect.strikethrough === (de.DOUBLE_STRIKE | de.SINGLE_STRIKE)) {
        d.effect.strikethrough = de.NONE;
        return;
      }
      d.effect.strikethrough = g ? d.effect.strikethrough | de.SINGLE_STRIKE : d.effect.strikethrough & ~de.SINGLE_STRIKE;
    }
    function L(g) {
      var C;
      if (d.effect || (d.effect = {}), d.effect.strikethrough === de.NONE || d.effect.strikethrough === de.SINGLE_STRIKE && g) {
        d.effect.strikethrough = de.DOUBLE_STRIKE;
        return;
      }
      if (d.effect.strikethrough === ((C = b.value.effect) == null ? void 0 : C.strikethrough) && d.effect.strikethrough === (de.DOUBLE_STRIKE | de.SINGLE_STRIKE)) {
        d.effect.strikethrough = de.NONE;
        return;
      }
      d.effect.strikethrough = g ? d.effect.strikethrough | de.DOUBLE_STRIKE : d.effect.strikethrough & ~de.DOUBLE_STRIKE;
    }
    return t({
      openPopover: w
    }), (g, C) => {
      const J = G("n-form-item"), z = G("n-space"), I = G("n-form"), A = G("n-checkbox"), N = G("n-gi"), E = G("n-grid"), Q = G("n-tab-pane"), ee = G("n-tabs");
      return D(), O("div", null, [
        s(Z(Ee), {
          show: r.value,
          "onUpdate:show": C[10] || (C[10] = (K) => r.value = K),
          title: g.$t("dialogs.font.name"),
          width: 510,
          draggable: !0
        }, {
          action: v(() => [
            s(Z(ue), {
              label: g.$t("common.cancel"),
              onClickButton: M,
              type: "standard"
            }, null, 8, ["label"]),
            s(Z(ue), {
              label: g.$t("common.confirm"),
              onClickButton: f
            }, null, 8, ["label"])
          ]),
          default: v(() => [
            F("div", y5, [
              s(ee, {
                class: "card-tabs",
                "default-value": "font",
                size: "small",
                animated: "",
                "pane-wrapper-style": "margin: 0 -2px",
                "pane-style": "padding-left: 2px; padding-right: 2px; box-sizing: border-box",
                type: "line"
              }, {
                default: v(() => [
                  s(Q, {
                    class: "tab-pane",
                    name: "font",
                    tab: g.$t("dialogs.font.font.name")
                  }, {
                    default: v(() => [
                      s(I, {
                        size: "small",
                        style: { "font-size": "12px" }
                      }, {
                        default: v(() => [
                          s(z, { horizontal: "" }, {
                            default: v(() => [
                              s(J, {
                                label: g.$t("dialogs.font.font.latinFontName"),
                                onClick: H,
                                width: 140,
                                class: "no-label-style"
                              }, {
                                default: v(() => [
                                  s(Z(Se), {
                                    size: "tiny",
                                    options: i.value,
                                    "model-value": d.latinFontName,
                                    width: 140,
                                    type: "font",
                                    "onUpdate:modelValue": C[0] || (C[0] = (K) => d.latinFontName = String(K)),
                                    maxHeight: 200
                                  }, null, 8, ["options", "model-value"])
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              s(J, {
                                label: g.$t("dialogs.font.font.fontStyle.name")
                              }, {
                                default: v(() => [
                                  s(Z(Se), {
                                    size: "tiny",
                                    options: m.value,
                                    "model-value": d.fontStyle,
                                    width: 120,
                                    type: "font",
                                    "onUpdate:modelValue": C[1] || (C[1] = (K) => d.fontStyle = String(K))
                                  }, null, 8, ["options", "model-value"])
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              s(J, {
                                label: g.$t("dialogs.font.font.size")
                              }, {
                                default: v(() => [
                                  s(Le, {
                                    modelValue: d.size,
                                    "onUpdate:modelValue": C[2] || (C[2] = (K) => d.size = K),
                                    unit: "",
                                    min: 1,
                                    max: 4e3,
                                    precision: 1,
                                    size: "tiny",
                                    style: { width: "160px" },
                                    step: 0.1,
                                    allowString: !0
                                  }, null, 8, ["modelValue"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ]),
                            _: 1
                          }),
                          s(z, { horizontal: "" }, {
                            default: v(() => [
                              s(J, {
                                label: g.$t("dialogs.font.font.asianFontName"),
                                onClick: H
                              }, {
                                default: v(() => [
                                  s(Z(Se), {
                                    options: i.value,
                                    "model-value": d.asianFontName,
                                    width: 140,
                                    type: "font",
                                    "onUpdate:modelValue": C[3] || (C[3] = (K) => d.asianFontName = String(K)),
                                    size: "tiny",
                                    maxHeight: 160
                                  }, null, 8, ["options", "model-value"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      s(I, {
                        "label-placement": "left",
                        size: "small"
                      }, {
                        default: v(() => [
                          s(z, {
                            horizontal: "",
                            style: { "margin-bottom": "8px" }
                          }, {
                            default: v(() => [
                              F("label", k5, U(g.$t("dialogs.font.font.alltext.title")), 1)
                            ]),
                            _: 1
                          }),
                          s(z, { horizontal: "" }, {
                            default: v(() => [
                              s(J, {
                                label: g.$t("dialogs.font.font.alltext.fontColor")
                              }, {
                                default: v(() => [
                                  s(Wt, {
                                    "icon-name": "fontColor_16",
                                    tooltip: g.$t("toolbar.start.fontClolor"),
                                    "is-select-event": !0,
                                    class: "global-small-icon-dropdown-button",
                                    cmd: Z(l).FontColor,
                                    to: "body",
                                    onSelect: C[4] || (C[4] = (K) => B(K))
                                  }, null, 8, ["tooltip", "cmd"])
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              s(J, {
                                label: g.$t("dialogs.font.font.alltext.underline")
                              }, {
                                default: v(() => [
                                  s(Ro, {
                                    modelValue: d.underline,
                                    "onUpdate:modelValue": [
                                      C[5] || (C[5] = (K) => d.underline = K),
                                      c
                                    ],
                                    options: h.value,
                                    width: 120,
                                    type: "font",
                                    size: "tiny",
                                    maxHeight: 200,
                                    showToolTips: !0
                                  }, null, 8, ["modelValue", "options"])
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              s(J, {
                                label: g.$t("dialogs.font.font.alltext.underlineColor")
                              }, {
                                default: v(() => [
                                  s(Wt, {
                                    "icon-name": "fontColor_16",
                                    "default-color": d.underlineColor,
                                    "is-select-event": !0,
                                    tooltip: g.$t("toolbar.start.fontClolor"),
                                    class: "global-small-icon-dropdown-button",
                                    cmd: Z(l).UnderlineColor,
                                    to: "body",
                                    onSelect: C[6] || (C[6] = (K) => S(K)),
                                    "show-auto": !0
                                  }, null, 8, ["default-color", "tooltip", "cmd"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ]),
                            _: 1
                          }),
                          s(z, { horizontal: "" }, {
                            default: v(() => [
                              F("label", x5, U(g.$t("dialogs.font.font.effect.title")), 1)
                            ]),
                            _: 1
                          }),
                          s(z, {
                            horizontal: "",
                            style: { "margin-bottom": "8px" }
                          }, {
                            default: v(() => [
                              s(E, {
                                "y-gap": 8,
                                cols: 2,
                                class: "checkbox-grid",
                                style: { width: "450px" }
                              }, {
                                default: v(() => [
                                  s(N, null, {
                                    default: v(() => [
                                      s(A, {
                                        checked: (d.effect.strikethrough & Z(de).SINGLE_STRIKE) == Z(de).SINGLE_STRIKE,
                                        "on-update:checked": (K) => V(K),
                                        indeterminate: d.effect.strikethrough != Z(de).SINGLE_STRIKE && (d.effect.strikethrough & Z(de).SINGLE_STRIKE) == Z(de).SINGLE_STRIKE,
                                        label: g.$t("dialogs.font.font.effect.strikethrough")
                                      }, null, 8, ["checked", "on-update:checked", "indeterminate", "label"])
                                    ]),
                                    _: 1
                                  }),
                                  s(N, null, {
                                    default: v(() => [
                                      s(A, {
                                        checked: d.effect.smallCaps,
                                        "on-update:checked": (K) => d.effect.smallCaps = K,
                                        label: g.$t("dialogs.font.font.effect.smallCaps")
                                      }, null, 8, ["checked", "on-update:checked", "label"])
                                    ]),
                                    _: 1
                                  }),
                                  s(N, null, {
                                    default: v(() => [
                                      s(A, {
                                        checked: (d.effect.strikethrough & Z(de).DOUBLE_STRIKE) == Z(de).DOUBLE_STRIKE,
                                        "on-update:checked": (K) => L(K),
                                        indeterminate: d.effect.strikethrough != Z(de).DOUBLE_STRIKE && (d.effect.strikethrough & Z(de).DOUBLE_STRIKE) == Z(de).DOUBLE_STRIKE,
                                        label: g.$t("dialogs.font.font.effect.doubleStrike")
                                      }, null, 8, ["checked", "on-update:checked", "indeterminate", "label"])
                                    ]),
                                    _: 1
                                  }),
                                  s(N, null, {
                                    default: v(() => [
                                      s(A, {
                                        checked: d.effect.allCaps,
                                        "on-update:checked": (K) => d.effect.allCaps = K,
                                        label: g.$t("dialogs.font.font.effect.allCaps")
                                      }, null, 8, ["checked", "on-update:checked", "label"])
                                    ]),
                                    _: 1
                                  }),
                                  s(N, { style: { position: "relative" } }, {
                                    default: v(() => [
                                      s(A, {
                                        checked: d.effect.superscript,
                                        indeterminate: typeof d.offset == "string",
                                        "on-update:checked": (K) => {
                                          d.effect.superscript = K, x.value = !0;
                                        },
                                        label: g.$t("dialogs.font.font.effect.superscript")
                                      }, null, 8, ["checked", "indeterminate", "on-update:checked", "label"]),
                                      s(J, {
                                        label: g.$t("dialogs.font.font.effect.offset"),
                                        class: "offset-item"
                                      }, {
                                        default: v(() => [
                                          s(Le, {
                                            modelValue: d.offset,
                                            "onUpdate:modelValue": C[7] || (C[7] = (K) => d.offset = K),
                                            unit: "%",
                                            min: -100,
                                            max: 100,
                                            precision: 0,
                                            width: 60,
                                            allowString: !0
                                          }, null, 8, ["modelValue"])
                                        ]),
                                        _: 1
                                      }, 8, ["label"])
                                    ]),
                                    _: 1
                                  }),
                                  s(N),
                                  s(N, null, {
                                    default: v(() => [
                                      s(A, {
                                        checked: d.effect.subscript,
                                        indeterminate: typeof d.offset == "string",
                                        "on-update:checked": (K) => {
                                          d.effect.subscript = K, x.value = !0;
                                        },
                                        label: g.$t("dialogs.font.font.effect.subscript")
                                      }, null, 8, ["checked", "indeterminate", "on-update:checked", "label"])
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["tab"]),
                  s(Q, {
                    class: "tab-pane",
                    name: "character",
                    tab: g.$t("dialogs.font.character.name")
                  }, {
                    default: v(() => [
                      s(I, {
                        "label-placement": "left",
                        size: "small"
                      }, {
                        default: v(() => [
                          s(z, { horizontal: "" }, {
                            default: v(() => [
                              s(J, {
                                label: g.$t("dialogs.font.character.spacing.name")
                              }, {
                                default: v(() => [
                                  s(Z(Se), {
                                    size: "tiny",
                                    "model-value": d.spacing,
                                    options: p.value,
                                    "onUpdate:modelValue": C[8] || (C[8] = (K) => d.spacing = String(K)),
                                    width: 100
                                  }, null, 8, ["model-value", "options"])
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              s(J, {
                                label: g.$t("dialogs.font.character.by.name")
                              }, {
                                default: v(() => [
                                  s(Le, {
                                    modelValue: d.by,
                                    "onUpdate:modelValue": C[9] || (C[9] = (K) => d.by = K),
                                    unit: "",
                                    width: 120,
                                    allowString: !0,
                                    class: "by-input",
                                    min: 0,
                                    max: 1e3
                                  }, null, 8, ["modelValue"]),
                                  F("span", null, U(g.$t("dialogs.font.character.by.unit")), 1)
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["tab"])
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), H5 = /* @__PURE__ */ ne(Z5, [["__scopeId", "data-v-3d2ede5b"]]), V5 = { class: "custom-panel" }, C5 = { class: "title" }, D5 = { class: "title" }, A5 = { class: "title" }, B5 = /* @__PURE__ */ $({
  __name: "ParagraphSettingDialog",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(e, { expose: t }) {
    const a = le(se), { t: n } = ke(), o = me();
    let r;
    const i = j(() => {
      var H;
      return ((H = o == null ? void 0 : o.getters["command/textPropertyData"]) == null ? void 0 : H.fontSize) || 0;
    }), m = Fe(e, "modelValue"), p = R([
      {
        label: n("dialogs.paragraph.indent.common.left"),
        value: 1
      },
      {
        label: n("dialogs.paragraph.indent.common.center"),
        value: 2
      },
      {
        label: n("dialogs.paragraph.indent.common.right"),
        value: 0
      },
      {
        label: n("dialogs.paragraph.indent.common.justify"),
        value: 3
      },
      {
        label: n("dialogs.paragraph.indent.common.distribute"),
        value: 4
      }
    ]), h = R([
      {
        label: n("dialogs.paragraph.indent.indent.none"),
        value: "none"
      },
      {
        label: n("dialogs.paragraph.indent.indent.firstLine"),
        value: "firstLine"
      },
      {
        label: n("dialogs.paragraph.indent.indent.hang"),
        value: "hang"
      }
    ]), b = R([
      {
        label: n("dialogs.paragraph.indent.spacing.single"),
        value: "single"
      },
      {
        label: n("dialogs.paragraph.indent.spacing.oneHalf"),
        value: "oneHalf"
      },
      {
        label: n("dialogs.paragraph.indent.spacing.double"),
        value: "double"
      },
      {
        label: n("dialogs.paragraph.indent.spacing.fixed"),
        value: "fixed"
      },
      {
        label: n("dialogs.paragraph.indent.spacing.multiple"),
        value: "multiple"
      }
    ]), d = R({}), k = ge({
      alignment: 2,
      indentBeforeText: 0,
      special: "none",
      by: 0,
      spaceBefore: 10,
      spaceAfter: 0,
      lineSpace: "single",
      at: 0.9
    }), x = j(() => k.lineSpace === "fixed" ? n("unit.pt") : "");
    q(() => k.special, (H, B) => {
      B == "none" && H !== "none" && H !== null && !k.by ? k.by = 1.27 : B !== "none" && H == "none" && (k.by = 0);
    }), q(() => k.lineSpace, (H, B) => {
      ["single", "oneHalf", "double"].includes(H) && (k.at = 0), B !== "multiple" && H === "multiple" && k.at === 0 ? k.at = 3 : H === "fixed" && (k.at = Number((i.value * 1.2).toFixed(2)));
    });
    function w(H, B) {
      d.value = H, r = B, m.value = !0, d.value && Object.assign(k, d.value), (k.alignment > 4 || k.alignment < 0) && (k.alignment = null);
    }
    function f() {
      if (r)
        return r();
      let H = y();
      a.run(l.ParagraphSetting, { value: H }), m.value = !1;
    }
    function y() {
      let H = {};
      for (let B in k)
        k[B] !== d.value[B] && (H[B] = k[B]);
      return H.by && (H.special = k.special), H.at && (H.lineSpace = k.lineSpace), (H.special || H.special !== "none") && !H.by && (H.by = k.by), H;
    }
    function M() {
      m.value = !1;
    }
    return t({
      openPopover: w
    }), (H, B) => {
      const S = G("n-form-item"), c = G("n-space"), V = G("n-form"), L = G("n-tab-pane"), g = G("n-tabs");
      return D(), O("div", null, [
        s(Z(Ee), {
          show: m.value,
          "onUpdate:show": B[8] || (B[8] = (C) => m.value = C),
          title: H.$t("dialogs.paragraph.name"),
          width: 480,
          draggable: !0
        }, {
          action: v(() => [
            s(Z(ue), {
              label: H.$t("common.cancel"),
              onClickButton: M,
              type: "standard"
            }, null, 8, ["label"]),
            s(Z(ue), {
              label: H.$t("common.confirm"),
              onClickButton: f
            }, null, 8, ["label"])
          ]),
          default: v(() => [
            F("div", V5, [
              s(g, {
                class: "card-tabs",
                "default-value": "indent",
                size: "small",
                animated: "",
                "pane-wrapper-style": "margin: 0 -2px",
                "pane-style": "padding-left: 2px; padding-right: 2px; box-sizing: border-box",
                type: "line"
              }, {
                default: v(() => [
                  s(L, {
                    class: "tab-pane",
                    name: "indent",
                    tab: H.$t("dialogs.paragraph.indent.name")
                  }, {
                    default: v(() => [
                      s(V, {
                        "label-placement": "left",
                        size: "small"
                      }, {
                        default: v(() => [
                          s(c, { vertical: "" }, {
                            default: v(() => [
                              F("label", C5, U(H.$t("dialogs.paragraph.indent.common.name")), 1),
                              s(c, { horizontal: "" }, {
                                default: v(() => [
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.common.align")
                                  }, {
                                    default: v(() => [
                                      s(Z(Se), {
                                        size: "tiny",
                                        options: p.value,
                                        "model-value": k.alignment,
                                        width: 120,
                                        type: "font",
                                        valueIsNumber: !0,
                                        "onUpdate:modelValue": B[0] || (B[0] = (C) => k.alignment = C)
                                      }, null, 8, ["options", "model-value"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          s(c, { vertical: "" }, {
                            default: v(() => [
                              F("label", D5, U(H.$t("dialogs.paragraph.indent.indent.name")), 1),
                              s(c, { horizontal: "" }, {
                                default: v(() => [
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.indent.before")
                                  }, {
                                    default: v(() => [
                                      s(Le, {
                                        modelValue: k.indentBeforeText,
                                        "onUpdate:modelValue": B[1] || (B[1] = (C) => k.indentBeforeText = C),
                                        unit: H.$t("unit.cm"),
                                        width: 100,
                                        precision: 2,
                                        step: 0.1,
                                        max: 142.24,
                                        min: 0
                                      }, null, 8, ["modelValue", "unit"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.indent.special")
                                  }, {
                                    default: v(() => [
                                      s(Z(Se), {
                                        size: "tiny",
                                        options: h.value,
                                        "model-value": k.special,
                                        width: 80,
                                        type: "font",
                                        "onUpdate:modelValue": B[2] || (B[2] = (C) => k.special = String(C))
                                      }, null, 8, ["options", "model-value"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.indent.metric")
                                  }, {
                                    default: v(() => [
                                      s(Le, {
                                        modelValue: k.by,
                                        "onUpdate:modelValue": B[3] || (B[3] = (C) => k.by = C),
                                        unit: H.$t("unit.cm"),
                                        width: 100,
                                        precision: 2,
                                        disabled: k.special === "none" || k.special === "",
                                        step: 0.1,
                                        min: 0,
                                        max: 142.24
                                      }, null, 8, ["modelValue", "unit", "disabled"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          s(c, { vertical: "" }, {
                            default: v(() => [
                              F("label", A5, U(H.$t("dialogs.paragraph.indent.spacing.name")), 1),
                              s(c, { horizontal: "" }, {
                                default: v(() => [
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.spacing.paragraphBefore")
                                  }, {
                                    default: v(() => [
                                      s(Le, {
                                        modelValue: k.spaceBefore,
                                        "onUpdate:modelValue": B[4] || (B[4] = (C) => k.spaceBefore = C),
                                        unit: H.$t("unit.pt"),
                                        width: 100,
                                        step: 6,
                                        min: 0,
                                        max: 1584,
                                        precision: 2
                                      }, null, 8, ["modelValue", "unit"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.spacing.lineSpacing")
                                  }, {
                                    default: v(() => [
                                      s(Z(Se), {
                                        size: "tiny",
                                        options: b.value,
                                        "model-value": k.lineSpace,
                                        width: 100,
                                        type: "font",
                                        maxHeight: 80,
                                        "onUpdate:modelValue": B[5] || (B[5] = (C) => k.lineSpace = String(C))
                                      }, null, 8, ["options", "model-value"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.spacing.metric")
                                  }, {
                                    default: v(() => [
                                      s(Le, {
                                        modelValue: k.at,
                                        "onUpdate:modelValue": B[6] || (B[6] = (C) => k.at = C),
                                        unit: x.value,
                                        width: 100,
                                        step: 0.5,
                                        min: 0,
                                        max: k.lineSpace === "fixed" ? 1584 : 9.99,
                                        precision: 2,
                                        disabled: !/fixed|multiple/.test(k.lineSpace)
                                      }, null, 8, ["modelValue", "unit", "max", "disabled"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"]),
                                  s(S, {
                                    label: H.$t("dialogs.paragraph.indent.spacing.paragraphAfter")
                                  }, {
                                    default: v(() => [
                                      s(Le, {
                                        modelValue: k.spaceAfter,
                                        "onUpdate:modelValue": B[7] || (B[7] = (C) => k.spaceAfter = C),
                                        unit: H.$t("unit.pt"),
                                        width: 100,
                                        step: 6,
                                        min: 0,
                                        max: 1584,
                                        precision: 2
                                      }, null, 8, ["modelValue", "unit"])
                                    ]),
                                    _: 1
                                  }, 8, ["label"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["tab"])
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), N5 = /* @__PURE__ */ ne(B5, [["__scopeId", "data-v-4510c957"]]), R5 = { class: "custom-panel" }, T5 = { key: 0 }, P5 = { style: { position: "relative", "margin-left": "15px" } }, L5 = { key: 1 }, I5 = /* @__PURE__ */ $({
  __name: "LinkSettingDialog",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(e, { expose: t }) {
    const { t: a } = ke(), n = me(), o = R(null), r = le(se), i = j(() => (n == null ? void 0 : n.getters["file/firstNum"]) || 1);
    Xt();
    const m = Fe(e, "modelValue"), p = {
      linkType: Be.INTERNAL,
      targetSlide: "nextslide",
      slideNumber: i.value,
      show: void 0,
      screenHintInfo: "",
      url: "",
      showDelete: !0
    }, h = ge({ ...p }), b = j(() => {
      var c;
      let S = ((c = n == null ? void 0 : n.getters) == null ? void 0 : c["file/pageCount"]) || 1;
      return h.slideNumber = h.slideNumber ?? i.value, Array.from({ length: S - i.value + 1 }).map((V, L) => ({
        label: `${L + i.value}`,
        value: L + i.value
      }));
    }), d = j(() => {
      let S = (n == null ? void 0 : n.getters["command/getVal"](l.InsertLink)) || {};
      return Object.assign({}, p, S);
    });
    q(d, (S) => {
      S && (Object.assign(h, p, S), S.show == null && (h.show = void 0));
    });
    const k = ge({
      url: [{ required: !0, message: a("dialogs.insertLink.external.urlRequired"), trigger: "blur" }]
    }), x = [
      {
        label: a("dialogs.insertLink.internal.name"),
        key: Be.INTERNAL,
        value: Be.INTERNAL,
        style: {
          fontSize: "12px"
        }
      },
      {
        label: a("dialogs.insertLink.external.name"),
        key: Be.EXTERNAL,
        value: Be.EXTERNAL,
        style: {
          fontSize: "12px"
        }
      }
    ], w = ge([
      {
        label: a("dialogs.insertLink.internal.nextSlide"),
        value: "nextslide"
      },
      {
        label: a("dialogs.insertLink.internal.previousSlide"),
        value: "previousslide"
      },
      {
        label: a("dialogs.insertLink.internal.firstSlide"),
        value: "firstslide"
      },
      {
        label: a("dialogs.insertLink.internal.lastSlide"),
        value: "lastslide"
      },
      {
        label: a("dialogs.insertLink.internal.toSlide"),
        value: "toslide"
      }
    ]);
    function f() {
      m.value = !0;
    }
    function y() {
      let S = H();
      h.linkType == Be.EXTERNAL ? o.value.validate((c) => {
        if (c)
          return Object.assign(h, p);
        m.value = !1, r.run(l.InsertLink, { value: S }), Object.assign(h, p);
      }) : (m.value = !1, r.run(l.InsertLink, { value: S }), Object.assign(h, p));
    }
    function M() {
      Object.assign(h, p), r.run(l.InsertLink, { value: null }), m.value = !1;
    }
    function H() {
      if (h.linkType == Be.INTERNAL) {
        let S = {
          linkType: Be.INTERNAL,
          targetSlide: h.targetSlide,
          show: h.show,
          screenHintInfo: h.screenHintInfo,
          showDelete: h.showDelete
        };
        return h.targetSlide == "toslide" && (S.slideNumber = h.slideNumber), S;
      } else
        return {
          linkType: Be.EXTERNAL,
          url: h.url,
          show: h.show,
          screenHintInfo: h.screenHintInfo,
          showDelete: h.showDelete
        };
    }
    function B() {
      Object.assign(h, p), m.value = !1;
    }
    return t({
      openPopover: f
    }), (S, c) => {
      const V = G("n-select"), L = G("n-form-item"), g = G("n-radio"), C = G("n-space"), J = G("n-radio-group"), z = G("n-input"), I = G("n-form");
      return D(), O("div", null, [
        s(Z(Ee), {
          show: m.value,
          "onUpdate:show": c[8] || (c[8] = (A) => m.value = A),
          title: S.$t("dialogs.insertLink.title"),
          width: 410,
          draggable: !0
        }, {
          action: v(() => [
            h.showDelete ? (D(), X(Z(ue), {
              key: 0,
              label: S.$t("dialogs.insertLink.deleteLink"),
              onClickButton: M,
              type: "accent"
            }, null, 8, ["label"])) : re("", !0),
            s(Z(ue), {
              label: S.$t("common.cancel"),
              onClickButton: B,
              type: "standard"
            }, null, 8, ["label"]),
            s(Z(ue), {
              label: S.$t("common.confirm"),
              onClickButton: y,
              disabled: !h.targetSlide
            }, null, 8, ["label", "disabled"])
          ]),
          default: v(() => [
            F("div", R5, [
              s(I, {
                ref_key: "formRef",
                ref: o,
                model: h,
                rules: k,
                "label-placement": "top",
                style: { maxWidth: "394px" }
              }, {
                default: v(() => [
                  s(L, null, {
                    default: v(() => [
                      F("span", null, U(S.$t("dialogs.insertLink.linkType")), 1),
                      s(V, {
                        value: h.linkType,
                        "onUpdate:value": c[0] || (c[0] = (A) => h.linkType = A),
                        options: x,
                        size: "tiny",
                        style: { width: "280px", "margin-left": "10px" }
                      }, null, 8, ["value"])
                    ]),
                    _: 1
                  }),
                  h.linkType == Z(Be).INTERNAL ? (D(), O("div", T5, [
                    F("div", P5, [
                      s(J, {
                        value: h.targetSlide,
                        "onUpdate:value": c[1] || (c[1] = (A) => h.targetSlide = A),
                        name: "radiogroup"
                      }, {
                        default: v(() => [
                          s(C, { vertical: "" }, {
                            default: v(() => [
                              (D(!0), O(pe, null, be(w, (A, N) => (D(), X(g, {
                                key: A.value,
                                value: A.value,
                                size: "small",
                                style: { "font-size": "12px" }
                              }, {
                                default: v(() => [
                                  ae(U(A.label), 1)
                                ]),
                                _: 2
                              }, 1032, ["value"]))), 128))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["value"]),
                      s(Z(Se), {
                        options: b.value,
                        modelValue: h.slideNumber,
                        width: 100,
                        menuWidth: 80,
                        valueIsNumber: !0,
                        size: "tiny",
                        maxHeight: 160,
                        disabled: h.targetSlide != "toslide",
                        "onUpdate:modelValue": c[2] || (c[2] = (A) => h.slideNumber = String(A)),
                        style: { position: "absolute", bottom: "0px", left: "80px" },
                        textAlign: "center"
                      }, null, 8, ["options", "modelValue", "disabled"])
                    ]),
                    s(L, {
                      label: S.$t("dialogs.insertLink.internal.show"),
                      style: { "margin-top": "10px" }
                    }, {
                      default: v(() => [
                        s(z, {
                          value: h.show,
                          "onUpdate:value": c[3] || (c[3] = (A) => h.show = A),
                          type: "text",
                          size: "tiny",
                          disabled: h.show === void 0
                        }, null, 8, ["value", "disabled"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(L, {
                      label: S.$t("dialogs.insertLink.internal.screenHintInfo"),
                      style: { "margin-top": "10px" }
                    }, {
                      default: v(() => [
                        s(z, {
                          value: h.screenHintInfo,
                          "onUpdate:value": c[4] || (c[4] = (A) => h.screenHintInfo = A),
                          type: "text",
                          size: "tiny"
                        }, null, 8, ["value"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ])) : h.linkType == Z(Be).EXTERNAL ? (D(), O("div", L5, [
                    s(L, {
                      label: S.$t("dialogs.insertLink.external.url"),
                      path: "url",
                      style: { display: "flex", "align-items": "center", "flex-wrap": "wrap" }
                    }, {
                      default: v(() => [
                        s(z, {
                          value: h.url,
                          "onUpdate:value": c[5] || (c[5] = (A) => h.url = A),
                          type: "text",
                          size: "tiny",
                          style: { "margin-left": "7px", width: "280px" }
                        }, null, 8, ["value"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(L, {
                      label: S.$t("dialogs.insertLink.external.show"),
                      style: { "margin-top": "10px" }
                    }, {
                      default: v(() => [
                        s(z, {
                          value: h.show,
                          "onUpdate:value": c[6] || (c[6] = (A) => h.show = A),
                          type: "text",
                          size: "tiny",
                          disabled: h.show === void 0
                        }, null, 8, ["value", "disabled"])
                      ]),
                      _: 1
                    }, 8, ["label"]),
                    s(L, {
                      label: S.$t("dialogs.insertLink.external.screenHintInfo"),
                      style: { "margin-top": "10px" }
                    }, {
                      default: v(() => [
                        s(z, {
                          value: h.screenHintInfo,
                          "onUpdate:value": c[7] || (c[7] = (A) => h.screenHintInfo = A),
                          type: "text",
                          size: "tiny"
                        }, null, 8, ["value"])
                      ]),
                      _: 1
                    }, 8, ["label"])
                  ])) : re("", !0)
                ]),
                _: 1
              }, 8, ["model", "rules"])
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), E5 = /* @__PURE__ */ ne(I5, [["__scopeId", "data-v-01003b3a"]]), F5 = ["onMousedown"], z5 = /* @__PURE__ */ $({
  __name: "EditableSelect",
  props: {
    modelValue: {},
    options: {},
    placeholder: { default: "" },
    disabled: { type: Boolean, default: !1 },
    width: {},
    menuWidth: { default: 0 },
    validateInput: {},
    type: { default: "" },
    size: { default: "medium" },
    maxHeight: {},
    valueIsNumber: { type: Boolean, default: !1 },
    minWidth: {},
    textAlign: { default: "left" },
    activeBgColor: {},
    activeTextColor: {}
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: t }) {
    const a = e, n = t, o = R(!1), r = R(""), i = R(null), m = R(null), p = {
      Input: {
        // default
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        heightMedium: "24px",
        fontSizeMedium: "12px",
        color: "var(--input-bg)",
        // 背景色
        textColor: "var(--button-text-standard)",
        iconColor: "var(--icon-secondary)",
        iconColorPressed: "var(--icon-secondary)",
        // hover
        borderHover: "1px solid var(--split-view-border)",
        iconColorHover: "var(--icon-secondary)",
        // focus
        borderFocus: "1px solid var(--accent-color-blue)",
        boxShadowFocus: "transparent",
        // disabled
        borderDisabled: "1px solid var(--disable-button-border)",
        textColorDisabled: "var(--disable-button-text)",
        iconColorDisabled: "var(--icon-disabled)"
      },
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    }, h = R("default"), b = R(void 0), d = j(() => h.value == "focus" || f.value == !0 ? {
      backgroundColor: "var(--disable-button-border)"
    } : {
      backgroundColor: "transparent"
    });
    q(
      () => a.modelValue,
      (g) => {
        g == null || g == null ? r.value = "" : (b.value = a.options.find((C) => a.valueIsNumber ? C.value == g || C.keys && C.keys.includes(g) : C.value == String(g) || C.keys && C.keys.includes(String(g))), r.value = b.value ? b.value.label : String(g));
      },
      { immediate: !0 }
    ), q(
      () => a.options,
      (g, C) => {
        C.length == 0 && setTimeout(() => {
          i && i.value && m.value && i.value.scrollIntoView({ block: "nearest" });
        }, 100);
      }
    );
    const k = j(() => ({
      width: a.width ? typeof a.width == "number" ? `${a.width}px` : a.width : "auto"
    })), x = R(null), w = R(null), f = j(() => a.options.length === 0 ? !1 : o.value);
    function y() {
      var g;
      a.disabled || (o.value ? (o.value = !1, (g = w.value) == null || g.blur()) : (o.value = !0, B()));
    }
    function M(g) {
      var C;
      r.value = g.label, b.value = g, S(), o.value = !1, (C = w.value) == null || C.blur();
    }
    function H(g) {
      var J;
      const C = g.relatedTarget;
      (J = x.value) != null && J.contains(C) || (o.value = !1);
    }
    function B() {
      Ce(() => {
        var C, J, z;
        (C = w.value) == null || C.focus();
        const g = (J = w.value) == null ? void 0 : J.inputElRef;
        (z = g == null ? void 0 : g.select) == null || z.call(g), i && i.value && m.value && i.value.scrollIntoView({ block: "nearest" });
      });
    }
    function S() {
      var g, C;
      a.validateInput && !a.validateInput(r.value) || (n("update:modelValue", ((g = b.value) == null ? void 0 : g.value) || ""), n("change", ((C = b.value) == null ? void 0 : C.value) || ""));
    }
    function c(g) {
      if (a.type !== "font" && a.menuWidth > 0)
        return {
          width: a.menuWidth + "px"
        };
      if (a.type !== "font") return {};
      let C = {
        fontFamily: L(g.value),
        lineHeight: "20px",
        fontWeight: "normal",
        textAlign: a.textAlign
      };
      return a.minWidth ? C.width = a.minWidth + "px" : a.width && (C.width = a.width + "px"), a.textAlign === "left" && (C.paddingLeft = "5px"), a.textAlign === "right" && (C.paddingRight = "5px"), C;
    }
    function V(g) {
      var J, z;
      let C = {};
      return a.activeBgColor && g.value === ((J = b.value) == null ? void 0 : J.value) && (C.backgroundColor = a.activeBgColor), a.activeTextColor && g.value === ((z = b.value) == null ? void 0 : z.value) && (C.color = a.activeTextColor), C;
    }
    function L(g) {
      return `"${g}", "Segoe UI", "Microsoft YaHei", Helvetica, Arial, sans-serif`;
    }
    return (g, C) => {
      const J = G("n-icon"), z = G("n-input"), I = G("n-ellipsis"), A = G("n-config-provider");
      return D(), O("div", null, [
        s(A, { "theme-overrides": p }, {
          default: v(() => [
            s(Z(ta), {
              show: f.value,
              trigger: "manual",
              placement: "bottom-start",
              "show-arrow": !1,
              to: !1,
              style: { "max-width": "200px" }
            }, {
              trigger: v(() => [
                F("div", {
                  ref_key: "rootRef",
                  ref: x,
                  style: ve(k.value),
                  onFocusout: H,
                  onFocusin: B
                }, [
                  s(z, {
                    ref_key: "inputRef",
                    ref: w,
                    value: r.value,
                    "onUpdate:value": C[0] || (C[0] = (N) => r.value = N),
                    placeholder: e.placeholder,
                    disabled: e.disabled,
                    size: e.size,
                    onKeydown: Me(fe(S, ["prevent"]), ["enter"]),
                    onFocus: C[1] || (C[1] = (N) => h.value = "focus"),
                    onBlur: C[2] || (C[2] = (N) => h.value = "default")
                  }, {
                    suffix: v(() => [
                      s(J, {
                        class: "arrow",
                        onMousedown: fe(y, ["prevent"]),
                        size: "12",
                        style: ve(d.value)
                      }, {
                        default: v(() => [
                          At(s(Z(ea), null, null, 512), [
                            [Bt, f.value]
                          ]),
                          At(s(Z($t), null, null, 512), [
                            [Bt, !f.value]
                          ])
                        ]),
                        _: 1
                      }, 8, ["style"])
                    ]),
                    _: 1
                  }, 8, ["value", "placeholder", "disabled", "size", "onKeydown"])
                ], 36)
              ]),
              default: v(() => [
                s(Z(Mt), {
                  ref_key: "scrollbarRef",
                  ref: m,
                  "max-height": e.maxHeight
                }, {
                  default: v(() => [
                    (D(!0), O(pe, null, be(e.options, (N) => {
                      var E;
                      return D(), O("div", {
                        key: N.value,
                        class: We(["global-basic-display-text global-menu-list-item item", { active: N.value === ((E = b.value) == null ? void 0 : E.value) }]),
                        style: ve(V(N)),
                        onMousedown: fe((Q) => M(N), ["prevent"]),
                        ref_for: !0,
                        ref: (Q) => {
                          N.label === r.value && (i.value = Q);
                        }
                      }, [
                        s(I, {
                          style: ve(c(N))
                        }, {
                          default: v(() => [
                            ae(U(N.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["style"])
                      ], 46, F5);
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["max-height"])
              ]),
              _: 1
            }, 8, ["show"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), xt = /* @__PURE__ */ ne(z5, [["__scopeId", "data-v-9ecf97e4"]]), O5 = { class: "custom-panel" }, j5 = { class: "title" }, U5 = { style: { "font-size": "12px" } }, G5 = { class: "title" }, W5 = ["width", "height"], Q5 = { class: "title" }, K5 = { style: { "font-size": "12px" } }, J5 = { class: "title" }, q5 = ["width", "height"], Zt = 260, Ht = 345, Y5 = /* @__PURE__ */ $({
  __name: "HeaderFooterDialog",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(e, { expose: t }) {
    const a = le(st, null), n = me(), o = le(se), r = R(null), i = R(null), { t: m } = ke(), p = j(() => n.getters["command/getVal"](l.GetDateTimeList)), h = j(() => n.getters["command/getVal"](l.GetNotesHandoutDateTimeList)), b = j(() => n.getters["command/getVal"](l.GetSlideLayoutData)), d = j(() => n.getters["command/getVal"](l.GetNotesHandoutData)), k = j(() => n.getters["command/getVal"](l.SetHeaderFooter)), x = j(() => {
      var A;
      return (A = n.getters) == null ? void 0 : A["command/viewName"];
    }), w = ge([
      {
        label: m("dialogs.headerFooter.cn"),
        value: "zh-CN"
      },
      {
        label: m("dialogs.headerFooter.en"),
        value: "en"
      }
    ]), f = Fe(e, "modelValue"), y = R(""), M = R(""), H = R(1), B = j(() => n.getters["command/getVal"](l.GetPixelRatio)), S = ge({
      dt: !1,
      update: 0,
      date: "",
      language: "",
      dateFormat: "",
      sldNum: !1,
      ftr: !1,
      footerText: "",
      blank: !1
    }), c = ge({
      dt: !1,
      update: 0,
      date: "",
      language: "",
      dateFormat: "",
      hdr: !1,
      headerText: "",
      sldNum: !1,
      ftr: !1,
      footerText: ""
    });
    window.addEventListener("resize", () => {
      o.run(l.GetPixelRatio, void 0);
    }), q(() => k.value, (A) => {
      Object.assign(S, A.slide), Object.assign(c, A.notesHandout), y.value = A.slideShow ? "slide" : "notesHandout", M.value = A.slide.masterLanguage, V();
    }), q(() => S.language, (A) => {
      o.run(l.GetDateTimeList, { value: A });
    }), q(() => c.language, (A) => {
      o.run(l.GetNotesHandoutDateTimeList, { value: A });
    }), q(() => [S.sldNum, S.ftr, S.dt], (A) => {
      r.value && b.value && L(r.value.getContext("2d"), b.value, S);
    }), q(() => [c.hdr, c.ftr, c.dt, c.sldNum], (A) => {
      i.value && d.value && L(i.value.getContext("2d"), d.value, c);
    }), q(() => p.value, (A) => {
      A.length !== 0 && (S.date || (S.date = A[0].value), S.dateFormat === "" && (S.dateFormat = A[0].label), H.value++);
    }), q(() => h.value, (A) => {
      A.length !== 0 && (c.date || (c.date = A[0].value), c.dateFormat === "" && (c.dateFormat = A[0].label), H.value++);
    }), q(() => y.value, (A) => {
      V();
    }), q(() => B.value, (A) => {
      r.value && b.value ? L(r.value.getContext("2d"), b.value, S) : i.value && d.value && L(i.value.getContext("2d"), d.value, c);
    });
    function V() {
      y.value === "slide" ? (p.value.length > 0 && (S.date || (S.date = p.value[0].value), S.dateFormat === "" && (S.dateFormat = p.value[0].label)), S.language || (S.language = w[0].value), Ce(() => {
        r.value && b.value && L(r.value.getContext("2d"), b.value, S);
      })) : y.value === "notesHandout" && (h.value.length > 0 && (c.date || (c.date = h.value[0].value), c.dateFormat === "" && (c.dateFormat = h.value[0].label)), c.language || (c.language = w[0].value), Ce(() => {
        i.value && d.value && L(i.value.getContext("2d"), d.value, c);
      }));
    }
    function L(A, N, E) {
      let Q = Zt / N.width * B.value, ee = Ht / N.height * B.value;
      A.clearRect(0, 0, Zt * B.value, Ht * B.value), N.list.forEach((K) => {
        A.save(), A.lineWidth = 1, [gt.PHTYPE_SLDNUM, gt.PHTYPE_FTR, gt.PHTYPE_DT, gt.PHTYPE_HDR].includes(K.type) && (E[K.type] ? A.lineWidth = 2 : A.setLineDash([4, 2])), A.translate(K.x * Q, K.y * ee), A.strokeRect(0, 0, K.width * Q, K.height * ee), A.restore();
      });
    }
    function g() {
      f.value = !0, o.run(l.SetHeaderFooter, { type: te.GET, value: { all: !1, value: {} } }), y.value = "slide", o.run(l.GetPixelRatio, void 0), o.run(l.GetSlideLayoutData, void 0), o.run(l.GetNotesHandoutData, void 0), Ce(() => {
        r.value && L(r.value.getContext("2d"), b.value, S);
      });
    }
    function C() {
      if (S.language !== M.value && x.value !== T.SlideMaster) {
        const N = (a == null ? void 0 : a.eventTarget) ?? window;
        let E = new Event("Warning");
        E.title = m("common.warning"), E.warningContent = m(M.value === "zh-CN" ? "dialogs.headerFooter.warningTextZH" : "dialogs.headerFooter.warningTextEN"), E.confirmName = m("common.confirm"), N.dispatchEvent(E);
        return;
      }
      let A = J();
      y.value = "", f.value = !1, o.run(l.SetHeaderFooter, { type: te.SET, value: { all: !1, value: A } });
    }
    function J(A = !1) {
      return {
        slide: {
          dt: S.dt,
          update: S.update,
          date: S.date,
          language: S.language,
          dateFormat: S.dateFormat,
          sldNum: S.sldNum,
          ftr: S.ftr,
          footerText: S.footerText,
          blank: S.blank
        },
        notesHandout: {
          dt: c.dt,
          update: c.update,
          date: c.date,
          language: c.language,
          dateFormat: c.dateFormat,
          hdr: c.hdr,
          headerText: c.headerText,
          sldNum: c.sldNum,
          ftr: c.ftr,
          footerText: c.footerText
        },
        slideShow: y.value === "slide"
      };
    }
    function z() {
      f.value = !1;
      let A = J(!0);
      y.value = "", o.run(l.SetHeaderFooter, { type: te.SET, value: { all: !0, value: A } });
    }
    function I() {
      f.value = !1, y.value = "";
    }
    return t({
      openPopover: g
    }), (A, N) => {
      const E = G("n-checkbox"), Q = G("n-radio"), ee = G("n-input"), K = G("n-space"), De = G("n-radio-group"), xe = G("n-form"), ze = G("n-tab-pane"), Qe = G("n-tabs");
      return D(), O("div", null, [
        s(Z(Ee), {
          show: f.value,
          "onUpdate:show": N[20] || (N[20] = (Y) => f.value = Y),
          title: A.$t("dialogs.headerFooter.name"),
          width: 600,
          draggable: !0
        }, {
          action: v(() => [
            s(Z(ue), {
              label: A.$t("common.allApply"),
              onClickButton: z,
              type: "primary"
            }, null, 8, ["label"]),
            y.value === "slide" ? (D(), X(Z(ue), {
              key: 0,
              label: A.$t("common.apply"),
              onClickButton: C,
              type: "standard"
            }, null, 8, ["label"])) : re("", !0),
            s(Z(ue), {
              label: A.$t("common.cancel"),
              onClickButton: I,
              type: "standard"
            }, null, 8, ["label"])
          ]),
          default: v(() => [
            F("div", O5, [
              s(Qe, {
                type: "card",
                class: "card-tabs",
                value: y.value,
                "onUpdate:value": N[19] || (N[19] = (Y) => y.value = Y),
                size: "small",
                "pane-wrapper-style": "margin: 0 0px",
                "pane-style": "padding-left: 2px; padding-right: 2px; box-sizing: border-box"
              }, {
                default: v(() => [
                  s(ze, {
                    class: "tab-pane",
                    name: "slide",
                    tab: A.$t("dialogs.headerFooter.slide.name")
                  }, {
                    default: v(() => [
                      s(K, {
                        horizontal: "",
                        style: { position: "relative", height: "100%" }
                      }, {
                        default: v(() => [
                          s(xe, {
                            "label-placement": "left",
                            size: "small",
                            model: S,
                            class: "form"
                          }, {
                            default: v(() => [
                              F("div", j5, U(A.$t("dialogs.headerFooter.slide.title")), 1),
                              s(K, { vertical: "" }, {
                                default: v(() => [
                                  s(E, {
                                    checked: S.dt,
                                    "onUpdate:checked": N[0] || (N[0] = (Y) => S.dt = Y),
                                    indeterminate: S.dt === null
                                  }, {
                                    default: v(() => [
                                      ae(U(A.$t("dialogs.headerFooter.slide.date")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["checked", "indeterminate"]),
                                  s(De, {
                                    value: S.update,
                                    "onUpdate:value": N[4] || (N[4] = (Y) => S.update = Y),
                                    name: "radiogroup",
                                    disabled: S.dt === !1 || S.dt === null,
                                    class: "radio-group"
                                  }, {
                                    default: v(() => [
                                      s(K, { vertical: "" }, {
                                        default: v(() => [
                                          s(Q, { value: 0 }, {
                                            default: v(() => [
                                              ae(U(A.$t("dialogs.headerFooter.slide.autoUpdate")), 1)
                                            ]),
                                            _: 1
                                          }),
                                          (D(), X(xt, {
                                            size: "tiny",
                                            options: p.value,
                                            style: { "margin-left": "5px" },
                                            "model-value": S.date,
                                            textAlign: "center",
                                            "min-width": 130,
                                            type: "font",
                                            disabled: S.update !== 0 || !S.dt,
                                            "onUpdate:modelValue": N[1] || (N[1] = (Y) => S.date = String(Y)),
                                            "max-height": 200,
                                            key: H.value.toString()
                                          }, null, 8, ["options", "model-value", "disabled"])),
                                          F("div", U5, U(A.$t("dialogs.headerFooter.slide.language")), 1),
                                          s(xt, {
                                            size: "tiny",
                                            options: w,
                                            "model-value": S.language,
                                            textAlign: "center",
                                            "min-width": 130,
                                            type: "font",
                                            style: { "margin-left": "5px" },
                                            disabled: S.update !== 0 || !S.dt,
                                            "onUpdate:modelValue": N[2] || (N[2] = (Y) => S.language = String(Y)),
                                            "max-height": 200,
                                            activeBgColor: "var(--active-bg)",
                                            activeTextColor: "#000000"
                                          }, null, 8, ["options", "model-value", "disabled"]),
                                          s(Q, { value: 1 }, {
                                            default: v(() => [
                                              ae(U(A.$t("dialogs.headerFooter.slide.fixed")), 1)
                                            ]),
                                            _: 1
                                          }),
                                          s(ee, {
                                            type: "text",
                                            size: "tiny",
                                            placeholder: A.$t("dialogs.headerFooter.slide.datePlaceholder"),
                                            value: S.dateFormat,
                                            "onUpdate:value": N[3] || (N[3] = (Y) => S.dateFormat = Y),
                                            style: { "margin-left": "5px" },
                                            "on-update:value": (Y) => S.dateFormat = Y,
                                            disabled: S.update !== 1
                                          }, null, 8, ["placeholder", "value", "on-update:value", "disabled"])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["value", "disabled"]),
                                  s(E, {
                                    checked: S.sldNum,
                                    "onUpdate:checked": N[5] || (N[5] = (Y) => S.sldNum = Y),
                                    indeterminate: S.sldNum === null
                                  }, {
                                    default: v(() => [
                                      ae(U(A.$t("dialogs.headerFooter.slide.slideNumber")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["checked", "indeterminate"]),
                                  s(E, {
                                    checked: S.ftr,
                                    "onUpdate:checked": N[6] || (N[6] = (Y) => S.ftr = Y),
                                    indeterminate: S.ftr === null
                                  }, {
                                    default: v(() => [
                                      ae(U(A.$t("dialogs.headerFooter.slide.footer")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["checked", "indeterminate"]),
                                  s(ee, {
                                    type: "text",
                                    size: "tiny",
                                    placeholder: A.$t("dialogs.headerFooter.slide.footerPlaceholder"),
                                    value: S.footerText,
                                    "onUpdate:value": N[7] || (N[7] = (Y) => S.footerText = Y),
                                    style: { "margin-left": "5px", width: "186px" },
                                    "on-update:value": (Y) => S.footerText = Y,
                                    disabled: !S.ftr
                                  }, null, 8, ["placeholder", "value", "on-update:value", "disabled"])
                                ]),
                                _: 1
                              }),
                              s(E, {
                                checked: S.blank,
                                "onUpdate:checked": N[8] || (N[8] = (Y) => S.blank = Y),
                                class: "blank"
                              }, {
                                default: v(() => [
                                  ae(U(A.$t("dialogs.headerFooter.slide.blank")), 1)
                                ]),
                                _: 1
                              }, 8, ["checked"])
                            ]),
                            _: 1
                          }, 8, ["model"]),
                          s(K, { vertical: "" }, {
                            default: v(() => [
                              F("div", G5, U(A.$t("dialogs.headerFooter.preview")), 1),
                              F("canvas", {
                                ref_key: "slidePreview",
                                ref: r,
                                class: "preview",
                                width: Zt * B.value,
                                height: Ht * B.value
                              }, null, 8, W5)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["tab"]),
                  s(ze, {
                    class: "tab-pane",
                    name: "notesHandout",
                    tab: A.$t("dialogs.headerFooter.notesHandout.name")
                  }, {
                    default: v(() => [
                      s(K, {
                        horizontal: "",
                        style: { position: "relative", height: "100%" }
                      }, {
                        default: v(() => [
                          s(xe, {
                            "label-placement": "left",
                            size: "small",
                            model: c,
                            class: "form"
                          }, {
                            default: v(() => [
                              F("div", Q5, U(A.$t("dialogs.headerFooter.notesHandout.title")), 1),
                              s(K, { vertical: "" }, {
                                default: v(() => [
                                  s(E, {
                                    checked: c.dt,
                                    "onUpdate:checked": N[9] || (N[9] = (Y) => c.dt = Y),
                                    indeterminate: c.dt === null
                                  }, {
                                    default: v(() => [
                                      ae(U(A.$t("dialogs.headerFooter.notesHandout.date")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["checked", "indeterminate"]),
                                  s(De, {
                                    value: c.update,
                                    "onUpdate:value": N[13] || (N[13] = (Y) => c.update = Y),
                                    name: "radiogroup",
                                    disabled: c.dt === !1 || c.dt === null,
                                    class: "radio-group"
                                  }, {
                                    default: v(() => [
                                      s(K, { vertical: "" }, {
                                        default: v(() => [
                                          s(Q, { value: 0 }, {
                                            default: v(() => [
                                              ae(U(A.$t("dialogs.headerFooter.notesHandout.autoUpdate")), 1)
                                            ]),
                                            _: 1
                                          }),
                                          (D(), X(xt, {
                                            size: "tiny",
                                            options: h.value,
                                            style: { "margin-left": "5px" },
                                            "model-value": c.date,
                                            textAlign: "center",
                                            "min-width": 130,
                                            type: "font",
                                            disabled: c.update !== 0 || !c.dt,
                                            "onUpdate:modelValue": N[10] || (N[10] = (Y) => c.date = String(Y)),
                                            "max-height": 200,
                                            activeBgColor: "var(--active-bg)",
                                            activeTextColor: "#000000",
                                            key: H.value.toString()
                                          }, null, 8, ["options", "model-value", "disabled"])),
                                          F("div", K5, U(A.$t("dialogs.headerFooter.notesHandout.language")), 1),
                                          s(xt, {
                                            size: "tiny",
                                            options: w,
                                            "model-value": c.language,
                                            textAlign: "center",
                                            "min-width": 130,
                                            type: "font",
                                            style: { "margin-left": "5px" },
                                            disabled: c.update !== 0 || !c.dt,
                                            "onUpdate:modelValue": N[11] || (N[11] = (Y) => c.language = String(Y)),
                                            "max-height": 200,
                                            activeBgColor: "var(--active-bg)",
                                            activeTextColor: "#000000"
                                          }, null, 8, ["options", "model-value", "disabled"]),
                                          s(Q, { value: 1 }, {
                                            default: v(() => [
                                              ae(U(A.$t("dialogs.headerFooter.notesHandout.fixed")), 1)
                                            ]),
                                            _: 1
                                          }),
                                          s(ee, {
                                            type: "text",
                                            size: "tiny",
                                            placeholder: A.$t("dialogs.headerFooter.notesHandout.datePlaceholder"),
                                            value: c.dateFormat,
                                            "onUpdate:value": N[12] || (N[12] = (Y) => c.dateFormat = Y),
                                            style: { "margin-left": "5px" },
                                            "on-update:value": (Y) => c.dateFormat = Y,
                                            disabled: c.update !== 1
                                          }, null, 8, ["placeholder", "value", "on-update:value", "disabled"])
                                        ]),
                                        _: 1
                                      })
                                    ]),
                                    _: 1
                                  }, 8, ["value", "disabled"]),
                                  s(E, {
                                    checked: c.hdr,
                                    "onUpdate:checked": N[14] || (N[14] = (Y) => c.hdr = Y),
                                    indeterminate: c.hdr === null
                                  }, {
                                    default: v(() => [
                                      ae(U(A.$t("dialogs.headerFooter.notesHandout.header")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["checked", "indeterminate"]),
                                  s(ee, {
                                    type: "text",
                                    size: "tiny",
                                    placeholder: A.$t("dialogs.headerFooter.notesHandout.headerPlaceholder"),
                                    value: c.headerText,
                                    "onUpdate:value": N[15] || (N[15] = (Y) => c.headerText = Y),
                                    style: { "margin-left": "5px", width: "186px" },
                                    "on-update:value": (Y) => c.headerText = Y,
                                    disabled: !c.hdr
                                  }, null, 8, ["placeholder", "value", "on-update:value", "disabled"]),
                                  s(E, {
                                    checked: c.sldNum,
                                    "onUpdate:checked": N[16] || (N[16] = (Y) => c.sldNum = Y),
                                    indeterminate: c.sldNum === null
                                  }, {
                                    default: v(() => [
                                      ae(U(A.$t("dialogs.headerFooter.notesHandout.pagination")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["checked", "indeterminate"]),
                                  s(E, {
                                    checked: c.ftr,
                                    "onUpdate:checked": N[17] || (N[17] = (Y) => c.ftr = Y),
                                    indeterminate: c.ftr === null
                                  }, {
                                    default: v(() => [
                                      ae(U(A.$t("dialogs.headerFooter.notesHandout.footer")), 1)
                                    ]),
                                    _: 1
                                  }, 8, ["checked", "indeterminate"]),
                                  s(ee, {
                                    type: "text",
                                    size: "tiny",
                                    placeholder: A.$t("dialogs.headerFooter.notesHandout.footerPlaceholder"),
                                    value: c.footerText,
                                    "onUpdate:value": N[18] || (N[18] = (Y) => c.footerText = Y),
                                    style: { "margin-left": "5px", width: "186px" },
                                    "on-update:value": (Y) => c.footerText = Y,
                                    disabled: !c.ftr
                                  }, null, 8, ["placeholder", "value", "on-update:value", "disabled"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["model"]),
                          s(K, { vertical: "" }, {
                            default: v(() => [
                              F("div", J5, U(A.$t("dialogs.headerFooter.preview")), 1),
                              F("canvas", {
                                ref_key: "notesHandoutPreview",
                                ref: i,
                                class: "preview",
                                width: Zt * B.value,
                                height: Ht * B.value
                              }, null, 8, q5)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["tab"])
                ]),
                _: 1
              }, 8, ["value"])
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), X5 = /* @__PURE__ */ ne(Y5, [["__scopeId", "data-v-e501b239"]]), _5 = { class: "custom-panel" }, $5 = { class: "title" }, ed = /* @__PURE__ */ $({
  __name: "LayoutPlaceHolderDialog",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(e, { expose: t }) {
    const a = me(), n = le(se), { t: o } = ke(), r = R(l.SlideMasterLayout), i = j(() => a == null ? void 0 : a.getters["command/getVal"](r.value === l.SlideMasterLayout ? l.SlideGetPlaceholder : l.NotesLayout)), m = R(Ze.NONE), p = j(() => b.value.filter((f) => !!(i.value & f.value)).map((f) => f.value)), h = Fe(e, "modelValue"), b = j(() => r.value === l.SlideMasterLayout ? [
      { label: `${o("dialogs.layoutPlaceHolder.placeHolderTitle")}`, key: Ze.TITLE, value: Ze.TITLE },
      { label: `${o("dialogs.layoutPlaceHolder.placeHolderText")}`, key: Ze.TEXT, value: Ze.TEXT },
      { label: `${o("dialogs.layoutPlaceHolder.placeHolderDate")}`, key: Ze.DATE, value: Ze.DATE },
      { label: `${o("dialogs.layoutPlaceHolder.placeHolderSlideNumber")}`, key: Ze.SLIDE_NUMBER, value: Ze.SLIDE_NUMBER },
      { label: `${o("dialogs.layoutPlaceHolder.placeHolderFooter")}`, key: Ze.FOOTER, value: Ze.FOOTER }
    ] : r.value === l.NotesLayout ? [
      { label: `${o("dialogs.layoutPlaceHolder.slideImage")}`, key: tt.SLIDE_IMAGE, value: tt.SLIDE_IMAGE },
      { label: `${o("dialogs.layoutPlaceHolder.content")}`, key: tt.NOTES_CONTENT, value: tt.NOTES_CONTENT },
      { label: `${o("dialogs.layoutPlaceHolder.resetMaster")}`, key: tt.RESET_MASTER, value: tt.RESET_MASTER }
    ] : []);
    function d(f) {
      r.value = f, h.value = !0, r.value === l.SlideMasterLayout ? n.run(l.SlideGetPlaceholder, { value: 0 }) : r.value === l.NotesLayout && n.run(l.NotesLayout, { type: te.GET, value: 0 }), m.value = p.value.reduce((y, M) => y | M, Ze.NONE);
    }
    function k(f) {
      m.value = f.reduce((y, M) => y | M, Ze.NONE), r.value === l.SlideMasterLayout ? a.commit("command/setState", { ui: { value: m.value }, cmd: l.SlideGetPlaceholder }) : a.commit("command/setState", { ui: { value: m.value }, cmd: l.NotesLayout });
    }
    function x() {
      r.value === l.SlideMasterLayout ? n.run(r.value, { value: m.value }) : r.value === l.NotesLayout && n.run(l.NotesLayout, { value: m.value, type: te.SET }), h.value = !1;
    }
    function w() {
      h.value = !1;
    }
    return t({
      openPopover: d
    }), (f, y) => {
      const M = G("n-checkbox"), H = G("n-space"), B = G("n-checkbox-group");
      return D(), O("div", null, [
        s(Z(Ee), {
          show: h.value,
          "onUpdate:show": y[0] || (y[0] = (S) => h.value = S),
          title: r.value === Z(l).SlideMasterLayout ? f.$t("dialogs.layoutPlaceHolder.title") : f.$t("dialogs.layoutPlaceHolder.notesTilte"),
          width: 200,
          draggable: !0
        }, {
          action: v(() => [
            s(Z(ue), {
              label: f.$t("common.confirm"),
              onClickButton: x
            }, null, 8, ["label"]),
            s(Z(ue), {
              label: f.$t("common.cancel"),
              onClickButton: w,
              type: "standard"
            }, null, 8, ["label"])
          ]),
          default: v(() => [
            F("div", _5, [
              F("div", $5, U(f.$t("dialogs.layoutPlaceHolder.name")), 1),
              s(B, {
                "onUpdate:value": k,
                value: p.value
              }, {
                default: v(() => [
                  s(H, {
                    vertical: "",
                    style: { "margin-top": "10px" }
                  }, {
                    default: v(() => [
                      (D(!0), O(pe, null, be(b.value, (S) => (D(), X(M, {
                        key: S.key,
                        value: S.value,
                        size: "small",
                        label: S.label,
                        style: { fontSize: "12px" }
                      }, null, 8, ["value", "label"]))), 128))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["value"])
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), td = /* @__PURE__ */ ne(ed, [["__scopeId", "data-v-0a37c35e"]]), ad = { class: "custom-panel" }, ld = /* @__PURE__ */ $({
  __name: "MasterPreserveDialog",
  setup(e, { expose: t }) {
    const { t: a } = ke(), n = R(!1);
    let o;
    function r(p) {
      o = p, n.value = !0;
    }
    function i() {
      o && o(!0), n.value = !1;
    }
    function m() {
      o && o(!1), n.value = !1;
    }
    return t({
      openPopover: r
    }), (p, h) => (D(), O("div", null, [
      s(Z(Ee), {
        show: n.value,
        "onUpdate:show": h[0] || (h[0] = (b) => n.value = b),
        title: p.$t("dialogs.preserveMaster.name"),
        width: 350,
        draggable: !0
      }, {
        action: v(() => [
          s(Z(ue), {
            label: p.$t("common.confirm"),
            onClickButton: i
          }, null, 8, ["label"]),
          s(Z(ue), {
            label: p.$t("common.cancel"),
            onClickButton: m,
            type: "standard"
          }, null, 8, ["label"])
        ]),
        default: v(() => [
          F("div", ad, [
            F("div", null, U(Z(a)("dialogs.preserveMaster.content")), 1)
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), nd = /* @__PURE__ */ ne(ld, [["__scopeId", "data-v-f5423b2c"]]), od = { class: "custom-panel" }, id = { class: "title" }, rd = { class: "title" }, sd = /* @__PURE__ */ $({
  __name: "PageSettingDialog",
  props: /* @__PURE__ */ Oe({
    cmd: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e, { expose: t }) {
    const { t: a } = ke(), n = me(), o = e, r = le(se), i = Fe(e, "modelValue"), p = R({ ...{
      slideSize: "",
      slideWidth: 0,
      slideHeight: 0,
      numberBegin: 1,
      directionSlide: "horizontal",
      directionNotesHandout: "horizontal"
    } }), h = j(() => (n == null ? void 0 : n.getters["command/getVal"](o.cmd)) || {}), b = R(!1), d = j(() => {
      var V;
      let c = ((V = n == null ? void 0 : n.getters["command/getVal"](l.GetPaperSizeOption)) == null ? void 0 : V.slideSizeOption) || [];
      return c.forEach((L) => {
        L.type === "screen16x9" && L.size.width == 338.7 && L.size.height == 190.5 && (L.type = "screen16x9_1");
      }), c;
    }), k = R(!1), x = R(!1), w = j(() => [
      ...d.value.map((c) => ({
        value: c.type,
        label: a(`dialogs.pageSetting.slideSizeOption.${c.type}`)
      }))
    ]), f = R([
      {
        value: "horizontal",
        label: a("dialogs.pageSetting.horizontal")
      },
      {
        value: "vertical",
        label: a("dialogs.pageSetting.vertical")
      }
    ]);
    q(h, (c) => {
      c && (Object.assign(p.value, { ...c }, { paperWidth: c.paperWidth / 10, paperHeight: c.paperHeight / 10, slideWidth: Number((c.slideWidth / 10).toFixed(2)), slideHeight: Number((c.slideHeight / 10).toFixed(2)) }), p.value.slideSize === "screen16x9" && p.value.slideWidth == 338.7 && p.value.slideHeight == 190.5 && (p.value.slideSize = "screen16x9_1"), p.value.slideSize.trim() === "" && (p.value.slideSize = "screen16x9"), b.value = !0);
    }), q(() => p.value.slideSize, (c) => {
      if (c === "custom")
        k.value ? k.value = !1 : (p.value.slideWidth = 29.7, p.value.slideHeight = 21);
      else {
        let V = d.value.find((L) => L.type === c);
        if (k.value = !0, V) {
          let L = Number((V.size.width / 10).toFixed(2)), g = Number((V.size.height / 10).toFixed(2)), C = Math.min(L, g), J = Math.max(L, g);
          J = Number(J.toFixed(2)), C = Number(C.toFixed(2)), x.value = !0, p.value.directionSlide === "vertical" ? (p.value.slideWidth = C, p.value.slideHeight = J) : (p.value.slideWidth = J, p.value.slideHeight = C);
        }
      }
    }), q(() => [p.value.slideWidth, p.value.slideHeight], ([c, V]) => {
      if (b.value) {
        b.value = !1;
        return;
      }
      if (c = Number(c.toFixed(2)), V = Number(V.toFixed(2)), x.value) {
        x.value = !1;
        return;
      }
      let L = d.value.find((g) => g.size.width === Number((c * 10).toFixed(1)) && g.size.height === Number((V * 10).toFixed(1)) || g.size.width === Number((V * 10).toFixed(1)) && g.size.height === Number((c * 10).toFixed(1)));
      p.value.slideSize !== "custom" && !k.value && !L ? (k.value = !0, p.value.slideSize = "custom") : (L && (p.value.slideSize = L.type), k.value = !1), p.value.directionSlide = V > c ? "vertical" : "horizontal";
    }), q(() => p.value.directionSlide, (c) => {
      let V = Math.max(p.value.slideHeight, p.value.slideWidth), L = Math.min(p.value.slideHeight, p.value.slideWidth);
      V = Number(V.toFixed(2)), L = Number(L.toFixed(2)), x.value = !0, c === "vertical" ? (p.value.slideWidth = L, p.value.slideHeight = V) : (p.value.slideWidth = V, p.value.slideHeight = L);
    });
    const y = ge({});
    function M() {
      i.value = !0, r.run(l.GetPaperSizeOption, void 0), r.run(o.cmd, { type: te.GET, value: {} });
    }
    function H() {
      i.value = !1;
      let c = B();
      c.type === "screen16x9_1" && (c.type = "screen16x9");
      const V = n == null ? void 0 : n.getters["command/viewName"];
      r.run(o.cmd, { value: c, type: te.SET, viewName: V });
    }
    function B() {
      return {
        slideWidth: Number((p.value.slideWidth * 10).toFixed(2)),
        slideHeight: Number((p.value.slideHeight * 10).toFixed(2)),
        numberBegin: Number(p.value.numberBegin),
        directionSlide: p.value.directionSlide,
        directionNotesHandout: p.value.directionNotesHandout,
        type: p.value.slideSize
      };
    }
    function S() {
      i.value = !1;
    }
    return t({
      openPopover: M
    }), (c, V) => {
      const L = G("n-space"), g = G("n-form-item"), C = G("n-radio"), J = G("n-radio-group"), z = G("n-form");
      return D(), O("div", null, [
        s(Z(Ee), {
          show: i.value,
          "onUpdate:show": V[6] || (V[6] = (I) => i.value = I),
          title: c.$t("dialogs.pageSetting.name"),
          width: 450,
          draggable: !0
        }, {
          action: v(() => [
            s(Z(ue), {
              label: c.$t("common.cancel"),
              onClickButton: S,
              type: "standard"
            }, null, 8, ["label"]),
            s(Z(ue), {
              label: c.$t("common.confirm"),
              onClickButton: H
            }, null, 8, ["label"])
          ]),
          default: v(() => [
            F("div", od, [
              s(z, {
                ref: "formRef",
                model: p.value,
                rules: y,
                "label-placement": "top",
                style: { maxWidth: "450px" }
              }, {
                default: v(() => [
                  s(L, { horizontal: "" }, {
                    default: v(() => [
                      s(L, { vertical: "" }, {
                        default: v(() => [
                          s(g, null, {
                            default: v(() => [
                              s(L, { vertical: "" }, {
                                default: v(() => [
                                  F("div", id, U(c.$t("dialogs.pageSetting.pageSize")), 1),
                                  s(Z(Se), {
                                    size: "tiny",
                                    options: w.value,
                                    "model-value": p.value.slideSize,
                                    width: 212,
                                    type: "font",
                                    valueIsNumber: !0,
                                    "max-height": 160,
                                    "onUpdate:modelValue": V[0] || (V[0] = (I) => p.value.slideSize = String(I))
                                  }, null, 8, ["options", "model-value"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          s(L, { horizontal: "" }, {
                            default: v(() => [
                              s(g, {
                                label: c.$t("dialogs.pageSetting.width")
                              }, {
                                default: v(() => [
                                  s(Le, {
                                    modelValue: p.value.slideWidth,
                                    "onUpdate:modelValue": V[1] || (V[1] = (I) => p.value.slideWidth = I),
                                    unit: c.$t("unit.cm"),
                                    width: 100,
                                    allowString: !0,
                                    precision: 2,
                                    step: 0.1,
                                    min: 2.54,
                                    max: 142.24
                                  }, null, 8, ["modelValue", "unit"])
                                ]),
                                _: 1
                              }, 8, ["label"]),
                              s(g, {
                                label: c.$t("dialogs.pageSetting.height")
                              }, {
                                default: v(() => [
                                  s(Le, {
                                    modelValue: p.value.slideHeight,
                                    "onUpdate:modelValue": V[2] || (V[2] = (I) => p.value.slideHeight = I),
                                    unit: c.$t("unit.cm"),
                                    width: 100,
                                    allowString: !0,
                                    precision: 2,
                                    step: 0.1,
                                    min: 2.54,
                                    max: 142.24
                                  }, null, 8, ["modelValue", "unit"])
                                ]),
                                _: 1
                              }, 8, ["label"])
                            ]),
                            _: 1
                          }),
                          s(g, {
                            label: c.$t("dialogs.pageSetting.numberBegin")
                          }, {
                            default: v(() => [
                              s(Le, {
                                modelValue: p.value.numberBegin,
                                "onUpdate:modelValue": V[3] || (V[3] = (I) => p.value.numberBegin = I),
                                unit: "",
                                width: 100,
                                allowString: !0,
                                min: 0,
                                precision: 0,
                                max: 999
                              }, null, 8, ["modelValue"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        _: 1
                      }),
                      s(L, {
                        style: { "margin-left": "20px" },
                        vertical: ""
                      }, {
                        default: v(() => [
                          F("div", rd, U(c.$t("dialogs.pageSetting.pageDirection")), 1),
                          s(g, {
                            label: c.$t("dialogs.pageSetting.directionSlide"),
                            style: { position: "relative", width: "140px" }
                          }, {
                            default: v(() => [
                              s(J, {
                                value: p.value.directionSlide,
                                "onUpdate:value": V[4] || (V[4] = (I) => p.value.directionSlide = I),
                                name: "radiogroup"
                              }, {
                                default: v(() => [
                                  s(L, { vertical: "" }, {
                                    default: v(() => [
                                      (D(!0), O(pe, null, be(f.value, (I, A) => (D(), X(C, {
                                        key: I.value,
                                        value: I.value,
                                        size: "small",
                                        style: { "font-size": "12px" }
                                      }, {
                                        default: v(() => [
                                          ae(U(I.label), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["value"]))), 128))
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["value"]),
                              s(Z(ye), {
                                name: p.value.directionSlide == "horizontal" ? "landscape_24" : "portrait_24",
                                size: 24,
                                style: { position: "absolute", right: "0px", top: "0px" }
                              }, null, 8, ["name"])
                            ]),
                            _: 1
                          }, 8, ["label"]),
                          s(g, {
                            label: c.$t("dialogs.pageSetting.directionNotesHandout"),
                            style: { position: "relative", width: "140px" }
                          }, {
                            default: v(() => [
                              s(J, {
                                value: p.value.directionNotesHandout,
                                "onUpdate:value": V[5] || (V[5] = (I) => p.value.directionNotesHandout = I),
                                name: "radiogroup"
                              }, {
                                default: v(() => [
                                  s(L, { vertical: "" }, {
                                    default: v(() => [
                                      (D(!0), O(pe, null, be(f.value, (I, A) => (D(), X(C, {
                                        key: I.value,
                                        value: I.value,
                                        size: "small",
                                        style: { "font-size": "12px" }
                                      }, {
                                        default: v(() => [
                                          ae(U(I.label), 1)
                                        ]),
                                        _: 2
                                      }, 1032, ["value"]))), 128))
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }, 8, ["value"]),
                              s(Z(ye), {
                                name: p.value.directionNotesHandout == "horizontal" ? "landscape_24" : "portrait_24",
                                size: 24,
                                style: { position: "absolute", right: "0px", top: "0px" }
                              }, null, 8, ["name"])
                            ]),
                            _: 1
                          }, 8, ["label"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["model", "rules"])
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), dd = /* @__PURE__ */ ne(sd, [["__scopeId", "data-v-6914175f"]]), md = { class: "custom-panel" }, hd = { class: "content" }, ud = /* @__PURE__ */ $({
  __name: "WarningDialog",
  setup(e, { expose: t }) {
    const a = me(), n = R(!1), o = R(""), r = R(""), i = R(""), m = R(void 0);
    let p;
    function h(k, { title: x, warningContent: w, confirmName: f, cancelName: y }) {
      p = k, o.value = x, r.value = w, i.value = f, m.value = y, n.value = !0;
    }
    function b() {
      p && p(), a.commit("command/setWarningDialogShow", !1), n.value = !1;
    }
    function d() {
      a.commit("command/setWarningDialogShow", !1), n.value = !1;
    }
    return t({
      openPopover: h
    }), (k, x) => (D(), O("div", null, [
      s(Z(Ee), {
        show: n.value,
        "onUpdate:show": x[0] || (x[0] = (w) => n.value = w),
        title: o.value,
        width: 350,
        draggable: !0
      }, {
        action: v(() => [
          s(Z(ue), {
            label: i.value,
            onClickButton: b
          }, null, 8, ["label"]),
          m.value ? (D(), X(Z(ue), {
            key: 0,
            type: "standard",
            label: m.value,
            onClickButton: d
          }, null, 8, ["label"])) : re("", !0)
        ]),
        default: v(() => [
          F("div", md, [
            F("div", hd, U(r.value), 1)
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), cd = /* @__PURE__ */ ne(ud, [["__scopeId", "data-v-6bae11b7"]]), pd = { class: "custom-panel" }, vd = /* @__PURE__ */ $({
  __name: "RenameDialog",
  setup(e, { expose: t }) {
    const { t: a } = ke(), n = R(!1), o = R(""), r = R(null), i = R(""), m = R(""), p = R(""), h = Xt();
    let b;
    q(() => n.value, (w) => {
      w && Promise.resolve().then(() => {
        var f;
        (f = r.value) == null || f.select();
      });
    });
    function d(w, { title: f, name: y, defaultValue: M, confirmName: H }) {
      b = w, i.value = f, m.value = y, o.value = M, p.value = H, n.value = !0;
    }
    function k() {
      if (o.value.trim() === "")
        return;
      if (o.value.length > 255) {
        h.error(a("dialogs.errorNameLength"));
        return;
      }
      let w = !1;
      b && (w = b(o.value)), w || (n.value = !1);
    }
    function x() {
      n.value = !1;
    }
    return t({
      openPopover: d
    }), (w, f) => {
      const y = G("n-input");
      return D(), O("div", null, [
        s(Z(Ee), {
          show: n.value,
          "onUpdate:show": f[1] || (f[1] = (M) => n.value = M),
          title: i.value,
          width: 240,
          draggable: !0
        }, {
          action: v(() => [
            s(Z(ue), {
              label: p.value,
              onClickButton: k
            }, null, 8, ["label"]),
            s(Z(ue), {
              label: w.$t("common.cancel"),
              onClickButton: x,
              type: "standard"
            }, null, 8, ["label"])
          ]),
          default: v(() => [
            F("div", pd, [
              F("div", null, U(m.value), 1),
              s(y, {
                value: o.value,
                "onUpdate:value": f[0] || (f[0] = (M) => o.value = M),
                size: "tiny",
                ref_key: "inputRef",
                ref: r,
                maxlength: 255
              }, null, 8, ["value"])
            ])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), gd = /* @__PURE__ */ ne(vd, [["__scopeId", "data-v-891cdc51"]]), fd = { class: "app-shell" }, bd = { class: "app-stage" }, wd = /* @__PURE__ */ $({
  __name: "App",
  setup(e) {
    const t = le(se), a = me(), n = vo(), { t: o } = ke(), r = R(null), i = R(null), m = R(null), p = j(
      () => !a.state.file.isReady && !a.state.file.hasError
    ), h = R(null), b = R(null), d = R(null), k = R(null), x = R(null), w = R(null), f = R(null), y = R(null), M = R(null), H = R(null), B = R(null), S = R(l.SetNotesSlideSizeOption), c = R(!1), V = R(null), L = le(st, null), g = j(
      () => {
        var W;
        return ((W = L == null ? void 0 : L.uiOptions) == null ? void 0 : W.showTopBar) !== !1;
      }
    ), C = j(
      () => {
        var W;
        return ((W = L == null ? void 0 : L.uiOptions) == null ? void 0 : W.showBottomBar) !== !1;
      }
    ), J = j(() => a.getters["panel/isOpen"]), z = j(() => a.getters["panel/width"]), I = j(() => a.getters["command/warningDialogShow"]), A = j(() => a == null ? void 0 : a.getters["panel/commentSelectedId"]), N = j(() => a.state.file.isReady);
    q(N, (W) => {
      W || (c.value = !1, V.value = null);
    });
    const E = j(() => a == null ? void 0 : a.state.file.hasError), Q = j(
      () => (a == null ? void 0 : a.getters["command/isRunning"](l.Export)) || (a == null ? void 0 : a.getters["command/isRunning"](l.ExportPDF))
    ), ee = (W) => {
      var Xe, _e;
      let _ = (Xe = W == null ? void 0 : W.detail) == null ? void 0 : Xe.resolve;
      _ && ((_e = h == null ? void 0 : h.value) != null && _e.openPopover) && h.value.openPopover(_, !0);
    }, K = (W) => {
      var _;
      (_ = h == null ? void 0 : h.value) == null || _.closePopover();
    }, De = () => {
      var W;
      (W = b == null ? void 0 : b.value) == null || W.openPopover();
    }, xe = (W) => {
      var _;
      V.value = ((_ = W == null ? void 0 : W.detail) == null ? void 0 : _.error) ?? (W == null ? void 0 : W.detail) ?? W, c.value = !0;
    }, ze = (W) => {
      var Xe, _e;
      let _ = (Xe = W == null ? void 0 : W.detail) == null ? void 0 : Xe.resolve;
      _ && ((_e = h == null ? void 0 : h.value) != null && _e.openPopover) && h.value.openPopover(_);
    }, Qe = (W) => {
      var _;
      (_ = d.value) == null || _.openPopover(W.callback, W.options);
    }, Y = (W) => {
      var _;
      (_ = k.value) == null || _.openPopover(W.defaultValue);
    }, sa = (W) => {
      var _;
      (_ = x.value) == null || _.openPopover(W.defaultValue);
    }, da = (W) => {
      var _;
      (_ = w.value) == null || _.openPopover();
    }, ma = (W) => {
      var _;
      (_ = f.value) == null || _.openPopover();
    }, ha = (W) => {
      var _;
      (_ = y.value) == null || _.openPopover(W.cmd);
    }, ua = (W) => {
      var _;
      (_ = M.value) == null || _.openPopover(W.callback);
    }, ca = (W) => {
      var _;
      S.value = W.cmd, (_ = H.value) == null || _.openPopover();
    }, Ft = (W) => {
      var _;
      (_ = B.value) == null || _.openPopover(W.callback, { title: W.title, warningContent: W.warningContent, confirmName: W.confirmName, cancelName: W.cancelName });
    };
    bl(() => {
      const W = (L == null ? void 0 : L.eventTarget) ?? window;
      Fr(), W.addEventListener("FilePassWordError", ee), W.addEventListener("FilePassWordOK", K), W.addEventListener("OpenDocumentFailed", De), W.addEventListener("LicenseVerifyError", xe), W.addEventListener("AskFilePassword", ze), W.addEventListener("Rename", Qe), W.addEventListener("FontSetting", Y), W.addEventListener("ParagraphSetting", sa), W.addEventListener("LinkSetting", da), W.addEventListener("HeaderFooter", ma), W.addEventListener("LayoutPlaceHolder", ha), W.addEventListener("MasterPreserve", ua), W.addEventListener("PageSetting", ca), W.addEventListener("Warning", Ft);
    }), Yt(() => {
      const W = (L == null ? void 0 : L.eventTarget) ?? window;
      a.commit("file/clearError"), W.removeEventListener(
        "FilePassWordError",
        ee
      ), W.removeEventListener("FilePassWordOK", K), W.removeEventListener(
        "OpenDocumentFailed",
        De
      ), W.removeEventListener(
        "LicenseVerifyError",
        xe
      ), W.removeEventListener(
        "AskFilePassword",
        ze
      ), W.removeEventListener(
        "Rename",
        Qe
      ), W.removeEventListener("FontSetting", Y), W.removeEventListener("ParagraphSetting", sa), W.removeEventListener("LinkSetting", da), W.removeEventListener("HeaderFooter", ma), W.removeEventListener("LayoutPlaceHolder", ha), W.removeEventListener("MasterPreserve", ua), W.removeEventListener("PageSetting", ca), W.removeEventListener("Warning", Ft);
    }), It(() => {
      n.toolBarElm.value = r.value, n.editorElm.value = i.value, n.rightPanelElm.value = m.value;
    }), q(J, () => {
      pa();
    }, { flush: "post" }), q(m, (W) => {
      n.rightPanelElm.value = W, pa();
    }), q(I, (W) => {
      if (W) {
        let _ = new Event("Warning");
        _.title = o("dialogs.section.deleteSection"), _.warningContent = o("dialogs.section.deleteInfo"), _.confirmName = o("dialogs.section.confirmName"), _.cancelName = o("dialogs.section.cancelName"), _.callback = () => {
          t.run(l.Section, { value: { cmd: "remove", deleteSlide: !0 } });
        }, Ft(_);
      }
    }), q(() => A.value, (W) => {
      t.run(l.CommentUpdate, { value: { message: "", type: he.COMMENT_ACTIVE_CHANGE, replyCommentId: null, commentId: W } });
    });
    function pa() {
      Ce(() => {
        typeof window > "u" || window.requestAnimationFrame(() => {
          window.dispatchEvent(new Event("resize"));
        });
      });
    }
    return (W, _) => {
      const Xe = G("n-spin"), _e = G("n-message-provider"), t1 = G("n-modal-provider"), a1 = G("n-config-provider");
      return D(), O("div", fd, [
        s(a1, {
          class: "app-provider",
          locale: Z(Kt)(),
          "theme-overrides": Z($o)()
        }, {
          default: v(() => [
            s(t1, null, {
              default: v(() => [
                s(_e, null, {
                  default: v(() => [
                    s(Z(wl), {
                      ref_key: "dialogOpenFailedRef",
                      ref: b
                    }, null, 512),
                    s(Z(Ml), {
                      ref_key: "dialogCypherRef",
                      ref: h
                    }, null, 512),
                    s(gd, {
                      ref_key: "renameDialogRef",
                      ref: d
                    }, null, 512),
                    s(H5, {
                      ref_key: "fontSettingDialogRef",
                      ref: k
                    }, null, 512),
                    s(N5, {
                      ref_key: "paragraphSettingDialogRef",
                      ref: x
                    }, null, 512),
                    s(E5, {
                      ref_key: "linkSettingDialogRef",
                      ref: w
                    }, null, 512),
                    s(X5, {
                      ref_key: "headerFooterDialogRef",
                      ref: f
                    }, null, 512),
                    s(td, {
                      ref_key: "layoutPlaceHolderDialogRef",
                      ref: y
                    }, null, 512),
                    s(nd, {
                      ref_key: "masterPreserveDialogRef",
                      ref: M
                    }, null, 512),
                    s(dd, {
                      ref_key: "pageSettingDialogRef",
                      ref: H,
                      cmd: S.value
                    }, null, 8, ["cmd"]),
                    s(cd, {
                      ref_key: "warningDialogRef",
                      ref: B
                    }, null, 512),
                    F("div", bd, [
                      s(Z(Sl), { id: "appContainer" }, {
                        top: v(() => [
                          g.value ? (D(), X(To, {
                            key: 0,
                            ref_key: "toolbarRef",
                            ref: r
                          }, null, 512)) : re("", !0),
                          c.value ? (D(), X(Z(kl), {
                            key: 1,
                            error: V.value
                          }, null, 8, ["error"])) : re("", !0)
                        ]),
                        rightPanel: v(() => [
                          J.value ? (D(), X(Z(yl), {
                            key: 0,
                            width: z.value
                          }, {
                            default: v(() => [
                              F("div", {
                                ref_key: "rightPanelRef",
                                ref: m,
                                class: "right-panel-content"
                              }, [
                                s(S5)
                              ], 512)
                            ]),
                            _: 1
                          }, 8, ["width"])) : re("", !0)
                        ]),
                        bottom: v(() => [
                          C.value ? (D(), X(Z(zo), {
                            key: 0,
                            class: "status-bar"
                          })) : re("", !0)
                        ]),
                        default: v(() => [
                          E.value ? re("", !0) : (D(), X(po, {
                            key: 0,
                            ref_key: "editorRef",
                            ref: i,
                            class: "editor"
                          }, null, 512))
                        ]),
                        _: 1
                      }),
                      p.value || Q.value ? (D(), X(Xe, {
                        key: 0,
                        class: "pptx-loading"
                      })) : re("", !0)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["locale", "theme-overrides"])
      ]);
    };
  }
}), Md = '<svg style="position:absolute"><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-addNewPpt_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-aaa" fill="#fff"><path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Z"/></mask><path d="M5 11h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-aaa)"/><path d="M18.5 13.5h-13a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h8" stroke-linecap="round" stroke="#333"/><path d="M15.5 18.5h6M18.5 21.5v-6" stroke-linecap="round" stroke="#D1560D"/><path d="M21.5 15.5v-11a2 2 0 0 0-2-2h-15a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h10" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-addSection_16" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 2.5h6a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11M3.5 11.5h9M3.5 8.5h9" stroke-linecap="round" stroke="#333"/><path d="m4.5 3.5-.794-.786L2.5 1.5M4.497 3.499l2.003-2" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignBottom_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.75 14h-14" stroke-linecap="round" stroke="#333"/><path d="M14 5.5v6a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-6a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5Z" stroke="#333"/><mask id="pptx-aca" fill="#fff"><path d="M6.5 1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h4Z"/></mask><path d="M1.5 2v10a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-aca)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignCenter_16" xmlns="http://www.w3.org/2000/svg"><path d="M7 8.5H2.5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1H7m3-5h4.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H10" stroke="#D1560D"/><path d="M7 6.5H4.5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1H7m3 4h2.5a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H10" stroke="#333"/><path d="M8.5.5v14" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignLeft_16" xmlns="http://www.w3.org/2000/svg"><path d="M1.5.5v14" stroke-linecap="round" stroke="#333"/><path d="M4 1.5h6a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-aea" fill="#fff"><path d="M3 9a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9Z"/></mask><path d="M4 14h10a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-aea)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignMiddle_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 8.5H.5" stroke-linecap="round" stroke="#333"/><path d="M9.5 7V5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V7m-4 3v1.5a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V10" stroke="#333"/><path d="M1.5 7V2.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V7m-5 3v4.5a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V10" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignRight_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5.5v14" stroke-linecap="round" stroke="#333"/><path d="M6 1.5h6a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-aga" fill="#fff"><path d="M1 9a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V9Z"/></mask><path d="M2 14h10a1 1 0 0 0 1-1V9a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-aga)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignTextBottom_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 12.5h-11M11.5 9.5h-7" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignTextCenter_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 8.5h-11M11.5 11.5h-7M11.5 5.5h-7" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignTextTop_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 3.5h-11M11.5 6.5h-7" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignText_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-aha)" stroke="#333"><path d="M3 1.5H1.5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1H3M13 1.5h1.5a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H13"/><path d="M3.5 6.5h9M3.5 9.5h9M5.5 3.5 7.846.684a.2.2 0 0 1 .308 0L10.5 3.5M5.5 12.5l2.346 2.816a.2.2 0 0 0 .308 0L10.5 12.5" stroke-linecap="round"/></g><defs><clipPath id="pptx-aha"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-alignTop_16" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 14.5h4A.5.5 0 0 0 7 14V4a.5.5 0 0 0-.5-.5h-4A.5.5 0 0 0 2 4v10a.5.5 0 0 0 .5.5Z" stroke-linejoin="round" stroke="#D1560D"/><path d="M10.5 10.5h3a.5.5 0 0 0 .5-.5V4a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 .5.5Z" stroke-linejoin="round" stroke="#333"/><path d="M1 1.5h14" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-allBorders_16" xmlns="http://www.w3.org/2000/svg"><path d="M1 .5h13a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 1 .5ZM0 7.5h15M7.5 15V0" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-arrange_24" xmlns="http://www.w3.org/2000/svg"><path d="M7 8.5H3.5a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V6M15.5 17.5v3a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-3" stroke="#333"/><mask id="pptx-ana" fill="#fff"><path d="M6 7a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"/></mask><path d="M7 18h10a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-ana)"/></symbol><symbol fill="none" viewBox="0 0 8 8" id="pptx-icon-arrowDownRight" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 1.5v5M6.496 6.503 1.5 1.5M1.5 6.5h5" stroke-linecap="round" stroke="#ACACAC"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-attachments_16" xmlns="http://www.w3.org/2000/svg"><path d="m7.963 1.645 6.4 6.318a3.788 3.788 0 0 1 0 5.415c-.36.356-.787.638-1.258.83a3.925 3.925 0 0 1-4.228-.83l-7.62-7.521A2.536 2.536 0 0 1 .5 4.052c0-.677.272-1.326.757-1.805A2.603 2.603 0 0 1 3.086 1.5c.685 0 1.343.269 1.828.747l7.62 7.52a1.268 1.268 0 0 1 0 1.805 1.302 1.302 0 0 1-1.829 0l-6.4-6.318" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-attachments_24" xmlns="http://www.w3.org/2000/svg"><path d="M19.5 11.5v-4l-5-5h-9a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6m3-18v3a2 2 0 0 0 2 2h3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="m17.226 14.31-3.233 3.772c-.181.213-.319.457-.403.72a2.039 2.039 0 0 0 .679 2.23c.218.174.47.306.741.386a2.225 2.225 0 0 0 1.649-.154 2.17 2.17 0 0 0 .656-.517l3.848-4.491c.245-.286.363-.654.329-1.023a1.374 1.374 0 0 0-.512-.943 1.467 1.467 0 0 0-1.054-.312c-.38.035-.732.216-.977.502l-3.848 4.49a.687.687 0 0 0-.164.511c.017.184.11.354.256.472a.733.733 0 0 0 .527.156.733.733 0 0 0 .488-.25l3.232-3.773" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-audio_24" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 8.5h2l5.35-4.585a1 1 0 0 1 1.65.76v14.65a1 1 0 0 1-1.65.76L7.5 15.5h-2a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2Z" stroke-linecap="round" stroke="#333"/><path d="M16.5 12h5M16.5 15.5l3 3M16.5 8.5l3-3" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-blackScreen_16" xmlns="http://www.w3.org/2000/svg"><path d="M8 11.5h6.5a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1H8Zm0 0v3m0 0H5m3 0h3" stroke-linecap="round" stroke="#333"/><path fill="#333" d="M2 3h12v7H2z"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-bold_16" xmlns="http://www.w3.org/2000/svg"><path d="M4 8h6a2.667 2.667 0 0 1 0 5.333H4.667A.666.666 0 0 1 4 12.667V3.333a.667.667 0 0 1 .667-.666h4.666a2.667 2.667 0 1 1 0 5.333" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-bottomBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-aua" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-aua)"/><path d="M0 7.5h.469M15 7.5h-.469m-13.125 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938M7.5 15v-.469M7.5 0v.469m0 13.125v-.938m0-.937v-.938m0-.937v-.938m0-.937V7.03m0-.937v-.938m0-.937V3.28m0-.937v-.938" stroke="#ACACAC"/><path d="M0 14.5h15" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-bringForward_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 11.5h13a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5Z" stroke="#333"/><path d="M6.5 5.5h-2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2m4-4h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2" stroke-linecap="round" stroke="#333"/><path d="M9 9.5a.5.5 0 0 1-1 0v-9a.5.5 0 1 1 1 0v9Z" fill="#333"/><path d="M6.854 2.853a.5.5 0 1 1-.708-.707l2-2a.5.5 0 0 1 .707.708l-2 2Z" fill="#333"/><path d="M10.146 2.853a.5.5 0 1 0 .707-.707l-2-2a.5.5 0 0 0-.707.708l2 2Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-bringToFront_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-awa)"><path d="M3 5.5H1.5a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1V3M10.5 13v1.5a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1H13" stroke="#333"/><path d="M4 3.5h8a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5Z" stroke="#D1560D"/></g><defs><clipPath id="pptx-awa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-bullets_16" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 7.5h8M5.5 12.5h8M5.5 2.5h8" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M3.5 2.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM3.5 7.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM3.5 12.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-cellMargins_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-aya)"><mask id="pptx-ayb" fill="#fff"><path d="M.5 2.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-11Z"/></mask><path d="M2.5 15.5h11a2 2 0 0 0 2-2v-11a2 2 0 0 0-2-2h-11a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-ayb)"/><path d="M1.5 4h13M4 14.5v-13M12 14.5v-13M1.5 12h13" stroke="#D1560D"/></g><defs><clipPath id="pptx-aya"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-cellMargins_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M3 17.5h18M3 6.5h18M7.5 21V3M16.5 21V3" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-centerAlign_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-baa)"><path d="M10.5 1.998A6.522 6.522 0 0 1 14 5.495m-12 0a6.523 6.523 0 0 1 3.5-3.497m0 12.004A6.523 6.523 0 0 1 2 10.504m12 0a6.522 6.522 0 0 1-3.5 3.498M8 15.5V12m0-8V.5M.5 8H4m8 0h3.5" stroke-linecap="round" stroke="#333"/><path d="M9.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" stroke="#D1560D"/></g><defs><clipPath id="pptx-baa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-chagngeShapes_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-bba)"><path d="M10.5 4V1.5a1 1 0 0 0-1-1h-8a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1H4" stroke="#333"/><path d="M11.999 5.208A5.502 5.502 0 0 1 10.499 16a5.502 5.502 0 0 1-5.292-4h1.05a4.5 4.5 0 1 0 5.742-5.743V5.208Z" fill="#333"/><path d="M10.5 5.5v5h-5" stroke-linecap="round" stroke="#D1560D"/><path d="M5.5 10.5a5 5 0 0 1 5-5" stroke="#D1560D"/></g><defs><clipPath id="pptx-bba"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-clearFormatting_16" xmlns="http://www.w3.org/2000/svg"><path d="m9 11 6.5-6.5-4-4L5 7 2.207 9.793a1 1 0 0 0 0 1.414L4.5 13.5h2L9 11ZM5 7l4 4M.5 15.5h15" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-clearPresentationMarkup_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-bda)"><path d="m11.121 15.364 2.122-2.122m0 0 2.121-2.121m-2.121 2.121 2.121 2.121m-2.121-2.12L11.12 11.12" stroke-linecap="round" stroke="#D1560D"/><mask id="pptx-bdb" fill="#fff"><path d="M2.5 5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V5Z"/></mask><path d="M3.5 8h6a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-bdb)"/><path d="M12.5 9.5v-6a1 1 0 0 0-1-1h-10a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h7" stroke-linecap="round" stroke="#333"/><path d="M2.5.5h11a1 1 0 0 1 1 1v8M3.5 10.5h4M3.5 13h4" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-bda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-clearSlideMarkup_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-bea)"><path d="m11.121 15.364 2.122-2.122m0 0 2.121-2.121m-2.121 2.121 2.121 2.121m-2.121-2.12L11.12 11.12" stroke-linecap="round" stroke="#D1560D"/><mask id="pptx-beb" fill="#fff"><path d="M2.5 3.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-2Z"/></mask><path d="M3.5 6.5h7a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-beb)"/><path d="M13.5 7.5v-6a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h7M3.5 9h6M3.5 11.5h4" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-bea"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-close_16" xmlns="http://www.w3.org/2000/svg"><rect x="1.5" y="1.5" width="13" height="13" rx="1" stroke="#333"/><path d="M11.183 11.89a.5.5 0 0 0 .707-.708L4.819 4.111a.5.5 0 0 0-.707.707l7.07 7.071Z" fill="#D1560D"/><path d="M11.89 4.818a.5.5 0 1 0-.707-.707l-7.071 7.071a.5.5 0 1 0 .707.707l7.07-7.071Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-close_16_1" xmlns="http://www.w3.org/2000/svg"><path d="m4 4 4 4m0 0 4 4M8 8l4-4M8 8l-4 4" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-close_24" xmlns="http://www.w3.org/2000/svg"><path d="M5 2.5h15A1.5 1.5 0 0 1 21.5 4v15a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V4A1.5 1.5 0 0 1 5 2.5Z" stroke="#333"/><path d="M16.39 8.318a.5.5 0 0 0-.708-.707l-7.071 7.071a.5.5 0 1 0 .707.707l7.071-7.07Z" fill="#D1560D"/><path d="M9.318 7.611a.5.5 0 0 0-.707.707l7.071 7.071a.5.5 0 1 0 .707-.707l-7.071-7.07Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-collapseAll_16" xmlns="http://www.w3.org/2000/svg"><path d="M.148 14.145a.5.5 0 0 0 .704.71l1.214-1.206.79-.797a.5.5 0 0 0-.711-.704l-.786.795-1.211 1.202Z" fill="#D1560D"/><path d="M.854 10.146a.5.5 0 0 0-.708.708l1.998 2.003a.501.501 0 0 0 .709-.707l-2-2.004ZM.148 6.145a.5.5 0 0 0 .704.71l1.214-1.206.79-.797a.5.5 0 0 0-.711-.704l-.786.795L.148 6.145Z" fill="#D1560D"/><path d="M.854 2.146a.5.5 0 0 0-.708.708l1.998 2.003a.5.5 0 0 0 .709-.707l-2-2.004Z" fill="#D1560D"/><path d="M5 1.5h10a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5ZM5 9.5h10a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-combine_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-bja)" stroke="#333"><path d="M1 .5h11a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 1 .5Z"/><path d="M4 3.5h11a.5.5 0 0 1 .5.5v11a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5Z"/></g><defs><clipPath id="pptx-bja"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-commentList_24" xmlns="http://www.w3.org/2000/svg"><path d="M17 14h4.5M17 17h4.5M17 20h4.5" stroke-linecap="round" stroke="#D1560D"/><path d="M21 11.73a.5.5 0 0 0 1 0h-1ZM2.5 5.5H2h.5Zm0 11.5H2h.5Zm0 3.5H2a.5.5 0 0 0 .83.376L2.5 20.5Zm4-3.5v-.5h-.188l-.141.124L6.5 17Zm6 .5a.5.5 0 0 0 0-1v1Zm-8-14V4h15V3h-15v.5Zm17 2H21v6.23h1V5.5h-.5Zm-19 0H2V17h1V5.5h-.5Zm0 11.5H2v3.5h1V17h-.5Zm0 3.5.33.376 4-3.5L6.5 17l-.33-.376-3.999 3.5.33.376Zm4-3.5v.5h6v-1h-6v.5Zm13-13.5V4A1.5 1.5 0 0 1 21 5.5h1A2.5 2.5 0 0 0 19.5 3v.5Zm-15 0V3A2.5 2.5 0 0 0 2 5.5h1A1.5 1.5 0 0 1 4.5 4v-.5Z" fill="#333"/><circle cx="14.5" cy="14" r="1" fill="#D1560D"/><circle cx="14.5" cy="17" r="1" fill="#D1560D"/><circle cx="14.5" cy="20" r="1" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-comment_24" xmlns="http://www.w3.org/2000/svg"><path d="M20.5 10.5v-6a2 2 0 0 0-2-2h-13a2 2 0 0 0-2 2v14.128c0 1.087 1.49 1.393 1.92.394L6.5 16.5h3" stroke-linecap="round" stroke="#333"/><path d="M14.5 16.5h4M16.5 14.5v4" stroke-linecap="round" stroke="#D1560D"/><path d="M21.5 16.5a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-copy_16" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 13.5v-5a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2Z" stroke-linecap="round" stroke="#333"/><path d="M9.5 4.5v-2a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-copy_24" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 10.5v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2Z" fill="#FFF3E6" stroke-linecap="round" stroke="#D1560D"/><path d="M15.5 6.5v-2a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-cut_16" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 12.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM15.5 12.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" stroke="#D1560D"/><path d="M13.873.833a.5.5 0 1 0-.746-.666L13.5.5l.373.333Zm-11-.666a.5.5 0 1 0-.746.666L2.5.5l.373-.333ZM5 10l.373.333 3-3.353L8 6.647l-.373-.333-3 3.353L5 10Zm3-3.353.373.333 5.5-6.147L13.5.5l-.373-.333-5.5 6.147.373.333ZM11 10l.373-.333-3-3.353L8 6.647l-.373.333 3 3.353L11 10ZM8 6.647l.373-.333-5.5-6.147L2.5.5l-.373.333 5.5 6.147L8 6.647Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-cut_24" xmlns="http://www.w3.org/2000/svg"><path d="M19.248 2.833a.5.5 0 1 0-.746-.666l.373.333.373.333Zm-13.75-.666a.5.5 0 0 0-.746.666l.373-.333.373-.333ZM8.25 14.375l.373.333 3.75-4.19-.373-.334-.373-.334-3.75 4.192.373.333ZM12 10.184l.373.333 6.875-7.684-.373-.333-.373-.333-6.875 7.683.373.334Zm3.75 4.191.373-.333-3.75-4.192-.373.334-.373.333 3.75 4.191.373-.333ZM12 10.184l.373-.334-6.875-7.683-.373.333-.373.333 6.875 7.684.373-.333Z" fill="#333"/><path d="M10.5 17.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM21.5 17.5a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 160 2" id="pptx-icon-dash" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v2H0V0h10ZM28 0v2H18V0h10ZM46 0v2H36V0h10ZM64 0v2H54V0h10ZM82 0v2H72V0h10ZM100 0v2H90V0h10ZM118 0v2h-10V0h10ZM136 0v2h-10V0h10ZM154 0v2h-10V0h10Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 4" id="pptx-icon-dashHeavy" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v4H0V0h10ZM28 0v4H18V0h10ZM46 0v4H36V0h10ZM64 0v4H54V0h10ZM82 0v4H72V0h10ZM100 0v4H90V0h10ZM118 0v4h-10V0h10ZM136 0v4h-10V0h10ZM154 0v4h-10V0h10Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 3" id="pptx-icon-dashLong" xmlns="http://www.w3.org/2000/svg"><path d="M18 0v3H0V0h18ZM46 0v3H28V0h18ZM74 0v3H56V0h18ZM102 0v3H84V0h18ZM130 0v3h-18V0h18ZM158 0v3h-18V0h18Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 4" id="pptx-icon-dashLongHeavy" xmlns="http://www.w3.org/2000/svg"><path d="M18 0v4H0V0h18ZM46 0v4H28V0h18ZM74 0v4H56V0h18ZM102 0v4H84V0h18ZM130 0v4h-18V0h18ZM158 0v4h-18V0h18Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-decreaseFontSize_16" xmlns="http://www.w3.org/2000/svg"><path d="M.5 15.5 6 2.5l5.5 13M3.5 9.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M9.5 3.5h6" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-decreaseIndent_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 1.5h-12" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M8.5 7.5h-7M4.5 4.5l-3 3M4.5 10.5l-3-2.998" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M13.5 7.5h-2M13.5 13.5h-12" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-decreaseLineSpacing_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 13.5h-6M13.5 6.5h-6M13.5 10.5h-6M13.5 3.5h-6" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="m5.5 3.508-2 2-2-2M5.5 12.492l-2-2-2 2M3.5 14.5V11M3.5 5V1.5" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-defaultAvatar" xmlns="http://www.w3.org/2000/svg"><rect width="16" height="16" rx="2" fill="#C7CCD9"/><path d="M8 8a6.005 6.005 0 0 1 5.674 4.036C14.035 13.08 13.107 14 12.002 14H3.998c-1.104 0-2.032-.92-1.67-1.964A6.004 6.004 0 0 1 8 8Zm.003-6a3.001 3.001 0 1 1 .001 6.002A3.001 3.001 0 0 1 8.003 2Z" fill="#fff"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteAllSections_16" xmlns="http://www.w3.org/2000/svg"><path d="m11.5 11.5 4 4M11.5 15.5l4-4" stroke-linecap="round" stroke="#D1560D"/><path d="m5.5 3.5-.794-.786L3.5 1.5M5.497 3.499l2.003-2M5.5 11.5l-.794-.786L3.5 9.5M5.497 11.499l2.003-2" stroke-linecap="round" stroke="#333"/><path d="M2 1.5h-.5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H9" stroke="#333"/><path d="M14.5 10a.5.5 0 0 0 0-1v1Zm-14 2.5H1v-2H0v2h.5Zm1-3v.5H2V9h-.5v.5Zm7.5 0v.5h5.5V9H9v.5Zm2 4V13H1.5v1H11v-.5Zm-10.5-1H0A1.5 1.5 0 0 0 1.5 14v-1a.5.5 0 0 1-.5-.5H.5Zm0-2H1a.5.5 0 0 1 .5-.5V9A1.5 1.5 0 0 0 0 10.5h.5Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteColumns_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-caa)"><path d="m5.5 15.5 2-2m0 0 2-2m-2 2 2 2m-2-2-2-2" stroke-linecap="round" stroke="#D1560D"/><path d="M.5 14.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11M12.5 14.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11" stroke-linecap="round" stroke="#333"/><path d="M7 .5h2a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 7 .5Z" stroke="#333"/></g><defs><clipPath id="pptx-caa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteComment_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-cca)"><path d="M14 7.5a.5.5 0 0 0 1 0h-1Zm-13.5 6H0a.5.5 0 0 0 .854.354L.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm5 .5a.5.5 0 0 0 0-1v1ZM2.5.5V1h10V0h-10v.5Zm12 2H14v5h1v-5h-.5Zm-14 0H0v8h1v-8H.5Zm0 8H0v3h1v-3H.5Zm0 3 .354.354 3-3L3.5 10.5l-.354-.354-3 3L.5 13.5Zm3-3v.5h5v-1h-5v.5Zm9-10V1A1.5 1.5 0 0 1 14 2.5h1A2.5 2.5 0 0 0 12.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 0 2.5h1A1.5 1.5 0 0 1 2.5 1V.5Z" fill="#333"/><path d="M10.38 13.621 12.5 11.5m0 0 2.122-2.121M12.5 11.5l2.12 2.121m-2.12-2.121-2.122-2.121" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-cca"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteComment_16_1" xmlns="http://www.w3.org/2000/svg"><path d="M9.64 2c.581 0 1.055.482 1.055 1.073v.905h2.776a.558.558 0 0 1 .374.146.48.48 0 0 1 0 .707.532.532 0 0 1-.374.147h-.926v7.4c-.002.432-.17.845-.469 1.148a1.57 1.57 0 0 1-1.123.474H5.05a1.57 1.57 0 0 1-1.124-.473 1.65 1.65 0 0 1-.47-1.148V4.978h-.927a.556.556 0 0 1-.374-.147.478.478 0 0 1 0-.707.535.535 0 0 1 .374-.146h2.776v-.905C5.305 2.482 5.778 2 6.358 2H9.64ZM4.516 12.379c0 .295.24.535.534.535h5.903a.522.522 0 0 0 .374-.155c.1-.1.158-.237.16-.38V4.978h-1.119a.518.518 0 0 1-.405 0H6.039a.519.519 0 0 1-.41 0H4.517v7.4Zm2.147-6.182c.14 0 .276.057.375.158.1.102.154.24.154.384v4.548a.549.549 0 0 1-.154.383.523.523 0 0 1-.749 0 .549.549 0 0 1-.155-.383V6.74a.55.55 0 0 1 .155-.384.523.523 0 0 1 .374-.158Zm2.675 0c.14 0 .275.057.374.158.1.102.155.24.155.384v4.548a.554.554 0 0 1-.327.501.519.519 0 0 1-.577-.118.55.55 0 0 1-.155-.383V6.74a.55.55 0 0 1 .155-.384.524.524 0 0 1 .375-.158Zm-2.98-3.112.003.893h3.276v-.905l-3.279.012Z" fill="currentColor"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteLayout_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-cda)"><path d="M3.5 3.5h9v3h-9v-3ZM9 8.5H3.5v3H8" stroke-linejoin="round" stroke="#333"/><path d="M7.5 13.5h-6a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1V8" stroke-linecap="round" stroke="#333"/><path d="M10.379 10.38 12.5 12.5m0 0 2.121 2.122M12.5 12.5l-2.121 2.12m2.121-2.12 2.121-2.122" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-cda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteRows_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-cea)"><path d="m15.5 10.5-2-2m0 0-2-2m2 2 2-2m-2 2-2 2" stroke-linecap="round" stroke="#D1560D"/><path d="M14.5 15.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11M14.5 3.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11" stroke-linecap="round" stroke="#333"/><path d="M.5 9V7a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 9Z" stroke="#333"/></g><defs><clipPath id="pptx-cea"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteSection_16" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 2a.5.5 0 0 0 0 1V2ZM1 3.5a.5.5 0 0 0-1 0h1Zm10-1V3h3.5V2H11v.5Zm-2.5 0V3H11V2H8.5v.5Zm-8 12H1v-11H0v11h.5Zm15-11H15V10h1V3.5h-.5Zm-5.5 12V15H1.5v1H10v-.5Zm4.5-13V3a.5.5 0 0 1 .5.5h1A1.5 1.5 0 0 0 14.5 2v.5Zm-14 12H0A1.5 1.5 0 0 0 1.5 16v-1a.5.5 0 0 1-.5-.5H.5Z" fill="#333"/><path d="M3.5 11.5h6M3.5 8.5h9M4.5 3.5l-.794-.786L2.5 1.5M4.497 3.499l2.003-2" stroke-linecap="round" stroke="#333"/><path d="m11.5 11.5 4 4M11.5 15.5l4-4" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-deleteSlideMaster_24" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 19.5h-6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v7" stroke-linecap="round" stroke="#333"/><path d="M10 5.5h4M10 9.5h4M16 9.5h1.5a1 1 0 0 0 1-1V8M5.5 8v.5a1 1 0 0 0 1 1H8M16 5.5h1.5a1 1 0 0 1 1 1V7M5.5 7v-.5a1 1 0 0 1 1-1H8" stroke="#333"/><path d="M5 13.5h6.5M5 15.5h4.5" stroke-linecap="round" stroke="#333"/><path d="M15.071 18.928 17 17m0 0 1.928-1.928M17 17l-1.929-1.928M17 17l1.928 1.928" stroke-linecap="round" stroke="#D1560D"/><path d="M21.5 17a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-deleteSlide_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-cga)"><path d="M3 3h8v3H3V3Z" stroke-linejoin="round" stroke="#333"/><path d="M10 9H3v3h4" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M13.5 7.5v-6a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h7" stroke-linecap="round" stroke="#333"/><path d="M10.379 10.38 12.5 12.5m0 0 2.121 2.122M12.5 12.5l-2.121 2.12m2.121-2.12 2.121-2.122" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-cga"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-deleteTable_24" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-cia)"><path d="M2.5 13.5h18" stroke-linecap="round" stroke="#333"/><path d="M2 8h19" stroke="#333"/><path d="M8 19V8M15 13V8" stroke-linecap="round" stroke="#333"/><path d="m15.5 21.5 3-3m0 0 3-3m-3 3 3 3m-3-3-3-3" stroke-linecap="round" stroke="#D1560D"/><path d="M14 19.5H4.5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-cia"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-delete_16" xmlns="http://www.w3.org/2000/svg"><path d="M3 5.5h10a.5.5 0 0 1 .5.5v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 14V6a.5.5 0 0 1 .5-.5Z" stroke="#333"/><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z" fill="#333"/><mask id="pptx-bya" fill="#fff"><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z"/></mask><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z" stroke-width="2" stroke="#333" mask="url(#pptx-bya)"/><path d="M11 1.5H5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h6a.5.5 0 0 0 .5-.5V2a.5.5 0 0 0-.5-.5Z" stroke="#333"/><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" fill="#333"/><mask id="pptx-byb" fill="#fff"><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z"/></mask><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" stroke-width="2" stroke="#333" mask="url(#pptx-byb)"/><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" fill="#333"/><mask id="pptx-byc" fill="#fff"><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z"/></mask><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" stroke-width="2" stroke="#333" mask="url(#pptx-byc)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-diagonalDownBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-cja" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-cja)"/><path d="M1.404.66 14.84 14.097" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-diagonalUpBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-cka" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-cka)"/><path d="M.697 14.096 14.132.661" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-distributeHorizontally_16" xmlns="http://www.w3.org/2000/svg"><path d="M.5 14.5h15M.5 1.5h15" stroke-linecap="round" stroke="#333"/><mask id="pptx-cma" fill="#fff"><path d="M2 6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6Z"/></mask><path d="M3 11h10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-cma)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-distributeVertically_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 1v14M1.5 1v14" stroke-linecap="round" stroke="#333"/><mask id="pptx-cna" fill="#fff"><path d="M5 3.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9Z"/></mask><path d="M6 13.5h4a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-cna)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-distributedAlignment_16" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 1.5v13M14.5 1.5v13M11.5 13.5h-7M11.5 9.5h-7" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="m6.5 2.5-2 2 2 2M9.5 2.5l2 2-2 2" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 160 2" id="pptx-icon-dotDash" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v2H0V0h10ZM18 0v2h-4V0h4ZM32 0v2H22V0h10ZM40 0v2h-4V0h4ZM54 0v2H44V0h10ZM62 0v2h-4V0h4ZM76 0v2H66V0h10ZM84 0v2h-4V0h4ZM98 0v2H88V0h10ZM106 0v2h-4V0h4ZM120 0v2h-10V0h10ZM128 0v2h-4V0h4ZM142 0v2h-10V0h10ZM150 0v2h-4V0h4ZM160 0v2h-6V0h6Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 3" id="pptx-icon-dotDashHeavy" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v3H0V0h10ZM18 0v3h-4V0h4ZM32 0v3H22V0h10ZM40 0v3h-4V0h4ZM54 0v3H44V0h10ZM62 0v3h-4V0h4ZM76 0v3H66V0h10ZM84 0v3h-4V0h4ZM98 0v3H88V0h10ZM106 0v3h-4V0h4ZM120 0v3h-10V0h10ZM128 0v3h-4V0h4ZM142 0v3h-10V0h10ZM150 0v3h-4V0h4ZM160 0v3h-6V0h6Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 2" id="pptx-icon-dotDotDash" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v2H0V0h10ZM15 0v2h-2V0h2ZM20 0v2h-2V0h2ZM33 0v2H23V0h10ZM38 0v2h-2V0h2ZM43 0v2h-2V0h2ZM56 0v2H46V0h10ZM61 0v2h-2V0h2ZM66 0v2h-2V0h2ZM79 0v2H69V0h10ZM84 0v2h-2V0h2ZM89 0v2h-2V0h2ZM102 0v2H92V0h10ZM107 0v2h-2V0h2ZM112 0v2h-2V0h2ZM125 0v2h-10V0h10ZM130 0v2h-2V0h2ZM135 0v2h-2V0h2ZM148 0v2h-10V0h10ZM153 0v2h-2V0h2ZM158 0v2h-2V0h2Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 3" id="pptx-icon-dotdotDashHeavy" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v3H0V0h10ZM15 0v3h-2V0h2ZM20 0v3h-2V0h2ZM33 0v3H23V0h10ZM38 0v3h-2V0h2ZM43 0v3h-2V0h2ZM56 0v3H46V0h10ZM61 0v3h-2V0h2ZM66 0v3h-2V0h2ZM79 0v3H69V0h10ZM84 0v3h-2V0h2ZM89 0v3h-2V0h2ZM102 0v3H92V0h10ZM107 0v3h-2V0h2ZM112 0v3h-2V0h2ZM125 0v3h-10V0h10ZM130 0v3h-2V0h2ZM135 0v3h-2V0h2ZM148 0v3h-10V0h10ZM153 0v3h-2V0h2ZM158 0v3h-2V0h2Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 2" id="pptx-icon-dotted" xmlns="http://www.w3.org/2000/svg"><path d="M1 0v2H0V0h1Zm4 0v2H3V0h2Zm4 0v2H7V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm3 0v2h-1V0h1Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 3" id="pptx-icon-dottedHeavy" xmlns="http://www.w3.org/2000/svg"><path d="M3 0v3H0V0h3ZM9 0v3H6V0h3ZM15 0v3h-3V0h3ZM21 0v3h-3V0h3ZM27 0v3h-3V0h3ZM33 0v3h-3V0h3ZM39 0v3h-3V0h3ZM45 0v3h-3V0h3ZM51 0v3h-3V0h3ZM57 0v3h-3V0h3ZM63 0v3h-3V0h3ZM69 0v3h-3V0h3ZM75 0v3h-3V0h3ZM81 0v3h-3V0h3ZM87 0v3h-3V0h3ZM93 0v3h-3V0h3ZM99 0v3h-3V0h3ZM105 0v3h-3V0h3ZM111 0v3h-3V0h3ZM117 0v3h-3V0h3ZM123 0v3h-3V0h3ZM129 0v3h-3V0h3ZM135 0v3h-3V0h3ZM141 0v3h-3V0h3ZM147 0v3h-3V0h3ZM153 0v3h-3V0h3ZM159 0v3h-3V0h3Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 3" id="pptx-icon-double" xmlns="http://www.w3.org/2000/svg"><path d="M160 0v1H0V0h160ZM160 2v1H0V2h160Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-duplicateSlide_16" xmlns="http://www.w3.org/2000/svg"><path d="M3 5h7v3H3V5ZM3 10h7v3H3v-3Z" stroke-linejoin="round" stroke="#333"/><path d="M1.5 2.5h10a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-10a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z" stroke-linecap="round" stroke="#333"/><path d="M2.5.5h11a1 1 0 0 1 1 1v12" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-editComment_16" xmlns="http://www.w3.org/2000/svg"><path d="m8.5 12.5 5-5 2 2-5 5m-2-2-1 1v2h2l1-1m-2-2 2 2" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="m6 13.5-.75.75A.732.732 0 0 1 4 13.732.732.732 0 0 0 3.268 13H2.25A1.75 1.75 0 0 1 .5 11.25V2.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M4.5 4.5h6M4.5 7.5h5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-editPoints_16" xmlns="http://www.w3.org/2000/svg"><path d="M4.845 12.6 2.227 9M13.5 13.5h-7m7.375-.858L10.5 8l1.686-2.319.843-1.16M2.141 7.12l2.732-3.757M6.5 2.5h5" stroke-linejoin="round" stroke="#333"/><path d="M6.5 2.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM2.5 8a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM6.5 13.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM15.5 13.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" stroke="#333"/><path d="M15.5 2.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-editShape_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-cya)" stroke="#333"><path d="M6.5 2a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM15.5 2a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM3.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM11.5 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM6.5 14a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM15.5 14a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM6.5 14.5h6M6.5 2.5h6M4.5 3.5l-2 3M13 3.5l-2.5 3M2.5 9.5l2 3M10.5 9l3 3.5"/></g><defs><clipPath id="pptx-cya"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-editShape_24" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM21.5 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM5.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM14.5 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM12.5 20a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM21.5 20a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM12.5 3.5H19M12 20.5h6.5" stroke="#333"/><path d="m10 5.5-5 5M19 5.5l-5 5M14 13.5l5.5 5M4 13.5 9.5 19" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-editText_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-daa)" stroke-linecap="round"><path d="M7.29 6.707 12.995 1l2 2L9.29 8.707m-2-2-1 1v2h2l1-1m-2-2 2 2" stroke-linejoin="round" stroke="#D1560D"/><path d="M14 9v5a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h5" stroke="#333"/></g><defs><clipPath id="pptx-daa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-embedAudio_16" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 3.5 12 2 13.5.5M10.5 7.5h5M10.5 11.5 12 13l1.5 1.5" stroke-linecap="round" stroke="#D1560D"/><path d="M.5 5.5v3a1 1 0 0 0 1 1h2l3.375 2.7a1 1 0 0 0 1.625-.78V2.58a1 1 0 0 0-1.625-.78L3.5 4.5h-2a1 1 0 0 0-1 1Z" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-embedBackgroundMusic_16" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 14.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM14.5 13.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" stroke="#333"/><path d="m4.321 2.35.09.493-.09-.492Zm9-1.636.09.492-.09-.492ZM14 13.5a.5.5 0 0 0 1 0h-1ZM4.321 2.35l.09.493 9-1.637-.09-.492-.09-.492-9 1.637.09.492ZM14.5 1.699H14V13.5h1V1.698h-.5ZM3.5 14.5H4V3.335H3V14.5h.5ZM13.321.714l.09.492a.5.5 0 0 1 .589.492h1A1.5 1.5 0 0 0 13.232.222l.09.492Zm-9 1.637-.09-.492A1.5 1.5 0 0 0 3 3.335h1a.5.5 0 0 1 .41-.492l-.089-.492Z" fill="#333"/><path d="m5.5 4.5 7-1.5" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-embedVideo_16" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5h14a.5.5 0 0 1 .5.5v12a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-dda" fill="#fff"><path d="M6 6.08a1 1 0 0 1 1.625-.78l2.399 1.92a1 1 0 0 1 0 1.56l-2.4 1.92A1 1 0 0 1 6 9.92V6.08Z"/></mask><path d="m7.625 10.7 2.399-1.92a1 1 0 0 0 0-1.56l-2.4-1.92A1 1 0 0 0 6 6.08v3.84a1 1 0 0 0 1.625.78Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-dda)"/><path d="M3.5 7.5v1M3.5 11.5v1M3.5 3.5v1M12.5 3.5v1M12.5 7.5v1M12.5 11.5v1" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-exitFullScreen_16" xmlns="http://www.w3.org/2000/svg"><path d="m1.5 1.5 4 4m0-3v3h-3m12-4-4 4m3 0h-3v-3m4 12-4-4m0 3v-3h3m-12 4 4-4m-3 0h3v3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-exitTextEditing_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-dfa)"><path d="M8 15.5H1.5a1 1 0 0 1-1-1v-13a1 1 0 0 1 1-1h6.03a1 1 0 0 1 .63.224l3.601 2.926a2 2 0 0 1 .739 1.552V6.5" stroke-linecap="round" stroke="#333"/><path d="M7.5.5v3a1 1 0 0 0 1 1h4" stroke="#333"/><path d="M3 10.364V12h1.636l.546-.546L9 7.636 7.364 6 3.545 9.818 3 10.364Z" stroke-linejoin="round" stroke="#333"/><path d="M12.75 12.5V9m-1.41 1.5A2.687 2.687 0 0 0 10 12.82a2.68 2.68 0 1 0 4.019-2.32" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-dfa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-expandAll_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-dga)"><path d="M.855 11.148a.5.5 0 0 0-.71.704l1.206 1.214.797.79a.5.5 0 0 0 .704-.711l-.795-.786-1.202-1.211Z" fill="#D1560D"/><path d="M4.854 11.854a.5.5 0 0 0-.708-.708l-2.003 1.998a.5.5 0 0 0 .707.708l2.004-1.998ZM.855 3.148a.5.5 0 0 0-.71.704l1.206 1.214.797.79a.5.5 0 0 0 .704-.711l-.795-.786L.855 3.148Z" fill="#D1560D"/><path d="M4.854 3.854a.5.5 0 0 0-.708-.708L2.143 5.144a.5.5 0 0 0 .707.709l2.004-2Z" fill="#D1560D"/><path d="M7 .5h8a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 7 .5ZM7 9.5h8a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5v-5a.5.5 0 0 1 .5-.5Z" stroke="#333"/><path d="M8.5 3.5h5M8.5 12.5h5" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-dga"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-fill_16" xmlns="http://www.w3.org/2000/svg"><path d="m11 13.5-5.5 2" stroke-linecap="round" stroke="red"/><path d="M2 13.25h12a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75H2a.75.75 0 0 1-.75-.75v-1a.75.75 0 0 1 .75-.75Z" fill="#1C70F5" stroke-width=".5" stroke="#C7CCD9"/><path d="M12 6.186 7.807 2 3.3 6.5a1.046 1.046 0 0 0 0 1.465l2.725 2.721c.42.419 1.048.419 1.468 0L12 6.186ZM4.5 2.5l2 2M3.5 6.5h8M14 9.857c0 .303-.105.594-.293.808A.941.941 0 0 1 13 11a.941.941 0 0 1-.707-.335A1.231 1.231 0 0 1 12 9.857c0-.914.85-.943 1-1.857.15.914 1 .943 1 1.857Z" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-fill_24" xmlns="http://www.w3.org/2000/svg"><path d="m17.5 18.5-9.072 2.786" stroke-linecap="round" stroke="red"/><path d="M3 18.25h18a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-2a.75.75 0 0 1 .75-.75Z" fill="currentColor" stroke-width=".5" stroke="#C7CCD9"/><path d="M18 8.047 11.944 2 5.433 8.5a1.51 1.51 0 0 0 0 2.116l3.937 3.93c.605.605 1.514.605 2.12 0l6.51-6.5ZM7.5 3.5l2 2M5.5 8.5h12M21.06 13.922c0 .405-.157.792-.439 1.078a1.488 1.488 0 0 1-1.06.446c-.398 0-.78-.16-1.061-.446a1.536 1.536 0 0 1-.44-1.078c0-1.219 1.276-1.257 1.5-2.476.226 1.22 1.5 1.258 1.5 2.476Z" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-filter_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-dja)"><mask id="pptx-djb" fill="#fff"><path d="M.2 1.6A1 1 0 0 1 1 0h14a1 1 0 0 1 .8 1.6L11 8v5l-4.553 2.276A1 1 0 0 1 5 14.382V8L.2 1.6Z"/></mask><path d="m11 8 4.8-6.4A1 1 0 0 0 15 0H1a1 1 0 0 0-.8 1.6L5 8v6.382a1 1 0 0 0 1.447.894L11 13V8Z" stroke-width="2" stroke="currentColor" mask="url(#pptx-djb)"/><path d="M5.5 3.5h5" stroke-linecap="round" stroke="currentColor"/></g><defs><clipPath id="pptx-dja"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-firstPage_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-dka)" stroke-linecap="round" stroke-linejoin="round"><path d="M13.018 13.485 5.775 8.243 13.018 3v10.485Z" stroke="#D1560D"/><path d="M3 1v14" stroke="#333"/></g><defs><clipPath id="pptx-dka"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-fitToWindow_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-dla" fill="#fff"><path d="M4 7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7Z"/></mask><path d="M6 19h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-dla)"/><path d="M5 9.5h14" stroke="#333"/><path d="M6.5 2.5h-3a1 1 0 0 0-1 1v3M17.5 2.5h3a1 1 0 0 1 1 1v3M6.5 21.5h-3a1 1 0 0 1-1-1v-3M17.5 21.5h3a1 1 0 0 0 1-1v-3" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-fitWidth_16" xmlns="http://www.w3.org/2000/svg"><path d="M9 6H7a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1Z" fill="#333"/><path d="M4.5 1.5h-3v3m10-3h3v3m0 7v3h-3m-7 0h-3v-3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-flipHorizontal_16" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 1v2M8.5 4v2M8.5 7v2M8.5 10v2M8.5 13v2" stroke="#D1560D"/><mask id="pptx-dna" fill="#fff"><path d="M1 15 7 1v14H1Z"/></mask><path d="M1 15 7 1v14H1Z" stroke-width="2" stroke="#333" mask="url(#pptx-dna)"/><mask id="pptx-dnb" fill="#fff"><path d="M16 15 10 1v14h6Z"/></mask><path d="M16 15 10 1v14h6Z" stroke-width="2" stroke="#333" mask="url(#pptx-dnb)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-flipVertical_16" xmlns="http://www.w3.org/2000/svg"><path d="M15 8.5h-2M12 8.5h-2M9 8.5H7M6 8.5H4M3 8.5H1" stroke="#D1560D"/><mask id="pptx-doa" fill="#fff"><path d="m1 1 14 6H1V1Z"/></mask><path d="m1 1 14 6H1V1Z" stroke-width="2" stroke="#333" mask="url(#pptx-doa)"/><mask id="pptx-dob" fill="#fff"><path d="m1 16 14-6H1v6Z"/></mask><path d="m1 16 14-6H1v6Z" stroke-width="2" stroke="#333" mask="url(#pptx-dob)"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-fontColorNoFill_24" xmlns="http://www.w3.org/2000/svg"><path d="m5.5 15.5 7-13 7 13M8.5 10.5h8" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="m16.072 18.607-9.071 2.786" stroke-linecap="round" stroke="red"/><mask id="pptx-dsa" fill="#fff"><path d="M2 19a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2Z"/></mask><path d="M3 22h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" stroke="#C7CCD9" mask="url(#pptx-dsa)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-fontColor_16" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 11.5 8 1.5l4.5 10M5.5 7.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M2 13.25h12a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75H2a.75.75 0 0 1-.75-.75v-1a.75.75 0 0 1 .75-.75Z" fill="currentColor" stroke-width=".5" stroke="#C7CCD9"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-fontColor_24" xmlns="http://www.w3.org/2000/svg"><path d="m5.5 15.5 7-13 7 13M8.5 10.5h8" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="m16.072 18.607-9.071 2.786" stroke-linecap="round" stroke="red"/><path d="M2 19a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2Z" fill="#1C70F5"/><mask id="pptx-dra" fill="#fff"><path d="M2 19a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2Z"/></mask><path d="M3 22h18a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" stroke="#C7CCD9" mask="url(#pptx-dra)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-font_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 15 8 1l3.23 7.538M14 15l-2.77-6.462m-6.503 0h6.504" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-formatObject_16" xmlns="http://www.w3.org/2000/svg"><path d="M11.5 7.686 7.307 3.5 2.8 8a1.046 1.046 0 0 0 0 1.465l2.725 2.721c.42.419 1.048.419 1.468 0l4.507-4.5ZM4 4l2 2M3 8h8" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M13.5 11.357c0 .303-.105.594-.293.808a.941.941 0 0 1-.707.335.941.941 0 0 1-.707-.335 1.231 1.231 0 0 1-.293-.808c0-.914.85-.943 1-1.857.15.914 1 .943 1 1.857Z" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M4 1H1v3m11-3h3v3m0 8v3h-3m-8 0H1v-3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-formatPainter_16" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 8H1a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5h6.232v-1A2.082 2.082 0 0 1 6 2.58C6 1.43 6.895.5 8 .5s2 .931 2 2.08c0 .905-.423 1.635-1.2 1.92v1H15a.5.5 0 0 1 .5.5v1.5a.5.5 0 0 1-.5.5h-2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M2.5 8s.5 2-.36 3.75c-.306.62-.788 1.271-1.285 1.854-.598.702-.122 1.896.8 1.896H7.5M13.368 8s1.006.75.48 3.75c-.287 1.635-.867 2.602-1.336 3.143-.403.465-1.025.607-1.641.607H7.5m0 0c1.5-1 2.4-2.8 2-4" stroke-linecap="round" stroke="#333"/><path d="M6.5 8h4" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-formatPainter_24" xmlns="http://www.w3.org/2000/svg"><path d="M11.04 6.955c-.904-.349-1.54-1.175-1.54-2.14C9.5 3.538 10.62 2.5 12 2.5s2.5 1.037 2.5 2.316c0 1.008-.529 1.821-1.5 2.139M4.5 11.5s1 3 .04 5c-.474.988-1.466 2.22-2.349 3.215-.595.67-.128 1.785.769 1.785h13.257c.517 0 1.037-.095 1.446-.413.765-.595 1.964-1.929 2.305-4.587.513-4-.468-5-.468-5" stroke="#333"/><path d="M10.5 6.5a.5.5 0 0 1 .5.5v2H3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5H7v1H3.5A1.5 1.5 0 0 1 2 10.5v-1A1.5 1.5 0 0 1 3.5 8H10V7a.5.5 0 0 1 .5-.5Zm3 0a.5.5 0 0 1 .5.5v1h6.5A1.5 1.5 0 0 1 22 9.5v1a1.5 1.5 0 0 1-1.5 1.5H17v-1h3.5a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5H13V7a.5.5 0 0 1 .5-.5Z" fill="#333"/><use xlink:href="#pptx-dva" stroke="#666"/><use xlink:href="#pptx-dva" stroke="#000" stroke-opacity=".2"/><use xlink:href="#pptx-dva" stroke="#000" stroke-opacity=".2"/><use xlink:href="#pptx-dva" stroke="#000" stroke-opacity=".2"/><use xlink:href="#pptx-dva" stroke="#000" stroke-opacity=".2"/><path d="M8 11.5h8" stroke="#D1560D"/><defs><path id="pptx-dva" d="M15 16s.5 1.625-1 3.5-2.5 2-2.5 2" stroke-linecap="round"/></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-formula_24" xmlns="http://www.w3.org/2000/svg"><path d="M20.501 10.5s-.392-1.297-1.654-.455c-1.262.841-3.786 8.693-5.469 9.255-1.682.56-1.682-.841-1.682-.841" stroke-linecap="round" stroke="#333"/><path d="M12 10.5s.614-1.297 1.876-.455c1.262.842 3.786 8.693 5.469 9.255 1.683.561 1.683-.841 1.683-.841" stroke-linecap="round" stroke="#333"/><path d="M22 3.5H8L5.183 19.932a.5.5 0 0 1-.877.235L2.93 18.514a.5.5 0 0 0-.8.043L1.5 19.5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-fourSlidesPerPage_16" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5h5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 7V2a.5.5 0 0 1 .5-.5ZM9 1.5h5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H9a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5ZM1 9.5h5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5v-5a.5.5 0 0 1 .5-.5ZM9 9.5h5a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H9a.5.5 0 0 1-.5-.5v-5a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-fullScreen_16" xmlns="http://www.w3.org/2000/svg"><path d="m5.5 5.5-4-4m0 3v-3h3m10 3v-3h-3m3 0-4 4m0 5 4 4m-3 0h3v-3m-13 0v3h3m-3 0 4-4" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-gridlines_16" xmlns="http://www.w3.org/2000/svg"><path d="m11.046 14.864-.637.636H8.5v-1.91l.636-.636L13.591 8.5l1.909 1.91-4.454 4.454Zm-1.91-1.91 1.91 1.91" stroke-linejoin="round" stroke="#D1560D"/><path d="M11.5 1a.5.5 0 0 1 .5.5V3h1.5a.5.5 0 0 1 0 1H12v4H8v4H4v1.5a.5.5 0 0 1-1 0V12H1.5a.5.5 0 0 1 0-1H3V8H1.5a.5.5 0 0 1 0-1H3V4H1.5a.5.5 0 0 1 0-1H3V1.5a.5.5 0 0 1 1 0V3h3V1.5a.5.5 0 0 1 1 0V3h3V1.5a.5.5 0 0 1 .5-.5ZM4 11h3V8H4v3Zm0-4h3V4H4v3Zm4 0h3V4H8v3Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-group_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-eaa)"><path d="M1 .5h9a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 1 .5Z" stroke="#333"/><path d="M6 5.5h9a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5Z" stroke="#333"/><circle cx="2" cy="14" r="1" fill="#333"/><circle cx="14" cy="2" r="1" fill="#333"/></g><defs><clipPath id="pptx-eaa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-group_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h10A1.5 1.5 0 0 1 15.5 4v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 14V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M10 8.5h10a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5H10A1.5 1.5 0 0 1 8.5 20V10A1.5 1.5 0 0 1 10 8.5ZM5.5 19.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM20.5 4.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-handoutMaster_24" xmlns="http://www.w3.org/2000/svg"><path d="M5 2.5h14A1.5 1.5 0 0 1 20.5 4v16a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 20V4A1.5 1.5 0 0 1 5 2.5Z" stroke="#333"/><path d="M7 5.5h3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5ZM14 5.5h3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5ZM7 10.5h3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM14 10.5h3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM7 15.5h3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM14 15.5h3a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-handoutOrientation_24" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 9V4.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2H5" stroke="#333"/><mask id="pptx-eea" fill="#fff"><path d="M6 12a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8Z"/></mask><path d="M8 22h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-eea)"/><path d="M5 4.5h2a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5ZM11 4.5h2a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-eeb" fill="#fff"><path d="M8 14a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-1Z"/></mask><path d="M9 16h3a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-eeb)"/><mask id="pptx-eec" fill="#fff"><path d="M15 14a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1Z"/></mask><path d="M16 16h3a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-eec)"/><mask id="pptx-eed" fill="#fff"><path d="M8 18a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1v-1Z"/></mask><path d="M9 20h3a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-eed)"/><mask id="pptx-eee" fill="#fff"><path d="M15 18a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1v-1Z"/></mask><path d="M16 20h3a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1h-3a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-eee)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-handout_master__16" xmlns="http://www.w3.org/2000/svg"><path d="M3 .5h10A1.5 1.5 0 0 1 14.5 2v12a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 14V2A1.5 1.5 0 0 1 3 .5Z" stroke="#333"/><path d="M4 2.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5ZM10 2.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5ZM4 7.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V8a.5.5 0 0 1 .5-.5ZM10 7.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V8a.5.5 0 0 1 .5-.5ZM4 11.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5ZM10 11.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-headerFooter_24" xmlns="http://www.w3.org/2000/svg"><path d="M6 2.5h13A1.5 1.5 0 0 1 20.5 4v16a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 20V4A1.5 1.5 0 0 1 6 2.5Z" stroke="#333"/><path d="M8 5.5h9a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H8a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5ZM8 15.5h9a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H8a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5Z" fill="#FFF3E6" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 160 3" id="pptx-icon-heavy" xmlns="http://www.w3.org/2000/svg"><path d="M160 .5v2H0v-2h160Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-hideComments_24" xmlns="http://www.w3.org/2000/svg"><path d="M21 11.73a.5.5 0 0 0 1 0h-1ZM2.5 5.5H2h.5Zm0 11.5H2h.5Zm0 3.5H2a.5.5 0 0 0 .83.376L2.5 20.5Zm4-3.5v-.5h-.188l-.141.124L6.5 17Zm3 .5a.5.5 0 0 0 0-1v1Zm-5-14V4h15V3h-15v.5Zm17 2H21v6.23h1V5.5h-.5Zm-19 0H2V17h1V5.5h-.5Zm0 11.5H2v3.5h1V17h-.5Zm0 3.5.33.376 4-3.5L6.5 17l-.33-.376-3.999 3.5.33.376Zm4-3.5v.5h3v-1h-3v.5Zm13-13.5V4A1.5 1.5 0 0 1 21 5.5h1A2.5 2.5 0 0 0 19.5 3v.5Zm-15 0V3A2.5 2.5 0 0 0 2 5.5h1A1.5 1.5 0 0 1 4.5 4v-.5Z" fill="#333"/><path d="m20 12-6.5 9" stroke-linecap="round" stroke="#D1560D"/><path d="M19.863 13.898C21.507 14.934 22 16.5 22 16.5S20.9 20 16.5 20a7.52 7.52 0 0 1-.996-.067l.68-.942c.103.005.208.009.316.009 1.897 0 3.017-.74 3.673-1.436.337-.357.562-.716.701-.981l.04-.083-.04-.083a4.464 4.464 0 0 0-.701-.982 4.321 4.321 0 0 0-.897-.726l.587-.811ZM16.5 13c.527 0 1.006.051 1.442.14l-.655.907A6.603 6.603 0 0 0 16.5 14c-1.897 0-3.017.74-3.673 1.435a4.464 4.464 0 0 0-.701.982l-.041.083.041.083c.139.265.364.624.701.982.306.324.714.657 1.254.921l-.593.82C11.562 18.287 11 16.5 11 16.5s1.1-3.5 5.5-3.5Zm-4.549 3.808.002-.004v-.002l.001-.001V16.8l-.003.008Zm.002-.609h.001v-.003l-.002-.002.001.005Z" fill="#D1560D"/><path d="M18 16.5a1.5 1.5 0 0 1-1.05 1.43l1.048-1.451.002.021Zm-1.404-1.495-1.487 2.056A1.5 1.5 0 0 1 16.5 15c.033 0 .065.003.097.005Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-hideSlide" xmlns="http://www.w3.org/2000/svg"><path d="m21 14-6.5 9" stroke-linecap="round" stroke="#D1560D"/><path d="M20.863 15.898C22.507 16.934 23 18.5 23 18.5S21.9 22 17.5 22a7.52 7.52 0 0 1-.996-.067l.68-.942c.103.005.208.009.316.009 1.897 0 3.017-.74 3.673-1.436.337-.357.562-.716.701-.981l.04-.083-.04-.083a4.464 4.464 0 0 0-.701-.982 4.321 4.321 0 0 0-.897-.726l.587-.811ZM17.5 15c.527 0 1.006.051 1.442.14l-.655.907A6.603 6.603 0 0 0 17.5 16c-1.897 0-3.017.74-3.673 1.436a4.464 4.464 0 0 0-.701.981l-.041.083.041.083c.139.265.364.624.701.982.306.324.714.657 1.254.921l-.593.82C12.562 20.287 12 18.5 12 18.5s1.1-3.5 5.5-3.5Zm-4.549 3.808.002-.004v-.002l.001-.001V18.8l-.003.008Zm.002-.609h.001v-.003l-.002-.002.001.005Z" fill="#D1560D"/><path d="M19 18.5a1.5 1.5 0 0 1-1.05 1.43l1.048-1.451.002.021Zm-1.404-1.495-1.487 2.056A1.5 1.5 0 0 1 17.5 17c.033 0 .065.003.097.005Z" fill="#D1560D"/><mask id="pptx-eja" fill="#fff"><path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Z"/></mask><path d="M5 11h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-eja)"/><path d="M16.5 13.5h-11a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4" stroke-linecap="round" stroke="#333"/><path d="M21.5 12.5v-8a2 2 0 0 0-2-2h-15a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h7" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-hideSlide_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-eia)"><path d="M3 3h8v3H3V3Z" stroke-linejoin="round" stroke="#333"/><path d="M7 9H3v3h2" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M13.5 7.5v-6a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h5" stroke-linecap="round" stroke="#333"/><path d="m13.634 9-4.333 6" stroke-linecap="round" stroke="#D1560D"/><path d="M14.206 9.715a4.368 4.368 0 0 1 1.56 1.659c.072.133.122.246.156.328.017.041.029.075.038.1l.01.03.005.01v.005L15.5 12l.476.153v.002l-.001.003-.004.01a1.487 1.487 0 0 1-.011.03c-.009.025-.021.059-.038.1a3.702 3.702 0 0 1-.155.328 4.406 4.406 0 0 1-.707.97C14.375 14.312 13.248 15 11.5 15a6.1 6.1 0 0 1-.745-.047l.63-.957c.038 0 .076.004.115.004 1.452 0 2.324-.56 2.839-1.097.262-.273.437-.545.545-.748.03-.058.053-.111.073-.155-.02-.044-.042-.097-.073-.155a3.407 3.407 0 0 0-1.228-1.295l.55-.835ZM11.5 9c.24 0 .468.014.685.038l-.635.963L11.5 10c-1.451 0-2.325.56-2.839 1.097a3.407 3.407 0 0 0-.545.748c-.03.058-.054.111-.074.155.02.044.043.097.074.155a3.407 3.407 0 0 0 1.18 1.266l-.549.835a4.377 4.377 0 0 1-1.514-1.63 3.678 3.678 0 0 1-.155-.328 1.797 1.797 0 0 1-.049-.13l-.004-.01v-.005L7.5 12l-.476-.153v-.002l.001-.003.004-.01.011-.03c.009-.025.021-.059.038-.1.034-.082.084-.195.155-.328.142-.266.369-.619.706-.97C8.625 9.688 9.752 9 11.5 9Zm-4 3-.477.152a.501.501 0 0 1 0-.304L7.5 12Zm8.477-.152a.501.501 0 0 1 0 .304L15.5 12l.477-.152Z" fill="#D1560D"/><path d="M12.476 11.783a.999.999 0 0 1-.81 1.201l.81-1.2Zm-1.966.354a.994.994 0 0 1 .744-1.106l-.744 1.106Z" fill="#D1560D"/></g><defs><clipPath id="pptx-eia"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-high_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-eka" fill="#fff"><path d="M5 1a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V1Z"/></mask><path d="M6 16h9a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-eka)"/><path d="M1 .5h3M1 15.5h3M2.5 1v.875M2.5 15v-.875m0-10.5v1.75m0 1.75v1.75m0 1.75v1.75" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-horizontalTextBox_16" xmlns="http://www.w3.org/2000/svg"><path fill="#333" d="M0 0h2v2H0zM13 0h2v2h-2zM0 14h2v2H0zM13 14h2v2h-2z"/><path d="M3 1.5h9M3 14.5h9M.5 3v10M14.5 3v10" stroke="#333"/><path d="m5.5 4.5-3 7M5.5 4.5l3 7M3.5 9.5h4" stroke-linecap="round" stroke="#333"/><path d="M9.5 6.5h3M9.5 9.5h3" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-horizontal_16" xmlns="http://www.w3.org/2000/svg"><path d="m12.5 15.5 2-2-2-2m1 2H.5" stroke-linecap="round" stroke="#333"/><path d="m12.5 7.5 2-2-2-2m1 2h-4" stroke-linecap="round" stroke="#D1560D"/><path d="M1.5 11.5 6 1.5l4.5 10M3.5 7.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-hyperlink_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-ena)" fill-rule="evenodd" clip-rule="evenodd" fill="#333"><path d="M13.498 13.393c.67-.668.67-1.755 0-2.425l-1.961-1.96a.5.5 0 1 1 .707-.708l1.96 1.961a2.714 2.714 0 1 1-3.84 3.84l-3.82-3.823a2.714 2.714 0 0 1 0-3.839.5.5 0 1 1 .707.708c-.67.67-.67 1.755 0 2.424l3.822 3.822c.668.67 1.755.67 2.425 0Z"/><path d="M8.982 8.25c.67-.67.67-1.757 0-2.426L5.16 2.002a1.715 1.715 0 0 0-2.425 2.425l1.96 1.961a.5.5 0 0 1-.706.707l-1.961-1.96a2.714 2.714 0 0 1 0-3.84m0 0a2.715 2.715 0 0 1 3.839 0l3.821 3.822a2.715 2.715 0 0 1 0 3.84.5.5 0 0 1-.706-.708"/></g><defs><clipPath id="pptx-ena"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-hyperlink_24" xmlns="http://www.w3.org/2000/svg"><path d="M19.5 11.5v-4l-5-5h-9a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6m3-18v3a2 2 0 0 0 2 2h3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><use xlink:href="#pptx-eoa" fill="#333"/><use xlink:href="#pptx-eob" fill="#333"/><mask id="pptx-eoc" maskUnits="userSpaceOnUse" x="12.559" y="12.962" width="10" height="10" fill="#000"><path fill="#fff" d="M12.559 12.962h10v10h-10z"/><use xlink:href="#pptx-eoa"/><use xlink:href="#pptx-eob"/></mask><path d="m14.197 21.295-.072-.07-.197.206.072.069.072.07.197-.206-.072-.07ZM14 19.269l-.072.07.196.205.073-.07.072-.069-.196-.205-.073.07Zm6.92-2.82-.072.07.196.205.072-.069.073-.069-.197-.205-.072.069Zm-1.927 2.427.072-.07-.197-.205-.072.07-.072.069.197.205.072-.07Zm-3.252 2.213.144.139-.144-.139Zm-1.348 0 .145-.138-.145.138Zm2.438-1.14-.145-.138.145.139Zm.393 0-.145.139.145-.138Zm0 .412-.145-.139.145.139Zm-1.09 1.14.144.137-.144-.138ZM14 21.5l.145-.138L14 21.5Zm0-2.23.145.138-.145-.139Zm2.124-2.221.145.138-.145-.139Zm2.134 0-.145.138.145-.139Zm0 .41-.145-.138.145.138Zm-.393 0 .144-.138-.144.138Zm-1.348 0-.144-.138.144.138Zm-2.124 2.221.145.139-.145-.139Zm4.207-1.215-.145-.138.145.138Zm-1.348 0-.144.138.144-.138Zm3.472-2.22-.145-.14.145.14Zm0-1.41-.145.138.145-.138Zm-1.348 0-.145-.138.145.138Zm-1.09 1.14-.144-.139.144.139Zm-.393 0 .145-.139-.145.139Zm0-.411.145.138-.145-.138Zm1.09-1.14.145.139-.145-.139Zm2.134 0-.145.138.145-.138Zm0 2.231-.145-.138.144.138Zm-2.124 2.22-.145-.137.145.138Zm-2.134 0 .145-.137-.145.138Zm0-.41.145.138-.145-.138Zm-1.118 2.624-.145-.138a.724.724 0 0 1-1.058 0l-.145.138-.144.139c.45.471 1.185.471 1.636 0l-.144-.139Zm1.09-1.14-.145-.138-1.09 1.14.145.138.144.139 1.09-1.14-.144-.138Zm.393 0 .144-.138a.47.47 0 0 0-.682 0l.145.139.144.138a.07.07 0 0 1 .104 0l.145-.138Zm0 .412.144.138a.5.5 0 0 0 0-.688l-.144.139-.145.138a.1.1 0 0 1 0 .134l.145.139Zm-1.09 1.14.144.137 1.09-1.14-.144-.137-.145-.139-1.09 1.14.145.138ZM14 21.5l-.144.138a1.662 1.662 0 0 0 2.422 0l-.144-.138-.145-.138a1.262 1.262 0 0 1-1.844 0L14 21.5Zm0-2.23-.144-.139a1.829 1.829 0 0 0 0 2.507L14 21.5l.145-.138a1.429 1.429 0 0 1 0-1.954L14 19.269Zm2.124-2.221-.144-.139-2.124 2.221.144.138.145.139 2.124-2.221-.145-.139Zm2.134 0 .144-.139a1.662 1.662 0 0 0-2.422 0l.144.139.145.138a1.262 1.262 0 0 1 1.844 0l.145-.139Zm0 .41.144.139a.5.5 0 0 0 0-.688l-.144.139-.145.138a.1.1 0 0 1 0 .134l.145.138Zm-.393 0-.145.139a.47.47 0 0 0 .682 0l-.144-.139-.145-.138a.07.07 0 0 1-.104 0l-.144.138Zm-1.348 0 .145.139a.724.724 0 0 1 1.058 0l.145-.139.144-.138a1.124 1.124 0 0 0-1.636 0l.144.138Zm-2.124 3.63.145-.138a.829.829 0 0 1 0-1.133l-.145-.138-.144-.138a1.229 1.229 0 0 0 0 1.686l.144-.139Zm0-1.409.145.138 2.124-2.22-.145-.139-.144-.138-2.124 2.221.144.138Zm4.207-1.215-.145-.138a.724.724 0 0 1-1.058 0l-.145.138-.144.138a1.124 1.124 0 0 0 1.636 0l-.144-.138Zm2.124-3.63-.145.138a.829.829 0 0 1 0 1.133l.145.138.144.139a1.229 1.229 0 0 0 0-1.686l-.144.138Zm-1.348 0 .145.138a.724.724 0 0 1 1.058 0l.145-.138.144-.138a1.124 1.124 0 0 0-1.636 0l.144.138Zm-1.09 1.14.145.138 1.09-1.14-.145-.138-.145-.138-1.09 1.14.145.138Zm-.393 0-.144.138a.47.47 0 0 0 .682 0l-.145-.138-.144-.139a.07.07 0 0 1-.104 0l-.145.139Zm0-.411-.144-.139a.5.5 0 0 0 0 .688l.144-.138.145-.139a.1.1 0 0 1 0-.134l-.145-.138Zm1.09-1.14-.144-.138-1.09 1.14.144.138.145.138 1.09-1.14-.145-.138Zm2.134 0 .144-.138a1.662 1.662 0 0 0-2.422 0l.144.138.145.139a1.262 1.262 0 0 1 1.844 0l.145-.139Zm0 2.231.144.139a1.829 1.829 0 0 0 0-2.508l-.144.138-.145.139a1.429 1.429 0 0 1 0 1.954l.144.138Zm-2.124 2.22.144.139 2.124-2.22-.145-.139-.144-.138-2.124 2.22.145.139Zm-2.134 0-.144.14a1.662 1.662 0 0 0 2.422-.001l-.144-.138-.145-.138a1.262 1.262 0 0 1-1.844 0l-.145.138Zm0-.41-.144-.138a.5.5 0 0 0 0 .687l.144-.138.145-.138a.1.1 0 0 1 0-.135l-.145-.138Zm.393 0 .145-.138a.47.47 0 0 0-.682 0l.144.138.145.138a.07.07 0 0 1 .104 0l.144-.138Zm3.472-2.22-.145-.14-2.124 2.222.145.138.144.138 2.124-2.22-.144-.139Z" fill="#333" mask="url(#pptx-eoc)"/><defs><path id="pptx-eoa" d="M14.393 21.09a.924.924 0 0 0 1.348 0l1.09-1.14a.27.27 0 0 1 .393 0 .3.3 0 0 1 0 .41l-1.09 1.14a1.462 1.462 0 0 1-2.134 0 1.629 1.629 0 0 1 0-2.23l2.124-2.221a1.462 1.462 0 0 1 2.134 0 .3.3 0 0 1 0 .41.27.27 0 0 1-.393 0 .924.924 0 0 0-1.348 0l-2.124 2.221a1.029 1.029 0 0 0 0 1.41Z" fill-rule="evenodd" clip-rule="evenodd"/><path id="pptx-eob" d="M17.252 18.465c.372.39.976.39 1.348 0l2.124-2.22a1.029 1.029 0 0 0 0-1.41.924.924 0 0 0-1.348 0l-1.09 1.14a.27.27 0 0 1-.393 0 .3.3 0 0 1 0-.411l1.09-1.14a1.462 1.462 0 0 1 2.134 0m0 0c.589.616.589 1.616 0 2.231l-2.124 2.22a1.462 1.462 0 0 1-2.134 0 .3.3 0 0 1 0-.41.27.27 0 0 1 .393 0" fill-rule="evenodd" clip-rule="evenodd"/></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-imageStitching_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-epa)"><path d="M11 9h4a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-5A.5.5 0 0 1 11 9Z" stroke="#333"/><path d="M8 1h7a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H8a.5.5 0 0 1-.5-.5v-5A.5.5 0 0 1 8 1Z" fill="#FFF3E6" stroke="#D1560D"/><path d="M1 9h7a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5v-5A.5.5 0 0 1 1 9ZM1 1h4a.5.5 0 0 1 .5.5v5A.5.5 0 0 1 5 7H1a.5.5 0 0 1-.5-.5v-5A.5.5 0 0 1 1 1Z" stroke="#333"/></g><defs><clipPath id="pptx-epa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-increaseFontSize_16" xmlns="http://www.w3.org/2000/svg"><path d="M.5 15.5 6 2.5l5.5 13M3.5 9.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M9.5 3.5h6M12.5 6.5v-6" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-increaseIndent_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 1.5h-12M14.5 7.5h-2M14.5 13.5h-12" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M2.146 7.5h7M6.5 4.5l2.646 3M6.5 10.5c.78-.781 1.866-2.219 2.647-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-increaseLineSpacing_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 13.5h-6M13.5 6.5h-6M13.5 10.5h-6M13.5 3.5h-6" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="m5.5 3.5-2-2-2 2M5.5 12.5l-2 2-2-2M3.5 13.5V10M3.5 6V2.5" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insertColumnLeft_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-eua)"><path d="M7.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11M12.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11" stroke-linecap="round" stroke="#333"/><path d="M1 .5h3a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 7V1A.5.5 0 0 1 1 .5Z" stroke="#333"/><path d="M2.5 15.5v-6m-2 4 2 2 2-2" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-eua"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insertColumnRight_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-eva)"><path d="M.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11M5.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11" stroke-linecap="round" stroke="#333"/><path d="M12 .5h3a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5V1a.5.5 0 0 1 .5-.5Z" stroke="#333"/><path d="M13.5 15.5v-6m-2 4 2 2 2-2" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-eva"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insertComment_16" xmlns="http://www.w3.org/2000/svg"><path d="M14 6.5a.5.5 0 0 0 1 0h-1Zm-13.5 7H0a.5.5 0 0 0 .854.354L.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm4 .5a.5.5 0 0 0 0-1v1ZM2.5.5V1h10V0h-10v.5Zm12 2H14v4h1v-4h-.5Zm-14 0H0v8h1v-8H.5Zm0 8H0v3h1v-3H.5Zm0 3 .354.354 3-3L3.5 10.5l-.354-.354-3 3L.5 13.5Zm3-3v.5h4v-1h-4v.5Zm9-10V1A1.5 1.5 0 0 1 14 2.5h1A2.5 2.5 0 0 0 12.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 0 2.5h1A1.5 1.5 0 0 1 2.5 1V.5Z" fill="#333"/><path d="M9.5 11.5h6M12.5 14.5v-6" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-insertLayout_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M6 5.5h12a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5Z" stroke="#D1560D"/><path d="M18.5 11v.813M5.5 11v.813m0 1.624v1.626m0 1.624v.813a1 1 0 0 0 1 1h.917m1.833 0h1.833m1.834 0h1.833m1.833 0h.917a1 1 0 0 0 1-1v-.813m0-1.625v-1.624" stroke="#333"/><path d="M8.5 13.5h7M8.5 15.5h5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-insertPlaceholder_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M6 5.5h12a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5ZM6 10.5h2a.5.5 0 0 1 .5.5v7a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5v-7a.5.5 0 0 1 .5-.5ZM11 10.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM16 10.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM11 15.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM16 15.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insertRowAbove_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-eza)"><path d="M14.5 15.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11M14.5 10.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11" stroke-linecap="round" stroke="#333"/><path d="M.5 4V1A.5.5 0 0 1 1 .5h6a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 4Z" stroke="#333"/><path d="M15.5 2.5h-6m4 2 2-2-2-2" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-eza"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insertRowBelow_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-faa)"><path d="M14.5 8.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11M14.5 3.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11" stroke-linecap="round" stroke="#333"/><path d="M.5 15v-3a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5Z" stroke="#333"/><path d="M15.5 13.5h-6m4 2 2-2-2-2" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-faa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-insertSlideMaster_24" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 19.5h-6a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v8" stroke-linecap="round" stroke="#333"/><path d="M10 5.5h4M10 9.5h4M16 9.5h1.5a1 1 0 0 0 1-1V8M5.5 8v.5a1 1 0 0 0 1 1H8M16 5.5h1.5a1 1 0 0 1 1 1V7M5.5 7v-.5a1 1 0 0 1 1-1H8" stroke="#333"/><path d="M5 13.5h6.5M5 15.5h5.5" stroke-linecap="round" stroke="#333"/><path d="M15 17h4M17 15v4" stroke-linecap="round" stroke="#D1560D"/><path d="M21.5 17a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insert_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-eta)"><path d="M8.5 12.5h7m-4 3-3-3 3-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M7.5 14.5h-5a2 2 0 0 1-2-2v-11a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8" stroke-linecap="round" stroke="#333"/><path d="M1 4.5h13" stroke="#333"/><path d="M8.5 10a.5.5 0 0 0 0-1v1ZM1 9.5v.5h7.5V9H1v.5Z" fill="#333"/><path d="M4.5 14.5v-10M10.5 7.5v-3" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-eta"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insideBorders_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-fca" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-fca)"/><path d="M0 7.5h15M7.5 15V0" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insideHorizontalBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-fda" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-fda)"/><path d="M0 7.5h15" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-insideVerticalBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-fea" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-fea)"/><path d="M7.5 15v-.469M7.5 0v.469m0 13.125v-.938m0-.937v-.938m0-.937v-.938m0-.937V7.03m0-.937v-.938m0-.937V3.28m0-.937v-.938" stroke="#ACACAC"/><path d="M7.5 15V0" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-intersect_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-ffa)"><path d="M5.5 5.5h5v5h-5v-5Z" stroke="#333"/><path d="M2 .5h-.5a1 1 0 0 0-1 1V2M3 .5h2m1 0h2m1 0h.5a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1H9M.5 5V3m0 5V6m0 3v.5a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1V9m0-4V3.5H5M3.5 6v2M6 3.5h2M14 15.5h.5a1 1 0 0 0 1-1V14M13 15.5h-2m-1 0H8m-1 0h-.5a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1H7m8.5-1.5v2m0-5v2m0-3v-.5a1 1 0 0 0-1-1h-1a1 1 0 0 0-1 1V7m0 4v1.5H11m1.5-2.5V8M10 12.5H8" stroke="#D1560D"/></g><defs><clipPath id="pptx-ffa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-italic_16" xmlns="http://www.w3.org/2000/svg"><path d="M12.666 2.667h-6M9.334 13.333h-6M10 2.667 6 13.333" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-justify_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 3.5h-12M13.5 8.5h-12M13.5 13.5h-12" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-landscape_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-fia" fill="#fff"><path d="M0 4a2 2 0 0 1 2-2h9.039a2 2 0 0 1 1.562.75l3.18 3.976a1 1 0 0 1 .219.625V13a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Z"/></mask><path d="M11.039 2H2a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.35a1 1 0 0 0-.22-.624L12.6 2.751A2 2 0 0 0 11.04 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-fia)"/><path d="M15.5 7.5h-2a2 2 0 0 1-2-2v-3" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-landscape_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-fja" fill="#fff"><path d="M1 5a2 2 0 0 1 2-2h14.124a2 2 0 0 1 1.47.643l5.14 5.57A1 1 0 0 1 24 9.89V20a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V5Z"/></mask><path d="M17.124 3H3a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h19a2 2 0 0 0 2-2V9.891a1 1 0 0 0-.265-.678l-5.141-5.57A2 2 0 0 0 17.124 3Z" stroke-width="2" stroke="#333" mask="url(#pptx-fja)"/><path d="M23 9.5h-3.5a2 2 0 0 1-2-2V4" stroke="#333"/><path d="m6.5 17.5 4.5-10 4.5 10M8.5 13.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-lastPage_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-fka)" stroke-linecap="round" stroke-linejoin="round"><path d="m2.982 13.485 7.243-5.242L2.982 3v10.485Z" stroke="#D1560D"/><path d="M13 1v14" stroke="#333"/></g><defs><clipPath id="pptx-fka"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-layout_16" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 4h9v3h-9V4ZM3.5 9H9v3H3.5V9Z" stroke-linejoin="round" stroke="#333"/><path d="M1.5 2h13a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Z" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-layout_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 3.5h16A1.5 1.5 0 0 1 21.5 5v14a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 19V5A1.5 1.5 0 0 1 4 3.5Z" stroke="#333"/><path d="M6 6.5h12a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5ZM6 13.5h6a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-leftBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-fna" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-fna)"/><path d="M0 7.5h.469M15 7.5h-.469m-13.125 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938M7.5 15v-.469M7.5 0v.469m0 13.125v-.938m0-.937v-.938m0-.937v-.938m0-.937V7.03m0-.937v-.938m0-.937V3.28m0-.937v-.938" stroke="#ACACAC"/><path d="M.5 15V0" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-like_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-foa" fill="#fff"><path d="M2 13V7.39a1 1 0 0 1 1-1h1.727c1.091 0 .546-4.891 3.818-4.348 2.153.357 2.182 2.718 1.637 4.348h1.827a1.5 1.5 0 0 1 1.442 1.914l-1.425 4.972a1 1 0 0 1-.961.724H3a1 1 0 0 1-1-1Z"/></mask><path d="M2 7.39V13a1 1 0 0 0 1 1h8.065a1 1 0 0 0 .96-.724l1.426-4.972A1.5 1.5 0 0 0 12.01 6.39h-1.827c.545-1.63.516-3.99-1.637-4.348C5.273 1.5 5.818 6.39 4.727 6.39H3a1 1 0 0 0-1 1Z" stroke-width="2" stroke="currentColor" mask="url(#pptx-foa)"/><path d="M4.727 6.39V14" stroke="currentColor"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-liked_16" xmlns="http://www.w3.org/2000/svg"><use xlink:href="#pptx-fpa" fill="#E6F6FF"/><mask id="pptx-fpb" fill="#fff"><use xlink:href="#pptx-fpa"/></mask><path d="M2 7.39V13a1 1 0 0 0 1 1h8.065a1 1 0 0 0 .96-.724l1.426-4.972A1.5 1.5 0 0 0 12.01 6.39h-1.827c.545-1.63.516-3.99-1.637-4.348C5.273 1.5 5.818 6.39 4.727 6.39H3a1 1 0 0 0-1 1Z" stroke-width="2" stroke="#0061CE" mask="url(#pptx-fpb)"/><path d="M4.727 6.39V14" stroke="#0061CE"/><defs><path id="pptx-fpa" d="M2 13V7.39a1 1 0 0 1 1-1h1.727c1.091 0 .546-4.891 3.818-4.348 2.153.357 2.182 2.718 1.637 4.348h1.827a1.5 1.5 0 0 1 1.442 1.914l-1.425 4.972a1 1 0 0 1-.961.724H3a1 1 0 0 1-1-1Z"/></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-lineSpacing_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 13.5h-6M13.5 8.5h-6M13.5 3.5h-6" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="m5.5 3.5-2-2-2 2M5.5 12.5l-2 2-2-2M3.5 13.5v-11" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-linkBackgroundMusic_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-fra)"><path d="M2.5 14.5a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z" stroke="#333"/><path d="m3.321 2.35.09.493-.09-.492Zm9-1.636.09.492-.09-.492ZM13 10.5a.5.5 0 0 0 1 0h-1ZM3.321 2.35l.09.493 9-1.637-.09-.492-.09-.492-9 1.637.09.492ZM13.5 1.699H13V10.5h1V1.698h-.5ZM2.5 14.5H3V3.335H2V14.5h.5ZM12.321.714l.09.492a.5.5 0 0 1 .589.492h1A1.5 1.5 0 0 0 12.232.222l.09.492Zm-9 1.637-.09-.492A1.5 1.5 0 0 0 2 3.335h1a.5.5 0 0 1 .41-.492l-.089-.492Z" fill="#333"/><path d="m4.5 4.5 7-1.5" stroke-linecap="round" stroke="#D1560D"/><path d="M9.773 12.5H8a1.5 1.5 0 0 0 0 3h1.773m2.454-3H14a1.5 1.5 0 0 1 0 3h-1.773M8.955 14h4.09" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-fra"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-linkToAudio_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-fsa)"><path d="M10.5 3.5 12 2 13.5.5M10.5 7.5h5" stroke-linecap="round" stroke="#333"/><path d="M9.773 12.5H8a1.5 1.5 0 0 0 0 3h1.773m2.454-3H14a1.5 1.5 0 0 1 0 3h-1.773M8.955 14h4.09" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M6.563 1.409C7.545.623 9 1.323 9 2.58v8.218l-1 .3V2.581a.5.5 0 0 0-.813-.39l-3.375 2.7A.5.5 0 0 1 3.5 5h-2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h2a.5.5 0 0 1 .313.109l2.95 2.361-1.164.349-2.275-1.82H1.5A1.5 1.5 0 0 1 0 8.5v-3A1.5 1.5 0 0 1 1.5 4h1.824l3.239-2.59Z" fill="#333"/></g><defs><clipPath id="pptx-fsa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-linkToVideo_16" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 10.5v-8a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h3" stroke-linecap="round" stroke="#333"/><mask id="pptx-fta" fill="#fff"><path d="M6 6.08a1 1 0 0 1 1.625-.78l2.399 1.92a1 1 0 0 1 0 1.56l-2.4 1.92A1 1 0 0 1 6 9.92V6.08Z"/></mask><path d="m7.625 10.7 2.399-1.92a1 1 0 0 0 0-1.56l-2.4-1.92A1 1 0 0 0 6 6.08v3.84a1 1 0 0 0 1.625.78Z" stroke-width="2" stroke="#333" mask="url(#pptx-fta)"/><path d="M9.773 12.5H8a1.5 1.5 0 0 0 0 3h1.773m2.454-3H14a1.5 1.5 0 0 1 0 3h-1.773M8.955 14h4.09" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-masterLayout_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-fua)"><path d="M3 3h10v2H3V3Z" stroke-linecap="square" stroke-linejoin="round" stroke="#D1560D"/><path d="M3 7h3v2H3V7ZM8 7.75V7h1.25M8 9.25v1.5m0 1.5V13h1.25m2.5 0H13v-.75m0-1.5v-1.5m0-1.5V7h-1.25M3 11h3v2H3v-2Z" stroke-linecap="square" stroke-linejoin="round" stroke="#333"/><path d="M2 1h12a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1Z" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-fua"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-masterLayout_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M6 5.5h12a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5Z" stroke="#D1560D"/><path d="M6 11.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5ZM6 16.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-fva" fill="#fff"><path d="M10 12a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-6Z"/></mask><path d="M11 19v-.5a.5.5 0 0 1-.5-.5h-1a1.5 1.5 0 0 0 1.5 1.5V19Zm-1-1h.5v-.75h-1V18h.5Zm0-2.25h.5v-1.5h-1v1.5h.5Zm0-3h.5V12h-1v.75h.5Zm0-.75h.5a.5.5 0 0 1 .5-.5v-1A1.5 1.5 0 0 0 9.5 12h.5Zm1-1v.5h.875v-1H11v.5Zm2.625 0v.5h1.75v-1h-1.75v.5Zm3.5 0v.5H18v-1h-.875v.5ZM18 11v.5a.5.5 0 0 1 .5.5h1a1.5 1.5 0 0 0-1.5-1.5v.5Zm1 1h-.5v.75h1V12H19Zm0 2.25h-.5v1.5h1v-1.5H19Zm0 3h-.5V18h1v-.75H19Zm0 .75h-.5a.5.5 0 0 1-.5.5v1a1.5 1.5 0 0 0 1.5-1.5H19Zm-1 1v-.5h-.875v1H18V19Zm-2.625 0v-.5h-1.75v1h1.75V19Zm-3.5 0v-.5H11v1h.875V19ZM11 19v-1H9a2 2 0 0 0 2 2v-1Zm-1-1h1v-.75H9V18h1Zm0-2.25h1v-1.5H9v1.5h1Zm0-3h1V12H9v.75h1Zm0-.75h1v-2a2 2 0 0 0-2 2h1Zm1-1v1h.875v-2H11v1Zm2.625 0v1h1.75v-2h-1.75v1Zm3.5 0v1H18v-2h-.875v1ZM18 11v1h2a2 2 0 0 0-2-2v1Zm1 1h-1v.75h2V12h-1Zm0 2.25h-1v1.5h2v-1.5h-1Zm0 3h-1V18h2v-.75h-1Zm0 .75h-1v2a2 2 0 0 0 2-2h-1Zm-1 1v-1h-.875v2H18v-1Zm-2.625 0v-1h-1.75v2h1.75v-1Zm-3.5 0v-1H11v2h.875v-1Z" fill="#333" mask="url(#pptx-fva)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-mergeCells_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-fwa)" stroke-linecap="round"><path d="M7 .5H2a1 1 0 0 0-1 1V6M9 .5h5a1 1 0 0 1 1 1V6m-8 9.5H2a1 1 0 0 1-1-1V10m8 5.5h5a1 1 0 0 0 1-1V10" stroke="#333"/><path d="M6 8H1m3 2 2-2-2-2M10 8h5m-3 2-2-2 2-2" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-fwa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-mergeCells_24" xmlns="http://www.w3.org/2000/svg"><path d="M10.5 2.5h-6a2 2 0 0 0-2 2v5m11-7h6a2 2 0 0 1 2 2v5m-11 12h-6a2 2 0 0 1-2-2v-6m11 8h6a2 2 0 0 0 2-2v-6" stroke-linecap="round" stroke="#333"/><path d="M14.5 11.5h7m-4 3-3-3 3-3M9.5 11.5h-7m4 3 3-3-3-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-mergeShapes_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h11A1.5 1.5 0 0 1 16.5 4v11a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 15V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M9 7.5h11A1.5 1.5 0 0 1 21.5 9v11a1.5 1.5 0 0 1-1.5 1.5H9A1.5 1.5 0 0 1 7.5 20V9A1.5 1.5 0 0 1 9 7.5ZM12 7.5l4.5 4M7.312 12.61l5 4" stroke="#333"/><path d="m8 8 8 8" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-more_16" xmlns="http://www.w3.org/2000/svg"><circle cx="4" cy="8" r="1" fill="#757575"/><circle cx="8" cy="8" r="1" fill="#757575"/><circle cx="12" cy="8" r="1" fill="#757575"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-moveSectionDown_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 10.5h-.5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H9" stroke="#333"/><path d="m5.5 4.5-.794-.786L3.5 2.5M5.497 4.499l2.003-2M5.5 12.5l-.794-.786L3.5 10.5M5.497 12.499l2.003-2" stroke-linecap="round" stroke="#333"/><path d="M2 2.5h-.5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6m1.5-4h2" stroke="#333"/><path d="M12.5 8.5v-7m-3 4 3 3 3-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-moveSectionUp_16" xmlns="http://www.w3.org/2000/svg"><path d="m5.5 3.5-.794-.786L3.5 1.5M5.497 3.499l2.003-2M5.5 11.5l-.794-.786L3.5 9.5M5.497 11.499l2.003-2" stroke-linecap="round" stroke="#333"/><path d="M2 1.5h-.5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H9M2 9.5h-.5a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1H11" stroke="#333"/><path d="M12.5 7.5v7m-3-4 3-3 3 3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-newBlankSlide_16" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 8V3a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1H7" stroke-linecap="round" stroke="#333"/><path d="M9.5 12.5h3m0 0h3m-3 0v3m0-3v-3" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-newFromLayoutPpt_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5h12A1.5 1.5 0 0 1 15.5 3v10a1.5 1.5 0 0 1-1.5 1.5H2A1.5 1.5 0 0 1 .5 13V3A1.5 1.5 0 0 1 2 1.5Z" stroke="#333"/><path fill="#D1560D" d="M3 4h3v1H3zM7 4h2v1H7zM7 8h2v1H7zM10 4h3v1h-3zM3 5h1v1H3zM12 5h1v1h-1zM10 8h3v1h-3zM12 7h1v1h-1zM3 8h3v1H3zM3 7h1v1H3z"/><path fill="#333" d="M3 11h10v1H3z"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-newSlideFromLayout_16" xmlns="http://www.w3.org/2000/svg"><path d="M3.5 4h9v3h-9V4ZM3.5 9H8v3H3.5V9Z" stroke-linejoin="round" stroke="#333"/><path d="M15.5 8V3a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1H7" stroke-linecap="round" stroke="#333"/><path d="M9.5 12.5h3m0 0h3m-3 0v3m0-3v-3" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-newSlideLayout_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-gga)"><path d="M3.5 3h9v3h-9V3ZM9 8H3.5v3H8" stroke-linejoin="round" stroke="#333"/><path d="M7.5 13h-6a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v8.5" stroke-linecap="round" stroke="#333"/><path d="M9.5 12h3m0 0h3m-3 0v3m0-3V9" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-gga"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-newSlideMaster_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-gha)"><path d="M3 3.75V3h.833M3 5.25V6h.833M5.5 6h1.667m1.666 0H10.5m1.667 0H13v-.75m0-1.5V3h-.833M10.5 3H8.833M7.167 3H5.5" stroke-linecap="square" stroke-linejoin="round" stroke="#333"/><path d="M3 9h5.5m-1 2H3M15.5 8.5v-7a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h6" stroke-linecap="round" stroke="#333"/><path d="M9.5 12.5h3m0 0h3m-3 0v3m0-3v-3" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-gha"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-newSlide_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-gea)"><path d="M9.5 12.5h3m0 0h3m-3 0v3m0-3v-3" stroke-linecap="round" stroke="#D1560D"/><path d="M3 3h8v3H3V3Z" stroke-linejoin="round" stroke="#333"/><path d="M10 9H3v3h4" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M13.5 7.5v-6a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h7" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-gea"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-nextComment_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-gia)"><path d="M14 7.5a.5.5 0 0 0 1 0h-1Zm-13.5 6H0a.5.5 0 0 0 .854.354L.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm3 .5a.5.5 0 0 0 0-1v1ZM2.5.5V1h10V0h-10v.5Zm12 2H14v5h1v-5h-.5Zm-14 0H0v8h1v-8H.5Zm0 8H0v3h1v-3H.5Zm0 3 .354.354 3-3L3.5 10.5l-.354-.354-3 3L.5 13.5Zm3-3v.5h3v-1h-3v.5Zm9-10V1A1.5 1.5 0 0 1 14 2.5h1A2.5 2.5 0 0 0 12.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 0 2.5h1A1.5 1.5 0 0 1 2.5 1V.5Z" fill="#333"/><path d="M15.5 12.5h-7m4 3 3-3-3-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-gia"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-nextPage_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-gja)"><circle cx="8" cy="8" r="7" stroke="#333"/><path d="m6.242 12.235 4.243-4.242L6.242 3.75" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-gja"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-nineSlidesPerPage_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5ZM7 1.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5ZM12 1.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5ZM2 6.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5ZM7 6.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5ZM12 6.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5ZM2 11.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM7 11.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H7a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM12 11.5h2a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-noBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-gla" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-gla)"/><path d="M0 7.5h.469M15 7.5h-.469m-13.125 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938M7.5 15v-.469M7.5 0v.469m0 13.125v-.938m0-.937v-.938m0-.937v-.938m0-.937V7.03m0-.937v-.938m0-.937V3.28m0-.937v-.938" stroke="#ACACAC"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-noFill_16" xmlns="http://www.w3.org/2000/svg"><path d="m11 13.5-5.5 2" stroke-linecap="round" stroke="red"/><path d="M2 13.25h12a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75H2a.75.75 0 0 1-.75-.75v-1a.75.75 0 0 1 .75-.75Z" stroke-width=".5" stroke="#C7CCD9"/><path d="M12 6.186 7.807 2 3.3 6.5a1.046 1.046 0 0 0 0 1.465l2.725 2.721c.42.419 1.048.419 1.468 0L12 6.186ZM4.5 2.5l2 2M3.5 6.5h8M14 9.857c0 .303-.105.594-.293.808A.941.941 0 0 1 13 11a.941.941 0 0 1-.707-.335A1.231 1.231 0 0 1 12 9.857c0-.914.85-.943 1-1.857.15.914 1 .943 1 1.857Z" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-noFill_24" xmlns="http://www.w3.org/2000/svg"><path d="m17.5 18.5-9.072 2.786" stroke-linecap="round" stroke="red"/><path d="M3 18.25h18a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-2a.75.75 0 0 1 .75-.75Z" stroke-width=".5" stroke="#C7CCD9"/><path d="M18 8.047 11.944 2 5.433 8.5a1.51 1.51 0 0 0 0 2.116l3.937 3.93c.605.605 1.514.605 2.12 0l6.51-6.5ZM7.5 3.5l2 2M5.5 8.5h12M21.06 13.922c0 .405-.157.792-.439 1.078a1.488 1.488 0 0 1-1.06.446c-.398 0-.78-.16-1.061-.446a1.536 1.536 0 0 1-.44-1.078c0-1.219 1.276-1.257 1.5-2.476.226 1.22 1.5 1.258 1.5 2.476Z" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-normal_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M8.5 5.5v13" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-notesMaster_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><mask id="pptx-gqa" fill="#fff"><path d="M5 6a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6Z"/></mask><path d="M6 15v-.5a.5.5 0 0 1-.5-.5h-1A1.5 1.5 0 0 0 6 15.5V15Zm-1-1h.5v-1h-1v1H5Zm0-3h.5V9h-1v2H5Zm0-4h.5V6h-1v1H5Zm0-1h.5a.5.5 0 0 1 .5-.5v-1A1.5 1.5 0 0 0 4.5 6H5Zm1-1v.5h1v-1H6V5Zm3 0v.5h2v-1H9V5Zm4 0v.5h2v-1h-2V5Zm4 0v.5h1v-1h-1V5Zm1 0v.5a.5.5 0 0 1 .5.5h1A1.5 1.5 0 0 0 18 4.5V5Zm1 1h-.5v1h1V6H19Zm0 3h-.5v2h1V9H19Zm0 4h-.5v1h1v-1H19Zm0 1h-.5a.5.5 0 0 1-.5.5v1a1.5 1.5 0 0 0 1.5-1.5H19Zm-1 1v-.5h-1v1h1V15Zm-3 0v-.5h-2v1h2V15Zm-4 0v-.5H9v1h2V15Zm-4 0v-.5H6v1h1V15Zm-1 0v-1H4a2 2 0 0 0 2 2v-1Zm-1-1h1v-1H4v1h1Zm0-3h1V9H4v2h1Zm0-4h1V6H4v1h1Zm0-1h1V4a2 2 0 0 0-2 2h1Zm1-1v1h1V4H6v1Zm3 0v1h2V4H9v1Zm4 0v1h2V4h-2v1Zm4 0v1h1V4h-1v1Zm1 0v1h2a2 2 0 0 0-2-2v1Zm1 1h-1v1h2V6h-1Zm0 3h-1v2h2V9h-1Zm0 4h-1v1h2v-1h-1Zm0 1h-1v2a2 2 0 0 0 2-2h-1Zm-1 1v-1h-1v2h1v-1Zm-3 0v-1h-2v2h2v-1Zm-4 0v-1H9v2h2v-1Zm-4 0v-1H6v2h1v-1Z" fill="#D1560D" mask="url(#pptx-gqa)"/><path d="M5.5 18.5h13" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-notesMaster__16" xmlns="http://www.w3.org/2000/svg"><path d="M3 .5h10A1.5 1.5 0 0 1 14.5 2v12a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 14V2A1.5 1.5 0 0 1 3 .5Z" stroke="#333"/><mask id="pptx-gpa" fill="#fff"><path d="M3 4a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4Z"/></mask><path d="M4 10v-.5a.5.5 0 0 1-.5-.5h-1A1.5 1.5 0 0 0 4 10.5V10ZM3 9h.5V7.75h-1V9H3Zm0-3.75h.5V4h-1v1.25H3ZM3 4h.5a.5.5 0 0 1 .5-.5v-1A1.5 1.5 0 0 0 2.5 4H3Zm1-1v.5h1v-1H4V3Zm3 0v.5h2v-1H7V3Zm4 0v.5h1v-1h-1V3Zm1 0v.5a.5.5 0 0 1 .5.5h1A1.5 1.5 0 0 0 12 2.5V3Zm1 1h-.5v1.25h1V4H13Zm0 3.75h-.5V9h1V7.75H13ZM13 9h-.5a.5.5 0 0 1-.5.5v1A1.5 1.5 0 0 0 13.5 9H13Zm-1 1v-.5h-1v1h1V10Zm-3 0v-.5H7v1h2V10Zm-4 0v-.5H4v1h1V10Zm-1 0V9H2a2 2 0 0 0 2 2v-1ZM3 9h1V7.75H2V9h1Zm0-3.75h1V4H2v1.25h1ZM3 4h1V2a2 2 0 0 0-2 2h1Zm1-1v1h1V2H4v1Zm3 0v1h2V2H7v1Zm4 0v1h1V2h-1v1Zm1 0v1h2a2 2 0 0 0-2-2v1Zm1 1h-1v1.25h2V4h-1Zm0 3.75h-1V9h2V7.75h-1ZM13 9h-1v2a2 2 0 0 0 2-2h-1Zm-1 1V9h-1v2h1v-1Zm-3 0V9H7v2h2v-1Zm-4 0V9H4v2h1v-1Z" fill="#333" mask="url(#pptx-gpa)"/><path d="M3.5 12.5h9" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-notesPageNotesLayout_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-gsa" fill="#fff"><path d="M1 1a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V1Z"/></mask><path d="M2 16h12a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1H2a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-gsa)"/><path d="M5.5 9.5H4v1m0 1v1h1.5m5 0H12v-1m0-1v-1h-1.5m-2 0h1m0 3h-1m-2-3h1m0 3h-1" stroke-linejoin="round" stroke="#D1560D"/><path d="M4 3.5h8M4 6.5h5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-notesPageOrientation_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-gta" fill="#fff"><path d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v13l-5 5H4a2 2 0 0 1-2-2V4Z"/></mask><path d="m17 22 5-5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h13Z" stroke-width="2" stroke="#333" mask="url(#pptx-gta)"/><path d="M21.5 16.5h-4a1 1 0 0 0-1 1v4" stroke="#333"/><path d="M6.5 7.5h11M6.5 10.5h11M6.5 13.5h6" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-notesPage_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 2.5h16A1.5 1.5 0 0 1 21.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5Z" stroke="#333"/><path d="M5.5 7.5h13M5.5 10.5h6" stroke-linecap="round" stroke="#333"/><mask id="pptx-gra" fill="#fff"><path d="M5 15a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-3Z"/></mask><path d="M6 19h12a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-gra)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-numbering_16" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 7.5h8M6.5 12.5h8M6.5 2.5h8" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M5 13.406v-1.719c0-.379-.384-.687-.857-.687H2.107c-.059 0-.107.039-.107.086v.516c0 .047.048.085.107.085H3.93c.117 0 .214.078.214.172v.172c0 .095-.097.172-.214.172H2.107c-.059 0-.107.039-.107.086v.516c0 .047.048.086.107.086H3.93c.117 0 .214.077.214.171v.172c0 .095-.097.172-.214.172H2.107c-.059 0-.107.039-.107.086v.516c0 .047.048.086.107.086h2.036c.473 0 .857-.309.857-.688ZM3.929 3.914v-2.32c0-.38-.385-.688-.858-.688h-.75c-.058 0-.107.039-.107.086v.516c0 .047.049.086.107.086h.536c.118 0 .214.077.214.172v2.148c0 .047.049.086.108.086h.642c.06 0 .108-.039.108-.086ZM2.857 8.234v-.171c0-.095.097-.172.214-.172h1.072c.473 0 .857-.309.857-.688v-.516C5 6.309 4.616 6 4.143 6H2.107C2.048 6 2 6.039 2 6.086v.516c0 .047.048.085.107.085H3.93c.117 0 .214.078.214.172v.172c0 .095-.097.172-.214.172H2.857c-.473 0-.857.308-.857.688v.515c0 .38.384.688.857.688h2.036c.059 0 .107-.039.107-.086v-.516c0-.047-.048-.086-.107-.086H3.07c-.117 0-.214-.077-.214-.172Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-oneSlidesPerPage_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5h12A1.5 1.5 0 0 1 15.5 3v11a1.5 1.5 0 0 1-1.5 1.5H2A1.5 1.5 0 0 1 .5 14V3A1.5 1.5 0 0 1 2 1.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-outlineFillNoFill_24" xmlns="http://www.w3.org/2000/svg"><path d="m17.5 18.5-9.072 2.786" stroke-linecap="round" stroke="red"/><path d="M3 18.25h18a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-2a.75.75 0 0 1 .75-.75Z" stroke-width=".5" stroke="#C7CCD9"/><path d="M17.5 2A3.5 3.5 0 0 1 21 5.5v11h-1v-11A2.5 2.5 0 0 0 17.5 3h-11A2.5 2.5 0 0 0 4 5.5v11H3v-11A3.5 3.5 0 0 1 6.5 2h11ZM16 4.5A2.5 2.5 0 0 1 18.5 7v9.5h-1V7A1.5 1.5 0 0 0 16 5.5H8A1.5 1.5 0 0 0 6.5 7v9.5h-1V7A2.5 2.5 0 0 1 8 4.5h8Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-outlineFill_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 13.25h12a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75H2a.75.75 0 0 1-.75-.75v-1a.75.75 0 0 1 .75-.75Z" fill="currentColor" stroke-width=".5" stroke="#C7CCD9"/><path d="M14.5 12V3.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2V12" stroke="#333"/><path d="M12.5 12V4.5a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1V12" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-outlineFill_24" xmlns="http://www.w3.org/2000/svg"><path d="m17.5 18.5-9.072 2.786" stroke-linecap="round" stroke="red"/><path d="M3 18.25h18a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-.75.75H3a.75.75 0 0 1-.75-.75v-2a.75.75 0 0 1 .75-.75Z" fill="currentColor" stroke-width=".5" stroke="#C7CCD9"/><path d="M17.5 2A3.5 3.5 0 0 1 21 5.5v11h-1v-11A2.5 2.5 0 0 0 17.5 3h-11A2.5 2.5 0 0 0 4 5.5v11H3v-11A3.5 3.5 0 0 1 6.5 2h11ZM16 4.5A2.5 2.5 0 0 1 18.5 7v9.5h-1V7A1.5 1.5 0 0 0 16 5.5H8A1.5 1.5 0 0 0 6.5 7v9.5h-1V7A2.5 2.5 0 0 1 8 4.5h8Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-outsideBorders_16" xmlns="http://www.w3.org/2000/svg"><path d="M0 7.5h.469M15 7.5h-.469m-13.125 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938M7.5 15v-.469M7.5 0v.469m0 13.125v-.938m0-.937v-.938m0-.937v-.938m0-.937V7.03m0-.937v-.938m0-.937V3.28m0-.937v-.938" stroke="#ACACAC"/><path d="M1 .5h13a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 1 .5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-paragraph_16" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 2H.5M9.5 7h-9M9.5 12h-9" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M12.5 11c-1 0-2.5 0-2.5-1.5S11.5 8 12.5 8h3m-1 0v6m-2-6v3m0 3v-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-pasteTextOnly_24" xmlns="http://www.w3.org/2000/svg"><path d="M6.3 4.5h-.8a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h6v-6a2 2 0 0 1 2-2h3v-5a2 2 0 0 0-2-2h-.8m-7.4 0c0 .43.348.778.778.778h5.844c.43 0 .778-.348.778-.778m-7.4 0a2 2 0 0 1 2-2h3.4a2 2 0 0 1 2 2" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M19.5 11.5h-6a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2Z" fill="#FFF3E6" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M17.357 13.602V20h-1.204v-6.398h1.204Zm1.987 0v.953h-5.155v-.953h5.155Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-pasteWithFormatting_24" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hda)"><path d="M6.3 4.5h-.8a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H11m-4.7-15c0 .43.348.778.778.778h5.844c.43 0 .778-.348.778-.778m-7.4 0a2 2 0 0 1 2-2h3.4a2 2 0 0 1 2 2m0 0h.8a2 2 0 0 1 2 2v4" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M16.094 20.075c.575-.665 1.169-1.892-.225-2.699-1.501-.868-2.849.605-2.399 1.867.451 1.263-.041 1.706-.041 1.706.601.43 2.09-.21 2.665-.874Z" fill="#FFF3E6"/><path d="m16.094 20.075-.378-.328.378.328Zm-.225-2.699.25-.433-.25.433Zm-2.44 3.572-.291.407a.5.5 0 0 1-.043-.778l.334.371Zm2.665-.873-.378-.328c.258-.297.474-.674.506-1.015a.752.752 0 0 0-.087-.446c-.079-.143-.23-.31-.517-.477l.25-.433.251-.433c.41.237.708.526.892.86.186.338.238.69.207 1.022-.06.641-.429 1.21-.746 1.577l-.378-.327Zm-.225-2.699-.25.433c-.56-.324-1.037-.202-1.348.075-.334.298-.479.773-.33 1.192l-.47.168-.471.168c-.302-.845.003-1.737.605-2.274.626-.558 1.573-.74 2.514-.195l-.25.433Zm-2.399 1.867.471-.167c.252.704.258 1.232.163 1.614-.047.19-.117.334-.184.439a1.09 1.09 0 0 1-.13.165l-.014.015-.007.006-.003.003-.001.001h-.001l-.335-.37-.335-.372-.002.002-.002.002a.521.521 0 0 0-.019.019l.006-.01a.477.477 0 0 0 .056-.141c.039-.154.066-.479-.133-1.038l.47-.168Zm-.041 1.706.291-.407c.024.017.103.053.277.045.168-.007.376-.052.603-.135.464-.169.899-.454 1.116-.705l.378.328.378.327c-.358.413-.955.78-1.53.99a3.073 3.073 0 0 1-.903.194c-.292.013-.625-.033-.901-.231l.291-.407Z" fill="#D1560D"/><path d="M16.94 15.634c.572.33.746 1.061.774 1.543l.182-.202 3.13-6.46c.188-.386.012-.864-.381-1.092l-.027-.016c-.39-.225-.889-.14-1.127.214l-4.188 5.854.002.002c.43-.217 1.063-.174 1.635.157Z" fill="#FFF3E6"/><path d="m17.714 17.177.37.335a.5.5 0 0 1-.87-.307l.5-.028Zm.182-.202.45.218a.498.498 0 0 1-.079.118l-.37-.336Zm3.13-6.46-.45-.218.45.218Zm-.381-1.092.25-.433-.25.433Zm-.027-.016-.25.433.25-.433Zm-1.127.214.415.28-.008.011-.407-.29Zm-4.188 5.854-.249.434a.5.5 0 0 1-.158-.725l.407.291Zm.002.002.226.446a.5.5 0 0 1-.474-.013l.248-.434Zm1.635.157.25-.433c.41.237.657.605.803.956.146.35.204.71.22.991l-.5.029-.498.028a2.09 2.09 0 0 0-.145-.664c-.091-.218-.217-.38-.38-.474l.25-.433Zm.774 1.543-.37-.336.182-.201.37.335.371.336-.182.201-.371-.335Zm.182-.202-.45-.218 3.13-6.46.45.218.45.218-3.13 6.46-.45-.218Zm3.13-6.46-.45-.218c.056-.116.02-.325-.182-.441l.25-.433.251-.433c.585.339.9 1.087.58 1.744l-.45-.219Zm-.381-1.092-.25.433-.027-.016.25-.433.25-.432.027.015-.25.433Zm-.027-.016-.25.433c-.199-.115-.393-.042-.462.06l-.415-.279-.414-.28c.406-.603 1.209-.703 1.791-.366l-.25.432Zm-1.127.214.407.291-4.188 5.854-.407-.291-.407-.29 4.189-5.855.406.291Zm-4.188 5.854.248-.434.003.002-.249.434-.248.433-.003-.001.249-.434Zm.002.002-.225-.447c.62-.312 1.434-.22 2.11.171l-.25.433-.25.433c-.467-.27-.918-.266-1.16-.144l-.225-.447Z" fill="#D1560D"/></g><defs><clipPath id="pptx-hda"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-paste_24" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 4.5h.8a2 2 0 0 1 2-2h3.4a2 2 0 0 1 2 2h.8a2 2 0 0 1 2 2v3h-3a2 2 0 0 0-2 2v8h-6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" fill="#FFF3E6" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="m21.5 12.5-3-3h-5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-7Zm-3-3v3h3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-picture_24" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hea)"><path d="m3.5 21.5 10.817-11.287a1 1 0 0 1 1.405-.04L22.5 16.5" stroke="#D1560D"/><mask id="pptx-heb" fill="#fff"><path d="M1 4a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V4Z"/></mask><path d="M3 22h18a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H3a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-heb)"/><path d="M8.5 7.5a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z" stroke="#D1560D"/></g><defs><clipPath id="pptx-hea"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-playFromCurrentSlide_24" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 9.5h19v9a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-9Z" stroke="#333"/><mask id="pptx-hfa" fill="#fff"><path d="M10 12.621a1 1 0 0 1 1.636-.771l3.332 2.748a1 1 0 0 1-.077 1.6l-3.332 2.25a1 1 0 0 1-1.559-.83v-4.997Z"/></mask><path d="m11.56 18.447 3.33-2.248a1 1 0 0 0 .078-1.6l-3.332-2.749a1 1 0 0 0-1.636.771v4.998a1 1 0 0 0 1.56.828Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-hfa)"/><path d="M21 5a1 1 0 0 0-1-1h-1.518l-1.8 3H21V5ZM6.683 7h3.835l1.8-3H8.481l-1.8 3Zm5 0h3.835l1.8-3h-3.836l-1.8 3ZM3 7h2.518l1.8-3H4a1 1 0 0 0-1 1v2Zm19 1H2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-portrait_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-hga" fill="#fff"><path d="M13 16a2 2 0 0 0 2-2V4.961a2 2 0 0 0-.75-1.561L10.273.22A1 1 0 0 0 9.649 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9Z"/></mask><path d="M15 4.961V14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h5.65a1 1 0 0 1 .624.22l3.975 3.18A2 2 0 0 1 15 4.96Z" stroke-width="2" stroke="#333" mask="url(#pptx-hga)"/><path d="M9.5.5v2a2 2 0 0 0 2 2h3" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-portrait_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-hha" fill="#fff"><path d="M20 24a2 2 0 0 0 2-2V6.724a2 2 0 0 0-.464-1.28L17.3.36a1 1 0 0 0-.768-.36H4a2 2 0 0 0-2 2v20a2 2 0 0 0 2 2h16Z"/></mask><path d="M22 6.724V22a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2h12.532a1 1 0 0 1 .768.36l4.236 5.084A2 2 0 0 1 22 6.724Z" stroke-width="2" stroke="#333" mask="url(#pptx-hha)"/><path d="M16.5 1v3.5a2 2 0 0 0 2 2H21" stroke="#333"/><path d="m7.5 18.5 4.5-10 4.5 10M9.5 14.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptAlignBottom_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.75 14h-14" stroke-linecap="round" stroke="#333"/><path d="M14 5.5v6a.5.5 0 0 1-.5.5h-3a.5.5 0 0 1-.5-.5v-6a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5Z" stroke="#333"/><mask id="pptx-hia" fill="#fff"><path d="M6.5 1a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h4Z"/></mask><path d="M1.5 2v10a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-hia)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptAlignCenter_16" xmlns="http://www.w3.org/2000/svg"><path d="M7 8.5H2.5a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1H7m3-5h4.5a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H10" stroke="#D1560D"/><path d="M7 6.5H4.5a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1H7m3 4h2.5a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H10" stroke="#333"/><path d="M8.5.5v14" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptAlignTop_16" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 14.5h4A.5.5 0 0 0 7 14V4a.5.5 0 0 0-.5-.5h-4A.5.5 0 0 0 2 4v10a.5.5 0 0 0 .5.5Z" stroke-linejoin="round" stroke="#D1560D"/><path d="M10.5 10.5h3a.5.5 0 0 0 .5-.5V4a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 .5.5Z" stroke-linejoin="round" stroke="#333"/><path d="M1 1.5h14" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptGridlines_16" xmlns="http://www.w3.org/2000/svg"><path d="m11.046 14.864-.637.636H8.5v-1.909l.636-.636L13.591 8.5l1.909 1.91-4.454 4.454Zm-1.91-1.91 1.91 1.91" stroke-linejoin="round" stroke="#D1560D"/><path d="M11.5 1a.5.5 0 0 1 .5.5V3h1.5a.5.5 0 0 1 0 1H12v4H8v4H4v1.5a.5.5 0 0 1-1 0V12H1.5a.5.5 0 0 1 0-1H3V8H1.5a.5.5 0 0 1 0-1H3V4H1.5a.5.5 0 0 1 0-1H3V1.5a.5.5 0 0 1 1 0V3h3V1.5a.5.5 0 0 1 1 0V3h3V1.5a.5.5 0 0 1 .5-.5ZM4 11h3V8H4v3Zm0-4h3V4H4v3Zm4 0h3V4H8v3Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptGroup_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hma)"><path d="M1 .5h9a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 1 .5Z" stroke="#333"/><path d="M6 5.5h9a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5Z" stroke="#333"/><circle cx="2" cy="14" r="1" fill="#333"/><circle cx="14" cy="2" r="1" fill="#333"/></g><defs><clipPath id="pptx-hma"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptHorizontalTextBox_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hna)"><path fill="#333" d="M0 0h2v2H0zM14 0h2v2h-2zM0 14h2v2H0zM14 14h2v2h-2z"/><path d="M3.5 11.5 6 5l2.5 6.5M4.5 9.5h3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M3 1.5h10" stroke="#333"/><path d="M10.5 6.5h2M10.5 9.5h2" stroke-linecap="round" stroke="#D1560D"/><path d="M3 14.5h10M.5 3v10M15.5 3v10" stroke="#333"/></g><defs><clipPath id="pptx-hna"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptSameWidth_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hoa)"><path d="M14.75 1.25h-5M14.75 2.25v-2M9.75 2.25v-2M6.75 1.25h-5m5 0v1m0-1v-1m-5 1v1m0-1v-1" stroke-linecap="round" stroke="#333"/><path d="M14.75 4.75v8a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5Z" stroke="#333"/><mask id="pptx-hob" fill="#fff"><path d="M6.25 3.75a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1h4Z"/></mask><path d="M1.25 4.75v10a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-10a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-hob)"/></g><defs><clipPath id="pptx-hoa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptSendToBack_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hpa)"><path d="M3.5 5.5v6a1 1 0 0 0 1 1h6m-5-9h6a1 1 0 0 1 1 1v6" stroke="#D1560D"/><path d="M1 .5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 5V1A.5.5 0 0 1 1 .5ZM11 10.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5Z" stroke="#333"/></g><defs><clipPath id="pptx-hpa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-pptVerticalTextBox_16" xmlns="http://www.w3.org/2000/svg"><path fill="#333" d="M16 0v2h-2V0zM16 13v2h-2v-2zM2 0v2H0V0zM2 13v2H0v-2z"/><path d="M14.5 3v9M1.5 3v9M13 .5H3M13 14.5H3" stroke="#333"/><path d="m11.5 5.5-7-3M11.5 5.5l-7 3M6.5 3.5v4" stroke-linecap="round" stroke="#333"/><path d="M9.5 9.5v3M6.5 9.5v3" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-preserveMaster_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hra)"><path d="M3 3.75V3h.833M3 5.25V6h.833M5.5 6h1.667m1.666 0H10.5m1.667 0H13v-.75m0-1.5V3h-.833M10.5 3H8.833M7.167 3H5.5" stroke-linecap="square" stroke-linejoin="round" stroke="#333"/><path d="M3 9h5.5m-1 2H3M15.5 6.5v-5a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h6" stroke-linecap="round" stroke="#333"/><path d="M10 11.5h5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5ZM10 10.5a2.5 2.5 0 0 1 5 0" stroke="#D1560D"/></g><defs><clipPath id="pptx-hra"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-previousComment_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hsa)"><path d="M14 7.5a.5.5 0 0 0 1 0h-1Zm-13.5 6H0a.5.5 0 0 0 .854.354L.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm3 .5a.5.5 0 0 0 0-1v1ZM2.5.5V1h10V0h-10v.5Zm12 2H14v5h1v-5h-.5Zm-14 0H0v8h1v-8H.5Zm0 8H0v3h1v-3H.5Zm0 3 .354.354 3-3L3.5 10.5l-.354-.354-3 3L.5 13.5Zm3-3v.5h3v-1h-3v.5Zm9-10V1A1.5 1.5 0 0 1 14 2.5h1A2.5 2.5 0 0 0 12.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 0 2.5h1A1.5 1.5 0 0 1 2.5 1V.5Z" fill="#333"/><path d="M8.5 12.5h7m-4 3-3-3 3-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-hsa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-previousPage_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hta)"><circle cx="8" cy="8" r="7" stroke="#333"/><path d="M9.742 3.75 5.5 7.993l4.242 4.242" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-hta"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-protectSlideMaster_24" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 19.5h-9a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v9" stroke-linecap="round" stroke="#333"/><path d="M10 5.5h4M10 9.5h4M16 9.5h1.5a1 1 0 0 0 1-1V8M5.5 8v.5a1 1 0 0 0 1 1H8M16 5.5h1.5a1 1 0 0 1 1 1V7M5.5 7v-.5a1 1 0 0 1 1-1H8" stroke="#333"/><path d="M5 13.5h9.5M5 15.5h8.5" stroke-linecap="round" stroke="#333"/><path d="M16 17.5h5a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5h-5a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5ZM16 16.5a2.5 2.5 0 0 1 5 0" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-readingView_24" xmlns="http://www.w3.org/2000/svg"><path d="m12.5 21.5-3.789-1.894a1 1 0 0 0-.447-.106H4.5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h5a3 3 0 0 1 3 3v14M12.5 21.5l3.789-1.894a.999.999 0 0 1 .447-.106H20.5a2 2 0 0 0 2-2v-13a2 2 0 0 0-2-2h-5a3 3 0 0 0-3 3V21" stroke-linecap="round" stroke="#333"/><path d="M4.5 7.5h6M20.5 7.5h-6M4.5 10.5h6M20.5 10.5h-6" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-relativeToLastSelectedObject_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hwa)"><path d="M8 8.5h4.5a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-8a1 1 0 0 0-1 1v1" stroke-miterlimit="3.994" stroke-linejoin="round" stroke="#D1560D"/><mask id="pptx-hwb" fill="#fff"><path d="M1 15.5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H1Z"/></mask><path d="M7 14.5v-10a1 1 0 0 0-1-1H1a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1Z" stroke-width="2" stroke="#333" mask="url(#pptx-hwb)"/><path d="M13.5 13h-5m3 2 2-2-2-2" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M16 1a.5.5 0 0 0-1 0h1Zm-1 14a.5.5 0 0 0 1 0h-1Zm.5-14H15v.875h1V1h-.5Zm0 2.625H15v1.75h1v-1.75h-.5Zm0 3.5H15v1.75h1v-1.75h-.5Zm0 3.5H15v1.75h1v-1.75h-.5Zm0 3.5H15V15h1v-.875h-.5Z" fill="#333"/></g><defs><clipPath id="pptx-hwa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-relativeToObjectGroup_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hxa)"><path d="M8 8.5h4.5a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-8a1 1 0 0 0-1 1v1" stroke="#333"/><mask id="pptx-hxb" fill="#fff"><path d="M1 15.5a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H1Z"/></mask><path d="M7 14.5v-10a1 1 0 0 0-1-1H1a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1Z" stroke-width="2" stroke="#333" mask="url(#pptx-hxb)"/><path d="M16 1a.5.5 0 0 0-1 0h1Zm-1 14a.5.5 0 0 0 1 0h-1Zm.5-14H15v.875h1V1h-.5Zm0 2.625H15v1.75h1v-1.75h-.5Zm0 3.5H15v1.75h1v-1.75h-.5Zm0 3.5H15v1.75h1v-1.75h-.5Zm0 3.5H15V15h1v-.875h-.5Z" fill="#333"/><path d="M13.5 13.5h-5m3 2 2-2-2-2" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-hxa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-relativeToSlide_16" xmlns="http://www.w3.org/2000/svg"><rect x=".5" y="1.5" width="15" height="13" rx="1" stroke="#333" stroke-dasharray="2 2"/><path d="M3.5 9V5a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-removeSectionAndSlides_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-hza)"><path d="m11.5 11.5 4 4M11.5 15.5l4-4" stroke-linecap="round" stroke="#D1560D"/><path d="M1 3.5a.5.5 0 0 0-1 0h1ZM6.5 2a.5.5 0 0 0 0 1V2Zm1-2a.5.5 0 0 0 0 1V0Zm6 3.5H13v6h1v-6h-.5Zm-13 9H1v-9H0v9h.5ZM12 2.5V3h.5V2H12v.5Zm-5.5 0V3H9V2H6.5v.5Zm3.5 11V13H1.5v1H10v-.5Zm2-11V2H9v1h3v-.5ZM7.5.5V1h7V0h-7v.5Zm8 1H15v8h1v-8h-.5Zm-1-1V1a.5.5 0 0 1 .5.5h1A1.5 1.5 0 0 0 14.5 0v.5Zm-1 3h.5A1.5 1.5 0 0 0 12.5 2v1a.5.5 0 0 1 .5.5h.5Zm-13 9H0A1.5 1.5 0 0 0 1.5 14v-1a.5.5 0 0 1-.5-.5H.5Z" fill="#333"/><path d="M2.5 10.5h5M2.5 7.5h6M3.5 3.5l-.794-.786L1.5 1.5M3.497 3.499l2.003-2" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-hza"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-renameLayout_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-iaa)" stroke="#333"><path d="M11 4H3v3h8" stroke-linejoin="round"/><path d="M3 12V9h5v3H3Z" stroke-linecap="square" stroke-linejoin="round"/><path d="M10.5 2h-9a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h9m4-12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1M12.5.5v15m0-15h-2m2 0h2m-2 15h-2m2 0h2" stroke-linecap="round"/></g><defs><clipPath id="pptx-iaa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-renameMaster_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-iba)"><path d="M3 7h-.5a.5.5 0 0 0 .5.5V7Zm0-3v-.5a.5.5 0 0 0-.5.5H3Zm7-.5h-.5v1h.5v-1Zm-2 1h.5v-1H8v1Zm-2-1h-.5v1H6v-1Zm-2 1h.5v-1H4v1Zm-1.5.25v.5h1v-.5h-1Zm1 1.5v-.5h-1v.5h1ZM4 7.5h.5v-1H4v1Zm2-1h-.5v1H6v-1Zm2 1h.5v-1H8v1Zm2-1h-.5v1h.5v-1ZM11 4v-.5h-1v1h1V4ZM8 4v-.5H6v1h2V4ZM4 4v-.5H3v1h1V4ZM3 4h-.5v.75h1V4H3Zm0 2.25h-.5V7h1v-.75H3ZM3 7v.5h1v-1H3V7Zm3 0v.5h2v-1H6V7Zm4 0v.5h1v-1h-1V7Z" fill="#333"/><path d="M3 10h5.5m-1 2H3M10.5 2h-9a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h9m4-12a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1M12.5.5v15m0-15h-2m2 0h2m-2 15h-2m2 0h2" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-iba"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-renameSection_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-ica)"><path d="M1 3.5a.5.5 0 0 0-1 0h1ZM8.5 2a.5.5 0 0 0 0 1V2Zm7 1.5H15v9h1v-9h-.5Zm-15 9H1v-9H0v9h.5ZM14 2.5V3h.5V2H14v.5Zm-5.5 0V3H11V2H8.5v.5Zm2.5 11V13H1.5v1H11v-.5Zm3.5 0V13H14v1h.5v-.5Zm1-10h.5A1.5 1.5 0 0 0 14.5 2v1a.5.5 0 0 1 .5.5h.5Zm-15 9H0A1.5 1.5 0 0 0 1.5 14v-1a.5.5 0 0 1-.5-.5H.5Zm15 0H15a.5.5 0 0 1-.5.5v1a1.5 1.5 0 0 0 1.5-1.5h-.5Z" fill="#333"/><path d="M3.5 10.5h5M3.5 7.5h6M4.5 3.5l-.794-.786L2.5 1.5M4.497 3.499l2.003-2" stroke-linecap="round" stroke="#333"/><path d="M12.5 1v15" stroke="#333"/><path d="M10.5.5h4M10.5 15.5h4" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-ica"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-renameSlideMaster_24" xmlns="http://www.w3.org/2000/svg"><path d="M11.5 19.5h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v8" stroke-linecap="round" stroke="#333"/><path d="M10 5.5h4M10 9.5h4M16 9.5h1.5a1 1 0 0 0 1-1V8M5.5 8v.5a1 1 0 0 0 1 1H8M16 5.5h1.5a1 1 0 0 1 1 1V7M5.5 7v-.5a1 1 0 0 1 1-1H8" stroke="#333"/><path d="M5 13.5h10.5M5 15.5h8.5" stroke-linecap="round" stroke="#333"/><path opacity=".9" d="m20.258 16.257-4 4-3 1 1-3 4-4 1-1 2 2-1 1Zm-2-2 2 2" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-resetSlide_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-ifa)"><path d="M3 3h8v3H3V3Z" stroke-linejoin="round" stroke="#333"/><path d="M7 9H3v3h4" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M13.5 7.5v-6a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h6" stroke-linecap="round" stroke="#333"/><path d="M12.21 8.42a3.79 3.79 0 0 1 3.791 3.789l-.005.195A3.79 3.79 0 0 1 12.211 16l-.194-.005a3.791 3.791 0 0 1-3.378-2.521h1.088A2.787 2.787 0 0 0 15 12.209a2.787 2.787 0 0 0-5.274-1.263H8.639A3.79 3.79 0 0 1 12.21 8.42Z" fill="#D1560D"/><path d="M9 8.499v2.5h2" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-ifa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-reset_16" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 13.5h-7a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v10M3.5 5.5h9M9.311 11.573l1.573 1.59M9.311 11.573 10.901 10" stroke-linecap="round" stroke="#333"/><path d="M9.311 11.57s2.24-.555 3.688.43c1.448.985 1.5 2.5 1.5 2.5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-resolve_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 8a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" stroke="currentColor"/><path d="m4 7.95 2.828 2.828 4.95-4.95" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-ribbonAlignCenter_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 3.5h-12M10.5 8.5h-6M13.5 13.5h-12" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-ribbonAlignLeft_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 3.5h-12M8.5 8.5h-7M13.5 13.5h-12" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-ribbonAlignRight_16" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 3.5h-12M13.5 8.5h-7M13.5 13.5h-12" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-ribbonPaste_24" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 4.5h.8a2 2 0 0 1 2-2h3.4a2 2 0 0 1 2 2h.8a2 2 0 0 1 2 2v3h-3a2 2 0 0 0-2 2v8h-6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" fill="#FFF3E6" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="m21.5 12.5-3-3h-5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-7Zm-3-3v3h3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-ribbonSlideSize_24" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 21a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1h2ZM4.5 5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1h2Z" fill="#D1560D"/><path d="M3 21.5v-16a.5.5 0 0 1 1 0v16a.5.5 0 0 1-1 0ZM20 1.5a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0v-2ZM6 1.5a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0v-2Z" fill="#D1560D"/><path d="M20.5 3h-14a.5.5 0 0 1 0-1h14a.5.5 0 0 1 0 1Z" fill="#D1560D"/><path d="M8 5.5h12A1.5 1.5 0 0 1 21.5 7v13a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V7A1.5 1.5 0 0 1 8 5.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-rightBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-ina" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-ina)"/><path d="M0 7.5h.469M15 7.5h-.469m-13.125 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938M7.5 15v-.469M7.5 0v.469m0 13.125v-.938m0-.937v-.938m0-.937v-.938m0-.937V7.03m0-.937v-.938m0-.937V3.28m0-.937v-.938" stroke="#ACACAC"/><path d="M14.5 15V0" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-right_16" xmlns="http://www.w3.org/2000/svg"><path d="m4.5 9.5 3 2 6-7" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-rotateLeft90_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-ioa" fill="#fff"><path d="M0 7a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V7Z"/></mask><path d="M2 16h7a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H2a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-ioa)"/><path d="M15 7.5v-2A3.5 3.5 0 0 0 11.5 2h-4a.5.5 0 0 0 0 1h4A2.5 2.5 0 0 1 14 5.5v2a.5.5 0 0 0 1 0Z" fill="#D1560D"/><path d="M9.853.854a.5.5 0 0 0-.707-.707l-2 2a.5.5 0 1 0 .708.707l2-2Z" fill="#D1560D"/><path d="M9.853 4.146a.5.5 0 0 1-.707.707l-2-2a.5.5 0 1 1 .708-.707l2 2Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-rotateRight90_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-ipa" fill="#fff"><path d="M5 7a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Z"/></mask><path d="M7 16h7a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-ipa)"/><path d="M1 7.5v-2A3.5 3.5 0 0 1 4.5 2h4a.5.5 0 0 1 0 1h-4A2.5 2.5 0 0 0 2 5.5v2a.5.5 0 0 1-1 0Z" fill="#D1560D"/><path d="M6.147.854a.5.5 0 0 1 .707-.707l2 2a.5.5 0 1 1-.708.707l-2-2Z" fill="#D1560D"/><path d="M6.147 4.146a.5.5 0 0 0 .707.707l2-2a.5.5 0 1 0-.708-.707l-2 2Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-sameHeight_16" xmlns="http://www.w3.org/2000/svg"><path d="M1.5 1.5v5M2.5 1.5h-2M2.5 6.5h-2M1.5 9.5v5m0-5h1m-1 0h-1m1 5h1m-1 0h-1" stroke-linecap="round" stroke="#333"/><path d="M5 1.5h8a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-iqa" fill="#fff"><path d="M4 10a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4Z"/></mask><path d="M5 15h10a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-iqa)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-sameSize_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5h13a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" stroke="#333"/><path d="M7.5 3.5h2M7.5 13.5h2M13.5 7.5v2M3.5 7.5v2M3.5 8.5h10M8.5 3.5v10" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-sameWidth_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-isa)"><path d="M14.75 1.25h-5M14.75 2.25v-2M9.75 2.25v-2M6.75 1.25h-5m5 0v1m0-1v-1m-5 1v1m0-1v-1" stroke-linecap="round" stroke="#333"/><path d="M14.75 4.75v8a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-8a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5Z" stroke="#333"/><mask id="pptx-isb" fill="#fff"><path d="M6.25 3.75a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1h4Z"/></mask><path d="M1.25 4.75v10a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-10a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-isb)"/></g><defs><clipPath id="pptx-isa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-screen_16" xmlns="http://www.w3.org/2000/svg"><path d="M8 11.5h6.5a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1H8Zm0 0v3m0 0H5m3 0h3" stroke-linecap="round" stroke="#333"/><path d="M10 9H6" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-search_24" xmlns="http://www.w3.org/2000/svg"><path d="M20.5 11.5a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" fill="#FFF3E6" stroke="#D1560D"/><path d="m18 18 3.5 3.5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-section_16" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 2.5h6a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11M3.5 11.5h9M3.5 8.5h9" stroke-linecap="round" stroke="#333"/><path d="m4.5 3.5-.794-.786L2.5 1.5M4.497 3.499l2.003-2" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-selectAll_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-iwa)"><path d="M8.5 14.5h-7a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v9" stroke-linecap="round" stroke="#333"/><mask id="pptx-iwb" fill="#fff"><path d="m11 9 5 4.5h-3L11 16V9Z"/></mask><path d="m11 9 5 4.5h-3L11 16V9Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-iwb)"/></g><defs><clipPath id="pptx-iwa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-selectColumn_16" xmlns="http://www.w3.org/2000/svg"><path d="M4 1.5H1.5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1H4M12 1.5h2.5a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H12M1 6.5h3M1 10.5h3" stroke="#333"/><path d="M6 6.5h4M6 10.5h4" stroke="#D1560D"/><path d="M12 6.5h3M12 10.5h3" stroke="#333"/><path d="M6 1.5h4a.5.5 0 0 1 .5.5v13a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-selectRow_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-iza)"><path d="M.5 12v2.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V12M.5 4V1.5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1V4M5.5 15v-3M10.5 15v-3" stroke="#333"/><path d="M5.5 10V6M10.5 10V6" stroke="#D1560D"/><path d="M5.5 4V1M10.5 4V1" stroke="#333"/><mask id="pptx-izb" fill="#fff"><path d="M1 11a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H1Z"/></mask><path d="M16 10V6a1 1 0 0 0-1-1H1a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-izb)"/></g><defs><clipPath id="pptx-iza"><path fill="#fff" transform="rotate(-90 8 8)" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-selectTable_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-jaa)"><path d="M8.5 14.5h-7a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v9" stroke-linecap="round" stroke="#333"/><path d="M0 4.5h15M4.5 14V1" stroke="#333"/><path d="M11 7.5a.5.5 0 0 0 1 0h-1Zm.5 0h.5V1h-1v6.5h.5Z" fill="#333"/><path d="M0 10.5h8.5" stroke-linecap="round" stroke="#333"/><mask id="pptx-jab" fill="#fff"><path d="m11 9 5 4.5h-3L11 16V9Z"/></mask><path d="m11 9 5 4.5h-3L11 16V9Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-jab)"/></g><defs><clipPath id="pptx-jaa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-selected_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-iya)"><path d="M3 1.643v10.229a1 1 0 0 0 1.461.887L7.2 11.336l1.653 3.435a1 1 0 0 0 1.362.454l1.024-.532a1 1 0 0 0 .44-1.322L10 9.881l2.752-1.429a1 1 0 0 0 .12-1.7L4.582.828A1 1 0 0 0 3 1.643Z" stroke-linejoin="round" stroke="#333"/></g><defs><clipPath id="pptx-iya"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-sendBackward_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 .5h13a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 .5Z" stroke="#333"/><path d="M6.5 10.5h-2a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h2m4 4h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2" stroke-linecap="round" stroke="#333"/><path d="M9 6.5a.5.5 0 0 0-1 0v9a.5.5 0 0 0 1 0v-9Z" fill="#333"/><path d="M6.854 13.147a.5.5 0 1 0-.708.707l2 2a.5.5 0 0 0 .707-.708l-2-2Z" fill="#333"/><path d="M10.146 13.147a.5.5 0 1 1 .707.707l-2 2a.5.5 0 0 1-.707-.708l2-2Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-sendToBack_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-jca)"><path d="M3.5 5.5v6a1 1 0 0 0 1 1h6m-5-9h6a1 1 0 0 1 1 1v6" stroke="#D1560D"/><path d="M1 .5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 5V1A.5.5 0 0 1 1 .5ZM11 10.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5Z" stroke="#333"/></g><defs><clipPath id="pptx-jca"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-setAsCustomTextBox_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-jda)"><path d="M1 3.5v10" stroke="#D1560D"/><path fill="#333" d="M.5 0h2v2h-2zM13.5 0h2v2h-2zM.5 14h2v2h-2zM13.5 14h2v2h-2z"/><path d="M3.5 1.5h9M3.5 14.5h9M15 3v10" stroke="#D1560D"/><path d="m6 4.5-3 7M6 4.5l3 7M4 9.5h4M10 6.5h3M10 9.5h3" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-jda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-shapeStyle_16" xmlns="http://www.w3.org/2000/svg"><path d="M17 3.92A9.5 9.5 0 0 0 2.5 12c0 5.246 3.303 9.5 8.55 9.5 1.264 0 1.864-.416 2.13-1 .636-1.394-.618-3.75.72-3.75 1.064 0 3.32 0 5.1-.835 1.397-.656 2.5-1.826 2.5-3.915a9.49 9.49 0 0 0-.483-3" stroke-linecap="round" stroke="#333"/><circle cx="6.049" cy="13.049" r="1.5" transform="rotate(-60 6.049 13.049)" stroke="#333"/><circle cx="9.348" cy="17.264" r="1.5" transform="rotate(-60 9.348 17.264)" stroke="#333"/><circle cx="8.153" cy="8.049" r="1.5" transform="rotate(-60 8.153 8.049)" stroke="#333"/><circle cx="13.049" cy="6.049" r="1.5" transform="rotate(-60 13.049 6.049)" stroke="#333"/><path d="M14.863 13.123c.79-.535 1.758-1.656.522-2.894-1.33-1.332-3.158-.166-3.04 1.285.117 1.451-.523 1.777-.523 1.777.509.62 2.25.367 3.04-.168Z" fill="#FFF3E6" stroke-linejoin="round" stroke="#D1560D"/><path d="M16.802 8.898c.507.508.484 1.322.378 1.835l.248-.16 4.33-5.129c.306-.352.257-.903-.092-1.253l-.024-.024c-.346-.346-.893-.396-1.242-.092l-5.27 4.196.001.002c.513-.107 1.164.117 1.671.625Z" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-shapes_24" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 6V3.5a1 1 0 0 0-1-1h-10a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1H6" stroke="#333"/><path d="M14.5 8v6.5H8" stroke-linecap="round" stroke="#D1560D"/><path d="M8 14.5A6.5 6.5 0 0 1 14.5 8" stroke="#D1560D"/><path d="M9.521 16a6 6 0 1 0 6.48-6.48" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-showComments_24" xmlns="http://www.w3.org/2000/svg"><path d="M21 11.73a.5.5 0 0 0 1 0h-1ZM2.5 5.5H2h.5Zm0 11.5H2h.5Zm0 3.5H2a.5.5 0 0 0 .83.376L2.5 20.5Zm4-3.5v-.5h-.188l-.141.124L6.5 17Zm3 .5a.5.5 0 0 0 0-1v1Zm-5-14V4h15V3h-15v.5Zm17 2H21v6.23h1V5.5h-.5Zm-19 0H2V17h1V5.5h-.5Zm0 11.5H2v3.5h1V17h-.5Zm0 3.5.33.376 4-3.5L6.5 17l-.33-.376-3.999 3.5.33.376Zm4-3.5v.5h3v-1h-3v.5Zm13-13.5V4A1.5 1.5 0 0 1 21 5.5h1A2.5 2.5 0 0 0 19.5 3v.5Zm-15 0V3A2.5 2.5 0 0 0 2 5.5h1A1.5 1.5 0 0 1 4.5 4v-.5Z" fill="#333"/><mask id="pptx-jga" fill="#fff"><path d="M22 16.5S20.9 20 16.5 20 11 16.5 11 16.5s1.1-3.5 5.5-3.5 5.5 3.5 5.5 3.5Z"/></mask><path d="M22 16.5S20.9 20 16.5 20 11 16.5 11 16.5s1.1-3.5 5.5-3.5 5.5 3.5 5.5 3.5Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-jga)"/><circle cx="16.5" cy="16.5" r="1.5" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-showSlide" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-jia" fill="#fff"><path d="M4 5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5Z"/></mask><path d="M5 11h14a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-jia)"/><path d="M16.5 13.5h-11a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h4" stroke-linecap="round" stroke="#333"/><path d="M21.5 12.5v-8a2 2 0 0 0-2-2h-15a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h7" stroke-linecap="round" stroke="#333"/><mask id="pptx-jib" fill="#fff"><path d="M23 18.5S21.9 22 17.5 22 12 18.5 12 18.5s1.1-3.5 5.5-3.5 5.5 3.5 5.5 3.5Z"/></mask><path d="M23 18.5S21.9 22 17.5 22 12 18.5 12 18.5s1.1-3.5 5.5-3.5 5.5 3.5 5.5 3.5Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-jib)"/><circle cx="17.5" cy="18.5" r="1.5" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-showSlide_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-jha)"><path d="M3 3h8v3H3V3Z" stroke-linejoin="round" stroke="#333"/><path d="M7 9H3v3h2" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M13.5 7.5v-6a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h5" stroke-linecap="round" stroke="#333"/><path d="M7.5 12.5s.8-2.5 4-2.5 4 2.5 4 2.5-.8 2.5-4 2.5-4-2.5-4-2.5Z" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M11.5 11.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="#D1560D"/></g><defs><clipPath id="pptx-jha"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 2" id="pptx-icon-single" xmlns="http://www.w3.org/2000/svg"><path d="M160 0v1H0V0h160Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-sixSlidesPerPage_16" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 4V2a.5.5 0 0 1 .5-.5ZM1 6.5h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 9V7a.5.5 0 0 1 .5-.5ZM1 11.5h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5ZM9 1.5h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H9a.5.5 0 0 1-.5-.5V2a.5.5 0 0 1 .5-.5ZM9 6.5h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H9a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5ZM9 11.5h5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H9a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterChart_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-jma)" stroke-linejoin="round"><path d="M6 9h3v6.5H6V9ZM11.5 7h3v8.5h-3V7ZM.5 11h3v4.5h-3V11Z" stroke="#333"/><path d="M.5 7.5 6 2.634 10 5.5l5.5-5m0 2v-2h-2" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-jma"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterContent_16" xmlns="http://www.w3.org/2000/svg"><path d="M.5 14.5h15M.5 1.5h15" stroke-linecap="round" stroke="#333"/><path d="M.5 5h6v6h-6V5Z" stroke-linejoin="round" stroke="#333"/><path d="M12.5 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterMedia_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-joa)"><path d="M11.5 9V7a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-2m0-3 4-2v7l-4-2m0-3v3" stroke-linejoin="round" stroke="#333"/><circle cx="9" cy="2.5" r="2" stroke="#333"/><circle cx="3.5" cy="3.5" r="1.5" stroke="#D1560D"/></g><defs><clipPath id="pptx-joa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterPicture_16" xmlns="http://www.w3.org/2000/svg"><path d="m15.5 10.5-5.27-3.514a1 1 0 0 0-1.308.174L2.5 14.5h12a1 1 0 0 0 1-1v-3Z" fill="#FFF3E6" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M1.5 1.5h13a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1v-11a1 1 0 0 1 1-1Z" stroke="#333"/><path d="M6 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterSmartArt_16" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 11.5h-5l4-5-4-5h11l4 5-.37.42" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M15 8.5H7v6h8v-6Z" fill="#FFF3E6" stroke-linejoin="round" stroke="#D1560D"/><path d="M10.6 10.5h2.5m-4.1 0h.1m1.5 2h2.5m-4.1 0h.1" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterTable_16" xmlns="http://www.w3.org/2000/svg"><path d="M15.5 5.5v-3a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-8Zm-15 0h15" stroke="#333"/><path d="M3 10h3m0 0h4m-4 0V7.5M6 10v2.5m4-2.5h3m-3 0V7.5m0 2.5v2.5" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterText_16" xmlns="http://www.w3.org/2000/svg"><path d="m1.5 11.5 1.077-2.462M8.5 11.5 7.423 9.038m-4.846 0L5 3.5l2.423 5.538m-4.846 0h4.846M.5 1.5h15m-15 13h15" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M10.5 10.5h5m-6-5h6" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterVerticalContent_16" xmlns="http://www.w3.org/2000/svg"><path d="M1.5.5v15m13-15v15" stroke-linecap="round" stroke="#333"/><path d="M5 .5h6v6H5v-6Z" stroke-linejoin="round" stroke="#333"/><path d="M8 15.5a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideMasterVerticalText_16" xmlns="http://www.w3.org/2000/svg"><path d="m4.5 8.5 1.077-2.462M11.5 8.5l-1.077-2.462m-4.846 0L8 .5l2.423 5.538m-4.846 0h4.846M1.5.5v15m13-15v15" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M5.5 10.5v5m5-5v5" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-slideMaster_24" xmlns="http://www.w3.org/2000/svg"><path d="M9.5 19.5h-5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h15a2 2 0 0 1 2 2v6" stroke-linecap="round" stroke="#333"/><path d="m16.136 20.727-.909.819H12.5V19.09l.91-.818 6.363-5.727L22.5 15l-6.364 5.727Zm-2.727-2.454 2.727 2.454" stroke-linejoin="round" stroke="#D1560D"/><path d="M10 5.5h4M10 9.5h4M16 9.5h1.5a1 1 0 0 0 1-1V8M5.5 8v.5a1 1 0 0 0 1 1H8M16 5.5h1.5a1 1 0 0 1 1 1V7M5.5 7v-.5a1 1 0 0 1 1-1H8" stroke="#333"/><path d="M5 12.5h11M5 15.5h7.5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-slideOutline_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5h12A1.5 1.5 0 0 1 15.5 3v11a1.5 1.5 0 0 1-1.5 1.5H2A1.5 1.5 0 0 1 .5 14V3A1.5 1.5 0 0 1 2 1.5Z" stroke="#333"/><path d="M4 4.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5V5a.5.5 0 0 1 .5-.5ZM4 10.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5Z" stroke="#D1560D"/><path d="M7.5 4.507h5" stroke-linecap="round" stroke="#333"/><path d="M7.48 6.003a.476.476 0 0 0-.475.504.525.525 0 0 0 .516.503l-.02-.503-.02-.504Zm3.041 1.007a.476.476 0 0 0 .476-.503.525.525 0 0 0-.517-.504l.02.504.021.503Zm-3.02-.503.02.503h3l-.02-.503-.02-.504h-3l.02.504Z" fill="#333"/><path d="M7.5 10.507h5" stroke-linecap="round" stroke="#333"/><path d="M7.48 12.003a.476.476 0 0 0-.475.504.525.525 0 0 0 .516.503l-.02-.503-.02-.504Zm3.041 1.007a.476.476 0 0 0 .476-.503.525.525 0 0 0-.517-.504l.02.504.021.503Zm-3.02-.503.02.503h3l-.02-.503-.02-.504h-3l.02.504Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-slideSize_24" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 21a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1h2ZM4.5 5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1h2Z" fill="#D1560D"/><path d="M3 21.5v-16a.5.5 0 0 1 1 0v16a.5.5 0 0 1-1 0ZM20 1.5a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0v-2ZM6 1.5a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0v-2Z" fill="#D1560D"/><path d="M20.5 3h-14a.5.5 0 0 1 0-1h14a.5.5 0 0 1 0 1Z" fill="#D1560D"/><path d="M8 5.5h12A1.5 1.5 0 0 1 21.5 7v13a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V7A1.5 1.5 0 0 1 8 5.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-slideSorter_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-jxa" fill="#fff"><path d="M2 4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Z"/></mask><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-jxa)"/><mask id="pptx-jxb" fill="#fff"><path d="M4 6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6Z"/></mask><path d="M5 11h5a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-jxb)"/><mask id="pptx-jxc" fill="#fff"><path d="M13 6a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V6Z"/></mask><path d="M14 11h5a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-jxc)"/><mask id="pptx-jxd" fill="#fff"><path d="M4 14a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-4Z"/></mask><path d="M5 19h5a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-jxd)"/><mask id="pptx-jxe" fill="#fff"><path d="M13 14a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4Z"/></mask><path d="M14 19h5a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-5a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-jxe)"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-slidesPerPage_24" xmlns="http://www.w3.org/2000/svg"><path d="m15.5 2.5 5 5v12a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2V4.536a2 2 0 0 1 1.993-2L15.5 2.5Zm5 5-4.009-.035a1 1 0 0 1-.991-1V2.5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><mask id="pptx-jya" fill="#fff"><path d="M13 12a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2Z"/></mask><path d="M14 15h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-jya)"/><mask id="pptx-jyb" fill="#fff"><path d="M13 17a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2Z"/></mask><path d="M14 20h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-jyb)"/><mask id="pptx-jyc" fill="#fff"><path d="M7 17a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-2Z"/></mask><path d="M8 20h2a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-jyc)"/><path d="M7.5 11.5v3M7.5 11.5l3 3M10.5 11.5v3" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-splitCells_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-kaa)" stroke-linecap="round"><path d="M1 8.5h4m-2 2-2-2 2-2M15 8.5h-4m2 2 2-2-2-2" stroke-linejoin="round" stroke="#D1560D"/><path d="M1 5.5v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3M15 5.5v-4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-3" stroke="#333"/></g><defs><clipPath id="pptx-kaa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-splitCells_24" xmlns="http://www.w3.org/2000/svg"><path d="M21.5 12.5h-6m3 3 3-3-3-3M2.5 12.5h6m-3 3-3-3 3-3" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M2.5 8.833V3.5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v17a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4.067M21.5 8.833V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-4.067" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-split_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-jza)"><path d="M6 5.5h4a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V6a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-jzb" fill="#fff"><path d="M0 1a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4v6a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V1Z"/></mask><path d="M0 4V1a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4v6a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4Z" stroke-width="2" stroke="#333" mask="url(#pptx-jzb)"/><mask id="pptx-jzc" fill="#fff"><path d="M16 15a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h5V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9Z"/></mask><path d="M16 12v3a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1h5V6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v6Z" stroke-width="2" stroke="#333" mask="url(#pptx-jzc)"/></g><defs><clipPath id="pptx-jza"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-standardSlideSize_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5h12A1.5 1.5 0 0 1 15.5 3v10a1.5 1.5 0 0 1-1.5 1.5H2A1.5 1.5 0 0 1 .5 13V3A1.5 1.5 0 0 1 2 1.5Z" stroke="#333"/><path d="M5.5 4.5 2.8 7.875A1 1 0 0 0 3.58 9.5H6.5M5.5 6.5v5" stroke-linecap="round" stroke="#333"/><path d="M10.5 7a.5.5 0 0 0 0 1V7Zm0 .5V8H13V7h-2.5v.5Z" fill="#333"/><path d="M10.5 11.5h2a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1h-2" stroke-linecap="round" stroke="#333"/><circle cx="8.5" cy="6.5" r=".5" fill="#D1560D"/><circle cx="8.5" cy="9.5" r=".5" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-startFromBeginning_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-kea" fill="#fff"><path d="M2 10.5h18v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9Z"/></mask><path d="M2 10.5h18v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9Z" stroke-width="2" stroke="#333" mask="url(#pptx-kea)"/><path d="M19 6.5a1 1 0 0 0-1-1h-.518l-1.8 3H19v-2Zm-13.317 2h3.835l1.8-3H7.481l-1.8 3Zm5 0h3.835l1.8-3h-3.836l-1.8 3ZM3 8.5h1.518l1.8-3H4a1 1 0 0 0-1 1v2Zm17 1H2v-3a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3Z" fill="#333"/><mask id="pptx-keb" fill="#fff"><path d="M9 13.621a1 1 0 0 1 1.636-.771l3.332 2.748a1 1 0 0 1-.077 1.6l-3.332 2.25A1 1 0 0 1 9 18.617v-4.997Z"/></mask><path d="m10.56 19.447 3.33-2.248a1 1 0 0 0 .078-1.6l-3.332-2.749A1 1 0 0 0 9 13.621v4.998a1 1 0 0 0 1.56.828Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-keb)"/><path d="M5 4.8a.5.5 0 0 1-1 0h1ZM19.5 19a.5.5 0 0 1 0-1v1Zm2-11.5h.5V8h-.5v-.5Zm-.5 2V9h1v.5h-1ZM20 8a.5.5 0 0 1 0-1v1Zm-.5-5v.5h-14v-1h14V3Zm-15 1H5v.8H4V4h.5Zm16 14.5v.5h-1v-1h1v.5Zm1-11H21V5h1v2.5h-.5Zm0 10H21v-8h1v8h-.5Zm0-10V8H20V7h1.5v.5Zm-1 11V18a.5.5 0 0 0 .5-.5h1a1.5 1.5 0 0 1-1.5 1.5v-.5ZM5.5 3v.5A.5.5 0 0 0 5 4H4a1.5 1.5 0 0 1 1.5-1.5V3Zm14 0v-.5A2.5 2.5 0 0 1 22 5h-1a1.5 1.5 0 0 0-1.5-1.5V3Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-start_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-kda)"><path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm-.584 5.742a1 1 0 0 0-1.43.92l.048 2.824a1 1 0 0 0 1.463.868l2.799-1.46a1 1 0 0 0-.031-1.789L7.416 5.742Z" fill="#D1560D"/></g><defs><clipPath id="pptx-kda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-strikethrough_16" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 8.5h11" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M2.96 14.694a.5.5 0 0 1-.92-.389L3.86 10h1.087l-1.986 4.694Zm11-.389a.5.5 0 0 1-.92.39L11.052 10h1.087l1.82 4.305ZM8 1c.2 0 .383.12.46.305L10.87 7H9.784L8 2.783 6.216 7H5.13l2.41-5.695A.502.502 0 0 1 8 1Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 17 16" id="pptx-icon-subscript_16" xmlns="http://www.w3.org/2000/svg"><path d="m.5 2.5 10 11M10.5 2.5l-10 11" stroke-linecap="round" stroke="#000"/><path d="M13.676 14.977h2.375V16h-3.727v-.422c0-.286.048-.543.145-.77a2.51 2.51 0 0 1 .363-.613c.146-.182.305-.342.477-.48.174-.14.34-.267.496-.38.164-.116.307-.228.43-.335.124-.107.229-.212.312-.316.086-.107.15-.214.191-.32a.97.97 0 0 0 .063-.348c0-.24-.068-.42-.203-.543-.136-.123-.343-.184-.621-.184-.482 0-.943.191-1.383.574v-1.086a2.968 2.968 0 0 1 1.648-.472c.284 0 .538.037.762.113.226.073.418.178.574.316.156.138.275.306.356.504.083.196.125.414.125.657 0 .257-.04.487-.122.687a2.04 2.04 0 0 1-.316.547c-.13.164-.281.315-.453.453-.172.135-.35.267-.535.395-.125.088-.246.177-.363.265a3.16 3.16 0 0 0-.305.258 1.35 1.35 0 0 0-.211.246.428.428 0 0 0-.078.23Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-subtract_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-kha)"><path d="M8 5.5H6.5a1 1 0 0 0-1 1V8M13 5.5h1.5a1 1 0 0 1 1 1V8M9 5.5h3M5.5 13v1.5a1 1 0 0 0 1 1H8M5.5 12V9m6.5 6.5H9m4 0h1.5a1 1 0 0 0 1-1V13m0-4v3" stroke="#D1560D"/><mask id="pptx-khb" fill="#fff"><path d="M0 1a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4v6a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V1Z"/></mask><path d="M0 4V1a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H4v6a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4Z" stroke-width="2" stroke="#333" mask="url(#pptx-khb)"/></g><defs><clipPath id="pptx-kha"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 17 16" id="pptx-icon-superscript_16" xmlns="http://www.w3.org/2000/svg"><path d="m.5 2.5 10 11M10.5 2.5l-10 11" stroke-linecap="round" stroke="#000"/><path d="M13.676 4.977h2.375V6h-3.727v-.422c0-.286.048-.543.145-.77a2.51 2.51 0 0 1 .363-.613c.146-.182.305-.342.477-.48.174-.14.34-.267.496-.38.164-.116.307-.228.43-.335.124-.107.229-.212.312-.316.086-.107.15-.214.191-.32a.97.97 0 0 0 .063-.348c0-.24-.068-.42-.203-.543-.136-.123-.343-.184-.621-.184-.482 0-.943.191-1.383.574V.777a2.968 2.968 0 0 1 1.648-.472c.284 0 .538.037.762.113.226.073.418.178.574.316.156.138.275.306.356.504.083.196.125.414.125.657 0 .257-.04.487-.122.687a2.04 2.04 0 0 1-.316.547 2.87 2.87 0 0 1-.453.453c-.172.135-.35.267-.535.395-.125.088-.246.177-.363.265a3.16 3.16 0 0 0-.305.258 1.35 1.35 0 0 0-.211.246.428.428 0 0 0-.078.23Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-symbol_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 19.5a.5.5 0 0 0-1 0h1Zm18 0a.5.5 0 0 0-1 0h1Zm-12 1V20H4.5v1H10v-.5Zm10.5 0V20H15v1h5.5v-.5Zm-17-1H3A1.5 1.5 0 0 0 4.5 21v-1a.5.5 0 0 1-.5-.5h-.5Zm18 0H21a.5.5 0 0 1-.5.5v1a1.5 1.5 0 0 0 1.5-1.5h-.5Z" fill="#333"/><path d="M12.5 2A9.5 9.5 0 0 1 15 20.665v-1.04a8.5 8.5 0 1 0-5 0v1.04A9.5 9.5 0 0 1 12.5 2Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-tableStylesClearTableStyle_24" xmlns="http://www.w3.org/2000/svg"><path d="M3 2.5h18a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="pptx-kla" fill="#fff"><path d="M3 22a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3Z"/></mask><path d="M9 21V3a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v18a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1Z" stroke-width="2" stroke="#333" mask="url(#pptx-kla)"/><path d="m16.643 19.192 4.94-5.32a1 1 0 0 0 0-1.36l-2.064-2.223a1 1 0 0 0-1.466 0L13.215 15.5l-2.368 2.55a1 1 0 0 0 0 1.361l1.94 2.089H14.5l2.143-2.308ZM13.215 15.5l3.428 3.692M10.5 21.5h11" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M2 14.5h6.5" stroke="#333"/><path d="M4.5 11.5h2M4.5 17.5h2" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-table_24" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-kka" fill="#fff"><path d="M2 4a2 2 0 0 1 2-2h17a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4Z"/></mask><path d="M4 22h17a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2Z" stroke-width="2" stroke="#333" mask="url(#pptx-kka)"/><path d="M3 7.5h19" stroke="#333"/><path d="M5.5 14.5h14M8.5 11.5v6M16.5 11.5v6" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-tagHover_16" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 1.5h-9a2 2 0 0 0-2 2v11l3-3h8a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2Z" fill="#E6F6FF"/><path d="M1.5 14.5h-.25a.25.25 0 0 0 .427.177L1.5 14.5Zm3-3v-.25h-.104l-.073.073.177.177Zm-1-10v.25h9v-.5h-9v.25Zm11 2h-.25v4h.5v-4h-.25Zm-13 0h-.25v8h.5v-8H1.5Zm0 8h-.25v3h.5v-3H1.5Zm0 3 .177.177 3-3L4.5 11.5l-.177-.177-3 3 .177.177Zm3-3v.25h8v-.5h-8v.25Zm10-2h.25v-2h-.5v2h.25Zm-2 2v.25a2.25 2.25 0 0 0 2.25-2.25h-.5a1.75 1.75 0 0 1-1.75 1.75v.25Zm0-10v.25c.966 0 1.75.784 1.75 1.75h.5a2.25 2.25 0 0 0-2.25-2.25v.25Zm-9 0v-.25A2.25 2.25 0 0 0 1.25 3.5h.5c0-.966.784-1.75 1.75-1.75V1.5Z" fill="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-tagResolved_16" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 1.5h-9a2 2 0 0 0-2 2v11l3-3h8a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2Z" fill="#F0F1F5"/><path d="M1.5 14.5h-.25a.25.25 0 0 0 .427.177L1.5 14.5Zm3-3v-.25h-.104l-.073.073.177.177Zm-1-10v.25h9v-.5h-9v.25Zm11 2h-.25v4h.5v-4h-.25Zm-13 0h-.25v8h.5v-8H1.5Zm0 8h-.25v3h.5v-3H1.5Zm0 3 .177.177 3-3L4.5 11.5l-.177-.177-3 3 .177.177Zm3-3v.25h8v-.5h-8v.25Zm10-2h.25v-2h-.5v2h.25Zm-2 2v.25a2.25 2.25 0 0 0 2.25-2.25h-.5a1.75 1.75 0 0 1-1.75 1.75v.25Zm0-10v.25c.966 0 1.75.784 1.75 1.75h.5a2.25 2.25 0 0 0-2.25-2.25v.25Zm-9 0v-.25A2.25 2.25 0 0 0 1.25 3.5h.5c0-.966.784-1.75 1.75-1.75V1.5Z" fill="#ACACAC"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-tagUnresolvedIndicator_16" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 1.5h-9a2 2 0 0 0-2 2v11l3-3h8a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2Z" fill="#FFF3E6"/><path d="M1.5 14.5h-.25a.25.25 0 0 0 .427.177L1.5 14.5Zm3-3v-.25h-.104l-.073.073.177.177Zm-1-10v.25h9v-.5h-9v.25Zm11 2h-.25v4h.5v-4h-.25Zm-13 0h-.25v8h.5v-8H1.5Zm0 8h-.25v3h.5v-3H1.5Zm0 3 .177.177 3-3L4.5 11.5l-.177-.177-3 3 .177.177Zm3-3v.25h8v-.5h-8v.25Zm10-2h.25v-2h-.5v2h.25Zm-2 2v.25a2.25 2.25 0 0 0 2.25-2.25h-.5a1.75 1.75 0 0 1-1.75 1.75v.25Zm0-10v.25c.966 0 1.75.784 1.75 1.75h.5a2.25 2.25 0 0 0-2.25-2.25v.25Zm-9 0v-.25A2.25 2.25 0 0 0 1.25 3.5h.5c0-.966.784-1.75 1.75-1.75V1.5Z" fill="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-tagUnresolved_16" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 1.5h-9a2 2 0 0 0-2 2v11l3-3h8a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2Z" fill="#E6E9F0"/><path d="M1.5 14.5h-.25a.25.25 0 0 0 .427.177L1.5 14.5Zm3-3v-.25h-.104l-.073.073.177.177Zm-1-10v.25h9v-.5h-9v.25Zm11 2h-.25v4h.5v-4h-.25Zm-13 0h-.25v8h.5v-8H1.5Zm0 8h-.25v3h.5v-3H1.5Zm0 3 .177.177 3-3L4.5 11.5l-.177-.177-3 3 .177.177Zm3-3v.25h8v-.5h-8v.25Zm10-2h.25v-2h-.5v2h.25Zm-2 2v.25a2.25 2.25 0 0 0 2.25-2.25h-.5a1.75 1.75 0 0 1-1.75 1.75v.25Zm0-10v.25c.966 0 1.75.784 1.75 1.75h.5a2.25 2.25 0 0 0-2.25-2.25v.25Zm-9 0v-.25A2.25 2.25 0 0 0 1.25 3.5h.5c0-.966.784-1.75 1.75-1.75V1.5Z" fill="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-textBox_24" xmlns="http://www.w3.org/2000/svg"><path d="m7.5 16.5 4.5-10 4.5 10M9.5 12.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M3 2.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5ZM20 2.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5ZM3 19.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5ZM20 19.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5Z" stroke="#D1560D"/><path d="M6.5 3.5h11M6.5 20.5h11M3.5 17.5v-11M20.5 17.5v-11" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-textDirection_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-kra)" stroke-linecap="round"><path d="m4.5 12.5-2 2-2-2M2.5 13.5V.5" stroke="#333"/><path d="m12.5 12.5-2 2-2-2M10.5 13.5v-3" stroke="#D1560D"/><path d="m6.5 11.5 4.5-10 4.5 10M8.5 7.5h5" stroke-linejoin="round" stroke="#333"/></g><defs><clipPath id="pptx-kra"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 12" id="pptx-icon-textHighlightFill_16" xmlns="http://www.w3.org/2000/svg"><path d="M10 8.5 7 7m3 1.5.498.15a2 2 0 0 0 2.317-.934l.686-1.216m-3.5 2-1.5 3h-4L7 7m0 0-.665-.498a2 2 0 0 1-.59-2.495L7.5.5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-textHighlightNoFill_16" xmlns="http://www.w3.org/2000/svg"><path d="m11 13.5-5.5 2" stroke-linecap="round" stroke="red"/><path d="M2 13.25h12a.75.75 0 0 1 .75.75v1a.75.75 0 0 1-.75.75H2a.75.75 0 0 1-.75-.75v-1a.75.75 0 0 1 .75-.75Z" fill="currentColor" stroke-width=".5" stroke="#C7CCD9"/><path d="M10 8.5 7 7m3 1.5.498.15a2 2 0 0 0 2.317-.934l.686-1.216m-3.5 2-1.5 3h-4L7 7m0 0-.665-.498a2 2 0 0 1-.59-2.495L7.5.5" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-textRotateAllText270_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-kua)" stroke-linecap="round"><path d="m4.5 7.5-2 2-2-2" stroke="#D1560D"/><path d="m8.5 8.5 3.5-8 3.5 8m-5.5-3h4M8.5 8.5.5 12l8 3.5m-3-5.5v4" stroke-linejoin="round" stroke="#333"/><path d="M8.5 2.5h-2a4 4 0 0 0-4 4v3" stroke="#D1560D"/></g><defs><clipPath id="pptx-kua"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-textRotateAllText90_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-kva)" stroke-linecap="round"><path d="m15.5 7.5-2 2-2-2" stroke="#D1560D"/><path d="M.5 8.5 4 .5l3.5 8M2 5.5h4M7.5 8.5l8 3.5-8 3.5m3-5.5v4" stroke-linejoin="round" stroke="#333"/><path d="M7.5 2.5h2a4 4 0 0 1 4 4v3" stroke="#D1560D"/></g><defs><clipPath id="pptx-kva"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-textStacked_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-kwa)"><path d="M.5 7.5 4 .5l3.5 7M2 4.5h4" stroke-linecap="round" stroke-linejoin="round" stroke="#D1560D"/><path d="M9.5.5v7" stroke-linecap="round" stroke="#333"/><path d="M9.5.5H12a1.5 1.5 0 0 1 0 3H9M9 3.5h4.5a2 2 0 1 1 0 4h-4" stroke="#333"/><mask id="pptx-kwb" fill="#fff"><path d="M9 10a1 1 0 0 1 1-1h2.5a3.5 3.5 0 1 1 0 7H10a1 1 0 0 1-1-1v-5Z"/></mask><path d="M10 16h2.5a3.5 3.5 0 1 0 0-7H10a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-kwb)"/><path d="M6.5 9.5h-3a3 3 0 1 0 0 6h3" stroke-linecap="round" stroke="#333"/></g><defs><clipPath id="pptx-kwa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-threeSlidesPerPage_16" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5h14a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 4V2a.5.5 0 0 1 .5-.5ZM1 6.5h14a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 9V7a.5.5 0 0 1 .5-.5ZM1 11.5h14a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5v-2a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-topBorder_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-kya" fill="#fff"><path d="M0 0h15v15H0V0Z"/></mask><path d="M0 0v-.5h-.5V0H0Zm15 0h.5v-.5H15V0Zm0 15v.5h.5V15H15ZM0 15h-.5v.5H0V15ZM0 0h-.5v.469h1V0H0Zm0 1.406h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V3.28H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1V7.03H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5v.938h1v-.938H0Zm0 1.875h-.5V15h1v-.469H0ZM0 15v.5h.469v-1H0v.5Zm1.406 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H3.28v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1H7.03v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5h.938v-1h-.938v.5Zm1.875 0v.5H15v-1h-.469v.5ZM15 15h.5v-.469h-1V15h.5Zm0-1.406h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V7.03h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V3.28h-1v.938h.5Zm0-1.875h.5v-.938h-1v.938h.5Zm0-1.875h.5V0h-1v.469h.5ZM15 0v-.5h-.469v1H15V0Zm-1.406 0v-.5h-.938v1h.938V0Zm-1.875 0v-.5h-.938v1h.938V0ZM9.844 0v-.5h-.938v1h.938V0ZM7.969 0v-.5H7.03v1h.938V0ZM6.094 0v-.5h-.938v1h.938V0ZM4.219 0v-.5H3.28v1h.938V0ZM2.344 0v-.5h-.938v1h.938V0ZM.469 0v-.5H0v1h.469V0ZM0 0v-1h-1v1h1Zm15 0h1v-1h-1v1Zm0 15v1h1v-1h-1ZM0 15h-1v1h1v-1ZM0 0h-1v.469h2V0H0Zm0 1.406h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V3.28H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2V7.03H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1v.938h2v-.938H0Zm0 1.875h-1V15h2v-.469H0ZM0 15v1h.469v-2H0v1Zm1.406 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H3.28v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2H7.03v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1h.938v-2h-.938v1Zm1.875 0v1H15v-2h-.469v1ZM15 15h1v-.469h-2V15h1Zm0-1.406h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V7.03h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V3.28h-2v.938h1Zm0-1.875h1v-.938h-2v.938h1Zm0-1.875h1V0h-2v.469h1ZM15 0v-1h-.469v2H15V0Zm-1.406 0v-1h-.938v2h.938V0Zm-1.875 0v-1h-.938v2h.938V0ZM9.844 0v-1h-.938v2h.938V0ZM7.969 0v-1H7.03v2h.938V0ZM6.094 0v-1h-.938v2h.938V0ZM4.219 0v-1H3.28v2h.938V0ZM2.344 0v-1h-.938v2h.938V0ZM.469 0v-1H0v2h.469V0Z" fill="#ACACAC" mask="url(#pptx-kya)"/><path d="M0 7.5h.469M15 7.5h-.469m-13.125 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938m.937 0h.938M7.5 15v-.469M7.5 0v.469m0 13.125v-.938m0-.937v-.938m0-.937v-.938m0-.937V7.03m0-.937v-.938m0-.937V3.28m0-.937v-.938" stroke="#ACACAC"/><path d="M0 .5h15" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-twoSlidesPerPage_16" xmlns="http://www.w3.org/2000/svg"><path d="M1 1.5h14a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H1A.5.5 0 0 1 .5 7V2a.5.5 0 0 1 .5-.5ZM1 9.5h14a.5.5 0 0 1 .5.5v5a.5.5 0 0 1-.5.5H1a.5.5 0 0 1-.5-.5v-5a.5.5 0 0 1 .5-.5Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-underline_16" xmlns="http://www.w3.org/2000/svg"><path d="M4.5 2.5v5a4 4 0 1 0 8 0v-5M3.5 14.5h10" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-ungroup_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-lba)"><path d="M1 2.414V10h4V6.414l1 1V10h2.586l1 1H6v4h7.586l1 1H6l-.103-.005a1 1 0 0 1-.892-.893L5 15v-4H1l-.103-.005a1 1 0 0 1-.892-.893L0 10V1.414l1 1ZM10 0a1 1 0 0 1 1 1v4h4a1 1 0 0 1 1 1v8.586l-1-1V6h-4v3.586l-1-1V6H7.414l-1-1H10V1H2.414l-1-1H10Z" fill="#333"/><path d="m.5.5 14.999 15" stroke-linecap="round" stroke="#D1560D"/></g><defs><clipPath id="pptx-lba"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-union_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-lca)" stroke="#333"><path d="M5 11.5H1.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1V5"/><path d="M11 4.5h3.5a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1v-3"/></g><defs><clipPath id="pptx-lca"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 9 6" id="pptx-icon-vectorDown" xmlns="http://www.w3.org/2000/svg"><use xlink:href="#pptx-lda" stroke="#666"/><use xlink:href="#pptx-lda" stroke="#000" stroke-opacity=".2"/><use xlink:href="#pptx-lda" stroke="#000" stroke-opacity=".2"/><use xlink:href="#pptx-lda" stroke="#000" stroke-opacity=".2"/><use xlink:href="#pptx-lda" stroke="#000" stroke-opacity=".2"/><defs><path id="pptx-lda" d="m8.5.5-4 4-4-4" stroke-linecap="round"/></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-verticalTextBox_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-lfa)"><path fill="#333" d="M0 0h2v2H0zM14 0h2v2h-2zM0 14h2v2H0zM14 14h2v2h-2z"/><path d="M4.5 3.5 11 6 4.5 8.5m2-4v3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M3 1.5h10" stroke="#333"/><path d="M6.5 10.5v2M9.5 10.5v2" stroke-linecap="round" stroke="#D1560D"/><path d="M3 14.5h10M.5 3v10M15.5 3v10" stroke="#333"/></g><defs><clipPath id="pptx-lfa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-vertical_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-lea)" stroke-linecap="round"><path d="m4.5 12.5-2 2-2-2M2.5 13.5V.5" stroke="#333"/><path d="m12.5 12.5-2 2-2-2M10.5 13.5v-3" stroke="#D1560D"/><path d="m6.5 11.5 4.5-10 4.5 10M8.5 7.5h5" stroke-linejoin="round" stroke="#333"/></g><defs><clipPath id="pptx-lea"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="pptx-icon-video_24" xmlns="http://www.w3.org/2000/svg"><path d="M4 3.5h16A1.5 1.5 0 0 1 21.5 5v14a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 19V5A1.5 1.5 0 0 1 4 3.5Z" stroke="#333"/><mask id="pptx-lga" fill="#fff"><path d="M9 9.057a1 1 0 0 1 1.618-.786l4.277 3.361a1 1 0 0 1-.077 1.628l-4.277 2.75A1 1 0 0 1 9 15.167v-6.11Z"/></mask><path d="m10.54 16.01 4.278-2.75a1 1 0 0 0 .077-1.628l-4.277-3.36A1 1 0 0 0 9 9.056v6.111a1 1 0 0 0 1.54.841Z" stroke-width="2" stroke="#D1560D" mask="url(#pptx-lga)"/></symbol><symbol fill="none" viewBox="0 0 160 2" id="pptx-icon-wavy" xmlns="http://www.w3.org/2000/svg"><path d="M3.206 0c.775.03 1.268.35 1.651.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42C7.299.331 7.809 0 8.538 0c.732 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.061-.42-.404.001-.688.169-1.085.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C1.063.413 2.1.023 3.174 0h.032Z" fill="#000"/><path d="M19.105 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.056-.42C23.2.331 23.71 0 24.438 0c.732 0 1.231.334 1.61.581.39.253.66.419 1.06.419.403 0 .676-.166 1.07-.42.38-.246.882-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.745 0-1.206-.345-1.552-.596-.342-.249-.569-.404-.958-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.23-.335-1.61-.581-.39-.254-.66-.42-1.061-.42-.404.001-.689.169-1.085.422-.381.242-.885.579-1.598.579-.715 0-1.184-.325-1.55-.564-.359-.234-.652-.413-1.127-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703C16.962.413 17.999.023 19.074 0h.031Z" fill="#000"/><path d="M35.005 0c.776.03 1.268.35 1.651.6.382.25.618.4.998.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.382-.246.883-.58 1.614-.58.744 0 1.206.345 1.551.596.343.249.57.404.959.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.06-.42-.405.001-.689.169-1.086.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.548-.564-.36-.234-.653-.413-1.129-.435-.833.022-1.653.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703C32.862.413 33.899.023 34.973 0h.032Z" fill="#000"/><path d="M50.904 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.745 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.23-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.688.169-1.085.422-.38.242-.885.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C48.762.413 49.8.023 50.873 0h.031Z" fill="#000"/><path d="M66.804 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.381 0 .653-.164 1.056-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.611.581.39.253.66.419 1.06.419.403 0 .676-.166 1.07-.42.38-.246.882-.58 1.614-.58.743 0 1.205.345 1.55.596.343.249.57.404.959.404a.5.5 0 1 1 0 1c-.744 0-1.205-.345-1.55-.596-.343-.249-.57-.404-.96-.404-.401 0-.675.166-1.068.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.39-.254-.66-.42-1.061-.42-.404.001-.689.169-1.086.422-.38.242-.884.579-1.597.579-.715 0-1.184-.325-1.55-.564-.359-.234-.652-.413-1.127-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703C64.66.413 65.698.023 66.773 0h.031Z" fill="#000"/><path d="M82.704 0c.775.03 1.268.35 1.651.6.382.25.618.4.998.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.206.345 1.55.596.344.249.57.404.96.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.06-.42-.405.001-.69.169-1.086.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C80.561.413 81.598.023 82.672 0h.032Z" fill="#000"/><path d="M98.603 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.068-.42.382-.246.883-.58 1.615-.58.744 0 1.205.345 1.551.596.342.249.569.404.958.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.55-.596-.343-.249-.57-.404-.959-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.689.169-1.085.422-.381.242-.885.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.653-.413-1.128-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.705-.079.5.5 0 0 1 .078-.703C96.46.413 97.498.023 98.572 0h.031Z" fill="#000"/><path d="M114.503 0c.776.03 1.268.35 1.652.6.381.25.617.4.997.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.611.581.389.253.659.419 1.061.419.401 0 .675-.166 1.068-.42.382-.246.883-.58 1.614-.58.744 0 1.206.345 1.551.596.343.249.569.404.959.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.551-.596-.342-.249-.569-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.614.58-.733 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.062-.42-.404.001-.688.169-1.085.422-.38.242-.884.579-1.598.579-.715 0-1.183-.325-1.548-.564-.36-.234-.653-.413-1.129-.435-.833.022-1.653.325-2.362.89a.504.504 0 0 1-.706-.079.499.499 0 0 1 .079-.703C112.36.413 113.397.023 114.472 0h.031Z" fill="#000"/><path d="M130.402 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.232.334 1.611.581.389.253.659.419 1.06.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.551.596.342.249.569.404.958.404a.5.5 0 1 1 0 1c-.743 0-1.205-.345-1.55-.596-.343-.249-.569-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.884.58-1.615.58-.732 0-1.231-.335-1.609-.581-.39-.254-.661-.42-1.062-.42-.404.001-.688.169-1.085.422-.381.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.359-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C128.26.413 129.297.023 130.371 0h.031Z" fill="#000"/><path d="M146.302 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.056-.42.388-.248.897-.58 1.627-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.068-.42.382-.246.883-.58 1.615-.58.744 0 1.205.345 1.55.596.343.249.57.404.959.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.551-.596-.342-.249-.569-.404-.958-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.689.169-1.086.422-.38.242-.884.579-1.597.579-.715 0-1.184-.325-1.549-.564-.36-.234-.653-.413-1.128-.435-.834.022-1.654.325-2.363.89a.503.503 0 0 1-.705-.079.499.499 0 0 1 .078-.703c.874-.696 1.911-1.086 2.986-1.109h.031Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 4" id="pptx-icon-wavyDouble" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#pptx-lia)" fill="#000"><path d="M3.214 0c.777.03 1.271.35 1.655.6.383.25.62.4 1 .4.384 0 .656-.164 1.06-.42.388-.248.9-.58 1.63-.58.735 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .678-.166 1.072-.42.382-.246.885-.58 1.618-.58.746 0 1.208.345 1.555.596.343.249.57.404.96.404.279 0 .504.224.504.5s-.225.5-.503.5c-.746 0-1.209-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.233-.335-1.613-.581C9.234 1.166 8.962 1 8.559 1c-.404 0-.69.168-1.087.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.498.498 0 0 1 .079-.703C1.065.413 2.105.023 3.182 0h.032Z"/><path d="M19.153 0c.778.03 1.272.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.66.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.885-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.57.404.961.404.278 0 .504.224.504.5s-.226.5-.504.5c-.745 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.961-.404-.403 0-.678.166-1.072.42-.382.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581C25.173 1.166 24.901 1 24.5 1c-.405 0-.69.168-1.088.42-.381.244-.886.58-1.602.58-.716 0-1.187-.325-1.552-.563-.36-.235-.655-.414-1.131-.436-.836.022-1.658.325-2.369.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .078-.703C17.005.413 18.045.023 19.122 0h.031Z"/><path d="M35.093 0c.777.03 1.271.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.234.334 1.614.581.39.253.661.419 1.064.419.402 0 .677-.166 1.07-.42.383-.246.886-.58 1.62-.58.745 0 1.208.345 1.554.596.343.249.57.404.96.404.279 0 .504.224.504.5s-.225.5-.503.5c-.746 0-1.208-.345-1.555-.596-.343-.249-.57-.404-.96-.404-.404 0-.678.166-1.072.42-.383.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.13-.436-.837.022-1.659.325-2.37.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .079-.703C32.945.413 33.984.023 35.061 0h.032Z"/><path d="M51.032 0c.778.03 1.272.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.9-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.886-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.571.404.962.404.277 0 .503.224.503.5s-.226.5-.504.5c-.745 0-1.208-.345-1.554-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.234-.335-1.613-.581-.39-.253-.662-.419-1.065-.419-.405 0-.69.168-1.088.42-.381.244-.886.58-1.601.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.369.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .079-.703C48.884.413 49.924.023 51 0h.031Z"/><path d="M66.972 0c.778.03 1.272.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.234.334 1.614.581.39.253.662.419 1.064.419.403 0 .677-.166 1.07-.42.383-.246.886-.58 1.62-.58.745 0 1.208.345 1.554.596.343.249.57.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.962-.404-.403 0-.677.166-1.07.42-.383.246-.886.58-1.62.58-.733 0-1.233-.335-1.613-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.886.58-1.602.58-.717 0-1.187-.325-1.552-.563-.361-.235-.655-.414-1.132-.436-.835.022-1.657.325-2.368.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .078-.703C64.824.413 65.863.023 66.94 0h.032Z"/><path d="M82.912 0c.777.03 1.271.35 1.655.6.383.25.62.4 1 .4.384 0 .656-.164 1.06-.42.388-.248.9-.58 1.63-.58.735 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.886-.58 1.619-.58.746 0 1.208.345 1.555.596.343.249.57.404.96.404.279 0 .504.224.504.5s-.225.5-.503.5c-.746 0-1.209-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.234-.335-1.613-.581-.39-.253-.662-.419-1.065-.419-.404 0-.69.168-1.087.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.499.499 0 0 1 .079-.703C80.763.413 81.803.023 82.88 0h.032Z"/><path d="M98.851 0c.778.03 1.272.35 1.656.6.382.25.619.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.885-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.571.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.961-.404-.403 0-.678.166-1.072.42-.382.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.381.244-.886.58-1.602.58-.717 0-1.187-.325-1.552-.563-.36-.235-.655-.414-1.131-.436-.836.022-1.658.325-2.369.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .078-.703C96.703.413 97.743.023 98.82 0h.031Z"/><path d="M114.791 0c.777.03 1.271.35 1.656.6.382.25.619.4 1 .4.383 0 .655-.164 1.059-.42.388-.248.9-.58 1.631-.58.734 0 1.234.334 1.614.581.391.253.661.419 1.063.419.403 0 .678-.166 1.072-.42.382-.246.885-.58 1.618-.58.746 0 1.209.345 1.555.596.343.249.57.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.885.58-1.619.58-.733 0-1.233-.335-1.613-.581-.391-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.499.499 0 0 1 .079-.703c.877-.696 1.916-1.086 2.993-1.109h.032Z"/><path d="M130.73 0c.778.03 1.272.35 1.656.6.382.25.62.4 1.001.4.382 0 .654-.164 1.059-.42.388-.248.899-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.886-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.571.404.961.404.278 0 .504.224.504.5s-.226.5-.504.5c-.745 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.381.244-.886.58-1.601.58-.717 0-1.187-.325-1.553-.563-.361-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.369.89a.505.505 0 0 1-.707-.079.498.498 0 0 1 .079-.703c.876-.696 1.916-1.086 2.993-1.109h.031Z"/><path d="M146.67 0c.778.03 1.272.35 1.656.6.382.25.619.4 1 .4.383 0 .655-.164 1.059-.42.389-.248.9-.58 1.631-.58.734 0 1.234.334 1.614.581.391.253.661.419 1.064.419s.677-.166 1.071-.42c.382-.246.885-.58 1.618-.58.746 0 1.209.345 1.555.596.343.249.57.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.382.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.835.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.499.499 0 0 1 .079-.703c.877-.696 1.916-1.086 2.993-1.109h.032ZM3.214 2c.777.03 1.271.35 1.655.6.383.25.62.4 1 .4.384 0 .656-.164 1.06-.42.388-.248.9-.58 1.63-.58.735 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .678-.166 1.072-.42.382-.246.885-.58 1.618-.58.746 0 1.208.345 1.555.596.343.249.57.404.96.404.279 0 .504.224.504.5s-.225.5-.503.5c-.746 0-1.209-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.233-.335-1.613-.581C9.234 3.166 8.962 3 8.559 3c-.404 0-.69.168-1.087.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.498.498 0 0 1 .079-.703C1.065 2.413 2.105 2.023 3.182 2h.032Z"/><path d="M19.153 2c.778.03 1.272.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.66.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.885-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.57.404.961.404.278 0 .504.224.504.5s-.226.5-.504.5c-.745 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.961-.404-.403 0-.678.166-1.072.42-.382.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581C25.173 3.166 24.901 3 24.5 3c-.405 0-.69.168-1.088.42-.381.244-.886.58-1.602.58-.716 0-1.187-.325-1.552-.563-.36-.235-.655-.414-1.131-.436-.836.022-1.658.325-2.369.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .078-.703c.877-.696 1.917-1.086 2.994-1.109h.031Z"/><path d="M35.093 2c.777.03 1.271.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.234.334 1.614.581.39.253.661.419 1.064.419.402 0 .677-.166 1.07-.42.383-.246.886-.58 1.62-.58.745 0 1.208.345 1.554.596.343.249.57.404.96.404.279 0 .504.224.504.5s-.225.5-.503.5c-.746 0-1.208-.345-1.555-.596-.343-.249-.57-.404-.96-.404-.404 0-.678.166-1.072.42-.383.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.13-.436-.837.022-1.659.325-2.37.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .079-.703c.877-.696 1.916-1.086 2.993-1.109h.032Z"/><path d="M51.032 2c.778.03 1.272.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.9-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.886-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.571.404.962.404.277 0 .503.224.503.5s-.226.5-.504.5c-.745 0-1.208-.345-1.554-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.234-.335-1.613-.581-.39-.253-.662-.419-1.065-.419-.405 0-.69.168-1.088.42-.381.244-.886.58-1.601.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.369.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .079-.703C48.884 2.413 49.924 2.023 51 2h.031Z"/><path d="M66.972 2c.778.03 1.272.35 1.656.6.382.25.62.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.234.334 1.614.581.39.253.662.419 1.064.419.403 0 .677-.166 1.07-.42.383-.246.886-.58 1.62-.58.745 0 1.208.345 1.554.596.343.249.57.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.962-.404-.403 0-.677.166-1.07.42-.383.246-.886.58-1.62.58-.733 0-1.233-.335-1.613-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.886.58-1.602.58-.717 0-1.187-.325-1.552-.563-.361-.235-.655-.414-1.132-.436-.835.022-1.657.325-2.368.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .078-.703c.877-.696 1.916-1.086 2.993-1.109h.032Z"/><path d="M82.912 2c.777.03 1.271.35 1.655.6.383.25.62.4 1 .4.384 0 .656-.164 1.06-.42.388-.248.9-.58 1.63-.58.735 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.886-.58 1.619-.58.746 0 1.208.345 1.555.596.343.249.57.404.96.404.279 0 .504.224.504.5s-.225.5-.503.5c-.746 0-1.209-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.234-.335-1.613-.581-.39-.253-.662-.419-1.065-.419-.404 0-.69.168-1.087.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.499.499 0 0 1 .079-.703c.876-.696 1.916-1.086 2.993-1.109h.032Z"/><path d="M98.851 2c.778.03 1.272.35 1.656.6.382.25.619.4 1 .4.383 0 .655-.164 1.06-.42.388-.248.899-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.885-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.571.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.961-.404-.403 0-.678.166-1.072.42-.382.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.381.244-.886.58-1.602.58-.717 0-1.187-.325-1.552-.563-.36-.235-.655-.414-1.131-.436-.836.022-1.658.325-2.369.89a.506.506 0 0 1-.707-.079.498.498 0 0 1 .078-.703c.877-.696 1.917-1.086 2.994-1.109h.031Z"/><path d="M114.791 2c.777.03 1.271.35 1.656.6.382.25.619.4 1 .4.383 0 .655-.164 1.059-.42.388-.248.9-.58 1.631-.58.734 0 1.234.334 1.614.581.391.253.661.419 1.063.419.403 0 .678-.166 1.072-.42.382-.246.885-.58 1.618-.58.746 0 1.209.345 1.555.596.343.249.57.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.885.58-1.619.58-.733 0-1.233-.335-1.613-.581-.391-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.499.499 0 0 1 .079-.703c.877-.696 1.916-1.086 2.993-1.109h.032Z"/><path d="M130.73 2c.778.03 1.272.35 1.656.6.382.25.62.4 1.001.4.382 0 .654-.164 1.059-.42.388-.248.899-.58 1.63-.58.734 0 1.235.334 1.615.581.39.253.661.419 1.063.419.403 0 .677-.166 1.071-.42.383-.246.886-.58 1.619-.58.745 0 1.208.345 1.554.596.344.249.571.404.961.404.278 0 .504.224.504.5s-.226.5-.504.5c-.745 0-1.208-.345-1.554-.596-.344-.249-.571-.404-.961-.404-.403 0-.677.166-1.071.42-.383.246-.886.58-1.619.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.381.244-.886.58-1.601.58-.717 0-1.187-.325-1.553-.563-.361-.235-.654-.414-1.131-.436-.836.022-1.658.325-2.369.89a.505.505 0 0 1-.707-.079.498.498 0 0 1 .079-.703c.876-.696 1.916-1.086 2.993-1.109h.031Z"/><path d="M146.67 2c.778.03 1.272.35 1.656.6.382.25.619.4 1 .4.383 0 .655-.164 1.059-.42.389-.248.9-.58 1.631-.58.734 0 1.234.334 1.614.581.391.253.661.419 1.064.419s.677-.166 1.071-.42c.382-.246.885-.58 1.618-.58.746 0 1.209.345 1.555.596.343.249.57.404.961.404.278 0 .503.224.503.5s-.225.5-.503.5c-.746 0-1.208-.345-1.555-.596-.343-.249-.57-.404-.961-.404-.403 0-.677.166-1.071.42-.382.246-.885.58-1.618.58-.734 0-1.234-.335-1.614-.581-.39-.253-.662-.419-1.064-.419-.405 0-.69.168-1.088.42-.382.244-.887.58-1.602.58-.717 0-1.187-.325-1.553-.563-.36-.235-.654-.414-1.131-.436-.835.022-1.658.325-2.368.89a.506.506 0 0 1-.708-.079.499.499 0 0 1 .079-.703c.877-.696 1.916-1.086 2.993-1.109h.032Z"/></g><defs><clipPath id="pptx-lia"><path fill="#fff" d="M0 0h160v4H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 4" id="pptx-icon-wavyHeavy" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-lja" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="160" height="4"><path fill="#D9D9D9" d="M0 0h160v4H0z"/></mask><g mask="url(#pptx-lja)"><path d="M3.206 1c.775.03 1.268.35 1.651.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.061-.42-.404.001-.688.169-1.085.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C1.063 1.413 2.1 1.023 3.174 1h.032Z" fill="#000"/><path d="M19.105 1c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.056-.42.388-.248.898-.58 1.627-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.06.419.403 0 .676-.166 1.07-.42.38-.246.882-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.745 0-1.206-.345-1.552-.596-.342-.249-.569-.404-.958-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.23-.335-1.61-.581-.39-.254-.66-.42-1.061-.42-.404.001-.689.169-1.085.422-.381.242-.885.579-1.598.579-.715 0-1.184-.325-1.55-.564-.359-.234-.652-.413-1.127-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703c.874-.696 1.911-1.086 2.986-1.109h.031Z" fill="#000"/><path d="M35.005 1c.776.03 1.268.35 1.651.6.382.25.618.4.998.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.382-.246.883-.58 1.614-.58.744 0 1.206.345 1.551.596.343.249.57.404.959.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.06-.42-.405.001-.689.169-1.086.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.548-.564-.36-.234-.653-.413-1.129-.435-.833.022-1.653.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703c.874-.696 1.911-1.086 2.985-1.109h.032Z" fill="#000"/><path d="M50.904 1c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.745 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.23-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.688.169-1.085.422-.38.242-.885.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C48.762 1.413 49.8 1.023 50.873 1h.031Z" fill="#000"/><path d="M66.804 1c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.381 0 .653-.164 1.056-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.611.581.39.253.66.419 1.06.419.403 0 .676-.166 1.07-.42.38-.246.882-.58 1.614-.58.743 0 1.205.345 1.55.596.343.249.57.404.959.404a.5.5 0 1 1 0 1c-.744 0-1.205-.345-1.55-.596-.343-.249-.57-.404-.96-.404-.401 0-.675.166-1.068.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.39-.254-.66-.42-1.061-.42-.404.001-.689.169-1.086.422-.38.242-.884.579-1.597.579-.715 0-1.184-.325-1.55-.564-.359-.234-.652-.413-1.127-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703c.874-.696 1.911-1.086 2.986-1.109h.031Z" fill="#000"/><path d="M82.704 1c.775.03 1.268.35 1.651.6.382.25.618.4.998.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.206.345 1.55.596.344.249.57.404.96.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.06-.42-.405.001-.69.169-1.086.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703c.875-.696 1.912-1.086 2.986-1.109h.032Z" fill="#000"/><path d="M98.603 1c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.068-.42.382-.246.883-.58 1.615-.58.744 0 1.205.345 1.551.596.342.249.569.404.958.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.55-.596-.343-.249-.57-.404-.959-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.689.169-1.085.422-.381.242-.885.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.653-.413-1.128-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.705-.079.5.5 0 0 1 .078-.703c.874-.696 1.912-1.086 2.986-1.109h.031Z" fill="#000"/><path d="M114.503 1c.776.03 1.268.35 1.652.6.381.25.617.4.997.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.611.581.389.253.659.419 1.061.419.401 0 .675-.166 1.068-.42.382-.246.883-.58 1.614-.58.744 0 1.206.345 1.551.596.343.249.569.404.959.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.551-.596-.342-.249-.569-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.614.58-.733 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.062-.42-.404.001-.688.169-1.085.422-.38.242-.884.579-1.598.579-.715 0-1.183-.325-1.548-.564-.36-.234-.653-.413-1.129-.435-.833.022-1.653.325-2.362.89a.504.504 0 0 1-.706-.079.499.499 0 0 1 .079-.703c.874-.696 1.911-1.086 2.986-1.109h.031Z" fill="#000"/><path d="M130.402 1c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.232.334 1.611.581.389.253.659.419 1.06.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.551.596.342.249.569.404.958.404a.5.5 0 1 1 0 1c-.743 0-1.205-.345-1.55-.596-.343-.249-.569-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.884.58-1.615.58-.732 0-1.231-.335-1.609-.581-.39-.254-.661-.42-1.062-.42-.404.001-.688.169-1.085.422-.381.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.359-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703c.875-.696 1.912-1.086 2.986-1.109h.031Z" fill="#000"/><path d="M146.302 1c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.056-.42.388-.248.897-.58 1.627-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.068-.42.382-.246.883-.58 1.615-.58.744 0 1.205.345 1.55.596.343.249.57.404.959.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.551-.596-.342-.249-.569-.404-.958-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.689.169-1.086.422-.38.242-.884.579-1.597.579-.715 0-1.184-.325-1.549-.564-.36-.234-.653-.413-1.128-.435-.834.022-1.654.325-2.363.89a.503.503 0 0 1-.705-.079.499.499 0 0 1 .078-.703c.874-.696 1.911-1.086 2.986-1.109h.031Z" fill="#000"/><path d="M3.206 1c.775.03 1.268.35 1.651.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.061-.42-.404.001-.688.169-1.085.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C1.063 1.413 2.1 1.023 3.174 1h.032Zm15.9 0c.775.03 1.268.35 1.65.6.382.25.619.4.999.4.382 0 .653-.164 1.056-.42.388-.248.898-.58 1.627-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.06.419.403 0 .676-.166 1.07-.42.38-.246.882-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.745 0-1.206-.345-1.552-.596-.342-.249-.569-.404-.958-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.23-.335-1.61-.581-.39-.254-.66-.42-1.061-.42-.404.001-.689.169-1.085.422-.381.242-.885.579-1.598.579-.715 0-1.184-.325-1.55-.564-.359-.234-.652-.413-1.127-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703c.874-.696 1.911-1.086 2.986-1.109h.031Zm15.899 0c.776.03 1.268.35 1.651.6.382.25.618.4.998.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.382-.246.883-.58 1.614-.58.744 0 1.206.345 1.551.596.343.249.57.404.959.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.06-.42-.405.001-.689.169-1.086.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.548-.564-.36-.234-.653-.413-1.129-.435-.833.022-1.653.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703c.874-.696 1.911-1.086 2.985-1.109h.032Zm15.9 0c.775.03 1.268.35 1.651.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.55.596.343.249.57.404.96.404a.5.5 0 1 1 0 1c-.745 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.23-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.688.169-1.085.422-.38.242-.885.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703C48.762 1.413 49.8 1.023 50.873 1h.031Zm15.899 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.381 0 .653-.164 1.056-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.611.581.39.253.66.419 1.06.419.403 0 .676-.166 1.07-.42.38-.246.882-.58 1.614-.58.743 0 1.205.345 1.55.596.343.249.57.404.959.404a.5.5 0 1 1 0 1c-.744 0-1.205-.345-1.55-.596-.343-.249-.57-.404-.96-.404-.401 0-.675.166-1.068.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.39-.254-.66-.42-1.061-.42-.404.001-.689.169-1.086.422-.38.242-.884.579-1.597.579-.715 0-1.184-.325-1.55-.564-.359-.234-.652-.413-1.127-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .079-.703c.874-.696 1.911-1.086 2.986-1.109h.031Zm15.9 0c.775.03 1.268.35 1.651.6.382.25.618.4.998.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.61.581.39.253.66.419 1.061.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.206.345 1.55.596.344.249.57.404.96.404a.5.5 0 1 1 0 1c-.744 0-1.206-.345-1.551-.596-.343-.249-.57-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.615.58s-1.23-.335-1.61-.581c-.389-.254-.66-.42-1.06-.42-.405.001-.69.169-1.086.422-.38.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703c.875-.696 1.912-1.086 2.986-1.109h.032Zm15.9 0c.775.03 1.268.35 1.651.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.068-.42.382-.246.883-.58 1.615-.58.744 0 1.205.345 1.551.596.342.249.569.404.958.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.55-.596-.343-.249-.57-.404-.959-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.689.169-1.085.422-.381.242-.885.579-1.598.579-.715 0-1.184-.325-1.549-.564-.36-.234-.653-.413-1.128-.435-.834.022-1.654.325-2.363.89a.504.504 0 0 1-.705-.079.5.5 0 0 1 .078-.703c.874-.696 1.912-1.086 2.986-1.109h.031Zm15.899 0c.776.03 1.268.35 1.652.6.381.25.617.4.997.4.382 0 .654-.164 1.057-.42.387-.248.897-.58 1.626-.58.733 0 1.232.334 1.611.581.389.253.659.419 1.061.419.401 0 .675-.166 1.068-.42.382-.246.883-.58 1.614-.58.744 0 1.206.345 1.551.596.343.249.569.404.959.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.551-.596-.342-.249-.569-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.883.58-1.614.58-.733 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.062-.42-.404.001-.688.169-1.085.422-.38.242-.884.579-1.598.579-.715 0-1.183-.325-1.548-.564-.36-.234-.653-.413-1.129-.435-.833.022-1.653.325-2.362.89a.504.504 0 0 1-.706-.079.499.499 0 0 1 .079-.703c.874-.696 1.911-1.086 2.986-1.109h.031Zm15.899 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.057-.42.387-.248.897-.58 1.626-.58.732 0 1.232.334 1.611.581.389.253.659.419 1.06.419.402 0 .676-.166 1.069-.42.381-.246.883-.58 1.614-.58.744 0 1.205.345 1.551.596.342.249.569.404.958.404a.5.5 0 1 1 0 1c-.743 0-1.205-.345-1.55-.596-.343-.249-.569-.404-.959-.404-.402 0-.675.166-1.068.42-.382.246-.884.58-1.615.58-.732 0-1.231-.335-1.609-.581-.39-.254-.661-.42-1.062-.42-.404.001-.688.169-1.085.422-.381.242-.884.579-1.598.579-.715 0-1.184-.325-1.549-.564-.359-.234-.652-.413-1.128-.435-.834.022-1.654.325-2.362.89a.504.504 0 0 1-.706-.079.5.5 0 0 1 .078-.703c.875-.696 1.912-1.086 2.986-1.109h.031Zm15.9 0c.776.03 1.269.35 1.652.6.381.25.618.4.998.4.382 0 .653-.164 1.056-.42.388-.248.897-.58 1.627-.58.732 0 1.231.334 1.61.581.39.253.66.419 1.061.419.402 0 .675-.166 1.068-.42.382-.246.883-.58 1.615-.58.744 0 1.205.345 1.55.596.343.249.57.404.959.404a.501.501 0 1 1 0 1c-.744 0-1.205-.345-1.551-.596-.342-.249-.569-.404-.958-.404-.402 0-.676.166-1.069.42-.381.246-.883.58-1.614.58-.732 0-1.231-.335-1.61-.581-.389-.254-.66-.42-1.061-.42-.404.001-.689.169-1.086.422-.38.242-.884.579-1.597.579-.715 0-1.184-.325-1.549-.564-.36-.234-.653-.413-1.128-.435-.834.022-1.654.325-2.363.89a.503.503 0 0 1-.705-.079.499.499 0 0 1 .078-.703c.874-.696 1.911-1.086 2.986-1.109h.031Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="#000"/></g></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-whiteScreen_16" xmlns="http://www.w3.org/2000/svg"><path d="M8 11.5h6.5a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1H8Zm0 0v3m0 0H5m3 0h3" stroke-linecap="round" stroke="#333"/><path d="M2.5 3.5h11v6h-11v-6Z" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-widescreenSlideSize_16" xmlns="http://www.w3.org/2000/svg"><path d="M2 1.5h12A1.5 1.5 0 0 1 15.5 3v10a1.5 1.5 0 0 1-1.5 1.5H2A1.5 1.5 0 0 1 .5 13V3A1.5 1.5 0 0 1 2 1.5Z" stroke="#333"/><path d="M2.5 3.5h11M2.5 12.5h11" stroke-linecap="round" stroke="#D1560D"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="pptx-icon-width_16" xmlns="http://www.w3.org/2000/svg"><mask id="pptx-lma" fill="#fff"><path d="M15 5a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h14Z"/></mask><path d="M0 6v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H1a1 1 0 0 0-1 1Z" stroke-width="2" stroke="#333" mask="url(#pptx-lma)"/><path d="M15.5 1v3M.5 1v3M15 2.5h-.875M1 2.5h.875m10.5 0h-1.75m-1.75 0h-1.75m-1.75 0h-1.75" stroke="#D1560D"/></symbol></svg>';
function Sd(e) {
  ga("common", Hl), ga("pptx", Md);
  let t = En(e);
  const a = xl(wd);
  return a.use(Zl({ appName: "pptx" })), a.use(t), Rl(t), { app: a };
}
class yd extends Vl {
  get Document() {
    return this.getAPIComponent("Document");
  }
  get Player() {
    return this.getAPIComponent("Player");
  }
  get UndoRedo() {
    return this.getAPIComponent("UndoRedo");
  }
  get Selection() {
    return this.getAPIComponent("Selection");
  }
  get Paragraph() {
    return this.getAPIComponent("Paragraph");
  }
  get TextBox() {
    return this.getAPIComponent("TextBox");
  }
  get Viewer() {
    return this.getAPIComponent("Viewer");
  }
  get View() {
    return this.getAPIComponent("View");
  }
  get Master() {
    return this.getAPIComponent("Master");
  }
  get Shape() {
    return this.getAPIComponent("Shape");
  }
  get Comment() {
    return this.getAPIComponent("Comment");
  }
  get Constant() {
    return this.getAPIComponent("Constant");
  }
  get Finder() {
    return this.getAPIComponent("Finder");
  }
  get Table() {
    return this.getAPIComponent("Table");
  }
}
class kd extends yd {
}
class xd extends kd {
  constructor() {
    super();
    Ae(this, "uploadImageHandler");
  }
  openFile() {
    return this.Document.callFun("openFile");
  }
  setUploadImageHandler(a) {
    this.uploadImageHandler = a;
  }
  uploadLocalImage(a) {
    var n;
    return (n = this.uploadImageHandler) == null ? void 0 : n.call(this, a);
  }
  // 新增幻灯片
  newSlide(a) {
    this.Document.callFun("addSlide", a);
  }
  // 删除幻灯片
  deleteSlide(a) {
    this.Document.callFun("deleteSlides");
  }
  // 新建版式
  insertLayout(a) {
    this.Document.callFun("insertLayout", a);
  }
  // 获取版式列表
  getLayoutList(a) {
    return this.Document.callFun("getSlideLayouts", a);
  }
  // 获取项目符号列表
  getBulletList() {
    return this.Document.callFun("getBulletList");
  }
  // 获取编号列表
  getNumberingList() {
    return this.Document.callFun("getNumberingList");
  }
  // 获取形状类型列表（插入形状时使用）
  getShapeTypeList() {
    return this.Document.callFun("getShapeTypeList");
  }
  // 获取备注母版中占位符（页眉、页脚、日期、幻灯片图片、正文、页码）
  getNotesSlidePlaceholder() {
    return this.Master.callFun("getNotesSlidePlaceholder");
  }
  // 获取讲义母版中占位符（页眉、页脚、日期、幻灯片图片、正文、页码）
  getHandoutMasterSlidePlaceholder() {
    return this.Master.callFun("getHandoutMasterSlidePlaceholder");
  }
  // 获取视图界面的设置（网格线、标尺、任务窗口、参考线）
  getViewSetting() {
    return this.View.callFun("getViewSetting");
  }
  // 设置视图界面的设置（网格线、标尺、任务窗口、参考线）
  setViewSetting(a) {
    return this.View.callFun("setViewSetting", a);
  }
  // 导出文档（文档、PDF）
  async doExport(a) {
    switch (a) {
      case "exportDocument":
        await this.Document.callFun("exportDocument");
        break;
      case "exportPDF":
        console.error("missing api");
        break;
    }
  }
  // 导出PDF文档
  doExportPDF() {
    return this.Document.callFun("exportPdf");
  }
  // 播放幻灯片
  doPlay(a) {
    a == "playFromStart" ? this.Player.callFun("play", 1) : a == "playFromCurrent" && this.Player.callFun("play", 2);
  }
  // 设置缩放比例
  setZoom(a) {
    this.Document.callFun("setZoom", a);
  }
  // 获取当前缩放比例
  getZoom() {
    return Math.round(this.Document.callFun("getZoom") || 100);
  }
  // 自动缩放
  autoZoom() {
    this.Document.callFun("autoZoom");
  }
  // 跳转到指定幻灯片
  goToPage(a) {
    return this.Document.callFun("goToSlide", a || 1);
  }
  // 撤销操作
  undo() {
    return this.UndoRedo.callFun("undo");
  }
  // 重做操作
  redo() {
    return this.UndoRedo.callFun("redo");
  }
  // 检查是否可以撤销操作
  canUndo() {
    return this.UndoRedo.callFun("canUndo");
  }
  // 检查是否可以重做操作
  canRedo() {
    return this.UndoRedo.callFun("canRedo");
  }
  // 设置下划线 布尔值
  setUnderline(a = !0) {
    return this.Paragraph.callFun("setUnderline", a);
  }
  // 设置删除线 布尔值
  setStrikeThrough(a = !0) {
    return this.Paragraph.callFun("setStrikeThrough", a);
  }
  // 设置加粗 布尔值
  setBold(a = !0) {
    return this.Paragraph.callFun("setBold", a);
  }
  // 设置阴影 布尔值
  setShadow(a = !0) {
    return this.Paragraph.callFun("setShadow", a);
  }
  // 设置斜体 布尔值
  setItalic(a = !0) {
    return this.Paragraph.callFun("setItalic", a);
  }
  // 设置字体大小
  // @param val 字体大小（单位：磅）
  setFontSize(a) {
    return this.Paragraph.callFun("setFontSize", a);
  }
  // 退出文本编辑
  exitTextEdit() {
    return this.Selection.callFun("exitTextEdit");
  }
  // 设置水平对齐
  // @param val 对齐方式（left、center、right）
  setAlignHorizontalUI(a) {
    this.Paragraph.callFun("setAlignment", a);
  }
  // 设置垂直对齐
  // @param val 对齐方式（top、middle、bottom）
  setAlignVerticalUI(a) {
    this.TextBox.callFun("setVerticalAlignment", a);
  }
  setSuperscript(a) {
    return this.Paragraph.callFun("setSuperscriptAndSubscript", a);
  }
  setSubscript(a) {
    return this.Paragraph.callFun("setSuperscriptAndSubscript", a);
  }
  // 设置字体颜色
  // @param val 颜色值（RGB格式）
  setFontColor(a) {
    return this.Paragraph.callFun("setFontColor", this.resolveColor(a));
  }
  // 设置行高颜色
  // @param val 颜色值（RGB格式）
  setHighlightColor(a) {
    return this.Paragraph.callFun("setHighlightColor", this.resolveColor(a));
  }
  // 设置字体名称
  // @param val 字体名称
  setFontName(a) {
    return this.Paragraph.callFun("setFontName", a);
  }
  // 执行幻灯片操作（新增、删除）
  doSlideOperations(a) {
    const { action: n } = a;
    switch (n) {
      case "newSlide":
        this.Document.callFun("addSlide");
        break;
      case "deleteSlide":
        this.Document.callFun("deleteSlides");
        break;
    }
  }
  // 获取当前鼠标操作的目标类型，这里暂时用于幻灯片列表中右键菜单的判断
  getCursorTargetType() {
    var a;
    return (a = this.Viewer) == null ? void 0 : a.callFun("getActiveZoom");
  }
  // 设置视图模式
  setChangeView(a) {
    this.View.callFun("setChangeView", a);
  }
  // 重置幻灯片
  resetSlide() {
    this.Document.callFun("setResetSlide");
  }
  // 设置节，这里的param是操作节的方式，包括新增、删除、折叠、展开等等
  setSection(a = "") {
    this.Document.callFun("setSection", a);
  }
  // 设置执行格式刷
  setFormatPaint(a = !1, n = !1) {
    this.Selection.callFun("setFormatPaint", a, n);
  }
  // 设置剪切
  setCut() {
    this.Selection.callFun("setCut");
  }
  // 设置复制
  setCopy(a) {
    this.Selection.callFun("setCopy", a);
  }
  // 设置粘贴
  setPaste(a) {
    this.Selection.callFun("setPaste", a);
  }
  // 清除所有格式
  clearAllFormatting() {
    this.Selection.callFun("clearAllFormatting");
  }
  // 设置项目符号
  // @param value 项目符号的配置对象
  setBullet(a) {
    this.Paragraph.callFun("setBullet", a);
  }
  // 设置编号
  // @param value 编号的配置对象
  setNumbering(a) {
    this.Paragraph.callFun("setNumbering", a);
  }
  // 设置文本对齐
  // @param val 对齐方式（left、center、right）
  setAlignTextUI(a) {
    this.TextBox.callFun("setVerticalAlignment", a);
  }
  // 设置行高
  // @param val 行高（单位：磅）
  setLineSpacingUI(a) {
    this.Paragraph.callFun("setLineSpacing", a);
  }
  // 设置文本方向
  // @param val 文本方向（横排、竖排、所有文字旋转90度、所有文字旋转270度）
  setTextDirectionUI(a) {
    this.TextBox.callFun("setTextDirection", a);
  }
  // 设置列表级别
  // @param val 列表级别（1-9）
  setListLevelUI(a) {
    this.Paragraph.callFun("setListLevel", a);
  }
  // 插入表格
  // @param param 表格的配置对象 {rows: 3, cols: 2}
  insertTable(a) {
    this.Document.callFun("insertTable", a);
  }
  // 插入图片
  // @param param 图片的配置对象 {url: 'https://example.com/image.jpg'}
  insertPicture() {
    this.Document.callFun("insertImage");
  }
  // 插入形状
  insertShape(a, n) {
    const o = this.Status, r = o.Constant;
    o.callFun("StartAction", r.InsertShape, a, n);
  }
  // 插入文本框 text  vertText
  insertTextBox(a) {
    const n = this.Status, o = n.Constant;
    n.callFun("StartAction", o.InsertShape, { presetType: a });
  }
  // 插入公式 未实现
  insertFormula(a) {
    this.Document.callFun("insertFormula", a);
  }
  // 插入符号 数值字符串
  insertSymbol(a) {
    this.Selection.callFun("insertSymbol", a);
  }
  // 插入视频 未实现
  insertVideo() {
    this.Document.callFun("insertVideo");
  }
  // 插入音频 未实现
  insertAudio() {
    this.Document.callFun("insertAudio");
  }
  // 插入页眉页脚 未实现
  insertHeaderFooter(a) {
    this.Document.callFun("insertHeaderFooter", a);
  }
  // 插入备注 未实现
  insertComment(a) {
    this.Document.callFun("insertComment", a);
  }
  // 插入链接 
  insertLink(a) {
    this.Selection.callFun("insertLink", a);
  }
  // 插入附件 未实现
  insertAccessory(a) {
    this.Document.callFun("insertAccessory", a);
  }
  // 幻灯片母版视图中 ，插入母版
  slideMasterInsert() {
    this.Master.callFun("slideMasterInsert");
  }
  // 幻灯片母版视图中 ，插入版式
  slideMasterInsertLayout() {
    this.Master.callFun("slideMasterInsertLayout");
  }
  // 幻灯片母版视图中 ，插入占位符 param 占位符类型 字符串
  slideMasterInsertPlaceHolder(a) {
    this.Master.callFun("slideMasterInsertPlaceHolder", a);
  }
  // 幻灯片母版视图中 ，保留母版
  slideMasterPreserve(a) {
    this.Master.callFun("slideMasterPreserve", a.isPreserve, a.isDelete);
  }
  // 幻灯片母版视图中 ，删除母版
  slideMasterDelete() {
    this.Master.callFun("slideMasterDelete");
  }
  // 幻灯片母版视图中 ，重命名母版 param 新名称
  slideMasterRename(a) {
    this.Master.callFun("slideMasterRename", a);
  }
  getCurrentLayoutAndMasterName() {
    return this.Master.callFun("getCurrentLayoutAndMasterName");
  }
  // 幻灯片母版视图中 ，设置母版版式 主要是占位符（标题、内容、日期、页码等等） 数值型
  slideMasterLayout(a) {
    this.Master.callFun("slideMasterLayout", a);
  }
  // 备注母版菜单 param 页面方向
  notesPageDirection(a) {
    this.Master.callFun("setNotesPageDirection", a);
  }
  // 备注母版菜单 param 幻灯片尺寸
  notesSlideSize(a, n) {
    this.Master.callFun("setNotesSlideSize", a, n);
  }
  // 备注母版菜单 param 占位符类型 数值型
  notesSlidePlaceholder(a) {
    this.Master.callFun("setNotesSlidePlaceholder", a);
  }
  // 讲义母版菜单 设置页面方向
  handoutMasterPageDirection(a) {
    this.Master.callFun("setHandoutMasterPageDirection", a);
  }
  // 讲义母版菜单 设置幻灯片尺寸
  handoutMasterSlideSize(a) {
    this.Master.callFun("setHandoutMasterSlideSize", a);
  }
  // 讲义母版菜单 设置每页幻灯片数量
  handoutSlidePerPage(a) {
    this.Master.callFun("setHandoutSlidePerPage", a);
  }
  // 讲义母版菜单 设置占位符类型 数值型
  handoutMasterSlidePlaceholder(a) {
    this.Master.callFun("setHandoutMasterSlidePlaceholder", a);
  }
  // 形状菜单
  editShape(a) {
    this.Selection.callFun("editShape", a);
  }
  editVertex() {
    this.Selection.callFun("editVertex");
  }
  // 合并形状 未实现
  mergeShape(a) {
    this.Selection.callFun("setMergeShape", a);
  }
  // 设置形状填充
  setShapeFill(a) {
    this.Selection.callFun("setShapeFill", this.resolveColor(a));
  }
  setShapeStroke(a) {
    this.Selection.callFun("setShapeStroke", this.resolveColor(a));
  }
  // 组合形状 
  groupShape(a) {
    this.Selection.callFun("setGroupShape", a);
  }
  // 旋转形状
  rotateShape(a) {
    this.Selection.callFun("setShapeRotate", a.value);
  }
  // 对齐形状
  alignShape(a) {
    this.Selection.callFun("setShapeAlign", a);
  }
  // 上移形状
  bringToFront(a) {
    this.Selection.callFun("changeShapeLayer", a.value);
  }
  // 下移形状
  sendToBack(a) {
    this.Selection.callFun("changeShapeLayer", a.value);
  }
  // 设置字体设置
  setFontSetting(a) {
    const n = { ...a };
    Object.prototype.hasOwnProperty.call(n, "fontColor") && (n.fontColor = this.resolveColor(n.fontColor)), Object.prototype.hasOwnProperty.call(n, "underlineColor") && (n.underlineColor = this.resolveColor(n.underlineColor)), this.Paragraph.callFun("setFontSetting", n);
  }
  setParagraphSetting(a) {
    let n = { ...a };
    n.indentBeforeText && (n.indentBeforeText = n.indentBeforeText * 10), n.by && (n.by = n.by * 10), n.spaceBefore && (n.spaceBefore = this.getUnitValue(n.spaceBefore, "pt", "mm")), n.spaceAfter && (n.spaceAfter = this.getUnitValue(n.spaceAfter, "pt", "mm")), n.lineSpace === "fixed" && n.at && (n.at = this.getUnitValue(n.at, "pt", "mm")), this.Paragraph.callFun("setParagraphSetting", n);
  }
  setShapeWidth(a) {
    let n = a * 10;
    this.Shape.callFun("setShapeWidth", n);
  }
  setShapeHeight(a) {
    let n = a * 10;
    this.Shape.callFun("setShapeHeight", n);
  }
  slideGetPlaceholder() {
    return this.Master.callFun("slideGetPlaceholder");
  }
  getUnitValue(a, n, o) {
    return this.Document.callFun("getUnitValue", a, n, o);
  }
  setNotesLayout(a) {
    this.View.callFun("setNotesLayout", a);
  }
  getNotesLayout() {
    return this.View.callFun("getNotesLayout");
  }
  getNotesPageDirection() {
    return this.View.callFun("getNotesPageDirection");
  }
  getNotesSlideSize() {
    return this.View.callFun("getNotesSlideSize");
  }
  getPixelRatio() {
    return this.Document.callFun("getPixelRatio");
  }
  // 右侧菜单
  setShapeSizeProperty(a) {
    this.Shape.callFun("setShapeSizeProperty", a);
  }
  setShapePositionProperty(a) {
    this.Shape.callFun("setShapePositionProperty", a);
  }
  setTextBoxProperty(a) {
    this.TextBox.callFun("setTextBoxProperty", a);
  }
  resetPictureSize() {
    this.Shape.callFun("resetPictureSize");
  }
  getDateTimeList(a) {
    return this.Document.callFun("getDateTimeList", a);
  }
  getNotesHandoutDateTimeList(a) {
    return this.Document.callFun("getDateTimeList", a);
  }
  getSlideLayoutData() {
    let a = this.Document.callFun("getCurrentLayoutData");
    return {
      width: this.getUnitValue(a.width, "mm", "px"),
      height: this.getUnitValue(a.height, "mm", "px"),
      list: a.list.map((n) => ({
        x: this.getUnitValue(n.x, "mm", "px"),
        y: this.getUnitValue(n.y, "mm", "px"),
        width: this.getUnitValue(n.width, "mm", "px"),
        height: this.getUnitValue(n.height, "mm", "px"),
        type: n.type
      }))
    };
  }
  getNotesHandoutData() {
    let a = this.Document.callFun("getNotesHandoutData");
    return {
      width: this.getUnitValue(a.width, "mm", "px"),
      height: this.getUnitValue(a.height, "mm", "px"),
      list: a.list.map((n) => ({
        x: this.getUnitValue(n.x, "mm", "px"),
        y: this.getUnitValue(n.y, "mm", "px"),
        width: this.getUnitValue(n.width, "mm", "px"),
        height: this.getUnitValue(n.height, "mm", "px"),
        type: n.type
      }))
    };
  }
  setHeaderFooter(a) {
    this.Document.callFun("setHeaderFooter", a.value, a.all);
  }
  getHeaderFooter() {
    return this.Document.callFun("getHeaderFooter");
  }
  // 批注
  commentUpdate(a) {
    a.type === he.COMMENT_CREATE ? this.Comment.callFun("commentCreate", a.message) : a.type === he.COMMENT_DELETE ? this.Comment.callFun("commentDelete", a.commentId, a.replyCommentId) : a.type === he.COMMENT_UPDATE ? this.Comment.callFun("commentUpdate", a.commentId, a.replyCommentId, a.message) : a.type === he.COMMENT_ADD_REPLY ? this.Comment.callFun("commentAddReply", a.commentId, a.message) : a.type === he.COMMENT_ACTIVE_CHANGE ? this.Comment.callFun("commentActiveChange", a.commentId, a.hover) : a.type === he.COMMENT_RESOLVE ? this.Comment.callFun("commentResolve", a.commentId, a.resolve) : a.type === he.COMMENT_LIKE && this.Comment.callFun("commentLike", a.commentId, a.replyCommentId, a.liked);
  }
  setNotesSlideSizeSetting(a, n) {
    this.View.callFun("setNotesSlideSizeSetting", a, n);
  }
  getNotesSlideSizeSetting() {
    return this.View.callFun("getNotesSlideSizeSetting");
  }
  getPaperSizeOption() {
    return this.Constant.callFun("getSlideAndPaperSizeOption");
  }
  selectAll() {
    this.Document.callFun("selectAll");
  }
  searchWord(a) {
    this.Finder.callFun("search", a);
  }
  searchNext(a = !1) {
    this.Finder.callFun("selectNext", a);
  }
  searchPrevious() {
    this.Finder.callFun("selectPrevious");
  }
  focusEditor() {
    this.Document.callFun("focusEditor");
  }
  getSearchSelectedWord() {
    return this.Finder.callFun("getSelectText");
  }
  searchStatusInfo() {
    return this.Finder.callFun("getSearchStatus");
  }
  getDeleteCommentDisabled() {
    return this.Comment.callFun("getDeleteCommentDisabled");
  }
  deleteComment(a) {
    this.Comment.callFun("deleteComment", a);
  }
  nextComment() {
    this.Comment.callFun("nextComment");
  }
  previousComment() {
    this.Comment.callFun("previousComment");
  }
  showHideComment(a) {
    this.Comment.callFun("showHideComment", a);
  }
  showHideCommentFlag(a) {
    this.Comment.callFun("showHideCommentFlag", a);
  }
  getShowHideComment() {
    return this.Comment.callFun("getShowHideComment");
  }
  getShowHideCommentFlag() {
    return this.Comment.callFun("getShowHideCommentFlag");
  }
  doShowHideSlide(a) {
    this.Player.callFun("showHideSlide", a);
  }
  deleteTable(a) {
    this.Table.callFun("deleteTable", a.value);
  }
  getTableDeleteType() {
    return this.Table.callFun("getTableDeleteType");
  }
  insertRow(a) {
    this.Table.callFun("insertRow", a);
  }
  insertColumn(a) {
    this.Table.callFun("insertColumn", a);
  }
  setIncreaseLineSpacing() {
    this.Paragraph.callFun("setIncreaseLineSpacing");
  }
  setReduceLineSpacing() {
    this.Paragraph.callFun("setReduceLineSpacing");
  }
  getCellMargin() {
    return this.Table.callFun("getCellMargin");
  }
  setCellMargin(a) {
    this.Table.callFun("setCellMargin", a);
  }
  mergeCells() {
    this.Table.callFun("mergeCells");
  }
  splitCells() {
    this.Table.callFun("splitCells");
  }
  equalRowHeight() {
    this.Table.callFun("equalRowHeight");
  }
  equalColumnWidth() {
    this.Table.callFun("equalColumnWidth");
  }
  setColWidth(a) {
    this.Table.callFun("setColWidth", a);
  }
  setRowHeight(a) {
    this.Table.callFun("setRowHeight", a);
  }
  setTableSelect(a) {
    this.Table.callFun("setTableSelect", a);
  }
  setTableFill(a) {
    this.Table.callFun("setTableFill", a);
  }
  setTableFillColor(a) {
    this.Table.callFun("setTableFillColor", a);
  }
  setTableBorderStroke(a) {
    this.Table.callFun("setTableBorderStroke", a);
  }
  setTableStrokeColor(a) {
    this.Table.callFun("setTableStrokeColor", a);
  }
  setTableBorderSize(a) {
    this.Table.callFun("setTableBorderSize", a);
  }
  setTableBorderType(a) {
    this.Table.callFun("setTableBorderType", a);
  }
  clearTableStyle() {
    this.Table.callFun("clearTableStyle");
  }
  deleteShape() {
    this.Selection.callFun("deleteShape");
  }
  shapeEditText() {
    this.Selection.callFun("shapeEditText");
  }
  playSlideShow(a) {
    this.Player.callFun("playSlideShow", a);
  }
  setScreen(a) {
    this.Player.callFun("setScreen", a);
  }
  endSlideShow() {
    this.Player.callFun("exitFullScreen");
  }
  setDecreaseFontSize() {
    this.Paragraph.callFun("decreaseFontSize");
  }
  setIncreaseFontSize() {
    this.Paragraph.callFun("increaseFontSize");
  }
}
const Zd = {
  namespaced: !0,
  state: () => ({
    activeTab: ot.Start,
    selectedElement: u.Nil,
    prevTabs: ot.Start,
    hideMenu: [],
    tempTabs: {}
  }),
  getters: {
    activeTab(e) {
      return e.activeTab;
    },
    tempTabs(e) {
      return e.tempTabs;
    },
    selectedElement(e) {
      return e.selectedElement;
    },
    prevTabs(e) {
      return e.prevTabs;
    },
    hideMenu(e) {
      return e.hideMenu;
    }
  },
  mutations: {
    setActiveTab(e, t) {
      e.activeTab = t, wa(t) && (e.prevTabs = t);
    },
    setTempTabs(e, t) {
      e.tempTabs = t;
    },
    setPrevTabs(e, t) {
      e.prevTabs = t;
    },
    setHideMenu(e, t) {
      !e.hideMenu.includes(t.tabs) && t.hide ? e.hideMenu.push(t.tabs) : e.hideMenu.includes(t.tabs) && !t.hide && (e.hideMenu = e.hideMenu.filter((a) => a !== t.tabs));
    }
  },
  actions: {
    setSelectedElement({ commit: e, state: t }, a) {
      t.selectedElement = a.value;
      let n = null;
      switch (!0) {
        case a.value === u.Text:
          t.tempTabs[Re.Shape] || (e("setPrevTabs", t.activeTab), e("setTempTabs", { ...t.tempTabs, [Re.Shape]: Rt[Re.Shape] }));
          break;
        case (a.value & u.Table) === u.Table:
          break;
        case a.value === u.Nil:
          n = null;
          let o = t.tempTabs[Re.SlideMaster] || t.tempTabs[Re.HandoutMaster] || t.tempTabs[Re.NotesMaster] || null;
          o ? (n = o.name, e("setTempTabs", { [o.name]: o })) : (e("setTempTabs", {}), wa(t.prevTabs) ? n = t.prevTabs : n = ot.Start);
          break;
        case (a.value & u.Notes) === u.Notes:
          break;
        default:
          t.tempTabs[Re.Shape] || (e("setPrevTabs", t.activeTab), n = Re.Shape, e("setTempTabs", { ...t.tempTabs, [Re.Shape]: Rt[Re.Shape] }));
          break;
      }
      n && Promise.resolve().then(() => {
        e("setActiveTab", n);
      });
    }
  }
};
function e1() {
  return Cl({
    modules: {
      file: Jl,
      menu: Zd,
      command: cn,
      panel: Kl
    }
  });
}
e1();
function Hd(e) {
  return typeof e == "object" && e !== null && typeof e.addEventListener == "function" && typeof e.removeEventListener == "function" && typeof e.dispatchEvent == "function";
}
function Vd(e) {
  var a;
  const t = (a = e.widgetMountContext) == null ? void 0 : a.eventTarget;
  return e.eventTarget ?? (Hd(t) ? t : void 0);
}
function Cd(e) {
  var t;
  return (t = e.widgetMountContext) == null ? void 0 : t.uiOptions;
}
function Dd(e) {
  const t = e1();
  t.commit("panel/initPanel", Dl(Cd(e)));
  const a = Vd(e), { app: n } = Sd(e.lang);
  _o(n), n.use(t);
  const o = new xd(), r = new Bl(o);
  n.provide(Al, r);
  const i = new un({
    store: t,
    api: o,
    eventTarget: a
  });
  return n.provide(se, i), n.provide(_a, {
    toolBarElm: qe(null),
    navigateBarElm: qe(null),
    editorElm: qe(null),
    rightPanelElm: qe(null),
    bottomBarElm: qe(null)
  }), (e.widgetMountContext || a) && n.provide(st, {
    ...e.widgetMountContext ?? {},
    ...a ? { eventTarget: a } : {}
  }), {
    app: n,
    api: o,
    commandService: i,
    store: t
  };
}
function Ad(e) {
  return e ?? window.lang ?? window.navigator.language;
}
function Bd(e) {
  return new Promise((t, a) => {
    var r;
    const n = (r = e.state) == null ? void 0 : r.file;
    if (n != null && n.isReady) {
      t();
      return;
    }
    if (n != null && n.hasError) {
      a(new Error(n.message ?? "document load failed"));
      return;
    }
    const o = e.watch(
      (i) => {
        var m, p, h;
        return {
          isReady: !!((m = i.file) != null && m.isReady),
          hasError: !!((p = i.file) != null && p.hasError),
          message: ((h = i.file) == null ? void 0 : h.message) ?? null
        };
      },
      (i) => {
        if (i.isReady) {
          o(), t();
          return;
        }
        i.hasError && (o(), a(new Error(i.message ?? "document load failed")));
      }
    );
  });
}
function Jt(e, t, a) {
  const n = {
    docId: (a == null ? void 0 : a.docId) ?? "",
    file: a == null ? void 0 : a.file,
    fileUrl: a == null ? void 0 : a.fileUrl,
    fileName: a == null ? void 0 : a.fileName,
    user: a == null ? void 0 : a.user,
    uiOptions: a == null ? void 0 : a.uiOptions,
    widgetMode: a == null ? void 0 : a.widgetMode,
    coreExt: a == null ? void 0 : a.coreExt,
    mainDom: qe(null),
    eventTarget: (a == null ? void 0 : a.eventTarget) ?? window,
    requestClose: a == null ? void 0 : a.requestClose,
    requestCreateFile: a == null ? void 0 : a.requestCreateFile,
    requestOpenFile: a == null ? void 0 : a.requestOpenFile
  }, { app: o, api: r, commandService: i, store: m } = Dd({
    lang: Ad(t),
    eventTarget: a == null ? void 0 : a.eventTarget,
    widgetMountContext: n
  }), p = Bd(m);
  o.mount(e);
  async function h() {
    var b, d;
    try {
      await ((d = (b = r.docApp) == null ? void 0 : b.destroy) == null ? void 0 : d.call(b));
    } finally {
      try {
        i.destroy();
      } finally {
        o.unmount();
      }
    }
  }
  return {
    app: o,
    api: r,
    commandService: i,
    store: m,
    ready: p,
    destroy: h,
    close: h,
    unmount: h
  };
}
const Nd = Jt, Ud = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Jt,
  mount: Nd,
  mountPptxApp: Jt
}, Symbol.toStringTag, { value: "Module" }));
export {
  se as C,
  Ol as H,
  Tt as L,
  bo as M,
  zl as N,
  ot as P,
  rt as R,
  Ue as S,
  Rt as T,
  Le as U,
  jl as V,
  wo as _,
  l as a,
  te as b,
  zd as c,
  nt as d,
  lt as e,
  xn as f,
  Fd as g,
  Ul as h,
  Gl as i,
  Je as j,
  bt as k,
  Fn as l,
  Wt as m,
  Oa as n,
  Ed as o,
  ia as p,
  Ro as q,
  Od as r,
  Ql as s,
  jd as t,
  Wl as u,
  T as v,
  Vt as w,
  Ud as x
};
