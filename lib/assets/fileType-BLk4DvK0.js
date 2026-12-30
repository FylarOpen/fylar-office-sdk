function d(t) {
  return t.trim().toLowerCase();
}
function c(t) {
  const e = t.trim().toLowerCase(), n = e.lastIndexOf(".");
  return n < 0 || n === e.length - 1 ? "" : e.slice(n + 1);
}
function x(t, e) {
  const n = e.split(",").map(d).filter(Boolean);
  if (n.length === 0)
    return !0;
  const p = c(t.name), s = t.type.toLowerCase();
  return n.some((o) => o.startsWith(".") ? o.slice(1) === p : o.endsWith("/*") ? s.startsWith(o.slice(0, -1)) : o === s);
}
class r {
  constructor(e, n, p, s, o) {
    this.docType = e, this.mainType = n, this.extendType = p, this.convertedType = s, this.mimeType = o;
  }
  getAllSupport() {
    return [this.mainType, ...this.extendType, ...this.convertedType];
  }
  getMainType() {
    return this.mainType;
  }
  isSupport(e) {
    return this.getAllSupport().includes(e);
  }
  getMineType() {
    return this.mimeType;
  }
  getAccept() {
    return this.getAllSupport().map((e) => `.${e}`).join(",");
  }
  getComponentId() {
    return u[this.docType];
  }
}
const a = new r(
  1,
  "docx",
  ["docm", "dotm", "dotx", "docxf", "oform"],
  ["doc", "wps", "wpt", "rtf", "md"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
), l = new r(
  2,
  "xlsx",
  ["xltm", "xltx", "xlsm", "ett"],
  ["xls", "et", "csv"],
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
), m = new r(
  3,
  "pptx",
  ["pptm", "ppsm", "ppsx", "potm", "potx"],
  ["ppt", "dps"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation"
), u = ["", "word", "excel", "ppt", "pdf", "ofd", "txt"];
function f(t) {
  switch (t) {
    case "word":
      return a;
    case "excel":
      return l;
    case "ppt":
      return m;
  }
  return null;
}
const i = [a, l, m], T = i.flatMap((t) => t.getAllSupport()), h = i.map((t) => t.getAccept()).join(",");
function y(t) {
  const e = c(t);
  return i.find((n) => n.isSupport(e));
}
export {
  h as A,
  l as E,
  m as P,
  T as S,
  a as W,
  y as a,
  c as b,
  u as c,
  f as g,
  x as i
};
