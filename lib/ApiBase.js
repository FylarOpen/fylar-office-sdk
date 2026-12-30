var m = Object.defineProperty;
var A = (e, t, n) => t in e ? m(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var g = (e, t, n) => A(e, typeof t != "symbol" ? t + "" : t, n);
const a = {
  NOFILL: 0,
  THEME: 1,
  STANDARD: 2,
  OTHER: 3,
  AUTO: 4
}, d = {
  hex: "#000000",
  type: a.AUTO,
  args: [],
  name: "automatic"
};
function T(e) {
  if (!e || typeof e == "string")
    return e;
  const t = e;
  return {
    ...t,
    args: [...t.args]
  };
}
function u(e) {
  const t = e.trim(), n = /^#([0-9a-fA-F]{3})$/.exec(t);
  if (n)
    return `#${n[1].split("").map((r) => r + r).join("")}`.toUpperCase();
  if (/^#[0-9a-fA-F]{6}$/.test(t))
    return t.toUpperCase();
  const o = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*[\d.]+)?\s*\)$/i.exec(t);
  return o ? `#${o.slice(1, 4).map((r) => Number(r).toString(16).padStart(2, "0")).join("")}`.toUpperCase() : t;
}
function b(e) {
  return !e || e === "noFill" ? "" : u(typeof e == "string" ? e : e.hex);
}
function x(e) {
  return typeof e == "object" && e !== null && e.type === a.AUTO;
}
function C(e) {
  if (e == null || e === "")
    return null;
  if (e === "noFill")
    return {
      colorType: a.NOFILL,
      args: []
    };
  if (typeof e == "string")
    return {
      colorType: a.OTHER,
      args: [u(e)]
    };
  if (typeof e == "object") {
    const t = e;
    if (typeof t.type == "number" && Object.values(a).includes(t.type) && Array.isArray(t.args))
      return {
        colorType: t.type,
        args: t.type === a.OTHER && typeof t.args[0] == "string" ? [u(t.args[0])] : t.args
      };
    if (typeof t.hex == "string")
      return {
        colorType: a.OTHER,
        args: [u(t.hex)]
      };
  }
  return null;
}
function O(e) {
  function t(r) {
    return r ? "#" + (r.length === 8 ? r.slice(2) : r).toUpperCase() : "#000000";
  }
  const n = (e.standard || []).map((r, i) => {
    const s = Object.values(r)[0], p = Object.keys(r)[0];
    return {
      hex: t(s),
      type: a.STANDARD,
      args: [i],
      name: p
    };
  }), o = (e.theme || []).map((r, i) => {
    const s = typeof r.theme == "number" ? r.theme : i, p = {
      hex: t(r.argb),
      type: a.THEME,
      args: [s, 0],
      name: r.name,
      theme: s,
      tint: 0,
      shade: 0
    }, f = (r.tintColor || []).map((l, h) => ({
      hex: t(l.argb),
      type: a.THEME,
      args: [s, h + 1],
      name: r.name,
      theme: s,
      tint: l.tint,
      shade: l.shade
    }));
    return {
      main: p,
      variants: f
    };
  });
  return {
    standardColors: n,
    themeColors: o
  };
}
function I(e) {
  let t = e.replace("#", "").trim();
  t.length === 3 && (t = t.split("").map((s) => s + s).join(""));
  let n = 1;
  if (t.length === 4) {
    const s = t.split("").map((p) => p + p);
    t = s.slice(0, 3).join(""), n = parseInt(s[3], 16) / 255;
  }
  if (t.length === 8 && (n = parseInt(t.substring(6, 8), 16) / 255, t = t.substring(0, 6)), t.length !== 6)
    throw new Error("Invalid hex color");
  const o = parseInt(t.substring(0, 2), 16), r = parseInt(t.substring(2, 4), 16), i = parseInt(t.substring(4, 6), 16);
  return `rgba(${o}, ${r}, ${i}, ${+n.toFixed(3)})`;
}
let c = null;
function P() {
  return c;
}
class E {
  constructor() {
    g(this, "api");
    g(this, "prodName");
    this.prodName = "/".split("/").filter((t) => t).pop();
  }
  getApp() {
    return this.api;
  }
  get docApp() {
    return this.getApp();
  }
  initApi(t) {
    this.api = t, c = t;
  }
  getAPIComponent(t) {
    const n = this.getApp(), o = t;
    this.prodName;
    const r = n[t];
    let i;
    return r ? i = r : `${this.prodName}${o}`, i;
  }
  get ColorPalette() {
    return this.getAPIComponent("ColorPalette");
  }
  get Status() {
    return this.getAPIComponent("Status");
  }
  get FormatPainter() {
    return this.getAPIComponent("FormatPainter");
  }
  resolveColor(t) {
    const n = C(t);
    return !n || !this.ColorPalette ? t : n;
  }
}
export {
  E as A,
  a as C,
  C as a,
  P as b,
  T as c,
  d,
  b as g,
  I as h,
  x as i,
  u as n,
  O as p
};
