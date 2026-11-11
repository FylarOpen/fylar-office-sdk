import { C as O, i as M, a as g, c as ft, g as Le, b as je, S as Te, R as xe, _ as Ee, r as oe, m as We, d as Be, e as at, p as _t, f as wt, h as Ze, j as He, u as yt } from "../mountDocxApp.js?t=1794389610292";
import { M as Yn } from "../mountDocxApp.js?t=1794389610292";
import { d as T, _ as h, $ as k, c2 as Ct, a2 as C, a4 as U, i as F, ap as H, a6 as o, bJ as se, n as x, ar as $e, a5 as e, aI as nt, ae as Y, aC as P, a8 as u, bM as L, a3 as W, bw as ge, aD as q, ab as A, ai as ee, ah as ye, bv as ke, af as le, ag as ae, aF as he, a0 as Q, bt as re, bu as ce, bx as fe, by as me, r as I, aq as Ye, a1 as _e, bA as Re, P as ne, bC as Ce, ao as it, as as st, c3 as Ke, at as kt, au as xt, c4 as $t, aE as pe, az as rt, aw as ct, ay as dt, ax as ve, aG as St, a7 as ut, bK as Me, bL as De, aa as Ae, ac as ze, aA as Fe, p as Xe, br as qe, c9 as et, ca as tt, bD as It, bp as Tt, bF as At, bG as Rt, h as Se, bE as Pt, Q as Bt, aR as Mt } from "../ApiBase.js?t=1794389610292";
import { I as Ne } from "./ImageEditorHost-hI317o7W.js?t=1794389610292";
import { _ as mt, C as Dt } from "../DropdownPopoverList.js?t=1794389610292";
import { _ as zt } from "./ImageEditor.vue_vue_type_script_setup_true_lang-BLTCEzB3.js?t=1794389610292";
import { S as Ge } from "./SimpleDropdown-B9nGQe9G.js?t=1794389610292";
const Ft = {
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  viewBox: "0 0 512 512"
}, Nt = T({
  name: "BackspaceOutline",
  render: function(l, t) {
    return h(), k("svg", Ft, t[0] || (t[0] = [Ct('<path d="M135.19 390.14a28.79 28.79 0 0 0 21.68 9.86h246.26A29 29 0 0 0 432 371.13V140.87A29 29 0 0 0 403.13 112H156.87a28.84 28.84 0 0 0-21.67 9.84v0L46.33 256l88.86 134.11z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 192.33L206.66 322.34"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 322.34L206.66 192.33"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 192.33L206.66 322.34"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 322.34L206.66 192.33"></path>', 5)]));
  }
}), Ot = {
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  viewBox: "0 0 512 512"
}, Ut = T({
  name: "GridOutline",
  render: function(l, t) {
    return h(), k(
      "svg",
      Ot,
      t[0] || (t[0] = [
        C(
          "rect",
          {
            x: "48",
            y: "48",
            width: "176",
            height: "176",
            rx: "20",
            ry: "20",
            fill: "none",
            stroke: "currentColor",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "32"
          },
          null,
          -1
          /* HOISTED */
        ),
        C(
          "rect",
          {
            x: "288",
            y: "48",
            width: "176",
            height: "176",
            rx: "20",
            ry: "20",
            fill: "none",
            stroke: "currentColor",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "32"
          },
          null,
          -1
          /* HOISTED */
        ),
        C(
          "rect",
          {
            x: "48",
            y: "288",
            width: "176",
            height: "176",
            rx: "20",
            ry: "20",
            fill: "none",
            stroke: "currentColor",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "32"
          },
          null,
          -1
          /* HOISTED */
        ),
        C(
          "rect",
          {
            x: "288",
            y: "288",
            width: "176",
            height: "176",
            rx: "20",
            ry: "20",
            fill: "none",
            stroke: "currentColor",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "stroke-width": "32"
          },
          null,
          -1
          /* HOISTED */
        )
      ])
    );
  }
}), Z = /* @__PURE__ */ T({
  __name: "CommandSmallButton",
  props: {
    cmd: {},
    iconName: {},
    x: {},
    y: {},
    tooltip: {}
  },
  setup(n) {
    const l = U(), t = n, a = x(() => l == null ? void 0 : l.getters["command/can"](t.cmd)), i = x(() => l == null ? void 0 : l.getters["command/active"](t.cmd)), d = F(O);
    function s() {
      const c = { value: !i.value };
      d.run(t.cmd, c);
    }
    return (m, c) => (h(), H(o(se), {
      onClick: s,
      "resource-image": o(M).image,
      disabled: !a.value,
      x: n.x,
      y: n.y,
      "image-width": o(M).width,
      tooltip: n.tooltip,
      active: i.value,
      "icon-name": n.iconName
    }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "active", "icon-name"]));
  }
}), ue = /* @__PURE__ */ T({
  __name: "CommandBigIconTextButton",
  props: {
    cmd: {},
    label: {},
    showArrow: { type: Boolean, default: !1 },
    iconName: {},
    x: {},
    y: {},
    active: { type: Boolean, default: !1 },
    commandHandler: {}
  },
  setup(n) {
    const l = U(), t = n, a = x(() => l == null ? void 0 : l.getters["command/can"](t.cmd)), i = F(O);
    function d() {
      if ("" + t.cmd, t.commandHandler) {
        t.commandHandler(t.cmd, void 0);
        return;
      }
      if (g.FormatPainter == t.cmd) {
        i.run(t.cmd, void 0);
        return;
      }
      const m = !l.getters["command/active"](t.cmd), c = t.cmd == "searchReplaceWord" ? null : { value: m };
      i.run(t.cmd, c);
    }
    return (s, m) => (h(), k("div", {
      onClick: $e(d, ["stop"])
    }, [
      e(o(Ne), {
        label: n.label,
        "resource-image": o(M).image,
        disabled: !a.value,
        showArrow: n.showArrow,
        active: n.active,
        x: n.x,
        y: n.y,
        "image-width": o(M).width,
        "icon-name": n.iconName
      }, null, 8, ["label", "resource-image", "disabled", "showArrow", "active", "x", "y", "image-width", "icon-name"])
    ]));
  }
}), Ht = { style: { display: "flex", gap: "8px" } }, Vt = /* @__PURE__ */ T({
  __name: "ClipboardGroup",
  setup(n) {
    const l = nt(), { t } = Y(), a = U(), i = F(O), d = x(() => (a == null ? void 0 : a.getters["command/formatBrushActive"]) === !0);
    function s() {
      ft(), a.getters["command/can"](g.FormatPainter) && i.api.startFormatBrush(!0);
    }
    function m(c) {
      location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1" || (c.preventDefault(), c.stopPropagation(), c.stopImmediatePropagation(), l.warning(t("common.httpsOnly")));
    }
    return (c, b) => {
      const v = P("n-space");
      return h(), k("div", Ht, [
        e(ue, {
          cmd: o(g).FormatPainter,
          label: c.$t("toolbar.start.formatPainter"),
          "icon-name": "Ribbon_word_geshishua_24__clip_cell",
          active: d.value,
          onDblclickCapture: s
        }, null, 8, ["cmd", "label", "active"]),
        e(ue, {
          cmd: o(g).Paste,
          label: c.$t("toolbar.start.paste"),
          "icon-name": "Ribbon_word_past_24__clip_cell",
          onClickCapture: m
        }, null, 8, ["cmd", "label"]),
        e(v, {
          vertical: "",
          style: { gap: "4px", "margin-top": "5px" }
        }, {
          default: u(() => [
            e(Z, {
              cmd: o(g).Cut,
              label: c.$t("toolbar.start.cut"),
              "icon-name": "ribbon_word_cut_16__clip_cell",
              tooltip: c.$t("toolbar.start.cut")
            }, null, 8, ["cmd", "label", "tooltip"]),
            e(Z, {
              cmd: o(g).Copy,
              label: c.$t("toolbar.start.copy"),
              "icon-name": "ribbon_word_copy_16__clip_cell",
              tooltip: c.$t("toolbar.start.copy")
            }, null, 8, ["cmd", "label", "tooltip"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Wt = { style: { display: "flex", gap: "8px" } }, Gt = /* @__PURE__ */ T({
  __name: "FileButtonGroup",
  setup(n) {
    const l = nt(), { t } = Y();
    function a(i) {
      location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1" || (i.preventDefault(), i.stopPropagation(), i.stopImmediatePropagation(), l.warning(t("common.httpsOnly")));
    }
    return (i, d) => (h(), k("div", Wt, [
      e(ue, {
        cmd: o(g).Open,
        label: i.$t("toolbar.file.open"),
        "icon-name": "Ribbon_Word_Open_24__clip_cell"
      }, null, 8, ["cmd", "label"]),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(ue, {
        cmd: o(g).Export,
        label: i.$t("toolbar.file.exportDocument"),
        "icon-name": "Ribbon_Word_export_24__clip_cell"
      }, null, 8, ["cmd", "label"]),
      e(ue, {
        cmd: o(g).ExportPDF,
        label: i.$t("toolbar.file.exportPDF"),
        "icon-name": "Ribbon_Word_export_pdf_24__clip_cell",
        onClickCapture: a
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), Lt = { style: { display: "flex", gap: "8px" } }, Nn = /* @__PURE__ */ T({
  __name: "FileGroup",
  setup(n) {
    return (l, t) => (h(), k("div", Lt, [
      e(Gt)
    ]));
  }
}), jt = { style: { display: "flex" } }, Et = /* @__PURE__ */ T({
  __name: "StartBarGroup",
  setup(n) {
    return (l, t) => (h(), k("div", jt, [
      e(o(Vt)),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(o(Mo)),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(o(co)),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(o(Ol)),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(o(ml))
    ]));
  }
}), On = /* @__PURE__ */ W(Et, [["__scopeId", "data-v-8e01ce59"]]), Yt = { style: { display: "flex", gap: "8px" } }, Un = /* @__PURE__ */ T({
  __name: "InsertGroup",
  setup(n) {
    const l = F(O);
    function t() {
      l.run(g.InsertPicture, void 0);
    }
    return (a, i) => (h(), k("div", Yt, [
      e(ue, {
        cmd: o(g).InsertPicture,
        label: a.$t("toolbar.insert.picture.name"),
        "icon-name": "insert_picture",
        active: !1,
        tooltip: a.$t("toolbar.insert.picture.title"),
        commandHandler: t
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(o(zt), {
        "command-service": o(l),
        cmd: o(g).InsertPicture,
        "screenshot-icon": "common-icon-insert--docx--screenshot_24",
        "doodle-icon": "common-icon-insert--docx--doodle_24"
      }, null, 8, ["command-service", "cmd"]),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(o(Lo)),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px "
      }),
      e(o(jo)),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(o(Yo)),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(o(dl))
    ]));
  }
}), Kt = { style: { display: "flex", gap: "8px" } }, Hn = /* @__PURE__ */ T({
  __name: "LayoutGroup",
  setup(n) {
    return (l, t) => (h(), k("div", Kt, [
      e(o(xl))
    ]));
  }
}), Xt = { class: "style-image-wrap" }, Jt = ["src"], Qt = /* @__PURE__ */ T({
  __name: "BulletListSmallIconWithArrow",
  props: {
    cmd: {},
    iconName: {},
    x: {},
    y: {},
    space: { default: 0 },
    placement: { default: "bottom-start" },
    tooltip: {},
    customLabel: {}
  },
  setup(n) {
    const { t: l } = Y(), t = n, a = x(
      () => t.iconName ? { name: t.iconName } : {
        x: t.x,
        y: t.y,
        source: M.image,
        imageWidth: M.width
      }
    ), i = U(), d = I(!1), s = I("default"), m = F(O), c = x(() => i == null ? void 0 : i.getters["command/can"](t.cmd)), b = [], v = I(b), p = x(() => {
      let w = {};
      return d.value ? (w = {
        backgroundColor: "var(--active-bg)"
      }, w) : (s.value === "hover" && (w = {
        backgroundColor: "var(--hover-bg)"
      }), w);
    });
    function r(w) {
      return w.map((B) => ({
        ...B
      }));
    }
    function f() {
      if ("" + t.cmd, t.cmd === "bullet")
        return m.api.getBulletList(80, 80);
      if (t.cmd === "numbering")
        return m.api.getNumberingList(80, 80);
      if (t.cmd === "multilevelList")
        return m.api.getMultilevelList(80, 80);
    }
    function $() {
      try {
        let w = f();
        const B = Array.isArray(w) ? r(w) : [];
        v.value = B;
      } catch {
        v.value = b;
      }
    }
    function _(w) {
      d.value = w, w && $();
    }
    function S(w) {
      const B = {
        bullet: "1",
        numbering: "2",
        multilevelList: "3"
      };
      if (d.value = !1, w === null) {
        const E = B[t.cmd] ?? "0";
        m.run(t.cmd, { type: E, id: void 0 });
      } else
        m.run(t.cmd, { type: w.type, id: w.templateAbstractNumId });
    }
    function G(w) {
    }
    function R() {
      t.cmd === "bullet" ? m.api.setDefaultBullet() : t.cmd === "numbering" ? m.api.setDefaultNumbering() : t.cmd === "multilevelList" && y();
    }
    function D() {
      const w = d.value;
      setTimeout(() => {
        w === d.value && _(!1);
      }, 200);
    }
    function y() {
      const w = !d.value;
      _(w);
    }
    return (w, B) => {
      const E = P("n-button"), N = P("n-icon"), ie = P("n-grid-item"), de = P("n-grid"), V = P("n-space"), te = P("n-button-group"), j = P("n-config-provider");
      return h(), k("div", null, [
        e(j, null, {
          default: u(() => [
            e(o(ge), null, {
              trigger: u(() => [
                e(te, {
                  onMouseup: B[2] || (B[2] = (X) => s.value = "hover"),
                  onMouseleave: B[3] || (B[3] = (X) => s.value = "default"),
                  onMouseenter: B[4] || (B[4] = (X) => s.value = "hover")
                }, {
                  default: u(() => [
                    e(E, {
                      class: "small-icon-btn",
                      disabled: !c.value
                    }, {
                      default: u(() => [
                        e(o(ee), ye(a.value, {
                          size: 16,
                          onClick: R
                        }), null, 16)
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    e(o(ke), {
                      trigger: "manual",
                      placement: n.placement,
                      show: d.value,
                      "show-arrow": !1,
                      space: n.space,
                      onClickoutside: D
                    }, {
                      trigger: u(() => [
                        e(E, {
                          class: "small-icon-btn-arrow",
                          disabled: !c.value,
                          style: Q(p.value),
                          onClick: y
                        }, {
                          icon: u(() => [
                            e(N, { size: "12" }, {
                              default: u(() => [
                                re(e(o(fe), null, null, 512), [
                                  [ce, d.value]
                                ]),
                                re(e(o(me), null, null, 512), [
                                  [ce, !d.value]
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["disabled", "style"])
                      ]),
                      default: u(() => [
                        C("div", {
                          onClick: B[1] || (B[1] = $e(() => {
                          }, ["stop"]))
                        }, [
                          e(de, {
                            "x-gap": 7,
                            "y-gap": 8,
                            cols: 3
                          }, {
                            default: u(() => [
                              e(ie, null, {
                                default: u(() => [
                                  e(o(ge), null, {
                                    trigger: u(() => [
                                      C("div", {
                                        class: "list-item",
                                        onClick: B[0] || (B[0] = (X) => S(null))
                                      }, A(w.$t(`toolbar.start.${n.cmd}.none`)), 1)
                                    ]),
                                    default: u(() => [
                                      q(" " + A(w.$t(`toolbar.start.${n.cmd}.none`)), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }),
                              (h(!0), k(le, null, ae(v.value, (X) => (h(), H(ie, {
                                key: X.templateAbstractNumId,
                                onClick: (z) => S(X)
                              }, {
                                default: u(() => [
                                  e(o(ge), null, {
                                    trigger: u(() => [
                                      C("div", Xt, [
                                        C("img", {
                                          src: X.texture,
                                          class: "style-image"
                                        }, null, 8, Jt)
                                      ])
                                    ]),
                                    default: u(() => [
                                      q(" " + A(w.$t("toolbar.start.listStyle")) + " " + A(X.templateAbstractNumId), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]))), 128))
                            ]),
                            _: 1
                          }),
                          n.customLabel ? (h(), H(o(L), {
                            key: 0,
                            horizontal: ""
                          })) : he("", !0),
                          n.customLabel ? (h(), H(V, {
                            key: 1,
                            class: "custom-label",
                            onClick: G
                          }, {
                            default: u(() => [
                              q(A(n.customLabel), 1)
                            ]),
                            _: 1
                          })) : he("", !0)
                        ])
                      ]),
                      _: 1
                    }, 8, ["placement", "show", "space"])
                  ]),
                  _: 1
                })
              ]),
              default: u(() => [
                q(" " + A(n.tooltip), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]);
    };
  }
}), Ve = /* @__PURE__ */ W(Qt, [["__scopeId", "data-v-32bedd26"]]), Zt = /* @__PURE__ */ T({
  __name: "CommandDropdownPopoverSmallButton",
  props: {
    show: { type: Boolean },
    cmd: {},
    tooltip: {},
    iconName: {},
    x: {},
    y: {},
    dropdownOptions: {},
    showChecked: { type: Boolean }
  },
  emits: ["update:show"],
  setup(n, { emit: l }) {
    const t = U(), a = n, i = l, d = x(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), s = F(O), m = I(!1);
    function c(p) {
      b(p);
    }
    function b(p) {
      const r = { value: p };
      s.run(a.cmd, r);
    }
    function v(p) {
      i("update:show", p);
    }
    return (p, r) => (h(), k("div", null, [
      e(o(mt), {
        show: n.show,
        options: n.dropdownOptions,
        disabled: !d.value,
        onSelect: c,
        "onUpdate:show": v,
        "show-checked": n.showChecked
      }, {
        option: u(({ item: f }) => [
          _e(p.$slots, "option", { item: f })
        ]),
        default: u(() => [
          C("span", null, [
            e(o(Ye), {
              "resource-image": o(M).image,
              disabled: !d.value,
              x: n.x,
              y: n.y,
              "image-width": o(M).width,
              tooltip: n.tooltip,
              "sub-showing": m.value,
              "icon-name": n.iconName
            }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "icon-name"])
          ])
        ]),
        _: 3
      }, 8, ["show", "options", "disabled", "show-checked"])
    ]));
  }
}), qt = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, eo = {
  key: 0,
  style: { margin: "0 4px" }
}, to = /* @__PURE__ */ T({
  __name: "CommandSmallDropDown",
  props: {
    cmd: {},
    iconName: {},
    x: {},
    y: {},
    tooltip: {},
    showArrow: { type: Boolean, default: !0 },
    buttonWidth: { default: 50 },
    buttonHeight: { default: 25 },
    menuItems: {},
    label: {},
    isActive: { type: Boolean, default: !1 },
    isActiveOption: { type: Boolean },
    btnDisabled: { type: Boolean, default: void 0 }
  },
  emits: ["update:show"],
  setup(n, { emit: l }) {
    const t = U(), a = n, i = x(
      () => a.iconName ? { name: a.iconName } : {
        x: a.x,
        y: a.y,
        source: M.image,
        imageWidth: M.width
      }
    ), d = I(!1), s = I("default"), m = x(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), c = F(O), b = x(() => t == null ? void 0 : t.getters["command/getVal"](a.cmd)), v = Le(x(() => a.menuItems), d, b), p = x(() => a.isActiveOption ? je(a.menuItems, b, a.isActiveOption) : ({ node: D, option: y }) => D), r = {
      Button: {
        // default
        color: "transparent",
        border: "transparent",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "transparent",
        textColorFocus: "",
        colorFocus: "transparent",
        // hover
        colorHover: "transparent",
        textColorHover: "",
        borderHover: "transparent",
        rippleColor: "transparent",
        // active / pressed
        colorPressed: "transparent",
        textColorPressed: "",
        borderPressed: "transparent",
        // disabled
        borderDisabled: "transparent"
      },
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
    }, f = {
      Button: {
        // default
        color: "var(--primary-bg)",
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "1px solid var(--button-border)",
        textColorFocus: "",
        colorFocus: "var(--primary-bg)",
        // hover
        colorHover: "var(--primary-bg)",
        textColorHover: "",
        borderHover: "1px solid var(--button-border)",
        rippleColor: "var(--primary-bg)",
        // active / pressed
        colorPressed: "var(--primary-bg)",
        textColorPressed: "",
        borderPressed: "1px solid var(--button-border)",
        // disabled
        borderDisabled: "1px solid var(--button-border)"
      },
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
    }, $ = {
      Button: {
        // default
        color: "var(--primary-bg)",
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "1px solid var(--button-border)",
        textColorFocus: "",
        colorFocus: "var(--primary-bg)",
        // hover
        colorHover: "var(--primary-bg)",
        textColorHover: "",
        borderHover: "1px solid var(--button-border)",
        rippleColor: "var(--primary-bg)",
        // active / pressed
        colorPressed: "var(--primary-bg)",
        textColorPressed: "",
        borderPressed: "1px solid var(--button-border)",
        // disabled
        borderDisabled: "1px solid var(--button-border)"
      },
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
    }, _ = x(() => d.value ? $ : s.value === "hover" ? f : r);
    function S(D, y) {
      if (y.noTrigger)
        return;
      const w = { value: D };
      c.run(a.cmd, w);
    }
    function G(D) {
      d.value = D;
    }
    const R = x(() => {
      let D = {};
      return d.value ? (D = {
        backgroundColor: "var(--active-bg)"
      }, D) : (s.value === "hover" && (D = {
        backgroundColor: "var(--hover-bg)"
      }), D);
    });
    return (D, y) => {
      const w = P("n-button"), B = P("n-icon"), E = P("n-button-group"), N = P("n-dropdown"), ie = P("n-config-provider");
      return h(), H(ie, { "theme-overrides": _.value }, {
        default: u(() => [
          e(N, {
            trigger: "click",
            size: "small",
            options: o(v),
            onSelect: S,
            "render-option": p.value,
            "on-update:show": G
          }, {
            default: u(() => [
              n.tooltip ? (h(), H(o(ge), { key: 0 }, {
                trigger: u(() => [
                  e(E, {
                    onMouseup: y[0] || (y[0] = (de) => s.value = "hover"),
                    onMouseleave: y[1] || (y[1] = (de) => s.value = "default")
                  }, {
                    default: u(() => [
                      e(w, {
                        class: "small-icon-btn",
                        disabled: n.btnDisabled != null ? n.btnDisabled : !m.value,
                        style: Q({ width: n.label ? "auto" : "22px" })
                      }, {
                        default: u(() => [
                          e(o(ee), ye(i.value, { size: 16 }), null, 16),
                          n.label ? (h(), k("span", qt, A(n.label), 1)) : he("", !0)
                        ]),
                        _: 1
                      }, 8, ["disabled", "style"]),
                      e(w, {
                        class: "small-icon-btn-arrow",
                        disabled: !m.value,
                        style: Q(R.value)
                      }, {
                        icon: u(() => [
                          e(B, { size: "12" }, {
                            default: u(() => [
                              re(e(o(fe), null, null, 512), [
                                [ce, d.value]
                              ]),
                              re(e(o(me), null, null, 512), [
                                [ce, !d.value]
                              ])
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["disabled", "style"])
                    ]),
                    _: 1
                  })
                ]),
                default: u(() => [
                  q(" " + A(n.tooltip), 1)
                ]),
                _: 1
              })) : (h(), H(E, {
                key: 1,
                onMouseup: y[2] || (y[2] = (de) => s.value = "hover"),
                onMouseleave: y[3] || (y[3] = (de) => s.value = "default")
              }, {
                default: u(() => [
                  e(w, {
                    class: "small-icon-btn",
                    disabled: n.btnDisabled != null ? n.btnDisabled : !m.value,
                    style: Q({ width: n.label ? "auto" : "22px" })
                  }, {
                    default: u(() => [
                      e(o(ee), ye(i.value, { size: 16 }), null, 16),
                      n.label ? (h(), k("span", eo, A(n.label), 1)) : he("", !0)
                    ]),
                    _: 1
                  }, 8, ["disabled", "style"]),
                  e(w, {
                    class: "small-icon-btn-arrow",
                    disabled: !m.value,
                    style: Q(R.value)
                  }, {
                    icon: u(() => [
                      e(B, { size: "12" }, {
                        default: u(() => [
                          re(e(o(fe), null, null, 512), [
                            [ce, d.value]
                          ]),
                          re(e(o(me), null, null, 512), [
                            [ce, !d.value]
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["disabled", "style"])
                ]),
                _: 1
              }))
            ]),
            _: 1
          }, 8, ["options", "render-option"])
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), be = /* @__PURE__ */ W(to, [["__scopeId", "data-v-e9f0db7d"]]), oo = /* @__PURE__ */ T({
  __name: "CommandAlignParaGroup",
  props: {
    cmd: {}
  },
  setup(n) {
    const l = U(), t = n, a = x(() => l == null ? void 0 : l.getters["command/can"](t.cmd)), i = x(() => l == null ? void 0 : l.getters["command/getVal"](t.cmd)), d = F(O);
    function s(r) {
      const f = { value: r };
      d.run(t.cmd, f);
    }
    const { t: m } = Y(), c = I([
      { key: 1, label: "1.0", disabled: !1 },
      { key: 1.15, label: "1.15", disabled: !1 },
      { key: 1.5, label: "1.5", disabled: !1 },
      { key: 2, label: "2.0", disabled: !1 },
      { key: 2.5, label: "2.5", disabled: !1 },
      { key: 3, label: "3.0", disabled: !1 },
      {
        label: `${m("toolbar.start.lineSpacingOptions")}`,
        key: "paragraphSettingsPanel",
        disabled: !1
      }
    ]), b = I(!1), v = x(
      () => l == null ? void 0 : l.getters["command/getVal"](g.ParaSymbol)
    ), p = x(() => {
      var r, f, $;
      return [
        {
          value: "ParagraphMarks",
          label: m("toolbar.start.paraSymbolParagraphMarks"),
          checked: ((r = v == null ? void 0 : v.value) == null ? void 0 : r.ParagraphMarks) || !1,
          multiCheck: !0
        },
        {
          value: "PageBreak",
          label: m("toolbar.start.paraSymbolPageBreak"),
          checked: ((f = v == null ? void 0 : v.value) == null ? void 0 : f.PageBreak) || !1,
          multiCheck: !0
        },
        {
          value: "SectionBreak",
          label: m("toolbar.start.paraSymbolSectionBreak"),
          checked: (($ = v == null ? void 0 : v.value) == null ? void 0 : $.SectionBreak) || !1,
          multiCheck: !0
        }
      ];
    });
    return (r, f) => {
      const $ = P("n-ellipsis"), _ = P("n-space");
      return h(), k("div", null, [
        e(_, { vertical: "" }, {
          default: u(() => [
            e(_, null, {
              default: u(() => [
                e(Ve, {
                  cmd: o(g).Bullet,
                  "icon-name": "Ribbon_word_list_16__clip_cell",
                  tooltip: r.$t("toolbar.start.bullet.title"),
                  enabled: !1,
                  showArrow: !0
                }, null, 8, ["cmd", "tooltip"]),
                e(Ve, {
                  cmd: o(g).Numbering,
                  x: -208,
                  y: -56,
                  tooltip: r.$t("toolbar.start.numbering.title"),
                  enabled: !1,
                  showArrow: !0
                }, null, 8, ["cmd", "tooltip"]),
                e(Ve, {
                  cmd: o(g).MultilevelList,
                  x: -208,
                  y: -56,
                  tooltip: r.$t("toolbar.start.multilevelList.title"),
                  enabled: !1,
                  showArrow: !0
                }, null, 8, ["cmd", "tooltip"]),
                e(Z, {
                  cmd: o(g).DecreaseIndent,
                  "icon-name": "Ribbon_word_Decrease_Indent_16__clip_cell",
                  tooltip: r.$t("toolbar.start.decreaseIndent"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(Z, {
                  cmd: o(g).IncreaseIndent,
                  "icon-name": "Ribbon_word_Increase_Indent_16__clip_cell",
                  tooltip: r.$t("toolbar.start.increaseIndent"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(Zt, {
                  show: b.value,
                  "onUpdate:show": f[0] || (f[0] = (S) => b.value = S),
                  cmd: o(g).ParaSymbol,
                  "icon-name": "Ribbon_word_paragraph_mark_16__clip_cell",
                  tooltip: r.$t("toolbar.start.paraSymbol"),
                  dropdownOptions: p.value,
                  "show-checked": !0,
                  class: "global-small-icon-dropdown-button"
                }, {
                  option: u(({ item: S }) => [
                    e($, { style: { "max-width": "200px", "line-height": "120%" } }, {
                      default: u(() => [
                        q(A(S.label), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 1
                }, 8, ["show", "cmd", "tooltip", "dropdownOptions"])
              ]),
              _: 1
            }),
            e(_, null, {
              default: u(() => [
                e(o(se), {
                  active: i.value === "left",
                  disabled: !a.value,
                  onClick: f[1] || (f[1] = (S) => s("left")),
                  "icon-name": "Ribbon_word_align_left_16__clip_cell",
                  tooltip: r.$t("toolbar.start.horizontalAlignLeft"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(o(se), {
                  active: i.value === "center",
                  disabled: !a.value,
                  onClick: f[2] || (f[2] = (S) => s("center")),
                  "icon-name": "Ribbon_word_center_16__clip_cell",
                  tooltip: r.$t("toolbar.start.horizontalAlignCenter"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(o(se), {
                  active: i.value === "right",
                  disabled: !a.value,
                  onClick: f[3] || (f[3] = (S) => s("right")),
                  "icon-name": "Ribbon_word_align_right_16__clip_cell",
                  tooltip: r.$t("toolbar.start.horizontalAlignRight"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(o(se), {
                  active: i.value === "justify",
                  disabled: !a.value,
                  onClick: f[4] || (f[4] = (S) => s("justify")),
                  "icon-name": "Ribbon_word_justify_16__clip_cell",
                  tooltip: r.$t("toolbar.start.horizontalAlignJustify"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(o(se), {
                  active: i.value === "distribute",
                  disabled: !a.value,
                  onClick: f[5] || (f[5] = (S) => s("distribute")),
                  "icon-name": "Ribbon_word_distributed_16__clip_cell",
                  tooltip: r.$t("toolbar.start.horizontalAlignDistribute"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(be, {
                  cmd: o(g).LineSpace,
                  "icon-name": "Ribbon_word_line_spacing_16__clip_cell",
                  isActiveOption: !0,
                  tooltip: r.$t("toolbar.start.lineSpace"),
                  menuItems: c.value,
                  isActive: !0
                }, null, 8, ["cmd", "tooltip", "menuItems"])
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]);
    };
  }
}), lo = /* @__PURE__ */ W(oo, [["__scopeId", "data-v-a6a18d41"]]), ao = { style: { display: "flex", height: "100%" } }, no = { class: "setting-group" }, io = /* @__PURE__ */ T({
  __name: "SettingGroup",
  props: /* @__PURE__ */ Ce({
    cmd: {},
    disabled: {},
    tooltip: {},
    command: {},
    defaultValue: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(n) {
    const l = U(), t = Re(n, "modelValue");
    F(O);
    const a = n;
    ne(() => t.value, (d) => {
      d && i();
    }, { immediate: !0 });
    function i() {
      switch (a.command) {
        case Te.Font:
          l.commit("panel/openPanel", xe.FontSettings);
          break;
        case Te.Paragraph:
          l.commit("panel/openPanel", xe.ParagraphSettings);
          break;
        case Te.Shape:
          l.commit("panel/openPanel", xe.SetShapeAndTextPanel);
          break;
      }
    }
    return (d, s) => {
      const m = P("n-button");
      return h(), k("div", ao, [
        _e(d.$slots, "default", {}, void 0, !0),
        C("div", no, [
          e(o(ge), null, {
            trigger: u(() => [
              e(m, {
                class: "setting-group-icon",
                disabled: n.disabled,
                onClick: i,
                style: { border: "none", padding: "0", outline: "none", height: "auto" }
              }, {
                default: u(() => [
                  e(o(ee), {
                    name: "arrow",
                    size: 8,
                    source: o(M).image,
                    imageWidth: o(M).width
                  }, null, 8, ["source", "imageWidth"])
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: u(() => [
              q(" " + A(n.tooltip), 1)
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
}), pt = /* @__PURE__ */ W(io, [["__scopeId", "data-v-e2dc92a5"]]), so = { class: "toolbar-group" }, ro = /* @__PURE__ */ T({
  __name: "ParaStyleGroup",
  setup(n) {
    var m, c;
    F(O);
    const l = U(), { t } = Y(), a = x(() => l == null ? void 0 : l.getters["command/enabledList"](g.ParagraphBorder)), i = {
      bottom: {
        label: `${t("toolbar.start.border.type.bottom")}`,
        key: "bottom",
        disabled: !1,
        icon: oe(-768, -56),
        noTrigger: !1
      },
      top: {
        label: `${t("toolbar.start.border.type.top")}`,
        key: "top",
        disabled: !1,
        icon: oe(-752, -56),
        noTrigger: !1
      },
      left: {
        label: `${t("toolbar.start.border.type.left")}`,
        key: "left",
        disabled: !1,
        icon: oe(-800, -56),
        noTrigger: !1
      },
      right: {
        label: `${t("toolbar.start.border.type.right")}`,
        key: "right",
        disabled: !1,
        icon: oe(-784, -56),
        noTrigger: !1
      },
      divider1: {
        type: "divider",
        key: "divider1"
      },
      none: {
        label: `${t("toolbar.start.border.type.no")}`,
        key: "none",
        disabled: !1,
        icon: oe(-720, -56),
        noTrigger: !1
      },
      all: {
        label: `${t("toolbar.start.border.type.all")}`,
        key: "all",
        disabled: !1,
        icon: oe(-656, -56),
        noTrigger: !1
      },
      outer: {
        label: `${t("toolbar.start.border.type.outside")}`,
        key: "outer",
        disabled: !1,
        icon: oe(-672, -56),
        noTrigger: !1
      },
      inner: {
        label: `${t("toolbar.start.border.type.inside")}`,
        key: "inner",
        disabled: !1,
        icon: oe(-640, -56),
        noTrigger: !1
      },
      divider2: {
        type: "divider",
        key: "divider2"
      },
      horizontalInner: {
        label: `${t("toolbar.start.border.type.insideHorizontal")}`,
        key: "horizontalInner",
        disabled: !1,
        icon: oe(-736, -56),
        noTrigger: !1
      },
      verticalInner: {
        label: `${t("toolbar.start.border.type.insideVertical")}`,
        key: "verticalInner",
        disabled: !1,
        icon: oe(-816, -56),
        noTrigger: !1
      },
      diagonalDown: {
        label: `${t("toolbar.start.border.type.diagonalDown")}`,
        key: "diagonalDown",
        disabled: !((m = a.value) != null && m.diagonalDown),
        icon: oe(-704, -56),
        noTrigger: !1
      },
      diagonalUp: {
        label: `${t("toolbar.start.border.type.diagonalUp")}`,
        key: "diagonalUp",
        disabled: !((c = a.value) != null && c.diagonalUp),
        icon: oe(-688, -56),
        noTrigger: !1
      }
    }, d = I(Object.values(i));
    ne(a, (b) => {
      for (let v in b) {
        let p = v;
        s(i[p]) && (i[p].disabled = !b[v]);
      }
      d.value = Object.values(i);
    }, { immediate: !0 });
    function s(b) {
      return b.disabled !== void 0;
    }
    return (b, v) => {
      const p = P("n-space");
      return h(), k("div", so, [
        e(pt, {
          command: o(Te).Paragraph,
          disabled: !1,
          tooltip: b.$t("panels.paragraphSettings.title")
        }, {
          default: u(() => [
            e(p, { align: "center" }, {
              default: u(() => [
                e(lo, {
                  cmd: o(g).ParaAlignHorizontal
                }, null, 8, ["cmd"]),
                e(p, { vertical: "" }, {
                  default: u(() => [
                    e(Ee, {
                      cmd: o(g).ParagraphShading,
                      "icon-name": "Ribbon_excle_no_fill_color_16__clip_cell",
                      tooltip: b.$t("toolbar.start.paragraphShading"),
                      "show-fill": !0,
                      class: "global-small-icon-dropdown-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(be, {
                      cmd: o(g).ParagraphBorder,
                      "icon-name": "Ribbon_word_line_border_16__clip_cell",
                      tooltip: b.$t("toolbar.start.border.title"),
                      menuItems: d.value
                    }, null, 8, ["cmd", "tooltip", "menuItems"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["command", "tooltip"])
      ]);
    };
  }
}), co = /* @__PURE__ */ W(ro, [["__scopeId", "data-v-a539e724"]]), uo = { class: "trigger-wrapper" }, mo = /* @__PURE__ */ T({
  __name: "CommandSmallIconPopoverButton",
  props: {
    cmd: {},
    tooltip: {},
    iconName: {},
    x: {},
    y: {}
  },
  emits: ["close", "open", "clickoutside"],
  setup(n, { emit: l }) {
    const t = U(), a = n, i = x(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), d = F(O), s = I(!1), m = I(!1), c = l;
    ne(s, (r) => {
      m.value = r, c(r ? "open" : "close", v);
    });
    function b() {
      c("clickoutside", p);
    }
    function v(r) {
      const f = { value: r };
      d.run(a.cmd, f);
    }
    function p() {
      s.value = !1;
    }
    return (r, f) => (h(), k("div", null, [
      e(o(ke), {
        trigger: "manual",
        show: s.value,
        "onUpdate:show": f[1] || (f[1] = ($) => s.value = $),
        onClickoutside: b
      }, {
        trigger: u(() => [
          C("div", uo, [
            e(o(Ye), {
              "resource-image": o(M).image,
              disabled: !i.value,
              x: n.x,
              y: n.y,
              "image-width": o(M).width,
              tooltip: n.tooltip,
              "sub-showing": m.value,
              "icon-name": n.iconName,
              onClick: f[0] || (f[0] = ($) => s.value = !s.value)
            }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "icon-name"])
          ])
        ]),
        default: u(() => [
          _e(r.$slots, "popover", {
            runCommand: v,
            close: p
          }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show"])
    ]));
  }
}), po = /* @__PURE__ */ W(mo, [["__scopeId", "data-v-a630c5bb"]]), bo = { class: "menu-item" }, vo = { class: "menu-item-label" }, go = /* @__PURE__ */ T({
  __name: "CommandColorPaletteMenuText",
  props: {
    cmd: {},
    text: {},
    val: {},
    space: {},
    iconName: {},
    x: {},
    y: {}
  },
  emits: ["select", "show"],
  setup(n, { emit: l }) {
    const t = U(), { standardColors: a, themeColors: i, ensureLoaded: d } = it(), s = n;
    s.cmd ? x(() => t == null ? void 0 : t.getters["command/can"](s.cmd)) : I(!0);
    const m = s.cmd ? x(() => t == null ? void 0 : t.getters["command/getVal"](s.cmd)) : x(() => s.defaultColor || ""), c = x(() => kt(m.value)), b = x(() => t == null ? void 0 : t.getters["file/recentColors"](s.cmd)), v = x(
      () => xt(m.value) ?? void 0
    ), p = I(s.val), r = l;
    function f(_) {
      typeof _ != "string" && _.hex ? p.value = $t(_.hex) : p.value = _, r("select", _);
    }
    function $(_) {
      r("show", _), _ && d();
    }
    return (_, S) => {
      const G = P("n-icon");
      return h(), H(o(st), {
        val: c.value,
        "standard-colors": o(a),
        "theme-colors": o(i),
        "recent-colors": b.value,
        placement: "right",
        onSelect: f,
        onShow: $,
        "selected-color-pos": v.value
      }, {
        default: u(() => [
          C("div", bo, [
            C("span", vo, A(n.text), 1),
            e(G, { size: "12" }, {
              default: u(() => [
                e(o(Ke))
              ]),
              _: 1
            })
          ])
        ]),
        _: 1
      }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "selected-color-pos"]);
    };
  }
}), ho = /* @__PURE__ */ W(go, [["__scopeId", "data-v-b990b68f"]]), fo = ["onClick"], _o = {
  key: 0,
  class: "border-style-sample"
}, wo = { key: 1 }, yo = ["onClick"], Co = /* @__PURE__ */ T({
  __name: "UnderlineDropdownMenu",
  setup(n) {
    const l = F(O), { t } = Y(), a = U(), i = I(!1), d = x(() => a == null ? void 0 : a.getters["command/getVal"](g.Underline)), s = [
      {
        label: t("panels.fontSettings.alltext.underlineType.single"),
        value: "single",
        imgX: -160,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.underlineType.double"),
        value: "double",
        imgX: -3040,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.underlineType.heavy"),
        value: "thick",
        imgX: 0,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.underlineType.dotted"),
        value: "dotted",
        imgX: -480,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.underlineType.dash"),
        value: "dash",
        imgX: -800,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.underlineType.dotDash"),
        value: "dotDash",
        imgX: -2080,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.underlineType.dotdotDash"),
        value: "dotDotDash",
        imgX: -2400,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.underlineType.wavy"),
        value: "wave",
        imgX: -1600,
        imgY: -193
      },
      {
        label: t("panels.fontSettings.alltext.none"),
        value: "none"
      }
    ], m = x(() => {
      for (var _ = 0; _ < s.length - 1; _++)
        if (d.value === s[_].value)
          return !0;
      return !1;
    });
    function c(_) {
      "" + i.value, i.value === !1 && _ && _(), setTimeout(() => {
        _ && _();
      }, 200);
    }
    function b() {
      "" + d.value;
    }
    function v(_, S, G) {
      "" + _.value, l.api.setUnderline(_.value), G && G();
    }
    function p(_) {
      a.commit("panel/openPanel", xe.FontSettings), _ && _();
    }
    function r(_) {
      l.api.setUnderlineColor(_);
    }
    function f(_) {
      setTimeout(() => {
        i.value = _;
      }, 200);
    }
    function $(_, S) {
      return {
        backgroundRepeat: "no-repeat",
        display: "inline-block",
        backgroundImage: `url("${M.image}")`,
        backgroundPosition: `${_ * 2}px ${S * 2}px`,
        backgroundSize: `${M.width}px auto`,
        transform: "scale(1, 0.5)",
        transformOrigin: "top left",
        width: "160px",
        height: "8px"
      };
    }
    return (_, S) => (h(), H(po, {
      cmd: o(g).Underline,
      class: pe(["btn", ["btn", { selected: m.value }]]),
      "icon-name": "Ribbon_word_underline_16__clip_cell",
      tooltip: _.$t("toolbar.start.underline.title"),
      onOpen: b,
      onClickoutside: c
    }, {
      popover: u(({ runCommand: G, close: R }) => [
        (h(), k(le, null, ae(s, (D) => C("div", {
          key: D.value,
          class: pe(["global-menu-list-item menu-text", { active: D.value === d.value }]),
          onClick: (y) => v(D, G, R)
        }, [
          D.imgY ? (h(), k("div", _o, [
            C("span", {
              style: Q($(D.imgX, D.imgY))
            }, null, 4)
          ])) : (h(), k("span", wo, A(D.label), 1))
        ], 10, fo)), 64)),
        e(o(L), { margin: "8px 0" }),
        C("div", {
          onClick: (D) => p(R),
          class: "global-menu-list-item menu-text"
        }, [
          C("span", null, A(_.$t("toolbar.start.underline.moreUnderlines")), 1)
        ], 8, yo),
        e(ho, {
          text: _.$t("panels.fontSettings.alltext.underlineColor"),
          onSelect: r,
          cmd: o(g).UnderlineColor,
          onShow: f,
          class: "global-menu-list-item menu-text",
          space: 23,
          "icon-name": "Ribbon_excle_no_fill_color_16__clip_cell"
        }, null, 8, ["text", "cmd"])
      ]),
      _: 1
    }, 8, ["cmd", "class", "tooltip"]));
  }
}), bt = /* @__PURE__ */ W(Co, [["__scopeId", "data-v-0aceb01b"]]), ko = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAOVJREFUeAHtljEOgyAUhh+Nl+jQBM7A0rE9uR3bAa5Qtl6iCYXBlCAY8D1Y5E9M1IDf90AFgJGjh8U3pJQW8DFKKbFcfG5X/mV29ueX+SXChidoEGv/NSxwVylPtZ1yD3EVMEAmhDslM1l2j9s0GYEc/Px4GughUApvIlADJxfYgruv6+2PuM8ERCmonKf6kYxA7bCTCmDgaAEsHCVAAd8tQAXfJUAJrxaghlcJtIAXC7SC+6z+hG4tN73gSQGttegF98lOQQ94VqAXPCnQE+6zege21nPILKmYJKcgVXm40x0ZocwPaUT2rDPmQ6sAAAAASUVORK5CYII=", xo = { class: "text-highlight-color-panel-selector" }, $o = { class: "global-basic-display-text action-text" }, So = { class: "standard-row" }, Io = ["onClick"], To = /* @__PURE__ */ T({
  __name: "TextHighlightColorPalette",
  props: {
    customColors: { default: [
      "#FFFF00",
      "#00FF00",
      "#00FFFF",
      "#FF00FF",
      "#0000FF",
      "#FF0000",
      "#00008B",
      "#008B8B",
      "#006400",
      "#8B008B",
      "#8B0000",
      "#9B870C",
      "#A9A9A9",
      "#D3D3D3",
      "#000000"
    ] },
    val: {}
  },
  emits: ["select"],
  setup(n, { emit: l }) {
    const { t, te: a } = Y(), i = n, d = l, s = I(i.val || "");
    function m(_) {
      let S = {
        background: _.hex ? _.hex : _
      };
      return _ === s.value && (S.border = "1px solid white", S.outline = "1px solid red", S.width = "12px", S.height = "12px"), S;
    }
    function c(_) {
      if (typeof _ == "string") {
        if (_ === s.value) {
          d("select", "noFill");
          return;
        }
        _ = We[_];
      }
      d("select", typeof _ == "string" ? $(_) : _);
    }
    function b() {
      d("select", "noFill");
    }
    function v(_) {
      const S = "toolbar.start.textHighlight." + We[_];
      return a(S) === !1 ? t("colorPalette.defaultToolTip") : t(S);
    }
    function p(_) {
      const S = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(_);
      return S ? {
        r: parseInt(S[1], 16),
        g: parseInt(S[2], 16),
        b: parseInt(S[3], 16)
      } : null;
    }
    function r(_, S, G) {
      const R = (D) => D.toString(16).padStart(2, "0");
      return `#${R(_)}${R(S)}${R(G)}`.toUpperCase();
    }
    function f(_) {
      const S = _.match(/\d+/g);
      return !S || S.length < 3 ? null : {
        r: Number(S[0]),
        g: Number(S[1]),
        b: Number(S[2])
      };
    }
    function $(_) {
      const S = p(_) || f(_);
      return S ? r(S.r, S.g, S.b) : _;
    }
    return (_, S) => {
      const G = P("n-space");
      return h(), k("div", null, [
        C("div", xo, [
          C("div", {
            class: pe(["none-fill", ["none-fill", { selected: s.value == "" }]]),
            onClick: b
          }, [
            e(G, { horizontal: "" }, {
              default: u(() => [
                C("div", {
                  class: "button-icon",
                  style: Q({ backgroundImage: `url(${o(ko)})` })
                }, null, 4),
                C("div", $o, A(_.$t("toolbar.start.textHighlight.none")), 1)
              ]),
              _: 1
            })
          ], 2),
          C("div", So, [
            (h(!0), k(le, null, ae(n.customColors, (R) => (h(), k("div", { key: R }, [
              e(o(ge), null, {
                trigger: u(() => [
                  C("span", {
                    class: "color-cell",
                    style: Q(m(R)),
                    onClick: (D) => c(R)
                  }, null, 12, Io)
                ]),
                default: u(() => [
                  q(" " + A(v(R.hex ? R.hex : R)), 1)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ])
        ])
      ]);
    };
  }
}), Ao = /* @__PURE__ */ W(To, [["__scopeId", "data-v-eb85f50f"]]), Ro = /* @__PURE__ */ T({
  __name: "TextHighlightColorPickerTrigger",
  props: {
    val: {},
    placement: { default: "bottom-start" },
    space: {},
    trigger: { default: "click" },
    to: { type: [Boolean, String], default: "body" }
  },
  emits: ["select", "show"],
  setup(n, { emit: l }) {
    const t = l, a = I(!1);
    function i(s) {
      t("show", !1), a.value = !1, t("select", s);
    }
    function d(s) {
      t("show", s);
    }
    return (s, m) => (h(), k("div", null, [
      e(o(ke), {
        trigger: n.trigger,
        placement: n.placement,
        show: a.value,
        "onUpdate:show": [
          m[0] || (m[0] = (c) => a.value = c),
          d
        ],
        "show-arrow": !1,
        space: n.space,
        to: n.to
      }, {
        trigger: u(() => [
          _e(s.$slots, "default")
        ]),
        default: u(() => [
          e(Ao, {
            val: n.val,
            onSelect: i
          }, null, 8, ["val"])
        ]),
        _: 3
      }, 8, ["trigger", "placement", "show", "space", "to"])
    ]));
  }
}), vt = /* @__PURE__ */ T({
  __name: "CommandTextHighlightSmallButton",
  props: {
    cmd: {},
    tooltip: {},
    iconName: {},
    x: {},
    y: {},
    to: { type: [Boolean, String] }
  },
  setup(n) {
    const l = U(), t = F(O), a = I(!1), i = n, d = x(() => l == null ? void 0 : l.getters["command/can"](i.cmd)), s = x(() => l == null ? void 0 : l.getters["command/getVal"](i.cmd));
    function m(p, r) {
      return Object.keys(p).find((f) => p[f] === r);
    }
    const c = x(() => m(We, s.value));
    function b(p) {
      const r = { value: p };
      t.run(i.cmd, r);
    }
    function v(p) {
      a.value = p;
    }
    return (p, r) => (h(), H(Ro, {
      val: c.value,
      to: n.to,
      onSelect: b,
      onShow: v
    }, {
      default: u(() => [
        e(o(Ye), {
          "resource-image": o(M).image,
          disabled: !d.value,
          x: n.x,
          y: n.y,
          "image-width": o(M).width,
          tooltip: n.tooltip,
          "sub-showing": a.value,
          "show-color-cube": !0,
          color: c.value,
          "icon-name": n.iconName,
          onClick: r[0] || (r[0] = $e(() => {
          }, ["stop"]))
        }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "color", "icon-name"])
      ]),
      _: 1
    }, 8, ["val", "to"]));
  }
}), Po = { class: "toolbar-group" }, Bo = /* @__PURE__ */ T({
  __name: "TextStyleGroup",
  setup(n) {
    const l = I([]), t = rt("docx", at);
    F(O);
    const { t: a } = Y(), i = I([
      {
        label: `${a("toolbar.start.changeCase.Sentence")}`,
        key: "sentenceCase",
        disabled: !1
      },
      {
        label: `${a("toolbar.start.changeCase.Lowercase")}`,
        key: "lowercase",
        disabled: !1
      },
      {
        label: `${a("toolbar.start.changeCase.Uppercase")}`,
        key: "uppercase",
        disabled: !1
      },
      {
        label: `${a("toolbar.start.changeCase.CapitalizeEachWord")}`,
        key: "capitalizeEachWord",
        disabled: !1
      },
      {
        label: `${a("toolbar.start.changeCase.Toggle")}`,
        key: "toggleCase",
        disabled: !1
      },
      {
        label: `${a("toolbar.start.changeCase.HalfWidth")}`,
        key: "halfWidth",
        disabled: !1
      },
      {
        label: `${a("toolbar.start.changeCase.FullWidth")}`,
        key: "fullWidth",
        disabled: !1
      }
    ]);
    async function d() {
      (ve == null || ve.length == 0) && await dt(), ve && ve.length !== l.value.length && (l.value = ve.map(({ fullName: s }) => ({
        label: s,
        value: s
      })));
    }
    return (s, m) => {
      const c = P("n-space");
      return h(), k("div", Po, [
        e(pt, {
          command: o(Te).Font,
          tooltip: s.$t("panels.fontSettings.title")
        }, {
          default: u(() => [
            e(c, { vertical: "" }, {
              default: u(() => [
                e(c, null, {
                  default: u(() => [
                    C("span", { onClick: d }, [
                      e(Be, {
                        cmd: o(g).FontName,
                        options: l.value,
                        width: 140,
                        type: "font"
                      }, null, 8, ["cmd", "options"])
                    ]),
                    e(Be, {
                      cmd: o(g).FontSize,
                      options: o(t),
                      width: 70,
                      menuWidth: 40,
                      "validate-input": o(ct)
                    }, null, 8, ["cmd", "options", "validate-input"]),
                    e(Z, {
                      cmd: o(g).IncreaseFontSize,
                      "icon-name": "Ribbon_word_text_add_16__clip_cell",
                      tooltip: s.$t("toolbar.start.increaseFontSize"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Z, {
                      cmd: o(g).DecreaseFontSize,
                      "icon-name": "Ribbon_word_text_jian_16__clip_cell",
                      tooltip: s.$t("toolbar.start.decreaseFontSize"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(be, {
                      cmd: o(g).ChangeCase,
                      "icon-name": "Ribbon_word_text_a_16__clip_cell",
                      isActiveOption: !0,
                      tooltip: s.$t("toolbar.start.changeCase.title"),
                      menuItems: i.value,
                      isActive: !0
                    }, null, 8, ["cmd", "tooltip", "menuItems"]),
                    e(Z, {
                      cmd: o(g).ClearFormatting,
                      "icon-name": "Ribbon_word_clear_16__clip_cell",
                      tooltip: s.$t("toolbar.start.clearFormatting"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Z, {
                      cmd: o(g).CharacterBorder,
                      "icon-name": "Ribbon_word_border_16__clip_cell",
                      tooltip: s.$t("toolbar.start.characterBorder"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"])
                  ]),
                  _: 1
                }),
                e(c, null, {
                  default: u(() => [
                    e(Z, {
                      cmd: o(g).Bold,
                      "icon-name": "Ribbon_word_bold_16__clip_cell",
                      tooltip: s.$t("toolbar.start.bold"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Z, {
                      cmd: o(g).Italic,
                      "icon-name": "Ribbon_word_Italic_16__clip_cell",
                      tooltip: s.$t("toolbar.start.italic"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(bt),
                    e(Z, {
                      cmd: o(g).StrikeThrough,
                      "icon-name": "Ribbon_word_strikethrough_16__clip_cell",
                      tooltip: s.$t("toolbar.start.strikeThrough"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Z, {
                      cmd: o(g).Superscript,
                      "icon-name": "Ribbon_word_up2_16__clip_cell",
                      tooltip: s.$t("toolbar.start.superscript"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Z, {
                      cmd: o(g).Subscript,
                      "icon-name": "Ribbon_word_down2_16__clip_cell",
                      tooltip: s.$t("toolbar.start.subscript"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(vt, {
                      cmd: o(g).TextHighlight,
                      "icon-name": "Ribbon_word_fill_color_16__clip_cell",
                      tooltip: s.$t("toolbar.start.textHighlight.title"),
                      "show-fill": !0,
                      class: "global-small-icon-dropdown-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Ee, {
                      cmd: o(g).FontColor,
                      "show-auto": !0,
                      "icon-name": "Ribbon_word_text_color_16__clip_cell",
                      tooltip: s.$t("toolbar.start.fontClolor"),
                      class: "global-small-icon-dropdown-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Z, {
                      cmd: o(g).CharacterShading,
                      "icon-name": "Ribbon_word_Character_Shading_16__clip_cell",
                      tooltip: s.$t("toolbar.start.characterShading"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["command", "tooltip"])
      ]);
    };
  }
}), Mo = /* @__PURE__ */ W(Bo, [["__scopeId", "data-v-8a808681"]]), Do = { class: "trigger-wrapper" }, zo = /* @__PURE__ */ T({
  __name: "CommandBigIconPopoverButton",
  props: {
    show: { type: Boolean },
    cmd: {},
    label: {},
    iconName: {},
    x: {},
    y: {},
    placement: { default: "bottom" }
  },
  emits: ["update:show"],
  setup(n, { emit: l }) {
    const t = U(), a = n, i = x(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), d = x(() => t == null ? void 0 : t.getters["command/active"](a.cmd)), s = F(O), m = l;
    function c(v) {
      const p = { value: v };
      s.run(a.cmd, p);
    }
    function b(v) {
      m("update:show", v);
    }
    return (v, p) => (h(), k("div", null, [
      e(o(ke), {
        show: n.show,
        trigger: "click",
        placement: n.placement,
        "onUpdate:show": b
      }, {
        trigger: u(() => [
          C("div", Do, [
            e(o(Ne), {
              label: n.label,
              "resource-image": o(M).image,
              disabled: !i.value,
              active: d.value,
              showArrow: !0,
              x: n.x,
              y: n.y,
              "image-width": o(M).width,
              "icon-name": n.iconName
            }, null, 8, ["label", "resource-image", "disabled", "active", "x", "y", "image-width", "icon-name"])
          ])
        ]),
        default: u(() => [
          _e(v.$slots, "popover", { runCommand: c }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show", "placement"])
    ]));
  }
}), gt = /* @__PURE__ */ W(zo, [["__scopeId", "data-v-b8cf0051"]]), Fo = { style: { width: "350px", "font-size": "12px" } }, No = { class: "global-basic-display-text panel-title shape-panel-title" }, Oo = { class: "shape-lines-container" }, Uo = { style: { display: "flex", "align-items": "center" } }, Ho = { class: "shape-item" }, Vo = /* @__PURE__ */ T({
  __name: "ShapePopupContent",
  props: /* @__PURE__ */ Ce({
    cmd: {},
    title: {},
    iconSize: { default: 18 },
    iconColor: { default: "var(--icon-primary)" }
  }, {
    show: {
      default: !1,
      type: Boolean
    },
    showModifiers: {}
  }),
  emits: /* @__PURE__ */ Ce(["trigger"], ["update:show"]),
  setup(n, { emit: l }) {
    const t = F(O), a = U(), i = n, d = l, s = Re(n, "show"), m = x(() => a == null ? void 0 : a.getters["command/shapeList"]);
    function c(v, p) {
      d("trigger"), s.value = !1, v = JSON.parse(JSON.stringify({ ...v })), t.run(i.cmd, { value: { ...v, group: p.group } });
    }
    function b(v, p) {
      var f;
      let r = p.group;
      return r = ((f = r.match(/\S+/g)) == null ? void 0 : f.map(($) => $[0].toUpperCase() + $.slice(1)).join("")) + "", r = r[0].toLowerCase() + r.slice(1), r + "--" + v.id;
    }
    return (v, p) => (h(), k("div", Fo, [
      e(o(St), { "max-height": 400 }, {
        default: u(() => [
          C("div", No, A(n.title), 1),
          (h(!0), k(le, null, ae(m.value, (r) => (h(), k("div", {
            key: r.group
          }, [
            C("div", Oo, [
              C("div", Uo, [
                q(A(r.UIName) + " ", 1),
                e(o(L), {
                  vertical: !1,
                  margin: "0px 8px",
                  style: { "flex-grow": "1" }
                })
              ]),
              C("div", Ho, [
                (h(!0), k(le, null, ae(r.elements, (f) => (h(), H(o(ge), {
                  key: f.id || f.presetType,
                  onClick: ($) => c(f, r)
                }, {
                  trigger: u(() => [
                    e(o(ee), {
                      scope: "common",
                      name: b(f, r),
                      "icon-color": n.iconColor,
                      size: n.iconSize || 18,
                      style: { margin: "4px" }
                    }, null, 8, ["name", "icon-color", "size"])
                  ]),
                  default: u(() => [
                    q(" " + A(f.UIName), 1)
                  ]),
                  _: 2
                }, 1032, ["onClick"]))), 128))
              ])
            ])
          ]))), 128))
        ]),
        _: 1
      })
    ]));
  }
}), Wo = /* @__PURE__ */ W(Vo, [["__scopeId", "data-v-2f6211f9"]]), Go = { style: { display: "flex", gap: "8px" } }, Lo = /* @__PURE__ */ T({
  __name: "InsertShape",
  setup(n) {
    const l = F(O), t = I(!1);
    return ne(() => t.value, (a) => {
      a && l.run(g.GetShapeTypeList, void 0);
    }), (a, i) => (h(), k("div", Go, [
      e(gt, {
        cmd: o(g).InsertShape,
        label: a.$t("toolbar.insert.shapes.name"),
        "icon-name": "insert_shape",
        placement: "bottom-start",
        show: t.value,
        "onUpdate:show": i[1] || (i[1] = (d) => t.value = d)
      }, {
        popover: u(() => [
          e(Wo, {
            show: t.value,
            "onUpdate:show": i[0] || (i[0] = (d) => t.value = d),
            cmd: o(g).InsertShape,
            title: a.$t("toolbar.insert.shapes.title")
          }, null, 8, ["show", "cmd", "title"])
        ]),
        _: 1
      }, 8, ["cmd", "label", "show"])
    ]));
  }
}), Oe = /* @__PURE__ */ T({
  __name: "CommandBigIconDropDownButton",
  props: /* @__PURE__ */ Ce({
    cmd: {},
    label: {},
    iconName: {},
    x: {},
    y: {},
    isActiveOption: { type: Boolean },
    getValueCommand: {},
    commandHandler: { type: Function },
    dropdownOptions: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(n) {
    const l = U(), t = Re(n, "modelValue"), a = n, i = x(() => l == null ? void 0 : l.getters["command/can"](a.cmd)), d = x(() => l == null ? void 0 : l.getters["command/active"](a.cmd)), s = x(() => l == null ? void 0 : l.getters["command/getVal"](a.cmd)), m = x(() => a.isActiveOption ? je(a.dropdownOptions, s, a.isActiveOption) : ({ node: r, option: f }) => r), c = F(O), b = Le(x(() => a.dropdownOptions), t, s);
    function v(r) {
      p(r);
    }
    ne(() => t.value, (r) => {
      !a.isActiveOption || !a.getValueCommand || r && c.run(a.getValueCommand, { value: void 0 });
    });
    function p(r) {
      const f = { value: r };
      a.commandHandler ? a.commandHandler(f, a.cmd) : c.run(a.cmd, f);
    }
    return (r, f) => (h(), k("div", null, [
      e(o(Ge), {
        trigger: "click",
        placement: "bottom-start",
        options: o(b),
        onSelect: v,
        show: t.value,
        "render-option": m.value,
        "onUpdate:show": f[0] || (f[0] = ($) => t.value = $)
      }, {
        default: u(() => [
          C("span", null, [
            e(o(Ne), {
              label: n.label,
              "resource-image": o(M).image,
              disabled: !i.value,
              active: d.value,
              showArrow: !0,
              x: n.x,
              y: n.y,
              "image-width": o(M).width,
              show: t.value,
              "icon-name": n.iconName
            }, null, 8, ["label", "resource-image", "disabled", "active", "x", "y", "image-width", "show", "icon-name"])
          ])
        ]),
        _: 1
      }, 8, ["options", "show", "render-option"])
    ]));
  }
}), jo = /* @__PURE__ */ T({
  __name: "InsertTextBox",
  setup(n) {
    const { t: l } = Y(), t = F(O), a = I([
      {
        label: `${l("toolbar.insert.textBox.horizontal")}`,
        key: "text",
        disabled: !1,
        icon: oe("horizontalTextBox_16")
      },
      {
        label: `${l("toolbar.insert.textBox.vertical")}`,
        key: "vertText",
        disabled: !1,
        icon: oe("verticalTextBox_16")
      }
    ]);
    function i(d) {
      t.run(g.InsertTextBox, { value: d.value });
    }
    return (d, s) => (h(), H(Oe, {
      cmd: o(g).InsertTextBox,
      label: d.$t("toolbar.insert.textBox.name"),
      "icon-name": "insert_textbox",
      dropdownOptions: a.value,
      "command-handler": i
    }, null, 8, ["cmd", "label", "dropdownOptions"]));
  }
}), Eo = { style: { display: "flex", gap: "8px" } }, Yo = /* @__PURE__ */ T({
  __name: "InsertSeparatorGroup",
  setup(n) {
    return (l, t) => (h(), k("div", Eo, [
      e(Oe, {
        cmd: o(g).InsertSeparator,
        label: l.$t("toolbar.insert.separator"),
        "icon-name": "Ribbon_Word_insert_page_break_24__clip_cell",
        "dropdown-options": [
          { key: "pageSeparator", label: l.$t("toolbar.insert.insertPageSeparator") },
          {
            key: "sectionSeparator",
            label: l.$t("toolbar.insert.insertSectionSeparator"),
            children: [
              {
                label: l.$t("toolbar.insert.nextPage"),
                key: "nextPage"
              },
              {
                label: l.$t("toolbar.insert.continuousPage"),
                key: "continuousPage"
              },
              {
                label: l.$t("toolbar.insert.evenPage"),
                key: "evenPage"
              },
              {
                label: l.$t("toolbar.insert.oddPage"),
                key: "oddPage"
              }
            ]
          }
        ]
      }, null, 8, ["cmd", "label", "dropdown-options"])
    ]));
  }
}), Ko = { class: "custom-panel" }, Xo = { class: "custom-row" }, Jo = { class: "global-basic-display-text text" }, Qo = { class: "custom-row" }, Zo = { class: "global-basic-display-text text" }, qo = /* @__PURE__ */ T({
  __name: "InsertTableDialog",
  setup(n, { expose: l }) {
    const t = I(!1), a = I(!1), i = I(""), d = I(1), s = I(32767), m = I(!1), c = I(""), b = I(1), v = I(63), p = I(0), r = I(0);
    let f = null;
    function $(y) {
      S(y, d.value, s.value) ? (a.value = !1, i.value = "") : (a.value = !0, i.value = "error");
    }
    function _(y) {
      S(y, b.value, v.value) ? (m.value = !1, c.value = "") : (m.value = !0, c.value = "error");
    }
    function S(y, w, B) {
      const E = Number(y);
      return y === "" || !isNaN(E) && E >= w && E <= B;
    }
    function G(y, w) {
      y && (p.value = y.row, r.value = y.column), a.value = !1, i.value = "", m.value = !1, c.value = "", f = w, t.value = !0;
    }
    function R() {
      p.value < d.value || p.value > s.value || r.value < b.value || r.value > v.value || (f && f({
        rows: p.value,
        cols: r.value
      }), t.value = !1);
    }
    function D() {
      t.value = !1;
    }
    return l({
      openPopover: G
    }), (y, w) => (h(), k("div", null, [
      e(o(ut), {
        show: t.value,
        "onUpdate:show": w[2] || (w[2] = (B) => t.value = B),
        title: y.$t("dialogs.insertTable.title"),
        width: 240
      }, {
        action: u(() => [
          e(o(ze), {
            label: y.$t("common.cancel"),
            onClickButton: D,
            type: "standard"
          }, null, 8, ["label"]),
          e(o(ze), {
            label: y.$t("common.confirm"),
            onClickButton: R
          }, null, 8, ["label"])
        ]),
        default: u(() => [
          C("div", Ko, [
            C("div", Xo, [
              C("span", Jo, A(y.$t("dialogs.insertTable.row")), 1),
              e(o(Me), {
                "validation-status": i.value,
                feedback: a.value ? y.$t("dialogs.insertTable.rowErrorMessage") : ""
              }, {
                default: u(() => [
                  e(o(De), {
                    value: p.value,
                    "onUpdate:value": w[0] || (w[0] = (B) => p.value = B),
                    class: "custom-input-num",
                    "show-step-button": !0,
                    precision: 0,
                    min: d.value,
                    max: s.value,
                    onKeydown: Ae(R, ["enter"]),
                    onInput: $
                  }, null, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["validation-status", "feedback"])
            ]),
            C("div", Qo, [
              C("span", Zo, A(y.$t("dialogs.insertTable.column")), 1),
              e(o(Me), {
                "validation-status": c.value,
                feedback: m.value ? y.$t("dialogs.insertTable.columnErrorMessage") : ""
              }, {
                default: u(() => [
                  e(o(De), {
                    value: r.value,
                    "onUpdate:value": w[1] || (w[1] = (B) => r.value = B),
                    class: "custom-input-num",
                    "show-step-button": !0,
                    precision: 0,
                    min: b.value,
                    max: v.value,
                    onKeydown: Ae(R, ["enter"]),
                    onInput: _
                  }, null, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["validation-status", "feedback"])
            ])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), el = /* @__PURE__ */ W(qo, [["__scopeId", "data-v-f1214a45"]]), tl = { style: { display: "flex", gap: "8px" } }, ol = { class: "insert-table-popover" }, ll = { class: "global-basic-display-text grid-label" }, al = { key: 0 }, nl = { key: 1 }, il = ["onMouseenter", "onClick"], sl = 10, rl = 10, cl = /* @__PURE__ */ T({
  __name: "InsertTableButton",
  setup(n) {
    const l = I(!1), t = I(null), a = I(0), i = I(0);
    function d(c, b, v) {
      "" + c + b + l.value, l.value === !0 && v({ rows: c, cols: b }), l.value = !1;
    }
    function s(c) {
      var b;
      l.value = !1, (b = t == null ? void 0 : t.value) == null || b.openPopover(
        {
          row: 3,
          column: 4
        },
        (v) => {
          c(v);
        }
      );
    }
    function m() {
      a.value = 0, i.value = 0;
    }
    return (c, b) => {
      const v = P("n-icon"), p = P("n-button");
      return h(), k("div", tl, [
        e(gt, {
          cmd: o(g).InsertTable,
          label: c.$t("toolbar.insert.table"),
          x: -216,
          y: -30,
          show: l.value,
          "onUpdate:show": b[0] || (b[0] = (r) => l.value = r)
        }, {
          popover: u(({ runCommand: r }) => [
            C("div", ol, [
              C("div", ll, [
                a.value + i.value != 0 ? (h(), k("span", al, A(a.value + c.$t("toolbar.insert.row")) + " × " + A(i.value + c.$t("toolbar.insert.column")) + " " + A(c.$t("toolbar.insert.tabletip")), 1)) : (h(), k("span", nl, A(c.$t("toolbar.insert.insertTable")), 1))
              ]),
              C("div", {
                class: "table-grid",
                onMouseleave: m
              }, [
                (h(), k(le, null, ae(sl, (f) => C("div", {
                  key: "row-" + f,
                  class: "grid-row"
                }, [
                  (h(), k(le, null, ae(rl, ($) => C("div", {
                    key: "col-" + $,
                    class: pe(["grid-cell", { selected: f <= a.value && $ <= i.value }]),
                    onMouseenter: (_) => {
                      a.value = f, i.value = $;
                    },
                    onClick: (_) => d(f, $, r)
                  }, null, 42, il)), 64))
                ])), 64))
              ], 32),
              e(p, {
                text: "",
                onClick: (f) => s(r),
                class: "global-basic-display-text action-text more-button",
                "icon-placement": "right",
                color: "#131313"
              }, {
                icon: u(() => [
                  e(v, { size: "12" }, {
                    default: u(() => [
                      e(o(Ke))
                    ]),
                    _: 1
                  })
                ]),
                default: u(() => [
                  q(" " + A(c.$t("toolbar.insert.insertTable")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ]),
          _: 1
        }, 8, ["cmd", "label", "show"]),
        e(el, {
          ref_key: "InsertTableDialogRef",
          ref: t
        }, null, 512)
      ]);
    };
  }
}), dl = /* @__PURE__ */ W(cl, [["__scopeId", "data-v-7fb50ecb"]]), ul = { style: { display: "flex", gap: "8px" } }, ml = /* @__PURE__ */ T({
  __name: "SearchWordButton",
  setup(n) {
    return (l, t) => (h(), k("div", ul, [
      e(ue, {
        cmd: o(g).SearchReplaceWord,
        label: l.$t("toolbar.start.search"),
        x: -120,
        y: -30
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), pl = { class: "custom-panel" }, bl = { class: "custom-row" }, vl = { class: "global-basic-display-text text" }, gl = { class: "custom-row" }, hl = { class: "global-basic-display-text text" }, fl = /* @__PURE__ */ T({
  __name: "PaperSizeSettingDialog",
  setup(n, { expose: l }) {
    const t = I(!1), a = I(!1), i = I(""), d = I(!1), s = I(""), m = I(0.26), c = I(55.87), b = I(0), v = I(0);
    let p = null;
    function r(R) {
      $(R, m.value, c.value) ? (a.value = !1, i.value = "") : (a.value = !0, i.value = "error");
    }
    function f(R) {
      $(R, m.value, c.value) ? (d.value = !1, s.value = "") : (d.value = !0, s.value = "error");
    }
    function $(R, D, y) {
      const w = Number(R);
      return R === "" || !isNaN(w) && w >= D && w <= y;
    }
    function _(R, D) {
      R && (b.value = R.width, v.value = R.height), a.value = !1, i.value = "", d.value = !1, s.value = "", p = D, t.value = !0;
    }
    function S() {
      b.value < m.value || b.value > c.value || v.value < m.value || v.value > c.value || (p && p({
        width: b.value,
        height: v.value
      }), t.value = !1);
    }
    function G() {
      t.value = !1;
    }
    return l({
      openPopover: _
    }), (R, D) => (h(), k("div", null, [
      e(o(ut), {
        show: t.value,
        "onUpdate:show": D[2] || (D[2] = (y) => t.value = y),
        title: R.$t("dialogs.paperSizeSet.title"),
        width: 260
      }, {
        action: u(() => [
          e(o(ze), {
            label: R.$t("common.cancel"),
            onClickButton: G,
            type: "standard"
          }, null, 8, ["label"]),
          e(o(ze), {
            label: R.$t("common.confirm"),
            onClickButton: S
          }, null, 8, ["label"])
        ]),
        default: u(() => [
          C("div", pl, [
            C("div", bl, [
              C("span", vl, A(R.$t("dialogs.paperSizeSet.width")), 1),
              e(o(Me), {
                "validation-status": i.value,
                feedback: a.value ? R.$t("dialogs.paperSizeSet.errorMessage") : "",
                class: "custom-input-num"
              }, {
                default: u(() => [
                  e(o(De), {
                    value: b.value,
                    "onUpdate:value": D[0] || (D[0] = (y) => b.value = y),
                    min: m.value,
                    max: c.value,
                    onKeydown: Ae(S, ["enter"]),
                    onInput: r
                  }, {
                    suffix: u(() => [
                      q(A(R.$t("common.unit.CM")), 1)
                    ]),
                    _: 1
                  }, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["validation-status", "feedback"])
            ]),
            C("div", gl, [
              C("span", hl, A(R.$t("dialogs.paperSizeSet.height")), 1),
              e(o(Me), {
                "validation-status": s.value,
                feedback: d.value ? R.$t("dialogs.paperSizeSet.errorMessage") : "",
                class: "custom-input-num"
              }, {
                default: u(() => [
                  e(o(De), {
                    value: v.value,
                    "onUpdate:value": D[1] || (D[1] = (y) => v.value = y),
                    min: m.value,
                    max: c.value,
                    onKeydown: Ae(S, ["enter"]),
                    onInput: f
                  }, {
                    suffix: u(() => [
                      q(A(R.$t("common.unit.CM")), 1)
                    ]),
                    _: 1
                  }, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["validation-status", "feedback"])
            ])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), _l = /* @__PURE__ */ W(fl, [["__scopeId", "data-v-573783a2"]]), ot = /* @__PURE__ */ T({
  __name: "CommandDropdownPopoverBigButton",
  props: {
    show: { type: Boolean },
    cmd: {},
    label: {},
    iconName: {},
    x: {},
    y: {},
    dropdownOptions: {}
  },
  emits: ["update:show"],
  setup(n, { emit: l }) {
    const t = U(), a = n, i = l, d = x(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), s = x(() => t == null ? void 0 : t.getters["command/active"](a.cmd)), m = F(O);
    function c(p) {
      b(p);
    }
    function b(p) {
      const r = { value: p };
      m.run(a.cmd, r);
    }
    function v(p) {
      i("update:show", p);
    }
    return (p, r) => (h(), k("div", null, [
      e(o(mt), {
        show: n.show,
        options: n.dropdownOptions,
        disabled: !d.value,
        onSelect: c,
        "onUpdate:show": v
      }, {
        option: u(({ item: f, checked: $ }) => [
          _e(p.$slots, "option", {
            item: f,
            checked: $
          })
        ]),
        footer: u(() => [
          _e(p.$slots, "footer", { runCommand: b })
        ]),
        default: u(() => [
          C("span", null, [
            e(o(Ne), {
              label: n.label,
              "resource-image": o(M).image,
              disabled: !d.value,
              active: s.value,
              showArrow: !0,
              x: n.x,
              y: n.y,
              "image-width": o(M).width,
              "icon-name": n.iconName
            }, null, 8, ["label", "resource-image", "disabled", "active", "x", "y", "image-width", "icon-name"])
          ])
        ]),
        _: 3
      }, 8, ["show", "options", "disabled"])
    ]));
  }
}), wl = { style: { display: "flex", gap: "8px" } }, yl = { class: "paper-size-option" }, Cl = { style: { padding: "0px 5px" } }, kl = /* @__PURE__ */ T({
  __name: "PageSettingGroup",
  setup(n) {
    const l = I(null), t = I(!1), a = I(!1);
    function i(d) {
      var s;
      a.value = !1, (s = l == null ? void 0 : l.value) == null || s.openPopover(
        {
          width: 21,
          height: 29.7
        },
        (m) => {
          d(m);
        }
      );
    }
    return (d, s) => {
      const m = P("n-ellipsis"), c = P("n-icon"), b = P("n-button");
      return h(), k("div", wl, [
        e(ot, {
          show: t.value,
          "onUpdate:show": s[0] || (s[0] = (v) => t.value = v),
          cmd: o(g).PaperOrientation,
          label: d.$t("toolbar.layout.paperOrientation"),
          "icon-name": "Ribbon_Word_paper_orientation_24__clip_cell",
          "dropdown-options": [
            {
              value: "paperHorizontal",
              label: d.$t("toolbar.layout.paperHorizontal")
            },
            { value: "paperVertical", label: d.$t("toolbar.layout.paperVertical") }
          ]
        }, {
          option: u(({ item: v }) => [
            e(m, { style: { "max-width": "200px" } }, {
              default: u(() => [
                q(A(v.label), 1)
              ]),
              _: 2
            }, 1024)
          ]),
          _: 1
        }, 8, ["show", "cmd", "label", "dropdown-options"]),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ot, {
          cmd: o(g).PaperSize,
          label: d.$t("toolbar.layout.paperSize"),
          "icon-name": "Ribbon_Word_paper_size_24__clip_cell",
          "dropdown-options": o(_t),
          show: a.value,
          "onUpdate:show": s[1] || (s[1] = (v) => a.value = v)
        }, {
          option: u(({ item: v, checked: p }) => [
            C("div", yl, [
              C("div", {
                class: "global-basic-display-text paper-label",
                style: Q(p ? { color: "white" } : {})
              }, A(d.$t("toolbar.layout.paperSizeLabel." + v.value)), 5),
              C("div", {
                class: "global-basic-display-text paper-desp",
                style: Q(p ? { color: "white" } : {})
              }, A(v.width + d.$t("common.unit.CM")) + " x " + A(v.height + d.$t("common.unit.CM")), 5)
            ])
          ]),
          footer: u(({ runCommand: v }) => [
            e(o(L), { margin: 5 }),
            C("div", Cl, [
              e(b, {
                text: "",
                class: "global-basic-display-text action-text paper-setting-button",
                "icon-placement": "right",
                onClick: (p) => i(v),
                color: "#131313"
              }, {
                icon: u(() => [
                  e(c, { size: "12" }, {
                    default: u(() => [
                      e(o(Ke))
                    ]),
                    _: 1
                  })
                ]),
                default: u(() => [
                  q(" " + A(d.$t("toolbar.layout.paperSetting")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ]),
          _: 1
        }, 8, ["cmd", "label", "dropdown-options", "show"]),
        e(_l, {
          ref_key: "PaperSizeSettingDialogRef",
          ref: l
        }, null, 512)
      ]);
    };
  }
}), xl = /* @__PURE__ */ W(kl, [["__scopeId", "data-v-2cd2be5d"]]), $l = { class: "style-group" }, Sl = { class: "style-strip" }, Il = ["disabled", "title", "onClick"], Tl = ["src", "alt"], Al = { class: "style-name" }, Rl = { class: "style-gallery" }, Pl = { class: "gallery-scroll" }, Bl = { class: "gallery-grid" }, Ml = ["title", "onClick"], Dl = ["src", "alt"], zl = { class: "style-name" }, Fl = { class: "group-label" }, Nl = /* @__PURE__ */ T({
  __name: "StyleGroup",
  setup(n) {
    const { locale: l, t, te: a } = Y(), i = [
      // { id: "style1", name: "样式1", previewText: "AaBbCcDd", color: "#ed6a2c", fontWeight: 600 },
      // { id: "normal", name: "正文", previewText: "AaBbCcDd", color: "#222222" },
      // { id: "heading1", name: "标题 1", previewText: "AaBb", color: "#2f75b5", fontSize: 26 },
      // { id: "heading2", name: "标题 2", previewText: "AaBb", color: "#4472c4", fontSize: 22 },
      // { id: "title", name: "标题", previewText: "AaB", color: "#111111", fontSize: 28 },
      // { id: "subtitle", name: "副标题", previewText: "AaBbCc", color: "#7f7f7f", fontSize: 18 },
      // { id: "subtleEmphasis", name: "不明显强调", previewText: "AaBbCc", color: "#595959", fontStyle: "italic" },
      // { id: "emphasis", name: "强调", previewText: "AaBbCc", color: "#222222", fontStyle: "italic", fontWeight: 600 },
      // { id: "intenseEmphasis", name: "明显强调", previewText: "AaBbCc", color: "#4472c4", fontStyle: "italic" },
      // { id: "strong", name: "要点", previewText: "AaBbCc", color: "#111111", fontWeight: 700 },
      // { id: "quote", name: "引用", previewText: "AaBbCc", color: "#595959", fontStyle: "italic" },
      // { id: "intenseQuote", name: "明显引用", previewText: "AaBbCc", color: "#4472c4", fontStyle: "italic" },
    ], d = U(), s = F(O), m = I(i), c = I(!1), b = x(
      () => d.getters["command/can"](g.ApplyStyle)
    ), v = x(
      () => d.getters["file/paraStyleId"]
    ), p = x(() => d.state.file.isReady), r = x(() => {
      const y = m.value, w = v.value, B = y.slice(0, 4), E = y.find((ie) => ie.id === w);
      return !E || B.some((ie) => ie.id === w) || (B[3] = E), B;
    });
    ne(
      p,
      (y) => {
        y && _();
      },
      { immediate: !0 }
    );
    const f = (y) => l.value !== "zh-CN" ? y.name : y.name.trim().split(/\s+/).map((E) => {
      const N = `toolbar.start.style.${E}`;
      return a(N) ? t(N) : E;
    }).join("") || y.name;
    function $(y) {
      return y.map((w, B) => ({
        id: String(w.id ?? B),
        name: String(w.name ?? ""),
        image: w.texture || ""
      })).filter((w) => w.name);
    }
    function _() {
      try {
        const E = s.api.getStyles(78, 27, "AaBbCc"), N = Array.isArray(E) ? $(E) : [];
        N.length && (m.value = N);
      } catch {
        m.value = i;
      }
    }
    function S(y) {
      c.value = y, y && _();
    }
    function G(y) {
      return {
        color: y.color || "var(--primary-text)",
        fontFamily: y.fontFamily,
        fontSize: `${Math.min(y.fontSize || 20, 28)}px`,
        fontWeight: y.fontWeight,
        fontStyle: y.fontStyle
      };
    }
    function R(y) {
      s.run(g.ApplyStyle, { value: y }), d.commit("command/setState", {
        cmd: g.ApplyStyle,
        ui: { value: y }
      }), c.value = !1;
    }
    function D() {
      s.api.clearStyle(), c.value = !1;
    }
    return (y, w) => {
      const B = P("n-icon"), E = P("n-button");
      return h(), k("div", $l, [
        C("div", Sl, [
          (h(!0), k(le, null, ae(r.value, (N) => (h(), k("button", {
            key: N.id,
            type: "button",
            class: pe(["style-tile", { active: v.value === N.id }]),
            disabled: !b.value,
            title: f(N),
            onClick: (ie) => R(N.id)
          }, [
            N.image ? (h(), k("img", {
              key: 0,
              src: N.image,
              alt: N.name,
              class: "style-image"
            }, null, 8, Tl)) : (h(), k("span", {
              key: 1,
              class: "style-preview",
              style: Q(G(N))
            }, A(N.previewText), 5)),
            C("span", Al, A(f(N)), 1)
          ], 10, Il))), 128)),
          e(o(ke), {
            show: c.value,
            trigger: "click",
            placement: "bottom-end",
            space: 4,
            "onUpdate:show": S,
            onClickoutside: w[2] || (w[2] = (N) => c.value = !1)
          }, {
            trigger: u(() => [
              e(E, {
                class: "gallery-trigger",
                disabled: !b.value,
                title: y.$t("toolbar.start.styleGallery")
              }, {
                icon: u(() => [
                  e(B, { size: "14" }, {
                    default: u(() => [
                      e(o(me))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["disabled", "title"])
            ]),
            default: u(() => [
              C("div", Rl, [
                C("div", Pl, [
                  C("div", Bl, [
                    (h(!0), k(le, null, ae(m.value, (N) => (h(), k("button", {
                      key: N.id,
                      type: "button",
                      class: pe(["style-tile gallery-tile", { active: v.value === N.id }]),
                      title: f(N),
                      onMousedown: w[0] || (w[0] = $e(() => {
                      }, ["prevent"])),
                      onClick: (ie) => R(N.id)
                    }, [
                      N.image ? (h(), k("img", {
                        key: 0,
                        src: N.image,
                        alt: N.name,
                        class: "style-image"
                      }, null, 8, Dl)) : (h(), k("span", {
                        key: 1,
                        class: "style-preview",
                        style: Q(G(N))
                      }, A(N.previewText), 5)),
                      C("span", zl, A(f(N)), 1)
                    ], 42, Ml))), 128))
                  ]),
                  C("button", {
                    type: "button",
                    class: "clear-formatting",
                    onMousedown: w[1] || (w[1] = $e(() => {
                    }, ["prevent"])),
                    onClick: D
                  }, [
                    e(B, { size: "16" }, {
                      default: u(() => [
                        e(o(Nt))
                      ]),
                      _: 1
                    }),
                    C("span", null, A(y.$t("toolbar.start.clearFormattingFromStyles")), 1)
                  ], 32)
                ])
              ])
            ]),
            _: 1
          }, 8, ["show"])
        ]),
        C("div", Fl, A(y.$t("toolbar.start.styles")), 1)
      ]);
    };
  }
}), Ol = /* @__PURE__ */ W(Nl, [["__scopeId", "data-v-1c7ca459"]]), Ul = { class: "global-basic-display-text label-text" }, Hl = { class: "global-basic-display-text label-text" }, Vl = /* @__PURE__ */ T({
  __name: "SmallIconTextButton",
  props: {
    label: {},
    tooltip: {},
    disabled: { type: Boolean },
    iconName: {},
    resourceImage: {},
    imageWidth: {},
    x: {},
    y: {},
    showArrow: { type: Boolean },
    active: { type: Boolean },
    buttonWidth: { default: 50 },
    buttonHeight: { default: 20 },
    show: { type: Boolean }
  },
  setup(n) {
    const l = n, t = x(
      () => l.iconName ? { name: l.iconName } : {
        x: l.x,
        y: l.y,
        source: l.resourceImage,
        imageWidth: l.imageWidth
      }
    ), a = {
      Button: {
        // default
        color: "transparent",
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
    }, i = {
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
    }, d = x(() => l.active ? i : a);
    return (s, m) => {
      const c = P("n-icon"), b = P("n-button"), v = P("n-config-provider");
      return h(), H(v, { "theme-overrides": d.value }, {
        default: u(() => [
          n.tooltip ? (h(), H(o(ge), { key: 0 }, {
            trigger: u(() => [
              e(b, {
                class: "small-icon-btn button-content",
                disabled: n.disabled,
                style: Q({ width: "max-content", minWidth: n.buttonWidth + "px", height: n.buttonHeight + "px", display: "flex" })
              }, {
                default: u(() => [
                  e(o(ee), ye(t.value, {
                    size: 16,
                    style: { "margin-right": "5px" }
                  }), null, 16),
                  C("span", Ul, A(n.label), 1),
                  n.showArrow ? (h(), H(c, {
                    key: 0,
                    size: "12",
                    style: { "margin-left": "2px" },
                    class: pe(n.show ? "rotate-180" : "")
                  }, {
                    default: u(() => [
                      e(o(me))
                    ]),
                    _: 1
                  }, 8, ["class"])) : he("", !0)
                ]),
                _: 1
              }, 8, ["disabled", "style"])
            ]),
            default: u(() => [
              q(" " + A(n.tooltip), 1)
            ]),
            _: 1
          })) : (h(), H(b, {
            key: 1,
            class: "small-icon-btn button-content",
            disabled: n.disabled,
            title: n.label,
            style: Q({ width: "max-content", minWidth: n.buttonWidth + "px", height: n.buttonHeight + "px" })
          }, {
            default: u(() => [
              e(o(ee), ye(t.value, {
                size: 16,
                style: { "margin-right": "5px" }
              }), null, 16),
              C("span", Hl, A(n.label), 1),
              n.showArrow ? (h(), H(c, {
                key: 0,
                size: "12",
                style: { "margin-left": "2px" },
                class: pe(n.show ? "rotate-180" : "")
              }, {
                default: u(() => [
                  e(o(me))
                ]),
                _: 1
              }, 8, ["class"])) : he("", !0)
            ]),
            _: 1
          }, 8, ["disabled", "title", "style"]))
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), ht = /* @__PURE__ */ W(Vl, [["__scopeId", "data-v-b0f54bd3"]]), Wl = /* @__PURE__ */ T({
  __name: "CommandSmallIconTextButton",
  props: {
    cmd: {},
    label: {},
    iconName: {},
    x: {},
    y: {},
    tooltip: {},
    showArrow: { type: Boolean },
    show: { type: Boolean },
    disabled: { type: Boolean },
    useDisabled: { type: Boolean, default: !1 },
    buttonWidth: {},
    padding: {},
    commandHandler: {}
  },
  setup(n) {
    const l = n, t = U(), a = x(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), i = F(O);
    function d() {
      if (l.commandHandler) {
        l.commandHandler(l.cmd);
        return;
      }
      i.run(l.cmd, void 0);
    }
    return (s, m) => (h(), k("div", null, [
      e(ht, {
        label: n.label,
        "resource-image": o(M).image,
        "button-height": 24,
        "button-width": n.buttonWidth,
        "icon-name": n.iconName,
        disabled: n.useDisabled ? n.disabled : !a.value,
        showArrow: n.showArrow,
        x: n.x,
        y: n.y,
        tooltip: n.tooltip,
        show: n.show,
        padding: n.padding,
        "image-width": o(M).width,
        onClick: d
      }, null, 8, ["label", "resource-image", "button-width", "icon-name", "disabled", "showArrow", "x", "y", "tooltip", "show", "padding", "image-width"])
    ]));
  }
}), Pe = /* @__PURE__ */ W(Wl, [["__scopeId", "data-v-16190658"]]), Gl = { class: "global-basic-display-text label-text" }, Ll = { class: "global-basic-display-text label-text" }, jl = /* @__PURE__ */ T({
  __name: "ShowCommentBigButton",
  props: /* @__PURE__ */ Ce({
    cmd: {},
    label: {},
    iconName: {},
    x: {},
    y: {},
    tooltip: {},
    isActiveOption: { type: Boolean },
    getValueCommand: {},
    showArrow: { type: Boolean },
    iconSize: {},
    active: { type: Boolean },
    commandHandler: { type: Function },
    dropdownOptions: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Ce(["changeActive"], ["update:modelValue"]),
  setup(n, { emit: l }) {
    const { t } = Y(), a = F(Fe, null), i = U(), d = Re(n, "modelValue"), s = n, m = x(() => i == null ? void 0 : i.getters["command/can"](s.cmd)), c = x(() => i == null ? void 0 : i.getters["command/getVal"](s.cmd)), b = x(() => c.value === "contextual" || c.value === "list"), v = x(() => s.isActiveOption ? je(s.dropdownOptions, c, s.isActiveOption) : ({ node: y, option: w }) => y), p = F(O), r = s.isActiveOption ? Le(x(() => s.dropdownOptions), d, c) : x(() => s.dropdownOptions), f = x(() => i.getters["panel/editCommentContent"]), $ = x(
      () => s.iconName ? { name: s.iconName } : {
        x: s.x,
        y: s.y,
        source: M.image,
        imageWidth: M.width
      }
    ), _ = {
      Button: {
        // default
        color: "transparent",
        border: "1px solid #e5e5e5",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "1px solid #e5e5e5",
        textColorFocus: "",
        colorFocus: "transparent",
        // hover
        colorHover: "var(--hover-bg)",
        textColorHover: "",
        borderHover: "1px solid #e5e5e5",
        rippleColor: "var(--hover-bg)",
        // active / pressed
        colorPressed: "var(--active-bg)",
        textColorPressed: "",
        borderPressed: "1px solid #e5e5e5",
        // disabled
        borderDisabled: "1px solid #e5e5e5"
      }
    };
    function S(y) {
      const w = (a == null ? void 0 : a.eventTarget) ?? window;
      let B = new Event("Warning");
      B.title = t("panels.comment.dialogTitle"), B.warningContent = t("panels.comment.dialogDesc"), B.confirmName = t("panels.comment.dialogConfirm"), B.cancelName = t("panels.comment.dialogCancel"), B.cancelCallback = y, w.dispatchEvent(B);
    }
    function G(y) {
      f.value === "" || c.value !== "list" ? p.run(s.cmd, { value: y }) : S(() => {
        i.commit("panel/setEditCommentContent", ""), i.commit("panel/closePanel", xe.CommentPanel), R(y);
      });
    }
    function R(y) {
      const w = { type: wt.SET, value: y };
      s.commandHandler ? s.commandHandler(w, s.cmd) : p.run(s.cmd, w);
    }
    function D() {
      "" + c.value;
      let y = i.getters["command/getVal"](s.cmd), w = y === "contextual" || y === "list" ? "hide" : "contextual";
      y === "list" && f.value !== "" ? S(() => {
        i.commit("panel/setEditCommentContent", ""), i.commit("panel/closePanel", xe.CommentPanel), R(w);
      }) : p.run(s.cmd, { value: w });
    }
    return (y, w) => {
      const B = P("n-button"), E = P("n-icon"), N = P("n-button-group"), ie = P("n-config-provider");
      return h(), H(ie, { "theme-overrides": _ }, {
        default: u(() => [
          n.tooltip ? (h(), H(o(ge), { key: 0 }, {
            trigger: u(() => [
              e(N, {
                vertical: "",
                disabled: !m.value,
                size: "small"
              }, {
                default: u(() => [
                  e(B, {
                    onClick: D,
                    style: Q([{ width: "100%" }, { backgroundColor: b.value ? "var(--active-bg)" : "transparent" }])
                  }, {
                    default: u(() => [
                      e(o(ee), ye($.value, {
                        size: n.iconSize || 24
                      }), null, 16, ["size"])
                    ]),
                    _: 1
                  }, 8, ["style"]),
                  e(o(Ge), {
                    placement: "bottom-start",
                    options: o(r),
                    onSelect: G,
                    show: d.value,
                    "render-option": v.value,
                    "onUpdate:show": w[1] || (w[1] = (de) => d.value = de)
                  }, {
                    default: u(() => [
                      e(B, {
                        "icon-placement": "right",
                        onClick: w[0] || (w[0] = (de) => d.value = !d.value),
                        class: "show-button"
                      }, {
                        icon: u(() => [
                          e(E, { size: "12" }, {
                            default: u(() => [
                              re(e(o(fe), null, null, 512), [
                                [ce, d.value]
                              ]),
                              re(e(o(me), null, null, 512), [
                                [ce, !d.value]
                              ])
                            ]),
                            _: 1
                          })
                        ]),
                        default: u(() => [
                          C("span", Gl, A(n.label), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["options", "show", "render-option"])
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: u(() => [
              q(" " + A(n.tooltip), 1)
            ]),
            _: 1
          })) : he("", !0),
          e(N, {
            vertical: "",
            disabled: !m.value,
            size: "small"
          }, {
            default: u(() => [
              e(B, {
                onClick: D,
                style: Q([{ width: "100%" }, { backgroundColor: b.value ? "var(--active-bg)" : "transparent" }])
              }, {
                default: u(() => [
                  e(o(ee), ye($.value, {
                    size: n.iconSize || 24
                  }), null, 16, ["size"])
                ]),
                _: 1
              }, 8, ["style"]),
              e(o(Ge), {
                placement: "bottom-start",
                options: o(r),
                onSelect: G,
                show: d.value,
                "render-option": v.value,
                "onUpdate:show": w[3] || (w[3] = (de) => d.value = de)
              }, {
                default: u(() => [
                  e(B, {
                    "icon-placement": "right",
                    onClick: w[2] || (w[2] = (de) => d.value = !d.value),
                    class: "show-button"
                  }, {
                    icon: u(() => [
                      e(E, { size: "12" }, {
                        default: u(() => [
                          re(e(o(fe), null, null, 512), [
                            [ce, d.value]
                          ]),
                          re(e(o(me), null, null, 512), [
                            [ce, !d.value]
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    default: u(() => [
                      C("span", Ll, A(n.label), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["options", "show", "render-option"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      });
    };
  }
}), El = /* @__PURE__ */ T({
  __name: "CommentGroup",
  setup(n) {
    const { t: l } = Y(), t = U(), a = F(O), i = x(() => t.getters["command/getVal"](g.ShowHideComment)), d = I(!1), s = x(() => t.getters["panel/selectedCommentId"]);
    Xe(() => {
      let p = t.getters["panel/userInfo"];
      (!p || p.id === "") && t.commit("panel/setUserInfo", a.api.getCurrentUser());
    });
    const m = {
      delete: {
        label: `${l("toolbar.review.comment.delete")}`,
        key: "delete",
        disabled: s.value === void 0,
        icon: oe(-960, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            a.run(g.DeleteComment, { value: s.value }), a.store.commit("panel/setSelectedCommentId", "");
          }
        }
      },
      deleteAllInDocument: {
        label: `${l("toolbar.review.comment.deleteAllInDocument")}`,
        key: "deleteAllInDocument",
        disabled: !1,
        icon: oe(-976, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            a.api.deleteAllInDocument(), a.store.commit("panel/setSelectedCommentId", ""), a.store.commit("panel/setChangedCommentId", ""), a.store.commit("panel/setInputingReplyId", ""), a.store.commit("panel/setInputingText", ""), a.store.commit("panel/setShowInputErrMsg", !1);
          }
        }
      }
    }, c = I(Object.values(m));
    ne(s, (p) => {
      let r = !1;
      (p == null || p === "") && (r = !0);
      let $ = "delete";
      b(m[$]) && (m[$].disabled = r), c.value = Object.values(m);
    }, { immediate: !0 });
    function b(p) {
      return p.disabled !== void 0;
    }
    const v = [
      {
        label: `${l("toolbar.review.comment.contextual")}`,
        key: "contextual",
        disabled: !1,
        checked: i.value === "contextual"
      },
      {
        label: `${l("toolbar.review.comment.commentPanel")}`,
        key: "list",
        disabled: !1,
        checked: i.value === "list"
      }
    ];
    return (p, r) => {
      const f = P("n-space");
      return h(), k("div", null, [
        e(f, null, {
          default: u(() => [
            e(f, {
              vertical: "",
              justify: "center"
            }, {
              default: u(() => [
                e(Pe, {
                  cmd: o(g).InsertComment,
                  label: p.$t("toolbar.review.comment.insert"),
                  iconName: "insertComment_24",
                  "button-width": 80,
                  tooltip: p.$t("toolbar.review.comment.insert")
                }, null, 8, ["cmd", "label", "tooltip"]),
                e(be, {
                  cmd: o(g).DeleteComment,
                  x: -960,
                  y: -56,
                  tooltip: p.$t("toolbar.review.comment.delete"),
                  btnDisabled: s.value === void 0 || s.value === null || s.value === "",
                  menuItems: c.value,
                  label: p.$t("toolbar.review.comment.delete")
                }, null, 8, ["cmd", "tooltip", "btnDisabled", "menuItems", "label"])
              ]),
              _: 1
            }),
            e(f, {
              vertical: "",
              justify: "center"
            }, {
              default: u(() => [
                e(Z, {
                  cmd: o(g).PreviousComment,
                  x: -992,
                  y: -56,
                  tooltip: p.$t("toolbar.review.comment.previous"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(Z, {
                  cmd: o(g).NextComment,
                  x: -1008,
                  y: -56,
                  tooltip: p.$t("toolbar.review.comment.next"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"])
              ]),
              _: 1
            }),
            e(jl, {
              cmd: o(g).ShowHideComment,
              label: p.$t("toolbar.review.comment.showHideComment"),
              x: -312,
              y: -32,
              dropdownOptions: v,
              isActiveOption: !0,
              modelValue: d.value,
              "onUpdate:modelValue": r[0] || (r[0] = ($) => d.value = $),
              style: { "margin-left": "5px" }
            }, null, 8, ["cmd", "label", "modelValue"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Yl = /* @__PURE__ */ W(El, [["__scopeId", "data-v-2a218f4f"]]), Kl = { class: "global-basic-display-text label-text" }, Xl = { class: "global-basic-display-text label-text" }, Jl = /* @__PURE__ */ T({
  __name: "SmallIconTextButtonWithArrow",
  props: {
    label: {},
    tooltip: {},
    disabled: { type: Boolean },
    split: { type: Boolean },
    subShowing: { type: Boolean },
    iconName: {},
    iconColor: {},
    resourceImage: {},
    imageWidth: {},
    x: {},
    y: {},
    showColorCube: { type: Boolean },
    color: {}
  },
  emits: ["main-click"],
  setup(n, { emit: l }) {
    const t = n, a = x(() => {
      var $;
      return ($ = t.iconName) != null && $.trim() ? It : ee;
    }), i = x(() => {
      var _;
      const $ = (_ = t.iconName) == null ? void 0 : _.trim();
      return $ ? {
        name: $,
        size: 16,
        color: t.iconColor
      } : {
        x: t.x,
        y: t.y,
        source: t.resourceImage,
        imageWidth: t.imageWidth,
        iconColor: t.iconColor,
        size: 16,
        showColorCube: t.showColorCube,
        color: t.color
      };
    }), d = l, s = I(t.tooltip);
    function m($) {
      t.split && $.stopPropagation(), t.disabled || d("main-click", $);
    }
    const c = x(() => t.subShowing ? f : v.value === "hover" ? r : p), b = x(() => {
      let $ = {};
      return t.subShowing ? ($ = {
        backgroundColor: "var(--active-bg)"
      }, $) : (v.value === "hover" && ($ = {
        backgroundColor: "var(--hover-bg)"
      }), $);
    }), v = I("default"), p = {
      Button: {
        // default
        color: "transparent",
        border: "transparent",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "transparent",
        textColorFocus: "",
        colorFocus: "transparent",
        // hover
        colorHover: "transparent",
        textColorHover: "",
        borderHover: "transparent",
        rippleColor: "transparent",
        // active / pressed
        colorPressed: "transparent",
        textColorPressed: "",
        borderPressed: "transparent",
        // disabled
        borderDisabled: "transparent"
      }
    }, r = {
      Button: {
        // default
        color: "var(--primary-bg)",
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "1px solid var(--button-border)",
        textColorFocus: "",
        colorFocus: "var(--primary-bg)",
        // hover
        colorHover: "var(--primary-bg)",
        textColorHover: "",
        borderHover: "1px solid var(--button-border)",
        rippleColor: "var(--primary-bg)",
        // active / pressed
        colorPressed: "var(--primary-bg)",
        textColorPressed: "",
        borderPressed: "1px solid var(--button-border)",
        // disabled
        borderDisabled: "1px solid var(--button-border)"
      }
    }, f = {
      Button: {
        // default
        color: "var(--primary-bg)",
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "1px solid var(--button-border)",
        textColorFocus: "",
        colorFocus: "var(--primary-bg)",
        // hover
        colorHover: "var(--primary-bg)",
        textColorHover: "",
        borderHover: "1px solid var(--button-border)",
        rippleColor: "var(--primary-bg)",
        // active / pressed
        colorPressed: "var(--primary-bg)",
        textColorPressed: "",
        borderPressed: "1px solid var(--button-border)",
        // disabled
        borderDisabled: "1px solid var(--button-border)"
      }
    };
    return ($, _) => {
      const S = P("n-button"), G = P("n-icon"), R = P("n-button-group"), D = P("n-config-provider");
      return h(), H(D, { "theme-overrides": c.value }, {
        default: u(() => [
          n.tooltip ? (h(), H(o(ge), { key: 0 }, {
            trigger: u(() => [
              e(R, {
                onMouseup: _[0] || (_[0] = (y) => v.value = "hover"),
                onMouseleave: _[1] || (_[1] = (y) => v.value = "default"),
                onMouseenter: _[2] || (_[2] = (y) => v.value = "hover")
              }, {
                default: u(() => [
                  e(S, {
                    class: "small-icon-btn",
                    disabled: n.disabled,
                    onClick: m
                  }, {
                    default: u(() => [
                      (h(), H(qe(a.value), et(tt(i.value)), null, 16)),
                      C("span", Kl, A(n.label), 1)
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  e(S, {
                    class: "small-icon-btn-arrow",
                    disabled: n.disabled,
                    style: Q(b.value)
                  }, {
                    icon: u(() => [
                      e(G, { size: "12" }, {
                        default: u(() => [
                          re(e(o(fe), null, null, 512), [
                            [ce, n.subShowing]
                          ]),
                          re(e(o(me), null, null, 512), [
                            [ce, !n.subShowing]
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["disabled", "style"])
                ]),
                _: 1
              })
            ]),
            default: u(() => [
              q(" " + A(s.value), 1)
            ]),
            _: 1
          })) : (h(), H(R, {
            key: 1,
            onMouseup: _[3] || (_[3] = (y) => v.value = "hover"),
            onMouseleave: _[4] || (_[4] = (y) => v.value = "default"),
            onMouseenter: _[5] || (_[5] = (y) => v.value = "hover")
          }, {
            default: u(() => [
              e(S, {
                class: "small-icon-btn",
                disabled: n.disabled,
                onClick: m
              }, {
                default: u(() => [
                  (h(), H(qe(a.value), et(tt(i.value)), null, 16)),
                  C("span", Xl, A(n.label), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              e(S, {
                class: "small-icon-btn-arrow",
                disabled: n.disabled,
                style: Q(b.value)
              }, {
                icon: u(() => [
                  e(G, { size: "12" }, {
                    default: u(() => [
                      re(e(o(fe), null, null, 512), [
                        [ce, n.subShowing]
                      ]),
                      re(e(o(me), null, null, 512), [
                        [ce, !n.subShowing]
                      ])
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["disabled", "style"])
            ]),
            _: 1
          }))
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), Ql = /* @__PURE__ */ W(Jl, [["__scopeId", "data-v-c42b2ddc"]]), Zl = { class: "trigger-wrapper" }, ql = /* @__PURE__ */ T({
  __name: "CommandSmallIconTextPopoverButton",
  props: {
    cmd: {},
    label: {},
    tooltip: {},
    iconName: {},
    x: {},
    y: {}
  },
  emits: ["close", "open", "clickoutside"],
  setup(n, { emit: l }) {
    const t = U(), a = n, i = x(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), d = F(O), s = I(!1), m = I(!1), c = l;
    ne(s, (r) => {
      m.value = r, c(r ? "open" : "close", v);
    });
    function b() {
      c("clickoutside", p);
    }
    function v(r) {
      const f = { value: r };
      d.run(a.cmd, f);
    }
    function p() {
      s.value = !1;
    }
    return (r, f) => (h(), k("div", null, [
      e(o(ke), {
        trigger: "manual",
        show: s.value,
        "onUpdate:show": f[1] || (f[1] = ($) => s.value = $),
        onClickoutside: b
      }, {
        trigger: u(() => [
          C("div", Zl, [
            e(Ql, {
              label: n.label,
              "resource-image": o(M).image,
              disabled: !i.value,
              x: n.x,
              y: n.y,
              "image-width": o(M).width,
              tooltip: n.tooltip,
              "sub-showing": m.value,
              "icon-name": n.iconName,
              onClick: f[0] || (f[0] = ($) => s.value = !s.value)
            }, null, 8, ["label", "resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "icon-name"])
          ])
        ]),
        default: u(() => [
          _e(r.$slots, "popover", {
            runCommand: v,
            close: p
          }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show"])
    ]));
  }
}), ea = /* @__PURE__ */ W(ql, [["__scopeId", "data-v-f539d622"]]), ta = { class: "global-menu-list-item menu-text" }, oa = { class: "custom-label" }, la = { class: "filter-panel" }, aa = { class: "filter-section-title" }, na = { class: "filter-chips" }, ia = { class: "filter-section-title" }, sa = /* @__PURE__ */ T({
  __name: "ReviewFilterPopover",
  emits: ["update:reviewer"],
  setup(n, { emit: l }) {
    const t = U(), a = F(O), i = I(!1), d = x(() => t == null ? void 0 : t.getters["command/getVal"](g.UpdateComment)), s = x(() => {
      var r;
      return ((r = d.value) == null ? void 0 : r.users) || [];
    }), m = x(() => {
      var r;
      return ((r = d.value) == null ? void 0 : r.filterData) ?? { tags: void 0, time: void 0 };
    });
    function c(r) {
      i.value = r;
    }
    function b(r) {
      a.run(g.UpdateComment, { value: { type: He.FILTER_COMMENT, filterData: { tags: r } } });
    }
    function v(r) {
      typeof r == "number" ? r = [r, r] : r === null && (r = []), r = r.map((f) => new Date(f).toLocaleDateString().split("/").map(($) => $.padStart(2, "0")).join("-")), a.run(g.UpdateComment, { value: { type: He.FILTER_COMMENT, filterData: { time: r } } });
    }
    function p() {
      a.run(g.UpdateComment, { value: { type: He.FILTER_COMMENT, filterData: { time: [] } } });
    }
    return (r, f) => {
      const $ = P("n-icon"), _ = P("n-checkbox"), S = P("n-space"), G = P("n-checkbox-group"), R = P("n-date-picker"), D = P("n-config-provider"), y = P("n-popover");
      return h(), H(y, {
        show: i.value,
        trigger: "click",
        placement: "right",
        "show-arrow": !1,
        raw: "",
        "onUpdate:show": c
      }, {
        trigger: u(() => [
          C("div", ta, [
            e($, { size: "16" }, {
              default: u(() => [
                he("", !0)
              ]),
              _: 1
            }),
            C("span", oa, A(r.$t("toolbar.review.showMarkUpType.filter.title")), 1)
          ])
        ]),
        default: u(() => [
          C("div", la, [
            C("div", aa, A(r.$t("toolbar.review.showMarkUpType.filter.reviewer")), 1),
            C("div", na, [
              e(G, {
                "onUpdate:value": b,
                value: m.value.tags
              }, {
                default: u(() => [
                  e(S, { vertical: "" }, {
                    default: u(() => [
                      (h(!0), k(le, null, ae(s.value, (w) => (h(), H(_, {
                        value: w.id,
                        label: w.name,
                        style: { "font-size": "12px" },
                        size: "small"
                      }, null, 8, ["value", "label"]))), 256))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["value"])
            ]),
            C("div", ia, A(r.$t("toolbar.review.showMarkUpType.filter.reviewTime")), 1),
            e(D, {
              locale: o(Ze)(),
              "date-locale": o(Ze)() === o(Tt) ? o(At) : o(Rt)
            }, {
              default: u(() => [
                e(R, {
                  value: m.value.time,
                  "onUpdate:value": f[0] || (f[0] = (w) => m.value.time = w),
                  type: "daterange",
                  format: "yyyy-MM-dd",
                  clearable: "",
                  "start-placeholder": r.$t("toolbar.review.showMarkUpType.filter.selectPlaceholder"),
                  "end-placeholder": r.$t("toolbar.review.showMarkUpType.filter.selectPlaceholder"),
                  "on-confirm": v,
                  "on-clear": p
                }, null, 8, ["value", "start-placeholder", "end-placeholder"])
              ]),
              _: 1
            }, 8, ["locale", "date-locale"])
          ])
        ]),
        _: 1
      }, 8, ["show"]);
    };
  }
}), ra = /* @__PURE__ */ W(sa, [["__scopeId", "data-v-98db56f9"]]), ca = ["onClick"], da = { class: "custom-label" }, ua = /* @__PURE__ */ T({
  __name: "ShowMarkUpTypeButton",
  emits: ["select"],
  setup(n, { emit: l }) {
    const t = F(O), { t: a } = Y(), i = I(!1), d = U(), s = x(() => d == null ? void 0 : d.getters["command/getVal"](g.ShowHideComment)), m = x(() => s.value === "contextual" || s.value === "list"), c = I(!1), b = I(!1), v = I(!1), p = I(!1), r = I([]);
    function f() {
      c.value = t.api.getRevisionShowIns(), b.value = t.api.getRevisionShowDel(), v.value = t.api.getRevisionShowFormat(), p.value = t.api.getRevisionShowInBallon(), r.value = [
        {
          label: `${a("toolbar.review.showMarkUpType.Annotation")}`,
          key: "Annotation",
          disabled: !1,
          checked: m.value
        },
        {
          label: `${a("toolbar.review.showMarkUpType.Insert")}`,
          key: "Insert",
          disabled: !1,
          checked: c.value
        },
        {
          label: `${a("toolbar.review.showMarkUpType.Delete")}`,
          key: "Delete",
          disabled: !1,
          checked: b.value
        },
        {
          label: `${a("toolbar.review.showMarkUpType.Formatting")}`,
          key: "Formatting",
          disabled: !1,
          checked: v.value
        },
        // {
        //   label: `${t('toolbar.review.showMarkUpType.showRevisonsInBallons')}`,
        //   key: "showRevisonsInBallons",
        //   disabled: false,
        //   checked: showRevisonsInBallonsRef.value,
        // },
        {
          label: `${a("toolbar.review.showMarkUpType.showAllRevisonsInline")}`,
          key: "showAllRevisonsInline",
          disabled: !1,
          checked: !p.value
        }
      ];
    }
    function $(S, G, R) {
      switch ("" + S.key + S.checked, S.key) {
        case "Annotation":
          m.value === !0 ? t.run(g.ShowHideComment, { value: "hide" }) : t.run(g.ShowHideComment, { value: "contextual" }), t.api.setShowCommentsHighlight(m.value);
          break;
        case "Insert":
          t.api.setRevisionShowIns(!c.value), c.value = t.api.getRevisionShowIns(), "" + c.value;
          break;
        case "Delete":
          t.api.setRevisionShowDel(!b.value), b.value = t.api.getRevisionShowDel(), "" + b.value;
          break;
        case "Formatting":
          t.api.setRevisionShowFormat(!v.value), v.value = t.api.getRevisionShowFormat(), "" + v.value;
          break;
        case "showRevisonsInBallons":
          t.api.setRevisionShowInBallon(!0), p.value = t.api.getRevisionShowInBallon(), "" + p.value;
          break;
        case "showAllRevisonsInline":
          "" + !p.value, t.api.setRevisionShowInBallon(!p.value), p.value = t.api.getRevisionShowInBallon(), "" + p.value;
          break;
      }
      R && R();
    }
    function _(S) {
      "" + i.value, i.value === !1 && S && S(), setTimeout(() => {
        S && S();
      }, 200);
    }
    return (S, G) => {
      const R = P("n-icon");
      return h(), H(ea, {
        cmd: o(g).ShowMarkUpType,
        class: "btn",
        x: -1024,
        y: -56,
        label: S.$t("toolbar.review.showMarkUpType.title"),
        onOpen: f,
        onClickoutside: _
      }, {
        popover: u(({ runCommand: D, close: y }) => [
          (h(!0), k(le, null, ae(r.value, (w) => (h(), k("div", {
            key: w.key,
            class: "global-menu-list-item menu-text",
            onClick: (B) => $(w, D, y)
          }, [
            e(R, { size: "16" }, {
              default: u(() => [
                w.checked ? (h(), H(o(Dt), { key: 0 })) : he("", !0)
              ]),
              _: 2
            }, 1024),
            C("span", da, A(w.label), 1)
          ], 8, ca))), 128)),
          e(ra, {
            class: "global-menu-list-item menu-text",
            space: 23
          })
        ]),
        _: 1
      }, 8, ["cmd", "label"]);
    };
  }
}), ma = /* @__PURE__ */ W(ua, [["__scopeId", "data-v-b6928dbe"]]), pa = { style: { display: "flex", gap: "8px" } }, ba = /* @__PURE__ */ T({
  __name: "ReviewMiddleGroup",
  setup(n) {
    const l = F(O), { t } = Y(), a = U(), i = x(() => a == null ? void 0 : a.getters["command/getVal"](g.RevisionDisplayMode)), d = x(() => a == null ? void 0 : a.getters["command/active"](g.TrackChange)), s = [
      { label: `${t("toolbar.review.markUpStatus.finalAndMarks")}`, value: "finalAndMarks" },
      { label: `${t("toolbar.review.markUpStatus.final")}`, value: "final" },
      { label: `${t("toolbar.review.markUpStatus.originalAndMarks")}`, value: "originalAndMarks" },
      { label: `${t("toolbar.review.markUpStatus.original")}`, value: "original" }
    ], m = I([
      {
        label: `${t("toolbar.review.AcceptChange.AcceptAndMoveToNext")}`,
        key: "AcceptAndMoveToNext",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.AcceptChange.AcceptThisChange")}`,
        key: "AcceptThisChange",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.AcceptChange.AcceptAllChangesShown")}`,
        key: "AcceptAllChangesShown",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.AcceptChange.AcceptAllChanges")}`,
        key: "AcceptAllChanges",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.AcceptChange.AcceptAllChangesAndStopTracking")}`,
        key: "AcceptAllChangesAndStopTracking",
        disabled: !1
      }
    ]), c = I([
      {
        label: `${t("toolbar.review.RejectChange.RejectAndMoveToNext")}`,
        key: "RejectAndMoveToNext",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.RejectChange.RejectThisChange")}`,
        key: "RejectThisChange",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.RejectChange.RejectAllChangesShown")}`,
        key: "RejectAllChangesShown",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.RejectChange.RejectAllChanges")}`,
        key: "RejectAllChanges",
        disabled: !1
      },
      {
        label: `${t("toolbar.review.RejectChange.RejectAllChangesAndStopTracking")}`,
        key: "RejectAllChangesAndStopTracking",
        disabled: !1
      }
    ]);
    function b(r) {
      l.run(g.RevisionDisplayMode, { value: r }), a.commit("command/setState", {
        cmd: g.RevisionDisplayMode,
        ui: {
          value: l.api.getRevisionDisplayMode()
        }
      });
    }
    function v() {
      l.api.previousChange();
    }
    function p() {
      l.api.nextChange();
    }
    return (r, f) => {
      const $ = P("n-select"), _ = P("n-space");
      return h(), k("div", pa, [
        e(_, {
          vertical: "",
          justify: "center"
        }, {
          default: u(() => [
            e($, {
              value: i.value,
              "onUpdate:value": [
                f[0] || (f[0] = (S) => i.value = S),
                b
              ],
              options: s,
              style: { width: "170px" },
              size: "tiny"
            }, null, 8, ["value"]),
            e(ma)
          ]),
          _: 1
        }),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ue, {
          cmd: o(g).TrackChange,
          label: r.$t("toolbar.review.trackChanges.title"),
          x: -312,
          y: -30,
          active: d.value
        }, null, 8, ["cmd", "label", "active"]),
        e(_, {
          vertical: "",
          justify: "center"
        }, {
          default: u(() => [
            e(be, {
              cmd: o(g).AcceptChange,
              x: -1040,
              y: -56,
              tooltip: r.$t("toolbar.review.AcceptChange.title"),
              menuItems: m.value,
              label: r.$t("toolbar.review.AcceptChange.title")
            }, null, 8, ["cmd", "tooltip", "menuItems", "label"]),
            e(be, {
              cmd: o(g).RejectChange,
              x: -1056,
              y: -56,
              tooltip: r.$t("toolbar.review.RejectChange.title"),
              menuItems: c.value,
              label: r.$t("toolbar.review.RejectChange.title")
            }, null, 8, ["cmd", "tooltip", "menuItems", "label"])
          ]),
          _: 1
        }),
        e(_, {
          vertical: "",
          justify: "center"
        }, {
          default: u(() => [
            e(o(se), {
              disabled: !1,
              onClick: v,
              "resource-image": o(M).image,
              x: -1072,
              y: -56,
              tooltip: r.$t("toolbar.review.trackChanges.previous"),
              "image-width": o(M).width,
              class: "global-small-icon-button"
            }, null, 8, ["resource-image", "tooltip", "image-width"]),
            e(o(se), {
              disabled: !1,
              onClick: p,
              "resource-image": o(M).image,
              x: -1088,
              y: -56,
              tooltip: r.$t("toolbar.review.trackChanges.next"),
              "image-width": o(M).width,
              class: "global-small-icon-button"
            }, null, 8, ["resource-image", "tooltip", "image-width"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), va = { style: { display: "flex", gap: "8px" } }, Vn = /* @__PURE__ */ T({
  __name: "ReviewGroup",
  setup(n) {
    return (l, t) => (h(), k("div", va, [
      e(Yl),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(ba)
    ]));
  }
}), ga = { style: { display: "flex", gap: "8px", "align-items": "center", height: "100%" } }, ha = { class: "page-view-wrap" }, fa = /* @__PURE__ */ T({
  __name: "NavigationGroup",
  setup(n) {
    const { t: l } = Y(), t = U(), a = F(O), i = I(!0), d = x(() => t == null ? void 0 : t.getters["command/getVal"](g.NavigationPanel));
    Xe(() => {
      i.value = a.api.getRulerVisible(), "" + i.value;
    });
    function s(r) {
      "" + r + i.value, a.run(g.Ruler, { value: r }), i.value = a.api.getRulerVisible(), "" + i.value;
    }
    function m(r) {
      "" + r + d.value, a.run(g.NavigationPanel, { value: r });
    }
    function c(r) {
      r.preventDefault(), r.stopPropagation(), r.stopImmediatePropagation(), a.run(g.Zoom, { value: 100 });
    }
    function b(r) {
      r.preventDefault(), r.stopPropagation(), r.stopImmediatePropagation();
      const f = { value: "single" };
      a.run(g.PageViewSwitch, f);
    }
    function v(r) {
      r.preventDefault(), r.stopPropagation(), r.stopImmediatePropagation();
      const f = { value: "multi" };
      a.run(g.PageViewSwitch, f);
    }
    function p(r) {
      r.preventDefault(), r.stopPropagation(), r.stopImmediatePropagation();
      const f = { value: "wide" };
      a.run(g.PageViewSwitch, f);
    }
    return (r, f) => {
      const $ = P("n-checkbox"), _ = P("n-space");
      return h(), k("div", ga, [
        e(_, { vertical: "" }, {
          default: u(() => [
            e($, {
              checked: i.value,
              "on-update:checked": s,
              label: r.$t("toolbar.view.ruler")
            }, null, 8, ["checked", "label"]),
            e($, {
              checked: d.value,
              "on-update:checked": m,
              label: r.$t("toolbar.view.navigationPane")
            }, null, 8, ["checked", "label"])
          ]),
          _: 1
        }),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ue, {
          cmd: o(g).Zoom,
          label: r.$t("100%"),
          "icon-name": "Ribbon_Word_export_24__clip_cell",
          onClickCapture: c
        }, null, 8, ["cmd", "label"]),
        C("div", ha, [
          e(Pe, {
            size: "small",
            class: "small-text-button",
            cmd: o(g).PageViewSwitch,
            label: r.$t("statusBar.pageViewSingle"),
            "icon-name": "statusbar_one_page_16__clip_cell",
            onClickCapture: b,
            tooltip: r.$t("statusBar.pageViewSingle")
          }, null, 8, ["cmd", "label", "tooltip"]),
          e(Pe, {
            size: "small",
            class: "small-text-button",
            cmd: o(g).PageViewSwitch,
            label: r.$t("statusBar.pageViewMulti"),
            "icon-name": "statusbar_continuous_side_by_side_16__clip_cell",
            onClickCapture: v,
            tooltip: r.$t("statusBar.pageViewMulti")
          }, null, 8, ["cmd", "label", "tooltip"]),
          e(Pe, {
            size: "small",
            class: "small-text-button",
            cmd: o(g).PageViewSwitch,
            label: r.$t("statusBar.pageViewPageWidth"),
            "icon-name": "statusbar_align_width_16__clip_cell",
            onClickCapture: p,
            tooltip: r.$t("statusBar.pageViewPageWidth")
          }, null, 8, ["cmd", "label", "tooltip"])
        ])
      ]);
    };
  }
}), _a = /* @__PURE__ */ W(fa, [["__scopeId", "data-v-b9d37fcf"]]), wa = { style: { display: "flex", gap: "8px" } }, Wn = /* @__PURE__ */ T({
  __name: "ViewGroup",
  setup(n) {
    return (l, t) => (h(), k("div", wa, [
      e(_a),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      })
    ]));
  }
}), ya = { class: "btn-vertical-group" }, Ca = /* @__PURE__ */ T({
  __name: "TableStyleBorderAndShading",
  setup(n) {
    const { t: l } = Y(), t = F(O), { standardColors: a, themeColors: i, ensureLoaded: d } = it();
    function s(f) {
      const $ = { value: f };
      t.run(g.TableShading, $);
    }
    function m(f) {
      f && d();
    }
    function c() {
      t.run(g.TableShading, { value: null });
    }
    function b(f, $) {
      return () => Se(ee, { size: 16, x: f, y: $, source: M.image, imageWidth: M.width });
    }
    const v = [
      {
        key: "left",
        label: l("toolbar.table.borderLeft"),
        icon: b(-800, -56),
        props: { onClick: () => r("left") }
      },
      {
        key: "right",
        label: l("toolbar.table.borderRight"),
        icon: b(-784, -56),
        props: { onClick: () => r("right") }
      },
      {
        key: "top",
        label: l("toolbar.table.borderTop"),
        icon: b(-752, -56),
        props: { onClick: () => r("top") }
      },
      {
        key: "bottom",
        label: l("toolbar.table.borderBottom"),
        icon: b(-768, -56),
        props: { onClick: () => r("bottom") }
      },
      {
        key: "all",
        label: l("toolbar.table.borderAll"),
        icon: b(-656, -56),
        props: { onClick: () => r("all") }
      },
      {
        key: "none",
        label: l("toolbar.table.borderNone"),
        icon: b(-720, -56),
        props: { onClick: () => r("none") }
      },
      {
        key: "outside",
        label: l("toolbar.table.borderOutside"),
        icon: b(-672, -56),
        props: { onClick: () => r("outside") }
      },
      {
        key: "inside",
        label: l("toolbar.table.borderInside"),
        icon: b(-640, -56),
        props: { onClick: () => r("inside") }
      },
      {
        key: "insideH",
        label: l("toolbar.table.borderInsideHorizontal"),
        icon: b(-736, -56),
        props: { onClick: () => r("insideH") }
      },
      {
        key: "insideV",
        label: l("toolbar.table.borderInsideVertical"),
        icon: b(-816, -56),
        props: { onClick: () => r("insideV") }
      },
      {
        key: "DiagonalUp",
        label: l("toolbar.table.borderDiagonalUp"),
        icon: b(-688, -56),
        props: { onClick: () => r("DiagonalUp") }
      },
      {
        key: "DiagonalDown",
        label: l("toolbar.table.borderDiagonalDown"),
        icon: b(-704, -56),
        props: { onClick: () => r("DiagonalDown") }
      }
    ], p = I(v);
    function r(f) {
      t.run(g.TableBorder, { value: f });
    }
    return (f, $) => (h(), k("div", ya, [
      e(o(st), {
        "standard-colors": o(a),
        "theme-colors": o(i),
        showFill: !0,
        onSelect: s,
        onShow: m,
        onClearFill: c
      }, {
        default: u(() => [
          e(be, {
            cmd: o(g).TableShading,
            "icon-name": "Ribbon_excle_no_fill_color_16__clip_cell",
            tooltip: f.$t("toolbar.table.shading"),
            menuItems: [],
            label: f.$t("toolbar.table.shading")
          }, null, 8, ["cmd", "tooltip", "label"])
        ]),
        _: 1
      }, 8, ["standard-colors", "theme-colors"]),
      e(be, {
        cmd: o(g).SplitTable,
        "icon-name": "Ribbon_word_line_border_16__clip_cell",
        tooltip: f.$t("toolbar.table.border"),
        menuItems: p.value,
        label: f.$t("toolbar.table.border")
      }, null, 8, ["cmd", "tooltip", "menuItems", "label"])
    ]));
  }
}), ka = /* @__PURE__ */ W(Ca, [["__scopeId", "data-v-14fd3176"]]), xa = { class: "table-style-check-group" }, $a = /* @__PURE__ */ T({
  __name: "TableStyleCheckbox",
  setup(n) {
    const l = U(), t = F(O), a = x(() => l == null ? void 0 : l.getters["command/can"]("clearTableStyle")), i = Pt({
      headerRow: !1,
      firstCol: !1,
      totalRow: !1,
      lastCol: !1,
      bandedRow: !1,
      bandedCol: !1
    });
    function d() {
      const c = t.api.getTableStyleCheckStatus();
      Object.assign(i, c);
    }
    Xe(() => {
      d();
    });
    const s = x(
      () => l.getters["file/refreshTableStylePanel"]
    );
    ne(
      s,
      (c) => {
        c && d();
      }
    );
    const m = (c, b) => {
      t.api.setTableStyleCheckStatus({
        [c]: b
      }), yt(l);
    };
    return (c, b) => {
      const v = P("n-checkbox");
      return h(), k("div", xa, [
        e(v, {
          checked: i.headerRow,
          "onUpdate:checked": [
            b[0] || (b[0] = (p) => i.headerRow = p),
            b[1] || (b[1] = (p) => m("headerRow", p))
          ],
          label: c.$t("toolbar.table.headerRow"),
          disabled: !a.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: i.firstCol,
          "onUpdate:checked": [
            b[2] || (b[2] = (p) => i.firstCol = p),
            b[3] || (b[3] = (p) => m("firstCol", p))
          ],
          label: c.$t("toolbar.table.firstColumn"),
          disabled: !a.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: i.totalRow,
          "onUpdate:checked": [
            b[4] || (b[4] = (p) => i.totalRow = p),
            b[5] || (b[5] = (p) => m("totalRow", p))
          ],
          label: c.$t("toolbar.table.totalRow"),
          disabled: !a.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: i.lastCol,
          "onUpdate:checked": [
            b[6] || (b[6] = (p) => i.lastCol = p),
            b[7] || (b[7] = (p) => m("lastCol", p))
          ],
          label: c.$t("toolbar.table.lastColumn"),
          disabled: !a.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: i.bandedRow,
          "onUpdate:checked": [
            b[8] || (b[8] = (p) => i.bandedRow = p),
            b[9] || (b[9] = (p) => m("bandedRow", p))
          ],
          label: c.$t("toolbar.table.bandedRow"),
          disabled: !a.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: i.bandedCol,
          "onUpdate:checked": [
            b[10] || (b[10] = (p) => i.bandedCol = p),
            b[11] || (b[11] = (p) => m("bandedCol", p))
          ],
          label: c.$t("toolbar.table.bandedColumn"),
          disabled: !a.value
        }, null, 8, ["checked", "label", "disabled"])
      ]);
    };
  }
}), Sa = /* @__PURE__ */ W($a, [["__scopeId", "data-v-66e704fc"]]), Ia = { class: "table-style-group" }, Ta = { class: "table-style-strip" }, Aa = ["disabled", "title", "onClick"], Ra = ["src", "alt"], Pa = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, Ba = { class: "table-style-name" }, Ma = { class: "table-gallery-scroll" }, Da = { class: "table-gallery-section" }, za = { class: "table-section-title" }, Fa = { class: "table-gallery-grid" }, Na = ["title", "onClick"], Oa = ["src", "alt"], Ua = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, Ha = { class: "table-style-name" }, Va = { class: "table-gallery-section" }, Wa = { class: "table-section-title" }, Ga = { class: "table-gallery-grid" }, La = ["title", "onClick"], ja = ["src", "alt"], Ea = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, Ya = { class: "table-style-name" }, Ka = { class: "table-gallery-section" }, Xa = { class: "table-section-title" }, Ja = { class: "table-gallery-grid" }, Qa = ["title", "onClick"], Za = ["src", "alt"], qa = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, en = { class: "table-style-name" }, tn = /* @__PURE__ */ T({
  __name: "TableStyleGroup",
  setup(n) {
    const { locale: l, t, te: a } = Y(), i = (V) => {
      if (l.value !== "zh-CN")
        return V.name;
      const te = V.name.trim(), j = `toolbar.table.style.${te}`;
      if (a(j))
        return t(j);
      const X = te.split(/\s+/).filter(Boolean), z = [];
      let J = 0;
      for (; J < X.length; ) {
        const K = X[J];
        if (/^\d+$/.test(K)) {
          z.push(K), J++;
          continue;
        }
        let we = !1;
        for (let Ie = X.length - 1; Ie >= J; Ie--) {
          const Je = `toolbar.table.style.${X.slice(J, Ie + 1).map((Qe) => Qe.charAt(0).toUpperCase() + Qe.slice(1).toLowerCase()).join(" ")}`;
          if (a(Je)) {
            z.push(t(Je)), J = Ie + 1, we = !0;
            break;
          }
        }
        we || (z.push(K), J++);
      }
      return z.join("") || te;
    }, d = U(), s = F(O), m = I([]), c = I(!1);
    let b = [], v = !1, p = !1, r = !1;
    const f = x(
      () => d.getters["command/can"](g.ApplyTableStyle)
    ), $ = x(
      () => d.getters["file/tableStyleId"]
    ), _ = x(() => d.state.file.isReady), S = x(
      () => d.getters["file/refreshTableStylePanel"]
    ), G = x(
      () => m.value.filter((V) => V.category === "plain")
    ), R = x(
      () => m.value.filter((V) => V.category === "grid")
    ), D = x(
      () => m.value.filter((V) => V.category === "list")
    ), y = x(() => {
      const V = G.value, te = $.value, j = V.findIndex((J) => J.id === te);
      if (j >= 0 && j < 4)
        return V.slice(0, 4);
      const X = V.slice(0, 3), z = m.value.find((J) => J.id === te);
      if (z)
        X.push(z);
      else
        return V.slice(0, 4);
      return X;
    });
    ne(
      _,
      (V) => {
        V && B();
      },
      { immediate: !0 }
    ), ne(
      S,
      (V) => {
        V && (r = !0, B());
      }
    );
    function w(V, te = "grid") {
      const j = /* @__PURE__ */ new Map(), X = V.map((K, we) => ({
        id: String(K.id ?? we),
        name: String(K.name ?? ""),
        image: K.texture || "",
        category: te
      })).filter((K) => K.name && K.id);
      for (const K of X) {
        const we = j.get(K.name) ?? 0;
        j.set(K.name, we + 1);
      }
      const z = [], J = /* @__PURE__ */ new Map();
      for (const K of X) {
        if (j.get(K.name) <= 1) {
          z.push(K);
          continue;
        }
        const Ue = (J.get(K.name) ?? 0) + 1;
        J.set(K.name, Ue), z.push({
          ...K,
          name: `${K.name} ${Ue}`
        });
      }
      return z;
    }
    function B() {
      if (m.value = b, v) {
        p = !0;
        return;
      }
      v = !0, setTimeout(() => {
        try {
          const j = s.api.getTableStyles(78, 38), X = Array.isArray(j == null ? void 0 : j.plain) ? j.plain : [], z = Array.isArray(j == null ? void 0 : j.grid) ? j.grid : [], J = Array.isArray(j == null ? void 0 : j.list) ? j.list : [], K = [
            ...w(X, "plain"),
            ...w(z, "grid"),
            ...w(J, "list")
          ];
          K.length && (m.value.splice(0, m.value.length, ...K), b = [...K]);
        } catch {
        } finally {
          v = !1, p && (p = !1, B());
        }
      }, 200);
    }
    function E(V) {
      c.value = V, V && Bt(() => B());
    }
    function N(V) {
      s.run(g.ApplyTableStyle, { value: V }), d.commit("command/setState", {
        cmd: g.ApplyTableStyle,
        ui: { value: V }
      }), c.value = !1;
    }
    function ie() {
      s.run(g.ClearTableStyle, void 0), c.value = !1;
    }
    function de(V) {
      r = !1, setTimeout(() => {
        r || (c.value = !1);
      }, 200);
    }
    return (V, te) => {
      const j = P("n-icon"), X = P("n-button");
      return h(), k("div", Ia, [
        C("div", Ta, [
          (h(!0), k(le, null, ae(y.value, (z) => (h(), k("button", {
            key: z.id,
            type: "button",
            class: pe(["table-style-tile", { active: $.value === z.id }]),
            disabled: !f.value,
            title: i(z),
            onClick: (J) => N(z.id)
          }, [
            z.image ? (h(), k("img", {
              key: 0,
              src: z.image,
              alt: z.name,
              class: "table-style-image"
            }, null, 8, Ra)) : (h(), k("div", Pa)),
            C("span", Ba, A(i(z)), 1)
          ], 10, Aa))), 128)),
          e(o(ke), {
            show: c.value,
            trigger: "manual",
            placement: "bottom-end",
            space: 4,
            "onUpdate:show": E,
            onClickoutside: de
          }, {
            trigger: u(() => [
              e(X, {
                class: "table-gallery-trigger",
                disabled: !f.value,
                title: V.$t("toolbar.table.tableStyleGallery"),
                onClick: te[0] || (te[0] = (z) => c.value = !c.value)
              }, {
                icon: u(() => [
                  e(j, { size: "14" }, {
                    default: u(() => [
                      e(o(me))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["disabled", "title"])
            ]),
            default: u(() => [
              C("div", {
                class: "table-style-gallery",
                onClick: te[1] || (te[1] = $e(() => {
                }, ["stop"]))
              }, [
                C("div", Ma, [
                  C("div", Da, [
                    C("h4", za, A(V.$t("toolbar.table.plainTables")), 1),
                    C("div", Fa, [
                      (h(!0), k(le, null, ae(G.value, (z) => (h(), k("button", {
                        key: z.id,
                        type: "button",
                        class: pe(["table-style-tile table-gallery-tile", { active: $.value === z.id }]),
                        title: i(z),
                        onClick: (J) => N(z.id)
                      }, [
                        z.image ? (h(), k("img", {
                          key: 0,
                          src: z.image,
                          alt: z.name,
                          class: "table-style-image"
                        }, null, 8, Oa)) : (h(), k("div", Ua)),
                        C("span", Ha, A(i(z)), 1)
                      ], 10, Na))), 128))
                    ])
                  ]),
                  C("div", Va, [
                    C("h4", Wa, A(V.$t("toolbar.table.gridTables")), 1),
                    C("div", Ga, [
                      (h(!0), k(le, null, ae(R.value, (z) => (h(), k("button", {
                        key: z.id,
                        type: "button",
                        class: pe(["table-style-tile table-gallery-tile", { active: $.value === z.id }]),
                        title: i(z),
                        onClick: (J) => N(z.id)
                      }, [
                        z.image ? (h(), k("img", {
                          key: 0,
                          src: z.image,
                          alt: z.name,
                          class: "table-style-image"
                        }, null, 8, ja)) : (h(), k("div", Ea)),
                        C("span", Ya, A(i(z)), 1)
                      ], 10, La))), 128))
                    ])
                  ]),
                  C("div", Ka, [
                    C("h4", Xa, A(V.$t("toolbar.table.listTables")), 1),
                    C("div", Ja, [
                      (h(!0), k(le, null, ae(D.value, (z) => (h(), k("button", {
                        key: z.id,
                        type: "button",
                        class: pe(["table-style-tile table-gallery-tile", { active: $.value === z.id }]),
                        title: i(z),
                        onClick: (J) => N(z.id)
                      }, [
                        z.image ? (h(), k("img", {
                          key: 0,
                          src: z.image,
                          alt: z.name,
                          class: "table-style-image"
                        }, null, 8, Za)) : (h(), k("div", qa)),
                        C("span", en, A(i(z)), 1)
                      ], 10, Qa))), 128))
                    ])
                  ])
                ]),
                C("button", {
                  type: "button",
                  class: "clear-table-style",
                  onClick: ie
                }, [
                  e(j, { size: "16" }, {
                    default: u(() => [
                      e(o(Ut))
                    ]),
                    _: 1
                  }),
                  C("span", null, A(V.$t("toolbar.table.clearTableStyle")), 1)
                ])
              ])
            ]),
            _: 1
          }, 8, ["show"])
        ])
      ]);
    };
  }
}), on = /* @__PURE__ */ W(tn, [["__scopeId", "data-v-d63c9ad8"]]), ln = { style: { display: "flex", gap: "8px" } }, an = /* @__PURE__ */ T({
  __name: "TableClearStyleBtn",
  setup(n) {
    return (l, t) => (h(), k("div", ln, [
      e(ue, {
        cmd: o(g).ClearTableStyle,
        label: l.$t("toolbar.table.clearTableStyle"),
        "icon-name": "Ribbon_Word_form_clear_24__clip_cell"
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), nn = { style: { display: "flex", gap: "8px" } }, Gn = /* @__PURE__ */ T({
  __name: "TableStyleBarGroup",
  setup(n) {
    return (l, t) => (h(), k("div", nn, [
      e(Sa),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(on),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(ka),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(an),
      e(o(L), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      })
    ]));
  }
}), sn = /* @__PURE__ */ T({
  __name: "TableDeleteButton",
  setup(n) {
    const l = F(Fe, null), t = F(O);
    U();
    const { t: a } = Y();
    function i(m, c) {
      return () => Se(ee, { size: 16, x: m, y: c, source: M.image, imageWidth: M.width });
    }
    const d = {
      cell: {
        label: `${a("toolbar.table.delete.cell")}`,
        key: "cell",
        icon: i(-1168, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            var m = new Event(g.TableDeleteOperations);
            ((l == null ? void 0 : l.eventTarget) ?? window).dispatchEvent(m);
          }
        }
      },
      column: {
        label: `${a("toolbar.table.delete.column")}`,
        key: "column",
        icon: i(-1360, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            t.run(g.TableDeleteOperations, { value: { cmd: "deleteColumns" } });
          }
        }
      },
      row: {
        label: `${a("toolbar.table.delete.row")}`,
        key: "row",
        icon: i(-1376, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            t.run(g.TableDeleteOperations, { value: { cmd: "deleteRows" } });
          }
        }
      },
      table: {
        label: `${a("toolbar.table.delete.table")}`,
        key: "table",
        icon: i(-1184, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            t.run(g.TableDeleteOperations, { value: { cmd: "deleteTable" } });
          }
        }
      }
    }, s = I(Object.values(d));
    return (m, c) => (h(), H(be, {
      cmd: o(g).TableDeleteOperations,
      x: -1184,
      y: -56,
      tooltip: m.$t("toolbar.table.delete.title"),
      menuItems: s.value,
      label: m.$t("toolbar.table.delete.title")
    }, null, 8, ["cmd", "tooltip", "menuItems", "label"]));
  }
}), rn = /* @__PURE__ */ W(sn, [["__scopeId", "data-v-c1a1ecd8"]]), cn = /* @__PURE__ */ T({
  __name: "TableInsertButton",
  setup(n) {
    const l = F(Fe, null), t = F(O);
    U();
    const { t: a } = Y();
    function i(m, c) {
      return () => Se(ee, { size: 16, x: m, y: c, source: M.image, imageWidth: M.width });
    }
    const d = {
      above: {
        label: `${a("toolbar.table.insert.above")}`,
        key: "row",
        icon: i(-1440, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            t.run(g.TableInsertOperations, { value: { cmd: "above" } });
          }
        }
      },
      below: {
        label: `${a("toolbar.table.insert.below")}`,
        key: "row",
        icon: i(-1456, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            t.run(g.TableInsertOperations, { value: { cmd: "below" } });
          }
        }
      },
      left: {
        label: `${a("toolbar.table.insert.left")}`,
        key: "row",
        icon: i(-1392, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            t.run(g.TableInsertOperations, { value: { cmd: "left" } });
          }
        }
      },
      right: {
        label: `${a("toolbar.table.insert.right")}`,
        key: "row",
        icon: i(-1408, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            t.run(g.TableInsertOperations, { value: { cmd: "right" } });
          }
        }
      },
      insertCells: {
        label: `${a("toolbar.table.insert.insertCells")}`,
        key: "row",
        icon: i(-1424, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            var m = new Event(g.TableInsertOperations);
            ((l == null ? void 0 : l.eventTarget) ?? window).dispatchEvent(m);
          }
        }
      }
    }, s = I(Object.values(d));
    return (m, c) => (h(), H(be, {
      cmd: o(g).TableInsertOperations,
      x: -1200,
      y: -56,
      tooltip: m.$t("toolbar.table.insert.title"),
      menuItems: s.value,
      label: m.$t("toolbar.table.insert.title")
    }, null, 8, ["cmd", "tooltip", "menuItems", "label"]));
  }
}), dn = /* @__PURE__ */ W(cn, [["__scopeId", "data-v-490639e3"]]), un = /* @__PURE__ */ T({
  __name: "SplitTableButton",
  setup(n) {
    var b, v;
    const l = F(O), t = U(), { t: a } = Y(), i = x(() => t == null ? void 0 : t.getters["command/enabledList"](g.SplitTable));
    function d(p, r) {
      return () => Se(ee, { size: 16, x: p, y: r, source: M.image, imageWidth: M.width });
    }
    const s = {
      splitTableWithRow: {
        label: `${a("toolbar.table.splitTable.row")}`,
        key: "row",
        disabled: !((b = i.value) != null && b.splitTableWithRow),
        icon: d(-1216, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            l.run(g.SplitTable, { value: "row" });
          }
        }
      },
      splitTableWithCol: {
        label: `${a("toolbar.table.splitTable.col")}`,
        key: "col",
        disabled: !((v = i.value) != null && v.splitTableWithCol),
        icon: d(-1232, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            l.run(g.SplitTable, { value: "col" });
          }
        }
      }
    }, m = I(Object.values(s));
    ne(i, (p) => {
      for (let r in p) {
        let f = r;
        c(s[f]) && (s[f].disabled = !p[r]);
      }
      m.value = Object.values(s);
    }, { immediate: !0 });
    function c(p) {
      return p.disabled !== void 0;
    }
    return (p, r) => (h(), H(be, {
      cmd: o(g).SplitTable,
      x: -1216,
      y: -56,
      tooltip: p.$t("toolbar.table.splitTable.title"),
      menuItems: m.value,
      label: p.$t("toolbar.table.splitTable.title")
    }, null, 8, ["cmd", "tooltip", "menuItems", "label"]));
  }
}), mn = /* @__PURE__ */ W(un, [["__scopeId", "data-v-b22c640b"]]), pn = /* @__PURE__ */ T({
  __name: "SplitCellsButton",
  setup(n) {
    const l = U(), t = F(Fe, null), a = F(O), i = x(() => l == null ? void 0 : l.getters["command/can"](g.SplitCells));
    function d() {
      var s = new Event(g.SplitCells);
      ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(s), a.api.focusEditor();
    }
    return (s, m) => (h(), k("div", null, [
      e(ht, {
        label: s.$t("toolbar.table.splitCells"),
        "resource-image": o(M).image,
        "button-height": 24,
        "button-width": 90,
        showArrow: !1,
        x: -1248,
        y: -56,
        tooltip: s.$t("toolbar.table.splitCells"),
        show: !0,
        disabled: !i.value,
        cmd: o(g).SplitCells,
        "image-width": o(M).width,
        onClick: m[0] || (m[0] = (c) => d())
      }, null, 8, ["label", "resource-image", "tooltip", "disabled", "cmd", "image-width"])
    ]));
  }
}), bn = { style: { display: "flex", gap: "8px" } }, vn = /* @__PURE__ */ T({
  __name: "AutoFitButton",
  setup(n) {
    U();
    const { t: l } = Y();
    function t(i, d) {
      return () => Se(ee, { size: 16, x: i, y: d, source: M.image, imageWidth: M.width });
    }
    const a = I([
      {
        label: `${l("toolbar.table.autoFit.windows")}`,
        key: "windows",
        disabled: !1,
        icon: t(-1552, -56)
      },
      {
        label: `${l("toolbar.table.autoFit.contents")}`,
        key: "contents",
        disabled: !1,
        icon: t(-1568, -56)
      },
      {
        label: `${l("toolbar.table.autoFit.fixedColumnWidth")}`,
        key: "fixedColumnWidth",
        disabled: !1,
        icon: t(-1584, -56)
      },
      {
        label: `${l("toolbar.table.autoFit.distributeRows")}`,
        key: "distributeRows",
        disabled: !1,
        icon: t(-1600, -56)
      },
      {
        label: `${l("toolbar.table.autoFit.distributeCols")}`,
        key: "distributeCols",
        disabled: !1,
        icon: t(-1616, -56)
      }
    ]);
    return (i, d) => (h(), k("div", bn, [
      e(Oe, {
        cmd: o(g).AutoFit,
        label: i.$t("toolbar.table.autoFit.title"),
        "icon-name": "Ribbon_Word_form_autofit_24__clip_cell",
        "dropdown-options": a.value
      }, null, 8, ["cmd", "label", "dropdown-options"])
    ]));
  }
}), gn = { style: { position: "relative" } }, hn = /* @__PURE__ */ T({
  __name: "UnitNumberInput",
  props: /* @__PURE__ */ Ce({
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
  emits: ["update:modelValue"],
  setup(n) {
    const l = Re(n, "modelValue"), t = I(0), a = I(!1), i = n;
    ne(() => l.value, (c) => {
      setTimeout(() => {
        if (a.value) {
          a.value = !1;
          return;
        }
        t.value++;
      }, 0);
    }), ne(() => i.unit, (c, b) => {
      c != b && t.value++;
    });
    function d(c) {
      isNaN(Number(c)) && (l.value = ""), l.value = Number(c);
    }
    function s(c) {
      const b = c.replace(new RegExp(`,|${i.unit}|\\s`, "g"), "").trim();
      return /^(\d|\-)+(\.(\d+)?)?$/.test(b) ? i.min !== void 0 && Number(b) <= i.min ? (l.value = i.min, i.min) : i.max !== void 0 && Number(b) >= i.max ? (l.value = i.max, i.max) : (l.value = Number(b), Number(b)) : (i.allowString || (l.value = 0), b === "" ? null : Number.NaN);
    }
    function m(c) {
      return c === null ? "" : `${c.toLocaleString("en-US")}${i.allowString && typeof l.value == "string" ? "" : i.unit}`;
    }
    return (c, b) => {
      const v = P("n-icon"), p = P("n-input");
      return h(), k("div", gn, [
        typeof l.value == "number" ? (h(), H(o(Mt), {
          "default-value": l.value,
          parse: s,
          class: "unit-input",
          format: m,
          disabled: n.disabled,
          size: "tiny",
          "button-placement": "right",
          step: n.step,
          min: n.min,
          max: n.max,
          precision: n.precision,
          key: t.value,
          onInput: b[0] || (b[0] = () => a.value = !0),
          style: Q({ width: n.width + "px" })
        }, {
          "add-icon": u(() => [
            e(v, { size: 10 }, {
              default: u(() => [
                e(o(fe))
              ]),
              _: 1
            })
          ]),
          "minus-icon": u(() => [
            e(v, { size: 10 }, {
              default: u(() => [
                e(o(me))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["default-value", "disabled", "step", "min", "max", "precision", "style"])) : (h(), H(p, {
          key: 1,
          "default-value": l.value,
          class: "unit-input",
          style: Q([{ width: "100px", height: "24px", "text-align": "center" }, { width: n.width + "px" }]),
          disabled: n.disabled,
          size: "tiny",
          "button-placement": "right",
          onInput: d
        }, {
          "add-icon": u(() => [
            e(v, { size: 10 }, {
              default: u(() => [
                e(o(fe))
              ]),
              _: 1
            })
          ]),
          "minus-icon": u(() => [
            e(v, { size: 10 }, {
              default: u(() => [
                e(o(me))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["default-value", "disabled", "style"]))
      ]);
    };
  }
}), fn = /* @__PURE__ */ W(hn, [["__scopeId", "data-v-9a6c3486"]]), _n = { class: "icon-input-number" }, wn = /* @__PURE__ */ T({
  __name: "IconInputNumber",
  props: {
    cmd: {},
    disabled: { type: Boolean },
    iconSize: { default: 16 },
    isInputCommand: { type: Boolean, default: !0 },
    min: {},
    max: {},
    iconName: {}
  },
  setup(n) {
    const { t: l } = Y(), t = F(O), a = U(), i = n, d = x(() => a == null ? void 0 : a.getters["command/getVal"](i.cmd)), s = I(d.value), m = I(0);
    ne(() => d.value, (b) => {
      b != s.value && (m.value++, s.value = b);
    });
    function c() {
      if (i.isInputCommand || s.value === null) {
        s.value === null && (s.value = d.value, m.value++);
        return;
      }
      t.run(i.cmd, { value: s.value });
    }
    return (b, v) => (h(), k("div", _n, [
      e(o(ee), {
        name: n.iconName,
        size: n.iconSize,
        class: "icon"
      }, null, 8, ["name", "size"]),
      (h(), H(fn, {
        max: n.max,
        unit: b.$t("unit.cm"),
        step: 0.1,
        min: 0,
        modelValue: s.value,
        "onUpdate:modelValue": v[0] || (v[0] = (p) => s.value = p),
        key: m.value,
        onFocusout: c,
        onKeyup: Ae(c, ["enter"]),
        onBlur: c
      }, null, 8, ["max", "unit", "modelValue"]))
    ]));
  }
}), lt = /* @__PURE__ */ W(wn, [["__scopeId", "data-v-77c564cf"]]), yn = { style: { display: "flex", gap: "8px" } }, Cn = /* @__PURE__ */ T({
  __name: "TableLayoutLeftGroup",
  setup(n) {
    const l = U(), t = x(() => l == null ? void 0 : l.getters["command/can"](g.CellHeight)), a = x(() => l == null ? void 0 : l.getters["command/can"](g.CellWidth));
    return (i, d) => {
      const s = P("n-space");
      return h(), k("div", yn, [
        e(ue, {
          cmd: o(g).ShowTableDashedGrid,
          label: i.$t("toolbar.table.showTableDashedGrid"),
          "icon-name": "Ribbon_Word_form_Show_Grid_Guides_24__clip_cell"
        }, null, 8, ["cmd", "label"]),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(s, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: u(() => [
            e(rn),
            e(dn)
          ]),
          _: 1
        }),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ue, {
          cmd: o(g).MergeCells,
          label: i.$t("toolbar.table.mergeCells"),
          "icon-name": "Ribbon_Word_form_Merge_Cells_24__clip_cell"
        }, null, 8, ["cmd", "label"]),
        e(s, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: u(() => [
            e(mn),
            e(pn)
          ]),
          _: 1
        }),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(vn),
        e(s, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: u(() => [
            e(lt, {
              "icon-name": "height_16",
              cmd: o(g).CellHeight,
              "is-input-command": !1,
              max: 55.88,
              disabled: !t.value
            }, null, 8, ["cmd", "disabled"]),
            e(lt, {
              "icon-name": "width_16",
              cmd: o(g).CellWidth,
              "is-input-command": !1,
              max: 55.88,
              disabled: !a.value
            }, null, 8, ["cmd", "disabled"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), kn = { class: "toolbar-group" }, xn = /* @__PURE__ */ T({
  __name: "TableTextStyleGroup",
  setup(n) {
    const l = I([]), t = rt("docx", at);
    F(O);
    const { t: a } = Y();
    async function i() {
      (ve == null || ve.length == 0) && await dt(), ve && ve.length !== l.value.length && (l.value = ve.map(({ fullName: d }) => ({
        label: d,
        value: d
      })));
    }
    return (d, s) => {
      const m = P("n-space");
      return h(), k("div", kn, [
        e(m, { vertical: "" }, {
          default: u(() => [
            e(m, null, {
              default: u(() => [
                C("span", { onClick: i }, [
                  e(Be, {
                    cmd: o(g).FontName,
                    options: l.value,
                    width: 140,
                    type: "font"
                  }, null, 8, ["cmd", "options"])
                ]),
                e(Be, {
                  cmd: o(g).FontSize,
                  options: o(t),
                  width: 70,
                  menuWidth: 40,
                  "validate-input": o(ct)
                }, null, 8, ["cmd", "options", "validate-input"])
              ]),
              _: 1
            }),
            e(m, null, {
              default: u(() => [
                e(Z, {
                  cmd: o(g).Bold,
                  "icon-name": "Ribbon_word_bold_16__clip_cell",
                  tooltip: d.$t("toolbar.start.bold"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(Z, {
                  cmd: o(g).Italic,
                  "icon-name": "Ribbon_word_Italic_16__clip_cell",
                  tooltip: d.$t("toolbar.start.italic"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(bt),
                e(vt, {
                  cmd: o(g).TextHighlight,
                  "icon-name": "Ribbon_word_fill_color_16__clip_cell",
                  tooltip: d.$t("toolbar.start.textHighlight.title"),
                  "show-fill": !0,
                  class: "global-small-icon-dropdown-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(Ee, {
                  cmd: o(g).FontColor,
                  "show-auto": !0,
                  "icon-name": "Ribbon_word_text_color_16__clip_cell",
                  tooltip: d.$t("toolbar.start.fontClolor"),
                  class: "global-small-icon-dropdown-button"
                }, null, 8, ["cmd", "tooltip"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        e(Z, {
          cmd: o(g).OpenFontSettingsPanel,
          tooltip: d.$t("toolbar.start.fontSettings"),
          class: "font-panel-launcher",
          "icon-name": "Ribbon_word_text_color_16__clip_cell"
        }, null, 8, ["cmd", "tooltip"])
      ]);
    };
  }
}), $n = /* @__PURE__ */ W(xn, [["__scopeId", "data-v-483bf717"]]), Sn = /* @__PURE__ */ T({
  __name: "CellAlignVerticalGroup",
  props: {
    cmd: {}
  },
  setup(n) {
    const l = U(), t = n, a = x(() => l == null ? void 0 : l.getters["command/can"](t.cmd)), i = x(() => l == null ? void 0 : l.getters["command/getVal"](t.cmd)), d = F(O);
    function s(m) {
      const c = { value: m };
      d.run(t.cmd, c);
    }
    return (m, c) => {
      const b = P("n-space");
      return h(), H(b, null, {
        default: u(() => [
          e(o(se), {
            active: i.value === "top",
            disabled: !a.value,
            onClick: c[0] || (c[0] = (v) => s("top")),
            "resource-image": o(M).image,
            x: -1296,
            y: -56,
            tooltip: m.$t("toolbar.table.align.top"),
            "image-width": o(M).width,
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "resource-image", "tooltip", "image-width"]),
          e(o(se), {
            active: i.value === "center",
            disabled: !a.value,
            onClick: c[1] || (c[1] = (v) => s("center")),
            "resource-image": o(M).image,
            x: -1312,
            y: -56,
            tooltip: m.$t("toolbar.table.align.center"),
            "image-width": o(M).width,
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "resource-image", "tooltip", "image-width"]),
          e(o(se), {
            active: i.value === "bottom",
            disabled: !a.value,
            onClick: c[2] || (c[2] = (v) => s("bottom")),
            "resource-image": o(M).image,
            x: -1328,
            y: -56,
            tooltip: m.$t("toolbar.table.align.bottom"),
            "image-width": o(M).width,
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "resource-image", "tooltip", "image-width"])
        ]),
        _: 1
      });
    };
  }
}), In = /* @__PURE__ */ T({
  __name: "CellAlignHorizontalGroup",
  props: {
    cmd: {}
  },
  setup(n) {
    const l = U(), t = n, a = x(() => l == null ? void 0 : l.getters["command/can"](t.cmd)), i = x(() => l == null ? void 0 : l.getters["command/getVal"](t.cmd)), d = F(O);
    function s(m) {
      const c = { value: m };
      d.run(t.cmd, c);
    }
    return (m, c) => {
      const b = P("n-space");
      return h(), H(b, null, {
        default: u(() => [
          e(o(se), {
            active: i.value === "left" || i.value === "justify",
            disabled: !a.value,
            onClick: c[0] || (c[0] = (v) => s("left")),
            "icon-name": "Ribbon_word_align_left_16__clip_cell",
            tooltip: m.$t("toolbar.start.horizontalAlignLeft"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(o(se), {
            active: i.value === "center",
            disabled: !a.value,
            onClick: c[1] || (c[1] = (v) => s("center")),
            "icon-name": "Ribbon_word_center_16__clip_cell",
            tooltip: m.$t("toolbar.start.horizontalAlignCenter"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(o(se), {
            active: i.value === "right",
            disabled: !a.value,
            onClick: c[2] || (c[2] = (v) => s("right")),
            "icon-name": "Ribbon_word_align_right_16__clip_cell",
            tooltip: m.$t("toolbar.start.horizontalAlignRight"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])
        ]),
        _: 1
      });
    };
  }
}), Tn = { style: { display: "flex", gap: "8px" } }, An = /* @__PURE__ */ T({
  __name: "TableSelectButton",
  setup(n) {
    U();
    const { t: l } = Y();
    function t(i, d) {
      return () => Se(ee, { size: 16, x: i, y: d, source: M.image, imageWidth: M.width });
    }
    const a = I([
      {
        label: `${l("toolbar.table.select.cell")}`,
        key: "cell",
        disabled: !1,
        icon: t(-1472, -56)
      },
      {
        label: `${l("toolbar.table.select.column")}`,
        key: "column",
        disabled: !1,
        icon: t(-1488, -56)
      },
      {
        label: `${l("toolbar.table.select.row")}`,
        key: "row",
        disabled: !1,
        icon: t(-1504, -56)
      },
      {
        label: `${l("toolbar.table.select.table")}`,
        key: "table",
        disabled: !1,
        icon: t(-1520, -56)
      }
    ]);
    return (i, d) => (h(), k("div", Tn, [
      e(Oe, {
        cmd: o(g).TableSelect,
        label: i.$t("toolbar.table.select.title"),
        "icon-name": "Ribbon_Word_form_selected_24__clip_cell",
        "dropdown-options": a.value
      }, null, 8, ["cmd", "label", "dropdown-options"])
    ]));
  }
}), Rn = { style: { display: "flex", gap: "8px" } }, Ln = /* @__PURE__ */ T({
  __name: "TableLayoutBarGroup",
  setup(n) {
    const { t: l } = Y();
    return (t, a) => {
      const i = P("n-space");
      return h(), k("div", Rn, [
        e(Cn),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e($n),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(i, { vertical: "" }, {
          default: u(() => [
            e(Sn, {
              cmd: o(g).CellAlignVertical
            }, null, 8, ["cmd"]),
            e(In, {
              cmd: o(g).ParaAlignHorizontal
            }, null, 8, ["cmd"])
          ]),
          _: 1
        }),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ue, {
          cmd: o(g).OpenCellMarginsSettingsPanel,
          label: t.$t("toolbar.table.cellMarginsSettings"),
          "icon-name": "Ribbon_Word_form_Cell_Margins_24__clip_cell"
        }, null, 8, ["cmd", "label"]),
        e(o(L), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(An)
      ]);
    };
  }
});
export {
  Vt as ClipboardGroup,
  Nn as FileGroup,
  Un as InsertGroup,
  Yo as InsertSeparatorGroup,
  Lo as InsertShape,
  dl as InsertTableButton,
  jo as InsertTextBox,
  Hn as LayoutGroup,
  Yn as MenuNavTab,
  xl as PageSettingGroup,
  co as ParaStyleGroup,
  Vn as ReviewGroup,
  ml as SearchWordButton,
  Wo as ShapePopupContent,
  On as StartBarGroup,
  Ol as StyleGroup,
  an as TableClearStyleBtn,
  Ln as TableLayoutBarGroup,
  Gn as TableStyleBarGroup,
  ka as TableStyleBorderAndShading,
  Sa as TableStyleCheckbox,
  on as TableStyleGroup,
  Mo as TextStyleGroup,
  Wn as ViewGroup
};
