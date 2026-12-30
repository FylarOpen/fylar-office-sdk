import { T as Qo, I as mt, y as je, _ as le, aN as ae, aO as vt, aP as zt, aQ as Ee, aR as bt, z as Pt, j as Tt, ap as St, k as Eo } from "./assets/sprite-BDZZXC06.js?t=1798598428276";
import { d as we, O as Q, P as I, Q as m, $ as oe, a6 as se, Y as $, W as ee, a5 as Ye, _ as q, V as F, a2 as Qt, a8 as U, ad as V, k as T, ab as qe, H as ne, ae as He, cQ as yo, r as N, o as he, R as me, S as O, ar as Yt, au as Ht, Z as Io, a0 as j, a1 as te, a7 as Fe, I as ge, af as ko, aa as xo, T as ye, a3 as Mo, a4 as Et } from "./UI.runtime.js?t=1798598428276";
const Do = {
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  viewBox: "0 0 512 512"
}, zo = we({
  name: "Checkmark",
  render: function(o, a) {
    return Q(), I(
      "svg",
      Do,
      a[0] || (a[0] = [
        m(
          "path",
          {
            fill: "none",
            stroke: "currentColor",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "32",
            d: "M416 128L192 384l-96-96"
          },
          null,
          -1
          /* HOISTED */
        )
      ])
    );
  }
}), Po = { class: "button-content" }, To = { class: "icon-label" }, So = { class: "label-area" }, Yo = { class: "global-basic-display-text label-text" }, Ho = { class: "button-content" }, Fo = { class: "icon-label" }, Jo = { class: "label-area" }, Ko = { class: "global-basic-display-text label-text" }, Zo = /* @__PURE__ */ we({
  __name: "IconTextButton",
  props: {
    label: {},
    tooltip: {},
    disabled: { type: Boolean },
    active: { type: Boolean },
    showArrow: { type: Boolean },
    show: { type: Boolean },
    iconName: {},
    iconColor: {},
    iconSize: {},
    resourceImage: {},
    imageWidth: {},
    x: {},
    y: {}
  },
  emits: ["click"],
  setup(e) {
    const o = e, a = T(
      () => o.iconName ? { name: o.iconName } : {
        x: o.x,
        y: o.y,
        source: o.resourceImage,
        imageWidth: o.imageWidth
      }
    ), r = {
      Button: {
        // default
        color: "transparent",
        border: "",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "",
        textColorFocus: "",
        colorFocus: "transparent",
        // hover
        colorHover: "var(--hover-bg)",
        textColorHover: "",
        borderHover: "",
        rippleColor: "var(--hover-bg)",
        // active / pressed
        colorPressed: "var(--active-bg)",
        textColorPressed: "",
        borderPressed: "",
        // disabled
        borderDisabled: ""
      }
    }, C = {
      Button: {
        // default
        color: "var(--active-bg)",
        border: "",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "",
        textColorFocus: "",
        colorFocus: "var(--active-bg)",
        // hover
        colorHover: "var(--hover-bg)",
        textColorHover: "",
        borderHover: "",
        rippleColor: "var(--hover-bg)",
        // active / pressed
        colorPressed: "var(--active-bg)",
        textColorPressed: "",
        borderPressed: "",
        // disabled
        borderDisabled: ""
      }
    }, u = T(() => o.active ? C : r);
    return (s, l) => {
      const h = oe("n-icon"), i = oe("n-button"), p = oe("n-config-provider");
      return Q(), se(p, { "theme-overrides": u.value }, {
        default: $(() => [
          e.tooltip ? (Q(), se(ee(Qo), { key: 0 }, {
            trigger: $(() => [
              F(i, {
                class: "big-icon-text-btn",
                onClick: l[0] || (l[0] = (D) => s.$emit("click")),
                disabled: e.disabled
              }, {
                default: $(() => [
                  m("div", Po, [
                    m("div", To, [
                      F(ee(mt), Qt(a.value, {
                        "icon-color": e.iconColor,
                        size: e.iconSize || 24
                      }), null, 16, ["icon-color", "size"]),
                      m("div", So, [
                        m("span", Yo, q(e.label), 1),
                        e.showArrow ? (Q(), se(h, {
                          key: 0,
                          size: "12",
                          style: { "margin-left": "2px" },
                          class: U(e.show ? "rotate-180" : "")
                        }, {
                          default: $(() => [
                            F(ee(je))
                          ]),
                          _: 1
                        }, 8, ["class"])) : V("", !0)
                      ])
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: $(() => [
              Ye(" " + q(e.tooltip), 1)
            ]),
            _: 1
          })) : (Q(), se(i, {
            key: 1,
            class: "big-icon-text-btn",
            onClick: l[1] || (l[1] = (D) => s.$emit("click")),
            disabled: e.disabled,
            title: e.label
          }, {
            default: $(() => [
              m("div", Ho, [
                m("div", Fo, [
                  F(ee(mt), Qt(a.value, {
                    "icon-color": e.iconColor,
                    size: e.iconSize || 24
                  }), null, 16, ["icon-color", "size"]),
                  m("div", Jo, [
                    m("span", Ko, q(e.label), 1),
                    e.showArrow ? (Q(), se(h, {
                      key: 0,
                      size: "12",
                      style: { "margin-left": "2px" },
                      class: U(e.show ? "rotate-180" : "")
                    }, {
                      default: $(() => [
                        F(ee(je))
                      ]),
                      _: 1
                    }, 8, ["class"])) : V("", !0)
                  ])
                ])
              ])
            ]),
            _: 1
          }, 8, ["disabled", "title"]))
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), Xe = /* @__PURE__ */ le(Zo, [["__scopeId", "data-v-b411235a"]]);
function Vo() {
  const e = qe([]), o = qe([]);
  function a(s) {
    e.value = [...e.value, s], o.value = [];
  }
  function r() {
    e.value.length && (o.value = [...o.value, e.value.at(-1)], e.value = e.value.slice(0, -1));
  }
  function C() {
    o.value.length && (e.value = [...e.value, o.value.at(-1)], o.value = o.value.slice(0, -1));
  }
  function u() {
    e.value = [], o.value = [];
  }
  return {
    actions: e,
    commit: a,
    undo: r,
    redo: C,
    reset: u,
    canUndo: T(() => !!e.value.length),
    canRedo: T(() => !!o.value.length)
  };
}
function re(e, o) {
  const a = document.createElement("canvas");
  return a.width = e, a.height = o, a;
}
function Uo(e) {
  const o = re(e.width, e.height);
  return o.getContext("2d").drawImage(e, 0, 0), o;
}
function Ft(e, o) {
  const { x: a, y: r, width: C, height: u } = o, s = re(C, u);
  return s.getContext("2d").drawImage(e, a, r, C, u, 0, 0, C, u), s;
}
async function No(e) {
  var a;
  const o = await createImageBitmap(e);
  try {
    const r = re(o.width, o.height);
    return r.getContext("2d").drawImage(o, 0, 0), r;
  } finally {
    (a = o.close) == null || a.call(o);
  }
}
function yt(e, o, a, r) {
  const C = Math.max(0, Math.min(a, Math.floor(Math.min(e.x, o.x)))), u = Math.max(0, Math.min(r, Math.floor(Math.min(e.y, o.y)))), s = Math.max(C, Math.min(a, Math.ceil(Math.max(e.x, o.x)))), l = Math.max(u, Math.min(r, Math.ceil(Math.max(e.y, o.y))));
  return { x: C, y: u, width: s - C, height: l - u };
}
function We(e, o, a, r, C, u = "white") {
  const s = Math.max(3, a.blockSize || 20), l = a.width / 2 + 1, h = Math.max(
    0,
    Math.floor((Math.min(...a.points.map((y) => y.x)) - l) / s) * s
  ), i = Math.max(0, Math.floor((Math.min(...a.points.map((y) => y.y)) - l) / s) * s), p = Math.min(
    r,
    Math.ceil((Math.max(...a.points.map((y) => y.x)) + l) / s) * s
  ), D = Math.min(
    C,
    Math.ceil((Math.max(...a.points.map((y) => y.y)) + l) / s) * s
  ), E = Math.max(1, p - h), Y = Math.max(1, D - i), J = re(E, Y), S = J.getContext("2d");
  S.fillStyle = u, S.fillRect(0, 0, E, Y), e && S.drawImage(e, -h, -i);
  const H = re(Math.max(1, Math.ceil(E / s)), Math.max(1, Math.ceil(Y / s)));
  H.getContext("2d").drawImage(J, 0, 0, H.width, H.height);
  const f = re(E, Y), B = f.getContext("2d");
  B.imageSmoothingEnabled = !1, B.drawImage(H, 0, 0, H.width, H.height, 0, 0, E, Y);
  const b = re(E, Y), P = b.getContext("2d");
  P.strokeStyle = P.fillStyle = "white", P.lineWidth = a.width, P.lineCap = P.lineJoin = "round";
  const K = a.points;
  if (K.length === 1)
    P.beginPath(), P.arc(K[0].x - h, K[0].y - i, a.width / 2, 0, Math.PI * 2), P.fill();
  else {
    P.beginPath(), P.moveTo(K[0].x - h, K[0].y - i);
    for (const y of K.slice(1)) P.lineTo(y.x - h, y.y - i);
    P.stroke();
  }
  return B.globalCompositeOperation = "destination-in", B.drawImage(b, 0, 0), { image: f, x: h, y: i };
}
let Pe = null;
function Oo() {
  if (Pe === null)
    try {
      Pe = /[?&]iePerf=1(?:&|$)/.test(window.location.search);
    } catch {
      Pe = !1;
    }
  return Pe;
}
function Go() {
  if (!Oo()) return null;
  const e = {
    t0: 0,
    lastMs: 0,
    full: 0,
    partial: 0,
    // 本次绘制（一笔 / 拖动）累计的帧数、整图次数、耗时
    strokeFrames: 0,
    strokeFull: 0,
    strokeMs: 0,
    strokeMsMax: 0,
    // 本次绘制期间全量重建底图的次数 / 耗时 / 累计重绘的历史操作数，以及落笔提交耗时
    strokeRebuilds: 0,
    strokeRebuildMs: 0,
    strokeRepainted: 0,
    strokeCommitMs: 0
  };
  return e.begin = () => {
    e.t0 = performance.now(), e.full = 0, e.partial = 0;
  }, e.noteDraw = (o) => {
    o ? e.full++ : e.partial++;
  }, e.end = () => {
    e.lastMs = performance.now() - e.t0, e.strokeFrames++, e.strokeFull += e.full, e.strokeMs += e.lastMs, e.lastMs > e.strokeMsMax && (e.strokeMsMax = e.lastMs);
  }, e.beginStroke = () => {
    e.strokeFrames = 0, e.strokeFull = 0, e.strokeMs = 0, e.strokeMsMax = 0, e.strokeRebuilds = 0, e.strokeRebuildMs = 0, e.strokeRepainted = 0, e.strokeCommitMs = 0;
  }, e.noteRebuild = (o, a = 0) => {
    e.strokeRebuilds++, e.strokeRebuildMs += o, e.strokeRepainted += a;
  }, e.noteCommit = (o) => {
    e.strokeCommitMs += o;
  }, e.reportStroke = (o = "") => {
    if (!e.strokeFrames) return;
    const a = e.strokeRebuilds ? `, 重建底图 ${e.strokeRebuilds} 次共 ${e.strokeRebuildMs.toFixed(1)}ms(重绘历史笔迹 ${e.strokeRepainted} 条)` : "";
    `${o}${e.strokeFrames}${e.strokeFull}${(e.strokeMs / e.strokeFrames).toFixed(2)}${e.strokeMsMax.toFixed(1)}${e.strokeCommitMs.toFixed(2)}${a}`, e.strokeFrames = 0, e.strokeFull = 0, e.strokeMs = 0, e.strokeMsMax = 0, e.strokeRebuilds = 0, e.strokeRebuildMs = 0, e.strokeRepainted = 0, e.strokeCommitMs = 0;
  }, e;
}
const Te = /* @__PURE__ */ new Set(["ellipse", "rect", "triangle", "line", "arrow", "doubleArrow", "dashedArrow"]), It = /* @__PURE__ */ new Set(["eraser", "mosaic"]), kt = /* @__PURE__ */ new Set(["pen", "eraser"]), Be = { stroke: [2, 4, 8], eraser: [10, 20, 36], mosaic: [16, 28, 44], font: [16, 22, 32] }, Wo = 6, Lo = 2, Se = (e) => e.map((o) => ({ x: o.x, y: o.y }));
function jo(e, o, a) {
  if (zt(e)) {
    const l = o[0], h = o[o.length - 1], i = a[0], p = a[a.length - 1], D = h.x - l.x, E = h.y - l.y, Y = D * D + E * E;
    if (!Y) return { map: (B) => ({ x: B.x + i.x - l.x, y: B.y + i.y - l.y }), scale: 1 };
    const J = p.x - i.x, S = p.y - i.y, H = (J * D + S * E) / Y, f = (S * D - J * E) / Y;
    return {
      map: (B) => {
        const b = B.x - l.x, P = B.y - l.y;
        return { x: i.x + b * H - P * f, y: i.y + b * f + P * H };
      },
      scale: Math.hypot(H, f)
    };
  }
  const r = bt({ points: o }), C = bt({ points: a }), u = r.w ? C.w / r.w : 1, s = r.h ? C.h / r.h : 1;
  return {
    map: (l) => ({ x: C.x + (l.x - r.x) * u, y: C.y + (l.y - r.y) * s }),
    scale: Math.sqrt(u * s)
  };
}
function Jt(e = {}) {
  const o = { tool: "pen", toggleTools: !1, ...e }, a = Vo(), r = Go();
  let C = /* @__PURE__ */ new WeakMap(), u, s, l, h, i = null, p = null, D = null, E = null, Y = !0, J = null, S = null, H, f = null, B = null, b = null, P, K = null, y = null, z = null, G = null, W = null;
  const A = He({
    active: !1,
    tool: o.tool,
    shapeTool: "rect",
    arrowTool: "arrow",
    color: "#F5222D",
    // 当前颜色来自预设色块还是自定义取色；customColor 记住上次确认的自定义颜色（未设置为空）
    colorSource: "preset",
    customColor: "",
    sizeLevel: 1,
    canvasWidth: 1200,
    canvasHeight: 800,
    viewWidth: 600,
    background: "white",
    backgroundColor: "#FFFFFF",
    hasBackground: !1,
    clip: null,
    drawing: !1,
    textBox: null,
    textDraft: "",
    // 选中图形的外框 / 端点（百分比坐标，供选中层显示手柄）
    selection: null,
    // 鼠标悬停在可拖动的图形上
    hoverShape: !1,
    toastKey: "",
    toastParams: {},
    get canUndo() {
      return a.canUndo.value;
    },
    get canRedo() {
      return a.canRedo.value;
    },
    // 没有可见内容：无操作，或最后一步是「重置编辑」
    get isEmpty() {
      const t = a.actions.value;
      return !t.length || t.at(-1).reset ? !0 : !X().some((n) => !n.deleted && n.tool !== "eraser");
    },
    get canReset() {
      return !this.isEmpty;
    },
    get unit() {
      return Math.max(0.5, this.canvasWidth / Math.max(1, this.viewWidth));
    },
    get fontSize() {
      return Be.font[this.sizeLevel] * this.unit;
    },
    // 橡皮擦/马赛克的圆形光标直径（屏幕像素，跟随粗细挡位）
    get brushCursorSize() {
      return this.tool === "eraser" ? Be.eraser[this.sizeLevel] : this.tool === "mosaic" ? Be.mosaic[this.sizeLevel] : 0;
    },
    get padding() {
      return Math.min(4 * this.unit, this.canvasWidth / 10, this.canvasHeight / 10);
    },
    get boxStyle() {
      if (!this.textBox) return {};
      const t = ae.bounds(this.textBox);
      return {
        left: t.x / this.canvasWidth * 100 + "%",
        top: t.y / this.canvasHeight * 100 + "%",
        width: t.w / this.canvasWidth * 100 + "%",
        height: t.h / this.canvasHeight * 100 + "%",
        color: this.textBox.color
      };
    },
    get textStyle() {
      var n;
      const t = this.viewWidth / this.canvasWidth;
      return {
        fontSize: (((n = this.textBox) == null ? void 0 : n.fontSize) || this.fontSize) * t + "px",
        padding: this.padding * t + "px"
      };
    }
  });
  function Ae(t) {
    return (t === "eraser" ? Be.eraser : t === "mosaic" ? Be.mosaic : Be.stroke)[A.sizeLevel] * A.unit;
  }
  function X() {
    const t = a.actions.value;
    let n = 0;
    for (let g = t.length - 1; g >= 0; g--)
      if (t[g].reset) {
        n = g + 1;
        break;
      }
    const c = /* @__PURE__ */ new Map(), d = [];
    for (let g = n; g < t.length; g++)
      t[g].edit ? c.set(t[g].target, { ...c.get(t[g].target), ...t[g].patch }) : d.push(t[g]);
    return G && c.set(G.target, { ...c.get(G.target), ...G.patch }), d.map((g) => ({ ...g, ...c.get(g), source: g }));
  }
  const Ze = (t) => !It.has(t.tool) && !t.deleted && t.source !== W, nt = /* @__PURE__ */ new WeakMap();
  function st(t) {
    let n = nt.get(t);
    if (n) return n;
    let c = 1 / 0, d = 1 / 0, g = -1 / 0, v = -1 / 0;
    for (let k = 0; k < t.length; k++) {
      const w = t[k];
      w.x < c && (c = w.x), w.y < d && (d = w.y), w.x > g && (g = w.x), w.y > v && (v = w.y);
    }
    return t.length || (c = d = g = v = 0), n = { x: c, y: d, w: g - c, h: v - d }, nt.set(t, n), n;
  }
  const be = (t) => t.tool === "text" ? ae.bounds(t) : st(t.points);
  function Ie(t) {
    t._b = { minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
    for (const n of t.points) it(t, n);
  }
  function it(t, n) {
    const c = t._b;
    n.x < c.minX && (c.minX = n.x), n.y < c.minY && (c.minY = n.y), n.x > c.maxX && (c.maxX = n.x), n.y > c.maxY && (c.maxY = n.y);
  }
  const at = () => [
    a.actions.value,
    H,
    A.canvasWidth,
    A.canvasHeight,
    A.background,
    A.backgroundColor,
    W,
    G
  ];
  function jt() {
    if (!u) return;
    const { canvasWidth: t, canvasHeight: n } = A, c = A.background === "custom" ? A.backgroundColor : "white";
    (!i || i.width !== t || i.height !== n) && (i = re(t, n), p = i.getContext("2d"), D = re(t, n), E = D.getContext("2d"), Y = !0, S = null);
    const d = at();
    if (!Y && J && J.every((M, Z) => M === d[Z])) return;
    const g = r ? performance.now() : 0;
    let v = 0;
    J = d, E.globalCompositeOperation = "source-over", E.clearRect(0, 0, t, n), H ? E.drawImage(H, 0, 0, t, n) : A.background !== "transparent" && (E.fillStyle = c, E.fillRect(0, 0, t, n)), h.clearRect(0, 0, t, n);
    function k(M, Z, R) {
      if (v++, Z.tool !== "mosaic") {
        Ee(M, Z, A.padding);
        return;
      }
      const _ = Z.source;
      let ie = R && _ ? C.get(_) : null;
      ie || (ie = We(H, null, Z, t, n, c), R && _ && C.set(_, ie)), M.globalCompositeOperation = "source-over", M.drawImage(ie.image, ie.x, ie.y);
    }
    const w = X(), x = /* @__PURE__ */ new Map();
    for (const M of w)
      if (M.tool === "eraser")
        for (const Z of M.bindings || [])
          x.has(Z.shape) || x.set(Z.shape, []), x.get(Z.shape).push({ eraser: M, ref: Z.ref });
    for (const M of w)
      M.tool !== "mosaic" || M.deleted || k(E, M, !!M.source);
    for (const M of w) {
      if (M.tool === "mosaic" || M.tool === "eraser" && M.source || M.deleted || M.source && M.source === W) continue;
      const Z = M.source && x.get(M.source);
      if (!Z) {
        k(h, M, !!M.source);
        continue;
      }
      (!K || K.width !== t || K.height !== n) && (K = re(t, n));
      const R = K.getContext("2d");
      R.globalCompositeOperation = "source-over", R.clearRect(0, 0, t, n), k(R, M, !0);
      for (const { eraser: _, ref: ie } of Z) {
        const { map: ze, scale: bo } = jo(M.tool, ie, M.points);
        Ee(R, { ..._, points: _.points.map(ze), width: _.width * bo }, A.padding);
      }
      v++, h.globalCompositeOperation = "source-over", h.drawImage(K, 0, 0);
    }
    h.globalCompositeOperation = "source-over", p.globalCompositeOperation = "source-over", p.clearRect(0, 0, t, n), p.drawImage(D, 0, 0), p.drawImage(l, 0, 0), Y = !1, S = null, r && r.noteRebuild(performance.now() - g, v);
  }
  function qt(t) {
    if (!i || Y || !J || !t || t.reset || t.edit || t.tool === "eraser") return !1;
    const n = at();
    for (let w = 1; w < n.length; w++) if (n[w] !== J[w]) return !1;
    const c = J[0], d = a.actions.value;
    if (!c || !Array.isArray(d) || d.length !== c.length + 1) return !1;
    for (let w = 0; w < c.length; w++) if (d[w] !== c[w]) return !1;
    const g = A.canvasWidth, v = A.canvasHeight, k = A.background === "custom" ? A.backgroundColor : "white";
    if (t.tool === "mosaic") {
      let w = C.get(t);
      w || (w = We(H, null, t, g, v, k), C.set(t, w));
      const { x, y: M } = w, Z = w.image.width, R = w.image.height;
      E.globalCompositeOperation = "source-over", E.drawImage(w.image, x, M), p.globalCompositeOperation = "source-over", p.clearRect(x, M, Z, R), p.drawImage(D, x, M, Z, R, x, M, Z, R), p.drawImage(l, x, M, Z, R, x, M, Z, R);
    } else
      Ee(h, t, A.padding), h.globalCompositeOperation = "source-over", Ee(p, t, A.padding), p.globalCompositeOperation = "source-over";
    return J = n, S = null, !0;
  }
  function L() {
    if (!u) return;
    r && r.begin(), Ge();
    const { canvasWidth: t, canvasHeight: n } = A;
    jt();
    const c = X();
    Me(c), s.clearRect(0, 0, t, n), S = null;
    const d = f && f.tool === "mosaic";
    if (s.drawImage(d ? D : i, 0, 0), r && r.noteDraw(!0), f) {
      const g = rt(f, A.padding);
      Ve(g), S = g, kt.has(f.tool) && (f._drawnCount = f.points.length);
    }
    d && (s.drawImage(l, 0, 0), r && r.noteDraw(!0)), r && r.end();
  }
  function Ve(t) {
    s.save(), s.beginPath(), s.rect(t.x, t.y, t.w, t.h), s.clip(), Rt(s, f), s.restore();
  }
  function Xt(t) {
    const n = t.points, c = t._drawnCount || 0;
    if (!n.length) return;
    const d = s;
    if (d.save(), d.globalCompositeOperation = t.tool === "eraser" ? "destination-out" : "source-over", d.strokeStyle = t.color, d.fillStyle = t.color, d.lineWidth = t.width, d.lineJoin = "round", d.lineCap = "round", c) {
      if (n.length > c) {
        d.beginPath(), d.moveTo(n[c - 1].x, n[c - 1].y);
        for (let g = c; g < n.length; g++) d.lineTo(n[g].x, n[g].y);
        d.stroke(), t._drawnCount = n.length;
      }
    } else if (n.length === 1)
      d.beginPath(), d.arc(n[0].x, n[0].y, t.width / 2, 0, Math.PI * 2), d.fill(), t._drawnCount = 1;
    else {
      d.beginPath(), d.moveTo(n[0].x, n[0].y);
      for (let g = 1; g < n.length; g++) d.lineTo(n[g].x, n[g].y);
      d.stroke(), t._drawnCount = n.length;
    }
    d.restore();
  }
  function rt(t, n) {
    const c = t.points;
    if (!c || !c.length) return { x: 0, y: 0, w: 0, h: 0 };
    const d = t._b || st(c), g = t._b ? d.minX : d.x, v = t._b ? d.minY : d.y, k = t._b ? d.maxX : d.x + d.w, w = t._b ? d.maxY : d.y + d.h, x = (t.width || 0) / 2 + n + 2;
    return {
      x: Math.max(0, Math.floor(g - x)),
      y: Math.max(0, Math.floor(v - x)),
      w: Math.ceil(k - g + x * 2),
      h: Math.ceil(w - v + x * 2)
    };
  }
  function Rt(t, n) {
    if (n.tool === "mosaic") {
      const c = We(
        H,
        null,
        n,
        A.canvasWidth,
        A.canvasHeight,
        A.background === "custom" ? A.backgroundColor : "white"
      );
      t.globalCompositeOperation = "source-over", t.drawImage(c.image, c.x, c.y);
      return;
    }
    Ee(t, n, A.padding);
  }
  function ke() {
    if (!u || !f) return;
    const { canvasWidth: t, canvasHeight: n } = A;
    if (Y || !i) {
      L();
      return;
    }
    if (r && r.begin(), kt.has(f.tool)) {
      Xt(f), r && r.noteDraw(!1), r && r.end();
      return;
    }
    const c = rt(f, A.padding);
    let d = c.x, g = c.y, v = c.x + c.w, k = c.y + c.h;
    S && (d = Math.min(d, S.x), g = Math.min(g, S.y), v = Math.max(v, S.x + S.w), k = Math.max(k, S.y + S.h)), d = Math.max(0, Math.floor(d)), g = Math.max(0, Math.floor(g)), v = Math.min(t, Math.ceil(v)), k = Math.min(n, Math.ceil(k));
    const w = v - d, x = k - g;
    if (w <= 0 || x <= 0) return;
    s.save(), s.beginPath(), s.rect(d, g, w, x), s.clip(), s.globalCompositeOperation = "source-over";
    const M = d === 0 && g === 0 && w === t && x === n;
    f.tool === "mosaic" ? (s.drawImage(D, d, g, w, x, d, g, w, x), r && r.noteDraw(M), Ve({ x: d, y: g, w, h: x }), s.drawImage(l, d, g, w, x, d, g, w, x), r && r.noteDraw(M)) : (s.drawImage(i, d, g, w, x, d, g, w, x), r && r.noteDraw(M), Ve({ x: d, y: g, w, h: x })), s.restore(), S = c, r && r.end();
  }
  function lt() {
    u && (u.width = l.width = A.canvasWidth, u.height = l.height = A.canvasHeight, L());
  }
  function _t(t) {
    u = t, s = u.getContext("2d"), l = re(A.canvasWidth, A.canvasHeight), h = l.getContext("2d"), A.viewWidth = u.getBoundingClientRect().width || A.viewWidth, lt();
  }
  function $t(t = null) {
    H = t, C = /* @__PURE__ */ new WeakMap(), y = z = G = W = null, A.selection = null, A.hoverShape = !1, A.hasBackground = !!t, A.canvasWidth = (t == null ? void 0 : t.width) || 1200, A.canvasHeight = (t == null ? void 0 : t.height) || 800, A.tool = o.tool, A.background = "white", A.clip = null, A.textBox = null, A.textDraft = "", A.toastKey = "", A.drawing = !1, f = null, B = null, b = null, a.reset(), lt();
  }
  function de(t) {
    const n = u.getBoundingClientRect();
    return {
      x: (t.clientX - n.left) * A.canvasWidth / n.width,
      y: (t.clientY - n.top) * A.canvasHeight / n.height
    };
  }
  function Ce() {
    return A.clip || { x: 0, y: 0, width: A.canvasWidth, height: A.canvasHeight };
  }
  function Qe(t) {
    const n = de(t), c = Ce();
    return {
      x: Math.max(c.x, Math.min(c.x + c.width, n.x)),
      y: Math.max(c.y, Math.min(c.y + c.height, n.y))
    };
  }
  const xe = (t) => t.tool === "text" ? 0 : (t.width || 0) / 2;
  function At(t, n, c) {
    return n.x >= t.x - c && n.x <= t.x + t.w + c && n.y >= t.y - c && n.y <= t.y + t.h + c;
  }
  function Ue(t, n = Ze) {
    const c = X(), d = Wo * A.unit, g = y && c.find((v) => v.source === y && n(v));
    if (g && At(be(g), t, d + xe(g))) return g;
    for (let v = c.length - 1; v >= 0; v--) {
      const k = c[v];
      if (!n(k)) continue;
      const w = d + xe(k);
      if (At(be(k), t, w) && vt(k, t) <= w)
        return k;
    }
    return null;
  }
  const ct = () => A.active && !f && !z && !A.textBox && !It.has(A.tool);
  function dt(t) {
    var c;
    if (t.button !== 0) return !1;
    const n = ct() ? Ue(de(t)) : null;
    return n ? (t.preventDefault(), t.stopPropagation(), (c = u.setPointerCapture) == null || c.call(u, t.pointerId), y = n.source, z = { mode: "move", id: t.pointerId, start: de(t), shape: n, moved: !1 }, Me(X()), !0) : (y && !z && Ne(), !1);
  }
  function eo(t) {
    A.hoverShape = ct() && !!Ue(de(t));
  }
  function to(t, n) {
    const c = ae.bounds({ points: n });
    h.font = ae.font(t);
    const d = ae.lines(h, t.text || "", Math.max(1, c.w - 2 * A.padding)).length, g = Math.max(c.h, Math.ceil(d * t.fontSize * 1.4 + 2 * A.padding));
    return [
      { x: c.x, y: c.y },
      { x: c.x + c.w, y: c.y + g }
    ];
  }
  function oo(t, n, c, d) {
    const g = be(t), v = 4 * A.unit;
    let k = g.x, w = g.y, x = g.x + g.w, M = g.y + g.h;
    if (n.includes("w") && (k = Math.min(x - v, k + c)), n.includes("e") && (x = Math.max(k + v, x + c)), n.includes("n") && (w = Math.min(M - v, w + d)), n.includes("s") && (M = Math.max(w + v, M + d)), t.tool === "text")
      return to(t, [
        { x: k, y: w },
        { x, y: M }
      ]);
    const Z = g.w ? (x - k) / g.w : 1, R = g.h ? (M - w) / g.h : 1;
    return t.points.map((_) => ({ x: k + (_.x - g.x) * Z, y: w + (_.y - g.y) * R }));
  }
  function ut(t) {
    const n = de(t), c = z.shape, d = n.x - z.start.x, g = n.y - z.start.y;
    if (!z.moved && Math.hypot(d, g) < Lo * A.unit) return;
    z.moved = !0;
    let v;
    if (z.mode === "move") {
      const w = be(c), x = Ce(), M = (_, ie, ze) => ie > ze ? _ : Math.max(ie, Math.min(ze, _)), Z = M(d, x.x - w.x, x.x + x.width - w.x - w.w), R = M(g, x.y - w.y, x.y + x.height - w.y - w.h);
      v = c.points.map((_) => ({ x: _.x + Z, y: _.y + R }));
    } else z.mode === "start" || z.mode === "end" ? (v = Se(c.points), v[z.mode === "start" ? 0 : v.length - 1] = Qe(t)) : v = oo(c, z.mode, d, g);
    const k = { points: v };
    c.tool === "text" && (k.minHeight = ae.bounds({ points: v }).h), G = { target: c.source, patch: k }, L();
  }
  function no(t) {
    if (!z || t && t.pointerId !== z.id) return;
    const n = z.moved;
    z = null, n && G && a.commit({ edit: !0, target: G.target, patch: G.patch }), G = null, L();
  }
  function so(t, n) {
    if (!y || z || n.button !== 0) return;
    const c = X().find((d) => d.source === y);
    c && (n.preventDefault(), n.stopPropagation(), n.currentTarget.setPointerCapture(n.pointerId), z = { mode: t, id: n.pointerId, start: de(n), shape: c, moved: !1 });
  }
  function io(t) {
    z && z.id === t.pointerId && ut(t);
  }
  function Me(t) {
    const n = y && t.find((w) => w.source === y);
    if (!n || !Ze(n)) {
      y = null, A.selection = null;
      return;
    }
    const c = (w, x) => w / x * 100 + "%", { canvasWidth: d, canvasHeight: g } = A;
    if (zt(n.tool)) {
      const w = { start: n.points[0], end: n.points[n.points.length - 1] };
      A.selection = {
        segment: !0,
        handles: Object.entries(w).map(([x, M]) => ({
          name: x,
          style: { left: c(M.x, d), top: c(M.y, g) }
        }))
      };
      return;
    }
    const v = be(n), k = xe(n);
    A.selection = {
      segment: !1,
      frame: {
        left: c(v.x - k, d),
        top: c(v.y - k, g),
        width: c(v.w + k * 2, d),
        height: c(v.h + k * 2, g)
      }
    };
  }
  function Ne() {
    return y ? (y = null, Me(X()), !0) : !1;
  }
  function gt() {
    return y ? (a.commit({ edit: !0, target: y, patch: { deleted: !0 } }), y = null, L(), !0) : !1;
  }
  function ao(t) {
    if (!A.active || A.textBox || f || z) return !1;
    const n = Ue(de(t), (v) => Ze(v) && v.tool === "text");
    if (!n) return !1;
    t.preventDefault(), t.stopPropagation(), y = null, W = n.source;
    const { source: c, text: d, ...g } = n;
    return g.points = Se(n.points), g.requestedFontSize = n.requestedFontSize || n.fontSize, g.minHeight = n.minHeight ?? ae.bounds(n).h, A.color = n.color, A.textBox = g, A.textDraft = d, L(), !0;
  }
  function ro(t) {
    const n = Math.max(1, t.width / 4), c = [];
    return t.points.forEach((d, g) => {
      const v = t.points[g - 1];
      if (v) {
        const k = Math.ceil(Math.hypot(d.x - v.x, d.y - v.y) / n);
        for (let w = 1; w < k; w++)
          c.push({ x: v.x + (d.x - v.x) * w / k, y: v.y + (d.y - v.y) * w / k });
      }
      c.push(d);
    }), X().filter((d) => d.tool !== "eraser" && !d.deleted).filter((d) => c.some((g) => vt(d, g) <= t.width / 2 + xe(d))).map((d) => ({ shape: d.source, ref: Se(d.points) }));
  }
  function lo(t) {
    var g;
    if (dt(t) || !A.active || !A.tool || t.button !== 0 || f || A.textBox) return;
    const n = de(t), c = Ce();
    if (n.x < c.x || n.y < c.y || n.x > c.x + c.width || n.y > c.y + c.height) return;
    t.preventDefault(), (g = u.setPointerCapture) == null || g.call(u, t.pointerId);
    const d = A.tool;
    f = {
      // 马赛克块边长约 5 屏幕像素，比原来的 10 更细密
      blockSize: Math.max(3, Math.round(5 * A.unit)),
      tool: d,
      color: A.color,
      width: Ae(d),
      fontSize: A.fontSize,
      points: [Qe(t)],
      pointerId: t.pointerId,
      _drawnCount: 0
    }, Ie(f), A.drawing = !0, Ge(), r == null || r.beginStroke(), !Y && i ? ke() : L();
  }
  function Ao(t) {
    if (z) {
      z.id === t.pointerId && ut(t);
      return;
    }
    if (f || eo(t), !(!f || f.pointerId !== t.pointerId)) {
      if (Te.has(f.tool) || f.tool === "text")
        f.points[1] = Qe(t), Ie(f);
      else {
        const n = Qe(t);
        f.points.push(n), f._b ? it(f, n) : Ie(f);
      }
      wo();
    }
  }
  function ht(t) {
    if (z) {
      no(t);
      return;
    }
    if (!f || t && t.pointerId !== f.pointerId) return;
    Ge();
    const n = f.tool;
    if (A.drawing = !1, (t == null ? void 0 : t.type) === "pointerup" && (Te.has(f.tool) || f.tool === "text") && (f.points[1] = Qe(t), Ie(f)), Te.has(f.tool) && (f.points.length < 2 || f.points[0].x === f.points[1].x && f.points[0].y === f.points[1].y)) {
      f = null, L(), r == null || r.reportStroke(n);
      return;
    }
    if (f.tool === "text") {
      !Y && i && ke();
      const v = f;
      f = null, co(v), L(), r == null || r.reportStroke(n);
      return;
    }
    const c = f;
    c.tool === "eraser" && (c.bindings = ro(c)), !Y && i && ke(), f = null;
    const d = r ? performance.now() : 0;
    a.commit(c);
    const g = qt(c);
    r && r.noteCommit(performance.now() - d), g ? Me(X()) : L(), r == null || r.reportStroke(n);
  }
  function co(t) {
    const n = Ce(), c = t.points[0], d = t.points[1] || c, g = Math.min(n.width, Math.max(Math.min(160 * A.unit, n.width), Math.abs(d.x - c.x))), v = Math.min(n.height, Math.max(t.fontSize * 1.4 + A.padding * 2, Math.abs(d.y - c.y))), k = Math.max(n.x, Math.min(Math.min(c.x, d.x), n.x + n.width - g)), w = Math.max(n.y, Math.min(Math.min(c.y, d.y), n.y + n.height - v));
    t.points = [
      { x: k, y: w },
      { x: k + g, y: w + v }
    ], t.minHeight = v, t.requestedFontSize = t.fontSize, A.textDraft = "", A.textBox = t;
  }
  function De() {
    if (!A.textBox || !h) return;
    const t = Ce(), n = A.textDraft.replace(/\r\n?/g, `
`), c = ae.bounds(A.textBox), d = A.textBox;
    d.fontSize = d.requestedFontSize;
    const g = 2 * A.padding + Math.min(4, t.height / 20);
    let v = 0;
    for (let x = 0; x < 30 && (h.font = ae.font(d), v = Math.ceil(
      ae.lines(h, n, Math.max(1, c.w - 2 * A.padding)).length * d.fontSize * 1.4 + g
    ), !(v <= t.height)); x++)
      d.fontSize *= Math.min(0.9, Math.max(0.1, (t.height - g) / (v - g)));
    const k = Math.min(t.height, Math.max(d.minHeight, v)), w = Math.max(t.y, Math.min(c.y, t.y + t.height - k));
    d.points = [
      { x: c.x, y: w },
      { x: c.x + c.w, y: w + k }
    ];
  }
  function Ct() {
    const t = W;
    A.textBox = null, A.textDraft = "", B = null, t && (W = null, L());
  }
  function ue() {
    if (!A.textBox) return;
    De();
    const t = A.textDraft.replace(/\r\n?/g, `
`), n = { ...yo(A.textBox), points: Se(A.textBox.points), text: t }, c = W;
    if (W = null, c) {
      const { pointerId: d, ...g } = n;
      a.commit({ edit: !0, target: c, patch: t.trim() ? g : { deleted: !0 } });
    } else t.trim() && a.commit(n);
    Ct(), L();
  }
  function uo(t, n, c, d) {
    if (!A.textBox) return;
    const g = Ce();
    let v = n.x, k = n.y, w = n.x + n.w, x = n.y + n.h;
    const M = Math.min(40 * A.unit, g.width), Z = Math.min(20 * A.unit, g.height);
    t.includes("e") && (w = Math.max(v + M, Math.min(g.x + g.width, w + c))), t.includes("w") && (v = Math.max(g.x, Math.min(w - M, v + c))), t.includes("s") && (x = Math.max(k + Z, Math.min(g.y + g.height, x + d))), t.includes("n") && (k = Math.max(g.y, Math.min(x - Z, k + d))), A.textBox.points = [
      { x: v, y: k },
      { x: w, y: x }
    ], A.textBox.minHeight = x - k, De();
  }
  function go(t, n) {
    !A.textBox || n.button !== 0 || (n.preventDefault(), n.stopPropagation(), n.currentTarget.setPointerCapture(n.pointerId), B = { edge: t, box: ae.bounds(A.textBox), x: n.clientX, y: n.clientY, id: n.pointerId });
  }
  function ho(t) {
    if (!B || B.id !== t.pointerId) return;
    const n = A.canvasWidth / A.viewWidth;
    uo(B.edge, B.box, (t.clientX - B.x) * n, (t.clientY - B.y) * n);
  }
  function Co(t) {
    ue(), Ne(), A.tool = o.toggleTools && A.tool === t ? null : t, Te.has(t) && (t.toLowerCase().includes("arrow") ? A.arrowTool = t : A.shapeTool = t);
  }
  function fo(t, n = "preset") {
    if (A.color = t, A.colorSource = n, n === "custom" && (A.customColor = t), y && !A.textBox) {
      const c = X().find((d) => d.source === y);
      c && c.color !== t && (a.commit({ edit: !0, target: y, patch: { color: t } }), L());
    }
  }
  function ft() {
    ue(), a.undo(), L();
  }
  function Oe() {
    ue(), a.redo(), L();
  }
  function Bo(t, n = {}) {
    A.toastKey = t, A.toastParams = n, clearTimeout(P), P = setTimeout(() => A.toastKey = "", 2800);
  }
  function po() {
    ue(), !A.isEmpty && (a.commit({
      tool: "eraser",
      reset: !0,
      color: "#000000",
      width: Math.hypot(A.canvasWidth, A.canvasHeight) * 2,
      points: [{ x: A.canvasWidth / 2, y: A.canvasHeight / 2 }]
    }), L());
  }
  let fe = 0;
  function Ge() {
    fe && (cancelAnimationFrame(fe), fe = 0);
  }
  function wo() {
    fe || (fe = requestAnimationFrame(() => {
      fe = 0, f && !z ? ke() : L();
    }));
  }
  function mo() {
    return ht(), ue(), L(), Uo(u);
  }
  function Bt() {
    b = A.textBox;
  }
  function pt(t) {
    !A.active || !A.textBox || t.target.closest(".text-editor, [data-preserve-text]") || t.detail !== 0 && A.textBox !== b || ue();
  }
  function wt(t) {
    if (!(!A.active || ["INPUT", "SELECT", "TEXTAREA"].includes(t.target.tagName))) {
      if ((t.key === "Delete" || t.key === "Backspace") && y) {
        t.preventDefault(), gt();
        return;
      }
      (t.ctrlKey || t.metaKey) && (t.key.toLowerCase() === "z" ? (t.preventDefault(), t.shiftKey ? Oe() : ft()) : t.key.toLowerCase() === "y" && (t.preventDefault(), Oe()));
    }
  }
  function vo(t = document) {
    return t.addEventListener("pointerdown", Bt, !0), t.addEventListener("click", pt, !0), t.addEventListener("keydown", wt), () => {
      t.removeEventListener("pointerdown", Bt, !0), t.removeEventListener("click", pt, !0), t.removeEventListener("keydown", wt), clearTimeout(P);
    };
  }
  return ne(
    () => [A.background, A.backgroundColor],
    () => {
      C = /* @__PURE__ */ new WeakMap(), L();
    }
  ), ne(() => A.textDraft, De, { flush: "sync" }), ne(
    () => A.fontSize,
    (t) => {
      A.textBox && (A.textBox.requestedFontSize = t, De());
    }
  ), ne(
    () => A.color,
    (t) => {
      A.textBox && (A.textBox.color = t);
    }
  ), Object.assign(A, {
    attachCanvas: _t,
    setSource: $t,
    pointerDown: lo,
    pointerMove: Ao,
    finish: ht,
    commitText: ue,
    cancelText: Ct,
    startResize: go,
    moveResize: ho,
    endResize: () => B = null,
    grab: dt,
    editTextAt: ao,
    startShapeResize: so,
    moveShapeDrag: io,
    clearSelection: Ne,
    deleteSelection: gt,
    setTool: Co,
    setColor: fo,
    undo: ft,
    redo: Oe,
    clear: po,
    snapshot: mo,
    toast: Bo,
    bindDocument: vo
  }), A;
}
const pe = 8;
function Kt(e, o, a = {}) {
  const { clipDrawing: r = !0, handlesOnly: C = !1 } = a, u = N(null), s = N(!1);
  let l = null;
  const h = () => e.canvasWidth, i = () => e.canvasHeight;
  ne(u, (b) => {
    r && (e.clip = b, e.active = !!b);
  });
  function p(b) {
    const P = o.value.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(h(), (b.clientX - P.left) * h() / P.width)),
      y: Math.max(0, Math.min(i(), (b.clientY - P.top) * i() / P.height))
    };
  }
  const D = () => ({ x: 0, y: 0, width: h(), height: i() }), E = (b) => !!b && b.x === 0 && b.y === 0 && b.width === h() && b.height === i();
  function Y() {
    u.value = D(), l = null, s.value = !1;
  }
  function J(b) {
    var z, G, W, A, Ae;
    if (b.button !== 0) return;
    const P = (W = (G = (z = b.target).closest) == null ? void 0 : G.call(z, "[data-drag]")) == null ? void 0 : W.dataset.drag;
    if (C && !P) return;
    if (u.value) {
      if (e.textBox) return;
      const X = !!((Ae = (A = b.target).closest) != null && Ae.call(A, ".ie-selection__edge"));
      if (P === "move" && !X && e.grab(b) || !P && (e.tool || !e.isEmpty)) return;
    }
    b.preventDefault(), o.value.setPointerCapture(b.pointerId);
    const K = p(b), y = E(u.value);
    l = {
      id: b.pointerId,
      mode: P === "move" && y ? "create" : P || "create",
      start: K,
      box: u.value ? { ...u.value } : null
    }, l.mode === "create" && (l.box = null), s.value = !0;
  }
  function S(b) {
    if (!l || l.id !== b.pointerId) return;
    const P = p(b), K = P.x - l.start.x, y = P.y - l.start.y;
    if (l.mode === "create") {
      if (!l.moved && Math.abs(K) < 3 && Math.abs(y) < 3) return;
      l.moved = !0, u.value = yt(l.start, P, h(), i());
    } else if (l.mode === "move") {
      const z = l.box;
      u.value = {
        ...z,
        x: Math.round(Math.max(0, Math.min(h() - z.width, z.x + K))),
        y: Math.round(Math.max(0, Math.min(i() - z.height, z.y + y)))
      };
    } else {
      const z = l.box, G = l.mode;
      let W = z.x, A = z.y, Ae = z.x + z.width, X = z.y + z.height;
      G.includes("w") && (W = Math.max(0, Math.min(Ae - pe, W + K))), G.includes("e") && (Ae = Math.min(h(), Math.max(W + pe, Ae + K))), G.includes("n") && (A = Math.max(0, Math.min(X - pe, A + y))), G.includes("s") && (X = Math.min(i(), Math.max(A + pe, X + y))), u.value = yt({ x: W, y: A }, { x: Ae, y: X }, h(), i());
    }
  }
  function H(b) {
    if (!l || l.id !== b.pointerId) return;
    const { mode: P, moved: K } = l;
    l = null, s.value = !1, !(P === "create" && !K) && (!u.value || u.value.width < pe || u.value.height < pe) && (u.value = D());
  }
  const f = T(() => {
    const b = u.value;
    return b ? {
      left: b.x / h() * 100 + "%",
      top: b.y / i() * 100 + "%",
      width: b.width / h() * 100 + "%",
      height: b.height / i() * 100 + "%"
    } : {};
  }), B = T(() => E(u.value));
  return { selection: u, dragging: s, full: B, frameStyle: f, reset: Y, pointerDown: J, pointerMove: S, pointerUp: H };
}
function Zt(e, o, a = {}) {
  const { x: r = 0, y: C = 0, bottom: u = 0, maxWidth: s, maxHeight: l } = a, h = N({ width: 0, height: 0 });
  let i;
  function p() {
    const D = e.value, E = o();
    if (!D || !(E != null && E.width) || !(E != null && E.height)) return;
    const Y = typeof l == "function" ? l() : D.clientHeight, J = typeof s == "function" ? s() : D.clientWidth, S = Math.max(1, J - r * 2), H = Math.max(1, Y - C * 2 - u), f = Math.min(S / E.width, H / E.height, 1);
    h.value = { width: Math.floor(E.width * f), height: Math.floor(E.height * f) };
  }
  return he(() => {
    typeof ResizeObserver < "u" && (i = new ResizeObserver(p), i.observe(e.value)), window.addEventListener("resize", p), p();
  }), me(() => {
    i == null || i.disconnect(), window.removeEventListener("resize", p);
  }), { size: h, update: p };
}
const Vt = 24, qo = 1200, Xo = 32;
function Ut() {
  return Math.min(qo, window.innerWidth - Vt * 2);
}
function Nt(e) {
  var a;
  const o = ((a = e == null ? void 0 : e.querySelector(".ie-head")) == null ? void 0 : a.offsetHeight) ?? 0;
  return window.innerHeight - Vt * 2 - o - Xo;
}
const tt = {
  "ui.text_box_content": "输入文本框文字",
  "ui.type_here": "输入文字…",
  "ui.resize_the_top_edge_of_the_text_box": "调整文本框上边",
  "ui.resize_the_bottom_edge_of_the_text_box": "调整文本框下边",
  "ui.resize_the_right_edge_of_the_text_box": "调整文本框右边",
  "ui.resize_the_left_edge_of_the_text_box": "调整文本框左边",
  "ui.resize_the_top_right_corner_of_the_text_box": "调整文本框右上角",
  "ui.resize_the_top_left_corner_of_the_text_box": "调整文本框左上角",
  "ui.resize_the_bottom_right_corner_of_the_text_box": "调整文本框右下角",
  "ui.resize_the_bottom_left_corner_of_the_text_box": "调整文本框左下角",
  "ui.ready_open_this_page_in_a_desktop_browser": "准备就绪。请在电脑浏览器中打开本页面。",
  "ui.choose_a_window_or_screen_in_the_browser_dialog": "请在浏览器弹窗中选择应用窗口或整个屏幕，然后点击共享。",
  "ui.screen_sharing_has_ended_you_can_select_a_screen": "屏幕共享已结束。可以重新选择屏幕。",
  "ui.screen_connected_click_capture_annotate_to_create_an_image": "屏幕已连接。点击「截图并涂鸦」生成图片。",
  "ui.sharing_permission_was_not_granted_try_again_and_allow": "未获得共享授权。请重新点击，并允许共享目标窗口或屏幕；系统也可能需要开启浏览器的屏幕录制权限。",
  "ui.cannot_read_the_screen_check_your_system_s_screen": "无法读取屏幕，请检查系统的屏幕录制权限。",
  "ui.click_the_button_directly_on_this_page_to_start": "请在当前页面直接点击按钮开启共享。",
  "ui.screen_selection_was_cancelled_you_can_try_again": "屏幕选择已取消，可以重新开始。",
  "ui.sharing_stopped_existing_snapshots_are_still_available_to_download": "已停止共享。已有快照仍可下载。",
  "ui.the_frame_is_not_ready_please_try_again_shortly": "画面尚未准备好，请稍后重试。",
  "ui.annotate_directly_on_the_selected_screenshot_area_then_save": "直接在当前截图选区内涂鸦，完成后保存标注图片。",
  "ui.screen_capture_requires_https_or_localhost_and_a_compatible": "需要 HTTPS 或 localhost，以及支持屏幕捕获的电脑浏览器。",
  "ui.screen_capture_is_not_available": "当前环境暂不支持截屏，请稍后再试。",
  "ui.screenshot_hide_window": "隐藏窗口截图",
  "ui.screenshot_more": "更多截图方式",
  "ie.screenshot": "截图",
  "ie.doodle": "涂鸦",
  "ie.close": "关闭",
  "ie.toolbar": "编辑工具栏",
  "ie.canvas": "画板，按住鼠标左键绘制",
  "ie.selectHint": "拖动鼠标框选截图区域，单击选择整个屏幕",
  "ie.background": "画板背景",
  "ie.bgWhite": "纯白背景",
  "ie.bgTransparent": "透明背景",
  "ie.bgCustom": "自定义背景",
  "ie.pen": "画笔",
  "ie.eraser": "橡皮擦",
  "ie.text": "文本",
  "ie.shape": "形状",
  "ie.shapeStyle": "形状样式",
  "ie.arrowTool": "箭头",
  "ie.arrowStyle": "箭头样式",
  "ie.rect": "矩形",
  "ie.ellipse": "椭圆",
  "ie.triangle": "三角形",
  "ie.line": "直线",
  "ie.arrow": "单向箭头",
  "ie.doubleArrow": "双向箭头",
  "ie.dashedArrow": "虚线箭头",
  "ie.mosaic": "马赛克",
  "ie.undo": "撤销",
  "ie.redo": "重做",
  "ie.reset": "重置编辑",
  "ie.cancel": "取消",
  "ie.done": "完成",
  "ie.ok": "确定",
  "ie.size0": "细",
  "ie.size1": "中",
  "ie.size2": "粗",
  "ie.customColor": "自定义颜色",
  "ie.hex": "十六进制颜色值",
  "ie.emptyTitle": "开始自由涂鸦",
  "ie.emptyHint": "选择下方工具，在画板上绘制",
  "ie.emptyCanvas": "画板还是空的，先画点什么吧"
}, Ro = {
  "ui.text_box_content": "Text box content",
  "ui.type_here": "Type here…",
  "ui.resize_the_top_edge_of_the_text_box": "Resize the top edge of the text box",
  "ui.resize_the_bottom_edge_of_the_text_box": "Resize the bottom edge of the text box",
  "ui.resize_the_right_edge_of_the_text_box": "Resize the right edge of the text box",
  "ui.resize_the_left_edge_of_the_text_box": "Resize the left edge of the text box",
  "ui.resize_the_top_right_corner_of_the_text_box": "Resize the top-right corner of the text box",
  "ui.resize_the_top_left_corner_of_the_text_box": "Resize the top-left corner of the text box",
  "ui.resize_the_bottom_right_corner_of_the_text_box": "Resize the bottom-right corner of the text box",
  "ui.resize_the_bottom_left_corner_of_the_text_box": "Resize the bottom-left corner of the text box",
  "ui.ready_open_this_page_in_a_desktop_browser": "Ready. Open this page in a desktop browser.",
  "ui.choose_a_window_or_screen_in_the_browser_dialog": "Choose a window or screen in the browser dialog, then click Share.",
  "ui.screen_sharing_has_ended_you_can_select_a_screen": "Screen sharing has ended. You can select a screen again.",
  "ui.screen_connected_click_capture_annotate_to_create_an_image": "Screen connected. Click Capture & annotate to create an image.",
  "ui.sharing_permission_was_not_granted_try_again_and_allow": "Sharing permission was not granted. Try again and allow sharing. You may also need to enable screen recording for the browser in system settings.",
  "ui.cannot_read_the_screen_check_your_system_s_screen": "Cannot read the screen. Check your system's screen recording permission.",
  "ui.click_the_button_directly_on_this_page_to_start": "Click the button directly on this page to start sharing.",
  "ui.screen_selection_was_cancelled_you_can_try_again": "Screen selection was cancelled. You can try again.",
  "ui.sharing_stopped_existing_snapshots_are_still_available_to_download": "Sharing stopped. Existing snapshots are still available to download.",
  "ui.the_frame_is_not_ready_please_try_again_shortly": "The frame is not ready. Please try again shortly.",
  "ui.annotate_directly_on_the_selected_screenshot_area_then_save": "Annotate directly on the selected screenshot area, then save the image.",
  "ui.screen_capture_requires_https_or_localhost_and_a_compatible": "Screen capture requires HTTPS or localhost and a compatible desktop browser.",
  "ui.screen_capture_is_not_available": "Screen capture is not available in this environment. Please try again later.",
  "ui.screenshot_hide_window": "Screenshot with hidden window",
  "ui.screenshot_more": "More screenshot options",
  "ie.screenshot": "Screenshot",
  "ie.doodle": "Doodle",
  "ie.close": "Close",
  "ie.toolbar": "Editing toolbar",
  "ie.canvas": "Canvas, hold the left mouse button to draw",
  "ie.selectHint": "Drag to select an area, or click to capture the whole screen",
  "ie.background": "Canvas background",
  "ie.bgWhite": "White",
  "ie.bgTransparent": "Transparent",
  "ie.bgCustom": "Custom",
  "ie.pen": "Pen",
  "ie.eraser": "Eraser",
  "ie.text": "Text",
  "ie.shape": "Shape",
  "ie.shapeStyle": "Shape style",
  "ie.arrowTool": "Arrow",
  "ie.arrowStyle": "Arrow style",
  "ie.rect": "Rectangle",
  "ie.ellipse": "Ellipse",
  "ie.triangle": "Triangle",
  "ie.line": "Line",
  "ie.arrow": "Single arrow",
  "ie.doubleArrow": "Double arrow",
  "ie.dashedArrow": "Dashed arrow",
  "ie.mosaic": "Mosaic",
  "ie.undo": "Undo",
  "ie.redo": "Redo",
  "ie.reset": "Reset edits",
  "ie.cancel": "Cancel",
  "ie.done": "Done",
  "ie.ok": "OK",
  "ie.size0": "Thin",
  "ie.size1": "Medium",
  "ie.size2": "Thick",
  "ie.customColor": "Custom color",
  "ie.hex": "Hex color",
  "ie.emptyTitle": "Start doodling",
  "ie.emptyHint": "Pick a tool below and draw on the canvas",
  "ie.emptyCanvas": "The canvas is empty, draw something first"
}, Ot = { "zh-CN": tt, en: Ro }, Ke = N("zh-CN"), _o = T(() => ({ ...tt, ...Ot[Ke.value] }));
function Je(e, o = {}, a = Ke.value) {
  var C;
  return (((C = Ot[a]) == null ? void 0 : C[e]) ?? tt[e] ?? String(e ?? "")).replace(/\{(\w+)\}/g, (u, s) => {
    const l = o[s];
    return l === void 0 ? u : String(l);
  });
}
function $o(e) {
  Ke.value = String(e || "").startsWith("zh") ? "zh-CN" : "en";
}
function ve() {
  return { locale: Ke, copy: _o, t: Je };
}
const ce = (e) => `<g stroke-width="1.2">${e}</g>`, en = {
  // 16×16 设计稿图标，四周留 2 单位边距以对齐 24×24 图标的视觉大小
  pen: {
    viewBox: "-2 -2 20 20",
    markup: '<path stroke="none" fill="currentColor" d="M6.11759 14.6523L6.11684 14.6536C6.11617 14.6542 6.11533 14.6552 6.11471 14.6558C6.1135 14.6569 6.11228 14.658 6.11119 14.6589L6.09915 14.6709C6.09976 14.6701 6.10402 14.666 6.10926 14.6578C6.12216 14.6376 6.14827 14.5907 6.168 14.5115C6.20671 14.3557 6.23085 14.0377 6.0389 13.4996C5.7575 12.7105 6.04181 11.8755 6.60621 11.3722C7.1911 10.8508 8.07648 10.6802 8.95971 11.1911C9.34539 11.4142 9.62383 11.6852 9.79556 11.9972C9.96831 12.3115 10.0172 12.6398 9.98817 12.9497C9.93186 13.5492 9.58637 14.0849 9.28608 14.4318C8.94996 14.8201 8.38706 15.1671 7.84325 15.3654C7.56703 15.466 7.27272 15.5373 6.99295 15.5491C6.71892 15.5607 6.4106 15.5167 6.15687 15.3351C6.04882 15.2576 5.98139 15.1348 5.97403 15.002C5.96684 14.8699 6.0195 14.7411 6.11759 14.6523ZM8.51974 11.9516C7.97205 11.6348 7.49859 11.7524 7.19036 12.027C6.86181 12.32 6.71812 12.7896 6.86591 13.2045C7.09081 13.8352 7.10481 14.3132 7.03073 14.6645C7.18032 14.6492 7.35573 14.609 7.54237 14.541C7.98869 14.3783 8.4099 14.1024 8.62218 13.8571C8.87026 13.5705 9.0819 13.2041 9.11352 12.8678C9.12835 12.7099 9.10341 12.5618 9.02579 12.4206C8.94699 12.2774 8.79831 12.1128 8.51974 11.9516ZM14.6712 1.60021C15.2144 1.91451 15.5041 2.60826 15.2098 3.21416L15.2064 3.22161L10.9419 11.5981C10.9243 11.6326 10.9018 11.6644 10.8759 11.6931L10.7018 11.8861C10.583 12.0171 10.3971 12.0642 10.2304 12.0054C10.0636 11.9464 9.94847 11.7927 9.93833 11.6162C9.92719 11.4216 9.88683 11.1836 9.79791 10.9703C9.70926 10.7577 9.58396 10.5956 9.41948 10.5003C8.96623 10.2381 8.52256 10.2385 8.27814 10.3615C8.16289 10.4197 8.02812 10.4241 7.91064 10.3751L7.86115 10.3508L7.85922 10.3497C7.75335 10.289 7.67731 10.1862 7.64969 10.0673C7.62914 9.97831 7.63661 9.88542 7.6706 9.80216L7.71402 9.72251L12.9879 1.92447C13.3632 1.36787 14.1043 1.2734 14.6451 1.58599L14.6712 1.60021ZM14.2062 2.34629C14.0025 2.2285 13.7941 2.29786 13.7151 2.41473L13.7154 2.41574L8.97338 9.42642C9.27515 9.47096 9.57932 9.57853 9.85908 9.74036C10.1768 9.92423 10.3891 10.1943 10.5307 10.4697L14.4202 2.83039C14.4836 2.69968 14.438 2.47954 14.2316 2.36014L14.2062 2.34629Z"/><path clip-path="url(#ie-icon-pen-clip)" stroke-width="0.76121" d="M8.1121 0.725906C2.25014 0.334833 -1.26722 5.57287 1.41262 6.19829C4.76242 6.98006 8.7641 6.4671 7.27484 7.37075C-1.40303 12.6363 5.44787 14.7875 5.44787 14.7875"/><defs><clipPath id="ie-icon-pen-clip"><rect width="16" height="16"/></clipPath></defs>'
  },
  // 与 sprite 里的 common-icon-insert--eraser_16 同形，描边改为 currentColor，选中时能跟随变蓝
  eraser: {
    viewBox: "-2 -2 20 20",
    markup: '<g stroke-width="1"><path d="M5 7L2.20711 9.79289C1.81658 10.1834 1.81658 10.8166 2.20711 11.2071L4.5 13.5H6.5L9 11M5 7L11.5 0.5L15.5 4.5L9 11M5 7L9 11"/><path d="M0.5 15.5H15.5"/></g>'
  },
  text: ce('<rect x="3.5" y="3.5" width="17" height="17" rx="1.5"/><path d="M8 8h8M12 8v9"/>'),
  rect: ce('<rect x="3.5" y="6" width="17" height="12" rx="1"/>'),
  ellipse: ce('<ellipse cx="12" cy="12" rx="8.5" ry="6.5"/>'),
  triangle: ce('<path d="M12 4.5 20.5 19h-17Z"/>'),
  line: ce('<path d="M5 19 19 5"/>'),
  chevron: '<path d="m7 10 5 5 5-5"/>',
  arrow: ce('<path d="M5 19 19 5M10 5h9v9"/>'),
  doubleArrow: ce('<path d="M5 19 19 5M12 5h7v7M12 19H5v-7"/>'),
  dashedArrow: ce('<path d="m5 19 2-2m2.5-2.5 2-2M14 10l5-5M12 5h7v7"/>'),
  mosaic: {
    viewBox: "-2 -2 20 20",
    markup: '<g stroke="none" fill="currentColor" fill-opacity="0.3"><path d="M0.5 2.5C0.5 1.39543 1.39543 0.5 2.5 0.5H5.5V5.5H0.5V2.5Z"/><path d="M10.5 0.5H13.5C14.6046 0.5 15.5 1.39543 15.5 2.5V5.5H10.5V0.5Z"/><rect x="5.5" y="5.5" width="5" height="5"/><path d="M0.5 10.5H5.5V15.5H2.5C1.39543 15.5 0.5 14.6046 0.5 13.5V10.5Z"/><path d="M10.5 10.5H15.5V13.5C15.5 14.6046 14.6046 15.5 13.5 15.5H10.5V10.5Z"/></g><rect x="1" y="1" width="14" height="14" rx="1" stroke-width="1"/>'
  },
  reset: ce('<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>'),
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>'
}, tn = {
  name: "ToolIcon",
  props: { name: { type: String, required: !0 } },
  setup(e) {
    const o = T(() => en[e.name] || "");
    return {
      markup: T(() => o.value.markup ?? o.value),
      viewBox: T(() => o.value.viewBox || "0 0 24 24")
    };
  }
}, on = ["viewBox", "innerHTML"];
function nn(e, o, a, r, C, u) {
  return Q(), I("svg", {
    class: "ie-icon",
    viewBox: e.viewBox,
    "aria-hidden": "true",
    innerHTML: e.markup
  }, null, 8, on);
}
const ot = /* @__PURE__ */ le(tn, [["render", nn]]);
function xt(e) {
  const o = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(e || "").trim());
  if (!o) return null;
  let a = o[1];
  a.length === 3 && (a = a.split("").map((C) => C + C).join(""));
  const r = parseInt(a, 16);
  return { r: r >> 16 & 255, g: r >> 8 & 255, b: r & 255 };
}
function Mt({ r: e, g: o, b: a }) {
  return "#" + [e, o, a].map((r) => Math.round(r).toString(16).padStart(2, "0")).join("").toUpperCase();
}
function Le({ r: e, g: o, b: a }) {
  e /= 255, o /= 255, a /= 255;
  const r = Math.max(e, o, a), C = Math.min(e, o, a), u = r - C;
  let s = 0;
  return u && (r === e ? s = (o - a) / u % 6 : r === o ? s = (a - e) / u + 2 : s = (e - o) / u + 4, s = (s * 60 + 360) % 360), { h: s, s: r ? u / r : 0, v: r };
}
function sn({ h: e, s: o, v: a }) {
  const r = a * o, C = r * (1 - Math.abs(e / 60 % 2 - 1)), u = a - r, [s, l, h] = e < 60 ? [r, C, 0] : e < 120 ? [C, r, 0] : e < 180 ? [0, r, C] : e < 240 ? [0, C, r] : e < 300 ? [C, 0, r] : [r, 0, C];
  return { r: Math.round((s + u) * 255), g: Math.round((l + u) * 255), b: Math.round((h + u) * 255) };
}
const an = {
  name: "ColorPicker",
  props: { value: { type: String, default: "#FFFFFF" } },
  emits: ["confirm", "cancel"],
  setup(e, { emit: o }) {
    const a = He({ h: 0, s: 0, v: 1 }), r = He({ text: "" }), C = T(() => sn(a)), u = T(() => Mt(C.value));
    function s(p) {
      const D = xt(p) || { r: 255, g: 255, b: 255 };
      Object.assign(a, Le(D)), r.text = Mt(D);
    }
    ne(() => e.value, s, { immediate: !0 }), ne(u, (p) => r.text = p);
    function l(p, D) {
      const E = p.currentTarget, Y = E.getBoundingClientRect(), J = (f) => D(
        Math.max(0, Math.min(1, (f.clientX - Y.left) / Y.width)),
        Math.max(0, Math.min(1, (f.clientY - Y.top) / Y.height))
      );
      E.setPointerCapture(p.pointerId), J(p);
      const S = (f) => J(f), H = () => {
        E.removeEventListener("pointermove", S), E.removeEventListener("pointerup", H), E.removeEventListener("pointercancel", H);
      };
      E.addEventListener("pointermove", S), E.addEventListener("pointerup", H), E.addEventListener("pointercancel", H);
    }
    function h(p, D) {
      const E = Math.max(0, Math.min(255, Math.round(+D.target.value || 0)));
      Object.assign(a, Le({ ...C.value, [p]: E })), D.target.value = E;
    }
    function i() {
      const p = xt(r.text);
      p ? Object.assign(a, Le(p)) : r.text = u.value;
    }
    return {
      ...ve(),
      hex: u,
      rgb: C,
      hexDraft: r,
      areaStyle: T(() => ({ backgroundColor: `hsl(${a.h}, 100%, 50%)` })),
      cursorStyle: T(() => ({ left: a.s * 100 + "%", top: (1 - a.v) * 100 + "%" })),
      hueStyle: T(() => ({ left: a.h / 360 * 100 + "%" })),
      pickArea: (p) => l(p, (D, E) => {
        a.s = D, a.v = 1 - E;
      }),
      pickHue: (p) => l(p, (D) => {
        a.h = Math.min(359.9, D * 360);
      }),
      setRgb: h,
      setHex: i,
      confirm: () => o("confirm", u.value),
      cancel: () => o("cancel")
    };
  }
}, rn = { class: "ie-picker__row" }, ln = ["aria-label"], An = { class: "ie-picker__row" }, cn = ["value", "aria-label", "onChange"], dn = { class: "ie-picker__actions" };
function un(e, o, a, r, C, u) {
  return Q(), I("div", {
    class: "ie-picker",
    "data-preserve-text": "",
    onPointerdown: o[7] || (o[7] = Fe(() => {
    }, ["stop"]))
  }, [
    m("div", {
      class: "ie-picker__area",
      style: O(e.areaStyle),
      onPointerdown: o[0] || (o[0] = (...s) => e.pickArea && e.pickArea(...s))
    }, [
      m("span", {
        class: "ie-picker__cursor",
        style: O(e.cursorStyle)
      }, null, 4)
    ], 36),
    m("div", {
      class: "ie-picker__hue",
      onPointerdown: o[1] || (o[1] = (...s) => e.pickHue && e.pickHue(...s))
    }, [
      m("span", {
        class: "ie-picker__thumb",
        style: O(e.hueStyle)
      }, null, 4)
    ], 32),
    m("div", rn, [
      m("span", {
        class: "ie-picker__preview",
        style: O({ background: e.hex })
      }, null, 4),
      Yt(m("input", {
        "onUpdate:modelValue": o[2] || (o[2] = (s) => e.hexDraft.text = s),
        class: "ie-picker__hex",
        maxlength: "7",
        "aria-label": e.copy["ie.hex"],
        onChange: o[3] || (o[3] = (...s) => e.setHex && e.setHex(...s)),
        onKeydown: o[4] || (o[4] = Io((...s) => e.setHex && e.setHex(...s), ["enter"]))
      }, null, 40, ln), [
        [Ht, e.hexDraft.text]
      ])
    ]),
    m("div", An, [
      o[8] || (o[8] = m("span", { class: "ie-picker__label" }, "RGB", -1)),
      (Q(), I(j, null, te(["r", "g", "b"], (s) => m("input", {
        key: s,
        class: "ie-picker__rgb",
        type: "number",
        min: "0",
        max: "255",
        value: e.rgb[s],
        "aria-label": s.toUpperCase(),
        onChange: (l) => e.setRgb(s, l)
      }, null, 40, cn)), 64))
    ]),
    m("div", dn, [
      m("button", {
        type: "button",
        class: "ie-btn",
        onClick: o[5] || (o[5] = (...s) => e.cancel && e.cancel(...s))
      }, q(e.copy["ie.cancel"]), 1),
      m("button", {
        type: "button",
        class: "ie-btn ie-btn--primary",
        onClick: o[6] || (o[6] = (...s) => e.confirm && e.confirm(...s))
      }, q(e.copy["ie.ok"]), 1)
    ])
  ], 32);
}
const gn = /* @__PURE__ */ le(an, [["render", un]]), hn = ["#F5222D", "#FADB14", "#52C41A", "#1677FF", "#262626", "#FFFFFF"], Cn = [
  ["rect", "ie.rect"],
  ["ellipse", "ie.ellipse"],
  ["triangle", "ie.triangle"],
  ["line", "ie.line"]
], fn = [
  ["arrow", "ie.arrow"],
  ["doubleArrow", "ie.doubleArrow"],
  ["dashedArrow", "ie.dashedArrow"]
], Bn = {
  name: "EditorToolbar",
  components: { ToolIcon: ot, ColorPicker: gn, SvgIcon: Pt },
  props: { model: { type: Object, required: !0 }, showBackground: Boolean, doneDisabled: Boolean },
  emits: ["cancel", "done"],
  setup(e) {
    const { copy: o } = ve(), a = N(null), r = N(""), C = N(""), u = (B) => o.value[B], s = (B) => B.map(([b, P]) => ({ tool: b, icon: b, label: u(P) })), l = T(
      () => [
        {
          key: "shape",
          label: u("ie.shape"),
          styleLabel: u("ie.shapeStyle"),
          current: e.model.shapeTool,
          icon: e.model.shapeTool,
          options: s(Cn)
        },
        {
          key: "arrow",
          label: u("ie.arrowTool"),
          styleLabel: u("ie.arrowStyle"),
          current: e.model.arrowTool,
          icon: e.model.arrowTool,
          options: s(fn)
        }
      ].map((B) => ({ ...B, active: e.model.tool === B.current }))
    ), h = T(
      () => [
        ["white", "ie.bgWhite"],
        ["transparent", "ie.bgTransparent"],
        ["custom", "ie.bgCustom"]
      ].map(([B, b]) => ({ value: B, label: u(b) }))
    );
    function i(B) {
      C.value = "", r.value = r.value === B ? "" : B;
    }
    function p(B) {
      e.model.setTool(B), e.model.tool !== B && e.model.setTool(B), r.value = "";
    }
    function D(B) {
      r.value = "", B === "custom" ? C.value = "background" : e.model.background = B;
    }
    function E(B) {
      e.model.backgroundColor = B, e.model.background = "custom", C.value = "";
    }
    function Y(B) {
      e.model.setColor(B, "custom"), C.value = "";
    }
    function J(B) {
      a.value && !a.value.contains(B.target) && (r.value = "", C.value = "");
    }
    const S = N(null), H = N({});
    async function f() {
      await ge();
      const B = S.value, b = a.value, P = e.model.tool;
      if (!B || !b || !P) return;
      const K = b.querySelector(`[data-tool="${P}"]`);
      if (!K) return;
      const y = b.getBoundingClientRect(), z = K.getBoundingClientRect(), G = z.left - y.left + z.width / 2, W = Math.max(0, Math.min(y.width - B.offsetWidth, G - B.offsetWidth / 2));
      H.value = { marginLeft: Math.round(W) + "px" };
    }
    return ne(
      () => [e.model.tool, e.model.colorSource],
      f,
      { immediate: !0 }
    ), he(() => {
      document.addEventListener("pointerdown", J, !0), f();
    }), me(() => document.removeEventListener("pointerdown", J, !0)), {
      copy: o,
      root: a,
      optionsBar: S,
      optionsStyle: H,
      menu: r,
      picker: C,
      groups: l,
      backgrounds: h,
      colors: hn,
      toggleMenu: i,
      pickTool: p,
      pickBackground: D,
      confirmBackground: E,
      confirmColor: Y,
      /** 关闭菜单与取色器，返回是否有弹层被关闭 */
      closePopups: () => {
        const B = !!(r.value || C.value);
        return r.value = C.value = "", B;
      },
      mainTools: T(
        () => [
          ["pen", "ie.pen"],
          ["eraser", "ie.eraser"],
          ["text", "ie.text"]
        ].map(([B, b]) => ({ tool: B, label: u(b) }))
      ),
      backgroundLabel: T(() => {
        var B;
        return (B = h.value.find((b) => b.value === e.model.background)) == null ? void 0 : B.label;
      }),
      backgroundSwatch: T(
        () => e.model.background === "custom" ? { background: e.model.backgroundColor } : {}
      ),
      showOptions: T(() => !!e.model.tool),
      showColors: T(() => !["eraser", "mosaic"].includes(e.model.tool)),
      // 当前选中的是自定义颜色：ICON 显示该颜色；选预设色时恢复彩色渐变
      customColor: T(() => e.model.colorSource === "custom"),
      customSwatch: T(
        () => e.model.colorSource === "custom" ? { "--c": e.model.customColor } : {}
      ),
      // 取色器打开时带上次确认的自定义颜色，没有设置过时用当前颜色
      pickerValue: T(() => e.model.customColor || e.model.color)
    };
  }
}, pn = {
  ref: "root",
  class: "ie-toolbar-wrap",
  "data-preserve-text": ""
}, wn = ["aria-label"], mn = { class: "ie-anchor" }, vn = ["data-tip", "aria-label", "aria-expanded"], bn = {
  key: 0,
  class: "ie-menu",
  role: "menu"
}, Qn = ["aria-checked", "onClick"], En = ["data-tip", "aria-label", "aria-pressed", "data-tool", "onClick"], yn = ["data-tip", "aria-label", "aria-pressed", "data-tool", "onClick"], In = { class: "ie-anchor" }, kn = ["data-tip", "aria-label", "aria-expanded", "onClick"], xn = {
  key: 0,
  class: "ie-menu",
  role: "menu"
}, Mn = ["aria-checked", "onClick"], Dn = ["data-tip", "aria-label", "aria-pressed"], zn = ["disabled", "data-tip", "aria-label"], Pn = ["disabled", "data-tip", "aria-label"], Tn = ["disabled", "data-tip", "aria-label"], Sn = ["data-tip", "aria-label"], Yn = ["disabled", "data-tip", "aria-label"], Hn = ["aria-label", "aria-pressed", "onClick"], Fn = ["aria-label", "aria-pressed", "onClick"], Jn = { class: "ie-anchor" }, Kn = ["aria-label", "aria-pressed"];
function Zn(e, o, a, r, C, u) {
  const s = oe("ToolIcon"), l = oe("ColorPicker"), h = oe("SvgIcon");
  return Q(), I("div", pn, [
    m("div", {
      class: "ie-toolbar",
      role: "toolbar",
      "aria-label": e.copy["ie.toolbar"]
    }, [
      e.showBackground ? (Q(), I(j, { key: 0 }, [
        m("div", mn, [
          m("button", {
            type: "button",
            class: U(["ie-tool ie-tool--background", { open: e.menu === "background" }]),
            "data-tip": e.copy["ie.background"],
            "aria-label": e.copy["ie.background"],
            "aria-haspopup": "menu",
            "aria-expanded": e.menu === "background",
            onClick: o[0] || (o[0] = (i) => e.toggleMenu("background"))
          }, [
            m("span", {
              class: U(["ie-bg-swatch", "ie-bg-swatch--" + e.model.background]),
              style: O(e.backgroundSwatch)
            }, null, 6),
            Ye(q(e.backgroundLabel), 1),
            F(s, { name: "chevron" })
          ], 10, vn),
          e.menu === "background" ? (Q(), I("div", bn, [
            (Q(!0), I(j, null, te(e.backgrounds, (i) => (Q(), I("button", {
              key: i.value,
              type: "button",
              role: "menuitemradio",
              class: U(["ie-menu__item", { active: e.model.background === i.value }]),
              "aria-checked": e.model.background === i.value,
              onClick: (p) => e.pickBackground(i.value)
            }, [
              m("span", {
                class: U(["ie-bg-swatch", "ie-bg-swatch--" + i.value])
              }, null, 2),
              Ye(q(i.label), 1)
            ], 10, Qn))), 128))
          ])) : V("", !0),
          e.picker === "background" ? (Q(), se(l, {
            key: 1,
            class: "ie-popover ie-popover--background",
            value: e.model.backgroundColor,
            onConfirm: e.confirmBackground,
            onCancel: o[1] || (o[1] = (i) => e.picker = "")
          }, null, 8, ["value", "onConfirm"])) : V("", !0)
        ]),
        o[10] || (o[10] = m("span", { class: "ie-sep" }, null, -1))
      ], 64)) : V("", !0),
      (Q(!0), I(j, null, te(e.mainTools, (i) => (Q(), I("button", {
        key: i.tool,
        type: "button",
        class: U(["ie-tool", { active: e.model.tool === i.tool }]),
        "data-tip": i.label,
        "aria-label": i.label,
        "aria-pressed": e.model.tool === i.tool,
        "data-tool": i.tool,
        onClick: (p) => e.model.setTool(i.tool)
      }, [
        F(s, {
          name: i.tool
        }, null, 8, ["name"])
      ], 10, En))), 128)),
      (Q(!0), I(j, null, te(e.groups, (i) => (Q(), I(j, {
        key: i.key
      }, [
        m("button", {
          type: "button",
          class: U(["ie-tool", { active: i.active }]),
          "data-tip": i.label,
          "aria-label": i.label,
          "aria-pressed": i.active,
          "data-tool": i.active ? e.model.tool : i.current,
          onClick: (p) => e.model.setTool(i.current)
        }, [
          F(s, {
            name: i.icon
          }, null, 8, ["name"])
        ], 10, yn),
        m("div", In, [
          m("button", {
            type: "button",
            class: U(["ie-tool ie-tool--more", { open: e.menu === i.key }]),
            "data-tip": i.styleLabel,
            "aria-label": i.styleLabel,
            "aria-haspopup": "menu",
            "aria-expanded": e.menu === i.key,
            onClick: (p) => e.toggleMenu(i.key)
          }, [
            F(s, { name: "chevron" })
          ], 10, kn),
          e.menu === i.key ? (Q(), I("div", xn, [
            (Q(!0), I(j, null, te(i.options, (p) => (Q(), I("button", {
              key: p.tool,
              type: "button",
              role: "menuitemradio",
              class: U(["ie-menu__item", { active: i.current === p.tool }]),
              "aria-checked": i.current === p.tool,
              onClick: (D) => e.pickTool(p.tool)
            }, [
              F(s, {
                name: p.icon
              }, null, 8, ["name"]),
              Ye(q(p.label), 1)
            ], 10, Mn))), 128))
          ])) : V("", !0)
        ])
      ], 64))), 128)),
      m("button", {
        type: "button",
        class: U(["ie-tool", { active: e.model.tool === "mosaic" }]),
        "data-tip": e.copy["ie.mosaic"],
        "aria-label": e.copy["ie.mosaic"],
        "aria-pressed": e.model.tool === "mosaic",
        "data-tool": "mosaic",
        onClick: o[2] || (o[2] = (i) => e.model.setTool("mosaic"))
      }, [
        F(s, { name: "mosaic" })
      ], 10, Dn),
      o[11] || (o[11] = m("span", { class: "ie-sep" }, null, -1)),
      m("button", {
        type: "button",
        class: "ie-tool",
        disabled: !e.model.canUndo,
        "data-tip": e.copy["ie.undo"],
        "aria-label": e.copy["ie.undo"],
        onClick: o[3] || (o[3] = (...i) => e.model.undo && e.model.undo(...i))
      }, [
        F(h, {
          name: "common-icon-history--undo_16",
          size: 16
        })
      ], 8, zn),
      m("button", {
        type: "button",
        class: "ie-tool",
        disabled: !e.model.canRedo,
        "data-tip": e.copy["ie.redo"],
        "aria-label": e.copy["ie.redo"],
        onClick: o[4] || (o[4] = (...i) => e.model.redo && e.model.redo(...i))
      }, [
        F(h, {
          name: "common-icon-history--redo_16",
          size: 16
        })
      ], 8, Pn),
      m("button", {
        type: "button",
        class: "ie-tool",
        disabled: !e.model.canReset,
        "data-tip": e.copy["ie.reset"],
        "aria-label": e.copy["ie.reset"],
        onClick: o[5] || (o[5] = (...i) => e.model.clear && e.model.clear(...i))
      }, [
        F(s, { name: "reset" })
      ], 8, Tn),
      m("button", {
        type: "button",
        class: "ie-tool ie-tool--cancel",
        "data-tip": e.copy["ie.cancel"],
        "aria-label": e.copy["ie.cancel"],
        onClick: o[6] || (o[6] = (i) => e.$emit("cancel"))
      }, [
        F(s, { name: "close" })
      ], 8, Sn),
      m("button", {
        type: "button",
        class: "ie-tool ie-tool--done",
        disabled: e.doneDisabled,
        "data-tip": e.copy["ie.done"],
        "aria-label": e.copy["ie.done"],
        onClick: o[7] || (o[7] = (i) => e.$emit("done"))
      }, [
        F(s, { name: "check" })
      ], 8, Yn)
    ], 8, wn),
    e.showOptions ? (Q(), I("div", {
      key: 0,
      ref: "optionsBar",
      class: "ie-options",
      style: O(e.optionsStyle)
    }, [
      (Q(), I(j, null, te([0, 1, 2], (i) => m("button", {
        key: i,
        type: "button",
        class: U(["ie-size", { active: e.model.sizeLevel === i }]),
        "aria-label": e.copy["ie.size" + i],
        "aria-pressed": e.model.sizeLevel === i,
        onClick: (p) => e.model.sizeLevel = i
      }, [
        m("span", {
          style: O({ width: 6 + i * 3 + "px", height: 6 + i * 3 + "px" })
        }, null, 4)
      ], 10, Hn)), 64)),
      e.showColors ? (Q(), I(j, { key: 0 }, [
        o[12] || (o[12] = m("span", { class: "ie-sep" }, null, -1)),
        (Q(!0), I(j, null, te(e.colors, (i) => (Q(), I("button", {
          key: i,
          type: "button",
          class: U(["ie-color", { active: !e.customColor && e.model.color === i }]),
          style: O({ "--c": i }),
          "aria-label": i,
          "aria-pressed": !e.customColor && e.model.color === i,
          onClick: (p) => e.model.setColor(i)
        }, null, 14, Fn))), 128)),
        m("div", Jn, [
          m("button", {
            type: "button",
            class: U(["ie-color ie-color--custom", { active: e.customColor, "ie-color--custom-set": e.customColor }]),
            style: O(e.customSwatch),
            "aria-label": e.copy["ie.customColor"],
            "aria-pressed": e.customColor,
            onClick: o[8] || (o[8] = (i) => e.picker = e.picker === "color" ? "" : "color")
          }, null, 14, Kn),
          e.picker === "color" ? (Q(), se(l, {
            key: 0,
            class: "ie-popover ie-popover--color",
            value: e.pickerValue,
            onConfirm: e.confirmColor,
            onCancel: o[9] || (o[9] = (i) => e.picker = "")
          }, null, 8, ["value", "onConfirm"])) : V("", !0)
        ])
      ], 64)) : V("", !0)
    ], 4)) : V("", !0)
  ], 512);
}
const Gt = /* @__PURE__ */ le(Bn, [["render", Zn]]), Vn = {
  name: "TextBoxOverlay",
  props: { model: Object },
  setup(e) {
    const o = N(null), { copy: a } = ve(), r = {
      n: "top_edge",
      s: "bottom_edge",
      e: "right_edge",
      w: "left_edge",
      ne: "top_right_corner",
      nw: "top_left_corner",
      se: "bottom_right_corner",
      sw: "bottom_left_corner"
    }, C = T(
      () => Object.entries(r).map(([l, h]) => ({
        edge: l,
        className: "resize-" + l,
        label: a.value["ui.resize_the_" + h + "_of_the_text_box"],
        start: (i) => e.model.startResize(l, i)
      }))
    );
    async function u() {
      var l;
      await ge(), (l = o.value) == null || l.focus();
    }
    ne(
      () => e.model.textBox,
      (l) => {
        l && u();
      }
    ), he(u);
    function s(l) {
      l.key === "Escape" ? (l.preventDefault(), l.stopPropagation(), e.model.cancelText()) : l.key === "Enter" && (l.ctrlKey || l.metaKey) && !l.isComposing && (l.preventDefault(), e.model.commitText());
    }
    return { input: o, copy: a, handles: C, keyDown: s };
  }
}, Un = ["aria-label", "placeholder"], Nn = ["aria-label", "onPointerdown"];
function On(e, o, a, r, C, u) {
  return e.model.textBox ? (Q(), I("div", {
    key: 0,
    class: "text-editor",
    style: O(e.model.boxStyle)
  }, [
    Yt(m("textarea", {
      ref: "input",
      "onUpdate:modelValue": o[0] || (o[0] = (s) => e.model.textDraft = s),
      style: O(e.model.textStyle),
      "aria-label": e.copy["ui.text_box_content"],
      placeholder: e.copy["ui.type_here"],
      spellcheck: "false",
      onKeydown: o[1] || (o[1] = (...s) => e.keyDown && e.keyDown(...s))
    }, null, 44, Un), [
      [Ht, e.model.textDraft]
    ]),
    (Q(!0), I(j, null, te(e.handles, (s) => (Q(), I("button", {
      key: s.edge,
      type: "button",
      class: U(["resize-handle", s.className]),
      "aria-label": s.label,
      onPointerdown: s.start,
      onPointermove: o[2] || (o[2] = (...l) => e.model.moveResize && e.model.moveResize(...l)),
      onPointerup: o[3] || (o[3] = (...l) => e.model.endResize && e.model.endResize(...l)),
      onPointercancel: o[4] || (o[4] = (...l) => e.model.endResize && e.model.endResize(...l)),
      onLostpointercapture: o[5] || (o[5] = (...l) => e.model.endResize && e.model.endResize(...l))
    }, null, 42, Nn))), 128))
  ], 4)) : V("", !0);
}
const Gn = /* @__PURE__ */ le(Vn, [["render", On]]), Wn = {
  name: "DrawingSurface",
  components: { TextBoxOverlay: Gn },
  props: { model: { type: Object, required: !0 } },
  setup(e) {
    const o = N(null);
    let a;
    const r = N(!1), C = He({ x: 0, y: 0 });
    function u(s) {
      if (!e.model.brushCursorSize) {
        r.value = !1;
        return;
      }
      const l = o.value.getBoundingClientRect();
      C.x = s.clientX - l.left, C.y = s.clientY - l.top, r.value = !0;
    }
    return he(() => {
      e.model.attachCanvas(o.value), typeof ResizeObserver < "u" && (a = new ResizeObserver((s) => {
        var h;
        const l = (h = s[s.length - 1]) == null ? void 0 : h.contentRect.width;
        l && (e.model.viewWidth = l);
      }), a.observe(o.value));
    }), me(() => a == null ? void 0 : a.disconnect()), {
      canvas: o,
      ...ve(),
      brushVisible: r,
      onBrushMove: u,
      handles: ["nw", "n", "ne", "e", "se", "s", "sw", "w"],
      brushStyle: T(() => ({
        left: C.x + "px",
        top: C.y + "px",
        width: e.model.brushCursorSize + "px",
        height: e.model.brushCursorSize + "px"
      }))
    };
  }
}, Ln = ["aria-label"], jn = ["onPointerdown"], qn = ["onPointerdown"];
function Xn(e, o, a, r, C, u) {
  const s = oe("TextBoxOverlay");
  return Q(), I("div", {
    class: U(["vue-canvasframe ie-surface", {
      "transparent-frame": !e.model.hasBackground && e.model.background === "transparent",
      "ie-surface--idle": !e.model.tool,
      "ie-surface--brush": e.model.brushCursorSize > 0,
      "ie-surface--grab": e.model.hoverShape
    }]),
    onPointermove: o[15] || (o[15] = (...l) => e.onBrushMove && e.onBrushMove(...l)),
    onPointerleave: o[16] || (o[16] = (l) => e.brushVisible = !1),
    onPointerenter: o[17] || (o[17] = (...l) => e.onBrushMove && e.onBrushMove(...l))
  }, [
    m("canvas", {
      ref: "canvas",
      "aria-label": e.copy["ie.canvas"],
      onPointerdown: o[0] || (o[0] = (...l) => e.model.pointerDown && e.model.pointerDown(...l)),
      onPointermove: o[1] || (o[1] = (...l) => e.model.pointerMove && e.model.pointerMove(...l)),
      onPointerup: o[2] || (o[2] = (...l) => e.model.finish && e.model.finish(...l)),
      onPointercancel: o[3] || (o[3] = (...l) => e.model.finish && e.model.finish(...l)),
      onLostpointercapture: o[4] || (o[4] = (...l) => e.model.finish && e.model.finish(...l)),
      onPointerleave: o[5] || (o[5] = (l) => e.model.hoverShape = !1),
      onDblclick: o[6] || (o[6] = (...l) => e.model.editTextAt && e.model.editTextAt(...l))
    }, null, 40, Ln),
    e.model.selection && !e.model.selection.segment ? (Q(), I("div", {
      key: 0,
      class: "ie-shape-frame",
      style: O(e.model.selection.frame)
    }, [
      (Q(!0), I(j, null, te(e.handles, (l) => (Q(), I("span", {
        key: l,
        class: U(["ie-shape-handle", "ie-shape-handle--" + l]),
        onPointerdown: (h) => e.model.startShapeResize(l, h),
        onPointermove: o[7] || (o[7] = (...h) => e.model.moveShapeDrag && e.model.moveShapeDrag(...h)),
        onPointerup: o[8] || (o[8] = (...h) => e.model.finish && e.model.finish(...h)),
        onPointercancel: o[9] || (o[9] = (...h) => e.model.finish && e.model.finish(...h)),
        onLostpointercapture: o[10] || (o[10] = (...h) => e.model.finish && e.model.finish(...h))
      }, null, 42, jn))), 128))
    ], 4)) : V("", !0),
    e.model.selection && e.model.selection.segment ? (Q(!0), I(j, { key: 1 }, te(e.model.selection.handles, (l) => (Q(), I("span", {
      key: l.name,
      class: "ie-shape-handle ie-shape-handle--point",
      style: O(l.style),
      onPointerdown: (h) => e.model.startShapeResize(l.name, h),
      onPointermove: o[11] || (o[11] = (...h) => e.model.moveShapeDrag && e.model.moveShapeDrag(...h)),
      onPointerup: o[12] || (o[12] = (...h) => e.model.finish && e.model.finish(...h)),
      onPointercancel: o[13] || (o[13] = (...h) => e.model.finish && e.model.finish(...h)),
      onLostpointercapture: o[14] || (o[14] = (...h) => e.model.finish && e.model.finish(...h))
    }, null, 44, qn))), 128)) : V("", !0),
    F(s, { model: e.model }, null, 8, ["model"]),
    e.model.brushCursorSize > 0 && e.brushVisible ? (Q(), I("span", {
      key: 2,
      class: "ie-brush-cursor",
      style: O(e.brushStyle)
    }, null, 4)) : V("", !0)
  ], 34);
}
const Wt = /* @__PURE__ */ le(Wn, [["render", Xn]]), Rn = "data:image/png;base64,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", _n = {
  name: "DrawingDialog",
  components: { EditorToolbar: Gt, DrawingSurface: Wt, ToolIcon: ot },
  props: { open: Boolean, resetToken: Number },
  emits: ["close", "save"],
  setup(e, { emit: o }) {
    const a = N(null), r = N(null), C = N(null), u = N(null), s = Jt(), l = Kt(s, C, { clipDrawing: !1, handlesOnly: !0 }), h = ve();
    let i;
    const p = Zt(r, () => ({ width: s.canvasWidth, height: s.canvasHeight }), {
      x: 16,
      y: 0,
      bottom: 68,
      maxWidth: Ut,
      maxHeight: () => Nt(a.value)
    });
    he(() => i = s.bindDocument()), me(() => i == null ? void 0 : i()), ne(
      () => e.open,
      async (B) => {
        await ge(), s.active = B, B && !a.value.open ? (a.value.showModal(), await ge(), p.update()) : !B && a.value.open && a.value.close();
      }
    ), ne(
      () => e.resetToken,
      () => {
        s.setSource(), l.reset();
      },
      { immediate: !0 }
    );
    const D = T(() => ({ width: p.size.value.width + "px", height: p.size.value.height + "px" })), E = T(() => {
      const B = l.selection.value || { width: s.canvasWidth, height: s.canvasHeight };
      return `${B.width} x ${B.height}px`;
    }), Y = T(() => s.isEmpty && !s.drawing && !s.textDraft.trim());
    function J() {
      s.finish(), s.cancelText(), o("close");
    }
    function S(B) {
      var b;
      if (B.preventDefault(), s.textBox) s.cancelText();
      else {
        if ((b = u.value) != null && b.closePopups()) return;
        s.clearSelection() || J();
      }
    }
    function H() {
      const B = s.snapshot();
      if (s.isEmpty)
        return s.toast("ie.emptyCanvas"), null;
      const b = l.selection.value;
      return b ? Ft(B, b) : B;
    }
    function f() {
      const B = H();
      B && o("save", B);
    }
    return {
      ...h,
      dialog: a,
      body: r,
      stage: C,
      toolbar: u,
      editor: s,
      region: l,
      stageStyle: D,
      dimensions: E,
      saveDisabled: Y,
      handles: ["nw", "n", "ne", "e", "se", "s", "sw", "w"],
      edges: ["top", "right", "bottom", "left"],
      emptyArt: Rn,
      showEmpty: T(() => s.isEmpty && !s.drawing && !s.textBox),
      close: J,
      escape: S,
      save: f
    };
  }
}, $n = ["aria-label"], es = { class: "ie-head" }, ts = { class: "ie-meta" }, os = ["aria-label"], ns = {
  ref: "body",
  class: "ie-body ie-body--doodle"
}, ss = {
  key: 0,
  class: "ie-empty",
  "aria-hidden": "true"
}, is = ["src"], as = {
  key: 1,
  class: "ie-shade",
  "aria-hidden": "true"
}, rs = ["data-drag"], ls = { class: "ie-dock" }, As = {
  key: 0,
  class: "ie-toast",
  role: "status"
};
function cs(e, o, a, r, C, u) {
  const s = oe("ToolIcon"), l = oe("DrawingSurface"), h = oe("EditorToolbar");
  return Q(), I("dialog", {
    ref: "dialog",
    class: "ie-dialog vue-drawing-dialog",
    "aria-label": e.copy["ie.doodle"],
    onCancel: o[5] || (o[5] = (...i) => e.escape && e.escape(...i))
  }, [
    m("div", es, [
      m("h2", null, q(e.copy["ie.doodle"]), 1),
      m("span", ts, q(e.dimensions), 1),
      m("button", {
        type: "button",
        class: "ie-close",
        "aria-label": e.copy["ie.close"],
        onClick: o[0] || (o[0] = (...i) => e.close && e.close(...i))
      }, [
        F(s, { name: "close" })
      ], 8, os)
    ]),
    m("div", ns, [
      m("div", {
        ref: "stage",
        class: "ie-stage ie-stage--doodle",
        style: O(e.stageStyle),
        onPointerdown: o[1] || (o[1] = (...i) => e.region.pointerDown && e.region.pointerDown(...i)),
        onPointermove: o[2] || (o[2] = (...i) => e.region.pointerMove && e.region.pointerMove(...i)),
        onPointerup: o[3] || (o[3] = (...i) => e.region.pointerUp && e.region.pointerUp(...i)),
        onPointercancel: o[4] || (o[4] = (...i) => e.region.pointerUp && e.region.pointerUp(...i))
      }, [
        F(l, { model: e.editor }, null, 8, ["model"]),
        e.showEmpty ? (Q(), I("div", ss, [
          m("img", {
            class: "ie-empty__art",
            src: e.emptyArt,
            alt: ""
          }, null, 8, is),
          m("strong", null, q(e.copy["ie.emptyTitle"]), 1),
          m("span", null, q(e.copy["ie.emptyHint"]), 1)
        ])) : V("", !0),
        e.region.selection.value ? (Q(), I("div", as, [
          m("div", {
            class: "ie-shade__hole",
            style: O(e.region.frameStyle.value)
          }, null, 4)
        ])) : V("", !0),
        e.region.selection.value ? (Q(), I("div", {
          key: 2,
          class: "ie-selection",
          style: O(e.region.frameStyle.value)
        }, [
          !e.editor.textBox && !e.region.full.value ? (Q(!0), I(j, { key: 0 }, te(e.edges, (i) => (Q(), I("span", {
            key: i,
            class: U(["ie-selection__edge", "ie-selection__edge--" + i]),
            "data-drag": "move"
          }, null, 2))), 128)) : V("", !0),
          (Q(!0), I(j, null, te(e.editor.textBox ? [] : e.handles, (i) => (Q(), I("span", {
            key: i,
            class: U(["ie-handle", "ie-handle--" + i]),
            "data-drag": i
          }, null, 10, rs))), 128))
        ], 4)) : V("", !0)
      ], 36),
      m("div", ls, [
        F(h, {
          ref: "toolbar",
          model: e.editor,
          "show-background": "",
          "done-disabled": e.saveDisabled,
          onCancel: e.close,
          onDone: e.save
        }, null, 8, ["model", "done-disabled", "onCancel", "onDone"])
      ])
    ], 512),
    e.editor.toastKey ? (Q(), I("div", As, q(e.t(e.editor.toastKey, e.editor.toastParams)), 1)) : V("", !0)
  ], 40, $n);
}
const ds = /* @__PURE__ */ le(_n, [["render", cs]]), us = {
  name: "ScreenshotDialog",
  components: { EditorToolbar: Gt, DrawingSurface: Wt, ToolIcon: ot },
  props: { open: Boolean, source: Object },
  emits: ["close", "save"],
  setup(e, { emit: o }) {
    const a = N(null), r = N(null), C = N(null), u = N(null), s = Jt({ tool: null, toggleTools: !0 }), l = ve(), h = Kt(s, C), i = Zt(r, () => ({ width: s.canvasWidth, height: s.canvasHeight }), {
      x: 24,
      y: 0,
      // 顶部 6px 给全选时伸出舞台的边框/手柄留位，底部 68px 给工具栏（间距 12 + 高度 44 + 内边距 12）；
      // 二级工具栏浮在一级工具栏上方，不占高度
      bottom: 74,
      maxWidth: Ut,
      maxHeight: () => Nt(a.value)
    });
    let p;
    he(() => p = s.bindDocument()), me(() => p == null ? void 0 : p()), ne(
      () => e.source,
      (y) => {
        y && (s.setSource(y), h.reset(), ge(i.update));
      },
      { immediate: !0 }
    ), ne(
      () => e.open,
      async (y) => {
        await ge(), s.active = y && !!h.selection.value, y && !a.value.open ? (a.value.showModal(), await ge(), i.update()) : !y && a.value.open && a.value.close();
      }
    );
    const D = T(() => !!h.selection.value), E = T(() => ({ width: i.size.value.width + "px", height: i.size.value.height + "px" })), Y = T(() => {
      const y = h.selection.value || { width: s.canvasWidth, height: s.canvasHeight };
      return `${y.width} x ${y.height}px`;
    });
    function J() {
      const y = h.selection.value;
      return y ? Ft(s.snapshot(), y) : null;
    }
    function S() {
      o("close");
    }
    function H(y) {
      var z;
      if (y.preventDefault(), s.textBox) s.cancelText();
      else {
        if ((z = u.value) != null && z.closePopups()) return;
        if (s.clearSelection()) return;
        S();
      }
    }
    function f() {
      const y = J();
      y && o("save", y);
    }
    function B(y) {
      s.editTextAt(y) || !s.tool && h.selection.value && y.target.closest(".ie-selection") && f();
    }
    const b = T(() => !s.textBox), P = T(() => !s.tool && !s.textBox && !h.full.value), K = T(() => !!s.tool && !s.textBox && !h.full.value);
    return {
      ...l,
      dialog: a,
      body: r,
      stage: C,
      toolbar: u,
      editor: s,
      region: h,
      stageStyle: E,
      resizable: b,
      movable: P,
      edgeMovable: K,
      edges: ["top", "right", "bottom", "left"],
      toolbarVisible: D,
      dimensions: Y,
      handles: ["nw", "n", "ne", "e", "se", "s", "sw", "w"],
      close: S,
      escape: H,
      save: f,
      doubleClick: B
    };
  }
}, gs = ["aria-label"], hs = { class: "ie-head" }, Cs = { class: "ie-meta" }, fs = ["aria-label"], Bs = {
  ref: "body",
  class: "ie-body ie-body--capture"
}, ps = {
  key: 0,
  class: "ie-shade",
  "aria-hidden": "true"
}, ws = {
  key: 0,
  class: "ie-selection__move",
  "data-drag": "move"
}, ms = ["data-drag"], vs = { class: "ie-dock" }, bs = {
  key: 0,
  class: "ie-toast",
  role: "status"
};
function Qs(e, o, a, r, C, u) {
  const s = oe("ToolIcon"), l = oe("DrawingSurface"), h = oe("EditorToolbar");
  return Q(), I("dialog", {
    ref: "dialog",
    class: "ie-dialog vue-capture-dialog",
    "aria-label": e.copy["ie.screenshot"],
    onCancel: o[6] || (o[6] = (...i) => e.escape && e.escape(...i))
  }, [
    m("div", hs, [
      m("h2", null, q(e.copy["ie.screenshot"]), 1),
      m("span", Cs, q(e.dimensions), 1),
      m("button", {
        type: "button",
        class: "ie-close",
        "aria-label": e.copy["ie.close"],
        onClick: o[0] || (o[0] = (...i) => e.close && e.close(...i))
      }, [
        F(s, { name: "close" })
      ], 8, fs)
    ]),
    m("div", Bs, [
      m("div", {
        ref: "stage",
        class: U(["ie-stage", {
          "ie-stage--selecting": e.region.dragging.value || e.region.full.value && !e.editor.tool && e.editor.isEmpty && !e.editor.textBox
        }]),
        style: O(e.stageStyle),
        onPointerdown: o[1] || (o[1] = (...i) => e.region.pointerDown && e.region.pointerDown(...i)),
        onPointermove: o[2] || (o[2] = (...i) => e.region.pointerMove && e.region.pointerMove(...i)),
        onPointerup: o[3] || (o[3] = (...i) => e.region.pointerUp && e.region.pointerUp(...i)),
        onPointercancel: o[4] || (o[4] = (...i) => e.region.pointerUp && e.region.pointerUp(...i)),
        onDblclick: o[5] || (o[5] = (...i) => e.doubleClick && e.doubleClick(...i))
      }, [
        F(l, { model: e.editor }, null, 8, ["model"]),
        e.region.selection.value ? (Q(), I("div", ps, [
          m("div", {
            class: "ie-shade__hole",
            style: O(e.region.frameStyle.value)
          }, null, 4)
        ])) : V("", !0),
        e.region.selection.value ? (Q(), I("div", {
          key: 1,
          class: "ie-selection",
          style: O(e.region.frameStyle.value)
        }, [
          e.movable ? (Q(), I("div", ws)) : V("", !0),
          e.edgeMovable ? (Q(!0), I(j, { key: 1 }, te(e.edges, (i) => (Q(), I("span", {
            key: i,
            class: U(["ie-selection__edge", "ie-selection__edge--" + i]),
            "data-drag": "move"
          }, null, 2))), 128)) : V("", !0),
          (Q(!0), I(j, null, te(e.resizable ? e.handles : [], (i) => (Q(), I("span", {
            key: i,
            class: U(["ie-handle", "ie-handle--" + i]),
            "data-drag": i
          }, null, 10, ms))), 128))
        ], 4)) : V("", !0)
      ], 38),
      m("div", vs, [
        e.toolbarVisible ? (Q(), se(h, {
          key: 0,
          ref: "toolbar",
          model: e.editor,
          onCancel: e.close,
          onDone: e.save
        }, null, 8, ["model", "onCancel", "onDone"])) : V("", !0)
      ])
    ], 512),
    e.editor.toastKey ? (Q(), I("div", bs, q(e.t(e.editor.toastKey, e.editor.toastParams)), 1)) : V("", !0)
  ], 40, gs);
}
const Es = /* @__PURE__ */ le(us, [["render", Qs]]);
let Re = !1, _e = null, $e = null;
function Dt(e) {
  _e = e;
}
function et(e) {
  const o = $e;
  $e = null, Re = !1, o == null || o(e);
}
function Lt(e) {
  if (!_e || Re) return Promise.resolve(null);
  Re = !0;
  const o = new Promise((a) => $e = a);
  return e(_e), o;
}
function Ks() {
  return Lt((e) => e.openDoodle());
}
function Zs(e, o) {
  return Lt((a) => {
    var C, u;
    const r = (C = e == null ? void 0 : e.docApp) == null ? void 0 : C.System;
    if (!(r != null && r.startScreenCapture)) {
      (u = a.reportCaptureError) == null || u.call(a, "UNAVAILABLE"), et(null);
      return;
    }
    a.captureScreen(r, o).then((s) => {
      s || et(null);
    });
  });
}
async function Vs(e) {
  var r;
  const o = (r = e == null ? void 0 : e.docApp) == null ? void 0 : r.System, a = o == null ? void 0 : o.supportScreenCaptureHiddenApp;
  if (typeof a != "function") return !1;
  try {
    return !!await a.call(o);
  } catch {
    return !1;
  }
}
function Us(e, o) {
  var r, C, u;
  if (!o) return !1;
  const a = o.replace(/^data:[^,]*,/, "");
  try {
    return (u = (C = (r = e.docApp) == null ? void 0 : r.Document) == null ? void 0 : C.insertBase64Image) == null || u.call(C, a), !0;
  } catch {
    return !1;
  }
}
const ys = { class: "image-editor-host" }, Ns = /* @__PURE__ */ we({
  __name: "ImageEditorHost",
  setup(e) {
    const { locale: o } = Tt(), a = ko();
    ne(o, (f) => $o(f), { immediate: !0 });
    const r = N(!1), C = N(0), u = N(!1), s = qe(null), l = {
      UNSUPPORTED: "ui.screen_capture_requires_https_or_localhost_and_a_compatible",
      CANCELLED: "ui.screen_selection_was_cancelled_you_can_try_again",
      PERMISSION_DENIED: "ui.sharing_permission_was_not_granted_try_again_and_allow",
      CAPTURE_FAILED: "ui.cannot_read_the_screen_check_your_system_s_screen",
      INVALID_STATE: "ui.click_the_button_directly_on_this_page_to_start",
      NOT_READY: "ui.the_frame_is_not_ready_please_try_again_shortly",
      // 内核未提供 System API（如旧版内核）时的内部错误码
      UNAVAILABLE: "ui.screen_capture_is_not_available"
    };
    function h(f) {
      et(f ? f.toDataURL("image/png") : null);
    }
    function i() {
      r.value = !1, h(null);
    }
    function p(f) {
      r.value = !1, h(f);
    }
    function D() {
      u.value = !1, h(null);
    }
    function E(f) {
      u.value = !1, h(f);
    }
    function Y(f) {
      const B = f == null ? void 0 : f.code;
      return typeof B == "string" ? B : "";
    }
    function J(f) {
      const B = f == null ? void 0 : f.message;
      return typeof B == "string" ? B : "";
    }
    function S(f, B = "") {
      const b = l[f];
      a.warning(b ? Je(b) : B);
    }
    async function H(f, B) {
      try {
        const b = await f.startScreenCapture(B), P = await No(b);
        return s.value = xo(P), u.value = !0, !0;
      } catch (b) {
        return S(Y(b), J(b)), !1;
      }
    }
    return he(
      () => Dt({
        openDoodle: () => {
          C.value++, r.value = !0;
        },
        captureScreen: H,
        reportCaptureError: S
      })
    ), me(() => {
      Dt(null);
    }), (f, B) => (Q(), I("div", ys, [
      F(ds, {
        open: r.value,
        "reset-token": C.value,
        onClose: i,
        onSave: p
      }, null, 8, ["open", "reset-token"]),
      F(Es, {
        open: u.value,
        source: s.value,
        onClose: D,
        onSave: E
      }, null, 8, ["open", "source"])
    ]));
  }
}), Is = ["onMousedown"], ks = /* @__PURE__ */ we({
  __name: "DropdownPopoverList",
  props: {
    options: {},
    disabled: { type: Boolean, default: !1 },
    show: { type: Boolean },
    placement: { default: "bottom-start" },
    trigger: { default: "click" },
    to: { type: [Boolean, String], default: "body" },
    maxHeight: { default: 300 },
    maxWidth: { default: 200 },
    showChecked: { type: Boolean, default: !1 },
    space: {}
  },
  emits: ["update:show", "select", "clickoutside"],
  setup(e, { emit: o }) {
    const a = e, r = o, C = {
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    };
    function u(h) {
      a.disabled || r("update:show", h);
    }
    function s() {
      a.disabled || r("clickoutside");
    }
    function l(h) {
      a.disabled || (r("select", h.value), r("update:show", !1));
    }
    return (h, i) => {
      const p = oe("n-icon"), D = oe("n-config-provider");
      return Q(), I("div", null, [
        F(D, { "theme-overrides": C }, {
          default: $(() => [
            F(ee(St), {
              show: e.show && !e.disabled,
              disabled: e.disabled,
              trigger: e.trigger,
              placement: e.placement,
              "show-arrow": !1,
              style: O({ maxWidth: e.maxWidth + "px" }),
              "onUpdate:show": u,
              onClickoutside: s,
              to: e.to,
              space: e.space
            }, {
              trigger: $(() => [
                ye(h.$slots, "default")
              ]),
              default: $(() => [
                F(ee(Eo), { "max-height": e.maxHeight }, {
                  default: $(() => [
                    (Q(!0), I(j, null, te(e.options, (E) => (Q(), I("div", {
                      key: E.value,
                      class: U(["global-basic-display-text global-menu-list-item", { active: E.checked && !E.multiCheck }]),
                      onMousedown: Fe((Y) => l(E), ["prevent"])
                    }, [
                      e.showChecked ? (Q(), se(p, {
                        key: 0,
                        size: "16"
                      }, {
                        default: $(() => [
                          E.checked ? (Q(), se(ee(zo), { key: 0 })) : V("", !0)
                        ]),
                        _: 2
                      }, 1024)) : V("", !0),
                      m("span", null, [
                        ye(h.$slots, "option", {
                          item: E,
                          checked: E.checked
                        })
                      ])
                    ], 42, Is))), 128))
                  ]),
                  _: 3
                }, 8, ["max-height"]),
                ye(h.$slots, "footer")
              ]),
              _: 3
            }, 8, ["show", "disabled", "trigger", "placement", "style", "to", "space"])
          ]),
          _: 3
        })
      ]);
    };
  }
}), xs = { class: "screenshot-split" }, Ms = ["aria-label"], Ds = /* @__PURE__ */ we({
  __name: "ScreenshotSplitButton",
  props: {
    label: {},
    iconName: {},
    iconSize: { default: 24 },
    disabled: { type: Boolean, default: !1 },
    supportHiddenApp: { type: Boolean, default: !1 }
  },
  emits: ["capture"],
  setup(e, { emit: o }) {
    const a = e, r = o, C = N(!1), u = T(() => [
      { value: "hidden", label: Je("ui.screenshot_hide_window") }
    ]);
    function s(h) {
      a.disabled || (C.value = !1, r("capture", h));
    }
    function l(h) {
      h === "hidden" && s({ hideHostUI: !0 });
    }
    return (h, i) => {
      const p = oe("n-icon");
      return e.supportHiddenApp ? (Q(), se(ks, {
        key: 0,
        show: C.value,
        options: u.value,
        disabled: e.disabled,
        placement: "bottom-start",
        "onUpdate:show": i[1] || (i[1] = (D) => C.value = D),
        onSelect: l
      }, {
        option: $(({ item: D }) => [
          m("span", null, q(D.label), 1)
        ]),
        default: $(() => [
          m("span", xs, [
            m("span", {
              class: "screenshot-split__main",
              onClick: i[0] || (i[0] = Fe((D) => s({ hideHostUI: !1 }), ["stop"]))
            }, [
              F(Xe, {
                label: e.label,
                "icon-name": e.iconName,
                "icon-size": e.iconSize,
                disabled: e.disabled
              }, null, 8, ["label", "icon-name", "icon-size", "disabled"])
            ]),
            m("span", {
              class: U(["screenshot-split__arrow", { "is-disabled": e.disabled }]),
              role: "button",
              "aria-label": ee(Je)("ui.screenshot_more")
            }, [
              F(p, { size: "12" }, {
                default: $(() => [
                  F(ee(je))
                ]),
                _: 1
              })
            ], 10, Ms)
          ])
        ]),
        _: 1
      }, 8, ["show", "options", "disabled"])) : (Q(), I("span", {
        key: 1,
        class: "screenshot-split__main",
        onClick: i[2] || (i[2] = Fe((D) => s({ hideHostUI: !1 }), ["stop"]))
      }, [
        F(Xe, {
          label: e.label,
          "icon-name": e.iconName,
          "icon-size": e.iconSize,
          disabled: e.disabled
        }, null, 8, ["label", "icon-name", "icon-size", "disabled"])
      ]));
    };
  }
}), Os = /* @__PURE__ */ le(Ds, [["__scopeId", "data-v-14949ac6"]]), zs = [
  { id: "circleArea", icon: "01-circle-area", width: 49, height: 14, latex: "A = \\pi r^2" },
  { id: "binomialTheorem", icon: "02-binomial-theorem", width: 158, height: 39, latex: "(x + a)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k a^{n-k}" },
  { id: "binomialExpansion", icon: "03-binomial-expansion", width: 231, height: 31, latex: "(1 + x)^n = 1 + \\frac{nx}{1!} + \\frac{n(n-1)x^2}{2!} + \\cdots" },
  { id: "pythagoreanTheorem", icon: "04-pythagorean-theorem", width: 72, height: 14, latex: "a^2 + b^2 = c^2" },
  { id: "quadraticFormula", icon: "05-quadratic-formula", width: 125, height: 32, latex: "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}" },
  { id: "taylorExpansion", icon: "06-taylor-expansion", width: 280, height: 31, latex: "e^x = 1 + \\frac{x}{1!} + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\cdots, \\quad -\\infty < x < \\infty" },
  { id: "trigIdentity1", icon: "07-trigonometric-identity-1", width: 216, height: 29, latex: "\\sin \\alpha \\pm \\sin \\beta = 2 \\sin \\frac{\\alpha \\pm \\beta}{2} \\cos \\frac{\\alpha \\mp \\beta}{2}" },
  { id: "trigIdentity2", icon: "08-trigonometric-identity-2", width: 220, height: 29, latex: "\\cos \\alpha + \\cos \\beta = 2 \\cos \\frac{\\alpha + \\beta}{2} \\cos \\frac{\\alpha - \\beta}{2}" },
  { id: "sineRule", icon: "09-sine-rule", width: 177, height: 29, latex: "\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R" },
  { id: "cosineRule", icon: "10-cosine-rule", width: 141, height: 14, latex: "c^2 = a^2 + b^2 - 2ab \\cos C" },
  { id: "calculusTheorem", icon: "11-fundamental-theorem-of-calculus", width: 154, height: 34, latex: "\\int_{a}^{b} f(x) dx = F(b) - F(a)" },
  { id: "arithmeticMean", icon: "12-arithmetic-mean", width: 77, height: 39, latex: "\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i" }
], Ps = { class: "trigger-wrapper" }, Ts = {
  class: "formula-panel",
  role: "menu"
}, Ss = { class: "formula-title" }, Ys = ["aria-label", "onClick"], Hs = /* @__PURE__ */ we({
  __name: "FormulaGallery",
  props: /* @__PURE__ */ Et({
    label: {},
    disabled: { type: Boolean },
    formulas: { default: () => zs }
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Et(["select"], ["update:modelValue"]),
  setup(e, { emit: o }) {
    const a = e, r = o, { t: C } = Tt(), u = Mo(e, "modelValue"), s = T(() => a.formulas);
    function l(h) {
      u.value = !1, r("select", h);
    }
    return (h, i) => (Q(), se(ee(St), {
      show: u.value,
      trigger: "click",
      placement: "bottom-start",
      "onUpdate:show": i[0] || (i[0] = (p) => u.value = !e.disabled && p)
    }, {
      trigger: $(() => [
        m("span", Ps, [
          F(ee(Xe), {
            label: e.label || ee(C)("toolbar.insert.formula"),
            "icon-name": "common-icon-insert--formula--formulas_24",
            "show-arrow": !0,
            show: u.value,
            active: u.value,
            disabled: e.disabled
          }, null, 8, ["label", "show", "active", "disabled"])
        ])
      ]),
      default: $(() => [
        m("div", Ts, [
          ye(h.$slots, "header", {}, void 0, !0),
          (Q(!0), I(j, null, te(s.value, (p) => (Q(), I("section", {
            key: p.id,
            class: "formula-section"
          }, [
            m("div", Ss, q(ee(C)(`toolbar.insert.formulaList.${p.id}`)), 1),
            m("button", {
              type: "button",
              role: "menuitem",
              class: "formula-card",
              "aria-label": ee(C)(`toolbar.insert.formulaList.${p.id}`),
              onClick: (D) => l(p)
            }, [
              F(ee(Pt), {
                "class-name": "formula-svg",
                scope: "common",
                name: `insert--formula--${p.icon}`,
                style: O({ width: `${p.width}px`, height: `${p.height}px` })
              }, null, 8, ["name", "style"])
            ], 8, Ys)
          ]))), 128)),
          ye(h.$slots, "footer", {}, void 0, !0)
        ])
      ]),
      _: 3
    }, 8, ["show"]));
  }
}), Gs = /* @__PURE__ */ le(Hs, [["__scopeId", "data-v-04b99e5f"]]);
export {
  zo as C,
  Gs as F,
  Xe as I,
  Os as S,
  ks as _,
  Ks as a,
  Ns as b,
  Us as i,
  Zs as o,
  Vs as s
};
