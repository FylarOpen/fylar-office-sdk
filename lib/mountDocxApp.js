var da = Object.defineProperty;
var ca = (e, t, l) => t in e ? da(e, t, { enumerable: !0, configurable: !0, writable: !0, value: l }) : e[t] = l;
var et = (e, t, l) => ca(e, typeof t != "symbol" ? t + "" : t, l);
import { d as ne, h as me, c as ua, e as ha, s as ma, a as pa, b as fa, f as ga, g as sn, i as ue, r as f, N as dn, j as sl, k as va, l as ba, m as wa, n as B, o as Ca, u as Xe, p as Qe, q as ya, t as Qt, v as xa, w as cn, x as De, y as nt, z as Ie, A as zl, B as bt, C as Rt, D as Sa, E as un, F as dl, G as Vl, H as Ol, V as Ma, I as zt, X as Fl, J as ka, K as Pa, L as Zl, M as Vt, O as Yt, P as ce, Q as ze, R as Te, S as Ll, T as qe, U as xl, W as Ta, Y as Ha, Z as Ct, _ as T, $ as W, a0 as Ee, a1 as ml, a2 as K, a3 as ye, a4 as be, a5 as h, a6 as H, a7 as Dt, a8 as y, a9 as Ra, aa as Ue, ab as $, ac as Je, ad as Ea, ae as Oe, af as it, ag as ut, ah as Da, ai as Ze, aj as nl, ak as hn, al as Ba, am as Ia, an as za, ao as mn, ap as de, aq as Va, ar as We, as as pn, at as fn, au as gn, av as pl, aw as vn, ax as ct, ay as bn, az as wn, aA as Ut, aB as Oa, aC as N, aD as Me, aE as tt, aF as ke, aG as al, aH as Fa, aI as Za, aJ as La, aK as Nl, aL as Na, aM as ja, aN as Ua, aO as Xa, aP as Wa, aQ as Ka, aR as fl, aS as Ga, aT as qa, aU as Qa, aV as Ya, aW as Ja, aX as _a, aY as $a, aZ as eo, a_ as to, a$ as lo, b0 as no, b1 as ao, b2 as oo, b3 as io, b4 as ro, b5 as Ao, b6 as so, b7 as co, b8 as uo, b9 as ho, ba as mo, bb as po, bc as fo, bd as go, be as vo, bf as bo, bg as wo, bh as Co, bi as yo, bj as xo, bk as So, bl as Mo, bm as ko, bn as Po, bo as To, bp as gl, bq as Ho, br as Ro, bs as pt, bt as Nt, bu as jt, bv as Cn, bw as yn, bx as Eo, by as xn, bz as Do, bA as Sn, bB as jl, bC as el, bD as Bo, bE as Mn, bF as Io, bG as zo, bH as Vo, bI as Oo, bJ as _t, bK as vl, bL as bl, bM as Fo, bN as Zo, bO as Lo, bP as No, bQ as jo, bR as Uo, bS as Xo, bT as Wo, bU as Ko, bV as Ul, bW as Go, bX as qo, bY as Qo, bZ as Yo, b_ as Jo, b$ as _o, c0 as $o, c1 as ei } from "./ApiBase.js?t=1794389610292";
import { a as ti, O as Xl, c as Wl, d as Kl, s as li } from "./UI.runtime.js?t=1794389610292";
import { N as ni, a as ai, b as oi, c as ii } from "./assets/Form-CQxyo_fW.js?t=1794389610292";
function kn(e) {
  return typeof e == "string" ? `s-${e}` : `n-${e}`;
}
const ri = ne({
  name: "Switcher",
  render() {
    return me("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 32 32"
    }, me("path", {
      d: "M12 8l10 8l-10 8z"
    }));
  }
});
function Ai(e) {
  const {
    borderRadiusSmall: t,
    dividerColor: l,
    hoverColor: a,
    pressedColor: i,
    primaryColor: o,
    textColor3: r,
    textColor2: A,
    textColorDisabled: s,
    fontSize: d
  } = e;
  return {
    fontSize: d,
    lineHeight: "1.5",
    nodeHeight: "30px",
    nodeWrapperPadding: "3px 0",
    nodeBorderRadius: t,
    nodeColorHover: a,
    nodeColorPressed: i,
    nodeColorActive: ga(o, {
      alpha: 0.1
    }),
    arrowColor: r,
    nodeTextColor: A,
    nodeTextColorDisabled: s,
    loadingColor: o,
    dropMarkColor: o,
    lineColor: l
  };
}
const si = ua({
  name: "Tree",
  common: fa,
  peers: {
    Checkbox: pa,
    Scrollbar: ma,
    Empty: ha
  },
  self: Ai
}), Pn = sn("n-tree-select");
function Gl({
  position: e,
  offsetLevel: t,
  indent: l,
  el: a
}) {
  const i = {
    position: "absolute",
    boxSizing: "border-box",
    right: 0
  };
  if (e === "inside")
    i.left = 0, i.top = 0, i.bottom = 0, i.borderRadius = "inherit", i.boxShadow = "inset 0 0 0 2px var(--n-drop-mark-color)";
  else {
    const o = e === "before" ? "top" : "bottom";
    i[o] = 0, i.left = `${a.offsetLeft + 6 - t * l}px`, i.height = "2px", i.backgroundColor = "var(--n-drop-mark-color)", i.transformOrigin = o, i.borderRadius = "1px", i.transform = e === "before" ? "translateY(-4px)" : "translateY(4px)";
  }
  return me("div", {
    style: i
  });
}
function di({
  dropPosition: e,
  node: t
}) {
  return t.isLeaf === !1 || t.children ? !0 : e !== "inside";
}
const Xt = sn("n-tree");
function ci({
  props: e,
  fNodesRef: t,
  mergedExpandedKeysRef: l,
  mergedSelectedKeysRef: a,
  mergedCheckedKeysRef: i,
  handleCheck: o,
  handleSelect: r,
  handleSwitcherClick: A
}) {
  const {
    value: s
  } = a, d = ue(Pn, null), u = d ? d.pendingNodeKeyRef : f(s.length ? s[s.length - 1] : null);
  function p(C) {
    var v;
    if (!e.keyboard) return {
      enterBehavior: null
    };
    const {
      value: c
    } = u;
    let m = null;
    if (c === null) {
      if ((C.key === "ArrowDown" || C.key === "ArrowUp") && C.preventDefault(), ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(C.key) && c === null) {
        const {
          value: g
        } = t;
        let b = 0;
        for (; b < g.length; ) {
          if (!g[b].disabled) {
            u.value = g[b].key;
            break;
          }
          b += 1;
        }
      }
    } else {
      const {
        value: g
      } = t;
      let b = g.findIndex((w) => w.key === c);
      if (!~b) return {
        enterBehavior: null
      };
      if (C.key === "Enter") {
        const w = g[b];
        switch (m = ((v = e.overrideDefaultNodeClickBehavior) === null || v === void 0 ? void 0 : v.call(e, {
          option: w.rawNode
        })) || null, m) {
          case "toggleCheck":
            o(w, !i.value.includes(w.key));
            break;
          case "toggleSelect":
            r(w);
            break;
          case "toggleExpand":
            A(w);
            break;
          case "none":
            break;
          case "default":
          default:
            m = "default", r(w);
        }
      } else if (C.key === "ArrowDown")
        for (C.preventDefault(), b += 1; b < g.length; ) {
          if (!g[b].disabled) {
            u.value = g[b].key;
            break;
          }
          b += 1;
        }
      else if (C.key === "ArrowUp")
        for (C.preventDefault(), b -= 1; b >= 0; ) {
          if (!g[b].disabled) {
            u.value = g[b].key;
            break;
          }
          b -= 1;
        }
      else if (C.key === "ArrowLeft") {
        const w = g[b];
        if (w.isLeaf || !l.value.includes(c)) {
          const x = w.getParent();
          x && (u.value = x.key);
        } else
          A(w);
      } else if (C.key === "ArrowRight") {
        const w = g[b];
        if (w.isLeaf) return {
          enterBehavior: null
        };
        if (!l.value.includes(c))
          A(w);
        else
          for (b += 1; b < g.length; ) {
            if (!g[b].disabled) {
              u.value = g[b].key;
              break;
            }
            b += 1;
          }
      }
    }
    return {
      enterBehavior: m
    };
  }
  return {
    pendingNodeKeyRef: u,
    handleKeydown: p
  };
}
const ui = ne({
  name: "NTreeNodeCheckbox",
  props: {
    clsPrefix: {
      type: String,
      required: !0
    },
    indent: {
      type: Number,
      required: !0
    },
    right: Boolean,
    focusable: Boolean,
    disabled: Boolean,
    checked: Boolean,
    indeterminate: Boolean,
    onCheck: Function
  },
  setup(e) {
    const t = ue(Xt);
    function l(i) {
      const {
        onCheck: o
      } = e;
      o && o(i);
    }
    function a(i) {
      l(i);
    }
    return {
      handleUpdateValue: a,
      mergedTheme: t.mergedThemeRef
    };
  },
  render() {
    const {
      clsPrefix: e,
      mergedTheme: t,
      checked: l,
      indeterminate: a,
      disabled: i,
      focusable: o,
      indent: r,
      handleUpdateValue: A
    } = this;
    return me("span", {
      class: [`${e}-tree-node-checkbox`, this.right && `${e}-tree-node-checkbox--right`],
      style: {
        width: `${r}px`
      },
      "data-checkbox": !0
    }, me(dn, {
      focusable: o,
      disabled: i,
      theme: t.peers.Checkbox,
      themeOverrides: t.peerOverrides.Checkbox,
      checked: l,
      indeterminate: a,
      onUpdateChecked: A
    }));
  }
}), hi = ne({
  name: "TreeNodeContent",
  props: {
    clsPrefix: {
      type: String,
      required: !0
    },
    disabled: Boolean,
    checked: Boolean,
    selected: Boolean,
    onClick: Function,
    onDragstart: Function,
    tmNode: {
      type: Object,
      required: !0
    },
    nodeProps: Object
  },
  setup(e) {
    const {
      renderLabelRef: t,
      renderPrefixRef: l,
      renderSuffixRef: a,
      labelFieldRef: i
    } = ue(Xt), o = f(null);
    function r(s) {
      const {
        onClick: d
      } = e;
      d && d(s);
    }
    function A(s) {
      r(s);
    }
    return {
      selfRef: o,
      renderLabel: t,
      renderPrefix: l,
      renderSuffix: a,
      labelField: i,
      handleClick: A
    };
  },
  render() {
    const {
      clsPrefix: e,
      labelField: t,
      nodeProps: l,
      checked: a = !1,
      selected: i = !1,
      renderLabel: o,
      renderPrefix: r,
      renderSuffix: A,
      handleClick: s,
      onDragstart: d,
      tmNode: {
        rawNode: u,
        rawNode: {
          prefix: p,
          suffix: C,
          [t]: v
        }
      }
    } = this;
    return me("span", Object.assign({}, l, {
      ref: "selfRef",
      class: [`${e}-tree-node-content`, l == null ? void 0 : l.class],
      onClick: s,
      draggable: d === void 0 ? void 0 : !0,
      onDragstart: d
    }), r || p ? me("div", {
      class: `${e}-tree-node-content__prefix`
    }, r ? r({
      option: u,
      selected: i,
      checked: a
    }) : sl(p)) : null, me("div", {
      class: `${e}-tree-node-content__text`
    }, o ? o({
      option: u,
      selected: i,
      checked: a
    }) : sl(v)), A || C ? me("div", {
      class: `${e}-tree-node-content__suffix`
    }, A ? A({
      option: u,
      selected: i,
      checked: a
    }) : sl(C)) : null);
  }
}), mi = ne({
  name: "NTreeSwitcher",
  props: {
    clsPrefix: {
      type: String,
      required: !0
    },
    indent: {
      type: Number,
      required: !0
    },
    expanded: Boolean,
    selected: Boolean,
    hide: Boolean,
    loading: Boolean,
    onClick: Function,
    tmNode: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    const {
      renderSwitcherIconRef: t,
      spinPropsRef: l
    } = ue(Xt, null);
    return () => {
      const {
        clsPrefix: a,
        expanded: i,
        hide: o,
        indent: r,
        onClick: A
      } = e;
      return me("span", {
        "data-switcher": !0,
        class: [`${a}-tree-node-switcher`, i && `${a}-tree-node-switcher--expanded`, o && `${a}-tree-node-switcher--hide`],
        style: {
          width: `${r}px`
        },
        onClick: A
      }, me("div", {
        class: `${a}-tree-node-switcher__icon`
      }, me(va, null, {
        default: () => {
          if (e.loading)
            return me(ba, Object.assign({
              clsPrefix: a,
              key: "loading",
              radius: 85,
              strokeWidth: 20
            }, l == null ? void 0 : l.value));
          const {
            value: s
          } = t;
          return s ? s({
            expanded: e.expanded,
            selected: e.selected,
            option: e.tmNode.rawNode
          }) : me(wa, {
            clsPrefix: a,
            key: "switcher"
          }, {
            default: () => me(ri, null)
          });
        }
      })));
    };
  }
});
function pi(e) {
  return B(() => e.leafOnly ? "child" : e.checkStrategy);
}
function mt(e, t) {
  return !!e.rawNode[t];
}
function Tn(e, t, l, a) {
  e == null || e.forEach((i) => {
    l(i), Tn(i[t], t, l, a), a(i);
  });
}
function fi(e, t, l, a, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), A = [];
  return Tn(e, a, (s) => {
    if (A.push(s), i(t, s)) {
      r.add(s[l]);
      for (let d = A.length - 2; d >= 0; --d)
        if (!o.has(A[d][l]))
          o.add(A[d][l]);
        else
          return;
    }
  }, () => {
    A.pop();
  }), {
    expandedKeys: Array.from(o),
    highlightKeySet: r
  };
}
if (Ca && Image) {
  const e = new Image();
  e.src = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
}
function gi(e, t, l, a, i) {
  const o = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set(), A = /* @__PURE__ */ new Set(), s = [], d = [], u = [];
  function p(v) {
    v.forEach((c) => {
      if (u.push(c), t(l, c)) {
        o.add(c[a]), A.add(c[a]);
        for (let g = u.length - 2; g >= 0; --g) {
          const b = u[g][a];
          if (!r.has(b))
            r.add(b), o.has(b) && o.delete(b);
          else
            break;
        }
      }
      const m = c[i];
      m && p(m), u.pop();
    });
  }
  p(e);
  function C(v, c) {
    v.forEach((m) => {
      const g = m[a], b = o.has(g), w = r.has(g);
      if (!b && !w) return;
      const x = m[i];
      if (x)
        if (b)
          c.push(m);
        else {
          s.push(g);
          const E = Object.assign(Object.assign({}, m), {
            [i]: []
          });
          c.push(E), C(x, E[i]);
        }
      else
        c.push(m);
    });
  }
  return C(e, d), {
    filteredTree: d,
    highlightKeySet: A,
    expandedKeys: s
  };
}
const Hn = ne({
  name: "TreeNode",
  props: {
    clsPrefix: {
      type: String,
      required: !0
    },
    tmNode: {
      type: Object,
      required: !0
    }
  },
  setup(e) {
    const t = ue(Xt), {
      droppingNodeParentRef: l,
      droppingMouseNodeRef: a,
      draggingNodeRef: i,
      droppingPositionRef: o,
      droppingOffsetLevelRef: r,
      nodePropsRef: A,
      indentRef: s,
      blockLineRef: d,
      checkboxPlacementRef: u,
      checkOnClickRef: p,
      disabledFieldRef: C,
      showLineRef: v,
      renderSwitcherIconRef: c,
      overrideDefaultNodeClickBehaviorRef: m
    } = t, g = Xe(() => !!e.tmNode.rawNode.checkboxDisabled), b = Xe(() => mt(e.tmNode, C.value)), w = Xe(() => t.disabledRef.value || b.value), x = B(() => {
      const {
        value: R
      } = A;
      if (R)
        return R({
          option: e.tmNode.rawNode
        });
    }), E = f(null), D = {
      value: null
    };
    Qe(() => {
      D.value = E.value.$el;
    });
    function q() {
      const R = () => {
        const {
          tmNode: te
        } = e;
        if (!te.isLeaf && !te.shallowLoaded) {
          if (!t.loadingKeysRef.value.has(te.key))
            t.loadingKeysRef.value.add(te.key);
          else
            return;
          const {
            onLoadRef: {
              value: oe
            }
          } = t;
          oe && oe(te.rawNode).then((Ce) => {
            Ce !== !1 && t.handleSwitcherClick(te);
          }).finally(() => {
            t.loadingKeysRef.value.delete(te.key);
          });
        } else
          t.handleSwitcherClick(te);
      };
      c.value ? setTimeout(R, 0) : R();
    }
    const J = Xe(() => !b.value && t.selectableRef.value && (t.internalTreeSelect ? t.mergedCheckStrategyRef.value !== "child" || t.multipleRef.value && t.cascadeRef.value || e.tmNode.isLeaf : !0)), F = Xe(() => t.checkableRef.value && (t.cascadeRef.value || t.mergedCheckStrategyRef.value !== "child" || e.tmNode.isLeaf)), L = Xe(() => t.displayedCheckedKeysRef.value.includes(e.tmNode.key)), Z = Xe(() => {
      const {
        value: R
      } = F;
      if (!R) return !1;
      const {
        value: te
      } = p, {
        tmNode: oe
      } = e;
      return typeof te == "boolean" ? !oe.disabled && te : te(e.tmNode.rawNode);
    });
    function k(R) {
      const {
        value: te
      } = t.expandOnClickRef, {
        value: oe
      } = J, {
        value: Ce
      } = Z;
      if (!oe && !te && !Ce || Qt(R, "checkbox") || Qt(R, "switcher")) return;
      const {
        tmNode: Re
      } = e;
      oe && t.handleSelect(Re), te && !Re.isLeaf && q(), Ce && G(!L.value);
    }
    function Q(R) {
      var te, oe;
      if (!(Qt(R, "checkbox") || Qt(R, "switcher"))) {
        if (!w.value) {
          const Ce = m.value;
          let Re = !1;
          if (Ce)
            switch (Ce({
              option: e.tmNode.rawNode
            })) {
              case "toggleCheck":
                Re = !0, G(!L.value);
                break;
              case "toggleSelect":
                Re = !0, t.handleSelect(e.tmNode);
                break;
              case "toggleExpand":
                Re = !0, q(), Re = !0;
                break;
              case "none":
                Re = !0, Re = !0;
                return;
            }
          Re || k(R);
        }
        (oe = (te = x.value) === null || te === void 0 ? void 0 : te.onClick) === null || oe === void 0 || oe.call(te, R);
      }
    }
    function se(R) {
      d.value || Q(R);
    }
    function we(R) {
      d.value && Q(R);
    }
    function G(R) {
      t.handleCheck(e.tmNode, R);
    }
    function he(R) {
      t.handleDragStart({
        event: R,
        node: e.tmNode
      });
    }
    function j(R) {
      R.currentTarget === R.target && t.handleDragEnter({
        event: R,
        node: e.tmNode
      });
    }
    function fe(R) {
      R.preventDefault(), t.handleDragOver({
        event: R,
        node: e.tmNode
      });
    }
    function Se(R) {
      t.handleDragEnd({
        event: R,
        node: e.tmNode
      });
    }
    function le(R) {
      R.currentTarget === R.target && t.handleDragLeave({
        event: R,
        node: e.tmNode
      });
    }
    function Y(R) {
      R.preventDefault(), o.value !== null && t.handleDrop({
        event: R,
        node: e.tmNode,
        dropPosition: o.value
      });
    }
    const P = B(() => {
      const {
        clsPrefix: R
      } = e, {
        value: te
      } = s;
      if (v.value) {
        const oe = [];
        let Ce = e.tmNode.parent;
        for (; Ce; )
          Ce.isLastChild ? oe.push(me("div", {
            class: `${R}-tree-node-indent`
          }, me("div", {
            style: {
              width: `${te}px`
            }
          }))) : oe.push(me("div", {
            class: [`${R}-tree-node-indent`, `${R}-tree-node-indent--show-line`]
          }, me("div", {
            style: {
              width: `${te}px`
            }
          }))), Ce = Ce.parent;
        return oe.reverse();
      } else
        return ya(e.tmNode.level, me("div", {
          class: `${e.clsPrefix}-tree-node-indent`
        }, me("div", {
          style: {
            width: `${te}px`
          }
        })));
    });
    return {
      showDropMark: Xe(() => {
        const {
          value: R
        } = i;
        if (!R) return;
        const {
          value: te
        } = o;
        if (!te) return;
        const {
          value: oe
        } = a;
        if (!oe)
          return;
        const {
          tmNode: Ce
        } = e;
        return Ce.key === oe.key;
      }),
      showDropMarkAsParent: Xe(() => {
        const {
          value: R
        } = l;
        if (!R) return !1;
        const {
          tmNode: te
        } = e, {
          value: oe
        } = o;
        return oe === "before" || oe === "after" ? R.key === te.key : !1;
      }),
      pending: Xe(() => t.pendingNodeKeyRef.value === e.tmNode.key),
      loading: Xe(() => t.loadingKeysRef.value.has(e.tmNode.key)),
      highlight: Xe(() => {
        var R;
        return (R = t.highlightKeySetRef.value) === null || R === void 0 ? void 0 : R.has(e.tmNode.key);
      }),
      checked: L,
      indeterminate: Xe(() => t.displayedIndeterminateKeysRef.value.includes(e.tmNode.key)),
      selected: Xe(() => t.mergedSelectedKeysRef.value.includes(e.tmNode.key)),
      expanded: Xe(() => t.mergedExpandedKeysRef.value.includes(e.tmNode.key)),
      disabled: w,
      checkable: F,
      mergedCheckOnClick: Z,
      checkboxDisabled: g,
      selectable: J,
      expandOnClick: t.expandOnClickRef,
      internalScrollable: t.internalScrollableRef,
      draggable: t.draggableRef,
      blockLine: d,
      nodeProps: x,
      checkboxFocusable: t.internalCheckboxFocusableRef,
      droppingPosition: o,
      droppingOffsetLevel: r,
      indent: s,
      checkboxPlacement: u,
      showLine: v,
      contentInstRef: E,
      contentElRef: D,
      indentNodes: P,
      handleCheck: G,
      handleDrop: Y,
      handleDragStart: he,
      handleDragEnter: j,
      handleDragOver: fe,
      handleDragEnd: Se,
      handleDragLeave: le,
      handleLineClick: we,
      handleContentClick: se,
      handleSwitcherClick: q
    };
  },
  render() {
    const {
      tmNode: e,
      clsPrefix: t,
      checkable: l,
      expandOnClick: a,
      selectable: i,
      selected: o,
      checked: r,
      highlight: A,
      draggable: s,
      blockLine: d,
      indent: u,
      indentNodes: p,
      disabled: C,
      pending: v,
      internalScrollable: c,
      nodeProps: m,
      checkboxPlacement: g
    } = this, b = s && !C ? {
      onDragenter: this.handleDragEnter,
      onDragleave: this.handleDragLeave,
      onDragend: this.handleDragEnd,
      onDrop: this.handleDrop,
      onDragover: this.handleDragOver
    } : void 0, w = c ? kn(e.key) : void 0, x = g === "right", E = l ? me(ui, {
      indent: u,
      right: x,
      focusable: this.checkboxFocusable,
      disabled: C || this.checkboxDisabled,
      clsPrefix: t,
      checked: this.checked,
      indeterminate: this.indeterminate,
      onCheck: this.handleCheck
    }) : null;
    return me("div", Object.assign({
      class: `${t}-tree-node-wrapper`
    }, b), me("div", Object.assign({}, d ? m : void 0, {
      class: [`${t}-tree-node`, {
        [`${t}-tree-node--selected`]: o,
        [`${t}-tree-node--checkable`]: l,
        [`${t}-tree-node--highlight`]: A,
        [`${t}-tree-node--pending`]: v,
        [`${t}-tree-node--disabled`]: C,
        [`${t}-tree-node--selectable`]: i,
        [`${t}-tree-node--clickable`]: i || a || this.mergedCheckOnClick
      }, m == null ? void 0 : m.class],
      "data-key": w,
      draggable: s && d,
      onClick: this.handleLineClick,
      onDragstart: s && d && !C ? this.handleDragStart : void 0
    }), p, e.isLeaf && this.showLine ? me("div", {
      class: [`${t}-tree-node-indent`, `${t}-tree-node-indent--show-line`, e.isLeaf && `${t}-tree-node-indent--is-leaf`, e.isLastChild && `${t}-tree-node-indent--last-child`]
    }, me("div", {
      style: {
        width: `${u}px`
      }
    })) : me(mi, {
      clsPrefix: t,
      expanded: this.expanded,
      selected: o,
      loading: this.loading,
      hide: e.isLeaf,
      tmNode: this.tmNode,
      indent: u,
      onClick: this.handleSwitcherClick
    }), x ? null : E, me(hi, {
      ref: "contentInstRef",
      clsPrefix: t,
      checked: r,
      selected: o,
      onClick: this.handleContentClick,
      nodeProps: d ? void 0 : m,
      onDragstart: s && !d && !C ? this.handleDragStart : void 0,
      tmNode: e
    }), s ? this.showDropMark ? Gl({
      el: this.contentElRef.value,
      position: this.droppingPosition,
      offsetLevel: this.droppingOffsetLevel,
      indent: u
    }) : this.showDropMarkAsParent ? Gl({
      el: this.contentElRef.value,
      position: "inside",
      offsetLevel: this.droppingOffsetLevel,
      indent: u
    }) : null : null, x ? E : null));
  }
}), vi = ne({
  name: "TreeMotionWrapper",
  props: {
    clsPrefix: {
      type: String,
      required: !0
    },
    height: Number,
    nodes: {
      type: Array,
      required: !0
    },
    mode: {
      type: String,
      required: !0
    },
    onAfterEnter: {
      type: Function,
      required: !0
    }
  },
  render() {
    const {
      clsPrefix: e
    } = this;
    return me(xa, {
      onAfterEnter: this.onAfterEnter,
      appear: !0,
      reverse: this.mode === "collapse"
    }, {
      default: () => me("div", {
        class: [`${e}-tree-motion-wrapper`, `${e}-tree-motion-wrapper--${this.mode}`],
        style: {
          height: cn(this.height)
        }
      }, this.nodes.map((t) => me(Hn, {
        clsPrefix: e,
        tmNode: t
      })))
    });
  }
}), cl = Sa(), bi = De("tree", `
 font-size: var(--n-font-size);
 outline: none;
`, [nt("ul, li", `
 margin: 0;
 padding: 0;
 list-style: none;
 `), nt(">", [De("tree-node", [nt("&:first-child", "margin-top: 0;")])]), De("tree-motion-wrapper", [Ie("expand", [zl({
  duration: "0.2s"
})]), Ie("collapse", [zl({
  duration: "0.2s",
  reverse: !0
})])]), De("tree-node-wrapper", `
 box-sizing: border-box;
 padding: var(--n-node-wrapper-padding);
 `), De("tree-node", `
 position: relative;
 display: flex;
 border-radius: var(--n-node-border-radius);
 transition: background-color .3s var(--n-bezier);
 `, [Ie("highlight", [De("tree-node-content", [bt("text", "border-bottom-color: var(--n-node-text-color-disabled);")])]), Ie("disabled", [De("tree-node-content", `
 color: var(--n-node-text-color-disabled);
 cursor: not-allowed;
 `)]), Rt("disabled", [Ie("clickable", [De("tree-node-content", `
 cursor: pointer;
 `)])])]), Ie("block-node", [De("tree-node-content", `
 flex: 1;
 min-width: 0;
 `)]), Rt("block-line", [De("tree-node", [Rt("disabled", [De("tree-node-content", [nt("&:hover", "background: var(--n-node-color-hover);")]), Ie("selectable", [De("tree-node-content", [nt("&:active", "background: var(--n-node-color-pressed);")])]), Ie("pending", [De("tree-node-content", `
 background: var(--n-node-color-hover);
 `)]), Ie("selected", [De("tree-node-content", "background: var(--n-node-color-active);")])]), Ie("selected", [De("tree-node-content", "background: var(--n-node-color-active);")])])]), Ie("block-line", [De("tree-node", [Rt("disabled", [nt("&:hover", "background: var(--n-node-color-hover);"), Ie("pending", `
 background: var(--n-node-color-hover);
 `), Ie("selectable", [Rt("selected", [nt("&:active", "background: var(--n-node-color-pressed);")])]), Ie("selected", "background: var(--n-node-color-active);")]), Ie("selected", "background: var(--n-node-color-active);"), Ie("disabled", `
 cursor: not-allowed;
 `)])]), Ie("ellipsis", [De("tree-node", [De("tree-node-content", `
 overflow: hidden;
 `, [bt("text", `
 text-overflow: ellipsis;
 white-space: nowrap;
 overflow: hidden;
 `)])])]), De("tree-node-indent", `
 flex-grow: 0;
 flex-shrink: 0;
 `, [Ie("show-line", "position: relative", [nt("&::before", `
 position: absolute;
 left: 50%;
 border-left: 1px solid var(--n-line-color);
 transition: border-color .3s var(--n-bezier);
 transform: translate(-50%);
 content: "";
 top: var(--n-line-offset-top);
 bottom: var(--n-line-offset-bottom);
 `), Ie("last-child", [nt("&::before", `
 bottom: 50%;
 `)]), Ie("is-leaf", [nt("&::after", `
 position: absolute;
 content: "";
 left: calc(50% + 0.5px);
 right: 0;
 bottom: 50%;
 transition: border-color .3s var(--n-bezier);
 border-bottom: 1px solid var(--n-line-color);
 `)])]), Rt("show-line", "height: 0;")]), De("tree-node-switcher", `
 cursor: pointer;
 display: inline-flex;
 flex-shrink: 0;
 height: var(--n-node-content-height);
 align-items: center;
 justify-content: center;
 transition: transform .15s var(--n-bezier);
 vertical-align: bottom;
 `, [bt("icon", `
 position: relative;
 height: 14px;
 width: 14px;
 display: flex;
 color: var(--n-arrow-color);
 transition: color .3s var(--n-bezier);
 font-size: 14px;
 `, [De("icon", [cl]), De("base-loading", `
 color: var(--n-loading-color);
 position: absolute;
 left: 0;
 top: 0;
 right: 0;
 bottom: 0;
 `, [cl]), De("base-icon", [cl])]), Ie("hide", "visibility: hidden;"), Ie("expanded", "transform: rotate(90deg);")]), De("tree-node-checkbox", `
 display: inline-flex;
 height: var(--n-node-content-height);
 vertical-align: bottom;
 align-items: center;
 justify-content: center;
 `), De("tree-node-content", `
 user-select: none;
 position: relative;
 display: inline-flex;
 align-items: center;
 min-height: var(--n-node-content-height);
 box-sizing: border-box;
 line-height: var(--n-line-height);
 vertical-align: bottom;
 padding: 0 6px 0 4px;
 cursor: default;
 border-radius: var(--n-node-border-radius);
 color: var(--n-node-text-color);
 transition:
 color .3s var(--n-bezier),
 background-color .3s var(--n-bezier),
 border-color .3s var(--n-bezier);
 `, [nt("&:last-child", "margin-bottom: 0;"), bt("prefix", `
 display: inline-flex;
 margin-right: 8px;
 `), bt("text", `
 border-bottom: 1px solid #0000;
 transition: border-color .3s var(--n-bezier);
 flex-grow: 1;
 max-width: 100%;
 `), bt("suffix", `
 display: inline-flex;
 `)]), bt("empty", "margin: auto;")]);
var wi = function(e, t, l, a) {
  function i(o) {
    return o instanceof l ? o : new l(function(r) {
      r(o);
    });
  }
  return new (l || (l = Promise))(function(o, r) {
    function A(u) {
      try {
        d(a.next(u));
      } catch (p) {
        r(p);
      }
    }
    function s(u) {
      try {
        d(a.throw(u));
      } catch (p) {
        r(p);
      }
    }
    function d(u) {
      u.done ? o(u.value) : i(u.value).then(A, s);
    }
    d((a = a.apply(e, [])).next());
  });
};
function ql(e, t, l, a) {
  return {
    getIsGroup() {
      return !1;
    },
    getKey(o) {
      return o[e];
    },
    getChildren: a || ((o) => o[t]),
    getDisabled(o) {
      return !!(o[l] || o.checkboxDisabled);
    }
  };
}
const Ci = {
  allowCheckingNotLoaded: Boolean,
  filter: Function,
  defaultExpandAll: Boolean,
  expandedKeys: Array,
  keyField: {
    type: String,
    default: "key"
  },
  labelField: {
    type: String,
    default: "label"
  },
  childrenField: {
    type: String,
    default: "children"
  },
  disabledField: {
    type: String,
    default: "disabled"
  },
  defaultExpandedKeys: {
    type: Array,
    default: () => []
  },
  indent: {
    type: Number,
    default: 24
  },
  indeterminateKeys: Array,
  renderSwitcherIcon: Function,
  onUpdateIndeterminateKeys: [Function, Array],
  "onUpdate:indeterminateKeys": [Function, Array],
  onUpdateExpandedKeys: [Function, Array],
  "onUpdate:expandedKeys": [Function, Array],
  overrideDefaultNodeClickBehavior: Function
}, yi = Object.assign(Object.assign(Object.assign(Object.assign({}, un.props), {
  accordion: Boolean,
  showIrrelevantNodes: {
    type: Boolean,
    default: !0
  },
  data: {
    type: Array,
    default: () => []
  },
  expandOnDragenter: {
    type: Boolean,
    default: !0
  },
  expandOnClick: Boolean,
  checkOnClick: {
    type: [Boolean, Function],
    default: !1
  },
  cancelable: {
    type: Boolean,
    default: !0
  },
  checkable: Boolean,
  draggable: Boolean,
  blockNode: Boolean,
  blockLine: Boolean,
  showLine: Boolean,
  disabled: Boolean,
  checkedKeys: Array,
  defaultCheckedKeys: {
    type: Array,
    default: () => []
  },
  selectedKeys: Array,
  defaultSelectedKeys: {
    type: Array,
    default: () => []
  },
  multiple: Boolean,
  pattern: {
    type: String,
    default: ""
  },
  onLoad: Function,
  cascade: Boolean,
  selectable: {
    type: Boolean,
    default: !0
  },
  scrollbarProps: Object,
  allowDrop: {
    type: Function,
    default: di
  },
  animated: {
    type: Boolean,
    default: !0
  },
  ellipsis: Boolean,
  checkboxPlacement: {
    type: String,
    default: "left"
  },
  virtualScroll: Boolean,
  watchProps: Array,
  renderLabel: Function,
  renderPrefix: Function,
  renderSuffix: Function,
  nodeProps: Function,
  keyboard: {
    type: Boolean,
    default: !0
  },
  getChildren: Function,
  onDragenter: [Function, Array],
  onDragleave: [Function, Array],
  onDragend: [Function, Array],
  onDragstart: [Function, Array],
  onDragover: [Function, Array],
  onDrop: [Function, Array],
  onUpdateCheckedKeys: [Function, Array],
  "onUpdate:checkedKeys": [Function, Array],
  onUpdateSelectedKeys: [Function, Array],
  "onUpdate:selectedKeys": [Function, Array]
}), Ci), {
  // internal props for tree-select
  internalTreeSelect: Boolean,
  internalScrollable: Boolean,
  internalScrollablePadding: String,
  // use it to display
  internalRenderEmpty: Function,
  internalHighlightKeySet: Object,
  internalUnifySelectCheck: Boolean,
  internalCheckboxFocusable: {
    type: Boolean,
    default: !0
  },
  internalFocusable: {
    // Make tree-select take over keyboard operations
    type: Boolean,
    default: !0
  },
  checkStrategy: {
    type: String,
    default: "all"
  },
  spinProps: Object,
  /**
   * @deprecated
   */
  leafOnly: Boolean
}), xi = ne({
  name: "Tree",
  props: yi,
  slots: Object,
  setup(e) {
    const {
      mergedClsPrefixRef: t,
      inlineThemeDisabled: l,
      mergedRtlRef: a,
      mergedComponentPropsRef: i
    } = ka(e), o = Pa("Tree", a, t), r = un("Tree", "-tree", bi, si, e, t), A = B(() => {
      var M, I;
      return (I = (M = i == null ? void 0 : i.value) === null || M === void 0 ? void 0 : M.Tree) === null || I === void 0 ? void 0 : I.renderEmpty;
    }), s = f(null), d = f(null), u = f(null);
    function p() {
      var M;
      return (M = u.value) === null || M === void 0 ? void 0 : M.listElRef;
    }
    function C() {
      var M;
      return (M = u.value) === null || M === void 0 ? void 0 : M.itemsElRef;
    }
    const v = B(() => {
      const {
        filter: M
      } = e;
      if (M) return M;
      const {
        labelField: I
      } = e;
      return (_, re) => {
        if (!_.length) return !0;
        const Ae = re[I];
        return typeof Ae == "string" ? Ae.toLowerCase().includes(_.toLowerCase()) : !1;
      };
    }), c = B(() => {
      const {
        pattern: M
      } = e;
      return M ? !M.length || !v.value ? {
        filteredTree: e.data,
        highlightKeySet: null,
        expandedKeys: void 0
      } : gi(e.data, v.value, M, e.keyField, e.childrenField) : {
        filteredTree: e.data,
        highlightKeySet: null,
        expandedKeys: void 0
      };
    }), m = B(() => Zl(e.showIrrelevantNodes ? e.data : c.value.filteredTree, ql(e.keyField, e.childrenField, e.disabledField, e.getChildren))), g = ue(Pn, null), b = e.internalTreeSelect ? g.dataTreeMate : B(() => e.showIrrelevantNodes ? m.value : Zl(e.data, ql(e.keyField, e.childrenField, e.disabledField, e.getChildren))), {
      watchProps: w
    } = e, x = f([]);
    w != null && w.includes("defaultCheckedKeys") ? Vt(() => {
      x.value = e.defaultCheckedKeys;
    }) : x.value = e.defaultCheckedKeys;
    const E = Te(e, "checkedKeys"), D = Yt(E, x), q = B(() => b.value.getCheckedKeys(D.value, {
      cascade: e.cascade,
      allowNotLoaded: e.allowCheckingNotLoaded
    })), J = pi(e), F = B(() => q.value.checkedKeys), L = B(() => {
      const {
        indeterminateKeys: M
      } = e;
      return M !== void 0 ? M : q.value.indeterminateKeys;
    }), Z = f([]);
    w != null && w.includes("defaultSelectedKeys") ? Vt(() => {
      Z.value = e.defaultSelectedKeys;
    }) : Z.value = e.defaultSelectedKeys;
    const k = Te(e, "selectedKeys"), Q = Yt(k, Z), se = f([]), we = (M) => {
      se.value = e.defaultExpandAll ? b.value.getNonLeafKeys() : M === void 0 ? e.defaultExpandedKeys : M;
    };
    w != null && w.includes("defaultExpandedKeys") ? Vt(() => {
      we(void 0);
    }) : Vt(() => {
      we(e.defaultExpandedKeys);
    });
    const G = Te(e, "expandedKeys"), he = Yt(G, se), j = B(() => m.value.getFlattenedNodes(he.value)), {
      pendingNodeKeyRef: fe,
      handleKeydown: Se
    } = ci({
      props: e,
      mergedCheckedKeysRef: D,
      mergedSelectedKeysRef: Q,
      fNodesRef: j,
      mergedExpandedKeysRef: he,
      handleCheck: il,
      handleSelect: rl,
      handleSwitcherClick: Rl
    });
    let le = null, Y = null;
    const P = f(/* @__PURE__ */ new Set()), R = B(() => e.internalHighlightKeySet || c.value.highlightKeySet), te = Yt(R, P), oe = f(/* @__PURE__ */ new Set()), Ce = B(() => he.value.filter((M) => !oe.value.has(M)));
    let Re = 0;
    const ge = f(null), je = f(null), st = f(null), rt = f(null), ht = f(0), O = B(() => {
      const {
        value: M
      } = je;
      return M ? M.parent : null;
    });
    let U = !1;
    ce(Te(e, "data"), () => {
      U = !0, ze(() => {
        U = !1;
      }), oe.value.clear(), fe.value = null, It();
    }, {
      deep: !1
    });
    let z = !1;
    const V = () => {
      z = !0, ze(() => {
        z = !1;
      });
    };
    let X;
    ce(Te(e, "pattern"), (M, I) => {
      if (e.showIrrelevantNodes)
        if (X = void 0, M) {
          const {
            expandedKeys: _,
            highlightKeySet: re
          } = fi(e.data, e.pattern, e.keyField, e.childrenField, v.value);
          P.value = re, V(), Ke(_, Fe(_), {
            node: null,
            action: "filter"
          });
        } else
          P.value = /* @__PURE__ */ new Set();
      else if (!M.length)
        X !== void 0 && (V(), Ke(X, Fe(X), {
          node: null,
          action: "filter"
        }));
      else {
        I.length || (X = he.value);
        const {
          expandedKeys: _
        } = c.value;
        _ !== void 0 && (V(), Ke(_, Fe(_), {
          node: null,
          action: "filter"
        }));
      }
    });
    function ee(M) {
      return wi(this, void 0, void 0, function* () {
        const {
          onLoad: I
        } = e;
        if (!I) {
          yield Promise.resolve();
          return;
        }
        const {
          value: _
        } = oe;
        if (!_.has(M.key)) {
          _.add(M.key);
          try {
            (yield I(M.rawNode)) === !1 && Mt();
          } catch (re) {
            console.error(re), Mt();
          }
          _.delete(M.key);
        }
      });
    }
    Vt(() => {
      var M;
      const {
        value: I
      } = m;
      if (!I) return;
      const {
        getNode: _
      } = I;
      (M = he.value) === null || M === void 0 || M.forEach((re) => {
        const Ae = _(re);
        Ae && !Ae.shallowLoaded && ee(Ae);
      });
    });
    const ie = f(!1), pe = f([]);
    ce(Ce, (M, I) => {
      if (!e.animated || z) {
        ze(gt);
        return;
      }
      if (U)
        return;
      const _ = zt(r.value.self.nodeHeight), re = new Set(I);
      let Ae = null, Be = null;
      for (const He of M)
        if (!re.has(He)) {
          if (Ae !== null) return;
          Ae = He;
        }
      const Ge = new Set(M);
      for (const He of I)
        if (!Ge.has(He)) {
          if (Be !== null) return;
          Be = He;
        }
      if (Ae === null && Be === null)
        return;
      const {
        virtualScroll: Ye
      } = e, Pt = (Ye ? u.value.listElRef : s.value).offsetHeight, Tt = Math.ceil(Pt / _) + 1;
      let _e;
      if (Ae !== null && (_e = I), Be !== null && (_e === void 0 ? _e = M : _e = _e.filter((He) => He !== Be)), ie.value = !0, pe.value = m.value.getFlattenedNodes(_e), Ae !== null) {
        const He = pe.value.findIndex(($e) => $e.key === Ae);
        if (~He) {
          const $e = pe.value[He].children;
          if ($e) {
            const lt = Ll($e, M);
            pe.value.splice(He + 1, 0, {
              __motion: !0,
              mode: "expand",
              height: Ye ? lt.length * _ : void 0,
              nodes: Ye ? lt.slice(0, Tt) : lt
            });
          }
        }
      }
      if (Be !== null) {
        const He = pe.value.findIndex(($e) => $e.key === Be);
        if (~He) {
          const $e = pe.value[He].children;
          if (!$e) return;
          ie.value = !0;
          const lt = Ll($e, M);
          pe.value.splice(He + 1, 0, {
            __motion: !0,
            mode: "collapse",
            height: Ye ? lt.length * _ : void 0,
            nodes: Ye ? lt.slice(0, Tt) : lt
          });
        }
      }
    });
    const dt = B(() => Ha(j.value)), Wt = B(() => ie.value ? pe.value : j.value);
    function gt() {
      const {
        value: M
      } = d;
      M && M.sync();
    }
    function Kt() {
      ie.value = !1, e.virtualScroll && ze(gt);
    }
    function Fe(M) {
      const {
        getNode: I
      } = b.value;
      return M.map((_) => {
        var re;
        return ((re = I(_)) === null || re === void 0 ? void 0 : re.rawNode) || null;
      });
    }
    function Ke(M, I, _) {
      const {
        "onUpdate:expandedKeys": re,
        onUpdateExpandedKeys: Ae
      } = e;
      se.value = M, re && qe(re, M, I, _), Ae && qe(Ae, M, I, _);
    }
    function Gt(M, I, _) {
      const {
        "onUpdate:checkedKeys": re,
        onUpdateCheckedKeys: Ae
      } = e;
      x.value = M, Ae && qe(Ae, M, I, _), re && qe(re, M, I, _);
    }
    function ol(M, I) {
      const {
        "onUpdate:indeterminateKeys": _,
        onUpdateIndeterminateKeys: re
      } = e;
      _ && qe(_, M, I), re && qe(re, M, I);
    }
    function Bt(M, I, _) {
      const {
        "onUpdate:selectedKeys": re,
        onUpdateSelectedKeys: Ae
      } = e;
      Z.value = M, Ae && qe(Ae, M, I, _), re && qe(re, M, I, _);
    }
    function Xn(M) {
      const {
        onDragenter: I
      } = e;
      I && qe(I, M);
    }
    function Wn(M) {
      const {
        onDragleave: I
      } = e;
      I && qe(I, M);
    }
    function Kn(M) {
      const {
        onDragend: I
      } = e;
      I && qe(I, M);
    }
    function Gn(M) {
      const {
        onDragstart: I
      } = e;
      I && qe(I, M);
    }
    function qn(M) {
      const {
        onDragover: I
      } = e;
      I && qe(I, M);
    }
    function Qn(M) {
      const {
        onDrop: I
      } = e;
      I && qe(I, M);
    }
    function It() {
      Yn(), vt();
    }
    function Yn() {
      ge.value = null;
    }
    function vt() {
      ht.value = 0, je.value = null, st.value = null, rt.value = null, Mt();
    }
    function Mt() {
      le && (window.clearTimeout(le), le = null), Y = null;
    }
    function il(M, I) {
      if (e.disabled || mt(M, e.disabledField))
        return;
      if (e.internalUnifySelectCheck && !e.multiple) {
        rl(M);
        return;
      }
      const _ = I ? "check" : "uncheck", {
        checkedKeys: re,
        indeterminateKeys: Ae
      } = b.value[_](M.key, F.value, {
        cascade: e.cascade,
        checkStrategy: J.value,
        allowNotLoaded: e.allowCheckingNotLoaded
      });
      Gt(re, Fe(re), {
        node: M.rawNode,
        action: _
      }), ol(Ae, Fe(Ae));
    }
    function Jn(M) {
      if (e.disabled) return;
      const {
        key: I
      } = M, {
        value: _
      } = he, re = _.findIndex((Ae) => Ae === I);
      if (~re) {
        const Ae = Array.from(_);
        Ae.splice(re, 1), Ke(Ae, Fe(Ae), {
          node: M.rawNode,
          action: "collapse"
        });
      } else {
        const Ae = m.value.getNode(I);
        if (!Ae || Ae.isLeaf)
          return;
        let Be;
        if (e.accordion) {
          const Ge = new Set(M.siblings.map(({
            key: Ye
          }) => Ye));
          Be = _.filter((Ye) => !Ge.has(Ye)), Be.push(I);
        } else
          Be = _.concat(I);
        Ke(Be, Fe(Be), {
          node: M.rawNode,
          action: "expand"
        });
      }
    }
    function Rl(M) {
      e.disabled || ie.value || Jn(M);
    }
    function rl(M) {
      if (!(e.disabled || !e.selectable)) {
        if (fe.value = M.key, e.internalUnifySelectCheck) {
          const {
            value: {
              checkedKeys: I,
              indeterminateKeys: _
            }
          } = q;
          e.multiple ? il(M, !(I.includes(M.key) || _.includes(M.key))) : Gt([M.key], Fe([M.key]), {
            node: M.rawNode,
            action: "check"
          });
        }
        if (e.multiple) {
          const I = Array.from(Q.value), _ = I.findIndex((re) => re === M.key);
          ~_ ? e.cancelable && I.splice(_, 1) : ~_ || I.push(M.key), Bt(I, Fe(I), {
            node: M.rawNode,
            action: ~_ ? "unselect" : "select"
          });
        } else
          Q.value.includes(M.key) ? e.cancelable && Bt([], [], {
            node: M.rawNode,
            action: "unselect"
          }) : Bt([M.key], Fe([M.key]), {
            node: M.rawNode,
            action: "select"
          });
      }
    }
    function _n(M) {
      if (le && (window.clearTimeout(le), le = null), M.isLeaf) return;
      Y = M.key;
      const I = () => {
        if (Y !== M.key) return;
        const {
          value: _
        } = st;
        if (_ && _.key === M.key && !he.value.includes(M.key)) {
          const re = he.value.concat(M.key);
          Ke(re, Fe(re), {
            node: M.rawNode,
            action: "expand"
          });
        }
        le = null, Y = null;
      };
      M.shallowLoaded ? le = window.setTimeout(() => {
        I();
      }, 1e3) : le = window.setTimeout(() => {
        ee(M).then(() => {
          I();
        });
      }, 1e3);
    }
    function $n({
      event: M,
      node: I
    }) {
      !e.draggable || e.disabled || mt(I, e.disabledField) || (El({
        event: M,
        node: I
      }, !1), Xn({
        event: M,
        node: I.rawNode
      }));
    }
    function ea({
      event: M,
      node: I
    }) {
      !e.draggable || e.disabled || mt(I, e.disabledField) || Wn({
        event: M,
        node: I.rawNode
      });
    }
    function ta(M) {
      M.target === M.currentTarget && vt();
    }
    function la({
      event: M,
      node: I
    }) {
      It(), !(!e.draggable || e.disabled || mt(I, e.disabledField)) && Kn({
        event: M,
        node: I.rawNode
      });
    }
    function na({
      event: M,
      node: I
    }) {
      !e.draggable || e.disabled || mt(I, e.disabledField) || (Re = M.clientX, ge.value = I, Gn({
        event: M,
        node: I.rawNode
      }));
    }
    function El({
      event: M,
      node: I
    }, _ = !0) {
      var re;
      if (!e.draggable || e.disabled || mt(I, e.disabledField))
        return;
      const {
        value: Ae
      } = ge;
      if (!Ae) return;
      const {
        allowDrop: Be,
        indent: Ge
      } = e;
      _ && qn({
        event: M,
        node: I.rawNode
      });
      const Ye = M.currentTarget, {
        height: Pt,
        top: Tt
      } = Ye.getBoundingClientRect(), _e = M.clientY - Tt;
      let He;
      Be({
        node: I.rawNode,
        dropPosition: "inside",
        phase: "drag"
      }) ? _e <= 8 ? He = "before" : _e >= Pt - 8 ? He = "after" : He = "inside" : _e <= Pt / 2 ? He = "before" : He = "after";
      const {
        value: lt
      } = dt;
      let Pe, Le;
      const Ht = lt(I.key);
      if (Ht === null) {
        vt();
        return;
      }
      let qt = !1;
      He === "inside" ? (Pe = I, Le = "inside") : He === "before" ? I.isFirstChild ? (Pe = I, Le = "before") : (Pe = j.value[Ht - 1], Le = "after") : (Pe = I, Le = "after"), !Pe.isLeaf && he.value.includes(Pe.key) && (qt = !0, Le === "after" && (Pe = j.value[Ht + 1], Pe ? Le = "before" : (Pe = I, Le = "inside")));
      const Bl = Pe;
      if (st.value = Bl, !qt && Ae.isLastChild && Ae.key === Pe.key && (Le = "after"), Le === "after") {
        let Il = Re - M.clientX, Al = 0;
        for (; Il >= Ge / 2 && Pe.parent !== null && Pe.isLastChild && Al < 1; )
          Il -= Ge, Al += 1, Pe = Pe.parent;
        ht.value = Al;
      } else
        ht.value = 0;
      if ((Ae.contains(Pe) || Le === "inside" && ((re = Ae.parent) === null || re === void 0 ? void 0 : re.key) === Pe.key) && !(Ae.key === Bl.key && Ae.key === Pe.key)) {
        vt();
        return;
      }
      if (!Be({
        node: Pe.rawNode,
        dropPosition: Le,
        phase: "drag"
      })) {
        vt();
        return;
      }
      if (Ae.key === Pe.key)
        Mt();
      else if (Y !== Pe.key)
        if (Le === "inside") {
          if (e.expandOnDragenter) {
            if (_n(Pe), !Pe.shallowLoaded && Y !== Pe.key) {
              It();
              return;
            }
          } else if (!Pe.shallowLoaded) {
            It();
            return;
          }
        } else
          Mt();
      else
        Le !== "inside" && Mt();
      rt.value = Le, je.value = Pe;
    }
    function aa({
      event: M,
      node: I,
      dropPosition: _
    }) {
      if (!e.draggable || e.disabled || mt(I, e.disabledField))
        return;
      const {
        value: re
      } = ge, {
        value: Ae
      } = je, {
        value: Be
      } = rt;
      if (!(!re || !Ae || !Be) && e.allowDrop({
        node: Ae.rawNode,
        dropPosition: Be,
        phase: "drag"
      }) && re.key !== Ae.key) {
        if (Be === "before") {
          const Ge = re.getNext({
            includeDisabled: !0
          });
          if (Ge && Ge.key === Ae.key) {
            vt();
            return;
          }
        }
        if (Be === "after") {
          const Ge = re.getPrev({
            includeDisabled: !0
          });
          if (Ge && Ge.key === Ae.key) {
            vt();
            return;
          }
        }
        Qn({
          event: M,
          node: Ae.rawNode,
          dragNode: re.rawNode,
          dropPosition: _
        }), It();
      }
    }
    function oa() {
      gt();
    }
    function ia() {
      gt();
    }
    function ra(M) {
      var I;
      if (e.virtualScroll || e.internalScrollable) {
        const {
          value: _
        } = d;
        if (!((I = _ == null ? void 0 : _.containerRef) === null || I === void 0) && I.contains(M.relatedTarget))
          return;
        fe.value = null;
      } else {
        const {
          value: _
        } = s;
        if (_ != null && _.contains(M.relatedTarget)) return;
        fe.value = null;
      }
    }
    ce(fe, (M) => {
      var I, _;
      if (M !== null) {
        if (e.virtualScroll)
          (I = u.value) === null || I === void 0 || I.scrollTo({
            key: M
          });
        else if (e.internalScrollable) {
          const {
            value: re
          } = d;
          if (re === null) return;
          const Ae = (_ = re.contentRef) === null || _ === void 0 ? void 0 : _.querySelector(`[data-key="${kn(M)}"]`);
          if (!Ae) return;
          re.scrollTo({
            el: Ae
          });
        }
      }
    }), xl(Xt, {
      loadingKeysRef: oe,
      highlightKeySetRef: te,
      displayedCheckedKeysRef: F,
      displayedIndeterminateKeysRef: L,
      mergedSelectedKeysRef: Q,
      mergedExpandedKeysRef: he,
      mergedThemeRef: r,
      mergedCheckStrategyRef: J,
      nodePropsRef: Te(e, "nodeProps"),
      disabledRef: Te(e, "disabled"),
      checkableRef: Te(e, "checkable"),
      selectableRef: Te(e, "selectable"),
      expandOnClickRef: Te(e, "expandOnClick"),
      onLoadRef: Te(e, "onLoad"),
      draggableRef: Te(e, "draggable"),
      blockLineRef: Te(e, "blockLine"),
      indentRef: Te(e, "indent"),
      cascadeRef: Te(e, "cascade"),
      checkOnClickRef: Te(e, "checkOnClick"),
      checkboxPlacementRef: e.checkboxPlacement,
      droppingMouseNodeRef: st,
      droppingNodeParentRef: O,
      draggingNodeRef: ge,
      droppingPositionRef: rt,
      droppingOffsetLevelRef: ht,
      fNodesRef: j,
      pendingNodeKeyRef: fe,
      showLineRef: Te(e, "showLine"),
      disabledFieldRef: Te(e, "disabledField"),
      internalScrollableRef: Te(e, "internalScrollable"),
      internalCheckboxFocusableRef: Te(e, "internalCheckboxFocusable"),
      internalTreeSelect: e.internalTreeSelect,
      renderLabelRef: Te(e, "renderLabel"),
      renderPrefixRef: Te(e, "renderPrefix"),
      renderSuffixRef: Te(e, "renderSuffix"),
      renderSwitcherIconRef: Te(e, "renderSwitcherIcon"),
      labelFieldRef: Te(e, "labelField"),
      multipleRef: Te(e, "multiple"),
      overrideDefaultNodeClickBehaviorRef: Te(e, "overrideDefaultNodeClickBehavior"),
      spinPropsRef: Te(e, "spinProps"),
      handleSwitcherClick: Rl,
      handleDragEnd: la,
      handleDragEnter: $n,
      handleDragLeave: ea,
      handleDragStart: na,
      handleDrop: aa,
      handleDragOver: El,
      handleSelect: rl,
      handleCheck: il
    });
    function Aa(M, I) {
      var _, re;
      typeof M == "number" ? (_ = u.value) === null || _ === void 0 || _.scrollTo(M, I || 0) : (re = u.value) === null || re === void 0 || re.scrollTo(M);
    }
    const sa = {
      handleKeydown: Se,
      scrollTo: Aa,
      getCheckedData: () => {
        if (!e.checkable) return {
          keys: [],
          options: []
        };
        const {
          checkedKeys: M
        } = q.value;
        return {
          keys: M,
          options: Fe(M)
        };
      },
      getIndeterminateData: () => {
        if (!e.checkable) return {
          keys: [],
          options: []
        };
        const {
          indeterminateKeys: M
        } = q.value;
        return {
          keys: M,
          options: Fe(M)
        };
      }
    }, Dl = B(() => {
      const {
        common: {
          cubicBezierEaseInOut: M
        },
        self: {
          fontSize: I,
          nodeBorderRadius: _,
          nodeColorHover: re,
          nodeColorPressed: Ae,
          nodeColorActive: Be,
          arrowColor: Ge,
          loadingColor: Ye,
          nodeTextColor: Pt,
          nodeTextColorDisabled: Tt,
          dropMarkColor: _e,
          nodeWrapperPadding: He,
          nodeHeight: $e,
          lineHeight: lt,
          lineColor: Pe
        }
      } = r.value, Le = dl(He, "top"), Ht = dl(He, "bottom"), qt = cn(zt($e) - zt(Le) - zt(Ht));
      return {
        "--n-arrow-color": Ge,
        "--n-loading-color": Ye,
        "--n-bezier": M,
        "--n-font-size": I,
        "--n-node-border-radius": _,
        "--n-node-color-active": Be,
        "--n-node-color-hover": re,
        "--n-node-color-pressed": Ae,
        "--n-node-text-color": Pt,
        "--n-node-text-color-disabled": Tt,
        "--n-drop-mark-color": _e,
        "--n-node-wrapper-padding": He,
        "--n-line-offset-top": `-${Le}`,
        "--n-line-offset-bottom": `-${Ht}`,
        "--n-node-content-height": qt,
        "--n-line-height": lt,
        "--n-line-color": Pe
      };
    }), kt = l ? Ta("tree", void 0, Dl, e) : void 0;
    return Object.assign(Object.assign({}, sa), {
      mergedClsPrefix: t,
      mergedTheme: r,
      mergedRenderEmpty: A,
      rtlEnabled: o,
      fNodes: Wt,
      aip: ie,
      selfElRef: s,
      virtualListInstRef: u,
      scrollbarInstRef: d,
      handleFocusout: ra,
      handleDragLeaveTree: ta,
      handleScroll: oa,
      getScrollContainer: p,
      getScrollContent: C,
      handleAfterEnter: Kt,
      handleResize: ia,
      cssVars: l ? void 0 : Dl,
      themeClass: kt == null ? void 0 : kt.themeClass,
      onRender: kt == null ? void 0 : kt.onRender
    });
  },
  render() {
    var e;
    const {
      fNodes: t,
      internalRenderEmpty: l
    } = this;
    if (!t.length && l)
      return l();
    const {
      mergedClsPrefix: a,
      blockNode: i,
      blockLine: o,
      draggable: r,
      disabled: A,
      ellipsis: s,
      internalFocusable: d,
      checkable: u,
      handleKeydown: p,
      rtlEnabled: C,
      handleFocusout: v,
      scrollbarProps: c
    } = this, m = d && !A, g = m ? "0" : void 0, b = [`${a}-tree`, C && `${a}-tree--rtl`, u && `${a}-tree--checkable`, (o || i) && `${a}-tree--block-node`, o && `${a}-tree--block-line`, s && `${a}-tree--ellipsis`], w = (E) => "__motion" in E ? me(vi, {
      height: E.height,
      nodes: E.nodes,
      clsPrefix: a,
      mode: E.mode,
      onAfterEnter: this.handleAfterEnter
    }) : me(Hn, {
      key: E.key,
      tmNode: E,
      clsPrefix: a
    });
    if (this.virtualScroll) {
      const {
        mergedTheme: E,
        internalScrollablePadding: D
      } = this, q = dl(D || "0");
      return me(Fl, Object.assign({}, c, {
        ref: "scrollbarInstRef",
        onDragleave: r ? this.handleDragLeaveTree : void 0,
        container: this.getScrollContainer,
        content: this.getScrollContent,
        class: b,
        theme: E.peers.Scrollbar,
        themeOverrides: E.peerOverrides.Scrollbar,
        tabindex: g,
        onKeydown: m ? p : void 0,
        onFocusout: m ? v : void 0
      }), {
        default: () => {
          var J;
          return (J = this.onRender) === null || J === void 0 || J.call(this), t.length ? me(Ma, {
            ref: "virtualListInstRef",
            items: this.fNodes,
            itemSize: zt(E.self.nodeHeight),
            ignoreItemResize: this.aip,
            paddingTop: q.top,
            paddingBottom: q.bottom,
            class: this.themeClass,
            style: [this.cssVars, {
              paddingLeft: q.left,
              paddingRight: q.right
            }],
            onScroll: this.handleScroll,
            onResize: this.handleResize,
            showScrollbar: !1,
            itemResizable: !0
          }, {
            default: ({
              item: F
            }) => w(F)
          }) : Vl(this.$slots.empty, () => {
            var F;
            return [((F = this.mergedRenderEmpty) === null || F === void 0 ? void 0 : F.call(this)) || me(Ol, {
              class: `${a}-tree__empty`,
              theme: this.mergedTheme.peers.Empty,
              themeOverrides: this.mergedTheme.peerOverrides.Empty
            })];
          });
        }
      });
    }
    const {
      internalScrollable: x
    } = this;
    return b.push(this.themeClass), (e = this.onRender) === null || e === void 0 || e.call(this), x ? me(Fl, Object.assign({}, c, {
      class: b,
      tabindex: g,
      onKeydown: m ? p : void 0,
      onFocusout: m ? v : void 0,
      style: this.cssVars,
      contentStyle: {
        padding: this.internalScrollablePadding
      }
    }), {
      default: () => me("div", {
        onDragleave: r ? this.handleDragLeaveTree : void 0,
        ref: "selfElRef"
      }, this.fNodes.map(w))
    }) : me("div", {
      class: b,
      tabindex: g,
      ref: "selfElRef",
      style: this.cssVars,
      onKeydown: m ? p : void 0,
      onFocusout: m ? v : void 0,
      onDragleave: r ? this.handleDragLeaveTree : void 0
    }, t.length ? t.map(w) : Vl(this.$slots.empty, () => {
      var E;
      return [((E = this.mergedRenderEmpty) === null || E === void 0 ? void 0 : E.call(this)) || me(Ol, {
        class: `${a}-tree__empty`,
        theme: this.mergedTheme.peers.Empty,
        themeOverrides: this.mergedTheme.peerOverrides.Empty
      })];
    }));
  }
}), Si = /* @__PURE__ */ ne({
  __name: "LeftPanelHost",
  props: {
    width: { default: 320 },
    minWidth: { default: 260 },
    maxWidth: { default: 800 }
  },
  emits: ["update:width"],
  setup(e, { emit: t }) {
    const l = e, a = t, i = B(() => Math.min(Math.max(l.width, l.minWidth), l.maxWidth));
    let o = !1, r = 0, A = 0;
    function s(p) {
      o = !0, r = l.width, A = p.clientX, document.addEventListener("mousemove", d), document.addEventListener("mouseup", u), p.preventDefault();
    }
    function d(p) {
      if (!o) return;
      const C = p.clientX - A;
      let v = r + C;
      v = Math.min(Math.max(v, l.minWidth), l.maxWidth), a("update:width", v);
    }
    function u() {
      o = !1, document.removeEventListener("mousemove", d), document.removeEventListener("mouseup", u);
    }
    return Ct(() => {
      document.removeEventListener("mousemove", d), document.removeEventListener("mouseup", u);
    }), (p, C) => (T(), W("aside", {
      class: "left-panel-host",
      style: Ee({
        width: `${i.value}px`,
        flexBasis: `${i.value}px`
      })
    }, [
      ml(p.$slots, "default", {}, void 0, !0),
      K("div", {
        class: "resize-handle",
        onMousedown: s
      }, null, 32)
    ], 4));
  }
}), Mi = /* @__PURE__ */ ye(Si, [["__scopeId", "data-v-a809d129"]]), S = {
  Init: "init",
  // 文档初始化时
  SelectionChange: "selectionChange",
  // selection改变时
  UndoRedoChange: "UndoRedoChange",
  // undo redo 操作列表发生改变时
  ExportReady: "ExportReady",
  // 文档准备好导出时
  PagePositionChange: "pagePositionChange",
  // 页面位置改变
  LoadPageEnd: "loadPageEnd",
  // 页面load结束
  ZoomChange: "zoomChange"
  // 页面zoom改变
}, n = {
  //styles
  Bold: "bold",
  Underline: "underline",
  UnderlineColor: "underlineColor",
  StrikeThrough: "strikeThrough",
  Italic: "italic",
  FontSize: "fontSize",
  DecreaseIndent: "decreaseIndent",
  IncreaseIndent: "increaseIndent",
  DecreaseFontSize: "decreaseFontSize",
  IncreaseFontSize: "increaseFontSize",
  ChangeCase: "changeCase",
  Superscript: "superscript",
  Subscript: "subscript",
  TextHighlight: "textHighlight",
  CharacterShading: "characterShading",
  FontColor: "fontColor",
  FontName: "fontName",
  Color: "color",
  ParaAlignHorizontal: "paraAlignHorizontal",
  Bullet: "bullet",
  Numbering: "numbering",
  MultilevelList: "multilevelList",
  ParagraphShading: "paragraphShading",
  ParagraphBorder: "paragraphBorder",
  TableShading: "tableShading",
  TableBorder: "tableBorder",
  ApplyStyle: "applyStyle",
  ApplyTableStyle: "applyTableStyle",
  LineSpace: "lineSpace",
  ParaSymbol: "paraSymbol",
  FormatPainter: "formatPainter",
  OpenFontSettingsPanel: "openFontSettingsPanel",
  OpenParagraphSettingsPanel: "openParagraphSettingsPanel",
  ApplyParagraphSettings: "applyParagraphSettings",
  CharacterBorder: "CharacterBorder",
  ClearFormatting: "clearFormatting",
  // editor
  Undo: "undo",
  Redo: "redo",
  Zoom: "zoom",
  Export: "export",
  ExportPDF: "exportPDF",
  Open: "open",
  Copy: "copy",
  Paste: "paste",
  GoToPage: "goToPage",
  PagePositionChange: "pagePositionChange",
  PageViewSwitch: "pageViewSwitch",
  InsertPicture: "insertPicture",
  InsertTextBox: "insertTextBox",
  GetShapeTypeList: "getShapeTypeList",
  InsertShape: "insertShape",
  InsertTable: "insertTable",
  InsertSeparator: "insertSeparator",
  SearchReplaceWord: "searchReplaceWord",
  TableOperations: "tableOperations",
  TableCellOperations: "tableCellOperations",
  PaperOrientation: "paperOrientation",
  PaperSize: "paperSize",
  TrackChange: "trackChange",
  RevisionDisplayMode: "revisionDisplayMode",
  Cut: "cut",
  Delete: "delete",
  EditHeader: "editHeader",
  EditFooter: "editFooter",
  GotoFootnote: "gotoFootnote",
  GotoEndnote: "gotoEndnote",
  // 修订
  MarkUpStatus: "markUpStatus",
  ShowMarkUpType: "showMarkUpType",
  AcceptChange: "acceptChange",
  RejectChange: "rejectChange",
  PreviousChange: "previousChange",
  NextChange: "nextChange",
  SimplifiedToTraditional: "simplifiedToTraditional",
  DocumentEncryption: "documentEncryption",
  // view
  Ruler: "ruler",
  NavigationPanel: "navigationPanel",
  // table
  ClearTableStyle: "clearTableStyle",
  ShowTableDashedGrid: "showTableDashedGrid",
  TableDeleteOperations: "tableDeleteOperations",
  TableInsertOperations: "tableInsertOperations",
  MergeCells: "mergeCells",
  SplitTable: "splitTable",
  SplitCells: "splitCells",
  AutoFit: "autoFit",
  CellWidth: "cellWidth",
  CellHeight: "cellHeight",
  CellAlignVertical: "cellAlignVertical",
  OpenCellMarginsSettingsPanel: "openCellMarginsSettingsPanel",
  CellMarginTop: "cellMarginTop",
  CellMarginBottom: "cellMarginBottom",
  CellMarginLeft: "cellMarginLeft",
  CellMarginRight: "cellMarginRight",
  CellSpacing: "cellSpacing",
  TableSelect: "tableSelect",
  // 批注
  InsertComment: "insertComment",
  DeleteComment: "deleteComment",
  // 删除批注
  PreviousComment: "previousComment",
  // 上一个批注
  NextComment: "nextComment",
  // 下一个批注
  ShowHideComment: "showHideComment",
  // 显示隐藏批注
  UpdateComment: "updateComment",
  // 更新当前批注
  //  形状 右侧列表
  RightShapeSetTextBox: "rightShapeSetTextBox",
  // 设置文本框
  //  形状
  ShapeFill: "shapeFill",
  // 形状填充
  ShapeStroke: "shapeStroke",
  // 形状边框
  ShapeGroup: "shapeGroup",
  // 形状分组
  ShapeRotate: "shapeRotate",
  // 形状旋转
  ShapeAlign: "shapeAlign",
  // 形状对齐
  GetShapeAlign: "getShapeAlign",
  // 获取形状对齐
  ShapeBringToFront: "shapeBringToFront",
  // 形状带入前
  ShapeSendToBack: "shapeSendToBack",
  // 形状带入后
  ShapeSetHeight: "shapeSetHeight",
  // 形状高度设置
  ShapeSetWidth: "shapeSetWidth"
  // 形状宽度设置
}, tl = /* @__PURE__ */ new Set([
  n.Open,
  n.Export,
  n.ExportPDF,
  n.Copy,
  n.GoToPage,
  n.PagePositionChange,
  n.PageViewSwitch,
  n.Zoom,
  n.ParaSymbol,
  n.SearchReplaceWord,
  n.RevisionDisplayMode,
  n.ShowTableDashedGrid,
  n.TableSelect
]);
var ve = /* @__PURE__ */ ((e) => (e[e.Nil = 0] = "Nil", e[e.Table = 1] = "Table", e[e.Shape = 2] = "Shape", e[e.Text = 4] = "Text", e[e.SmartArt = 8] = "SmartArt", e[e.Chart = 16] = "Chart", e[e.Picture = 32] = "Picture", e[e.Notes = 64] = "Notes", e[e.GroupShape = 128] = "GroupShape", e[e.Connector = 256] = "Connector", e[e.GroupAllConnector = 512] = "GroupAllConnector", e))(ve || {}), Rn = /* @__PURE__ */ ((e) => (e[e.ShiftCellsLeft = 0] = "ShiftCellsLeft", e[e.ShiftCellsUp = 1] = "ShiftCellsUp", e[e.DeleteEntireRow = 2] = "DeleteEntireRow", e[e.DeleteCols = 4] = "DeleteCols", e))(Rn || {}), wl = /* @__PURE__ */ ((e) => (e.Start = "start", e.Insert = "insert", e.Layout = "layout", e.Review = "review", e.View = "view", e))(wl || {}), Zt = /* @__PURE__ */ ((e) => (e.TableLayout = "tableLayout", e.TableStyle = "tableStyle", e))(Zt || {});
const ul = {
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
  layout: {
    name: "layout",
    label: "toolbar.layout.title",
    component: "LayoutGroup"
  },
  review: {
    name: "review",
    label: "toolbar.review.title",
    component: "ReviewGroup"
  },
  view: {
    name: "view",
    label: "toolbar.view.title",
    component: "ViewGroup"
  }
}, Ql = {
  tableLayout: {
    name: "tableLayout",
    label: "toolbar.table.tableLayoutitle",
    component: "TableLayoutBarGroup"
  },
  tableStyle: {
    name: "tableStyle",
    label: "toolbar.table.tableStyleTitle",
    component: "TableStyleBarGroup"
  }
}, ki = { tableLayout: Ql.tableLayout, tableStyle: Ql.tableStyle };
var Pi = /* @__PURE__ */ ((e) => (e.GET = "get", e.SET = "set", e))(Pi || {}), Ve = /* @__PURE__ */ ((e) => (e.ADD_COMMENT = "add_comment", e.ADD_REPLY_COMMENT = "add_reply_comment", e.EDIT_COMMENT = "edit_comment", e.LIKE_COMMENT = "like_comment", e.RESOLVE_COMMENT = "resolve_comment", e.REMOVE_COMMENT = "remove_comment", e.FILTER_COMMENT = "filter_comment", e.UPDATE_ACTIVE_COMMENT = "update_active_comment", e))(Ve || {}), ve = /* @__PURE__ */ ((e) => e)(ve || {}), Ti = /* @__PURE__ */ ((e) => (e.Font = "FontSetting", e.Paragraph = "ParagraphSetting", e.Shape = "shape", e))(Ti || {}), ae = /* @__PURE__ */ ((e) => (e[e.IsParaInTable = 1] = "IsParaInTable", e[e.IsParaInTextBox = 2] = "IsParaInTextBox", e[e.IsDrawingSelect = 4] = "IsDrawingSelect", e[e.IsHaveTextShading = 8] = "IsHaveTextShading", e[e.IsCanCopy = 16] = "IsCanCopy", e[e.DrawingIsAnchor = 32] = "DrawingIsAnchor", e[e.DrawingIsInline = 64] = "DrawingIsInline", e[e.DrawingIsGroupShape = 128] = "DrawingIsGroupShape", e[e.DrawingIsPicture = 256] = "DrawingIsPicture", e[e.DrawingIsTextbox = 512] = "DrawingIsTextbox", e[e.DrawingIsShape = 1024] = "DrawingIsShape", e[e.DrawingIsChartShape = 2048] = "DrawingIsChartShape", e[e.DrawingIsDiagramsDrawing = 4096] = "DrawingIsDiagramsDrawing", e))(ae || {});
const vc = {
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
var at = /* @__PURE__ */ ((e) => (e.ALL = "all", e.RESOLVED = "resolved", e.UNRESOLVED = "unresolved", e))(at || {});
function Hi(e, t, l = window) {
  const a = (k) => {
    e.dispatch("file/onError", k);
  };
  l.addEventListener("FileError", a);
  const i = (k) => {
    e.dispatch("file/onReady", k), t.docReady = !0, t.refresh(S.Init);
  };
  l.addEventListener("DocumentReady", i);
  const o = () => {
    t.enableEditor();
  };
  l.addEventListener("EditorEnable", o);
  const r = () => {
    t.disableEditor();
  };
  l.addEventListener("EditorDisable", r);
  const A = (k) => {
    e.commit("command/setLoadEnd", !0), t.refresh(S.Init), t.refresh(S.LoadPageEnd), e.dispatch("file/onLoadPageEnd", k);
  };
  l.addEventListener("LoadAllPageEnd", A);
  const s = (k) => {
    e.dispatch("file/onExportReady", k), t.refresh(S.ExportReady);
  };
  l.addEventListener("ExportReady", s);
  const d = (k) => {
    var Q;
    Ri(e, k.detail), Bi(e, k == null ? void 0 : k.detail), Ii(e, k.detail), Wi(e, (Q = k.detail) == null ? void 0 : Q.info), t.refresh(S.SelectionChange);
  };
  l.addEventListener("SelectionChange", d);
  const u = (k) => {
    var he, j;
    (he = k.detail) != null && he.info;
    let { info: Q, resolve: se, reject: we } = k.detail || {}, G = (Q == null ? void 0 : Q.join(",")) || "";
    (j = t.api.uploadLocalImage(G)) == null || j.then((fe) => {
      se(fe);
    }).catch((fe) => {
      we(fe);
    });
  };
  l.addEventListener("UploadImage", u);
  const p = (k) => {
    t.refresh(S.UndoRedoChange), Sl(e);
  };
  l.addEventListener("UndoRedoChange", p);
  const C = (k) => {
    t.refresh(S.PagePositionChange);
  };
  l.addEventListener("PagePositionChange", C);
  const v = (k) => {
    t.refresh(S.ZoomChange);
  };
  l.addEventListener("ZoomChange", v);
  const c = (k) => {
    var se;
    k == null || k.detail;
    const Q = (se = k.detail) == null ? void 0 : se.active;
    e.commit("command/setFormatBrushActive", Q);
  };
  l.addEventListener("FormatPainterActive", c);
  const m = (k) => {
    e.commit("file/setShowFindDialog", !0);
  };
  l.addEventListener("OpenFindDialog", m);
  const g = (k) => {
    var we, G;
    let Q = ((we = k.detail) == null ? void 0 : we.formatRatio) || 0;
    Q = Q == 100 ? 99 : Q;
    const se = ((G = k.detail) == null ? void 0 : G.pageIndex) || 0;
    e.commit("file/setLoadingRatio", Q), e.commit("file/setPageCount", se);
  };
  l.addEventListener("DocumentLoading", g);
  const b = (k) => {
    var Q;
    t.notifySecurityError(((Q = k.detail) == null ? void 0 : Q.action) || "");
  };
  l.addEventListener("SecurityError", b);
  const w = (k) => {
    zi(e, k.detail);
  };
  l.addEventListener("OutlineChange", w);
  const x = (k) => {
    Vi(e, k.detail);
  };
  l.addEventListener("OutlineSelectionChange", x);
  const E = (k) => {
    Oi(e);
  };
  l.addEventListener("ThumbnailChange", E);
  const D = (k) => {
    Fi(e, k == null ? void 0 : k.detail);
  };
  l.addEventListener("PageSelectionChange", D);
  const q = (k) => {
    Zi(t, e, k == null ? void 0 : k.detail);
  };
  l.addEventListener("CommentsChange", q);
  const J = (k) => {
    ji(t, e, k == null ? void 0 : k.detail);
  };
  l.addEventListener("CommentsPageUpdate", J);
  const F = (k) => {
    Ui(e, k == null ? void 0 : k.detail);
  };
  l.addEventListener("CommentsSelection", F);
  const L = (k) => {
    k == null || k.detail;
  };
  l.addEventListener("CommentsLoaded", L);
  const Z = (k) => {
    Xi(e, k == null ? void 0 : k.detail);
  };
  return l.addEventListener("CommentsHasContent", Z), () => {
    l.removeEventListener("FileError", a), l.removeEventListener("DocumentReady", i), l.removeEventListener("EditorEnable", o), l.removeEventListener("EditorDisable", r), l.removeEventListener("LoadAllPageEnd", A), l.removeEventListener("ExportReady", s), l.removeEventListener("SelectionChange", d), l.removeEventListener("UploadImage", u), l.removeEventListener("UndoRedoChange", p), l.removeEventListener("PagePositionChange", C), l.removeEventListener("ZoomChange", v), l.removeEventListener("FormatPainterActive", c), l.removeEventListener("OpenFindDialog", m), l.removeEventListener("DocumentLoading", g), l.removeEventListener("SecurityError", b), l.removeEventListener("OutlineChange", w), l.removeEventListener("OutlineSelectionChange", x), l.removeEventListener("ThumbnailChange", E), l.removeEventListener("CommentsChange", q), l.removeEventListener("CommentsPageUpdate", J), l.removeEventListener("CommentsSelection", F), l.removeEventListener("CommentsLoaded", L), l.removeEventListener("CommentsHasContent", Z);
  };
}
function Ri(e, t) {
  if (!t) return;
  let l = t.paraFlag;
  e.commit("file/setParaFlag", l);
  let a = t.inTable;
  t.TableSelectChange && Sl(e);
  let o = { diagonalDown: a, diagonalUp: a };
  e.commit("command/setEnabledList", {
    cmd: n.ParagraphBorder,
    enabledList: o
  }), e.commit("file/setIsInTable", a), e.commit("file/setParaStyleId", t.paraPStyle || t.paraRStyle), e.dispatch("menu/SetTableBarVisible", { value: a }), e.commit("file/setParaLineRule", t.paraLineRule), e.commit("file/setAsianFont", t.chineseFontName), e.commit("file/setWesternFont", t.westernFontName), e.commit("command/setState", { cmd: n.StrikeThrough, ui: { value: t.strikeoutType === "sngStrike" } }), t.strikeoutType === "sngStrike" ? e.commit("file/setStrikeThroughType", 1) : t.strikeoutType === "dblStrike" ? e.commit("file/setStrikeThroughType", 2) : e.commit("file/setStrikeThroughType", 0), e.commit("file/setEmphasisMark", t.emphasisMark), e.commit("file/setSmallCaps", t.smallCaps), e.commit("file/setAllCaps", t.allCaps), e.commit("file/setVanish", t.vanish), e.commit("command/setEnabled", {
    cmd: n.Copy,
    enabled: t.canCopy === !0
  }), e.commit("command/setEnabled", {
    cmd: n.InsertComment,
    enabled: t.canAddComment
  });
  let r = [
    { cmd: n.Bold, key: "bold" },
    { cmd: n.FontColor, key: "fontColor" },
    { cmd: n.FontName, key: "fontName" },
    { cmd: n.FontSize, key: "fontSize", getVal: (A) => A ? String(A) : "" },
    { cmd: n.Italic, key: "italic" },
    { cmd: n.Underline, key: "underlineStyle" },
    { cmd: n.UnderlineColor, key: "underlineColor" },
    { cmd: n.Superscript, key: "vertAlign", getVal: (A) => A === "superscript" },
    { cmd: n.Subscript, key: "vertAlign", getVal: (A) => A === "subscript" },
    { cmd: n.TextHighlight, key: "highLight", getVal: (A) => A && String(A) === "none" ? "noFill" : String(A) },
    { cmd: n.CharacterBorder, key: "characterBorder" },
    { cmd: n.CharacterShading, key: "isHaveTextShading" },
    { cmd: n.ParagraphShading, key: "paraShadingColor" },
    { cmd: n.TableShading, key: "tableShading" },
    { cmd: n.ApplyStyle, key: "styleId" },
    { cmd: n.ApplyTableStyle, key: "tableStyleId" },
    { cmd: n.LineSpace, key: "paraLine" },
    { cmd: n.Bullet, key: "listNum" },
    { cmd: n.Numbering, key: "listNum" },
    { cmd: n.MultilevelList, key: "listLevel" },
    { cmd: n.ParaAlignHorizontal, key: "paraAlignHorizontal", getVal: (A) => A ?? null }
  ];
  if (a) {
    e.commit("file/setTableAutoLayout", t.TableAutoLayout), e.commit("file/setIsTextBoxSelectAll", t.isTextBoxSelectAll), e.commit("file/setTableSelectAll", t.TableSelectAll), e.commit("file/setTableStyleId", t.TableStyleId);
    let A = [
      { cmd: n.ShowTableDashedGrid, key: "ShowTableDashedGrid" },
      { cmd: n.CellWidth, key: "TableCellWidth", getVal: (s) => s != null ? wt(s * 0.1) : null },
      { cmd: n.CellHeight, key: "TableCellHeight", getVal: (s) => s != null ? wt(s * 0.1) : null },
      { cmd: n.CellAlignVertical, key: "TableCellAlign" },
      { cmd: n.CellMarginTop, key: "TableTcMarTop", getVal: (s) => s != null ? wt(s * 0.1) : null },
      { cmd: n.CellMarginBottom, key: "TableTcMarBottom", getVal: (s) => s != null ? wt(s * 0.1) : null },
      { cmd: n.CellMarginLeft, key: "TableTcMarLeft", getVal: (s) => s != null ? wt(s * 0.1) : null },
      { cmd: n.CellMarginRight, key: "TableTcMarRight", getVal: (s) => s != null ? wt(s * 0.1) : null },
      { cmd: n.CellSpacing, key: "TableCellSpacing", getVal: (s) => s != null ? wt(s * 0.2) : null }
    ];
    r = r.concat(A);
  }
  r.forEach(({ cmd: A, key: s, getVal: d }) => {
    let u;
    d ? u = d(t[s]) : u = t[s], e.commit("command/setState", {
      cmd: A,
      ui: {
        value: u
      }
    });
  }), Ei(e, t), a && Di(e, t), e.commit("command/setEnabled", { cmd: n.ApplyTableStyle, enabled: a === !0 }), e.commit("command/setEnabled", { cmd: n.ClearTableStyle, enabled: a === !0 }), e.commit("command/setEnabled", { cmd: n.TableShading, enabled: a === !0 }), e.commit("command/setEnabled", { cmd: n.TableBorder, enabled: a === !0 });
}
function wt(e) {
  return Math.round(e * 100) / 100;
}
function Ei(e, t) {
  let l = t.paraFlag;
  e.commit("file/setParaFlag", l), (l & ae.IsParaInTable) == ae.IsParaInTable, (l & ae.IsParaInTextBox) == ae.IsParaInTextBox, (l & ae.IsDrawingSelect) == ae.IsDrawingSelect, (l & ae.IsHaveTextShading) == ae.IsHaveTextShading;
  let a = (l & ae.DrawingIsAnchor) == ae.DrawingIsAnchor, i = (l & ae.DrawingIsInline) == ae.DrawingIsInline, o = (l & ae.DrawingIsGroupShape) == ae.DrawingIsGroupShape, r = (l & ae.DrawingIsPicture) == ae.DrawingIsPicture;
  (l & ae.DrawingIsTextbox) == ae.DrawingIsTextbox;
  let A = (l & ae.DrawingIsShape) == ae.DrawingIsShape, s = (l & ae.DrawingIsChartShape) == ae.DrawingIsChartShape;
  (l & ae.DrawingIsDiagramsDrawing) == ae.DrawingIsDiagramsDrawing;
  let d = [n.IncreaseFontSize, n.DecreaseFontSize, , n.ClearFormatting, n.ChangeCase, n.CharacterBorder], u = [n.Bold, n.Italic, n.Underline, n.StrikeThrough, n.Superscript, n.Subscript], p = [n.TextHighlight, n.FontColor, n.CharacterShading, n.OpenFontSettingsPanel], C = [n.Bullet, n.Numbering, n.MultilevelList, n.MultilevelList], v = [n.ParaAlignHorizontal, n.LineSpace, n.ParagraphShading, n.ParagraphBorder, n.OpenParagraphSettingsPanel];
  e.commit("command/setEnabled", { cmd: n.DecreaseIndent, enabled: !0 }), e.commit("command/setEnabled", { cmd: n.IncreaseIndent, enabled: !0 }), A ? (d.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), u.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), p.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), C.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), v.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), e.commit("command/setEnabled", { cmd: n.ParagraphShading, enabled: !1 })) : r ? (d.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: i });
  }), u.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: i });
  }), p.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: i });
  }), C.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: i });
  }), v.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: i });
  }), i ? e.commit("command/setEnabled", { cmd: n.ParagraphShading, enabled: !1 }) : a && (e.commit("command/setEnabled", { cmd: n.FontColor, enabled: !0 }), e.commit("command/setEnabled", { cmd: n.ClearFormatting, enabled: !0 }))) : o ? (d.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !1 });
  }), u.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !1 });
  }), p.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !1 });
  }), C.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !1 });
  }), v.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !1 });
  }), e.commit("command/setEnabled", { cmd: n.FontColor, enabled: !0 }), e.commit("command/setEnabled", { cmd: n.ClearFormatting, enabled: !0 })) : s ? (d.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), u.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), p.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), C.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: i });
  }), v.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: i });
  }), e.commit("command/setEnabled", { cmd: n.ChangeCase, enabled: !1 }), i ? e.commit("command/setEnabled", { cmd: n.ParagraphBorder, enabled: !1 }) : a && (e.commit("command/setEnabled", { cmd: n.CharacterBorder, enabled: !1 }), e.commit("command/setEnabled", { cmd: n.CharacterShading, enabled: !1 }))) : (d.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), u.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), p.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), C.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }), v.forEach(function(c) {
    e.commit("command/setEnabled", { cmd: c, enabled: !0 });
  }));
}
function Di(e, t) {
  e.commit("file/setTableCanMergeCell", t.TableCanMergeCell), e.commit("file/setTableSplitCellMaxRow", t.TableSplitCellMaxRow), e.commit("file/setTableSplitCellNSelectRow", t.TableSplitCellNSelectRow), e.commit("file/setTableSplitCellNSelectCol", t.TableSplitCellNSelectCol), e.commit("command/setEnabled", {
    cmd: n.MergeCells,
    enabled: t.TableCanMergeCell
  });
  let l = { splitTableWithRow: t.TableCanSplitTableWithRow, splitTableWithCol: t.TableCanSplitTableWithCol };
  e.commit("command/setEnabledList", {
    cmd: n.SplitTable,
    enabledList: l
  });
}
function Bi(e, t) {
  t && (e.commit("command/setCutAndCopyEndabled", t.canCopy === !0), e.commit("command/setFormatPaintEndabled", t.canCopy === !0));
}
function Ii(e, t) {
  e.getters["panel/isOpen"] !== !1 && (e.commit("file/setRefreshRightPanel", !0), setTimeout(() => {
    e.commit("file/setRefreshRightPanel", !1);
  }, 10));
}
function Sl(e) {
  e.commit("file/setRefreshTableStylePanel", !0), setTimeout(() => {
    e.commit("file/setRefreshTableStylePanel", !1);
  }, 10);
}
function zi(e, t) {
  e.commit("file/setRefreshOutline", !0), setTimeout(() => {
    e.commit("file/setRefreshOutline", !1);
  }, 10);
}
function Vi(e, t) {
  if (!t) return;
  let l = t.currentParaId;
  e.commit("file/setOutlineParaId", l);
}
function Oi(e) {
  e.commit("file/setThumbnailChange", !0), setTimeout(() => {
    e.commit("file/setThumbnailChange", !1);
  }, 10);
}
function Fi(e, t) {
  let l = t.action;
  e.commit("file/setThumbPageIndex", l + 1);
}
function Zi(e, t, l) {
  let a = l.commentId;
  En(e, t), t.commit("panel/setChangedCommentId", a), setTimeout(() => {
    t.commit("panel/setChangedCommentId", "");
  }, 10);
}
function En(e, t, l) {
  let a = [];
  const i = t == null ? void 0 : t.getters["command/getVal"](n.ShowHideComment);
  if (i === "hide")
    return;
  if (i === "contextual") {
    let u = t.getters["panel/pageIndexs"];
    if (t.getters["panel/pageUpdateIndex"] < 0) return;
    let C = t.getters["panel/pageDivs"];
    if (u.length != C.length) return;
    a = [];
    for (var o = 0; o < u.length; o++) {
      let v = e.api.getPageComments(u[o]);
      v.length < 1 || a.push({ pageIndex: u[o], target: C[o], comments: v });
    }
    Li(a);
  } else i === "list" && (a = e.api.getAllComments());
  const r = e.api.getCommentsAuthors(), A = {}, s = e.api.getFilterRevisionAuthors(), d = e.api.getShowRevisionTime();
  if (s && (A.tags = s === "all" ? r.map((u) => u.name) : s), d) {
    let u = d.start ? Date.parse(d.start) : null, p = d.end ? Date.parse(d.end) : null;
    A.time = u && p ? [u, p] : void 0;
  }
  t.commit("command/setState", { cmd: n.UpdateComment, ui: { value: { list: a, users: r, filterData: A } } });
}
function Li(e) {
  let t = e.length;
  for (var l = t - 1; l > -1; l--) {
    let a = e[l];
    Ni(a);
  }
}
function Ni(e) {
  if ((e == null ? void 0 : e.pageIndex) >= 0) {
    const t = e == null ? void 0 : e.target;
    (t == null || !t.isConnected) && (e.target = null, e.pageIndex = -1);
  }
}
function ji(e, t, l) {
  if (!l.container)
    return;
  l.pageIndex, t.commit("panel/setDivZoom", l.zoom), t.commit("panel/setPageDiv", l), t.commit("panel/setPageUpdateIndex", -1), t.commit("panel/setPageUpdateIndex", l.pageIndex), (t == null ? void 0 : t.getters["command/getVal"](n.ShowHideComment)) === "contextual" && l.comments && En(e, t);
}
function Ui(e, t) {
  let l = t.commentId;
  e.commit("panel/setSelectedCommentId", l);
}
function Xi(e, t) {
  e.commit("file/setHasComment", t.hasComment);
}
function Wi(e, t, l) {
  if (!t) return;
  const a = e.getters["command/map"];
  Object.keys(a).forEach((i) => {
    const o = a[i];
    if (!o.special) {
      let r = !1;
      if (o.enabledElement.length > 0 ? r = o.enabledElement.some((A) => (Number(t.selectType) & A) === A) : r = !0, r)
        if (o.disabledView.length > 0) {
          let A = t.viewName;
          A || (A = e.getters["command/viewName"]), r = !o.disabledView.some((s) => A === s);
        } else r = !0;
      r = Gi(e, t, i, r), e.commit("command/setEnabled", {
        cmd: i,
        enabled: r
      }), r ? Ki(e, i, t, o) : e.commit("command/clearState", { cmd: i });
    }
  });
}
function Ki(e, t, l, a) {
  if (l[t] === void 0) return;
  let i;
  a.getVal ? i = a.getVal(l[t]) : i = l[t], e.commit("command/setState", { cmd: t, ui: { value: i } });
}
function Gi(e, t, l, a) {
  return a;
}
const xe = Symbol("CommandService");
class qi {
  constructor(t) {
    et(this, "store");
    et(this, "api");
    et(this, "docReady");
    et(this, "eventTarget");
    et(this, "removeListeners");
    et(this, "handlers");
    et(this, "refreshers");
    et(this, "securityErrorHandler");
    et(this, "modeController");
    et(this, "removeModeListener");
    this.store = t.store, this.api = t.api, this.docReady = !1, this.eventTarget = t.eventTarget ?? window, this.removeListeners = () => {
    }, this.handlers = {}, this.refreshers = {}, this.securityErrorHandler = () => {
    }, this.modeController = null, this.removeModeListener = () => {
    };
  }
  initApi(t) {
    var l, a;
    this.docReady = !1, this.store.commit("command/resetCommandState"), (l = this.removeListeners) == null || l.call(this), (a = this.removeModeListener) == null || a.call(this), this.api.initApi(t), this.bindDocumentMode(t), this.syncReadOnlyState(), this.removeListeners = Hi(this.store, this, this.eventTarget);
  }
  initApp(t) {
    this.initApi(t);
  }
  destroy() {
    var t, l;
    (t = this.removeListeners) == null || t.call(this), (l = this.removeModeListener) == null || l.call(this), this.modeController = null, this.removeListeners = () => {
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
  enableEditor() {
    this.docReady = !0, this.refresh(S.Init);
  }
  disableEditor() {
    this.docReady = !1, this.refresh(S.Init);
  }
  canRefreshCommand(t) {
    return this.docReady ? !0 : this.isReadOnly() && this.store.getters["command/loadEnd"] === !0 && tl.has(t);
  }
  //refresheres
  registerHandler(t, l) {
    this.handlers[t], this.handlers[t] = l;
  }
  registerRefresher(t, l) {
    this.refreshers[t] = l;
  }
  refreshAll() {
    this.syncReadOnlyState(), this.refreshSome(Object.values(n));
  }
  refresh(t) {
    var a, i, o;
    this.syncReadOnlyState();
    const l = Object.values(n);
    for (const r of l) {
      const A = this.handlers[r];
      A && ((a = A.refresh) != null && a.has(t)) && ((o = (i = this.refreshers)[r]) == null || o.call(i, this));
    }
  }
  refreshSome(t) {
    var l, a;
    this.syncReadOnlyState();
    for (const i of t)
      (a = (l = this.refreshers)[i]) == null || a.call(l, this);
  }
  bindDocumentMode(t) {
    var l;
    this.modeController = ti(t), this.removeModeListener = ((l = this.modeController) == null ? void 0 : l.onChange((a) => {
      this.store.commit("command/setReadOnly", a), a && this.disableEditor();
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
  canRunInReadOnly(t, l) {
    var i;
    if (!tl.has(t))
      return !1;
    if (t !== n.SearchReplaceWord || !l)
      return !0;
    const a = (i = l == null ? void 0 : l.value) == null ? void 0 : i.action;
    return a === "search" || a === "next" || a === "prev" || a === "focusEditor";
  }
  /** 执行命令：统一入口 */
  async run(t, l) {
    this.syncReadOnlyState();
    const a = this.handlers[t];
    if (!a) {
      console.error(`[CommandService] no handler registered for "${t}"`);
      return;
    }
    this.isReadOnly() && !this.canRunInReadOnly(t, l) || await this.store.dispatch("command/run", {
      cmd: t,
      param: l,
      fn: async (i) => {
        await a.run(this.api, i);
      }
    });
  }
}
const Qi = { class: "global-basic-display-text count" }, Yi = /* @__PURE__ */ ne({
  __name: "SearchContentDialog",
  emits: ["update:show"],
  setup(e, { emit: t }) {
    const l = ue(xe), a = be(), i = f(""), o = f(0), r = f(0), A = f(null), s = B(() => a == null ? void 0 : a.getters["file/showFindDialog"]);
    ce(s, (w) => {
      w && c();
    });
    function d(w) {
      const x = { value: w };
      l.run(n.SearchReplaceWord, x);
    }
    function u() {
      if (!i.value) {
        r.value = 0, o.value = 0;
        return;
      }
      d({
        action: "search",
        val: i.value
      }), v();
    }
    function p() {
      d({
        action: "next"
      }), v();
    }
    function C() {
      d({
        action: "prev"
      }), v();
    }
    function v() {
      var w, x;
      o.value = ((w = a == null ? void 0 : a.getters["command/getVal"](n.SearchReplaceWord)) == null ? void 0 : w.countNum) || 0, r.value = ((x = a == null ? void 0 : a.getters["command/getVal"](n.SearchReplaceWord)) == null ? void 0 : x.totalCount) || 0;
    }
    function c() {
      i.value = l.api.getSearchSelectedWord() || "", setTimeout(g, 100), u();
    }
    function m() {
      d({
        action: "focusEditor"
      }), i.value = "", r.value = 0, o.value = 0, a.commit("file/setShowFindDialog", !1);
    }
    function g() {
      var w;
      (w = A == null ? void 0 : A.value) == null || w.focus();
    }
    function b(w) {
      w || m();
    }
    return (w, x) => (T(), W("div", null, [
      h(H(Dt), {
        show: s.value,
        "onUpdate:show": b,
        title: w.$t("toolbar.start.search"),
        width: 300,
        "show-mask": !1,
        draggable: !0
      }, {
        action: y(() => [
          h(H(Je), {
            label: w.$t("toolbar.start.prev"),
            onClickButton: x[2] || (x[2] = (E) => C()),
            type: "standard"
          }, null, 8, ["label"]),
          h(H(Je), {
            label: w.$t("toolbar.start.next"),
            onClickButton: x[3] || (x[3] = (E) => p())
          }, null, 8, ["label"])
        ]),
        default: y(() => [
          h(H(Ra), {
            value: i.value,
            "onUpdate:value": x[0] || (x[0] = (E) => i.value = E),
            placeholder: w.$t("toolbar.start.findPlaceHolder"),
            onInput: x[1] || (x[1] = (E) => u()),
            onKeydown: Ue(p, ["enter"]),
            ref_key: "inputInstRef",
            ref: A
          }, {
            suffix: y(() => [
              K("span", Qi, $(o.value) + "/" + $(r.value), 1)
            ]),
            _: 1
          }, 8, ["value", "placeholder"])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), Ji = /* @__PURE__ */ ye(Yi, [["__scopeId", "data-v-c6f85f1e"]]);
function Yl(e) {
  return !!e.Selection.callFun("getSelectedText");
}
function _i(e) {
  return e.Document.callFun("getContextContextMenuType");
}
const $i = "data:image/png;base64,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", At = {
  width: 6673,
  image: $i
}, Ne = {
  FontSettings: "fontSettings",
  ParagraphSettings: "paragraphSettings",
  CellMarginsSettings: "cellMarginsSettings",
  CommentPanel: "commentPanel",
  LayoutPanel: "layoutPanel",
  SetShapeAndTextPanel: "setShapeAndTextPanel"
}, Jt = Ea(), er = {
  namespaced: Jt.namespaced,
  state: () => ({
    ...Jt.state,
    selectedCommentId: null,
    changedCommentId: null,
    inputingCommentId: null,
    inputingReplyId: null,
    inputingText: null,
    showInputErrMsg: !1,
    showHideComment: !1,
    pageUpdateIndex: -1,
    pageIndexs: [],
    pageDivs: [],
    divZoom: 100,
    fiterUserIds: [],
    userInfo: null,
    addCommentComposing: !1,
    commentSelectedId: null,
    newCommentBool: !1,
    editCommentContent: ""
  }),
  getters: {
    ...Jt.getters,
    selectedCommentId: (e) => e.selectedCommentId,
    changedCommentId: (e) => e.changedCommentId,
    inputingCommentId: (e) => e.inputingCommentId,
    inputingReplyId: (e) => e.inputingReplyId,
    inputingText: (e) => e.inputingText,
    showInputErrMsg: (e) => e.showInputErrMsg,
    showHideComment: (e) => e.showHideComment,
    pageUpdateIndex: (e) => e.pageUpdateIndex,
    pageIndexs: (e) => e.pageIndexs,
    pageDivs: (e) => e.pageDivs,
    divZoom: (e) => e.divZoom,
    fiterUserIds: (e) => e.fiterUserIds,
    addCommentComposing: (e) => e.addCommentComposing,
    userInfo: (e) => e.userInfo,
    commentSelectedId: (e) => e.commentSelectedId,
    newCommentBool: (e) => e.newCommentBool,
    editCommentContent: (e) => e.editCommentContent
  },
  mutations: {
    ...Jt.mutations,
    setSelectedCommentId(e, t) {
      e.selectedCommentId = t;
    },
    setChangedCommentId(e, t) {
      e.changedCommentId = t;
    },
    setInputingCommentId(e, t) {
      e.inputingCommentId = t;
    },
    setInputingReplyId(e, t) {
      e.inputingReplyId = t;
    },
    setInputingText(e, t) {
      e.inputingText = t;
    },
    setShowInputErrMsg(e, t) {
      e.showInputErrMsg = t;
    },
    setShowHideComment(e, t) {
      e.showHideComment = t;
    },
    setPageUpdateIndex(e, t) {
      e.pageUpdateIndex = t;
    },
    setPageDiv(e, t) {
      let l = t.pageIndex, a = t.container, i = e.pageIndexs.indexOf(l);
      i < 0 ? (e.pageDivs.push(a), e.pageIndexs.push(l)) : e.pageDivs.splice(i, 1, a);
    },
    clearPages(e) {
      e.pageDivs.splice(0, e.pageDivs.length), e.pageIndexs.splice(0, e.pageIndexs.length);
    },
    setDivZoom(e, t) {
      e.divZoom = t;
    },
    setFiterUserIds(e, t) {
      e.fiterUserIds = t || [];
    },
    setAddCommentComposing(e, t) {
      e.addCommentComposing = t;
    },
    setUserInfo(e, t) {
      e.userInfo = t;
    },
    setCommentSelectedId(e, t) {
      e.commentSelectedId = t;
    },
    setNewCommentBool(e, t) {
      e.newCommentBool = t;
    },
    setEditCommentContent(e, t) {
      e.editCommentContent = t;
    }
  }
}, tr = { class: "standard-row" }, lr = ["onClick"], nr = /* @__PURE__ */ ne({
  __name: "tableCellAlignContent",
  props: {
    customStyles: { default: [
      { id: "top-left", img: "alignTopLeft" },
      { id: "top-center", img: "alignTopCenter" },
      { id: "top-right", img: "alignTopRight" },
      { id: "middle-left", img: "alignMiddleLeft" },
      { id: "middle-center", img: "alignCenter" },
      { id: "middle-right", img: "alignMiddleRight" },
      { id: "bottom-left", img: "alignBottomLeft" },
      { id: "bottom-center", img: "alignBottomCenter" },
      { id: "bottom-right", img: "alignBottomRight" }
    ] },
    disabled: { type: Boolean },
    val: {},
    buttonSize: { default: 22 },
    iconName: {},
    iconColor: {},
    iconSize: { default: 16 }
  },
  emits: ["trigger"],
  setup(e, { emit: t }) {
    const { t: l, te: a } = Oe(), i = ue(xe), o = e, r = t;
    f(o.val || "");
    function A(s) {
      r("trigger"), s.indexOf("top") > -1 ? i.run(n.CellAlignVertical, { value: "top" }) : s.indexOf("middle") > -1 ? i.run(n.CellAlignVertical, { value: "center" }) : s.indexOf("bottom") > -1 && i.run(n.CellAlignVertical, { value: "bottom" }), s.indexOf("left") > -1 ? i.run(n.ParaAlignHorizontal, { value: "left" }) : s.indexOf("center") > -1 ? i.run(n.ParaAlignHorizontal, { value: "center" }) : s.indexOf("right") > -1 && i.run(n.ParaAlignHorizontal, { value: "right" });
    }
    return (s, d) => (T(), W("div", tr, [
      (T(!0), W(it, null, ut(e.customStyles, (u) => (T(), W("div", {
        key: u.id,
        onClick: (p) => A(u.id)
      }, [
        K("div", null, [
          h(H(Ze), Da({ ref_for: !0 }, { name: u.img }, {
            size: 16,
            class: "button-icon"
          }), null, 16)
        ])
      ], 8, lr))), 128))
    ]));
  }
}), ar = /* @__PURE__ */ ye(nr, [["__scopeId", "data-v-b4eb2bed"]]), or = typeof navigator < "u" && /Mac|iPhone|iPad|iPod/i.test(navigator.platform), Ml = (e) => or ? `⌘${e}` : `Ctrl+${e}`;
function ir(e) {
  return {
    component: nl(Ze),
    props: e.iconName ? { name: e.iconName, size: e.size ?? 16 } : {
      x: e.x,
      y: e.y,
      size: e.size ?? 16,
      source: At.image,
      imageWidth: At.width
    }
  };
}
function rr(e, t) {
  function l(r) {
    return e.getters["command/active"](r) === !0;
  }
  function a(r) {
    return e.getters["command/can"](r) === !0;
  }
  function i(r) {
    return e.getters["command/getVal"](r);
  }
  function o(r, A) {
    return t.run(r, A);
  }
  return function(r) {
    return {
      id: r.id,
      label: r.label,
      tooltip: r.label,
      icon: ir(r),
      shortcut: r.shortcut,
      disabled: r.disabled ?? !a(r.command),
      get active() {
        if (r.toggle)
          return l(r.command);
        if (r.activeValue !== void 0)
          return i(r.command) === r.activeValue;
      },
      loading: e.getters["command/isRunning"](r.command) === !0,
      onTrigger: () => {
        if (r.triggrHeandler) {
          r.triggrHeandler();
          return;
        }
        o(r.command, {
          value: r.toggle ? !l(r.command) : r.value
        });
      }
    };
  };
}
function yt(e) {
  const t = e.action;
  return t({ id: "copy", label: e.t("toolbar.start.copy"), command: n.Copy, iconName: "ribbon_word_copy_16__clip_cell", value: !0, shortcut: Ml("C") });
}
function xt(e) {
  const t = e.action;
  return t({ id: "paste", label: e.t("toolbar.start.paste"), command: n.Paste, iconName: "Ribbon_word_past_24__clip_cell", size: 24, value: !0, shortcut: Ml("V") });
}
function St(e) {
  const t = e.action;
  return t({ id: "cut", label: e.t("toolbar.start.cut"), command: n.Cut, iconName: "ribbon_word_cut_16__clip_cell", value: !0, shortcut: Ml("X") });
}
function kl(e) {
  const t = e.action;
  return t({
    id: "font",
    label: e.t("panels.fontSettings.title") + "...",
    command: n.OpenFontSettingsPanel,
    iconName: "contextMenu_font",
    triggrHeandler: () => {
      e.store.commit("panel/openPanel", Ne.FontSettings);
    }
  });
}
function Pl(e) {
  const t = e.action;
  return t({
    id: "paragraph",
    label: e.t("dropDown.paragraph") + "...",
    command: n.OpenParagraphSettingsPanel,
    iconName: "contextMenu_paragraph",
    triggrHeandler: () => {
      e.store.commit("panel/openPanel", Ne.ParagraphSettings);
    }
  });
}
function Ar(e) {
  const t = e.action;
  return t({
    id: "decreaseIndent",
    label: e.t("toolbar.start.decreaseIndent"),
    command: n.DecreaseIndent,
    iconName: "Ribbon_word_Decrease_Indent_16__clip_cell"
  });
}
function sr(e) {
  const t = e.action;
  return t({
    id: "increaseIndent",
    label: e.t("toolbar.start.increaseIndent"),
    command: n.IncreaseIndent,
    iconName: "Ribbon_word_Increase_Indent_16__clip_cell"
  });
}
function Dn(e) {
  const t = e.action;
  return t({
    id: "formatPainter",
    label: e.t("toolbar.start.formatPainter"),
    command: n.FormatPainter,
    iconName: "Ribbon_word_geshishua_24__clip_cell"
  });
}
function Tl(e) {
  const t = e.action;
  return t({
    id: "insertComment",
    label: e.t("toolbar.review.comment.insert"),
    command: n.InsertComment,
    iconName: "insertComment_24"
  });
}
function dr(e) {
  const t = e.action;
  return t({
    id: "table",
    label: e.t("dropDown.table.delete"),
    command: n.TableDeleteOperations,
    x: -1184,
    y: -56,
    triggrHeandler: () => {
      e.commandService.run(n.TableDeleteOperations, { value: { cmd: "deleteTable" } });
    }
  });
}
function cr(e) {
  const t = e.action;
  return t({
    id: "selectTable",
    label: e.t("dropDown.table.select"),
    command: n.TableSelect,
    iconName: "no_icon",
    triggrHeandler: () => {
      e.commandService.run(n.TableSelect, { value: "table" });
    }
  });
}
function ll(e, t, l, a) {
  const i = e.action;
  return i({
    id: t,
    label: e.t(l),
    command: n.SplitTable,
    disabled: a,
    iconName: "no_icon",
    triggrHeandler: () => {
      e.commandService.run(n.SplitTable, { value: t });
    }
  });
}
function Bn(e) {
  const t = e.action;
  return {
    ...t({
      id: "tableContentAlign",
      label: e.t("dropDown.table.cellAlignType"),
      command: n.ParaAlignHorizontal,
      iconName: "alignTopLeft"
    }),
    kind: "submenu",
    menu: {
      width: 60,
      groups: [
        {
          id: "cellAlignType-1",
          items: [
            {
              kind: "control",
              id: "from-editor-change",
              closeOnTrigger: "popup",
              control: {
                component: nl(ar),
                props: {
                  width: 60,
                  title: e.t("dropDown.table.cellAlignType"),
                  cmd: n.ParaAlignHorizontal
                }
              }
            }
          ]
        }
      ]
    }
  };
}
function In(e) {
  const t = e.action;
  return {
    ...t({
      id: "cellInsert",
      label: e.t("toolbar.table.insert.title"),
      command: n.TableInsertOperations,
      x: -1200,
      y: -56
    }),
    kind: "submenu",
    menu: {
      groups: [
        {
          id: "cellInsert-1-1",
          items: [
            Ot(e, "above", "toolbar.table.insert.above", -1440, -56),
            Ot(e, "below", "toolbar.table.insert.below", -1456, -56),
            Ot(e, "left", "toolbar.table.insert.left", -1392, -56),
            Ot(e, "right", "toolbar.table.insert.right", -1408, -56),
            Ot(e, "insertCells", "toolbar.table.insert.insertCells", -1424, -56)
          ]
        }
      ]
    }
  };
}
function Ot(e, t, l, a, i) {
  const o = e.action;
  return o(t === "insertCells" ? {
    id: t,
    label: e.t(l),
    command: n.TableInsertOperations,
    x: a,
    y: i,
    triggrHeandler: () => {
      var A;
      let r = new Event(n.TableInsertOperations);
      (A = e.eventTarget) == null || A.dispatchEvent(r);
    }
  } : {
    id: t,
    label: e.t(l),
    command: n.TableInsertOperations,
    x: a,
    y: i,
    triggrHeandler: () => {
      e.commandService.run(n.TableInsertOperations, { value: { cmd: t } });
    }
  });
}
function zn(e) {
  const t = e.action;
  return t({
    id: "splitCells",
    label: e.t("toolbar.table.splitCells"),
    command: n.SplitCells,
    x: -1248,
    y: -56,
    triggrHeandler: () => {
      var a;
      let l = new Event(n.SplitCells);
      (a = e.eventTarget) == null || a.dispatchEvent(l);
    }
  });
}
function ur(e) {
  const t = e.action;
  return t({
    id: "deleteCell",
    label: e.t("dialogs.deleteTableCells.title"),
    command: n.TableDeleteOperations,
    x: -1168,
    y: -56,
    triggrHeandler: () => {
      var a;
      let l = new Event(n.TableDeleteOperations);
      (a = e.eventTarget) == null || a.dispatchEvent(l);
    }
  });
}
function Ft(e, t, l, a, i) {
  const o = e.action;
  return o({
    id: t,
    label: e.t(l),
    command: n.AutoFit,
    x: a,
    y: i,
    triggrHeandler: () => {
      e.commandService.run(n.AutoFit, { value: t });
    }
  });
}
function Vn(e) {
  const t = e.action;
  return {
    ...t({
      id: "autoFit",
      label: e.t("toolbar.table.autoFit.title"),
      command: n.AutoFit,
      iconName: "Ribbon_Word_form_autofit_24__clip_cell"
    }),
    kind: "submenu",
    menu: {
      groups: [
        {
          id: "autoFit-1-1",
          items: [
            Ft(e, "windows", "toolbar.table.autoFit.windows", -1552, -56),
            Ft(e, "contents", "toolbar.table.autoFit.contents", -1568, -56),
            Ft(e, "fixedColumnWidth", "toolbar.table.autoFit.fixedColumnWidth", -1584, -56),
            Ft(e, "distributeRows", "toolbar.table.autoFit.distributeRows", -1600, -56),
            Ft(e, "distributeCols", "toolbar.table.autoFit.distributeCols", -1616, -56)
          ]
        }
      ]
    }
  };
}
function hr(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    groups: [
      {
        id: "edit",
        items: [
          t({
            id: "editHeader",
            label: e.t("dropDown.editHeader"),
            command: n.EditHeader,
            iconName: "editHeader_16"
          })
        ]
      }
    ]
  };
}
function mr(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    groups: [
      {
        id: "edit",
        items: [
          t({
            id: "editFooter",
            label: e.t("dropDown.editFooter"),
            command: n.EditFooter,
            iconName: "editFooter_16"
          })
        ]
      }
    ]
  };
}
function pr(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      yt(e),
      St(e),
      xt(e)
    ],
    groups: [
      {
        id: "gotoFootnote-group",
        items: [
          kl(e),
          Pl(e),
          t({ id: "gotoFootnote", label: e.t("dropDown.gotoFootnote"), command: n.GotoFootnote, iconName: "Ribbon_word_bold_16__clip_cell" })
        ]
      }
    ]
  };
}
function fr(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      yt(e),
      St(e),
      xt(e)
    ],
    groups: [
      {
        id: "gotoEndnote-group",
        items: [
          kl(e),
          Pl(e),
          t({ id: "gotoEndnote", label: e.t("dropDown.gotoEndnote"), command: n.GotoEndnote, iconName: "Ribbon_word_bold_16__clip_cell" })
        ]
      }
    ]
  };
}
const gr = {
  common: {
    confirm: "OK",
    cancel: "Cancel",
    unit: {
      CM: "cm",
      MM: "mm"
    },
    httpsOnly: "Please use this feature in an HTTPS environment",
    clipboardShortcutTip: "Browser security restrictions blocked this button action. Please use the {shortcut} keyboard shortcut.",
    emptyFileUnsupported: "Opening empty (0 KB) files is not supported."
  },
  editorPopup: {
    miniToolbar: "Selection mini toolbar",
    contextMenu: "Selection context menu",
    alignment: "Paragraph alignment",
    lineSpacing: "Line spacing"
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
      undo: "Undo",
      redo: "Redo",
      copy: "Copy",
      paste: "Paste",
      cut: "Cut",
      formatPainter: "Format Painter",
      bold: "Bold",
      italic: "Italic",
      underline: {
        title: "Underline",
        moreUnderlines: "More Underlines"
      },
      strikeThrough: "Strikethrough",
      superscript: "Superscript",
      subscript: "Subscript",
      textHighlight: {
        title: "Text Highlight Color",
        black: "Black",
        blue: "Blue",
        cyan: "Turquoise",
        green: "Bright Green",
        magenta: "Pink",
        red: "Red",
        yellow: "Yellow",
        white: "White",
        darkBlue: "Dark Blue",
        darkCyan: "Teal",
        darkGreen: "Green",
        darkMagenta: "Violet",
        darkRed: "Dark Red",
        darkYellow: "Dark Yellow",
        darkGray: "Grey-50%",
        lightGray: "Grey-25%",
        none: "None",
        HighContrastOnly: "High Contrast Only",
        StopHighlighting: "Stop Highlighting"
      },
      characterShading: "Character Shading",
      fontClolor: "Font Color",
      fontSettings: "Font Settings",
      decreaseIndent: "Decrease Indent",
      increaseIndent: "Increase Indent",
      decreaseFontSize: "Decrease Font Size",
      increaseFontSize: "Increase Font Size",
      changeCase: {
        title: "Change Case",
        Sentence: "Sentence case",
        Lowercase: "lowercase",
        Uppercase: "UPPERCASE",
        CapitalizeEachWord: "Capitalize Each Word",
        Toggle: "tOGGLE cASE",
        HalfWidth: "Half-width",
        FullWidth: "Full-width"
      },
      horizontalAlignLeft: "Align Left",
      horizontalAlignCenter: "Center",
      horizontalAlignRight: "Align Right",
      horizontalAlignJustify: "Justify",
      horizontalAlignDistribute: "Distribute",
      paragraphShading: "Shading",
      border: {
        title: "Borders",
        type: {
          bottom: "Bottom Border",
          top: "Top Border",
          left: "Left Border",
          right: "Right Border",
          no: "No Border",
          all: "All Borders",
          outside: "Outside Borders",
          inside: "Inside Borders",
          insideHorizontal: "Inside Horizontal Border",
          insideVertical: "Inside Vertical Border",
          diagonalDown: "Diagonal Down Border",
          diagonalUp: "Diagonal Up Border"
        },
        style: {
          title: "Style",
          horizontalLine: "Horizontal Line",
          drawTable: "Draw Table",
          viewGridLines: "View Gridlines"
        },
        borderColor: "Border Color",
        borderStyle: "Border Style"
      },
      paragraphBorder: "Paragraph Border",
      paragraphSettings: "Paragraph Settings",
      styles: "Styles",
      styleGallery: "Styles",
      clearFormattingFromStyles: "Clear Formatting",
      style: {
        heading: "Heading",
        annotation: "Comment",
        header: "Header",
        footer: "Footer",
        text: "Text",
        Normal: "Normal",
        subject: "Subject",
        footnote: "Footnote",
        endnote: "Endnote",
        BalloonText: "Balloon Text",
        Subtitle: "Subtitle",
        Title: "Title",
        Quote: "Quote"
      },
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
        option: "More Bullets..."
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
        ideographic: "Ideographic Numbering, Wide period",
        option: "More Numbering..."
      },
      multilevelList: {
        title: "Multilevel List",
        none: "None"
      },
      listStyle: "List Style",
      lineSpace: "Line and paragraph spacing",
      lineSpacingOptions: "Line Spacing Options...",
      paraSymbol: "Show/Hide Editing Marks",
      paraSymbolParagraphMarks: "Show/Hide Paragraph Marks",
      paraSymbolPageBreak: "Show/Hide Page Breaks",
      paraSymbolSectionBreak: "Show/Hide Section Breaks",
      search: "Find",
      findPlaceHolder: "Enter search text",
      next: "Next",
      prev: "Previous",
      characterBorder: "Character Border",
      clearFormatting: "Clear All Formatting"
    },
    insert: {
      title: "Insert",
      separator: "Page Break",
      insertPageSeparator: "Page Breaks",
      insertSectionSeparator: "Section Breaks",
      nextPage: "Next Page",
      continuousPage: "Continuous",
      evenPage: "Even Page",
      oddPage: "Odd Page",
      table: "Table",
      row: "",
      column: "",
      tabletip: "Table",
      moreRowColumn: "More Rows and Columns",
      insertTable: "Insert Table",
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
        horizontal: "Draw Horizontal Text Box",
        vertical: "Draw Vertical Text Box"
      }
    },
    layout: {
      title: "Layout",
      paperOrientation: "Orientation",
      paperHorizontal: "Landscape",
      paperVertical: "Portrait",
      paperSize: "Size",
      paperSizeLabel: {
        a4: "A4",
        a3: "A3",
        kai8: "8 Kai",
        kai16: "16 Kai",
        kai16Large: "Large 16 Kai",
        kai32: "32 Kai",
        kai32Large: "Large 32 Kai",
        letter3: "Envelope #3",
        letter5: "Envelope #5",
        letter6: "Envelope #6",
        letter7: "Envelope #7",
        letter9: "Envelope #9"
      },
      paperSetting: "More Paper Sizes"
    },
    review: {
      title: "Review",
      comment: {
        insert: "New Comment",
        delete: "Delete",
        deleteAllInDocument: "Delete All Comments in Document",
        previous: "Previous Comment",
        next: "Next Comment",
        showHideComment: "Show Comments",
        contextual: "Contextual",
        commentPanel: "List"
      },
      trackChanges: {
        title: "Track Changes",
        accept: "Accept",
        reject: "Reject",
        previous: "Previous Change",
        next: "Next Change"
      },
      markUpStatus: {
        finalAndMarks: "All Markup",
        final: "Final",
        originalAndMarks: "Original Showing Markup",
        original: "Original"
      },
      showMarkUpType: {
        title: "Show Markup",
        Annotation: "Comment",
        Insert: "Insertions",
        Delete: "Deletions",
        Formatting: "Formatting",
        showRevisonsInBallons: "Show Revisions in Balloons",
        showAllRevisonsInline: "Show All Revisions Inline",
        SpecificPeople: "Specific People",
        AllReviewers: "All Reviewers",
        filter: {
          title: "Filter",
          reviewer: "Specific People",
          reviewTime: "Review Time",
          selectPlaceholder: "Select"
        }
      },
      AcceptChange: {
        title: "Accept",
        AcceptAndMoveToNext: "Accept and Move to Next",
        AcceptThisChange: "Accept This Change",
        AcceptAllChangesShown: "Accept All Changes Shown",
        AcceptAllChanges: "Accept All Changes",
        AcceptAllChangesAndStopTracking: "Accept All Changes and Stop Tracking"
      },
      RejectChange: {
        title: "Reject",
        RejectAndMoveToNext: "Reject and Move to Next",
        RejectThisChange: "Reject This Change",
        RejectAllChangesShown: "Reject All Changes Shown",
        RejectAllChanges: "Reject All Changes",
        RejectAllChangesAndStopTracking: "Reject All Changes and Stop Tracking"
      },
      simplifiedToTraditional: "Simplified To Traditional",
      documentEncryption: "Document Encryption"
    },
    view: {
      title: "View",
      notesMaster: "Notes Master",
      ruler: "Ruler",
      gridlines: "Gridlines",
      guides: "Guides",
      navigationPane: "Navigation Pane"
    },
    table: {
      tableLayoutitle: "Table Layout",
      tableStyleTitle: "Table Design",
      border: "Borders",
      shading: "Shading",
      borderAll: "All Borders",
      borderOutside: "Outside Borders",
      borderTop: "Top Border",
      borderBottom: "Bottom Border",
      borderLeft: "Left Border",
      borderDiagonalDown: "Diagonal Down Border",
      borderDiagonalUp: "Diagonal Up Border",
      borderInside: "Inside Borders",
      borderRight: "Right Border",
      borderNone: "No Border",
      borderInsideHorizontal: "Inside Horizontal Borders",
      borderInsideVertical: "Inside Vertical Borders",
      plainTables: "Plain Tables",
      gridTables: "Grid Tables",
      listTables: "List Tables",
      tableSettings: "Table Settings",
      clearTableStyle: "Clear Table Style",
      tableStyles: "Grid Table",
      tableStyleGallery: "Table Styles",
      otherTableStyles: "List Table",
      headerRow: "Header Row",
      firstColumn: "First Column",
      totalRow: "Total Row",
      lastColumn: "Last Column",
      bandedRow: "Banded Rows",
      bandedColumn: "Banded Columns",
      styleOptions: "Table Style Options",
      showTableDashedGrid: "View Gridlines",
      style: {
        "Table Grid": "Table Grid",
        "Medium List": "Medium List",
        Shading: "Shading",
        Plain: "Plain",
        Grid: "Grid",
        Table: "Table",
        Light: "Light",
        Dark: "Dark",
        Medium: "Medium",
        Accent: "Accent",
        Colorful: "Colorful",
        List: "List"
      },
      delete: {
        title: "Delete",
        cell: "Delete Cells",
        column: "Delete Columns",
        row: "Delete Rows",
        table: "Delete Table"
      },
      insert: {
        title: "Insert",
        above: "Insert Rows Above",
        below: "Insert Rows Below",
        left: "Insert Columns Left",
        right: "Insert Columns Right",
        insertCells: "Insert Cells"
      },
      mergeCells: "Merge Cells",
      splitTable: {
        title: "Split Table",
        row: "Split Table by Row",
        col: "Split Table by Column"
      },
      splitCells: "Split cells",
      autoFit: {
        title: "AutoFit",
        windows: "AutoFit Window",
        contents: "AutoFit Contents",
        transpose: "Transpose",
        fixedColumnWidth: "Fixed Column Width",
        distributeRows: "Distribute Rows",
        distributeCols: "Distribute Columns"
      },
      align: {
        top: "Align Top",
        bottom: "Align Bottom",
        center: "Align Middle"
      },
      cellMarginsSettings: "Cell Margins",
      select: {
        title: "Select",
        cell: "Select Cell",
        column: "Select Column",
        row: "Select Row",
        table: "Select Table"
      }
    }
  },
  panels: {
    layoutPanel: {
      title: "Layout",
      tabs: {
        position: "Position",
        wrapping: "Text Wrapping",
        size: "Size",
        text: "Text Options"
      },
      horizontal: {
        title: "Horizontal position",
        left: "Left",
        center: "Center",
        right: "Right"
      },
      vertical: {
        title: "Vertical position",
        top: "Top",
        center: "Center",
        bottom: "Bottom",
        inside: "Inside",
        outside: "Outside"
      },
      positionMode: "Position",
      alignment: "Alignment",
      relativeTo: "Relative to",
      bookPosition: "Book position",
      inside: "Inside",
      outside: "Outside",
      offsetDistance: "Offset",
      relativePosition: "Relative position",
      rightSide: "Right side",
      bottomSide: "Below",
      centimeter: " cm",
      modes: {
        align: "Aligned",
        book: "Book layout",
        absolute: "Absolute",
        relative: "Relative"
      },
      relative: {
        margin: "Margin",
        page: "Page",
        column: "Column",
        character: "Character",
        leftMargin: "Left margin",
        rightMargin: "Right margin",
        innerMargin: "Inside margin",
        outerMargin: "Outside margin",
        topMargin: "Top margin",
        bottomMargin: "Bottom margin",
        paragraph: "Paragraph",
        line: "Line"
      },
      wrapping: {
        title: "Wrapping style",
        wrapText: "Wrap text",
        distance: "Distance from text",
        top: "Top",
        bottom: "Bottom",
        left: "Left",
        right: "Right",
        types: {
          inline: "In line with text",
          square: "Square",
          tight: "Tight",
          topAndBottom: "Top and bottom",
          through: "Through",
          behindText: "Behind text",
          inFrontOfText: "In front of text"
        },
        sides: {
          both: "Both sides",
          left: "Left only",
          right: "Right only",
          largest: "Largest only"
        }
      },
      size: {
        title: "Size",
        height: "Height",
        width: "Width",
        heightValue: "Height",
        widthValue: "Width",
        relativeTo: "Relative to",
        modes: {
          absolute: "Absolute",
          relative: "Relative"
        },
        rotation: "Rotation",
        rotationAngle: "Rotation angle",
        scale: {
          title: "Scale",
          height: "Height",
          width: "Width",
          lockAspectRatio: "Lock aspect ratio",
          relativeToOriginalSize: "Relative to original picture size"
        },
        originalSize: "Original size",
        restoreOriginalSize: "Reset",
        originalHeight: "Height: {value} cm",
        originalWidth: "Width: {value} cm"
      },
      text: {
        title: "Text Box",
        verticalAlign: "Vertical alignment",
        top: "Top",
        middle: "Middle",
        bottom: "Bottom",
        topCenter: "Top centered",
        middleCenter: "Middle centered",
        bottomCenter: "Bottom centered",
        textDirection: "Text direction",
        horizontal: "Horizontal",
        vertical: "Vertical",
        rotate90: "Rotate all text 90°",
        rotate270: "Rotate all text 270°",
        textMargin: "Text margin",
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
        textAutoFit: "Text auto fit",
        noAutoFit: "Do not autofit",
        overflowTextIndent: "Shrink text on overflow",
        shapeForTextSize: "Resize shape to fit text",
        shapeAutoWrap: "Wrap text in shape",
        left: "Left",
        center: "Center",
        right: "Right",
        middleRight: "Right middle",
        middleMiddle: "Center middle",
        middleLeft: "Left middle"
      },
      options: {
        title: "Options",
        moveWithText: "Move object with text",
        lockAnchor: "Lock anchor"
      }
    },
    fontSettings: {
      title: "Font",
      chineseFont: "Asian text Font",
      westernFont: "Font",
      fontSize: "Size",
      fontStyle: {
        name: "Font Style",
        regular: "Regular",
        bold: "Bold",
        italic: "Italic",
        boldItalic: "Bold Italic"
      },
      alltext: {
        title: "All Text",
        fontColor: "Font Color",
        underline: "Underline Style",
        underlineColor: "Underline Color",
        none: "(None)",
        automatic: "Automatic",
        underlineType: {
          single: "Single",
          double: "Double",
          heavy: "Thick",
          dotted: "Dotted",
          dottedHeavy: "Dotted Thick",
          dash: "Dashed",
          dashHeavy: "Dashed Thick",
          dashLong: "Long Dashed",
          dashLongHeavy: "Long Dashed Thick",
          dotDash: "Dash Dot",
          dotDashHeavy: "Dash Dot Thick",
          dotdotDash: "Dash Dot Dot",
          dotdotDashHeavy: "Dash Dot Dot Thick",
          wavy: "Wavy",
          wavyHeavy: "Wavy Thick",
          wavyDouble: "Wavy Double"
        },
        emphasisMark: "Emphasis Mark",
        dotEmphasis: "Dot"
      },
      effects: {
        title: "Effects",
        strikethrough: "Strikethrough",
        doubleStrikethrough: "Double Strikethrough",
        superscript: "Superscript",
        subscript: "Subscript",
        smallCaps: "Small Caps",
        allCaps: "All Caps",
        hide: "Hidden"
      },
      placeholder: "Select"
    },
    paragraphSettings: {
      title: "Paragraph",
      placeholder: "Select",
      general: {
        title: "General",
        alignment: "Alignment",
        alignLeft: "Left",
        alignCenter: "Centered",
        alignRight: "Right",
        alignJustify: "Justified",
        alignDistribute: "Distributed",
        outlineLevel: "Outline Level",
        bodyText: "Body Text",
        outlineLevelValue: "Level {level}",
        collapsed: "Collapsed by default"
      },
      indentation: {
        title: "Indentation",
        leftIndent: "Left",
        rightIndent: "Right",
        inside: "Inside",
        outside: "Outside",
        specialIndent: "Special",
        specialIndentBy: "By",
        mirrorIndents: "Mirror indents",
        specialNone: "None",
        specialFirstLine: "First Line",
        specialHanging: "Hanging",
        autoAdjustRightIndent: "Automatically adjust right indent when document grid is defined"
      },
      spacing: {
        title: "Spacing",
        spacingBefore: "Before",
        spacingAfter: "After",
        lineSpacingRule: "Line Spacing",
        lineSpacing: "At",
        lineSingle: "Single",
        lineOnePointFive: "1.5 Lines",
        lineDouble: "Double",
        lineAtLeast: "At Least",
        lineExactly: "Exactly",
        lineMultiple: "Multiple",
        dontAddSpaceBetweenSameStyle: "Don't add space between paragraphs of the same style",
        alignToDocumentGrid: "Snap to grid when document grid is defined"
      },
      unitCharacter: "ch",
      unitLine: "line",
      unitPoint: "pt",
      unitMultiple: "x"
    },
    cellMarginsSettings: {
      title: "Table Options",
      defaultCellMargins: {
        title: "Default Cell Margins",
        top: "Top",
        bottom: "Bottom",
        left: "Left",
        right: "Right"
      },
      defaultCellSpacing: {
        title: "Default Cell Spacing",
        allowSpacingBetweenCells: "Allow Spacing Between Cells"
      },
      Options: {
        title: "Options",
        autoResizeToFitContents: "Automatically Resize to Fit Contents"
      }
    },
    comment: {
      title: "Comments",
      allComments: "All",
      resolvedComments: "Resolved",
      noCommmentInThisFile: "There are no comments in this file.",
      new: "New",
      items: "items",
      editCommment: "Edit Comment",
      like: "Like",
      placeholder: "Enter comment content",
      send: "Send",
      cancel: "Cancel",
      resolve: "Resolve",
      cancelResolved: "Unresolve",
      resolved: "Resolved",
      unResolved: "Unresolved",
      reopen: "Reopen",
      delete: "Delete",
      expand: "Expand ",
      moreReplies: " replies",
      ErrPostYourComment: "Press Enter to post your comment.",
      startAConversation: "Start a conversation",
      anotherCommnentInProgress: "Another comment is in progress.",
      unresolvedComments: "Unresolved",
      filterTitle: "Reviewer",
      filterAll: "All",
      filterTime: "Review Time",
      commentPlaceholder: "Enter comment content, press Enter to send, Shift+Enter to line break",
      replyPlaceholder: "Reply, press Enter to send, Shift+Enter to line break",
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
      save: "Save",
      more: "More actions",
      close: "Close thread",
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
      noMatchDesc: "Try switching tabs or adjusting the filters",
      liked: "Liked",
      dialogTitle: "One comment is not published",
      dialogDesc: "To publish the comment, continue editing",
      dialogConfirm: "Continue editing",
      dialogCancel: "Cancel comment"
    },
    view: {
      title: "Navigation",
      Headings: "Headings",
      Pages: "Pages",
      isLoading: "Loading...",
      Results: "Results"
    }
  },
  statusBar: {
    fullscreen: "Full Screen",
    pageNum: "Page Num",
    pages: "Page",
    pageViewSingle: "One Page",
    pageViewMulti: "Multiple Pages",
    pageViewWide: "Page Width",
    pageViewPageWidth: "Page Width"
  },
  dropDown: {
    editHeader: "Edit Header",
    editFooter: "Edit Footer",
    paragraph: "Paragraph",
    gotoFootnote: "Go to Footnote",
    gotoEndnote: "Go to Endnote",
    table: {
      delete: "Delete Table",
      select: "Select Table",
      cellAlignType: "Cell Alignment"
    },
    outlineTree: {
      promote: "Promote",
      demote: "demote",
      moveUp: "Move Up",
      moveDown: "Move Down",
      delete: "Delete",
      insertSameLevelBefore: "New Heading Before",
      insertSameLevelAfter: "New Heading After",
      insertNextLevelAfter: "New Subheading",
      showHeadingLevels: {
        title: "Show Heading Levels",
        showAll: "Show All",
        showHeadings1: "Show Headings 1",
        showHeadings2: "Show Headings 2",
        showHeadings3: "Show Headings 3",
        showHeadings4: "Show Headings 4",
        showHeadings5: "Show Headings 5",
        showHeadings6: "Show Headings 6",
        showHeadings7: "Show Headings 7",
        showHeadings8: "Show Headings 8",
        showHeadings9: "Show Headings 9"
      }
    }
  },
  dialogs: {
    paperSizeSet: {
      title: "Page Setup",
      width: "Width",
      height: "Height",
      errorMessage: "The measurement must be between 0.26 cm and 55.87 cm"
    },
    insertTable: {
      title: "Insert Table",
      row: "Row",
      column: "Column",
      rowErrorMessage: "The number must be between 1 and 32767",
      columnErrorMessage: "The number must be between 1 and 63"
    },
    pageSelector: {
      title: "Go To",
      jumpTo: "Enter page number",
      pageCountError: "The page number is invalid. Please try again."
    },
    deleteTableCells: {
      title: "Delete Cells",
      shiftCellsLeft: "Shift cells left",
      shiftCellsUp: "Shift cells up",
      deleteEntireRow: "Delete entire row",
      deleteEntireColumn: "Delete entire column"
    },
    insertTableCells: {
      title: "Insert Cells",
      shiftCellsRight: "Shift cells right",
      shiftCellsDown: "Shift cells down",
      insertEntireRow: "Insert entire row",
      insertEntireColumn: "Insert entire column"
    },
    splitCells: {
      rowsCount: "Number of rows:",
      colsCount: "Number of columns:",
      mergeCellsBeforeSplit: "Merge cells before split",
      rowErrorMessage_pre: "The number must be a divisor of ",
      rowErrorMessage: ".",
      columnErrorMessage: "The number must be between 1 and 63"
    }
  }
}, vr = hn(Ba, gr), On = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: vr
}, Symbol.toStringTag, { value: "Module" })), br = {
  common: {
    confirm: "确定",
    cancel: "取消",
    unit: {
      CM: "厘米",
      MM: "毫米"
    },
    httpsOnly: "请在https环境下使用该功能",
    clipboardShortcutTip: "受浏览器安全限制，无法通过按钮完成该操作，请使用快捷键 {shortcut}。",
    emptyFileUnsupported: "不支持打开 0KB 的空文件"
  },
  editorPopup: {
    miniToolbar: "所选内容快捷工具栏",
    contextMenu: "所选内容上下文菜单",
    alignment: "段落对齐",
    lineSpacing: "行距"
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
      undo: "撤销",
      redo: "重做",
      copy: "复制",
      paste: "粘贴",
      cut: "剪切",
      formatPainter: "格式刷",
      bold: "粗体",
      italic: "斜体",
      underline: {
        title: "下划线",
        moreUnderlines: "其他下划线"
      },
      strikeThrough: "删除线",
      superscript: "上标",
      subscript: "下标",
      textHighlight: {
        title: "文本突出显示",
        black: "黑色",
        blue: "蓝色",
        cyan: "青绿",
        green: "鲜绿",
        magenta: "粉红",
        red: "红色",
        yellow: "黄色",
        white: "白色",
        darkBlue: "深蓝",
        darkCyan: "青色",
        darkGreen: "绿色",
        darkMagenta: "紫罗兰",
        darkRed: "深红",
        darkYellow: "深黄",
        darkGray: "灰色-50%",
        lightGray: "灰色-25%",
        none: "无",
        HighContrastOnly: "仅限高对比度",
        StopHighlighting: "停止突出显示"
      },
      characterShading: "字符底纹",
      fontClolor: "字体颜色",
      fontSettings: "字体设置",
      decreaseIndent: "减少缩进量",
      increaseIndent: "增加缩进量",
      decreaseFontSize: "减小字号",
      increaseFontSize: "增大字号",
      changeCase: {
        title: "更改大小写",
        Sentence: "句首字母大写",
        Lowercase: "全部小写",
        Uppercase: "全部大写",
        CapitalizeEachWord: "每个单词首字母大写",
        Toggle: "切换大小写",
        HalfWidth: "半角",
        FullWidth: "全角"
      },
      horizontalAlignLeft: "左对齐",
      horizontalAlignCenter: "居中对齐",
      horizontalAlignRight: "右对齐",
      horizontalAlignJustify: "两端对齐",
      horizontalAlignDistribute: "分散对齐",
      paragraphShading: "段落底纹",
      border: {
        title: "边框",
        type: {
          bottom: "下框线",
          top: "上框线",
          left: "左框线",
          right: "右框线",
          no: "无框线",
          all: "所有框线",
          outside: "外侧框线",
          inside: "内部框线",
          insideHorizontal: "内部横框线",
          insideVertical: "内部竖框线",
          diagonalDown: "斜下框线",
          diagonalUp: "斜上框线"
        },
        style: {
          title: "样式",
          horizontalLine: "横线",
          drawTable: "绘制表格",
          viewGridLines: "查看网格线"
        },
        borderColor: "边框颜色",
        borderStyle: "边框样式"
      },
      style: {
        heading: "标题",
        annotation: "批注",
        header: "页眉",
        footer: "页脚",
        text: "文本",
        Normal: "正文",
        subject: "对象",
        footnote: "脚注",
        endnote: "尾注",
        BalloonText: "气球文字",
        Subtitle: "副标题",
        Title: "标题",
        Quote: "引用"
      },
      paragraphBorder: "段落边框",
      paragraphSettings: "段落设置",
      styles: "样式",
      styleGallery: "展开样式库",
      clearFormattingFromStyles: "清除格式",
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
      multilevelList: {
        title: "多级列表",
        none: "无"
      },
      listStyle: "List Style",
      lineSpace: "行间距",
      lineSpacingOptions: "行距选项...",
      paraSymbol: "显示/隐藏编辑标记",
      paraSymbolParagraphMarks: "显示/隐藏段落标记",
      paraSymbolPageBreak: "显示/隐藏分页符",
      paraSymbolSectionBreak: "显示/隐藏分节符",
      search: "搜索",
      findPlaceHolder: "请输入查找内容",
      next: "下一个",
      prev: "上一个",
      characterBorder: "字符边框",
      clearFormatting: "清除所有格式"
    },
    insert: {
      title: "插入",
      separator: "分页符",
      insertPageSeparator: "插入分页符",
      insertSectionSeparator: "插入分节符",
      nextPage: "下一页",
      continuousPage: "连续页",
      evenPage: "偶数页",
      oddPage: "奇数页",
      table: "表格",
      row: "行",
      column: "列",
      tabletip: "",
      moreRowColumn: "更多行列",
      insertTable: "插入表格",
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
      textBox: {
        name: "文本框",
        horizontal: "横向文本框",
        vertical: "竖向文本框"
      }
    },
    layout: {
      title: "布局",
      paperOrientation: "纸张方向",
      paperHorizontal: "横向",
      paperVertical: "纵向",
      paperSize: "纸张大小",
      paperSizeLabel: {
        a4: "A4",
        a3: "A3",
        kai8: "8开",
        kai16: "16开",
        kai16Large: "大16开",
        kai32: "32开",
        kai32Large: "大32开",
        letter3: "3号信封",
        letter5: "5号信封",
        letter6: "6号信封",
        letter7: "7号信封",
        letter9: "9号信封"
      },
      paperSetting: "页面设置"
    },
    review: {
      title: "审阅",
      comment: {
        insert: "新建批注",
        delete: "删除批注",
        deleteAllInDocument: "删除文档中的所有批注",
        previous: "上一条批注",
        next: "下一条批注",
        showHideComment: "批注列表",
        contextual: "嵌入式",
        commentPanel: "批注窗格"
      },
      trackChanges: {
        title: "修订",
        accept: "接受",
        reject: "拒绝",
        previous: "上一条批修订",
        next: "下一条修订"
      },
      markUpStatus: {
        finalAndMarks: "显示标记的最终状态",
        final: "最终状态",
        originalAndMarks: "显示标记的原始状态",
        original: "原始状态"
      },
      showMarkUpType: {
        title: "显示标记",
        Annotation: "批注",
        Insert: "插入",
        Delete: "删除",
        Formatting: "格式",
        showRevisonsInBallons: "在标记框显示",
        showAllRevisonsInline: "以嵌入方式显示",
        SpecificPeople: "特定人员",
        AllReviewers: "所有审阅者",
        filter: {
          title: "筛选",
          reviewer: "审阅人",
          reviewTime: "审阅时间",
          selectPlaceholder: "请选择"
        }
      },
      AcceptChange: {
        title: "接受",
        AcceptAndMoveToNext: "接受并移到下一处",
        AcceptThisChange: "接受此修订",
        AcceptAllChangesShown: "接受所有显示的修订",
        AcceptAllChanges: "接受所有修订",
        AcceptAllChangesAndStopTracking: "接受所有更改并停止修订"
      },
      RejectChange: {
        title: "拒绝",
        RejectAndMoveToNext: "拒绝并移到下一处",
        RejectThisChange: "拒绝此修订",
        RejectAllChangesShown: "拒绝所有显示的修订",
        RejectAllChanges: "拒绝所有修订",
        RejectAllChangesAndStopTracking: "拒绝所有更改并停止修订"
      },
      simplifiedToTraditional: "简转繁",
      documentEncryption: "文档加密"
    },
    view: {
      title: "视图",
      ruler: "标尺",
      gridlines: "网格线",
      guides: "参考线",
      navigationPane: "导航窗格"
    },
    table: {
      tableLayoutitle: "表格工具",
      tableStyleTitle: "表设计",
      border: "边框",
      shading: "底纹",
      borderAll: "所有框线",
      borderOutside: "外侧框线",
      borderTop: "上框线",
      borderBottom: "下框线",
      borderLeft: "左框线",
      borderRight: "右框线",
      borderNone: "无框线",
      borderDiagonalDown: "斜下框线",
      borderDiagonalUp: "斜上框线",
      borderInside: "内部框线",
      borderInsideHorizontal: "内部横框线",
      borderInsideVertical: "内部竖框线",
      plainTables: "普通表格",
      gridTables: "网格表",
      listTables: "清单表",
      tableSettings: "表格设置",
      clearTableStyle: "清除表格样式",
      tableStyles: "网格表",
      tableStyleGallery: "表格样式库",
      otherTableStyles: "清单表",
      headerRow: "标题行",
      firstColumn: "第一列",
      totalRow: "汇总行",
      lastColumn: "最后一列",
      bandedRow: "镶边行",
      bandedColumn: "镶边列",
      styleOptions: "表格样式选项",
      showTableDashedGrid: "显示虚框",
      style: {
        "Table Grid": "网格型",
        "Medium List": "中等深浅列表",
        Shading: "底纹",
        Plain: "无格式",
        Grid: "网格",
        Table: "表",
        Light: "浅色",
        Dark: "深色",
        Medium: "中等深浅",
        Accent: "着色",
        Colorful: "彩色",
        List: "清单"
      },
      delete: {
        title: "删除",
        cell: "单元格",
        column: "列",
        row: "行",
        table: "表格"
      },
      insert: {
        title: "插入",
        above: "在上方插入",
        below: "在下方插入",
        left: "在左侧插入",
        right: "在右侧插入",
        insertCells: "插入单元格"
      },
      mergeCells: "合并单元格",
      splitTable: {
        title: "拆分表格",
        row: "按行拆分",
        col: "按列拆分"
      },
      splitCells: "拆分单元格",
      autoFit: {
        title: "自动调整",
        windows: "根据窗口调整表格",
        contents: "根据内容调整表格",
        transpose: "行列互换",
        fixedColumnWidth: "固定列宽",
        distributeRows: "平均分布各行",
        distributeCols: "平均分布各列"
      },
      align: {
        top: "顶端对齐",
        bottom: "底端对齐",
        center: "垂直居中"
      },
      cellMarginsSettings: "单元格边距",
      select: {
        title: "选择",
        cell: "单元格",
        column: "列",
        row: "行",
        table: "表格"
      }
    }
  },
  panels: {
    layoutPanel: {
      title: "布局",
      tabs: {
        position: "位置",
        wrapping: "文字环绕",
        size: "大小",
        text: "文本选项"
      },
      horizontal: {
        title: "水平位置",
        left: "左对齐",
        center: "居中",
        right: "右对齐"
      },
      vertical: {
        title: "垂直位置",
        top: "顶端对齐",
        center: "居中",
        bottom: "下对齐",
        inside: "内部",
        outside: "外部"
      },
      positionMode: "定位方式",
      alignment: "对齐方式",
      relativeTo: "相对于",
      bookPosition: "版式位置",
      inside: "内部",
      outside: "外部",
      offsetDistance: "偏移距离",
      relativePosition: "相对位置",
      rightSide: "右侧",
      bottomSide: "下侧",
      centimeter: "厘米",
      modes: {
        align: "对齐",
        book: "书籍版式",
        absolute: "绝对",
        relative: "相对"
      },
      relative: {
        margin: "页边距",
        page: "页面",
        column: "栏",
        character: "字符",
        leftMargin: "左边距",
        rightMargin: "右边距",
        innerMargin: "内边距",
        outerMargin: "外边距",
        topMargin: "上边距",
        bottomMargin: "下边距",
        paragraph: "段落",
        line: "行"
      },
      wrapping: {
        title: "环绕方式",
        wrapText: "环绕文字",
        distance: "距正文",
        top: "上",
        bottom: "下",
        left: "左",
        right: "右",
        types: {
          inline: "嵌入型",
          square: "四周型",
          tight: "紧密型",
          topAndBottom: "上下型",
          through: "穿越型",
          behindText: "文字下方",
          inFrontOfText: "文字上方"
        },
        sides: {
          both: "两侧",
          left: "仅左侧",
          right: "仅右侧",
          largest: "仅最宽侧"
        }
      },
      size: {
        title: "尺寸",
        height: "高度",
        width: "宽度",
        heightValue: "高度值",
        widthValue: "宽度值",
        relativeTo: "相对于",
        modes: {
          absolute: "绝对",
          relative: "相对"
        },
        rotation: "旋转",
        rotationAngle: "旋转角度",
        scale: {
          title: "缩放",
          height: "高度",
          width: "宽度",
          lockAspectRatio: "锁定纵横比",
          relativeToOriginalSize: "相对原始图片大小"
        },
        originalSize: "原始尺寸",
        restoreOriginalSize: "恢复原始尺寸",
        originalHeight: "高度：{value} 厘米",
        originalWidth: "宽度：{value} 厘米"
      },
      text: {
        title: "文本框",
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
        rotate90: "所有文字旋转 90°",
        rotate270: "所有文字旋转 270°",
        textMargin: "文本边距",
        noMargin: "无边距",
        narrowMargin: "窄边距",
        normalMargin: "标准边距",
        wideMargin: "宽边距",
        increaseMargin: "增加边距",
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
        left: "左对齐",
        center: "居中",
        right: "右对齐",
        middleRight: "中部靠右",
        middleMiddle: "中部居中",
        middleLeft: "中部靠左"
      },
      options: {
        title: "选项",
        moveWithText: "对象随文字移动(M)",
        lockAnchor: "锁定标记(L)"
      }
    },
    fontSettings: {
      title: "字体",
      chineseFont: "中文字体",
      westernFont: "西文字体",
      fontSize: "字号",
      fontStyle: {
        name: "字形",
        regular: "常规",
        bold: "加粗",
        italic: "倾斜",
        boldItalic: "加粗倾斜"
      },
      alltext: {
        title: "所有文本",
        fontColor: "字体颜色",
        underline: "下划线线型",
        underlineColor: "下划线颜色",
        none: "(无)",
        automatic: "自动",
        underlineType: {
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
        },
        emphasisMark: "着重号",
        dotEmphasis: "着重号"
      },
      effects: {
        title: "效果",
        strikethrough: "删除线",
        doubleStrikethrough: "双删除线",
        superscript: "上标",
        subscript: "下标",
        smallCaps: "小型大写字母",
        allCaps: "全部大写字母",
        hide: "隐藏"
      },
      placeholder: "请选择"
    },
    paragraphSettings: {
      title: "缩进与间距",
      placeholder: "请选择",
      general: {
        title: "常规",
        alignment: "对齐方式",
        alignLeft: "左对齐",
        alignCenter: "居中",
        alignRight: "右对齐",
        alignJustify: "两端对齐",
        alignDistribute: "分散对齐",
        outlineLevel: "大纲级别",
        bodyText: "正文文本",
        outlineLevelValue: "{level} 级",
        collapsed: "默认情况下折叠"
      },
      indentation: {
        title: "缩进",
        leftIndent: "左侧",
        rightIndent: "右侧",
        inside: "内侧",
        outside: "外侧",
        specialIndent: "特殊格式",
        specialIndentBy: "度量值",
        specialNone: "无",
        specialFirstLine: "首行缩进",
        specialHanging: "悬挂缩进",
        mirrorIndents: "对称缩进",
        autoAdjustRightIndent: "如果定义了文档网格，则自动调整右缩进"
      },
      spacing: {
        title: "间距",
        spacingBefore: "段前",
        spacingAfter: "段后",
        lineSpacingRule: "行距",
        lineSpacing: "设置值",
        lineSingle: "单倍行距",
        lineOnePointFive: "1.5 倍行距",
        lineDouble: "双倍行距",
        lineAtLeast: "最小值",
        lineExactly: "固定值",
        lineMultiple: "多倍行距",
        dontAddSpaceBetweenSameStyle: "不要在相同样式的段落间增加间距",
        alignToDocumentGrid: "如果定义了文档网格，则对齐到网格"
      },
      unitCharacter: "字符",
      unitLine: "行",
      unitPoint: "磅",
      unitMultiple: "倍"
    },
    cellMarginsSettings: {
      title: "表格",
      defaultCellMargins: {
        title: "默认单元格边距",
        top: "上",
        bottom: "下",
        left: "左",
        right: "右"
      },
      defaultCellSpacing: {
        title: "默认单元格间距",
        allowSpacingBetweenCells: "允许调整单元格间距"
      },
      Options: {
        title: "选项",
        autoResizeToFitContents: "自动重调尺寸以适应内容"
      }
    },
    comment: {
      title: "批注列表",
      allComments: "全部",
      resolvedComments: "已解决",
      noCommmentInThisFile: "此文件中没有批注。",
      new: "新增",
      items: "项",
      editCommment: "编辑批注",
      like: "赞",
      placeholder: "请输入批注内容",
      send: "发送",
      cancel: "取消",
      resolve: "解决",
      cancelResolved: "取消解决",
      resolved: "已解决",
      unResolved: "待解决",
      reopen: "重新打开",
      delete: "删除",
      expand: "展开",
      moreReplies: "条回复",
      ErrPostYourComment: "请发布批注(Enter)。",
      startAConversation: "开始对话",
      anotherCommnentInProgress: "another commnent in progress",
      unresolvedComments: "待解决",
      filterTitle: "审阅人",
      filterAll: "全部",
      filterTime: "审阅时间",
      commentPlaceholder: "输入批注，按Enter发送，Shift+Enter换行",
      replyPlaceholder: "回复，按Enter发送，Shift+Enter换行",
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
      save: "保存",
      more: "更多操作",
      close: "关闭会话",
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
      noMatchDesc: "试试切换分类或调整筛选条件",
      liked: "点赞",
      dialogTitle: "有一条批注尚未发布",
      dialogDesc: "若要发布批注，请继续编辑",
      dialogConfirm: "继续编辑",
      dialogCancel: "放弃批注"
    },
    view: {
      title: "导航",
      Headings: "目录",
      Pages: "页面",
      isLoading: "加载中...",
      Results: "查找和替换"
    }
  },
  statusBar: {
    fullscreen: "全屏",
    pageNum: "页码",
    pages: "页面",
    pageViewSingle: "单页",
    pageViewMulti: "多页",
    pageViewWide: "宽页",
    pageViewPageWidth: "页宽"
  },
  dropDown: {
    editHeader: "编辑页眉",
    editFooter: "编辑页脚",
    paragraph: "段落",
    gotoFootnote: "定位至脚注",
    gotoEndnote: "定位至尾注",
    table: {
      delete: "删除表格",
      select: "全选表格",
      cellAlignType: "单元格对齐方式"
    },
    outlineTree: {
      promote: "升级",
      demote: "降级",
      moveUp: "上移",
      moveDown: "下移",
      delete: "删除",
      insertSameLevelBefore: "前方新增同级目录",
      insertSameLevelAfter: "后方新增同级目录",
      insertNextLevelAfter: "后方新增子目录",
      showHeadingLevels: {
        title: "显示目录层级",
        showAll: "显示全部",
        showHeadings1: "1级目录",
        showHeadings2: "2级目录",
        showHeadings3: "3级目录",
        showHeadings4: "4级目录",
        showHeadings5: "5级目录",
        showHeadings6: "6级目录",
        showHeadings7: "7级目录",
        showHeadings8: "8级目录",
        showHeadings9: "9级目录"
      }
    }
  },
  dialogs: {
    paperSizeSet: {
      title: "页面设置",
      width: "宽度",
      height: "高度",
      errorMessage: "度量值必须介于0.26厘米和55.87厘米之间"
    },
    insertTable: {
      title: "插入表格",
      row: "行",
      column: "列",
      rowErrorMessage: "数字必须介于1和32767之间",
      columnErrorMessage: "数字必须介于1和63之间"
    },
    pageSelector: {
      title: "跳转",
      jumpTo: "跳转到指定页码",
      pageCountError: "当前页码有误，请重新输入"
    },
    deleteTableCells: {
      title: "删除单元格",
      shiftCellsLeft: "右侧单元格左移",
      shiftCellsUp: "下方单元格上移",
      deleteEntireRow: "删除整行",
      deleteEntireColumn: "删除整列"
    },
    insertTableCells: {
      title: "插入单元格",
      shiftCellsRight: "活动单元格右移",
      shiftCellsDown: "活动单元格下移",
      insertEntireRow: "整行插入",
      insertEntireColumn: "整列插入"
    },
    splitCells: {
      rowsCount: "行数:",
      colsCount: "列数:",
      mergeCellsBeforeSplit: "拆分前合并单元格",
      rowErrorMessage_pre: "数字必须是",
      rowErrorMessage: "的约数",
      columnErrorMessage: "数字必须介于1和63之间"
    }
  }
}, wr = hn(Ia, br), Fn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wr
}, Symbol.toStringTag, { value: "Module" })), Cr = /* @__PURE__ */ Object.assign({ "./en-US.ts": On, "./zh-CN.ts": Fn }), yr = /* @__PURE__ */ Object.assign({ "./en-US.ts": On, "./zh-CN.ts": Fn });
function xr() {
  let e = {};
  return Jl(Cr, e), Jl(yr, e), e;
}
function Jl(e, t) {
  for (let l in e)
    if (e[l].default) {
      let a = l.substr(l.lastIndexOf("/") + 1, 5);
      t[a] ? t[a] = {
        ...e[a],
        ...e[l].default
      } : t[a] = e[l].default;
    }
}
let Et = "zh-CN";
function Sr(e) {
  return Et = e || Et, za({
    legacy: !1,
    locale: Et,
    messages: xr(),
    globalInjection: !0
  });
}
const Mr = /* @__PURE__ */ ne({
  __name: "CommandColorPaletteSmallButton",
  props: {
    cmd: {},
    tooltip: {},
    iconName: {},
    x: {},
    y: {},
    showFill: { type: Boolean },
    showAuto: { type: Boolean },
    defaultColor: {},
    recentColors: {},
    isSelectEvent: { type: Boolean }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const l = be(), a = ue(xe), { standardColors: i, themeColors: o, ensureLoaded: r } = mn(), A = f(!1), s = t, d = e, u = d.cmd ? B(() => l == null ? void 0 : l.getters["command/can"](d.cmd)) : f(!0), p = d.cmd ? B(() => l == null ? void 0 : l.getters["command/getVal"](d.cmd)) : B(() => d.defaultColor || ""), C = B(() => fn(p.value)), v = B(() => l == null ? void 0 : l.getters["file/recentColors"](d.cmd)), c = B(
      () => gn(p.value) ?? void 0
    );
    function m(w) {
      if (l.commit("file/addRecentColors", { cmd: d.cmd, recentColor: w }), d.isSelectEvent) {
        s("select", w), d.cmd && l.commit("command/setState", { cmd: d.cmd, ui: { value: w } });
        return;
      }
      const x = { value: w };
      d.cmd && a.run(d.cmd, x);
    }
    function g() {
      const w = { value: "noFill" };
      d.cmd && a.run(d.cmd, w);
    }
    function b(w) {
      A.value = w, w && r();
    }
    return (w, x) => (T(), de(H(pn), {
      val: C.value,
      "standard-colors": H(i),
      "theme-colors": H(o),
      "recent-colors": v.value,
      showFill: e.showFill,
      "show-auto": e.showAuto,
      onSelect: m,
      onClearFill: g,
      onShow: b,
      "selected-color-pos": c.value
    }, {
      default: y(() => [
        h(H(Va), {
          "resource-image": H(At).image,
          disabled: !H(u),
          x: e.x,
          y: e.y,
          "image-width": H(At).width,
          tooltip: e.tooltip,
          "sub-showing": A.value,
          "show-color-cube": !0,
          color: e.showFill ? C.value : C.value || "rgb(0, 0, 0)",
          "icon-name": e.iconName,
          onClick: x[0] || (x[0] = We(() => {
          }, ["stop"]))
        }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "color", "icon-name"])
      ]),
      _: 1
    }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "showFill", "show-auto", "selected-color-pos"]));
  }
}), Zn = /* @__PURE__ */ ne({
  __name: "CommandEditableSelect",
  props: {
    cmd: {},
    options: {},
    width: {},
    menuWidth: {},
    type: {},
    maxHeight: {},
    validateInput: { type: Function }
  },
  setup(e) {
    const t = be(), l = e, a = B(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), i = B(() => t == null ? void 0 : t.getters["command/getVal"](l.cmd)), o = ue(xe);
    function r(A) {
      const s = { value: A };
      o.run(l.cmd, s), t.commit("command/setState", {
        cmd: l.cmd,
        ui: { value: A }
      });
    }
    return (A, s) => (T(), de(H(pl), {
      "model-value": i.value,
      "onUpdate:modelValue": r,
      options: e.options,
      disabled: !a.value,
      width: e.width,
      menuWidth: e.menuWidth,
      maxHeight: e.maxHeight,
      "validate-input": e.validateInput,
      type: e.type
    }, null, 8, ["model-value", "options", "disabled", "width", "menuWidth", "maxHeight", "validate-input", "type"]));
  }
}), _l = nl(Zn), kr = nl(Mr), $t = f([]), Pr = wn("pptx", Et);
async function Tr() {
  var e;
  if ((e = ct) != null && e.length || await bn(), ct && ct.length !== $t.value.length) {
    const t = ct.map(({ fullName: l }) => ({
      label: l,
      value: l
    }));
    $t.value.splice(0, $t.value.length, ...t);
  }
}
function $l(e) {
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
                  component: _l,
                  props: {
                    cmd: n.FontName,
                    options: $t.value,
                    width: 150,
                    type: "font",
                    maxHeight: 200,
                    onClick: Tr
                  }
                }
              },
              {
                kind: "control",
                id: "font-size",
                control: {
                  component: _l,
                  props: {
                    cmd: n.FontSize,
                    options: Pr,
                    width: 64,
                    maxHeight: 200,
                    validateInput: vn
                  }
                }
              }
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
              t({ id: "bold", label: e.t("toolbar.start.bold"), command: n.Bold, iconName: "Ribbon_word_bold_16__clip_cell", toggle: !0 }),
              t({ id: "italic", label: e.t("toolbar.start.italic"), command: n.Italic, iconName: "Ribbon_word_Italic_16__clip_cell", toggle: !0 }),
              t({ id: "underline", label: e.t("toolbar.start.underline.title"), command: n.Underline, iconName: "Ribbon_word_underline_16__clip_cell", value: "single", activeValue: "single" }),
              t({ id: "strikeThrough", label: e.t("toolbar.start.strikeThrough"), command: n.StrikeThrough, iconName: "Ribbon_word_strikethrough_16__clip_cell", toggle: !0 })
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
                  component: kr,
                  props: {
                    cmd: n.FontColor,
                    x: -176,
                    y: -56,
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
              t({ id: "align-left", label: e.t("toolbar.start.horizontalAlignLeft"), command: n.ParaAlignHorizontal, iconName: "Ribbon_word_align_left_16__clip_cell", value: 1, activeValue: "left" }),
              t({ id: "align-center", label: e.t("toolbar.start.horizontalAlignCenter"), command: n.ParaAlignHorizontal, iconName: "Ribbon_word_center_16__clip_cell", value: 2, activeValue: "center" }),
              t({ id: "align-right", label: e.t("toolbar.start.horizontalAlignRight"), command: n.ParaAlignHorizontal, iconName: "Ribbon_word_align_right_16__clip_cell", value: 0, activeValue: "right" })
            ]
          }
          // {
          //     id: "cleanup",
          //     items: [
          //         action({ id: "clear-formatting", label: options.t("toolbar.start.clearFormattingFromStyles"), command: Commands.ClearAllFormatting, iconName: "Ribbon_word_clear_16__clip_cell", value: true }),
          //     ],
          // },
        ]
      }
    ],
    rightActions: [
      Tl(e)
    ]
  };
}
function Hr(e) {
  return e.action, {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      yt(e),
      St(e),
      xt(e)
    ],
    groups: [
      {
        id: "edit",
        items: [
          kl(e),
          Pl(e)
        ]
      },
      {
        id: "formatPainter",
        items: [
          Dn(e)
        ]
      },
      {
        id: "insertComment",
        items: [
          Tl(e)
        ]
      }
    ]
  };
}
function Rr(e) {
  return e.action, {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      yt(e),
      St(e),
      xt(e)
    ],
    groups: [
      {
        id: "edit",
        items: [
          Ar(e),
          sr(e)
        ]
      },
      {
        id: "formatPainter",
        items: [
          Dn(e)
        ]
      },
      {
        id: "insertComment",
        items: [
          Tl(e)
        ]
      }
    ]
  };
}
function Er(e, t) {
  const l = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      yt(e),
      St(e),
      xt(e)
    ],
    groups: [
      {
        id: "insert-delete",
        items: [
          In(e),
          l({ id: "mergeCells", label: e.t("toolbar.table.mergeCells"), command: n.MergeCells, iconName: "Ribbon_Word_form_Merge_Cells_24__clip_cell" }),
          zn(e),
          ur(e)
        ]
      },
      {
        id: "editTable",
        items: [
          cr(e),
          Vn(e),
          {
            ...l({
              id: "splitTable",
              label: e.t("toolbar.table.splitTable.title"),
              command: n.SplitTable,
              iconName: "no_icon"
            }),
            kind: "submenu",
            menu: {
              groups: [
                {
                  id: "splitTable-1-1",
                  items: [
                    ll(e, "row", "toolbar.table.splitTable.row", !(t != null && t.splitTableWithRow)),
                    ll(e, "col", "toolbar.table.splitTable.col", !(t != null && t.splitTableWithCol))
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        id: "Alignment",
        items: [
          Bn(e)
        ]
      }
    ]
  };
}
function Dr(e, t) {
  const l = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      yt(e),
      St(e),
      xt(e)
    ],
    groups: [
      {
        id: "insert-delete",
        items: [
          In(e),
          dr(e),
          {
            ...l({
              id: "splitTable",
              label: e.t("toolbar.table.splitTable.title"),
              command: n.SplitTable,
              iconName: "Ribbon_Word_form_autofit_24__clip_cell"
            }),
            kind: "submenu",
            menu: {
              groups: [
                {
                  id: "splitTable-1-1",
                  items: [
                    ll(e, "row", "toolbar.table.splitTable.row", !(t != null && t.splitTableWithRow)),
                    ll(e, "col", "toolbar.table.splitTable.col", !(t != null && t.splitTableWithCol))
                  ]
                }
              ]
            }
          },
          l({ id: "mergeCells", label: e.t("toolbar.table.mergeCells"), command: n.MergeCells, iconName: "Ribbon_Word_form_Merge_Cells_24__clip_cell" }),
          zn(e)
        ]
      },
      {
        id: "autoFitAndAlignment",
        items: [
          Vn(e),
          Bn(e)
        ]
      }
    ]
  };
}
function Br(e) {
  const t = e.action;
  return {
    ariaLabel: e.t("editorPopup.contextMenu"),
    quickActions: [
      yt(e),
      St(e),
      xt(e)
    ],
    groups: [
      {
        id: "delete-group",
        items: [
          t({ id: "deleteGroup", label: e.t("toolbar.table.delete.title"), command: n.Delete, iconName: "contextMenu_delete" })
        ]
      }
    ]
  };
}
const Ir = /* @__PURE__ */ ne({
  __name: "DocxEditorPopup",
  props: {
    eventTarget: {}
  },
  setup(e) {
    const t = ue(Ut, null), l = ue(xe), a = be(), { t: i } = Oe(), o = B(() => a.getters["command/loadEnd"]), r = B(() => a.getters["file/isInTable"]), A = f(null), s = f(null), d = f("body"), u = rr(a, l);
    function p() {
      return !0;
    }
    function C(c) {
      if (!o.value) return null;
      d.value = "body", A.value = null, s.value = null, v(c.trigger);
    }
    function v(c) {
      const m = _i(l.api);
      let g = a.getters["file/paraFlag"];
      (g & ae.IsParaInTable) == ae.IsParaInTable, (g & ae.IsParaInTextBox) == ae.IsParaInTextBox;
      let b = (g & ae.IsDrawingSelect) == ae.IsDrawingSelect;
      if ((g & ae.IsHaveTextShading) == ae.IsHaveTextShading, (g & ae.DrawingIsAnchor) == ae.DrawingIsAnchor, (g & ae.DrawingIsInline) == ae.DrawingIsInline, (g & ae.DrawingIsGroupShape) == ae.DrawingIsGroupShape, (g & ae.DrawingIsPicture) == ae.DrawingIsPicture, (g & ae.DrawingIsTextbox) == ae.DrawingIsTextbox, (g & ae.DrawingIsShape) == ae.DrawingIsShape, (g & ae.DrawingIsChartShape) == ae.DrawingIsChartShape, (g & ae.DrawingIsDiagramsDrawing) == ae.DrawingIsDiagramsDrawing, m === "header" && c === "contextMenu")
        s.value = hr({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window });
      else if (m === "footer" && c === "contextMenu")
        s.value = mr({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window });
      else if (m === "footnote" && c === "contextMenu")
        s.value = pr({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window });
      else if (m === "endnote" && c === "contextMenu")
        s.value = fr({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window });
      else if (r.value === !0) {
        const w = a.getters["file/tableSelectAll"];
        let x = a.getters["command/enabledList"](n.SplitTable);
        w ? s.value = Dr({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window }, x) : s.value = Er({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window }, x), (Yl(l.api) || c === "contextMenu") && (A.value = $l({ action: u, t: i, commandService: l, store: a }));
      } else if (b === !0)
        s.value = Br({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window });
      else {
        let w = a.getters["command/getVal"](n.Numbering);
        (Yl(l.api) || c === "contextMenu") && (A.value = $l({ action: u, t: i, commandService: l, store: a })), w === void 0 ? s.value = Hr({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window }) : s.value = Rr({ action: u, t: i, commandService: l, store: a, eventTarget: (t == null ? void 0 : t.eventTarget) ?? window });
      }
    }
    return (c, m) => (T(), de(H(Oa), {
      "event-target": e.eventTarget,
      "is-selection-expanded": p,
      "mini-toolbar": A.value,
      "context-menu": s.value,
      onInteractionChanged: C
    }, null, 8, ["event-target", "mini-toolbar", "context-menu"]));
  }
}), zr = /* @__PURE__ */ ye(Ir, [["__scopeId", "data-v-892a95c8"]]);
function en(e, t, l, a) {
  return e.done ? [
    {
      label: t("panels.comment.reopen"),
      value: "reopen",
      key: "reopen"
    },
    {
      label: t("panels.comment.delete"),
      value: "delete",
      key: "delete",
      disabled: l.isReadOnly()
    }
  ].concat(a ? tn(e, t, l) : []) : [
    {
      label: t("panels.comment.delete"),
      value: "delete",
      key: "delete",
      disabled: l.isReadOnly()
    }
  ].concat(a ? tn(e, t, l) : []);
}
function tn(e, t, l) {
  return [
    {
      label: t("panels.comment.liked"),
      value: "liked",
      key: "liked",
      disabled: l.isReadOnly()
    }
  ];
}
const Vr = /* @__PURE__ */ ne({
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
    const t = e, l = f(t.defaultColor), a = f(t.defaultBackground);
    function i(o) {
      if (!(t.selected || t.disabled))
        switch (o.type) {
          case "mouseleave":
            l.value = t.defaultColor, a.value = t.defaultBackground;
            break;
          case "mousedown":
            l.value = t.pressedColor, a.value = t.pressedBackground;
            break;
          case "mouseenter":
          case "mouseup":
            l.value = t.hoverColor, a.value = t.hoverBackground;
            break;
        }
    }
    return ce(() => t.selected, (o) => {
      l.value = o ? t.selectedColor : t.defaultColor, a.value = o ? t.selectedBackground : t.defaultBackground;
    }, { immediate: !0 }), (o, r) => (T(), W("div", {
      class: "status-icon",
      style: Ee({ backgroundColor: a.value }),
      onMouseenter: i,
      onMouseleave: i,
      onMousedown: i,
      onMouseup: i
    }, [
      h(H(Ze), {
        name: e.name,
        size: e.size,
        iconColor: l.value,
        disabled: e.disabled
      }, null, 8, ["name", "size", "iconColor", "disabled"])
    ], 36));
  }
}), ft = /* @__PURE__ */ ye(Vr, [["__scopeId", "data-v-2288cb47"]]), Or = { key: 0 }, Fr = { key: 1 }, Zr = /* @__PURE__ */ ne({
  __name: "CommentInput",
  props: {
    commentId: {},
    message: {},
    disabled: { type: Boolean },
    editBoolean: { type: Boolean }
  },
  emits: ["save", "cancel", "editing"],
  setup(e, { expose: t, emit: l }) {
    const a = e, i = l, o = ue(xe), r = f(a.message ?? ""), A = f(), s = f();
    let d = !1;
    ce(() => a.message, (w) => {
      w && w.trim().length > 0 ? r.value = w.replaceAll(/<\/br>/g, `
`) : r.value = "";
    }, { immediate: !0 }), ce(() => A.value, (w) => {
      w && w.focus();
    }), ce(() => r.value, (w, x) => {
      w.length === 0 && x.length > 0 && (d = !0, ze(() => {
        d = !1;
      })), i("editing", w.length > 0, w);
    });
    function u() {
      ze(() => {
        s.value ? s.value.focus() : A.value && A.value.focus(), b();
      });
    }
    function p(w) {
      if (w.shiftKey) {
        if (w.preventDefault(), !(w.target instanceof HTMLTextAreaElement)) return;
        const x = w.target, { selectionStart: E, selectionEnd: D, value: q } = x, J = q.slice(0, E), F = `
`, L = J.length + F.length;
        r.value = J + F + q.slice(D), ze(() => {
          x.setSelectionRange(L, L), b();
        });
        return;
      }
      i("save", a.commentId, r.value), r.value = "";
    }
    function C() {
      i("save", a.commentId, r.value), r.value = "";
    }
    function v() {
      i("cancel", a.commentId, r.value, !0), r.value = "", u();
    }
    function c() {
      u();
    }
    function m() {
      v();
    }
    function g() {
      d || a.editBoolean || i("cancel", a.commentId, r.value, !0);
    }
    function b() {
      var x;
      const w = (x = A.value) == null ? void 0 : x.$el;
      w && (w.style.height = "auto", w.style.height = `${w.scrollHeight}px`);
    }
    return t({
      focus: c,
      blur: m,
      commentId: a.commentId
    }), (w, x) => {
      const E = N("n-input"), D = N("n-button"), q = N("n-space");
      return T(), W("div", {
        class: "comment-inputposer",
        style: Ee({ padding: r.value.length === 0 ? "0px" : "0px 0px 10px", border: r.value.length === 0 ? "none" : "1px solid #d5d9e0" })
      }, [
        r.value.length === 0 ? (T(), W("div", Or, [
          h(E, {
            ref_key: "inputRef",
            ref: s,
            class: "comment-input-normal",
            disabled: e.disabled,
            value: r.value,
            "onUpdate:value": x[0] || (x[0] = (J) => r.value = J),
            type: "text",
            placeholder: w.$t("panels.comment.placeholder"),
            "on-blur": g
          }, null, 8, ["disabled", "value", "placeholder"])
        ])) : (T(), W("div", Fr, [
          h(E, {
            rows: 1,
            type: "textarea",
            class: "comment-input textarea-text",
            ref_key: "textAreaRef",
            ref: A,
            value: r.value,
            "onUpdate:value": x[1] || (x[1] = (J) => r.value = J),
            autosize: "",
            bordered: !1,
            autofocus: !0,
            placeholder: w.$t("panels.comment.replyPlaceholder"),
            onKeydown: x[2] || (x[2] = Ue((J) => p(J), ["enter"])),
            id: e.commentId,
            onInput: u,
            disabled: H(o).isReadOnly() || e.disabled,
            onFocusout: g
          }, null, 8, ["value", "placeholder", "id", "disabled"]),
          h(q, {
            justify: "end",
            style: { "margin-right": "5px" }
          }, {
            default: y(() => [
              h(D, {
                disabled: H(o).isReadOnly() || e.disabled,
                size: "tiny",
                onClick: v
              }, {
                default: y(() => [
                  Me($(w.$t("common.cancel")), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              h(D, {
                disabled: H(o).isReadOnly() || e.disabled,
                size: "tiny",
                type: "info",
                onMousedownCapture: x[3] || (x[3] = We((J) => C(), ["stop"]))
              }, {
                default: y(() => [
                  Me($(w.$t("panels.comment.send")), 1)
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
}), Hl = /* @__PURE__ */ ye(Zr, [["__scopeId", "data-v-7a4eb657"]]), Lr = { style: { display: "flex", "justify-content": "space-between", "align-items": "center" } }, Nr = { style: { display: "flex", "justify-content": "flex-start", "align-items": "center" } }, jr = ["src"], Ur = {
  key: 2,
  class: "avatar-icon"
}, Xr = { style: { "font-size": "11px" } }, Wr = {
  key: 0,
  style: { display: "flex", "justify-content": "flex-end", "align-items": "center", gap: "5px" }
}, Kr = { key: 1 }, Gr = {
  key: 0,
  style: { padding: "5px 0px 5px 33px" }
}, qr = {
  key: 1,
  style: { margin: "5px 0px" }
}, Qr = {
  key: 0,
  class: "message message-row message-collapsed"
}, Yr = ["innerHTML"], Jr = ["disabled", "aria-hidden", "tabindex", "aria-label", "title"], _r = ["innerHTML"], $r = {
  key: 2,
  class: "linkshow"
}, eA = { style: { "margin-right": "5px", color: "var(--accent-color-blue)" } }, tA = { style: { "max-width": "200px", "word-break": "break-all" } }, lA = /* @__PURE__ */ ne({
  __name: "MainCommentItem",
  props: {
    item: {},
    userId: {},
    showInputId: {},
    hideMessage: { type: Boolean },
    selected: { type: Boolean },
    small: { type: Boolean },
    showMenu: { type: Boolean },
    hideMenuButton: { type: Boolean }
  },
  emits: ["likeComment", "changeResolve", "deleteComment", "replyComment"],
  setup(e, { expose: t, emit: l }) {
    const a = be(), { t: i } = Oe(), o = e, r = l, A = f(!1), s = f(!1), d = f(!1), u = f(!1), p = f(null), C = ue(xe), v = ue("editState"), c = f(), m = B(() => o.item.text.replaceAll(`
`, "</br>").replace(/\u0020|\u00A0/g, "&nbsp;").replace(/\u3000|\u2003/g, "&emsp;")), g = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => w());
    ce([() => o.hideMessage, () => o.selected], () => {
      s.value = !1;
    }), ce([() => o.hideMessage, () => o.selected, m, s], async () => {
      o.hideMessage || (s.value = !1), await ze(), b();
    }, { immediate: !0 }), Ct(() => {
      g == null || g.disconnect();
    });
    function b() {
      g == null || g.disconnect();
      const Z = p.value;
      if (!Z) {
        d.value = !1;
        return;
      }
      g == null || g.observe(Z), w();
    }
    function w() {
      const Z = p.value;
      if (!Z || !o.hideMessage || s.value) {
        d.value = !1;
        return;
      }
      d.value = Z.scrollWidth > Z.clientWidth + 1 || Z.scrollHeight > Z.clientHeight + 1;
    }
    function x() {
      s.value = !0;
    }
    function E() {
      (v == null ? void 0 : v.value) === null && !o.item.done && (A.value = !0, v.value = o.item.id);
    }
    function D(Z, k) {
      r("replyComment", Z, k), v.value = null, A.value = !1;
    }
    function q(Z, k, Q) {
      (v == null ? void 0 : v.value) === Z && !Q || (A.value = !1, v.value = null);
    }
    function J(Z) {
      Z === "reopen" ? r("changeResolve", o.item, !1) : Z === "delete" ? r("deleteComment", o.item.id) : Z === "liked" && r("likeComment", !o.item.liked, o.item);
    }
    function F(Z, k) {
      Z && (v.value = o.item.id), a.commit("panel/setEditCommentContent", k);
    }
    function L() {
      var Z;
      (Z = c.value) == null || Z.focus();
    }
    return t({
      focus: L
    }), (Z, k) => {
      const Q = N("n-ellipsis"), se = N("n-space"), we = N("n-dropdown");
      return T(), W(it, null, [
        K("div", Lr, [
          K("div", Nr, [
            e.item.user.avatar ? (T(), W("img", {
              key: 0,
              src: e.item.user.avatar,
              alt: "",
              style: { width: "28px", height: "28px", "margin-right": "5px", display: "block" }
            }, null, 8, jr)) : e.item.user.name ? (T(), W("div", {
              key: 1,
              class: "avatar-icon",
              style: Ee({ backgroundColor: e.item.user.color ?? null })
            }, $(e.item.user.name.slice(0, 1)), 5)) : (T(), W("div", Ur, [
              h(H(Ze), {
                name: "defaultAvatar",
                size: 24
              })
            ])),
            h(se, {
              vertical: "",
              style: { gap: "0px" }
            }, {
              default: y(() => [
                h(Q, {
                  style: Ee([{ "font-weight": "700", "max-width": "115px" }, { maxWidth: e.small ? "87px" : "115px" }]),
                  class: tt({ "small-name": e.small })
                }, {
                  default: y(() => [
                    Me($(e.item.user.name), 1)
                  ]),
                  _: 1
                }, 8, ["style", "class"]),
                K("div", Xr, $(new Date(e.item.date).toLocaleString().replaceAll("/", "-").split(":").slice(0, 2).join(":")), 1)
              ]),
              _: 1
            })
          ]),
          e.small ? (T(), W("div", Kr, [
            !e.showMenu && !u.value ? (T(), W("div", {
              key: 0,
              class: tt({ "resolved-icon": !0, resolved: !e.item.done })
            }, $(e.item.done ? Z.$t("panels.comment.resolvedComments") : Z.$t("panels.comment.unresolvedComments")), 3)) : e.hideMenuButton ? ke("", !0) : (T(), de(se, {
              key: 1,
              horizontal: "",
              style: { gap: "0px", "justify-content": "flex-end", "flex-flow": "nowrap" }
            }, {
              default: y(() => [
                e.item.done ? ke("", !0) : (T(), de(ft, {
                  key: 0,
                  name: "resolve_16",
                  style: { "font-size": "10px" },
                  selected: !1,
                  disabled: H(C).isReadOnly(),
                  onClick: k[3] || (k[3] = () => r("changeResolve", e.item, !0)),
                  class: "resolve-icon"
                }, null, 8, ["disabled"])),
                h(we, {
                  show: u.value,
                  "onUpdate:show": k[4] || (k[4] = (G) => u.value = G),
                  size: "small",
                  options: H(en)(e.item, H(i), H(C), e.small),
                  trigger: "click",
                  onSelect: k[5] || (k[5] = (G) => J(G)),
                  "render-label": (G) => me("span", { style: "font-size:12px" }, G.label)
                }, {
                  default: y(() => [
                    h(ft, {
                      name: "more_16",
                      style: { "font-size": "10px" },
                      selected: !1
                    })
                  ]),
                  _: 1
                }, 8, ["show", "options", "render-label"])
              ]),
              _: 1
            }))
          ])) : (T(), W("div", Wr, [
            K("div", {
              class: tt({ "resolved-icon": !0, resolved: !e.item.done })
            }, $(e.item.done ? Z.$t("panels.comment.resolvedComments") : Z.$t("panels.comment.unresolvedComments")), 3),
            e.hideMenuButton ? ke("", !0) : (T(), de(se, {
              key: 0,
              horizontal: "",
              style: { gap: "0px", "justify-content": "space-between", "flex-flow": "nowrap", "flex-grow": "1" }
            }, {
              default: y(() => [
                h(ft, {
                  name: "like_16",
                  selected: e.item.liked,
                  style: { "font-size": "10px" },
                  onClick: k[0] || (k[0] = () => r("likeComment", !e.item.liked, e.item)),
                  disabled: H(C).isReadOnly()
                }, null, 8, ["selected", "disabled"]),
                e.item.done ? ke("", !0) : (T(), de(ft, {
                  key: 0,
                  name: "resolve_16",
                  style: { "font-size": "10px" },
                  selected: !1,
                  disabled: H(C).isReadOnly(),
                  onClick: k[1] || (k[1] = () => r("changeResolve", e.item, !0)),
                  class: "resolve-icon"
                }, null, 8, ["disabled"])),
                h(we, {
                  size: "small",
                  options: H(en)(e.item, H(i), H(C)),
                  trigger: "click",
                  onSelect: k[2] || (k[2] = (G) => J(G)),
                  "render-label": (G) => me("span", { style: "font-size:12px" }, G.label)
                }, {
                  default: y(() => [
                    h(ft, {
                      name: "more_16",
                      style: { "font-size": "10px" },
                      selected: !1
                    })
                  ]),
                  _: 1
                }, 8, ["options", "render-label"])
              ]),
              _: 1
            }))
          ]))
        ]),
        A.value && e.userId === e.item.user.id && H(v) == e.item.id ? (T(), W("div", Gr, [
          h(Hl, {
            disabled: e.item.done,
            commentId: String(e.item.id),
            message: e.item.text,
            onSave: D,
            ref_key: "currentReplyInput",
            ref: c,
            onCancel: q,
            class: "childInput",
            editBoolean: A.value,
            onEditing: k[6] || (k[6] = (G, he) => F(G, he))
          }, null, 8, ["disabled", "commentId", "message", "editBoolean"])
        ])) : (T(), W("div", qr, [
          e.hideMessage && !s.value ? (T(), W("div", Qr, [
            m.value.length > 0 ? (T(), W("div", {
              key: 0,
              ref_key: "messagePreviewRef",
              ref: p,
              class: "message-preview",
              innerHTML: m.value,
              onClick: k[7] || (k[7] = () => {
                d.value || (s.value = !0), E();
              })
            }, null, 8, Yr)) : ke("", !0),
            K("button", {
              type: "button",
              class: tt(["message-more", { "message-more--hidden": !d.value }]),
              disabled: !d.value,
              "aria-hidden": !d.value,
              tabindex: d.value ? 0 : -1,
              "aria-label": Z.$t("panels.comment.expand"),
              title: Z.$t("panels.comment.expand"),
              onClick: We(x, ["stop"])
            }, [
              h(H(Ze), {
                name: "more_16",
                size: 16
              })
            ], 10, Jr)
          ])) : m.value.length > 0 ? (T(), W("div", {
            key: 1,
            class: "message message-row",
            onClick: E,
            innerHTML: m.value
          }, null, 8, _r)) : ke("", !0)
        ])),
        e.item.likers && e.item.likers.length > 0 ? (T(), W("div", $r, [
          h(H(Ze), { name: "liked_16" }),
          K("span", eA, $(e.item.likers.length), 1),
          h(Q, { style: { "max-width": "200px" } }, {
            tooltip: y(() => [
              K("div", tA, $(e.item.likers.map((G) => G.name).join("、")), 1)
            ]),
            default: y(() => [
              Me($(e.item.likers.map((G) => G.name).join("、")) + " ", 1)
            ]),
            _: 1
          })
        ])) : ke("", !0)
      ], 64);
    };
  }
}), nA = /* @__PURE__ */ ye(lA, [["__scopeId", "data-v-3e4102c7"]]), aA = { style: { "margin-left": "32px", "margin-bottom": "8px", position: "relative", "border-bottom": "1px solid #e5e5e5", "margin-top": "10px" } }, oA = ["src"], iA = {
  key: 2,
  class: "avatar-icon icon-small"
}, rA = {
  key: 3,
  style: { "font-size": "10px", "text-align": "right", "flex-grow": "1" }
}, AA = {
  key: 0,
  style: { padding: "5px 0px 5px 33px" }
}, sA = {
  key: 1,
  style: { margin: "5px 0px" }
}, dA = {
  key: 0,
  class: "message message-row message-collapsed"
}, cA = ["innerHTML"], uA = ["disabled", "aria-hidden", "tabindex", "aria-label", "title"], hA = ["innerHTML"], mA = {
  key: 2,
  class: "linkshow"
}, pA = { style: { "margin-right": "5px", color: "var(--accent-color-blue)" } }, fA = { style: { "max-width": "200px", "word-break": "break-all" } }, gA = /* @__PURE__ */ ne({
  __name: "CommentReply",
  props: {
    replyComment: {},
    mainComment: {},
    userId: {},
    selected: { type: Boolean },
    hideMessage: { type: Boolean },
    small: { type: Boolean }
  },
  emits: ["likeComment", "deleteComment", "editComment"],
  setup(e, { expose: t, emit: l }) {
    const a = e, i = f(!1), o = f(!1), r = f(!1), A = f(!1), s = f(null), d = ue("editState"), u = f(), p = ue(xe), C = l, v = B(() => a.replyComment.text.replaceAll(`
`, "</br>").replace(/\u0020|\u00A0/g, "&nbsp;").replace(/\u3000|\u2003/g, "&emsp;")), c = be(), m = typeof ResizeObserver > "u" ? null : new ResizeObserver(() => b());
    ce([() => a.hideMessage, () => a.selected], ([L, Z]) => {
      r.value = !1;
    }), ce([() => a.hideMessage, () => a.selected, v, r], async () => {
      a.hideMessage || (r.value = !1), await ze(), g();
    }, { immediate: !0 }), Ct(() => {
      m == null || m.disconnect();
    });
    function g() {
      m == null || m.disconnect();
      const L = s.value;
      if (!L) {
        A.value = !1;
        return;
      }
      m == null || m.observe(L), b();
    }
    function b() {
      const L = s.value;
      if (!L || !a.hideMessage || r.value) {
        A.value = !1;
        return;
      }
      A.value = L.scrollWidth > L.clientWidth + 1 || L.scrollHeight > L.clientHeight + 1;
    }
    function w() {
      r.value = !0;
    }
    function x() {
      (d == null ? void 0 : d.value) === null && !a.replyComment.done && q();
    }
    function E(L, Z) {
      C("editComment", a.mainComment, a.replyComment, Z), d.value = null, o.value = !1;
    }
    function D(L, Z, k) {
      if ((d == null ? void 0 : d.value) === L && !k) {
        o.value = !0;
        return;
      }
      o.value = !1, d.value = null;
    }
    function q() {
      a.userId === a.replyComment.user.id && (o.value = !0, d.value = a.replyComment.id);
    }
    function J() {
      var L;
      (L = u.value) == null || L.focus();
    }
    function F(L, Z) {
      L && (d.value = a.replyComment.id), c.commit("panel/setEditCommentContent", Z);
    }
    return t({
      focus: J,
      replyCommentId: a.replyComment.id,
      mainCommentId: a.mainComment.id
    }), (L, Z) => {
      const k = N("n-ellipsis"), Q = N("n-space");
      return T(), W("div", aA, [
        K("div", null, [
          K("div", {
            style: { display: "flex", "align-items": "center", height: "20px" },
            onMouseenter: Z[2] || (Z[2] = (se) => i.value = !0),
            onMouseleave: Z[3] || (Z[3] = (se) => i.value = !1)
          }, [
            e.replyComment.user.avatar ? (T(), W("img", {
              key: 0,
              src: e.replyComment.user.avatar,
              alt: "",
              style: { width: "16px", height: "16px", "margin-right": "5px", display: "block" }
            }, null, 8, oA)) : e.replyComment.user.name ? (T(), W("div", {
              key: 1,
              class: "avatar-icon icon-small",
              style: Ee([{ backgroundColor: e.replyComment.user.color ?? null }, { width: "24px", height: "24px" }])
            }, $(e.replyComment.user.name.slice(0, 1)), 5)) : (T(), W("div", iA, [
              h(H(Ze), {
                name: "defaultAvatar",
                size: 14
              })
            ])),
            h(k, {
              style: Ee([{ "font-weight": "700" }, { maxWidth: e.small ? "30px" : "95px" }])
            }, {
              default: y(() => [
                Me($(e.replyComment.user.name), 1)
              ]),
              _: 1
            }, 8, ["style"]),
            i.value ? (T(), de(Q, {
              key: 4,
              horizontal: "",
              style: { gap: "0px", "flex-grow": "1", "align-items": "center" },
              justify: "flex-end"
            }, {
              default: y(() => [
                h(ft, {
                  name: "like_16",
                  selected: e.replyComment.liked,
                  style: Ee([{ "font-size": "10px" }, { marginLeft: e.small ? "0px" : "5px" }]),
                  disabled: H(p).isReadOnly(),
                  onClick: Z[0] || (Z[0] = () => C("likeComment", !e.replyComment.liked, e.mainComment, e.replyComment))
                }, null, 8, ["selected", "disabled", "style"]),
                h(ft, {
                  name: "commentDelete",
                  selected: !1,
                  style: Ee([{ "font-size": "10px" }, { marginLeft: e.small ? "0px" : "5px" }]),
                  disabled: H(p).isReadOnly(),
                  onClick: Z[1] || (Z[1] = We(() => C("deleteComment", e.mainComment, e.replyComment), ["stop"]))
                }, null, 8, ["disabled", "style"])
              ]),
              _: 1
            })) : (T(), W("div", rA, $(new Date(e.replyComment.date).toLocaleString().replaceAll("/", "-").split(":").slice(0, 2).join(":")), 1))
          ], 32),
          o.value && e.userId === e.replyComment.user.id && H(d) == e.replyComment.id ? (T(), W("div", AA, [
            h(Hl, {
              disabled: e.replyComment.done,
              commentId: String(e.replyComment.id),
              message: e.replyComment.text,
              onSave: E,
              onCancel: D,
              ref_key: "currentReplyInput",
              ref: u,
              class: "childInput",
              editBoolean: o.value,
              onEditing: Z[4] || (Z[4] = (se, we) => F(se, we))
            }, null, 8, ["disabled", "commentId", "message", "editBoolean"])
          ])) : (T(), W("div", sA, [
            e.hideMessage && !r.value ? (T(), W("div", dA, [
              K("div", {
                ref_key: "messagePreviewRef",
                ref: s,
                class: "message-preview",
                innerHTML: v.value,
                onClick: Z[5] || (Z[5] = () => {
                  A.value || (r.value = !0), x();
                })
              }, null, 8, cA),
              K("button", {
                type: "button",
                class: "message-more",
                disabled: !A.value,
                "aria-hidden": !A.value,
                tabindex: A.value ? 0 : -1,
                "aria-label": L.$t("panels.comment.expand"),
                title: L.$t("panels.comment.expand"),
                onClick: We(w, ["stop"])
              }, [
                h(H(Ze), {
                  name: "more_16",
                  size: 16
                })
              ], 8, uA)
            ])) : (T(), W("div", {
              key: 1,
              class: "message message-row",
              onClick: x,
              innerHTML: v.value
            }, null, 8, hA))
          ])),
          e.replyComment.likers && e.replyComment.likers.length > 0 ? (T(), W("div", mA, [
            h(H(Ze), { name: "liked_16" }),
            K("span", pA, $(e.replyComment.likers.length), 1),
            h(k, { style: { "max-width": "180px" } }, {
              tooltip: y(() => [
                K("div", fA, $(e.replyComment.likers.map((se) => se.name).join("、")), 1)
              ]),
              default: y(() => [
                Me($(e.replyComment.likers.map((se) => se.name).join("、")) + " ", 1)
              ]),
              _: 1
            })
          ])) : ke("", !0)
        ])
      ]);
    };
  }
}), ln = /* @__PURE__ */ ye(gA, [["__scopeId", "data-v-b36d8135"]]), vA = /* @__PURE__ */ ne({
  __name: "ScrollComment",
  props: {
    maxHeight: {},
    showCommentType: {}
  },
  emits: ["scroll"],
  setup(e, { expose: t, emit: l }) {
    const a = f(), i = l, o = e;
    function r(C) {
      a.value && (a.value.style.height = C + "px");
    }
    let A = null;
    function s() {
      d();
      const C = a.value;
      C && (A = C, "onwheel" in document.createElement("div") ? C.addEventListener("wheel", u, { passive: !1 }) : (C.addEventListener("mousewheel", u, { passive: !1 }), C.addEventListener("DOMMouseScroll", u, { passive: !1 })));
    }
    function d() {
      A && (A.removeEventListener("wheel", u), A.removeEventListener("mousewheel", u), A.removeEventListener("DOMMouseScroll", u), A = null);
    }
    ce([() => o.showCommentType, a], async ([C]) => {
      d(), C === "contextual" && (await ze(), s());
    }, { immediate: !0, flush: "post" }), Ct(() => {
      d();
    });
    function u(C) {
      C.preventDefault();
      const v = p(C);
      if (v !== 0) {
        const c = Math.sign(v), m = Math.max(1, Math.round(Math.abs(v) / 100));
        i("scroll", c * m);
      }
    }
    function p(C) {
      var m;
      const v = C;
      let c = Number(v.deltaY);
      if (!Number.isFinite(c) || c === 0) {
        const g = Number(v.wheelDeltaY ?? v.wheelDelta);
        if (Number.isFinite(g) && g !== 0)
          c = -(g / 120) * 100;
        else {
          const b = Number(v.detail);
          c = Number.isFinite(b) ? b * 16 : 0;
        }
      }
      return v.deltaMode === 1 ? c *= 16 : v.deltaMode === 2 && (c *= ((m = a.value) == null ? void 0 : m.clientHeight) || window.innerHeight || 1), c;
    }
    return t({
      setContentHeight: r
    }), (C, v) => e.showCommentType === "contextual" ? (T(), W("div", {
      key: 0,
      style: { position: "relative", overflow: "hidden" },
      ref_key: "contextualRef",
      ref: a,
      class: "comment-scrollbar"
    }, [
      ml(C.$slots, "default", {}, void 0, !0)
    ], 512)) : (T(), de(al, {
      key: 1,
      class: "comment-scrollbar",
      "max-height": e.maxHeight
    }, {
      default: y(() => [
        ml(C.$slots, "default", {}, void 0, !0)
      ]),
      _: 3
    }, 8, ["max-height"]));
  }
}), bA = /* @__PURE__ */ ye(vA, [["__scopeId", "data-v-58778c65"]]), wA = ["onMouseenter", "onClick"], CA = { class: "comment-content" }, yA = {
  key: 1,
  style: { margin: "5px 0px" }
}, xA = {
  key: 0,
  style: { "margin-left": "20px" },
  class: "reply-count"
}, SA = { key: 0 }, MA = {
  key: 2,
  class: "composer-box composer-blocked"
}, kA = { class: "composer-blocked-text" }, PA = /* @__PURE__ */ ne({
  __name: "CommentList",
  props: {
    commentList: {},
    maxHeight: {},
    hideMessage: { type: Boolean },
    zoom: {},
    selectedCommentId: {},
    small: { type: Boolean }
  },
  emits: ["continue", "update"],
  setup(e, { expose: t, emit: l }) {
    const a = be(), i = ue(xe), o = B(() => {
      var O;
      return ((O = a == null ? void 0 : a.getters["panel/userInfo"]) == null ? void 0 : O.id) || "";
    }), r = f(""), A = f({}), s = B(() => a == null ? void 0 : a.getters["panel/commentId"]), d = f(""), u = B(() => a == null ? void 0 : a.getters["panel/commentSelectedId"]), p = f(), C = f(), v = f(), c = /* @__PURE__ */ new Map(), m = ue("editState"), g = l, b = f(), w = B(() => a == null ? void 0 : a.getters["command/getVal"](n.ShowHideComment)), x = B(() => a == null ? void 0 : a.getters["panel/newCommentBool"]), E = f(), D = f(0), q = B(() => rt()), J = f(null), F = e;
    Qe(() => {
      let O = a.getters["panel/userInfo"];
      (!O || (O == null ? void 0 : O.userId) === "") && a.commit("panel/setUserInfo", i.api.getCurrentUser());
    });
    const L = B(() => {
      const O = Number(F.zoom);
      return Number.isFinite(O) && O > 0 ? O : 100;
    }), Z = B(() => ({
      zoom: `${L.value}%`
    })), k = B(() => {
      const O = F.selectedCommentId;
      return O != null && String(O) !== "" ? String(O) : u.value == null ? "" : String(u.value);
    });
    ce(() => m.value, (O) => {
      (O == null || O === void 0 || String(O) === "") && a.commit("panel/setEditCommentContent", "");
    }), ce([() => F.selectedCommentId, () => F.commentList, w], async ([O, , U]) => {
      var z;
      if (U === "list") {
        if (O == null || String(O) === "") return;
        await je(200), (z = c.get(String(O))) == null || z.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }), await je(200), G(String(O));
      } else U === "contextual" && ((O == null || String(O) === "") && (O = F.commentList[0].id), await Q(String(O)));
    }, { immediate: !0, flush: "post" });
    async function Q(O) {
      const U = F.commentList.find((ee) => ee.id === O);
      if (!U) return;
      await je(200);
      const z = c.get(String(O));
      if (!z) return;
      const V = z.offsetTop || 0;
      b.value.style.top = `${U.pageY - V}px`, D.value = F.commentList[0].pageY, await je(150);
      let X = z.querySelector(".replyInput");
      X || (X = z.querySelector(".childInput")), X && await se(X, String(O), x.value);
    }
    async function se(O, U, z) {
      return new Promise(async (V) => {
        const X = O.getBoundingClientRect(), ee = document.documentElement, ie = window.scrollY ?? ee.scrollTop, pe = window.innerHeight || ee.clientHeight, dt = ie, Wt = ie + pe, gt = X.top + ie, Kt = X.bottom + ie + 160;
        let Fe = 0;
        if (gt < dt ? Fe = dt - gt : Kt > Wt && (Fe = Wt - Kt), Fe === 0) {
          z && (a.commit("panel/setNewCommentBool", !1), await je(150), G(String(U)));
          return;
        }
        const Ke = b.value;
        Ke && (J.value || (J.value = setTimeout(async () => {
          const Gt = Number.parseFloat(Ke.style.top) || Ke.offsetTop || 0, ol = Ke.getBoundingClientRect().height, Bt = Ke.offsetHeight > 0 ? ol / Ke.offsetHeight : 1;
          if (Ke.style.top = `${Gt + Fe / (Bt || 1)}px`, !z) {
            J.value && clearTimeout(J.value), J.value = null;
            return;
          }
          a.commit("panel/setNewCommentBool", !1), await je(150), G(String(U)), J.value && clearTimeout(J.value), J.value = null, V(0);
        }, 300)));
      });
    }
    function we(O) {
      const U = b.value;
      if (!U) return;
      let z = Number.parseFloat(U.style.top) || U.offsetTop || 0;
      z >= 0 && O < 0 || (z -= O * 20, U.style.top = `${z}px`);
    }
    ce(() => s.value, (O) => {
      d.value = O;
    }), ce(() => F.commentList, (O) => {
      A.value = {}, O.forEach((U) => {
        A.value[U.id] = "";
      }), w.value === "list" && G(u.value);
    }, { immediate: !0 });
    function G(O) {
      var z;
      let U = (z = p.value) == null ? void 0 : z.find((V) => V.commentId === O);
      U && U.focus();
    }
    function he(O, U) {
      var ee;
      let z = F.commentList.find((ie) => ie.id === O), V = (ee = z == null ? void 0 : z.replies) == null ? void 0 : ee.find((ie) => ie.id === m.value), X = (U || O) ?? "";
      (m.value === O + "_new" || m.value === O || V) && (a.commit("command/setAddCommentComposing", !1), m.value = null), i.run(n.UpdateComment, { value: { type: Ve.REMOVE_COMMENT, commentId: X } });
    }
    function j(O, U) {
      O && U.trim() !== "" && (U.endsWith(`
`) && (U = U.substring(0, U.length - 1)), i.run(n.UpdateComment, { value: { type: Ve.EDIT_COMMENT, commentId: O, text: U } }), g("update"));
    }
    function fe(O, U) {
      var V;
      if (!O) return;
      (((V = F.commentList.find((X) => X.id === O)) == null ? void 0 : V.text) || "").trim().length === 0 ? i.run(n.UpdateComment, { value: { type: Ve.EDIT_COMMENT, commentId: O, text: U } }) : i.run(n.UpdateComment, { value: { type: Ve.ADD_REPLY_COMMENT, commentId: O, text: U } }), m.value = null;
    }
    function Se(O) {
      d.value = O != null ? String(O) : "";
    }
    function le(O, U) {
      let z = O.id;
      i.run(n.UpdateComment, { value: { type: Ve.RESOLVE_COMMENT, commentId: z, done: U } });
    }
    function Y(O, U, z) {
      let V = (z == null ? void 0 : z.id) || U.id;
      i.run(n.UpdateComment, { value: { type: Ve.LIKE_COMMENT, commentId: V, liked: O } });
    }
    function P(O) {
      String(O) !== k.value && (d.value = String(O), a.commit("panel/setCommentSelectedId", String(O)), F.selectedCommentId !== void 0 && a.commit("panel/setSelectedCommentId", String(O)), i.run(n.UpdateComment, { value: { type: Ve.UPDATE_ACTIVE_COMMENT, commentId: String(O) } }));
    }
    function R(O) {
      return k.value === String(O);
    }
    function te(O, U) {
      const z = String(U);
      O ? c.set(z, O) : c.delete(z);
    }
    function oe(O, U, z) {
      let V = (U == null ? void 0 : U.id) || O.id;
      i.run(n.UpdateComment, { value: { type: Ve.EDIT_COMMENT, commentId: V, text: z } });
    }
    function Ce(O, U) {
    }
    function Re() {
      var z;
      let O = (z = p.value) == null ? void 0 : z.find((V) => V.commentId + "_new" === (m == null ? void 0 : m.value)), U = F.commentList.reduce((V, X, ee) => {
        if (V) return V;
        if (X.id === (m == null ? void 0 : m.value))
          return V = { mainIndex: -1, replyIndex: -1 }, V.mainIndex = ee, V;
        let pe = X.replies.findIndex((dt) => dt.id === (m == null ? void 0 : m.value));
        return pe > -1 && (V = { mainIndex: ee, replyIndex: pe }), V;
      }, null);
      if (O)
        O.focus();
      else if (U) {
        if (U.mainIndex > -1 && U.replyIndex == -1)
          C.value[U.mainIndex].focus();
        else if (U.mainIndex > -1 && U.replyIndex > -1) {
          let V = v.value.find((X) => X.replyCommentId === (m == null ? void 0 : m.value));
          V && V.focus();
        }
      }
    }
    function ge(O) {
      return !!((m == null ? void 0 : m.value) === O.id + "_new" || (m == null ? void 0 : m.value) === O.id || O.replies.find((U) => U.id === (m == null ? void 0 : m.value)));
    }
    function je(O) {
      return new Promise((U) => {
        setTimeout(() => {
          U(0);
        }, O);
      });
    }
    async function st() {
      if (m.value != null)
        if (w.value === "list" && m.value === 0)
          g("continue");
        else {
          let O = rt();
          i.run(n.UpdateComment, { value: { type: Ve.UPDATE_ACTIVE_COMMENT, commentId: O } });
        }
    }
    function rt() {
      var V;
      if (m.value == null) return "";
      let O = ((V = m == null ? void 0 : m.value) == null ? void 0 : V.replace("_new", "")) || "";
      return i.api.getAllComments().reduce((X, ee) => X !== "" ? X : ee.id === O || ee.replies.find((ie) => ie.id === O) ? ee.id : X, "");
    }
    function ht(O, U, z) {
      O ? m.value = U.id + "_new" : m.value = null, a.commit("panel/setEditCommentContent", z);
    }
    return t({
      focus: Re
    }), (O, U) => {
      const z = N("n-collapse-transition");
      return T(), de(bA, {
        ref_key: "scrollbarRef",
        ref: E,
        showCommentType: w.value,
        "max-height": e.maxHeight,
        onScroll: we
      }, {
        default: y(() => [
          K("div", {
            class: tt(["comment-list", { commentPosition: w.value === "contextual" }]),
            style: Ee([Z.value, { transition: "all 0.1s" }]),
            ref_key: "listContainerRef",
            ref: b
          }, [
            (T(!0), W(it, null, ut(e.commentList, (V) => (T(), W("div", {
              key: V.id,
              class: tt(["comment-item", {
                active: d.value === V.id,
                selected: R(V.id),
                "comment-item--no-max-height": e.hideMessage
              }]),
              onMouseenter: (X) => Se(V.id),
              onMouseleave: U[10] || (U[10] = (X) => Se(null)),
              onClick: We((X) => P(V.id), ["stop"]),
              ref_for: !0,
              ref: (X) => te(X, V.id)
            }, [
              K("div", CA, [
                h(nA, {
                  item: V,
                  userId: o.value,
                  showInputId: r.value,
                  small: e.small,
                  "hide-message": e.hideMessage,
                  selected: R(V.id),
                  ref_for: !0,
                  ref_key: "mainRef",
                  ref: C,
                  showMenu: d.value === V.id,
                  hideMenuButton: q.value === V.id,
                  onLikeComment: U[0] || (U[0] = (X, ee) => Y(X, ee)),
                  onChangeResolve: U[1] || (U[1] = (X, ee) => le(X, ee)),
                  onDeleteComment: U[2] || (U[2] = (X) => he(X, null)),
                  onReplyComment: U[3] || (U[3] = (X, ee) => j(X, ee))
                }, null, 8, ["item", "userId", "showInputId", "small", "hide-message", "selected", "showMenu", "hideMenuButton"]),
                V.replies.length > 0 ? (T(), de(ln, {
                  key: 0,
                  replyComment: V.replies[0],
                  mainComment: V,
                  userId: o.value,
                  selected: R(V.id),
                  ref_for: !0,
                  ref_key: "replyRef",
                  ref: v,
                  small: e.small,
                  "hide-message": e.hideMessage,
                  onLikeComment: U[4] || (U[4] = (X, ee, ie) => Y(X, ee, ie)),
                  onDeleteComment: U[5] || (U[5] = (X, ee) => he(String(X.id), String(ee.id))),
                  onEditComment: U[6] || (U[6] = (X, ee, ie) => oe(X, ee, ie))
                }, null, 8, ["replyComment", "mainComment", "userId", "selected", "small", "hide-message"])) : ke("", !0),
                V.replies.length > 1 ? (T(), W("div", yA, [
                  R(V.id) || ge(V) ? ke("", !0) : (T(), W("div", xA, " 展开" + $(V.replies.length - 1) + "条回复 ", 1))
                ])) : ke("", !0),
                h(z, {
                  show: R(V.id) || ge(V)
                }, {
                  default: y(() => [
                    V.replies.length > 1 ? (T(), W("div", SA, [
                      (T(!0), W(it, null, ut(V.replies.slice(1), (X) => (T(), de(ln, {
                        key: X.id,
                        replyComment: X,
                        mainComment: V,
                        userId: o.value,
                        selected: R(V.id),
                        ref_for: !0,
                        ref_key: "replyRef",
                        ref: v,
                        "hide-message": e.hideMessage,
                        small: e.small,
                        onLikeComment: U[7] || (U[7] = (ee, ie, pe) => Y(ee, ie, pe)),
                        onDeleteComment: U[8] || (U[8] = (ee, ie) => he(String(ee.id), String(ie.id))),
                        onEditComment: U[9] || (U[9] = (ee, ie, pe) => oe(ee, ie, pe))
                      }, null, 8, ["replyComment", "mainComment", "userId", "selected", "hide-message", "small"]))), 128))
                    ])) : ke("", !0),
                    H(m) === null || H(m) === V.id + "_new" ? (T(), de(Hl, {
                      key: 1,
                      commentId: String(V.id),
                      onSave: fe,
                      class: "replyInput",
                      onEditing: (X, ee) => ht(X, V, ee),
                      onCancel: Ce,
                      ref_for: !0,
                      ref_key: "replyCommentInput",
                      ref: p,
                      disabled: V.done
                    }, null, 8, ["commentId", "onEditing", "disabled"])) : (T(), W("div", MA, [
                      K("span", kA, $(O.$t("panels.comment.processingOther")), 1),
                      K("button", {
                        type: "button",
                        class: "composer-blocked-link",
                        onClick: We(st, ["stop"])
                      }, $(O.$t("panels.comment.continueProcessing")), 1)
                    ]))
                  ]),
                  _: 2
                }, 1032, ["show"])
              ])
            ], 42, wA))), 128))
          ], 6)
        ]),
        _: 1
      }, 8, ["showCommentType", "max-height"]);
    };
  }
}), Ln = /* @__PURE__ */ ye(PA, [["__scopeId", "data-v-72725902"]]), TA = ["id"], HA = /* @__PURE__ */ ne({
  __name: "CommentPage",
  props: {
    pageIndex: {},
    commentList: {},
    selectedCommentId: {}
  },
  setup(e) {
    const t = be(), l = f(), a = ue("editState"), i = B(() => t == null ? void 0 : t.getters["command/getVal"](n.Zoom)), o = B(() => ({
      zIndex: 9998,
      transformOrigin: "top left"
    }));
    function r() {
      var A;
      a.value && ((A = l.value) == null || A.focus());
    }
    return (A, s) => (T(), W("div", {
      class: "comment-page-surface",
      style: Ee([o.value, { height: "100%" }]),
      id: "pagecomment-" + e.pageIndex,
      onWheel: s[0] || (s[0] = We(() => {
      }, ["stop"]))
    }, [
      e.commentList.length > 0 ? (T(), de(Ln, {
        key: 0,
        ref_key: "commentListRef",
        ref: l,
        commentList: e.commentList,
        onContinue: r,
        maxHeight: "100%",
        style: { height: "100%" },
        hideMessage: !0,
        zoom: i.value,
        "selected-comment-id": e.selectedCommentId,
        small: !0
      }, null, 8, ["commentList", "zoom", "selected-comment-id"])) : ke("", !0)
    ], 44, TA));
  }
}), RA = /* @__PURE__ */ ye(HA, [["__scopeId", "data-v-82b85106"]]), EA = /* @__PURE__ */ ne({
  __name: "CommentPageHost",
  setup(e) {
    const t = be(), l = ue(xe), a = B(() => t.getters["file/hasComment"]), i = B(() => t == null ? void 0 : t.getters["command/getVal"](n.ShowHideComment)), o = B(() => t == null ? void 0 : t.getters["command/getVal"](n.Zoom)), r = B(() => t == null ? void 0 : t.getters["command/getVal"](n.UpdateComment)), A = B(() => {
      var u, p;
      return (p = (u = r.value) == null ? void 0 : u.list) == null ? void 0 : p.filter((C) => C.target);
    }), s = B(() => t == null ? void 0 : t.getters["panel/selectedCommentId"]), d = f(null);
    return xl("editState", d), ce(() => a.value, (u) => {
      u === !1 && i.value === "contextual" ? l.run(n.ShowHideComment, { value: "hide" }) : u === !0 && (i.value === "hide" || i.value === "") && l.run(n.ShowHideComment, { value: "contextual" });
    }, { immediate: !0 }), ce(() => o.value, (u) => {
    }, { immediate: !0 }), (u, p) => i.value === "contextual" ? (T(!0), W(it, { key: 0 }, ut(A.value, (C) => (T(), de(Fa, {
      key: C.pageIndex,
      to: C.target
    }, [
      h(RA, {
        "page-index": C.pageIndex,
        "comment-list": C.comments,
        "selected-comment-id": s.value
      }, null, 8, ["page-index", "comment-list", "selected-comment-id"])
    ], 8, ["to"]))), 128)) : ke("", !0);
  }
}), nn = ".doc,.docx,.docm,.dotm,.dotx,.docxf,.oform,.wps", DA = /* @__PURE__ */ ne({
  __name: "edit",
  setup(e) {
    const t = be(), { t: l } = Oe(), a = Za(), i = ue(xe), o = ue(Ut, null), r = f(null), A = (o == null ? void 0 : o.eventTarget) || null;
    function s() {
      var g, b;
      try {
        (b = (g = i.api.docApp) == null ? void 0 : g.destroy) == null || b.call(g);
      } catch {
      }
    }
    function d(g) {
      const b = {
        copy: "C",
        paste: "V",
        cut: "X"
      };
      return `${/Mac|iPhone|iPad|iPod/i.test(navigator.platform) ? "Command" : "Ctrl"}+${b[g] || "C/V/X"}`;
    }
    function u(g) {
      if (g === "https") {
        a.warning(l("common.httpsOnly"));
        return;
      }
      (g === "copy" || g === "paste" || g === "cut") && a.warning(
        l("common.clipboardShortcutTip", {
          shortcut: d(g)
        })
      );
    }
    function p(g) {
      return new Promise((b) => {
        const w = document.createElement("input");
        w.type = "file", w.accept = !g || g.length == 0 ? nn : g, w.style.display = "none", w.addEventListener(
          "change",
          () => {
            var E;
            const x = ((E = w.files) == null ? void 0 : E[0]) || null;
            if (w.remove(), x && !Nl(x, w.accept)) {
              a.warning("不支持打开该文件类型"), b(null);
              return;
            }
            if (x && x.size <= 0) {
              a.warning(l("common.emptyFileUnsupported")), b(null);
              return;
            }
            b(x);
          },
          { once: !0 }
        ), w.addEventListener(
          "cancel",
          () => {
            w.remove(), b(null);
          },
          { once: !0 }
        ), document.body.appendChild(w), w.click();
      });
    }
    async function C(g, b) {
      var x;
      const w = g ?? await p();
      if (!(!w || !r.value)) {
        if (g && !Nl(w, nn))
          throw new Error(l("fileHistory.unsupportedType"));
        if (g && w.size <= 0)
          throw new Error(l("common.emptyFileUnsupported"));
        try {
          t.dispatch("file/onOpening"), s(), (x = i.destroy) == null || x.call(i), r.value.innerHTML = "";
          const E = await Xl({
            docId: b || `local-${Date.now()}`,
            file: w,
            fileName: w.name,
            user: o == null ? void 0 : o.user,
            widgetMode: o == null ? void 0 : o.widgetMode,
            coreExt: o == null ? void 0 : o.coreExt,
            mainDom: r.value,
            eventTarget: o == null ? void 0 : o.eventTarget,
            [Wl]: {
              beforeRender: (D) => {
                i.initApi(D);
              }
            }
          });
          if (E.cancelled) {
            await m();
            return;
          }
          t.dispatch("file/onConnected", {
            title: document.title,
            docId: E.docId
          });
        } catch (E) {
          throw console.error("OpenDocument failed:", E), t.commit("file/setReady"), Kl(
            "OpenDocumentFailed",
            void 0,
            o == null ? void 0 : o.eventTarget
          ), E;
        }
      }
    }
    async function v(g) {
      const b = await p(g);
      return b ? {
        fileData: typeof b.arrayBuffer == "function" ? await b.arrayBuffer() : b,
        imageName: b.name
      } : {
        fileData: null,
        imageName: null
      };
    }
    function c(g) {
      const { file: b, docId: w, resolve: x, reject: E } = g.detail;
      C(b, w).then(x, E);
    }
    async function m() {
      var g, b, w, x;
      o != null && o.requestClose ? await o.requestClose("file-password-cancelled") : (await ((b = (g = i.api.docApp) == null ? void 0 : g.destroy) == null ? void 0 : b.call(g)), (w = i.destroy) == null || w.call(i), (x = r.value) == null || x.replaceChildren()), t.commit("file/setReady"), window.close();
    }
    return Qe(() => {
      i.setSecurityErrorHandler(u), ((o == null ? void 0 : o.eventTarget) ?? window).addEventListener("OpenFile", c), i.api.setUploadImageHandler(v), o != null && o.mainDom && (o.mainDom.value = r.value), Xl({
        docId: o == null ? void 0 : o.docId,
        file: o == null ? void 0 : o.file,
        fileUrl: o == null ? void 0 : o.fileUrl,
        fileName: o == null ? void 0 : o.fileName,
        user: o == null ? void 0 : o.user,
        widgetMode: o == null ? void 0 : o.widgetMode,
        coreExt: o == null ? void 0 : o.coreExt,
        mainDom: r.value,
        eventTarget: o == null ? void 0 : o.eventTarget,
        [Wl]: {
          beforeRender: (g) => {
            i.initApi(g);
          }
        }
      }).then(async ({ docId: g, cancelled: b }) => {
        if (b) {
          await m();
          return;
        }
        t.dispatch("file/onConnected", {
          title: document.title,
          docId: g
        });
      }).catch((g) => {
        console.error("OpenDocument failed:", g), t.dispatch("file/onError", g), Kl(
          "OpenDocumentFailed",
          void 0,
          o == null ? void 0 : o.eventTarget
        );
      });
    }), La(() => {
      ((o == null ? void 0 : o.eventTarget) ?? window).removeEventListener("OpenFile", c), i.setSecurityErrorHandler(null);
    }), (g, b) => (T(), W("div", {
      class: "main-container",
      onContextmenu: b[0] || (b[0] = We(() => {
      }, ["prevent"]))
    }, [
      h(Ji),
      K("div", {
        ref_key: "mainRef",
        ref: r,
        class: "main"
      }, null, 512),
      h(zr, { "event-target": H(A) }, null, 8, ["event-target"]),
      h(EA)
    ], 32));
  }
}), Nn = Symbol("LayoutRefs");
function BA() {
  const e = ue(Nn);
  if (!e) throw new Error("LayoutRefs not provided");
  return e;
}
const IA = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAnlJREFUeAHFV79rFEEUfrOuGDEXFkFU7oojGoidlabTQsVStBEtPP8BxSaVcHuijVVIZedZpFRSClqk1M7KBE7lCg+iiByXhPzeyXxLBia782N382M/WO52l5nve9+8eW+WkcBo6+dTFkWh+BvQkYB1OeftXy/GWmw07DQZp5BKAI+2n3nEWYNKAvOONT1GvE7lIfCoZPjJB3cvV6gWHDcO+Npdja+8uFo/GV/Tc//tAnr9LXp956xxosFaRNemurQkfl2oBT7dGB+mm+OnYvL5xXW3ABkhBugwMuTR44kgNZEkvCLGXTp3QpAOx/cqPi2spMb4OhJMPtOopp4j6rdf+vElAaH3xLIhUogzodff1IrWCoAD778NxMQje55Nzv6Jl6giiJ5cP00N4YSNVCV/0O5p3/mmQa8+/qNbIiqQQblUD1KQZyEG4BbGmnLGKGCwazcihhsQ8ub+eWNuJIGEeymCcO0Y3/ZSRl0VyTTTqKWSyobvQgCSEW5hCSZn/+YXUJQcUPNnes7sgnMhi5CrMGV/JgGwbz/kgCn7nQJgPQTsB4gcSVxIwEGQ26yX0PqL6NUkygtsv7ZSLXMLyLrXk8CeR9R5uqVWABpJUeLKUL4jhlbARAYHfovk+iAqpOyean+AmMJLgOpligJEaKmfF5ZjAYCuMeEe5TvLmSElILnv1RasToiTExJVly+2M4NTAByQUFtwEvOLG9ZkhSNwIXcdqO6eB6H+oahipgnQ7WzrDBee3z5DLqQcwPrK5HIBIl3nAtQUmwvsQrPDqUSU/l0AAdk27KGAd8WnGbWoJLCIvWP4czHshBHnjxixOh0N+gj8R2tsagchpS3M0pXVDQAAAABJRU5ErkJggg==";
let Lt = null;
function an() {
  Lt !== null && (clearTimeout(Lt), Lt = null);
}
function zA(e) {
  e.registerHandler(n.FormatPainter, {
    run: (t) => {
      if ("" + e.store.state.command.formatBrushActive, e.store.state.command.formatBrushActive) {
        an(), t.clearFormatBrush();
        return;
      }
      an(), Lt = setTimeout(() => {
        Lt = null, e.store.getters["command/can"](n.FormatPainter) && (e.store.state.command.formatBrushActive || t.startFormatBrush());
      }, 300);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.FormatPainter, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.FormatPainter,
      enabled: !0
    });
  });
}
function VA(e, t, l) {
  const a = String(t.value);
  return function({ node: i, option: o }) {
    return l && (i.props = i.props || {}, o.key === a ? i.props.style = {
      ...i.props.style || {},
      backgroundColor: "var(--active-bg)"
    } : i.props.style = {
      ...i.props.style || {},
      backgroundColor: ""
    }), i;
  };
}
function OA(e, t, l) {
  return B(() => t.value ? e.value.map((a) => (a.key === l.value && a.noIcon && !a.icon ? a.icon = () => me(Ze, { name: "statusbar_continuous_side_by_side_16__clip_cell", size: 16 }) : a.key !== l.value && a.noIcon && a.icon && delete a.icon, a)) : [...e.value]);
}
function bc(e, t, l = 16) {
  return () => typeof e == "string" ? me(Ze, { name: e, size: t ?? 16 }) : me(Ze, { size: l, x: e, y: t, source: At.image, imageWidth: At.width });
}
const FA = [
  {
    value: "a4",
    width: 21,
    height: 29.7
  },
  {
    value: "a3",
    width: 29.7,
    height: 42
  },
  {
    value: "kai8",
    width: 25.9,
    height: 36.7
  },
  {
    value: "kai16",
    width: 18.3,
    height: 25.9
  },
  {
    value: "kai16Large",
    width: 20.9,
    height: 28.4
  },
  {
    value: "kai32",
    width: 12.9,
    height: 18.3
  },
  {
    value: "kai32Large",
    width: 13.9,
    height: 20.2
  },
  {
    value: "letter3",
    width: 12.4,
    height: 17.5
  },
  {
    value: "letter5",
    width: 10.9,
    height: 21.9
  },
  {
    value: "letter6",
    width: 11.9,
    height: 22.9
  },
  {
    value: "letter7",
    width: 16.1,
    height: 22.8
  },
  {
    value: "letter9",
    width: 22.8,
    height: 32.3
  }
];
function ZA(e) {
  const t = FA.find((l) => l.value === e);
  return t ? {
    width: t.width,
    height: t.height
  } : null;
}
const LA = Na({
  components: [
    ja,
    Ua,
    Xa,
    Wa,
    Ka,
    fl,
    Ga,
    qa,
    Qa,
    Ya,
    Ja,
    _a,
    $a,
    eo,
    to,
    lo,
    no,
    ao,
    oo,
    io,
    ro,
    Ao,
    so,
    co,
    uo,
    ho,
    mo,
    po,
    fo,
    go,
    vo,
    bo,
    wo,
    Co,
    yo,
    xo,
    dn,
    So,
    Mo,
    ni,
    ai,
    oi,
    ii,
    xi,
    ko,
    Po
  ]
});
function NA(e) {
  e.use(LA);
}
function Cl() {
  switch (Et) {
    case "zh-CN":
      return gl;
    case "en-US":
      return To;
  }
  return gl;
}
function jA() {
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
      primaryColorHover: "#0061CE",
      // hover 主色
      primaryColorPressed: "#0061CE",
      // 按下色
      primaryColorSuppl: "#0061CE"
      // 补充主色
    }
  };
}
const UA = /* @__PURE__ */ ne({
  __name: "MenuNavTab",
  props: {
    modelValue: {},
    tabs: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const l = e, a = f(null), i = t, o = B({
      get: () => l.modelValue,
      set: (r) => i("update:modelValue", r)
    });
    return ce(() => l.tabs, () => {
      ze(() => {
        a.value && a.value.syncBarPosition();
      });
    }), (r, A) => {
      const s = N("n-tab-pane"), d = N("n-tabs");
      return T(), de(d, {
        value: o.value,
        "onUpdate:value": A[0] || (A[0] = (u) => o.value = u),
        ref_key: "tabsRef",
        ref: a,
        "justify-content": "center",
        type: "bar",
        size: "small",
        class: "toolbar-tabs"
      }, {
        default: y(() => [
          (T(!0), W(it, null, ut(e.tabs, (u) => (T(), de(s, {
            key: u.name,
            name: u.name,
            tab: r.$t(u.label)
          }, null, 8, ["name", "tab"]))), 128))
        ]),
        _: 1
      }, 8, ["value"]);
    };
  }
}), XA = /* @__PURE__ */ ye(UA, [["__scopeId", "data-v-2718aab6"]]), WA = /* @__PURE__ */ ne({
  __name: "WordRibbon",
  setup(e) {
    const t = be(), l = ue(xe), a = B(() => t == null ? void 0 : t.getters["file/title"]), i = B(() => t == null ? void 0 : t.getters["menu/activeTab"]), o = B(() => (t == null ? void 0 : t.getters["menu/tempTabs"]) || {}), r = pt(null), A = B(() => [...Object.values(ul), ...Object.values(o.value)]);
    ce(
      () => i.value,
      async (p) => {
        if (!p) {
          r.value = null;
          return;
        }
        let C = "";
        if (s(p) ? C = ul[p].component : C = o.value[p].component, !C) return;
        const v = await import("./assets/index-lEA1ANBt.js?t=1794389610292");
        r.value = v[C];
      },
      { immediate: !0 }
    );
    function s(p) {
      return p in ul;
    }
    function d(p) {
      if (s(p)) {
        let C = u();
        C ? t.commit("menu/setTempTabs", { ...C }) : t.commit("menu/setTempTabs", {});
      }
      Promise.resolve().then(() => {
        t.commit("menu/setActiveTab", p);
      });
    }
    function u() {
      return o.value || null;
    }
    return (p, C) => (T(), W("div", null, [
      h(H(Ho), {
        "document-title": a.value,
        "logo-src": H(IA),
        "command-service": H(l),
        "file-icon-names": {
          open: "Ribbon_Word_Open_24__clip_cell",
          export: "Ribbon_Word_export_24__clip_cell",
          pdf: "Ribbon_Word_export_pdf_24__clip_cell"
        },
        "undo-icon-name": "TopQuickToolbar_Undo_16__clip_cell",
        "redo-icon-name": "TopQuickToolbar_Redo_16__clip_cell",
        "show-export-pdf": !0
      }, {
        default: y(() => [
          h(H(XA), {
            modelValue: i.value,
            "onUpdate:modelValue": d,
            tabs: A.value
          }, null, 8, ["modelValue", "tabs"])
        ]),
        _: 1
      }, 8, ["document-title", "logo-src", "command-service"]),
      K("div", null, [
        (T(), de(Ro(r.value), { class: "ribbon-content-container" }))
      ])
    ]));
  }
}), KA = { class: "outline-toolbar" }, GA = ["disabled"], qA = ["disabled"], QA = /* @__PURE__ */ ne({
  __name: "OutlineTree",
  setup(e) {
    const t = f(null), l = f(800), a = B(() => !p.value[0]);
    function i(z) {
      const V = p.value[0];
      V && r.api.actionOutlineTreeMenuItem(z, V);
    }
    function o() {
      if (!t.value) return;
      const z = t.value.getBoundingClientRect();
      z.height > 0 && (l.value = z.height - 80, l.value);
    }
    const r = ue(xe), { t: A } = Oe(), s = be(), d = f(), u = f([]), p = f([]), C = f([]), v = f([]), c = f([]), m = f(!1), g = f(), b = f(!1), w = f(!1), x = [
      {
        label: A("dropDown.outlineTree.promote"),
        key: "promote",
        disabled: b
      },
      {
        label: A("dropDown.outlineTree.demote"),
        key: "demote",
        disabled: w
      },
      {
        label: A("dropDown.outlineTree.delete"),
        key: "delete"
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: A("dropDown.outlineTree.insertSameLevelBefore"),
        key: "insertSameLevelBefore"
      },
      {
        label: A("dropDown.outlineTree.insertSameLevelAfter"),
        key: "insertSameLevelAfter"
      },
      {
        label: A("dropDown.outlineTree.insertNextLevelAfter"),
        key: "insertNextLevelAfter"
      },
      {
        type: "divider",
        key: "d2"
      },
      {
        label: A("dropDown.outlineTree.showHeadingLevels.title"),
        key: "showHeadingLevels",
        children: [
          { key: "-1", label: A("dropDown.outlineTree.showHeadingLevels.showAll") },
          { key: "1", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings1") },
          { key: "2", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings2") },
          { key: "3", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings3") },
          { key: "4", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings4") },
          { key: "5", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings5") },
          { key: "6", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings6") },
          { key: "7", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings7") },
          { key: "8", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings8") },
          { key: "9", label: A("dropDown.outlineTree.showHeadingLevels.showHeadings9") }
        ]
      }
    ], E = f(!1), D = f(4), q = OA(B(() => x), E, D), J = B(() => VA(x, D, !0));
    function F(z) {
      E.value = z;
    }
    const L = f(0), Z = f(0);
    function k(z) {
      D.value = z, ge(z, !0);
    }
    const Q = f(/* @__PURE__ */ new Set()), se = ({ option: z }) => {
      const V = Q.value.has(z.key), X = z.level * 24, ee = (z._depth - 1) * 24;
      z.label, z.level, z._depth;
      const ie = Math.max(X - ee, 0);
      return {
        class: V ? "mark-hidden" : "",
        style: {
          "--extra-margin": `${ie}px`
        },
        onClick() {
          rt(z.key);
        },
        onContextmenu(pe) {
          g.value = z, b.value = c.value.includes(z.key), w.value = !1, m.value = !0, L.value = pe.clientX, Z.value = pe.clientY, pe.clientX, pe.clientY, pe.preventDefault();
        }
      };
    };
    function we(z) {
      Q.value.add(z);
    }
    function G(z) {
      Q.value.delete(z);
    }
    let he = [];
    function j(z, V) {
      var X;
      for (const ee of z) {
        if (ee.key === V) return ee;
        if ((X = ee.children) != null && X.length) {
          const ie = j(ee.children, V);
          if (ie) return ie;
        }
      }
      return null;
    }
    function fe(z) {
      z.filter((X) => !he.includes(X)).forEach((X) => {
        var ie;
        const ee = j(u.value, X);
        if ((ie = ee == null ? void 0 : ee.children) != null && ie.length)
          for (const pe of ee.children)
            G(pe.key);
      }), he = [...z], P();
    }
    function Se({ option: z }) {
      return "toggleSelect";
    }
    Qe(() => {
      Re(), ze(() => {
        u.value.length > 0 && C.value.length === 0 && ge(D.value, !0);
      }), o(), window.addEventListener("resize", o);
    }), Ct(() => {
      window.removeEventListener("resize", o);
    });
    const le = B(() => s.getters["file/outlineParaId"]);
    function Y(z) {
      const V = [];
      let X = z;
      for (; X; )
        V.push(X), X = te.get(X);
      for (let ee = V.length - 1; ee > 0; ee--) {
        if (Q.value.has(V[ee]))
          return V[ee + 1];
        if (C.value.indexOf(V[ee]) < 0)
          return V[ee];
      }
      return z;
    }
    function P() {
      let z = s.getters["file/outlineParaId"];
      p.value = [Y(z)];
    }
    ce(le, () => {
      P();
    }, { flush: "post" });
    const R = B(() => s.getters["file/refreshOutline"]);
    ce(R, () => {
      "" + R.value, R.value === !0 && Re();
    }, { flush: "post" });
    let te = /* @__PURE__ */ new Map(), oe = /* @__PURE__ */ new Map();
    function Ce(z, V = 1) {
      var ee;
      const X = (ee = z.children) != null && ee.length ? z.children.map((ie) => Ce(ie, V + 1)) : [];
      return X.forEach((ie) => {
        const pe = ie.key;
        te.set(pe, z.id);
      }), oe.set(z.id, z.level), {
        label: z.text,
        key: z.id,
        level: z.level,
        _depth: V,
        children: X,
        isLeaf: X.length === 0
      };
    }
    function Re() {
      var X, ee;
      "" + D.value;
      let z = r.api.getOutlineTree();
      const V = oe;
      te = /* @__PURE__ */ new Map(), oe = /* @__PURE__ */ new Map(), u.value = ((X = z.children) == null ? void 0 : X.map((ie) => Ce(ie, 1))) || [], c.value = ((ee = z.children) == null ? void 0 : ee.map((ie) => ie.id)) || [], d.value = z, d.value, u.value, c.value, oe.forEach((ie, pe) => {
        V.has(pe) || (G(pe), ie < D.value - 1 && C.value.indexOf(pe) < 0 && C.value.push(pe));
      }), V.forEach((ie, pe) => {
        if (!oe.has(pe)) {
          const dt = C.value.indexOf(pe);
          dt >= 0 && C.value.splice(dt, 1);
        }
      }), P(), ze(() => {
        o();
      });
    }
    function ge(z, V = !0) {
      v.value = [];
      function X(ee) {
        ee.forEach((ie) => {
          var pe;
          if ((z < 0 || ie.level < z - 1) && v.value.push(ie.key), ie.level > z - 1 && V && !c.value.includes(ie.key)) {
            we(ie.key);
            return;
          }
          G(ie.key), (pe = ie.children) != null && pe.length && X(ie.children);
        });
      }
      X(u.value), C.value = [...v.value], he = [...v.value], P();
    }
    function je(z, V) {
      "" + z + g.value.key, m.value = !1;
      let X = parseInt(z);
      if (X === -1 || X > 0 && X < 10) {
        X === -1 && (X = 1), D.value = X, ge(X, !0);
        return;
      }
      if (r.api.actionOutlineTreeMenuItem(z, g.value.key), z == "insertNextLevelAfter") {
        const ee = g.value.key;
        C.value.indexOf(ee) < 0 && (C.value = [...C.value, ee], fe(C.value));
      }
    }
    function st() {
      m.value = !1;
    }
    function rt(z) {
      r.api.goto(z);
    }
    const ht = {
      Dropdown: {
        fontSize: "8px",
        optionTextColor: "var(--primary-text)",
        optionTextColorHover: "var(--primary-text)",
        optionTextColorActive: "var(--accent-button-text)",
        optionTextColorChildActive: "var(--accent-button-text)",
        optionColorHover: "transparent",
        optionColorActive: "transparent",
        boxShadow: "0px 6px 26px 0px #00000024",
        borderRadius: "8px",
        padding: "10px"
      }
    }, O = {
      Dropdown: {
        fontSizeSmall: "12px",
        optionTextColor: "var(--primary-text)",
        optionTextColorHover: "var(--primary-text)",
        optionTextColorActive: "var(--accent-button-text)",
        optionTextColorChildActive: "var(--accent-button-text)",
        optionColorHover: "transparent",
        optionColorActive: "transparent",
        boxShadow: "0px 6px 26px 0px #00000024",
        borderRadius: "8px",
        padding: "10px"
      }
    }, U = B(() => E.value ? O : ht);
    return (z, V) => {
      const X = N("n-tree"), ee = N("n-dropdown"), ie = N("n-config-provider");
      return T(), W("div", {
        ref_key: "parentRef",
        ref: t,
        class: "outline-panel-wrap"
      }, [
        h(ie, { "theme-overrides": U.value }, {
          default: y(() => [
            K("div", KA, [
              K("button", {
                class: "outline-tool-btn",
                onClick: V[0] || (V[0] = (pe) => k(9))
              }, [...V[5] || (V[5] = [
                K("span", { class: "arrow-down" }, "⌄", -1)
              ])]),
              K("button", {
                class: "outline-tool-btn",
                onClick: V[1] || (V[1] = (pe) => k(1))
              }, [...V[6] || (V[6] = [
                K("span", { class: "arrow-up" }, "⌃", -1)
              ])]),
              K("button", {
                class: "outline-tool-btn",
                disabled: a.value,
                onClick: V[2] || (V[2] = (pe) => i("insertSameLevelAfter"))
              }, " + ", 8, GA),
              K("button", {
                class: "outline-tool-btn",
                disabled: a.value,
                onClick: V[3] || (V[3] = (pe) => i("delete"))
              }, " − ", 8, qA)
            ]),
            h(H(al), {
              class: "scrollbar",
              "max-height": l.value
            }, {
              default: y(() => [
                h(X, {
                  "block-line": "",
                  data: u.value,
                  "node-props": se,
                  "selected-keys": p.value,
                  "expanded-keys": C.value,
                  "onUpdate:expandedKeys": [
                    V[4] || (V[4] = (pe) => C.value = pe),
                    fe
                  ],
                  "default-expand-all": "",
                  "override-default-node-click-behavior": Se,
                  selectable: ""
                }, null, 8, ["data", "selected-keys", "expanded-keys"]),
                h(ee, {
                  trigger: "manual",
                  placement: "bottom-start",
                  show: m.value,
                  options: H(q),
                  "render-option": J.value,
                  "on-update:show": F,
                  x: L.value,
                  y: Z.value,
                  onSelect: je,
                  onClickoutside: st
                }, null, 8, ["show", "options", "render-option", "x", "y"])
              ]),
              _: 1
            }, 8, ["max-height"])
          ]),
          _: 1
        }, 8, ["theme-overrides"])
      ], 512);
    };
  }
}), YA = /* @__PURE__ */ ye(QA, [["__scopeId", "data-v-be3f06d2"]]), JA = { class: "image-preview-container" }, _A = { class: "thumbnail-container" }, $A = ["id", "onClick"], es = ["src", "id"], ts = /* @__PURE__ */ ne({
  __name: "PagesList",
  setup(e) {
    const t = f(null), l = f(800);
    function a() {
      if (!t.value) return;
      const j = t.value.getBoundingClientRect();
      j.height > 0 && (l.value = j.height, l.value);
    }
    const i = ue(xe), { t: o } = Oe(), r = be(), A = f(0.1), s = f([]), d = f([]), u = f(0), p = f(0), C = f(0), v = f(0), c = f(-1);
    let m = null;
    function g(j, fe) {
      let Se = 0, le = null;
      return function(...Y) {
        const P = this, R = +/* @__PURE__ */ new Date();
        R - Se < fe ? (le !== null && clearTimeout(le), le = window.setTimeout(function() {
          Se = R, j.apply(P, Y);
        }, fe)) : (Se = R, j.apply(P, ...Y));
      };
    }
    const b = g(function(j) {
      const fe = j == null ? void 0 : j.target;
      if (!fe) return;
      const Se = fe.scrollTop, le = document.getElementById("scrollableContainer");
      L(Se, le);
    }, 150);
    Qe(() => {
      F();
      const j = document.getElementById("scrollableContainer");
      j && (j.addEventListener("scroll", b, !0), C.value = j.clientHeight, "" + C.value), a(), window.addEventListener("resize", a);
    }), Ct(() => {
      const j = document.getElementById("scrollableContainer");
      j && j.removeEventListener("scroll", b, !0), window.removeEventListener("resize", a);
    });
    let w = !1;
    const x = B(() => r.getters["file/currentPageNum"]), E = B(() => r.getters["file/thumbnailChange"]), D = B(() => r.getters["file/thumbPageIndex"]);
    function q() {
      for (const j of d.value)
        j.isLoaded = !1, j.img = "";
      p.value = -1, ze(() => {
        const j = document.getElementById("scrollableContainer");
        j && L(j.scrollTop, j, !0);
      });
    }
    let J = null;
    ce(E, (j) => {
      j && (w || (J && clearTimeout(J), J = window.setTimeout(() => {
        i.api.getPages().length !== d.value.length ? F() : q(), r.commit("file/setThumbnailChange", !1);
      }, 100)));
    }), ce(x, () => {
    }, { flush: "post" }), ce(D, () => {
      "" + D.value, Q(D.value - 1);
    }, { flush: "post" });
    function F() {
      w = !0, d.value = [], s.value = i.api.getPages(), "" + s.value.length;
      for (let j = 0; j < s.value.length; j++) {
        const fe = {
          index: j,
          w: s.value[j].w,
          h: s.value[j].h,
          isLoaded: !1,
          img: ""
        };
        d.value.push(fe);
      }
      p.value = -1, ze(() => {
        const j = document.getElementById("scrollableContainer");
        j && (C.value = j.clientHeight, L(j.scrollTop, j, !0)), a();
      }), D.value > 0 && Q(D.value - 1), w = !1;
    }
    function L(j, fe, Se = !1) {
      if (!fe || d.value.length === 0) return;
      const le = fe.getBoundingClientRect(), Y = le.top, P = le.bottom, R = 0;
      let te = -1, oe = -1;
      for (let Ce = 0; Ce < d.value.length; Ce++) {
        const Re = document.getElementById("thumb-" + Ce);
        if (!Re) continue;
        const ge = Re.getBoundingClientRect(), je = ge.top;
        if (ge.bottom >= Y && je <= P && (te === -1 && (te = Ce), oe = Ce), je > P + 200 && te !== -1) break;
      }
      if (te === -1 && (te = 0), oe === -1 && (oe = Math.min(d.value.length - 1, 5)), te = Math.max(0, te - R), oe = Math.min(d.value.length - 1, oe + R), !(te === v.value && oe === c.value && !Se)) {
        if (v.value = te, c.value = oe, te >= 0 && oe >= te) {
          m && m.abort(), m = new AbortController();
          const Ce = oe - te + 1;
          i.api.prepareThumbnails(te, Ce, m).then(
            (ge) => {
              Z(te, Ce);
            },
            (ge) => {
            }
          );
        }
        p.value = j;
      }
    }
    function Z(j, fe) {
      for (let Se = 0; Se < fe; Se++) {
        let le = j + Se;
        if (!(le < 0 || le >= d.value.length) && d.value[le].isLoaded === !1)
          try {
            const P = i.api.getThumbnail(le).toDataURL("image/png");
            d.value[le].isLoaded = !0, d.value[le].img = P;
          } catch (Y) {
            console.error("绘制缩略图失败, pageIndex:" + le, Y);
          }
      }
    }
    function k(j) {
      u.value = j, i.api.selectThumbnail(j);
    }
    async function Q(j) {
      let fe = j - 2, Se = 5;
      i.api.prepareThumbnails(fe, Se, m).then(
        (P) => {
          Z(fe, Se);
        },
        (P) => {
        }
      ), await ze();
      const Y = document.getElementById("thumb-" + j);
      Y && (Y.scrollIntoView({ block: "center" }), se(j));
    }
    function se(j) {
      j < 0 || j >= d.value.length || (u.value = j);
    }
    function we(j) {
      return {
        width: `${(j.w ?? 0) * 0.1}px`,
        height: `${(j.h ?? 0) * 0.1}px`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--primary-text)",
        fontSize: "12px"
      };
    }
    function G(j) {
      return {
        width: `${(j.w ?? 0) * 0.1}px`,
        height: "32px",
        textAlign: "center",
        display: "inline-block",
        color: "var(--primary-text)",
        fontSize: "14px",
        border: "0px solid red",
        margin: "0px 0px 6px 0px"
      };
    }
    const he = {
      Scrollbar: {
        scrollbarColor: "var(--active-bg)",
        railInsetHorizontal: "0px 4px 4px 22px",
        borderRadius: 0,
        margin: "0px 0px 0px 0px"
      }
    };
    return (j, fe) => {
      const Se = N("n-config-provider");
      return T(), W("div", {
        ref_key: "parentRef",
        ref: t,
        class: "thumb-panel-wrap"
      }, [
        h(Se, { "theme-overrides": he }, {
          default: y(() => [
            h(H(al), {
              id: "scrollableContainer",
              ref: "scrollbarRef",
              class: "scrollbar",
              trigger: "none",
              "max-height": l.value
            }, {
              default: y(() => [
                K("div", JA, [
                  K("div", _A, [
                    (T(!0), W(it, null, ut(d.value, (le) => (T(), W("div", {
                      key: le.index,
                      id: "thumb-" + le.index,
                      class: tt(["thumbnail-item", { active: u.value === le.index }]),
                      onClick: (Y) => k(le.index)
                    }, [
                      K("div", {
                        class: "thumbnail-content",
                        style: Ee({ width: le.w * A.value + "px", height: le.h * A.value + 38 + "px" })
                      }, [
                        Nt(K("div", {
                          class: "img-content",
                          style: Ee(we(le))
                        }, $(j.$t("panels.view.isLoading")), 5), [
                          [jt, !le.isLoaded]
                        ]),
                        Nt(K("img", {
                          src: le.img,
                          class: tt(["img-content", ["img-content", { selected: le.index == u.value }]]),
                          id: "page" + le.index,
                          style: Ee({ width: le.w * A.value + "px", height: le.h * A.value + "px" })
                        }, null, 14, es), [
                          [jt, le.isLoaded]
                        ]),
                        K("div", {
                          class: "global-basic-display-text label-text",
                          style: Ee(G(le))
                        }, $(le.index + 1), 5)
                      ], 4)
                    ], 10, $A))), 128))
                  ])
                ])
              ]),
              _: 1
            }, 8, ["max-height"])
          ]),
          _: 1
        })
      ], 512);
    };
  }
}), ls = /* @__PURE__ */ ye(ts, [["__scopeId", "data-v-4d27df51"]]), ns = { style: { padding: "10px", height: "100%", position: "relative", "box-sizing": "border-box" } }, as = /* @__PURE__ */ ne({
  __name: "NavigationPanel",
  setup(e) {
    const t = f("Headings"), l = be();
    function a() {
      l.commit("leftPanel/closePanel"), l.commit("command/setState", {
        cmd: n.NavigationPanel,
        ui: { value: !1 }
      });
    }
    return (i, o) => {
      const r = N("n-tab-pane"), A = N("n-tabs");
      return T(), W("div", ns, [
        h(A, {
          value: t.value,
          "onUpdate:value": o[0] || (o[0] = (s) => t.value = s),
          "default-value": "Headings",
          type: "card",
          style: { height: "100%" }
        }, {
          default: y(() => [
            h(r, {
              name: "Headings",
              tab: i.$t("panels.view.Headings"),
              "display-directive": "show:lazy"
            }, {
              default: y(() => [
                h(YA)
              ]),
              _: 1
            }, 8, ["tab"]),
            h(r, {
              name: "Pages",
              tab: i.$t("panels.view.Pages"),
              "display-directive": "show:lazy"
            }, {
              default: y(() => [
                h(ls)
              ]),
              _: 1
            }, 8, ["tab"])
          ]),
          _: 1
        }, 8, ["value"]),
        h(H(Ze), {
          name: "Dialog_close_16__clip_cell",
          style: { position: "absolute", right: "10px", top: "10px" },
          size: 14,
          class: "close-icon",
          onClick: a
        })
      ]);
    };
  }
}), os = /* @__PURE__ */ ye(as, [["__scopeId", "data-v-ad7c3315"]]), is = /* @__PURE__ */ ne({
  __name: "LeftPanelContent",
  setup(e) {
    return (t, l) => (T(), de(os));
  }
}), rs = /* @__PURE__ */ ne({
  __name: "FontGeneralProperty",
  setup(e) {
    const t = f([]), l = wn("docx", Et), a = ue(xe), { t: i } = Oe(), o = be(), r = f(!1), A = f(""), s = f(""), d = f("");
    ce(
      () => o.getters["panel/activePanel"],
      (b) => {
        b === "fontSettings" && p();
      },
      { immediate: !0 }
    );
    const u = B(() => o.getters["file/refreshRightPanel"]);
    ce(u, () => {
      p();
    }, { flush: "post" });
    function p() {
      A.value = o.getters["file/asianFont"], s.value = o.getters["file/westernFont"];
      let b = o.getters["command/getVal"](n.Bold), w = o.getters["command/getVal"](n.Italic);
      b && w ? d.value = "boldItalic" : b ? d.value = "bold" : w ? d.value = "italic" : d.value = "";
    }
    function C(b) {
      a.api.applyFontSettings({ chineseFont: b });
    }
    function v(b) {
      a.api.applyFontSettings({ westernFont: b });
    }
    async function c() {
      (ct == null || ct.length == 0) && await bn(), ct && ct.length !== t.value.length && (t.value = ct.map(({ fullName: b }) => ({
        label: b,
        value: b
      })));
    }
    const m = B(() => [
      { label: i("panels.fontSettings.fontStyle.regular"), value: "" },
      { label: i("panels.fontSettings.fontStyle.bold"), value: "bold" },
      { label: i("panels.fontSettings.fontStyle.italic"), value: "italic" },
      { label: i("panels.fontSettings.fontStyle.boldItalic"), value: "boldItalic" }
    ]);
    function g(b) {
      a.api.applyFontSettings({ fontStyle: b });
    }
    return (b, w) => {
      const x = N("n-form-item"), E = N("n-select"), D = N("n-form"), q = N("n-space");
      return T(), de(q, {
        vertical: "",
        style: { width: "90%" }
      }, {
        default: y(() => [
          h(D, {
            "label-placement": "left",
            "label-align": "left",
            size: "small",
            disabled: r.value,
            "label-width": "80"
          }, {
            default: y(() => [
              h(x, {
                label: b.$t("panels.fontSettings.chineseFont"),
                onClick: c
              }, {
                default: y(() => [
                  h(H(pl), {
                    options: t.value,
                    "model-value": A.value,
                    width: 170,
                    type: "font",
                    "onUpdate:modelValue": C,
                    size: "small",
                    maxHeight: 160
                  }, null, 8, ["options", "model-value"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(x, {
                label: b.$t("panels.fontSettings.fontStyle.name"),
                path: "textDirection"
              }, {
                default: y(() => [
                  h(E, {
                    value: d.value,
                    "onUpdate:value": [
                      w[0] || (w[0] = (J) => d.value = J),
                      g
                    ],
                    options: m.value,
                    size: "small",
                    style: { width: "170px" },
                    placeholder: b.$t("panels.fontSettings.placeholder")
                  }, null, 8, ["value", "options", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(x, {
                label: b.$t("panels.fontSettings.fontSize"),
                path: "textDirection"
              }, {
                default: y(() => [
                  h(Zn, {
                    cmd: H(n).FontSize,
                    options: H(l),
                    width: 170,
                    menuWidth: 60,
                    "validate-input": H(vn)
                  }, null, 8, ["cmd", "options", "validate-input"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(x, {
                label: b.$t("panels.fontSettings.westernFont"),
                onClick: c
              }, {
                default: y(() => [
                  h(H(pl), {
                    options: t.value,
                    "model-value": s.value,
                    width: 170,
                    type: "font",
                    "onUpdate:modelValue": v,
                    size: "small",
                    maxHeight: 160
                  }, null, 8, ["options", "model-value"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      });
    };
  }
}), As = ["onMousedown"], ss = /* @__PURE__ */ ne({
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
    showToolTips: { type: Boolean, default: !1 }
  },
  emits: ["update:modelValue", "change"],
  setup(e, { emit: t }) {
    const { t: l } = Oe(), a = e, i = t, o = f(!1), r = f(null), A = f(null), s = f(null), d = {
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
        railInsetHorizontal: "0px 4px 4px 22px",
        borderRadius: 0,
        margin: "0px 0px 0px 0px"
      }
    };
    ce(
      () => a.modelValue,
      (x) => {
        if (x == null || x == null) r.value = null;
        else {
          const E = a.options.find((D) => D.value === String(x));
          r.value = E || null;
        }
      },
      { immediate: !0 }
    ), ce(
      () => a.options,
      (x, E) => {
        E.length == 0 && setTimeout(() => {
          A && A.value && s.value && A.value.scrollIntoView({ block: "nearest" });
        }, 100);
      }
    );
    const u = f(null), p = f(!1);
    function C(x) {
      "" + p.value;
    }
    function v() {
      var x;
      a.disabled || (o.value ? (o.value = !1, (x = u.value) == null || x.blur()) : (o.value = !0, m()), p.value = o.value);
    }
    function c(x) {
      var E;
      r.value = x, g(), o.value = !1, p.value = o.value, (E = u.value) == null || E.blur();
    }
    function m() {
      ze(() => {
        var E, D, q;
        (E = u.value) == null || E.focus();
        const x = (D = u.value) == null ? void 0 : D.inputElRef;
        (q = x == null ? void 0 : x.select) == null || q.call(x), A && A.value && s.value && A.value.scrollIntoView({ block: "nearest" });
      });
    }
    function g() {
      var q;
      const x = (q = r.value) == null ? void 0 : q.value, E = a.options.find((J) => J.value === x), D = E ? E.value : x;
      i("update:modelValue", D), i("change", D);
    }
    function b(x, E = !1) {
      return x ? x.imgX === void 0 ? {} : {
        backgroundImage: `url(${At.image})`,
        width: `${E ? 132 : 130}px`,
        height: "8px",
        backgroundPosition: `${(x.imgX ?? 0) * 2}px ${(x.imgY ?? 0) * 2}px`,
        transform: "scale(1,0.5)",
        backgroundSize: `${At.width}px auto`,
        transformOrigin: "top left",
        margin: E ? "0px 4px 0px 10px" : "0px 30px 0px 0px",
        justifyContent: "space-between",
        border: "0px solid red"
      } : {};
    }
    function w(x, E = !1) {
      return x ? x.imgX !== void 0 ? { maxWidth: "60px" } : {
        width: `${E ? 140 : 130}px`,
        textAlign: "center",
        display: "block",
        margin: E ? "0px 4px 0px 10px" : "0px 30px 0px 0px",
        justifyContent: "space-between",
        border: "0px solid green"
      } : {};
    }
    return (x, E) => {
      const D = N("n-ellipsis"), q = N("n-icon"), J = N("n-button"), F = N("n-config-provider");
      return T(), W("div", null, [
        h(F, { "theme-overrides": d }, {
          default: y(() => [
            h(H(Cn), {
              show: p.value,
              "onUpdate:show": E[0] || (E[0] = (L) => p.value = L),
              onShow: C,
              trigger: "click",
              placement: "bottom-start",
              "show-arrow": !1,
              to: !1,
              style: { "max-width": "200px" }
            }, {
              trigger: y(() => [
                h(J, {
                  disabled: !1,
                  onClick: v,
                  class: "color-btn button-content",
                  style: Ee({ width: e.width + "px" })
                }, {
                  default: y(() => {
                    var L;
                    return [
                      ((L = r.value) == null ? void 0 : L.imgX) !== void 0 ? (T(), W("span", {
                        key: 0,
                        style: Ee(b(r.value, !0))
                      }, null, 4)) : (T(), de(D, {
                        key: 1,
                        class: "global-basic-display-text label-text",
                        style: Ee(w(r.value, !0))
                      }, {
                        default: y(() => {
                          var Z;
                          return [
                            Me($((Z = r.value) == null ? void 0 : Z.label), 1)
                          ];
                        }),
                        _: 1
                      }, 8, ["style"])),
                      h(q, {
                        class: "arrow",
                        size: "12"
                      }, {
                        default: y(() => [
                          Nt(h(H(Eo), null, null, 512), [
                            [jt, p.value]
                          ]),
                          Nt(h(H(xn), null, null, 512), [
                            [jt, !p.value]
                          ])
                        ]),
                        _: 1
                      })
                    ];
                  }),
                  _: 1
                }, 8, ["style"])
              ]),
              default: y(() => [
                h(H(al), {
                  ref_key: "scrollbarRef",
                  ref: s,
                  "max-height": e.maxHeight
                }, {
                  default: y(() => [
                    (T(!0), W(it, null, ut(e.options, (L) => {
                      var Z;
                      return T(), W("div", {
                        key: L.value,
                        class: tt(["global-basic-display-text global-menu-list-item item", { active: L.value === ((Z = r.value) == null ? void 0 : Z.value) }]),
                        onMousedown: We((k) => c(L), ["prevent"]),
                        ref_for: !0,
                        ref: (k) => {
                          var Q;
                          L.value === ((Q = r.value) == null ? void 0 : Q.value) && (A.value = k);
                        }
                      }, [
                        L.imgX == null ? (T(), de(D, {
                          key: 0,
                          style: Ee([{ "max-width": "200px", "margin-left": "10px" }, w(L)])
                        }, {
                          default: y(() => [
                            Me($(L.label), 1)
                          ]),
                          _: 2
                        }, 1032, ["style"])) : (T(), W(it, { key: 1 }, [
                          e.showToolTips ? (T(), de(H(yn), { key: 0 }, {
                            trigger: y(() => [
                              K("div", {
                                class: "underline-img",
                                style: Ee(b(L))
                              }, null, 4)
                            ]),
                            default: y(() => [
                              Me(" " + $(L.label), 1)
                            ]),
                            _: 2
                          }, 1024)) : (T(), W("div", {
                            key: 1,
                            class: "underline-img",
                            style: Ee(b(L))
                          }, null, 4))
                        ], 64))
                      ], 42, As);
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
}), ds = /* @__PURE__ */ ye(ss, [["__scopeId", "data-v-927a357f"]]), cs = {
  key: 0,
  class: "global-basic-display-text label-text",
  style: { width: "160px", textAlign: "center" }
}, on = /* @__PURE__ */ ne({
  __name: "ColorSmallDropDown",
  props: {
    cmd: {},
    tooltip: {},
    width: {},
    showFill: { type: Boolean },
    showAuto: { type: Boolean },
    defaultColor: {},
    recentColors: {},
    isSelectEvent: { type: Boolean }
  },
  emits: ["select"],
  setup(e, { emit: t }) {
    const l = be(), a = ue(xe), { standardColors: i, themeColors: o, ensureLoaded: r } = mn(), A = f(!1), s = t, d = e, u = d.cmd ? B(() => l == null ? void 0 : l.getters["command/can"](d.cmd)) : f(!0), p = B(() => l == null ? void 0 : l.getters["command/getVal"](d.cmd)), C = B(() => fn(p.value)), v = B(() => l == null ? void 0 : l.getters["file/recentColors"](d.cmd)), c = B(
      () => gn(p.value) ?? void 0
    );
    function m(x) {
      if (l.commit("file/addRecentColors", { cmd: d.cmd, recentColor: x }), d.isSelectEvent) {
        s("select", x), d.cmd && l.commit("command/setState", { cmd: d.cmd, ui: { value: x } });
        return;
      }
      const E = { value: x };
      d.cmd && a.run(d.cmd, E);
    }
    function g() {
      const x = { value: "noFill" };
      d.cmd && a.run(d.cmd, x);
    }
    function b(x) {
      "" + p.value, p.value, A.value = x, x && r();
    }
    const w = B(() => ({
      background: `${C.value}`,
      display: "block",
      margin: "2px",
      padding: "0px",
      border: "0px solid red",
      cursor: "pointer",
      width: "156px",
      height: "20px"
    }));
    return (x, E) => {
      const D = N("n-icon"), q = N("n-button");
      return T(), de(H(pn), {
        val: C.value,
        "standard-colors": H(i),
        "theme-colors": H(o),
        "recent-colors": v.value,
        showFill: e.showFill,
        "show-auto": e.showAuto,
        onSelect: m,
        onClearFill: g,
        onShow: b,
        "selected-color-pos": c.value,
        placement: "bottom-end"
      }, {
        default: y(() => [
          h(q, {
            disabled: !H(u),
            class: "color-btn button-content",
            style: Ee({ width: e.width + "px" })
          }, {
            default: y(() => {
              var J;
              return [
                ((J = c.value) == null ? void 0 : J.colorType) === H(Do).AUTO ? (T(), W("span", cs, $(x.$t("panels.fontSettings.alltext.automatic")), 1)) : (T(), W("span", {
                  key: 1,
                  style: Ee(w.value)
                }, null, 4)),
                h(D, {
                  class: "arrow",
                  size: "12"
                }, {
                  default: y(() => [
                    h(H(xn))
                  ]),
                  _: 1
                })
              ];
            }),
            _: 1
          }, 8, ["disabled", "style"])
        ]),
        _: 1
      }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "showFill", "show-auto", "selected-color-pos"]);
    };
  }
}), us = /* @__PURE__ */ ne({
  __name: "FontAllTextProperty",
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = be(), i = f(!1), o = f(""), r = f("none"), A = f("true"), s = f([
      {
        label: l("panels.fontSettings.alltext.none"),
        value: "none"
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.single"),
        value: "single",
        imgX: -160,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.double"),
        value: "double",
        imgX: -3040,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.heavy"),
        value: "thick",
        imgX: 0,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dotted"),
        value: "dotted",
        imgX: -480,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dottedHeavy"),
        value: "dottedHeavy",
        imgX: -640,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dash"),
        value: "dash",
        imgX: -800,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dashHeavy"),
        value: "dashedHeavy",
        imgX: -960,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dashLong"),
        value: "dashLong",
        imgX: -1760,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dashLongHeavy"),
        value: "dashLongHeavy",
        imgX: -1920,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dotDash"),
        value: "dotDash",
        imgX: -2080,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dotDashHeavy"),
        value: "dashDotHeavy",
        imgX: -1280,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dotdotDash"),
        value: "dotDotDash",
        imgX: -2400,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dotdotDashHeavy"),
        value: "dashDotDotHeavy",
        imgX: -2560,
        imgY: -193
      },
      /*  波浪线暂时不支持   */
      {
        label: l("panels.fontSettings.alltext.underlineType.wavy"),
        value: "wave",
        imgX: -1600,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.wavyHeavy"),
        value: "wavyHeavy",
        imgX: -3200,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.wavyDouble"),
        value: "wavyDouble",
        imgX: -2880,
        imgY: -193
      }
    ]);
    let d = !1;
    ce(
      () => a.getters["panel/activePanel"],
      (m) => {
        m === Ne.FontSettings && p();
      },
      { immediate: !0 }
    );
    const u = B(() => a.getters["file/refreshRightPanel"]);
    ce(u, () => {
      a.getters["panel/activePanel"] === Ne.FontSettings && p();
    }, { flush: "post" });
    function p() {
      d = !0;
      let g = (a.getters["file/paraFlag"] & ae.DrawingIsChartShape) == ae.DrawingIsChartShape;
      A.value = g === !1, r.value = a.getters["file/emphasisMark"], r.value === void 0 && (r.value = null), o.value = a.getters["command/getVal"](n.Underline);
      let w = a.getters["command/can"](n.Underline) === !0 && o.value != "none";
      a.commit("command/setEnabled", { cmd: n.UnderlineColor, enabled: w }), w === !1 && a.commit("command/setState", {
        cmd: n.UnderlineColor,
        ui: {
          value: null
        }
      }), d = !1;
    }
    const C = B(() => [
      { label: l("panels.fontSettings.alltext.none"), value: "none" },
      { label: l("panels.fontSettings.alltext.dotEmphasis"), value: "dot" }
    ]);
    function v(m) {
      d || t.api.applyFontSettings({ emphasisMark: m });
    }
    function c(m) {
      t.api.setUnderline(m);
    }
    return (m, g) => {
      const b = N("n-form-item"), w = N("n-select"), x = N("n-form"), E = N("n-space");
      return T(), de(E, {
        vertical: "",
        style: { width: "90%" }
      }, {
        default: y(() => [
          h(x, {
            "label-placement": "left",
            "label-align": "left",
            size: "small",
            disabled: i.value,
            "label-width": "80"
          }, {
            default: y(() => [
              h(b, {
                label: m.$t("panels.fontSettings.alltext.fontColor")
              }, {
                default: y(() => [
                  h(on, {
                    cmd: H(n).FontColor,
                    "show-auto": !0,
                    width: 170,
                    tooltip: m.$t("toolbar.start.fontClolor"),
                    class: "global-small-icon-dropdown-button",
                    "icon-name": "Ribbon_word_text_color_16__clip_cell"
                  }, null, 8, ["cmd", "tooltip"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(b, {
                label: m.$t("panels.fontSettings.alltext.underline")
              }, {
                default: y(() => [
                  h(ds, {
                    modelValue: o.value,
                    "onUpdate:modelValue": [
                      g[0] || (g[0] = (D) => o.value = D),
                      c
                    ],
                    options: s.value,
                    width: 170,
                    type: "font",
                    size: "small",
                    showToolTips: !0
                  }, null, 8, ["modelValue", "options"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(b, {
                label: m.$t("panels.fontSettings.alltext.underlineColor"),
                path: "underlineColor"
              }, {
                default: y(() => [
                  h(on, {
                    cmd: H(n).UnderlineColor,
                    "show-auto": !0,
                    width: 170,
                    tooltip: m.$t("panels.fontSettings.alltext.underlineColor"),
                    "icon-name": "Ribbon_word_text_color_16__clip_cell"
                  }, null, 8, ["cmd", "tooltip"])
                ]),
                _: 1
              }, 8, ["label"]),
              Nt(h(b, {
                label: m.$t("panels.fontSettings.alltext.emphasisMark")
              }, {
                default: y(() => [
                  h(w, {
                    value: r.value,
                    "onUpdate:value": [
                      g[1] || (g[1] = (D) => r.value = D),
                      v
                    ],
                    options: C.value,
                    size: "small",
                    style: { width: "170px" },
                    placeholder: m.$t("panels.fontSettings.placeholder")
                  }, null, 8, ["value", "options", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]), [
                [jt, A.value]
              ])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      });
    };
  }
}), hs = { class: "custom-panel" }, ms = /* @__PURE__ */ ne({
  __name: "FontEffectsProperty",
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = be(), i = f(!1), o = f(!1), r = B(() => a == null ? void 0 : a.getters["command/getVal"](n.Superscript)), A = B(() => a == null ? void 0 : a.getters["command/getVal"](n.Subscript)), s = f(!1), d = f(!1), u = f(!1);
    ce(
      () => a.getters["panel/activePanel"],
      (D) => {
        D === "fontSettings" && C();
      },
      { immediate: !0 }
    );
    const p = B(() => a.getters["file/refreshRightPanel"]);
    ce(p, () => {
      C();
    }, { flush: "post" });
    function C() {
      let D = a.getters["file/strikeThroughType"];
      D === 1 ? (i.value = !0, o.value = !1) : D === 2 ? (i.value = !1, o.value = !0) : (i.value = !1, o.value = !1), s.value = a.getters["file/smallCaps"], d.value = a.getters["file/allCaps"], u.value = a.getters["file/vanish"];
    }
    function v(D) {
      D && (o.value = !1), i.value = D, m();
    }
    function c(D) {
      D && (i.value = !1), o.value = D, m();
    }
    function m() {
      let D = 0;
      i.value ? D = 1 : o.value && (D = 2);
      let q = [];
      D === 1 ? q.push("strike") : D === 2 && q.push("doubleStrike"), r.value === !0 ? q.push("superscript") : A.value === !0 && q.push("subscript"), s.value === !0 ? q.push("smallCaps") : d.value === !0 && q.push("allCaps"), u.value === !0 && q.push("vanish"), t.api.applyFontSettings({ effects: q });
    }
    function g(D) {
      t.api.setSuperscript(D);
    }
    function b(D) {
      t.api.setSubscript(D);
    }
    function w(D) {
      D && (d.value = !1), s.value = D, m();
    }
    function x(D) {
      D && (s.value = !1), d.value = D, m();
    }
    function E(D) {
      u.value = D, m();
    }
    return (D, q) => {
      const J = N("n-checkbox"), F = N("n-gi"), L = N("n-grid");
      return T(), W("div", hs, [
        h(L, {
          cols: 2,
          class: "checkbox-grid"
        }, {
          default: y(() => [
            h(F, null, {
              default: y(() => [
                h(J, {
                  checked: i.value,
                  "onUpdate:checked": q[0] || (q[0] = (Z) => i.value = Z),
                  label: D.$t("panels.fontSettings.effects.strikethrough"),
                  "on-update:checked": v
                }, null, 8, ["checked", "label"])
              ]),
              _: 1
            }),
            h(F, null, {
              default: y(() => [
                h(J, {
                  checked: s.value,
                  "on-update:checked": w,
                  label: D.$t("panels.fontSettings.effects.smallCaps")
                }, null, 8, ["checked", "label"])
              ]),
              _: 1
            }),
            h(F, null, {
              default: y(() => [
                h(J, {
                  checked: o.value,
                  "onUpdate:checked": q[1] || (q[1] = (Z) => o.value = Z),
                  label: D.$t("panels.fontSettings.effects.doubleStrikethrough"),
                  "on-update:checked": c
                }, null, 8, ["checked", "label"])
              ]),
              _: 1
            }),
            h(F, null, {
              default: y(() => [
                h(J, {
                  checked: d.value,
                  "on-update:checked": x,
                  label: D.$t("panels.fontSettings.effects.allCaps")
                }, null, 8, ["checked", "label"])
              ]),
              _: 1
            }),
            h(F, null, {
              default: y(() => [
                h(J, {
                  checked: r.value,
                  "on-update:checked": g,
                  label: D.$t("panels.fontSettings.effects.superscript")
                }, null, 8, ["checked", "label"])
              ]),
              _: 1
            }),
            h(F, null, {
              default: y(() => [
                h(J, {
                  checked: u.value,
                  "on-update:checked": E,
                  label: D.$t("panels.fontSettings.effects.hide")
                }, null, 8, ["checked", "label"])
              ]),
              _: 1
            }),
            h(F, null, {
              default: y(() => [
                h(J, {
                  checked: A.value,
                  "on-update:checked": b,
                  label: D.$t("panels.fontSettings.effects.subscript")
                }, null, 8, ["checked", "label"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]);
    };
  }
}), ps = /* @__PURE__ */ ne({
  __name: "FontSettingsPropertyTab",
  setup(e) {
    return (t, l) => {
      const a = N("n-collapse-item"), i = N("n-scrollbar"), o = N("n-collapse");
      return T(), de(o, {
        "default-expanded-names": ["general", "allText", "effects"],
        style: { height: "100%" }
      }, {
        default: y(() => [
          h(i, null, {
            default: y(() => [
              h(a, {
                title: t.$t("panels.paragraphSettings.general.title"),
                name: "general",
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(rs)
                ]),
                _: 1
              }, 8, ["title"]),
              h(a, {
                title: t.$t("panels.fontSettings.alltext.title"),
                name: "allText",
                style: { border: "none" },
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(us)
                ]),
                _: 1
              }, 8, ["title"]),
              h(a, {
                title: t.$t("panels.fontSettings.effects.title"),
                name: "effects",
                style: { border: "none" },
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(ms)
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
}), fs = /* @__PURE__ */ ye(ps, [["__scopeId", "data-v-02d9864a"]]), gs = { style: { padding: "10px", height: "100%", position: "relative" } }, vs = { class: "title" }, bs = /* @__PURE__ */ ne({
  __name: "SetFontSettingsPanel",
  setup(e) {
    const t = be();
    function l() {
      t.commit("panel/closePanel");
    }
    return (a, i) => {
      const o = N("n-space");
      return T(), W("div", gs, [
        h(o, { justify: "space-between" }, {
          default: y(() => [
            K("div", vs, $(a.$t("panels.fontSettings.title")), 1),
            h(H(Ze), {
              name: "Dialog_close_16__clip_cell",
              size: 14,
              class: "close-icon",
              onClick: l
            })
          ]),
          _: 1
        }),
        h(fs)
      ]);
    };
  }
}), ws = /* @__PURE__ */ ye(bs, [["__scopeId", "data-v-a37347b6"]]), Cs = /* @__PURE__ */ ne({
  __name: "ParaGeneralProperty",
  props: {
    needRefresh: { type: Boolean }
  },
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = be(), i = e, o = f(!1), r = f(!1), A = B(() => a == null ? void 0 : a.getters["command/getVal"](n.ParaAlignHorizontal)), s = f(""), d = f(!1), u = f(!1), p = B(() => [
      { label: l("panels.paragraphSettings.general.alignLeft"), value: "left" },
      { label: l("panels.paragraphSettings.general.alignCenter"), value: "center" },
      { label: l("panels.paragraphSettings.general.alignRight"), value: "right" },
      { label: l("panels.paragraphSettings.general.alignJustify"), value: "justify" },
      { label: l("panels.paragraphSettings.general.alignDistribute"), value: "distribute" }
    ]), C = B(() => [
      { label: l("panels.paragraphSettings.general.bodyText"), value: "bodyText" },
      ...Array.from({ length: 9 }, (g, b) => ({
        label: l("panels.paragraphSettings.general.outlineLevelValue", {
          level: b + 1
        }),
        value: String(b + 1)
      }))
    ]);
    Qe(() => {
      v();
    }), ce(
      () => i.needRefresh,
      (g, b) => {
        g === !0 && v();
      }
    );
    function v() {
      const g = t.api.getOriParagraphSettings();
      g.OutlineLvl === null ? s.value = null : Number.isInteger(g.OutlineLvl) ? s.value = String(g.OutlineLvl + 1) : g.OutlineLvl === void 0 && (s.value = "bodyText"), d.value = g.Collapsed != null ? g.Collapsed : !1, u.value = g.Collapsed === null, r.value = s.value === "bodyText" || s.value === null;
    }
    function c(g) {
      t.api.setParaAlignHorizontal(g);
    }
    function m(g) {
      g === "bodyText" ? t.api.applyParagraphSettings({ outlineLevel: g }) : t.api.applyParagraphSettings({ outlineLevel: parseInt(g, 10) });
    }
    return (g, b) => {
      const w = N("n-select"), x = N("n-form-item"), E = N("n-form"), D = N("n-space");
      return T(), de(D, {
        vertical: "",
        style: { width: "90%" }
      }, {
        default: y(() => [
          h(E, {
            "label-placement": "left",
            "label-align": "left",
            size: "small",
            disabled: o.value,
            "label-width": 80
          }, {
            default: y(() => [
              h(x, {
                label: g.$t("panels.paragraphSettings.general.alignment")
              }, {
                default: y(() => [
                  h(w, {
                    value: A.value,
                    "onUpdate:value": [
                      b[0] || (b[0] = (q) => A.value = q),
                      c
                    ],
                    options: p.value,
                    style: { width: "170px" },
                    size: "small",
                    placeholder: g.$t("panels.paragraphSettings.placeholder")
                  }, null, 8, ["value", "options", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(x, {
                label: g.$t("panels.paragraphSettings.general.outlineLevel")
              }, {
                default: y(() => [
                  h(w, {
                    value: s.value,
                    "onUpdate:value": [
                      b[1] || (b[1] = (q) => s.value = q),
                      m
                    ],
                    options: C.value,
                    style: { width: "170px" },
                    size: "small",
                    placeholder: g.$t("panels.paragraphSettings.placeholder")
                  }, null, 8, ["value", "options", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      });
    };
  }
}), ys = { style: { position: "relative" } }, ot = /* @__PURE__ */ ne({
  __name: "NumberInput",
  props: /* @__PURE__ */ el({
    width: { default: 120 },
    step: { default: 1 },
    step2: { default: void 0 },
    disabled: { type: Boolean, default: !1 },
    min: { default: void 0 },
    max: { default: void 0 },
    precision: { default: 0 },
    allowString: { type: Boolean, default: !1 },
    unit: { default: "%" },
    tooltip: {},
    showUnit: { type: Boolean, default: !0 }
  }, {
    modelValue: { default: 0 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ el(["blur"], ["update:modelValue"]),
  setup(e, { emit: t }) {
    const l = Sn(e, "modelValue"), a = t, i = f(!1), o = f(void 0), r = e, A = f(null), s = B({
      get() {
        return A.value !== null ? A.value : l.value;
      },
      set(v) {
        typeof v == "string" ? A.value = v === "" ? null : v : typeof v == "number" && !isNaN(v) && u(v);
      }
    });
    function d() {
      i.value = !0;
    }
    function u(v) {
      if ("" + v + l.value, i.value) {
        l.value = p(v), A.value = null, i.value = !1, a("blur");
        return;
      }
      const c = l.value ?? 0, m = v < c;
      if (r.step2 === void 0) {
        const g = Math.round(c / r.step) * r.step;
        if (Math.abs(c - g) > 1e-10) {
          const b = m ? Math.floor(c / r.step) * r.step : Math.ceil(c / r.step) * r.step;
          l.value = p(b);
        } else
          l.value = p(v);
      } else if (l.value === null && v === 0)
        l.value = 1;
      else {
        const g = Math.round(c / r.step2) * r.step2;
        if (Math.abs(c - g) > 1e-10) {
          const b = m ? Math.floor(v / r.step2) * r.step2 : Math.ceil(v / r.step2) * r.step2;
          l.value = p(b);
        } else {
          let b = m ? c - v : v - c, w = Math.round(b / r.step);
          v = m ? c - r.step2 * w : c + r.step2 * w, l.value = p(v);
        }
      }
      A.value = null, a("blur");
    }
    function p(v) {
      return r.min !== void 0 && v < r.min ? r.min : r.max !== void 0 && v >= r.max ? (o.value = r.max, r.max) : (o.value = void 0, v);
    }
    function C(v) {
      return v === null ? "" : `${v.toFixed(r.precision)}`;
    }
    return ce(l, () => {
      A.value = null;
    }), (v, c) => (T(), W("div", ys, [
      e.tooltip ? (T(), de(H(yn), { key: 0 }, {
        trigger: y(() => [
          h(H(fl), {
            value: s.value,
            "onUpdate:value": c[0] || (c[0] = (m) => s.value = m),
            class: "unit-input",
            format: C,
            disabled: e.disabled,
            size: "small",
            "button-placement": "both",
            step: e.step,
            min: e.min,
            max: o.value,
            precision: e.precision,
            onInput: d,
            style: Ee({ width: e.width + "px" })
          }, jl({ _: 2 }, [
            e.showUnit ? {
              name: "suffix",
              fn: y(() => [
                Me($(e.unit), 1)
              ]),
              key: "0"
            } : void 0
          ]), 1032, ["value", "disabled", "step", "min", "max", "precision", "style"])
        ]),
        default: y(() => [
          Me(" " + $(e.tooltip), 1)
        ]),
        _: 1
      })) : (T(), de(H(fl), {
        key: 1,
        value: s.value,
        "onUpdate:value": c[1] || (c[1] = (m) => s.value = m),
        class: "unit-input",
        format: C,
        disabled: e.disabled,
        size: "small",
        "button-placement": "both",
        step: e.step,
        min: e.min,
        max: o.value,
        precision: e.precision,
        onInput: d,
        style: Ee({ width: e.width + "px" })
      }, jl({ _: 2 }, [
        e.showUnit ? {
          name: "suffix",
          fn: y(() => [
            Me($(e.unit), 1)
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["value", "disabled", "step", "min", "max", "precision", "style"]))
    ]));
  }
}), xs = /* @__PURE__ */ ne({
  __name: "ParaIndentationProperty",
  props: {
    needRefresh: { type: Boolean }
  },
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = be(), i = e, o = f(!1), r = f(0), A = f(0), s = f("none"), d = f(0), u = f(!1), p = f(!1), C = f(!1), v = f(!1), c = f(!1), m = [
      { label: l("panels.paragraphSettings.indentation.specialNone"), value: "none" },
      { label: l("panels.paragraphSettings.indentation.specialFirstLine"), value: "firstLine" },
      { label: l("panels.paragraphSettings.indentation.specialHanging"), value: "hanging" }
    ];
    let g = !1;
    Qe(() => {
      b();
    }), ce(
      () => i.needRefresh,
      (F, L) => {
        F === !0 && b();
      }
    );
    function b() {
      g = !0;
      const F = t.api.getOriParagraphSettings();
      if (F.IndentFirstLine === null && F.IndentFirstLineChars === void 0)
        s.value = null, d.value = null;
      else {
        const G = F.IndentFirstLineChars === 0 ? F.IndentFirstLine : Number(F.IndentFirstLineChars || 0) / 100;
        s.value = "none", G > 0 ? s.value = "firstLine" : G < 0 && (s.value = "hanging"), d.value = Math.round(Math.abs(G) * 10) / 10;
      }
      r.value = F.IndentLeft, A.value = F.IndentRight, u.value = !!F.MirrorIndents, p.value = F.MirrorIndents === null, v.value = F.AdjustRightInd, c.value = F.AdjustRightInd === null;
      let L = a.getters["file/paraFlag"], Z = a.getters["file/isInTable"], k = (L & ae.IsParaInTextBox) == ae.IsParaInTextBox, Q = a.getters["file/isTextBoxSelectAll"], se = (L & ae.DrawingIsAnchor) == ae.DrawingIsAnchor;
      (L & ae.DrawingIsChartShape) == ae.DrawingIsChartShape, (L & ae.DrawingIsShape) == ae.DrawingIsShape && se || Z || k === !0 && Q === !1 ? C.value = !0 : C.value = !1, g = !1;
    }
    function w(F) {
      "" + s.value + d.value, F == "none" ? d.value = null : (d.value === null || d.value < 1e-6) && (d.value = 2), t.api.applyParagraphSettings({ specialIndent: F, specialIndentBy: d.value });
    }
    function x(F) {
      "" + s.value + d.value, s.value == "none" && d.value > 1e-6 && (s.value = "firstLine"), t.api.applyParagraphSettings({ specialIndent: s.value, specialIndentBy: d.value });
    }
    function E(F, L) {
      g || t.api.applyParagraphSettings({ [F]: L });
    }
    function D() {
      "" + r.value, E("indentLeft", r.value);
    }
    function q() {
      "" + A.value, E("indentRight", A.value);
    }
    function J(F) {
      v.value = F, E("autoAdjustRightIndent", F);
    }
    return (F, L) => {
      const Z = N("n-form-item"), k = N("n-select"), Q = N("n-form"), se = N("n-checkbox"), we = N("n-space");
      return T(), de(we, {
        vertical: "",
        style: { width: "90%" }
      }, {
        default: y(() => [
          h(Q, {
            "label-placement": "left",
            "label-align": "left",
            size: "small",
            disabled: o.value,
            "label-width": 80
          }, {
            default: y(() => [
              h(Z, {
                label: u.value ? F.$t("panels.paragraphSettings.indentation.inside") : F.$t("panels.paragraphSettings.indentation.leftIndent")
              }, {
                default: y(() => [
                  h(ot, {
                    modelValue: r.value,
                    "onUpdate:modelValue": L[0] || (L[0] = (G) => r.value = G),
                    min: -316.8,
                    max: 316.8,
                    step: 0.5,
                    width: 170,
                    precision: 2,
                    disabled: !1,
                    onBlur: D,
                    onKeyup: Ue(D, ["enter"]),
                    unit: F.$t("panels.paragraphSettings.unitCharacter")
                  }, null, 8, ["modelValue", "unit"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(Z, {
                label: u.value ? F.$t("panels.paragraphSettings.indentation.outside") : F.$t("panels.paragraphSettings.indentation.rightIndent")
              }, {
                default: y(() => [
                  h(ot, {
                    modelValue: A.value,
                    "onUpdate:modelValue": L[1] || (L[1] = (G) => A.value = G),
                    min: -316.8,
                    max: 316.8,
                    step: 0.5,
                    width: 170,
                    precision: 2,
                    disabled: !1,
                    onBlur: q,
                    onKeyup: Ue(q, ["enter"]),
                    unit: F.$t("panels.paragraphSettings.unitCharacter")
                  }, null, 8, ["modelValue", "unit"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(Z, {
                label: F.$t("panels.paragraphSettings.indentation.specialIndent")
              }, {
                default: y(() => [
                  h(k, {
                    value: s.value,
                    "onUpdate:value": [
                      L[2] || (L[2] = (G) => s.value = G),
                      w
                    ],
                    options: m,
                    size: "small",
                    style: { width: "170px" },
                    placeholder: F.$t("panels.paragraphSettings.placeholder")
                  }, null, 8, ["value", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(Z, {
                label: F.$t("panels.paragraphSettings.indentation.specialIndentBy")
              }, {
                default: y(() => [
                  h(ot, {
                    modelValue: d.value,
                    "onUpdate:modelValue": L[3] || (L[3] = (G) => d.value = G),
                    min: 0,
                    max: 316.8,
                    step: 0.5,
                    width: 170,
                    precision: 1,
                    disabled: !1,
                    onBlur: x,
                    onKeyup: Ue(x, ["enter"]),
                    unit: F.$t("panels.paragraphSettings.unitCharacter")
                  }, null, 8, ["modelValue", "unit"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          h(se, {
            checked: u.value,
            "onUpdate:checked": [
              L[4] || (L[4] = (G) => u.value = G),
              L[5] || (L[5] = (G) => E("mirrorIndents", G))
            ],
            indeterminate: p.value,
            disabled: C.value
          }, {
            default: y(() => [
              Me($(F.$t("panels.paragraphSettings.indentation.mirrorIndents")), 1)
            ]),
            _: 1
          }, 8, ["checked", "indeterminate", "disabled"]),
          h(se, {
            checked: v.value,
            indeterminate: c.value,
            "onUpdate:checked": J
          }, {
            default: y(() => [
              Me($(F.$t("panels.paragraphSettings.indentation.autoAdjustRightIndent")), 1)
            ]),
            _: 1
          }, 8, ["checked", "indeterminate"])
        ]),
        _: 1
      });
    };
  }
}), Ss = /* @__PURE__ */ ne({
  __name: "ParaSpacingProperty",
  props: {
    needRefresh: { type: Boolean }
  },
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = be(), i = e, o = f(!1), r = f(0), A = f(0.5), s = f(316.8), d = f(""), u = f(0), p = f(0.5), C = f(316.8), v = f(""), c = f(""), m = f(1), g = f(1), b = f(!1), w = f(0.06), x = f(132), E = f(!1), D = f(!1), q = f(!1), J = f(!1), F = [
      { label: l("panels.paragraphSettings.spacing.lineSingle"), value: "single" },
      {
        label: l("panels.paragraphSettings.spacing.lineOnePointFive"),
        value: "onePointFive"
      },
      { label: l("panels.paragraphSettings.spacing.lineDouble"), value: "double" },
      { label: l("panels.paragraphSettings.spacing.lineAtLeast"), value: "atLeast" },
      { label: l("panels.paragraphSettings.spacing.lineExactly"), value: "exactly" },
      { label: l("panels.paragraphSettings.spacing.lineMultiple"), value: "multiple" }
    ], L = [
      { label: l("panels.paragraphSettings.unitLine"), value: "line" },
      { label: l("panels.paragraphSettings.unitPoint"), value: "pt" }
    ];
    let Z = !1;
    Qe(() => {
      k();
    }), ce(
      () => i.needRefresh,
      (Y, P) => {
        Y === !0 && k();
      }
    );
    function k() {
      var oe;
      Z = !0;
      const Y = (oe = t == null ? void 0 : t.api) == null ? void 0 : oe.getOriParagraphSettings();
      let P = Y.SpacingBeforeLines, R = Y.SpacingAfterLines;
      P > 0 ? (d.value = "line", A.value = 0.5, s.value = 316.8, r.value = P || 0) : (d.value = "pt", A.value = 6, s.value = 1584, r.value = Y.SpacingBefore), R > 0 ? (v.value = "line", p.value = 0.5, C.value = 316.8, u.value = R || 0) : (v.value = "pt", p.value = 6, C.value = 1584, u.value = Y.SpacingAfter), m.value = a.getters["command/getVal"](n.LineSpace);
      let te = a.getters["file/paraLineRule"];
      m.value === null ? c.value = null : c.value = se(te, m.value), Q(), (c.value == "atLeast" || c.value == "exactly" || c.value == "multiple") && (m.value = Math.round(m.value * 100) / 100), E.value = Y.ContextualSpacing, D.value = Y.ContextualSpacing === null, q.value = Y.SnapToGrid, J.value = Y.SnapToGrid === null, Z = !1, "" + w.value + g.value;
    }
    function Q() {
      m.value === null || c.value == "atLeast" || c.value == "exactly" ? (b.value = !0, g.value = 1, w.value = c.value == "exactly" ? 0.7 : 0, x.value = 1584) : (b.value = !1, g.value = 0.5, w.value = 0.06, x.value = 132);
    }
    function se(Y, P) {
      let R = "multiple";
      return Y === 0 ? R = "atLeast" : Y === 2 ? R = "exactly" : P === 1 ? R = "single" : P === 1.5 ? R = "onePointFive" : P === 2 && (R = "double"), R;
    }
    function we(Y) {
      Y == "atLeast" || Y == "exactly" ? (m.value = 12, t.api.applyParagraphSettings({ lineSpacingRule: Y, lineSpacing: m.value })) : Y == "single" ? (m.value = 1, "" + m.value, t.api.applyParagraphSettings({ lineSpacingRule: 1, lineSpacing: m.value })) : Y == "onePointFive" ? (m.value = 1.5, "" + m.value, t.api.applyParagraphSettings({ lineSpacingRule: 1, lineSpacing: m.value })) : Y == "double" ? (m.value = 2, "" + m.value, t.api.applyParagraphSettings({ lineSpacingRule: 1, lineSpacing: m.value })) : (m.value = 3, t.api.applyParagraphSettings({ lineSpacingRule: 1, lineSpacing: m.value }));
    }
    function G() {
      "" + m.value + c.value, c.value == null ? (c.value = "atLeast", t.api.applyParagraphSettings({ lineSpacingRule: "atLeast", lineSpacing: m.value })) : c.value == "atLeast" || c.value == "exactly" ? t.api.applyParagraphSettings({ lineSpacingRule: c.value, lineSpacing: m.value }) : (c.value = "multiple", t.api.applyParagraphSettings({ lineSpacingRule: 1, lineSpacing: m.value }));
    }
    function he() {
      "" + r.value, le("spacingBefore", r.value);
    }
    function j() {
      "" + u.value, le("spacingAfter", u.value);
    }
    function fe(Y) {
      Y === "line" ? (A.value = 0.5, s.value = 316.8, r.value > s.value && (r.value = s.value)) : (A.value = 6, s.value = 1584), "" + Y + A.value, le("spacingBefore", r.value);
    }
    function Se(Y) {
      Y === "line" ? (p.value = 0.5, C.value = 316.8, u.value > C.value && (u.value = C.value)) : (p.value = 6, C.value = 1584), "" + Y + p.value, le("spacingAfter", u.value);
    }
    function le(Y, P) {
      Z || (Y == "spacingBefore" ? P = String(P) + " " + d.value : Y == "spacingAfter" && (P = String(P) + " " + v.value), t.api.applyParagraphSettings({ [Y]: P }));
    }
    return (Y, P) => {
      const R = N("n-select"), te = N("n-form-item"), oe = N("n-form"), Ce = N("n-checkbox"), Re = N("n-space");
      return T(), de(Re, {
        vertical: "",
        class: "custom-panel"
      }, {
        default: y(() => [
          h(oe, {
            "label-placement": "left",
            "label-align": "left",
            disabled: o.value,
            "label-width": 80
          }, {
            default: y(() => [
              h(te, {
                label: Y.$t("panels.paragraphSettings.spacing.spacingBefore")
              }, {
                default: y(() => [
                  h(ot, {
                    modelValue: r.value,
                    "onUpdate:modelValue": P[0] || (P[0] = (ge) => r.value = ge),
                    min: 0,
                    max: s.value,
                    step: A.value,
                    disabled: !1,
                    onBlur: he,
                    precision: 1,
                    width: 100,
                    onKeyup: Ue(he, ["enter"]),
                    showUnit: !1
                  }, null, 8, ["modelValue", "max", "step"]),
                  h(R, {
                    value: d.value,
                    "onUpdate:value": [
                      P[1] || (P[1] = (ge) => d.value = ge),
                      fe
                    ],
                    options: L,
                    size: "small",
                    style: { width: "70px" },
                    placeholder: Y.$t("panels.fontSettings.placeholder")
                  }, null, 8, ["value", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(te, {
                label: Y.$t("panels.paragraphSettings.spacing.spacingAfter")
              }, {
                default: y(() => [
                  h(ot, {
                    modelValue: u.value,
                    "onUpdate:modelValue": P[2] || (P[2] = (ge) => u.value = ge),
                    min: 0,
                    max: C.value,
                    step: p.value,
                    disabled: !1,
                    onBlur: j,
                    precision: 1,
                    width: 100,
                    onKeyup: Ue(j, ["enter"]),
                    showUnit: !1
                  }, null, 8, ["modelValue", "max", "step"]),
                  h(R, {
                    value: v.value,
                    "onUpdate:value": [
                      P[3] || (P[3] = (ge) => v.value = ge),
                      Se
                    ],
                    options: L,
                    size: "small",
                    style: { width: "70px" },
                    placeholder: Y.$t("panels.fontSettings.placeholder")
                  }, null, 8, ["value", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(te, {
                label: Y.$t("panels.paragraphSettings.spacing.lineSpacingRule")
              }, {
                default: y(() => [
                  h(R, {
                    value: c.value,
                    "onUpdate:value": [
                      P[4] || (P[4] = (ge) => c.value = ge),
                      we
                    ],
                    options: F,
                    size: "small",
                    min: 0,
                    style: { width: "170px" },
                    placeholder: Y.$t("panels.paragraphSettings.placeholder")
                  }, null, 8, ["value", "placeholder"])
                ]),
                _: 1
              }, 8, ["label"]),
              h(te, {
                label: Y.$t("panels.paragraphSettings.spacing.lineSpacing")
              }, {
                default: y(() => [
                  h(ot, {
                    modelValue: m.value,
                    "onUpdate:modelValue": P[5] || (P[5] = (ge) => m.value = ge),
                    min: w.value,
                    max: x.value,
                    step: 0.01,
                    step2: g.value,
                    disabled: !1,
                    onBlur: G,
                    precision: 2,
                    width: 170,
                    onKeyup: Ue(G, ["enter"]),
                    showUnit: b.value,
                    unit: Y.$t("panels.paragraphSettings.unitPoint")
                  }, null, 8, ["modelValue", "min", "max", "step2", "showUnit", "unit"])
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          h(Ce, {
            checked: E.value,
            "onUpdate:checked": [
              P[6] || (P[6] = (ge) => E.value = ge),
              P[7] || (P[7] = (ge) => le("dontAddSpaceBetweenSameStyle", ge))
            ],
            indeterminate: D.value
          }, {
            default: y(() => [
              Me($(Y.$t("panels.paragraphSettings.spacing.dontAddSpaceBetweenSameStyle")), 1)
            ]),
            _: 1
          }, 8, ["checked", "indeterminate"]),
          h(Ce, {
            checked: q.value,
            "onUpdate:checked": [
              P[8] || (P[8] = (ge) => q.value = ge),
              P[9] || (P[9] = (ge) => le("alignToDocumentGrid", ge))
            ],
            indeterminate: J.value
          }, {
            default: y(() => [
              Me($(Y.$t("panels.paragraphSettings.spacing.alignToDocumentGrid")), 1)
            ]),
            _: 1
          }, 8, ["checked", "indeterminate"])
        ]),
        _: 1
      });
    };
  }
}), Ms = /* @__PURE__ */ ne({
  __name: "ParaSettingsPropertyTab",
  setup(e) {
    const t = be(), l = f(!1), a = B(() => t.getters["file/refreshRightPanel"]);
    return ce(a, () => {
      l.value = a.value;
    }), (i, o) => {
      const r = N("n-collapse-item"), A = N("n-scrollbar"), s = N("n-collapse");
      return T(), de(s, {
        "default-expanded-names": ["general", "indentation", "spacing"],
        style: { height: "100%" }
      }, {
        default: y(() => [
          h(A, null, {
            default: y(() => [
              h(r, {
                title: i.$t("panels.paragraphSettings.general.title"),
                name: "general",
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(Cs, { needRefresh: l.value }, null, 8, ["needRefresh"])
                ]),
                _: 1
              }, 8, ["title"]),
              h(r, {
                title: i.$t("panels.paragraphSettings.indentation.title"),
                name: "indentation",
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(xs, { needRefresh: l.value }, null, 8, ["needRefresh"])
                ]),
                _: 1
              }, 8, ["title"]),
              h(r, {
                title: i.$t("panels.paragraphSettings.spacing.title"),
                name: "spacing",
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(Ss, { needRefresh: l.value }, null, 8, ["needRefresh"])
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
}), ks = /* @__PURE__ */ ye(Ms, [["__scopeId", "data-v-87a2f7a1"]]), Ps = { style: { padding: "10px", height: "100%", position: "relative" } }, Ts = { class: "title" }, Hs = /* @__PURE__ */ ne({
  __name: "SetParaSettingsPanel",
  setup(e) {
    const t = be();
    function l() {
      t.commit("panel/closePanel");
    }
    return (a, i) => {
      const o = N("n-space");
      return T(), W("div", Ps, [
        h(o, { justify: "space-between" }, {
          default: y(() => [
            K("div", Ts, $(a.$t("panels.paragraphSettings.title")), 1),
            h(H(Ze), {
              name: "Dialog_close_16__clip_cell",
              size: 14,
              class: "close-icon",
              onClick: l
            })
          ]),
          _: 1
        }),
        h(ks)
      ]);
    };
  }
}), Rs = /* @__PURE__ */ ye(Hs, [["__scopeId", "data-v-1d2e1218"]]), Es = /* @__PURE__ */ ne({
  __name: "CellMarginsProperty",
  props: {
    needRefresh: { type: Boolean }
  },
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = be(), i = e, o = f(0), r = f(0), A = f(0), s = f(0);
    Qe(() => {
      d();
    }), ce(
      () => i.needRefresh,
      (c, m) => {
        c === !0 && d();
      }
    );
    function d() {
      o.value = a.getters["command/getVal"](n.CellMarginTop), r.value = a.getters["command/getVal"](n.CellMarginBottom), A.value = a.getters["command/getVal"](n.CellMarginLeft), s.value = a.getters["command/getVal"](n.CellMarginRight);
    }
    function u() {
      "" + o.value, t.run(n.CellMarginTop, { value: o.value });
    }
    function p() {
      "" + r.value, t.run(n.CellMarginBottom, { value: r.value });
    }
    function C() {
      "" + A.value, t.run(n.CellMarginLeft, { value: A.value });
    }
    function v() {
      "" + s.value, t.run(n.CellMarginRight, { value: s.value });
    }
    return (c, m) => {
      const g = N("n-form-item"), b = N("n-form");
      return T(), de(b, {
        "label-placement": "left",
        "label-align": "left",
        size: "small",
        style: { width: "90%" }
      }, {
        default: y(() => [
          h(g, {
            label: c.$t("panels.cellMarginsSettings.defaultCellMargins.top")
          }, {
            default: y(() => [
              h(ot, {
                modelValue: o.value,
                "onUpdate:modelValue": m[0] || (m[0] = (w) => o.value = w),
                min: 0,
                max: 55.87,
                step: 0.05,
                width: 170,
                precision: 2,
                disabled: !1,
                onBlur: u,
                onKeyup: Ue(u, ["enter"]),
                unit: c.$t("common.unit.CM")
              }, null, 8, ["modelValue", "unit"])
            ]),
            _: 1
          }, 8, ["label"]),
          h(g, {
            label: c.$t("panels.cellMarginsSettings.defaultCellMargins.bottom")
          }, {
            default: y(() => [
              h(ot, {
                modelValue: r.value,
                "onUpdate:modelValue": m[1] || (m[1] = (w) => r.value = w),
                min: 0,
                max: 55.87,
                step: 0.05,
                width: 170,
                precision: 2,
                disabled: !1,
                onBlur: p,
                onKeyup: Ue(p, ["enter"]),
                unit: c.$t("common.unit.CM")
              }, null, 8, ["modelValue", "unit"])
            ]),
            _: 1
          }, 8, ["label"]),
          h(g, {
            label: c.$t("panels.cellMarginsSettings.defaultCellMargins.left")
          }, {
            default: y(() => [
              h(ot, {
                modelValue: A.value,
                "onUpdate:modelValue": m[2] || (m[2] = (w) => A.value = w),
                min: 0,
                max: 55.87,
                step: 0.05,
                width: 170,
                precision: 2,
                disabled: !1,
                onBlur: C,
                onKeyup: Ue(C, ["enter"]),
                unit: c.$t("common.unit.CM")
              }, null, 8, ["modelValue", "unit"])
            ]),
            _: 1
          }, 8, ["label"]),
          h(g, {
            label: c.$t("panels.cellMarginsSettings.defaultCellMargins.right")
          }, {
            default: y(() => [
              h(ot, {
                modelValue: s.value,
                "onUpdate:modelValue": m[3] || (m[3] = (w) => s.value = w),
                min: 0,
                max: 55.87,
                step: 0.05,
                width: 170,
                precision: 2,
                disabled: !1,
                onBlur: v,
                onKeyup: Ue(v, ["enter"]),
                unit: c.$t("common.unit.CM")
              }, null, 8, ["modelValue", "unit"])
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      });
    };
  }
}), Ds = /* @__PURE__ */ ne({
  __name: "CellSpacingProperty",
  props: {
    needRefresh: { type: Boolean }
  },
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = e, i = be(), o = f(!1), r = f(0), A = f(!1);
    Qe(() => {
      s();
    }), ce(
      () => a.needRefresh,
      (p, C) => {
        p === !0 && s();
      }
    );
    function s() {
      r.value = i.getters["command/getVal"](n.CellSpacing), "" + r.value, r.value === null ? (r.value = 0, A.value = !0) : A.value = !1, o.value = r.value > 0;
    }
    function d() {
      "" + r.value, t.run(n.CellSpacing, { value: r.value });
    }
    function u(p) {
      "" + p + o.value, r.value = p ? 0.04 : 0, t.run(n.CellSpacing, { value: r.value });
    }
    return (p, C) => {
      const v = N("n-checkbox"), c = N("n-form-item"), m = N("n-form"), g = N("n-space");
      return T(), de(g, {
        vertical: "",
        style: { width: "90%" }
      }, {
        default: y(() => [
          h(v, {
            checked: o.value,
            "onUpdate:checked": [
              C[0] || (C[0] = (b) => o.value = b),
              u
            ]
          }, {
            default: y(() => [
              Me($(p.$t("panels.cellMarginsSettings.defaultCellSpacing.allowSpacingBetweenCells")), 1)
            ]),
            _: 1
          }, 8, ["checked"]),
          h(m, {
            "label-placement": "left",
            "label-align": "left",
            size: "small",
            style: { width: "90%" }
          }, {
            default: y(() => [
              h(c, null, {
                default: y(() => [
                  h(ot, {
                    modelValue: r.value,
                    "onUpdate:modelValue": C[1] || (C[1] = (b) => r.value = b),
                    min: 0,
                    max: 4.67,
                    step: 0.05,
                    width: 170,
                    precision: 2,
                    disabled: A.value,
                    onBlur: d,
                    onKeyup: Ue(d, ["enter"]),
                    unit: p.$t("common.unit.CM")
                  }, null, 8, ["modelValue", "disabled", "unit"])
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
}), Bs = /* @__PURE__ */ ne({
  __name: "CellOptionsProperty",
  props: {
    needRefresh: { type: Boolean }
  },
  setup(e) {
    const t = ue(xe), { t: l } = Oe(), a = be(), i = e, o = f(!1);
    let r = !1;
    Qe(() => {
      A();
    }), ce(
      () => i.needRefresh,
      (d, u) => {
        d === !0 && A();
      }
    );
    function A() {
      r = !0, o.value = a.getters["file/tableAutoLayout"], r = !1;
    }
    function s(d, u) {
      r || t.api.setTableAutoLayout(u);
    }
    return (d, u) => {
      const p = N("n-checkbox"), C = N("n-space");
      return T(), de(C, {
        vertical: "",
        class: "custom-panel"
      }, {
        default: y(() => [
          h(p, {
            checked: o.value,
            "onUpdate:checked": [
              u[0] || (u[0] = (v) => o.value = v),
              u[1] || (u[1] = (v) => s("autoResizeToFitContents", v))
            ]
          }, {
            default: y(() => [
              Me($(d.$t("panels.cellMarginsSettings.Options.autoResizeToFitContents")), 1)
            ]),
            _: 1
          }, 8, ["checked"])
        ]),
        _: 1
      });
    };
  }
}), Is = /* @__PURE__ */ ne({
  __name: "TableCellSettingsPanelTab",
  setup(e) {
    const t = be(), l = f(!1), a = B(() => t.getters["file/refreshRightPanel"]);
    return ce(a, () => {
      let i = t.getters["file/isInTable"];
      "" + i + a.value, i === !1 ? t.commit("panel/closePanel", Ne.CellMarginsSettings) : l.value = a.value;
    }), (i, o) => {
      const r = N("n-collapse-item"), A = N("n-scrollbar"), s = N("n-collapse");
      return T(), de(s, {
        "default-expanded-names": ["defaultCellMargins", "defaultCellSpacing", "Options"],
        style: { height: "100%" }
      }, {
        default: y(() => [
          h(A, null, {
            default: y(() => [
              h(r, {
                title: i.$t("panels.cellMarginsSettings.defaultCellMargins.title"),
                name: "defaultCellMargins",
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(Es, { needRefresh: l.value }, null, 8, ["needRefresh"])
                ]),
                _: 1
              }, 8, ["title"]),
              h(r, {
                title: i.$t("panels.cellMarginsSettings.defaultCellSpacing.title"),
                name: "defaultCellSpacing",
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(Ds, { needRefresh: l.value }, null, 8, ["needRefresh"])
                ]),
                _: 1
              }, 8, ["title"]),
              h(r, {
                title: i.$t("panels.cellMarginsSettings.Options.title"),
                name: "Options",
                class: "collapse-item"
              }, {
                default: y(() => [
                  h(Bs, { needRefresh: l.value }, null, 8, ["needRefresh"])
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
}), zs = /* @__PURE__ */ ye(Is, [["__scopeId", "data-v-5b3683e6"]]), Vs = { style: { padding: "10px", height: "100%", position: "relative" } }, Os = { class: "title" }, Fs = /* @__PURE__ */ ne({
  __name: "SetTableCellSettingsPanel",
  setup(e) {
    const t = be();
    function l() {
      t.commit("panel/closePanel");
    }
    return (a, i) => {
      const o = N("n-space");
      return T(), W("div", Vs, [
        h(o, { justify: "space-between" }, {
          default: y(() => [
            K("div", Os, $(a.$t("panels.cellMarginsSettings.title")), 1),
            h(H(Ze), {
              x: -16,
              y: -56,
              size: 14,
              class: "close-icon",
              source: H(At).image,
              imageWidth: H(At).width,
              onClick: l
            }, null, 8, ["source", "imageWidth"])
          ]),
          _: 1
        }),
        h(zs)
      ]);
    };
  }
}), Zs = /* @__PURE__ */ ye(Fs, [["__scopeId", "data-v-3844a0a3"]]), Ls = { class: "comment-input-area" }, Ns = { class: "composer-card" }, js = { class: "composer-header" }, Us = ["src"], Xs = { class: "composer-name" }, Ws = ["aria-label", "title"], Ks = {
  key: 0,
  class: "composer-box composer-blocked"
}, Gs = { class: "composer-blocked-text" }, qs = {
  key: 1,
  class: "composer-box"
}, Qs = ["value", "placeholder", "disabled"], Ys = {
  key: 0,
  class: "composer-actions"
}, Js = ["disabled"], _s = ["disabled"], $s = /* @__PURE__ */ ne({
  __name: "CommentComposer",
  props: {
    modelValue: {},
    disabled: { type: Boolean },
    blocked: { type: Boolean },
    user: {}
  },
  emits: ["update:modelValue", "send", "cancel", "continue"],
  setup(e, { expose: t, emit: l }) {
    const a = e, i = l, o = f(null);
    Qe(() => {
      var p;
      (p = o.value) == null || p.focus();
    });
    function r() {
      const p = o.value;
      p && (p.scrollHeight < 120 ? p.style.overflowY = "hidden" : p.scrollHeight > 120 && (p.style.overflowY = "auto"), p.style.height = "auto", p.style.height = `${p.scrollHeight}px`);
    }
    function A(p) {
      i("update:modelValue", p.target.value), ze(() => r());
    }
    function s() {
      ze(() => {
        var p;
        return (p = o.value) == null ? void 0 : p.focus();
      });
    }
    t({ focus: s });
    function d(p) {
      p.key !== "Enter" || p.shiftKey || p.isComposing || (p.preventDefault(), i("send"));
    }
    function u(p) {
      const C = p.trim().charAt(0);
      return C ? C.toUpperCase() : "?";
    }
    return ce(() => a.modelValue, () => ze(r)), (p, C) => {
      var v, c, m, g;
      return T(), W("footer", Ls, [
        K("div", Ns, [
          K("div", js, [
            (v = e.user) != null && v.avatar ? (T(), W("img", {
              key: 0,
              class: "composer-avatar",
              src: e.user.avatar,
              alt: ""
            }, null, 8, Us)) : (T(), W("span", {
              key: 1,
              class: "composer-avatar",
              style: Ee({ background: ((c = e.user) == null ? void 0 : c.color) || "#5b8ff9" })
            }, $(u(((m = e.user) == null ? void 0 : m.name) ?? "")), 5)),
            K("strong", Xs, $((g = e.user) == null ? void 0 : g.name), 1),
            K("button", {
              type: "button",
              class: "composer-close",
              "aria-label": p.$t("panels.comment.cancel"),
              title: p.$t("panels.comment.cancel"),
              onClick: C[0] || (C[0] = We((b) => p.$emit("cancel"), ["stop"]))
            }, [
              h(H(Bo), {
                name: "Dialog_close_16__clip_cell",
                size: 16
              })
            ], 8, Ws)
          ]),
          e.blocked ? (T(), W("div", Ks, [
            K("span", Gs, $(p.$t("panels.comment.processingOther")), 1),
            K("button", {
              type: "button",
              class: "composer-blocked-link",
              onClick: C[1] || (C[1] = We((b) => p.$emit("continue"), ["stop"]))
            }, $(p.$t("panels.comment.continueProcessing")), 1)
          ])) : (T(), W("div", qs, [
            K("textarea", {
              autofocus: "",
              ref_key: "textareaRef",
              ref: o,
              class: tt(["composer-textarea", { disabled: e.disabled }]),
              value: e.modelValue,
              placeholder: p.$t("panels.comment.placeholder"),
              disabled: e.disabled,
              rows: "1",
              onInput: A,
              onKeydown: d
            }, null, 42, Qs),
            e.modelValue.trim() ? (T(), W("div", Ys, [
              K("button", {
                type: "button",
                class: "composer-btn composer-cancel",
                disabled: e.disabled,
                onClick: C[2] || (C[2] = We((b) => p.$emit("cancel"), ["stop"]))
              }, $(p.$t("panels.comment.cancel")), 9, Js),
              K("button", {
                type: "button",
                class: tt(["composer-btn composer-send", { active: e.modelValue.trim() }]),
                disabled: e.disabled || !e.modelValue.trim(),
                onClick: C[3] || (C[3] = We((b) => p.$emit("send"), ["stop"]))
              }, $(p.$t("panels.comment.send")), 11, _s)
            ])) : ke("", !0)
          ]))
        ])
      ]);
    };
  }
}), ed = /* @__PURE__ */ ye($s, [["__scopeId", "data-v-7f3756f4"]]), rn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAhwAAAHgCAYAAADuRrSDAAAACXBIWXMAACE4AAAhOAFFljFgAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwABxW9JREFUeAHsvQeAHVd1N37uzLz+thdpi6rVJduyLdvY2CBKAENwChEkgRBIMSnwJZD8afmSCJJ8yZcCCYQkkBAC+UgINYQADhBiwOBujNyxLFm9eldbX5uZ87935pZz562MjS1pd3V/9tO+N3Pn9jnnd8+5BcDBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBwcHBYbHABwcHBwcHh4UFJj+wffv2oA6wvKOUf16lUr2kp6fHGxwcPDU2NhaRsA7zAK4hHBwcHBwWEpTewr6+pZfHUeP3mMcuDVvNJTGiVygUJxjiffli8U8PHz78BfIMgoODg4ODg4PDU8HQ0NBzenp6TwaBj4wlZIL/Zeh7PuaDACvVSnNwaOgN4ODg4ODg4ODww2Dp0qUD3d09j5TLJSyXy03P84T7JPn4QS7i11q+x/i9yuySJaNXgsO8gAcODg4ODg4LA4k7hfnsJ5vNxhr+LeauFD+HCDlIJyViFEKtVvMQWFSrzZZ8Fv8cOMwLBODg4ODg4LAwIFwnQave/NE4jAA9jzMQxkfOKEbPnrgZIcbC1MG8dDzdaLU4MYE8/zTB4ZzCWTgcHBwcHBYMhoaGtoat1nMAY2AYAfec8A+nF9z2IT5iFC2sHXnGiQi/EMUxJxvDbnA9D+AawcHBwcFhwSDC6Kdma/XOwPOQtZrCrOHFZL1lul6W/4vIYk5KCvn8HoDDNXA453CEw8HBwcFhQWBwcHBJ2Ax/gnkJoYg5o9BUQ655ReFmEctWuGXDy+fzoY/Rf4JbEjsv4FwqDg4ODg7zHQmx8H3/+tmZmXWe72PMLRicWHgxCKuHYhQM0PMBczkI+RMdHR331sPw6+AwL+AIh4ODg4PDfAeuXLmy2Gg0fiqKIojCMOaEAwTZiHUI8UFh3ACfMVbIFyDwc/88NjY2CQ7zAo5wODg4ODjMe9TD+pWNRvMa8T0Ouf2Cu0xizjJQb3Kecg4v4lebTVYuFI4HGPyHfNztqj0P4AiHg4ODg8N8B4tb+EuNRr3s+5xnxOJ/TiwSV4pkHEx++JVI7MtRKH7+wPEDj8rn3RyOeQBHOBwcHBwc5jWGh4cvmZme/lGxzJUTDIwZS7YWTdwpCetAsScHRkEOGvxeLpevMY/9KzjMKzjC4eDg4OAwrxGG8atqtVq3MF5EccyS6RqQEg5NPMQ5KrkAxe9qR+e3+/r6vg0ODg4ODg4ODj8AybyL/v7+oc7Ozt3iYDb+aTEvWZiSHtbGP3zUjD7nHIUgiIrFYlwslXDJkiW/AA7zDs7C4eDg4OAwH5HMu/Dz/ktbYeuCIAhiFNuXx7G190aynTn/04pjaDabrJDP747j+EsyiJssOo/gCIeDg4ODw7yEWAobhfizYSsEz/NxToXFLR/8nviWEJRCofSvJ06cOAop2XCTRecRHOFwcHBwcJiXqNfrz5udnn625/vJAlhfHBQLttmCMQ9zuRxy+MVi+Qhi9DF5y5GNeQZHOBwcHBwc5ifi+JWteqPgMRZyV4pQWAnhEIpLko7Y8zzwfI8HYVAtV/+FWzd2g8O8hCMcDg4ODg7zCQmXGB0dXTNbb7zM8/nPVtMLoojJY+iTU2GZZBxi59FGvc7KlcpkDOG/0Dgc5hcc4XBwcHBwmE9IXCGcSOxohs0B5vnIOKkIEgsHS/7zeAgfGDJxUJv4DxGKhcKXTp48+T0ah8P8gjst1sHBwcFhXmHlypXdU1NTr241W5DPBciZBUSYrk4Rlg1BODjxQPB9seMo5yRBnbtW/gnSbTnO+mRRMbmV/xGf+mOPPVaXl5WVxZEfCUc4HBwcHBzmFer12esnJiY2C40dhVGymWjiSjEbmSdfxGTReqPhdVSr3y6Xy9+Qj59JBU9JBBseHn52q1HfMTk5udXz/a6w1Tq5dHDw5gjx7+RKGfWMIx0ODg4ODk8Kbk7AWcKaNWsKg0uW/JcgFb7nhdxyEfmMRXx0jAX+KfNPhfOQShBEpWIBS+Wy2OjrZ+HMQx8T19XV1dM/OPjBjo7OWrGQx8D3RF7FSbUoLDIdHR17BgdHrgIHC87C4eDgcL5BjziFKXx2drarUChUEbHf9/1KxMEYm+V/pvjnwLFjx2bA4ayBt8flM7Ozz/b9AGLuRhGHtHmMJatQxFwNbtqIk3PaUFg/WlDtrNzB2+kL8vEzZU3Q8Y4uXXrFTKP54cmJU1tYsg8ZJnuti7z5ni/2XofpqalV/PenOTG5lltq9oBDAkc4HBwczickikOMUPn/PzczPfOT0zPTqxqNRp6TjTJXEkGi2ABagniUS+X7BgZGf+nEiYOPZOMAhzOCZjN8davRqOTyuZi3i7jEYq7MRbskqxw8sRbWF/tvcCLiQT6f/9ujR49OwZlpF+1Cueyyy3IHDhx401St8a5mbbpa5FaXMAqRIXqCbPB/klNqxQM8T2G9Xh/u6xt4EyccbwaHBI5wODg4nE9IyAa3aHzq2NHDLxCnjwqlFbWawAfLyShVqCw/F0Ahn8fJicnn9Pf1v5U/98vyee1aGRgYqHLF0h2G4bizgjwz4K6RSm22cSGKTcyD5Iw2s405poe0JetUgiAOoyiolqv38Tb4d3jmocgLynxduG/fvvdOTk6+QBCLAOMIopgFyYIZMbOEkyIRkFtjwPdjPwgYdwPB9PTUC3t7ezvHxsYmwcERDgcHh/MGiRLp7Oy8Ynxs7HmFYj45/qs2O5MsfQhyuUSZxfy/sNaAeq3BAk48kHmPkTgSBTQ0tGxbFDbePzkxsTKXz+9esWLFLc1m8xZOPu6rVCoHyEqFtvTB4bTo7u726vWjOeal7hO92QZAsvw15CpdbPzlA/piSWyuWPro/v37x3WQZwa6nbZv3x7cf//9vzo5NfXuOIq6ufkrjlot5PkQWfQ8FZSlD+Ug6VKJG0jc5f6Wbs/zqvyyIxzgCIeDg8PixGmVe6vVupuTgjunpqcvr5Qq+7q6O3bFMbufj06Pcy3X4A75vOcFK7kJ/1KG7O5abep9mSjE/MCdx06eeFa1WkHueVk6Nj5+TdhqhoUgNxYXi7u49eM+Hu6eYrF4c7lcPv7www9PyfwIr0AMDnMiCIKGn/PH/CZ3mXDzU0I6pKUh+Za6u6BRb7Kunp49HsQfhWcO1jJWbpnYtGvXrr9oNOovaTWb4pKwqggXitiKjDciA5+h3vU0+QjugSkBSY6xRZzm/a0GDg4ODg6LEnpY3NfXt3FoaOiy7D1OCNYsXTryyuHh4WViFDtXJHJvBZaNU2BkZNkf5XP5ZGVCqVTCSrWKndVKVCkWOFvxxUQQ5KQGBwcHD/FR+67R0dHfk/E5/ADw9np1R6UaVcqVmLtLWmKVCid/ke/7UbFQCHO5XMSJCS5dOvz/wTMHvQJF9IclQ0Nv7uzqmuBpozjynqfJjRrJHh+R4hJi1Uye858S50UV3t5V8eF5rQS5qKNSafC8Y3//4N+Cg4ODg8OiBCUbryuXyuMV/uGK/xVzhXmqcarvYq4BJxFv5/He0tvTe6RULDYF+fB9D8Xcj0qpFAnC0dnRidVyCavVDly5cvXbnyBeB4NgcGDwIzlOKgSpK5dLUb5QiHm9CsKB3M2FvM6/sbqnp0uGf7r1qMkGJzsr+vv7Px/4Poq0CsVii5MdQTbUfA5k8sNdO5gTS3U50Shz4lHx/KiUL0ScoEQ53hd4vxtb2rt0Ezho+ODg4OCwyMAtGK+s1WofzeeCcthsFeMYi81m89/gmYE3MzPTnJycvLmrq+tfuar6ZLVa/XpXd/e+Yr446/leMcK4yl0tXqPVgDAKIQwj6OjompyYGP80yE2jxF9OWkr8+i/zeF7V2dnp85F7nZOZ5qlTp0I4P5F4K4ZmZ270+vsjj7EtvO4qTM8VzT3e1dn5kXKl/IbHjh07BU9vXgyjz3Py+OONRuNz01NT23i6GCNGYRiKFSh+9iE9m1Qi8jyx3WkMGPtiVXW52nGyo9r5C0dOHrkZHDQcw3ZwcFhU4CPUodrs7O1xHI0WS+WwVqtDsVj4Ba7E/xmeOcyp6MSmVVxpjfKx3BVRq7m1FbWexZXWpmKxvBfR+/WjRw/cocLu4IG+MzLy/lOnJn7VD3yIo6jOnf6nOjo7xXkg3wjr9XsKlcqugwcPHs6ktdgnn+p5LmJ1CHdkvDDGuOLn/HFOyL7F6+NeIKQNfjjo+Rq8v3R4QfD7E6dO/Uar0eCcJhdxssHCVovBHDqSJsqJSXJarViiG8WRV/B9MfH1yyyXe/Phw4cfnuMRBwcHB4dFgEQ59PT0/aEYoXJTuDCHY2dn71/AOcLw8HCZK81VYmkkkDwKXHbZZeVlIyO7Ctx039fbF3d398TVjo5Y/Pa5Sb9SLrf4s3v5s5/mo+93c2vIdkFosvEsUsyp7Mk9gB++DujS5q39Pd13CfdJPp+POaERfSbmDEK7UE7zibjBJcrlci3u+okD5onVT8dGh0ffuHnz5vyTKIODg4ODw0LGcM/w8s7O7n2FQj7xs3PLwj6u9Pvl7XMt/NsU0LLhZS8aGBw80N3VhcV8OglVTDYsl0pRuVyOS1wRFotF7OjoFNtlNzgB+SwpD43X4QdD1/+OHTt8Xpdv6unumRD1XcjnwwInGwF3jcATE42EbIgJrIVCMRSEVpAVHte/j4yMrMuk5ZCBm8Ph4OCwaBCUgp/hPvRXCyUtNn0sFYt/duLkif+C+WfWTpTf5NTko+X+/k/kGdvV1d19RCg/bs4vcDdMOQwjPsyOk60oeJmg2Wz4zVZrY6lYnpqenvomiSeBICIVjunpabE9pzPh29DtLyxOex977B94Pb0larYKnsciiGPGfVoer/wnJArcdYJB4IszU8TcDq9SqR7v6Oj+zdHRkd95+OGHT0BmXoiDg4ODwyKE2Hq6r7/vc/l8Tpi3xY6i+7jJfKm8PR9HnG15Eqtfli5duom7T24YHBj4p66u7u/yskwKIsI8YbbvCvlI+uezz3Gy8TPcJbObW0Ye6evr+8zo6PK39vT0XDPa1zdyumW/5xGSHdF37tzp8Xr6RV4vR0qFdPULJ6atSuBHVY9hGVhyOFwgV6GA/YnF0tx8vsBdKDkUy3L7uvs+PzAwupak46waPwCughwcHBYF+vv719drs99oNltLhHmjt6/vj48dO/ZOWLgjTsZJU3e1Wt3QbDa3AfNHAp/dwZXmf9x1110tFWj16tVdM9Mzd87MTK/x+NA75NaQdKcsnOXPjuV8/y7+/O35YvFmfu3BDRs2jN90001iFYy10dUiRdL2Yu7LbK32d6fGx14HrZYwT4h5oeK+J/aWBYwhlluni79iww3lWxFzOsScGhFWrEDhRqRTlUrn742ODv0daQdn1XBwcHA4X9Db2/sS7oNv5Xxu9vb9lhjhw+IFHSwGSwaXfLyjo4rFUgnFvI+OSiXukhuRFXM5MScE+/p6Z7j1Yzevpy/xv1fOEc+ixfDS4f9bEEfZl4px2Q9aFc+Lko26IN2wq+IBlvmnJDby4r/Fpvdy4nHkMU8sVxF7csR9A4M3Dg6OXEyidoP2pwA3h8PBwWFRoFQqNbhSeXErbA329g38Jx/dv+882M8i2beCl/XmYrHEdSLXqHGcD5v1cthoJkstPE44ILF8hHlOxHrjGNd6QfCsnu7uT01NTc2SeBal8hRLayenJj8Qh1GRcSMFROhz+4aX7kMuAzH6VexX7iH4vjKD+B0dHYf55y3Lly17++7dDx82TzmrxlOBY2cODg6LAYnwHxoa2sjN39eEYfjvR48eVZP4FrtS0PtWiD0lgjhYFpSDZ3txfPl0rbapGYUXhq2wIwrDZGqCOIm1u6dngrHithMnDu6mEQ0ODv8Idyi8IpfL72+1Gv/D6/FAZ2fnydMcRrcgMDw6+qaTx0+8L4rCWBz4xiJutIjj9AwUqQGT7+KgYMZrLQgg5j94nXGulseuzq5/9fPBOw4fPrxfRnk+uKLOCBzhcHBwWAyYi1icTyPQOcs6MDBQzefzWxBxc7PZ3BTF0RWccCzNB8EHj588+Rf0GT6Cv5r/+lKj2ejKCaUb44znexPcNXUvhuG3G2H43WKx+N2FthHZ0qGl73785OO/y8mTmPgpLjGxKkXMpPXkJ7nq+9zu4UOL0444jlhHueNQpVL937989NDHdpoD95xVw8HBwcHB4QdBbETWk55BwiDjRqmWqq8Sh5XlgmTTsbijmhyglqzIEPtNlMvlcHBwcC+3ovzb6PLRt/G4NpCo5+3gdXR09NWcdIkD35IPt3KIOaHJWSgFTiTK/FPxvbBYKCSHwpWKxVCc5cKfGyHRuMG5g4ODw3mOueYeOOXw5GDVk9gNdWjJ0MerlWojJRlcKXsM87kcV8JiCWkpOZiu2tGBfX392NPT+zgnHb/wRHHOB3CCtZxbKg6LHVw7OjqbQZBTp76KQ9aiSqHQKvFyiQPbeNhHlixZ8iqQS2klXH96huAmjTo4OCxkJCZurvgu7e0deH4+H+ydnZ1tglMSTxVerVarc/fDFxHwRm7NuLezs2vK83zGPFaIMRaTUcUSUa6JORPBGOq12RLz/DXr1q796LFjx8TyUF3nK1eu3NDV1bWWu2CaGzZsaB45ciSGc4R6vT7R29t/Kmw2X9psNXLcXSKWDCdElftGvBDRy+XzYUdn94eKxcKrjx49Ks67UWe1OBfKMwj3Ujo4OCxoDPb0PLvWij4fxVFfd3fXXx8+fPg3Id1KweGpIatc/U7OOjj5WMOJ3FW12caFnG9siqJoMycnnSJktdrxZ8dPHn8rjWRkZOS19Vr9r1phKx+1WgfLndVHysXy3bWp2rchgN08vkNzTEI9U4pdxytOEG42m3/cqDdWN1vN5Ca33LRyuWAXJxz/98SJE5/KPuPwzMIRDgcHhwWNkaGRfx47Nf4ajEPgpvP9fhBccfz48WPg8IxDrIIp5XLra63WVh/8WW4j/zy3bsyAVNKjo6OlGPG2w4cOXVgtl5D5AQvDEIR1hKPJCcqpQiF/b61Ru6uQKzzA3Ry379u370EZ/RknHYODg0s4FX0RC9imVhTNBp53G7d2fIeTjelsWAcHBwcHB41ugc7u+7p7erBUKuGSJUu/QE5UdTg7sAaunHS8rVouYy4IMF8ooNhwq1wuhZVKORTXxAYYgS+2ae8Q80DGh4ZGfgfOvHv/B+0zsmj3IZlPcHM4HBwcFix6enoujzF6o+95+VYrBM9jHzx06NDN4HAukCjsycnJ23t6Bx4qVkozhXzebzVbVe7KKIRh7Hm+B0EuJ3btFBtsQaM+W8IYr+Dujv/gzx0n8fygo+kdFiDO90N9HBwcFjCatdpzuQm/ErMI8vlCnTG2CxzOFdREy9axY4f/hf/9l66urp5SubSxr9z37BZ3wzQajTXM89aHzUZXi7taIv5hJTbbZGw2G5dYXVKtVl8bRc3DzWZ048mTJ7P7fzgsMDi26ODgsFDBujq6Plurzfw48JFzuVx9IBf4L+D++KPgMB/h9fb2Vrnra1MYhpdz5XMJIoxyLfThY8eO/RsNKLYj5+Tks41mY43v+VDMFw7nCsFHuZXkfaR93XwLBwcHB4czD668lvHPAXWUOB8Ni1G1Bw4LBWz79u3Kym65UYZGRt4iNiGrlJND51odHR3o+wF2d3cfHhwc/FUS1rW3g4ODg8OZRaVSeWExyIVc42DAldHSpcNvBYeFiuzE017enp8Qm3Uxj2Eun4uq1Y5WqVjCIr+2ZHDJ3/Fg+bmedZi/cOzQwcFhQYK7ULaBz/xiMQ8eYzNcnN0GDgsV1DXiHTx4cGxkZOjnOjs7rxvsH/x44AUz3HUW8IaOxfbk42OPv2F4eFScBePcKg4ODg4OZw5iv4fh4eFbu7q6sFwsYkelejDZY8FhsSC77fqzert7/9sPfMzlcjG3csTC4sH7wUvBYcHAWTgcHBwWHPgIuN5oNL7WbDaBeV5cqnS8x232taigVrwkGBsbu3VoZOi6vt6+nfxn1Gg1xYZiQasVd4GDg4ODg8MZglJEudGh0RtGRkZ2gBk8OX/+4oRu177u7td1dHR8b+nS4d+GHTvcXlIODg4ODj8QT4cceE/ymsPige4v3J1WJtdduy8QuNGAg4PDM4IdfLR5xx13dExMTHTyn52MsY5SqTTqM3+Iq4QKv5bj1wpRhI/NzEx9cnx8fALcpD+Hp4Zsf/lBvx3mERzhcHBw+GHgrVy5shNarZXTjcZyRNxYLpcviaLogka9Mdhq1jvCCPOezwqA6COmsoZ5HmCM0NXd9fHDhw+/jl8K4alBjGYRMqsa+OecHX/ucM6gyQXvi8XHHnusAWbuhyMd8xCOcDg4ODwpiJNC8/n8Gv71qtrs7NXgeZuLudzKeq3WUa/XfeQyngUB+J7Q/x54XLrEGCcnhQqSIaRNLpfjHKUJHdXuQ7l8cPGhQ4cefwpZUIrEGxlZdkPge6v9wP+jPXv2OEvJeYrLLrsst3///jfU680bOiqVTx8+eviP+OUIHOYl3FkqDg4OFJbiFoexep53ZaFQuKbZaFz3+OOPr+WkoYOTCxaHEdR5aI8xCDjR4KwCwiiEVsjSYSZjgmVEPmOh5/kxS20TXi7IsyDnf/gpkg1Q+VqyZPjXZ2dm3he2WlCtVnv5pTeAUzLnJY4cOfIyTmj/Kp/3vTCO1qxYseI/9+3bdzc4zEs4wuHg4EBJBoo9LriL5Fm1Wu16/vv5/O+miVOnAs/3QeyDEIZNjKKYCauFOOeC5bgY8YNGwNiBjmJhT75UOsndKCcardaDYT080MLWDCctTRE3R+D7fm1oaGgXd6lk0/6BEDtQ8vy8MZ8PuKWkAfX67AuWL1/eyUe54+Bw/iGE2ZB3SO7Oy8/WaqVcLngJv+oIxzyFIxwODucvlLJPFP7AwMAabpX4yanJqVc0W82L4igqcoLAuUQAhUKeGzRi1mw0Gb/GyqVSK1co3J9j7M58qbCXMf9u7lbZ1TMwcHLHjh3hzp07n3BOxcmTJ8Wfpzz3otlsLmvU6/1euQwhd9V0Viq3cLIxAQ7nJTiZ3eUz2N9stdbx/gelYvEicHN65i0c4XBwOL9gWTOED5y7Nq5pNVuvbTZbL6/NzvQJgoHcfIHCScL/DRt15vuBl/P9sa7evnu5WeOr3MTxbe5muZc/O0biS4jE/fff/2Tz8pSVgu+zK7mvprvF3SnCutIIwxvBKZfzFqVSqVEDnGq1wqQXcvdK95o1a3K7d+9ugMO8gyMcDg7nD6xZ/bOzsy/du3ffL7Za9ec3ao0i40NFTiK4Lg/9VhQlUz+5QB/j1ovvVCqlr3Nh/tWOjo5HzqEwZzMztashir1mqw7FcnkmbDTuA4fzFhHvp8IIJ76zdAmEz10sbjHEPIUjHA4OixuWRYOP/gpjYxM/Nj5+6rfqtdnLPI/bDDwP/cCPW3HkzTbquZwXNHu6u7/LXSefDYLgy6Ojow/dddddLRHBsWPnbvfwkZGR3pnp6Yu5koGw1YSgWrnXD/Lfh7OP7LwTb/PmzYks5dadFrnnVs6cYXAXW67Viooe06fbO2vXPIYjHA4Oixda4W3fvj148L4HX3ri2Ik31xv157bCFuPWi5BbLVotLrRzuYB1VDr25/O5r/q+/2+e59188ODBmnj2XJIMCm56uYSToA3ITS9+Pi/29Pj68RMnpuHsQo+ehTvq4MEjL0Fs/dTu739/Gff3wNKlgwfQCz7b39PzZU4+miS8Ix5nAJxwlLlFrrtUKiL3AzKO5mOPPeZWLDk4ODicJejh3s6dO73+/v7tPT09XyrkCy1OJtD3vTifC1o+t2xwCwb29fbtHRoaesfw8PAyaN+bZ96Ypwf6+t5WLBaxUqnEXV1ddW55eYm8dTbzmKTV29s72tff/wXuggoDXqdiCbDnMSwU8lguluLBgcEvL126dCV9xuGZB++3L+ZuPrHqqVUulXF46dJPgNvq3MHBweGsQCu3wcHBC/r7Bz9WLhVbQilyRR2Vy6UGt16gxzysVioHlw4O/u7KlSuXzvX8fII4O4Mr8P/u6OzArs5O7O7u3jMwMLAUzi6SulmxYsVQT2//PfwHchIXcxIk9hkJOYELxfdyqRRxPxX29fU/zPO9HBzOGMTBfZ2dnfHAQD92dnSKJd3/CxzmLZxLxcFhcUCb7sU8jenJyTfN1mpvq9fr/WKORr5QbHKXBPd3t/LVcvUYV4wfDvLBh44cObIvE8e8NP3XarXVURReXClXYl4mL+d5h7h14Wwvh032M4ui1h9OT05czOswisOQRWHMxKxFsYSYu6eS7dsLxWJrampyne/3/BW/9Ur+aYHDMw7uC/xqMVf42vTMzI9wS8fXucXuY+Dg4ODgcMagrRJ8hHfF0ED/N8v5AhaFeb9UauaDIM7lAm7RqE4sGVjy/iVLlqya69n5DG7d2FSplE9VymUslYXpfPj34BxgxfDwpdw9dSrI57BcLocl34+KAMmnwD+ceESB50UlbuXghCjiVqXGsmXLngMOZwJJ3xWbwfE+/WPc2tFHrzs4ODg4PHPQczWEy2F0ePhdHYXCVIfvYQdXeKVyqZXnRKOjXGwsWTL4z1wwXzTH8wsF/oplK/6su7trliuXf+3pWd0F5wBcqb2Bu1Ewl8/HnFDEZU44OjjJqDCISpJ45BmL+Mg74m6sqFQsCjP/2+CHB/sB98535Tpv5xw5tMO5VBwcFib0boqcbFwyPT3zgUajfpXH7fpeLteMoogbNnJeR1fPt3KF/O8fOnToGzK8tUwWFgZEniPms9/N5fIf4qbz/XIvkLPuAmKMDYVhS7hNWMxYLDeAEIsymWeyEofJYXVMrKyB5mx9FTx16F1gOcEazPv5q2MWL/V9f5Y38QODg4PfU0uV4fzeWRN/wG+HeQRHOBwcFhbUCC5RMMv5iHt8YvJPZ2dnOwulYhTHMTbCppincaqj2vluP+f/7WOPPVYnzy5EgZzMnZDleOTEiRPi2jkpSxiK82+5hhcn4HJCEaE4I5d/xZR2CNKBcgcqJv5LD7drPrVU0rIJqxVj/m9NT0++toa1lWEoFsT46HneFCcyNy9fvvyP9+/ffzO0E8nFjrmWGrvlxw4ODg7PILQJnY96K0sH+/+2kMvFhXxerEBpcDN+zM0auGSg/6bRJUsunOPZxYBzWg7uUnmtmJvhpUuKxUm4USDcKPxT4t87+KfieVFetEuxEFXLZVy2bNnr4CliYGCgOrx05PM53p5ij4lqpRIXeboibf4defxYLhWnVi5b+TNwnqK/u/u5/f397+HWntXyknOnODg4ODwD0GRjw4YNK3t7e78tRrvlcpkroGpd7KlRzBeaw0uHd27evDmffWYBQ+2pwOa4dtaxevXqdV2dXScF4SiVy6Hn+2KTqciTpEPM4ShxwsEJYKvIiUJfT8/B1T/E0tjly1e+t1AoYqVcigr5XCvP0ynweItiQir/Xi2KPVU87OrqOcEJzRY4z8CtP/2clH2/Wq0KS9D93d3dK8HBwcHB4WlDE4f169dvG+jrPyD31WgVi6VQbDrV2dm5b8WKFddlnlkU2LJ2y8Y1a9d+euvWS98qdveEcwu2YtmK9wjCkc8FUZDLtQTpYJwIBNy6URQTRTlBKKaTSnFkaOTN8BTBXSWbOjo7xwrFEpZ5G3OyEXMygyXuOqnwv2VOasq+F5fLpVYQ5HB06fL3wXk2uud19MqOjo64r6+X9/2umJOu68HBwcHB4WlBK5KVK1c+l1s2xvJiSWalXE9M+5xs9Pb0/Bc39Y/O9cwiAFu3bsNnQGyyxRX4JZdc9itw7pDUK7cgVYeWDn1KkA5B9vI8X37gR2Ljr0IhH4vdW3OJa2vg/Tt27PCfYhqwesWKXyuXSpjP54VrRlg0sMw85K4arHqcXDLAip8svRWbjeHAwOAuMeKHM4P52JcYdyl+mLuYeN3nsbu756DY5A4cHBwcHH5oaMsGH8G9uLOzY5wrIe5GSedrCJfK8ODwX4uTX7PhFws2cXT39IxXOzq4RSGPa1av+z9wbpHUr6hzsRdIX3fvMbHPidjWXBAQQQB6OrsPDQ0O/YrYVp4+8yTh9XV1fTzP4ylzC4qwZAiikXyYIRxVfl3M6RB9oItbQ1aNjFwMTx10/5ZesU14Z2flZ4eHl/zYBRdcsCwTbt70qzVr1nTyMt8dBH6ynXx//8B/8svn2vLl8CTgVqk4OMxP6FUHq4aHXz42MfaJer1Z9ryg2Ww2uDU/B0uGBt792P79O2W4xblKIYounZme7uIjfeCj2Snm441wbiHq2JMrZt7NLUv/mC8VnsuJ4GXiZqvVeoD/+a/Dhw8f4IRDXHqq7cKiOC6ifAhRTlhJV8MAkzEhk5EmNIBhGIZP9cCyJF+caJTiMHxrs9H8uWbYWs77WBDhLI8Pj3Gryed4ef7gxIkTR2EeYXZ29gLuwlopKsD3AyjmS2KljtvJ1cHBweGHgB5Rcl/1NV3VyngxH4hdQ4VlQ6xYCFcuW0bnBizWw6rYypXLPyKsBkK/ctfRvosuumgU5gfYMxSmDctGlrxHrDbKcQuHH+TiPHfbFHj5xTyOPLduFMWHWzhKxZLYXAwH+wfu5v2k5ykkkeRLrIQZHRn5dLVcwlKxgCXxt1TilpMiFrjbrsitaX19fQ9z98UW+ty5Bs/Pb4hD/JKD8srlKW79uxYcFgTcqXoODvMTuHbt2q2TkxOfqzVb3UFQqEetFh9MFxv9AwO/+NiBA++V4YQSWJSbPq1evbrz8cfHLxc7X4jRfFd39z1RFB2H+QF8hsK0oVztvsXnZIO7aCDwPWHkwGQpjPjwH01u7Ah5s3ucdHi+D9z681/79+8ffwpJJMaSQqHwFycef/wV/Ffsx1EUNJqx32yiH7ZiL4xizmuiqYmJdWEr+rfBwcElYCxp5xKMWzcuC7jFi5NvqFaq93DScQ84LAg4wuHgML+QmLo3btw4NH5q/BNTk5P9fsDdKGHIB5z5Zn9/3+u5Of+jMqx4fxftRke+72/gSneZ7/liVy3giuWm+++//6luorXgMD09/fVyufIAd5N4glSg5yMyJvYujcHjJINbP3jdRPVaLSgWCmOBx/4NniK4u+QFJ44f/wWxTxlnqxiHEeOcA/g/wo3FL3CSx1MO8vl4fGJ8E3dd/KZ89Jz2N57vZfVa/dpcIGYDMAhywS0PP/zwFDgsCDjC4eAwf5AQCLGPxsmx8Q+dGj+1vlQuc9d6k1vOPegfWPJbex577F9l2EVr2VBo1psv4APtzkKxKEayzajRuB/OAxw6dOjx3s7ON1YrnePNRiMQe5dy9pVuZup5jJMNJnYdDYJc1Fntevtjhw495RE+Ir6ixeOIozButVqsxWlEyPsft5yIpTdKL3DeEcfICUiz2XiFtHKcU/DsPKs2OzvaarY49/LqvBK+Ag4LBo5wODjMHyQEYqY281uPHz/2o2IlCh/aelEYeUsHlrxv7769fy3DnRfbWEcYXibG38K1UK5UDoQ1eADOEzyyd+83u3u6frS7u/fOQj7PojBkgnhwoiEsEayjq+tgb1/v6w8eOfj38pEn7eoQczcmTp26XNQtV+AQxTGLEDnZUG6bZIKqJ6wc3IXlCbfN+Pj4UFSPVsA5RqFQWs6NXcHs7AwUi8U7ed+4GRwWDNwqFQeHeYRVq1ZdfOLEiXeI781WK4rCWm6wr//rK1avfNve/Y+Jy+cF2diwcuXK8dnZq7m2gzBqQbVaumv3o7uPwPmBhDzs27fvO6tXr35huVC6rtrRuIzbN7o4AZjirrW93L3077t37z4owz+lw9s4afG5VaMkznpBzDzILzAZIbeCJIRE7PXCSYgvNjqFcwxu3Ak4QQJeJ2FHoeMDjz72aB0cFgwc4XBwOPdISIRwpYyPj/0591F3lKuV+vTUdLG3p+doZ0/3DTfddFMdzhOyIRDlcmsnJyYHcvk8V34MivnyrZAOwM8HqDZme/bsmeB/PyE/WVgH+T1ZVMYrzVa5MVGvp12KiYkcMkVRwWpikPCsiL1FxKVyqTTLGcfjcG7BeJ7XiByNjIx+NijmPquugzu0bUHAuVQcHOYJpqamXn/yxIkXFguFkLvWc2LHyv7e3rfxkeyjcJ5tXc3xXIwjHxoNCBirF3KF78H5B3wS95+yoj0IB+s9PT27xPcg8JJNy2g8gr0I4sE8BpzwIcYIlWrHd0ZWrfo+nEMsW7Zm9cTE5HURz2oYt+4gE4gd2VggcITDweHcA9esWTN66tSpd8VRDK1mE+q1mj86NPKJh3fv/mcaDs4DiPNSONm6shm2YKrZgP7e/kfLneXvgsMzBbHq5V9zhUKTeX4uF+Rilloy0r3EGOOWDT/mFo44bDSCQqFQ56Tkz++6665zurlWGNZexW0xw0Hgw2yzOQwODg4ODk8dy0aWvVdsZtTR0dESm1x1Vip3i+2m4TzFxo0bn7Nx/cYvbdyw8RuXX375c8DhGcfq1av/pFwqoziTRCyz5UQj+XA3SnKGi9hwjTO/aOnA0reRx86Jpe2qq64qLVmy5Ovd3V3ioEIcGhr5G3BYcHBzOBwczj4YH8UH3B9dqHFLRhQ1Lht/fPw1wo/ebLXEABO6uqq7i0GwnJOOtVwZHM/lctNdXV0zfJQ5m40LFp/lgz344IPf5HV0y8TEoHfHHV9ugFF0znz+9JH0mT179vxvTnTjiamJ3+Duq3IzTvf1EqtThFulXC6f6Kh2vuvw0cN/Q5+Dc4ATJ07kfD/oqzdqYvcNKObze8BhweF88ws7OJx1iIO+OGEYbjabGxjihaVcbiX3QQ9PTc0O1ZrNzjCOl7QazW5fbLUkhD1/K1kQhEGQCznZCOMwnGYMax0dnYdKxdJXfcbubsbxA49xkGTcxDmHpwK9skVsn99qtH6qHjYvZr7fDWFzLJcr3MoJx8f27t37sAx/zvsXt8j8ytTU1J9Vq53fQIxew7v/KXBYUHCEw8Hh6cMSxtu3bw/2798/zE3TV8RhfHkraj2rUa+tm5iY7I/CMPB4UF+QCp9TDC+AOF2KGAdhCEzsfRD4ccR8j1s6WPIP8yDkVzhhSRIq5HJxV0/PsWq1+lUP/C95Oe9rDz300OOny88CRDb/T2nZp8OThmU1Ege5TU9PF0ZGRmbJhMz5YFlS/YFdfPHFa4MgOCgtfY5kLzA4wuHg8MPDEnirVq1aUioUXjA5MfHKicnJy2LAoXqt4adLDBnkc4FgEGJ/Jc450IvFboncpMHvicPJmIeIYYx+yJiVQiw2fuTkJOd5IqwgKF6zxckJJyrJgVuF4sO9vT0fB8/7x4cffvgwyRvAwhPISZ1ed911BU7YRo4ePXpATlZ0yuX8Rrb9XX9YgHCEw8HhqUMLu507d3qf/vSnt8zMzLx2Zmbqp06Nn1rWimIvsWBwCuGJLalj4SmJmdhESRw65Xt+6HveRM73plr1+pIojor8GvK/XqWjcrCnt28XpyCtCOMcpxuVejPqnp2t9bfCVidPtiNshmJ3SHF4lzjXC8VOpCIvnV1dRwaXLn1/fXb2b4m5ecEJ5muvvXZoYmLqb0+dGnseJ3H/wEnW22666aYQHM5HzEU0ABzZWJBwhMPB4alBC8ALL7zwsnqt/paTj594+cSpUx3iWr5QiAR5aEVRIJa3CpdIpVptFfL5vV3V6q25IHhgslbby5XodwuFAk6Mj316YnrmYn499v0gXNLf9+rde/d+lrtlvBMnTnjj4+NBfnY27/f1dYRhOMrNyds4SXnObL1+1dT09Eij2YBCvhB7zIv495xgHj09PfcOjIz8+gO7dn0rm+eFgHXrNrznwIF9bxbfe7u6T1a7Oq/glpu94HC+QbvSLrnkkuHZ2dkpeVCbs244ODgsWjAg5Pyiiy5av/aCC/62u7NrMhfkMJfPx4ViMSzmcnEx52Mh8JGTixPcF/6p1StX/ubFW7a86IILLhgU1hAa6UqOSql0qFKpovj09/cdFG6ZH5QZEc/mzZuX8zhf29/f/w2xQZjYEbJULrdKxVIY+D72dndPbdm06TWZMiwEsNHR0b/v6urCru4uHBwYmOK/rwSH8xYXXnjxG/t6+x7ftH7j17Zs2XLOD5BzcHBwOFPQivqy1Zd1cULwB329vWM5TipKhTx2FguNci5A8burs7MxsnTpTResWvXGjRs3rhWTR58o4tWrV7+MWzlq5VIx5pYRHBoauo2TmQo8BYgVMBesvODne3v7vi/mguTzebGXR41bVLCrozPcetFFvzRXWeYzNmzY8PsdHZ2iPjGfy8ebNl34anA4L7Ft27ZnVzuqs9z9yPt2Djdt2vQr4ODg4LDIYFk11qzZcNXwkuHv5XI5FBaFQqHYEpsjFbiS7y8XZ1atXP7RtWvXvnDNmjWFJ5vAmvVrdnDC0Qh84U7xcd26dR+DJ7/7r0Ue+LP9SwaWvLcgXDo8f9za0RAkhlsKatwcfR0sIHDC8TOdnZ0tTsSS3S/Xr1v/D+BwXmL9+vW/63Oy0VGtROVSpcbfr+vBwcHBYZEhUejCSrFu3Ya3V6vVmtj+uVQqNTjZEDsyYrlYboyOjPzzlvXrtyEiyz77g7Bly8ZXFYvFJo8rFi6RS7de+mfw1JEhRmt2dHRUxwPu6qlUKjXhXhkcHNx7+ZbLl5Hw8xq8DBd0dnQekQeHcUtH11FOQlbK227e2XkCscX96tWrPu0xQHFi7dDwyF1bt27tBgcHB4dFAq3AuZLrGxkZ/YywPgTcbcJJR51bNxJyMLR06E5h0cjMy3hKynDLlk2vpITj4osv+Qv44aHzsXnz5uf39vRMiDir5Uozxy0eq1eu/jAsEGUtSN7o6OhnBKkr5HMtUf8rVqz6UxLEkY7zACt4o3O32hHhruQ/ceXKVf8Eru0dHBwWCbQwu/jiizdzUvGgUHrcqhGWy+VE8XHSMbNi2YrfJXMtfmgBuHbD2h/lhCOxQoi4OVH4IDw9gUotHb8qyBF3rUTc0oHdXV2zq1atugIWCDiZ+8lckIu4a4Wb0stxR6Vj+tKLLr1W3nZK5zwA78Mvr3Z0tET/FSu/+ADgLeCwoOFOi3VwSKGV2ObNWy8/dOjwV44dP7aBE40mH16xWq0WdHV1PTAwMHTdvgP7/mDXrl0z8DSX53noHfU8NpvP54FbI6DRaCzlo3sffnikh2Gk+MehpUu/0Wq1PB5/a3JqqsSvvRgWCLiL6ovDIyO38Xr3crlcOD0zVRk7dfLPX/ayl/WAWxJ5XiCKoivjKOZ83IdqR7Xm+wV3YvAChyMcDg5kMyFu2bji2LGDXxofHxsulyuNMIpygLE3Orr8I3y0/ey9ex/5Jhi3y9NSfIVC4Wi5WDzFONngo3ngynU9Jx2d8PSQkI7du3c3urq7/03s79FqNpNNx8IQn82tKHmY/0jzX+68oae7+/BsbSYnLk5OTa+bmmqMgsOih5h83Wq0ruUGRhB9N58r7J+dnXwAHBY0HOFwON+hyca2bdu2HDp06HOcbPSXisVGs9ko+L4XjYyMvvXAgX2/KHfvVETjaY+yuan48e6u7v18JAf5Qj5uNlsrTp48dWkmXz8MkrzV6/XbOKkZm+XWGfF7ZnpqPbd29MP8R0Kadj24677BJUuuW7Zi+fdWrV51fO26tb/6zW9+7V4ZxsmuRQzuuhxqtBprGfOhFbbELrq37N279wQ4LGi44+kdzmdosiE28+KE4ounxseHS6VyPWw1i4Vcrj7Qv+QXH3300X8h4Z8xc/4tt9xS27Rh3U0Yx9uFlWPq1KliR7n8Un7ra/AMYHZ29nEEnOQjxIRkNFuNAichOVg4YPfdd9+uK6644gWclHXfdtttj4Jps1hM6h3oHXgld78cHZsY+8YDDzwwln0enPtlQYJb+54/MzU5FOSLIBaA+YzdAemuo65NFzAc4XA434HXXHPN8kceeeTGU2Njy0ulUp27IIq5fKE2MDjwc3v27PmMDHdGBF21VPlKuVJ+a316utxoNWFicurnL7hg0988+ugDu59umtyCUpnm8XpiXaGYiLKw5lqq+Sjs9ttvFyfh0tNwUZjcAz/46+/uuuenxXbyxULxoQ0b1v1XPl/8Bi/2zZzMjZE4nIJaYPA8bxW3+AEyTjY8rxlDfL+85drSwcFhwSExyQ8PD5eHhoa+IXRypVJtlIolLJdLjZUrV/8MCXvGNLWYU7FsaPirPDOY931xQBlyF86nwLgMfpi0k2cu2nzRzxeLxahSLocsiXfZbVxRP905IvMCV1555dq+vr5aV1cnlkpFFKuJku3dC4VweOnSPVu2bNkug7oVLQsQGzduXbt82cpdnR2djYsvvPjdO3bseDqTqR0cHBzOGbQSWr1m7XvTpa/FVoErZ66g440bN//aXGHPVD42rN3wikqxGFZKxbhcriRnoaxatep3suGeSpyjV11VGh4a/Sa3AmB3T3fD9xiPc/XT2edjvsFfv3797/T39k2I+uK/k6XF5VIpEt8HBwYe5aTEnbuxMJH04csvv3zpxRdffAnZ68aRRwcHh4UJLsxeyV0owhyPlVKlJUbI69at/wAJclYmJoqNrpaNLvt37vpAse+A2Mq5kM9Ha1aveTMJZu0oOgese8tGRt4pylPk7oaOjo6oWq1GG9aseTksDuiyckvGRRs2bHjHyNDIx3g5D4hNzrilKMoFfnThhRe+FBwWIubq626SsIODw4JDIsg2btw41N3VvY9/xUq50hBbJ/f29t5KXA5nazSVpLNu3bqR/r7+A+n26eW6OLNFHMDGXT4fWb169fInG5kwPa9YseK3C/lCi5cpLhWKDXH2y8jIyP+sXLm9CIsHbUqJWzx+kfv7I257RzHhV+y4Cg4ODg4ODucAWkFx5fQBYYIXy19ZQjb6Hucj4guz4c5mvi6/5PLndHV2TfjcDcJH6418IR8JstDf23tsw7p1OzeuXr32dPtoLFmypLJy5crn8r+f55aNWO6Q2hBl7OnuGefPXUHTWoy4cPPmX+fulTjwGXZ2VMdJez5ZaBIjzvHg5C2fvQ7OrH8mwZ7kNQcHB4eFAW6Gf1G1UqmXy+WoVClHnufjxo1bflXe/kGuizMBquiexy0dR4VbpVgqRmJL9VyQQzFPoben53FuvfjS0qVL/+/q1St/c9OGDW8YHR5+GycZ7+UWjFu4+6QhJ0+GuVzQFC6afC4fbVy/8RfhPMCWDRv+KsctRDlOOPoH+/ddcsklK57ko1abb9269UcuWH3Bf25Yv+Gmyy+/6gUknDbr83Yqc1fYYrIYnWsk9S/ma1x66eWvufjiS9535ZVXXgQODg4OCxXcClAU7gXhQuns6GhyK4KYoPnv82BiGp2XsHF4aOgbYvVFvpDDcqnc4u6Vpjo9VXwKeXG9GAsLiPgtiAZ3w8TCYiPmbYhrnKzMrl+9/lfmSmOxYTtAsHrFiv9XDDwMPMDRZct2vfjFL+59ko+nE21HR0sXbdnyp12dnQ2Q9bxi+Yq9nLgMq4DCZcUV4etXLV915/q16/9ry+bNf3jhxgtfKtxewioCDk8Ll1yy7afFxGn+FTdt3nIzObPIYRHA7cPhcL4g2Y+hs7PzlQ8++OBzxIqUVr2R66xWT/b0LP1tTjjO9aZC+hyU++6770GuvK7r7x143dETR/6/U+OnVmIcAbdagDiBhYkNNRAhRmCccIA4a4LJ58MozAeeHy0dXPL1JQNL3/G9+793u4z/XJbtzGP79qD58Pf70c/xqgmBk64jvK2nf8BTetfYy7duvfzk42N//sADDzyHcctQpVJptVrN3KmJiaFKviJWuxwWD9RqtWt5//m76enpfLVSBWw1XxRFcbPS2TGGiHetX7v21nyxeBcnh7uGh4dPfvnLX25k0nI4DYTV6Pjx4786Ozvji7OFxsdOrRgcXCaOo58Bh0UBRzgczgckwp4LtP5jx479f9zV4OXzhVYjrvuDQ0v/5O67b3nam2w9Q1Dps7vuumuW//0bPsL79JIlS3dMjo+/ZHp2dmuj1VzaaDSCmBMQFIxDbIzEXS7Fcqme8/29ndWue4rl4iebzeaNnGycN8ruscceK7biuC/I5UDUjed7+z/1qU81TxNc7zDLrRWdp8bGfueRPXvfODU9XS7mcyE3dbF6vZarVqv15StX/HFPT8+9D+xOj/EIw/BIR0fHscnJyWX12iz4TISGPCcmSx8fH38Zb4+XdXZ1NUvF8rETx0/svfjiLf8xM1P/+927d0+CIx1PiPHx8c0TkxMXlSsVqM3Oio3rbunpKRwDh0UDRzgczgckQn5mZuZ1hw8f3sIFWVjjCqW3r/+WUqn0tzTMPIHeIXPXrl3H+d8PbN++/YP79+8fznvexY1mc2m90SjzETU3cDCu3ErT6AV7+ej73te+7rXj0lqjcF4ouXw+X2k2W50Bt/aEggQgHH+C4El9cFfJxQcPHvynE0ePbhXXCsV8MwrDHENky4ZHvjIwPPzO22677S75TEJSbrzxxod5W7yoq7PrneOnxp83cepUbysMyx5PV1ibeJvA9NRUfmpyYlkcRctOnjz+nK2XcKp7WdfPcxLZInE54pEBr7+NvP47y+VSzAmzlyvm7rjppptCcFg0cITD4byAsG7s2fPYG8TJk/VazeNWgXjJwJK/lJaE+QhLIUnBu19+TgtONp4wnsUKThy7OaHsSX5wdc4tDaeeKPw1l12zfM+h3f9x+OjR5cVisclt+H7YqOc7O7tnlo0ufzfL++/lZKMFxBoivzPeFg/xv68VcztGR0dHJiYmtrYarRdNTk9ezC0gy3g+itzNkgRvtkIYGxt/1pIlA2KCqYoPR0evKvX1zf4SV7AXMc+7kxOVb9br9UPSEnI+guXzxSt5/Xm8ToBbkaYLQfE74LCo4AiHw3mB6dnGjunpqTViQmWz0fCXDo3cVizmbpS33YhzgaOvr2/JkSNHqsLCIJYVV0ql0xGOpK1znbmO2d2z/R53SUGMuRAjNsT7RGdHz2/efe89t5KwApj5m8Tx3e9+V8zrEJ87duzY8Y8PP/xwHx+Zb/U878JGrbEhjMPLuesOliwZetfNN39jisaxfDn7w3vueeQtjFtjcrncL/JsnOroKO9du3bVnTwrt4HnPcBH/I889NBDj8+Vf1hk4AOCvkMHDz4P+YBAnKHS2dl5eGzsuDuO3sHBYWFBTEYbXb7869zsjr093U2xqdbmzZtvkLfdOv9FgOdec83P9Pb1hl1dXdjV2dm84oorfjwTpK2dr77y6tcML1l6aMnAwOGLNm15x1VXXVUiYZ92v7jshS/sevnLX17Oxil2lt269ZL/4V+xp6db7AQb53O5WJzn4ydLmQPs6+mdWbVixb2rV67+x0suvuRdvDzXPlFZFjqe/exnP0tM8hU7xQrCuHbN+o+D213UwcFhASERzFu3bt1erVZnq+VyVK1UsH9g8PtXX331IDgsGly6deuvd3Oy0dFRFZu4zVx++dXPEdfFcucLLlj7ui1btnziBS94wfNkcK3IrrzyylFOSOlOrmdKmVvxvvCFL71w/foN3ynkc5FY0iw+hUIeef+MyqUSCnIsFK9YCi2WcPf09NSuuurZvzhHnOyJ0lko2LBhwztlWWNuFYov2Xblz4GDg4PDQgMXZn+UnCRaKsbchI0XXHDBX4HDosLm9et/l7tRxNkxONA/8PDKlVu71w0P9/O2/kS12hH5vP2Hly49xMnFE+0mezaUtSYJfFTfcemlV7x448aNv7Fm7ZrP9/b27q92VGcrnBQHQQ5FnnO5ZNfZUBCSkeGRx5YvX96TiUtYTLovueSSTatXr+6CBQg+IOgeHh6+W+wtEwR+3Nc3cHzbtm2rwWHRwc3hcFjUEEJ4cnLqpWKyaLPRhHK5Uq9Wu78IDosKzTDsbzabwBklIEatzmrjFQcP1X5r/PDhjWLVQ29vT/j4+PhwV0/PJTz4vTD3PIizMTdCzwP59re/LeZ1/Jf4cNLwgVyQG6jVausLhcLljVrt8lqjcVltZmZlFEU+vwfccnP/1PRkjcYliMahQ0c+Mjb2+Ebujvj+ihUrbs/lincWCoFYXfPo/ffff7q9SObNXJCKsOpUq9HRI0eAeT5btWrVh+688/Y94LDo4AiHw6IGF94XjI2Pr+GjRSFdWU93966ZmYlbwWExgWEc90acVPq5XDQzPb3hkYcnPxSGkVcoFMNGoxnU6w1vZHT5v3Hi+TmYH5hrFdIR+blJuIK++tWvLm3MzFx+anLy0mq1c7pQ6vvYvfftqoMhCyxqRb+7e/f3rygWS3HYal0WY3yZuFcqFqd6+3ruW7N65W2VSse94HnfnpmZ2bd79+4GSX9ekA5BvC666KK3bNi8+S999HfVajN/Ag4ODg4LDRdfcsmbitzU3tXZGcvJon8MDosKYvOulctGb+NfMcjlQrHFezGfi8rFYjI/orOj89SmDVvecd111xXkIwt50qU1kZKX/e3FQl7sPivcEWIeSFTIi0P//GTuh8ddiNyqx91JS46tGBr66vq1a9579dVXb4X5A90WYtKu2Dpe/nQTRh0cHBYU/LVr135GTMAbGBiMOqrVWe4vfyE4LCqIDbz6urtmfK5geVu3uFUrFm3OrRvx8NDwjWvWrNlEgp+Lw/nOGASJumLbtjdecMHab3V3dZ/M5/KtfKGA3OKBxUIx+ZSKeSwHnHh4DIv5AFeuWH7kqquec0kmqrNVJ3Ol4z2JMA6LAM6l4rBowRXR6InjJy4T/u9ms+5VOzqOdnd3PwgOiwrNZvPRju6e/5qerf1Es9UK8vkc9PT03N/b2/+n5XLxX+UOn9k9NRYDmDyr5a+5deDD/f29o2NjY+u4lee505OTF9cbjXVh2FxWm572mxFCLp8HsQnr0WPHlnZ1D1zDn/uuiod/cHh4uDw0OPizrTDMRYi3TE1N7du/f/84PHPQLpyrr772ZeJsvHw++EfuTqJuIgC3J86ihWOSDosRifDasGHDy48eOfppRMzV6jW2evXqf73wwgt/7lOf+lQEDosFYnQcr1+/viNgwS/PzM5cWCwXxYTJfyWbZi3mjd3mLJs4uXZ8fHwo7/vbuGvlonoYXT5bm91Wm5nuGRoa+R8/8H/+/vvvP0rDz842P3Bw/2O/zO9BHMcT5Uppf6VS/Q73cdwUt1r3lru7H9u1a9fMk0n/dOAuzXwcw1sPHz70v6MoLKxbt/Evr7/+Zb+V2Y7fYZHCEQ6HRQuuhN62b+9jf+L7HtQaDVi3Zs07Hvr+992EtMWHhHTMcX0xWjV+KAhC4fv+Km4NGmi1Wt+Tq1c0Wdi+ffvKe+6+53uNVq2zUCiFMzMzHg/niQClYgF7+gcmCrncfdxKeCuP564wDO/nbquHiPXI2oV1rvRnZprbGvXazn3797zIS/YeQdbR1Te7Yf3mK7/znZvuA4dFD+dScVis8MI43tpoNUCc/yl2cuzr7d0LDosRpxsdO9O8hCQG35cfgexg8+Dw6OjHH3nk4V9tNCYCcTx8qVwSp+FiFEfs2NGj3bw2r+HXrylXyjEPMLt06dIvcqLyRu4SOZmNc8uaLRd4ZW8Fty4Wm81wy7Gjx148Nj521ezsbIkTlZjxyBrNFuvp7rmp0ZhyS2DPEzjC4bAosXLlys5Wo7EeucoJMYa+js7JJcPDj4CDg4MAJWPiQLpwx44dv9nd3flfY2OnrqzX61snJyc2tcLWEm4+KgZ+DMmy40CcxBt7cYzlh77/8Ku25POCbLyRxnnl1Vf/2OEDh/5+4th4T8zfPR5XEEURiE3MxMZsTW45ESfrrl695j87Oyu/IA9QdOcZnQdwhMNhUYILuD6McMhnydGh0N3bc/QQBzg4OGQhFL33qU99qsn/fl58xFyLQqGrPwwnN+TzxctrMzOXtuJwa22mtrzeqBeBYbKyhDOHFo3ooosuqkyOj/3hgQP7BqqVinj1uEumxE1QCGGzycQGfP39A3s6Ozv+oqur6+/ncMk4LGI4wuGwKLF27dqu79xyS5X5HkRhBHnfH+N+5ylwcHCYC5Zb6v777xfkQ52G+3XuGmEXXnjhYG9Pz/rp6emLkbGruZXiwbGT4fvoc7t27Zrdtm3bV0rF4pao2QDPDxB9aOSD3OTAcP89jPmfLhRynz1PJvQ6ZOAIh8OixAtf+JLSnsf2+dNTkxC1Qrhk66Unr/+JH2u88pWvTO4LASr+io2h4GlCxPWud72L/f7v/34Sl/hO73Phzbi5Ovn+wAMPtKUn7vMRJTt8+LD13PDwcBL2dNf5c2IjMx2fSp+CseRRJ9Adnhbke3JMfr65c+fOD5CVJXrnU/F31apV76hWq49MTU1t9Dzv4YmJmXsZiw5ygnJIEhn6jOub5xHcKhWHswKulD3uJ/ZqtZrPR0geN6d6ExMTjAsm78SJEzmOoNFolLgrpMrNrp2tVqvqebn8xMSY/+IXvzS/deuFOX4vx6MSOxEmmzdxiO/CtJvjgi0I4zho1GoRjyeeqdW3izNUGo1aEPg+DPQPHO3q6vwcj/s4D9vHg1c9nwW+57V4NM1053OxGjCmewHoD39GmIOT90V+F2SdD9/4+I2xvJ9eE/dEHB6iIPPi/K1kor/HJbPYAkHEJVzh/HacmKTTF9BjPH3x2xfP8t+YppMKY3kN0nxoAS2iDPmliI82W8jzzZL4vTit7xi4dSfmD4slwDyc1+CPyO8iD0lmI0+ObGXeW/xTE8fOiHCIUZimozfLQlnnvGz8WQ/E/gmNW2+9u/n1b3y90dXd3WTMC1kUh7xmPBZxLSXYWJ5fC8MG5POzHYXCDI+jXiwWw1OnQo//Ef58kUYEPT1R81gLe3sBxsbGYGBgQLRlUl5xhPvg4GB888034w033BDJvDhlNf9wuhVDFM6qcZ7CEQ6HHwix3fDBgwfzv/M7v1O84oorCrOzcSkMpytc4Jf47QJXVhWuV6oxY0X+vcQ1UpFLnGq9Xi9s2bQlHwRemYfrkZ+qeEZ+hNLOn+ZjkQvuDgHfD8SAPR2yYzI1I4EaWs2BhETI7z48SWASuYqTpb9BJEwSfZpI44QkvmcixjQ6szLRmhH4RM9I0c9kQOFrZ/QpWrnZikbAMIwwn/dVPatPVpmIa4K8iE2qxOFjdfk7IWMyfFNei8kz4lpL3m/Jj5hgKPaCmCTPJJ9H9+2rz0zNNBMCE7OQ+azFU2h66Nd5PutBEE37fnHC8/ypfB5mBfEplUqc27ait7/976Jjx27DZcuWxdyCFAlrkSM0Dg7PLBzhOM/xyU9+Mn/w4GQ1n6/3v/a1v9BXLucFKejlxKGXC9xeLnUH+DB1iF/r54K8k/+t8I8gEIoYCEVukQPI9Csu7EHshZEileFKzaZ6EqXiZRmFhkKnyR/yeSbDY1b5o/nJVZWYHc+VehynMSM3IvAYuCFBmAgQ0ngVseC2B6bTM2QgNaOkmUxNHWjnUSpqOpwTSsre/EH8FNdY8nziykm/MhUWn9R4z9b2uqiIDObgXLFda3NA1n+c1KPMBzI2x7MxrWplbJG2H6GTEUn2PZkVVPVEChYrdmOIEe0sMUPLyI66lxBWRBpEmYgShsMzkfOt0lJLVWpBSQmLID2z8pNYaHiAOi9jvdVoxizgFq8YZ3i8s7zH8PsYptXMSY0HEUY8l8wTFi9+Pa5x+9KUsArx+/wTThYKhTEefpJbZmp//df/0CyVWIO3cyMULwFP601velPTERmH8xWOcJxHuPPOO3MrV64c/P7391zY29u5bv369av5ZXHOxAr+6eFCs8TVR4F3CmFKIENcgfSnML0nZgap+BFNKClIjTAlo3jxr5o3oZAkoZS/gOeZ0ba6xsgfMiJXF5PxuCIIMpBQolKjGyuFoBvMLgvOYbBIyUaaI5YWKvmLUrEym00kaUhiIe8zyPKmpIynIRVMZ58Zi00cm5s0OUqEwPyDbXQDNHlSeZQpJNfb7d3Y9otGF9Mbqgk9zNwkGaPhSNxtdS3/SeuQsJaUxWDKKFJfU5w2tPWoqQOTvIpS/04TSTsm0odM3xP/+R4lN+04HUNIMyIqNfEeicPi6mGM9XzAajxKQXBq5HOcfw7wz+OPj0+M3XP398YqldLjuVzxWHf34LFTpw5Ob9u2bRYcHBYpHOFYxPjgBz+Y437v5S9/+cu38RHXheVyeRu/vJF/hMUiF0vF5jGl4rNKIlWinAeIgbTQAokKR6m4xWwBpVvkpAqdtjLxI1HMqXUADW/QbIWlil0pXMwqKUYjVXes3iue0YQD5W8AW+kyAOPAoA8DGHWGif6YoyqSQKLsDMnzhJZpy4gchTNKCGAOVkAYDNPMwyhezGpURDsWVR5m1zdTJMmwojQsZgiM+pcQKeM+knWCp1O1T0Z0UDY61/PSopRlkeR5LyGLqn9mCNdcUap4dbul7ZCkE7eFjYHUO6bUQVue0qgYkxWEqi7S90Dl0NS3yiNKoqrbkpEc85utKIJyMRBpCOuJcAuJXT/FmSXHp6frDwQF/659ew7c80//9PePFovFiTm2/aYV5uCwYOAIx8KHJXyEi2TFijWXLV3ad+3y5cufxy9dwgXlABN+AxAWCkkWPJbaAWLUdmhPzkjERNCnWkKpODr6U3fMEBXkdWbraSWEUem8lHBoIFUixuqghqaGwDBrhK8UrRkhq3QsdmDHz6hVw3R7pRdAWiossgHthZEDZlkOpnUS0PzRPGQiU8rPqiBt3UA6didzSeRMUYxhrjkkiYVAuZn045T8mTrI8igru4zGZ25gtvyqLUkRM10BTlf+rBkCDc2TLcpgLn6CmXwaQmCnQ60lNGZiSlKlsixLSDsT7QNC1WsXkmiHmLxx6fxIBu2zJFnSk3hHUc97YgIvMCsPKVFhKi/ib46/gyEfCBTznpijcpB/7n50//FvnRw7/D/PuuQSt3Gdw4KGIxwLE9YwkI+AvOc///kbrrjiihf7vn99EARX8uslOdESiHYTE+EE6eB8A9MRtF7YdhplxCijkSN3pOEwkym7S9lxSaWSVYwkUEyVI9HjbI4RcjqngqSFbSmakmvlxCzCQUunfjLI8IFMjCo6WzGDznealzkfJmmY2sas5Sbz7QlissIqpWUIDFh5YXSkbRECBGhT8xnCIhPQoeYgPnZGT0M46HWr6jO9SSUpwxhiaELPQb3AKpKVB5YhKCoStPp2el3FQy1Kc4lK2oaZTIkMp8uRUjJLrCDJEwl59DRPSa2NaT7FCqb0OU4+WiFUK4HgLCd4iK88uvfwR//lY3//Df7ON9sy4eAwz+EIx8KDXnYmiMa11z5v+7XXXvVLuVzuOq4YuhMlKJZIep6YMqnc9qmqUfpGSXHqZ8/OF5Awg2Vi6yBzN1QgGUR5R7QOM1Z8ZqzMyi2hI2eWNQKo0tSTD+l9W1cl1APlSFWNbi2mATCnEWIOCDuQVt5PxBn0oJkRwsDkdZt0WHwHQLtasi6gbAJ60qaKRIMQCMQ2TTM3QUvTtAiGNrfAnNYCcz82bU/St8KaSDL5zF4Dq02tTKd0NO0fMj1KQ9qoWJs1ipnCK0sFqQxVCnsirSEceh6JZpQ6iOnjwAyZsVgdGDceY9rqZFx9pu4RVRSos6w5HQmTjA2SyL1kaXTgM+CfVuDBNx7dd/Q9/++fPvhVLgNCUimOdDjMazjCsXBgSfuvfvWrz9q+fftbuDXjxyGZjxFxq60v9l0QCsrTZnb9MAM6OZ6ak5WowtMmjDZxQAB7UiLYA0q6IEWO8JJwRBlklTQits0lYMy2RqQuIJMf4WnHDKnQucoWRlpwMKv9TbFkHuWcAZbO5ciqOpljgDnqMlEXKu4MgZvrRWtT23QEnyEYcyt82XAZEonyWnuaDCwSYNgkiZZoW1JPpLUtGoBt8ctnEDKkUN4i/U31DdpujCpcUAqYgVoNAwz19ba1HsyimKCYJxJCq+95oMsBGdJIKkO8SaZtjG8Q2lp1DtaXdov2VkBNrjJ9VWbZEExVUV4sXDmi73My44mdczsrgbBwfGXvkRN/unp48Fskhrly4+AwL+AIx8KAlt233377sksvvfTt3HXyi1xwFZKNlcwUNssxElNSoSEFO4KZe6BG3JlEEY1K0X7w9Ib5w2zFQm4bgkNuKrN+rBkO1T5gWwdoaSyhPIemIbnIqmebCVE1SUtMFR6TyovMSkE4/fJV6/pc8bfVkPWNZfJPIecr2tGTmJWSte5pAkmVY/vLbitnOz92DiHDKImypI+jfcFMXGVWxjXt0X3Q5I9OXNbzehgj8cfwA8WWVf0yfZl/WsPMJCovGMaiCK/MAMBc5QWA00eIoLt45jFaWuVy0XdQPa0IlcmznH6VvDrCLRrkffA9mM158I8zM/CH1So7RpKaq6c6OJxTeOAwn6E10Q033JA7derUDZdffvktnuf9WoyxIBtiV4SEc6S2fbAmDyZz1YgI16P4ZITnGYEaI8ATrUZABoR7JCIwRrmgEMV3ps3C2cmGqJ9Jl6aK3zHGlpaklhgrDhonSQ/bqkh+k2SGKVUlLSSMmHFMORh5VJm5pUlf5YmWS4+W48T/rszlJk+qLkx16jA8fIyyzuS9GInSVXnS6aG2+KR1wmylqKxEqrzqeZbez6w+1nHr7qR+6w8YCxMhCyKTumxS8SEJqy07Kh4dt3yOqfwi6GpPyih6rZf0ByDl1+1s9HWmrdNCqj6OmY/KlG4TTF1tSOpO0wExn1N+NMFMKkC6QdILsk1J+5E6UGll29b0GdDpp+GyfcOUSvd32YM9aeLRK3RQ9utkRxng7hU/xgijZgvKk7PxGysV+Natd+x6qVVRDg7zDK5Tzl/oUcpjjz22ccWKFeKQpBeS7bOlYZgGJqNFRmcAMNs6IQVgOrgy5mS9p4T+p717WK4aKRSzFgZQpICBNVejzc3DMqtPTFBo5z/2DA5mD2Mhq5pMCUgZlBJEphb4krKmcdn7VUkFJ/4y22KilC0jWTAuHrSzJqMyNUo3OaPEgoyqjWY0lcLah9baTYCmbrKVqK0MxvQEzGouM89A/InbqzINrC0nhtwh2nkR8ICUQd3TylX1FfFvLC04TGVLh7WtD6ojofndlqrd1so6hTT/Vh+lRBVJfAz0zmxK6WcIi0k/pajG0tfePrr/wBy3oL3AipyQN9mUSHVOpPNOIMIkq+h1lLw6Fwvv/eIXv/CH119//Sw80cvh4HAO8KS3e3Y4q9DyZmpq6lWDg4Of5gRji7jGhbPYYshnUvzREXw6oDTzHrBNczOtSC1hpie5ZbOQVXLkGSXSGRX+8huT+UDWvpeEHOlZeUy+KGXogR7FWs8xohCgvaJUFAgZ8UqVnyyPVg6mfFrES0KSVkvmWTTla4NSwNnrlmXBjKbp/hm2e0LVB2TSYZayNYHINa2QwKQp79O2Ne4xZimvbHZpFJqcgulrdtqg+18m1zoizEwWZbT/WWWZq4IzZVVXMFMv6nY8ZyOBrgv1ntCJs3bmTB0BCcNMncpKIW2W7Zl22qbu7L6i3YyYrQOb0NnxgOJfngwcNlqY57+u3bxx/eWrV2/+n3//909NgoPDPAIDh/mGdAyT2J3hnfzz+xjHARcycbqPAnq29mCZsRwdEcmRG1Ww9Lr8zU7XDaQwVuN8ulzQjCEhDcPMSJap9OQjltBs1xu2MJfK3UzYJGGYUVJoMmauzKVU5XbZ2JYwVX5oyIRW9IyQDznSjU2tpTVialDFjFaBVHRUSZorpCQ6z/aT5JviY5lJtDQmE5u5bk/w1OYJ2kuMws7obDsXmetIiRdRynomJ2lvzNQMI+VAkpKqbzZHXG2kwrR3allKrzHd31RA9XbIVmJSsVOLVdbCRr6YXVZNjenbpC3UruymPVWZVe+wt/ansDc+S5/VtjJsyyIAGKuJuiz38I+iCP1iwYNiju2utVqvLufzt+uH5krcweEswh1PP7+QCAWxeRf/+37+uUFuJR5xieanctaQCP2QloWoFYhSa9bon2VOk0a6qiK9bszDKh5GBB/d98KTfuz0uiUQ0ShWbahoGyGCceUAyX/iq46NftHbmNK4Aeh5HGr0bXbrZFaVapcCRTIPw9SPlzzqgSZk6YzG1KwOaM1XoOoJmaEeqR5DoCNQIHm1rDlMlxIUAUFSQE0ima3oMn/aq9VodEthpdxLzvtQrqXYuNV00vQBGVVablvFWa4n2QdAWsmYYUekHU10hoBmR/kyG3G6uZba0ZUO/NU7QJvZUvSos2uTKtmrmExLd11oq32rHpl6ntSved3IxFb6mAXiNqTvrMqn4SVA/VzSWQM0BbTKQ/OhyiROJ/bjeiOGZgvXVEu5G+v18OeLxeALpmbmyKKDw1mCmzQ6f5AIg507dwY7duz4B/79hihMtikUjMP3jOiTozPlTgGwhCUaxYaWdkIy2kyTSxW0DKtuQ3byI5rJgyoMUUwI9twKJTsRbPeCupYtMjXvo51r0DYApOmLu7EpjpqTEstwugzybxzLCX32pL5YP2sIhbFTyHrRGkw3T6op6EdHgXqQr+JMoyIj1QwZIJUFRn1IUpBkgdlZoPWYak5QViHTJrIuZdm0kkKTtySOWLUHJRbZNjT/mHmryqJmXASqnKaF0+sxPTeWTHZlcmJrTLhN8lvNJdYuhjS/TJMnNXFT9n1CAFVe0nAMrOrFDPHO1GZaNkb6rPyOtEykTYFJYkzeGVNjJG5av6qumGkji4EwoG+IIX5296BuQ02CpQxIZUGczBUX3f7UVNiTy/sfn5mpX5/JlIPDOYHrfPMD6flUqaT8K/73TenwKTkhy9OkAumIxwgava5f/ZWhzGRQozys3SaJglawB2LpMFNdy6heSVhsKYb63zQdZrk0jDoCRsQrIS/6PjFB00mNJKegtxhHWUigGZTpydG8nryKRsGijpGWWFll9BZMQIkPqPrXS36ZiYfRemU6DrDOMDETNtvcHwx02iY8SsOUzA0zK3CAhIopxxHKWjoD1IyBWIaDTJ2rujDfGWUaMHcgzFzLdhBm6kD3OYSsvjPtqn6zzG/T7mk/kCWypBa5TnsQ6ReMZBmpUgdzH02ioPqtnusB5sA7Rktguph5F/RZO6BJmuZjpijycaZdkSDDGOsLkvAp+dITVMGuavPuA6jDg2WdRFyo+J0Vb6rRjF5dSS0dDg7nDI5wnHtoEcSFxtv5nz8Wm3iJ/X34RevAbS1kiILVhm4koyIdsRG8evSmFRox1RIlbCWkfmgFyaDNnKskrrxodL2mJYYmINFljOg2k4CJW09QRCt+S2Eyo65tUOmuBLCZPWEUFpvjOVIJCJqwpMkpCqLcHQBUGepVOFrJKZdFGi5d+QC68OI7NfPraiIkjZFypHGhzp9p7tO9xpplmWCYKV/mcdozMh0B2juI6jeK/JFwaHqKdttlntVuOl0/JAU09WuuZbKhy5D2czqnyErHXLQ3C2OZeiPx69jQPJRGK3tBQiwYmO6PYKgLUfqK0Fh1QJrCmhfFzPtD6x6Z3iVV5Qez5cC0DUhOlTUvjuLY6+kMxqMWXJfPs9vAweEcwblU5gluu+22H+V/3qXmbHDF4nttM/4VRQDbzUAUT9aVEUPWfQDaBUD3AtCKXdpsY/0BYpJWShjMs0q+ZrgB6Puon1eylQQxSp3oP0OOiBsnU25lmtZ7UADJl66LVHFYslvcj821xL0Sg55PoQlcnJ7rEgOQUSUpE4AmeUjiApijPKjq35RDERndZpJgGOM86rrQSpPJtrDa3IS1ymhZvWQ6GUuLdnPoBgQw57gjCWv6jCqbnkypdB0g7T6GBwBtQzTdDFSyhkzR/KuExTealjVfKdWxZmIyrXddtkyCjJbbBqP9U/cl09aga5u0JeondL8DyPQF/WIwnWHqTmG6wlTfNPWUujYlGcFsTcnnMfs8AKle5vtedGoq6snl4BOPPHLsAgCSUQeHswjX6c4tEom4Z8+eFatWrbqZk41RLiBCLj8Cz1Pkwoxxk99K6FuxyJGPHglJ20Bm9n5KDuzhLNJ4dUJqhMqk0iCZBVtZ6/0k7GiN4mLSKsLSsEZAM7tMUqmmZmXILBEEazANli5RZZOTAs3Q0TxPJ+NJ4cz0yFcXJAND7uzKkq4PkCNclRyAPB+UTDSEjAZjpL6QlF8X0dAM0xzqJrPaS0/qZdgeH2l/pn1JyvpCS8YIAUr/8VT9WXtTZJCky0hXoQpdB9A/abpI6zdpa1VHqEuvz4jRczHSeRxW3mMAMyk10ydJWCTtpuOmdWzlyyh6EszkF9C8H2DeGWox05OGdd80Hcv8pu4hNHHTypbWMmMlsdey6JU2aPKSLav4G5taQd8Hr1hgN9/4n194MdmnY84mdnA4E2DgcK6QvOwf/OAHczfccMOnucC4Xuwcyqx1jkq5UbcEWhszKYWh5mwwPdpLn9cKioE92oWMoGMe+S6zZ410iTJRv2MEkhQwSyiDEaoAkHXFGNVhlCPNsVHXxCSulBiaslvyEmnNZdMhYa15HJl8kfK3q1xG0jaK3ii8jPxmDNpKqvOv6poZhUqzSOqZvqTYlk2ZBiJRlCZFfU0qcDW4R8gqY6rswViRMm3OsukD2iTCbnyALJGl/Ufepy4n6zaxyEgdTt4DTypr05PNJFSSBwZAfHeGTehM004jU9B1JutQRsHoywT0fbJKpMPo/NI6Vm43q68yyFqp7Fgx881UaxKfXK5Ni4QqrJkkHkcYsWKOsUrRew+vo98CB4ezDEc4zjEOHTr068PDw3+dHr7GYjFT1Ahd40fG9Kf25SqdBTCXtUONEMFSwEqBoq1DwSiKrMAHy/JhdgolipQIZUIRpIJoF+yM0Cck12Voo+yTAJiV4jRj8mlbKc3doU2BkYy8ZW3QXMtlsEZHmFGwTWEsZa33ILFXDf2g14uopLaQZAaEbnutrACsugIrPwB26RShk7EpwkHbVitD8gtpPqneYtaeE7rlEo0PGZIYW3yDMWbV29wkVLMGaNfBp6vXTA2ajgl6Pg2APr+HppcubQVNaHRbK6ubjsdOnc2Zo7lbVM/dYe3EwqJwtO/L33ZbsEypU5cfw/Yw1DpCLKIRFzB+d8VrPbr36I+tXzP0ZbAq3cHhzIKBw7lA8pI/8MADKzZu3PgdTjaGxSRRfsnPTh5MB3HMKHU0LgolnOippkqtK2Wj+QGdnKYka5oK0UBaRmtlaysMlb6t0gDMnAttMlYFJUrSbKLFNFnSYSA7imMWoUqLy4huaZeR9gRStL6xbHDLtYSWslFlAUbpiKFFRoGAqSiiTPVyZZQKARhk1J5uJ63cyDKGmJAKugOs+a5Wv8xRB0R92DVqq0hGw1kal7jf5lKrOpjZSItmhbXlxRBKPYFSZxtNfzXmmbR+k3Vbds7nWpGRdknTj4DEDWAUuiJIYLlwMgqfVkym/Ei+qUEAIy4d1t4U+mUyXd2QCFUlyu2FOv+aIoIJlnGHYVq3sSyHcVWCJr1zndUiY4ziGP2+Tu+efY899rxVq1adAkc6HM4SHOE4h4ii6H2e570J052OPKoyjdhhluk2mZfByKhcEwXjUknDQWaExAihSG+qY7AZEW76i4pTRsBoAKRLCc2/dmeyFR1KKWlcO9mRnUkgK+Y1YWCEDICxJliSUvq76YgvLQLaeWSmthmpbSCjwjQ6Y9VJl0qa0HZ+SFhNXIzS0+2KdIEqoxuZglpaiyobgGAtFaUkJ9VW+jIpvk0kiOK0Tp1N6pSQQ0au6TYy9aeAxJ+lV0HpxOYOR2sY1DNI+wVJH5gh2oqHmBxrjYuYqRM21woVAEVSmcyiXv2i3o+M24Zk2qo724JE84P2b/osA9Lupo+YDo4WlzNpZS4heRdI9lHGS1soliRG9WUkHV721bQKuEequ+z9ie+zd4CDw1mCW6VyjnDnnXdu4GTjZ8MwTC8k0oPpyV9KODNr3oUZLSmTuJJZmlMYPQRqNjwRmYaogJbT9moJYEA3SlKKVfIVfVELPPmM9bxMDVV5iGDVA1mSrlZKSMtm11c6ojOrBlR5suIe6MhO1yeQk0uZltieypCsOETQKx4sVw0oxSyVFxphTwvUNsonZVb1oM+9QWuyToJkRRGNQ08IBN0v2tqdkYbMtJ05uwVB7yuhHlJWM90JZN0zU8NA2glNdnT9mPyAWS3CYI6+gyYe1t5mmlBl5rGk94n7TREm1FkDo7+R/Ef7J1p9l8m6VwyEPmWv/CL9mJZIWa9kudr7ICOFJ88nzzE7HXWfyfpU7wpJmSRLoyUJMvMeImTIIWkv1NIj2aZFlI+bVN94//17roDTRO3g8EzDHd52jvDBD37wzdyV8mJx8iskuk9NHkzvKzNzog61cGPkni3oZEAgks4oI1BhbcuEjo8xMhKy1AWBVJSWwlDPZzNibreTHCIV6fAepAWBamGmLAPWReLyYVaYVK8xXWcMVPRMu3rMfSCDU/m8Xao0txZDQhmOkAUZEZPpqxvJzrCM1DjKdqQ1qvgAqVPDL5lVj+rDZD0BU6UBrTzb4p0rMaBtQgtM7rOs4iTtjFbzgN02pJV1G6vrzOQdQI/0kRTOtrQxsN1ZTM0ZBs1eGHmW0VRI+5OcaaIg/2SaI1MxKg0aBdPtyOxSyQft0mQx5/W52jmbb/tNB9W4mrySOJDGyTJtY8J5Yuk9z21xyWBPl++xf7/pppticHA4w3AWjnOAPXv2LOF/ftrzDN/Toxk0ik7tDK1GkmL4m4g1NVARXhhmBC7K7SaV1SIZ2cRSMSMdKYIl2OioKsVckliKVGRtQjPVydmxnv20HgsymhTOkQoYSzPaOoBZ3xShIBYPI/fNKFiyDjQbkmTyxcgoFCBrd2DkDWHkKaqI07kGymTC0t8xyt3Pja3E7BECAMqSEMu8yUJnahYgY5kwVgWjvE2zpeH108zOOQAhKRkwUi6WyUJy/wn0ZDY4ztkPMm2NqilsgqrqFU/3HEhLF8PMOwJgNTrp6JqLk3QQNH+0ymRav70udH9CakmxS2vt5t7emmAoa7bYlFyZ6+TN0VeR9j1K0mR+PUKmMFtm1dKIXq0WQs6Hl/3oT+y4zErSweEMwXWwc4Aoin6FWzb+NubggsHTQlHcbFOI8rtUOOo6o/dUACJArecga5mQIYjiSuKjgbTiRvPb6i44x2/Qgj4dHGJbSCIeSRIoR43YluQcKViFF1mOaRljWwCrwMqvnfzr0UpS9cbs+S86LTRpkYxkR/CW4tJ5M/M46I6sjDGSPNpRMJVfEl+20EDnkYBV9czKDGpFA5l7NDaTGTtNnTNaX21+o4xSzZTR5M1+jtFJzGBPhkWSA1VGzBZUpweWtSJ1K8zRa5htJ1DLVbP9sS0BaCcQSNpHtxnqO4Y8MPoGkLRJ3SD5wsg7ZjgkZqbHmD5lApr6U+97LHNiL8EV59VYeYkxjr2+zuDvfJ/9Kjg4nGE4C8dZxpe+9KUCJxuvEHM3LHcwCWOPmoRGZVImmeuxHPbS2ejJs0r5Jk3rgdloCPWw0kzaZEbga4UoP2gENWSGvNb+A0p5kkeATmqlj7PsiI+Zy4jWb73SQ1eQnY4sJmg1gNJSQKrNmufgyWsM9A1tECDKE7MKNIaMm4MBVQpaYWHWvE7iZErhZp8DrZ6014aEZDQ8M75+VWo9Wk1cYtm0jXLOmv1NY8k+BGQUzcx1pktg4rVTsOdAAGSUPe1m9Jp13cqZObOEchx9V9YKY8SdIMMhJVK0PCrDcoYRotyZM8NSMJM/3W5gN5jMHHVjSA+XLo8KHrdlIv2YOTmGw1mtoZsHtXvLlNnUiFWnWWKFklQBbQ40VjFZW4xbWUOEl927+9AycHA4w3CE4yxjIwf/s833hTuFAeEBNslQsGWGFkrJd2vZIANUShWl2RlttyxqCcpgzpMwSerU/auVKhhyo5UwmruGuJjnlP5K5WcmDZo3Zu4rpZVs6wzpaprMyAyUkqeKXA8TGS0N6pypYEzlCzLWBVNRyUe5Q5TyNzoJSRmI6icERyscwHR/CjJMpfFYCgBpWpbGpfpEB04VKMiJxUgKJ+vQGvqDyRwookNJBOqig51kaoFCQwp0K5FOS4kGy4RM4YE9S8a4B1GHUAKJWUqY9jH9DFWyMsd6MM8yYi3bdXS57L6uCZckftZ7wMCUCU1+k/wwNekUrI5Ep1HT6dTJ/9riZvdAZr7atEJNZrXeHEY7s4mJvA7m9aCtrZEsPub9dKSSK2wHB4czDEc4zjJWrlx5LbdudCv5zvQkNuLW0CMhZikwLRUlj0Ai/NK7toAyf40E0gKcKDBGVjgo1YPmH1AsRm/wpJ8BEy8RfDHQkS9Yit48oXOjc5/8r7MtS4x0Sa7SDExudoRmZCtHgLr26ChUVqJSscbywcDS65ygsQxJY2TUCm3kj9Ho7TDEIiNryNSHsjIhbVeVfwbZalGJqO3irRG8JBY6J6jIFYLFZnWNK1KWsXSBVJBE+WKmtNYvnIusGRKTdFNGH8M54kKT1hyKnYE9a6c9G3YI0z/sCkzJn3qfjJtjLlqUfYXQzpjON8uEpeyEUaIHdiJMvUOk9zPqzlPxM9SeGlUbun+p5T46emzrn4xli2MsJ/rdSNlqPFsHb/nyvus++clPukUEDmcUATicTbA4ji8PAh+S88OZEfTp/1oDEasH016NmIh4rTiIkMEM+aAumFQQGvJB9YAesdsyVZMFpggF0BEYWmZsrVv0BgoyEiV80WRSu1nUEFM9LfcYAUUyUKUvo0AZP2b0mHYLpRdoMYAofMsZTjbasqQ1M/Vl1RZKgoJICAjaYfV62WylEIWp4tNKzUxqzG6VneEuaTqItu5jdj5MtoivH9O82RNGGYA10Vf2GFXnur7TQpisMd0nSPS6vWgJPNJICNk6MHWoFT+zq02P/m1tDBmKANqiwtrzYLsbUfcnGlj1c09fp7Vn29AoUL5Tes4OybV5T0wuDekDKx9sjnzTdlXzVExdzNGWJFc6ZpZ5z5HUg3kmiOIYfPCeH8fVlfz3o+DgcIbgLBxnEffff/8Sz/OuSohAaoZNZHLWVGq5WKisVYNv2WpaEKGay5GVWhKxUUIqAAOwzNmWQgGzQJFOgFOCjgovbfnQmTSdSo92teCUZVQnYmqZh0ZfxER4euS+zJVHRoPQNuokZCOeIwgBA2MSz0wtIWZ0Wa9EA6MqD2UDVHcrTaP3wJCjSZ2YuY+ExVlkA4lSlPMzZCBrYqFNNmh/URkyhbUUFH1G5RtoH2RSmTJAmKNPJfnzNJlMqIruoGg27jK5kt/kPiSnbRNpgZB1ls5NkU/anApgrjJrMpTNL7PcY/Q9APKbblZmqWSkCak2Ue8eA+PGM2SFEjnNKEhqKi5F8vRbiWDlwWQg04Vk0kCvsQxhVe+pNcOZ0ChjHcTJBgy8+LrnPRscFjPYU7z+jMNZOM4iBgcHR/mfJamuNUsVUr2BkJ2waAS5TT6om8QeFNs2DX2VzS2t0xEQZm5h+z1z2bAcquwIOWJgFLP9nUYiA6PJtY4alHI0AjG1iqg7MmZGy2yiNqIdzQZPbI705fBPXI+tZ5nWwjSuNKxSTFRpZOLFzO/MJWoEsZqDsTbCyEj5kCjT1GXCwJRd3lO+fKaj1DHRctC6Z1YumdzFlukN53QdKGuc7HvZvqHCMZbpxRlla9sNTB5UWVWfz74NdA5OW/SkSAyN0tctyGhbpnlE0gh0zoMuvy4vZBQ5Zpp3rrpkxtoFxhIImfxZ7xwlOZh9LxnYRgkyUVpVAhpKqYtGM4WK3gDYB/MltY/1WugNdhefz3/8M2Q7sMNiQPIK7NyJ3ncO/PmmuDHTn6ssPX7l0NGHdu7cGcOcwuyZhyMcZxEnTpy4uL+/v6J0aWZAAlo1I9VOZgtyedFoZrCk0Bw9xggkKxS2SUgp6A3ZUAqZHm4lNYrMmswtU0KMEUFJ86g1gZSLUmUSpqTN97o8ZK6JKg+iDsdo9GC/IWm9ZhQiMHtjM6UgGU1S/iAJaDWFhMQoUsUM59L1A7SOgRAqnQvynWaeaE2WLRGtRmaUGKC1OkJbIhijNWgpL72rKCEeSjGidu/ZFESlr7mlrvRsHyIVgMwoeFTFIiqfdn5G61g7qyzYqhS0ZQF1P1DXGRCGZOeLzeEKYyp20HHpvqqfM+8GqvaXfUW7+IDOJUHd/AAAbO4Gz1xU7yl5n8n7TqtcuzeR2ZY5ediz7TZkVvub/soyy7rjZLVKPYZrbudW2Cs2bz4KDosJyeTgn/3jb/WUnwfvuab+268IEXL5IjQhgi+84ET/b/z3B974OGSk2JnAGU/AwWBiYuL9nZ2db8RkyQWTZ00p4UVG6kj0FVH8CfQqA0uMZGQVEe4gSYP2EyBk5tQZcU6kpKV4iO+bKnzCFJJ7ej8MGYdKQA+oGDUfq8QRyGAQVJGBloBcNxYIFQNRr0Tza386M+SI5lfXm57ciRkGApI3mfKpulWjZ51PRIvQIa0/Yrky2UMrGVv601cStQJlMl4k5TZ6M6v8wShdmR49k0W5Nmifs0f06plstIy4HZhuY0rwdBlJP2VkHgibS+RIwpT2L9kuljImvxiSKqQ5A0K8Mu0IQKwY2EbnzBwlpttS1zOTE5R1fGj9a+LI5C9Nqo0s2d9ou2ffOaBcyV5eruNg9m/Zh9N95NR3JEmo/TlInUimI5qmVGDNKKy/tLta+m9wWCxIWvnN7/lOqfOiqz579CC+RGypwALBQSL+14f+Xrgxdxh+YufrWR3OMNwcjrMEMQOck42hKIrTUSjZ74CCrkih4si+nwlBCAq2PQGEbKjfoK0YeuUDynklzMxTUEtR6TbRag6BOrkUdT6MGTpTIl1WPclUCr92pcBIXpn5z1PzCZjWwSZ2qnhUTky8pzPFy5uWAiIUCaiC1EpUfihJ1HVi2ISMy5BIJjf80MsnVZ4RLLePHD6DMV2YhJUFgy4zVqU3s1fIMmt5J0atU6xOgnNUBSjFipQ+0L5jEwGdH5Ajf2t+hioHWfXEaGIG9nJpM89DkUQm6w2suSGm/LRTmB5oCB+QWp8jed0WKOOx3hZaF0z2MJa2KX0vNJFGs9pLzm5pK7SpVdIm6iqzCmLKg1mbXcaBQv4YAopWWWIiN8QcnPSsIVCb5YlNCPMT0/VN4LCYkDSut+zi1x86HL8kTIVauu8ysjhsxPGpSXjRodaRV8BZgCMcZwnValW4r7p8XykwZlk/DZj1PVUgSoCaURXKe3oiI4AxCUulo2MjTmpFGDB7TwlTqSe0DhDEgwpdqWCU2mVoxB6AuUeVn5aHlnlDfokRLCn/ROSApGJN7BTZIpM605DyP1oPoEgN6DwmfxKtrEggaOWfREk3oNB1ZiiRyZIpgzHumMIzNHVF86MUvKksRtqP6Xg0R2NzKEx5PyZkxqhXtFIzD5mmpJN71agcUP0m1iEGoE4n1VVINjyjJ8zqOkNVnczMhyAdlXYHanmzLGnSOmOsaqajGJKLdl+TcSAzE6BxjgpEJNWi6kJZe2ifpB+5LJW+I4ZKmsLoKUgyb1rBow6VthYzpDItLtN1rFclkckq+l0ibUDjM6FUELv9GRES0hCSNPhMHWF0SfcmRDzdW+iwALF950eKs1PNn2pFnGT6EEVM2DZiCEWv8iCenYm9/hVD2+AswBGOs4RWq5Xnf8pSqhn1RV9t8Z7HVFBgu75QQldfsAdFWmBp/y0DcwolA3p0dZICot7NENA263pU8ApajHIjLjQ8QfQgY3VBko80QNYrrxSiHg17phzJv7EJpWO0FLAiGKC1v54S6ZmUaXqqHhhVciJ9uXGa0p76OnpAtAVQC0ryL6JVGrR0qKwDpWxlPpGQEUZndTLCeUi9ZcsBHrEgMaJsmSEl1OLFDCWy2lW3ECprgSEb2kohwxhLg1GntLuyjFpKFaTpX2lXRcuCQfSjfAZ1XgX0cTdM5ltZx9R9RbAVCQM0HR9Q7sALbSRAXY4pKdKVhRbpiG1GkLrkxCcGS7kbggCajKl2izVZo6Qx1qQFSaXpljY8wOScqXdWBzZ71WSLwUikViLQ/k6o9vRIu6VnNW285ZaDRXBYNFi+5IV9XUu6L/BYYuNi6anUiRxPRW7E/+RhzQ033JmDMwxHOM4Spqene/mfgTiWgkkK/MT/jWgHJisQlJg33xUQgCpdas5GqqwzZvD0EtCTJqmcQkIVrNGuVq4IdIMwsHNkKQ/tzsj2MkbpiLS2KGELSEa6WouDOiFVn+shnzWkQ8ZBJoAg1UVtxADArhYjoJFKdSq4ZcaQalpm3DjYViPEQqX+qijlSF9fYnQQi8QKY7SLIiXKFB9LgpOuKrHndJi8MJ11m3wC2BulwZzQrananNnzAIDZip0RJcy0NQKM8pW/Y2nhM5uvGeWsiLYsnp6TYNGmOaxFVnmZmuCroNwysk+TfqYVN8Lc13QdmJIiSc/0MeLaYjRlkG4LSlZIXm32IQkOuS4TYPpZU6d2ZmTasYmf6XcRIGvJMs+mbyFL361l0/G+HnBYNJh85NYNzRj6xPZPyZvDB1ScEItzL7jbnEtU3u71KbissayxHM4wHOE4S2i1oJ//6U5/EU0nd7ZUG0DJH5a6YFrRSaVBxJ1SIqmwpMo2FXBqxKjnXCgtTJS5JXi0BkovWe4UeV8JXyWAaZmQxNlOkkyxqSJVgjRVfCyjQYyQpg/oWsBMWdQzzNRPqviZNs+3aRcZW1bpplWlyA7TFxmSkW1bTtU3lvlumIUiWJrHACGAAKQYaBdNtpFNyEgdKAXEsL3WCNGw6lfNL7HilB9G1RYhSHLeCZI6tlM0ljRtYVB5AFntpI/TfGlnAgLpdybbdJJvykGZrXCV9Ucp77ZiMbA9P4TAMtJOqs/QttSE3NS1ps5o8qrrSL3TsZ0PpsOncShrJMm+kRAkr0jaBk3ztCHzemVqMPuXljlBz+RkbQk4LBqs3PojV9SnoSK2m+TmDRZxxiH2O+KWDS9M92jCiZPR4Oizr94KZxiOcJwljI8fFy4VtXWwVJm2cFBfbYMHVZAmkPacI3EWEGJiy5BsAkBcFNohYY0ikRmJhinzoFknikPlx6zF0ORBM5fsPgKnAZGDatUAAyLA9RHzSsllnhNfYtRlU4rSfBhRrrZlh+l6BTOiFH+T3ZaU8iRTAFUdZ3zspomkItLXtXaWaVDlBJoM6kGrUo5glIbyPpmWMH0DdY2TNpX/6HbKALMKmChWZTWBNgKI1k/T6iKcR1wySNxEJm5rl0tddtNbdN8iGtqTdzVpIco0RlN2oo+t/qrbVDWystLxQR5mdLDZXt7k3OSfpGNmXqdeQIusmMrWXDXjDlOd3LjJULeXDkFefVCWUSD59KxqBCtRYBbZo+XQ+ZH1IccOniSExagWdYPDooDYd6NnddfFrdkWhJxkRCB2uwYQRCMM+UBY/q1FzJ+aia+AMwxHOM4SXvrSlwqy4WnBK69TgadFmhJ+VIogZAQ9UVBIyAYQpUkEDmbiUtcU79BCE6m5nOmVI9mJZ0Zh2ixCWwOSk7gyAhipwwWg3T4CRtlpRYp2aKKoWaYQZgmrrBRVVpIIIqkAKXzR1JrRMzqT+iGt0s2eFWDqSpIgQy8YcYuARQQsc7nOmElBExVGSYSqAQQ9cpaqBg1D0ctWta5SSl0SSlW/KJey0tG4VXDlKkGy0kXFSzum4g6IFhmwA5iJ0kyGtd4DBlZfzkRt9T26Oyt9IVQ8jGX6J+lBeoIr0y1hUsq8IOmCIaYbC/WLBqZi6TX1fqKaTE0sSrK+mdX4qu3S33pehupHGYsXdSjpXFrLqVG3gemDmfrR/UdF2m5/5M/4jUa9Cg6LAns6vzd06hhcCV4AUWrNSAiH+C6mbnDiwZoRYK3hQdhgl152ww1ndB6HIxxnCevWrQuarTCtb60gMkpLzVPI2lWtR6g2TJWSnvRJlJqO0rAPIhsZETpgm9PnludkRA+WgEyeYlQvG6sEktKlxAV1/hgpMxX9RneasTOtD6r45jTLk7jMd2njQFoupb6JMks1BWTkuiyceYZlaogu922bh4CUlCCxZFBLC5ols2RkrbsCI4pT739BNbMZKbdpkOQRRYAYzKVhrLW2KAkNtmtz6u4wFrZUydNl3qoplOKlu5Yq0mHSA8I6gHZG0naGNlhzXYDJvKIOr5Q1m6tOGAkny530jGy76PRpvLoEOk7MvDsIxHVHimTFRoiKNZ8GSJkAbJcRA+JqZKSuYA6CB7qeSGgrdkM6SL3IZCfqELz8R186AA6LAss3brxyZjpaFmvuzJLjI8QgQhCOOAIWcrNHM0QYn2QbRobfckbb3hGOswc/CAJjBGUZMYZZXcDaIrCICRihqb6Tn1Z4o2doIEZGxhLSZcHitFNirLJqlAY1xWaFmR6pauGLQO3CGTVpZ1KUXw+lsV3AA5BqY4SwZdU/zKl0s3mlikCZ6w1zogGlEpXan+lrNJdSgcgE4rbxs1SaagTOaKaQ7PtF7tm+FVN+Wf3mXA1mRUfLp/Q4PcuFTkw11Kv9o5AYqlQHJboOdA20dVzdnwFpeEJqVERM1h2D9s6rU6cZotNhDQnMBLKIArlo7tF3JJMlWonK9WAvpUa9uolmW6VIo9CkmFjesm81I4lZaYAdJ2RKh+obs99zevKsCY9zpGrIGCNm1vps6HV35EbAYVFgbKx+TQzJZgxxssIwNu9AJF0rkSQgUw0YqiwZuAbOIBzhOHsIELUbnlmqQiuZOf4muloKrGw4BSU7PGzX0XLkRtWfFtTkq7FyywmUJgb6JKgRsCWgtXJkJHtGSZqoGBlNsTkmvdljMWJ51olhRpW3pyGLiNSSQiOSLhHiJrLPljDPWD5zPXLNpsl00XRdkXCozfKZZ5lNGERdeIxZXUHEppeJAhmxg1RDTI1+M1kidWbrUVVmtK9b7UAJjEnDZN2wCN1NhQ5OTmMwmVELVMzx7hnVqRSdIh0ZGJcULZNMVM/jaesJ1IBg6oAZ64y2fpiaB1NPaaYZ2tdpCjZBoTWbmStC+pIJmvY91f+024yBsazQMgNSj41ZfaIKx0xeVN6B9HoalFaSTYdpn+V90PdF9faCw4LHj//m57q9fOfzmmHyysQRxl76rpqtDdLXSRyKiXGrBX59JnwenEE4wnGWEEVRzmNmM2hjTicTEbUEAaCj3VjHYoReKm/QhJV3kSp6S9BIRYNGUKUkQ6oQIqvUSEuNmEALSXPPcsOYLBBFqspDTez2CBCpUqGWEz1JUwlc6ps2dUGNAGZTJ/UXrbyhTC87BSDlGoxGq0cAeoQrW8mzKtW0nlL+inSA3jsCtEUjVXJoEkdKAUiN6TkqhPDQPoF2nVjalRafqbKkigiRPA+m7RBI/sgom8lypHM40jRjzUpVbTLSdmTJLTNWCEOGqPJG076g+g5x06nyEKsay5IxqkmZIXbKAoaZuGg6NH1QbZSpE6QuD8vKBRb5Si1Xss3VuwFgzc2yOKdsYyRzdHS4bO5IOyueTwkPtVBmXkeAbF0h2tf0L5t+yC9lcFjw6Nl87XMnG7Ap5kKfkw4vir3EohHLifXMFr4YNmLILxm88Kr3fKcEZwiOcJwl+NyqZUQSoFH6mBHEp4c12mLtjxghq4KZ0Zc1IrJitKeipf5sNSKdwzitiEdymVCIRIhKhYSG0RCHhRHUWvjaozozcVAxBEZyafJsF8/UqlCIsVKGUp6raNJ0iCKjWULjy2+rTyTFoYUgilSb6bPuGEYUTyZOZYdPN+FBq65TnkOULKPtp9ZspNHEgGZBBgLYk3itWjZZp/uooKaxlkVBEQzU0ZDGy0LNhSDJMpK+WiWUFgUpI6VRZIiSUbZmFoekZgysOUVWmUVePExXcOg+MMfLAiaP1uRLWgeyvEgfZaZPqmvGEmc6itkLI1NVZFIvEgKpGEQajbKEmNpTlaIGAaYZTJ/TfYha5pjOLckQozf1NdL982DVhMNCRO8FfS89NRHmQy4iGjEysRolIRyWjGLmXRH7HQaw1n/wvmXqLjzDcITj7GG2FYYtI5Hmlt1AR0YAWtgbAS5XViRCTQqh0/YLqXCk7azdhdGuXbXsozJc/CelkZFZjORPKWym53CogjAlJWUSdpkJOdHKiSptJHkk8cmcxvQes+Un6kJkagfJn8SPoZKnBVbuGKPVkPiztCtGjmyNoiWCXmc/q1mh/TsDa3RsRr7GBQLkX6rsyGYYOr/U6KEsZWoah6d0l2xPlu1vQEfoDEhTWvMDVNSq2ImClTtxmkm0UokxZgiETi79zxMf5V5IEvJ0i7GsQmcAyNr7umUjZJTPECZG5s4YJUzaVPdNZvXtWNYByvKYFDPEU/d9G9ZqcpapLzAb6ya9ijFr5ZVueYvdkO9WHYCec6XbhpR3rvOQ7GisH8WdO3e2V7TDgsGOP/lq16mTcI1YndJscLLR4p84PR8rGUio+XqQEnQ/QFbMC0s89PaMbrpARmML32cA7nj6s4QHdu8+umnNmqkojjssQacCMLDcEsp+SkSmUSgAliJS0kWdAAo0dkVY1EhPu1/QCFYA7U/XTyqBlWVFMRldqj0tCEHQcxGZKZQ6rRZlmnp0B7aZHORY1qxsNBJam/7BeiDNBn0dUCpLJCNiSFfI4OkELFEETNcZaImPWvgz3WLGTZRRDMhItUm1xMzyRmDEIsJSAkDjUtdpfm3lYSqYSSKU/NWrV2R+2RxSgigapXSQVBpTCh3Vs0g4h6kU1OGzrgpGqi29n26oKgkhqdr21UC2e9G0oxU1/arrQFYx0PcpzZsiLoTIkWF8tmuj1RkZWPSB9iuaCdUBzauW0iZG6gXlKFLlFg0lF7s80ncI7STNeyOvpH2RmWzqvml6p36X6MthXuhsQfVXnhZKal0BeaQ5OCwobN+5MxipXr9uYO0lv7HvULRRvHshpiYxKkNNr2LSY4no5fhLMxMHSy969juv/71ve9P77ntoTQH2f+hDb2jBMwRHOM4SbvvWtyY54Zi2JJVW3DC3kLNA9k2gIx59u10qe8msAzSuDiBK3NOcQT7PgGgaI9QZEVBaqLOEFQMakc8YEm1AC8Z0qZKtkxEsgoJzlDNrikHyF4GoGaXQADNK38hZRkagNDatcGOlxFHn1JjrjTk9BrVxmKkK1RZ0Uy8gZEI1k7KXIH3IWiViysuUUmTpdaV0GCUrgBYpSuemaPFBaERqmdJGEM1gsjVLCsSoMmNWvei8pnuqg16CKr57FvUCU2q7u1KOkVgFmLUwmcRg+p0iaJr4MNLVVB3I4IRTmXQ0BbLVsg6Ppv4Qoa0vWSuRWXv/lDxTFSq16EhiLrcLB+VDRaTkwbwnhnSSQQMDSdZVUzBdVtW/jCUK7fwAZPkEeY/s/KdVIFJObYbcqiMIh9ANITjMf/COtONdX1rSt+KK7azaswPz/o88diDuiDCxHoq31ZPiTA8JVP9Ol7Un4TwuKyKxUdTkifiavguv/vySK64e479vef21P/OFvd/4pxu3j44d5pavLAmlL/0PhCMcZwmlUinif1paGTLWrm6SDqBGS7bINN/I+IbqdfUMqlEvEWJq9ApmZKU2fgJUSq49z0q5p5Ew0mOVZYPZYankRYAs6aBWGyM0WabHoqU19ItB0iEymyRHrCVEIVkWH1n3LCuk9R8EsFwnoEeYOi40diY2h3k/Td+et5KWFXU9evKGrn+VaaU4wSZmunkQrfammdfbcpsm0spIkw46k5EoyDSMvIxm5EMVK3WXWatl6HA/ThOnE0XTYhmVDwAWwdAKndYJrbuYZtmQGZYpRiz70pzaFgyZoHdYWzmJDVG7wozFjRJ3HYEiEYSoMdrBxR8PSF8mjEHnyc5Rmlamieyi6H5A3wvIvMeSyqRtJ8tpW1AYtNEQTLKbA+dunw+wRaOEOM33lb/+qUpxxbJlFzzrWZfXvtj8kcbWl14z04BlUxPgN+sh7wpe7CcPi7WLsqcT0czoi4f6ope+/l48O86/Pw4DMcTX5ysd16964ZsOH/TCu274zO/eUZus33X0wa/d8+zyd48+VQLiCMdZQqFQEKOFUIsUIo8AlFpWCtXMpTCSyoQzMMrCkBYpyBjqyYGMAZgDu5TeQmuSvFHsTCsdSom0IpLkRVkWLLOtyhERbFq+Ii2fCu0BUAVD4lAPsGwGpURnoNZ3UMlr55pU4pzEQytWXbdILe5tzxmChzp62h7KbUXbUmdd6yS0otN/pQtAtY2VpI4oGytR4FZ/MkrUcEL5LOlTSNI2D6s6RTC8h+aHlBjbeI/JI0M7NFN0wihaTctUf2tze4Gt3ykZzFa+blQaJr1mWw2Isid9hL4j6rcmx0Qo6/5MaoqqbnMuiimn7ZhA8izSS6a7tnMa7ZbMCAArcFvd6TjRes0wE7mOG/R70XX4cLJSZRYczhV0w3Kl7j2ce8lAtdp1Qa5YvvAPvgmXbnnVjstmJmHVsQNhTz3KJxNCRY/3EaLA91mLkxKU8+CBTlQGsKxs+lTxVBAkQNFjubFLHC7rcbtHcxrYdAzDEfrD/NbL80GpNfys64/tD6+/9cf/6BW3esWeb/dXj971oTds+4GuF0c4zhLy+bxojBpSiQX2CEV/qK8ZjSy1lQpVDQyIvcxSjMYUTMIB6LEcHaQbZWdGdgi28gSSX1MAtJOWklORC0YVBPkrT6GAOeQkLWTyXZ9az4y6AE06wC6//k4ICaRmc0VSxMQpQ2ZM+LbEtXtDXbHJICU9TJfa5Ju2tO0yoDMW6FWpwtAqbBqCmvI91qY50PgISD2jrimg5QVa5LScmisAqQbdsG0F0qVGoHY3M68EyMjfZBMtxYzZ/FsJoE4a25gNpJ1CTfpltIRyroNk1MotoTKBMfFfg+rzoMmz1cZouod9uBspEjCbmEKGF+iMmZdR1x314ZDulzWe2UTGNBJD0r/JdaT1puZ20TSAMidmZxuhv9E43MW/nQSHcwl85+fxoqk4evuQ51/JrXhLoxBK+/fGSccVIkAsdRULXX0G6VkpseAcHqidnYm9EqhoSv4yRqyvaX9I1xfIU3rEuxqzZH4z5x0R72vcP+OxZgNyRx+LR3kGfqqwdMtP5QKu1zpHvnX9zrt+/T92XrYb5lYZCRzhOEvwPE+MFh7XlEIKetUqShQp1okApoNkiATL6EWEjMxAs5JBmdK17CfaRAk8qjCVoKUdFOhjdE4HEOFMdGdqwoWMZcVoTq3jwAhyy7Q8h2/bJhumroDOA9DOdhk5rV3GgFpLqDxH6x+TT5W4IlDKLaXbAKWCBdBuMpo7RuJS7hhLr1jtygCsarQ1TtvbizQctrWbKRPT1hzj2jBgZLKpCguWcs9oMGJO002KTCt9ln0OaFkQ6EoaM1dG3UWi5Jksj2p4Yk0zJgar3+lYbL9BKkgh3VhNt5gkJHQOBCN1ZpVTRZWJF7MvSRrIetGyz9LsIqkhq9qspich9Wth917p6ErKZ1QM6f06bUXq7LLYPS2p9GLv0tEiOJwrJC39+vc9sqmRgxvHj7Ah0VoRNzn4HosTmpmQgWTDPS/5oFzGHqt+h6Yrtb0jYMk7lO9IOosnvW7e2ES6Ji9Kstox2Yc6xiBIyW44wT8IpfpJfFH/pks//5PvvPOFn/0/246crmDOT3eWcPvttwsLxyGMNa2wVKLWEkiEXwKWiQmNIlQhpNDMjsASHReDdkerUZ+lHGV0DDEj67RhnXzSJY+ohToqxgCghbeJhBod2ovD9CfNF2omooSmctkY/dIuJBnLzAzQtZo+GyPNh1o1omsorRdG6ogGkNcYNY8zuoTTECZd3yq/UpGr/Mkq0lb/JIhcSooR2tYlVItGM6rAMkeB6TJg1zlaZUy/evSSMs0zIHXNdF/QbS1GSiIvqFmALJecLKpH27KctGy0HWjEKkdMLRlN78dyOW2ypX4SBMnoPXUPGjKl6oa0vH5nkLSFqFczCSROBXT6LH1XZDqacjPzi+5MSusdrLSIK0hO8DWboEHmw2QTo64rkKSfkXdbp6DrQL8etIsTtSJbDYEs31X1T+pdkT1dbhOn6oMTsxi84+1vOaOHeDk8IZD7Ubye1WvecfJIPOR54vWII8GbGy30GhF4jVb6aSYnvjJoRSzdohyU/FFRyfdUfuh/agAEsv8mCUgrhz5rBcn7nMQRC/MJN3gkZhTwuGklyEHsB144dhQ3DT7rsjc+UcEc4ThLkJNrDnrpMjgGaBNPIz6pwKbqX2tDLfOYpT2lYGdUGRtftOIGqIWU2jCKGYFjyymTNyWfrbwpwZfeSBV7uhdnLHNjJopKAQxGGyb5J7IVrQzoEhvdz2i2GFBZrp5XwtkoYem/Z+kqEyp+qVhX+1PI0NL1IpUugn5Sb3Al/xpZjzYJA2aJeU9M/fbk3BdmRtLppl9G6aA6YUlXPspROalv1Q60UViGmugOkOYZmSFgSASRmtRp9QHICCxNusDMQdHtT2qR2aREnzIrg2uXmC4J6kqgB57RdhGGXWZNUEJCMOXjaPKbEjhmlVHXDy2UJFH6khS8saxXfYJrUoWmLUBXlRLYkG2UtF5Jx1T2B8VqGehmAf1SAnn/aDvIvkgHGKoPIX1JSa3GzLSLRZLUs8DIuyTlCTJrkRv/myv6nttt9BziuvvzfbxvXy1aKSECIXphCJ7YuKvVQuk+kWehiJ29JJnWA4bMwEDIEU+2vZarzHRrJb/SzRNBHGNvZAzq3pg8I2SlkGnigJZUtom40BN7fMzOwMViae7pyuUIx1nE3r0Hj3LCERPvAijlqdkmIFHERgqncg3Jc+k3TSjUHS1cWLokj3maNOjWTiisrVx1xNTsLJUsZEfWYP/ENuKgSwJKAQPQROSTtjwkLMw8p7MEyvUDGeVku2N0DTHbP69uqheSWUohVQaKrDEw5CMNYF5UamVgJtda+SXHPsfaViFeSv5yIgRecl6Bzj9VwHTwj0q7k3PLzGRBJLkjJUPSLyzmIfOp65SRBFMLAiMzIpkpjVR+Wl2CIihMulUQ0CK2tBUVRH2EmG42JO6ntgazO5XIBpehydkOSZ0oi482OSXbgkmBadpMKUzVOag9kLa/VuKkrpjlumKZbRdl3QANI7OrJmBnqtJUspWBtmu6HpG1PU/fbUoVNLGhYUlnQSSEBug1Wh75HiCae7Sp5Ptqelbyyc2G6M5TOYeYFv/IV4e/FxiJuRSSVKTXMLFAmPZGS76pS5pzk48izeqGlPRkvKdiVIMG43RXtr5kkMbv5PgPsRomIfBRBEEeprbD7592/xZHOM4iGo2a8G21iHgwAt7QDdpPpOykAh2MgFVm2zYwe+sM5mVGO7bS1CbYOCNo1Y8YCZHBzCgMyMgejXmZTgA0NFpH6hlpp98SpAVHAHp0tzI665GnzAS16uhRZ6YQmdKSe0ynE+sMZGuSgUUQ5QheKb60fhmg/pG+ayGXBlGUnhurSGHMpQV/JxP3AUgLgCKaWgdoYoFgzwmRdIC2uXZD6dpP07MaByB7ZLo2r8qJZXRiMTBGRtEqeWO9QeLC0mQIILN0VNdW0qdafATWbEYJm/B9DwI/tYS1WjGErRavl0iacqX6jLNtkCbAtKBEy9rCSPk1ecKs9JX1x0i9SV6DzLQAM0WWxNC8oXYKqKM1Lheq/JmVrqkxek9XMGS3Z1fsimWsVypfbYMSkk56VbEz0Moi+4Sn25x2mPQWv9gBDucM/onmOG+OXWEkZkwwFBYHof9ZOqUieRtT8iFdIPIUWNPtTX/W74paOaaVA5GMqF4L9VLI91DJ4JS4ijW2YssdFPt7iMGUL3Yplact5Ms5mD4888WdO5kjHPMB+XzhFMjNdFR3UIwTKLtktvhTnYfOR6BK1HiYpQRJFjYhKFO/FjpxRtQxIILOzM1gxMevxCTZDkErWXVBzaCn+VIjYFRFUvM85J04w2pSwW/P0siUCtT8AWSmXPqPLgaCNRWXqbgkWdIEQJINKdyZLGMsXzitOjyTG50/VS9MpQeJNUmYF70klhCqZZ9/At7mPuT4G5nP+VAuBvyaGBdEEIp1bOnqs5SsAHW5MF0WU3oEyhoQiQqZw+1C/bbqjlbYkkAgfYYQPH1RkQgd0OQhMaumPg+VJfKH6UibUQg5XvbezjxUS0Fi6eHGYKgUPX4tgP6uHOS9Jg/alEVJ61FnQuZTJ42U+JmsMqtjE4Wr8s/sOUrW3BryFGriQEtDJpTSOUxGp+vCp68CISealxjXXoyxrvP0pgd0oEHJRKzIno4H5DsgQ8QMgCoG/SiCRaNY9v3UtiYAYNb15I2IYzeH49yB3XTTznDswe+/t7PPm641IeD91WOBsJayxMfC2523PPdiCOugtAxGCTnBZHJnbPbMb3+PVSLZPqMgB1XK7ZcMxzAVVmJRWI7fESeRis3C4tjzogi9QomxJSvg77rvfejf4AngVqmcRfh+IFaqyLXKZDyvNbMUTMkXhKx9lOhJ/Uh6jUwdU85Ya1gUy75nKwfliogB9E6WaryN1PSLarMqNJId0SgvMKQDAMjcEgQrQaohQJEdtLWFJjxoghKLAtgxQaZ2DDGRJCYNa69AQKR1RRtBhmfYlhDKvCHJY2ruh4TJJaP0OIRSsSBmksO+ffvg9jvugO8/shfGx8agq6cLVi5fARdvvRC2bN7C4/BhcrYpJDuPJYDUERqbtidK27AcWeeMXJc/0TA7UJYgq2qAjtRl9GjKjYzUE3kckSRHR9sIRi1LiwFDua+Kxy0XnFT5vGQDXXmYmJiG//yfb8KuXQ/A3j2PQq1eg6GhIVh1wSq4YttlcOkll0KZxz01g9I3jIYJSMEZo92HtJ0ls8eEKW8qNHX+tUInrg2LsZiCIXEzmfhoj2aZvogk/jRuTdD1+4r6t/VyynbTy4T5u8qYZ7Kl3luW6aftXdT0T1XeWH8zvn1aDvX66VDmYd4TK+BwrpA0xcfevv7mN39u+hVhT+WPOIHYxK2jpfo07xLCb8v7SJS+F0pkpC2Z7IAnVkGKfTgYMLoCDUxfNdJEvWuM9pPUX0OkiDCuiCBczCXzR0rc/pUL2BQXdQ96Rf+e8QNHvnL7HV/4j7vSbdCp8LfgCMdZRIuFdd4KDZthZJQD2JYBC1L5M62nGZGZap6BJAxg5jaYgbEUetjGc7RrmZISRDtPyTe0CYJlqs9mVcedUewqbqa6vk4G0IqICH5JiNTrwki57FcD2hU2A1tvq+AqmOQ3msRZrwspIFMEyyg/n6VKAuIWt16UoFarwZ//xXvgQx/6ezh86EDiRtHZ4s/39PbCT/3UDvit3/4tWLdmDdQbYUJWElkBdrqUECiXArlCqob0pWxdkPB6iTQY4qJXTZG+BJl5Ksyzq8I6oE/2G09+EYRBjODLBT9xnXzzW9+Bd77jnXDrrd/mI7D2nbI7u7pgx6t+mod5B6xeuQLqTWFjSgWqEJixOtEDMXOwB1GtSRswQr6y9zJdAmj/A92vdHmZXX90fxDbZYLZnJB4Tfj2t41At6maxO3RyyQTTL6jaJYhq1uQ6RNg/1Bd3Xpf2kphX+P1PwAO5xJJ07z3J6pfuf6tn7+lc8WzLmyMn1rWv3bdxZAPLm80YWR2WuwsGlZDDIRFgwWc6BeCpDsnhg8vMUgwyEoDSoCTK9pCzVIxhOlOHGLVi1gJI6wmIt5KrzdTKsGj3CB519hjD93mdw7dMfbIV75/09+8cjqb7ycqlMNZwqOPHl6+evXQ17l/X5zGFwszmceUXx4kSZBCQgt3OQIFY6I121hTesGIZlEPE6FIlJU96qPmY8V5UZMbo+yNxDbbfTOwZ8QjsdsQ5Ud6GSOiuF2oGlJA82dyB1ZOUysLSYqGooHlb10kMKSLnkFiP0LVCL1K88RH8fwlF6bJQqEAhw4fhdf9/M/D1772Feka8PSci3QQkf4WJGTJ0qXwwQ/+PfzY9T8KzVYIYkaYsHVw66T0x9Jqk3MtLIJGatHY7Q2JUs9LBsUA20oEhJCaZjOkimmSY9oSpWAS/SGW38Wk2NQykV4X3wP+z0c/9lH49V97I8zMTCd1kUYh607Gq+pnZNkK+H8f+xhs3/4caHApx5IRnFzqF6M57t0z9aL/MmnJYJRs2P3MOKpoj6X0wbYAGQXOJBlMr3s07iz51tfIlVjmT72zsemHTOcddVR6/MEIKVY5ZKaJtUWLQncFRvz4RL6QV0MTI1QuPVM5xQJjtdrs+4b7q78JT6A8HM445lTe173pS4XmxJ5q54qr1/VsvWRTfTK+MAy9K3gfXYch6xGrWZiXnKTChQr6cdrTSGyoYxXEIj2tOV0vhhFjrTD2msJhk2fcKg+TxRzelsvjV0/c+u/fygW1B67s2z09x5bmp81vNoDDWcK+U6d6lnd1fTmM4ishsVpywuEZRa0VpuwPZlKhaUO1lFWpfCPgaFOqODKmX6mgkZAJZSZHtNU5jcq6zJjZEyljrlPUx2g9Eo9FIiDzjebRxGdM9jK0FZ+MTZKh7MCOKmt5Sd8wipiqo3bVBIzmk0mOl4aJ5dHOgGK+Rh4Oc7LxkuteAvfu+h4U8nnI8Te1GUbQ4qN6tVxXzOXI5XJJbMISUiqV4bOf+zy85MUvhEazxcPxZyIvISRCwXkyA8nSM7lSQ2eLUQtI6gZAK8+6KkgNZGhbhtxKDQSKyDJiVaHLn1UFqud8TTpSC0aRl//Tn/0svObVr4ZmvQ6VchlaXAqKj9p7Qx1Jnw+ChJxM8foY6O2DL335Rth2xTbudmkma+5aodlfIKmLpB7sftN+totqSwDTWWldmB4GMLeEZBnRKKezglo/omOk1Sn7iDKpmInNie8d7EnQ8jrY17W1BVGvsFHrZec2YCnmQMsvSYauE0M6TN0gGNeiKaTIcaHIvKnxU/+yfOQNrwX4VAQO8x47fu1/qsVLt62cPHRwVXV4/etnQ/hxMZpKyTp6mJkgmvQCBon7N/lP7PUhlsNwqlLpZQ/wF+6bM4dP3uN7jdv2PPju++/60IeekRNjGTicNRw4cKA0MjL6mSiKr0uXASDThCMJIclFTEYhyPToCgCAnno6tzuDEWLBrO3J6WoRJIJNj/XUEjq99p8MuYgiQ2MmaKMaJqNABtLZOfJZf3r6S4fJjhqJYKcuHaae0lVi7lFfpalfQjZ0YcycGUOVDDVCu2r1PbWqopDjKoO7U3721a+Bz3z6U1y5VpK5HGGjIXbgs54XT4olZAEnHblCEaamp2D5yHL49q23wMjoMEzPxulmO7E+By2diOrJjbs8kjdFstAUndKmtmLCXCRM9jrND2UIL0OyVGhCTNL+ImPgGQuSPlPn5KsMDz+yG577nOfCsaOHoVIqJqQjWTKcqQvR9X1+PccLmOPE41SzCRdfeAl87X++Dv193TA7WwdhLuYDLl0W3wNJvKR/WvnDVL5wrpKn7QVkNYlaKoyauNnWHNqlVDRIKpJl6t6QAfU22TXuqePp1RwlSRKzfR/bSBCZ35Epk8mobE8k9FK7ykBbN5C0s03L1FyXJIY4yDE/YNHXfu8df/uj73///2qAw4LCi/7se5Wujgv/o9aC5/uCr6cToDzZ5UH9EbonSGV4nHowmZ+PZ75+YP83f/pbf/zSE3AG4FapnEV8+MMfbnB///FktxSlzLXUoupasQQlXck9Oupsg4yPUbKRjqXQjh0sGyuYEZ+eaMmIVCWKFm05KvMq84vphEW96QwhA2gFRzszjFnkJCVbaD0DAHqEme6KiqbIupT2aNFyGBHBrEaRSbbVejA0ZCNdCstMOCsf6f0cN1AFLOS+TcZH85+Hz332c4nboF6vQZM7WKMM2RAQrS4mTbGwBXFtFqp+APsP7Yd37Xx3oiBY4lRJV6+Q3BqXR6ba2sBssoGyrtXqJiF39BbIqFZpMMlmxCgHJalpByL9i1YagiCJ3Q4hKCbX/u+f/mlCNkrc4RtyK49wtQTitkkq6daiLgLZT8XwqcjdUt+797vwJ//nT9J4vVxSI7GcKZ0lTACkHWWONJXV3VupVEaWYqf9OyakTS8HlCFiEi/KDZWASmwkH1LXqpemlSv7FgPQqwnkRFa1ikBvbiaf1FuQAGommPZTlTadDA06/6o9VTzGUkKuqbCAxBJkyqZyK5YwV0pB7//6X68ugMOCw1f+v4tnKt3sM2EciQUtzJZFamWklo7JNCneB3zuNonzufj9Z4psCDjCcRYh/F68A8wkPxBZVoxCm1CLZYh29ZKhJyCHLkYwolLBNDyzNBVdfo+W5GRGuSEZf0nTrpWnrBJEhGz3Zkr4QibTaPLDdPRIJGD60ZMlFTHJMC6tBMnKFpqLtDrI8BSgTasyXT6TQV2v8mNcLaJdQijmuAuEj8o/8pF/TKwauVyQ7AqY7AyYiTvdzZSZAWqUThQV1z7zmU/Bvfc+yIU8d05gaFwGTFkCpCKzNYjOn72KIVvJJBNzMQl50wMkJW1/npEvOhu6r2LiOipya8+DDz0MN37pi0nQmJMNRkbwog58QjQ8Zhwbos5Q+ow+/elPwKEjx8ELOP2KwCxhJfnSE6dp7HTkLuPW9SQfUO8B6j2bQXN/PQlb3ct0FdUDWEziBdDlAEVUAUnfphQw/Wv2UaFtSC1WSF4I9RizGKiaZ8WsCa2M9FkC+g6r90qlhSa+GE05ebTlPccfcuepLFC0jj5+R74QTIZxcuS8Rb7p4E5YHcVqlxYf5+R8dmhsz75b4AzCEY6zDcQwFYjyTU/A1G8p6OToWo5czIjJiN2sMpzD9EAgR0aIOvp0NGUUtBwU6dj1zGVqhTFi0cSq+7AUuczwASThUpsOknLIuLysu8VYK/TDWpAzTTqoJcQ8CWZ0qOvFZFJZfMyqDgAyPDYKgMUmnCqQzmQsFaQ4RyCAffv2w8MPPZjc8Tw/3es3U/Pqk+gy+ZKLEX3k++BzV8L4qTH49re/JZVknBAM5TrwPNnSakSSrLlX83cYqS25fbGVV6b1p7ZsgOpTxngvrf1WURmpt6TWZLuZtkVQo2gxvdPj3VpYMO6641Zu3TiaxBkLS04U6c2JVPOrbeRR1qYQeGKTtKiVzgE5cuwY3HP33VAMhD24CemqlZRk6AUzVllUnpT1BnSn1hMnAbWLUmtWBEJkGGkzQ1aUgZG+M5Rrae4r56TYtkQG5iwaWalWfBmSQF5l5fZIXZ/mfVFhzYZghKiY0YZ+1pTI5EnNw9JzeMzbA+rd4a6/XAX73CrGBYpjD3zm+x3dsDcKU5swMEYkZfo3mTAsrJOR2I2SW20LeOt//J8Lj8MZhCMcZxn8dT+QfEGqhtBIsPRm8mH6xC00oysVj5Ab5H6bAEzENEsPxQIjY+l9NWdDCUJDf9BSKKajqjwoIc70X0pDtCuFGSGJ1N1iuXLoa2AM34xUhxahRLMwqslJuiptlStGFbDNnWR9eMaCAoSDKAVJ9IcatCYmcfnqPPz9h+Hxx09yguCl8wSIS8cjnzTedN6HUKuCcITimEffT8Lf873vJY8GQT6ZRMmNJfw7S/yseoUHSJcIGPKg863KYBEG0Eo5lpsBpXszMG3aT59NY1ITMlPXirFMIdVFAKDOZoCktQRB4tYdls7Q2LN3fzLp1WN+YrUIkVIb0p6SGCQrUSBdShtFaRzNRh12fe+etIYjkjBpaYsmyHpPy0P7H2nQmHJLc1MXTW+WZPpLWm/qu10HCrotxGZe2vcFhICYN8cY7tR7ICkDSwmdp0tmOqQ6VFFNSFWWDZ1/+R1lPIzUkKeyy1Bv8qWIavLHYya7wMy5PSwpV75Wm3QWjgWKa4ZvmCqX4U7kbhUhPtKBgXw3ZKMn71/qDmViYOBX2X9DWw9/ZuEIx1kGb9vHuGAKMaOmkWo9fZkBXbFGoYQk1Tp6BKciIc5ZM3xSRMNYDaggNYrfjKB0VFLYqU2i9INKwynTPxgFQHKbCmS1vJNllLtMNXWhMLDMJKjyQMzRQJ6XghlUnaIRrmhpCabnwFqCWtETJdCBCn1M3A2qDtK5EGJEkBKFI4ePJCtO1BJYqtKsE1rlt0S5glG66gV8jFtKxCoOMaFUWEkCrgx8j5rrTTOpfKiJgWqzrCCxjKB1WBzEzCgZBEP6gKhdJpaxptsUp39Ty4p4Ui3R1RanDGEUrFeQlMBP6+X4ybH0Mr8QgzmgLgaj2MxOrun+QuqUStrDHx9/PJWLHj1cD8CsTkLtrgFmFDHdNE73bfWYl9Yi2r5EUh46twFJHzQkxLxLtGuadicpW++I2BNaLzMCTcOJDCB1IMvBUL0oxA6i2lG9C/q9lAQEQe8yHKv7McmYzhPTcVm3dTtDIQ6YO8BtgUJsLz6xb+LOXCkQvJIJaaUOXRM7BCero1hKZ0Nuri11+ZPHv/vAd+EMwxGOs4y874+1wqiRyl0z0koElDK5JjBm3VQPE2FIdagMC0S26DBKXkklr08DJGQAiYIEMjJkWcU7FxAIMSEjRmRaQWnlaBIxCl6N1BgRomBEty3GiYIg5bbOmqDpatKlIwFjYNc1DvbQFY0GVsoLAYiDJZn8lyjhKK3pIh9GJGQDpJIAZiwbpjqtUpjcm99i/kdqYVDLYI1aQ6q6ZD+I1DyCZEvjWG4wFqfbZoszW8SEsVjugJq4NdJPJFbQRGEymTOMxLLdOPmI55O9QORHnAVD+5LqO0aDq+3NRVnTGSDie7FYJKW1v6l6IIulQPdABlZP66xU0t8xedozJFBbm6xN5Yw1xVg8gPTQDNGCbL9HUl6zzFhb15jVU3R3SZ/1SN9hOl/KephxahA+rd5dzKQviQohQypBWk9IyqnIg/oYl4n81zB7O27dvuZd5cXJx/WmO09lAWNs3x0PlYrQEFTX98SmT0Bc3kwd2ZOMWwpVuLdx7LsPwRmG89GdZdx///1HN2/efCqM4krS3mrIrQUlM0P3BHJ0KhFLuaSELctqMZBkgsy9EGnEytTPjLDUkkppYSACT5MOYxUw+TPPacJCsg9EQFvlUhlQ+SQ/285qUQnoYjDjRlHRWomaikGZYURSXlUW+d0DMvKmioMoGgZG2SgLT7KJTizWmImzPwLYuGkD9PX3wYljxxPrhC+z51ktksajBtl6QqnJHCwfGeUuFB8a9TrPgtgu0Dc1klQ5im180klemNZYxMlFRyXHrRJn5jVucjvcbC1MGJBwzanpKWqJp2nnICE9AmsvWJlYV8ShbOlKJdTNpK0czHQNtWpFzVUQii8IcrB2/QZ9tk2MzHJ7GT2pSLmhzXROh3kFVO2DejCDzHMqT7IvMZUopj0ISb9M30HZqxjT7ikm84eqMwHovsloSrF5x0C9d7ofou7mVv5lHEheIM0lRDnUHA05D8yswmLkvWxHUkvG+sWHxkEJHBYsOpdv3M1Fw8FmDGuKgdgEnaUiUSsQQPUjn4O7v/z+10zCGYYjHGcZN9100zFOOE7yryOQsgOmd6JMQtBJcOkVD4wBNrmuBGmy3TER/JJAqI2QFBdhxASOQE30hpRQZZzKJQaW24fof7BmxoMWbok7hAo0NPEiI/kHsHmI9qvY41Q9EiQsKatk1CoYXUKpnDPyuU3Qqg3UUt2JugZ0PJhRHLKO4zgthXA7iJUpG9eth5XLV8Hxo8fazIWk2nXSVNaL+RnCEiFw8datyd8o5IpauCMwa35k6f4YMaYHxPHIuzryMDk5CZ/5zKfh4MFDUOFWAWElaYmdS/XKDg+8OeyYxsWR1mssh8fCyjEzMwujo6PwM69+DXRUyzA100r2ymCe6o9praTnhomRscddTEGS5y0XXgidXd0wMT6ezvUQOcDYIpFolyq95/npUlWefk9PL1x06TaoJ5wlXRqbEBPFIHVspg/aNauUsE0iNBmlnRQp/2BaSZtVWoaNGu4g+7pmqap7KhIth41gLItqtxtrsRYzs1vMOwQms/qpNB3z3tByExKk3jc05QfIOm/ByApJtNRcLUWgZFr5yZmxbnBYsNh337uPLb/sA7vjOFgjDJ+R1BjiHnerxGKulnD2VTo9qB04/iCcBTjCcZYxODgoNtJJmSSmQltN1hL/xraITIMBtF0lOl9bPFRg1Lt9SQGPAGazITTTPEA5RIh5NTP6QcMo9Ex9lY6OM6tNKVuQozYrDVBpA3EVmVGsyQuzrcCKbOitv83EPF12RHOdbualeZkiVKnyJtkBvZKBhmfUy65UZpz4QZvNMFHy1177PLj99ls5WQiTCkv9o2hcSaR61Cc5Y4n/FafG9vYtgWuesz11c4i8x4R0McL0mHTV8PvVah72HdgPr33Nz8O3b/5Gpm6fGXzpy1+Bf/roR6CjowMajWYyETTdkhBMwTB1MQlK0OSmly1bLoL16zbA7bfdwkdNecCwBcqKpx6jdZxMbUjEYLIfOidLLdh22TZYs2oFzDZi8IPUQaVm2xjDH2r9jJIAUOg2lz+068XqY2b6MyUOajUV031X3mGEf8iy036j+wyxHGrSrAmy+VcWxFhQNEGhxSERp8FtIssYENoi/6Lu68oyp0kJGKtL9l1OfsU6e0Gj3ugFhwULsTvoig/8yS4G3S+J1bFP4lh5ALnFk5hDxTwuwsZnZ6duh7MAN4fjLOPgwcQqLk6NTWSaR4RHu8qQgoSxucPQwRoDfcgWPSUy/WJGTkZ26VkMOn6kEy5Q0RE6gdQMvrQ/nGoRlEKP+j4YylEwiVcGMb5qRnyL6ZOeYgWIxvjBkiG1NckN9X+ZVTPiIbUqQ/5Vk+xQRaAnV5oJdEzWl7gdK+GersqUWWDpnAU+om+GaYW//hdeC/39A8mkT8aVbMtn2o8uGtts5SXj8LxkCW0cpSsbfuLHfgw2blwDk3WxpXkh3cobwVZKIMkGj7tYzHErxAz80ut+AW7+1k1cseeSuRO+WGbL4xZ/A/UJxCdItlRXH/E78IM0PAnnc7ONeL5QLCRnw3z+85+Bv3zPXyXWHKYdHKAJG6iNrIAlz7aaLejurMINN/xysvpHzB8JckHSOkmVp5vrWgRRqUixxXKz0YB8vgC/8ea3QLHA8wkNPQlWhdckDkFuCJZlAaqd0Lqg52XIPKu+o55TE6EZIRbpF1lyZlb1qH6rFDqdrySzpvtarNNjpm/JbKfvgn7ZkufplBW10sVcMF81l5J+QbV0HiWxT/8y3VgpsTcEXs1oNotl0HRySL56uULeuVQWOPK54NvFPAvjzKQ6xl8ET/ozqwHcP1gsnxULhyMcZxmXXDIgVkSOe2ZnitMAoe0mEuOo+sOMwFOmC326pzSvpqM9ywushZDqgHS0k3IGMqLS40t5KUlGCjXKEpgR5FoYKzKiskfyTueIpMVjhMyYf82BWco0nf6HmuzIsHKkBmBbF/QkVVIGQ5BkfuUMqrTOTOomnzIvDKVFKuAvbAAz9SZs3rQB3vH2d6ZLXsWLzBV6LA8fU9xGkY/EsiEUPCcmTU5Qlo0ug9/73f+dzocUSzPR10tuSVWlu5QK5cvjz3O75L333Qff+c63uUL2k/jEBNBkwiemh8NF8pNMbhXLVPmHu3H5h/+VAofFaoJpLCeeolyeGkOpmOqab33rm5xIhDxNP7Ueeen8F8nnQO1uKqpErJQRcb32tT8HP/tzr02sFWIFSsBJhMij2mRI1YX4oCA/hSK0kvwj/K/feAu8+EXPT06N9QUJ8tSmZLYrRm3kZuZTpIyVqRm7pLdr8iBbkZhJNMFIl1Ab7qxJvOkkoK0Dahm5aiHqfkOE7I4HRpmrHs1o59T7pCgiRZIHndwcFhxNLNScDaVMdFFV72b2Ow2yI6JN6qU1JMlegzfOxg1b5s1Oo2960/sKX/jv74xMN3HroZO1Fx58fGrHYyemX33w+OyOw4/XX/z4LF51133H19zwtrd17UR0ek3ixDc+tLvaC1Nq80C1WksRZUHofT++80NvGJ6FswDnUjnL2L59u5Czhy3lDWCLU6WQtT/ZzORXJlIVjoo2pe71KBTVjAckQyL5W5l4PRWRmZSp/cZK8mlzsJK7jJiJU0HKSIZQxqVGgzo+T5FsI5SVJYOIRkJcQAtnbbVp2xhDKiMqjxmQlZEMqOhnliJCM99DjXAZKScYi0eaR5SjUjC7zmO6quM33/wbsJ+br/7qL/8ieU5YDsAzeyso506yux8P32jVuHttKfy/j38Clq9cBnVOXPIBH+XHStXEug503pk5uCyKWnKFCCSuHLWHxVxIdLBw9TCjFAHI8lwaOLECxMnKFoF8Pi/nbqQliGMvdfuRh9RpsYKANTg5KRXy8Dd//X44NTYOX/zPzyf5zol4IpYO+ZlR+jEnTDOtZlKHv/RLvwJ/+Ac7kzNoxCoZj6Urd4TfJdYK36RtpmIwPclZvw+kEUmLy/6tfsn3RpF2TN8DpeQ1Dce031H3HpIo9Vuo8mJuEDINllvPkBtm3i9m3nm9pwaCnkeu37LYzOlijKSIVq/VZdACQacPmkCpd1TXiPScjo03YeumZV1w9mBV686dO73Lrn3RULFY3fbCqy/czm9smY3ggsmpuNvPCTaMOV9Wl+DLjXrcXLl6YPqv/8+fHOUd9Pu/i/jdr/zPd+9osfh71z9v28knSmsxo9FZPlKqwKGZE3EPt6yKt89PpYGQIShWr4sN974DZwmOcJxliFnBHPuiKIy5f5ppYYJmzwi0xzdaZdE3RCsKrdApKZDjc7lNeCpUqKeaKHc1MpRCiaaUjpxQP6RoDVXwTApHIGZj6sqRA3cZvyQnjBEyBEBHiCYlBtTvTLxKqib1ghn1LCaTH1TdGdLEPCBWdyOUmWkUK+3YZndgJvelEo5OpA187kIJIyjkc/Cev/hTWDLQB3/4R38Es7PpDvYedzUIF4YYvYsRv3KtXHbp5fB3H/w72LbtUmiEcTJpUpCTQGqAlAyotORpqYIDyDkU69dugKVDQ7Bn717o6qim8z/CFqhJgMyqqRQR+Q6SrOi9LGTNsGQHVY8Th/TMruc//4Vy9YyYwcktKbIAseppTBEa8VO4cxjUanXo5Hn6l3/9OOz8/XfDh//hgzA5OWHyIts/iYen09HRBb/1W2+D3/mdtyZp1RvNxM0Tx0znVVsFCOlO6keyA0ZWcmkd66mJzyY91OXUJZaKHwxRoOkw098ZIUoAhvCY+JnW7Rgrcq36JsiJpEwxHE3w03LIeFV7xGo1jHSFqH5H99lhJN9oiIU9R4PpKFn6D9D9YtoWxcl6FrvoclTg7EATgL/+6Gf7fuqlL3lR7PsvWdqTv4YbupYfOBkGjHm6XSP9NupMizMA862ZuDo9DUt5WbZyS90rr33OJfWCB3v3Hpm5iXnRV7/0tS/c9GuvfvU4UCGwyInHzX/7a+ObfuRX/75QCf4qrMdCvAizptj0DWu1yBteFdx96LbbvwZnCQwczjqOP35qx0Bv179whikOz2CMjKBtPzDoEReSORLUXUG3HkdUAk/6b6Uw0S4NoJYJCkaZCFBhREKAGqXTfRQYWUFivcbyrzp4S68EkUIcZJmsUZ/Ks5ba8gFLgGbu05JQfaCLJIWsXJaRXcGilbOUymiv79XlQlMJWpkp94oY3QuLQMDHXGLDrm9+69vwoQ99EG6/7Q44ePAAt17MJhaPgSVDsHrVKnjZy14Ov/IrN0BPdyfUW7Fpc2Rm1+0YrXkf4t/0xNhkv1EoFwP40o03wute+/Nw4sSZ2I2YwSt2/DT844f/HkrlSnpcvDhSUi/8NdYztTkXMCY3SYuTXVSLxfTo+dvv/C585MP/ALfdfntSH01OvHp7+2GEE6aLLr4IXv8LvwDbLt0KwtFc5xYSPyEkntw0jOn+as2VQLS0RfY7yPzY2hT1XcT28ur+DVmLmWwB2XcMiTGJMVIr6pu472XcjICGlJi3irpWkczBUu+YukPS0aQLTOdkchiBDOgk4lhbNY38UKMAulRZHt2UFFQIpaFe7+94u/4as8yKzxgsZf/I/lMXrF7W9XMthFfV67iWE1q/Vo/T0qgqSQlf4tGLYyUAlKxKF/slow5VX4nXMGYF3g+56yAuFtnDlTx8/p4Hxz9++abe+06Xl0WEpFzbd/5PcMHG7X9U44bY6ZNxPhKu1aoPnOffy2bhVf/8WvYgnKU6cITjHOA7t9/93Ksuv+SLnHBU+MvMXwv0zKZeabvr6RV6xIKWLzqmfmi1IgKJRqTDf1SjG7SFFpi0dG/TIykjWK1eQpSj1NT6mowNMrNFUoFKWQqANiln402FH6PR6qGkEbbmSTXoZCRSZUYmY0GjHEj6oNIC0JFklZYZLYKsx1RQp+Zvla+0xE0xCZQr2K5ius35/n0H4IH774cjR48kq1k2bN4Ma1avhmqlnLgNZmoh5NTuWWQpo2qXmBwSJqlWupW4OLskF0A578E99+yCT3/uc8mEzSpPQ0z6FEtt0/kcAMqilHzk7qNqjkoyJ8WjrcYtG9y9MTU1DevWrIGffc3PQLFUhompkD/rg5rnwICQPlDnvZh6iOVuI2HY5DcDqJaD5MqJE+Owb9+jnIDVE3fS8PAwdPC6EA/N1KNkkqmX7Cmi6huBLkk2fY4BWBYBsPinsowxYkkxjg5GaIWqi7Tt5QGu7Z2GEGgG7X1JbUvetgcIGBudcZtoGpyeIAsod5NVZEG+d7pb0kGETTqsviHLEWuzCWprF6i8kYEHaLeMyrBH6lITjg//wbvedYM4dBKeORjxw/HJT35pYMeO636TWzJef3IsHBLzn8Q28QkXUjIsWfhlKlwTIyADNCZP4I3VSj+mLqOc2Jxwv7AVwsBA7hS/8IkDR6ffd+HKjgfnytcigmKb7JV/efxFncsHX86bvvPI/Q/eXQ1yH//UO9eeADh7hMsRjnOAe+99aNuWLetvjKK4LxExXqopFckQSEe7CIBGCCnRmdwnAsrIRySEwSh5RpbvKaiGj9sUsR5XWf5ypdkt7sEsea+DxZlrNF5FoqiDRy3jtcLTb4rYyN9oMSSTFybLaiwhREiRclBzurGLE8ml7svJh0lNE3MDPThLXFB7WIggYTJHM4J8nnFCkFo8dB55Jhp8CFdrRBDxOMToP3FHeMwcSiYrQhMdaenAjAIMeIa4bIZi/vRe0dNJkCf70rcihKmaiCUlECnRSGM1524wY/OQ7SQUgtpUjZPqxNrhc2NuB7dv54N0iasoiiBotYY4y0Fsy+6l7iS1RWucJbDKrSEVJqLFBxAJsUVFwuWEBCQuQN2XFKkREcQmDsYsg4imz6odpZZGL02PEgRqPDPzK0DnVXlDtONSkkyWeQfNy5j+g4QUISGm6i1KLZ5ohU/jlaSCqfpSz1J5ksaJkn2xtG0TtjbUyz7yBwC/tJOxZ4pw6Or55Cc/6f/oj/3kj+fy/h+OTcQbwkismgjSBeHpSdqm2uluefJcEIZmM0P1jsSqHLEhVpqsprXMH/FYKww9MSG5r4uNHX185h++9K2v/9lv/+z1J0keFynpSIEpn0RyD+AsldnN4TgH4I2dHBaqXgi1CkO/VWgPqbQCxWyvMIJTCRxDF0BrYTWhTv6fxuMZskL9v+lPBoxshqVTmsuHrVLUWsyM6oytw/jSTddX6sRKWhcrTQ8yBZax2dnIMBVTSTp2Gpi+ZpZmMaQjW38e2E2CYNpE/VFnhohggVjyypnHdNhKLBKqGGnrBom1IJAXUC350AocLBIJZB4NUrMQS6VwvREmCp/5RgAnq2UilhztLgiQMKFqtz1TrqB0x9Bcsv2F3EVUKlERdbK1eSzu+8nzqqhKiau8EnqnrWwx8QuKbd/zYlMvntfZWgSzkJ7+mtpqAkh38EhtI8kck1iV3/QpnYbsEAyJu4n2QZCTkJlyI5g29hhYdNv0O+V+lHEg6V+MxK8IIEoKFJv+oogH0x2XxouGlKBZLcVkGGZ1Uasja3KkiQ0C0A6MDOVOucSaQ6JI95BB877JIsagSBlY758uKlNsiAWbPvUpmqmnA63YbnvwYN+61UvfA57/6hNjEe+5LOb9hPOGyPfA9C/hnvPMj7RaZUyxnLeTbMkuzh2Sc5HVtB+1g3BS3rR+xaIsP7WeeHHITYyHjkW9xXLlrW/5mZe/bPOqB9943VUbbwJTJQiLB7YUtV1kZ7WcjnCcAzQaLTGjcJq/EYOgFEEC+93WM+PbNCycppsY8W+ikuNDNYdBXjOjQ6I9IOteUSMprepBTfiz9KOlz23yYUZbhDiBXWQtgAGIBAQ96tIBVFzMmJlVCZl6tq38RpfYEhakYgK926imR4wSEVI26kzXpbBN03o+Q7rHplQs6XOeDIjavG7KGetKomlk8k/aV+Q7jL3ESqJXNyacNZbPpDuM+pLqKDKQ5oyUP/l4eiMg8V+6jbny9YNZZk3ntejf2H5ZK24y0VG4cxJ3SSD7DCb1IR7xCKHRX2SXN30PtAsrVd7/P3t/Am9rltUFgmt959z77pviRcSLMYcIMjPITHIgC9MGVJCEkmZosYtCUBRLlEYbraar7bKr0GoJS1u7S7qrG8SpQbQE9VcJFiUyipLMQ5FIJmRm5BQZw4uIN8/vvjucs1d9e6/pv79zAyIzI+BFvrMj7jvnfMMe1t57rf9ea+214UbYGnJck3+ARkunUVbWcR4zdinHGJaS8yOFfTfYCWpE3MGvBAlMMM9EYDz2bUSLKJpDUTOJ3/y8FKGcGwTgI2abdLcp/EiwDymBDYDeo5cuXWoboeiTSzGCT1+89pb77jr2T67t0NsvXV9UQFqMP8003ot2SoS8rzugCsdRNZ4a3GYb7oGYlOB1MTVI6nDEfVpMA1JsjTebD8vFXuHHnpY3v+mNb/yRqzfl//eLP/Pev/klX/K2GwSji9bpRUvr/cq/C+mhh+4/M358TFogAtD3wpRKmci/ZV5soIGdsQLTZ2PMuJB3AcjIrDumavm6cKS0bcd3gnIkhUWu0rgTFHGfsm7k9bBXgjl2AKhvz0ECSQNKpUCIoGBRIVcrOwGyHm76ce0ElZ636NvumZCgRrzdYvetOQNnyxuDtOBKTQiInjrrB+kNtqePLP+CpQazlBSmlGX41liyg9sWcPhaa0ZRSgxc2rOzdvIs20mRosgn8ZKe1mpxOMSIIeZAwgOBRkNfCPxh7Xeh6Kp99hgz3ulmsujBA+t2WrYttZzMiJP45BoBuEOx3O2uJamkgOumCd5CaTaIVb/osxGPhthAG4WfQCHoi5xAnTgqPvZgN5O4uiuqyTDuJIZnBN6K4S4Wfp0hb3+fvciYkxyDTGmh49EniLWFMm+C7z5n3BwFN72Jd169eniTPrkUYOO9H3zyD41g49+dvrD/9p3dUubzYYTMFR7IMMQpxX6AYfO6aPB0GCYgDLrAw+c3wGzvd2NNYAeQVyh5z2wpZRjpvbh+vRx+7mL5r3/fF3/mj/7df/rDr6dkWUzr9KKlNeD4XUjf+Z3fWRH0UzVqZE3BUyRXZd0Ukd8mQ0cHnJqHYJoMfwOZpsOEosszWRX3Xb3IBYsLQ92mpw5tDCyFQEBqbrpS4TgB1Zcu+tVE+WSJ7AI9sowVoZA7vkYxARSkI5Ov2ULoxTuTXQjRaI7nnRppa+9qRn0SQhbH1g/dNmEXIJ4vAyCTwEXqRCjI5XilLOwlByoNeLnfhAxBXyEDpMwBVOqYC9DSshoMdJj/iQymPak7byj6PCjCbMHFrC/G7/EYVJlBJkeHdfAN2sLwR9AvDmYknXYzQ8pOJeo0ZOnbgH2U4yYebXOCo7KtDYVQfgPA0D8E7w52o812I7WS+imucWADNH5PNIMAVQ7eRekaQeMkQQo0MjUz0kOyYAfWLu7uOu371G8r1vtjvw43blz7ZARucIanTl/9I299/UPvPHtxcd/Gxqz5tjZ8MKg2rQEMAxca10V5RweRJOkhHc8wCgLS8DkVQ4+o21FcLxYbKyNYn5elLPcWVE49Wz7/K/6TL3/Xk1dvfh4U8MnQYJ0grQHH70KqXt83b+5e4gOZLBFKSeddB6UQK8FFFQQQLHAknqMUjAWLEwASOUFRUCtzk2BgOvlNyFu53THxBJkwUYpwz4xAyJACpVbhqaMqEZpSoqogTlRI5NZSZgatj/5OK0XSFKWKPxsUEwcs9jz76l1fGxDYCfaPRH6RgwDDs38ZtRaTISDRHaudruQQ0IxI8M8Cfa9RKzmEpWo1NCw6D1nokJUytTObcPP8YYUt2Q84TmKgUbB94og+yiGvfcxI0HZKu0n/OMgwkOntzYEpIAr8WVrR4MmEfiRgTuRsp6/2030hi/YtsDHGKNuN+TvY0WI0pD+eC0STqpO3D/rbdxT5KqEDT+LmkwSUhOYo194wd20PZ1XmrL+DLHumYOWyTw5tbV2b0SeWooofevr8f/rK+49/3+lLiztHu8nSajiENmN8zP2I6kvmQ591E3cITVpo8DMJc1nxge/+SsSTIxAoeE1qdyjC448/ZyOo4709Wly+VB6UsvVDZ3bkS+B1pnX6pNMacPxupeo4KjG9O5HkTFT/lX4BaJMmBTkDakcmw2F7L76x3xwWql1U4gC0ifo7ZyYAoBTSHjmTUS1MoAVgYApMEZXSV+AIKNoZK5SSQTruYM1yQzs8F+Rh3+45C5ARzBvqHvn5alZSuCHQ4r54ilo4U/IdQyHdCNxrUIpEA2O3RjOr9LlCQj8Zv2Lnz1jx1tykCUX1u9HT+to4bTsYzd7xiN/O0MP0YxsQ2PIqFmPb+zLprNJXzRUxEJPpmymGreM5WhHSDoRcAgQFRCb2BQAXIU05LpZpHwdxnOToR0G9mVF6yrsQh21A0PepeQigkyiBfCAOOP1ETBOBg9nLlq6D01DDMI/welZyEHdc5uh7AeEaPq9B9QQjaD5S+rhDJQJjSABKxjl7/6VLO59ItNFo6ceevvClj7zq5PecvrA4NiKMhR4iJha8Vk2Mg4GNmZshIYd+GkuY/JQGvnYamkNHO7OocGiH9E/C2ZqNWB0vJdCElsZORmYyLC5dWNy5vU3vPHV9/z+GKjCt0yeVXgrAwR/n79syjUTYNjll/MoZgzNpIjuFfLJCtreDyeQ1iX+JOj9k7mNYiKnDIx/Clah/l8Q1XqbAmoGnaMS36Rl3Y69xeuWbLkGvuSR2AYcMmidfQKrmypUBeFDUOX0foKrUAxZZ4WZKZGfcTYhI0nA17hEnzVETwSB96OBXGISv+3OkYNf73SFbXo41VrdbmpBmXP1aU3iYaHTAJ4DMlZUpdqUQkMDfUn8Wir6JLo6G2A4HERCUTuOhn+AiASZidAqCi0lfcUfelm/4PEz6zQV8meTh94J2CHD8XTiQT/EkQ/7o10EApiH/KKcH2DHGGccIvuQCnTv6MKfWB9G/mwbblCpYtg8Y15jJgWYX9IEJZ2/WeRr9B7SK/pYGAO5YDHSMPrEkT5678faHX3X3956+tLyjOoeK7n62oHk2zzhBBna9L2T89GytL5uijc23xhYyxcZASW2IA2f2xoQ5TKKvum4hyq6hMpvNh8XVy8vjm/P59//Ur5/9PGgX0zp9wunF3qUS7PYNb3jDZ+7t7X3JyBRfMw62q7PNzXc9eN99P/mud71rQc/Plm+bNNLlLNnp9J35NMR2jP502pzI+umE4ZicudJpK6RYWSJH1n/i3WCGzs5ypdjqJBJbztgew1VV5CmU23AxieVoTL5d8goKmbnGAApIW9cgCNSOwUeh1U5wxQx1tmu4yktcxV60AgqnL2PBlAAl9i8CvT3wFwOxAdjoa8ifmCZPhUNbbnkFc43Rgu1+bPXrcsD+dxpxalWMJkl37TgPae6+OTzJLF0Z7F+v1KAd7PkJ0pCQ/hS1CRMGCMToGwvUxAFiwIgA4yP7CU0gCtrE+oht3HndioFQijgTFGOFMV+azCVJOokLLVj5i4FTn5DdmGJCFx5C/ygV+P18mUqvCGFe2+Hh0XHmdkPMd+skeHENY2u/VTudqqGh5LtcuOt7PLSx/n/1/LmPV8C2pp65fv3+e44e+SfPnV+cHOZDLWroIanEv62+kvWUHFSUAcu0GgGGiTLAl1BEpC3xrPGvQslPnZkKVDQpqdd0TNbqzIbZbPHcmXLnq1597//0d/7+v/zCv/xNf/w3abXL1unjSC8m8Vr/PfLII4fGIfXohQvn/+K1a1eP17MRymi12zi0ubj7rrv+x9ls9hefeOKJy9TP89su7S4WXz3n2f9QStkaIX5VBA4mGo3f6QTS+ZVS1wWuI/72KPUC05mxC68gcvFJJd0KWmzigpwjFHZEkAf0GgMj49T3d9v7guEK3CemFdu9pFDrtqfKZJC4tiYENU0e6EQaOedMictJqBCCDI8KTRus5ETplAyTJuBHq4Y+IXbX28FI6XQwdEGJAoUk8++FF8I5IcRDKY2MzTLWjUOYirfDub3nJkA5TpOJeDth1e80SwBi0boYfQ8kHgtChUyw8kXye4wRr3U3UDr61WcGNzMItAnHhAhh/BIGzVzs9LC8JMagFoRdERWw/BE8sKyOEYv3QD6PvInRVz4GMbicUarTOgAQ9QmHYy0BBwhpz94qg7ux4KYK+1CH2UOzRtO2ELrzxHDp537mV77wS7/oc95DLyy1ivzUT/3U1jve8Y53Pntx8YebZoPUhaiZT4xPDElm1fQ5bBMwJQpRbGm1djUtRv3DYGCkGg2PL+JmJgUiFDuRFIhzHhswtnIpaVKJIS0xTGVZPUpnPLvr5Oz9v/CuD33Bn/gjbzhP/Qhbp48jvZgmFe+Av3bq1FP/9bWrl4/PVI1WeBiWezs781OnTv2JcQB9m5V7W3eYLBY7ItIpSafSHdV+fj+EcjAOmKzG1V3YubNbMHkXAT65jFFP2areQrZG1EXiXElZJ4lnQOATQ6wIDrknfcOyikAGdHhr/wFjCD5Mumpif459tYsPambuBGjslgBrBMMPWvqKFYIOxWX/4cxMpGNa+X0yzKejfgKyAhOw08T/05utT9ObUa8aIBBnsEIJNgQpjRqGNOkwcd92YsoVfZpBAsgKdVqY9K50odHr2oCU7UsBGeo0cCfLMAsIgwjmjn4Rx0SoM7cwrtbBpEFGj6Rkvs9IkTBR+epYwqzZtgzDbhmmnJywTNBgXPasP8xOWq8/UQtBbgGp8hnJ/gqHWwDKcUCcS0PRfLzOobXLSdstLFiQNg5koe4WLrfYDrerV5cbf/Bzf88LNamEEH7T7/n933LhuvzhYGsiGvweFgulpOtMpdXS+tLPTAknUedDRYGDAwtZivWL+R0Z/boJ6DT1Aah1IR+jpat+OnO3/tEsGlH396RcuiBveseXvP7/8+ij4rKLaZ0+7vSi+nA8/PDDn3Xx4sX/vHbw5ubWYrG3T7u7u+PfTvUKWhw9coTOnz/7J1/96lf/AbrN02x26Pw4ZbY5Ql93rMEudb8yTbeRSi/FOvWpUCcIIdtkUlZG2LKTB0PZsf5KbUbHRd1Wr1zUJy93GR0wR+XgpqGA9wcF7NxBAuYDMgqpbUI1OF/HYNtbQnbf6uzsOzCHxHMp9CUFH0vW11hueA3IBIhBmc5ow8YMgiVW4dzTRL+rYEdAhep9HDSdo6IJwFi3S/rocE+RqI/b+bGKEnljYybyPXxpOICieBXFVOqSmompkJBoO0PAOO7KyHZTAgDGa5LP+NhbAWX5iVmrE+wBI98Gn0cb9e9AOQVvZjzI5gEQOGBu4vt9odbJ4p4cHOPEzZnTGVVgeR6AyEEcI+EGCDsjlA4tlOH0Z8Pmlf3lC3EajWps78rXHt3a/JabN5dUnS9HBUGD674jSmmeCyEFDaymtaLaXNfENOBGCjwsKowCTAeZkq5GC3OgTf9fhrVUz01cm8Q9gwnY5XVT/6BR/TzW/ubNIlcu09e95fM+9Ke6x9fp40ovrtNoWXzhtStX79CARPvD5tiZW2MZo42lxpStAVaWe3t7W/Nh/gfpNk/XFjvPzGbDZYGDR3BKtEucDDBXQMmACRhZmyS2GoutfPR83Cx/e07h8xBsk0AbwGkSSZ5H04Oxuu82a0OEyNBNe5QD2YCpECUTJnAxCOHCTIwMyPxNAoKpoJ3qmpWMKmpURs4y/UvJcuJYcatSmTAyoRQqUG0roxNlRF0dhFa2v/K0HV3F/BG4BqMmHkdpY5ohzt1OyVrZhxClOo1TXhUBgZyrU5G+jVE1zmuK7STV2YVAK5fjxE3qKhzQ2MQmaPOBpg4PoQk9Am3C6gB+jMp1Y69dByfXrlEGrMGh0emZ6AS1IlnOpLcmdVN6BCg1ASe2E8qFshYl3W/d1SURh4KhzkIUJgWi1Ln4GM+k91uguCZVkU5D7BoTVZ8MM+EXekS9nN+Wz1kQ/b0Llxcbo1Z7ocQdkFVZUDoDfktXIhU7g2i8t5AefEB/+DWnl5tLlg4ujY0oUMhRnjlY/yAongBGfS/PZqm/RrNKlV3l7LkF/2/+wOsf/e5/8XOvAGKu08eRXlzAMcw+rW7LK2UprPFja0DFetbDUEfRcn8hdYDcuHnjs9/+9rdv0G2cvv3/9fevj6P1oqr1XIIx9dyP+mvOYVxIx8Uc92FyEOluqSBiWx0x4RI5haOzy35F5MJhCLGjgrLxY84nvErpgMpQhULpFU9d/s64edoIXJE5ApHUPoQg8bYRriqDvQQ4kgP4Ax56xaAGT3WvN4pC4OoTDOYbBTfOt1Oo5a6ApDSgHb/mzbN843oT2ky9FMp6RSwUqGO0C/IRqLMIilzIw2rvYTpgeagfQ2pziBG4hLjt69jVIYhJDgyFCOolIZen4gFLaWeG1Atmi3Bh6n4MEoTkcK5t73ISDnfFaN8IaADwL31QtH7ZTwIAz4khIPQxYC36b6igyxkhYTbLcpbeXsuwRB8STLAUmJ310gUu0o2zPq5RcqHq4GkaD0jyn3F1X347DUfrue/9gR951dYG/Q8XryzvbOHK2c4ltIc8eJkKcjGgYSYSa3S9V8FDPfCvRGPEwIiZ3dpzQ5gyS9fu1M4KJTDDfpe0K3X8o28OR971PKKmWSnViXRYnj0tn/aG/+iz/nMk1Tq98PSiAo7d3b1tY+CxNT9Y0tjzi+Wy9e7N7e03PvXUUyfpNk4PP3zX9vhxyuWK/7vqgkgAHJC7EDzjjIhd2hu/SEnmandXC/NkniX+6OdQt5A2ptfJT2HqzDIuwJwxAzNrTBKa4M5gqqfgBCHiTpTSMeTISqCe3iZJT4QAB3a/F/Kc7WV4hoGaU5xDuqujU0YI+m4AE4P+URqIS0t7JAW0k8+1UnobIAuDliqYZ4K71D4QPM8JUih7M1axPiMF6gCrPA3CRj0YpImTKhmQq1twKQWbZ+87TjpAa79FvE0CNn2KhiAgwE6K50oHA6KOAn2CBXLUtTfvrPgMSeaIQEmK+RJgdcJXhTL0OWhesmLWsX76X5i1rIz27BBCMoSs9bWHTI+YI96GfopCO2C8MIwLeMZ3tocfE+fUhjWIknqU7Jeu7L2anj+1V7/923/kji/90v/tP758tbyeDe/oepP7IVfMuXOZYEDNJRz9Vb8vyTQcdi8AipOnUES39XgiabYCDZwByeL+QMaTfL4xgj+i7Idi9C9Qpq2ibm4v6TWPHPmGf/j9v/BGoME6vcD0ogIOkcUZZ0cyYtu9saeqXk1i1lfzZv1nOHns2LH76DZOX//1X79HFXAoc0aUQKlHoGCkqfKmZC7IeGAFRskPiQDIoHydbtFD7UO9OlAKQd9iGY6fIIKK6WQ5nR5sFWeCoaQQ6HATlmvSJDUTyfrDbOOghVKTgBk6q+UQuGQCgczrnTOoEHEnrA2LZajqDlkoiAvGydyBNa9HY2SsRBPuVf/eNu8HwBPUh5Sm5HzAAdWcNXFydT8OgWIggBV5UCRBsOBEo5AyyniH2LNYjOkriOAUxJK09/e8Hm4K0a/e95gkNStG39xhFS9CfgQCk8Js4QOz7ecabHOlORNqkKsojUJrwgBNmAMfSxBB/5pAMoHYqSi8lgymk7yqsTGC7hRaj9jKySDQrCbuGKnXVR9RIKDaEs53iVkb2iHva3ZQYL4OFLs7GDQuSZSkiY8I697gB05jn2t7+0LH77jjOFLi0UcfHca/OZCAvvLrv+Sv7C6GL97dqy4bzVwz5GylME+oDwaAQ8o6Vj6S8VQMeFRziQn/pvkobONZQKPk47xYgMPsS3cq9pqWUP/kriCMsdO63pxSi5l1fCAaixpG2VWefLzc93lf8Pv+C6TBOr2w9KLG4RgHag3XPY42HoKBWyFtY/M4WmbjyJbF4sS88CPj5ffSbZrqEcFjuqwjWR2f06boB9ZLiNFM/lsI2BFc6YVmauSRITqzEfKtj5otTD6KF61UJtBXekk6kWNCInPkqCsD8+OsYACEKCQCGGSZLr9i4R9epe4U5uDHbLMkYRqZCodYzSRKIAGh7ZIoGC/ZqZPswpeCUWJPKB9HICSdVcjLdmdDdnpSMn+RXlB7kCYWKKnz76AAeCnObLUX9Le6eP7cjyT1i5z4HLjGiLJNeZODQReoR/j6gEZGOpo40KBUDggMJxeUTg2nH2cnIjhmAoNRN2ZsXEU7BxXo0GfZTgqwywGsiHBc4hZZnx8CY1c/w2iQYIMkVs+DtSOdi7PxLh6tIQG8hwlQIaOhxzGJHhegiNEASGbhv52uMK84uYVMxrSbSPXU44F29nY/WK/8n/7b737bF/4n/9l/euye+WfcuE5Hf+wbvvXZ9//sf/jeP/T5n0Gy4D979caS5vN5JdCsnTRsiyQ7qofQRBTbPLyugzGRmIeU8TaMXG5aqqYV5Fk+0iPCrKivT8wxKLfjkuwaJC3XtRphtkHnooh+qjOsmln29+VrfunJa9/+uQ8ffz+t0wtOLyrgGGS4oFthZYhVCWmfzRqCXxDP5iPeWMyvXLv61vHWv6LbN1XynF4slmVjPq9LzKIbHgFMxIRAdtkzIldJIACgjlGaoLIAOMyr76cQMOHDQu7Myp39JAVJVseFuFg8AlCVk4tCfzGFoISQkmwWMJAAU73Eo3hFcrXtQiqe5O7xXKkDQwsh7EyckRk5kBDAPwIgAcg86Z+EESZOxK45Pw0aEXVBoQhMGUI9XbrcXdRRCvCog4kXqLMTJMvjMOMkgTmYM9bJxG7fetBMZOwPrwKMi6AdU47ZQoAGYiyFcMjh0bUbY1IwFB78JSQwEU6DFDOaWQFtGYIZn2aZ2aQPookc9Q66WT69TjIGGKF6301NTZbGWExNpdiKOvvPUZpnDUCBJGjZQTGne4AI7p2hUaojMAW+4kqmrZFVb1+nt3zPT577746+4p5vfPJZunPn6XakfDtd+K7XfNbXvf852X7DfeXE3UeGsresLICjLQ3QluyUYmFamv7D+YuDDSLb3mqaSKFu26rTxiuJC5oiBD5QRA7m3BwY8UcytwZctExSjVIx4MKc23PJ7UOal8W8q+fRLnZ2+K7F/vxPjnf+Kq3TC04vqknl8LFDzx4+fPi6Hm3dJm6wQUO4UlVje8tl3b71+he7/Jdbevq5C88d2Zrvhau45HpWGQtRqFKpX6U16vo/wXntnquXY8M+gdZaUAZkcluoGPAwYSEyrbXXBNTrzoqZQsug3912TlkBzrK44/gU9UqRan+wNRUZo1+TgxgRlOnOhgEXpC8SS4trUbX0mWB7MXcIWK4cYiZs7CskltRH+SoX76vrCtTdMxUG5iohoFb6BQU/CEYXeD4GxMEeex07e17fXzDu4qAzCVhD0FkkwPE1f4532CvjwK+EKLRxmrAmaUwgvq003wMpEjtouo6DmmkGZUJj7G1qppmWQi9vvcNprkAQlinHbZgdJTVMLmeLZB2dXq598rr4Slps+7b6Lhm/tLbGM9EGpaVrwHR8FlrdNcY5D8nNjj19tX3WXu/Hsdwj81Ku7gv/2umNv3Blds9ffvZZOTEfSjl8eJBDG1y2Dg3l0uWy9dhz5e6f+qDMHr9IsjGUYbw1agCq8yvrLpTFaA4Z7eqLBZvjp/lGVKFvWiHrqqjhcpmArAKbUmAbKxl/Kavju+smm7R+flP9Tzc0UGyt9ZDozkNa+9tY0J1pxdln8d007tdRhp3tJd3/iq2v/B9/7Om7aZ1ecHpRBf7e3vZzh7a2zqpNMYZCDGb3wK4jZ7ax8cgb3vCGF7rl6lMy/cZv/Ho9pn63/RCwsYZh3u3GKb6mwCOSrWiceTQXccnDpTTlijW3vFLABy8/gAu8RyAsmVEwAXMLZkrJqENC2X3JEr1wHS2qIeEAI0xTsY1iKerDThUrxsrTvJJenV8Fg6h1IOQqYE7gkHXmaCJH/9j7kifVhoraRY+baFwwiZu8XNASgKyEI0EYAwgpFDhpyVmeCxHO1wiBS2O27Mediw+XFGw5VckBVTBvu6+rPgnA6NcFn9cOACDMBJBFmzowCH4AuZTDIp429Xk4XcYYxXHBPvSU7oIjBXRxnMT2oFxcvK8BQHheMa6yvkkmjrxzLvZjk63M2D1F7mBK1IEYQ6dsfRsaTl9oCORq40n9lJIPZDCr6IQkKCdh0+zlfcsUGitRQLBYCG3MhK8vWH72o8SnLtCwMXb9xrzBdq4qjCXX3Svj9VE/fnSL6cYIKH7xo2X2688qn9+cyZjPaHYYf+yNsmDftAjLUVovxPwkPKDa+LcYv9TrLfhXUfDUMMUktHt7nnKXTY47AS0Rk6Cfh/h4T2AlMlCClARbrTzfnmvgYml9Lg5UfFyNqpnTz9Cnv/4zH/wCWqcXnF5UwLGxcceN0ZZynpiQNbVOWtjfaOGj+aiSu3lj+w3XLlz4dPrkEtPLOJ04cezm+LGXQrxeTRZGnOytfQbTTO2CXrcHBJz9/C0X4Mzh9BmmmhXqpbALm78zXhcuIcQ4KuD3IktBphYsMBimc4eQ4wY0vA48ARTpIxD6BsK4EqFVMEF3oOOikGk6nPn6dTdlYDtVmDIIYWfizF2WVn/KbZiS4Md9ZJpQ5Z7YDALQKYpLtrDJEyWwE+p9ASY0Tk1PL0Bd/ijj5OwQiooSWvnTJMZB2066whZg4axTbEtlFwjSvecrySAifnibU/8fNNEsTDCDRk81EdgvHP2Hgt77wl5CMufYhYoyg4C3I3ZxN1LMI6CrTwf3AQgGSJKaAyyXfcMNkwOQGG523Xtlqk3SLrD3YoDYbZnQFttJBKAjj28vpnVYjlJ/Pl7ZHhHFv/8Q86nzZTi8MYp/LsNo+R1G0MDLIumoWl8e6XNkc6ARkND7niH6mY8MdOlm5fGF9kftxN7I9P1v38rwba7LsVyPv6HAg/qts1a3mtA3N9YwhIssSWdnu1Zg+AmOKtdYuJbJO7RItxPGn4+tt8VNMNXqI7JcLOfHTsy+jNbpBacXFXCUUnbHfrnaGGyJCBPig6VtdxovzOfzcnP7xh37zG99oXlX7+g3vvGzT771rW9945vf/OYH7DKyzpdfWvAOVQ2HC0pyRsJ9o0KdLdBhJtSl13g4my3wBzIeUn+hF6SOHHrBrwKVYqUcqznG0g8oxYWaSC9opat0V4+45NsKuDdBOBeREJhkTN7EU+pf+7pQaj6CUbt2Bd4BERrCRPsAwGFiJFM6GLDrOdwB9GCKh8RZZwoyCWCVLWa7rj8krvldJKuHzEZNxXQ8gZyydlEKzu4FbdwAZPDnpBszJkQZHO6AJrmdJnV0+Y394QAWShZTeZcggN6rjogMDqaUoKWIr1bNZ0MkBFpxEGQlp48JJTCUFGpalYFwgLo5rVUHAKyqsQiAqzE+yXsY/ya1dSbkSgItvQ95sz/XH7uOnerjT+WmQQurS9OAwILDGyfQ4cu2j3XURowaqJ/+SBk+dpaGzRFE7I1SWQHDaAof0cHu+Lcw0FBNJ2WhponZmM/hjYGevkz0Ux9i+tglDfhVn9mpYGPBzayyvyA1sRjoyD8T6HXMlmG8z9GOqpEg0z60dg5JywT4HGPOd7zEFANtippzzLSyFDtLxUAXmZnHnXxtUtT32nMlxg8vSc+y371Jb3v0e75ni9bpBSWmFzfN77/33n9+4eKlrx77ouxXvVonTqiMppRRZTeT/b292f0PPvj3nn3mmb84zaQGBbt58+bxxWLxuhFHvnn7+vbraBjeMN563c7OzoPz2ez61uFDP3HixF3/z/e+972nCETCyyn9/K/+6ut+/9vf/oPjZH7LoICbzfOS/HyB0AbYP+lTIBShsdkmFTJtfxclIwjtEL5EK6CFgBm6wAqtdlapGzwy+d1HN1yVugKSnKOeqymcjwXRSZYlsCMEhaQLbN8B4cIqERB1+dEKBfTh9IeQqI9fj+K8DBiGXXUnoIe7iyaM3XxDPdgSTkDiGfAUfBEAAfK2ClzI/vRrDM0+cOJ09TZHV6tcgCYGHMF9I1Ug04QurgmzFooQ4kIExQzbfJS8ObZdgRVgJRovnaNh9jVnm2i13aEQYzBVrPSbDtpQsHiX0ZRo1GlDCLRFkScryIgukG7oxm+JagghgHMShhMwdL4DaT0TTlf9gYnssWKI1PFQc+YcP+cbRL/0xGjqHTnq0U3SE9cGzTiEdXZq+3cYX5zNuO2sGSx++c6e3v/0e4UeuVfH6mIEES0I5KB/uguG1O5LFu/VBk3jNQNnv/isCTWmtQfuFVND+FZwb7AYD/AorOGHYVoadyv27w7Sc2tsP1ES8DSD33DsCF9YLvf/4Od++qH1bpUXkF7s4+lHoM43nbd3B/ppYlkuZW+55Bpa9/LFS3/sNQ+95rGd/Z33DMMwYpGN+48cOfK2ixcuvOnG9vanjc88tH3jxh03d3YGEVdzarTcceR/+u49u1/82te+9g8//vjjHyZ6+YGOQ0RXxo9LDUWzbodDvr3SIEP0ztAZVNkSHJ5AqHAwT7+dTJZ7NW73XubjdQg3YGeBIj1o4eDZUH8Q2JEfvuXMHZ+RACs9Bkng0d4cTE4jkBCHArmG7uhBKCwBfDEleHOhio0KmhG50MwyehzD9qAwliud7O8EpVNIXKDppxAIXahE6wNvM2X/O93iPUMDZg4nN5nEfLT2lucRpOEz0TWMQJ1ttGAKk1eMCMssfEsGbwcTDtMJ9VKgOphmbVsIV+9O1xhQgrRw2IR6xjbr6EsEit3Ij/7IGDJQViuME3QQIB5EBtRNsGhdE2hWf2VdfblRopuvKIFnADSWvtbS5+uTPFpnba6vLSV3GHWklxwbhw8x/fpzTO9/luhwBRszF7oMocZtrBWrYQUPpAujBiRsN8d8fHdvVGdXE8vVG0Sf8QoezS6laTmW48StOxaHQTcte2ycCmzqdloHQtVJRAY2mvkc58nYkYgR1N4TBn6THEZNMxqdNLVfOW9ix1AJNtI0Khl4zXtKx89MR2mbhuMrd+7s7NbF8BpwvID0YgOOsTMGU50Psd8aeXaxo/1GprTYvrl98tRzp759/L5bJ/ZsNmyU0VZYQuhoZ48ajfbi0pDqfJjLoSNbfO7ihdffMwzf9g56x1e9i961oJdZOnbs4eoweqNyBQ+8tLLKo8m2LulYJDnHw23IkEFMRmHqBHOZbFFkWKWHUIl7ll9RYISs1D8GkFhpkqEQCCmzVgVMiGAsNJI7WlIIw1bVTniooDZtJ+GWSY73UOiDACGwbTuX52iFfZ/WiWKrbTSbfe1J5OA4BTNNVsPSTQpxoAENzRKZMDiRkTRt86SMsO+OKNXIITG2BshdQWQefukMOuWn0dVfZhgLMLPb0fXCHSCrz66Y/7pytB4CwjLJwkFH7x+ghuYnoM2wB1p7etJSp8rBWhvJenCbY1XxStJNx1D2inj94HpoHMi1j5SowSqVLipGTDHznz8HYE1k0p+G+jt+QDBsksQUprrQkHI37NyE0HakbI0mkItM7z0ltLU5AoahBmzU55vPAukfSS+Qm7BmBQ7VJDMbWEEDaUzzjTGvp0cD+419oTc9ONDdR6mZZRai2pChfnJp518MhVWbYpoPCYDG7Sh6zkGp22dtDpO4b9kQo6xgOw2UFbNFtZ0qWkMcwkoPseBjdrBdzET2ETwkTxxYJV0NLUXL19I6vaD0YgOOJc9429WIVYVW+6r5buQzpnirN7mMZpP6TMXUo02NZTZem3NFkW0gDSXsjTW2oKp1R+xRdnb3mpC+cuXyFz/9uqc/hz5KP08vs3T9+pMjae7ZtXlEzqVSVUjJHclBgE0yMoYdutkEacEYBIWHMuuwm8OqVhkjB78LIe2MnyRWlWTvemJgsv02SCL0uFfBSakeJ+evQokm8j0mAfDV6QiIg5ObiEB6Uce3Q5hDVlpXQGBW7cacgtl5Xl6eaYQ4wI1EPWJVzcgYQVgAcIueZPAFiKcdOAJcYWhedIwAr0QhKJQvQGKiDNQ1ZB1MsKWAgkYHXdNs17UVx2ctsgoOq2M4tnJCi9T4qFAJ7bjFV2h90p2uh62z8ZOVi28ybazT3xhOsdx9PAw+d0pXeZIVpKIy1ZCHFcYxfqyB/QvR0TlHu0fFTXw+L7LSLAhaoGpRvNNV50uYUl1rEa853XL3he8W8vrF6r6BDaLnro6mlMe1DnXnSTPlFoGtoJKHrhXsezVB1WigFUDUz1k9W3VQLXTlz1sjZ78ycrhffYrotSeJXn1XfafQyL4bOKkgpcqJ+YBeS6wLMFFfClm2jguw68+kYyclvxEKHy2vv/t/KObIA+Gch8Y23QBhhdxht0B5zMB1xHVxbWn9WsJBu07Pm15UwPHII4/ccf369Ycqc6ugoUYcZWBkvX1VlLfbX+vNUpw9h4N4qyCoqGtuC6mOS/s0q34i+3uH9vf3X0Evw3TixNvrVNpNAcW2sUGSkYCPgst85+PuEMoKvslzCbHmMzgYoD3PbprhEF4pSDObZACWTAAJlOLCy2VWCqRkhF7v5qTClIKbkoO4j5avJjpmTQFBqE/GuO1Zb8M0TaN4kr0VjAsYf7bfAAA5rSlNBQI+IgQgQ1IbFSUe4OAZ5grOa2kEkgB/2QPO7KRrujM/rSOHcG2LN3vUh8UwWen3Jff0YfgX77LVOXCtTAVuFtEAhdv/yU31EsDFHRiroIr4B22MDlAXUdU2tDQEZ/Hxn1Rx27wDWxckCJxreVUIbg7mcyDq2IhFQoOjX5UkOi+Jp83NCShdf3NIQ+nACAUd+jxsnnKCNfTZok7DwgAyqIlGfYSDT1LXs2xC2Ff8I9gY6XD+BtPPfEjo5h633+5s2Rwl3c/BzAvKrGUyNslLbyVUUs5N26HAUujQnBuNP3iG6fLNUU7cy7RVt86W4DxNg8IEfMNOEazlD6wT0FmZrrFybGHfcDAdA1fFg3wlaPJ6ajRTMRDC6jBanE7JCMW7qvKtiDPQymuljOvfV77jHe+YvetdLz8t++90+qQAR3Xu3Nm59GAph96we/Pm5108f/HLb+7e/D2jCUQIVtf1b2bvTH06KDibdCYYHYtMvt4ztqvMtKGR+TghlsPGxqGr4yT4GL0M0yOP0P74cVqZWANg5jha74ptCXNpTEQToav0cK4zda4E4W8mqrBHE4XgF9NDd/xPQMw4X2MmB4+hHEBUYpqoYqrkcDAlytVtQcTkr3k5HA+D6KUENuJSP/1VOnXCgNX3b6Eqx4QMOK2+UxngI1HHIMYzGbjPCQYoOYFyBaqfLf6EMWyalofVY+5YudIGhHBy2AQYRp/cxssRXKv9W1hX62wqapEIVOWAq8T4InvX6mGOWGnDz9S2RjZbu/WjORW6cGrlF93u2HAQU2cGKdDDHobbtxQUE0QeQCuiSZpAcXEcot4EkZilMI5EsSUqh8AgOrTBNYpmMyXceWT83fwLSM/qCECgK36BS+IZReN8PoD/j0x1DD5/0MwiNkYUIBSR3geLHDQ4a7RxKEB/gXxJQcBgKiLnA6p19GMS4Hqp7a+aB6Kf+gDRpRtERw9TAwC1TyrQWJR0rlw62KBctLR+NNNGY8euJeCs06yoFkNGHjWf6QR68jLThW2it76S6b4jGiRMxxzTwvqymlZqHdgGTDHzCzm/KxKzNy0rHDM2wEbQyv07rP3eoe7TYWNM4ERa5EEDR2kE67TIe4Sum+fOnbutg1i+0PTxAg5+3eted+/+/s23ja9+1sVLVz7/2pUrn7m3t//AYrnY3NnZGbUOo1puNIuYBoPQv81MLDFpeoGS152xuS185p09DKXMhhoefUTNc9ne3qY777zzR55++ulfo5dhqufOXN/eeWrr0KHRBCqzlDKI9Tk8qZ0n+eAn6ldvKKh8EuqbKmDY1aG2ggIzaCekA1xwrh7D8kGAL+xZr5G/3qnP+xZHpyuTqSpYUKWzCzvp2qHXx48ZEYHZKCpGWXeAMsosBgIgO0QdybQ5LL34QkNHnxuUIlhDaQJdgEktVZq2J0oPZ0A9ne2qTLfdHbT9KiOtX8NbV89wiAiMJgzak4MebNUiMlbVNq7YKQW216jeWxoDzkiLWvfcPZEgdJUKSa8ClzjoOe15ydW30wxook1n8DI3TRj77oOeZ5CPYaNSwwlgljPs202n9uxMr9XtmddH6XZtR+jq9dGoeccIPCwEYd0COhyAQDv/U8ox4LytrcZtcCcm4X73jj9qRHUe5wRDRZwwTZw1Us3vNBhC40ZtoAuWMvUr8fqMHXZ4BFu7YwE//UGhc1e5Aa+lm6AMYCxNq+HmcAewJQnTTfGlXW/0NW1B8eG2UKfSmqp26doO07ufFHrLKwZ6zd1Fg4ItrftL1ZAosBgAXGfTUtq7P5I2sZCj6rohQZ1DbS4Hw2LdTi0UDrABdAsF2PCWePsq5QfLfhgiq6gaDyuMbp2eJx0EODr++trXvvbEyCjeslgsPmdvZ+f33ty++VnXrl997SjsN9tcGTt3vrExYoGh1IBeXEY8aqcFSkw8y5g5bKievO9w9ZSf6oRUT+ibVRE4/lw0KbgcbSmF7rnznt8Yi/y/0Yri5OWTFsv9UyKH9keyzFiXKSFVerltQIAo0TyCBPjGkzIEmS85A5JVEzShIKWuDgcxM09t1Rwlm3BZ6U3LfdBJ2wDP4Hdz9oYQMyYehZtwjrpUIW8CSozrqgDVchzQFGuni8hScqXTgg2Z2jhqaoRNNm+fwJAd9BmuCNWsmwmWtvJ3Hw9lUGI4SUIguoAJuTKRwyHvoAOHCcDM/gaNkGm00kmCs3ECQjveyrJ93vrnYKv85tjsD+ReWN1pAOOBmcOMwV2trP5D+spQSS1TjCkAn2zjxceIdDXPx3tND4U2Qx/gPmvXmhoI2RnVL0+dE7q8Pa6476y+BET7Swow7uZNN2m54HaA5bTAw+wETJWJIjjoHENbsL7cgZmYpwb+w4mx/VNgcDC8pOUmAwdWbmzl0CY3rv+z7yd65hLT0S3XVlAI6TonliVjfiQgNf5glcaxg35XbR7UwF51LNjW3LmTjdVvZHcEff/hlND2YkZvfkCa70fdxVL/W9TnFrbQMn44uDnWtB3NtMJQwWypaqp8rHMOCgeJAiDb+WhmY6AFmaaBjbZwI1Mq+xw9gIeu0/OnKeCIEXrfffe97dDW1tdfu3b1Hcv9xev39/eP7OzuWt9VZ5+Z1FC1Ureb1CXDOMs27J73W3QorTIJ6EtDx5oklwelfZ/Nalz+YX+pgdEPHzmyv7V16LljR4/95LC//9cff/bZp4l6kPRySjOan2UNb74VTk/RGu4apZfNT8FuFHjC1mIRu6G/7oKEwcRCqSJsD4DU8RVS/KZuF4le6gVNrBYoGTBTjomNcabWiIT1nIUbN4Wuj63e2auBgEwoDrn6j331xc1rnq/pzIkSmFhNnWk4Lw6bszU+xJszdO6bDJSKi54XH2C7z5KzPySkiQssxqdCEDPKgkFV0l3+g1cBxPakCikIpnoZBlmkrZbC3SxJWWnXS0KQCNQlyVDZBgBqueoDA9RIOloIYfYhsAqBn88E3kr2Ca+M//TjSadjMYEcihEbx0QOzpMUEmAjq2ggahRq568K3dhjevieuivOVPpZJWtXlhtYGCeoeNenpNP3jXY2hpAerkms5gN3kFciGHiQPNVUsnEpTLv+ob43wuFm/Bj7/1A1J42mk5/7sNDHzhIdP2wLBdH2Vq1X+wzwQT3YcNMOUyewtR1EnUZQvAq6y2S/mlXMb6YuIg9tVE1c3YZb6S70mQ8O9fwW2tk3raDNfzYz12wg8+VQWlVeId4Brf8HylFFLXiYUwbNXHpGimk5iput7U1Vq3XPAo4jB9hlpi2dW5j+8b+ytbX1spQ/v9PpQJPKgw8++JXb2ze+59KlSyeqx/HGqFGYjb2zNepuq51tBBp19wj7ITjJ7LS7nZ9rAiYh6I/hd/Wv5ts0GRsbVWvCy8VikHbYDlcNyu6JEyc+sLm58bNHt7Z+/Obe3q9//Z/5M889+uijUzb9skuzmYzaTSlJtE6kJHMlmPCUqwsUka0PDojd0HE4oi5P/ZL2/MzJ1cVWDksy8a5gScabYDEecG1HjVpYJ/fZK0SXb1QnNYtU2IAKr6zyU5DCGpmxYE0DUKpj5nJwa3XVnAjKdwcwWmCjCQw0m1wS7AHwecHmo7E3hFGO+YIOhgND2dnvXceJsVOe3lnVGrbPMrlqoEOgHF/5TQWXE7MbV8TkgbGCmtgdDha4F0ZEk16Trnuo5wZ5SVYySOdkLHDVgfIApsB+N59D5UMdnze2hU6dJ3r4Pm7gOGz5WL1ufBLQkYyWPh583uhjrnkLjZGPG9daplqPVujEabpZ5RAuET1HJo/om8COm+ny8Agwfu1pod94Ws9AqXcCVAhlRFZxvw0Q1EAIgQkWZg2ORtozOeua42dR4DFY4K8N+6wmlicuMF3ZJnrbaGI5Wf069tXEUuFg9edQPxfqQIfZ0cCfysdcLigEB5ExKV2UwELG2zNVx1OO8wqSW0gQ0x7N8r028EZ6X/uKr/iK5bvf/W5ap986rczLEWw8PJpNfmV3+8Z9s/l8MdrDeJT+PJTl4DY9V0E1YdF1UjgXawIfAkXG2mGDwNzl5qFcRvVbPUm2+ZZubGzSCC52to4efe/hza2fGQfpv5/NZr/w+OOPXzmg/kIv4zSapj5349DhfzOCrJPUSMpDOHSKTVyfKEQ5iYS6Fa4f9oRe6m43l4nKcZoSIwilBHH2ZdeJQw2dBu1UMechSdSVVR/dGGfo1dFu++xF9Yav/40Ksk7GumNa492TioplhCLYBdvzp1WB3WkzmAIIdyBK8J2hA1Ypizn8VTF4mo90mswJnlQl/WuE8LwVrxNWJYTGijwyTZfl+1tPgl5E+b8TRVj/NEPnQP27Ccegf4F+5ynvXqkdrxTryxKixGpY0aQKBchwMJvjl1fy5ABPloMLQmuIjiWbP0XjRLzi7oEevIvbuR+F0knZtVw5xnuUg0MnyFa/DGaWAdo4Fl0dL5x5CwC6WGyAwB/sCvQRYCijo4YYODZqNt436lJ/8jfUgXM+VydRDVFOTcA37QYpQFiikyWhjxJRaIqgRAHtT8wTmbZKNRw1zkcDHBscgdC2R5BRYyO86X6i19xZaM8cV90Haxj02WGexzv4vUC4JITnA3dB0YymUjhAlTo3O9/yY+nt2ZIa0zbuWeepA6bmCzsawY8cHrXv2zf+H5//luP/Da3Tb5tWNBw3b978Uzs7u/cN842yXC4GWu4PaGvUScMWXRAcPO3PA8SEU2Ko1oFlcA7AMp+V5diNy8U+1aPtT5w4/otbm0d+ZhxJPz3m8d4DQAam35rPvgzS7PDhy2Up10danEw3pW7diLvyyB6g/IbcXdmMTJ4AdBd3jS9QLo2Sa63IIA/r2Womsc/dx0DHZKxQ/z5axOjMFR5XjsqUKqMbbNR5lMuovnFigTYytpOz3hG9krsnQBqY0wUDa+RsuHS2AQYS9bZ3xkIJhApIl6Cq9DJvlaLO3JJIWScQE1YZlPldNlYBXc0eMAkgf1oRDWh+6cvhlGZ9wS70YQWvpEoG7VUbOEsSzCSEQlIm+8z8MNhAhwE5dK7Mf7raQ9t58oz0A9lNYpy/3WE2KGQr8AtXC504OtDhDW6nniKB22JLBLYZT4qGugZEkAQK8YjvniHtky4hs8XOR60alI/ULF0TuTqG0fEjRE9dZPq59ytNhsG2upKBDMlzrtLBmABsZMjwftutLTQG6E0AcpZF99t9burOpVGXTXNDYRsjn9it8TqeLnRph+iN9+lmgXasvZkcG8BYOADR+tbwC/VCKTjqbIeTV0By3Ii30wjnC6ZwqhblU61PCo6u1DI1c2+txCi4KljbXw7P0jq9oDQFHPNhNrxtb3931DAcat6+erCVdlc47pg9fDDm5MfOI+NTHqVXBvtj4HyL6lU91CC3o/yZz7fvuvuuf7k5n3/XAw888KujamqfbpP0A//iX1z62q/92ou7C3l4iJkrPH2uFywdJwKGx8lngfmJTWqCSeU5MB0gsdzBIPTjkgzb5QfWhlOwcshMaSuB01e5OeVVRjWf24Q35hErOARMnZCgEJrY8v6aBEOnaCeYYSb0CrnTMFTmEXZ3phB0yJCCTlhF4VCzMlHY2FGuCoCcvg16ocVHtPe6cqNf+namwIExYfWSKZG6fpU0e3XPwVfsh8mY6EAhr4r8eLMfln0/gDCKFTwCA2HCWDDpC8FBHw45YDTAHT+SGr5p6ZwkTKJNhn59dXM+0O7+ki5eU01Hy853ykjvo4RADXrJ+saAM47vbv5QJ7i9qsVyYQ3hmTSnbDN2eHZL5tGGsakPq1Pos1eJfmLUbOyOwnpzk8jPE1HzeP4JjjdRiuscgN4GbWnwAH+2G6MdmaPxGttDd1bVw9PqYXE1ikK9PR+1F8t9pg+crmZXorc+yHRiS7cs+5bZ2t/1c2a+INXBlCxUeovlIeCjZf866CnRd9Th6gAgJRdjSAufTniWi4MwWcjiyIlDT9A6vaC0ouEYJ+xGO9ODEwEr2LBPSXVoqbtSqppJTfHeCQ322uRUZ3RyJkOBP2U00oxIYyjjEuKO48e+7eyZM99an33mmWfodkojuFqOgGNX56qA7ggEujCh2rq/68+42HSG4dKxc7ODF5IpenCxTMDgosBkMQd6fLjEtYlZvf2vj2aUs5dG4DFXsFokbfCxpZOSiaPpgb1RVr4zDagVcAKovLWpxR/gkI9JjoRGcMPawcixoYETfh8HudlDqu0xME5oLkiQ4pIoS4N2ENTLuxl9AVDOZG2TUAzaAijbS8n6WnvB8VdC8HJn9+9W04TtZpcrVg0YX6JakJYbx23IJdefqVDLUSQAPLQYrZubRcR4TJi08HUbW75zRFYmCM6hdOBsu+ZgXLRrozS7uiN0clFX0NKcnAmEWJiSJDU6CnZyjorPh6gH9/WF2Dp+HYuI7z6EmBO3grZIJLVCXnDb2GFRRM9tM/3QrwtdujGaVba4nXFSy0agUVzQcmobwzSB+5w5/WVSQegCmGKQ+tbdOAE37RLhV1SzXVawYRFNm4/EoBrQCpZOX6Pm51XjdTxwjBpY2newQWxbVXVRQ2ZuYZbcLScC/a61cp4jlCagNK14NTnklfM1/0Ntas1hGKXeoSPDuff88ns/QOv0gtIUcCz29/Y/Ohv14LMRTOxrZxXf+OYudtXRQurukZGrL3UJMLTj6EcmvzGOgL29dlygb+EefLyKXRx1G3WbazsjZXxP9ra330O3adrY2KgkgQh1oBQFARy/QbIon0VAkc+L+24AA0R/jpYdCEIP103OKB2sOIN3Zm/1EAM4cRw7cZwHMzed57mruh++7kyRIsE8WyuLTf1hpfZ9svqgwKID3pDum43WQAgdtqDg7pAJR3Ct3l2T4Rs7owqaigEcL8+e4q7yk7Z45krXMqnHAY3vto9m/l42dW3O97ijN1PK99CoCBnIMKrytOz83mkdtPFGU54Q94D+DI0Z5TNgMkCQ7C0pMO4ihb194lQbYzYhDQ053iBsWtQQ51IsXBsr0z68uSe0vVPo2JFcMfOkOwcLeOaa3ILjzIUUpf9GBrnL+np7BBrqu4SkJ1kIPR0Dxe6DwLfny0KdMXdHPfEPj2Djw6PG4J5jTDf2sugG+r1sq5vYwkYBDqV2z82MBrQKjDUhAvCD48QBXprhMOZIYxZLRRre53qSrO5IObIpdHU0sfzSE0KfcR/Ta+6uWh894yXAgNVlZlnOjG5GxZ4mDjYcXNmfbmvPegpNx8pkJjS6mE1lrOuR4/TYT7zzb95eq+RPIq1oODY3N//5SNNvvHbt2vH5fKNu96mXm8aiLJe8s1zq1FiOBqz5Bm0dOrS/sbl5edR1PD6bz94zrmSfuXH9+tddu37900fgUgNaFSm6RymEjU8eNdfwsLl5gm7TNNK3mo+u1u9tQja3UWes+oxMZQmgcV/Z6S3uJlM3VSSZS8grZ/y5dOqcIR2MGN84QH5O/AM47as1hHHVcNSTIwsyYGdkEHgr8jOOnqsnv+7MDZn09Iszm56Rd49QR45g4rF1dWLnDxEW8pDzXX/enxuA8ZtQSRjib6VbZOc3AXUNVBDvcFwTL0B6hu4gSSYlRmIUz5Jjxpz/EFT1ZdMB37m7yl53RopR7JToTHm8MoQix1ipU65SB2T3IrG7g6fAxUsVKMO8MqM8kz7itI9xPm2lCqXlKLTrFs07iofd5q6+IdBcmxLDkAlPYmacndkU+/QBCPX3+6Ap6tCRSIACrzUK+rbyH/92l0wfPK0OoUdHLn/pej1MTQPttdhGXqshzXQdzwAaN/xmCwsBb1uRyeOSAbX0otXXeI0/45K+ts234DZTWVEt6NxouDWCjp3RZvKe0zVYmPp1zC3IHZv5rW3nnknslvHD42JUSO+zEZobi61RxMdcVi0AFGe+TDlXZ80GNLZnlIGHD89/5Z3vfOcerdMLSiuA4/z58+++//77/9yoePiO3d2dewRUU/PNjcXG5vFzmxubj40o9KPz+fyx8c4Hx2c+sr+/f+ovfNM3bdetqvfcc8/pG9vb/3DsmApWy/5e3x/BwGPiDDO6XdOb3lQdsi+b1GpcRwTEh1CnlYjVlv87YWKeVoVdsFt4hifmAWWALkCcH1oIzMzJJyRNTDVa+1ZOPZa6uMqTbBdbFC0gpCV5KbA8gTpio9BvIWsOAi+YRTY984LyeQpeTDxMmWjk6zeMU2IB6Ei3IsBMkBiT7zENwzZmh2/G2K2tUwEdQiyEUieOrO3m7yDT95KeneaAuaNDAoUEqKnhwhepF1KUtKor9sE6bDI0c1xjLmAmgFp211Ik+Fi1+vqjLPCm9P0BYw/9DPBU6nqx7txop6PWAFj7oVOKWrXHEGFAIXHyLPn8sbrad3cgRc6n1enbFlQGU1n6U2Se2SK9Fj6Oo0bx/c9VR9FRs3GC6ehhoY+dGc0r47Jm2GA6NDdtgo2xFn48dgEg5+BJ3+XECIxJCnJUu8Oxxd3NTahlIHJ+lrmxO89ahNzloBqHqiWt1+qZN4vx7Q+drztZBnrzAyOA2pDRNCQWctzMLO2LOjH70feNJlEmR8wi98lp56cUbW2A934iZb1Jgd1g/KxW7+4H5jc+8N5rP0zr9ILTgYG/zpw58y9PnnzwPcfvPPHHdvduvmZUfcmhQ1tPznn+GwtZ/OYwDE+eOnVqh3peSCPYaJ+llB85evz4qe3r119VzTPUd2POVZussxkfots0vYnaHLtMPkGdmRhtVBYx9YiCqV/jTBMfcMcmm688XXr7LUkhzJ08SyDidUh/jUAKFl1yXEVxtbcOo3ZDny2U9tJsVzIu5TqrZqHO671rAnCxyIpJJkMM3TEOIBAWTijEvB5iNMGN/iK4TdgL6jj/pBaWhiyJaAJ8/B3fBTR5RiZ5wz+JXij7wVfG3hL/tVLXbEBHCWvoRKDls31Z0KUEdYlhlWDgoD7Iuk1aKxMw4nXshLXXYSKkIR8GYa/gWd8vONaNLnmGhsTBZXuLfp75C0ke0JhAKug/IFGTbuHABjQciIjNx04rx7kzQp+XmJyozWzzr2hdqg/EE+cVbFTzRA3VXqOLvv6V6kD6sXOFLo+am8OHeBTmowAQ3ckyeNY+nwThP6a+Z3Sa6DMl/EEcADFN52bo0+y50Pos9Imm8RiUKeoWWtWuHBq1M09dYdoeTV1veZDo5BGi/YVYtOGcu6EVM7STIf2tnJJaDj9moEzbaU0ceAUC2nVZzkZhODbv53/8e//Jr9A6veA0BRxB2QsXnquOMI+Of0PFEeNfoReYLl68eOqee+77oRvl6jctSuny1WSDrk6UUS21sXHoPrpN09d8zdeMcE4u6KpWYhkcQu+3TLkSqak8zwsyARP+riCoQWHNDKIFhRsnl3FwNBGEdZvb9ZtMO3u5muhZTVeJsENzXwVoYX4RewFbyZ3gE4AOFLTxvBnbDcJqimrcXOXtQnnpbUa6a7UAjEV5K0OeYpstXnemyEK90GUkruXPoJFBkJJ04U4crsr7ITQaWNakPgcNJbuXAejwedSn9XoBpJ6EQ6j/pgAq6WPkA0wAEwKE8ltOIxdaXR9AGzsNDnflZrtNbV5sTLeDfg5qTz++uBOm0APezZx3Ynz6XMrKWp49QMxoq5K0c0p2/aPl1a2lT45A4yNnNKLvYD5Gi4UGzHr4Xo0u+sFR+1EDbS1HIX64Br+oHmQz6gGg+TQJTMDQSnHWwYEaCe500efxxNW8Ss7iWioBprKrF+bM2ra+WoTSmg7NhS6Optp3P81tB8uDJywEO84VP4reopqWLhiZ7dARioP9VAOyOlaZzQGR+jRwQ2dDdci9cPry937Hd3zzLq3TC07DAdem7KZ8PGCDbHRtbMx+cWNzYxxzwjVa6cAMIc1lqAN1WZalHbQj8uZ68izdvuk5kYb5db+I25uDgwt+dClBgeS8ln76MPBwfycz4I6ZZvdPyrRMmJ35ubCD5+xvd39UeS5yP3/UxuzVGkSHwAkOU9qKxcoR1MuiQGJg3DBqnSmivEq2zaHhEfDBwC1vKUZ8O6y7S9tODmiL15EgX3bmCUwU68dmo6bVqpP7ZISGxZ73IoPhT/6mk1bwE4YGQ4lRD8p+dKDlWoFpxky4m8XzyTpQCEn9LnauTNqJCDLF39wJf+pokp9OlsQ5Qqh5c7DBAGKQKNouH1sUf52cJV3dHjaOFALJHpaO9JyVkqy+pN0YtAVGm+gvNABlJ7Z1hyB802ehCp5xlFNDhZ+5TvT4OQ2otTnXNgxNYCvBdkZgceexgT7rNQO95t662NOdIPvFDgYsSW4BjVs7TaDknBE4rLBpNERCu+EnEeef+VDYPZ/PJu/tU9tfNSJLO6XWd9DUc212F3qUfZ2j1Rn25vjcr51ievwCN3+PDTvkp75foxf7+UgVaBU71LBpToSTn4g7jKZzac6Cgxiln2NUd6fUg3n5fTcuXf4hWqePK31Sx9M/T2rdtJjNfmk+3zizv7f/YHWy4XEU8ajNaFtt21PjpYo3xt7e2999ZDTjHB+vXqTbM50d6bA7o9lhc+CIsa78k2E1ioLRLsWznIy/fZfYW56ZgucFE6G74coMm5TNUJ7KWM8Zbb5iTIhoYgWCClvdRIVpCCpXhvl8d3syZwmUm0kSUEH7E3OBlGKK2hHk4zTpzQ/RbMsHr9q9AYWr99EqYEEBpKzKKTTN04Xxai9kv/V9no1yOvo1kJ7Z8JX292OCKBwWwVyU+IAppA8pnSW9ixM3WFlMaYoIOvDE7bLbFqp1dn2MhpHO91Z9R1Aw+Pjrn+nesQEb45ZgB5ORMNun9ay79Koan2haNrY1BklcZSiDKMcW2RiO7esymdtOzswgQK7XDcdFKT6upNXzwg2mj5xWrcDmXI+J1+2xWiu3DtaFQI2H84ZX1hNyhT56WujmTnXQHJ+pIKXFtHBe40VzAg+ofwCGuE6xWKCsefybFlh1zIXJSsneYA5XkDIozdpOlEF3omwaKPzAqMnZ3WN64wMaKr36dThtBivXz/opXf9x2yDjmpm4J7Afk8wpNd6x3qx1GcHdPffTP/zsh19zmdbp40oDvUTp3KlTT8zn8/eM6o120JtrOKLAxgDUY2hve/vYzs7ObevH8Su/8t5LR7dmu8YUBf0RMeWk7gXK5DFwhONuNY2qZjfYei+ggCRbxcRF7sEGKhZQqvopzb3SgYERIVLohbJ+lXA6FfJtoJNyyO3aimjqMwXzBTk7kROEEoazZu26FKyL/UCgFXkLtBl8FOB2c8QDwBM7FrhnwN4MJpqYYrQP2YLfSNcmLSC0REaPBFts5gbpmkwASEJDILojxEcTYisJ8IMV87GkVzUEAquJBtQ5+hOFsQSlg6yS4CacKa0irhBxogTfMAFrFSQi6AvoOt/xIitP5MDFLZqKM5SCLT7EuCI6vDXQ0UMcwii0IVBUjuksCAVxu1N0bFVtgnjdivWWQD0otSAI/wu0Cevh36sDaD3u/f3PjCv68cLmhh4ZMCPXcHjeSpF6rWoBqm/Hg3cz/UevYbrvuDR/iHqtmTNM2xHxKSjNKd5NTTtgQbxyq7iNRE4YGDSRNGdg/T2qp/OIVlr0EVsZGua8/tVw8w1XDOqQ/tGLMppY6tEJ6u/RtCRk4dr95FtiO/lWnUoXXo4k2OhYRQx51oMVc1wvNubDcPTY8Mv/5t//8j896NV1+q3TSwY4xrR/7Nixn5y3SC4VmKaS0PlzqefBjr25v1xujWaXw3Sbpqeffvb8+HE11dr1H18VgahlFPxCqNxNQQYzWt+iPvoippz5qELvGKsk8xAogqiX7S4160dV7w4MNQLGKsiUxVd3DlSM6btgG7h32iQs29otfR3SNO7CMQVl0K+X4IQyg6C+Ek+hj4nSMs1UIGydWObxH0CAe5AkQIdekGmmKLBDaIr1t6Rwxh1GIO9pZScK+DB0qn4gbAo7inHgdRYQ3QLmMO4KgeTtJOgUgTZkraHv0lxHBwEJ71u330SH+PjnEIRIU6drdBVRAHCBlXV9oAqyhYGDk3dI0xRQgfGXpItctRyO2VigvjRtiXi7NTMfz+nbAXQnMKuxTOYwN0FfV/Xb+0S/+ayaS7Y2DEjX5oEGL+YMOxjWa3Xz4NFDQm9+mOg194/3lvX05nEBWCpPVt+PpZnEkp56wmoR7saKYLuNJjTpj2J51QXCUnz++7xOgEiSyw0RN7WoiUUBkW6NbQHDRv5w6irTL4+g47lrujulRjCtoGLfnEKXzaRi4dyj/FzODDa2WsBL8R10FGBjaNFQa8CCMr/7JO2eee7qo9/85Z97NVu7Ti80vRQmlUijJeWXNjY2bu7v7x8ebLVWB3tVi5lZpfX0uELaHCfUEbpN0/F7T16iGovDhQg7y+lHc/vNOilSQFl4bCKzkfbCx9c2xmEpDCrGgWMrJpQVfN3rYpwxndqogzgDwtbx+Rq0p668dsZZzzNTsLtQrxkUos6qnSiBerCUl11NL10lCaw65mfBCHZy2xxRMvakDEWrJWgB9aFewjiWSPJxR7Msxa8p/Rrlgimn8n/aVJHMSRjMUlAodwgPL4Igd2HM2VKeNAfhVFyXvMYmRZhQD5RVUe1LVLAbqyGIzMyUyhYOAdp+SYIpfUC1ZD1dNIyxx/XA/iQ+gNszvipQcc56t+vc+Sm0w8vGL7ujED52pAbKMgHJB5np0qQkRoOJwUidpZnSBCg+XhpRw6GyW0TA/E3/UCtHYho2Id7CgI+fH3iW6cpNoiOHKLaEtufM70IPJLNUevBTr9+s0VTH9159kunoOG8ff07oStUWzAzG2WFlGIhMKAYzgHXvWwLQkS1wx/WIt+KfrPM2wKt4LBFaGXdLC/SjB6upuaSRmNWk9CtPlLZt9lV3js+M6KRGjGo6dI1JCbWZDIswo1h/DBL+hnXr8GzgoqaqGV08f/O7/neffeLHuszW6QWnlxRw3Lixe3FUYeyMg/7wvPlKjRiRBc3w5jHPo6JquG1NKjTfr57Ou8m6NQV7k5x8eoGD0dfUeYNzMsYQKsDBQ/AEk8zJhuUmvxPqDu0KxMEg61SIDC2GbAUb3Jy7ru8kWPAU4c2xPvFdYFnGhA927cfEKTSTlYTY9lztV3LC/vA2u8w9LTT6KqC3Lh9joll56mxJ+XBQGDVYUScAGfGsgbK4I5O22o0AfepqTAggdYg4ASUzi/KQ8oQDI8aFYgZpQroJCzd6c/+KR29U3xYQPE2oQ9Zk1wpWgbNZPq5AmuHIFZrkRQaImpkC5wAHXbUqAjSzFpqgaz5lC1s9L9QU8eDdwyhwq5nBgJTNt84B1evdOcLWr4OVXdQsOWTjAjDHtBPqtW2U47gT5NZO1mExa2oKog+Omo1z14W2Dulqn+1AswYyCmXY7qJ1bCYFCGPeYmDUrbOi/g/HjhK98SGij50levaiVqY6n5YBBXZqc6hkvwSPKYzMA+iV2qBsm36JSLDx+ND5XDgfa9Niadtmiz3VMIua9W6M/fWrp4S2x89H7lbQV4Mc1e3Bg2U4WOwfTtbnZG9jIk6ljVNqhzJr58ct5w+/dvb+7/u+d/317KmDWdI6PX96SQHHaE65MJvNzm/f3L6r9qArsRpyNGaiB8LxoaEMt2200SPleI02erP9SO0wd/IBJFQ/yvtxjyImV6fuuJbPJpPgA3IxRsi9yUPvMHkY9OmqznFQndN3HGE6e2VcZSxnOsk7J0EQrF1j8plOySDJzlM4GXDwBxAApYiB5jhFHJQBBYFoQTumEHASESs5woKT+cdki6SjJ3hGpFwRaC6YQ3oZnT2X9GUQUkSd1PL6TMAS9HJ8Y+hKzorjC4QOxdhf02iiPkSIIL+oVjZIsZO0M5hA1gRNBqt709rFHmdOwMVZQsYsoQSDUX0YV0Yj3NkRpKLUlNTr7aTUKpj21Vfg0x4c2umq1Z8htDk9zkjhKN4+WpmoAvs+A4ca/SOchlj8GgDNKABdwag+ISacB3WQ/Mg5pmeuVp8Njoq6BqJMjmCvV3WniN1Hc1fThOj15lA6StfXjFqC+WieeeLMuGjYrTEwxJxJuUUq9efFCYH9av9E/jHRhlwIoZqQPIxGaigZYqsg8IpZvVT6LK1TGTLbraDjaQ2L/pb79V7tW/dnqePNAYUP1bDcsoZVb/4vQ/PfGMFGPcG0zO995fzyR5/c/7N/5c9++Tmasst1esHpJQUcZ86cufjqV736N0f11qf74Yc+dz3WudlTxyXF/Lb14ZjNqi6ALhrj8cUqGYDPke3zV6gXLMwoyfJhYPyRp1CnumVU10cZCBCoU3mHCh3U6f6iFqXb0O46NppWRmZ4bZeaF/0wnaPJJwlr3jH3SeLJg0IJX5xyva6GVPAEukmZGANQprQDxmZSOoQpJR04QBnWTrAESjGh9ciQ/pENlJqeEmx1jhYi6ViehzLJsAWrAKlICuCEMlZ61xQQFENK+emZJFGxAYBMofDzSPzIsSOg5TFMqYWmLuwfajR2rViEKm/RLPs4C53AKxKnrgYwi7romHdnxLb10o4ifejeakqpJ5a6FsCHSaIAMTo3we1ksGiVad/L4YKkFGsDrvL9jrcf6YIvi9FuY+TYz14ZWmCvzZmZDyW7ovlGFDvBWygcqkuhLuqmCK2MzUrTev5KLfbBu0btxqjl+dhoYrl6U4OHVaAjru0AQIf/ejudTwn1f93gFKObgDea4HPIzdDUptqZGqMjxrKZTRoQGdv3689UsET0mQ+O9R4JsrfkPKtllryupsHCvdfPCjbsJFrd/FuW8/tfsSGXzt74L77oM479MjRxnT6B9JICDqohZaR8YNSwf2VZLIdRdae8ZuzoRWVC498hVdUuZX//Et2m6dSpUzX2+3P1ALxxoA++BBAm6hUMylWkE1oSE7seQNbZmeMbrwgK5v4qsjyf3Djx+4SCtyb3ItFcqmNXDdbz4MmBrpwaJ/v+MKpmYaJnxVayFZDC0UwT/B3DMiE4rdME1sQFXzF29GPq2s+MaM+vEnkgNrbKrwScYsQBHLRBpi4gEbVoLFxWwZNY6WzObHGRkV9Th0YT+0HZCSj8JzO2OivV1OzeRu7zrakEOZX+cWgZYVN0HJSVNuYHDqn2HPgJFew8zjpKF8Apx3zkCRmK15EckKRIdAuG6LaFJqTuODKMApbo2Ja0HRytfgMB9ZJa0zZ1MTZA44ICbTr3HHh0Tx8wF5yOTutDI4A/e43pw2d03g/unMyqKWlbPW3niPdJgTqKfS+kjh4FkCfuHqkOl2U08B4ftZRvfJjoidMyaitHYDajDIs+cKxzAlBJ3170khKcM0CQ7tgGpj4DolXe53O41nHR03YwRF+frBqLesz9lW2h3/sQ04lNaZFjm0bDAZejOFHNRwUbNXgaj2qNObf9RbNjd27Qmeeu/o0v+swT/7SryDp9QumlBhw1zPlTdSlST38bhtkoU5fcViyzeamBwfb2doejhw5/ZOvY1vvoLN2W6au/+qsrf7jK9fRcKbGH3FOuehIUCCwfQgh0m7xM0BD5pgnLMrUB+v6E2eFUEgFQQf3KGVXkAXj0oaaqLtXTn+mVJ0fV7/lCZT40MxoPKdRkRSCZlsQkfwi40CgQsHwOoayMbyqFeUqtaHM6zjoBOQMtsfEg9tscaAV9XpDvsNU5/ULASTSYv0A/UYAnpp6DsWTeYd7At0L4Yz0ohB/ZOJDpKAKBUqWtRB042qw013xbDAcniHcwlij9mPQWSqGoU6dlQHWAtTrAdNWilF7iRlW9mVWQekhKEgrnQxyfBWilqhYbTwI5Dk1LUCNFHjtE7cj2Ow6rc2A7uj0aCCCPlLbcgb0cL+x0EKwfr+wBdDMkM9AVtJMs6Rg9jT1STScXRz1oPSOlgqKNuVhrFCxUp9cFqRZLwjnU+lMcuHAeYpaoIOYJ9matZ9X81JgXr3/VqK0cwdiTowC/sdBj7+sTTWM95HgO8NXtOEm+4ZohQofoKE2szUMA5n50xTS0yKIUu2eiDXZeke8uqf4nT13W4Gaf/XDd/ksWDIzaKdXOsxS8qbmofs5VQzebbRAfO0Hf9T9/93//17EKtE6fcGJ6idO99977wKi/+LELl86/bWvrsCzHmbE//m1ubNTOrVFIFyfvvPMrn3rmmX9Dt3F67uzF/+ree+7624tlqRuIzTleGVfjt4KTFBA6AXOeMhH3wSDqVlPSMZZcYaJT2wDPZxmSoCUEnwTT9VV+U90WncCzkZM/eU7ouYsa8XDsdoptolCrMnXo6NUGBJXocJLz7ngbAMf0PS1SmbDKLvMtsDxiwWecTX3qXMJknoUSzuhVnhTl4Z4nwhjr1Pb0RWHZKFrpAKy6VQU9RCjU5F4mKKjJdz35gVV+rLn3Y9dwJhOI0tE1ymczvdgOjARlpWnXGJpGDpgGHEEGsGrk4bim95sWx87PCD9L72Nz4KOh36HSBB7r/ZDf8LyHzVZVu59CO4yagqE5NW/OdEK1HSpeHdBu9e3PueTS1HewoJbDnVhdsTKYbakIHUzToIpmvHISxEjkGlvjxt5oJjgldH2PW4hvb2etUtVIiEXTXBpwc0CRCh6JcdIAh5XhnwrOcknj42pp9NuogOe60IefFtreHjUdW+pL0vpqlu9Y5soDgJRpP7S8i9DUGy21guyD2v1SCUGu+qIMmY/RTM9VoRhHuvBh2qvamkNCn/s6pofu1HgjlS/VSLLVLFXHQdPajNc2Ru1G5Vs8o+GBVw4//NhPf+SrvvzLP32XgMWs0yeeXmoNB587d+70I4888lU8G/7x1WvXPn+xWMTS5vixO548duzYtzz+xOMONm7bTh0Z9gVSXDGbokAULkmgJJMj/3jeBbBImIHbu8F8kM0xSmpw1sxJH5Lddx2IdOVNQQwZk2p29vHnax9g2hpH2qnzRDu70g6YihMdO/MFA2iSaBwDQwf+GWtlivYh0wRhb/cHy7D0lLPmu5ie6pfAXQ38BYQmwodyddd8FgpuM4E2wms9BamDLZ2w5nQ5cZCystW3nszLbLsJAC7WPEaEMFif1Htx4iVTrratK2Zz3baOmMdXjJq/gZcWeEmBW+G2P4nMJZfITtRtdnFDou4y3lTawxCUZ5EAOo6/GIVyT5hOFucDlADc7g2uLfAXbEeGgmEF8nsLiY7o51WatcgA2OqoohSIUC+BeaRCG7RrVhIM7Tgwrk8ceVZheHOf6TeerT4JFSxZQYw7UiRCgvu8kGm7IogIHjkgK4RlpJmTs/q5jCL35NFR0/EI02NPFDo3mli2DmmwrQZAZ+r8yuxjkgmnCNK55enj1Hx+XENUSt8T/q5/+oFwBZxdHUjp7idR/47C4Rh6aKzntV2mn//IaDJ7LdPr79W86iis23+bz8a8DWOyYTp78JXDL/3Cr135U39SwYZBmXX6ZBPTS5/aCHrzm998bHt7+8tKWXzuqPGYH946+p5RrfXjH/rQh56x527rTj137sofv/Ou4/9sVJfOa5C0ATQcCuB7DUeLEKkGcJ2srl5ksm18ROh4Ne1oV5fr9NWMJXZdMKX5AVX7IH6dCaBXHCVDZhBadUJXNfbVcWX09HmhS9dMy1DXKe4tPrCpS00UidfSBcoE1Hg53swsuOdwCDAcO3Ff2964w909r5vrotmEYzjb2u9iuxFqSGytQjtwIVbsviL1NDNG56U1gT5kEwYQvBjtsD03PjiLftTGh8A39QDusol8mqp4CJRWPwZoLRugcaEwwZRhUnAHUK98h63IBDr3dcAHYhULfhlpfrFeRywKwNCFTO7AsifUghLCMvsTxqrlJf2FAxKMAV4dEelH4BKVu1cd9zjgaJe9X1rZHFogF+xeiL6n16o/QfWHes+o2Ti/zc1xE1vd3FBs++vCwYbkNlXPFn3BChAtwRBHmf5eryExIS8KMPbHznn8GaFT5xSg1rmdZgkyR+Pcms0EFYk+MmoUimi3rTwDg3rb2uAaE1Ig0bwriMKvRwGWNXKw+cy2AzLGubQzY6qJ6O2jeeWzHiI5xA2VlA0/d6aa/Wc0e8XDw0d/7Ree+6Kv+eJXPEUHTIV1+sQT00uf+vn68d+/LdLFi1e+7Pgdd/zAopTDdeoM4GbgdthgGJQMhDgZoAo9zmsOOBB4cKrZuxWNpG9HvzXS2SyycP3uHvCdBzmnuSWZteZZ7dC1/uevFbp8jWj7Zj1HR8MP65KDQ53ueIMDkPT0CkFMKSDZvc19CcXqkTBYpqGWZ0kQQLriHkD4CyvQqQdDDXMXykUDLqFaH7772RbDTGnsbWagezBeSoHqZBtMOjDKLqN/CA77LBN4JJLbmTpBIdFhCiYBjAm8TxSXoTwsMVOCPsaLoV0ILZMjHb/OLixTIOaMtxgLXa1sLLe6g5bJyvLtxMXAA+OYN/pTCEvJnUogbLH+Di7csTHaL9GEqJs4HXBuIJhCMDEBgmnyIupOKRVrL+m8qqcu13fe9yzTM5eFDm9K58jqvCD/bNVPqWljQs2gxC4lHycJnLz+CQDC58N5B5tpt9qebKfKc+d1F8tCNF6HmiWkzYHBznbvIqRafwU9rYv8WvhmxNhN006rp4ErKdzRAU1BkfngztZi21ylzed6s5qJ3voqki94ROTIaGqpW2nHxUGZUZk/8NBw7qf/7Qe+9M9/1Zt+jday6UVPL7nTKP32nbXuzDHtFrpwnOjGSI3DxCmkgINFkskPwAV2TZLfWj6d6DCG2vN8idUIsNHnxffOQ+Lp4KfSPe951c9qTqmC/e6j9Y/tJMiBFi0GQglGVRkFqroaGHCB7NdY69xW9r71yUW8gQdnsANPBPSkUb1I9fvcuVjQpE6dMBbqV6yETp0qhOMQPbDpp6ZAHRKNH04rE8LSRCe5+rm1l2lFo9WsB/Y6aneGzidGoK2YproDWnnHPzIWBmyDhS2xLugdOUs0aDVfoYS/Xg/0mZBpHazJA3EKf3jO8YW3qJl+pK9/fIWH06FzWsN+3AQM5Ele+Y9qljj9rVxw+hhMdw2JhUBbpFfgPBpWHzszahGuasjycGmy8sKcYmAjwI+PF6bQCmptU+PQwxD7Zl1um3eibkLpQ+aahep4Wb89cJLaoW8fekroxmiyqCaW1ifiO1mATk63kgCGOHmQAyUBoOFETb8OfX9Zf5VBQZS3WbyVlkpY0RJsVk1rAyBMHzglUgO+fdFbiI5vLGln1Czfcd/s/E/88Hu/6pu/9m1rsPESJaZ1uiXSjRvyimGj/PjIEN4yGNNWe7noqgInPiUOAf4GQk9T6CqYI14Bgg45aCoBD0WxzJCnA43V95kw+qYQvswgEPSLO2rp4V8oDLytKZQPkBWUsUASSOjOOBPNotzXTQrT6k7jjWS+3K+Ap+8R0pK7Owk49PdghBbMWwsP5soGmuxyp+XwZ5rmSCgESNzTW7AqpKR31Ol5G5IpAOPKpbiuVeEcdA4yqC8bd1H1upS+j7tCBMYV9SDa+0PbKXHNM3Bhg9n34MUBKAq/XCUrUAJwLg6moH3QhE7jAWT2mgtcDoAZqkm7z9QfRVDbZs4Xdfvrh88TfWg0WWzN1PmaQbvh2gk91CzrpyG/gS72BmofEfyogDfQCGDDzVael8fwcFr4VttaxnyjhoMX+shoYjl/tWoxqTmHV9+IGkSMTRviZQj0kIP4cLIViqBk3lXuq+FmKNeEtP4tqRXDwHSt5Zwa27bzZKAWPbY5ulaajq/ujPV+6F4Z/tCbee/IBv3gL/3cL//Nv/bnf/9v9L29Ti9mWgOOWyQ9/fTTh1/5qlf9z6MW4Iv9JNCBweOdqFN2FHSQDObhuak/BptA1e2KerMJQO4n9cq04oN/huyjFDrBlB0zsDNyEIoEIMC/A1BIkMOETq4kk7gMtFpP9EHI8nqo5Ayof9K0IYwCnKOuSuuyAgA6KctdCe26ryJT/DjgsF+8Kgi7FaAJ1hCIKL26/MgEiHSYiQcHW5MqR9M5mHNkmySJ9konvIXy0LcecKZmy5/X+wmOpsnf83oyYchwPKrdwQ06P7uZyQdOe9R9A2A+dO2mHpCgLcvNidZlMSa8CMmnyLWCvW+J1id3LnG0LftQQkC7YPdJI1199Ayipy8zvf+07ZwwMOIhueu7C0MGAQRYTR+688PLzHYIFOGnIiO/UMdT7kwa/uk+nB6lVMhNZjk+qzllKbpt9pnzqq2pjpq1/nPfMaKqOMoN2Qo4xIK06XxLjYwDDd+pTOYI2u75HI8twD4fKPiTg412o9aDKUDQrGlSpUZIp5t7Mjx4z7B37OZTX/T//T88/PPdAF+nFz3NaJ1uibRYLGZf9qVf9kcXQq9nshhMPqk7BmcTlUDBy31eMhFjEYKbQ0J2PN2Xk8ITM0o+7hmTi1cm7vJL5pw+HP2M9TroP7k1lnrUMRWUxnC9rt1flMewrssv/ly0g7FpTAh0iFKOITlX22KmDaAN8yRzol4YEzBBeJQhv+mBcTy1r0DD8l6CDc9jleYc//UpfXWCTn6d4flg7tC//pJf4dXcCYBmV76bhkwAcf94fAdMML3T3+zR4PMHYk1pBJ9x83mTdBMM+8PGDNzBfTpoOss2JqEzLHvugKqnLJ++VmNtcLMFbJo/kms3lgYyGgAQ00Bw9g3LEH0UdecESh0otPIbdpE0F4qkGS4+cTeIN7r96VzXc02Y7j7Bbdv71esaZKuaSAs6s7tmRXjFxwhpK74TxccdAqGS4zBjvsBkBP5DOIZlct80LiMgkvNXy/zIvXe95fd+zp/4wXf/xD3b9NsNinX6hNPvhA/HOr2AdPLkyRqR97pNMJSDRIRb/PKGwEphyvpkIvEUU+QKkBlX4JinC2PnTpyYH7UBDmtC1U+9dmJSK6IQ1cGBUm6gcHOmBoaLVT5vTDZXcAMBWJqIKqdSLzwk60PUawSMdlPTSsfIBB+XyHHCRa2dupr1DKBU8l4MMMeTekIftid5ojcIAZYSRYsyeviql6cUoSAtasZQe0WTctg0NWiJYi/QxidjvWDHRFwzWqg1LH0LSBJChwOoDxfLg5EWU8DaDTqBxsGA6cYOvBzvrJoJIyYEYaOZUAXkl5xuqS3Bwvo568/rgWqj6WQudGGb6QPP6uObZkZxX9Ma7Mt3pIiA47BQOHhqKemBoyDEe8bnZta9uIOox+4gjm26QpZvmc5hGyVtgZIay3aE/LhaevAepsObRB95SujmTdV0tGeK+VoBUC3TeVT/LFCe1ldp1epTHGBZrBIfLzi2oktiZGZsoPrTQtjXNGo4uO5Kqbdnow37zFn67DsO3/1N48+/QSuDf51erDTQOt0S6dFHH63awwu4EmmJiXDd2jFKF7KUq9VkF/m8Tl5Ovsf+Bq4M4haFKGmMXVbzNMaVZh0QYANNF51QBMALnl6fuC+Ku4EKpUnC/gTzQumxyidkcjmFJKkwLhQnaHqNygHZMf4WIdirkGprr0sIR2OCnZZWQYObzQ6orb2HYsPaX//3QEcTmriAMHEW9VRbtpaZNE/tlHS0Yfg+HYjSyWbY8NBU8ktshvN+97FhH0elayV+itEnwMaELnHgGmGf2hhN+WI+ABPCygHbnnNiUA/kVX/nMWEAV+h9TudOHFwe0r1rEzkASP8DEur7rVSThND1fdYoonXr5lwyX7ZQ40EnXfmL5aO7Nvy+/leghEJAZxtWfpDb9BPbWsJzdJJMM+BDVLCQ8d5ih+juO5je+gjTXUeJdm4S7e1VDS43Z9PlUrpFSdRTpIurEQfNWZniNE7WFH3n78RMkfRVWRaJetYVnZ6dI2Nd6jbZME+VnZuFtk7e9eVv/4pHj9A6vWRpDThunVTny3bjebY9QgAC8ORBTCv3ZCLs8iNy9HWGQCbAg0MbEh7gxthWCo/35XlumqDjqfSmYAyBI/APGZpAfYU6cFAFgAbFEhC9TJ1gaQzaDEGWKR9IQZOonD4ZmrWLG065HUVwt2oLGPh8dCJoIwj+pJaEFqNTO7NXL00aTM9XjPT08BW3QDdEHwPTtrZKIApezZodbEE7OUep95GXEUBLvL/1ptvh43krT6D7RFJsy2oLYwXMlKejJqoSSkBBPX4LKppWRoDAnjkR5bk+HHVecYqWWPPruIFxHsKzLzxAW71ewUWND1HNKDd2LfppfWbQCbAcJWJZmI9FYYgYS913b2c4fUqOYN3NIvE8Cexy8bo4jXCMWcuIcMxS7i62HwJ0rPXeHwHG4c2BPuO1A91/N9HuCEJ29nR3y6J9qiO8dPMeflgqWKaNNQRHBaiqQMNAi/05aFmKgGYo/WA8H7F67+3OHrjv8/7k3bROL1lam1RurXTdFqXA65loVc9LBCIRRU9G5eSOERGloGS32ZowUH5rDFgkz4wQ1Jp0skOFNoNMsZVpYz/cC3tk0KvwCZsnqwJU4E0rL44095cZYjR461ecAKS37/cOFuRaCyQ1qvj1HTMBuJCBfvCVvHee163kpa58jyyR5VkfuqCoP0syfJo8lrSd0uwgkJDAkQ56ViR6WFbAE3UAIrdXuqmGJxVzR04kf9ZJsD8JnnHwEEAjR47WQXIAwzsS7ctxj8/B0NKP6OvJMyCgw+zDLkzjITMncVcVhBjYbswXd6f4HKoxKxbjaH7sNNOlGi58w6rPDnDsQDYXlgW7XsFNmh0cxFA8FKDdR4lJb/XbUCdM1BAkzX10as4Fxg5Gc3XeFJRrY5abHaiFD6/nsLya27bex58ZV1OjlqOGlB/2NV7NdPeNCn+tU3EtRQv05XXM0V66eQNp2jdm/2vnd8FOuBbLz+L8tI00rIS5+5WvpHV66dIacNxCaRz458llGk7sKeYIRnJAMlt7TfGvryzN36IEKxFjvgyr9QQxyrckGKdM/AlkwvwVozC6f+SqmkE42h67af29zQLrT22Si4eU2r5zogcI8RRhOPRoHjkuYFDuO4NNWgXHCjqqH4aYJA3BRkhnv5ZCJcnKUZ9O0HWCXLJ+EVPcNUDZR7nbwQV0ioYUHwztXoUkK3QnZcxZb+hnv+joo6Qw1vrmuPJ4BwMhjZ6v1NU6DBhoYuW+ttkBSWgUDCA7UNdRmTWgwWml49cBjxwIGiTAAE+RFhPQJEGQmFOsDg0AcEYL747YYtpW4aIhwceO/sgZpjNXFWx4NFkfDap1GAJ0EEHwLiIDHVYnoWhbmgRzDivQ0Pq0w94mWhCnX7EgcsIOJlLbJ5RlEXPk6/TygG9su0n2q9/G+P2herTBltCHnhpXVDvcgpjNdZKaYtS0ubZwUDOPayxsx8rAAUhw0oudEOt8g+JnjiXnlYNIaEba+T/1vwq6hkplptmcz3/wR7/rKq3TS5bWgOPWSmdLkeWMW7/IOJk4IhRSz7IZl0pxcfLFGYP04CNuGoNrzKYQLFJ7k4ILzS4LQYHLiI3iS2pKiFwD4IJdon7GKLwhIt2OjW4B7eWiTBq4d2C0Z2LrZ5RP8Vvgd3vFiwbgBRTLlRHBywEoOLk1dWSnrqLBwIn6TpsAN6IIWZ859G32/gi+GxoYDoGg/BzAAvZ7tCVq21fcgV8I93wtchGom78smL8C2wGcDp3suAp1wT3QdJzjbxgfTkHu64LvSUFfCjCBSI7UrEvecxqiddCFa50RLWI3qVlDWA4wh8Hw8fDbQecEBTX/eg7NR88TPX2xnvzKEfnWn6uCv5Q8M6R07eEIH+8FqsZCYsD7lOvms1CYnvS+jxuKowU0NrgEz8jhrmX6wkOWPsh6fiJBS82g+lAsRzPKPXeMoOr1RB98QujKdVYi1Lm7zHY5ak1NzmAmEAUuOrat/4VBW0ZQWaKpxjT6RXKqcj3M3p8r1S47/jhMP//L3/fNa8DxEqY14LiF0mjjvLIxp72RwSjgMA86AWY/FVg652D1EXc4Z1lwdrvPKb99LdCtggV+C5abmbABhVUxBmvs2J2RjBafFQAg+ltrFRiDfcWSzGxgEA5Qp6hjv0Ug2ucHS3kN2jUBoUAARqYkNJQ1le8EKl6kpdPP442guPTWuqDNA6/sWQASDAWqjdqo402EejAWwtT3ITF1ISjzNSJYFbqcCC1X1/dJac4i4lnx/KsZKfLN4+5XnIhWiEEhQEK7hhJYqOtHEULMSy50I9MchOS59i1JrQE+100DG3vhYA1arqw6QBqnOfOkDzimYv2cjwDjyYtEHztncSo4J7jH3ak+Ds30AdtKcSurF4iHnXFnWuy1G0SuOeDOQXOlQ/xxSRke+ZDOUSnOk3JOhcaIBACg0qG2pwYHO7bJ9NbXju1+luj0Be2v2RyJnoDBtVFeTgcihaKSEhf68Vli145rbGBIkGOM9n5ZSJnfc+/8/NkPPv1dtE4vaVo7jd5C6V/963+9s7U57LeJgUueNi3Iwl/bRVeJCoGNNb05Uhmq1+Iob0L2kkIgprNzRnhEfCUDJ2oJ9XKDrMxwQisSK6LQWvCUtfSZTPPrhIb0TpLODB1BpayR7nUp+WCud2iyzhViRoYm0R79DYQzUCTA8PCPpiVx7/CI3yPAWCAIv651lrgG3L+ji2eUK9JoVwgxJlBxIWWgPkJoPoBui2oFwIAxU1P4EYdzMuvqXohQPeXlhFCy9+IcDbI2C2jXxKuWYht3iDR1u4Ex1AAIbEHuOoY8L5hb3M8IpAqbkGdKZ8MYA+Hz1L3Y8i7Fd4oIbg5qVKhHy58ZV/iPn2M7iC81FTXQXDH6F9uNkr5WOARMkANSE8E+6fu8eJCwYmADhoPE+BIDO8V2bQkhonMTVvQxmtSsj1acPL3fW38MtLPHTbPzulcxPfxgk/S0vVN3jVA73qA6ldbvxfvWUJGPCTUFef2VsH03J6V93uTOLUp/EVa9Wz08eEllfujofLl1jP7SD//Vh36TDmBD6/TipbWG4xZKN7ZvXh8/9ut3PKBK574Lv/ov2E+D06zAiGSeqGrn3CkQKwNnov6oYQtnNSjgdOXudcqC2DKSrhbSq779GuHz0tU6BZtdFQpA5LsJOKtOeby5C/i+fGRDhMIdns38Ujrpio0xfAasZtMptCuOesaPROqva/5eIoE63ypJ3iihvNQFB1tRxQiKBsvbfUDYzELS0TZs+4Lty6pH3kkVQs2XZAPg2Rw8DBogd7iFjK3JIDFCXSI92/frUbd+1KjfkNGauRPQXAqhf4D2qwSJBVvo88Nogdo5HCzdTOPJPPEcJd9vuRWNInpxh+lDZ3Sibcz1HgNQCGBA1IUUJ5xvVkaMx8AdNrcFHjYklsG9uCMpziUf/VEmSRz57qah0D9xdAUJjA6S3hwb/WSv7O/rOw/eMwofi9dxfVujlSoosBOkbRiVIfdE4ezlvvO64RJaHTvArYELC7Fefw3cVMg19/mhrRndcTd96z/5Kv5ntE4veVprOG6hdOLu4xfGjysqIwZasdFbSibOoQlh885Egc8gGENQ6y0QrX4BuLQgcFAh4yuZzp0Bn5oICAUuqRZ1JzAycKPMPyRpluFldloJY6+uFxWO9nk7QjCLtcUFrdUnhGEwZv1j+6R4P4VgUo1BeAvFdlJro9afqfcB0XJ0m787d1L+tX+E4twc5tBCDRYO2heSPOS1drhd9ztPv61hsNt3u15DOW/YuRaD/VUVdj1LouYzH3SnwGB/wb+ZE7aAHcyFC4IOlVDcdhM4fXDkwKAwmuQjCXyyy3J8+BihcMbM1XlSMlfYPXgosIyXrlzJegoBLKXoY/ba8bQNUFDMk0Acoa2JBvlYMLBxfVFDlmusjY15ClbPWqOH5hZVH9NEAAICXIC0dUAVdE1at90eoYaycd+AdDcauznhbcFzTfr6MOVopk4b5vM45zyZ9gPnNNHeqNm46wjR6x+qB8AJXbsxml329UDH/RqzY8ntFNo41yW6E+utZcY84a6n9Gm2o+fb/OAa2rzM9TcPW3O6417+zn/+tfS3kpBdh6/Ti5zWGo5bKC1ns2vjx2VfEYXYZ/PEp+lWSlLhgEsUcnwBtnBYHegiBH4zdedAFMzIvzLma3VgEwTS8cGIbBjPkTNygDcIjKxSeVusNnrNj5afrsKSM4R4ALW6Q4RO/sfN9i4nXXNXjUR5vSjq3/UFbC6mJf0hOGnSd1SfYhUWQkK/SOnBHp46S8bEvQyPEFlTgX5ypzvv5abih7FR7PyKCnA25/XALWlnTNRDt9pWSUlJnCKCgC72jd18QRmvxSvaEd36x4GvPVxQ2gpP6ONlEOWBbX0VQtsn7meR111DIbZjxUrGnPNZB45RcArdREJe93xHOyHHG0H55CcYF12911gbj52hZlaoZpU44bjm5zsxyLaq4uRg6scRCH6Zjk2Gfm7/aHvdZOWKD9z6boafBBY+F0075XM68CdN3onOzy25AV2Zunnt81Wdbuvp0URHNpne9Bp1Jj13aaTN1jgOq7aj6NyvW2ur57HWQysxxKzrU/j3lDTdOZBvgGOoZ8wWXWUf4uHESfrX137hR/+v/LVf3rOUdXrJ0hpw3ELpWCkjzqdzsXhh31BKEZehOGegVQYZIIJSlnW8ivNdXMXrvV6w+Qf4v9lFEK6WfBcHA4PBLXehAk/7SMc4ua0+LI84fEzfadvnBmiQF83QdlaGP5OURKh0j5bGIVJalxDSRltdrZq9OAimye3gKEsX8DuEv0iccxEHS0H8hAYAoC1+xHiWY6Gbo30TQcYOx3otESqbJ6IoA0QR2SF+LlA1r6oBOXyI6I6R2R/b0jgny4LjCzPDIecCs6tl91oH2xhGqgtsB9ICQopoBRp0w35FLHibcWwxOFHCWGfUYjgIN9DaxnaCXa+MkEzmi1AKfRfkOB/qxaH1TdUwjYt1ev9oRrl0vcak6IGqazRKyT51EGWtsLaQaQ2o6wyBOkqMKXIspGYaJgCDOSNcC4Tb5Ltgcwa2ClMsSHoQkbRAsBmHF7oPCPCTyNqYSz1zZXMcf2/8ND0V99yo4y0bqomr4dDrCWsVgAw2XgRNwg52KMFTsE1WXtK0d9S0e1LBxmwYypjn/Pgm/erj7/pH3/Duf/Tnd2kNNn7HEtM63TJJ6nZwon98dXv5p2t8/2HUuQ6DSi71VrfTFqVnIKq27Fm0Ck2xlSeHD8h0WuVP7q50K7lg4jRZ6VDG2GCZLsQI+QKWQMbwBzsrwu3VWBOtf1bQ21uKs2HbcmfvNV9FyXz8jAoNROTClnKVV9JGXqwwX5nmNsSkqYeAxoQBkaCqQDgKNT5NVmWOczpWN9AkYFY+F0KKs73STd8pv1yd2q7exmJdHV7bOxuvnjhStzBqnIhlSSCTihWOk4dXMmdwDgW/C6EpIOHuNQTQqYvon/M3A7wSHygmOlMDBoSByxLt4ecBNt3DhCbM+qKvAKJdk3HetnZK1RiVtqR77FmmZ0a95aG5atAG96dhO5BtyTEWUXg7WBIT3ulYm8XBJpWMMkrgKEo4J7pmUAKmBFnBVwC0BFAEX7CkJEUEVqseOVCDKW333PnTHWs11Lju5tXdTc+cFnrqufFaPdnVYpPUsbhhJkHPN02dSXvXnKUZUg+Qq7tRqoNo/b2UMtz14Ox9209f/NIf/a9OnqIp41unlzStNRy3UBoZ4LjokIvzen4ycoSVB+0fkY4BHChyApUYZ0KmAdv7KBh9CpiaWoQ+W2GpMOSc5iGFeo2CNSbKj+2fpECgMtzqrV6ZzfYu0/U9oZu79ZyFymBy/iuz9NVLCkdXCfvKsL0R4eApQzhbglAmFLsczP/lQOEJBIyoklGG5VN6s9DAPYBgAgEMmpdCHOr46Y4PjspORSD0DKOjqoSa2UTYRCAoENTDtVbHkte3qa6tTRevj32yR/SKu0b19mhqWRQvWzrg4GaLdCJkIBqFoAZvkBAUTDm8/Sl90+poq9agAjMU6uCBow44Xm0YWx04c2cch15BC6TFWqZvTe6ADgNuieHOXb071Z49WDV2dWX+2FmmUxelRdjUXRIStFhaeO+Fg11CU4XRTCdNZxLz+So2H+O6/bmGzedHy6cDdQYQAjRJB0bJ8g3TCEG3+PPRVACP5GNQoF5Vw2KjRKzdtoOtOA3F/DXGB15xfwUJQh97pp7DUg9/yzE9J7Yow0Sd8wtRjntbIYV/0/h9ZKel8tbFYjk/dtf8NO3SHwWw8VswgHV6sdMacNxi6fEnTl99+KEHaNe8uZUfItejEOLtZwABTCmkYnse4TOSQoH71yJgFuSiH5zXY84beCFlLCFwHSGEIHI7u5lOuIZyHv+uy2jTlliBuSMlxmwIBkNp5mjt8pX6kIxRs+bm6U6+BkIUYO8HQ6+McAa7FqZJV0YgQAEKDCCW/EYUw9H87mUAYQ5GeCrfwmSlD/KEseb7OSSgVoSymaaCxDKI1SoJnEPTlohNrX19h+iJc0KvvkejQi4Kp1C1rELwMhH6T3hbywQ8UN9MAwwl8sg6RBbxwkSWm7aO4R70b6dZ8hq5iCayQJopsEzboHaDSWfgqDB6IV29UYJfGqmENkeA8fiFgT52Vh1GPbeGHyrIqGN4KeAgKhkXhNxJWczcodcddGCAL0LgEGDDTTT5fDe+ERAQjmtO7cp07MIs6cx38QhHI6PG7lQ7VmhZ3zb/JA1mZryp+NZVtsPVhO67uzp3Cj3+9LgQGcfi1iHtmgrMZnN1eNYpJLFwQifnISL1Nm1HC46+J2V+9O75tUOy+Lrv/zMbj9FkOK7T70xaA45bLi2vJAOYMkDqeGAyhv5i8gqJgEx6TYWGO4aqqZM7yRmMx/+VvOMqdRSCwCOB8UpXYV+UVgewKrzOXqQRcBgAGVTIOQNxJ1i3mztrq38DEACvB+sMZ1iQBgcwQiAPtNkAFFAeaayCvhdAQTZYkfO0aElBiKttr08ssCmrGqHpw66VIjv6FgQ6Q5HZjgnQsNaEV5CbBuzFCAXP6uS4sxB6Zuynh+5RZ9Jl5zzZ40ocoSpQs81ZctJC3P7VAQWtg4JkfcPFiEw7jrgTf07B0MGgOSeGRTdSaCow9VnGKlMC34nQje8U5+mghuXQxmhCucL0kTMSu1HUD0lse6rA9lebjwZ4MHiZgpGJP04t1+occ0BSM+JgI46cRwDB3gLu+cbExyVIKDmuY45LjgC2SiTAoI4nOZBamqNKbeuSuDtYzbUeXlb9Xg94O3Gc6Y2vq5oOpsvXqWmIqmmlOsS0J838iL6+vpsrtJ0Nz4rs0nJ+6O6N3f2zp7/h+7/lwX9HOWSnE2SdXuK03hZ7q6XZ/Epjx7hX05OgZAemSmjLtNcKhekh8QEABAFmFUG6QPgJBcNAVX2aU2jF6hN744Wo22palFnsj8zi1Hlqmg3zGm8mFJdlvoXPzR66YuOeK6BA6C729ADPPIImrwpIAe4DbarXprHXfAssOtKC+E3Q4A6wKIymy3QonyZCRcHJdPdRJwknQmiauh6Z3IF+EWy0Vd1ub479VVeXF656Ti7O9b8CRYUQgryIfZsvB019BZ3+CmZvByAgThROvKZkl75pURZIPBgHbrZyWgZAZHi93m8elQN1WhrIr8vav8DY6vwXSMHa2W2iDzxbArypNkyfcTPholAeoBa+RDH7zB+jDbqkm32ymR8CTNj1Vg07VZaMzq6pSBrzKgm7NKEzXO0u2RzFMhDQOV0UWKlpblnSKdrbrm2y9wwo1TrWI+0ryHjk04juOUG0O5pc95aax7IGB1tKB5p4yL92VbHccn9ZZvMTG7K5e/Mv/9tvefCdqw1dp9/JtNZw3GJpPgw1+JcaDpyZcTKraYqVpnCu5sKTm2NVks+7qOSO+fbMOBlo+HSQb831OwTflDEKhXQgPECu+mxUG+2zoy37+k0aV30D5UmXsY5NIUQoKoX62qPg80qvOgG2usc/BE8iHR2AcaIsr4PzenLaYN4Mq2bqhVXQTUCAQs6ST+FbLGBSIApTkPsdrGorKOiufSkB/rCPULh04d0Bo2FQ0praKrECwvHjyqiJqo6klfmXAlRkAqVB+hMoUMuye7+ArjJAJYoKCDwLHiJZ59reAnSNoexjkELVHqp/V+2T08hGthXmO0x8hwbDeD7IeRWqa+3RnUf1ALaro6B8/zMjuB6vHd6QeDvMHcW1HEwrh6dZ/xfJOSoIKoppgODAMnggtAWtLZEz9JNA/wW4QVNO0kxbnjTLPuS85PQTpFLW3SOGSqEueq1rNEq8V0zrAe2uO1j2dVHy2lepw+1zF6S1fWPUIM19rNYxPZNmRg1XmnYEi5S9QvP5iPg2bm7/rR/+Px/9Du82IjpoMq3T70BaazhusVRK2Z3MZ6KJCCaezBl/EJfqlIwqOLPkPcso/lw4BMDBVSUlcxIQpFkKCE4CF0Bj3pUpnL9CdG1bg1ER7GhRRoxaAIb8nJNiLQ9g/gKuiey8WNuhDnHYZr9GhE5zzcRASWldNQLi4OS6HM/jypGgzhTvSy9BswwXGObUmbtBJryQaULx5NyrfcBANsneAvNJOM0SpUnNBT8HXmx9Vvuqnvh5dSevK7nTtOMuEBG6HpCrRD2zHhl2fNJWEEi4xTQtORwOskCYeDniQVhsEAlScZ+/CzQicFrEGefvpy4gNG7d2NQ6KIjjBjZ2Rw3eY8+N5qh9aWADOoN8O3SEKxfsKk6w5U2z37G7zHeaiEQsjdh+TRSHshWnH+N0d1Dq7WIAnAhuUHMieZ1AgyLp7NkBCKtbMa2MWJWbr4o9q/WzMizeiMcg8RNxsZyaaiCw6lz7ygeJHn5AtRs3dnVctvKcZB6hdO6beYahakPueQX909936e/8taQsTSbYOv1OprWG4xZLw2x+o0Zj9qmugL2mXmjGt2Dieh2ZrQs6cYHmcslu6YJxKirRsZF++ynKaWcP03kufRsTqDtQLl1zwUohrJsAYrQnc7J0/0cIF02EK2KsWpY9veu2dq+gXkdH284OjG+LP55rt8ZMefKwvZ06i74yzVGxc56UEHzdCj4cKAnIy12fCRH4CwpgzIlZJsAH1Mvojf2V7eBogZsjqoCvK8ybe+rDoT44FH0XQEx6ckQsB+7rgG07SCuUNWeIGWPvy2rXhkgXB5ighRKajCVJGpPXmwEgSdI7xG3XwV0NhdLtssaR2B9/feA5oSujBu/QJlTUhKILW/fbIAKwAeNUgjoUwfVK1AiAGIFwJop4GyRINruAU993LBGvcBSf/3kF6wadZ4jJ6+D0zZ00ElvUw0EU+hDne4AcKLFNU0BlS4tke+/JUeMx0vZjp4Ru3BA6cgTibBDHbrRl29pehgdePfzI01fpL/zgo48WWoONWyKtNRy3WOKlXB4n3I5ODV2DYuwE8m9iU95XM8YxXPDEQtJ5Dqz0/EySEFHcQRjg5MCcEY4gMxc6IA+94RqJyoSrSaWumDNehyT4YNcWJMMJOcCZn4D6OCkhxFG/1MD09aAQfph3Zh0N7t7kA+QNcwqaqAtwUhd0Hd+epOC3ERhEQoOQXbbaEiLgmpwgqxxcDGgwfEz0u0k8nwR62YnuN1F3BGioaS9cB5s/K0n61TYSwQobKpXFWvN7YVp8qwWMNYJi4jaWZ6t3gWATzdekeQ6moc4LZwBkLjUzdkg+Gxq4Qp2A9x1gFYTV4FQfOC10/jq1rcShibPxUFfvGm+CYwxDNa3R0hEvQEMSbkrC1DA4KBF32BUAAkweXSzjxoAfB1EI/aCwt7fk0Gbom6VIxvkQSidQ0FYsCvWxQARMKaSz0sOdt7pgh1qEPXSorvSrfh0njxO98SGiI+NSefsG6bhc2nNDPXqFpSzLcO8Dw3vp7LU//e4/z9u0Bhu3TFprOG6xtLm5cXGcGdfG+XEchdeBs0W44+UONIJJo+bDnuH4V3o5MC0BtREcIjbL6l9PgW6MoqaKZivr2B0FVj0VswX5StkctemEXF+JMOvEOSrWGpED0ADCJgYtStd6RCtiuIE7bOMCUMFM71dAnVCiFMIpQrqSXKAcBF68LaAXyWyl71ivg78BIt0uM+FuCpoAKxcnHWglgtXmah1rvVofViEy2tMHC8TkKvco19s7BR0oNF2w+C4IB8vk/jeYh5s64H1vqxD0gbWPewHq+buzqGD349ZXI5BM69/Jfkn6+zVbfQ+D+hh88CzR6SvVQVTNh3qmiqRWQyi2fovVLDNMXUlNHqfF41SkIM42FqeN9YOf4SLSjeKuDaW7lH3vZiafTzzhJxNKxANuSsE56dF1lw4yzC/Dx54Dm+43ATiaTNOcAxagfry2N2pLjx8ZQcdrmJ54htpps5sbVI/ZpZHFlAXJ/K57508tnn3mq3/kr7zqPK3Bxi2V1hqOWywduf/E1RGhXzQx26+EGEQHk3pk++yluEwdc+g8H82EwakOVaGsjGplNYpmCO63DLqfQ6dGkSyqqjjnIzNeLHQlszHAo5kJ1NZbrOXqarVM70zetdVYCE1bpcI21WRu9bkS7fbvmRna0BXouC8BR/7SrfrycQNlnNR3yFIFUHNsIw7fEu7oBgKCCVbRIG1DioIiX6L5lL1O1MkcyK+alAaoWyQBwZPbHvI6qeDYW4Bmx+jJ7jvT1TvgiwmTlnEK2fBFUOdH3YrqvgMSAmgKMuIa0/OAcC/Vv3OMQ30W85WOvN5n2e4EDN3YsHp4ZNq68+pjo0h78rwehDdYRFt1Xixxho3v1CgC41VSIFt1tW/NyVK/m8mBXDPiIEYy3sYEeAcAsd/hp2IEE6BW+Ikk4ew359CUfrzHlvjueYn+XLTov6kBybmX+bR4HEV6MwvkSURp1iMi3+la3b9c43bk0Ag6XjuaWe7kUg+CG5FG2duvgb2Gs7OLV//oCDY+1Oe4TrdCWgOOWyz92DvfeePQ5nBJT4FFn4AE6sFoY5ampA8VpRB1K/uQBj7DJXfBkMBtFP9ku02MURKKSGNN9iLuWnQWXRmwM56Zb1sD+eoMMDHLpOxYyXm71SktTr80ZoyyW4UrpxXIgJLuYBmCHHF6K8P7hCtlBnqkaAtcEcIx7f2OCX2rawpFifZ5073+GX0b40+IyWb/pH6V7nW0eselQp1QyfomGAL3WoIIY4YrewdEByFxzkfJ3vdTirFaORLdXOcCbYCyutoZjTEH6oC1IIT2MTOxqYi3RYgKlFuIwl8iBKUBxkb4AjQrBIKaoY+oA8Yu+DdrrI3LTB86rced+2m7La8WQRSOmLd6hZOjz01A4ILjHNBbzBfmcBAlAB35LoB+o4XEHLHnTDPkW1Mzyi4MqlBbMCF6zXkhWaa9q2DDtqzCn1/vdqiAxgdBKhGB8km3SVVwEU7MNV7PnFpMmI1B67854/LGh4keuotkcZPmx09uXN/96G9+3Q/9lyf+l8y1G3Dr9Luc1oDjFkvvfOc795bL5YWpaEdJ0s+g3FYaIgVMLXksNDI3+83OyKVbpbcnJdkQ+gjgJ4eQl04djXbfYoKXhqwBAzjoIArjKoz7vFPeBAbROki0PajFAAwI2WnPYF2kuZA34gDjh7Li+4RLUlIeAQvjZ+edCYKBXBDySt922gITyE4H/ZUCQUBQEqWDaFcGgBOnjRjI0LyZcvsohaBa2Cq1+SoY4MuWOe2B2JMVN/eUoBXESQDnGO9bneKJGD3ZYyFUM7ccf9ITEQvhJEaACEjd+MPW2o+tTaaL20QfPqMguoYwJ4b5YoK1xcSQHF0pdKXTZGV7DtbyhFZFVJAvhEDTIdFeB271oyCFSyH3HUFSxK60oBnn8JyQTgwodHPB21rItBrmFCt+RorteBEOoJE7fnBOMWG01NhJY4uJDFOeZ6vMZiztWINRlfRprxpmD91Pe0dp+X/8d3/rrf8Wu4zW6ZZKa8Bxi6URcCxHLH/R99zX1PFLMsYGFyVWJPgEiNlgXvakmQxUNsfyLfPmfq6qvJoCoBRUyuCEMK5AW/kQLJiCiVkenAxGV1tdNazemZ8y3Kkwg3oQ3pMEHcleKXwcguEnk/fKenv0cTcbZBZduGmZ+H54fXiV/iEz4xlq9UktBYq2BH5+KQSCE5JT9MZjLvQmAtS1WbpTpxd2rqlx4YUd4IGoZlyPDOfeObVkO5yOllMHjGLcMfV9BGopbZUEmGu/fTy0OjPQUSj7PAVuBEnzsete06A1ELucAhboQz2oQNBMYn4T418N5HVlR9qOlOocubmhQH0w4pd2CBkrKLCMNE9T74mTrwcWQv1c8TrHoYFmlvG6F/PEdOdO1xh0MTUk5xDFeMd5woTggux+zEsBgBFzJueaB+lTzQ3HGE2gmP3q4yPNLFZOCzyOoEl8eHdzS7fXU/jrjHhDaoTixZLmMpPyqtcNf+H7/9z8+7JhNJkE63QrpLXT6C2Yxjl1ySaryn9FCYRbEAkElDNR1zILJWPKRYvAewAe/KcA2EgORAF7bBuhTnhnJci0e5Gp5yQY41pSlOUL5AisZbseGgDpPNvcWRWCcIEgjT02wiBoEUELtNGYGOdOBEF+dMC1fmdQCkVs/4R1Z5khrARbkw8K1tAfVoNP0MRoj/2s4MDrI9TJ78jx+VLSAy+FDIc6CbkgUUHWwkrPqUV3JBMsPSb1unodZZUm2GLBkZIt8BFUiudpqeSYF8wR69xllSC67YeUfixQ9yhQzujuBwa2cjkL2xrNKNt7TO8/LbS7HOjQJtRK0hRVCtLSx7cNYp9ehXLemiBvJ6YSdIzl4doMP4ukOziQfG5D+2zui40RBAEuzYMbAACLtlBMyxhzEfRUvHoO+DjaE9+JEtC195gyvofNc2UqVhYwMM55M9i8a0G97GlpAb644bqRprNDGwMdvoP+u7/zZfzd3qX0W0+EdfpdTGvAcWumC/Uf5+vADVoyXkggJ0gohUGXpF+5ZTb2PIINLCtyXM0vuT3DNeVIYsKzMpjqQDYzr/0KOqodNrUL3pIEQiGWxAS7PcMAmpj7avqW2gQoGHeD+hY4w8fdHFZ/6dpuEKOXkyoSxWNVHMzTBDsJsQIIkcjT6xpcHApk6usYWfbQwgFRtFXyfacDGpwYKtaPlRwVrSqFw//m2GE976Y6AGc9vI44BigGWxzmNxlBSOEQ/paPEHf3nWQ9Bax+DmpCUwYbgLnvcxzv0fo2xoYswHwuIsYEarbGcbw5anh2x8/HzugJx4c3qvDLNqjJQFrMCDd/hPZCoioBnpzOBeqDbswyBRydzwOCT/vN3dTVq6IO4v1Y9DlKE9Hsu2dMy+GaMKhvasUMQJT00SjQFtd0ELQztCNe76gDB+h2NkJ2OBuejMx2PsrQwEbTojUXj6P30D9/4rvf/632mG+MW6dbNK1NKrdgElmeIuM/wbRSZhBGuExGagzaBHrjQRYJJ/woXCAzmYpbWQmjsPLyKHdWBMexyJ0UstMqxSmgYyuqqP2/roxbwKgFwZ78Vac8LQsFGj5A5IAixCbnH54Wme4rKOiYUC2v9GSaCkOaXpKDvnteQ74g0gmRlIscwp6BvpENZO1OhvpbpljD8ARjU1KwYPWhn+Mx9vGDUgnb1utsaj8t2s4Ubv13xzFvF0N9J1lZpyG4ybgPGZtCoGGhXShmXuAJODH/nLD95x2oehLB2yBQbteJoOnIcHoAgM05tiDhRaPjjsOXPnia6PKNUeNTo4hyi54dgt4dMVXqco5xArRRQNgCHV0rJAFUONrhZhQCmoOva5g0+vFJ2U4LmgXNiS8ws3LMSjoOL0tuufV38hwUuy8WZwR9MAD4t7zCVCldFQGfUj8qhcyjnTyGSvanIq9hxsNd9w0/euYnf+LPvfOdb96zrNZg4xZPaw3HLZlm58dptj9+OeTC17c0Ek0nJyTOVXhGMLQkDHG80ndgKkgsmxQgHYfK56bnlOQryU0r465bY2vY52vbkqc4+vPGrBk4kJs82FadlCXCS/nVS57WPZg3toUQKFFYqbQEE9JMqQGpbUj9b6KZAEkEJIbneoLQQVTKaqAQtH4LYDDJj+D5EALGyEFYRwkONEPmgaRDJNnWhQYSSIXrftGw0g/cSW1XQAuwBCKqqzN+k3TqDBAoPYqrQmwg9LvBwZjdjmr+2Bk0AU46DD0yJ3cSNQVlmhxC+8JE0l3vx78L96rZqT4ZdTfK2asVbHRDsNudoWHL26AJ00jpwAV388rnoB/epreynnnAGaWpZQrKsolRcaf/gXwC5wGyB9Gyhb3cBEfx6YDHtRukfizhl1G6LA0wUYIpA765G6Ufszys1hOtLTMajCQyP3qUf+2Dv/JD/9kPfdsfuUHdKF+nWzmtNRy3YJrNaJxEsjSxGAxwKmsYVs4uSGMbpCTDZZzYbExNXIPhAguEM+SZvgzJKdkzIlw59QwubfxCx4+oENrbsy2WDgZkVeSoPOEoccpeoz6MV4l6/wt8RYJ4oYewBRSD5kfpJgHaVIA5ATNDhswhRxKAW7nKFvJD6kSy0gxk7iNeUtTP36cOnOjzISZBmKnj3cTHwf5ZpVVqvQSeqder2aTGOdjdY7rrONHdd+j5Fe6PE+V1glQC5LoPATsNVvpHCyrwXGqupKtnfAb45ByT2mHaFr/dNTJX3JhjAHHxeUAghHuHydrv40qaHj9LbQtsdZxtZXLScFnETkFl03BA1E+LseF08DYW15AJtBhMShorhzOCKEEd4x8bRfZs0pliC26aL+y7jRGvEHy17eYSGg6f9RKawfTlcO3GcsGptfSYIwK7Zwg0N8BzprwjT3m12Cl2um4+1vIYrbJF9haL+fG7+Skuu1/zQ4/+kfM0ZRHrdEunNeC4BdM7f/BHrp44MuwFjwS5E5MWmCPh/RAwBjooBXQIKQMlKdQQOHDGLxAJjUOxvKmDCJDMyyyfUM/9ypCOH6YGOuqZHIslAKH2sLTTRTFXD/TDzpvQiZI5QFM0W3A1Td1n1BmYnZYnXXscqPG0TS6VjdjRDcCsvdXCGm9CQoXMnXo8nhe9HkKPvD0cvgBeNxH0a4getn7m7D9XYwMQCMOba6YK9bjGBKSf5rlY6gmduztCdxxlevBu6HvIn20l7LTpD0uDMRlii4KGWhOVMM3KYA/4WE7TQr7LpsURicocMHaZcJ6EkLO644m7oaFwYQu0ddNWBZ8VYDx5geiJGthrrlvH239OLzM95bHraIJICCVG+9AGCAypon2PAbWK5Jjqxpq1OawsDLMwcVQSlMzXgjjGV5j5/D6ZQyqBH4YDNqOl18d9epbg3xMhzQXPjJE0McXY9GpyVFzikEj97Qewtd0oI9Bj+16rOQxcZFlmx+6eXx4R8R//jj++9dHs4JUpsk63aFqbVG7BdPbCc5fGjxvjnL+TqVscRUJ56kBC+bQzPGDGTLAqzDxUEeKCryhjJqLcjgo7Eox5USzIYZeGKIN2FTUywcqAqiL0gbEl164PtDNaW7cOkR0nbcF9yH3eoUEhOFO165p0yVVP588g0DzuKkeELozqECiEYa5DdomX6vWCtsQDPVgh6uRrlg+CjVY6cmLjZ8yWU3iIPukRJdMrDgeDg7Gky+CgzFXabbtqah1arqY29+t7CxUe945mlPvvrMyhNFOK7p7BraNO+DQZQMvJT2xt4ymRnwrywlY3iva7gA5zYAEvCk5Awfg851hDEOWam9yNZJ8MZhTR9lTfhqkTcntj/LGxyXTmqkYSrX4sG46Arc3LpQryZcm2IS2KCIxXd8i0viipCeNuLFD0c4xzwYFBhP2eW1hL0ChBDBGhhgPHquSXBMHUg+LQkjpYtXYXCF1O0mtJtAHQt9zV1+vstwYPzkNi0XhFtR31v0Fs7FcnUR61G4v54Tvnu3L5+jd85zce/0Vag42XZVoDjlswHbnjjnrg0DYZYyUT+P38zSmNalcO0Z1LHl9BJWMnY9iYhn6FFMmBhvSXqXuEfMXdqhH8UW31dbdKDUX86vuYPvqstFX0sJHMHp1Fcw+stzL5SjJKovQVUcGGLLmvWzI4q1Jcz0PfQpT1bIynanmjBym44gg1zrYbhLIWzoG7QiFvI5JwCocDKv/bs1O7XyKuSq4YVfhICKAQij5YxIIxlWbGo6NbJPecYDpxeOTwo9BfFgmBDj2UNIIgYDrGSOkAyE8MgOjzQH5KiOntQEEFI5hopXclaONjvYT2wkCLw5EYTtILQWEcGtYlmtehFtiL6cOnVQDWM1JUF6y0XJCenrs0oqoJg6JODgjF5h7Ox9j1EcPX35GepERgxsKJz9TNBaexkyTUNdxjFUm6KtjCOtZy2mkloe1AyruWpEAfdbtSyMCPJL8JimPVnZ+RaxspFwMWeFC3wJo5ZTYO6+pEtVzOjxyd0+Et+ivf/seO/yvCpq/TyyqtAcctmO47cqT67e12F5Hflm4G56xDBgrgQ3Juk0ulMsnbV5c0LdQY0HSbafqCSKeizvegPszNlHLXMabXPMD01FmhnRF0bClWUJvtkELNHddwa930sDY+4EcvpPCK/0LQ4uaKBB0FXulNIBTCTezdCI29UhIGQUK8A+rr0KdHVTI6rPTNSqAoAMykB2lJJdUasdYBNTT114zYVdSRNkagcXgEg8e22h/PZ+ogWkrWJTRh7V0TRCWvSUfnXLUXAj0RaseIQBNH4UeUliR9sEgCA4lSOPoHgYfSjjvAKEga8tW69KKbqQM7NbDX1b161LyaS6rDsxue/UyURfgt2HUxZ9Fu+qQA9j4mE6zpPGp+H/6dPL++TtL1MAAMm9tk1zgGsH7koXYAHmDEB+gRoL/n6+UQpRNpAdChyMUAJnVbgdnrlVNrQps+sYMO7+GhaTxKC25Ly9mh43PaOFT+9rf/72f/fRD3t8xxnW7VtAYct2AaV5cVbFwUma7YyL3Z2nM5RZEpCfWBlSyg1KQMxkd68Z0Pwx5+gVIc0AQjQyHJDFnkarL+rpqOk+MKenNcQZ6+LO2kx6aenetAHID5uy14aUIn4iJYgz0oWGONy0lbCnUMMwmbauAwHxFZuG4BRqrvehNxc4f7kAxeoLV3MAFTzOENhR1baOaaZupu72Gaw3hVd/PMZykwh/biaMoecmMtGY3agXBu62YCNbT1daHcHst5wqtHTTVZ0b7XImdzLaNqNKr2KTpVsj+npgelhZu1NNciXk+GMUQd8pIYUjm2XDsgMFZcVHKAixxXq9/SOCFFfNhbRXs06nmFgy3cr2Bje4T6v3FqtGfujlq5zRSGbUdG6U9CDfls5QgUW7xsSVNDsZ4lSRNZAiGtVwkzV8z4BL7eRoQROfFjzgUwbrTgzuTU54egA/PPebCMtrJ+F/BD8fLc/EIA6IS6OUCUY5spx42f1RRnG5GDjZrBcn7o6AZtbZa/e+I9f+O/oVV2t04vs7QGHLdgOn78eN1XfrZ+HxmPm6NDniLTRybjszyYb6ycpJuqkY9dmBokJBAF7B4ANUbOdu5mv9vIMblg8qOmlyPXuuOIBpO6ckPo0nVqzqTVt4Phpcqcw8lOOXbLywUu5J7yBc5r0cUkB2hqNR2kCdgGGBj9M9yXxPI0E1L93Q6NGpJ29fvcD3WwD4d07iIzzOJ2PDPEnr9iICB7oVmzOalNTjNC4duvVv3tgeOX5i5IQzZBpxfLqsNFu1N3oeh38MAJ59xsSwdkGzYw+gqMH6GVWCjc4Y8EfF5+ADR/0H2BGqAxFYALdJYADSrUQWISaFO6FqZ/CCCg7rF6KNj+uIJ/37NEV7YVbBRrewUx+zYWm2mhrAKCnBvZcokvHH0g6G/jwMPqsYx66TN4MCAQUGnBoJHgJHyMDkN2AqY+z2tKb9fmRed52aLvx9bc8N0g6rSPMK5iYSJOEmsrmPwkxj90gM83pgY26jwbZhvEy8X3P/aP/tJ/+aM/+h2F1mDjZZ/WgOMWTD/90z9d3vGOd5w3vmwshQ+cbspEUBRNVxb4cK4I+8y4e6zdAc8+RuZsKyFmLD/vATtXRz2/N6RQqqvEmv3JO5hOHq/bZYmu71bgoYCkW0Ubw2qreqvcPDQG3B3sRERpoglBPOSOl3ajqNkhG0O5HcbbIZFX48noTCspgF0gtXsFnUo5KBlBmbjvg/Z+CF6l9dI5f1v5+a6LJLwLMO67i6IH7N1omqT6PASAg8cQLvA+JntkYHyZw3cls+BJ8xLGOirC0ZkCMYVT6u88JxfkMEY9rH/XDjJwoqBP4P0+imnSLkhkYK3+riC0jvcPPMN0aQTBWzVkuY0hd5RsZhTUWFhmJWjN3Xh3ivrptampJJqCo2J09C7RbgeNm4FmKWgOcdoBKQidUakbFobZCDURuXVYQAui9x1caMRZBR1L71dvo7jPB4MWKmZ/X77dbqQ3/ykH6AYHq5ZQHGyUZRnufnD4uVMfeOIbRrCxS2uw8SmRmNbplkzjZH704rXFt85nQ/EFASwA29/SIiOmI5pO9gLMyLcU9rw8wUTKRknJZFJtReAFD+du5CAX4BQ3KDsA4nTr+MZcZkPuvigli4Qgi81k0ZWWJ83rVSbwnk33Clfhx5NMnRYGBVh4HHROj5knma/BYO+164MDMplod9h3CkdGXsIUMKBXQez+iTqA4Oxb0ucBYAXbVQThD3Q7a5cX6PNOMDAUCyttVf6UpIcNSpNlJhy9nhyr5ANNMjQtG/w0oF9c00NE4RyKHaP/DlOCJLixD+weB6RNwI0aqQ+eIXr6EjcH0QqahsxGD2IrHPSsefl5L+qDwSnVYdykloCijREKPebtxHRi4MMPbvPMio1viSah4Pf+R7qms2pO4xxp7iS6tG2tmMdSMGQ5K5+x72iiaXUv6L+Cbcz52lro3TD0W94Zrs2qRXJWt8DK7MS9s49ub9MX/IOv4WdoDTY+ZdJaw3GLpnOXb1w6cfwo7eymvrJbtZCuFGTi/SnAiNs3OPAttN/IqAVxga8M5QChaBKKaLKaobjGAGhSWEQGXQRJ55m+lz/yNckVdn17uExqU98ZjAZYByiu+1QgAYzXtRZOVPfat2sMGM1zCBqR71ChoIOfrSIdxXJlSyjA8zXqOpRyVwgF8EmioR6gZcHTLCaARCQP/utoQTkmOH0IVjQnIit0bN/D9p40lLyJctfKAzOKy2ZJeJHFOVB2ECLg+LgKNmIcAsiKgd4JPATPHNqZalarZ6R89ILQs5erg6ituq3PqratruqXHsDLiObOrGkaiZ6zsZ29lFvM9ZnQjphZpgCVIiqp5FgOEIIACjuDnI6RjQGCzCBBBs4LCTCKPhjuILp0v42SJ7z6Mwo0iKQDM/mlUxZSzvWIc+Mam7jb6D0WW/ekyPzEfbPzN5+78sf+wTfe6WBjnT5F0jrw1y2annj8ySvjyr+kjFHGqidKmuixic6EoIGAIXEvyPx2rMYzg2BqpmaN0MZsoCWy5hTSkRetmFjc6z2YJwefQStCPufBgwr6xbozmQt1CsEeA9fake2RTjC5qE31r3RM19uBTLJRgBNU5ArUy6LOW784QGqS1xkoEXLjEM/edq+LJJSJ8vGnERBI0gkxgvIl7mdGDM4kITS6P85CGZCC3Su+M0EQsLAGOeOkZNy0uCoxxkLjYULNnisBKiiuI2jzWB9iz/bA2vuMcxw5wTnHsI5d34GRc8bLrGekPH1lnGsXqAX2qiHcZ4M3X8FBBRutj/2aGEj2MqwfnQQ5JlJjJPZuVKqoM3QxuqAzaJn2Z9zLvk3ARlm2ew8DAMM+98BcepS9OaeKQL7YNooYI0r/vF5jpBRzgEWtXmr3sh/Cf2rwoQWAztvWfGhrnA0qi7I/P3z3sHP1ufPf8Pe/8c53U8JyoXX6lEhrDcctmg4fP3quLrLGKbchPFmI23cHGSWW6rb+8CUFPOtXQkvLIOgEmVb/vBDmBbscggUkQ2zsTroiswrGKG33hda0yAS8WI6IjlAwBcMimix2fammq2IQ5L5rIZT19m4EpPKdG84gpWfW7vOPp4eGFsL9FwToICAEHLi4oCPuKCkdaLNGOCZxzUhetjpJNrik2pxk5cH4HvSSVN8ngaUnKD0Ph29aDUrg4U6L6AwY9PIVs9E5NCwwosAT2vsWw46j0OxNeJx93YCI9U/1y/H3OOvJ0CAhG/ej0JxtDnT6mp6RUh2DN+ber2JRRDmcJRFMeNRO7TevFpjPhNGyR81oY3n6ttViY6VpORhpjT+402wIdohQbjs1QNV2YPXbqeB9TqAS5OCknfkfiTm3FjCpCAw3p2nmBYMsfGj0lJzgIez9DX1HAtuzWXUoLPOtOzfL9tmL3/zPvunef03r9CmZ1oDjFk3zYaNGG63OUhuNF4jkeWnh/Enpu+DCi1LNnTZ604wAM/OVma42kLkT9Sp45WwpN8yiDlgFVeaCAsUfgNzSK79njlAsrNDJ5KFE2R3jjXJpIiWzzl4Gw+od3Ry5y4778l0wBDaRThJ3moaV8vwZjkVnaFcM2/SF240Qts6xhWILcJQ9AMMH8BS4w/sH2yOd+amHMEBwyf4TazNH1bBjeLX6lLiHQE3v4KONTWHqTADkz3pdaDIQUkjlkIEtzVEbgl0r0DbTOIWT6/jQZgvsVU9/VcBbNR1EvjOKI6hVE74laSgEGqGAV0hjjjp5PbRZ6jysALhzNYr8BKqepiUOkJZHEQChA3gxOdQLGgHNw2QZ13MsufbGHUP9TBgvKx1KOd6LLb2N+EK9/lSfJZ+zzLFIqGkYxIbnUEI3xDxrTuT30//9//21J///lk2f6Tp9SqS1SeUWTeMK69I45a62H3C8dHpa6c/GDNCfIECBTXRjzkX8JX+RaLK8ImeQYRmwB3MFmgwo1ODGDIfpKrljVByZIqONM0WMNcYfE+W+/Kga5RJbQDCqEBFbjglmhS2DOB5IG320l/7BkEWCQUf7CRhx0ASEEE/8X8KB0g+05yiDJo9NxbjL7WhXCBYiDCpFXZOznhTPCVYl8sZvQQdGqksOBkkBKNMyEi+srqKDZvqQmyZwHAUggYEXdYnhmtdVqPcAJB2EYAw7SIo5oYG8buyNmo0zTLulBj5zv5l6OpjH2mBzEtWxmXEnHPgh+Otp7TE3VDDnVtL65tJUlk6rYu1xU6K/45ky9upknsY1yW7ytheBP6BaK4v6MlpflPSlEhxfMfJpMkUlo9fCNYJ3FOQx5X8GNthivwyl6UTm1Tg3Ts57Hxz+wbd9If1taGA/QdbpUyKtAcctmja2FlfGGXcFndGS/ViKxV+HPsg5f+xAMIbrCYWdO4kpI7Jy7NyEuIbMPxY39gXtxR3mQKHV8w4J88/BCYWhv8kosKzcdDi1FWCHy7K+sR4GYeixDFYd2PQeUkvrTC4t7Xkyv4IU2Ip+ei1Mwg2HE7Y+Hxj8U6LSjkosP61LgZxoQhsVrigkrLXmE0MIVKZCMgZU5u30VQAHYIQpjoHP0q3Mko1t90uCVKddyiXJh6EuAQx8WIHMkZU2i32vT/kG5xL11CEHgs+yrYG9FuMDj52uoENDlrvWJ85HKQlUYvcG5JtV5xxSpW+fDxOyuaMnqTpYzLkVfhMd6HMQ4lE9pQNxqEVR0ktfLjm8IAPi+ayAakWEwrTTwFVskc166NSKSURdB1GCxGmY8+hXGwNs/lAKOrjuRCnVV2Zz1CzNN2g4ed/wA+/9X971f2EOvV/PMNbpUyatTSq3aDo23Lk7TrubuKXQ56JqLHJ1YYtgWM24QBEPbEi9ItuErcRG0LgjU2kJtvs0A6Q3gsQ16gRUx59hBWwPxsqd8oNya66tqDnb5hm6m4V07A19PLxeKLAkrRQM7cR8/cnJd+nACoAo8u2taXJwfiyC9Z+2UdtpMJIQ5AR1OPNWsnC+K9GidL6TMqE5QzU5ySQrehVy00cEGQNBnZnQqggAjBt+Mez+RFYWJzzxB7Q/ayyUId6HLk9Cwljzm2457EYZ9+2UAN35VH2vOoTWWBsffE7o6g7RVt2RMnBEYW2aDWILW66TCR0/ca4YDtT5V3yMpcDOJnOAB9T0hB9VjCsCwEIBGogm49jspOGAyhTgyGe4a8ICNBF0f9SPDaAIOAU7yEnthdexjdaS9RJrf4fwHcC3bpa4FsOljekaQbToFth6baDhyMnhZy987OKffdejX7hDa7DxKZ/WGo5bNA3D9ZvjvL2ezJ87MGByKxlVx1YmK2t/GO50cmSyKgywYj9WGVb86vIivGWC2B0qfYuof0a9sP4h4LOmsbor/U4M38ryfCYKmtBDOrCRjDOEVT6ZaucOvJDJQRD+EYwKzCtYG6+7uJaoZ+TJnFOT066FrlzphKYQ7133CYmGeV9JCh0MMy/QDyiMu90Fjhq6Nk7KZs3FQZU7xPppwf4QOshORl6aifxqlCnwvI8/Axvi79rzDtxYnT5XARKHlqDSs8Z8+/A5orNXuWk6Bgjs5dtAF37s+qjpaLE3urHPXWwX9IcSchNRjm3UBTkA8N0tMGkzP3L6SXRFDlmjN+dYrGDOA4bVZ5fipp7JThfJ+sefUJhSlrZjZmnbdAUi0yqIsOkGf36PCJoY17Jh/VKm4r3SgEb9G+Y03Png8Nhz7/nFr/2+bz55ldZg47ZIM1qnWzIdP358+Qf+wOf/4aXMPqN5jJqsCCGMQlI6/kXBppiDCTFc79Ta3TRPxs0reVGsOHsByJPCpX+7c2ggWhU/1iCoB5tpIS7xZFXrnx3PWxXOB9ZlhaVxD7KCRgRgRDon2N7h04UzPy+7RMGRj/WAK+tIoGXRm+HaIF2TzYFYQghLV+IBtEe5zH37UzvFOV6gTQLgTqsiuauJEmDFbgSiA7rJKiAwbjkdOlHAEZibSpdJNiDknDAox4bozyrgK9iYbTA9foHbUfPVZ2M2ZLTYhYGN+uzStA9+GFuMbW+TfXewkZoKagGwtEPSJhZmCwMKgTOEYieZaysSWNv8jPEG45MjPq6RgFMLJwcMPxu/ErzCoZxvgeUuoJlqX7I+znSEoI8s39S6SdQxhgOTaTT0d+2RFkWU6wGCFfzxcOL+4fGn/sOvffk7/+rnPEkTLrROn7qJaZ1u2XRzZ/lde8vhG6gtwsrgJn5nECSpDj4YeFBnXyZ8pntIOalMQQOD4AKWMMBTB9nkQ0BzX+Y0rUARyCt4vDfMrsvzvLuaeUigTl6kAPVPuMD5fKrm8xkmPwE1d/eEfBVvZz4r/lynmbJVJjqX2ru+E8F3AWEfTbvL+5Ctrei46ip27qU9BXqZtl+8XrRimurK4nzeGpPvEQUQy9gM9hAQuNEvaMUruJOg9i4e3ZyH2fV9yvGcr+DrOTx1tV61GU+PWo0PnCbarH4DG+o7UN9YFDuMTRR4hBDGCjGADgF/iHofdn/gp7+vvhGpmUN/CjIQ4j9U6yBd73lLVXuGANW0WJIOqH0QsSzfCYU+KXo+0aAgi8zHpKRfyZSPpAbHeqdkntAbMQDa0Bk0WqvDr1GjJLNhKLOhzI/dOZx57n0//x//wF/7vPdRP0DW6VM8rX04buE0rsIuKEMpubSBvfauMvWVO/DFWKXEqhod+w4SDBagiYm6FZivZhm5GU8EPzqOolpVUmj5Stj5i7hNfGVtA0LehaNEsdnC/uJKYlwZUhLFbe3c5ZvlMNAFjxJvNKk0iMBQ1K36gk72I6KLgsnCbfrpv8J9m7KiKZUmQIkETxqdAAozU7Ct8rsR0YEKAeHNHX2mNBX4Fpo12B6MY6xejO2fkvRIfwSBPL0fXOA6OEvAF/3nA9LoGgG/hHsLULORqB9JfWVjBBdnt5k+fFqP8pnBmTu9RgNiT0A7mRwssh1Q1tO7P5Je7xUbtw5KigMrAnqJpEbDyg96EgeAcEBbqJfKEoBAcqoRRX0lu9z6PQdpi7Bl7dTAZgmEMtouewMNxJTos5iz2CoIDNh+woqk3RkM58hyfuzu2c0r587+6TXYuD3TGnDcymkwwGF8LoQ7Ln0nqnxnU4UkpnMB70sBBpXiP1dxYnkyMh4QqvGom2v8SPSoKIIYjhU4ubDKihtDZBDMQxSWddNnw0cguRwRBuvqhD/3MTNgdZp0IhCaCISSpt4kcWE9OA2GBGbkTZZsn/3OfJmoc2LNcqvQHFLahIAhgv0r2Fm1bEkgkaYOsZDj2WTVwhh9KIUVjhmAhyG0ojrYHB93ADo8vkPrG5OKHV1JooY4jnNcSQI3NN84IJIUc1kt7yfuHIHDXDbTCA+b80IXdwb64GmlZ9VszJqTqNZ76UI3djp58rFPuetKnLbmSxLABMYMGZhxoFsoWu9zzuNzRHE1aidoKdCjTji1Ctp2AzIk3eIBsIrW08ERAEMH2R6i3Lcl+86SAgAx2+v95AMlzVY8ZJsDMdjUzenpVGT1mV0u54eOzctsTn/pn/25+38cCC60TrdNWgOOWziNjPxs8w0rKuF8Femc23+m+DEmIUTdSZuU6mZ/SgUld+Wlr0fKcJWjHMwNuFt8pGBCCU/kK+4sgLuntN4SbYh6EaWQiuwczBjjRfRj13K5JB0mEwQiscrmHkGluA3G7SttNmFD3glQ3/w338sEbnMhHLkXuqSRJwegTIAZB0omQBh9FVI6dzTG1afEVsyuSvqBYMJL5ul46OkSoMTbYdFGQyMkDq6koy2OCt+5o1mkj1FNYYqozxQY15FB5sSTVXVQTjSK5dXFQO87S7S7T7RlXG4Y9KnmKEm5rdqdLLOCXm+vl/6u56qwb5sNvwiKPo24F4W7GBvYBzgtfTtzlAXA2cEKFBL1CQ2GOICgrs8EQGO7FiYT7o6Yj9gbMK/jq3TTAsYZdzwhh7XflSSh8q4Rm5XZxrE5bR2n//bvfgX/A/JOpH5ortOnfloDjls4FZpdKKXsj+zsEApBTM72xMW0AJML23YKN//X5YELagHnLzwjg72UqeDwCojEalNgRaoMGLaptmxNeHG6r8WKm5LpwqVk1H6x44ZeGxPhg94v+KILWCFCNBWq+IJcz2iMS2cBAUvSaYuU8SKTdmSzKrjzElbEQRCBRioRQdrNyYAG0C0YP3qNuCTSOhaQHqFFoL7vUmrYPQNXDj4FRphjPlflC5h2JuROE4kLP3ZBae0084c/uyJUaQKWpgM/6jWK0XaeMlkcGW47TB47zXTmKtGdWxVoFCIYkxU4hM8CYT8lfZRsEKbcLkr3Dkef139diPf0EYoDkUoCIxwqYV60Z7AuUYTRLYa/XU+NJXrTUNLQfVMmf0s/T8XrS7QCPHDLb9Qc5pB2UfoicVa59n3rjiUvZxuHZ3z8OP29B97z1/+Gve2HQ6/TbZbWgOMWTnvbN89vbB3eXezJofpbbGXRguiAAIqwx/ZfniLbC7e8YkCEcjdCyIDGdMCODrJ3YnWHfylWPahdiO2vhJoTARTBWKnMiMhOsuzhlFem12V4WdRHUKTcifC/tvcmYJ8V1Z3wOff+37Xf3ptuuulmRxEXjNEY1FGMJhgViQomkmhM/NSYMYlmEjPPM983dr48M5PJPE6eJCOTmM2o0QzuKyIgKAgIqIgsKhAEoRHovd/1v9SZ2s6pU/dtJ8kEe8Hzg7f/2711q+rWrfOrs1WcVEslgUkYy/ewIVXOEyDno7QtG5eYdBQZI8KjS1RkgZ+JRKwbJyhjPqDqITxBaZw0Z0Hdz3w/Mgvh+w/lq0w2tChFESAHcyQlPUyUYJX+V8Ix9Vf6kqMXRCCjtvbnKJFwuSaTJwfSf3kFnMZaHjeOaDmvkPrGO5rvaaizy+3KbRslx8+hf912DMKzZ7wJ5e6wCyzC1HgKhRWSyG2kjpBlQsA3CRS3VIIdsJAkNmGI2YJKf7H/hjh08jXzmEg8AisNhXrclI9WftbyGCwESLOWci2Ach3SGg1iZ9pMzlQxQmRUGVJ2RCMjPe6Wom5UdgzNvhsx67BfJ0XVCbaTLa6Ydhfv/sBH3vYXH9rO7ihGNn5EYWGxRzBWHXPc+E89+xmvne/DDAsbxHqVQSqSgleFoGS6rASVaSDPW3lSyxMr6tA2EnU8T3AoheZlLhSBVOJ1+ZPQgEoYHczZUL7gCuWJVe8cyiGvoMqtfEz4/GriVlIUqboeQtHIUD63EK9SrhQpPKRQIMgEg8tlR9BSQ1A3C7P25Qf0G2TBkwlREXVqySioa1GKkIJUDbD0K+kySl+nWmDnd1VLTa6UlCHokJy6inJtrK8q30MWiKUsXSe966kMnkQ2vLTU0ir6H2SfjP4QYP2qBjavBThmhYNTN6Xn48G96fexHhTSAOysyRuWZdNJrqNEbKgWEOqRWDZ2Yx+IKhqF3/O5pAS76kPe5r0K2RainsmNrgOXqbUl8huTjdRnnKqcI2+iM4UrvjfQ8V3RmgxNxDrst0L4KZiqQi6U4JTbC5EoIblXqHoPm+kZ97n7PvmBX/zUBy+0xF4GS/x1JGNFb3jAv+wWic8SgOpn9gft7ZB+43eozBeoJvmOSl4mxQ5lISyrnxDu51BW0UmrkUshgMqWnwugTGI4+RA7laUcE1lD41ARko46nYWR+IF0Zr5K7VBakCb6IoyJYJmGQjQxWSXPe9PolX9ZVQJUQii3XdqiBUunirJ9eL4ut8+J8GVyqO6pmqIJSHMu4P1meJXM9ntS1+Dy9DWrtnSGU2o3FfKkxkfRXikSo1fK+f6QkArK5VPNg6hEg5CuitxzymOmdFdJYF6+jGaRYQpvXfSvMzMNbFrbwNDbVGaXUnbR550O8NIzvWllGmBuESWnh+xd4qCTbZOJB0pGW2mzMrkwxPEyjl8QjULQJIyo+EkoVpDanx03de8JuVDjhykOqXsjUSWq73iTRh7vI+2zUf3xc6y1FLjs39T+3OY8PikPFlLmxAaZdPjVa4sukI/gnOtr0Kw/tvn6PVf9+S99/n2vnQMjGwYwk8oRjTVr1sz7l0cgCyPe6jtOMCygeBGcJ0yZKEWQZG1F+KxU8EV9DCBEJk96+aCkaVDCGUXog1qNFvHPx0RtihaWP2CqScKylN99xwjq2UbH2qk6FL+RUhOsIkJy32npLypz7JACVE59JEQFVVuTPZ4FOZcNuX9V2URyj5ZpAPIkHW3ozCqwLpPbyjqXog3QbQJZiaKS8UVaqYgIBMn6WpEOLP1TiGP2d1DxmLyqrxrBpYvtCkp/Cfkp3xGV+8U/iM9CdwQQSTmi6Ijv83bvrgjTpRHC9BTAceuTFmToP4cV92CYyjl1I8Dm1QhXf4fg1gcgspdeA9HXA6D4c0iXSJupI9hJ+i0SJqeiP7JQZm0CaaJIytxXd1BpM5VeJvV8Ub5HsbczmYDOXZCRnske76+S+keZVThyxun6de5dfiYI62ef+D6oZxpTV8aNG4PVrElaVGobalcdM3Z/fwCvuuJdb9kFRjYMGabhOIIxOTkZ1JD3uLREIn7wA0RA8MQEWImk9C1Uq0gW1KQ0D8XVUE35yGsdJeqwlENIy7QE/Iny+VrugZTWmXWKbQhyxepjSBGSaomsrsx+FQglMgB0EiQEUCvspJYvBhfhWqFN2BEC1Z4QpCJj2E8jbx0mE3GZiXm1zz1b1qlZAGWPTrk/WgtApGzxtZkGpbGUN1hLv8kKm9hmX2u96gZ3vuQxoTqepL7Fnycd4EsOe7eovBRVsahL4NFRfIyqqxP3VV25Itew7oOO2Apv+6O0A+wJGxAm/Op6NErq/OBnEEhHKGPkCciKCYBzntzA2U9oor/H3tmUynwIPG6wuh7v4MrESTcuCW8sfQ7ZZBFesbSan1ch/nwt1rRJ3+u2ojxr0c9iOTcRdqkJHV+Mk3uNMtmQKBw2q7CzrG4X6eeVqv4tn4r2RPyhcpfksZ2UlTRqV25oHh71By+96Dy8CzojzvCjDRsMRzgOLAz+X2x6f9AfxOkvyssmT0Kyo6uE96WJWyZLWbUqAtGJApHZTHwoAEAJeQldzD+JSFBhH6hP4hmIf6bymyZL6VuRsMrcU8BCB6vPXAhPlkU0lmsUMsIkBjv+BBpM1MT7hBLZKL4NmkioOZkUCcmEg4WMvl74jsNeWQAJFRESo47O59c+HUWvIcxT+AKqtnfan88s902dqrUpVBw+GUxqK0KpiVHOP6/9XghKv1VaGUrXc1IvrPq+kMDO/XVZT4SN3AcWov1h0oKcdCzCqkmAwSivujGp+JucI4Y1MMG3AP0P9+0m+PzNBHfvDKQeI2Fh8cp1TdVCKDys1hzIK3H72PEV9G0UPxG534T14ybCnqpHR8ahPIuZFKnxKMnRmNi6dA9Hw445BUA0ScU3JRUjxE6IEkDZGwirx5rHbcwiiqWfx7BxISgFW2rXbGhnl2YXz/vzC6e+AAZDB6bhOMJx401fu2+yF+etpvKuV8fkFUa1yixq4SIueDJsUK/u88G8WuOVkr4CLnsjqnsRQJSFZiyne25xrqRMiEoa5yyEEWDZChhqoc2rbH7Pk3AJ/1TtRi3Q1Huiqv+0FoDUBI+knfG6b7IwqfqhXKves4WEHJKWNCl8IwkjWl4+5P6KzoGOSt9STezSJ9mkPAlsWQF3CJK6Bgsajl7o9j2Ti2X3PLavAU4nifkeFEmNy5uR685Jrkj3l9IKVWRDWErqJ3Z6jCYCCFvJp3KP34iweioJ1hbTQ5LIBg898VaKGo1+38G2NQAXPgfhOY8LPiAE80uQ/RH4yEIA031WjqWOE4fxtvOQCT51yAGPUZQ7w5EemA/iaBEJKFPkBZwiGVBuA4Iae6ovmYSNhrgsxwhvzJZSmnO/57pi/lCrLCFQNdnTCFM/JudQAu2JFJj5YERu6Fw7ta4dzu2fe3MmG3rqMRgizIfjCMfMzKq7/AO/3z+7fprEMMUVkog8MRFU9nJI80aYdHUWRZ0CHYBfKfk8oKx1chm8ak4CIZRV8ggUQcTnSo4FUIsiNQFLWVjCIHU7ZH1M9SxFXJAQgFLDojEhNYlm+pW1M1xKsLeLHIMswFWP8XXjt5yhUTbkUlzAQVFGiAZF9bwiGlrj4Dj3B7HmAKSfSW6KNlV1olGYrEAha+X3JCCRhYe6P/p+V9DkhbUkyowjlyShUYo8pkLLPjFYrpkZjst9pckqqXDTqqYdngHS1LpvkpYBJVPosesA1s9gdBLl34VosGkittOVke1fFvop8+hLnopw6rEEV9xO8NB+hOnJRFo41TmPLHKs2civpLacJ/XUUHk+mFyyXqYKNeV7htA5r74vpPpPkxIh0MrewsRbsqcKeYkVBtmMrrqeDMj8fT0zxOeSmCNjMTHmc0MxI4ee37heO92D/Q/tffsH3rT2/VUzDQYFIxxHOKZWr7vbzxc7/KO7xuXVGi/8upMYgyeJ8kWeMLJULSYSFPMMC9w4LeWTZa8IXpTH2bMIZ6pmSfVefksnizEA1ZypKifhpYSyKmVxykmRRKZBMXvIdRHr9pK+PpSyoCvwMsnCLDxBaJR8L0JPFw4qPFL6ln8mdUTxPeByxac0HwvqeslRr6jJ2VShBYVueuEILIAAioelqov+Ln/vpO/1fSzOk0KAstCR7pYNupgc5msLWyClfUod1ACp+17GAn9MTSAopgeoWCePVa7n0K/iV8+QJxyYfWHS77zlvBbapclZ4AYS0Eu+H0EwP96bY45bC3C5Jx23fM8Tjl7OFYDBqTRrIVwxRbAZU5sq66y+uS8y6UDhrLV/E5OzZEqh+hnsvhdSSl1FRHZcxVzPslEch8By/1Le0CR1db6v6t7r8cpPLT8hrPhBdS/yTBEoWBOav2Er/OGfPH/tH8vNgM5jbjCAmVSOeHzkvf9z1/xi/66mxeQoqNTSAa4jDKMdOa9E84v8BmraFzs7FUe2tKpr8oTVmbBdsVkX3wb+sQi4ksxLaV06gpLDB7U5oobKAUH1spd0W6m0ulSFZNrkxEsoxWDVE1kxkFaS7HCZTRgSaspCX6SAKoNyIq+KbAgVgSzfgGfrWH6+OLKZRAtsOQHlvKTVpmVtLrkq+LokK1CS+b5En/B19OodkJaTjWXSnkp4aG4bZiLCIbPcF1I/l4VsNruwA2vhGCSJp/gaejzxvRfdEZVDQuRJr0eweV0iMtGxKftrYMeOWMZXx7nSJR+E0K7BCGFmAuC8H2vgZ5+SNnnbt5iylbIQD9aboFEJ342yOWWkQk3FLAhq+GfTGRPGMi74ruSqioTn+1PGKZu7XCYaYr7RRIhyHXVGUWU6EZOZetbEuTqbgYjLBSzjkP9l+0m2orWR1FFOwurfITWbjmveu/Zs+A/q9i17og2GAATDEY9de/b9R+yt+P1RYhJJK8Gzssu2bSoCQ6/kOd0zv4+HyMqMZFIsau0iFlieAcFBUwPSMjaRJyqhsSy4KdnH1WZSLOlEIHMxLDNYGArZyAeXJZisYlGHGSqWVWlg5DrS0MKA5EQsRAJ0X9TVAJFrpDQMRaiz2Nd9Qqo/qlIVgeF/cFn9QGiinEn5H8VvCGsHU31fSyuw6hel61JynxR5qsRP6Tos9xb5itxe4t7h4/J4lNuktUAFEpJJdegxR5EEQRqSex23AWHLGvKaDhDtFFZx2KW53X6TusbzmqQVoeIA+d3dAB//qoP7HiGYiCYW3roeq+dG+heW968eDmVDvdrhk8tJz1YZ61xfHpWJEPBzm++ZKo9NO+yrwaRDko8R1euBugqq5ih9yfc/uepkLWhTnpDAbyhuAITN+o146eydt7zyfb97puXaMPyTMA3HUQDC8S+3bTvIIaDEdtmSCZGnPwbyTAzdyTa+IsiUz7MazxLFmRNAVpZY1mRUzSeUV2t6dUnQVWeH34X4YCITXDed7KmEDKq2oXI0dCwIi40clXNkqjOWqzJbSjN/LYC4bVQc8CqSgKBWrXptD6qvCkmpZnARuB0nSTGTsEai1tjwvSlCGw4ueECRJmYcua2l67Ere0WoCaWsOq7bBBTSRdoXhqgKwRV/FBX5ICaHxILqSvCx1XX1fc6kSLczC9Wg3Zga8+r7GZCoi6IYQtB9L/2v+k36TpFPzlERSMVin+DEdQC//OwGfux4gAP7CQ4sUEzgFa7NW7vz2AHVfZTJRen+rNWguu2iqZBzKZdXji9RIp1nibpkg7UcqJKXqXopcq21LOm39OzFc3lUUiFBqEh10mykTKLe3OR6gYe00GzYiNf3d+6/0MiG4Z8LS21+FGB6cu2Bc174rBfPLtCmkFgnT/LJslFpDSDPOEVYaGhhyzb88gddzXY1hZQJSK90sZLnUg8oE6hObZErnHxM+AIIoMNuuT6dqpcWSPgk1t+XEqFyyFPl8lUS8aHqeqlbcs8SE6y6XiXcM39DSm7q/S74ICwC52B0DYu4zuSJoDJJaRnK9eSbJPUt7ZfInKxF6fj4ZT8LJU0grfKl3uGnhioBLhvzqT5mAsXOhEwIVEMLIYz1aKT1xG0FVMcX85XceyEe6bgg9INGY+NqgLUrMH5uGpR2lzBkLfdUn4DiIlC6gH07YmZQL7HnFwkmW4LTtzae3CB8635POryJpW3VyQzC+j6kUBdACe0A1V+KxAtjKQQg/aQIOClfHixjgAmHJhvJFFgIW5d4VDdGfZbnAfUxfP/Tx5hB1H8If76/Y5oRP2TaDZub737vlltf/MG3Hv8QGNkw/DOBYDgqsDSiP9o/S78LwfpPLsWFqFUdKeEnkz9hlWio5OlIJ1EnYkDISjUpdyUJ6NlaykQtaOpSS2FUBG+corMLP6mjUb+R17JaFv+8yvSjyu5MfaSFP/AKjoC1I3VNs8DP/RM3HSsNyFU52LxKVf+QogikSZmWAqxq7zyBUn0qwhn058JP1FVAL9qh3Nu0QmatiTZlcbkIxV8lfUGqryAto/VnUP4Y2U8hRUFwQ1JohThSYqFuaaiEDmrUtRUZAOWMW5oahWnYlK3nfzj1OIDJMSobw3E7cHnfibFHOBofy2QG5MEp0S8UQ25DuSu8SeUWTzj+4csOHppDWLcKY4ZS7ZQteVTkPTegeM/wmNAaIUoX5V6o/GdcRSpLwZJ6nf2NqDapcB6OinCoSpEaQKTGqdz6THq5L4MZNBCtXhvTlbvw58vurVgJB3bf9Y0Xf/DfP/UaKCP4YA+GwVDBNBxHPuID/cKf+Tl4/Kmbf35uYZT3vUSZ80mOYrAkK6sY/lYmWlATtRAMlNciJ1HJKFw+mcblEAFHGGCn6sUYwV/xqgrr6ookhYM1v6iSs5Apkz5KGzrUSJUNAMvIBcq5vLJWNKGYNhCUMqRM/BImSGzWIZW7owgVvkmkVrRyFSFKuQZY6Y9A5/Ng80CpVnGspVxW2Xm29BkLbuqyO90erqMS+5rY6dBXvg9cUxc3U2s8DS7jsLQZFQFjLQQuG5nF9IIVMYu0Oq/ig0ljrTelbFyTfBXkDuYOa7iPlt3L/KfDhkUY576hznt/YNifZWGJ4Pj1CI87DuGR/QA7diOMjQWnVRAtXVIQYakQo6O1qzQOQpxT3zqujD5eOrJUmQmGmFAAinOoUw6nVMwmsTTCqsOo0zVilgLMWqOUMSSYUXotxj1S2lBV53orVzYwTvNv+8s3Hf9RACMbhn8ZzIfjyEd8mC/+wF9et7g0umVsLHDE5NtOeiUDJMJFVukHFd4lN0A8lJRzGR9CeQXZOY+TFKU9WfKUzgIOSx1KxXFZU9j2Xsk+kRwH++N6NSCbSQFJ5TB/LFqdevYjEapq+scifFLUCAv+7CAHfB2QHAzcWbUfBYogiP0DUAmZ5HWntAf5DmEpXhHGLMC5dATVV8L4hMjE3BJa+JNufPERSSaTJvcRQiWMXRFKTKKEYGoBKUWjEBOX/0taEI6GIBU9oe4RFSJVr7yzf0i8t6kOLm/1XnY2DRqHRCUC4QiJp2Kbm/SXW5JTipd7hari0msElfAuZCy3U4hMSiAWyt87R7BlJcKvv7CB5z/RaxoX/Z8nP01Pbi8gqL7nhioVCJOZqJkYpTHFu70WP49iVkp+JqSIEInPDLky1gLpiFEzQ5DspyTjn6d2VP0Ane/Ko5deMzVFlORp3Jf+fuG4V++smR69/50XTP85FOjHzWD4P8IIx1GCiy66aNY/9f8r5VyMmimWfLJmFos3zyKdqYAnXgdF7BRpXa+Y43EqFLYWuiCCDwCUzR1ATZmgpVb6jlftZRKUSbVjdGb5mb3x5HsmGKo6+VhFBqg45oFTgqZjDilOelDq6cr1i3CkWjiRfiXpE90/VddCl0KpYx3Vx5IWjJlY5GPTbcW8Yi16At3z6Q1KZcsmfQQ5nDHfZ1L1XW5eqvsV6t8A1BbsrFVIB3HYpvQ31v0GIlDz70m2KsUM+yRA2pE4C9epSYiJucLusDxuuGdlrAhhqscfqdrrUG2d0TN1W3kqsjtG1GbM9QnG/Uz5i2c1cOFZvi7+hIXFFMESXV6UGaKMDVLPjXpmUPWv0oKkR7BoharHE7TPRs4c6rBkOgUo2g6CvGFbGaQcEs7t1FEn3Bd6fIpSKBJKcqNwGTdsTj4Nb37ojrvfhgcNCTIY/mmYSeXoQJwHnv+z59x/xqknvPrA/GgGOQMTr7IQZMWrpwJSKxwVwMhUQf5kwsdySRY4bIeHfA2sp6dysbwC1tYSTpwlDoZ8ndIsuQYQ1Npp5FoidB0e0u8I2hM/nYKqtbwiz3QMsaq7TK7A7qLleqhMP5KYLJfExEnJ7HTd3P9JqGsHSe481UdQgxRtdFCbwtjuz+3nFNwiOOU3rO4Iqd+0wYu1GFh06dkBlv0smPwU00kxs1BenesWqPrwN6iup5OEYXF8hEwO+N4TExgqDpPhNazk168CWDeDyb+iQaicfkldk2pfF+iYpfgcLp/ryBl5qR7K0cQQojNCSHrIcHXaZoRTNgF89xGAh/cRjPUw3g9JIqfK1vfHScfmeqjOkggSfpDVvWJtj4S9AkeX1EROiEfl58RjRz03CDK2+VllUwprNlCOC8WhGw1HvVO29faM+oNfeOdrN90JRjYM/5dAMBxVmF8Y/OGS6/1ev+/yghDjgoNXVayKltV7OIZQ7R5KMkGxn0J8T6yBSNdxWsBSFrM8E+XVW8lgiVJuEqaFHJAqt7Lby/nyAbr5L4rSQ/tCcAHpBXXyKmFdZT4kRabkci6LHCFQuc1aLKMS2Gp6JacEpIoqkQ31clkNFmEgv3Nvle6p2pn6EIUEQe63ek8TErKjQ0gl1wOr4kHHsBTaoeQpiG8F1CAtKbMJRZxQw1cOc8I59j/AyrTFMlMEK5JQnnL7CsnjDc7SWKRaUIez/EVO2ewJxwqEgWNCCKB31O2a2kSwq37lZwTk/maSS7WzJT8XQnizYI470PrPM9MAuxcAPnCNg298D2Fmyq/c2hQ+y/4Z4X0aK/kZkJAj7NSRhNzFYxGkp/g5HWXTicv5QOI4o3pvF45SqQiFNBSFQPH44XsQvtd7K6V7F6/tPAGhkRu1p27rDaeaxdf/xxdPvRcMhn8FTMNx9CDOEueee/63Tjlp0/lzi7QGOvKr2PJ51aNFSRE1YcJp5Ay99gUR6kwaSF+eJ2J+T+U3ESlaK5HLE61FlvpEtYgri1CUVWqZ/dQx7AQHy1GuqiZurWpBVV0RxmUVyWeTPjZP0sv2hIHsza9NQwepDzvZMiEsBTshWPI9yJLUCyqXiQdWlZcy5ViszgZdGxVtA9r3hY9m0pQFbZXxkrj9SvCFj8mBRzRU0VmUkolH19fJVbAeV6VnoCSmC/+mTey6fRjvhy9s3GsRtqxroqaBnZO5YFKssOT/UGRHtUOXK1XJLykfBZTuJqjNNrl/gq/I4gBg5QTCU05AWPLv7/4+gX+JER3E5N5B3V7Ql5TKA+lnTBFwJkiFbLB2A4SIiGaDVJl886j0cezhwiZk6HB21uCLEklHm57kBptwa70txbVbj+2NJmj2rb9/7oq/Kr1jMPzfwQbPUYjFwei3F5bgnf2hZNli9y7Qcfgl/BXKhK9mdVITrgiZ7vdQJl9eIYGQjyKqtWyL/gbalKFZUDXBqmmy8CGQq1NtniFV9yJCyoRet48jSfh7Xq0CFJFDoPMeHPxpwKoPRGSwcCWqyoOqTtj5DB2KWBrGZCLKCvbrQCZ2JERKX0ZMHOp+kfzANAirtolTKKY7oX012NQjZEPKJXFWBOheS7eByUgqVAwyedVcSIV+n+hJWrkXAsbFhnDYYEo51ZsyUvhtgfjoAChTEL+pqgvSMpbH6jWVUxxy64cEq77jLLqBBEz2AHrjAFfdQfDxr/nn0td1ZrL0D1Dh6ExYqHRw9dxpbVM4dpTHm5ANymQmh76W6BRNbuRWAGLd990FAPudRFNKOLtJNYr77nnCMXLD3uYNPbdy0r3tD17S/ql0Y30pg+FfBHMaPQpx955d7161ornZjUaIylO0SqCFRbjK5MZZEiGTEZGJqBddUA7VArRM1vE1r3aXnZgv7DoSSRZdUHOKVG8ljPM+EHlDGFiW90ILW76efof1NWXSB9ZpIMf4lOpWxWii0GUgWSiIz0Hy6C88oPa90JEkB6lkOS7fxJRLoRCa6EzJWoV8eS5O7qeqWUn+Bp1aY1Hbq+PLyrjcsxE7UeaxlPK4cN2pIhqYnFey8ErUsiHNi0reiKjyJ1Ar9GAKcEqYkghVjnThukxNpW3RnbqvsocQFnLCpkQhE6D7oow83YeJbCjSlW+S9Cdrcyjn6BimzeNC/Q4sERyYI3jOaQi/9CyA1Z587N4P0exDnXtVVUO/wc5YgEKEQqIziUChEv2TPlPe8weK5gKgszAoVybQjrRlgASykZJ7hVwb3ozi/7whpbfl2N7SBM7/mpENw6MJBMPRhvjgD4leMr8IH5+bH7VN04bprRF7MJSEQACktB2wbHVbJuG0DBvJcaSuhsvnSdCLvzKZ663nlewvYaAAlaainFmTC1T/aFcP2XaeV+NEulpQFth0sG4DgNoBNh2JnSN45Y8yecseKKSdb1HMJmXPiiS9pB9Uls2qolItTdiKqK7fQ4cQcRvL76S/LzdZylUL63w5EsUHEVbf60sTFG8QUXrk/BGp+txOlHbKbazqUS6uNwZ0qonpt/RZTBz+lMdtQdgwQ1HbwRKcCQdrRrg/qCMWNb8rESyUnUSb2vyRy9D+IXk0iO8E90uKDOFrI0xPAdy/D+ETNzi4fQfAihUI422h+3QQLqjDlEtyPhCSNhoVEhYOGlFJ8EWgtVO5bVXZVFnk+F7FViNI2GsTEntBSuwVruLcsD1m/dgAluZe/85Xz7xPlWBkw/Cvhmk4jlL4eeKz42Pwt+PjYW3iyBEdZIVbzxFRrjTYMSsUIZsXuhGcLpoFhk4RzWVpgaShDQzFlKxt/frYbBUiKBoIWbEVIcZX1o6mtTaBStvz9UhMFXV3kK4bYAnLhCKARZhLrgoW/Pl9Vk0T1z8fj1CECPCGaFmYdPfI0IKGoJQlmSOo1IVKhStzAO+JcdB7zvI+NpCknzSxS+PGlf7L5cp+H2LqKM6NRRSDIo/lW33X2HzksgZnqIVqHhyypwdB2RuEUg6OIBTHe3psgLq/IJoRd5Dm8x0B6rSbHVSFYZSvpXW5XpTrGXOC5DJ499ZUgSa2bf88wpaVAK97fgPPejzEsNmQPCxoZhr2kWgga8RQ1Y9EWzjKOUdcznZaZRWVPBxUkw31nGDl84RAyyiCxMPIX8zS4rsiuJ80SO0xG8b6TW/wRiMbhh8GjHAcfUgy1EuRHbvm/r+V0/CPg+EorKVGbM92B5kekid6ZxWM2nVSk4uOkCa9wFaCchnZQDkBOyQkTq3smVjVT62MUdnRUQmzbGYpdc3FqIaiWj1ThxtQWQYWstGRy+WP1GpfCX4ooYjs8FkKoFIHguKLQeqaFbHQdUB1rmphflsJFXVPiMqrCD+lYid1rtN1V9fhK0vyL/6cOlJV1E8TrpFtz9P286oyLgtw1jZhkq6cdIzzcrDJyEmdSC4T3o9yOURFeE5PAKzyfzFhFiwnOHJvgVQb+XazVoq/KmYiB4X48G2QFmUyKHXme1eZMCj/76JpKTxf897EMuFtYK9+FsJ5T/OH+Dr3R5xEC/0iAUtECEf9ZAIzyuallMirKdlEHfttwEGSe4FEJxX1U3GczvneeMYo4yw/h9GHIwwVbPyKZdSuWdv0qem//r+9bPw9XDyAkQ3DowcEw1GNPQfmXzExNXXxzt3Dtm2bsGiLJDIt3NLkIpkwiUr2yhhlkb+HIvbSqlZN5lRMJDzzkPyYzgGZREHN2lgvgasNKFQD8ozIgjz5Fua6ScRMuZScJpPucoOIXK+aKgt5QCEVWNUjrXixIlvEfQX1irFSu6s2k6pfqSdxYEpNpFTfyTlctUaXo/quFJr3L1EZIJD7UvWIMtVU73M5IsRFtKQKOt2XpTRIVVNyiDVfVF87EYDUnykkG2VMKIUQqChjKYOdM0NvDv052zYAnLAu+DQQDMQMkfrUVcQjd6m233VkJgtvIWuqnVxfjO9dIWxU6trtDtkBOfyTn7zgTDoz3cD1dwN84qsOFoYpcRn7smiflWgmieYTyBvIofiiuBwKS6jrKw1L36Ee/dmMkp/ZYtpMdQzalpRzg/02MIS+eu3GqLd2bTtscPHX/viVU39dt9BgePRghOPohUwI++YHf+Ko95vzi8kA4NFW4aUgC+D03uW5n/Ikq4QZJ14CJZzEzs4TOBUjh+TvAD4IQA8rLce6pg29TEtlpQO5btAV/B2w74BQDaw7x6kji9DtyCEsF5AwYtkbRhttUE7SbdJ1S9ekjnAAVcdSWlUPLNEJnIskFYilfoB1P1R90uks4Xqc20SF+zqSM0R4ERXBW5X7A6YH4RolP0qAFsi8co8CO3soa2Ep/aPPUaHGvR7FLJ9fux9h5z6Cs08HOHNbSMLlYLEfjsgbwEl8FkC3X7tarGT+cMVJlPsh11MTMpcdfmMLmaTwXcyH6VGfbmOOYvEfxlqEtSsA7thBcPH1BA/OBudXjJoa50hMNcGMMoxko+TaoHw9cmUMawLLpIpy36f2Uj0K5BEm0VimDKOZcPjT26CDIddbs77npnruN//7z7XvAlANNRgeZVgejqMbcX552Ut+9ounnbztKfsODE/HpkmO+4RF2wpKdiGI06UEh1CJvEhfQCX0akf6JHilPMCya0PXS02dInVhoRpnQJBKYeeEihTkOlUCVpJucQMzSciSmyMMWIiIVkMmaN0urBIucZl6MzWibj+w4GYhhGolSnCw/soFVQIdCzuQz6T7EgsRgK4ABdVWKJlVS7fpm0+yGqfcHhGguY5pZYxSs/pVc58saLPKJrl5YFU3SbiWzwzfxTwSjtSxmZBQJhuQzQ++3DH/OfCK+/YgzPURvvcIwUN7CVatQFjltQX9gUsmGFJjh4dD5z4lEo059Teq/sNCKnKHOmLfnwbYN4Y1X0njhtydoKND+D6mcZbqtehNLFvXUkxa9uAugPt3pd1XU6KxpNkIfh5uhCX6RKJ2Cungh0cTNh4pFcnGcjfLGM51k4zE8VnPFiXXW+XJhjuw+3ff9eoVFo1i+KEDwXC0I4htt2sXrVq3Dj6yY7d7IUDyAvRzXssroTQZlcgVjkYpq720JHRl+VYt3TmKRb6AEm1QohfKOd1ZS/QgWbiyU6pES+DyY1nlLSt0dQRPwkww0gqPp2GSuF/xUdXRM8pxVddbWqfrwr9x8i7tQNo9gX02cqGSqAxVrg/qzuYdctV9IvPxdfRF0TBJP3Sr0imM9BuCKp+FVE3f3g65QV0Xvo8HcRZy+jLSr6kv5PDOvYljAIOIb7JzJcKEX4Xv8YzjG15DkJwvERbmHUx4zceZJzRw5nEI417b0fe/9TxLaXtp9dRI6K4mi0XAM3cgBwdB2cyP+0MME2IOcuJj0nWk5vtYE1WK29zPDxA+cgPBdXeHHWe99iaE+XrCNAyEa1giVFIkSnkupHzMdeBv2JTCvFQIMHQILcgOsBg0G4C++ED7hu3M2jHE2f3b3/P61b+vmrD8phoMjxKMcDw2EEnHnXfuWnXqqesu9qTjHEhzZfAcaHnlxaYRR0X1z0teERBZvFB32lFzHR9GWmjzG5IiASuhlX7gBTd0hZseiaQmzzy5V9eBIrhx2QhOEr+EhtYTs7hd6M9YVp2N+CRkIQBFza/7hPsP/xlPkKz2O0IcoAjcKrZDnBLVd1DqFV+VAKpW+NkPge8BX8zpQ/hrV8icOACzz0CogwMl+MqZTmk9WDDH8aU61anBwcOCtCDFbr3z+yYN5uAHcf9+gO/shCicuYyFJYClAcG2dQjPPAnh+LUu5qtoeuiPw3gsVnnkk2ZjREWoV8nBoGiIoNJ05H7W7cB8bi4XK8KEcpf0oxP6KphKpjxRIl+vy28FuPSWlJl0YjwlNqMR3490LkfpUEUYmX3oSB3WWgDoh4jUw8HRMTnCJ2VwR2rbCcQpmL3ob1838xbbjM1wqGCE47GDOGHcdhvNnHEG/N2eBXjF/NwoxNeHBWIvHCCrNlm9ZcTJlIlH+UG7NOTDsjwn0RLkqEklyLN5QU5QFwEdFZO/qzQdOnPpMhaSBVUmFFBWlOm6XIaKTMiOqhX50bI8Tt6axuQ+IBasqg3yyuYaJYipexCmbUQ7LRaixqQOSv9S1Vmpkk5YAlZ9SdAhLADVilon+OLEXUIMkL9Xx1EONOkcQ5lwABaHWyEvHVIRy8t9ylEe2ctCynb5Dbcel5nrUluCf8FEC/SdXYA7DgCO91Jrhzk3xcCXM7tAMOUvcNapDfz48QBjXtsRCE+vDX8gdYn1hEJ2dKQHk4V03TqfCI/N2G8O4GCaJzXQqueJx2G2yETSMfAkqefLC34cN95N8OGbHOxfQpgcS/VE9eylc1KdndQOiykyj780/imTN1F1SJ2QN2JLZqqUes2FXHLUbH1c86Gvv/c9r73qPb+yCEY2DIcI5sPx2EJz0UW/v/Tgli0fe85pj2/Xr50868DcoBfD3pSpu6yiQVabsuTkozCH0vJ3qNX2ZTWXLcllpUVKxNbsIherNA5K4IjgafgozHM+QrUnCijlsfLQ17VRema5ophTeFnKvxQbBChRA9I57JshwgCrg0j/uZKcibdXT8KNROCPIAs3p7/nPBQ5F8VIZ/xMwozL5VTXlP9i7oYcTjmUHBZQvhvlCIhct5gpc0Ty3TCo9bMgj6+EJWKicmZMx/A5cpz/PCCXr4XZL4GkPsO8F8hI9U0egKxQ4LQjWYzG+4J9b2vYsR9o0V+oaUsfpC3rIWozloYNfOf7APu9yDxuHcCqqdAuDuuFQoaxCPGKCRPvv1KPL6hIFpXbrYgfjylSxFGIF2UtEJXQ24D+EKPD6/HHEGz2Gpo7HyDYNevNRxNQPTOIepzr8a3GLCayrH2pQJ0fyUbeVTdFooRj45aCzcatzScfvA1+6bP/9ccC2WjAyIbhEAHB8FhDNK+EN/vn5l66cnr6zx7cMzrRq50pq07DBNg4WeEBaBmqZKusQIm6HvBlMsZ8sUprkadPUlKZYPlgk5wAeX3Fq+t4litrYSlZDqBcbJxERWuQ5mlU5R98JuXvKq9aIllh8iZZujlJ+OdwRQKpcJWrg9hBMZ/XqDpUTVEUiJR/B6hkVPxVXtmW8FFUS+6sCemWzUQmNSbnvYj309HINR0lSKdT8guWsIeSZZPkXvImZbmeWLWb7ynU5/GF2raBqRWNjL8m848m/RMOGe7eR3jHwyNc8vfXm0ka1pBEIhOKy4mxBsO0mdqWNQA//QSA048N37lITqIDdb5qHQqb3ju1Z41k5syaEFCmtXRizleSnwf202CfTr6Hcs8Achh6es8EbZizh66aQbh/N8EHrgG4b7f/PA3RxyKZfVK/jcrjw3S50I54+10h7vmehqvFLeabMkSatPNr8JNpjtnUXHNg595z3/Mra/fCD35EDIYfCoxwPDYhE8n/fO9HN77+wpf/Nz+R/+KDjwzbOBuFhadLZpaKdFAR6lhmsAieg5O8T19y5kWJcMlsRcwawg0yHcj25yLbCqXQPh4ioKkcWSIF9PfFzKK1Lnw9bZmWUyG7lZLiJgR5pepk1ctkgp1S9Yo1NT7GFHrBl7USlBxunQhZVE+Xk/MwJNFC7bGYpHMMZoZarZ98SKJgRJJEGyw1mdRlKHJTtCdMCIqWiJNwSWhRrkqThZN0mVezTE6N0zEbfRPzMdkckXxA867omLKDj/w1/fo9yVV/6KgJ/pAN9P2vXg8Bi37YLYVNcHvjsLi4APu/f99DC4itpwu45OnvbNM2jxC2s7P75hb62LuzN7np6f+4h/7TEKmH+YZSNuNw7grehyX0wuLAmye8ZH3myQg/eXLIhUFeA4KRdDS5l6TXldlHxiuWvkqveTyqMeyY9cWxVUdCSTg5FALJUSaBdMROyfk22AF7jScdu+YAPni1g9u9pmbldLoPoROH+R6zBiZeoUFFOShH9qSnJvloUCQtEJOMQWpTsGgFDefI9Y7Z0nxn4fvw3L96Az4Eav0ABsMhghGOHxF88/YHX/KkJxz79l0L8Nz5ubhxVsgwmJOTUsk4S2p1Gj/DslGil0Vl4gZg84MOzNSLW1T/ghxBVZlMNjSv4CgHQEVOqJSVNB2oCwUWJJQLwq7pRJEjfZpoGChN8tJONmUw8XApV8No1NCA2IxCQhiSaFLX7Wg36t6EuJFZeD823pSVMzsRuuWnJX6FjvU7XhhRiD4Ied5Gzo2mptr+ilWw6IawBMFHEfMfwJI/Yd5/N+eLnPPfzXn+M+vl8qyv/sAPieBf6VZMw9JDDw7mr7r004vNWBuEJvYA/e+9vsNR3zdxqR31lmi8WZjo0aInC4OmhWFLbb/f84R2oRlNohuMVrSjuZ04bCZwOLNyQMdsPXt0+XvePdyz53L3xCc+MbZo+/bty2JG/ssHvveiduPWzywtuSbGhVBQz6hoDpeIB9/PIKiDCWfQDw6lBM89rYETNyTtBytOGsw8zXWGSrlnceyKBqsCFbLJhFt+yhol7TQrBJVKtlASk1IiKv77ld4MdKCP8OHrCG6+F7zmJ3GaIQ9DKKG7xTm0vLKmhXOisHYjJfYKl/Pjwrl2zYb24dmH9rzgfW9edyuYZsNwmGCE47EPmVz+9E//dOLZLzj//Cc8bvMbeg08c3YAk3v2DL2KO7ryZEVunFgbdsLsFiSTpXyr1MhUjkTO9IlqQc0LdDlTvyl6DjZd8AFlzws1XNVXafmrBLuYYxTZ6ZzL2hWmO7LTKOjDSJI+sdAIKaiDRcqTC/Kr1WY4QgzL+7XretAbC8I+yYdeWOFD9GMMpCAscIdNzwt7B30vEJZ8oSP/Go7p+65aDNqA4Qj6ux6Z77vRoN9rmsVRSEWBtOglyB7Adq/XOvT9ej34TA7bhha9umrW16Xva+JwvB3RiCKpWLN+cunqy69d+OQ/vHth3YZNS03P9cenZoY0NjU4fnphdBucMbzgDBjdfvvttH37OwiqeKIjA9vff88fj2068a3BIWSUcndg2YMl+7jEI1EEPuYIl9nF4ERK8PzTEZ62NWQodZEA9HpY7eVQwq1JzEGKj6ixqjQXAMVcRZqclPErzrXsk+OoZDh1KOUHAhR+n5zwRMmPkE/fCHDtPZ4oTIRoG4Di5JrVT0ySgRUtqUZMpthvI4QGt5jGnh8fvekZOLDw0AMv//vf2noFmGbDcBhhhONHB0I8tm//28nn/tSPP3P9ls0vfcopG1704F53up/Qe2G1Hybn7LQWNoQr44PDT5wiDJjyHkS97Q/IaxB+i8mc1KJK+xyIiRw0ESEoEQbqQCwaBvb/EGfQTHiQaqLB+Ss04WBSwzN3eBnFtWBeUWKyekSi45I5J/oODON+H86rvP3S3fVa37DjjmtuGx+DL1xzxdfv2rXnkdnxiYmFphk/4AnQ7HjbeDPCcNgb7/XbXru0NGoXvdq/P5hsh72lgeuNT7q+mxiuGq4YLm74Ls3sPcb90R/9/eiYY26jsPp/xzveIX43P0rYvv3i8ePOveCT9++gc7xyxQ9DajhUNDqOctgoFQ1AEOqIxQMykI6B/+7ZpyA87+Q0fEeQBHlP2C9kcstvVVcziQYZepUWLJEHobOQzWLA2jh2DBZzmyt7xWjfkfAXxtbkeByk8PlvEFx5R2CsITQ4++9IpVDGKxMORE4Fn9OVx+cN48433pzUm5qAwfjE6LXvuqD3D6qyRjYMhwVGOH60sGyy+ftPf3rti85+4TO9evd5Xi1+1tRk+3j/9Sr/Nz3wM92e3cPkfIc8savCGpXVEEC7VhQikFedTeNlBrlGjOKKZLDsF4e+XBj7gijFSbGTi92dCUYqt0p0lnnLsiVdWZCWfTLUddOqNB0QVfdxhYquP4ykg3yPtJuObeaaofuDSz7/not+7/WvPwCGRw3//qJb1m57+pO/9PBD7kljLQadUkN8H6BsRJdMWExAIH7ZZAEdhPjskrcZLRL85MkI55yBMNWm7KQxSRgWjYE4ijJkbOaBQvJ10WBA1kCQDuUuyerS+MlkY5SjiSjZdLTGTo7zf2M9iOncr7o95eoIaoupiZyFFEriPBKSkTQ22KRFArZxg7hQYqDJvXHA0dqN9JY/Pq/989wyIxuGwwojHAbB2972tql/+zv/acOOe+/ZvG9u7sy1a9Y/4VlPP9krpeF4P0sd4/+m/fuQFaGHxUoSJrhgGkgRn+mfoOFtZh00u3cO/UK/nclbjYfjoj9bmrjVajA7OZYJne0vJdqFxIMvq5ipEA4AXokqTQZrRLTEUAQlvnOK8ES7OskGWxJe6mu9NAKvq/B/Dnqr1zQ7Fw7svvCFP7b+MjA86njFb737Gc/+hTdcdmAnrcYmDYKybT3kzeCgbN0Oytk2fz/KIcPzA4CFBYAnbQF46VMBNky7GJ4atFMxzXi+5wFqeCjyywRXH1N8h1J0Etc8Z9ZyKGTWZU3ZMPsAJWdjHrqo9mhJPigh58iEJxlfuRvgM1/19jZKO+am5GJQUpQL2WBFSTa8NOhbR72paaTx4eJv/cUvT/9ZrpxErxkMhwtGOAz/RwR19t/8zSdX7FrcvQLdcGqwtDA1HMCEX7WFBRm0U2ODwWDUD86Evd7YqB0OsW0H7Y6d+3v/5jlnty/+6bMm9i0On++o9/bFheGGpm28bTlEXSQbB+8bQVn1nK7JGpOkZi6OqawGT8QiTLIltwJU/q58PFVkgw/KqvJsV+ekS8Xxs8m5JzCEMbqQy8JrN6g/wnbrVtx19aVfPPctv3z2dblEWzU+yvjtv/rWr67e9vi/dv2iMpOt5NmnBqBy5JWcGK7kAuGsoiET6dwSwYnrCc59KsIJayjm8GhDNAeCikRiMstjUo8dRTKgjE8mKUwIeEv5NL4S0YAYWUORAMXcKZGmg5gLKwdh/xeSl62YArj5PoBP3UAwN0CYnsoXChrDNjP6+E/aHjqRDvQWJ2rH/HJg02b8D+98Ef7n3IE2Rg1HBIxwGA4JduxaeAM2kxcNh67XIIW5FtkRkCMPgO3fYqOnkgSJ1AoUSyLw+C9PpdovRAmI9B0LjyJQqkRQlFT2SVWPUfU+CNuhe61G35OOwQh7m7c1+6757JXn/eav/tQX1RVtIn+U8Re30n+96/b+2ycmeoCSWRYzuUjvOYkYE4M0hhLhGGbtRtJgcabRQDoA1q5w8OInN3DmscmZNKjd2qwlyLoMZVLp5GNhoLouJIJMbO7hcN18SjQDDVPhQ3LiODrKpCQ5JEOl6WAfp9Ven3j3IwAfv5HgkTmEGU86Ql1brwVpGxWRAvHVc2RsxjyZP2Zr8yfv/Bl8a6mtjVHDkYEGDIYfLuIs+qkPf+rSjWvgvpzGIITBEOf1iM5+2pFP6TMksZYukc0vdBCyAVB58KviKl+RrgTha7gcbukFhTefoBt45jMYQW/Tcc3+Kz551fmZbCDYRP5DwfbtV/b27KbHQzsmQp19MlizMWLtBZR7ytqplOU0aSvIlbTmAdOTAHvnGvjQjQBfuCsLeW8v6w/TFvHpeikVu76xZdywUyiPFt4sECqywZlZg5OxG2aTSm6HE62Mfp8Gss4tEuqzdxa9VgbhF56NsG0tRS1NfHYAk3bGPzPjTfD9wFFQekw0hJuPa/5m5bVX/U6uumURNRxRMMJh+GEjTngrV65b8nPlruJXkSQ2p0/H2vuC8ytV5hF+oark9Ka8VfPrMtLBXv/UITDFXh/yYQQV/CCm9SbPP7A97sR293VXXHPe777x+ZdDp0TDo4tb7rr2GG+Ve3JO3+44LXryjUjRQmwqoSystaAur1iygLImJEaDYEy3fsk3AD59awPzFDOZxuyk/rqy5b2Y1zK5cFmDoq8lhJfDXh3lTdcK8SgEKJzbFD8U9smI9UIxCxXn11Tf/XMAx65EeLUnHacdC9EnBXOkTXQy9UVO+Ednahxx67bm/Xs+8u5f2779+cFXKpRuPhuGIwpGOAyHBOvXj2b97PeQpIYUdtFVFmR9sgYvYbNmot53JZUhVny9v0qlGsGqPMqzPTsfJrt/Vsd7orHkpYU3qfQ2b212ffFzXzr3N17zb64C02z80PGU83/jpMUF2NQ2USDHO1zIBUhGV6L6e9FyMJnEJMjTHi5UCIJ/M9ZSdBi95jsAF9/UwM75JgrvgVcrDNnvgr0zxaxSVGlpnx9UJEgTEfW+o/EQMgSKBOV2JL+k4k+S8s66GHY+v0iwYQrh5U9HOP1YgqV+oidjIfFbjE6hZtNm/My3b7nuje9+95sGYJoNwxEKIxyGQ4JzzjknZLa8pQkhti55YWASJyBzI1KV20uDIwKUTSQ7jmJliSFlfy9n5ncq1DYele3ocZOxYdCuB2HTuMEwbqjZbDmh3fXlz11/3m+95nnXQtfeY/ihYGF238luRFMhPBRznpVksqCSlp1DY5Xmgk0nPEZIC3ZA9ZeKCBqCoO249X6AD36F4Hv7GhjvpUylYSy4vOdJ0pIwz0xI9SkkVTbKIxDCIunXKTmRhkgnl08csRnIKXLEpIPHNiZNRth0LZCKuUWAtWMAr3wa0pnHgfOkzA1GXgM3gmbdquamO2++6nUf+u1nLYBpNgxHMIxwGA4Zbr3r+/fPrIgbicTZOzrZ43LPZU064mZUnd+Lo2BJ/AUqsqWsHIsqhfe7iO9BhU+O0p4oQy8xos/GMMiaprdqTbPz8x/5/Mve/EtnfRmMbBwyDJcWn9i0GAIwCEXD0CEMfMv1d064SI76yGSFvUFzGY7JQ9QMAKyYBLh3F8I/XEdwx84mZv0Mm8f0RyQaiWLfUz4kI5LN5MTsw6Ycl3bjjaSElM8GFSbgxGPZlU0E87gNz0SbnUHDh0RCHCx6MjTVEJ7zJK8J2urc/jnqbTy2+V67b9+rPvg7z98Jpn0zHOHogcFwiNBfGuz182ffT4uTcWpVTqNpdZcjEqopUyXygmIK4VUuqt8qz1EgEUgcqcDLW+28N+S/ETovJEKOpt7MSti9Znr4in/3xnNMs3EIccEF28c3n3TqGXsPxH1AaCjMgGQjvkIilUmMip6MOvQVZRxAladFDaMYgrprEeFDNyC86MkIP3E8wWDg4k60bWTFAKwp4zTllH1EtNkkaVqckA6JVpGQ2W6LUWqYHDew1qWwXRC5tQ7mlho30QN63uPa3swUPYgTgwve+to198By3m4wHHEwDYfhkOG4Teu/41eHu3jab2TbVFqu5QBQm1WRqD1q6Z9+K1EDIJM0iV6dHfFQkQ2qycYwajZo4OKK8eHPfuTilz1+49jVqjpGNg4BtvzMK9eOr4CTW9EDMF0IaLIJjEmliOlyLEGtxYJyAFUhTfxTHkX+0KlxgEVvE/nY1wku+3bIdYF+NeaJxyg5fbLZLZreHKjPHBkDObqJtR3FOZlDenk4p918S53Da5NDvVnjh0r7xy1qoAn78rilAbWbtuDOmdE95771p8a/AkaKDUcJjHAYDhmuufIz3+6N4d1tCTipJljWXEv2RPkeq4k3nqsmbDGfZDt42po+e/3nczi8UvZFGUFcwQ4GMc9GTFd+zObew9/4yq0v+YO3/zybUUxFfQix+7u3bvP35bjkv9G5AVTcdyTSyLFZpSlaDzGtFNMaR5sULUgG+3zkZF1hc7dw/udvIfjoLQiL/vewCdzSII2VGD6bCGoaO0xE+C8SjiZmEnUczk3cipzZFlNKcnYOjWNatTWM67j3kN79NT0DLtpWaNRbs6rde2AeXvWGl576VTCyYTiKYITDcMhw++23z+PQfSvswUJ5PzdO04xCNA4u4zn/wcFm1ZJpsjgKsppdbRSfVN95hRr2Rel7srE0dP4P2mO3Nruvver6l732vCffBDaJHxas3fqkJ3gCuBqoCbeqYe2AJIILBzGpdMo0prQG8RgH4kCanD5BOZO6+FccQhvxtQjjIphQmraBL9wB8HfXATy80EAPA+kIobPeHthPYyclhUtRTSGxVwnZJeWyiSCh2Wz2ozprLg8w4q/y/kDJvyn5L/nquPDXkGtXrx3bh9PDVz19K16pus7GqeGogBEOwyHD9u3b/cTZ3AZZ/yBJv5RJhR1GUTtn8HSqtOS86i1ajryhGwuW+E9JMQ1ia8eo3RiNwo6vRP1R09u4pd3zpU/f8HNvefVZpp4+jHjc05/0tH27XDOKhAAVyUz/pagOTJEfmUDyTqyixZDsn50xglye+i1rHZyEznoSEa7jB9HkeEot/r7rCXYsIEy0ScOx5MnF0jBFp7CTaEh64aKTBuZ6Z32FjNvkg4KZYQvVyDYW1nLEF0zmlXhccB719qUmcnDXW7N2bPeKlfCyH9s0dhmYBs5wFMIIh+GQotfAA6NR8OFPc2WVbRRSWODBBiVCyeqYwIKFgHdwx/w5G1XKkaSd+yg6iPZTJtF289Zm/5cvv/b83/yVZ5rPxmHEBRe8bWpxBE+NfhDERAIkARfvmeJcyamRNBMk343EbSeRT+DXjEJWmvQbJ+sCklTp7OgZzloxjnDXgwh/7zUd394ZEoRh9NdgU4qjklxMR6CIpg2y5sVpnyRQ9WGNXko4wubFoNmI4bBN0teEXZZXr+7N96bg1Y9bi1/qFGEwHDUwwmE4pPjGtx7Ys3pVb5hWlij+oPqv2LSp6Bs01SBWkYvPKYTtWXj7LX2cyzN/eInCYohu0bMNb4P3mo1m75cvvfoVb3vts78AtmI8rJg686XrZufgxKCJcOl25mgQypk4ldmEMkFwVG16VnJvONF2AOtHsuBP4SIcquokNwvn80iasUwG/Ow4MwnwvV1J03HTDgxpxCO7GGWnUZ2qXDQqecwRaadPdQATZKXJgHwcNskQGM2M0ITSe6vX9uamV8BrnrAePw82Tg1HMYxwGA4pPv7R985N92BJvsCsu+iQjjSroqibKaeEZqgMHPkzcnERKSOlCn0dptDXkGfDYdNu2dbuuf4LN738t1733CuqYgyHBU9+wU+dtrBvtBFS9lBk7UXUUKDWaJQ8GyWbp3Iezs47sp28IhIcHpv4QEns5aq7TnIu+xjNTISEYACXfoPglh1hTxYUa59ziveyKS8VU5LSKY9Q3oxQ/JaYqmQfprhPSovUxJ1fXbNqdW+2HYfXnLIWP1pV0mA4CmGEw3BIMWp7gWwMxGcDirMo+22I+lkvDSvvOlZRs5klT+xRVQ6ylTkLpBhh4MAtel34gLC3anWz9/JPfeH833jNM64CWzEeEdj/yPwZ3sI1HW6EYycMKJEeJToFJX14SuQFKtlbuoW8H0nUjJAeacofRNKdZ48KYhNI8b/gTLZhfK6YSIqJy7/ltXQ7GpgeD86cOQoqE6JYDtdJxq9SX0D6Qcg0a/fyzq9N2no+ttYTjnbdut6usRk4/4wN+LGqEQbDUQpL/GU4pGhHLuz1MCzRKJj/p+KlIdMqL1sxO94h5AWvOOY5UYGn3UEBOCETZrIRzCiNWxqF8NemRzTaNzMxPP933/CCL6hq2SR+mOG1UGcEM0UTknd65iHmCULRGgh5iJoJlNTgpORw1HYoVprGTN5rhxQ54QOypiONwGzOyHWKWT+j1iHmGIfJMYoOo5fdSrDgX5+2laCX0uHn0sK1UoRJcmYu2xQGgoOdUSbmQ8zZRYPbqX8dH4Nmchru94e/4gmr8UZQdAUMhqMYpuEwHFJMTPdm/csBXt6Js2j8lZapG1Ia8qLu4H95kzZWfnDYI2+mxaGvA29GCWRjcTDqHX9Ksw9h6YIzt06xGcVWjEcA3viHN62enJn+8RiyPPLmlGRWSaQCSPYkYQ2EZA6VMaCjTzKJlWMg81aslWTZ1CI+PlRGH+mDArCYZyZ7qcwveU3H1x5AGBtrYpRVMNsNQnmjHKnCqfQRFbkppsMmazZCTpoWgwklRKMgjjXUbNrS3PLZSz73widtjmQDdLUNhqMZRjgMhxRrJk8OhGO3Eglswq4sKMloXwsATSwAyio15WpocqbHtFHW0Gs1hiPyWg2g/pC8GWVs9urP3PTqlzxj5rJ8FSMbRwhooj3JKwlOj4nBOyax4igKJZ14NndoIlEdR4ovqHEjzsaQznPlkPgDO39qsx1TGJ3nxWsgoubj6m8jXH13Ikbo8hb32WdopEw4EENdE8EAJtiZdARO1bSxFc2atYibt7Wf+Mznbvnp33v9z34bzNxneIzBCIfhkMK5yWBSWdAaiiQ7SLxFSdm+xWmUj80nkYoE4OySYWU5HKUskEuDUcgQ6RaWXHvSae3s7N49F/76Lz3jklyATeJHEKZm1pzQX4CVTfILbphwxGgUKCnDU4Iv6hAHsbxkMoqKRWSRTynnbPLbwMo0A4qosKYkaSKa9Jfy05XDMxEK2VDD7PmVuxGuvSvVMVAfjlwJ4dejXI+UcwYlmVfaLjmaXlwbvnauWb+x3bFn7+Ib//qP4Pw3v+LMh8HMKIbHIMyHw3BIsXLlVN+/zKb8Gcwn0oQs2ousGneAy2Zbx04cVerqsodFyPAxCP4acW8U7B173NjstV+4/VWvf/kTjWwcoTjhKSee/sB3R23rRW8gGOw4ytliHZRN0JzWWIDWXtTyudJ+AdX5OKSMbICRbe1ZtYGdGrJjafrd5QsEc4hXrMGN96VEYD9xEkZCEdOkNuzYDFXkVePb2ES64Qdnr9esXAmL0yub9++4b/EPnvPEqfs6F7ZxanhMwQiH4ZDida87e8kTg+/1/Iw89DMzce7xAJ5eRYB0nQLZIM+HoaSkzhtquUHaI8X1HfS2bGv2XX/5DT//5l985qW5ZCMbRxi2b98ecos/ZSw6MSR3iUg2/JCIe5KohG2SjwNI20KEYsjuwERAxb1DSEeJVNGkQ2vScnQKEZT8GHxeUTkEchyykcYrtsm8c/P9BGP+/TNP4nNA/IxC01LIa0gi6ge+G8DGY8f2+2Z9+p47H77oxWdtvNbreQhqrYaNU8NjDmZSMRxS+EmYrr/xtgdnpsOnMG1n+ZHVGxxmqCMFiMpc3OQogrg65QyTSSi5gTfWLA6IlpzrHbul3XP9FTe8wsjGkY3L7pta4W/K45tWayByGGwkHZjJJOYMn5TNFenVOSYNxQsoEgynQmmzEyqbXFBMHVil0o9+FU0Kg23UZ97TJLxvG3Z0RtlobWIMYGwc4Zs7AG5+AKjXQzfZ8wSkARprk5vGikloVq3C+dVr4KYTTxn7z9+8bcfZp6+H17z4rE1fzl6pPD5tjBoeszANh+GQg5pmVw5AiDtnpYSjCNWsG/XqbD3JgkSt/8SePoqRKa7vyUZ/FD5ib/O2dud1V3zl5f/2wp+8Jp9hZOMIxXNf+ubNC3vh+ORE2SRNBsb08zkNfcqjMuKIEijkgP0tAoh0zg7e6C2bP/KeK6jMMflnMXWkgBJ2FmJbH+WMn2r4NHknYiK107EnFxPoRyHizff62ntb3nNOb2HjZhz6n/Y0bXPbPd9duHRyDK6845r33fqmN71pXnWBEQ3DjwyMcBgOPbA9kPbkwkg2UNnr2fYuL2xwoaSOc8o5kNIGWtGMEqJR/Aq4t/m4dve1V9x4vpGNowPrjln5xP273PrsudEE4hnJxojCPQ3+OGmjtEA6cj6WNrpyMhlgk1v25+GCNekgqLOA5u+ZaXA5taIBJGQb+FsE5eeRxm/TQt7LB5sVXmvnlRv9fq935445d/EX3/9RbyqZvufHf/a0+1/81NOWOk03omH4kYMRDsMhx/p1a3f5l4FXmbeUiQSwdyAp5TgW/z3OpwB5c61hSPzs/Ow+DIIpuOA17dbj2+9f9+WbX/nrF/7EtflSRjaOcOyfG542wl7jXAqJjSHNUauRd/WN278XP51koEgmjYY4yRYI8WCSQVTvDquHQtxVOJtJUCJHcoXQAes0WHvBJrywt4lLZTZBmxEMPuPjLazagPMTI/jaYN+eT2/etvba/d/55q2/cN5T9vwTTbdxafiRgxEOwyHH179+852nnPTTe/1sfix5Y/wouukRcl4EXn5iduZgNbjkZxhiJhsh2ZIXTF4AbNnaPHTtlTe+8o0XGNk4ekA4GLin9QdBawEjr81oA8kYDlmzQSljLOScHEweAglJyT+BWDuRWatTOgPiEFl2/gz/c4hJTlmO2ZTC5ALya+XclhnJaOiasNNs24xg5Uw7u2pDe9Piwwuf2/XNb14xN3zo9k9tf9l8p4E2Bg0GBQSD4RDj7LPP7n3mc1/42Nzi6KXDUZP3zsKG1d4uCwYhGcl0kla8nqAMQjKvQdwfJZGNbc0/Xnf1LRf86rlnfg1qT3/DEYw3Xrx79ZqZtZfP7XNPH/O3uO/vZdBshPThgUwOHftuYNk5FiCnsIfowNlkRwr2xZCbnscS+20w4WATXcyLkcJGisNoOKwJKeTCXiaR1zShjLbXwvgKcH519ogb0nVNS5fu/MdvfWX+S1fcfsklv7kEBoPhnwXTcBgOOa666qrhPTt2f2jrlvUvWTowDNO+07qNKBsQSnQBFB+PUfDV8JKoP2o84XDN1hN6d379K998mScb31KXMLJxFKDZ1Z9YmIBVi8Pkm7MU0oOPKJlTJLcKFu1GjD6hsjsrRAuIbH4W81xkWwgPgOQjJKwj+msE/w+JPEn5YFJSrrZxcbceDEcRrJhu3Ip1sGN2r/vig7fecElvzUnX7d7/5/ddtX37EAwGw78YRjgMhwVfu+azH3nia17zG/v2w9Nz2GsQI02UC66490WSoRN6BQ3HEBv/gsef0Lv5G9fffcGFL3rKXWCajaMOYxMryGutaGkYvCEoRqMMKGXtLMncqJOyXLl+OgDZqcQFjUciqg0qXUdOEJd8g3IejuxjGlhF24Q0XC6kyoAx/2FsuvE6N7i/maTPzj246/P3XvGxm5659YEdf/H/b3dgMBj+VTCTiuFwIM78t3xr53knnrT+w4/sGvb8OnNI0axCca0qeTko+hNCNKEMyZtSsB34LzZv633pxi/f/prXnvvE+8DIxlGJc7ffNL3pjB+/bM9eetZYdJGglvdPGfHmbVnDxZqutNsrStZPcS7O79uYK6OEzkaIKQVj6rBe2jgQm5CGC4cwPdMbzayHexd3Dq6c3fXw5x5+8KvXXvZH5+0Ag8HwqMIIh+GwYnZAbz+wSP9l397gzBFs58EV0CvBU2InDKnMg1p9cWmEzVgLvQlcWLsW/vIbN333HS9//kl7wcjGUY03XDz8s0f2wFsw3GpIe8mTw5zUK+kvnMuaiRylwplGSYWvpl+SaaTXgiTogrRjfM4dGjQhDnvjfhxN0nCqxXt7K+HSnd/+7mUL9151/Wfe9bqHENHGkcHwQ4IRDsPhgui9b7v3wKs2bZ55x/59cMaBfQNoe73st0HQ74/8CnQM1m2EnTt2uCtuv+Oud73mRY+/WpUBYGTjqMVbPtx/+r7FsS/u2zOYbrEN3KKhvB29OAy74igKkpxL8mFwHgwhHK03zLUtuF5yKG1CxtJmNIDp1WPDyRm4d/6RpUv6/flLHvz25Tde/WevegQMBsMhgREOw+FEzOUV3vyP//HR9c94wQt+5ozHrfrJvXNwvBtB640rsytn4KHrrn3gjm/d/LUvHb9p8c5XvepVo3yuhRw+RvCr7x388YF+762jReeCRW3k/5E9cjhz6CjvhoJY8mSEHBlaIeE/tCHCpAfY+kN64w30xpybmGrumloFlzx8062XLezcc8Mlf/ZcIxkGw2GAEQ7D4cYyLcX27dvZmdn59+4HnGNk4+hHvI8XbL9yZsPTzv7IA/cMfqb1DIFSltEmJNlyOVIlaDgSySj7nHAoa9hLLcSWeIKCbetgem2Ppqbgkf6ehUsJR5/47jUfveqG9/7yru51wWAwHFIY4TAYDIcTUfi//q/2rZvYtOp/ff9+eGG/7+JmfEMXU3vmPVSSXiNsvuPVF5Q3UyPCGMaKY2MO2rFmz/gquHLPN2/4JODkl57V+9i9HcJqRMNgOIwwwmEwGA43IhE464L/PnXS8/6fdwynVv67Pbv7PYJeNqlwFApGl1GMWUZHMDbZgxWrYR4GcM1gtPSJ4Z5dV0zc9OW7PvQhMbsZDIYjCEY4DAbDkQDRPvzq3w1fjjPtb88egDPm9tGq/hB6LjqLOhjvNaPpVbBvYhrumX+4f+XO793xofm9w69/9d1PH4DBYDiiYYTDYDAcKRDScfbr/nbywK4HTzzl7F87uVm5duP84mCmHW+Hw9m573//ixfdeezmM+751LuX7V1iMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBgMBoPBYDAYDAaDwWAwGAwGg8FgMBwV+N/Pvxzx9PmwhgAAAABJRU5ErkJggg==", td = {
  key: 0,
  style: { width: "250px", "font-size": "12px" },
  class: "show-panel"
}, ld = { class: "tag-group" }, nd = { style: { display: "flex", "justify-content": "start" } }, ad = /* @__PURE__ */ ne({
  __name: "FilterComment",
  props: /* @__PURE__ */ el({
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
      default: at.ALL
    }
  }, {
    show: {
      type: Boolean,
      default: !1
    },
    showModifiers: {}
  }),
  emits: /* @__PURE__ */ el(["update-filter"], ["update:show"]),
  setup(e, { emit: t }) {
    var C;
    const l = e, a = t, i = f(!1), o = Mn({
      tags: l.data.tags,
      time: ((C = l.data.time) == null ? void 0 : C.length) > 0 ? l.data.time : null
    }), r = Sn(e, "show");
    ce(() => l.data, (v) => {
      o.tags = v.tags ?? l.reviewerList.map((c) => c), o.time = v.time, v.tags !== null || v.time !== null ? i.value = !0 : i.value = !1;
    }, { immediate: !0 });
    function A(v) {
      r.value = v;
    }
    function s(v, c) {
      var m, g, b;
      o.tags || (o.tags = [...l.reviewerList]), c ? (((m = o.tags) == null ? void 0 : m.length) === l.reviewerList.length && (o.tags.length = 0), (g = o.tags) != null && g.includes(v) || o.tags.push(v)) : o.tags = ((b = o.tags) == null ? void 0 : b.filter((w) => w !== v)) || null;
    }
    function d(v) {
      v ? o.tags = l.reviewerList.map((c) => c) : o.tags = [];
    }
    function u() {
      o.tags = l.reviewerList.map((v) => v), o.time = null, a("update-filter", o.tags ? [...o.tags] : null, o.time ? [...o.time] : null, l.status), r.value = !1;
    }
    function p(v) {
      a("update-filter", v.tags ? [...v.tags] : null, v.time ? [...v.time] : null, l.status), r.value = !1;
    }
    return (v, c) => {
      const m = N("n-tag"), g = N("n-date-picker"), b = N("n-config-provider"), w = N("n-button"), x = N("n-space");
      return T(), W("div", null, [
        h(H(Cn), {
          show: r.value,
          trigger: "click",
          placement: "bottom-end",
          "onUpdate:show": A
        }, {
          trigger: y(() => [
            h(ft, {
              name: "filter_16",
              selected: i.value
            }, null, 8, ["selected"])
          ]),
          default: y(() => {
            var E;
            return [
              r.value ? (T(), W("div", td, [
                K("div", null, $(v.$t("panels.comment.filterTitle")), 1),
                K("div", ld, [
                  h(m, {
                    bordered: !1,
                    size: "small",
                    type: "info",
                    checkable: "",
                    round: "",
                    secondary: "",
                    strong: "",
                    class: "tag-theme",
                    checked: ((E = o.tags) == null ? void 0 : E.length) === e.reviewerList.length,
                    "on-update:checked": d
                  }, {
                    default: y(() => [
                      Me($(v.$t("panels.comment.filterAll")), 1)
                    ]),
                    _: 1
                  }, 8, ["checked"]),
                  (T(!0), W(it, null, ut(e.reviewerList, (D) => {
                    var q, J;
                    return T(), de(m, {
                      key: D,
                      bordered: !1,
                      size: "small",
                      secondary: "",
                      strong: "",
                      checked: ((q = o.tags) == null ? void 0 : q.includes(D)) && ((J = o.tags) == null ? void 0 : J.length) !== e.reviewerList.length,
                      type: "success",
                      class: "tag-theme",
                      "on-update:checked": (F) => s(D, F),
                      checkable: "",
                      round: ""
                    }, {
                      default: y(() => [
                        Me($(D), 1)
                      ]),
                      _: 2
                    }, 1032, ["checked", "on-update:checked"]);
                  }), 128))
                ]),
                K("div", null, $(v.$t("panels.comment.filterTime")), 1),
                K("div", nd, [
                  h(b, {
                    locale: H(Cl)(),
                    "date-locale": H(Cl)() === H(gl) ? H(Io) : H(zo)
                  }, {
                    default: y(() => [
                      h(g, {
                        value: o.time,
                        "onUpdate:value": c[0] || (c[0] = (D) => o.time = D),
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
                h(x, {
                  justify: "end",
                  style: { width: "95%", "margin-top": "10px" }
                }, {
                  default: y(() => [
                    h(w, {
                      size: "tiny",
                      onClick: u
                    }, {
                      default: y(() => [
                        Me($(v.$t("common.reset")), 1)
                      ]),
                      _: 1
                    }),
                    h(w, {
                      type: "info",
                      size: "tiny",
                      onClick: c[1] || (c[1] = (D) => p(o))
                    }, {
                      default: y(() => [
                        Me($(v.$t("common.confirm")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ])) : ke("", !0)
            ];
          }),
          _: 1
        }, 8, ["show"])
      ]);
    };
  }
}), od = /* @__PURE__ */ ye(ad, [["__scopeId", "data-v-a28b044b"]]), id = { class: "comment-panel" }, rd = { class: "comment-panel-header" }, Ad = { class: "comment-tab" }, sd = ["aria-label"], dd = { class: "comment-panel-body" }, cd = { class: "comment-toolbar" }, ud = { class: "comment-tabs" }, hd = ["onClick"], md = { class: "comment-toolbar-actions" }, pd = {
  key: 1,
  class: "panel-state comment-empty"
}, fd = ["src"], gd = { class: "comment-empty-title" }, vd = { class: "comment-empty-desc" }, bd = ["disabled"], wd = {
  key: 2,
  class: "panel-state comment-empty"
}, Cd = ["src"], yd = { class: "comment-empty-title" }, xd = { class: "comment-empty-desc" }, Sd = /* @__PURE__ */ ne({
  __name: "CommentPanel",
  setup(e) {
    const t = ue(Ut, null), l = [at.ALL, at.UNRESOLVED, at.RESOLVED], a = be(), i = ue(xe), o = f(at.ALL), r = B(() => a == null ? void 0 : a.getters["panel/userInfo"]), A = f(null), s = f(null), d = B(() => {
      var k;
      return !((k = a.getters) != null && k["command/can"](n.InsertComment));
    }), u = B(() => a == null ? void 0 : a.getters["command/getVal"](n.UpdateComment)), p = B(() => {
      var k;
      return ((k = u.value) == null ? void 0 : k.list) || [];
    }), C = B(() => {
      var k;
      return ((k = u.value) == null ? void 0 : k.users.map((Q) => Q.name)) || [];
    }), v = B(() => {
      var k;
      return ((k = u.value) == null ? void 0 : k.filterData) ?? { tags: void 0, time: void 0 };
    }), c = Mn({
      list: [],
      filterData: {
        tags: void 0,
        time: void 0
      }
    }), m = f(null);
    xl("editState", m);
    const g = B(() => a == null ? void 0 : a.getters["panel/addCommentComposing"]), b = f(""), w = B(() => a == null ? void 0 : a.getters["panel/selectedCommentId"]), { t: x } = Oe();
    Qe(() => {
      a.getters["panel/userInfo"].userId === "" && a.commit("panel/setUserInfo", i.api.getCurrentUser());
    }), ce(() => v.value, (k) => {
      c.filterData = k;
    }, { immediate: !0, deep: !0 }), ce(() => [p.value, o.value], (k) => {
      switch (o.value) {
        case at.ALL:
          c.list = p.value.map((Q) => Q);
          break;
        case at.RESOLVED:
          c.list = p.value.filter((Q) => Q.done);
          break;
        case at.UNRESOLVED:
          c.list = p.value.filter((Q) => !Q.done);
          break;
      }
    }, { immediate: !0 });
    function E(k, Q, se) {
      var G;
      c.filterData = { tags: k ? [...k] : void 0, time: Q ? [...Q] : void 0 };
      let we = {
        tags: c.filterData.tags,
        time: ((G = c.filterData.time) == null ? void 0 : G.map((he) => new Date(he).toLocaleDateString().split("/").map((j) => j.padStart(2, "0")).join("-"))) ?? []
      };
      i.run(n.UpdateComment, { value: { type: Ve.FILTER_COMMENT, filterData: we } });
    }
    function D() {
      if (m.value === null) {
        q();
        return;
      }
      const k = (t == null ? void 0 : t.eventTarget) ?? window;
      let Q = new Event("Warning");
      Q.title = x("panels.comment.dialogTitle"), Q.warningContent = x("panels.comment.dialogDesc"), Q.confirmName = x("panels.comment.dialogConfirm"), Q.cancelName = x("panels.comment.dialogCancel"), Q.cancelCallback = () => {
        q();
      }, k.dispatchEvent(Q);
    }
    function q() {
      a.commit("panel/closePanel"), a.commit("panel/setShowHideComment", !1), i.run(n.ShowHideComment, { value: "contextual" });
    }
    function J() {
      a.commit("panel/setAddCommentComposing", !1), m.value = null, b.value = "";
    }
    function F() {
      var k;
      m.value === 0 && ((k = s.value) == null || k.focus());
    }
    function L() {
      a.commit("panel/setAddCommentComposing", !0);
    }
    function Z() {
      b.value.trim() !== "" && (b.value.endsWith(`
`) && (b.value = b.value.substring(0, b.value.length - 1)), i.run(n.UpdateComment, { value: { type: Ve.ADD_COMMENT, text: b.value } }), b.value = "", a.commit("panel/setAddCommentComposing", !1));
    }
    return (k, Q) => (T(), W("section", id, [
      K("header", rd, [
        K("div", Ad, $(k.$t("panels.comment.title")), 1),
        K("button", {
          class: "close-button",
          type: "button",
          "aria-label": k.$t("common.closePage"),
          onClick: D
        }, [
          h(H(Ze), {
            name: "Dialog_close_16__clip_cell",
            size: 14
          })
        ], 8, sd)
      ]),
      K("div", dd, [
        K("div", cd, [
          K("div", ud, [
            (T(), W(it, null, ut(l, (se) => K("button", {
              key: se,
              type: "button",
              class: tt(["comment-tab-btn", { active: o.value === se }]),
              onClick: (we) => o.value = se
            }, $(k.$t(`panels.comment.${se}`)), 11, hd)), 64))
          ]),
          K("div", md, [
            h(od, {
              class: "filter-comment",
              data: c.filterData,
              status: String(o.value),
              reviewerList: C.value,
              onUpdateFilter: Q[0] || (Q[0] = (se, we, G) => E(se, we))
            }, null, 8, ["data", "status", "reviewerList"])
          ])
        ]),
        g.value ? (T(), de(ed, {
          key: 0,
          ref_key: "composerRef",
          ref: s,
          modelValue: b.value,
          "onUpdate:modelValue": Q[1] || (Q[1] = (se) => b.value = se),
          disabled: !1,
          blocked: m.value !== null && m.value !== 0,
          user: r.value,
          onSend: Z,
          onCancel: J,
          onContinue: F
        }, null, 8, ["modelValue", "blocked", "user"])) : ke("", !0),
        c.list.length === 0 && o.value === H(at).ALL && !g.value ? (T(), W("div", pd, [
          K("img", {
            class: "comment-empty-image",
            src: H(rn),
            alt: ""
          }, null, 8, fd),
          K("div", gd, $(k.$t("panels.comment.emptyTitle")), 1),
          K("div", vd, $(k.$t("panels.comment.emptyDesc")), 1),
          K("button", {
            type: "button",
            class: "comment-empty-insert",
            disabled: d.value,
            onClick: L
          }, [
            h(H(Ze), {
              name: "insertComment_24",
              size: 16
            }),
            K("span", null, $(k.$t("panels.comment.insert")), 1)
          ], 8, bd)
        ])) : c.list.length === 0 && o.value !== H(at).ALL ? (T(), W("div", wd, [
          K("img", {
            class: "comment-empty-image",
            src: H(rn),
            alt: ""
          }, null, 8, Cd),
          K("div", yd, $(k.$t("panels.comment.noMatch")), 1),
          K("div", xd, $(k.$t("panels.comment.noMatchDesc")), 1)
        ])) : ke("", !0),
        c.list.length > 0 ? (T(), de(Ln, {
          key: 3,
          ref_key: "commentListRef",
          ref: A,
          commentList: c.list,
          onContinue: F,
          maxHeight: 3e3,
          "selected-comment-id": w.value
        }, null, 8, ["commentList", "selected-comment-id"])) : ke("", !0)
      ])
    ]));
  }
}), Md = /* @__PURE__ */ ye(Sd, [["__scopeId", "data-v-76cb0606"]]), kd = /* @__PURE__ */ ne({
  __name: "RightPanelContent",
  setup(e) {
    const t = be(), l = B(() => t.getters["panel/activePanel"]);
    return (a, i) => l.value === H(Ne).FontSettings ? (T(), de(ws, { key: 0 })) : l.value === H(Ne).ParagraphSettings ? (T(), de(Rs, { key: 1 })) : l.value === H(Ne).CellMarginsSettings ? (T(), de(Zs, { key: 2 })) : l.value === H(Ne).CommentPanel ? (T(), de(Md, { key: 3 })) : ke("", !0);
  }
}), Pd = { class: "zoom-wrapper" }, Td = /* @__PURE__ */ ne({
  __name: "CommandZoom",
  props: {
    cmd: {},
    modelValue: {},
    min: { default: 10 },
    max: { default: 500 },
    step: {},
    disabled: { type: Boolean },
    width: { default: 200 }
  },
  setup(e) {
    const t = be(), l = e, a = B(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), i = B(() => t == null ? void 0 : t.getters["command/getVal"](l.cmd)), o = ue(xe);
    function r(A) {
      const s = { value: A };
      o.run(l.cmd, s), t.commit("command/setState", {
        cmd: n.Zoom,
        ui: {
          value: A
        }
      });
    }
    return (A, s) => (T(), W("div", Pd, [
      h(H(Vo), {
        modelValue: i.value,
        "onUpdate:modelValue": s[0] || (s[0] = (d) => i.value = d),
        onChange: r,
        min: e.min,
        max: e.max,
        width: e.width,
        disabled: !a.value
      }, null, 8, ["modelValue", "min", "max", "width", "disabled"]),
      h(H(Oo), {
        modelValue: i.value,
        "onUpdate:modelValue": [
          s[1] || (s[1] = (d) => i.value = d),
          r
        ],
        disabled: !a.value,
        min: e.min,
        max: e.max
      }, null, 8, ["modelValue", "disabled", "min", "max"])
    ]));
  }
}), Hd = /* @__PURE__ */ ye(Td, [["__scopeId", "data-v-59c756ed"]]), Rd = /* @__PURE__ */ ne({
  __name: "CommandPageSelectorButton",
  props: {
    disabled: { type: Boolean },
    cmd: {}
  },
  emits: ["open"],
  setup(e, { emit: t }) {
    const l = be(), a = e, i = B(() => l == null ? void 0 : l.getters["file/currentPageCnt"]), o = B(() => l == null ? void 0 : l.getters["file/pageCount"]), r = B(() => l == null ? void 0 : l.getters["command/can"](a.cmd)), A = ue(xe), s = t;
    function d(p) {
      const C = { value: p };
      A.run(a.cmd, C);
    }
    function u() {
      s("open", {
        callback: d,
        info: { currentPage: i.value, maxPage: o.value }
      });
    }
    return (p, C) => (T(), W("div", null, [
      h(H(Je), {
        type: "quaternary",
        disabled: !r.value,
        onClickButton: u,
        class: "page-info-label",
        label: p.$t("statusBar.pages") + " : " + i.value + "/" + o.value
      }, null, 8, ["disabled", "label"])
    ]));
  }
}), Ed = /* @__PURE__ */ ye(Rd, [["__scopeId", "data-v-0675a315"]]), Dd = { class: "switchGroup" }, Bd = /* @__PURE__ */ ne({
  __name: "CommandPageViewSwitchGroup",
  props: {
    cmd: {}
  },
  setup(e) {
    const t = be(), l = e, a = B(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), i = B(() => t == null ? void 0 : t.getters["command/getVal"](l.cmd)), o = ue(xe);
    function r(A) {
      const s = { value: A };
      o.run(l.cmd, s);
    }
    return (A, s) => (T(), W("div", Dd, [
      h(H(_t), {
        active: i.value === "single",
        disabled: !a.value,
        onClick: s[0] || (s[0] = (d) => r("single")),
        "icon-name": "statusbar_one_page_16__clip_cell",
        "button-size": 24,
        tooltip: A.$t("statusBar.pageViewSingle"),
        class: "global-medium-icon-button"
      }, null, 8, ["active", "disabled", "tooltip"]),
      h(H(_t), {
        active: i.value === "multi",
        disabled: !a.value,
        onClick: s[1] || (s[1] = (d) => r("multi")),
        "icon-name": "statusbar_continuous_side_by_side_16__clip_cell",
        "button-size": 24,
        tooltip: A.$t("statusBar.pageViewMulti"),
        class: "global-medium-icon-button"
      }, null, 8, ["active", "disabled", "tooltip"]),
      h(H(_t), {
        active: i.value === "wide",
        disabled: !a.value,
        onClick: s[2] || (s[2] = (d) => r("wide")),
        "icon-name": "statusbar_align_width_16__clip_cell",
        "button-size": 24,
        tooltip: A.$t("statusBar.pageViewWide"),
        class: "global-medium-icon-button"
      }, null, 8, ["active", "disabled", "tooltip"])
    ]));
  }
}), Id = /* @__PURE__ */ ye(Bd, [["__scopeId", "data-v-5f30234f"]]), zd = { class: "custom-panel" }, Vd = { class: "global-basic-display-text text" }, Od = /* @__PURE__ */ ne({
  __name: "PageSelectorDialog",
  setup(e, { expose: t }) {
    const l = f(!1), a = f(!1), i = f(""), o = f(0), r = f(0), A = f(0);
    let s = null;
    function d(v) {
      const c = Number(v);
      if (v === "") {
        a.value = !1, i.value = "";
        return;
      }
      !isNaN(c) && c > 0 && c <= r.value ? (a.value = !1, i.value = "") : (a.value = !0, i.value = "error");
    }
    function u(v, c) {
      v && (o.value = v.currentPage, r.value = v.maxPage, A.value = v.currentPage), a.value = !1, i.value = "", s = c, l.value = !0;
    }
    function p() {
      A.value && (s && s({
        jumpePage: A.value
      }), l.value = !1);
    }
    function C() {
      l.value = !1;
    }
    return t({
      openPopover: u
    }), (v, c) => (T(), W("div", null, [
      h(H(Dt), {
        show: l.value,
        "onUpdate:show": c[1] || (c[1] = (m) => l.value = m),
        title: v.$t("dialogs.pageSelector.title"),
        width: 240
      }, {
        action: y(() => [
          h(H(Je), {
            label: v.$t("common.cancel"),
            onClickButton: C,
            type: "standard"
          }, null, 8, ["label"]),
          h(H(Je), {
            label: v.$t("common.confirm"),
            onClickButton: p
          }, null, 8, ["label"])
        ]),
        default: y(() => [
          K("div", zd, [
            K("div", Vd, $(v.$t("dialogs.pageSelector.jumpTo")), 1),
            h(H(vl), {
              "validation-status": i.value,
              feedback: a.value ? v.$t("dialogs.pageSelector.pageCountError") : ""
            }, {
              default: y(() => [
                h(H(bl), {
                  value: A.value,
                  "onUpdate:value": c[0] || (c[0] = (m) => A.value = m),
                  class: "custom-input-num",
                  precision: 0,
                  max: r.value,
                  onInput: d,
                  onKeydown: Ue(We(p, ["prevent"]), ["enter"])
                }, null, 8, ["value", "max", "onKeydown"])
              ]),
              _: 1
            }, 8, ["validation-status", "feedback"])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), Fd = /* @__PURE__ */ ye(Od, [["__scopeId", "data-v-ed4a536e"]]), Zd = { class: "status-bar" }, Ld = { class: "left" }, Nd = { class: "global-basic-display-text page-info-label" }, jd = { class: "spacer" }, Ud = { class: "right" }, Xd = /* @__PURE__ */ ne({
  __name: "StatusBar",
  setup(e) {
    const t = be(), l = B(() => t == null ? void 0 : t.getters["file/currentPageNum"]), a = B(() => t == null ? void 0 : t.getters["file/loadingRatio"]), i = B(
      () => t == null ? void 0 : t.getters["file/showLoadingProgressBar"]
    ), o = f(null), r = B(() => t == null ? void 0 : t.getters["command/loadEnd"]);
    function A(d) {
      var u;
      (u = o == null ? void 0 : o.value) == null || u.openPopover(
        {
          currentPage: d.info.currentPage,
          maxPage: d.info.maxPage
        },
        (p) => {
          d.callback(p.jumpePage);
        }
      );
    }
    function s() {
      Lo(document.getElementById("main"), !0);
    }
    return (d, u) => (T(), W("div", Zd, [
      K("div", Ld, [
        K("div", Nd, $(d.$t("statusBar.pageNum")) + " : " + $(l.value), 1),
        h(H(Fo), {
          vertical: !0,
          height: 12,
          margin: "0px"
        }),
        h(Ed, {
          cmd: H(n).GoToPage,
          onOpen: A
        }, null, 8, ["cmd"])
      ]),
      K("div", jd, [
        i.value ? (T(), de(H(Zo), {
          key: 0,
          percentage: a.value,
          class: "progress-bar"
        }, null, 8, ["percentage"])) : ke("", !0)
      ]),
      K("div", Ud, [
        h(Id, {
          cmd: H(n).PageViewSwitch
        }, null, 8, ["cmd"]),
        h(Hd, {
          cmd: H(n).Zoom,
          step: 1
        }, null, 8, ["cmd"]),
        h(H(_t), {
          onClick: s,
          "icon-name": "statusbar_full_screen_16__clip_cell",
          "button-size": 24,
          tooltip: d.$t("statusBar.fullscreen"),
          class: "global-medium-icon-button",
          disabled: !r.value
        }, null, 8, ["tooltip", "disabled"])
      ]),
      h(Fd, {
        ref_key: "PageSelectorDialogRef",
        ref: o
      }, null, 512)
    ]));
  }
}), Wd = /* @__PURE__ */ ye(Xd, [["__scopeId", "data-v-bea3f618"]]);
function Kd(e) {
  e.registerHandler(n.Bold, {
    run: (t, l) => t.setBold(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function Gd(e) {
  e.registerHandler(n.Italic, {
    run: (t, l) => t.setItalic(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
const qd = "fontSettingsPanel";
function Qd(e) {
  e.registerHandler(n.Underline, {
    run: (t, l) => {
      const a = l == null ? void 0 : l.value;
      if (a === qd) {
        e.store.commit("panel/openPanel", Ne.FontSettings);
        return;
      }
      t.setUnderline(typeof a == "string" ? a : void 0);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function Yd(e) {
  e.registerHandler(n.UnderlineColor, {
    run: (t, l) => t.setUnderlineColor(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function Jd(e) {
  e.registerHandler(n.Undo, {
    // run: (api) => api.undo(),
    run: (t) => {
      t.undo();
      const l = e.store.getters["panel/inputingCommentId"], a = e.store.getters["panel/inputingReplyId"];
      let o = e.api.getAllComments().filter((A) => A.id === l), r = !1;
      o.length === 1 && a ? r = o.at(0).replies.filter((d) => d.id === a).length != 1 : r = !0, r && (e.store.commit("panel/setInputingReplyId", ""), e.store.commit("panel/setInputingText", ""), e.store.commit("panel/setShowInputErrMsg", !1));
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.UndoRedoChange])
  }), e.registerRefresher(n.Undo, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.Undo,
      enabled: t.api.canUndo()
    });
  });
}
function _d(e) {
  e.registerHandler(n.Redo, {
    run: (t) => t.redo(),
    refresh: /* @__PURE__ */ new Set([S.UndoRedoChange])
  }), e.registerRefresher(n.Redo, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.Redo,
      enabled: t.api.canRedo()
    });
  });
}
function $d(e) {
  e.registerHandler(n.PagePositionChange, {
    run: (t, l) => {
    },
    refresh: /* @__PURE__ */ new Set([S.LoadPageEnd, S.PagePositionChange])
  }), e.registerRefresher(n.PagePositionChange, (t) => {
    if (!t.canRefreshCommand(n.PagePositionChange)) return;
    t.store.commit("command/setEnabled", {
      cmd: n.PagePositionChange,
      enabled: !0
    });
    const { pageNum: l, pageCnt: a, total: i } = t.api.getCurrentPagePosition();
    t.store.commit("file/setCurrentPageNum", l || 0), t.store.commit("file/setCurrentPageCnt", a || 0), t.store.commit("file/setPageCount", i || 0);
  });
}
function e1(e) {
  e.registerHandler(n.GoToPage, {
    run: (t, l) => t.goToPage(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.GoToPage, (t) => {
    t.canRefreshCommand(n.GoToPage) && t.store.commit("command/setEnabled", {
      cmd: n.GoToPage,
      enabled: !0
    });
  });
}
function t1(e) {
  e.registerHandler(n.PageViewSwitch, {
    run: (t, l) => {
      t.switchPageView(l == null ? void 0 : l.value), e.store.commit("command/setState", {
        cmd: n.PageViewSwitch,
        ui: {
          value: l.value
        }
      });
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.PageViewSwitch, (t) => {
    t.canRefreshCommand(n.PageViewSwitch) && (t.store.commit("command/setState", {
      cmd: n.PageViewSwitch,
      ui: {
        value: "single"
      }
    }), t.store.commit("command/setEnabled", {
      cmd: n.PageViewSwitch,
      enabled: !0
    }));
  });
}
function l1(e) {
  e.registerHandler(n.Zoom, {
    run: (t, l) => t.setZoom(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.ZoomChange])
  }), e.registerRefresher(n.Zoom, (t) => {
    t.canRefreshCommand(n.Zoom) && (t.store.commit("command/setState", {
      cmd: n.Zoom,
      ui: {
        value: t.api.getZoom()
      }
    }), t.store.commit("command/setEnabled", {
      cmd: n.Zoom,
      enabled: !0
    }));
  });
}
function n1(e) {
  e.registerHandler(n.Export, {
    run: async (t, l) => {
      await t.doExport("exportDocument");
    },
    refresh: /* @__PURE__ */ new Set([S.ExportReady])
  }), e.registerHandler(n.ExportPDF, {
    run: async (t, l) => {
      await t.doExport("exportPDF");
    },
    refresh: /* @__PURE__ */ new Set([S.ExportReady])
  }), e.registerRefresher(n.Export, (t) => {
    t.canRefreshCommand(n.Export) && t.store.commit("command/setEnabled", {
      cmd: n.Export,
      enabled: !0
    });
  }), e.registerRefresher(n.ExportPDF, (t) => {
    t.canRefreshCommand(n.ExportPDF) && t.store.commit("command/setEnabled", {
      cmd: n.ExportPDF,
      enabled: !0
    });
  });
}
function a1(e) {
  e.registerHandler(n.Open, {
    run: (t, l) => t.openFile(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.Open, (t) => {
    t.canRefreshCommand(n.Open) && t.store.commit("command/setEnabled", {
      cmd: n.Open,
      enabled: !0
    });
  });
}
function o1(e) {
  e.registerHandler(n.Copy, {
    run: (t) => t.copy()
  });
}
function i1(e) {
  e.registerHandler(n.Paste, {
    run: (t) => t.paste(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.Paste, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.Paste,
      enabled: !0
    });
  });
}
function r1(e) {
  e.registerHandler(n.StrikeThrough, {
    run: (t, l) => t.setStrikeThrough(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function A1(e) {
  e.registerHandler(n.FontColor, {
    run: (t, l) => t.setFontColor(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function s1(e) {
  e.registerHandler(n.FontName, {
    run: (t, l) => t.setFontName(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.FontName, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.FontName,
      enabled: !0
    });
  });
}
function d1(e) {
  e.registerHandler(n.FontSize, {
    run: (t, l) => t.setFontSize(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.FontSize, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.FontSize,
      enabled: !0
    });
  });
}
function c1(e) {
  e.registerHandler(n.DecreaseIndent, {
    run: (t) => t.decreaseIndent(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  });
}
function u1(e) {
  e.registerHandler(n.IncreaseIndent, {
    run: (t) => t.increaseIndent(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  });
}
function h1(e) {
  e.registerHandler(n.DecreaseFontSize, {
    run: (t) => t.decreaseFontSize(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  });
}
function m1(e) {
  e.registerHandler(n.IncreaseFontSize, {
    run: (t) => t.increaseFontSize(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  });
}
function p1(e) {
  e.registerHandler(n.ChangeCase, {
    run: (t, l) => t.changeCase(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function f1(e) {
  e.registerHandler(n.Superscript, {
    run: (t, l) => t.setSuperscript(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function g1(e) {
  e.registerHandler(n.Subscript, {
    run: (t, l) => t.setSubscript(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function v1(e) {
  e.registerHandler(n.TextHighlight, {
    run: (t, l) => t.setTextHighlight(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function b1(e) {
  e.registerHandler(n.CharacterShading, {
    run: (t, l) => t.setCharacterShading(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function w1(e) {
  e.registerHandler(n.ParaAlignHorizontal, {
    run: (t, l) => t.setParaAlignHorizontal(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function C1(e) {
  e.registerHandler(n.Bullet, {
    run: (t, l) => t.setBullet(l.type, l.id),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function y1(e) {
  e.registerHandler(n.Numbering, {
    run: (t, l) => t.setNumbering(l.type, l.id),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function x1(e) {
  e.registerHandler(n.MultilevelList, {
    run: (t, l) => t.setMultilevelList(l.type, l.id),
    refresh: /* @__PURE__ */ new Set([])
  });
}
function S1(e) {
  e.registerHandler(n.ParagraphShading, {
    run: (t, l) => {
      if (l.value != null) {
        let a = e.store.getters["file/isInTable"];
        l.value === "noFill" ? t.setParagraphShading(null) : t.setParagraphShading({ color: l.value, isInTable: a });
      } else
        t.setParagraphShading(l.value);
    },
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  });
}
function M1(e) {
  e.registerHandler(n.ParagraphBorder, {
    run: (t, l) => {
      let a = e.store.getters["file/isInTable"];
      t.setParagraphBorder({ type: l.value, isInTable: a });
    },
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  });
}
function k1(e) {
  e.registerHandler(n.TableShading, {
    run: (t, l) => t.setTableShading(l.value),
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  }), e.registerRefresher(n.TableShading, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.TableShading,
      enabled: !0
    });
  });
}
function P1(e) {
  e.registerHandler(n.TableBorder, {
    run: (t, l) => t.setTableBorder(l.value),
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  }), e.registerRefresher(n.TableBorder, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.TableBorder,
      enabled: !0
    });
  });
}
function T1(e) {
  e.registerHandler(n.ApplyStyle, {
    run: (t, l) => t.applyStyle(l.value),
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  }), e.registerRefresher(n.ApplyStyle, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.ApplyStyle,
      enabled: !0
    });
  });
}
function H1(e) {
  e.registerHandler(n.ApplyTableStyle, {
    run: (t, l) => t.applyTableStyle(l.value),
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  }), e.registerRefresher(n.ApplyTableStyle, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.ApplyTableStyle,
      enabled: !0
    });
  }), e.registerHandler(n.ClearTableStyle, {
    run: (t) => {
      t.clearTableStyle(), Sl(e.store);
    },
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  }), e.registerRefresher(n.ClearTableStyle, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.ClearTableStyle,
      enabled: !0
    });
  });
}
function R1(e) {
  e.registerHandler(n.InsertPicture, {
    run: (t, l) => t.insertPicture(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.InsertPicture, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.InsertPicture,
      enabled: !0
    });
  });
}
function E1(e) {
  e.registerHandler(n.InsertShape, {
    run: (t, l) => t.insertShape(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.InsertShape, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.InsertShape,
      enabled: !0
    });
  }), e.registerHandler(n.GetShapeTypeList, {
    run: (t, l) => {
      const a = t.getShapeTypeList() ?? [];
      e.store.commit("command/setShapeTypeList", a);
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.GetShapeTypeList, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.GetShapeTypeList,
      enabled: !0
    });
  });
}
function D1(e) {
  e.registerHandler(n.InsertTextBox, {
    run: (t, l) => t.insertTextBox(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.InsertTextBox, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.InsertTextBox,
      enabled: !0
    });
  });
}
function B1(e) {
  e.registerHandler(n.InsertTable, {
    run: (t, l) => t.insertTable(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.InsertTable, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.InsertTable,
      enabled: !0
    });
  });
}
function I1(e) {
  e.registerHandler(n.InsertSeparator, {
    run: (t, l) => t.insertSeparator(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.InsertSeparator, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.InsertSeparator,
      enabled: !0
    });
  });
}
function z1(e) {
  e.registerHandler(n.SearchReplaceWord, {
    run: (t, l) => {
      if (!l) {
        e.store.commit("file/setShowFindDialog", !0);
        return;
      }
      const a = l.value;
      if (!a) return;
      switch (a.action) {
        case "search":
          t.searchWord(a.val), t.searchNext();
          break;
        case "next":
          t.searchNext();
          break;
        case "prev":
          t.searchPrevious();
          break;
        case "focusEditor":
          t.focusEditor();
          break;
      }
      const i = t.searchStatusInfo();
      e.store.commit("command/setState", {
        cmd: n.SearchReplaceWord,
        ui: {
          value: {
            countNum: i.countNum,
            totalCount: i.totalCount
          }
        }
      });
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.SearchReplaceWord, (t) => {
    t.canRefreshCommand(n.SearchReplaceWord) && t.store.commit("command/setEnabled", {
      cmd: n.SearchReplaceWord,
      enabled: !0
    });
  });
}
function V1(e) {
  e.registerHandler(n.TableCellOperations, {
    run: (t, l) => t.doTableCellOperation(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.TableCellOperations, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.TableCellOperations,
      enabled: !0
    });
  });
}
function O1(e) {
  e.registerHandler(n.TableOperations, {
    run: (t, l) => t.doTableOperation(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.TableOperations, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.TableOperations,
      enabled: !0
    });
  });
}
function F1(e) {
  e.registerHandler(n.PaperOrientation, {
    run: (t, l) => t.doPaperOrientationAction(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.PaperOrientation, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.PaperOrientation,
      enabled: !0
    });
  });
}
function Z1(e) {
  e.registerHandler(n.PaperSize, {
    run: (t, l) => t.doPaperSizeAction(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.PaperSize, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.PaperSize,
      enabled: !0
    });
  });
}
const L1 = "paragraphSettingsPanel";
function N1(e) {
  e.registerHandler(n.LineSpace, {
    run: (t, l) => {
      if (l.value === L1) {
        e.store.commit("panel/openPanel", Ne.ParagraphSettings);
        return;
      }
      t.setLineSpace(l.value), e.store.commit("command/setState", {
        cmd: n.LineSpace,
        ui: { value: l.value }
      });
    },
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  });
}
function j1(e) {
  e.registerHandler(n.ParaSymbol, {
    run: (t, l) => {
      const a = e.store.getters["command/getVal"](n.ParaSymbol);
      switch (l.value) {
        case "ParagraphMarks":
          t.setParaSymbolParagraphMarks(!(a != null && a.ParagraphMarks)), a.ParagraphMarks = !(a != null && a.ParagraphMarks);
          break;
        case "PageBreak":
          t.setParaSymbolPageBreak(!(a != null && a.PageBreak)), a.PageBreak = !(a != null && a.PageBreak);
          break;
        case "SectionBreak":
          t.setParaSymbolSectionBreak(!(a != null && a.SectionBreak)), a.SectionBreak = !(a != null && a.SectionBreak);
          break;
      }
      e.store.commit("command/setState", {
        cmd: n.ParaSymbol,
        ui: {
          value: a
        }
      });
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.ParaSymbol, (t) => {
    t.canRefreshCommand(n.ParaSymbol) && (t.store.commit("command/setState", {
      cmd: n.ParaSymbol,
      ui: {
        value: {
          ParagraphMarks: t.api.getParaSymbolParagraphMarks(),
          PageBreak: t.api.getParaSymbolPageBreak(),
          SectionBreak: t.api.getParaSymbolSectionBreak()
        }
      }
    }), t.store.commit("command/setEnabled", {
      cmd: n.ParaSymbol,
      enabled: !0
    }));
  });
}
function U1(e) {
  e.registerHandler(n.TrackChange, {
    run: (t, l) => {
      "" + l.value, t.setTrackChange(l.value), e.store.commit("command/setState", {
        cmd: n.TrackChange,
        ui: {
          value: e.api.getTrackChange()
        }
      });
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.LoadPageEnd])
  }), e.registerRefresher(n.TrackChange, (t) => {
    t.docReady && (t.store.commit("command/setState", {
      cmd: n.TrackChange,
      ui: {
        value: t.api.getTrackChange()
      }
    }), t.store.commit("command/setEnabled", {
      cmd: n.TrackChange,
      enabled: !0
    }));
  });
}
function X1(e) {
  e.registerHandler(n.RevisionDisplayMode, {
    run: (t, l) => t.setRevisionDisplayMode(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.RevisionDisplayMode, (t) => {
    t.docReady && (t.store.commit("command/setState", {
      cmd: n.RevisionDisplayMode,
      ui: {
        value: t.api.getRevisionDisplayMode()
      }
    }), t.store.commit("command/setEnabled", {
      cmd: n.RevisionDisplayMode,
      enabled: !0
    }));
  });
}
function W1(e) {
  e.registerHandler(n.Cut, {
    run: (t) => t.cut(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.Cut, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.Cut,
      enabled: !0
    });
  });
}
function K1(e) {
  e.registerHandler(n.Delete, {
    run: (t) => t.delete(),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.Delete, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.Delete,
      enabled: !0
    });
  });
}
function G1(e) {
  e.registerHandler(n.EditHeader, {
    run: (t) => t.editHeader(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.EditHeader, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.EditHeader,
      enabled: !0
    });
  });
}
function q1(e) {
  e.registerHandler(n.EditFooter, {
    run: (t) => t.editFooter(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.EditFooter, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.EditFooter,
      enabled: !0
    });
  });
}
function Q1(e) {
  e.registerHandler(n.GotoFootnote, {
    run: (t, l) => t.gotoFootnote(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.GotoFootnote, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.GotoFootnote,
      enabled: !0
    });
  });
}
function Y1(e) {
  e.registerHandler(n.GotoEndnote, {
    run: (t, l) => t.gotoEndnote(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.GotoEndnote, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.GotoEndnote,
      enabled: !0
    });
  });
}
function J1(e) {
  e.registerHandler(n.OpenFontSettingsPanel, {
    run: () => {
      e.store.commit("panel/openPanel", Ne.FontSettings);
    },
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  });
}
function _1(e) {
  e.registerHandler(n.OpenParagraphSettingsPanel, {
    run: () => {
      e.store.commit("panel/openPanel", Ne.ParagraphSettings);
    },
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  });
}
function $1(e) {
  e.registerHandler(n.ApplyParagraphSettings, {
    run: (t, l) => t.applyParagraphSettings(l.value),
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  }), e.registerRefresher(n.ApplyParagraphSettings, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.ApplyParagraphSettings,
      enabled: !0
    });
  });
}
function e0(e) {
  e.registerHandler(n.CharacterBorder, {
    run: (t, l) => t.setCharacterBorder(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function t0(e) {
  e.registerHandler(n.ClearFormatting, {
    run: (t) => t.clearFormatting(),
    refresh: /* @__PURE__ */ new Set([S.Init])
  });
}
function l0(e) {
  e.registerHandler(n.MarkUpStatus, {
    run: (t, l) => {
      t.setMarkUpStatus(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.LoadPageEnd])
  }), e.registerRefresher(n.MarkUpStatus, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.MarkUpStatus,
      enabled: !0
    });
  });
}
function n0(e) {
  e.registerHandler(n.ShowMarkUpType, {
    run: (t, l) => {
      "" + l.value, t.setShowMarkUpType(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.LoadPageEnd])
  }), e.registerRefresher(n.ShowMarkUpType, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.ShowMarkUpType,
      enabled: !0
    });
  });
}
function a0(e) {
  e.registerHandler(n.AcceptChange, {
    run: (t, l) => {
      t.acceptChange(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.LoadPageEnd])
  }), e.registerRefresher(n.AcceptChange, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.AcceptChange,
      enabled: !0
    });
  });
}
function o0(e) {
  e.registerHandler(n.RejectChange, {
    run: (t, l) => {
      t.rejectChange(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.LoadPageEnd])
  }), e.registerRefresher(n.RejectChange, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.RejectChange,
      enabled: !0
    });
  });
}
function i0(e) {
  e.registerHandler(n.PreviousChange, {
    run: (t, l) => {
      t.previousChange(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.LoadPageEnd])
  }), e.registerRefresher(n.PreviousChange, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.PreviousChange,
      enabled: !0
    });
  });
}
function r0(e) {
  e.registerHandler(n.NextChange, {
    run: (t, l) => {
      t.nextChange(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.LoadPageEnd])
  }), e.registerRefresher(n.NextChange, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.NextChange,
      enabled: !0
    });
  });
}
function A0(e) {
  e.registerHandler(n.SimplifiedToTraditional, {
    run: (t, l) => t.simplifiedToTraditional(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.SimplifiedToTraditional, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.SimplifiedToTraditional,
      enabled: !0
    });
  });
}
function s0(e) {
  e.registerHandler(n.DocumentEncryption, {
    run: (t, l) => t.documentEncryption(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.DocumentEncryption, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.DocumentEncryption,
      enabled: !0
    });
  });
}
function d0(e) {
  e.registerHandler(n.NavigationPanel, {
    run: (t, l) => {
      "" + l.value, l.value === !0 ? e.store.commit("leftPanel/openPanel") : e.store.commit("leftPanel/closePanel"), e.store.commit("command/setState", {
        cmd: n.NavigationPanel,
        ui: { value: l.value }
      });
    },
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.NavigationPanel, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.NavigationPanel,
      enabled: !0
    });
  });
}
function c0(e) {
  e.registerHandler(n.Ruler, {
    run: (t, l) => {
      t.setRuler(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.Ruler, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.Ruler,
      enabled: !0
    });
  });
}
function u0(e) {
  e.registerHandler(n.ShowTableDashedGrid, {
    run: (t, l) => t.showTableDashedGrid(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.ShowTableDashedGrid, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.ShowTableDashedGrid,
      enabled: !0
    });
  });
}
function h0(e) {
  e.registerHandler(n.TableDeleteOperations, {
    run: (t, l) => {
      t.tableDeleteOperations(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.TableDeleteOperations, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.TableDeleteOperations,
      enabled: !0
    });
  });
}
function m0(e) {
  e.registerHandler(n.TableInsertOperations, {
    run: (t, l) => {
      t.tableInsertOperations(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.TableInsertOperations, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.TableInsertOperations,
      enabled: !0
    });
  });
}
function p0(e) {
  e.registerHandler(n.MergeCells, {
    run: (t) => t.mergeCells(),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  });
}
function f0(e) {
  e.registerHandler(n.SplitTable, {
    run: (t, l) => t.splitTable(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.SplitTable, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.SplitTable,
      enabled: !0
    });
  });
}
function g0(e) {
  e.registerHandler(n.SplitCells, {
    run: (t, l) => t.splitCells(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.SplitCells, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.SplitCells,
      enabled: !0
    });
  });
}
function v0(e) {
  e.registerHandler(n.AutoFit, {
    run: (t, l) => t.autoFit(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.AutoFit, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.AutoFit,
      enabled: !0
    });
  });
}
function b0(e) {
  e.registerHandler(n.CellWidth, {
    run: (t, l) => t.setCellWidth(l.value * 10),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellWidth, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellWidth,
      enabled: !0
    });
  });
}
function w0(e) {
  e.registerHandler(n.CellHeight, {
    run: (t, l) => t.setCellHeight(l.value * 10),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellHeight, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellHeight,
      enabled: !0
    });
  });
}
function C0(e) {
  e.registerHandler(n.CellAlignVertical, {
    run: (t, l) => t.setCellAlignVertical(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellAlignVertical, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellAlignVertical,
      enabled: !0
    });
  });
}
function y0(e) {
  e.registerHandler(n.OpenCellMarginsSettingsPanel, {
    run: () => {
      e.store.commit("panel/openPanel", Ne.CellMarginsSettings);
    },
    refresh: /* @__PURE__ */ new Set([
      S.Init,
      S.SelectionChange
    ])
  }), e.registerRefresher(n.OpenCellMarginsSettingsPanel, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.OpenCellMarginsSettingsPanel,
      enabled: !0,
      force: !0
    });
  });
}
function x0(e) {
  e.registerHandler(n.CellMarginTop, {
    run: (t, l) => t.setTableTcMar(void 0, void 0, l.value * 10, void 0),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellMarginTop, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellMarginTop,
      enabled: !0
    });
  });
}
function S0(e) {
  e.registerHandler(n.CellMarginBottom, {
    run: (t, l) => t.setTableTcMar(void 0, void 0, void 0, l.value * 10),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellMarginBottom, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellMarginBottom,
      enabled: !0
    });
  });
}
function M0(e) {
  e.registerHandler(n.CellMarginLeft, {
    run: (t, l) => t.setTableTcMar(l.value * 10, void 0, void 0, void 0),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellMarginLeft, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellMarginLeft,
      enabled: !0
    });
  });
}
function k0(e) {
  e.registerHandler(n.CellMarginRight, {
    run: (t, l) => t.setTableTcMar(void 0, l.value * 10, void 0, void 0),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellMarginRight, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellMarginRight,
      enabled: !0
    });
  });
}
function P0(e) {
  e.registerHandler(n.CellSpacing, {
    run: (t, l) => t.setTableCellSpacing(l.value * 10 / 2),
    refresh: /* @__PURE__ */ new Set([S.Init, S.SelectionChange])
  }), e.registerRefresher(n.CellSpacing, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.CellSpacing,
      enabled: !0
    });
  });
}
function T0(e) {
  e.registerHandler(n.TableSelect, {
    run: (t, l) => t.tableSelect(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.TableSelect, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.TableSelect,
      enabled: !0
    });
  });
}
function H0(e) {
  e.registerHandler(n.InsertComment, {
    run: (t) => {
      e.store.commit("panel/setAddCommentComposing", !0);
      const l = e.store.getters["panel/inputingCommentId"], a = e.store.getters["panel/inputingReplyId"];
      if (l || a)
        e.store.commit("panel/setShowInputErrMsg", !0);
      else {
        let i = e.store.getters["command/getVal"](n.ShowHideComment);
        if (i === "hide" && (t.showFloatComments(), t.setShowCommentsHighlight(!0), e.store.commit("command/setState", {
          cmd: n.ShowHideComment,
          ui: { value: "contextual" }
        }), e.store.commit("panel/setAddCommentComposing", !1), i = "contextual"), i === "contextual") {
          let o = t.insertComment("");
          e.store.commit("panel/setSelectedCommentId", o), t.addShowCurrentUser(), e.store.commit("panel/setNewCommentBool", !0);
        }
      }
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  });
}
function R0(e) {
  e.registerHandler(n.DeleteComment, {
    run: (t, l) => t.removeComment(l.value),
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.DeleteComment, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.DeleteComment,
      enabled: !0
    });
  });
}
function E0(e) {
  e.registerHandler(n.PreviousComment, {
    run: (t, l) => {
      e.store.getters["command/getVal"](n.ShowHideComment) === "hide" && (t.showFloatComments(), t.setShowCommentsHighlight(!0), e.store.commit("command/setState", {
        cmd: n.ShowHideComment,
        ui: { value: "contextual" }
      }), e.store.commit("panel/setAddCommentComposing", !1)), t.previousComment(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.PreviousComment, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.PreviousComment,
      enabled: !0
    });
  });
}
function D0(e) {
  e.registerHandler(n.NextComment, {
    run: (t, l) => {
      e.store.getters["command/getVal"](n.ShowHideComment) === "hide" && (t.showFloatComments(), t.setShowCommentsHighlight(!0), e.store.commit("command/setState", {
        cmd: n.ShowHideComment,
        ui: { value: "contextual" }
      }), e.store.commit("panel/setAddCommentComposing", !1)), t.nextComment(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.NextComment, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.NextComment,
      enabled: !0
    });
  });
}
function B0(e) {
  e.registerHandler(n.ShowHideComment, {
    run: (t, l) => {
      switch ("" + (l == null ? void 0 : l.value), l == null ? void 0 : l.value) {
        case "hide": {
          let a = e.store.getters["panel/inputingItemId"];
          a && a.length > 1 || (t.setShowCommentsHighlight(!1), t.hideFloatComments(), e.store.commit("panel/clearPages"), e.store.commit("panel/closePanel", Ne.CommentPanel));
          break;
        }
        case "contextual": {
          if (e.store.commit("panel/closePanel", Ne.CommentPanel), t.getAllComments().length > 0)
            t.setShowCommentsHighlight(!0), t.showFloatComments();
          else
            return;
          break;
        }
        case "list": {
          t.setShowCommentsHighlight(!0), t.hideFloatComments(), e.store.commit("panel/clearPages"), e.store.commit("panel/openPanel", Ne.CommentPanel);
          break;
        }
      }
      e.store.commit("command/setState", {
        cmd: n.ShowHideComment,
        ui: { value: l.value }
      }), e.store.commit("panel/setAddCommentComposing", !1), e.store.commit("command/setState", { cmd: n.UpdateComment, ui: { value: { list: [], users: [], filterData: {} } } }), t.setShowHideComments(l.value);
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.ShowHideComment, (t) => {
    t.docReady && (t.store.commit("command/setEnabled", {
      cmd: n.ShowHideComment,
      enabled: !0
    }), t.store.commit("command/setState", {
      cmd: n.ShowHideComment,
      ui: { value: "hide" }
    }), t.store.commit("panel/setAddCommentComposing", !1));
  });
}
function I0(e) {
  e.registerHandler(n.UpdateComment, {
    run: (t, l) => {
      var a, i, o;
      switch (l.value.type) {
        case Ve.ADD_COMMENT: {
          t.insertComment(l.value.text);
          break;
        }
        case Ve.ADD_REPLY_COMMENT: {
          l.value.commentId && l.value.text && t.replyComment(l.value.commentId, l.value.text);
          break;
        }
        case Ve.EDIT_COMMENT: {
          l.value.commentId && l.value.text && t.editComment(l.value.commentId, l.value.text);
          break;
        }
        case Ve.LIKE_COMMENT: {
          l.value.commentId && t.setCommentLike(l.value.commentId, l.value.liked);
          break;
        }
        case Ve.RESOLVE_COMMENT: {
          l.value.commentId && t.setCommentDone(l.value.commentId, l.value.done);
          break;
        }
        case Ve.REMOVE_COMMENT: {
          l.value.commentId && t.removeComment(l.value.commentId);
          break;
        }
        case Ve.FILTER_COMMENT: {
          if (l.value.filterData) {
            let r, A, s;
            l.value.filterData.tags && ((a = l.value.filterData.tags) == null ? void 0 : a.length) > 0 && (r = l.value.filterData.tags, t.setShowAuthors(r)), l.value.filterData.time && (A = ((i = l.value.filterData.time) == null ? void 0 : i[0]) || null, s = ((o = l.value.filterData.time) == null ? void 0 : o[1]) || null, t.setShowCommentsTimeRange(A, s)), r && A && s ? t.setShowRevisionAuthorsAndTime(r, A, s) : r ? t.setFilterRevisionAuthors(r) : A !== void 0 && s !== void 0 && t.setShowRevisionTime(A, s);
          }
          break;
        }
        case Ve.UPDATE_ACTIVE_COMMENT:
          t.selectComment(l.value.commentId);
          break;
      }
    },
    refresh: /* @__PURE__ */ new Set([S.Init])
  }), e.registerRefresher(n.UpdateComment, (t) => {
    t.docReady && t.store.commit("command/setEnabled", {
      cmd: n.UpdateComment,
      enabled: !0
    });
  });
}
function z0() {
  const e = ue(xe);
  Kd(e), Gd(e), Qd(e), Yd(e), Jd(e), _d(e), $d(e), e1(e), t1(e), l1(e), n1(e), a1(e), o1(e), i1(e), r1(e), A1(e), s1(e), d1(e), c1(e), u1(e), h1(e), m1(e), p1(e), f1(e), g1(e), v1(e), b1(e), w1(e), C1(e), y1(e), x1(e), S1(e), M1(e), k1(e), P1(e), T1(e), H1(e), E1(e), D1(e), R1(e), B1(e), I1(e), z1(e), O1(e), V1(e), F1(e), Z1(e), N1(e), j1(e), U1(e), X1(e), W1(e), K1(e), G1(e), q1(e), Q1(e), Y1(e), zA(e), J1(e), _1(e), $1(e), e0(e), t0(e), l0(e), n0(e), a0(e), o0(e), i0(e), r0(e), A0(e), s0(e), c0(e), d0(e), u0(e), h0(e), m0(e), p0(e), f0(e), g0(e), v0(e), b0(e), w0(e), C0(e), y0(e), x0(e), S0(e), M0(e), k0(e), P0(e), T0(e), H0(e), R0(e), D0(e), E0(e), B0(e), I0(e);
}
const V0 = /* @__PURE__ */ ne({
  __name: "InsertTableCellsDialog",
  setup(e, { expose: t }) {
    const l = ue(xe), { t: a } = Oe(), i = f(!1), o = f("shiftCellsDown");
    function r() {
      o.value = "shiftCellsDown", i.value = !0;
    }
    function A() {
      "" + o.value, i.value = !1, l.run(n.TableInsertOperations, { value: { cmd: "insertCells", insertType: o.value } });
    }
    function s() {
      i.value = !1;
    }
    t({
      openPopover: r
    });
    const d = {
      Radio: {
        dotColorActive: "var(--blue-60)",
        boxShadowActive: "inset 0 0 0 1px var(--blue-60)",
        boxShadowFocus: "inset 0 0 0 1px var(--blue-60), 0 0 0 2px rgba(0, 0, 0, 0.2)",
        boxShadowHover: "inset 0 0 0 1px var(--blue-60)",
        textColor: "var(--primary-text)"
      }
    };
    return (u, p) => {
      const C = N("n-radio"), v = N("n-space"), c = N("n-radio-group"), m = N("n-config-provider");
      return T(), W("div", null, [
        h(m, { "theme-overrides": d }, {
          default: y(() => [
            h(H(Dt), {
              show: i.value,
              "onUpdate:show": p[1] || (p[1] = (g) => i.value = g),
              title: u.$t("dialogs.insertTableCells.title"),
              width: 240
            }, {
              action: y(() => [
                h(H(Je), {
                  label: u.$t("common.cancel"),
                  onClickButton: s,
                  type: "standard"
                }, null, 8, ["label"]),
                h(H(Je), {
                  label: u.$t("common.confirm"),
                  onClickButton: A
                }, null, 8, ["label"])
              ]),
              default: y(() => [
                h(c, {
                  value: o.value,
                  "onUpdate:value": p[0] || (p[0] = (g) => o.value = g),
                  vertical: ""
                }, {
                  default: y(() => [
                    h(v, { vertical: "" }, {
                      default: y(() => [
                        h(C, {
                          value: "shiftCellsRight",
                          class: "global-basic-display-text label-text"
                        }, {
                          default: y(() => [
                            Me($(u.$t("dialogs.insertTableCells.shiftCellsRight")), 1)
                          ]),
                          _: 1
                        }),
                        h(C, {
                          value: "shiftCellsDown",
                          class: "global-basic-display-text label-text"
                        }, {
                          default: y(() => [
                            Me($(u.$t("dialogs.insertTableCells.shiftCellsDown")), 1)
                          ]),
                          _: 1
                        }),
                        h(C, {
                          value: "insertEntireRow",
                          class: "global-basic-display-text label-text"
                        }, {
                          default: y(() => [
                            Me($(u.$t("dialogs.insertTableCells.insertEntireRow")), 1)
                          ]),
                          _: 1
                        }),
                        h(C, {
                          value: "insertEntireColumn",
                          class: "global-basic-display-text label-text"
                        }, {
                          default: y(() => [
                            Me($(u.$t("dialogs.insertTableCells.insertEntireColumn")), 1)
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["value"])
              ]),
              _: 1
            }, 8, ["show", "title"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), O0 = /* @__PURE__ */ ye(V0, [["__scopeId", "data-v-cd9a66ad"]]), F0 = /* @__PURE__ */ ne({
  __name: "DeleteTableCellsDialog",
  setup(e, { expose: t }) {
    be();
    const l = ue(xe), { t: a } = Oe(), i = f(!1), o = f("shiftCellsLeft");
    f(Rn.ShiftCellsLeft);
    function r() {
      i.value = !0, o.value = "shiftCellsLeft";
    }
    function A() {
      "" + o.value, i.value = !1, l.run(n.TableDeleteOperations, { value: { cmd: "deleteCells", deleteType: o.value } });
    }
    function s() {
      i.value = !1;
    }
    return t({
      openPopover: r
    }), (d, u) => {
      const p = N("n-radio"), C = N("n-space"), v = N("n-radio-group");
      return T(), W("div", null, [
        h(H(Dt), {
          show: i.value,
          "onUpdate:show": u[1] || (u[1] = (c) => i.value = c),
          title: d.$t("dialogs.deleteTableCells.title"),
          width: 220
        }, {
          action: y(() => [
            h(H(Je), {
              label: d.$t("common.cancel"),
              onClickButton: s,
              type: "standard"
            }, null, 8, ["label"]),
            h(H(Je), {
              label: d.$t("common.confirm"),
              onClickButton: A
            }, null, 8, ["label"])
          ]),
          default: y(() => [
            h(v, {
              value: o.value,
              "onUpdate:value": u[0] || (u[0] = (c) => o.value = c)
            }, {
              default: y(() => [
                h(C, { vertical: "" }, {
                  default: y(() => [
                    h(p, { value: "shiftCellsLeft" }, {
                      default: y(() => [
                        Me($(d.$t("dialogs.deleteTableCells.shiftCellsLeft")), 1)
                      ]),
                      _: 1
                    }),
                    h(p, { value: "shiftCellsUp" }, {
                      default: y(() => [
                        Me($(d.$t("dialogs.deleteTableCells.shiftCellsUp")), 1)
                      ]),
                      _: 1
                    }),
                    h(p, { value: "deleteEntireRow" }, {
                      default: y(() => [
                        Me($(d.$t("dialogs.deleteTableCells.deleteEntireRow")), 1)
                      ]),
                      _: 1
                    }),
                    h(p, { value: "deleteEntireColumn" }, {
                      default: y(() => [
                        Me($(d.$t("dialogs.deleteTableCells.deleteEntireColumn")), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["value"])
          ]),
          _: 1
        }, 8, ["show", "title"])
      ]);
    };
  }
}), Z0 = /* @__PURE__ */ ye(F0, [["__scopeId", "data-v-37321d2c"]]), L0 = { class: "global-basic-display-text text" }, N0 = { class: "global-basic-display-text text" }, j0 = /* @__PURE__ */ ne({
  __name: "SplitCellsDialog",
  setup(e, { expose: t }) {
    const l = be(), a = ue(xe), { t: i } = Oe(), o = f(!1), r = f(!1), A = f(""), s = f(1), d = f(31), u = f(1), p = f(1), C = f(!1), v = f(!1), c = f(""), m = f(1), g = f(63), b = f(0), w = f(0), x = f(!1), E = f(!1);
    function D() {
      let G = l.getters["file/tableCanMergeCell"];
      u.value = l.getters["file/tableSplitCellNSelectRow"], p.value = l.getters["file/tableSplitCellNSelectCol"], b.value = u.value, G === !0 ? (w.value = p.value * 2, x.value = !0, E.value = !1) : (w.value = 2, x.value = !1, E.value = !0), u.value > 1 && (d.value = u.value), r.value = !1, A.value = "", v.value = !1, c.value = "", o.value = !0;
    }
    const q = {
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
      }
    };
    function J(G) {
      G === !1 ? (w.value = 2, u.value > 1 && (b.value = 1, C.value = !0)) : (w.value = p.value * 2, C.value = !1, u.value > 1 && (b.value = u.value));
    }
    function F(G) {
      return r.value === !1 ? "" : u.value > 1 && u.value % G != 0 ? i("dialogs.splitCells.rowErrorMessage_pre") + u.value + i("dialogs.splitCells.rowErrorMessage") : "";
    }
    const L = B(() => F(b.value));
    function Z(G) {
      G > d.value && (r.value = !0, A.value = "error");
    }
    function k(G) {
    }
    function Q() {
      if ("" + b.value, u.value > 1 && u.value % b.value != 0) {
        r.value = !0, A.value = "error";
        return;
      }
    }
    function se() {
      if ("" + b.value, u.value > 1 && u.value % b.value != 0) {
        r.value = !0, A.value = "error";
        return;
      }
      b.value < s.value || b.value > d.value || w.value < m.value || w.value > g.value || (o.value = !1, a.run(n.SplitCells, { value: { rows: b.value, cols: w.value, splitBeforeMerge: x.value } }));
    }
    function we() {
      o.value = !1;
    }
    return t({
      openPopover: D
    }), (G, he) => {
      const j = N("n-gi"), fe = N("n-grid"), Se = N("n-checkbox"), le = N("n-space"), Y = N("n-config-provider");
      return T(), de(Y, { "theme-overrides": q }, {
        default: y(() => [
          h(H(Dt), {
            show: o.value,
            "onUpdate:show": he[3] || (he[3] = (P) => o.value = P),
            title: G.$t("toolbar.table.splitCells"),
            width: 290
          }, {
            action: y(() => [
              h(H(Je), {
                label: G.$t("common.cancel"),
                onClickButton: we,
                type: "standard"
              }, null, 8, ["label"]),
              h(H(Je), {
                label: G.$t("common.confirm"),
                onClickButton: se
              }, null, 8, ["label"])
            ]),
            default: y(() => [
              h(le, { vertical: "" }, {
                default: y(() => [
                  h(fe, {
                    "y-gap": 8,
                    cols: 2,
                    class: "checkbox-grid"
                  }, {
                    default: y(() => [
                      h(j, null, {
                        default: y(() => [
                          K("span", L0, $(G.$t("dialogs.splitCells.colsCount")), 1)
                        ]),
                        _: 1
                      }),
                      h(j, null, {
                        default: y(() => [
                          h(H(vl), {
                            "validation-status": c.value,
                            feedback: v.value ? G.$t("dialogs.splitCells.columnErrorMessage") : ""
                          }, {
                            default: y(() => [
                              h(H(bl), {
                                value: w.value,
                                "onUpdate:value": he[0] || (he[0] = (P) => w.value = P),
                                class: "custom-input-num",
                                "show-step-button": !0,
                                precision: 0,
                                min: m.value,
                                max: g.value,
                                onKeydown: Ue(se, ["enter"]),
                                onInput: k
                              }, null, 8, ["value", "min", "max"])
                            ]),
                            _: 1
                          }, 8, ["validation-status", "feedback"])
                        ]),
                        _: 1
                      }),
                      h(j, null, {
                        default: y(() => [
                          K("span", N0, $(G.$t("dialogs.splitCells.rowsCount")), 1)
                        ]),
                        _: 1
                      }),
                      h(j, null, {
                        default: y(() => [
                          h(H(vl), {
                            "validation-status": A.value,
                            feedback: L.value
                          }, {
                            default: y(() => [
                              h(H(bl), {
                                value: b.value,
                                "onUpdate:value": he[1] || (he[1] = (P) => b.value = P),
                                class: "custom-input-num",
                                "show-step-button": !0,
                                precision: 0,
                                min: s.value,
                                max: d.value,
                                disabled: C.value,
                                onKeydown: Ue(Q, ["enter"]),
                                onInput: Z
                              }, null, 8, ["value", "min", "max", "disabled"])
                            ]),
                            _: 1
                          }, 8, ["validation-status", "feedback"])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }),
                  h(le, null, {
                    default: y(() => [
                      h(Se, {
                        size: "small",
                        label: G.$t("dialogs.splitCells.mergeCellsBeforeSplit"),
                        checked: x.value,
                        "onUpdate:checked": [
                          he[2] || (he[2] = (P) => x.value = P),
                          J
                        ],
                        disabled: E.value,
                        class: "global-basic-display-text text"
                      }, null, 8, ["label", "checked", "disabled"])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["show", "title"])
        ]),
        _: 1
      });
    };
  }
}), U0 = /* @__PURE__ */ ye(j0, [["__scopeId", "data-v-38672493"]]), X0 = { class: "custom-panel" }, W0 = { class: "content" }, K0 = /* @__PURE__ */ ne({
  __name: "WarningDialog",
  setup(e, { expose: t }) {
    const l = be(), a = f(!1), i = f(""), o = f(""), r = f(""), A = f(void 0);
    let s, d;
    function u(v, c, { title: m, warningContent: g, confirmName: b, cancelName: w }) {
      s = v, d = c, i.value = m, o.value = g, r.value = b, A.value = w, a.value = !0;
    }
    function p() {
      s && s(), l.commit("command/setWarningDialogShow", !1), a.value = !1;
    }
    function C() {
      d && d(), l.commit("command/setWarningDialogShow", !1), a.value = !1;
    }
    return t({
      openPopover: u
    }), (v, c) => (T(), W("div", null, [
      h(H(Dt), {
        show: a.value,
        "onUpdate:show": c[0] || (c[0] = (m) => a.value = m),
        title: i.value,
        width: 350,
        draggable: !0
      }, {
        action: y(() => [
          h(H(Je), {
            label: r.value,
            onClickButton: p
          }, null, 8, ["label"]),
          A.value ? (T(), de(H(Je), {
            key: 0,
            type: "standard",
            label: A.value,
            onClickButton: C
          }, null, 8, ["label"])) : ke("", !0)
        ]),
        default: y(() => [
          K("div", X0, [
            K("div", W0, $(o.value), 1)
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), G0 = /* @__PURE__ */ ye(K0, [["__scopeId", "data-v-aa0536c2"]]), q0 = { class: "app-shell" }, Q0 = { class: "app-stage" }, Y0 = /* @__PURE__ */ ne({
  __name: "App",
  setup(e) {
    const t = be(), l = BA(), a = f(null), i = f(null), o = f(null), r = f(null), A = B(
      () => !t.state.file.isReady && !t.state.file.hasError
    ), s = f(null), d = f(null), u = f(null), p = f(null), C = f(null), v = f(null), c = f(!1), m = f(null), g = ue(Ut, null), b = ue(xe, null), w = B(() => {
      var P;
      return ((P = g == null ? void 0 : g.uiOptions) == null ? void 0 : P.showTopBar) !== !1;
    }), x = B(() => {
      var P;
      return ((P = g == null ? void 0 : g.uiOptions) == null ? void 0 : P.showBottomBar) !== !1;
    }), E = B(() => t.getters["leftPanel/isOpen"]), D = B(() => t.getters["panel/isOpen"]), q = B(() => t.getters["panel/width"]), J = f(320), F = B(() => t.state.file.isReady);
    ce(F, (P) => {
      P || (c.value = !1, m.value = null);
    }), ce(E, () => {
      Y();
    }, { flush: "post" }), ce(D, () => {
      Y();
    }, { flush: "post" });
    const L = B(() => t == null ? void 0 : t.state.file.hasError), Z = B(
      () => (t == null ? void 0 : t.getters["command/isRunning"](n.Export)) || (t == null ? void 0 : t.getters["command/isRunning"](n.ExportPDF))
    ), k = (P) => {
      var te, oe;
      let R = (te = P == null ? void 0 : P.detail) == null ? void 0 : te.resolve;
      R && ((oe = s == null ? void 0 : s.value) != null && oe.openPopover) && s.value.openPopover(R, !0);
    }, Q = (P) => {
      var R;
      (R = s == null ? void 0 : s.value) == null || R.closePopover();
    }, se = () => {
      var P;
      (P = d == null ? void 0 : d.value) == null || P.openPopover();
    }, we = (P) => {
      var R;
      m.value = ((R = P == null ? void 0 : P.detail) == null ? void 0 : R.error) ?? (P == null ? void 0 : P.detail) ?? P, c.value = !0;
    }, G = (P) => {
      var te, oe;
      let R = (te = P == null ? void 0 : P.detail) == null ? void 0 : te.resolve;
      R && ((oe = s == null ? void 0 : s.value) != null && oe.openPopover) && s.value.openPopover(R);
    }, he = (P) => {
      var R;
      (R = u.value) == null || R.openPopover(P.defaultValue);
    }, j = (P) => {
      var R;
      (R = p.value) == null || R.openPopover(P.defaultValue);
    }, fe = (P) => {
      var R;
      (R = C.value) == null || R.openPopover(P.defaultValue);
    }, Se = (P) => {
      var R;
      (R = v.value) == null || R.openPopover(P.callback, P.cancelCallback, { title: P.title, warningContent: P.warningContent, confirmName: P.confirmName, cancelName: P.cancelName });
    };
    No(() => {
      const P = (g == null ? void 0 : g.eventTarget) ?? window;
      z0(), P.addEventListener("FilePassWordError", k), P.addEventListener("FilePassWordOK", Q), P.addEventListener("OpenDocumentFailed", se), P.addEventListener("LicenseVerifyError", we), P.addEventListener("AskFilePassword", G), P.addEventListener("tableInsertOperations", he), P.addEventListener("tableDeleteOperations", j), P.addEventListener("splitCells", fe), P.addEventListener("Warning", Se);
    }), Ct(() => {
      const P = (g == null ? void 0 : g.eventTarget) ?? window;
      t.commit("file/clearError"), P.removeEventListener(
        "FilePassWordError",
        k
      ), P.removeEventListener("FilePassWordOK", Q), P.removeEventListener(
        "OpenDocumentFailed",
        se
      ), P.removeEventListener(
        "LicenseVerifyError",
        we
      ), P.removeEventListener(
        "AskFilePassword",
        G
      ), P.removeEventListener("tableInsertOperations", he), P.removeEventListener("tableDeleteOperations", j), P.removeEventListener("splitCells", fe), P.removeEventListener("Warning", Se);
    }), Qe(() => {
      l.toolBarElm.value = a.value, l.editorElm.value = i.value, l.leftPanelElm.value = o.value, l.rightPanelElm.value = r.value;
    });
    let le = new ResizeObserver(Y);
    ce(o, (P) => {
      l.leftPanelElm.value = P, Y(), le.disconnect(), P != null && le.observe(P);
    }), ce(r, (P) => {
      l.rightPanelElm.value = P, Y();
    });
    function Y() {
      ze(() => {
        typeof window > "u" || window.requestAnimationFrame(() => {
          var P, R;
          (R = (P = b == null ? void 0 : b.api) == null ? void 0 : P.updateVisibleArea) == null || R.call(P), window.dispatchEvent(new Event("resize"));
        });
      });
    }
    return (P, R) => {
      const te = N("n-spin"), oe = N("n-message-provider"), Ce = N("n-modal-provider"), Re = N("n-config-provider");
      return T(), W("div", q0, [
        h(Re, {
          class: "app-provider",
          locale: H(Cl)(),
          "theme-overrides": H(jA)()
        }, {
          default: y(() => [
            h(Ce, null, {
              default: y(() => [
                h(oe, null, {
                  default: y(() => [
                    h(H(jo), {
                      ref_key: "dialogOpenFailedRef",
                      ref: d
                    }, null, 512),
                    h(H(Uo), {
                      ref_key: "dialogCypherRef",
                      ref: s
                    }, null, 512),
                    h(O0, {
                      ref_key: "insertTableCellsDialogRef",
                      ref: u
                    }, null, 512),
                    h(Z0, {
                      ref_key: "deleteTableCellsDialogRef",
                      ref: p
                    }, null, 512),
                    h(U0, {
                      ref_key: "SplitCellsDialogRef",
                      ref: C
                    }, null, 512),
                    h(G0, {
                      ref_key: "warningDialogRef",
                      ref: v
                    }, null, 512),
                    K("div", Q0, [
                      h(H(Xo), { id: "appContainer" }, {
                        top: y(() => [
                          w.value ? (T(), de(WA, {
                            key: 0,
                            ref_key: "toolbarRef",
                            ref: a
                          }, null, 512)) : ke("", !0),
                          c.value ? (T(), de(H(Ko), {
                            key: 1,
                            error: m.value
                          }, null, 8, ["error"])) : ke("", !0)
                        ]),
                        leftPanel: y(() => [
                          E.value ? (T(), de(H(Mi), {
                            key: 0,
                            width: J.value,
                            "onUpdate:width": R[0] || (R[0] = (ge) => J.value = ge)
                          }, {
                            default: y(() => [
                              K("div", {
                                ref_key: "leftPanelRef",
                                ref: o,
                                class: "left-panel-content"
                              }, [
                                h(is)
                              ], 512)
                            ]),
                            _: 1
                          }, 8, ["width"])) : ke("", !0)
                        ]),
                        rightPanel: y(() => [
                          D.value ? (T(), de(H(Wo), {
                            key: 0,
                            width: q.value
                          }, {
                            default: y(() => [
                              K("div", {
                                ref_key: "rightPanelRef",
                                ref: r,
                                class: "right-panel-content"
                              }, [
                                h(kd)
                              ], 512)
                            ]),
                            _: 1
                          }, 8, ["width"])) : ke("", !0)
                        ]),
                        bottom: y(() => [
                          x.value ? (T(), de(H(Wd), {
                            key: 0,
                            class: "status-bar"
                          })) : ke("", !0)
                        ]),
                        default: y(() => [
                          L.value ? ke("", !0) : (T(), de(DA, {
                            key: 0,
                            ref_key: "editorRef",
                            ref: i,
                            class: "editor"
                          }, null, 512))
                        ]),
                        _: 1
                      }),
                      A.value || Z.value ? (T(), de(te, {
                        key: 0,
                        class: "docx-loading"
                      })) : ke("", !0)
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
}), J0 = '<svg style="position:absolute"><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Dialog_close_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-ava)"><path d="m4 4 8 8m0-8-8 8" stroke="#333" stroke-linecap="round"/></g><defs><clipPath id="docx-ava"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 32 32" id="docx-icon-Dialog_warning" xmlns="http://www.w3.org/2000/svg"><path d="M3.118 26.904 15.456 4.287a.665.665 0 0 1 .229-.211.602.602 0 0 1 .582 0c.09.05.169.122.229.21l12.387 22.618a.748.748 0 0 1 .046.722.672.672 0 0 1-.235.274c-.1.066-.215.1-.331.1H3.637a.593.593 0 0 1-.33-.1.672.672 0 0 1-.236-.274.749.749 0 0 1 .047-.722Z" fill="#F6B04A"/><path d="M17.5 24.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0ZM15.099 20.4c.038.225.15.428.313.574.164.146.371.226.585.226.213 0 .42-.08.584-.226a.992.992 0 0 0 .314-.574l.599-7.8c-.001-.424-.16-.83-.44-1.13-.28-.3-.66-.47-1.057-.47a1.458 1.458 0 0 0-.602.148 1.55 1.55 0 0 0-.499.39c-.14.164-.247.357-.315.567-.068.21-.096.433-.081.655l.599 7.64Z" fill="#fff"/></symbol><symbol fill="none" viewBox="0 0 3 3" id="docx-icon-Ellipse_3" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 224 16" id="docx-icon-Frame_1000007236" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bba)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M.5.5h14v14H.5z"/><path stroke="#333" d="M0 7.5h15M7.5 15V0"/></g><g clip-path="url(#docx-bbb)" stroke="#333"><rect x="16.5" y=".5" width="14" height="14" rx=".5"/><path d="M16 7.5h15M23.5 15V0"/></g><g clip-path="url(#docx-bbc)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M32 7.5h15M39.5 15V0"/><rect x="32.5" y=".5" width="14" height="14" rx=".5" stroke="#333"/></g><g clip-path="url(#docx-bbd)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M48.5.5h14v14h-14z"/><path stroke="#333" stroke-linecap="round" d="M48.697 14.096 62.132.661"/></g><g clip-path="url(#docx-bbe)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M64.5.5h14v14h-14z"/><path stroke="#333" stroke-linecap="round" d="m65.404.661 13.435 13.435"/></g><g clip-path="url(#docx-bbf)" stroke="#ACACAC" stroke-dasharray="1 1"><path d="M80.5.5h14v14h-14zM80 7.5h15M87.5 15V0"/></g><g clip-path="url(#docx-bbg)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M96.5.5h14v14h-14z"/><path stroke="#333" d="M96 7.5h15"/></g><g clip-path="url(#docx-bbh)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M112.5.5h14v14h-14zM112 7.5h15M119.5 15V0"/><path stroke="#333" d="M112 .5h15"/></g><g clip-path="url(#docx-bbi)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M128.5.5h14v14h-14zM128 7.5h15M135.5 15V0"/><path stroke="#333" d="M128 14.5h15"/></g><g clip-path="url(#docx-bbj)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M144.5.5h14v14h-14zM144 7.5h15M151.5 15V0"/><path stroke="#333" d="M158.5 15V0"/></g><g clip-path="url(#docx-bbk)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M160.5.5h14v14h-14zM160 7.5h15M167.5 15V0"/><path stroke="#333" d="M160.5 15V0"/></g><g clip-path="url(#docx-bbl)"><path stroke="#ACACAC" stroke-dasharray="1 1" d="M176.5.5h14v14h-14zM183.5 15V0"/><path stroke="#333" d="M183.5 15V0"/></g><g clip-path="url(#docx-bbm)"><g clip-path="url(#docx-bbn)" stroke="#333"><path d="M192 1.5h16M192 10.5h3M205 10.5h3M196 10.5h8M195 14.5h3M191 14.5h3M206 14.5h2M199 14.5h6"/><path stroke-dasharray="2 2" d="M192 5.5h16"/></g></g><g clip-path="url(#docx-bbo)" stroke-linecap="round"><path d="m209.5 5.5 2-4 2 4M210 4.5h3M209.5 14.5l2-4 2 4M210 13.5h3" stroke="#333" stroke-linejoin="round"/><path stroke="#0061CE" d="M209.5 8.5h13"/><path d="M215.5 3.5h6M215.5 12.5h6" stroke="#333"/></g><defs><clipPath id="docx-bba"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbb"><path fill="#fff" transform="translate(16)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbc"><path fill="#fff" transform="translate(32)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbd"><path fill="#fff" transform="translate(48)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbe"><path fill="#fff" transform="translate(64)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbf"><path fill="#fff" transform="translate(80)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbg"><path fill="#fff" transform="translate(96)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbh"><path fill="#fff" transform="translate(112)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbi"><path fill="#fff" transform="translate(128)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbj"><path fill="#fff" transform="translate(144)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbk"><path fill="#fff" transform="translate(160)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbl"><path fill="#fff" transform="translate(176)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbm"><path fill="#fff" transform="translate(192)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbn"><path fill="#fff" transform="translate(192)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bbo"><path fill="#fff" transform="translate(208)" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 240 16" id="docx-icon-Frame_1000007266" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bca)"><path d="M14 6.5a.5.5 0 0 0 1 0h-1Zm-13.5 7H0a.5.5 0 0 0 .854.354L.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm4 .5a.5.5 0 0 0 0-1v1ZM2.5.5V1h10V0h-10v.5Zm12 2H14v4h1v-4h-.5Zm-14 0H0v8h1v-8H.5Zm0 8H0v3h1v-3H.5Zm0 3 .354.354 3-3L3.5 10.5l-.354-.354-3 3L.5 13.5Zm3-3v.5h4v-1h-4v.5Zm9-10V1A1.5 1.5 0 0 1 14 2.5h1A2.5 2.5 0 0 0 12.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 0 2.5h1A1.5 1.5 0 0 1 2.5 1V.5Z" fill="#333"/><path d="M9.5 11.5h6M12.5 14.5v-6" stroke="#0061CE" stroke-linecap="round"/></g><g clip-path="url(#docx-bcb)"><g clip-path="url(#docx-bcc)"><path d="M30 7.5a.5.5 0 0 0 1 0h-1Zm-13.5 6H16a.5.5 0 0 0 .854.354L16.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm5 .5a.5.5 0 0 0 0-1v1ZM18.5.5V1h10V0h-10v.5Zm12 2H30v5h1v-5h-.5Zm-14 0H16v8h1v-8h-.5Zm0 8H16v3h1v-3h-.5Zm0 3 .354.354 3-3-.354-.354-.354-.354-3 3 .354.354Zm3-3v.5h5v-1h-5v.5Zm9-10V1A1.5 1.5 0 0 1 30 2.5h1A2.5 2.5 0 0 0 28.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 16 2.5h1A1.5 1.5 0 0 1 18.5 1V.5Z" fill="#333"/><path d="M26.379 13.621 30.62 9.38m0 4.242L26.38 9.38" stroke="#0061CE" stroke-linecap="round"/></g></g><g clip-path="url(#docx-bcd)"><g clip-path="url(#docx-bce)"><path d="M46 7.5a.5.5 0 0 0 1 0h-1Zm-11.5 7H34a.5.5 0 0 0 .854.354L34.5 14.5Zm3-3V11h-.207l-.147.146.354.354Zm3 .5a.5.5 0 0 0 0-1v1Zm-4-9.5V3h8V2h-8v.5Zm10 2H46v3h1v-3h-.5Zm-12 0H34v7h1v-7h-.5Zm0 7H34v3h1v-3h-.5Zm0 3 .354.354 3-3-.354-.354-.354-.354-3 3 .354.354Zm3-3v.5h3v-1h-3v.5Zm7-9V3A1.5 1.5 0 0 1 46 4.5h1A2.5 2.5 0 0 0 44.5 2v.5Zm-8 0V2A2.5 2.5 0 0 0 34 4.5h1A1.5 1.5 0 0 1 36.5 3v-.5Z" fill="#333"/><path d="M42.5.5h-8a2 2 0 0 0-2 2v7" stroke="#333" stroke-linecap="round"/><path d="M42.379 13.621 46.62 9.38m0 4.242L42.38 9.38" stroke="#0061CE" stroke-linecap="round"/></g></g><g clip-path="url(#docx-bcf)"><g clip-path="url(#docx-bcg)"><path d="M62 7.5a.5.5 0 0 0 1 0h-1Zm-13.5 6H48a.5.5 0 0 0 .854.354L48.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm3 .5a.5.5 0 0 0 0-1v1ZM50.5.5V1h10V0h-10v.5Zm12 2H62v5h1v-5h-.5Zm-14 0H48v8h1v-8h-.5Zm0 8H48v3h1v-3h-.5Zm0 3 .354.354 3-3-.354-.354-.354-.354-3 3 .354.354Zm3-3v.5h3v-1h-3v.5Zm9-10V1A1.5 1.5 0 0 1 62 2.5h1A2.5 2.5 0 0 0 60.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 48 2.5h1A1.5 1.5 0 0 1 50.5 1V.5Z" fill="#333"/><path d="M56.5 12.5h7m-4 3-3-3 3-3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bch)"><g clip-path="url(#docx-bci)"><path d="M78 7.5a.5.5 0 0 0 1 0h-1Zm-13.5 6H64a.5.5 0 0 0 .854.354L64.5 13.5Zm3-3V10h-.207l-.147.146.354.354Zm3 .5a.5.5 0 0 0 0-1v1ZM66.5.5V1h10V0h-10v.5Zm12 2H78v5h1v-5h-.5Zm-14 0H64v8h1v-8h-.5Zm0 8H64v3h1v-3h-.5Zm0 3 .354.354 3-3-.354-.354-.354-.354-3 3 .354.354Zm3-3v.5h3v-1h-3v.5Zm9-10V1A1.5 1.5 0 0 1 78 2.5h1A2.5 2.5 0 0 0 76.5 0v.5Zm-10 0V0A2.5 2.5 0 0 0 64 2.5h1A1.5 1.5 0 0 1 66.5 1V.5Z" fill="#333"/><path d="M79.5 12.5h-7m4 3 3-3-3-3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bcj)"><path d="M92.5 7.5v-3l-4-3.945h-6a2 2 0 0 0-2 2V12.5a2 2 0 0 0 2 2h5.338m4.662-10h-3a1 1 0 0 1-1-1V.555" stroke="#333" stroke-linecap="round"/><path d="M91.526 14.5V14h-.288l-.144.25.432.25ZM89.5 10.552H89V14.5h1v-3.948h-.5Zm1.754 4.419.432.25.273-.47-.433-.251-.432-.25-.273.47.433.251Zm.272-.471v.5H94.5v-1h-2.974v.5Zm3.974-1h.5v-3h-1v3h.5Zm-1-4V9h-4v1h4v-.5Zm-5 1H89v.052h1V10.5h-.5Zm1-1V9a1.5 1.5 0 0 0-1.5 1.5h1a.5.5 0 0 1 .5-.5v-.5Zm5 1h.5A1.5 1.5 0 0 0 94.5 9v1a.5.5 0 0 1 .5.5h.5Zm-1 4v.5a1.5 1.5 0 0 0 1.5-1.5h-1a.5.5 0 0 1-.5.5v.5Zm-5 0H89c0 1.472 1.949 1.996 2.686.722l-.432-.251-.433-.25c-.225.389-.821.229-.821-.221h-.5Z" fill="#333"/><path d="M82.5 5.5h4M82.5 8.5h2" stroke="#333" stroke-linecap="round"/></g><g clip-path="url(#docx-bck)" stroke-linecap="round"><path d="M108.5 9.5v-5l-4-3.945h-6a2 2 0 0 0-2 2V12.5a2 2 0 0 0 2 2h5.338m4.662-10h-3a1 1 0 0 1-1-1V.555" stroke="#333"/><path d="m105.5 13.5 2 2 4-5" stroke="#0061CE" stroke-linejoin="round"/><path d="M98.5 5.5h4M98.5 8.5h2" stroke="#333"/></g><g clip-path="url(#docx-bcl)"><path d="M124.5 7.5v-3l-4-3.945h-6a2 2 0 0 0-2 2V12.5a2 2 0 0 0 2 2h4m6-10h-3a1 1 0 0 1-1-1V.555M114.5 5.5h4M114.5 8.5h2" stroke="#333" stroke-linecap="round"/><circle cx="123.5" cy="12.5" r="3" stroke="#0061CE"/><path d="m125.5 11-3.797 3.078" stroke="#0061CE" stroke-linecap="round"/></g><g clip-path="url(#docx-bcm)" stroke-linecap="round"><path d="M140.5 7.5v-3l-4-3.945h-6a2 2 0 0 0-2 2V12.5a2 2 0 0 0 2.001 2h4.999m5-10h-3a1 1 0 0 1-1-1V.555" stroke="#333"/><path d="M136.5 12.5h7m-4 3-3-3 3-3" stroke="#0061CE" stroke-linejoin="round"/><path d="M130.5 5.5h4M130.5 8.5h2" stroke="#333"/></g><g clip-path="url(#docx-bcn)" stroke-linecap="round"><path d="M156.5 7.5v-3l-4-3.945h-6a2 2 0 0 0-2 2V12.5a2 2 0 0 0 2.001 2h4.999m5-10h-3a1 1 0 0 1-1-1V.555" stroke="#333"/><path d="M159.5 12.5h-7m4 3 3-3-3-3" stroke="#0061CE" stroke-linejoin="round"/><path d="M146.5 5.5h4M146.5 8.5h2" stroke="#333"/></g><g clip-path="url(#docx-bco)"><circle cx="162.5" cy="3.5" r=".5" fill="#333"/><circle cx="162.5" cy="7.5" r=".5" fill="#333"/><circle cx="162.5" cy="11.5" r=".5" fill="#333"/><path d="M164.5 3.5h9M164.5 7.5h9M164.5 11.5h3" stroke="#333" stroke-linecap="round"/><path d="M169.451 11.659c-.566-.647-.106-1.659.753-1.659h2.592c.859 0 1.319 1.012.753 1.659l-1.296 1.48a1.001 1.001 0 0 1-1.506 0l-1.296-1.48Z" fill="#333"/></g><g clip-path="url(#docx-bcp)"><circle cx="178.5" cy="3.5" r=".5" fill="#0061CE"/><circle cx="178.5" cy="7.5" r=".5" fill="#0061CE"/><circle cx="178.5" cy="11.5" r=".5" fill="#0061CE"/><path d="M180.5 3.5h9M180.5 7.5h9M180.5 11.5h3" stroke="#0061CE" stroke-linecap="round"/><path d="M185.451 11.659c-.566-.647-.106-1.659.753-1.659h2.592c.859 0 1.319 1.012.753 1.659l-1.296 1.48a1.001 1.001 0 0 1-1.506 0l-1.296-1.48Z" fill="#0061CE"/></g><g clip-path="url(#docx-bcq)"><path d="M206 7.5a.5.5 0 0 0 1 0h-1Zm-13.5 6h-.5a.5.5 0 0 0 .854.354l-.354-.354Zm3-3V10h-.207l-.147.146.354.354Zm4 .5a.5.5 0 0 0 0-1v1Zm-5-10.5V1h10V0h-10v.5Zm12 2h-.5v5h1v-5h-.5Zm-14 0h-.5v8h1v-8h-.5Zm0 8h-.5v3h1v-3h-.5Zm0 3 .354.354 3-3-.354-.354-.354-.354-3 3 .354.354Zm3-3v.5h4v-1h-4v.5Zm9-10V1a1.5 1.5 0 0 1 1.5 1.5h1a2.5 2.5 0 0 0-2.5-2.5v.5Zm-10 0V0a2.5 2.5 0 0 0-2.5 2.5h1a1.5 1.5 0 0 1 1.5-1.5V.5Z" fill="#333"/><path d="m200.5 12.5 2 2 4-5" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g><g clip-path="url(#docx-bcr)"><g clip-path="url(#docx-bcs)"><path d="M222 9.5a.5.5 0 0 0 1 0h-1Zm-13.5 4h-.5a.5.5 0 0 0 .854.354l-.354-.354Zm3-3V10h-.207l-.147.146.354.354Zm3 .5a.5.5 0 0 0 0-1v1Zm-4-10.5V1h10V0h-10v.5Zm12 2h-.5v7h1v-7h-.5Zm-14 0h-.5v8h1v-8h-.5Zm0 8h-.5v3h1v-3h-.5Zm0 3 .354.354 3-3-.354-.354-.354-.354-3 3 .354.354Zm3-3v.5h3v-1h-3v.5Zm9-10V1a1.5 1.5 0 0 1 1.5 1.5h1a2.5 2.5 0 0 0-2.5-2.5v.5Zm-10 0V0a2.5 2.5 0 0 0-2.5 2.5h1a1.5 1.5 0 0 1 1.5-1.5V.5Z" fill="#333"/><path d="m219.5 15-3-3M219.5 9l-3 3h5a2 2 0 0 1 2 2v2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bct)"><g clip-path="url(#docx-bcu)" stroke-linecap="round"><path d="m235.5 15.5 4-4m0 4-4-4" stroke="#0061CE"/><path d="M233.5 12.5h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v6" stroke="#333"/></g></g><defs><clipPath id="docx-bca"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcb"><path fill="#fff" transform="translate(16)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcc"><path fill="#fff" transform="translate(16)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcd"><path fill="#fff" transform="translate(32)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bce"><path fill="#fff" transform="translate(32)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcf"><path fill="#fff" transform="translate(48)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcg"><path fill="#fff" transform="translate(48)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bch"><path fill="#fff" transform="translate(64)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bci"><path fill="#fff" transform="translate(64)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcj"><path fill="#fff" transform="translate(80)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bck"><path fill="#fff" transform="translate(96)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcl"><path fill="#fff" transform="translate(112)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcm"><path fill="#fff" transform="translate(128)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcn"><path fill="#fff" transform="translate(144)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bco"><path fill="#fff" transform="translate(160)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcp"><path fill="#fff" transform="translate(176)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcq"><path fill="#fff" transform="translate(192)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcr"><path fill="#fff" transform="translate(208)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcs"><path fill="#fff" transform="translate(208)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bct"><path fill="#fff" transform="translate(224)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bcu"><path fill="#fff" transform="translate(224)" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 496 16" id="docx-icon-Frame_1000007275" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bda)"><g clip-path="url(#docx-bdb)"><path d="m11.257 15.438 4.243-4.243m0 4.242-4.243-4.242" stroke="#0061CE" stroke-linecap="round"/><path d="M9.5 14.5h-7a2 2 0 0 1-2-2v-11a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8" stroke="#333" stroke-linecap="round"/><path stroke="#333" d="M1 4.5h13M1 9.5h13.5"/><path stroke="#333" stroke-linecap="round" d="M4.5 14.5v-10M10.5 9.5v-5"/></g></g><g clip-path="url(#docx-bdc)"><g clip-path="url(#docx-bdd)"><path d="M24.5 12.5h7m-4 3-3-3 3-3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/><path d="M23.5 14.5h-5a2 2 0 0 1-2-2v-11a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8" stroke="#333" stroke-linecap="round"/><path stroke="#333" d="M17 4.5h13"/><path d="M24.5 10a.5.5 0 0 0 0-1v1ZM17 9.5v.5h7.5V9H17v.5Z" fill="#333"/><path stroke="#333" stroke-linecap="round" d="M20.5 14.5v-10M26.5 7.5v-3"/></g></g><g clip-path="url(#docx-bde)"><rect x="32.5" y=".5" width="14" height="5" rx=".5" stroke="#333"/><rect x="32.5" y="9.5" width="14" height="5" rx=".5" stroke="#333"/><path d="M33 7.5h14" stroke="#0061CE" stroke-linecap="round" stroke-dasharray="2 2"/><path d="M36.5 1v4M42.5 1v4M36.5 10v4M42.5 10v4" stroke="#333"/></g><g clip-path="url(#docx-bdf)"><rect x="48.5" y="15.5" width="14" height="5" rx=".5" transform="rotate(-90 48.5 15.5)" stroke="#333"/><rect x="57.5" y="15.5" width="14" height="5" rx=".5" transform="rotate(-90 57.5 15.5)" stroke="#333"/><path d="M55.5 15V1" stroke="#0061CE" stroke-linecap="round" stroke-dasharray="2 2"/><path d="M49 11.5h4M49 5.5h4M58 11.5h4M58 5.5h4" stroke="#333"/></g><g clip-path="url(#docx-bdg)" stroke-linecap="round"><path d="M64.5 8.5h4m-2 2-2-2 2-2M78.5 8.5h-4m2 2 2-2-2-2" stroke="#0061CE" stroke-linejoin="round"/><path d="M64.5 5.5v-4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-3M78.5 5.5v-4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1v-3" stroke="#333"/></g><g clip-path="url(#docx-bdh)" stroke="#333"><rect x="85.5" y=".5" width="10" height="15" rx=".5"/><path stroke-linecap="round" d="M81.5.5h2M81.5 15.5h2"/><path d="M82.5 1v14"/></g><g clip-path="url(#docx-bdi)" stroke="#333"><rect x="111.5" y="4.5" width="10" height="15" rx=".5" transform="rotate(90 111.5 4.5)"/><path stroke-linecap="round" d="M111.5.5v2M96.5.5v2"/><path d="M111 1.5H97"/></g><g clip-path="url(#docx-bdj)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M125.5 3.5h-11M123.5 6.5h-7"/></g><g clip-path="url(#docx-bdk)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M141.5 8.5h-11M139.5 11.5h-7M139.5 5.5h-7"/></g><g clip-path="url(#docx-bdl)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M157.5 12.5h-11M155.5 9.5h-7"/></g><g clip-path="url(#docx-bdm)"><g clip-path="url(#docx-bdn)"><path d="m171.5 15.5 4-4m0 4-4-4" stroke="#0061CE" stroke-linecap="round"/><path d="M169.5 14.5h-8a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v8" stroke="#333" stroke-linecap="round"/><path d="M160 4.5h15.5M164.5 14V1" stroke="#333"/><path d="M170 10.5a.5.5 0 0 0 1 0h-1Zm.5 0h.5V1h-1v9.5h.5Z" fill="#333"/><path d="M160 10.5h10.5" stroke="#333"/></g></g><g clip-path="url(#docx-bdo)"><g clip-path="url(#docx-bdp)"><path d="m181.5 15.5 5-4m0 4-5-4" stroke="#0061CE" stroke-linecap="round"/><path d="M176.5 14.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11M188.5 14.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11" stroke="#333" stroke-linecap="round"/><rect x="182.5" y=".5" width="3" height="9" rx=".5" stroke="#333"/></g></g><g clip-path="url(#docx-bdq)"><g clip-path="url(#docx-bdr)"><path d="m207.5 10.5-4-4m4 0-4 4" stroke="#0061CE" stroke-linecap="round"/><path d="M206.5 15.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11M206.5 3.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11" stroke="#333" stroke-linecap="round"/><rect x="192.5" y="9.5" width="3" height="9" rx=".5" transform="rotate(-90 192.5 9.5)" stroke="#333"/></g></g><g clip-path="url(#docx-bds)"><g clip-path="url(#docx-bdt)"><path d="M215.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11M220.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11" stroke="#333" stroke-linecap="round"/><rect x="208.5" y=".5" width="4" height="7" rx=".5" stroke="#333"/><path d="M210.5 15.5v-6m-2 4 2 2 2-2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bdu)"><g clip-path="url(#docx-bdv)"><path d="M224.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11M229.5 15.5v-11a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v11" stroke="#333" stroke-linecap="round"/><rect x="235.5" y=".5" width="4" height="7" rx=".5" stroke="#333"/><path d="M237.5 15.5v-6m-2 4 2 2 2-2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bdw)"><g clip-path="url(#docx-bdx)"><rect x="243.5" y=".5" width="10" height="3" rx=".5" stroke="#333"/><rect x="243.5" y="12.5" width="10" height="3" rx=".5" stroke="#333"/><rect x="240.5" y="6.5" width="7" height="3" rx=".5" stroke="#333"/><path stroke="#333" d="M248.5 0v4M248.5 12v4"/><path d="M255.5 8.5h-6m4 2 2-2-2-2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bdy)"><g clip-path="url(#docx-bdz)"><path d="M270.5 15.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11M270.5 10.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11" stroke="#333" stroke-linecap="round"/><rect x="256.5" y="4.5" width="4" height="7" rx=".5" transform="rotate(-90 256.5 4.5)" stroke="#333"/><path d="M271.5 2.5h-6m4 2 2-2-2-2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bdA)"><g clip-path="url(#docx-bdB)"><path d="M286.5 8.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11M286.5 3.5h-11a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h11" stroke="#333" stroke-linecap="round"/><rect x="272.5" y="15.5" width="4" height="7" rx=".5" transform="rotate(-90 272.5 15.5)" stroke="#333"/><path d="M287.5 13.5h-6m4 2 2-2-2-2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></g></g><g clip-path="url(#docx-bdC)"><g clip-path="url(#docx-bdD)" stroke="#333" stroke-linecap="round"><path d="M288.5 2.5h15M288.5 13.5h15M290.5 15.5V.5M301.5 15.5V.5"/></g></g><g clip-path="url(#docx-bdE)"><path d="M308 1.5h-2.5a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h2.5M316 1.5h2.5a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H316M305 6.5h3M305 10.5h3" stroke="#333"/><path stroke="#0061CE" d="M310 6.5h4M310 10.5h4"/><path stroke="#333" d="M316 6.5h3M316 10.5h3"/><rect x="309.5" y="1.5" width="5" height="14" rx=".5" stroke="#0061CE"/></g><g clip-path="url(#docx-bdF)"><g clip-path="url(#docx-bdG)"><path d="M320.5 12v2.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V12M320.5 4V1.5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1V4M325.5 15v-3M330.5 15v-3" stroke="#333"/><path stroke="#0061CE" d="M325.5 10V6M330.5 10V6"/><path stroke="#333" d="M325.5 4V1M330.5 4V1"/><path d="M320.5 10V6a.5.5 0 0 1 .5-.5h14a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-14a.5.5 0 0 1-.5-.5Z" stroke="#0061CE"/></g></g><g clip-path="url(#docx-bdH)"><g clip-path="url(#docx-bdI)"><path d="M344.5 14.5h-7a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v9" stroke="#333" stroke-linecap="round"/><path d="M336 4.5h15M340.5 14V1" stroke="#333"/><path d="M347 7.5a.5.5 0 0 0 1 0h-1Zm.5 0h.5V1h-1v6.5h.5Z" fill="#333"/><path d="M336 10.5h8.5" stroke="#333" stroke-linecap="round"/><path d="M350.696 13h-1.936l-.151.188-1.109 1.386v-4.451L350.696 13Z" stroke="#0061CE"/></g></g><g clip-path="url(#docx-bdJ)"><g clip-path="url(#docx-bdK)"><path d="M359.5 14.5h-6a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1v7" stroke="#333" stroke-linecap="round"/><path d="M352 4.5h15M356.5 14V1" stroke="#333"/><path d="M363 9a.5.5 0 0 0 1 0h-1Zm.5 0h.5V1h-1v8h.5Z" fill="#333"/><path d="M352 10.5h9.5" stroke="#333" stroke-linecap="round"/><path d="m364.714 14.346 2.786-3-1.714-1.846-2.786 3-1.5 1.615 1.286 1.385h.857l1.071-1.154ZM363 12.5l1.714 1.846" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/><path d="M361.5 15.5h6" stroke="#0061CE" stroke-linecap="round"/></g></g><g clip-path="url(#docx-bdL)"><g clip-path="url(#docx-bdM)"><rect x="368.5" y="3.5" width="15" height="9" rx=".5" stroke="#333"/><path stroke="#333" d="M368 6.5h15M368 9.5h15M373.5 3v9M378.5 7v6"/><path d="m375.5 1.5.858-.859a.2.2 0 0 1 .283 0l.859.86M375.5 14.5l.858.858a.2.2 0 0 0 .283 0l.859-.858" stroke="#0061CE" stroke-linecap="round"/></g></g><g clip-path="url(#docx-bdN)"><path d="M385 .5h9a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V1a.5.5 0 0 1 .5-.5ZM384 5.5h11M389.5 1v10" stroke="#333"/><path d="m398.5 3.5-1.859 1.859a.2.2 0 0 0 0 .282L398.5 7.5M387.5 14.5l1.858-1.859a.2.2 0 0 1 .283 0L391.5 14.5" stroke="#0061CE" stroke-linecap="round"/></g><g clip-path="url(#docx-bdO)"><g clip-path="url(#docx-bdP)"><path d="M401 .5h14a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-.5.5h-14a.5.5 0 0 1-.5-.5V1a.5.5 0 0 1 .5-.5Z" stroke="#333"/><path d="M405.5 1v14a.5.5 0 0 1-.5.5h-4a.5.5 0 0 1-.5-.5V1a.5.5 0 0 1 .5-.5h4a.5.5 0 0 1 .5.5ZM410.5 1v4M405 10.5h-4" stroke="#333"/><path d="m412.5 8.5.858-.859a.2.2 0 0 1 .283 0l.859.859M408.5 14.5l-.859-.858a.2.2 0 0 1 0-.283l.859-.859" stroke="#0061CE" stroke-linecap="round"/><path d="M413.5 8v4.5a1 1 0 0 1-1 1h-5" stroke="#0061CE"/></g></g><g clip-path="url(#docx-bdQ)"><g clip-path="url(#docx-bdR)" stroke="#333"><path d="M431.5 1v14a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5V1a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5Z"/><path d="M416.5.5h4M416.5 15.5h4M416.5 10.5h4M416.5 5.5h4M423 5.5h8M423 10.5h8" stroke-linecap="round"/><path d="M418.5.5V15"/></g></g><g clip-path="url(#docx-bdS)"><g clip-path="url(#docx-bdT)" stroke="#333"><path d="M447 15.5h-14a.5.5 0 0 1-.5-.5V7a.5.5 0 0 1 .5-.5h14a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-.5.5Z"/><path d="M447.5.5v4M432.5.5v4M437.5.5v4M442.5.5v4M442.5 7v8M437.5 7v8" stroke-linecap="round"/><path d="M447.5 2.5H433"/></g></g><g clip-path="url(#docx-bdU)" stroke-linecap="round"><path d="M454.5 8.5v5a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2Z" stroke="#333"/><path d="M457.5 4.5v-2a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2" stroke="#0061CE" stroke-linejoin="round"/></g><g clip-path="url(#docx-bdV)"><path d="m467.499 4.5-2-2 2-2m-2 2h5.5a6.5 6.5 0 1 1 0 13h-4.5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><g clip-path="url(#docx-bdW)"><path d="m491.499 4.5 2-2-2-2m2 2h-5.5a6.5 6.5 0 1 0 0 13h4.5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-bda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdb"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdc"><path fill="#fff" transform="translate(16)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdd"><path fill="#fff" transform="translate(16)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bde"><path fill="#fff" transform="translate(32)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdf"><path fill="#fff" transform="translate(48)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdg"><path fill="#fff" transform="translate(64)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdh"><path fill="#fff" transform="translate(80)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdi"><path fill="#fff" transform="translate(96)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdj"><path fill="#fff" transform="translate(112)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdk"><path fill="#fff" transform="translate(128)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdl"><path fill="#fff" transform="translate(144)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdm"><path fill="#fff" transform="translate(160)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdn"><path fill="#fff" transform="translate(160)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdo"><path fill="#fff" transform="translate(176)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdp"><path fill="#fff" transform="translate(176)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdq"><path fill="#fff" transform="translate(192)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdr"><path fill="#fff" transform="rotate(-90 104 -88)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bds"><path fill="#fff" transform="translate(208)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdt"><path fill="#fff" transform="translate(208)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdu"><path fill="#fff" transform="translate(224)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdv"><path fill="#fff" transform="translate(224)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdw"><path fill="#fff" transform="translate(240)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdx"><path fill="#fff" transform="translate(240)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdy"><path fill="#fff" transform="translate(256)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdz"><path fill="#fff" transform="rotate(-90 136 -120)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdA"><path fill="#fff" transform="translate(272)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdB"><path fill="#fff" transform="rotate(-90 144 -128)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdC"><path fill="#fff" transform="translate(288)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdD"><path fill="#fff" transform="translate(288)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdE"><path fill="#fff" transform="translate(304)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdF"><path fill="#fff" transform="translate(320)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdG"><path fill="#fff" transform="rotate(-90 168 -152)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdH"><path fill="#fff" transform="translate(336)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdI"><path fill="#fff" transform="translate(336)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdJ"><path fill="#fff" transform="translate(352)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdK"><path fill="#fff" transform="translate(352)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdL"><path fill="#fff" transform="translate(368)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdM"><path fill="#fff" transform="translate(368)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdN"><path fill="#fff" transform="translate(384)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdO"><path fill="#fff" transform="translate(400)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdP"><path fill="#fff" transform="translate(400)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdQ"><path fill="#fff" transform="translate(416)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdR"><path fill="#fff" transform="translate(416)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdS"><path fill="#fff" transform="translate(432)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdT"><path fill="#fff" transform="rotate(90 224 224)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdU"><path fill="#fff" transform="translate(448)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdV"><path fill="#fff" transform="translate(464)" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bdW"><path fill="#fff" transform="translate(480)" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-LeftFunction__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bma)"><g clip-path="url(#docx-bmb)"><path d="M14.399 0h-12.8a1.6 1.6 0 0 0-1.6 1.6v12.8a1.6 1.6 0 0 0 1.6 1.6h12.8a1.6 1.6 0 0 0 1.6-1.6V1.6a1.6 1.6 0 0 0-1.6-1.6Z" fill="#237FDB"/><path d="M7.62 11.658a62.4 62.4 0 0 0-.459.128l.85 1.506h4.125l-1.652-2.93c-.695.435-1.597.864-2.813 1.28l-.05.016ZM6.866 3.95l-.692-1.225H2.05l1.857 3.291c.791-.824 1.806-1.531 2.96-2.066ZM2.193 12.842s.15-2.72 1.331-4.685c.992-2.07 3.615-3.803 6.59-4.301 0 0 2.5-.58 3.274-1.03 0 0 .843-.547.462.723 0 0-.504 1.228-2.06 2.026-.367.184-.64.226-.582.576.104.357.7.086.78.045.142-.117 1.521-.495.602.823-.924 1.364-1.484 2.602-5.071 3.83-2.391.655-3.343 1.024-4.728 2.28-.693.492-.598-.287-.598-.287Z" fill="#fff"/></g></g><defs><clipPath id="docx-bma"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-bmb"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_Open_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-efa)"><path d="M19.5 9.5v-3a2 2 0 0 0-2-2H11a1 1 0 0 0-1-1H5.5a1 1 0 0 0-1 1 2 2 0 0 0-2 2v12a2 2 0 0 0 2 2H19" stroke="#333"/><path d="m5.799 10.237-2.455 9A1 1 0 0 0 4.31 20.5h14.893a1 1 0 0 0 .975-.778l2.045-9a1 1 0 0 0-.975-1.222H6.764a1 1 0 0 0-.965.737Z" fill="#E6F6FF" stroke="#0061CE" stroke-linecap="round"/></g><defs><clipPath id="docx-efa"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_export_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dma)" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.5v-6a2 2 0 0 0-2-2h-2m-4 17h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2h2m0 0v4a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-4m-9 0h9m-7 3h5" stroke="#333"/><path d="M13.502 16.5h7.999m-4.001 4 4-4-4-4" stroke="#0061CE"/></g><defs><clipPath id="docx-dma"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_export_pdf_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dla)"><path d="M7.5 11a.5.5 0 1 1 0 1h-5a.5.5 0 0 1 0-1h5Z" fill="#0061CE"/><path d="M5.146 9.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1-.708.707l-2-2a.5.5 0 0 1 0-.707Z" fill="#0061CE"/><path d="M7.146 11.146a.5.5 0 0 1 .708.707l-2 2a.5.5 0 0 1-.708-.707l2-2Z" fill="#0061CE"/><path d="M12.5 18.113a.613.613 0 0 0-.613-.613H10.5v1.227h1.387a.613.613 0 0 0 .613-.614Zm1 0c0 .891-.722 1.614-1.613 1.614H10.5V21a.5.5 0 0 1-1 0v-4a.5.5 0 0 1 .5-.5h1.887c.89 0 1.613.722 1.613 1.613ZM17.5 19a1.5 1.5 0 0 0-1.5-1.5h-.5v3h.5a1.5 1.5 0 0 0 1.5-1.5Zm1 0a2.5 2.5 0 0 1-2.5 2.5h-1a.5.5 0 0 1-.5-.5v-4a.5.5 0 0 1 .5-.5h1a2.5 2.5 0 0 1 2.5 2.5ZM19.5 21v-4a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-1.5v1H22a.5.5 0 0 1 0 1h-1.5V21a.5.5 0 0 1-1 0ZM3 8.5v-4A2.5 2.5 0 0 1 5.5 2H15a.5.5 0 0 1 .354.146l4.5 4.5A.5.5 0 0 1 20 7v7.5a.5.5 0 0 1-1 0V7.207L14.793 3H5.5A1.5 1.5 0 0 0 4 4.5v4a.5.5 0 0 1-1 0Z" fill="#333"/><path d="M14 5.5v-3a.5.5 0 0 1 1 0v3A1.5 1.5 0 0 0 16.5 7h3a.5.5 0 0 1 0 1h-3A2.5 2.5 0 0 1 14 5.5ZM3 18.5v-4a.5.5 0 0 1 1 0v4A1.5 1.5 0 0 0 5.5 20h2a.5.5 0 0 1 0 1h-2A2.5 2.5 0 0 1 3 18.5Z" fill="#333"/></g><defs><clipPath id="docx-dla"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_form_Cell_Margins_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dqa)"><rect x="2.5" y="2.5" width="19" height="19" rx="1.5" stroke="#333"/><path d="M3 17.5h18M3 6.5h18M7.5 21V3M16.5 21V3" stroke="#0061CE"/></g><defs><clipPath id="docx-dqa"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_form_Merge_Cells_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dsa)" stroke-linecap="round"><path d="M10.5 2.5h-6a2 2 0 0 0-2 2v5m11-7h6a2 2 0 0 1 2 2v5m-11 12h-6a2 2 0 0 1-2-2v-6m11 8h6a2 2 0 0 0 2-2v-6" stroke="#333"/><path d="M14.5 11.5h7m-4 3-3-3 3-3M9.5 11.5h-7m4 3 3-3-3-3" stroke="#0061CE" stroke-linejoin="round"/></g><defs><clipPath id="docx-dsa"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_form_Show_Grid_Guides_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dua)"><path d="M4 2.5h17A1.5 1.5 0 0 1 22.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5ZM3 16.5h19" stroke="#333"/><path stroke="#333" stroke-linecap="round" d="M8.5 21.5v-10M16.5 21.5v-10"/><path d="M4.5 8.5h3M10.5 8.5h4M17.5 8.5h3" stroke="#0061CE" stroke-linecap="round"/></g><defs><clipPath id="docx-dua"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_form_autofit_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dpa)"><path d="M4 5.5h16A1.5 1.5 0 0 1 21.5 7v10a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 17V7A1.5 1.5 0 0 1 4 5.5ZM3 9.5h19M3 14.5h19" stroke="#333"/><path d="M8.5 18.5v-13M15.5 18.5v-9" stroke="#333" stroke-linecap="round"/><path d="m9.5 3.5 2.5-1 2.5 1M9.5 20.5l2.5 1 2.5-1" stroke="#0061CE" stroke-linecap="round"/></g><defs><clipPath id="docx-dpa"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_form_clear_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dra)"><rect x="2.5" y="2.5" width="19" height="5" rx=".5" stroke="#333"/><path d="M2.5 21V3a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 .5.5v18a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5Z" stroke="#333"/><path d="m16.643 19.192 4.94-5.32a1 1 0 0 0 0-1.36l-2.064-2.223a1 1 0 0 0-1.466 0L13.214 15.5l-2.368 2.55a1 1 0 0 0 0 1.361l1.94 2.089H14.5l2.143-2.308ZM13.214 15.5l3.429 3.692M10.5 21.5h11" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 14.5h6.5" stroke="#333"/><path stroke="#0061CE" stroke-linecap="round" d="M4.5 11.5h2M4.5 17.5h2"/></g><defs><clipPath id="docx-dra"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_form_selected_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dta)"><path d="M5.5 17.854V4.17a1 1 0 0 1 1.581-.813l11.09 7.922a1 1 0 0 1-.12 1.7l-3.801 1.976 2.204 4.58a1 1 0 0 1-.44 1.321l-1.724.896a1 1 0 0 1-1.362-.454l-2.178-4.525-3.789 1.968a1 1 0 0 1-1.461-.887Z" stroke="#333" stroke-linejoin="round"/></g><defs><clipPath id="docx-dta"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_insert_form_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dxa)"><path d="M4 2.5h17A1.5 1.5 0 0 1 22.5 4v16a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 20V4A1.5 1.5 0 0 1 4 2.5ZM3 7.5h19" stroke="#333"/><path d="M5.5 14.5h14M8.5 11.5v6M16.5 11.5v6" stroke="#0061CE" stroke-linecap="round"/></g><defs><clipPath id="docx-dxa"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_insert_page_break_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dya)" stroke-linecap="round"><path d="M20.5 21.5v-4a2 2 0 0 0-2-2h-13a2 2 0 0 0-2 2v4M3.5 2.5v5a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-5" stroke="#333"/><path d="M2.5 12.5h19" stroke="#0061CE"/></g><defs><clipPath id="docx-dya"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_paper_orientation_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-ega)"><path d="M11.5 9.5V6.224a2 2 0 0 0-.464-1.28L9.6 3.22a2 2 0 0 0-1.537-.72H4.5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h1" stroke="#333" stroke-linecap="round"/><path d="M21.5 20v-4.47a1.5 1.5 0 0 0-.628-1.221l-2.142-1.53a1.5 1.5 0 0 0-.87-.279H10A1.5 1.5 0 0 0 8.5 14v6a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5Z" stroke="#333"/><path d="m15.5 2.5-2 2 2 2M17.5 8.5l2 2 2-2" stroke="#0061CE" stroke-linecap="round"/><path d="M14.5 4.5h3a2 2 0 0 1 2 2v3" stroke="#0061CE" stroke-linecap="round"/></g><defs><clipPath id="docx-ega"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_paper_size_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eha)"><path d="M6 20V7a2 2 0 0 1 2-2h8.672l.197.01a2 2 0 0 1 1.217.576l2.328 2.328A2 2 0 0 1 21 9.328V20a2 2 0 0 1-1.796 1.99L19 22v-1a1 1 0 0 0 1-1V9.328a1 1 0 0 0-.293-.707l-2.328-2.328A1 1 0 0 0 16.672 6H8a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1v1l-.204-.01a2 2 0 0 1-1.785-1.786L6 20Zm13 1v1H8v-1h11Z" fill="#333"/><path d="M16 8.5v-3a.5.5 0 0 1 1 0v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 1 0 1h-3A1.5 1.5 0 0 1 16 8.5Z" fill="#333"/><path d="M4.5 21a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1h2ZM4.5 5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1h2Z" fill="#0061CE"/><path d="M3 21.5v-16a.5.5 0 0 1 1 0v16a.5.5 0 0 1-1 0ZM20 1.5a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0v-2ZM6 1.5a.5.5 0 0 1 1 0v2a.5.5 0 0 1-1 0v-2Z" fill="#0061CE"/><path d="M20.5 3h-14a.5.5 0 0 1 0-1h14a.5.5 0 0 1 0 1Z" fill="#0061CE"/></g><defs><clipPath id="docx-eha"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_redo_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-ela)"><path d="M16 7.5 18.5 5 16 2.5M18.5 5h-6.75a8.25 8.25 0 1 0 0 16.5h5.75" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-ela"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_Word_undo_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eua)"><path d="M8 7.5 5.5 5 8 2.5M5.5 5h6.75a8.25 8.25 0 0 1 0 16.5H6.5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-eua"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_excle_border_fill_color_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-coa)" stroke="#333"><path d="M14.5 12V3.5a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2V12"/><path d="M12.5 12V4.5a1 1 0 0 0-1-1h-7a1 1 0 0 0-1 1V12"/></g><defs><clipPath id="docx-coa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_excle_fill_color_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cpa)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6.186 7.807 2 3.3 6.5a1.046 1.046 0 0 0 0 1.465l2.725 2.721c.42.419 1.048.419 1.468 0L12 6.186ZM4.5 2.5l2 2M3.5 6.5h8M14 9.857c0 .303-.105.594-.293.808A.941.941 0 0 1 13 11a.941.941 0 0 1-.707-.335A1.231 1.231 0 0 1 12 9.857c0-.914.85-.943 1-1.857.15.914 1 .943 1 1.857Z"/></g><defs><clipPath id="docx-cpa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_excle_no_color_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cqa)" stroke-linecap="round"><path d="M10.5 2.5h-8v8m11-5v8h-8" stroke="#333"/><path d="m13.5 2.5-11 11" stroke="#E44137"/></g><defs><clipPath id="docx-cqa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_excle_no_fill_color_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cra)"><path d="m11 13.5-5.5 2" stroke="red" stroke-linecap="round"/><rect x="1.25" y="13.25" width="13.5" height="2.5" rx=".75" stroke="#C7CCD9" stroke-width=".5"/><path d="M12 6.186 7.807 2 3.3 6.5a1.046 1.046 0 0 0 0 1.465l2.725 2.721c.42.419 1.048.419 1.468 0L12 6.186ZM4.5 2.5l2 2M3.5 6.5h8M14 9.857c0 .303-.105.594-.293.808A.941.941 0 0 1 13 11a.941.941 0 0 1-.707-.335A1.231 1.231 0 0 1 12 9.857c0-.914.85-.943 1-1.857.15.914 1 .943 1 1.857Z" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-cra"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_review_Simplified_Traditional_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cua)"><path d="M21.5 18.5h-7m4 3 3-3-3-3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.5 4.5h4M3.5 4.5l2-2M7 13.5h4M12.5 4.5h4M12.5 4.5l2-2M16.5 14.9V8.5a2 2 0 0 0-2-2h-8m-3 14v-11M4 7l1 1" stroke="#333" stroke-linecap="round"/><path d="M8 9h4a1.5 1.5 0 0 1 1.5 1.5V16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 16v-5.5A1.5 1.5 0 0 1 8 9Z" stroke="#333"/></g><defs><clipPath id="docx-cua"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_review_edit_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-csa)"><path d="M19.5 11.5v-4l-5-5h-9a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4m5-18v3a2 2 0 0 0 2 2h3" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="m15.41 20.773-.728.727H12.5v-2.182l.727-.727 4.384-4.384a1 1 0 0 1 1.414 0l.768.768a1 1 0 0 1 0 1.414l-4.384 4.384Zm-2.183-2.182 2.182 2.182" stroke="#0061CE" stroke-linejoin="round"/><path stroke="#0061CE" stroke-linecap="round" d="M14.5 21.5h7"/></g><defs><clipPath id="docx-csa"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_review_password_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cta)"><path d="M19.5 9.5v-2l-5-5h-9a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6m3-18v3a2 2 0 0 0 2 2h3" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.5 14.5h-6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1Z" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.563 16a1.563 1.563 0 1 1 0 3.125 1.563 1.563 0 0 1 0-3.125Zm0 1a.562.562 0 1 0 0 1.125.562.562 0 0 0 0-1.125Z" fill="#333"/><path d="M17.5 19v1" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M17.5 11c1.21 0 2.219.859 2.45 2h-1.037a1.5 1.5 0 0 0-2.826 0H15.05c.231-1.141 1.24-2 2.45-2Z" fill="#333"/></g><defs><clipPath id="docx-cta"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_three_arrow_left_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cva)"><path d="M5.2 4.9a.5.5 0 0 1 .6-.8l4 3a.5.5 0 1 1-.6.8l-4-3Z" fill="#666"/><path d="M5.2 4.9a.5.5 0 0 1 .6-.8l4 3a.5.5 0 1 1-.6.8l-4-3Z" fill="#000" fill-opacity=".2"/><path d="M5.2 4.9a.5.5 0 0 1 .6-.8l4 3a.5.5 0 1 1-.6.8l-4-3Z" fill="#000" fill-opacity=".2"/><path d="M5.2 4.9a.5.5 0 0 1 .6-.8l4 3a.5.5 0 1 1-.6.8l-4-3Z" fill="#000" fill-opacity=".2"/><path d="M5.2 4.9a.5.5 0 0 1 .6-.8l4 3a.5.5 0 1 1-.6.8l-4-3Z" fill="#000" fill-opacity=".2"/><path d="M5.2 10.1a.5.5 0 0 0 .6.8l4-3a.5.5 0 1 0-.6-.8l-4 3Z" fill="#666"/><path d="M5.2 10.1a.5.5 0 0 0 .6.8l4-3a.5.5 0 1 0-.6-.8l-4 3Z" fill="#000" fill-opacity=".2"/><path d="M5.2 10.1a.5.5 0 0 0 .6.8l4-3a.5.5 0 1 0-.6-.8l-4 3Z" fill="#000" fill-opacity=".2"/><path d="M5.2 10.1a.5.5 0 0 0 .6.8l4-3a.5.5 0 1 0-.6-.8l-4 3Z" fill="#000" fill-opacity=".2"/><path d="M5.2 10.1a.5.5 0 0 0 .6.8l4-3a.5.5 0 1 0-.6-.8l-4 3Z" fill="#000" fill-opacity=".2"/></g><defs><clipPath id="docx-cva"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_Character_Shading_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dba)"><rect width="16" height="16" rx="2" fill="#D9D9D9"/><path d="m3.5 13.5 5-11 4 11M6 8.5h4.5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-dba"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_Decrease_Indent_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dha)" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 1.5h-12" stroke="#333"/><path d="M8.5 7.5h-7M4.5 4.5l-3 3M4.5 10.5 1.499 7.502" stroke="#0061CE"/><path d="M13.5 7.5h-2M13.5 13.5h-12" stroke="#333"/></g><defs><clipPath id="docx-dha"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_Increase_Indent_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dwa)" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 1.5h-12M14.5 7.5h-2M14.5 13.5h-12" stroke="#333"/><path d="M2.147 7.5h7M6.5 4.5l2.647 3M6.5 10.5c.781-.781 1.866-2.219 2.647-3" stroke="#0061CE"/></g><defs><clipPath id="docx-dwa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_Italic_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dza)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M12.667 2.667h-6M9.333 13.333h-6M10 2.667 6 13.333"/></g><defs><clipPath id="docx-dza"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_align_left_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cwa)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 3.5h-12M8.5 8.5h-7M13.5 13.5h-12"/></g><defs><clipPath id="docx-cwa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_align_right_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cxa)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 3.5h-12M13.5 8.5h-7M13.5 13.5h-12"/></g><defs><clipPath id="docx-cxa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_bold_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cya)"><path d="M4 8h6a2.667 2.667 0 0 1 0 5.333H4.667A.667.667 0 0 1 4 12.667V3.333a.667.667 0 0 1 .667-.666h4.666a2.667 2.667 0 1 1 0 5.333" stroke="#333" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-cya"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_border_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cza)"><g clip-path="url(#docx-czb)" stroke="#333"><rect x=".5" y=".5" width="15" height="15" rx="1.5"/><path d="m3.5 12.5 5-9 4 9M6 8.5h4.5" stroke-linecap="round" stroke-linejoin="round"/></g></g><defs><clipPath id="docx-cza"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-czb"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_center_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-daa)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 3.5h-12M10.5 8.5h-6M13.5 13.5h-12"/></g><defs><clipPath id="docx-daa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_clear_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dda)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M4.999 7 2.206 9.793a1 1 0 0 0 0 1.414L4.5 13.5h2l2.5-2.5m-4-4 6.5-6.5 4 4-6.5 6.5m-4-4 4 4M.499 15.5h15"/></g><defs><clipPath id="docx-dda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_clear_16__clip_cell-1" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dca)" stroke-linecap="round"><path d="m.5 13.5 4-12 2.5 7M2.5 8.5H7" stroke="#333" stroke-linejoin="round"/><path d="m11 12 4.179-4-2.572-2.462-4.178 4-2.25 2.154 1.928 1.847h1.286L11 12ZM8.429 9.538 11 12" stroke="#0061CE" stroke-linejoin="round"/><path d="M6.5 14.5h9" stroke="#0754E6"/></g><defs><clipPath id="docx-dca"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_word_copy_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dfa)" stroke-linecap="round"><path d="M8.5 10.5v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2Z" fill="#E6F6FF" stroke="#0061CE"/><path d="M15.5 6.5v-2a2 2 0 0 0-2-2h-9a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2" stroke="#333"/></g><defs><clipPath id="docx-dfa"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_distributed_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dia)" stroke-linecap="round"><path d="M1.5 1.5v13M14.5 1.5v13M11.5 13.5h-7M11.5 9.5h-7" stroke="#333" stroke-linejoin="round"/><path d="m6.5 2.5-2 2 2 2M9.5 2.5l2 2-2 2" stroke="#0061CE"/></g><defs><clipPath id="docx-dia"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_down2_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dja)"><path d="m.5 2.5 10 11M10.5 2.5l-10 11" stroke="#000" stroke-linecap="round"/><path d="M13.676 14.977h2.375V16h-3.727v-.422c0-.286.048-.543.145-.77a2.51 2.51 0 0 1 .363-.613c.146-.182.305-.342.477-.48.174-.14.34-.267.496-.38.164-.116.307-.228.43-.335.124-.107.229-.212.312-.316.086-.107.15-.214.191-.32a.97.97 0 0 0 .063-.348c0-.24-.068-.42-.203-.543-.136-.123-.343-.184-.621-.184-.482 0-.943.191-1.383.574v-1.086a2.968 2.968 0 0 1 1.648-.472c.284 0 .538.037.762.113.226.073.418.178.574.316.156.138.275.306.356.504.083.196.125.414.125.657 0 .257-.04.487-.122.687a2.04 2.04 0 0 1-.316.547c-.13.164-.281.315-.453.453-.172.135-.35.267-.535.395-.125.088-.246.177-.363.265a3.16 3.16 0 0 0-.305.258 1.35 1.35 0 0 0-.211.246.428.428 0 0 0-.078.23Z" fill="#0061CE"/></g><defs><clipPath id="docx-dja"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_draw_table_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dka)"><g clip-path="url(#docx-dkb)"><path d="m8.5 5.5 4.293-4.293a1 1 0 0 1 1.414 0l.586.586a1 1 0 0 1 0 1.414L10.5 7.5m-2-2-1 1v2h2l1-1m-2-2 2 2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.75 3H5v4h1v1H5v3h5v-1l1-1v2h3V8h-1.875l1.125-1H14v-.667l1-.889V13.5c0 .65-.197 1.257-.54 1.714-.342.457-.853.786-1.46.786H2.5A2.5 2.5 0 0 1 0 13.5V5c0-1.547 1.02-3 2.5-3h7.35l-1.1 1ZM1 13.5A1.5 1.5 0 0 0 2.5 15H4v-3H1v1.5ZM5 15h5v-3H5v3Zm6 0h2c.222 0 .46-.118.661-.386.2-.267.339-.66.339-1.114V12h-3v3ZM1 11h3V8H1v3Zm1.5-8C1.77 3 1 3.786 1 5v2h3V3H2.5Z" fill="#333"/></g></g><defs><clipPath id="docx-dka"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath><clipPath id="docx-dkb"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_fill_color_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-doa)"><path d="m11 13.5-5.5 2" stroke="red" stroke-linecap="round"/><rect x="1.25" y="13.25" width="13.5" height="2.5" rx=".75" stroke="#C7CCD9" stroke-width=".5"/><path d="m7 7 3 1.5M7 7l-.665-.498a2 2 0 0 1-.589-2.495L7.5.5M7 7l-2.5 4.5h4l1.5-3m0 0 .498.15a2 2 0 0 0 2.317-.934L13.5 6.5" stroke="#333" stroke-linecap="round"/></g><defs><clipPath id="docx-doa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_fill_color_16__clip_cell-1" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dna)"><path d="m7 7 3 1.5M7 7l-.665-.498a2 2 0 0 1-.589-2.495L7.5.5M7 7l-2.5 4.5h4l1.5-3m0 0 .498.15a2 2 0 0 0 2.317-.934L13.5 6.5" stroke="#333" stroke-linecap="round"/></g><defs><clipPath id="docx-dna"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_word_geshishua_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dva)"><path d="M11.04 6.955c-.904-.349-1.54-1.175-1.54-2.14C9.5 3.538 10.62 2.5 12 2.5s2.5 1.037 2.5 2.316c0 1.008-.529 1.821-1.5 2.139M4.5 11.5s1 3 .04 5c-.474.988-1.466 2.22-2.349 3.215-.595.67-.128 1.785.769 1.785h13.257c.517 0 1.037-.095 1.446-.413.765-.595 1.964-1.929 2.305-4.587.513-4-.468-5-.468-5" stroke="#333"/><path d="M10.5 6.5a.5.5 0 0 1 .5.5v2H3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5H7v1H3.5A1.5 1.5 0 0 1 2 10.5v-1A1.5 1.5 0 0 1 3.5 8H10V7a.5.5 0 0 1 .5-.5Zm3 0a.5.5 0 0 1 .5.5v1h6.5A1.5 1.5 0 0 1 22 9.5v1a1.5 1.5 0 0 1-1.5 1.5H17v-1h3.5a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5H13V7a.5.5 0 0 1 .5-.5Z" fill="#333"/><path d="M15 16s.5 1.625-1 3.5-2.5 2-2.5 2" stroke="#666" stroke-linecap="round"/><path d="M15 16s.5 1.625-1 3.5-2.5 2-2.5 2" stroke="#000" stroke-opacity=".2" stroke-linecap="round"/><path d="M15 16s.5 1.625-1 3.5-2.5 2-2.5 2" stroke="#000" stroke-opacity=".2" stroke-linecap="round"/><path d="M15 16s.5 1.625-1 3.5-2.5 2-2.5 2" stroke="#000" stroke-opacity=".2" stroke-linecap="round"/><path d="M15 16s.5 1.625-1 3.5-2.5 2-2.5 2" stroke="#000" stroke-opacity=".2" stroke-linecap="round"/><path stroke="#0061CE" d="M8 11.5h8"/></g><defs><clipPath id="docx-dva"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_justify_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eaa)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M13.5 3.5h-12M13.5 8.5h-12M13.5 13.5h-12"/></g><defs><clipPath id="docx-eaa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_line_border_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eba)"><rect x=".5" y=".5" width="14" height="15" rx="1.5" stroke="#333"/><rect x="3.5" y="3.5" width="8" height="9" rx="1.5" stroke="#0061CE"/></g><defs><clipPath id="docx-eba"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_line_spacing_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eca)" stroke-linecap="round"><path d="M13.5 13.5h-6M13.5 8.5h-6M13.5 3.5h-6" stroke="#333" stroke-linejoin="round"/><path d="m5.5 3.5-2-2-2 2M5.5 12.5l-2 2-2-2M3.5 13.5v-11" stroke="#0061CE"/></g><defs><clipPath id="docx-eca"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_list_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eda)" stroke="#333"><path d="M5.5 7.5h8M5.5 12.5h8M5.5 2.5h8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="2.5" cy="2.5" r="1"/><circle cx="2.5" cy="7.5" r="1"/><circle cx="2.5" cy="12.5" r="1"/></g><defs><clipPath id="docx-eda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_number_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eea)"><path d="M6.5 7.5h8M6.5 12.5h8M6.5 2.5h8" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.143 11c.472 0 .857.308.857.688v1.718c0 .38-.385.688-.857.688H2.107c-.059 0-.107-.039-.107-.086v-.516c0-.047.048-.086.107-.086H3.93c.118 0 .214-.077.214-.172v-.171c0-.095-.096-.172-.214-.172H2.107c-.059 0-.107-.039-.107-.086v-.516c0-.047.048-.086.107-.086H3.93c.118 0 .214-.077.214-.172v-.172c0-.094-.096-.171-.214-.171H2.107c-.059 0-.107-.04-.107-.086v-.516c0-.047.048-.086.107-.086h2.036Zm0-5c.472 0 .857.308.857.688v.515c0 .38-.385.688-.857.688H3.07c-.118 0-.214.077-.214.171v.172c0 .095.096.172.214.172h1.822c.059 0 .107.039.107.086v.516c0 .047-.048.086-.107.086H2.857c-.472 0-.857-.309-.857-.688v-.515c0-.38.385-.688.857-.688H3.93c.118 0 .214-.077.214-.172V6.86c0-.094-.096-.171-.214-.171H2.107c-.059 0-.107-.04-.107-.086v-.516C2 6.039 2.048 6 2.107 6h2.036ZM3.07.906c.473 0 .858.309.858.688v2.32c0 .047-.049.086-.108.086H3.18c-.06 0-.108-.039-.108-.086V1.766c0-.095-.096-.172-.214-.172h-.536c-.059 0-.107-.039-.107-.086V.992c0-.047.048-.086.107-.086h.75Z" fill="#333"/><path d="M4.143 11c.472 0 .857.308.857.688v1.718c0 .38-.385.688-.857.688H2.107c-.059 0-.107-.039-.107-.086v-.516c0-.047.048-.086.107-.086H3.93c.118 0 .214-.077.214-.172v-.171c0-.095-.096-.172-.214-.172H2.107c-.059 0-.107-.039-.107-.086v-.516c0-.047.048-.086.107-.086H3.93c.118 0 .214-.077.214-.172v-.172c0-.094-.096-.171-.214-.171H2.107c-.059 0-.107-.04-.107-.086v-.516c0-.047.048-.086.107-.086h2.036Zm0-5c.472 0 .857.308.857.688v.515c0 .38-.385.688-.857.688H3.07c-.118 0-.214.077-.214.171v.172c0 .095.096.172.214.172h1.822c.059 0 .107.039.107.086v.516c0 .047-.048.086-.107.086H2.857c-.472 0-.857-.309-.857-.688v-.515c0-.38.385-.688.857-.688H3.93c.118 0 .214-.077.214-.172V6.86c0-.094-.096-.171-.214-.171H2.107c-.059 0-.107-.04-.107-.086v-.516C2 6.039 2.048 6 2.107 6h2.036ZM3.07.906c.473 0 .858.309.858.688v2.32c0 .047-.049.086-.108.086H3.18c-.06 0-.108-.039-.108-.086V1.766c0-.095-.096-.172-.214-.172h-.536c-.059 0-.107-.039-.107-.086V.992c0-.047.048-.086.107-.086h.75Z" stroke="#333"/></g><defs><clipPath id="docx-eea"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_paragraph_mark_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eja)" stroke="#333" stroke-linecap="round"><path d="m4.5 2.5-3 3 3 3M11.5 8.5l3 3-3 3"/><path d="M13.5 1.5v2a2 2 0 0 1-2 2H2M13.5 11.5h-11"/></g><defs><clipPath id="docx-eja"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_paragraph_mark_16__clip_cell-1" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eia)" stroke="#333" stroke-linecap="round"><path d="m4.5 2.5-3 3 3 3M11.5 8.5l3 3-3 3"/><path d="M13.5 1.5v2a2 2 0 0 1-2 2H2M13.5 11.5h-11"/></g><defs><clipPath id="docx-eia"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_word_past_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eka)"><path d="M5.5 4.5h.8a2 2 0 0 1 2-2h3.4a2 2 0 0 1 2 2h.8a2 2 0 0 1 2 2v3h-3a2 2 0 0 0-2 2v8h-6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z" fill="#E6F6FF"/><path d="M6.3 4.5h-.8a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h6v-8a2 2 0 0 1 2-2h3v-3a2 2 0 0 0-2-2h-.8m-7.4 0c0 .43.348.778.778.778h5.844c.43 0 .778-.348.778-.778m-7.4 0a2 2 0 0 1 2-2h3.4a2 2 0 0 1 2 2" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/><path d="m21.5 12.5-3-3h-5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-7Zm-3-3v3h3" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-eka"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_right_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-ema)"><path d="m4.5 9.5 3 2 6-7" stroke="#333" stroke-linecap="round"/></g><defs><clipPath id="docx-ema"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-Ribbon_word_search_24__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-ena)"><circle cx="11.5" cy="11.5" r="9" fill="#E6F6FF" stroke="#0061CE"/><path d="m18 18 3.5 3.5" stroke="#333" stroke-linecap="round"/></g><defs><clipPath id="docx-ena"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_strikethrough_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eoa)"><path d="M2.5 8.5h11" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2.96 14.694a.5.5 0 0 1-.921-.389L3.86 10h1.087l-1.986 4.694Zm11-.389a.5.5 0 0 1-.921.39L11.053 10h1.087l1.82 4.305ZM8 1c.2 0 .383.12.46.305L10.87 7H9.784L8 2.783 6.216 7H5.13l2.409-5.695A.502.502 0 0 1 7.999 1Z" fill="#333"/></g><defs><clipPath id="docx-eoa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_text_a_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-epa)"><path d="m.5 14.5 4-12 4 12M2.5 9.5h4" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5 6.5s1.625.5 2 2 0 3 0 4.5 1 1.5 1 1.5" stroke="#0061CE" stroke-linecap="round"/><path d="M12 9.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" stroke="#0061CE"/></g><defs><clipPath id="docx-epa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_text_add_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eqa)" stroke-linecap="round"><path d="M.5 15.5 6 2.5l5.5 13M3.5 9.5h5" stroke="#333" stroke-linejoin="round"/><path stroke="#0061CE" d="M9.5 3.5h6M12.5 6.5v-6"/></g><defs><clipPath id="docx-eqa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_text_color_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-era)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11.5 8 1.5l4.5 10M5.5 7.5h5"/></g><defs><clipPath id="docx-era"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_text_jian_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-esa)" stroke-linecap="round"><path d="M.5 15.5 6 2.5l5.5 13M3.5 9.5h5" stroke="#333" stroke-linejoin="round"/><path stroke="#0061CE" d="M9.5 3.5h6"/></g><defs><clipPath id="docx-esa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_underline_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eta)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 2.5v5a4 4 0 1 0 8 0v-5M3.5 14.5h10"/></g><defs><clipPath id="docx-eta"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_up2_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eva)"><path d="m.5 2.5 10 11M10.5 2.5l-10 11" stroke="#000" stroke-linecap="round"/><path d="M13.676 4.977h2.375V6h-3.727v-.422c0-.286.048-.543.145-.77a2.51 2.51 0 0 1 .363-.613c.146-.182.305-.342.477-.48.174-.14.34-.267.496-.38.164-.116.307-.228.43-.335.124-.107.229-.212.312-.316.086-.107.15-.214.191-.32a.97.97 0 0 0 .063-.348c0-.24-.068-.42-.203-.543-.136-.123-.343-.184-.621-.184-.482 0-.943.191-1.383.574V.777a2.968 2.968 0 0 1 1.648-.472c.284 0 .538.037.762.113.226.073.418.178.574.316.156.138.275.306.356.504.083.196.125.414.125.657 0 .257-.04.487-.122.687a2.04 2.04 0 0 1-.316.547 2.87 2.87 0 0 1-.453.453c-.172.135-.35.267-.535.395-.125.088-.246.177-.363.265a3.16 3.16 0 0 0-.305.258 1.35 1.35 0 0 0-.211.246.428.428 0 0 0-.078.23Z" fill="#0061CE"/></g><defs><clipPath id="docx-eva"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-Ribbon_word_view_table_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-ewa)"><path d="M2 .5h11A1.5 1.5 0 0 1 14.5 2v12a1.5 1.5 0 0 1-1.5 1.5H2A1.5 1.5 0 0 1 .5 14V2A1.5 1.5 0 0 1 2 .5Z" stroke="#333"/><path stroke="#0061CE" d="M1 5.5h13M4.5 15V1M10.5 15V1M1 10.5h13"/></g><defs><clipPath id="docx-ewa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 10 10" id="docx-icon-Status_bar_add_10__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eya)"><path d="M8 6a1 1 0 0 0 0-2H1a1 1 0 0 0 0 2h7Z" fill="#666"/><path d="M8 6a1 1 0 0 0 0-2H1a1 1 0 0 0 0 2h7Z" fill="#000" fill-opacity=".2"/><path d="M8 6a1 1 0 0 0 0-2H1a1 1 0 0 0 0 2h7Z" fill="#000" fill-opacity=".2"/><path d="M8 6a1 1 0 0 0 0-2H1a1 1 0 0 0 0 2h7Z" fill="#000" fill-opacity=".2"/><path d="M8 6a1 1 0 0 0 0-2H1a1 1 0 0 0 0 2h7Z" fill="#000" fill-opacity=".2"/><path d="M5.5 1.5a1 1 0 0 0-2 0v7a1 1 0 1 0 2 0v-7Z" fill="#666"/><path d="M5.5 1.5a1 1 0 0 0-2 0v7a1 1 0 1 0 2 0v-7Z" fill="#000" fill-opacity=".2"/><path d="M5.5 1.5a1 1 0 0 0-2 0v7a1 1 0 1 0 2 0v-7Z" fill="#000" fill-opacity=".2"/><path d="M5.5 1.5a1 1 0 0 0-2 0v7a1 1 0 1 0 2 0v-7Z" fill="#000" fill-opacity=".2"/><path d="M5.5 1.5a1 1 0 0 0-2 0v7a1 1 0 1 0 2 0v-7Z" fill="#000" fill-opacity=".2"/></g><defs><clipPath id="docx-eya"><path fill="#fff" d="M0 0h10v10H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 10 10" id="docx-icon-Status_bar_minus_10__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-eza)"><path d="M7 6a1 1 0 0 0 0-2H3a1 1 0 0 0 0 2h4Z" fill="#666"/><path d="M7 6a1 1 0 0 0 0-2H3a1 1 0 0 0 0 2h4Z" fill="#000" fill-opacity=".2"/><path d="M7 6a1 1 0 0 0 0-2H3a1 1 0 0 0 0 2h4Z" fill="#000" fill-opacity=".2"/><path d="M7 6a1 1 0 0 0 0-2H3a1 1 0 0 0 0 2h4Z" fill="#000" fill-opacity=".2"/><path d="M7 6a1 1 0 0 0 0-2H3a1 1 0 0 0 0 2h4Z" fill="#000" fill-opacity=".2"/></g><defs><clipPath id="docx-eza"><path fill="#fff" d="M0 0h10v10H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-TopQuickToolbar_Redo_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fha)"><path d="m11.499 4.5 2-2-2-2m2 2h-5.5a6.5 6.5 0 0 0 0 13h4.5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-fha"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-TopQuickToolbar_Undo_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fia)"><path d="m2.499 4.5-2-2 2-2m-2 2h5.5a6.5 6.5 0 0 1 0 13h-4.5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-fia"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignBottomCenter" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M12 10H4" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 12h-5" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignBottomLeft" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M11 10H3" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 12H3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignBottomRight" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M13 10H5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 12H8" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignCenter" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M12 7H4" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 9h-5" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignMiddleLeft" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M11 7H3" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 9H3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignMiddleRight" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M13 7H5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 9H8" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignTopCenter" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M12 4H4" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.5 6h-5" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignTopLeft" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M11 4H3" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 6H3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-alignTopRight" xmlns="http://www.w3.org/2000/svg"><path d="M.5 2.5v11a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-11a1 1 0 0 0-1-1h-13a1 1 0 0 0-1 1Z" stroke="#333" stroke-linecap="round"/><path d="M13 4H5" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 6H8" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 8 8" id="docx-icon-arrow" xmlns="http://www.w3.org/2000/svg"><path d="M6.5 1.5v5M6.496 6.503 1.5 1.5M1.5 6.5h5" stroke="#ACACAC" stroke-linecap="round"/></symbol><symbol fill="none" viewBox="0 0 48 44" id="docx-icon-behindText" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="44" rx="2" fill="#fff"/><path opacity=".5" d="M13.647 28.2c0-3.316 1.09-6.496 3.032-8.84C18.621 17.016 21.254 15.7 24 15.7c2.747 0 5.38 1.317 7.322 3.661 1.941 2.344 3.032 5.524 3.032 8.84h-4.141c0-1.99-.655-3.898-1.82-5.304-1.165-1.407-2.745-2.197-4.392-2.197-1.648 0-3.227.79-4.392 2.197-1.165 1.406-1.82 3.314-1.82 5.303h-4.141Z" fill="#0061CE"/><path opacity=".5" d="M29.73 28.707v-.508c0-1.875-.616-3.661-1.7-4.969-1.08-1.306-2.532-2.023-4.03-2.023-1.498 0-2.95.718-4.03 2.023-1.084 1.308-1.702 3.095-1.702 4.97v.507h-5.101v-.508c0-3.43 1.127-6.73 3.15-9.173C18.343 16.58 21.105 15.19 24 15.19c2.895 0 5.656 1.39 7.682 3.835 2.023 2.443 3.151 5.743 3.151 9.173v.508h-5.102Zm4.132-1.016c-.105-3.015-1.142-5.87-2.903-7.997-1.858-2.243-4.363-3.487-6.959-3.487-2.596 0-5.101 1.244-6.96 3.487-1.76 2.127-2.797 4.982-2.902 7.997h3.185c.102-1.92.777-3.746 1.923-5.13 1.248-1.507 2.957-2.37 4.754-2.37 1.797 0 3.505.863 4.753 2.37 1.146 1.384 1.822 3.21 1.924 5.13h3.185Z" fill="#0061CE"/><path d="M8 8h32M8 15h32M8 22.002h32M8 29.002h32M8 36h32" stroke-linecap="round" stroke="#757575"/></symbol><symbol fill="none" viewBox="0 0 28 28" id="docx-icon-commentDefaultAvatar" xmlns="http://www.w3.org/2000/svg"><path d="M14 14.001c4.947 0 9.073 3.442 10.015 8.013.222 1.081-.694 1.986-1.798 1.986H5.783c-1.104 0-2.02-.904-1.798-1.986C4.927 17.443 9.053 14 14 14ZM14.001 4c2.821 0 5.108 2.239 5.108 5s-2.287 5-5.108 5c-2.822 0-5.11-2.239-5.11-5s2.289-5 5.11-5Z" fill="#fff"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-commentDelete" xmlns="http://www.w3.org/2000/svg"><path d="M9.64 2c.581 0 1.055.482 1.055 1.073v.905h2.776a.52.52 0 0 1 .374.159.545.545 0 0 1 .115.592.545.545 0 0 1-.287.292.52.52 0 0 1-.202.042h-.926v7.316c-.002.43-.17.844-.469 1.147a1.57 1.57 0 0 1-1.123.474H5.05a1.57 1.57 0 0 1-1.124-.473 1.65 1.65 0 0 1-.47-1.148V5.063h-.927a.519.519 0 0 1-.374-.159.545.545 0 0 1-.115-.591.545.545 0 0 1 .287-.293.518.518 0 0 1 .202-.042h2.776v-.905C5.305 2.482 5.778 2 6.358 2H9.64ZM4.516 12.379c0 .295.24.535.534.535h5.903a.522.522 0 0 0 .374-.155c.1-.1.158-.237.16-.38V5.063H4.515v7.316Zm2.147-6.182c.14 0 .276.057.375.158.1.102.154.24.154.384v4.548a.549.549 0 0 1-.154.383.523.523 0 0 1-.749 0 .549.549 0 0 1-.155-.383V6.74a.55.55 0 0 1 .155-.384.523.523 0 0 1 .374-.158Zm2.675 0c.14 0 .275.057.374.158.1.102.155.24.155.384v4.548a.554.554 0 0 1-.327.501.519.519 0 0 1-.577-.118.55.55 0 0 1-.155-.383V6.74a.55.55 0 0 1 .155-.384.524.524 0 0 1 .375-.158Zm-2.98-3.112.003.893h3.276v-.905l-3.279.012Z" fill="#757575"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-commentLike" xmlns="http://www.w3.org/2000/svg"><path d="M7.056 2.864c.303-.272.727-.442 1.408-.329.445.074.753.245.969.461.219.22.37.512.457.863.178.717.072 1.613-.182 2.372l-.22.66h2.522a1 1 0 0 1 .96 1.275l-1.425 4.972a.5.5 0 0 1-.48.362H3a.5.5 0 0 1-.5-.5V7.39a.5.5 0 0 1 .5-.5h1.728c.357 0 .6-.211.748-.415.141-.196.24-.445.32-.68.083-.24.16-.517.237-.787.079-.277.16-.556.256-.828.197-.555.436-1.019.767-1.316ZM4.727 6.39V14" stroke="#757575"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-commentLiked" xmlns="http://www.w3.org/2000/svg"><path d="M7.056 2.864c.303-.272.727-.442 1.408-.329.445.074.753.245.969.461.219.22.37.512.457.863.178.717.072 1.613-.182 2.372l-.22.66h2.522a1 1 0 0 1 .96 1.275l-1.425 4.972a.5.5 0 0 1-.48.362H3a.5.5 0 0 1-.5-.5V7.39a.5.5 0 0 1 .5-.5h1.728c.357 0 .6-.211.748-.415.141-.196.24-.445.32-.68.083-.24.16-.517.237-.787.079-.277.16-.556.256-.828.197-.555.436-1.019.767-1.316Z" fill="#E6F6FF" stroke="#0061CE"/><path d="M4.727 6.39V14" stroke="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-commentMore" xmlns="http://www.w3.org/2000/svg"><circle cx="4" cy="8" r="1" fill="#757575"/><circle cx="8" cy="8" r="1" fill="#757575"/><circle cx="12" cy="8" r="1" fill="#757575"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-commentResolved" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8" r="6.5" stroke="#757575"/><path d="m4 7.95 2.828 2.828 4.95-4.95" stroke="#757575" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-contextMenu_delete" xmlns="http://www.w3.org/2000/svg"><path d="M3 5.5h10a.5.5 0 0 1 .5.5v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 14V6a.5.5 0 0 1 .5-.5Z" stroke="#333"/><mask id="docx-ara" fill="#fff"><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z"/></mask><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z" fill="#333"/><path d="M14.5 3V2h-13v2h13V3Zm-13 0V2A1.5 1.5 0 0 0 0 3.5h2a.5.5 0 0 1-.5.5V3Zm-.5.5H0A1.5 1.5 0 0 0 1.5 5V3a.5.5 0 0 1 .5.5H1Zm.5.5v1h13V3h-13v1Zm13 0v1A1.5 1.5 0 0 0 16 3.5h-2a.5.5 0 0 1 .5-.5v1Zm.5-.5h1A1.5 1.5 0 0 0 14.5 2v2a.5.5 0 0 1-.5-.5h1Z" fill="#333" mask="url(#docx-ara)"/><path d="M11 1.5H5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h6a.5.5 0 0 0 .5-.5V2a.5.5 0 0 0-.5-.5Z" stroke="#333"/><mask id="docx-arb" fill="#fff"><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z"/></mask><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" fill="#333"/><path d="M7 8.5h1A1.5 1.5 0 0 0 6.5 7v2a.5.5 0 0 1-.5-.5h1ZM6.5 8V7A1.5 1.5 0 0 0 5 8.5h2a.5.5 0 0 1-.5.5V8Zm-.5.5H5v4h2v-4H6Zm0 4H5A1.5 1.5 0 0 0 6.5 14v-2a.5.5 0 0 1 .5.5H6Zm.5.5v1A1.5 1.5 0 0 0 8 12.5H6a.5.5 0 0 1 .5-.5v1Zm.5-.5h1v-4H6v4h1Z" fill="#333" mask="url(#docx-arb)"/><mask id="docx-arc" fill="#fff"><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z"/></mask><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" fill="#333"/><path d="M10 8.5h1A1.5 1.5 0 0 0 9.5 7v2a.5.5 0 0 1-.5-.5h1ZM9.5 8V7A1.5 1.5 0 0 0 8 8.5h2a.5.5 0 0 1-.5.5V8Zm-.5.5H8v4h2v-4H9Zm0 4H8A1.5 1.5 0 0 0 9.5 14v-2a.5.5 0 0 1 .5.5H9Zm.5.5v1a1.5 1.5 0 0 0 1.5-1.5H9a.5.5 0 0 1 .5-.5v1Zm.5-.5h1v-4H9v4h1Z" fill="#333" mask="url(#docx-arc)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-contextMenu_font" xmlns="http://www.w3.org/2000/svg"><path d="M2 15 8 1l3.23 7.538M14 15l-2.77-6.462m-6.503 0h6.504" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-contextMenu_paragraph" xmlns="http://www.w3.org/2000/svg"><path d="M12.5 2H.5M9.5 7h-9M9.5 12h-9" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.5 11c-1 0-2.5 0-2.5-1.5S11.5 8 12.5 8h3m-1 0v6m-2-6v3m0 3v-3" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-delete_16" xmlns="http://www.w3.org/2000/svg"><path d="M3 5.5h10a.5.5 0 0 1 .5.5v8a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 14V6a.5.5 0 0 1 .5-.5Z" stroke="#333"/><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z" fill="#333"/><mask id="docx-aua" fill="#fff"><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z"/></mask><path d="M14.5 3h-13a.5.5 0 0 0 0 1h13a.5.5 0 0 0 0-1Z" stroke-width="2" stroke="#333" mask="url(#docx-aua)"/><path d="M11 1.5H5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h6a.5.5 0 0 0 .5-.5V2a.5.5 0 0 0-.5-.5Z" stroke="#333"/><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" fill="#333"/><mask id="docx-aub" fill="#fff"><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z"/></mask><path d="M7 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" stroke-width="2" stroke="#333" mask="url(#docx-aub)"/><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" fill="#333"/><mask id="docx-auc" fill="#fff"><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z"/></mask><path d="M10 8.5a.5.5 0 0 0-1 0v4a.5.5 0 0 0 1 0v-4Z" stroke-width="2" stroke="#333" mask="url(#docx-auc)"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-editFooter_16" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 14.5h-6a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7" stroke="#333" stroke-linecap="round"/><path d="m11.753 14.969-.536.535H9.61v-1.607l.536-.536 3.752-3.751 1.607 1.607-3.751 3.752Zm-1.608-1.608 1.608 1.607" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.5 10.5h-7v2h7v-2Z" fill="#E6F6FF" stroke="#0061CE" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-editHeader_16" xmlns="http://www.w3.org/2000/svg"><path d="M7.5 14.5h-6a1 1 0 0 1-1-1v-12a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v7" stroke="#333" stroke-linecap="round"/><path d="M2.5 2.5h8v2h-8v-2Z" fill="#E6F6FF" stroke="#0061CE" stroke-linejoin="round"/><path d="m11.753 14.969-.536.535H9.61v-1.607l.536-.536 3.752-3.751 1.607 1.607-3.751 3.752Zm-1.608-1.608 1.608 1.607" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-filter_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-baa)"><mask id="docx-bab" fill="#fff"><path d="M.2 1.6A1 1 0 0 1 1 0h14a1 1 0 0 1 .8 1.6L11 8v5l-4.553 2.276A1 1 0 0 1 5 14.382V8L.2 1.6Z"/></mask><path d="m11 8 4.8-6.4A1 1 0 0 0 15 0H1a1 1 0 0 0-.8 1.6L5 8v6.382a1 1 0 0 0 1.447.894L11 13V8Z" stroke-width="2" stroke="currentColor" mask="url(#docx-bab)"/><path d="M5.5 3.5h5" stroke-linecap="round" stroke="currentColor"/></g><defs><clipPath id="docx-baa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-height_16" xmlns="http://www.w3.org/2000/svg"><rect x="5.5" y=".5" width="10" height="15" rx=".5" stroke="#333"/><path stroke-linecap="round" stroke="#333" d="M1.5.5h2M1.5 15.5h2"/><path stroke="#333" d="M2.5 1v14"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-horizontalTextBox_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bfa)"><path fill="#333" d="M0 0h2v2H0zM14 0h2v2h-2zM0 14h2v2H0zM14 14h2v2h-2z"/><path d="M3.5 11.5 6 5l2.5 6.5M4.5 9.5h3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M3 1.5h10" stroke="#333"/><path d="M10.5 6.5h2M10.5 9.5h2" stroke-linecap="round" stroke="#0061CE"/><path d="M3 14.5h10M.5 3v10M15.5 3v10" stroke="#333"/></g><defs><clipPath id="docx-bfa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 48 44" id="docx-icon-inFrontOfText" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="44" rx="2" fill="#fff"/><path d="M8 8h32M8 15h32M8 22.002h32M8 29.002h32M8 36h32" stroke-linecap="round" stroke="#757575"/><path d="M13.647 28.2c0-3.316 1.09-6.496 3.032-8.84C18.621 17.016 21.254 15.7 24 15.7c2.747 0 5.38 1.317 7.322 3.661 1.941 2.344 3.032 5.524 3.032 8.84h-4.141c0-1.99-.655-3.898-1.82-5.304-1.165-1.407-2.745-2.197-4.392-2.197-1.648 0-3.227.79-4.392 2.197-1.165 1.406-1.82 3.314-1.82 5.303h-4.141Z" fill="#0061CE"/><path d="M29.73 28.707v-.508c0-1.875-.616-3.661-1.7-4.969-1.08-1.306-2.532-2.023-4.03-2.023-1.498 0-2.95.718-4.03 2.023-1.084 1.308-1.702 3.095-1.702 4.97v.507h-5.101v-.508c0-3.43 1.127-6.73 3.15-9.173C18.343 16.58 21.105 15.19 24 15.19c2.895 0 5.656 1.39 7.682 3.835 2.023 2.443 3.151 5.743 3.151 9.173v.508h-5.102Zm4.132-1.016c-.105-3.015-1.142-5.87-2.903-7.997-1.858-2.243-4.363-3.487-6.959-3.487-2.596 0-5.101 1.244-6.96 3.487-1.76 2.127-2.797 4.982-2.902 7.997h3.185c.102-1.92.777-3.746 1.923-5.13 1.248-1.507 2.957-2.37 4.754-2.37 1.797 0 3.505.863 4.753 2.37 1.146 1.384 1.822 3.21 1.924 5.13h3.185Z" fill="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 48 44" id="docx-icon-inlineWithText" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="44" rx="2" fill="#fff"/><path d="M8.464 8H40M30.725 29H40M30.725 22H40M25.725 15H40M8.464 36H40" stroke-linecap="round" stroke="#757575"/><path d="M8.464 29.5c0-3.315 1.075-6.495 2.988-8.839C13.366 18.317 15.961 17 18.667 17c2.706 0 5.3 1.317 7.214 3.661 1.914 2.344 2.989 5.524 2.989 8.839h-4.082c0-1.99-.645-3.897-1.793-5.303C21.848 22.79 20.29 22 18.668 22c-1.624 0-3.18.79-4.329 2.197-1.148 1.406-1.793 3.314-1.793 5.303H8.464Z" fill="#0061CE"/><path d="M24.324 30v-.5c0-1.875-.608-3.663-1.676-4.973-1.067-1.307-2.501-2.027-3.981-2.027s-2.914.72-3.981 2.027c-1.069 1.31-1.677 3.098-1.677 4.973v.5H8v-.5c0-3.429 1.111-6.727 3.104-9.169 1.995-2.443 4.713-3.831 7.563-3.831 2.85 0 5.568 1.388 7.562 3.831 1.993 2.442 3.104 5.74 3.104 9.169v.5h-5.009Zm4.072-1c-.102-3.019-1.125-5.88-2.863-8.009-1.833-2.244-4.304-3.491-6.866-3.491-2.563 0-5.034 1.247-6.866 3.491-1.739 2.13-2.761 4.99-2.863 8.009h3.157c.1-1.922.765-3.75 1.895-5.134 1.23-1.506 2.91-2.366 4.677-2.366 1.767 0 3.447.86 4.676 2.366 1.13 1.384 1.796 3.212 1.895 5.134h3.158Z" fill="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-insertComment_24" xmlns="http://www.w3.org/2000/svg"><path d="M9.5 16.5h-3l-1.08 2.522c-.43 1-1.92.694-1.92-.394V4.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v6" stroke="#333" stroke-linecap="round"/><path d="M14.5 16.5h4M16.5 14.5v4" stroke="#0061CE" stroke-linecap="round"/><circle cx="16.5" cy="16.5" r="5" stroke="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-insert_picture" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bia)"><path d="M14.317 10.213 3.5 21.5h17a2 2 0 0 0 2-2v-3l-6.778-6.327a1 1 0 0 0-1.405.04Z" fill="#E6F6FF" stroke="#0061CE"/><path d="M3 2.5h18A1.5 1.5 0 0 1 22.5 4v16a1.5 1.5 0 0 1-1.5 1.5H3A1.5 1.5 0 0 1 1.5 20V4A1.5 1.5 0 0 1 3 2.5Z" stroke="#333"/><circle cx="6.5" cy="7.5" r="2" stroke="#0061CE"/></g><defs><clipPath id="docx-bia"><path fill="#fff" d="M0 0h24v24H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-insert_shape" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 6V3.5a1 1 0 0 0-1-1h-10a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1H6" stroke="#333"/><path d="M14.5 8v6.5H8" stroke="#0061CE" stroke-linecap="round"/><path d="M8 14.5A6.5 6.5 0 0 1 14.5 8" stroke="#0061CE"/><path d="M9.52 16A6 6 0 1 0 16 9.52" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 24 24" id="docx-icon-insert_textbox" xmlns="http://www.w3.org/2000/svg"><path d="m7.5 16.5 4.5-10 4.5 10M9.5 12.5h5" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M3 2.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5ZM20 2.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5V3a.5.5 0 0 1 .5-.5ZM3 19.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5ZM20 19.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-1a.5.5 0 0 1-.5-.5v-1a.5.5 0 0 1 .5-.5Z" stroke="#0061CE"/><path d="M6.5 3.5h11M6.5 20.5h11M3.5 17.5v-11M20.5 17.5v-11" stroke-linecap="round" stroke="#333"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-like_16" xmlns="http://www.w3.org/2000/svg"><mask id="docx-bna" fill="#fff"><path d="M2 13V7.39a1 1 0 0 1 1-1h1.727c1.091 0 .546-4.891 3.818-4.348 2.153.357 2.182 2.718 1.637 4.348h1.827a1.5 1.5 0 0 1 1.442 1.914l-1.425 4.972a1 1 0 0 1-.961.724H3a1 1 0 0 1-1-1Z"/></mask><path d="M2 7.39V13a1 1 0 0 0 1 1h8.065a1 1 0 0 0 .96-.724l1.426-4.972A1.5 1.5 0 0 0 12.01 6.39h-1.827c.545-1.63.516-3.99-1.637-4.348C5.273 1.5 5.818 6.39 4.727 6.39H3a1 1 0 0 0-1 1Z" stroke-width="2" stroke="currentColor" mask="url(#docx-bna)"/><path d="M4.727 6.39V14" stroke="currentColor"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-liked_16" xmlns="http://www.w3.org/2000/svg"><use xlink:href="#docx-boa" fill="#E6F6FF"/><mask id="docx-bob" fill="#fff"><use xlink:href="#docx-boa"/></mask><path d="M2 7.39V13a1 1 0 0 0 1 1h8.065a1 1 0 0 0 .96-.724l1.426-4.972A1.5 1.5 0 0 0 12.01 6.39h-1.827c.545-1.63.516-3.99-1.637-4.348C5.273 1.5 5.818 6.39 4.727 6.39H3a1 1 0 0 0-1 1Z" stroke-width="2" stroke="#0061CE" mask="url(#docx-bob)"/><path d="M4.727 6.39V14" stroke="#0061CE"/><defs><path id="docx-boa" d="M2 13V7.39a1 1 0 0 1 1-1h1.727c1.091 0 .546-4.891 3.818-4.348 2.153.357 2.182 2.718 1.637 4.348h1.827a1.5 1.5 0 0 1 1.442 1.914l-1.425 4.972a1 1 0 0 1-.961.724H3a1 1 0 0 1-1-1Z"/></defs></symbol><symbol fill="none" viewBox="0 0 159 3" id="docx-icon-line" xmlns="http://www.w3.org/2000/svg"><path d="M3 0v3H0V0h3ZM9 0v3H6V0h3ZM15 0v3h-3V0h3ZM21 0v3h-3V0h3ZM27 0v3h-3V0h3ZM33 0v3h-3V0h3ZM39 0v3h-3V0h3ZM45 0v3h-3V0h3ZM51 0v3h-3V0h3ZM57 0v3h-3V0h3ZM63 0v3h-3V0h3ZM69 0v3h-3V0h3ZM75 0v3h-3V0h3ZM81 0v3h-3V0h3ZM87 0v3h-3V0h3ZM93 0v3h-3V0h3ZM99 0v3h-3V0h3ZM105 0v3h-3V0h3ZM111 0v3h-3V0h3ZM117 0v3h-3V0h3ZM123 0v3h-3V0h3ZM129 0v3h-3V0h3ZM135 0v3h-3V0h3ZM141 0v3h-3V0h3ZM147 0v3h-3V0h3ZM153 0v3h-3V0h3ZM159 0v3h-3V0h3Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 154 1" id="docx-icon-line-1" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v1H0V0h10ZM28 0v1H18V0h10ZM46 0v1H36V0h10ZM64 0v1H54V0h10ZM82 0v1H72V0h10ZM100 0v1H90V0h10ZM118 0v1h-10V0h10ZM136 0v1h-10V0h10ZM154 0v1h-10V0h10Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 154 2" id="docx-icon-line-2" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v2H0V0h10ZM28 0v2H18V0h10ZM46 0v2H36V0h10ZM64 0v2H54V0h10ZM82 0v2H72V0h10ZM100 0v2H90V0h10ZM118 0v2h-10V0h10ZM136 0v2h-10V0h10ZM154 0v2h-10V0h10Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 159 1" id="docx-icon-line-3" xmlns="http://www.w3.org/2000/svg"><path fill="#000" d="M0 0h24v1H0zM45 0h24v1H45zM90 0h24v1H90zM135 0h24v1h-24z"/></symbol><symbol fill="none" viewBox="0 0 160 1" id="docx-icon-line-4" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v1H0V0h10ZM18 0v1h-4V0h4ZM32 0v1H22V0h10ZM40 0v1h-4V0h4ZM54 0v1H44V0h10ZM62 0v1h-4V0h4ZM76 0v1H66V0h10ZM84 0v1h-4V0h4ZM98 0v1H88V0h10ZM106 0v1h-4V0h4ZM120 0v1h-10V0h10ZM128 0v1h-4V0h4ZM142 0v1h-10V0h10ZM150 0v1h-4V0h4ZM160 0v1h-6V0h6Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 158 1" id="docx-icon-line-5" xmlns="http://www.w3.org/2000/svg"><path d="M10 0v1H0V0h10ZM15 0v1h-2V0h2ZM20 0v1h-2V0h2ZM33 0v1H23V0h10ZM38 0v1h-2V0h2ZM43 0v1h-2V0h2ZM56 0v1H46V0h10ZM61 0v1h-2V0h2ZM66 0v1h-2V0h2ZM79 0v1H69V0h10ZM84 0v1h-2V0h2ZM89 0v1h-2V0h2ZM102 0v1H92V0h10ZM107 0v1h-2V0h2ZM112 0v1h-2V0h2ZM125 0v1h-10V0h10ZM130 0v1h-2V0h2ZM135 0v1h-2V0h2ZM148 0v1h-10V0h10ZM153 0v1h-2V0h2ZM158 0v1h-2V0h2Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 2" id="docx-icon-line__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cda)"><path d="M160 0v1.333H0V0h160Z" fill="#000"/></g><defs><clipPath id="docx-cda"><path fill="#fff" d="M0 0h160v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 2" id="docx-icon-line__clip_cell-1" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bpa)"><path d="M160 0v1H0V0h160Z" fill="#000"/></g><defs><clipPath id="docx-bpa"><path fill="#fff" d="M0 0h160v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 158 2" id="docx-icon-line__clip_cell-10" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bqa)" fill="#000"><path d="M10 0v2H0V0h10ZM15 0v2h-2V0h2ZM20 0v2h-2V0h2ZM33 0v2H23V0h10ZM38 0v2h-2V0h2ZM43 0v2h-2V0h2ZM56 0v2H46V0h10ZM61 0v2h-2V0h2ZM66 0v2h-2V0h2ZM79 0v2H69V0h10ZM84 0v2h-2V0h2ZM89 0v2h-2V0h2ZM102 0v2H92V0h10ZM107 0v2h-2V0h2ZM112 0v2h-2V0h2ZM125 0v2h-10V0h10ZM130 0v2h-2V0h2ZM135 0v2h-2V0h2ZM148 0v2h-10V0h10ZM153 0v2h-2V0h2ZM158 0v2h-2V0h2Z"/></g><defs><clipPath id="docx-bqa"><path fill="#fff" d="M0 0h158v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 159 2" id="docx-icon-line__clip_cell-11" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bra)"><path d="M3.193 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42C7.272.331 7.78 0 8.506 0c.73 0 1.227.334 1.604.581.388.253.658.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581C9.176 1.166 8.906 1 8.506 1c-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C1.058.413 2.092.023 3.162 0h.031Z" fill="#000"/><path d="M19.033 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.064.42-.38.246-.88.58-1.609.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C16.898.413 17.932.023 19.002 0h.031Z" fill="#000"/><path d="M34.873 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C32.738.413 33.772.023 34.842 0h.031Z" fill="#000"/><path d="M50.713 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.353.89a.5.5 0 0 1-.625-.782C48.578.413 49.612.023 50.681 0h.031Z" fill="#000"/><path d="M66.553 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.201-.345-1.545-.596C77.814 1.155 77.588 1 77.2 1c-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.659-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C64.42.413 65.453.023 66.522 0h.031Z" fill="#000"/><path d="M82.393 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C80.26.413 81.293.023 82.362 0h.031Z" fill="#000"/><path d="M98.233 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.381-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C96.1.413 97.132.023 98.202 0h.031Z" fill="#000"/><path d="M114.073 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z" fill="#000"/><path d="M129.913 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z" fill="#000"/><path d="M145.753 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z" fill="#000"/><path d="M3.193 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42C7.272.331 7.78 0 8.506 0c.73 0 1.227.334 1.604.581.388.253.658.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581C9.176 1.166 8.906 1 8.506 1c-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C1.058.413 2.092.023 3.162 0h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.033 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.064.42-.38.246-.88.58-1.609.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C16.898.413 17.932.023 19.002 0h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M34.873 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C32.738.413 33.772.023 34.842 0h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M50.713 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.353.89a.5.5 0 0 1-.625-.782C48.578.413 49.612.023 50.681 0h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M66.553 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.201-.345-1.545-.596C77.814 1.155 77.588 1 77.2 1c-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.659-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C64.42.413 65.453.023 66.522 0h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M82.393 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C80.26.413 81.293.023 82.362 0h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M98.233 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.381-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C96.1.413 97.132.023 98.202 0h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M114.073 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M129.913 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M145.753 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-bra"><path fill="#fff" d="M0 0h159v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 159 4" id="docx-icon-line__clip_cell-12" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bsa)"><g clip-path="url(#docx-bsb)" fill="#000"><path d="M3.193 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42C7.272.331 7.78 0 8.506 0c.73 0 1.227.334 1.604.581.388.253.658.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581C9.176 1.166 8.906 1 8.506 1c-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C1.058.413 2.092.023 3.162 0h.031Z"/><path d="M19.033 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.064.42-.38.246-.88.58-1.609.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C16.898.413 17.932.023 19.002 0h.031Z"/><path d="M34.873 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C32.738.413 33.772.023 34.842 0h.031Z"/><path d="M50.713 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.353.89a.5.5 0 0 1-.625-.782C48.578.413 49.612.023 50.681 0h.031Z"/><path d="M66.553 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.201-.345-1.545-.596C77.814 1.155 77.588 1 77.2 1c-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.659-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C64.42.413 65.453.023 66.522 0h.031Z"/><path d="M82.393 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C80.26.413 81.293.023 82.362 0h.031Z"/><path d="M98.233 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.381-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C96.1.413 97.132.023 98.202 0h.031Z"/><path d="M114.073 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M129.913 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M145.753 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031ZM3.193 2c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.894-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.658.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581C9.176 3.166 8.906 3 8.506 3c-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C1.058 2.413 2.092 2.023 3.162 2h.031Z"/><path d="M19.033 2c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.064.42-.38.246-.88.58-1.609.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782c.87-.696 1.904-1.086 2.974-1.109h.031Z"/><path d="M34.873 2c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782c.87-.696 1.904-1.086 2.974-1.109h.031Z"/><path d="M50.713 2c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.353.89a.5.5 0 0 1-.625-.782c.87-.696 1.904-1.086 2.974-1.109h.031Z"/><path d="M66.553 2c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.201-.345-1.545-.596C77.814 3.155 77.588 3 77.2 3c-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.659-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M82.393 2c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M98.233 2c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.381-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C96.1 2.413 97.132 2.023 98.202 2h.031Z"/><path d="M114.073 2c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M129.913 2c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M145.753 2c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z"/></g></g><defs><clipPath id="docx-bsa"><path fill="#fff" d="M0 0h159v4H0z"/></clipPath><clipPath id="docx-bsb"><path fill="#fff" d="M0 0h159v4H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 3" id="docx-icon-line__clip_cell-13" xmlns="http://www.w3.org/2000/svg"><path d="M160 0v1H0V0h160ZM160 2v1H0V2h160Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 161 4" id="docx-icon-line__clip_cell-14" xmlns="http://www.w3.org/2000/svg"><path d="M3.943.75c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C1.808 1.163 2.842.773 3.912.75h.031Z" fill="#000"/><path d="M19.783.75c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.387-.253-.657-.419-1.057-.419-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C17.65 1.163 18.683.773 19.753.75h.031Z" fill="#000"/><path d="M35.623.75c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C33.49 1.163 34.523.773 35.593.75h.031Z" fill="#000"/><path d="M51.463.75c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C49.33 1.163 50.362.773 51.432.75h.031Z" fill="#000"/><path d="M67.303.75c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.34.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C65.17 1.163 66.202.773 67.272.75h.031Z" fill="#000"/><path d="M83.143.75c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.34.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C81.01 1.163 82.042.773 83.112.75h.031Z" fill="#000"/><path d="M98.983.75c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z" fill="#000"/><path d="M114.823.75c.773.03 1.264.35 1.646.6.379.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z" fill="#000"/><path d="M130.663.75c.773.03 1.264.35 1.646.6.379.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.742 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.359-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z" fill="#000"/><path d="M146.503.75c.773.03 1.264.35 1.646.6.379.25.615.4.994.4.38 0 .651-.164 1.052-.42.386-.248.894-.58 1.621-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.566.404.955.404a.5.5 0 0 1 0 1c-.742 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.359-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z" fill="#000"/><path d="M160.899 2.25c0 .69-.559 1.25-1.25 1.25-1.005 0-1.638-.486-1.986-.74a2.29 2.29 0 0 0-.34-.224.362.362 0 0 0-.174-.036c-.152 0-.253.039-.656.3-.374.242-1.043.7-2.017.7-.975 0-1.642-.46-2.013-.703-.398-.26-.497-.297-.648-.297-.158 0-.272.044-.676.303-.364.233-1.039.697-1.996.697-.962 0-1.602-.455-1.955-.687-.33-.216-.478-.295-.717-.311-.649.022-1.301.262-1.88.725-.018.014-.038.026-.056.039l-.034.024a1.038 1.038 0 0 1-.059.036 1.205 1.205 0 0 1-.241.11l-.032.01-.068.018c-.018.004-.036.01-.054.013l-.084.012-.032.004a1.287 1.287 0 0 1-.094.005l-.028.002-.009-.001-.026-.001c-.984-.011-1.607-.487-1.951-.738a2.29 2.29 0 0 0-.34-.224.359.359 0 0 0-.174-.036c-.152 0-.253.039-.656.3-.373.242-1.043.7-2.016.7-.976 0-1.643-.46-2.014-.703-.398-.26-.496-.297-.647-.297-.159 0-.273.044-.677.303-.364.233-1.039.697-1.996.697-.962 0-1.602-.455-1.954-.687-.331-.216-.478-.295-.718-.311-.649.022-1.301.262-1.88.725-.014.011-.03.02-.045.03-.017.013-.033.026-.051.037l-.041.025a1.111 1.111 0 0 1-.253.117l-.032.01a1.287 1.287 0 0 1-.068.018c-.018.004-.036.01-.054.013l-.084.012-.032.004a1.26 1.26 0 0 1-.093.005l-.028.002-.01-.001-.026-.001c-.985-.011-1.608-.487-1.952-.738a2.318 2.318 0 0 0-.339-.224.342.342 0 0 0-.075-.026l-.098-.01c-.153 0-.253.039-.657.3-.373.242-1.043.7-2.016.7-.976 0-1.642-.46-2.014-.703-.398-.26-.496-.297-.647-.297-.159 0-.273.044-.677.303-.364.233-1.038.697-1.996.697-.962 0-1.602-.455-1.954-.687-.331-.216-.478-.295-.718-.311-.649.022-1.301.262-1.88.725l-.045.03c-.017.013-.033.026-.051.037l-.041.025a1.118 1.118 0 0 1-.145.076l-.018.007a1.159 1.159 0 0 1-.086.032l-.036.012c-.022.007-.045.012-.068.018-.018.004-.036.01-.054.013l-.084.012-.032.004a1.26 1.26 0 0 1-.093.005l-.028.002-.01-.001-.026-.001c-.985-.011-1.608-.487-1.951-.738a2.43 2.43 0 0 0-.339-.224.364.364 0 0 0-.174-.036c-.153 0-.254.038-.657.3-.374.242-1.043.7-2.016.7-.976 0-1.642-.46-2.014-.703-.299-.195-.429-.265-.539-.287l-.108-.01c-.159 0-.273.044-.677.303-.364.233-1.038.697-1.996.697-.962 0-1.601-.455-1.954-.687-.33-.216-.478-.295-.718-.311-.649.022-1.301.262-1.88.725l-.02.013a1.248 1.248 0 0 1-.125.084c-.018.01-.035.021-.053.03a1.238 1.238 0 0 1-.084.04l-.018.008a1.24 1.24 0 0 1-.093.035l-.026.008c-.024.008-.05.014-.074.02l-.05.012-.085.012-.032.004a1.254 1.254 0 0 1-.093.005l-.028.002-.01-.001-.026-.001c-.984-.011-1.608-.487-1.951-.738a2.358 2.358 0 0 0-.34-.224.362.362 0 0 0-.173-.036c-.153 0-.254.038-.657.3-.374.242-1.043.7-2.016.7-.976 0-1.642-.46-2.014-.703-.398-.26-.496-.297-.647-.297-.159 0-.272.044-.677.303-.364.233-1.038.697-1.996.697-.962 0-1.601-.455-1.954-.687-.33-.216-.478-.295-.718-.311-.649.022-1.301.262-1.88.725l-.02.013a1.25 1.25 0 0 1-.125.084c-.018.01-.035.021-.053.03a1.22 1.22 0 0 1-.084.04l-.017.008c-.03.013-.06.023-.09.033l-.034.011a1.213 1.213 0 0 1-.209.043l-.028.004a1.248 1.248 0 0 1-.093.005l-.028.002-.01-.001-.027-.001c-.984-.012-1.606-.488-1.95-.738a2.352 2.352 0 0 0-.34-.224.362.362 0 0 0-.173-.036c-.153 0-.254.038-.657.3-.374.242-1.043.7-2.016.7-.975 0-1.642-.46-2.013-.703-.398-.26-.497-.297-.648-.297-.158 0-.272.044-.677.303-.363.233-1.038.697-1.996.697-.962 0-1.601-.455-1.954-.687-.33-.216-.478-.295-.718-.311-.649.022-1.301.262-1.88.725l-.02.013a1.213 1.213 0 0 1-.125.084c-.017.01-.035.021-.053.03a1.243 1.243 0 0 1-.084.04l-.017.008c-.03.013-.06.023-.09.033l-.033.011-.069.018c-.018.004-.035.01-.053.013l-.088.012-.028.004a1.254 1.254 0 0 1-.093.005l-.028.002-.01-.001-.027-.001c-.984-.012-1.606-.488-1.95-.738a2.355 2.355 0 0 0-.339-.224.365.365 0 0 0-.175-.036c-.152 0-.253.039-.656.3-.373.242-1.042.7-2.016.7-.975 0-1.642-.46-2.013-.703-.398-.26-.497-.297-.648-.297-.158 0-.273.044-.677.303-.364.233-1.038.697-1.996.697-.961 0-1.602-.455-1.955-.687-.33-.216-.477-.295-.716-.311-.65.022-1.302.261-1.881.725l-.02.013a1.286 1.286 0 0 1-.129.086 1.238 1.238 0 0 1-.112.06l-.04.016a1.235 1.235 0 0 1-.087.033l-.034.011-.069.018c-.017.004-.035.01-.053.013l-.088.012-.027.004a1.249 1.249 0 0 1-.096.005l-.026.002-.01-.001-.026-.001c-.984-.011-1.607-.487-1.95-.738a2.343 2.343 0 0 0-.34-.224.363.363 0 0 0-.175-.036c-.152 0-.253.039-.656.3-.373.242-1.043.7-2.016.7-.976 0-1.643-.46-2.014-.703-.398-.26-.496-.297-.648-.297-.158 0-.272.044-.676.303-.364.233-1.039.697-1.996.697-.962 0-1.602-.455-1.954-.687-.33-.216-.478-.295-.718-.311-.65.022-1.301.262-1.88.725-.018.014-.038.026-.056.039l-.034.024c-.02.013-.039.025-.059.036a1.24 1.24 0 0 1-.241.11l-.032.01-.068.018c-.018.004-.036.01-.054.013l-.088.012-.027.004a1.257 1.257 0 0 1-.096.005l-.026.002-.01-.001-.026-.001c-.984-.011-1.607-.487-1.95-.738a2.34 2.34 0 0 0-.34-.224.362.362 0 0 0-.174-.036c-.153 0-.253.039-.657.3-.373.242-1.043.7-2.016.7-.976 0-1.642-.46-2.014-.703-.398-.26-.496-.297-.647-.297-.159 0-.273.044-.677.303-.364.233-1.039.697-1.996.697-.962 0-1.602-.455-1.954-.687-.33-.216-.478-.295-.718-.311-.649.022-1.3.262-1.88.725-.018.014-.037.026-.056.039l-.034.024-.058.036c-.017.01-.033.02-.05.028-.062.034-.126.06-.192.082l-.032.01-.068.018c-.018.004-.036.01-.054.013l-.084.012-.032.004a1.254 1.254 0 0 1-.093.005l-.028.002-.01-.001-.027-.001c-.984-.012-1.606-.488-1.95-.738a2.342 2.342 0 0 0-.34-.224.362.362 0 0 0-.173-.036c-.153 0-.253.039-.656.3-.374.242-1.043.7-2.017.7-.976 0-1.642-.46-2.014-.703-.398-.26-.496-.297-.647-.297-.159 0-.273.044-.677.303-.364.233-1.038.697-1.996.697-.962 0-1.601-.455-1.954-.687-.33-.216-.478-.295-.718-.311-.649.022-1.3.262-1.88.725A1.251 1.251 0 0 1 .47 1.273C1.46.481 2.65.027 3.896 0h.047l.03.001c.992.04 1.63.462 2.027.723.201.132.304.195.393.235a.419.419 0 0 0 .19.041c.131 0 .226-.033.648-.303C7.611.454 8.287 0 9.256 0l.18.005c.878.051 1.486.47 1.834.698.4.26.496.297.647.297l.11-.01c.112-.023.245-.094.547-.29.374-.242 1.043-.7 2.016-.7 1.005 0 1.64.486 1.987.74.109.08.184.13.242.167A5.601 5.601 0 0 1 19.736 0h.047l.03.001c.991.04 1.63.462 2.027.723.201.132.304.195.392.235a.42.42 0 0 0 .19.041c.132 0 .227-.033.65-.303C23.451.454 24.126 0 25.095 0c.975 0 1.642.46 2.014.703.399.26.496.297.647.297.153 0 .254-.039.657-.3.373-.242 1.042-.7 2.016-.7 1.005 0 1.639.486 1.987.74.109.08.184.13.242.167A5.602 5.602 0 0 1 35.576 0h.047l.03.001c.991.04 1.63.462 2.027.723.2.132.304.195.392.235a.42.42 0 0 0 .19.04c.132 0 .227-.032.65-.302C39.29.454 39.966 0 40.934 0c.976 0 1.643.46 2.015.703.399.26.496.297.647.297.152 0 .254-.039.657-.3.373-.242 1.042-.7 2.016-.7 1.004 0 1.639.486 1.987.74.108.08.184.13.242.167A5.602 5.602 0 0 1 51.416 0h.048l.03.001c.99.04 1.63.462 2.026.723.201.131.303.195.392.235a.422.422 0 0 0 .191.041c.131 0 .227-.033.649-.303C55.132.454 55.807 0 56.775 0c.976 0 1.643.46 2.015.703.398.26.496.296.646.296.153 0 .255-.038.658-.299.373-.242 1.043-.7 2.016-.7l.184.006c.899.054 1.476.496 1.803.734.109.08.184.13.243.167A5.601 5.601 0 0 1 67.256 0h.048l.029.001c.991.04 1.63.462 2.027.723.201.132.304.195.393.235a.42.42 0 0 0 .19.041c.131 0 .227-.033.649-.303C70.972.454 71.647 0 72.615 0c.976 0 1.644.46 2.016.703.398.26.495.296.645.296.153 0 .254-.038.657-.299.374-.242 1.043-.7 2.017-.7 1.005 0 1.638.486 1.986.74.11.08.185.13.244.167A5.601 5.601 0 0 1 83.096 0h.047l.03.001c.99.04 1.63.462 2.027.723.201.132.304.195.393.235a.42.42 0 0 0 .19.041c.131 0 .227-.033.649-.303C86.812.454 87.487 0 88.456 0c.976 0 1.643.46 2.015.703.398.26.495.297.646.297.153 0 .254-.039.656-.3.374-.242 1.043-.7 2.017-.7 1.005 0 1.638.486 1.986.74.11.08.185.13.243.167A5.603 5.603 0 0 1 98.936 0h.047l.03.001c.991.04 1.63.462 2.027.723.201.132.304.195.393.235a.415.415 0 0 0 .19.041l.098-.01c.101-.022.234-.09.55-.293.38-.243 1.056-.697 2.025-.697.976 0 1.643.46 2.014.703.399.26.496.297.647.297.153 0 .253-.039.656-.3.374-.242 1.043-.7 2.017-.7 1.005 0 1.638.486 1.986.74.109.08.185.13.243.167A5.606 5.606 0 0 1 114.776 0h.047l.03.001c.991.04 1.63.462 2.027.723.201.132.304.195.392.235a.422.422 0 0 0 .191.041c.131 0 .226-.033.648-.303.38-.243 1.056-.697 2.025-.697.976 0 1.642.46 2.014.703.399.26.496.297.647.297l.11-.01c.112-.023.244-.094.546-.29.374-.242 1.043-.7 2.017-.7 1.005 0 1.639.486 1.987.74.109.08.184.13.242.167A5.603 5.603 0 0 1 130.616 0h.047l.03.001c.991.04 1.629.462 2.027.723.201.132.304.195.392.235a.422.422 0 0 0 .191.041c.131 0 .226-.033.648-.303.38-.243 1.056-.697 2.025-.697l.179.005c.879.051 1.486.47 1.835.698.399.26.496.297.647.297l.11-.01c.112-.023.244-.094.547-.29.373-.242 1.042-.7 2.015-.7 1.005 0 1.64.486 1.988.74.108.08.184.13.242.167A5.6 5.6 0 0 1 146.456 0h.047l.03.001c.991.04 1.629.462 2.026.723.202.132.304.195.393.235a.423.423 0 0 0 .191.041c.131 0 .226-.033.648-.303.38-.243 1.056-.697 2.024-.697.976 0 1.643.46 2.015.703.399.26.496.297.646.297.153 0 .255-.039.658-.3.373-.242 1.042-.7 2.015-.7 1.005 0 1.64.486 1.988.74.179.131.265.189.339.224a.357.357 0 0 0 .173.036c.691 0 1.25.56 1.25 1.25Z" fill="#000"/></symbol><symbol fill="none" viewBox="0 0 160 4" id="docx-icon-line__clip_cell-2" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bva)"><path d="M160 0v3H0V0h160Z" fill="#000"/></g><defs><clipPath id="docx-bva"><path fill="#fff" d="M0 0h160v4H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 2" id="docx-icon-line__clip_cell-3" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bwa)"><path d="M1 0v2H0V0h1Zm4 0v2H3V0h2Zm4 0v2H7V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm4 0v2h-2V0h2Zm3 0v2h-1V0h1Z" fill="#000"/></g><defs><clipPath id="docx-bwa"><path fill="#fff" d="M0 0h160v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 156 2" id="docx-icon-line__clip_cell-4" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bxa)" fill="#000"><path d="M6 0v2H0V0h6ZM16 0v2h-6V0h6ZM26 0v2h-6V0h6ZM36 0v2h-6V0h6ZM46 0v2h-6V0h6ZM56 0v2h-6V0h6ZM66 0v2h-6V0h6ZM76 0v2h-6V0h6ZM86 0v2h-6V0h6ZM96 0v2h-6V0h6ZM106 0v2h-6V0h6ZM116 0v2h-6V0h6ZM126 0v2h-6V0h6ZM136 0v2h-6V0h6ZM146 0v2h-6V0h6ZM156 0v2h-6V0h6Z"/></g><defs><clipPath id="docx-bxa"><path fill="#fff" d="M0 0h156v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 2" id="docx-icon-line__clip_cell-5" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bya)" fill="#000"><path d="M10 0v2H0V0h10ZM18 0v2h-4V0h4ZM32 0v2H22V0h10ZM40 0v2h-4V0h4ZM54 0v2H44V0h10ZM62 0v2h-4V0h4ZM76 0v2H66V0h10ZM84 0v2h-4V0h4ZM98 0v2H88V0h10ZM106 0v2h-4V0h4ZM120 0v2h-10V0h10ZM128 0v2h-4V0h4ZM142 0v2h-10V0h10ZM150 0v2h-4V0h4ZM160 0v2h-6V0h6Z"/></g><defs><clipPath id="docx-bya"><path fill="#fff" d="M0 0h160v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 2" id="docx-icon-line__clip_cell-6" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-bza)" fill="#000"><path d="M10 0v2H0V0h10ZM18 0v2h-4V0h4ZM26 0v2h-4V0h4ZM40 0v2H30V0h10ZM48 0v2h-4V0h4ZM56 0v2h-4V0h4ZM70 0v2H60V0h10ZM78 0v2h-4V0h4ZM86 0v2h-4V0h4ZM100 0v2H90V0h10ZM108 0v2h-4V0h4ZM116 0v2h-4V0h4ZM130 0v2h-10V0h10ZM138 0v2h-4V0h4ZM146 0v2h-4V0h4ZM160 0v2h-10V0h10Z"/></g><defs><clipPath id="docx-bza"><path fill="#fff" d="M0 0h160v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 159 2" id="docx-icon-line__clip_cell-7" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-caa)" fill="#000"><path d="M3.193 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42C7.272.331 7.78 0 8.506 0c.73 0 1.227.334 1.604.581.388.253.658.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581C9.176 1.166 8.906 1 8.506 1c-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C1.058.413 2.092.023 3.162 0h.031Z"/><path d="M19.033 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.064.42-.38.246-.88.58-1.609.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.402 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C16.898.413 17.932.023 19.002 0h.031Z"/><path d="M34.873 0c.773.03 1.264.35 1.646.6.38.25.616.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.625-.782C32.738.413 33.772.023 34.842 0h.031Z"/><path d="M50.713 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.065-.42.38-.246.88-.58 1.608-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.2-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.658-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.353.89a.5.5 0 0 1-.625-.782C48.578.413 49.612.023 50.681 0h.031Z"/><path d="M66.553 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.386-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 1 1 0 1c-.741 0-1.201-.345-1.545-.596C77.814 1.155 77.588 1 77.2 1c-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.603-.581-.389-.253-.659-.419-1.058-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.712 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C64.42.413 65.453.023 66.522 0h.031Z"/><path d="M82.393 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .65-.164 1.053-.42.385-.248.893-.58 1.62-.58.73 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.74 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.4 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.657-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.647.325-2.353.89a.5.5 0 0 1-.626-.782C80.26.413 81.293.023 82.362 0h.031Z"/><path d="M98.233 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.381-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.83.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782C96.1.413 97.132.023 98.202 0h.031Z"/><path d="M114.073 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M129.913 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.201.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.341-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.729 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.379.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.872-.696 1.905-1.086 2.975-1.109h.031Z"/><path d="M145.753 0c.773.03 1.264.35 1.646.6.38.25.615.4.994.4.38 0 .651-.164 1.053-.42.385-.248.893-.58 1.62-.58.729 0 1.227.334 1.604.581.388.253.657.419 1.057.419.4 0 .673-.166 1.064-.42.38-.246.88-.58 1.609-.58.741 0 1.2.345 1.545.596.341.249.567.404.955.404a.5.5 0 0 1 0 1c-.741 0-1.201-.345-1.545-.596-.342-.249-.567-.404-.955-.404-.401 0-.673.166-1.065.42-.38.246-.88.58-1.608.58-.73 0-1.226-.335-1.604-.581-.388-.253-.658-.419-1.057-.419-.403 0-.686.168-1.081.42-.38.244-.881.58-1.592.58-.713 0-1.18-.325-1.543-.563-.358-.235-.65-.414-1.124-.436-.831.022-1.648.325-2.354.89a.5.5 0 0 1-.625-.782c.871-.696 1.905-1.086 2.975-1.109h.031Z"/></g><defs><clipPath id="docx-caa"><path fill="#fff" d="M0 0h159v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 159 2" id="docx-icon-line__clip_cell-8" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cba)" fill="#000"><path d="M0 0h24v2H0zM45 0h24v2H45zM90 0h24v2H90zM135 0h24v2h-24z"/></g><defs><clipPath id="docx-cba"><path fill="#fff" d="M0 0h159v2H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 160 3" id="docx-icon-line__clip_cell-9" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cca)" fill="#000"><path d="M10 0v3H0V0h10ZM18 0v3h-4V0h4ZM32 0v3H22V0h10ZM40 0v3h-4V0h4ZM54 0v3H44V0h10ZM62 0v3h-4V0h4ZM76 0v3H66V0h10ZM84 0v3h-4V0h4ZM98 0v3H88V0h10ZM106 0v3h-4V0h4ZM120 0v3h-10V0h10ZM128 0v3h-4V0h4ZM142 0v3h-10V0h10ZM150 0v3h-4V0h4ZM160 0v3h-6V0h6Z"/></g><defs><clipPath id="docx-cca"><path fill="#fff" d="M0 0h160v3H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-more_16" xmlns="http://www.w3.org/2000/svg"><circle cx="4" cy="8" r="1" fill="#757575"/><circle cx="8" cy="8" r="1" fill="#757575"/><circle cx="12" cy="8" r="1" fill="#757575"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-other_arrow_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cla)" stroke="#fff" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12.667 3.333 8 8 3.333M12.667 8H3.333"/></g><defs><clipPath id="docx-cla"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 96 96" id="docx-icon-others_404_96__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-cma)" stroke="#ACACAC" stroke-linecap="round" stroke-linejoin="round"><path d="M60 8H24a8 8 0 0 0-8 8v64a8 8 0 0 0 8 8h48a8 8 0 0 0 8-8V28L60 8Z" stroke-width="4"/><path d="M57 8v15a8 8 0 0 0 8 8h15" stroke-width="4"/><path d="M58 50 38 70M38 50l20 20" stroke-width="6"/></g><defs><clipPath id="docx-cma"><path fill="#fff" d="M0 0h96v96H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-resolve_16" xmlns="http://www.w3.org/2000/svg"><path d="M14.5 8a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z" stroke="currentColor"/><path d="m4 7.95 2.828 2.828 4.95-4.95" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-ribbon_word_copy_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dea)" stroke-linecap="round"><path d="M6.5 8.5v5a2 2 0 0 0 2 2h5a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2Z" stroke="#333"/><path d="M9.5 4.5v-2a2 2 0 0 0-2-2h-5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h2" stroke="#0061CE" stroke-linejoin="round"/></g><defs><clipPath id="docx-dea"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-ribbon_word_cut_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-dga)"><circle cx="3.5" cy="12.5" r="3" stroke="#0061CE"/><circle cx="12.5" cy="12.5" r="3" stroke="#0061CE"/><path d="M13.873.833a.5.5 0 1 0-.746-.666L13.5.5l.373.333Zm-11-.666a.5.5 0 1 0-.746.666L2.5.5l.373-.333ZM5 10l.373.333 8.5-9.5L13.5.5l-.373-.333-8.5 9.5L5 10Zm6 0 .373-.333-8.5-9.5L2.5.5l-.373.333 8.5 9.5L11 10Z" fill="#333"/></g><defs><clipPath id="docx-dga"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 48 44" id="docx-icon-square" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="44" rx="2" fill="#fff"/><path d="M8 8h32M8 15h3.765M36.235 15H40M8 22.002h3.765M36.235 22.002H40M8 29.002h3.765M36.235 29.002H40M8 36h32" stroke-linecap="round" stroke="#757575"/><path d="M13.647 28.2c0-3.316 1.09-6.496 3.032-8.84C18.621 17.016 21.254 15.7 24 15.7c2.747 0 5.38 1.317 7.322 3.661 1.941 2.344 3.032 5.524 3.032 8.84h-4.141c0-1.99-.655-3.898-1.82-5.304-1.165-1.407-2.745-2.197-4.392-2.197-1.648 0-3.227.79-4.392 2.197-1.165 1.406-1.82 3.314-1.82 5.303h-4.141Z" fill="#0061CE"/><path d="M29.73 28.707v-.508c0-1.875-.616-3.661-1.7-4.969-1.08-1.306-2.532-2.023-4.03-2.023-1.498 0-2.95.718-4.03 2.023-1.084 1.308-1.702 3.095-1.702 4.97v.507h-5.101v-.508c0-3.43 1.127-6.73 3.15-9.173C18.343 16.58 21.105 15.19 24 15.19c2.895 0 5.656 1.39 7.682 3.835 2.023 2.443 3.151 5.743 3.151 9.173v.508h-5.102Zm4.132-1.016c-.105-3.015-1.142-5.87-2.903-7.997-1.858-2.243-4.363-3.487-6.959-3.487-2.596 0-5.101 1.244-6.96 3.487-1.76 2.127-2.797 4.982-2.902 7.997h3.185c.102-1.92.777-3.746 1.923-5.13 1.248-1.507 2.957-2.37 4.754-2.37 1.797 0 3.505.863 4.753 2.37 1.146 1.384 1.822 3.21 1.924 5.13h3.185Z" fill="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-statusbar_align_width_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-faa)" stroke="#333" stroke-linecap="round"><path d="M2.5 8.5V1A.5.5 0 0 1 3 .5h10a.5.5 0 0 1 .5.5v7.5" stroke-linejoin="round"/><path d="m2.5 10.5-2 2 2 2M13.5 10.5l2 2-2 2M1.5 12.5h13"/><path d="M5.5 3.5h5m-5 3h3" stroke-linejoin="round"/></g><defs><clipPath id="docx-faa"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-statusbar_continuous_side_by_side_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fba)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 3.5h2m-2 3h2m-10 0h2m-4 8v-3h6v3m-4 0h2m4 0v-3h6v3m-4 0h2M.5.5h6v9h-6v-9Zm8 0h6v9h-6v-9ZM2.5 3.5h2"/></g><defs><clipPath id="docx-fba"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-statusbar_full_screen_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fca)"><path d="m5.5 5.5-4-4m0 3v-3h3m10 3v-3h-3m3 0-4 4m0 5 4 4m-3 0h3v-3m-13 0v3h3m-3 0 4-4" stroke="#333" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="docx-fca"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-statusbar_one_page_16__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fda)" stroke="#333" stroke-linecap="round" stroke-linejoin="round"><path d="M14 .5H2a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 .5.5h12a.5.5 0 0 0 .5-.5V1a.5.5 0 0 0-.5-.5ZM4.5 4.5h7m-7 3h5"/></g><defs><clipPath id="docx-fda"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 48 44" id="docx-icon-through" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="44" rx="2" fill="#fff"/><path d="M8 8h32M8 15h10.353M29.647 15H40M8 22.002h4.235M35.765 22.002H40M8 29.002h3.294M22.118 29.002h3.764M36.706 29.002H40M8 36h32" stroke-linecap="round" stroke="#757575"/><path d="M13.647 28.2c0-3.316 1.09-6.496 3.032-8.84C18.621 17.016 21.254 15.7 24 15.7c2.747 0 5.38 1.317 7.322 3.661 1.941 2.344 3.032 5.524 3.032 8.84h-4.141c0-1.99-.655-3.898-1.82-5.304-1.165-1.407-2.745-2.197-4.392-2.197-1.648 0-3.227.79-4.392 2.197-1.165 1.406-1.82 3.314-1.82 5.303h-4.141Z" fill="#0061CE"/><path d="M29.73 28.707v-.508c0-1.875-.616-3.661-1.7-4.969-1.08-1.306-2.532-2.023-4.03-2.023-1.498 0-2.95.718-4.03 2.023-1.084 1.308-1.702 3.095-1.702 4.97v.507h-5.101v-.508c0-3.43 1.127-6.73 3.15-9.173C18.343 16.58 21.105 15.19 24 15.19c2.895 0 5.656 1.39 7.682 3.835 2.023 2.443 3.151 5.743 3.151 9.173v.508h-5.102Zm4.132-1.016c-.105-3.015-1.142-5.87-2.903-7.997-1.858-2.243-4.363-3.487-6.959-3.487-2.596 0-5.101 1.244-6.96 3.487-1.76 2.127-2.797 4.982-2.902 7.997h3.185c.102-1.92.777-3.746 1.923-5.13 1.248-1.507 2.957-2.37 4.754-2.37 1.797 0 3.505.863 4.753 2.37 1.146 1.384 1.822 3.21 1.924 5.13h3.185Z" fill="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 48 44" id="docx-icon-tight" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="44" rx="2" fill="#fff"/><path d="M8 8h32M8 15h10.353M29.647 15H40M8 22.002h4.235M35.765 22.002H40M8 29.002h3.294M36.706 29.002H40M8 36h32" stroke-linecap="round" stroke="#757575"/><path d="M13.647 28.2c0-3.316 1.09-6.496 3.032-8.84C18.621 17.016 21.254 15.7 24 15.7c2.747 0 5.38 1.317 7.322 3.661 1.941 2.344 3.032 5.524 3.032 8.84h-4.141c0-1.99-.655-3.898-1.82-5.304-1.165-1.407-2.745-2.197-4.392-2.197-1.648 0-3.227.79-4.392 2.197-1.165 1.406-1.82 3.314-1.82 5.303h-4.141Z" fill="#0061CE"/><path d="M29.73 28.707v-.508c0-1.875-.616-3.661-1.7-4.969-1.08-1.306-2.532-2.023-4.03-2.023-1.498 0-2.95.718-4.03 2.023-1.084 1.308-1.702 3.095-1.702 4.97v.507h-5.101v-.508c0-3.43 1.127-6.73 3.15-9.173C18.343 16.58 21.105 15.19 24 15.19c2.895 0 5.656 1.39 7.682 3.835 2.023 2.443 3.151 5.743 3.151 9.173v.508h-5.102Zm4.132-1.016c-.105-3.015-1.142-5.87-2.903-7.997-1.858-2.243-4.363-3.487-6.959-3.487-2.596 0-5.101 1.244-6.96 3.487-1.76 2.127-2.797 4.982-2.902 7.997h3.185c.102-1.92.777-3.746 1.923-5.13 1.248-1.507 2.957-2.37 4.754-2.37 1.797 0 3.505.863 4.753 2.37 1.146 1.384 1.822 3.21 1.924 5.13h3.185Z" fill="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 48 44" id="docx-icon-topAndBottom" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="44" rx="2" fill="#fff"/><path d="M8 8h32M8 36h32" stroke-linecap="round" stroke="#757575"/><path d="M13.647 28.2c0-3.316 1.09-6.496 3.032-8.84C18.621 17.016 21.254 15.7 24 15.7c2.747 0 5.38 1.317 7.322 3.661 1.941 2.344 3.032 5.524 3.032 8.84h-4.141c0-1.99-.655-3.898-1.82-5.304-1.165-1.407-2.745-2.197-4.392-2.197-1.648 0-3.227.79-4.392 2.197-1.165 1.406-1.82 3.314-1.82 5.303h-4.141Z" fill="#0061CE"/><path d="M29.731 28.707v-.508c0-1.875-.617-3.661-1.7-4.969-1.081-1.306-2.533-2.023-4.031-2.023-1.498 0-2.95.718-4.03 2.023-1.084 1.308-1.702 3.095-1.702 4.97v.507h-5.101v-.508c0-3.43 1.127-6.73 3.15-9.173C18.343 16.58 21.105 15.19 24 15.19c2.895 0 5.657 1.39 7.682 3.835 2.023 2.443 3.151 5.743 3.151 9.173v.508h-5.102Zm4.131-1.016c-.105-3.015-1.142-5.87-2.903-7.997-1.858-2.243-4.363-3.487-6.959-3.487-2.596 0-5.101 1.244-6.96 3.487-1.76 2.127-2.797 4.982-2.902 7.997h3.185c.102-1.92.777-3.746 1.923-5.13 1.248-1.507 2.957-2.37 4.754-2.37 1.797 0 3.505.863 4.753 2.37 1.146 1.384 1.822 3.21 1.924 5.13h3.185Z" fill="#0061CE"/></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-verticalTextBox_16" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fja)"><path fill="#333" d="M0 0h2v2H0zM14 0h2v2h-2zM0 14h2v2H0zM14 14h2v2h-2z"/><path d="M4.5 3.5 11 6 4.5 8.5m2-4v3" stroke-linecap="round" stroke-linejoin="round" stroke="#333"/><path d="M3 1.5h10" stroke="#333"/><path d="M6.5 10.5v2M9.5 10.5v2" stroke-linecap="round" stroke="#0061CE"/><path d="M3 14.5h10M.5 3v10M15.5 3v10" stroke="#333"/></g><defs><clipPath id="docx-fja"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 16 16" id="docx-icon-width_16" xmlns="http://www.w3.org/2000/svg"><rect x=".5" y="4.5" width="15" height="10" rx=".5" stroke="#333"/><path stroke-linecap="round" stroke="#333" d="M15.5.5v2M.5.5v2"/><path stroke="#333" d="M15 1.5H1"/></symbol><symbol fill="none" viewBox="0 0 8 4" id="docx-icon-word_vector_down__clip_cell" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fma)" stroke-linecap="round"><path d="M8 0 4 4 0 0" stroke="#666"/><path d="M8 0 4 4 0 0" stroke="#000" stroke-opacity=".2"/><path d="M8 0 4 4 0 0" stroke="#000" stroke-opacity=".2"/><path d="M8 0 4 4 0 0" stroke="#000" stroke-opacity=".2"/><path d="M8 0 4 4 0 0" stroke="#000" stroke-opacity=".2"/></g><defs><clipPath id="docx-fma"><path fill="#fff" d="M0 0h8v4H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 8 4" id="docx-icon-word_vector_down__clip_cell-1" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fla)" stroke-linecap="round"><path d="M8 4 4 0 0 4" stroke="#666"/><path d="M8 4 4 0 0 4" stroke="#000" stroke-opacity=".2"/><path d="M8 4 4 0 0 4" stroke="#000" stroke-opacity=".2"/><path d="M8 4 4 0 0 4" stroke="#000" stroke-opacity=".2"/><path d="M8 4 4 0 0 4" stroke="#000" stroke-opacity=".2"/></g><defs><clipPath id="docx-fla"><path fill="#fff" d="M0 0h8v4H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 10 8" id="docx-icon-word_vector_down_open" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#docx-fna)" stroke-linecap="round"><path d="M9 3 5 7 1 3" stroke="#666"/><path d="M9 3 5 7 1 3" stroke="#000" stroke-opacity=".2"/><path d="M9 3 5 7 1 3" stroke="#000" stroke-opacity=".2"/><path d="M9 3 5 7 1 3" stroke="#000" stroke-opacity=".2"/><path d="M9 3 5 7 1 3" stroke="#000" stroke-opacity=".2"/><path d="M1.5.5h7" stroke="#333"/></g><defs><clipPath id="docx-fna"><path fill="#fff" d="M0 0h10v8H0z"/></clipPath></defs></symbol><symbol fill="none" viewBox="0 0 6 3" id="docx-icon-多边形_40" xmlns="http://www.w3.org/2000/svg"><path d="M3 3 0 0h6L3 3Z" fill="#666"/><path d="M3 3 0 0h6L3 3Z" fill="#000" fill-opacity=".2"/><path d="M3 3 0 0h6L3 3Z" fill="#000" fill-opacity=".2"/><path d="M3 3 0 0h6L3 3Z" fill="#000" fill-opacity=".2"/><path d="M3 3 0 0h6L3 3Z" fill="#000" fill-opacity=".2"/></symbol><symbol fill="none" viewBox="0 0 6 3" id="docx-icon-多边形_41" xmlns="http://www.w3.org/2000/svg"><path d="M3 0 0 3h6L3 0Z" fill="#666"/><path d="M3 0 0 3h6L3 0Z" fill="#000" fill-opacity=".2"/><path d="M3 0 0 3h6L3 0Z" fill="#000" fill-opacity=".2"/><path d="M3 0 0 3h6L3 0Z" fill="#000" fill-opacity=".2"/><path d="M3 0 0 3h6L3 0Z" fill="#000" fill-opacity=".2"/></symbol></svg>';
function _0(e) {
  Ul("common", Qo), Ul("docx", J0);
  let t = Sr(e);
  const l = Go(Y0);
  return l.use(qo({ appName: "docx" })), l.use(t), li(t), { app: l };
}
class $0 extends Yo {
  get Document() {
    return this.getAPIComponent("Document");
  }
  get Paragraph() {
    return this.getAPIComponent("Paragraph");
  }
  get Table() {
    return this.getAPIComponent("Table");
  }
  get UndoRedo() {
    return this.getAPIComponent("UndoRedo");
  }
  get Selection() {
    return this.getAPIComponent("Selection");
  }
  get Finder() {
    return this.getAPIComponent("Finder");
  }
  get Styles() {
    return this.getAPIComponent("Styles");
  }
  get Outline() {
    return this.getAPIComponent("Outline");
  }
  get Thumbnail() {
    return this.getAPIComponent("Thumbnail");
  }
  get List() {
    return this.getAPIComponent("List");
  }
  get Comments() {
    return this.getAPIComponent("Comments");
  }
  get Revisions() {
    return this.getAPIComponent("Revisions");
  }
}
class ec extends $0 {
}
class tc extends ec {
  constructor() {
    super();
    et(this, "uploadImageHandler");
  }
  openFile() {
    return this.Document.callFun("openFile");
  }
  setUploadImageHandler(l) {
    this.uploadImageHandler = l;
  }
  uploadLocalImage(l) {
    var a;
    return (a = this.uploadImageHandler) == null ? void 0 : a.call(this, l);
  }
  async doExport(l) {
    switch (l) {
      case "exportDocument":
        await this.Document.callFun("exportDocument");
        break;
      case "exportPDF":
        await this.Document.callFun("exportPdf");
        break;
    }
  }
  copy() {
    return this.Document.callFun("copy");
  }
  paste() {
    return this.Document.callFun("paste");
  }
  undo() {
    this.UndoRedo.callFun("undo");
  }
  redo() {
    this.UndoRedo.callFun("redo");
  }
  canUndo() {
    return this.UndoRedo.callFun("canUndo");
  }
  canRedo() {
    return this.UndoRedo.callFun("canRedo");
  }
  setBold(l = !0) {
    this.Paragraph.callFun("setBold", l);
  }
  setItalic(l = !0) {
    this.Paragraph.callFun("setItalic", l);
  }
  setUnderline(l) {
    this.Paragraph.callFun("setUnderlineStyle", l);
  }
  setUnderlineColor(l) {
    const a = this.resolveColor(l);
    this.Paragraph.callFun("setUnderlineColor", a);
  }
  setStrikeThrough(l = !0) {
    this.Paragraph.callFun("setStrikeThrough", l);
  }
  setFontSize(l) {
    this.Paragraph.callFun("setFontSize", l), this.focusEditor();
  }
  decreaseIndent() {
    return this.Paragraph.callFun("decreaseIndent");
  }
  increaseIndent() {
    return this.Paragraph.callFun("increaseIndent");
  }
  decreaseFontSize() {
    return this.Paragraph.callFun("decreaseFontSize");
  }
  increaseFontSize() {
    return this.Paragraph.callFun("increaseFontSize");
  }
  changeCase(l) {
    return l == "sentenceCase" ? this.Paragraph.callFun("capitalizeFirstLetterOfEachSentence", l) : l == "lowercase" ? this.Paragraph.callFun("toLowerCase", l) : l == "uppercase" ? this.Paragraph.callFun("toUpperCase", l) : l == "capitalizeEachWord" ? this.Paragraph.callFun("capitalizeFirstLetterOfEachWord", l) : l == "toggleCase" ? this.Paragraph.callFun("switchCase", l) : l == "halfWidth" ? this.Paragraph.callFun("toHalfWidth", l) : l == "fullWidth" ? this.Paragraph.callFun("toFullWidth", l) : this.Paragraph.callFun("changeCase", l);
  }
  setSuperscript(l) {
    return this.Paragraph.callFun("setSuperscript", l);
  }
  setSubscript(l) {
    return this.Paragraph.callFun("setSubscript", l);
  }
  setTextHighlight(l) {
    return l === "noFill" && (l = "none"), this.Paragraph.callFun("setTextHighlight", l);
  }
  setCharacterShading(l = !0) {
    this.Paragraph.callFun("setCharacterShading", l);
  }
  getUnderlineStyleOptions() {
    return this.Paragraph.callFun("getUnderlineStyleOptions");
  }
  applyFontSettings(l) {
    return this.Paragraph.callFun("applyFontSettings", l);
  }
  getOriParagraphSettings() {
    return this.Paragraph.callFun("getParaPropertyDialogSettings");
  }
  getTableStyleCheckStatus() {
    let l = this.Table.callFun("getTableStyleCheckStatus");
    return l.bandedRow = !l.noHBand, l.bandedCol = !l.noVBand, l;
  }
  setListType(l) {
    switch (l) {
      case "bullet":
        return this.Paragraph.callFun("setBulletList");
      case "num":
        return this.Paragraph.callFun("setNumberedList");
    }
  }
  setTableStyleCheckStatus(l) {
    return l.noHBand = l.bandedRow != null ? !l.bandedRow : void 0, l.noVBand = l.bandedCol != null ? !l.bandedCol : void 0, this.Table.callFun("setTableStyleCheckStatus", l);
  }
  applyParagraphSettings(l) {
    return this.Paragraph.callFun("applyParagraphSettings", l);
  }
  updateVisibleArea() {
    return this.Document.callFun("updateVisibleArea");
  }
  setFontColor(l) {
    const a = this.resolveColor(l);
    this.Paragraph.callFun("setFontColor", a);
  }
  setParagraphShading(l) {
    if (l == null)
      return this.Paragraph.callFun("clearParaShading");
    const a = this.resolveColor(l.color);
    return this.Paragraph.callFun("setParaShading", a, l.isInTable);
  }
  setParagraphBorder(l) {
    return this.Paragraph.callFun("setParagraphBorder", l.type, l.isInTable);
  }
  simplifiedToTraditional() {
  }
  documentEncryption() {
  }
  setTableShading(l) {
    if (l == null)
      return this.Table.callFun("clearTableShading");
    const a = this.resolveColor(l);
    return this.Table.callFun("setTableShading", a);
  }
  setTableBorder(l) {
    return this.Table.callFun("setTableBorder", l);
  }
  getStyles(l, a, i) {
    return this.Paragraph.callFun("getParagraphStyles", l, a, i);
  }
  applyStyle(l) {
    return this.Paragraph.callFun("setStyleListStyle", l);
  }
  clearStyle() {
    return this.Paragraph.callFun("clearStyleListStyle");
  }
  getTableStyles(l, a) {
    return this.Table.callFun("getTableStyles", l, a);
  }
  applyTableStyle(l) {
    return this.Table.callFun("applyTableStyle", l);
  }
  clearTableStyle() {
    return this.Table.callFun("clearTableStyle");
  }
  setFontName(l) {
    this.Paragraph.callFun("setFontName", l), this.focusEditor();
  }
  toParagraphAlignment(l) {
    switch (l) {
      case "left":
        return "Left";
      case "center":
        return "Centered";
      case "right":
        return "Right";
      case "justify":
        return "Justified";
      case "distribute":
        return "Distributed";
      default:
        return l;
    }
  }
  setParaAlignHorizontal(l) {
    this.Paragraph.callFun("setAlignment", this.toParagraphAlignment(l));
  }
  setDefaultBullet() {
    return this.List.callFun("applyDefaultBullet");
  }
  setBullet(l, a) {
    this.setTemplateList(l, a);
  }
  setTemplateList(l, a) {
    return a === void 0 ? this.List.callFun("clearList", l) : this.List.callFun("applyListTemplate", l, a);
  }
  setDefaultNumbering() {
    return this.List.callFun("applyDefaultNumbering");
  }
  setNumbering(l, a) {
    this.setTemplateList(l, a);
  }
  getBulletList(l, a) {
    return this.List.callFun("getBulletsList", l, a);
  }
  getNumberingList(l, a) {
    return this.List.callFun("getNumberingList", l, a);
  }
  getMultilevelList(l, a) {
    return this.List.callFun("getMultilevelList", l, a);
  }
  setMultilevelList(l, a) {
    this.setTemplateList(l, a);
  }
  insertTable(l) {
    const { rows: a, cols: i } = l;
    this.Table.callFun("insertTable", a, i);
  }
  toBreakType(l) {
    switch (l) {
      case "pageSeparator":
        return "Page";
      case "nextPage":
        return "SectionNext";
      case "continuousPage":
        return "SectionContinuous";
      case "evenPage":
        return "SectionEven";
      case "oddPage":
        return "SectionOdd";
      case "columnSeparator":
        return "Column";
      default:
        return l;
    }
  }
  insertSeparator(l) {
    return this.Selection.callFun("insertBreak", this.toBreakType(l));
  }
  getCurrentPagePosition() {
    return this.Document.callFun("getCurrentPagePosition");
  }
  goToPage(l) {
    return this.Document.callFun("goToPage", l || 1);
  }
  switchPageView(l) {
    return this.Document.callFun("setPageView", l || "single");
  }
  setZoom(l) {
    this.Document.callFun("setZoom", l);
  }
  editHeader(l) {
    this.Document.callFun("editHeader", l);
  }
  editFooter(l) {
    this.Document.callFun("editFooter", l);
  }
  gotoFootnote(l) {
    this.Document.callFun("gotoFootnote", l);
  }
  gotoEndnote(l) {
    this.Document.callFun("gotoEndnote", l);
  }
  setTrackChange(l) {
    this.Document.callFun("setTrackChange", l);
  }
  getTrackChange() {
    return this.Document.callFun("getTrackChange");
  }
  setRevisionDisplayMode(l) {
    this.Document.callFun("setRevisionDisplayMode", l);
  }
  getRevisionDisplayMode() {
    return this.Document.callFun("getRevisionDisplayMode");
  }
  getZoom() {
    return this.Document.callFun("getZoom");
  }
  setParaSymbolParagraphMarks(l) {
    this.Document.callFun("setShowParagraphMarks", l);
  }
  getParaSymbolParagraphMarks() {
    return this.Document.callFun("getShowParagraphMarks");
  }
  setParaSymbolPageBreak(l) {
    this.Document.callFun("setShowPageBreak", l);
  }
  getParaSymbolPageBreak() {
    return this.Document.callFun("getShowPageBreak");
  }
  setParaSymbolSectionBreak(l) {
    this.Document.callFun("setShowSectionBreak", l);
  }
  getParaSymbolSectionBreak() {
    return this.Document.callFun("getShowSectionBreak");
  }
  getSearchSelectedWord() {
    return this.Finder.callFun("getSelectText");
  }
  searchWord(l) {
    this.Finder.callFun("search", l);
  }
  searchNext() {
    this.Finder.callFun("selectNext");
  }
  searchPrevious() {
    this.Finder.callFun("selectPrevious");
  }
  searchStatusInfo() {
    return this.Finder.callFun("getSearchStatus");
  }
  focusEditor() {
    return this.Document.callFun("focusEditor");
  }
  getOutlineTree() {
    return this.Outline.callFun("getOutlineTree");
  }
  goto(l) {
    this.Outline.callFun("goto", l);
  }
  actionOutlineTreeMenuItem(l, a) {
    switch (l) {
      case "promote":
        this.Outline.callFun("promote", a);
        break;
      case "demote":
        this.Outline.callFun("demote", a);
        break;
      case "delete":
        this.Outline.callFun("goto", a), this.Outline.callFun("remove", a);
        break;
      case "insertSameLevelBefore":
        this.Outline.callFun("goto", a), this.Outline.callFun("insertSameLevelBefore", a);
        break;
      case "insertSameLevelAfter":
        this.Outline.callFun("goto", a), this.Outline.callFun("insertSameLevelAfter", a);
        break;
      case "insertNextLevelAfter":
        this.Outline.callFun("goto", a), this.Outline.callFun("insertNextLevelAfter", a);
        break;
    }
  }
  // 获取页面列表
  getPages() {
    return this.Thumbnail.callFun("getPages");
  }
  // 准备缩略图列表
  async prepareThumbnails(l, a, i) {
    return this.Thumbnail.callFun("prepareThumbnails", l, a, i);
  }
  // 获取页面缩略图
  getThumbnail(l) {
    return this.Thumbnail.callFun("getThumbnail", l);
  }
  // 选中缩略图
  selectThumbnail(l) {
    this.Thumbnail.callFun("gotoPage", l);
  }
  setRuler(l) {
    this.Document.callFun("setRulerVisible", l);
  }
  getRulerVisible() {
    return this.Document.callFun("getRulerVisible");
  }
  isTable() {
    return this.Table.callFun("isInTable");
  }
  setTableAutoLayout(l = !0) {
    this.Table.callFun("setTableAutoLayout", l);
  }
  showTableDashedGrid(l = !0) {
    this.Table.callFun("showTableDashedGrid", l);
  }
  tableDeleteOperations(l) {
    let a = l.cmd, i = l.deleteType;
    if (a == "deleteCells" && (i == "shiftCellsLeft" || i == "shiftCellsUp")) {
      if (i == "shiftCellsLeft")
        return this.Table.callFun("removeCellShiftRightCellsLeft");
      if (i == "shiftCellsUp")
        return this.Table.callFun("removeCellShiftBelowCellsUp");
    }
    if (a == "deleteColumns" || i == "deleteEntireColumn")
      return this.Table.callFun("deleteColumns");
    if (a == "deleteRows" || i == "deleteEntireRow")
      return this.Table.callFun("deleteRows");
    if (a == "deleteTable")
      return this.Table.callFun("delete");
  }
  tableInsertOperations(l) {
    let a = l.cmd, i = l.insertType;
    if (a == "insertCells" && (i == "shiftCellsRight" || i == "shiftCellsDown")) {
      if (i == "shiftCellsRight")
        return this.Table.callFun("insertCellShiftActiveCellsRight");
      if (i == "shiftCellsDown")
        return this.Table.callFun("insertCellShiftActiveCellsDown");
    }
    if (a == "above" || i == "insertEntireRow")
      return this.Table.callFun("addRows", "Before");
    if (a == "below")
      return this.Table.callFun("addRows", "End");
    if (a == "left" || i == "insertEntireColumn")
      return this.Table.callFun("addColumns", "Left");
    if (a == "right")
      return this.Table.callFun("addColumns", "End");
  }
  mergeCells() {
    return this.Table.callFun("mergeCells");
  }
  splitTable(l) {
    switch (l) {
      case "row":
        this.Table.callFun("splitTableWithRow");
        break;
      case "col":
        this.Table.callFun("splitTableWithColumn");
        break;
    }
  }
  splitCells(l) {
    const { rows: a, cols: i, splitBeforeMerge: o } = l;
    this.Table.callFun("splitCell", a, i, o);
  }
  autoFit(l) {
    switch (l) {
      case "windows":
        this.Table.callFun("tableAdjustByWindow");
        break;
      case "contents":
        this.Table.callFun("tableAdjustByContent");
        break;
      case "transpose":
        break;
      case "fixedColumnWidth":
        this.Table.callFun("setTableFixedColumnWidth");
        break;
      case "distributeRows":
        this.Table.callFun("distributeRows");
        break;
      case "distributeCols":
        this.Table.callFun("distributeColumns");
        break;
    }
  }
  setCellWidth(l) {
    this.Table.callFun("setCellWidth", l);
  }
  setCellHeight(l) {
    this.Table.callFun("setCellHeight", l);
  }
  setCellAlignVertical(l) {
    this.Table.callFun("setCellAlign", l);
  }
  // 设置表格边距, 无值为undefined
  setTableTcMar(l, a, i, o) {
    this.Table.setTableTcMar(l, a, i, o);
  }
  setTableCellSpacing(l) {
    this.Table.setTableCellSpacing(l);
  }
  tableSelect(l) {
    switch (l) {
      case "cell":
        this.Table.callFun("selectWholeCell");
        break;
      case "column":
        this.Table.callFun("selectWholeColumn");
        break;
      case "row":
        this.Table.callFun("selectWholeRow");
        break;
      case "table":
        this.Table.callFun("selectWholeTable");
        break;
    }
  }
  doTableOperation(l) {
    const { action: a } = l;
    switch (a) {
      case "delTable":
        this.Table.callFun("delete");
        break;
      case "insRow":
        this.Table.callFun("addRows");
        break;
      case "insCol":
        this.Table.callFun("addColumns");
        break;
      case "delRow":
        this.Table.callFun("deleteRows");
        break;
      case "delCol":
        this.Table.callFun("deleteColumns");
        break;
    }
  }
  doTableCellOperation(l) {
    const { action: a } = l;
    switch (a) {
      case "mergeCell":
        this.Table.callFun("mergeCells");
        break;
      case "unmergeCell":
        this.Table.callFun("unmergeCells");
        break;
    }
  }
  doPaperOrientationAction(l) {
    this.Document.callFun("setPageOrientation", l === "paperHorizontal" ? "Landscape" : "Portrait");
  }
  doPaperSizeAction(l) {
    typeof l == "string" && (l = ZA(l)), l && this.Document.callFun("setPageSize", l.width, l.height);
  }
  setLineSpace(l) {
    this.Paragraph.callFun("setLineSpacing", l);
  }
  cut() {
    return this.Document.callFun("cut");
  }
  delete() {
    this.Paragraph.callFun("deleteDrawing");
  }
  startFormatBrush(l = !1) {
    l ? this.Document.callFun("activeFormatPainterMultiple") : this.Document.callFun("activeFormatPainterOnce");
  }
  clearFormatBrush() {
    this.Document.callFun("deactiveFormatPainter");
  }
  setCharacterBorder(l = !0) {
    return this.Paragraph.callFun("setCharacterBorder");
  }
  clearFormatting() {
    return this.Paragraph.callFun("clearFormatting");
  }
  // 修订
  setShowMarkUpType(l) {
  }
  getRevisionShowIns() {
    return this.Revisions.callFun("getRevisionShowIns");
  }
  setRevisionShowIns(l) {
    this.Revisions.callFun("setRevisionShowIns", l);
  }
  getRevisionShowDel() {
    return this.Revisions.callFun("getRevisionShowDel");
  }
  setRevisionShowDel(l) {
    this.Revisions.callFun("setRevisionShowDel", l);
  }
  getRevisionShowFormat() {
    return this.Revisions.callFun("getRevisionShowFormat");
  }
  setRevisionShowFormat(l) {
    this.Revisions.callFun("setRevisionShowFormat", l);
  }
  getRevisionShowInBallon() {
    return this.Revisions.callFun("getRevisionShowInBalloon");
  }
  setRevisionShowInBallon(l) {
    this.Revisions.callFun("setRevisionShowInBalloon", l);
  }
  acceptChange(l) {
    return this.Revisions.callFun("acceptChange", l);
  }
  rejectChange(l) {
    return this.Revisions.callFun("rejectChange", l);
  }
  setFilterRevisionAuthors(l = "all") {
    this.Revisions.callFun("setShowRevisionAuthors", l);
  }
  getFilterRevisionAuthors() {
    return this.Revisions.callFun("getShowRevisionAuthors");
  }
  getAllRevisionAuthors() {
    return this.Revisions.callFun("getAllRevisionAuthors");
  }
  setShowRevisionTime(l, a) {
    this.Revisions.callFun("setShowRevisionTime", l, a);
  }
  getShowRevisionTime() {
    return this.Revisions.callFun("getShowRevisionTime");
  }
  setShowRevisionAuthorsAndTime(l = "all", a, i) {
    this.Revisions.callFun("setShowRevisionAuthorsAndTime", l, a, i);
  }
  clearShowRevisionTime() {
    return this.Revisions.callFun("clearShowRevisionTime");
  }
  nextChange() {
    return this.Revisions.callFun("next");
  }
  previousChange() {
    return this.Revisions.callFun("previous");
  }
  firstChange() {
    return this.Revisions.callFun("firstChange");
  }
  // 批注
  // 获取用户列表
  getCommentsAuthors() {
    return this.Comments.callFun("getCommentsAuthors");
  }
  setShowAuthors(l) {
    this.Comments.callFun("setShowAuthors", l);
  }
  getShowAuthors() {
    return this.Comments.callFun("getShowAuthors");
  }
  getCurrentUser() {
    return this.Comments.callFun("getCurrentUser");
  }
  addShowCurrentUser() {
    let l = this.getShowAuthors(), a = this.getCurrentUser();
    l.indexOf(a.id) < 0 && (l.push(a.id), this.setShowAuthors(l));
  }
  setShowCommentsTimeRange(l, a) {
    this.Comments.callFun("setShowTimeRange", { startTime: l, endTime: a });
  }
  getCommentsTimeRange() {
    return this.Comments.callFun("getCommentsTimeRange");
  }
  // 是否显示批注高亮
  setShowCommentsHighlight(l) {
    this.Comments.callFun("setShowCommentsHighlight", l);
  }
  // 显示浮动评论
  showFloatComments() {
    this.Comments.callFun("showFloatComments");
  }
  // 隐藏浮动评论
  hideFloatComments() {
    this.Comments.callFun("hideFloatComments");
  }
  // 获取页面评论
  getPageComments(l) {
    return this.Comments.callFun("getPageComments", l);
  }
  insertComment(l) {
    return this.Comments.callFun("addComment", l);
  }
  editComment(l, a) {
    this.Comments.callFun("editComment", l, a);
  }
  // 回复评论
  replyComment(l, a) {
    return this.Comments.callFun("replyComment", l, a);
  }
  previousComment() {
    this.Comments.callFun("selectPrevComment");
  }
  nextComment() {
    this.Comments.callFun("selectNextComment");
  }
  getAllComments() {
    return this.Comments.callFun("getAllComments");
  }
  getComment(l) {
    return this.Comments.callFun("getComment", l);
  }
  // 选中评论范围并跳转
  selectComment(l) {
    this.Comments.callFun("selectComment", l);
  }
  // 是否点赞评论
  setCommentLike(l, a) {
    this.Comments.callFun("setCommentLike", l, a);
  }
  // 是否解决问题
  setCommentDone(l, a) {
    this.Comments.callFun("setCommentDone", l, a);
  }
  // 移除评论
  removeComment(l) {
    this.Comments.callFun("removeComment", l);
  }
  // 移除所有批注
  deleteAllInDocument() {
    this.Comments.callFun("clearAllComments");
  }
  getShowHideCommentDisabled() {
    return !1;
  }
  setShowHideComments(l) {
    this.Comments.callFun("setShowHideComments", l);
  }
  insertPicture() {
    this.Document.callFun("insertImage");
  }
  getShapeTypeList() {
    return this.Document.callFun("getShapeTypeList");
  }
  insertShape(l, a) {
    const i = this.Status, o = i.Constant;
    i.callFun("StartAction", o.InsertShape, l, a);
  }
  insertTextBox(l) {
    const a = this.Status, i = a.Constant;
    a.callFun("StartAction", i.InsertShape, { presetType: l });
  }
}
const lc = {
  namespaced: !0,
  state: () => ({
    hasError: !1,
    isReady: !1,
    connected: !1,
    message: null,
    rawEvent: null,
    fileInfo: { title: "", docId: "" },
    currentPageNum: 0,
    currentPageCnt: 0,
    pageCount: 0,
    recentColors: {
      [n.FontColor]: [],
      [n.UnderlineColor]: [],
      [n.ParagraphShading]: []
    },
    showFindDialog: !1,
    loadingRatio: 0,
    showLoadingProgressBar: !0,
    refreshRightPanel: !1,
    isInTable: !1,
    paraFlag: 0,
    isTextBoxSelectAll: !1,
    tableStyleId: "",
    paraStyleId: "",
    paraLineRule: "",
    refreshTableStylePanel: !1,
    asianFont: "",
    westernFont: "",
    strikeThroughType: 0,
    emphasisMark: "",
    smallCaps: !1,
    allCaps: !1,
    vanish: !1,
    tableAutoLayout: !1,
    tableCanMergeCell: !1,
    tableSplitCellMaxRow: 0,
    tableSplitCellNSelectRow: 0,
    tableSplitCellNSelectCol: 0,
    refreshOutline: !1,
    outlineParaId: "",
    thumbPageIndex: 0,
    thumbnailChange: !1,
    canAddComment: !1,
    hasComment: !1,
    tableSelectAll: !1
  }),
  getters: {
    title: (e) => e.fileInfo.title,
    currentPageNum: (e) => e.currentPageNum,
    currentPageCnt: (e) => e.currentPageCnt,
    pageCount: (e) => e.pageCount,
    recentColors: (e) => (t) => e.recentColors[t],
    showFindDialog: (e) => e.showFindDialog,
    loadingRatio: (e) => e.loadingRatio,
    showLoadingProgressBar: (e) => e.showLoadingProgressBar,
    refreshRightPanel: (e) => e.refreshRightPanel,
    refreshTableStylePanel: (e) => e.refreshTableStylePanel,
    isInTable: (e) => e.isInTable,
    paraFlag: (e) => e.paraFlag,
    isTextBoxSelectAll: (e) => e.isTextBoxSelectAll,
    tableStyleId: (e) => e.tableStyleId,
    paraStyleId: (e) => e.paraStyleId,
    paraLineRule: (e) => e.paraLineRule,
    asianFont: (e) => e.asianFont,
    westernFont: (e) => e.westernFont,
    strikeThroughType: (e) => e.strikeThroughType,
    emphasisMark: (e) => e.emphasisMark,
    smallCaps: (e) => e.smallCaps,
    allCaps: (e) => e.allCaps,
    vanish: (e) => e.vanish,
    tableAutoLayout: (e) => e.tableAutoLayout,
    tableCanMergeCell: (e) => e.tableCanMergeCell,
    tableSplitCellMaxRow: (e) => e.tableSplitCellMaxRow,
    tableSplitCellNSelectRow: (e) => e.tableSplitCellNSelectRow,
    tableSplitCellNSelectCol: (e) => e.tableSplitCellNSelectCol,
    refreshOutline: (e) => e.refreshOutline,
    outlineParaId: (e) => e.outlineParaId,
    thumbPageIndex: (e) => e.thumbPageIndex,
    thumbnailChange: (e) => e.thumbnailChange,
    canAddComment: (e) => e.canAddComment,
    hasComment: (e) => e.hasComment,
    tableSelectAll: (e) => e.tableSelectAll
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
    setCurrentPageNum(e, t) {
      e.currentPageNum = t;
    },
    setCurrentPageCnt(e, t) {
      e.currentPageCnt = t;
    },
    setPageCount(e, t) {
      e.pageCount = t;
    },
    addRecentColors(e, t) {
      typeof t.recentColor != "string" && (t.recentColor = t.recentColor.hex);
      let l = t.cmd;
      const a = e.recentColors[l].findIndex(
        (i) => i === t.recentColor
      );
      a !== -1 && e.recentColors[l].splice(a, 1), e.recentColors[l].unshift(t.recentColor), e.recentColors[l].length > 10 && (e.recentColors[l].length = 10);
    },
    setShowFindDialog(e, t) {
      e.showFindDialog = t;
    },
    setLoadingRatio(e, t) {
      e.loadingRatio = t;
    },
    setShowLoadingProgressBar(e, t) {
      e.showLoadingProgressBar = t;
    },
    setRefreshRightPanel(e, t) {
      e.refreshRightPanel = t;
    },
    setRefreshTableStylePanel(e, t) {
      e.refreshTableStylePanel = t;
    },
    setIsInTable(e, t) {
      e.isInTable = t;
    },
    setParaFlag(e, t) {
      e.paraFlag = t;
    },
    setIsTextBoxSelectAll(e, t) {
      e.isTextBoxSelectAll = t;
    },
    setTableStyleId(e, t) {
      e.tableStyleId = t;
    },
    setParaStyleId(e, t) {
      e.paraStyleId = t;
    },
    setParaLineRule(e, t) {
      e.paraLineRule = t;
    },
    setAsianFont(e, t) {
      e.asianFont = t;
    },
    setWesternFont(e, t) {
      e.westernFont = t;
    },
    setStrikeThroughType(e, t) {
      e.strikeThroughType = t;
    },
    setEmphasisMark(e, t) {
      e.emphasisMark = t;
    },
    setSmallCaps(e, t) {
      e.smallCaps = t;
    },
    setAllCaps(e, t) {
      e.allCaps = t;
    },
    setVanish(e, t) {
      e.vanish = t;
    },
    setTableAutoLayout(e, t) {
      e.tableAutoLayout = t;
    },
    setTableCanMergeCell(e, t) {
      e.tableCanMergeCell = t;
    },
    setTableSplitCellMaxRow(e, t) {
      e.tableSplitCellMaxRow = t;
    },
    setTableSplitCellNSelectRow(e, t) {
      e.tableSplitCellNSelectRow = t;
    },
    setTableSplitCellNSelectCol(e, t) {
      e.tableSplitCellNSelectCol = t;
    },
    setRefreshOutline(e, t) {
      e.refreshOutline = t;
    },
    setOutlineParaId(e, t) {
      e.outlineParaId = t;
    },
    setThumbPageIndex(e, t) {
      e.thumbPageIndex = t;
    },
    setThumbnailChange(e, t) {
      e.thumbnailChange = t;
    },
    setCanAddComment(e, t) {
      e.canAddComment = t;
    },
    setHasComment(e, t) {
      e.hasComment = t;
    },
    setTableSelectAll(e, t) {
      e.tableSelectAll = t;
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
function hl() {
  return {
    [n.Copy]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Paste]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Undo]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Redo]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Bold]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.Italic]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.Underline]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.UnderlineColor]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.StrikeThrough]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.FontSize]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.DecreaseIndent]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.IncreaseIndent]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.DecreaseFontSize]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.IncreaseFontSize]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.ChangeCase]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Superscript]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.Subscript]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.TextHighlight]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.CharacterShading]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.FontColor]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.FontName]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.ParaAlignHorizontal]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.Bullet]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.Numbering]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.MultilevelList]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.ParagraphShading]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.ParagraphBorder]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.TableShading]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.TableBorder]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.ApplyStyle]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.ApplyTableStyle]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.ClearTableStyle]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.Color]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "0xFFFFFF" } },
    [n.Zoom]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 100 } },
    [n.Export]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.ExportPDF]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Open]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.GoToPage]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.PagePositionChange]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.PageViewSwitch]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.InsertPicture]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.InsertTextBox]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.GetShapeTypeList]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.InsertShape]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.InsertTable]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.InsertSeparator]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.SearchReplaceWord]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: null } },
    [n.TableOperations]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.TableCellOperations]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.PaperOrientation]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.PaperSize]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.LineSpace]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.ParaSymbol]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: null } },
    [n.TrackChange]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.RevisionDisplayMode]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Cut]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Delete]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.FormatPainter]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.EditHeader]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.EditFooter]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.GotoFootnote]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.GotoEndnote]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.OpenFontSettingsPanel]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.OpenParagraphSettingsPanel]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.ApplyParagraphSettings]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.CharacterBorder]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.ClearFormatting]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.MarkUpStatus]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.ShowMarkUpType]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.AcceptChange]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.RejectChange]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.PreviousChange]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.NextChange]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.SimplifiedToTraditional]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.DocumentEncryption]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.Ruler]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.NavigationPanel]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.ShowTableDashedGrid]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: !1 } },
    [n.TableDeleteOperations]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.TableInsertOperations]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.MergeCells]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.SplitTable]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.SplitCells]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.AutoFit]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.CellWidth]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 0 } },
    [n.CellHeight]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 0 } },
    [n.CellAlignVertical]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.OpenCellMarginsSettingsPanel]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.CellMarginTop]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 0 } },
    [n.CellMarginBottom]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 0 } },
    [n.CellMarginLeft]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 0 } },
    [n.CellMarginRight]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 0 } },
    [n.CellSpacing]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: 0 } },
    [n.TableSelect]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    // 批注
    [n.InsertComment]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.DeleteComment]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.PreviousComment]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.NextComment]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.ShowHideComment]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: "" } },
    [n.UpdateComment]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0, ui: { value: { list: [], users: [], filterData: {} } } },
    // 形状
    [n.RightShapeSetTextBox]: { enabled: !1, running: !1, ui: { value: {} }, disabledView: [], enabledElement: [], special: !0 },
    [n.ShapeFill]: { enabled: !1, running: !1, disabledView: [], enabledElement: [ve.Shape, ve.GroupShape], special: !0 },
    [n.ShapeStroke]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.ShapeGroup]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 },
    [n.ShapeRotate]: { enabled: !1, running: !1, disabledView: [], enabledElement: [ve.Shape, ve.Picture, ve.Connector, ve.GroupAllConnector, ve.GroupShape], special: !0 },
    [n.ShapeAlign]: { enabled: !1, running: !1, disabledView: [], enabledElement: [ve.Shape, ve.Connector, ve.GroupAllConnector, ve.Picture, ve.Table, ve.GroupShape], special: !0 },
    [n.ShapeBringToFront]: { enabled: !1, running: !1, disabledView: [], enabledElement: [ve.Shape, ve.Connector, ve.GroupAllConnector, ve.Picture, ve.Table, ve.SmartArt], special: !0 },
    [n.ShapeSendToBack]: { enabled: !1, running: !1, disabledView: [], enabledElement: [ve.Shape, ve.Connector, ve.GroupAllConnector, ve.Picture, ve.Table, ve.SmartArt], special: !0 },
    [n.ShapeSetWidth]: { enabled: !1, running: !1, ui: { value: "" }, disabledView: [], enabledElement: [ve.Shape, ve.Connector, ve.GroupAllConnector, ve.Picture, ve.Table], special: !0 },
    [n.ShapeSetHeight]: { enabled: !1, running: !1, ui: { value: "" }, disabledView: [], enabledElement: [ve.Shape, ve.Connector, ve.GroupAllConnector, ve.Picture, ve.Table], special: !0 },
    [n.GetShapeAlign]: { enabled: !1, running: !1, disabledView: [], enabledElement: [], special: !0 }
  };
}
const nc = {
  namespaced: !0,
  state: () => ({
    map: hl(),
    readOnly: !1,
    loadEnd: !1,
    cutAndCopyEndabled: !1,
    formatPaintEndabled: !1,
    formatBrushActive: !1,
    shapeList: [],
    warningDialogShow: !1
  }),
  getters: {
    can: (e) => (t) => {
      var l;
      return ((l = e.map[t]) == null ? void 0 : l.enabled) !== !0 ? !1 : e.readOnly ? e.loadEnd && tl.has(t) : !0;
    },
    isRunning: (e) => (t) => {
      var l;
      return ((l = e.map[t]) == null ? void 0 : l.running) === !0;
    },
    shapeList: (e) => e.shapeList,
    active: (e) => (t) => {
      var a;
      const l = (a = e.map[t]) == null ? void 0 : a.ui;
      return !!l && l.value === !0;
    },
    enabledList: (e) => (t) => {
      var a;
      const l = (a = e.map[t]) == null ? void 0 : a.ui;
      return !!l && l.value;
    },
    getVal: (e) => (t) => {
      var a;
      const l = (a = e.map[t]) == null ? void 0 : a.ui;
      return !!l && l.value;
    },
    loadEnd: (e) => e.loadEnd,
    cutAndCopyEndabled: (e) => (t) => e.readOnly && tl.has(t) ? !1 : e.cutAndCopyEndabled,
    formatPaintEndabled: (e) => e.readOnly ? !1 : e.formatPaintEndabled,
    formatBrushActive: (e) => e.readOnly ? !1 : e.formatBrushActive,
    warningDialogShow: (e) => e.warningDialogShow
  },
  mutations: {
    resetCommandState(e) {
      e.map = hl(), e.readOnly = !1, e.loadEnd = !1, e.formatBrushActive = !1;
    },
    setShapeTypeList(e, t) {
      e.shapeList = t;
    },
    setLoadEnd(e, t) {
      e.loadEnd = t;
    },
    setReadOnly(e, t) {
      e.readOnly = t;
    },
    setEnabled(e, t) {
      e.loadEnd == !1 && t.force !== !0 && (t.enabled = !1), e.map[t.cmd].enabled = t.enabled;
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
      const l = e.map[t.cmd];
      if (!l) return;
      const a = t.ui;
      if (a === void 0) {
        l.ui = void 0;
        return;
      }
      l.ui = { ...l.ui ?? {}, ...a };
    },
    clearState(e, t) {
      const l = hl()[t.cmd];
      l && (e.map[t.cmd] = JSON.parse(JSON.stringify(l)));
    },
    setCutAndCopyEndabled(e, t) {
      e.cutAndCopyEndabled = t, e.map[n.Cut].enabled = t, e.map[n.Copy].enabled = t;
    },
    setFormatPaintEndabled(e, t) {
      e.formatPaintEndabled = t, e.map[n.FormatPainter].enabled = t;
    },
    setFormatBrushActive(e, t) {
      e.formatBrushActive = t;
    },
    setWarningDialogShow(e, t) {
      e.warningDialogShow = t;
    }
  },
  actions: {
    async run({ commit: e, getters: t }, l) {
      const { cmd: a, fn: i, param: o } = l;
      if (t.can(a)) {
        e("setRunning", { cmd: a, running: !0 });
        try {
          await i(o);
        } finally {
          e("setRunning", { cmd: a, running: !1 });
        }
      }
    }
  }
}, ac = {
  namespaced: !0,
  state: () => ({
    activeTab: wl.Start,
    selectedElement: ve.Nil,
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
    }
  },
  mutations: {
    setActiveTab(e, t) {
      e.activeTab = t;
    },
    setTempTabs(e, t) {
      e.tempTabs = t;
    }
  },
  actions: {
    SetTableBarVisible({ commit: e, state: t }, l) {
      let a = null;
      if (l.value)
        t.tempTabs[Zt.TableLayout] || t.tempTabs[Zt.TableStyle] || e("setTempTabs", ki);
      else {
        let i = t.activeTab;
        e("setTempTabs", {}), (i === Zt.TableLayout || i === Zt.TableStyle) && (a = wl.Start);
      }
      a && Promise.resolve().then(() => {
        e("setActiveTab", a);
      });
    }
  }
}, jn = 320;
function An(e) {
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : jn;
}
function oc() {
  return {
    namespaced: !0,
    state: () => ({
      visible: !1,
      width: jn,
      activePanel: null
    }),
    getters: {
      activePanel: (e) => e.activePanel,
      isOpen: (e) => e.visible,
      width: (e) => e.width
    },
    mutations: {
      initPanel(e, t = {}) {
        const l = t.activePanel ?? null;
        e.visible = t.visible === !0 || l !== null, e.width = An(t.width), e.activePanel = l;
      },
      openPanel(e) {
        e.visible = !0;
      },
      closePanel(e) {
        e.visible = !1, e.activePanel = null;
      },
      setActivePanel(e, t) {
        e.activePanel = t, e.visible = t !== null;
      },
      setVisible(e, t) {
        e.visible = t, t || (e.activePanel = null);
      },
      setWidth(e, t) {
        e.width = An(t);
      }
    }
  };
}
const ic = oc();
function Un() {
  return Jo({
    modules: {
      file: lc,
      menu: ac,
      command: nc,
      panel: er,
      leftPanel: ic
    }
  });
}
Un();
function rc(e) {
  return typeof e == "object" && e !== null && typeof e.addEventListener == "function" && typeof e.removeEventListener == "function" && typeof e.dispatchEvent == "function";
}
function Ac(e) {
  var l;
  const t = (l = e.widgetMountContext) == null ? void 0 : l.eventTarget;
  return e.eventTarget ?? (rc(t) ? t : void 0);
}
function sc(e) {
  var t;
  return (t = e.widgetMountContext) == null ? void 0 : t.uiOptions;
}
function dc(e) {
  const t = Un();
  t.commit("panel/initPanel", _o(sc(e)));
  const { app: l } = _0(e.lang);
  NA(l), l.use(t);
  const a = new tc(), i = new ei(a);
  l.provide($o, i);
  const o = new qi({
    store: t,
    api: a,
    eventTarget: Ac(e)
  });
  return l.provide(xe, o), l.provide(Nn, {
    toolBarElm: pt(null),
    navigateBarElm: pt(null),
    editorElm: pt(null),
    leftPanelElm: pt(null),
    rightPanelElm: pt(null),
    bottomBarElm: pt(null)
  }), e.widgetMountContext && l.provide(Ut, e.widgetMountContext), {
    app: l,
    api: a,
    commandService: o,
    store: t
  };
}
function cc(e) {
  return e ?? window.lang ?? window.navigator.language;
}
function uc(e) {
  return new Promise((t, l) => {
    var o;
    const a = (o = e.state) == null ? void 0 : o.file;
    if (a != null && a.isReady) {
      t();
      return;
    }
    if (a != null && a.hasError) {
      l(new Error(a.message ?? "document load failed"));
      return;
    }
    const i = e.watch(
      (r) => {
        var A, s, d;
        return {
          isReady: !!((A = r.file) != null && A.isReady),
          hasError: !!((s = r.file) != null && s.hasError),
          message: ((d = r.file) == null ? void 0 : d.message) ?? null
        };
      },
      (r) => {
        if (r.isReady) {
          i(), t();
          return;
        }
        r.hasError && (i(), l(new Error(r.message ?? "document load failed")));
      }
    );
  });
}
function yl(e, t, l) {
  const a = {
    docId: (l == null ? void 0 : l.docId) ?? "",
    file: l == null ? void 0 : l.file,
    fileUrl: l == null ? void 0 : l.fileUrl,
    fileName: l == null ? void 0 : l.fileName,
    user: l == null ? void 0 : l.user,
    uiOptions: l == null ? void 0 : l.uiOptions,
    widgetMode: l == null ? void 0 : l.widgetMode,
    coreExt: l == null ? void 0 : l.coreExt,
    mainDom: pt(null),
    eventTarget: (l == null ? void 0 : l.eventTarget) ?? window,
    requestClose: l == null ? void 0 : l.requestClose,
    requestCreateFile: l == null ? void 0 : l.requestCreateFile,
    requestOpenFile: l == null ? void 0 : l.requestOpenFile
  }, { app: i, api: o, commandService: r, store: A } = dc({
    lang: cc(t),
    eventTarget: l == null ? void 0 : l.eventTarget,
    widgetMountContext: a
  }), s = uc(A);
  i.mount(e);
  async function d() {
    var u, p;
    try {
      await ((p = (u = o.docApp) == null ? void 0 : u.destroy) == null ? void 0 : p.call(u));
    } finally {
      try {
        r.destroy();
      } finally {
        i.unmount();
      }
    }
  }
  return {
    app: i,
    api: o,
    commandService: r,
    store: A,
    ready: s,
    destroy: d,
    close: d,
    unmount: d
  };
}
const hc = yl, wc = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yl,
  mount: hc,
  mountDocxApp: yl
}, Symbol.toStringTag, { value: "Module" }));
export {
  xe as C,
  XA as M,
  Ne as R,
  Ti as S,
  Mr as _,
  n as a,
  VA as b,
  an as c,
  Zn as d,
  Et as e,
  Pi as f,
  OA as g,
  Cl as h,
  At as i,
  Ve as j,
  wc as k,
  vc as m,
  FA as p,
  bc as r,
  Sl as u
};
