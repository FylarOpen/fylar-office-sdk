import { C as V, i as G, a as b, c as jt, g as ot, b as lt, r as q, R as ke, U as Se, P as Tt, d as ft, e as Z, L as ze, f as dt, T as me, h as Yt, A as Kt, j as qe, S as Re, k as qt, _ as pt, m as ut, l as Xe, n as It, o as Xt, p as Jt, q as _t, s as st, V as he, u as Qt, t as yt, v as Zt, w as eo, x as to, y as je, z as $e, H as fe, B as oo } from "../mountDocxApp.js?t=1798614660075";
import { M as is, D as rs } from "../mountDocxApp.js?t=1798614660075";
import { g as L, au as ye, j as K, l as Y, _ as j, z as Ee, W as Pe, I as X, y as ue, ap as Ae, T as _e, p as at, r as nt, F as Oe, q as bt, aM as vt, s as Pt, v as At, t as Ie, w as Ft, D as Rt, av as Je, aw as Qe, A as Ze, J as lo, aq as ao, ar as no, k as io } from "./sprite-BDZZXC06.js?t=1798614660075";
import { g as Ve, C as Ot, c as wt, h as ro, a as so } from "../ApiBase.js?t=1798614660075";
import "./fileType-BLk4DvK0.js?t=1798614660075";
import { d as B, O as _, P as x, aD as co, Q as C, i as E, a6 as z, W as t, k as f, a7 as xe, V as e, af as Nt, $ as H, Y as m, a3 as Ue, H as ce, a4 as De, r as F, _ as P, a0 as re, a1 as se, a8 as ee, ad as ge, h as ie, T as Be, ae as gt, a5 as ae, S as le, a2 as Te, ar as be, as as ve, R as uo, Z as et, o as Bt, aq as Ct, aw as kt, ax as $t, I as mo } from "../UI.runtime.js?t=1798614660075";
import { I as He, F as po, _ as Ht, C as bo } from "../DropdownPopoverList.js?t=1798614660075";
import { _ as vo } from "./ImageEditor.vue_vue_type_script_setup_true_lang-hMlwvJlL.js?t=1798614660075";
import { S as mt } from "./SimpleDropdown-DgaXEmZj.js?t=1798614660075";
const go = {
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  viewBox: "0 0 512 512"
}, ho = B({
  name: "BackspaceOutline",
  render: function(a, o) {
    return _(), x("svg", go, o[0] || (o[0] = [co('<path d="M135.19 390.14a28.79 28.79 0 0 0 21.68 9.86h246.26A29 29 0 0 0 432 371.13V140.87A29 29 0 0 0 403.13 112H156.87a28.84 28.84 0 0 0-21.67 9.84v0L46.33 256l88.86 134.11z" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-width="32"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 192.33L206.66 322.34"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 322.34L206.66 192.33"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 192.33L206.66 322.34"></path><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M336.67 322.34L206.66 192.33"></path>', 5)]));
  }
}), fo = {
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  viewBox: "0 0 512 512"
}, _o = B({
  name: "GridOutline",
  render: function(a, o) {
    return _(), x(
      "svg",
      fo,
      o[0] || (o[0] = [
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
}), pe = /* @__PURE__ */ B({
  __name: "CommandSmallButton",
  props: {
    cmd: {},
    iconName: {},
    x: {},
    y: {},
    tooltip: {},
    disabled: { type: Boolean },
    onlyDisabled: { type: Boolean }
  },
  setup(i) {
    const a = L(), o = i, l = f(() => o.onlyDisabled ? !o.disabled : (a == null ? void 0 : a.getters["command/can"](o.cmd)) || o.disabled), r = f(() => a == null ? void 0 : a.getters["command/active"](o.cmd)), n = E(V);
    function c() {
      const d = { value: !r.value };
      n.run(o.cmd, d);
    }
    return (p, d) => (_(), z(t(ye), {
      onClick: c,
      "resource-image": t(G).image,
      disabled: !l.value,
      x: i.x,
      y: i.y,
      "image-width": t(G).width,
      tooltip: i.tooltip,
      active: r.value,
      "icon-name": i.iconName
    }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "active", "icon-name"]));
  }
}), te = /* @__PURE__ */ B({
  __name: "CommandBigIconTextButton",
  props: {
    cmd: {},
    label: {},
    showArrow: { type: Boolean, default: !1 },
    iconName: {},
    x: {},
    y: {},
    active: { type: Boolean, default: !1 },
    disabled: { type: Boolean, default: !1 },
    tooltip: {},
    commandHandler: {}
  },
  setup(i) {
    const a = L(), o = i, l = f(() => a == null ? void 0 : a.getters["command/can"](o.cmd)), r = E(V);
    function n() {
      if (o.commandHandler) {
        o.commandHandler(o.cmd, void 0);
        return;
      }
      if (b.FormatPainter == o.cmd) {
        r.api.startFormatBrush(!1);
        return;
      }
      const p = !a.getters["command/active"](o.cmd), d = o.cmd == "searchReplaceWord" ? null : { value: p };
      r.run(o.cmd, d);
    }
    return (c, p) => (_(), x("div", {
      onClick: xe(n, ["stop"])
    }, [
      e(t(He), {
        label: i.label,
        "resource-image": t(G).image,
        disabled: i.disabled || !l.value,
        showArrow: i.showArrow,
        active: i.active,
        x: i.x,
        y: i.y,
        "image-width": t(G).width,
        "icon-name": i.iconName,
        tooltip: i.tooltip
      }, null, 8, ["label", "resource-image", "disabled", "showArrow", "active", "x", "y", "image-width", "icon-name", "tooltip"])
    ]));
  }
}), yo = { style: { display: "flex", gap: "8px" } }, wo = /* @__PURE__ */ B({
  __name: "ClipboardGroup",
  setup(i) {
    const a = Nt(), { t: o } = K(), l = L(), r = E(V), n = f(() => (l == null ? void 0 : l.getters["command/formatBrushActive"]) === !0);
    function c() {
      jt(), l.getters["command/can"](b.FormatPainter) && r.api.startFormatBrush(!0);
    }
    function p(d) {
      location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1" || (d.preventDefault(), d.stopPropagation(), d.stopImmediatePropagation(), a.warning(o("common.httpsOnly")));
    }
    return (d, h) => {
      const v = H("n-space");
      return _(), x("div", yo, [
        e(te, {
          cmd: t(b).FormatPainter,
          label: d.$t("toolbar.start.formatPainter"),
          "icon-name": "Ribbon_word_geshishua_24__clip_cell",
          active: n.value,
          onDblclickCapture: c
        }, null, 8, ["cmd", "label", "active"]),
        e(te, {
          cmd: t(b).Paste,
          label: d.$t("toolbar.start.paste"),
          "icon-name": "Ribbon_word_past_24__clip_cell",
          onClickCapture: p
        }, null, 8, ["cmd", "label"]),
        e(v, {
          vertical: "",
          style: { gap: "4px", "margin-top": "5px" }
        }, {
          default: m(() => [
            e(pe, {
              cmd: t(b).Cut,
              label: d.$t("toolbar.start.cut"),
              "icon-name": "ribbon_word_cut_16__clip_cell",
              tooltip: d.$t("toolbar.start.cut")
            }, null, 8, ["cmd", "label", "tooltip"]),
            e(pe, {
              cmd: t(b).Copy,
              label: d.$t("toolbar.start.copy"),
              "icon-name": "ribbon_word_copy_16__clip_cell",
              tooltip: d.$t("toolbar.start.copy")
            }, null, 8, ["cmd", "label", "tooltip"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Co = { style: { display: "flex", gap: "8px" } }, ko = /* @__PURE__ */ B({
  __name: "FileButtonGroup",
  setup(i) {
    const a = Nt(), { t: o } = K();
    function l(r) {
      location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1" || (r.preventDefault(), r.stopPropagation(), r.stopImmediatePropagation(), a.warning(o("common.httpsOnly")));
    }
    return (r, n) => (_(), x("div", Co, [
      e(te, {
        cmd: t(b).Open,
        label: r.$t("toolbar.file.open"),
        "icon-name": "Ribbon_Word_Open_24__clip_cell"
      }, null, 8, ["cmd", "label"]),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(te, {
        cmd: t(b).Export,
        label: r.$t("toolbar.file.exportDocument"),
        "icon-name": "Ribbon_Word_export_24__clip_cell"
      }, null, 8, ["cmd", "label"]),
      e(te, {
        cmd: t(b).ExportPDF,
        label: r.$t("toolbar.file.exportPDF"),
        "icon-name": "Ribbon_Word_export_pdf_24__clip_cell",
        onClickCapture: l
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), $o = { style: { display: "flex", gap: "8px" } }, Yr = /* @__PURE__ */ B({
  __name: "FileGroup",
  setup(i) {
    return (a, o) => (_(), x("div", $o, [
      e(ko)
    ]));
  }
}), So = { style: { display: "flex" } }, xo = /* @__PURE__ */ B({
  __name: "StartBarGroup",
  setup(i) {
    return (a, o) => (_(), x("div", So, [
      e(t(wo)),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(t(ya)),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(t(ea)),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(t(gn)),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(t(Va))
    ]));
  }
}), Kr = /* @__PURE__ */ j(xo, [["__scopeId", "data-v-c7f2b7fc"]]), we = /* @__PURE__ */ B({
  __name: "CommandBigIconDropDownButton",
  props: /* @__PURE__ */ De({
    cmd: {},
    label: {},
    iconName: {},
    x: {},
    y: {},
    isActiveOption: { type: Boolean },
    activeValue: {},
    getValueCommand: {},
    commandHandler: { type: Function },
    dropdownOptions: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(i) {
    const a = L(), o = Ue(i, "modelValue"), l = i, r = f(() => a == null ? void 0 : a.getters["command/can"](l.cmd)), n = f(() => a == null ? void 0 : a.getters["command/active"](l.cmd)), c = f(() => l.activeValue ?? (a == null ? void 0 : a.getters["command/getVal"](l.cmd))), p = f(() => l.isActiveOption ? lt(l.dropdownOptions, c, l.isActiveOption) : ({ node: s, option: u }) => s), d = E(V), h = ot(f(() => l.dropdownOptions), o, c);
    function v(s) {
      g(s);
    }
    ce(() => o.value, (s) => {
      !l.isActiveOption || !l.getValueCommand || s && d.run(l.getValueCommand, { value: void 0 });
    });
    function g(s) {
      const u = { value: s };
      l.commandHandler ? l.commandHandler(u, l.cmd) : d.run(l.cmd, u);
    }
    return (s, u) => (_(), x("div", null, [
      e(t(mt), {
        trigger: "click",
        placement: "bottom-start",
        options: t(h),
        onSelect: v,
        show: o.value,
        "render-option": p.value,
        "onUpdate:show": u[0] || (u[0] = (w) => o.value = w)
      }, {
        default: m(() => [
          C("span", null, [
            e(t(He), {
              label: i.label,
              "resource-image": t(G).image,
              disabled: !r.value,
              active: n.value,
              showArrow: !0,
              x: i.x,
              y: i.y,
              "image-width": t(G).width,
              show: o.value,
              "icon-name": i.iconName
            }, null, 8, ["label", "resource-image", "disabled", "active", "x", "y", "image-width", "show", "icon-name"])
          ])
        ]),
        _: 1
      }, 8, ["options", "show", "render-option"])
    ]));
  }
}), Mt = /* @__PURE__ */ B({
  __name: "BlankPageButton",
  setup(i) {
    const a = E(V), { t: o } = K(), l = F([
      {
        label: `${o("toolbar.layout.vertical")}`,
        key: "vertical",
        disabled: !1,
        icon: q("portrait_16")
      },
      {
        label: `${o("toolbar.layout.horizontal")}`,
        key: "horizontal",
        disabled: !1,
        icon: q("landscape_16")
      }
    ]);
    function r(n) {
      a.run(b.AddBlankPage, n);
    }
    return (n, c) => (_(), z(we, {
      cmd: t(b).AddBlankPage,
      label: n.$t("toolbar.layout.addBlankPage"),
      "icon-name": "blankPage_24",
      dropdownOptions: l.value,
      commandHandler: r,
      isActiveOption: !0
    }, null, 8, ["cmd", "label", "dropdownOptions"]));
  }
}), To = { class: "page-number-content" }, Io = { class: "section-title" }, Po = { class: "preset-groups" }, Ao = ["aria-label"], Fo = ["value", "checked", "onClick"], Ro = { class: "preset-label" }, Oo = ["aria-label"], No = ["value", "checked", "onClick"], Bo = { class: "preset-label" }, Ho = { class: "action-list" }, Mo = /* @__PURE__ */ B({
  __name: "PageNumberContent",
  props: {
    active: { type: Boolean, default: !1 }
  },
  emits: ["close", "format"],
  setup(i, { emit: a }) {
    var k, T;
    const o = L(), { t: l } = K(), r = E(V), n = f(
      () => o.getters["command/getVal"](b.PageNumberSetting)
    ), c = F((k = n.value) == null ? void 0 : k.headerPageNumPos), p = F((T = n.value) == null ? void 0 : T.footerPageNumPos), d = a, h = i, v = f(() => [
      {
        value: "left",
        label: l("toolbar.layout.pageNumberSetting.headerLeft"),
        icon: "headerLeft"
      },
      {
        value: "center",
        label: l("toolbar.layout.pageNumberSetting.headerCenter"),
        icon: "headerCenter"
      },
      {
        value: "right",
        label: l("toolbar.layout.pageNumberSetting.headerRight"),
        icon: "headerRight"
      },
      {
        value: "inside",
        label: l("toolbar.layout.pageNumberSetting.headerInside"),
        icon: "headerInside"
      },
      {
        value: "outside",
        label: l("toolbar.layout.pageNumberSetting.headerOutside"),
        icon: "headerOutside"
      }
    ]), g = f(() => [
      {
        value: "left",
        label: l("toolbar.layout.pageNumberSetting.footerLeft"),
        icon: "footerLeft"
      },
      {
        value: "center",
        label: l("toolbar.layout.pageNumberSetting.footerCenter"),
        icon: "footerCenter"
      },
      {
        value: "right",
        label: l("toolbar.layout.pageNumberSetting.footerRight"),
        icon: "footerRight"
      },
      {
        value: "inside",
        label: l("toolbar.layout.pageNumberSetting.footerInside"),
        icon: "footerInside"
      },
      {
        value: "outside",
        label: l("toolbar.layout.pageNumberSetting.footerOutside"),
        icon: "footerOutside"
      }
    ]);
    function s($, O) {
      var S, M;
      const I = {
        style: $ === !0 ? ((S = n.value) == null ? void 0 : S.headerPageNumStyle) ?? 0 : ((M = n.value) == null ? void 0 : M.footerPageNumStyle) ?? 0,
        isHeader: $,
        pos: O,
        applyTo: "wholeArticle",
        type: "insert",
        active: h.active
      };
      r.run(b.PageNumberSetting, { value: I });
    }
    function u($, O) {
      s($, O.value), d("close");
    }
    function w() {
      d("format"), d("close");
    }
    function y() {
      r.run(b.PageNumberSetting, { value: { all: !0, type: "remove" } }), d("close");
    }
    return ce(
      () => n.value,
      ($) => {
        $ && (c.value = $.headerPageNumPos, p.value = $.footerPageNumPos);
      },
      { immediate: !0, deep: !0 }
    ), ($, O) => (_(), x("section", To, [
      C("div", Io, P($.$t("toolbar.layout.pageNumberSetting.presets")), 1),
      C("div", Po, [
        C("div", {
          class: "preset-grid",
          role: "radiogroup",
          "aria-label": $.$t("toolbar.headerFooter.header")
        }, [
          (_(!0), x(re, null, se(v.value, (I) => (_(), x("label", {
            key: I.value,
            class: ee(["preset-item", { active: c.value === I.value }])
          }, [
            C("input", {
              class: "preset-radio",
              type: "radio",
              name: "page-number-header-position",
              value: I.value,
              checked: c.value === I.value,
              onClick: xe((S) => u(!0, I), ["stop"])
            }, null, 8, Fo),
            e(t(Ee), {
              name: I.icon,
              size: 56,
              class: "preset-icon"
            }, null, 8, ["name"]),
            C("span", Ro, P(I.label), 1)
          ], 2))), 128))
        ], 8, Ao),
        C("div", {
          class: "preset-grid",
          role: "radiogroup",
          "aria-label": $.$t("toolbar.headerFooter.footer")
        }, [
          (_(!0), x(re, null, se(g.value, (I) => (_(), x("label", {
            key: I.value,
            class: ee(["preset-item", { active: p.value === I.value }])
          }, [
            C("input", {
              class: "preset-radio",
              type: "radio",
              name: "page-number-footer-position",
              value: I.value,
              checked: p.value === I.value,
              onClick: xe((S) => u(!1, I), ["stop"])
            }, null, 8, No),
            e(t(Ee), {
              name: I.icon,
              size: 56,
              class: "preset-icon"
            }, null, 8, ["name"]),
            C("span", Bo, P(I.label), 1)
          ], 2))), 128))
        ], 8, Oo)
      ]),
      O[0] || (O[0] = C("div", { class: "section-divider" }, null, -1)),
      C("div", Ho, [
        C("button", {
          type: "button",
          class: "action-item",
          onClick: w
        }, [
          e(t(Ee), {
            name: "pageNumberFormat_16",
            size: 16
          }),
          C("span", null, P($.$t("toolbar.layout.pageNumberSetting.format")), 1)
        ]),
        C("button", {
          type: "button",
          class: "action-item",
          onClick: y
        }, [
          e(t(Ee), {
            name: "removePageNumbers_16",
            size: 16
          }),
          C("span", null, P($.$t("toolbar.layout.pageNumberSetting.remove")), 1)
        ])
      ])
    ]));
  }
}), Eo = /* @__PURE__ */ j(Mo, [["__scopeId", "data-v-4fc3fc57"]]), Do = {
  key: 0,
  class: "global-basic-display-text label-text"
}, zo = /* @__PURE__ */ B({
  __name: "PageNumberButton",
  props: {
    type: {}
  },
  setup(i) {
    const a = E(Pe, null), o = L();
    E(V);
    const l = f(() => o.getters["command/can"](b.PageNumberSetting)), r = F(!1), n = {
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
    };
    function c() {
      var p = new Event("PageNumberFormat");
      const d = (a == null ? void 0 : a.eventTarget) ?? window;
      p.callback = () => {
        r.value = !1;
      }, d.dispatchEvent(p);
    }
    return (p, d) => {
      const h = H("n-icon"), v = H("n-button"), g = H("n-config-provider");
      return _(), z(t(Ae), {
        show: r.value,
        trigger: "click",
        showArrow: !0,
        "onUpdate:show": d[3] || (d[3] = (s) => r.value = s),
        onClickoutside: d[4] || (d[4] = (s) => r.value = !1)
      }, {
        trigger: m(() => [
          i.type === "small" ? (_(), x("div", {
            key: 0,
            onClick: d[0] || (d[0] = (s) => r.value = !0)
          }, [
            e(g, { "theme-overrides": n }, {
              default: m(() => [
                e(v, {
                  class: "small-icon-btn button-content",
                  disabled: !l.value,
                  style: { width: "100%", height: "25px", padding: "0px" }
                }, {
                  default: m(() => [
                    e(t(X), {
                      name: "pageNumber_16",
                      size: 16,
                      style: { marginRight: "5px" }
                    }),
                    p.$t("toolbar.layout.pageNumberSetting.name") ? (_(), x("span", Do, P(p.$t("toolbar.layout.pageNumberSetting.name")), 1)) : ge("", !0),
                    e(h, {
                      size: "12",
                      style: { "margin-left": "2px" },
                      class: ee(r.value ? "rotate-180" : "")
                    }, {
                      default: m(() => [
                        e(t(ue))
                      ]),
                      _: 1
                    }, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["disabled"])
              ]),
              _: 1
            })
          ])) : (_(), x("div", {
            key: 1,
            onClick: d[1] || (d[1] = (s) => r.value = !0),
            class: "trigger-wrapper"
          }, [
            e(t(He), {
              label: p.$t("toolbar.layout.pageNumberSetting.name"),
              disabled: !l.value,
              showArrow: !0,
              "icon-name": "pageNumber_24"
            }, null, 8, ["label", "disabled"])
          ]))
        ]),
        default: m(() => [
          e(Eo, {
            active: !0,
            onClose: d[2] || (d[2] = (s) => r.value = !1),
            onFormat: c
          })
        ]),
        _: 1
      }, 8, ["show"]);
    };
  }
}), ht = /* @__PURE__ */ j(zo, [["__scopeId", "data-v-6e0947a0"]]), Lo = { key: 0 }, Vo = {
  key: 0,
  class: "global-basic-display-text label-text"
}, Uo = /* @__PURE__ */ B({
  __name: "HeaderFootButton",
  props: {
    type: {}
  },
  setup(i) {
    const a = L(), o = E(V), l = f(() => a.getters["command/can"](b.HeaderFooter)), r = {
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
    };
    function n() {
      o.run(b.HeaderFooter, { value: { type: "", setting: "enter" } });
    }
    return (c, p) => {
      const d = H("n-button"), h = H("n-config-provider");
      return i.type === "small" ? (_(), x("div", Lo, [
        e(h, { "theme-overrides": r }, {
          default: m(() => [
            e(d, {
              class: "small-icon-btn button-content",
              disabled: !l.value,
              style: { width: "100%", height: "25px", padding: "0px" },
              onClick: n
            }, {
              default: m(() => [
                e(t(X), {
                  name: "headerFooter_16",
                  size: 16
                }),
                c.$t("toolbar.layout.headerFooter") ? (_(), x("span", Vo, P(c.$t("toolbar.layout.headerFooter")), 1)) : ge("", !0)
              ]),
              _: 1
            }, 8, ["disabled"])
          ]),
          _: 1
        })
      ])) : (_(), z(te, {
        key: 1,
        disabled: !l.value,
        cmd: t(b).PageNumberSetting,
        label: c.$t("toolbar.layout.headerFooter"),
        iconName: "headerFooter_24",
        commandHandler: n
      }, null, 8, ["disabled", "cmd", "label"]));
    };
  }
}), Et = /* @__PURE__ */ j(Uo, [["__scopeId", "data-v-fb598c42"]]), Go = /* @__PURE__ */ B({
  __name: "InsertFormula",
  setup(i) {
    const a = L(), o = F(!1), l = E(V), r = f(
      () => {
        var c;
        return a.getters["command/loadEnd"] && ((c = a.state.command) == null ? void 0 : c.readOnly) !== !0;
      }
    );
    async function n(c) {
      await l.api.insertOMath(c.latex);
    }
    return (c, p) => (_(), z(t(po), {
      disabled: !r.value,
      onSelect: n,
      modelValue: o.value,
      "onUpdate:modelValue": p[0] || (p[0] = (d) => o.value = d)
    }, null, 8, ["disabled", "modelValue"]));
  }
}), Ye = 9, Wo = /* @__PURE__ */ B({
  __name: "InsertSymbol",
  setup(i) {
    const a = L(), o = E(V), { t: l } = K(), r = F(!1), n = f(() => (a == null ? void 0 : a.getters["file/recentSymbols"]) || []), c = f(() => {
      const u = s(v(), Ye), w = s(g(), Ye);
      let y = [
        {
          key: "recentTitle",
          type: "render",
          render: () => ie("div", { class: "symbol-title" }, `${l("toolbar.insert.symbol.recent")}`)
        },
        {
          key: "recentPanel",
          type: "render",
          render: () => p(u, !1)
        }
      ], k = [
        {
          key: "allTitle",
          type: "render",
          render: () => ie("div", { class: "symbol-title" }, `${l("toolbar.insert.symbol.all")}`)
        },
        {
          key: "allPanel",
          type: "render",
          render: () => p(w, !0)
        }
      ];
      return u.length > 0 ? [...y, ...k] : [...k];
    });
    function p(u, w) {
      return ie(
        "div",
        {
          style: {
            padding: "2px 8px 8px"
          }
        },
        u.map(
          (y) => ie(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: `repeat(${Ye}, 25px)`,
                gap: "2px"
              }
            },
            y.map(
              (k) => ie(
                "span",
                {
                  style: {
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "25px",
                    height: "25px",
                    boxSizing: "border-box",
                    borderRadius: "3px",
                    cursor: "pointer",
                    userSelect: "none",
                    lineHeight: "1",
                    border: "1px solid #ccc"
                  },
                  onClick: (T) => {
                    r.value = !1, T.stopPropagation(), h(k, w);
                  }
                },
                String.fromCodePoint(k)
              )
            )
          )
        )
      );
    }
    function d(u) {
      o.run(b.InsertSymbol, { value: u.value });
    }
    function h(u, w = !0) {
      w && a.commit("file/addRecentSymbols", u), o.run(b.InsertSymbol, { value: String(u) });
    }
    function v() {
      const u = [], w = [...n.value, ...u], y = [];
      for (const k of w)
        y.includes(k) || y.push(k);
      return y.slice(0, Ye);
    }
    function g() {
      return [
        65291,
        65293,
        215,
        247,
        65284,
        65290,
        65283,
        8800,
        65312,
        65286,
        65509,
        65285,
        8240,
        13199,
        13212,
        13213,
        13217,
        593,
        609,
        945,
        946,
        952,
        8451,
        65339,
        65341,
        65371,
        65373,
        12310,
        12311,
        169,
        174,
        167,
        166,
        8251,
        9678,
        8776,
        8230,
        60,
        62,
        8804,
        8805,
        8806,
        8807
      ];
    }
    function s(u, w = 6) {
      const y = [];
      for (let k = 0; k < u.length; k += w)
        y.push(u.slice(k, k + w));
      return y;
    }
    return (u, w) => (_(), z(we, {
      cmd: t(b).InsertSymbol,
      label: u.$t("toolbar.insert.symbol.name"),
      "icon-name": "symbols_24",
      "command-handler": d,
      dropdownOptions: c.value,
      modelValue: r.value,
      "onUpdate:modelValue": w[0] || (w[0] = (y) => r.value = y)
    }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]));
  }
}), jo = /* @__PURE__ */ j(Wo, [["__scopeId", "data-v-36505059"]]), Yo = { style: { display: "flex", gap: "8px" } }, qr = /* @__PURE__ */ B({
  __name: "InsertGroup",
  setup(i) {
    const a = E(V), o = L(), l = f(
      () => (o.getters["file/paraFlag"] & Se.EditCommentState) === Se.EditCommentState
    );
    function r() {
      a.run(b.InsertPicture, void 0);
    }
    function n() {
      o.dispatch("panel/openPanel", ke.BookmarkPanel);
    }
    function c() {
      o.commit("panel/setHyperlinkData", { mode: "new" }), o.dispatch("panel/openPanel", ke.HyperlinkPanel);
    }
    return (p, d) => {
      const h = H("n-space");
      return _(), x("div", Yo, [
        e(Mt),
        e(t(ka)),
        e(h, {
          vertical: "",
          style: { gap: "4px" }
        }, {
          default: m(() => [
            e(ht, { type: "small" }),
            e(Et, { type: "small" })
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(t(za)),
        e(te, {
          cmd: t(b).InsertPicture,
          label: p.$t("toolbar.insert.picture.name"),
          "icon-name": "insert_picture",
          active: !1,
          tooltip: p.$t("toolbar.insert.picture.title"),
          commandHandler: r
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(t(vo), {
          "command-service": t(a),
          cmd: t(b).InsertPicture,
          "screenshot-icon": "common-icon-insert--docx--screenshot_24",
          "doodle-icon": "common-icon-insert--docx--doodle_24"
        }, null, 8, ["command-service", "cmd"]),
        e(t(Ut)),
        e(t(Gt)),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(Go),
        e(jo),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(te, {
          cmd: t(b).InsertHyperlink,
          label: p.$t("panels.hyperlink.title"),
          iconName: "hyperlink_16",
          commandHandler: c
        }, null, 8, ["cmd", "label"]),
        e(t(He), {
          label: p.$t("toolbar.insert.bookmark"),
          "icon-name": "bookmark_24",
          disabled: l.value,
          onClick: n
        }, null, 8, ["label", "disabled"])
      ]);
    };
  }
}), Ko = /* @__PURE__ */ B({
  __name: "ColumnsButton",
  setup(i) {
    const a = L(), { t: o } = K(), l = E(V), r = f(() => a == null ? void 0 : a.getters["command/hasOnlyOneSection"]), n = f(() => a == null ? void 0 : a.getters["command/getVal"](b.PageColumnSetting)), c = f(() => {
      var v;
      let h = ((v = n.value) == null ? void 0 : v.columnCount) || 1;
      return h === 1 ? "one" : h === 2 ? "two" : h === 3 ? "three" : "";
    }), p = f(() => [
      {
        label: o("toolbar.layout.columnMenu.one"),
        key: "one",
        value: "one",
        icon: Z("oneColumn_16")
      },
      {
        label: o("toolbar.layout.columnMenu.two"),
        key: "two",
        value: "two",
        icon: Z("twoColumns_16")
      },
      {
        label: o("toolbar.layout.columnMenu.three"),
        key: "three",
        value: "three",
        icon: Z("threeColumns_16")
      },
      {
        label: o("toolbar.layout.columnMenu.more"),
        key: "more",
        value: "more",
        icon: Z("moreColumns_16")
      }
    ]);
    function d(h) {
      const v = h == null ? void 0 : h.value;
      if (!v) return;
      if (v === "more") {
        a.commit("panel/setPageSettingsPanelParams", {
          tab: Tt.COLUMNS,
          preset: null
        }), a.dispatch("panel/openPanel", ke.PageSettings);
        return;
      }
      const u = {
        preset: v,
        divider: void 0,
        columnCount: v === "one" ? 1 : v === "two" ? 2 : 3,
        columnWidth: void 0,
        columnGap: void 0,
        applyTo: r.value ? ft.WHOLE_ARTICLE : ft.SELECTED_SECTIONS,
        columnsEqualWidth: !0
      };
      l.run(b.PageColumnSetting, {
        value: u
      });
    }
    return (h, v) => (_(), z(we, {
      cmd: t(b).PageLayoutSetting,
      label: h.$t("toolbar.layout.columns"),
      "active-value": c.value,
      "is-active-option": !0,
      "icon-name": "columns_24",
      "dropdown-options": p.value,
      "command-handler": d
    }, null, 8, ["cmd", "label", "active-value", "dropdown-options"]));
  }
}), qo = { class: "trigger-wrapper" }, Xo = /* @__PURE__ */ B({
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
  setup(i, { emit: a }) {
    const o = L(), l = i, r = f(() => o == null ? void 0 : o.getters["command/can"](l.cmd)), n = f(() => o == null ? void 0 : o.getters["command/active"](l.cmd)), c = E(V), p = a;
    function d(v) {
      const g = { value: v };
      c.run(l.cmd, g);
    }
    function h(v) {
      p("update:show", v);
    }
    return (v, g) => (_(), x("div", null, [
      e(t(Ae), {
        show: i.show,
        trigger: "click",
        placement: i.placement,
        "onUpdate:show": h
      }, {
        trigger: m(() => [
          C("div", qo, [
            e(t(He), {
              label: i.label,
              "resource-image": t(G).image,
              disabled: !r.value,
              active: n.value,
              showArrow: !0,
              x: i.x,
              y: i.y,
              "image-width": t(G).width,
              show: i.show,
              "icon-name": i.iconName
            }, null, 8, ["label", "resource-image", "disabled", "active", "x", "y", "image-width", "show", "icon-name"])
          ])
        ]),
        default: m(() => [
          Be(v.$slots, "popover", { runCommand: d }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show", "placement"])
    ]));
  }
}), it = /* @__PURE__ */ j(Xo, [["__scopeId", "data-v-e2b9e46b"]]), Jo = { class: "line-number-menu" }, Qo = ["disabled", "onClick"], Zo = ["disabled", "onClick"], el = ["disabled"], tl = /* @__PURE__ */ B({
  __name: "LineNumberButton",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(i) {
    const a = L(), o = E(V), { t: l } = K(), r = E(Pe, null), n = Ue(i, "modelValue"), c = f(() => a.getters["command/headerFooterMenu"]), p = f(() => a.getters["file/paraFlag"]), d = f(() => (p.value & Se.TextBoxEditing) == Se.TextBoxEditing), h = f(() => [Se.DrawingIsShape, Se.DrawingIsConnector, Se.DrawingIsGroupShape, Se.DrawingIsGroupShape].some((S) => (p.value & S) > 0)), v = f(() => (p.value & Se.DrawingIsPicture) > 0), g = f(
      () => {
        var S;
        return (S = a.getters["command/shapeLayoutData"]) == null ? void 0 : S.wrapping.wrapType;
      }
    ), s = f(() => {
      var S;
      return ((S = c.value) == null ? void 0 : S.isHeader) || h.value || v.value && g.value !== me.Inline || !1;
    }), u = f(() => a.getters["command/getVal"](b.LineNumber)), w = gt({
      lineNumberRestartMode: ze.NONE,
      suppressForCurrentPara: !1,
      skipBlankLines: !1
    }), y = f(() => [
      {
        label: l("toolbar.layout.lineNumberMenu.none"),
        value: ze.NONE,
        disabled: s.value
      },
      {
        label: l("toolbar.layout.lineNumberMenu.continuous"),
        value: ze.CONTINUOUS,
        disabled: s.value
      },
      {
        label: l("toolbar.layout.lineNumberMenu.newPage"),
        value: ze.NEW_PAGE,
        disabled: s.value
      },
      {
        label: l("toolbar.layout.lineNumberMenu.newSection"),
        value: ze.NEW_SECTION,
        disabled: s.value
      }
    ]), k = f(() => [
      {
        key: "suppressForCurrentPara",
        label: l("toolbar.layout.lineNumberMenu.suppressForCurrentPara"),
        disabled: v.value && g.value !== me.Inline || h.value && !d.value || !1
      },
      {
        key: "skipBlankLines",
        label: l("toolbar.layout.lineNumberMenu.skipBlankLines"),
        disabled: s.value
      }
    ]);
    ce(() => n.value, (S) => {
      S && o.run(b.LineNumber, { type: dt.GET });
    }), ce(
      () => u.value,
      (S) => {
        S && Object.assign(w, S);
      },
      { immediate: !0, deep: !0 }
    );
    function T(S, M = !1) {
      M || (w.lineNumberRestartMode = S, O({ lineNumberRestartMode: S }), n.value = !1);
    }
    function $(S, M = !1) {
      M || (w[S] = !w[S], O({ [S]: w[S] }), n.value = !1);
    }
    function O(S) {
      o.run(b.LineNumber, { type: dt.SET, value: S });
    }
    function I() {
      if (!s.value) {
        n.value = !1;
        var S = new Event("LineNumberSettings");
        ((r == null ? void 0 : r.eventTarget) ?? window).dispatchEvent(S);
      }
    }
    return (S, M) => (_(), z(it, {
      show: n.value,
      "onUpdate:show": M[0] || (M[0] = (D) => n.value = D),
      cmd: t(b).LineNumber,
      label: S.$t("toolbar.layout.lineNumbers"),
      "icon-name": "lineNumbers_24",
      placement: "bottom-start"
    }, {
      popover: m(() => [
        C("div", Jo, [
          (_(!0), x(re, null, se(y.value, (D) => (_(), x("button", {
            key: D.value,
            type: "button",
            class: ee(["menu-item", { selected: w.lineNumberRestartMode === D.value && !D.disabled }]),
            disabled: D.disabled,
            onClick: (R) => T(D.value, D.disabled)
          }, P(D.label), 11, Qo))), 128)),
          M[1] || (M[1] = C("div", { class: "menu-separator" }, null, -1)),
          (_(!0), x(re, null, se(k.value, (D) => (_(), x("button", {
            key: D.key,
            type: "button",
            class: ee(["menu-item", { selected: w[D.key] }]),
            disabled: D.disabled,
            onClick: (R) => $(D.key, D.disabled)
          }, P(D.label), 11, Zo))), 128)),
          M[2] || (M[2] = C("div", { class: "menu-separator" }, null, -1)),
          C("button", {
            type: "button",
            class: "menu-item options-item",
            onClick: I,
            disabled: s.value
          }, P(S.$t("toolbar.layout.lineNumberMenu.options")), 9, el)
        ])
      ]),
      _: 1
    }, 8, ["show", "cmd", "label"]));
  }
}), ol = /* @__PURE__ */ j(tl, [["__scopeId", "data-v-df5f90b7"]]), ll = { class: "button-content" }, al = { class: "icon-label" }, nl = { class: "label-area" }, il = { class: "global-basic-display-text label-text" }, rl = { class: "button-content" }, sl = { class: "icon-label" }, cl = { class: "label-area" }, dl = { class: "global-basic-display-text label-text" }, ul = /* @__PURE__ */ B({
  __name: "IconTextButtonWithColor",
  props: {
    label: {},
    tooltip: {},
    disabled: { type: Boolean },
    showArrow: { type: Boolean },
    active: { type: Boolean },
    show: { type: Boolean },
    color: {},
    noFill: { type: Boolean },
    iconName: {},
    noFillIconName: {}
  },
  setup(i) {
    const a = i, o = {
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
    }, l = {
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
    }, r = f(() => a.active ? l : o);
    return (n, c) => {
      const p = H("n-icon"), d = H("n-button"), h = H("n-config-provider");
      return _(), z(h, { "theme-overrides": r.value }, {
        default: m(() => [
          i.tooltip ? (_(), z(t(_e), { key: 0 }, {
            trigger: m(() => [
              e(d, {
                class: "big-icon-text-btn",
                disabled: i.disabled
              }, {
                default: m(() => [
                  C("div", ll, [
                    C("div", al, [
                      i.noFill ? (_(), z(t(X), {
                        key: 1,
                        name: i.noFillIconName,
                        size: 24
                      }, null, 8, ["name"])) : (_(), z(t(X), {
                        key: 0,
                        name: i.iconName,
                        size: 24,
                        iconColor: i.color
                      }, null, 8, ["name", "iconColor"])),
                      C("div", nl, [
                        C("span", il, P(i.label), 1),
                        i.showArrow ? (_(), z(p, {
                          key: 0,
                          size: "12",
                          style: { "margin-left": "2px" },
                          class: ee(i.show ? "rotate-180" : "")
                        }, {
                          default: m(() => [
                            e(t(ue))
                          ]),
                          _: 1
                        }, 8, ["class"])) : ge("", !0)
                      ])
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: m(() => [
              ae(" " + P(i.tooltip), 1)
            ]),
            _: 1
          })) : (_(), z(d, {
            key: 1,
            class: "big-icon-text-btn",
            disabled: i.disabled
          }, {
            default: m(() => [
              C("div", rl, [
                C("div", sl, [
                  i.noFill ? (_(), z(t(X), {
                    key: 1,
                    name: i.noFillIconName,
                    size: 24
                  }, null, 8, ["name"])) : (_(), z(t(X), {
                    key: 0,
                    name: i.iconName,
                    size: 24,
                    iconColor: i.color
                  }, null, 8, ["name", "iconColor"])),
                  C("div", cl, [
                    C("span", dl, P(i.label), 1),
                    i.showArrow ? (_(), z(p, {
                      key: 0,
                      size: "12",
                      style: { "margin-left": "2px" },
                      class: ee(i.show ? "rotate-180" : "")
                    }, {
                      default: m(() => [
                        e(t(ue))
                      ]),
                      _: 1
                    }, 8, ["class"])) : ge("", !0)
                  ])
                ])
              ])
            ]),
            _: 1
          }, 8, ["disabled"]))
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), Dt = /* @__PURE__ */ j(ul, [["__scopeId", "data-v-56bbab52"]]), ml = { style: { "margin-left": "4px" } }, pl = /* @__PURE__ */ B({
  __name: "DocumentBackgroundButton",
  props: {
    cmd: {},
    label: {},
    tooltip: {},
    showFill: { type: Boolean },
    defaultColor: {},
    iconName: {},
    noFillIconName: {},
    noneColorTitle: {}
  },
  setup(i) {
    const a = L(), o = E(V), { standardColors: l, themeColors: r, ensureLoaded: n } = at(), c = F(!1), p = f(() => a == null ? void 0 : a.getters["command/can"](v.cmd)), d = F(!1), h = F(!1), v = i, g = f(() => a == null ? void 0 : a.getters["file/recentColors"](v.cmd)), s = v.cmd ? f(() => a == null ? void 0 : a.getters["command/getVal"](v.cmd)) : f(() => v.defaultColor || ""), u = f(() => Ve(s.value)), w = F(void 0);
    function y($) {
      const O = { value: $ };
      o.run(v.cmd, O), a.commit("file/addRecentColors", { cmd: v.cmd, recentColor: $ });
    }
    function k($) {
      c.value = $, s.value && s.value.args.length > 0 ? w.value = {
        colorType: s.value.type,
        args: s.value.args
      } : w.value = void 0, $ && n();
    }
    function T() {
      o.run(v.cmd, { value: "noFill" }), d.value = !0, h.value = !1;
    }
    return ($, O) => (_(), z(t(nt), {
      val: u.value,
      "standard-colors": t(l),
      "theme-colors": t(r),
      "recent-colors": g.value,
      onSelect: y,
      onShow: k,
      "remove-color": !0,
      modelValue: h.value,
      "onUpdate:modelValue": O[1] || (O[1] = (I) => h.value = I),
      "remove-color-title": "toolbar.layout.removeColorTitle",
      noneColorTitle: i.noneColorTitle,
      onClearFill: T,
      "selected-color-pos": w.value
    }, {
      footer: m(() => [
        e(t(Y), { margin: "10px 0px" }),
        C("div", {
          style: { display: "flex", "font-size": "12px", "user-select": "none", cursor: "pointer" },
          onClick: T
        }, [
          e(t(Ee), {
            name: "contextMenu_delete",
            size: 16
          }),
          C("div", ml, P($.$t("toolbar.layout.removeColorTitle")), 1)
        ])
      ]),
      default: m(() => [
        e(Dt, {
          "icon-name": i.iconName,
          label: i.label,
          tooltip: i.tooltip,
          showArrow: !0,
          onClick: O[0] || (O[0] = xe(() => {
          }, ["stop"])),
          disabled: !p.value
        }, null, 8, ["icon-name", "label", "tooltip", "disabled"])
      ]),
      _: 1
    }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "modelValue", "noneColorTitle", "selected-color-pos"]));
  }
}), bl = /* @__PURE__ */ j(pl, [["__scopeId", "data-v-8a6c4025"]]), vl = { class: "watermark-menu" }, gl = { class: "watermark-menu__title" }, hl = { class: "watermark-menu__presets" }, fl = { class: "watermark-preset-group__title" }, _l = { class: "watermark-menu__grid" }, yl = ["title", "onClick"], wl = { class: "watermark-mark" }, Cl = { class: "watermark-preset__label" }, kl = 45, $l = '"Arial Narrow", Arial, "Microsoft YaHei", "PingFang SC", sans-serif', Sl = /* @__PURE__ */ B({
  __name: "WaterMarkButton",
  setup(i) {
    const a = F(!1), o = L(), l = E(V), r = {
      hex: "#C0C0C0",
      type: Ot.THEME,
      args: [0, 3],
      name: "lt1",
      theme: 0,
      tint: null,
      shade: 0.25
    };
    function n(s, u, w, y) {
      return {
        key: s,
        content: u,
        label: `${u} ${w}`,
        fontFamily: $l,
        fontSize: "auto",
        color: wt(r),
        layout: y,
        horizontalAlign: "center",
        verticalAlign: "center",
        horizontalOffset: 0,
        verticalOffset: 0,
        opacity: kl
      };
    }
    function c(s, u, w, y) {
      return {
        key: s,
        title: u,
        presets: [
          n(`${s}-1`, w, 1, "diagonal"),
          n(`${s}-2`, w, 2, "horizontal"),
          n(`${s}-3`, y, 1, "diagonal"),
          n(`${s}-4`, y, 2, "horizontal")
        ]
      };
    }
    const p = [
      c(
        "confidential",
        "Confidential",
        "CONFIDENTIAL",
        "DO NOT COPY"
      ),
      c(
        "disclaimers",
        "Disclaimers",
        "DRAFT",
        "SAMPLE"
      ),
      c(
        "urgent",
        "Urgent",
        "ASAP",
        "URGENT"
      ),
      c(
        "confidential-cn",
        "机密",
        "机密",
        "严禁复制"
      ),
      c(
        "urgent-cn",
        "紧急",
        "尽快",
        "紧急"
      ),
      c(
        "disclaimers-cn",
        "免责声明",
        "草稿",
        "样本"
      )
    ];
    function d(s) {
      const u = Array.from(s.content).length;
      return /[\u3400-\u9fff]/.test(s.content) ? u > 2 ? s.layout === "diagonal" ? 14 : 13 : s.layout === "diagonal" ? 18 : 17 : s.layout === "diagonal" ? u > 9 ? 14 : u > 5 ? 16 : 18 : u > 9 ? 12 : u > 5 ? 14 : 16;
    }
    function h(s) {
      a.value = !1, l.run(b.InsertWatermark, {
        value: {
          textWatermark: {
            content: s.content,
            fontFamily: s.fontFamily,
            fontSize: s.fontSize,
            color: wt(s.color),
            horizontalAlign: s.horizontalAlign,
            verticalAlign: s.verticalAlign,
            horizontalOffset: s.horizontalOffset,
            verticalOffset: s.verticalOffset,
            opacity: s.opacity,
            layout: s.layout
          },
          pictureWatermark: null,
          applyTo: "wholeDocument"
        }
      });
    }
    function v() {
      a.value = !1, o.dispatch("panel/openPanel", ke.Watermark);
    }
    function g() {
      a.value = !1, l.run(b.DeleteWatermark, void 0);
    }
    return (s, u) => (_(), z(t(Ae), {
      show: a.value,
      trigger: "click",
      "show-arrow": !0,
      "onUpdate:show": u[0] || (u[0] = (w) => a.value = w),
      onClickoutside: u[1] || (u[1] = (w) => a.value = !1)
    }, {
      trigger: m(() => [
        e(t(He), {
          label: s.$t("toolbar.layout.watermark.name"),
          "icon-name": "watermark_24",
          "show-arrow": !0,
          active: a.value
        }, null, 8, ["label", "active"])
      ]),
      default: m(() => [
        C("div", vl, [
          C("div", gl, P(s.$t("toolbar.layout.watermark.presets")), 1),
          C("div", hl, [
            (_(), x(re, null, se(p, (w) => C("section", {
              key: w.key,
              class: "watermark-preset-group"
            }, [
              C("div", fl, P(w.title), 1),
              C("div", _l, [
                (_(!0), x(re, null, se(w.presets, (y) => (_(), x("button", {
                  key: y.key,
                  type: "button",
                  class: "watermark-preset",
                  title: y.label,
                  onClick: (k) => h(y)
                }, [
                  C("span", {
                    class: ee(["watermark-page", [
                      `watermark-page--${y.layout}`,
                      `watermark-page--h-${y.horizontalAlign}`,
                      `watermark-page--v-${y.verticalAlign}`
                    ]]),
                    style: le({
                      "--watermark-font-family": y.fontFamily,
                      "--watermark-font-size": `${d(y)}px`,
                      "--watermark-color": t(Ve)(y.color),
                      "--watermark-opacity": y.opacity / 100,
                      "--watermark-horizontal-offset": y.horizontalAlign === "custom" ? `${y.horizontalOffset * 4}px` : "0px",
                      "--watermark-vertical-offset": y.verticalAlign === "custom" ? `${y.verticalOffset * 4}px` : "0px"
                    })
                  }, [
                    C("span", wl, P(y.content), 1)
                  ], 6),
                  C("span", Cl, P(y.label), 1)
                ], 8, yl))), 128))
              ])
            ])), 64))
          ]),
          u[2] || (u[2] = C("div", { class: "watermark-menu__divider" }, null, -1)),
          C("button", {
            type: "button",
            class: "watermark-action",
            onClick: v
          }, [
            e(t(X), {
              name: "watermark_16",
              size: 16
            }),
            C("span", null, P(s.$t("toolbar.layout.watermark.insert")), 1)
          ]),
          C("button", {
            type: "button",
            class: "watermark-action",
            onClick: g
          }, [
            e(t(X), {
              name: "delete_watermark_16",
              size: 16
            }),
            C("span", null, P(s.$t("toolbar.layout.watermark.delete")), 1)
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]));
  }
}), xl = /* @__PURE__ */ j(Sl, [["__scopeId", "data-v-45347388"]]), Tl = { style: { display: "flex", gap: "8px" } }, Il = /* @__PURE__ */ B({
  __name: "PageMarginButton",
  setup(i) {
    E(V);
    const a = F(!1);
    return (o, l) => (_(), x("div", Tl, [
      e(it, {
        cmd: t(b).PageMargin,
        label: o.$t("toolbar.page.name"),
        "icon-name": "pageMargins_24",
        placement: "bottom-start",
        show: a.value,
        "onUpdate:show": l[1] || (l[1] = (r) => a.value = r)
      }, {
        popover: m(() => [
          e(Yt, {
            show: a.value,
            "onUpdate:show": l[0] || (l[0] = (r) => a.value = r),
            cmd: t(b).PageMargin,
            title: o.$t("toolbar.page.margin.title")
          }, null, 8, ["show", "cmd", "title"])
        ]),
        _: 1
      }, 8, ["cmd", "label", "show"])
    ]));
  }
}), Pl = { class: "page-margin-toolbar" }, Al = { class: "margin-input-grid" }, Fl = /* @__PURE__ */ B({
  __name: "PageMargin",
  setup(i) {
    var s, u, w, y;
    const a = E(V), o = L(), { t: l } = K(), r = f(
      () => a.isReadOnly() || !o.getters["command/can"](b.PageMargin)
    ), n = f(() => o.getters["command/getVal"](b.PageMarginSetting)), c = gt({
      top: d((s = n.value) == null ? void 0 : s.top),
      bottom: d((u = n.value) == null ? void 0 : u.bottom),
      left: d((w = n.value) == null ? void 0 : w.left),
      right: d((y = n.value) == null ? void 0 : y.right)
    }), p = f(() => [
      {
        key: "top",
        label: `${l("toolbar.page.margin.top")}${l("toolbar.page.margin.separator")}`
      },
      {
        key: "bottom",
        label: `${l("toolbar.page.margin.bottom")}${l("toolbar.page.margin.separator")}`
      },
      {
        key: "left",
        label: `${l("toolbar.page.margin.left")}${l("toolbar.page.margin.separator")}`
      },
      {
        key: "right",
        label: `${l("toolbar.page.margin.right")}${l("toolbar.page.margin.separator")}`
      }
    ]);
    function d(k) {
      const T = Number(k);
      return Number.isFinite(T) ? v(T / 10) : 0;
    }
    function h(k) {
      const T = Number(k);
      return Number.isFinite(T) ? v(T * 10) : 0;
    }
    function v(k) {
      return Math.round((k + Number.EPSILON) * 100) / 100;
    }
    function g() {
      if (r.value) return;
      const k = {
        top: h(c.top),
        bottom: h(c.bottom),
        left: h(c.left),
        right: h(c.right)
      };
      a.run(b.PageMargin, { value: k });
    }
    return ce(
      () => n.value,
      (k) => {
        k && Object.assign(c, {
          top: d(k.top),
          bottom: d(k.bottom),
          left: d(k.left),
          right: d(k.right)
        });
      },
      { deep: !0, immediate: !0 }
    ), (k, T) => (_(), x("div", Pl, [
      e(Il),
      C("div", Al, [
        (_(!0), x(re, null, se(p.value, ($) => (_(), x("label", {
          key: $.key,
          class: "margin-field"
        }, [
          C("span", {
            class: ee(["margin-label", { disabled: r.value }])
          }, P($.label), 3),
          e(qe, {
            modelValue: c[$.key],
            "onUpdate:modelValue": (O) => c[$.key] = O,
            class: "margin-input",
            unit: k.$t("common.unit.CM"),
            width: 104,
            min: 0,
            step: 0.1,
            precision: 2,
            align: t(Kt).Left,
            onBlur: g,
            disabled: r.value
          }, null, 8, ["modelValue", "onUpdate:modelValue", "unit", "align", "disabled"])
        ]))), 128))
      ])
    ]));
  }
}), Rl = /* @__PURE__ */ j(Fl, [["__scopeId", "data-v-117ea158"]]), Ol = { style: { display: "flex", gap: "8px" } }, Xr = /* @__PURE__ */ B({
  __name: "LayoutGroup",
  setup(i) {
    const a = L();
    function o() {
      a.dispatch("panel/openPanel", ke.PageBorder);
    }
    return (l, r) => (_(), x("div", Ol, [
      e(Rl),
      e(t(tn)),
      e(Ko),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(te, {
        cmd: t(b).PageBorder,
        label: l.$t("toolbar.layout.pageBorder"),
        iconName: "pageBorders_24",
        commandHandler: o
      }, null, 8, ["cmd", "label"]),
      e(bl, {
        cmd: t(b).DocumentBackgroundColor,
        "icon-name": "pageBackground_24",
        label: l.$t("toolbar.layout.documentBackgroundColor"),
        tooltip: l.$t("toolbar.layout.documentBackgroundColor"),
        showFill: !0
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(xl),
      e(ol),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(Mt),
      e(te, {
        cmd: t(b).DeleteCurrentSection,
        label: l.$t("toolbar.layout.deleteCurrentSection"),
        iconName: "deleteSection_24"
      }, null, 8, ["cmd", "label"]),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(Et, { type: "big" }),
      e(ht, { type: "big" })
    ]));
  }
}), Nl = ["src"], Bl = /* @__PURE__ */ B({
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
  setup(i) {
    const { t: a } = K(), o = {
      [b.Bullet]: 0,
      [b.Numbering]: 1
    }, l = i, r = f(
      () => l.iconName ? { name: l.iconName } : {
        x: l.x,
        y: l.y,
        source: G.image,
        imageWidth: G.width
      }
    ), n = L(), c = F(!1), p = F("default"), d = E(V), h = f(() => n == null ? void 0 : n.getters["command/can"](l.cmd)), v = f(
      () => n == null ? void 0 : n.getters["command/getVal"](l.cmd)
    ), g = f(() => {
      var U;
      const N = (U = v.value) == null ? void 0 : U.type;
      return N != null && N !== "";
    }), s = f(
      () => {
        var N;
        return g.value && Number((N = v.value) == null ? void 0 : N.type) === o[l.cmd];
      }
    ), u = f(
      () => {
        var N;
        return g.value && s.value && ((N = v.value) == null ? void 0 : N.index) === void 0;
      }
    ), w = [], y = F(w);
    function k(N, U) {
      var J, de;
      return g.value && s.value && ((J = v.value) == null ? void 0 : J.index) !== void 0 && Number((de = v.value) == null ? void 0 : de.index) === U;
    }
    const T = f(() => {
      let N = {};
      return c.value ? (N = {
        backgroundColor: "var(--active-bg)"
      }, N) : (p.value === "hover" && (N = {
        backgroundColor: "var(--hover-bg)"
      }), N);
    });
    function $(N) {
      return N.map((U) => ({
        ...U
      }));
    }
    function O() {
      if (l.cmd === "bullet")
        return d.api.getBulletList(80, 80);
      if (l.cmd === "numbering")
        return d.api.getNumberingList(80, 80);
    }
    function I() {
      try {
        let N = O();
        const U = Array.isArray(N) ? $(N) : [];
        y.value = U;
      } catch {
        y.value = w;
      }
    }
    function S(N) {
      c.value = N, N && I();
    }
    function M(N) {
      if (c.value = !1, N === null) {
        const U = o[l.cmd];
        d.run(l.cmd, { type: String(U), id: void 0 });
      } else
        d.run(l.cmd, {
          type: String(N.type),
          id: String(N.templateAbstractNumId)
        });
    }
    function D(N) {
    }
    function R() {
      var N;
      if (((N = v.value) == null ? void 0 : N.type) != null) {
        const U = o[l.cmd];
        d.run(l.cmd, { type: String(U), id: void 0 });
        return;
      }
      l.cmd === "bullet" ? d.api.setDefaultBullet() : l.cmd === "numbering" && d.api.setDefaultNumbering();
    }
    function A() {
      const N = c.value;
      setTimeout(() => {
        N === c.value && S(!1);
      }, 200);
    }
    function Q() {
      const N = !c.value;
      S(N);
    }
    return (N, U) => {
      const J = H("n-button"), de = H("n-icon"), W = H("n-grid-item"), ne = H("n-grid"), oe = H("n-space"), Fe = H("n-button-group"), Me = H("n-config-provider");
      return _(), x("div", null, [
        e(Me, null, {
          default: m(() => [
            e(t(_e), null, {
              trigger: m(() => [
                e(Fe, {
                  onMouseup: U[2] || (U[2] = (Ce) => p.value = "hover"),
                  onMouseleave: U[3] || (U[3] = (Ce) => p.value = "default"),
                  onMouseenter: U[4] || (U[4] = (Ce) => p.value = "hover")
                }, {
                  default: m(() => [
                    e(J, {
                      class: "small-icon-btn",
                      disabled: !h.value,
                      style: le(s.value ? { backgroundColor: "var(--active-bg)" } : void 0)
                    }, {
                      default: m(() => [
                        e(t(X), Te(r.value, {
                          size: 16,
                          onClick: R
                        }), null, 16)
                      ]),
                      _: 1
                    }, 8, ["disabled", "style"]),
                    e(t(Ae), {
                      trigger: "manual",
                      placement: i.placement,
                      show: c.value,
                      "show-arrow": !1,
                      space: i.space,
                      onClickoutside: A
                    }, {
                      trigger: m(() => [
                        e(J, {
                          class: "small-icon-btn-arrow",
                          disabled: !h.value,
                          style: le(T.value),
                          onClick: Q
                        }, {
                          icon: m(() => [
                            e(de, { size: "12" }, {
                              default: m(() => [
                                be(e(t(Oe), null, null, 512), [
                                  [ve, c.value]
                                ]),
                                be(e(t(ue), null, null, 512), [
                                  [ve, !c.value]
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["disabled", "style"])
                      ]),
                      default: m(() => [
                        C("div", {
                          onClick: U[1] || (U[1] = xe(() => {
                          }, ["stop"]))
                        }, [
                          e(ne, {
                            "x-gap": 7,
                            "y-gap": 8,
                            cols: 3
                          }, {
                            default: m(() => [
                              e(W, null, {
                                default: m(() => [
                                  e(t(_e), null, {
                                    trigger: m(() => [
                                      C("div", {
                                        class: ee(["list-item", { active: u.value }]),
                                        onClick: U[0] || (U[0] = (Ce) => M(null))
                                      }, P(N.$t(`toolbar.start.${i.cmd}.none`)), 3)
                                    ]),
                                    default: m(() => [
                                      ae(" " + P(N.$t(`toolbar.start.${i.cmd}.none`)), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }),
                              (_(!0), x(re, null, se(y.value, (Ce, We) => (_(), z(W, {
                                key: Ce.templateAbstractNumId,
                                onClick: (rt) => M(Ce)
                              }, {
                                default: m(() => [
                                  e(t(_e), null, {
                                    trigger: m(() => [
                                      C("div", {
                                        class: ee(["style-image-wrap", { active: k(Ce, We) }])
                                      }, [
                                        C("img", {
                                          src: Ce.texture,
                                          class: "style-image"
                                        }, null, 8, Nl)
                                      ], 2)
                                    ]),
                                    default: m(() => [
                                      ae(" " + P(N.$t("toolbar.start.listStyle")) + " " + P(Ce.templateAbstractNumId), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]))), 128))
                            ]),
                            _: 1
                          }),
                          i.customLabel ? (_(), z(t(Y), {
                            key: 0,
                            horizontal: ""
                          })) : ge("", !0),
                          i.customLabel ? (_(), z(oe, {
                            key: 1,
                            class: "custom-label",
                            onClick: D
                          }, {
                            default: m(() => [
                              ae(P(i.customLabel), 1)
                            ]),
                            _: 1
                          })) : ge("", !0)
                        ])
                      ]),
                      _: 1
                    }, 8, ["placement", "show", "space"])
                  ]),
                  _: 1
                })
              ]),
              default: m(() => [
                ae(" " + P(i.tooltip), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]);
    };
  }
}), St = /* @__PURE__ */ j(Bl, [["__scopeId", "data-v-8324b6ff"]]), Hl = { class: "trigger-wrapper" }, Ml = /* @__PURE__ */ B({
  __name: "CommandSmallIconPopoverButton",
  props: {
    cmd: {},
    tooltip: {},
    iconName: {},
    x: {},
    y: {},
    active: { type: Boolean }
  },
  emits: ["close", "open", "clickoutside"],
  setup(i, { emit: a }) {
    const o = L(), l = i, r = f(() => o == null ? void 0 : o.getters["command/can"](l.cmd)), n = E(V), c = F(!1), p = F(!1), d = a;
    ce(c, (s) => {
      p.value = s, d(s ? "open" : "close", v);
    });
    function h() {
      d("clickoutside", g);
    }
    function v(s) {
      const u = { value: s };
      n.run(l.cmd, u);
    }
    function g() {
      c.value = !1;
    }
    return (s, u) => (_(), x("div", null, [
      e(t(Ae), {
        trigger: "manual",
        show: c.value,
        "onUpdate:show": u[1] || (u[1] = (w) => c.value = w),
        onClickoutside: h
      }, {
        trigger: m(() => [
          C("div", Hl, [
            e(t(bt), {
              "resource-image": t(G).image,
              disabled: !r.value,
              x: i.x,
              y: i.y,
              "image-width": t(G).width,
              tooltip: i.tooltip,
              "sub-showing": p.value,
              "icon-name": i.iconName,
              active: i.active,
              onClick: u[0] || (u[0] = (w) => c.value = !c.value)
            }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "icon-name", "active"])
          ])
        ]),
        default: m(() => [
          Be(s.$slots, "popover", {
            runCommand: v,
            close: g
          }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show"])
    ]));
  }
}), zt = /* @__PURE__ */ j(Ml, [["__scopeId", "data-v-180b4c88"]]), El = ["onClick"], Dl = ["src"], xt = 2, zl = 3, Ll = /* @__PURE__ */ B({
  __name: "MultilevelList",
  setup(i) {
    const a = L(), o = f(
      () => a == null ? void 0 : a.getters["command/getVal"](b.MultilevelList)
    ), l = f(() => {
      var u;
      const s = (u = o.value) == null ? void 0 : u.type;
      return s != null && s !== "";
    }), r = f(
      () => {
        var s, u;
        return l.value && (Number((s = o.value) == null ? void 0 : s.type) === zl || Number((u = o.value) == null ? void 0 : u.type) === xt);
      }
    ), n = f(
      () => {
        var s;
        return l.value && r.value && ((s = o.value) == null ? void 0 : s.index) === void 0;
      }
    ), c = E(V), p = F([]);
    function d(s) {
      var u, w, y;
      return l.value && r.value && ((u = o.value) == null ? void 0 : u.index) !== void 0 && Number((w = o.value) == null ? void 0 : w.index) === s.templateAbstractNumId && ((y = o.value) == null ? void 0 : y.type) === s.type;
    }
    function h() {
      try {
        const s = c.api.getMultilevelList(80, 80);
        p.value = Array.isArray(s) ? s : [];
      } catch {
        p.value = [];
      }
    }
    function v(s, u) {
      u(), c.run(b.MultilevelList, {
        type: String(s ? s.type : xt),
        id: s ? String(s.templateAbstractNumId) : void 0
      });
    }
    function g(s) {
      s == null || s();
    }
    return (s, u) => {
      const w = H("n-grid-item"), y = H("n-grid");
      return _(), z(zt, {
        cmd: t(b).MultilevelList,
        "icon-name": "numbering_16",
        tooltip: s.$t("toolbar.start.multilevelList.title"),
        active: r.value,
        onOpen: h,
        onClickoutside: g
      }, {
        popover: m(({ close: k }) => [
          C("div", {
            onClick: u[0] || (u[0] = xe(() => {
            }, ["stop"]))
          }, [
            e(y, {
              "x-gap": 7,
              "y-gap": 8,
              cols: 3
            }, {
              default: m(() => [
                e(w, null, {
                  default: m(() => [
                    e(t(_e), null, {
                      trigger: m(() => [
                        C("div", {
                          class: ee(["list-item", { active: n.value }]),
                          onClick: (T) => v(null, k)
                        }, P(s.$t("toolbar.start.multilevelList.none")), 11, El)
                      ]),
                      default: m(() => [
                        ae(" " + P(s.$t("toolbar.start.multilevelList.none")), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1024),
                (_(!0), x(re, null, se(p.value, (T) => (_(), z(w, {
                  key: T.templateAbstractNumId,
                  onClick: ($) => v(T, k)
                }, {
                  default: m(() => [
                    e(t(_e), null, {
                      trigger: m(() => [
                        C("div", {
                          class: ee(["style-image-wrap", { active: d(T) }])
                        }, [
                          C("img", {
                            src: T.texture,
                            class: "style-image"
                          }, null, 8, Dl)
                        ], 2)
                      ]),
                      default: m(() => [
                        ae(" " + P(s.$t("toolbar.start.listStyle")) + " " + P(T.templateAbstractNumId), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 2
                }, 1032, ["onClick"]))), 128))
              ]),
              _: 2
            }, 1024)
          ])
        ]),
        _: 1
      }, 8, ["cmd", "tooltip", "active"]);
    };
  }
}), Vl = /* @__PURE__ */ j(Ll, [["__scopeId", "data-v-5946e663"]]), Ul = /* @__PURE__ */ B({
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
  setup(i, { emit: a }) {
    const o = L(), l = i, r = a, n = f(() => o == null ? void 0 : o.getters["command/can"](l.cmd)), c = E(V), p = F(!1);
    function d(g) {
      h(g);
    }
    function h(g) {
      const s = { value: g };
      c.run(l.cmd, s);
    }
    function v(g) {
      r("update:show", g);
    }
    return (g, s) => (_(), x("div", null, [
      e(t(Ht), {
        show: i.show,
        options: i.dropdownOptions,
        disabled: !n.value,
        onSelect: d,
        "onUpdate:show": v,
        "show-checked": i.showChecked
      }, {
        option: m(({ item: u }) => [
          Be(g.$slots, "option", { item: u })
        ]),
        default: m(() => [
          C("span", null, [
            e(t(bt), {
              "resource-image": t(G).image,
              disabled: !n.value,
              x: i.x,
              y: i.y,
              "image-width": t(G).width,
              tooltip: i.tooltip,
              "sub-showing": p.value,
              "icon-name": i.iconName
            }, null, 8, ["resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "icon-name"])
          ])
        ]),
        _: 3
      }, 8, ["show", "options", "disabled", "show-checked"])
    ]));
  }
}), Gl = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, Wl = {
  key: 0,
  style: { margin: "0 4px" }
}, jl = /* @__PURE__ */ B({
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
  setup(i, { emit: a }) {
    const o = L(), l = i, r = f(
      () => l.iconName ? { name: l.iconName } : {
        x: l.x,
        y: l.y,
        source: G.image,
        imageWidth: G.width
      }
    ), n = F(!1), c = F("default"), p = f(() => o == null ? void 0 : o.getters["command/can"](l.cmd)), d = E(V), h = f(() => o == null ? void 0 : o.getters["command/getVal"](l.cmd)), v = ot(f(() => l.menuItems), n, h), g = f(() => l.isActiveOption ? lt(l.menuItems, h, l.isActiveOption) : ({ node: O, option: I }) => O), s = {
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
    }, u = {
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
    }, w = {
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
    }, y = f(() => n.value ? w : c.value === "hover" ? u : s);
    function k(O, I) {
      if (I.noTrigger)
        return;
      const S = { value: O };
      d.run(l.cmd, S);
    }
    function T(O) {
      n.value = O;
    }
    const $ = f(() => {
      let O = {};
      return n.value ? (O = {
        backgroundColor: "var(--active-bg)"
      }, O) : (c.value === "hover" && (O = {
        backgroundColor: "var(--hover-bg)"
      }), O);
    });
    return (O, I) => {
      const S = H("n-button"), M = H("n-icon"), D = H("n-button-group"), R = H("n-dropdown"), A = H("n-config-provider");
      return _(), z(A, { "theme-overrides": y.value }, {
        default: m(() => [
          e(R, {
            trigger: "click",
            size: "small",
            options: t(v),
            onSelect: k,
            "render-option": g.value,
            "on-update:show": T
          }, {
            default: m(() => [
              i.tooltip ? (_(), z(t(_e), { key: 0 }, {
                trigger: m(() => [
                  e(D, {
                    onMouseup: I[0] || (I[0] = (Q) => c.value = "hover"),
                    onMouseleave: I[1] || (I[1] = (Q) => c.value = "default")
                  }, {
                    default: m(() => [
                      e(S, {
                        class: "small-icon-btn",
                        disabled: i.btnDisabled != null ? i.btnDisabled : !p.value,
                        style: le({ width: i.label ? "auto" : "22px" })
                      }, {
                        default: m(() => [
                          e(t(X), Te(r.value, { size: 16 }), null, 16),
                          i.label ? (_(), x("span", Gl, P(i.label), 1)) : ge("", !0)
                        ]),
                        _: 1
                      }, 8, ["disabled", "style"]),
                      e(S, {
                        class: "small-icon-btn-arrow",
                        disabled: !p.value,
                        style: le($.value)
                      }, {
                        icon: m(() => [
                          e(M, { size: "12" }, {
                            default: m(() => [
                              be(e(t(Oe), null, null, 512), [
                                [ve, n.value]
                              ]),
                              be(e(t(ue), null, null, 512), [
                                [ve, !n.value]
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
                default: m(() => [
                  ae(" " + P(i.tooltip), 1)
                ]),
                _: 1
              })) : (_(), z(D, {
                key: 1,
                onMouseup: I[2] || (I[2] = (Q) => c.value = "hover"),
                onMouseleave: I[3] || (I[3] = (Q) => c.value = "default")
              }, {
                default: m(() => [
                  e(S, {
                    class: "small-icon-btn",
                    disabled: i.btnDisabled != null ? i.btnDisabled : !p.value,
                    style: le({ width: i.label ? "auto" : "22px" })
                  }, {
                    default: m(() => [
                      e(t(X), Te(r.value, { size: 16 }), null, 16),
                      i.label ? (_(), x("span", Wl, P(i.label), 1)) : ge("", !0)
                    ]),
                    _: 1
                  }, 8, ["disabled", "style"]),
                  e(S, {
                    class: "small-icon-btn-arrow",
                    disabled: !p.value,
                    style: le($.value)
                  }, {
                    icon: m(() => [
                      e(M, { size: "12" }, {
                        default: m(() => [
                          be(e(t(Oe), null, null, 512), [
                            [ve, n.value]
                          ]),
                          be(e(t(ue), null, null, 512), [
                            [ve, !n.value]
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
}), Ne = /* @__PURE__ */ j(jl, [["__scopeId", "data-v-2bca0237"]]), Yl = /* @__PURE__ */ B({
  __name: "CommandAlignParaGroup",
  props: {
    cmd: {}
  },
  setup(i) {
    const a = L(), o = i, l = f(() => a == null ? void 0 : a.getters["command/can"](o.cmd)), r = f(() => a == null ? void 0 : a.getters["command/getVal"](o.cmd)), n = E(V);
    function c(s) {
      const u = { value: s };
      n.run(o.cmd, u);
    }
    const { t: p } = K(), d = F([
      { key: 1, label: "1.0", disabled: !1 },
      { key: 1.15, label: "1.15", disabled: !1 },
      { key: 1.5, label: "1.5", disabled: !1 },
      { key: 2, label: "2.0", disabled: !1 },
      { key: 2.5, label: "2.5", disabled: !1 },
      { key: 3, label: "3.0", disabled: !1 },
      {
        label: `${p("toolbar.start.lineSpacingOptions")}`,
        key: "paragraphSettingsPanel",
        disabled: !1
      }
    ]), h = F(!1), v = f(
      () => a == null ? void 0 : a.getters["command/getVal"](b.ParaSymbol)
    ), g = f(() => {
      var s, u, w, y;
      return [
        {
          value: "ParagraphMarks",
          label: p("toolbar.start.paraSymbolParagraphMarks"),
          checked: ((s = v == null ? void 0 : v.value) == null ? void 0 : s.ParagraphMarks) || !1,
          multiCheck: !0
        },
        {
          value: "PageBreak",
          label: p("toolbar.start.paraSymbolPageBreak"),
          checked: ((u = v == null ? void 0 : v.value) == null ? void 0 : u.PageBreak) || !1,
          multiCheck: !0
        },
        {
          value: "SectionBreak",
          label: p("toolbar.start.paraSymbolSectionBreak"),
          checked: ((w = v == null ? void 0 : v.value) == null ? void 0 : w.SectionBreak) || !1,
          multiCheck: !0
        },
        {
          value: "BookmarkBrackets",
          label: p("toolbar.start.paraSymbolBookmarkBrackets"),
          checked: ((y = v == null ? void 0 : v.value) == null ? void 0 : y.BookmarkBrackets) || !1,
          multiCheck: !0
        }
      ];
    });
    return (s, u) => {
      const w = H("n-ellipsis"), y = H("n-space");
      return _(), x("div", null, [
        e(y, { vertical: "" }, {
          default: m(() => [
            e(y, null, {
              default: m(() => [
                e(St, {
                  cmd: t(b).Bullet,
                  "icon-name": "Ribbon_word_list_16__clip_cell",
                  tooltip: s.$t("toolbar.start.bullet.title"),
                  enabled: !1,
                  showArrow: !0
                }, null, 8, ["cmd", "tooltip"]),
                e(St, {
                  cmd: t(b).Numbering,
                  "icon-name": "numbering_16",
                  tooltip: s.$t("toolbar.start.numbering.title"),
                  enabled: !1,
                  showArrow: !0
                }, null, 8, ["cmd", "tooltip"]),
                e(Vl),
                e(pe, {
                  cmd: t(b).DecreaseIndent,
                  "icon-name": "Ribbon_word_Decrease_Indent_16__clip_cell",
                  tooltip: s.$t("toolbar.start.decreaseIndent"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(pe, {
                  cmd: t(b).IncreaseIndent,
                  "icon-name": "Ribbon_word_Increase_Indent_16__clip_cell",
                  tooltip: s.$t("toolbar.start.increaseIndent"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(Ul, {
                  show: h.value,
                  "onUpdate:show": u[0] || (u[0] = (k) => h.value = k),
                  cmd: t(b).ParaSymbol,
                  "icon-name": "Ribbon_word_paragraph_mark_16__clip_cell",
                  tooltip: s.$t("toolbar.start.paraSymbol"),
                  dropdownOptions: g.value,
                  "show-checked": !0,
                  class: "global-small-icon-dropdown-button"
                }, {
                  option: m(({ item: k }) => [
                    e(w, { style: { "max-width": "200px", "line-height": "120%" } }, {
                      default: m(() => [
                        ae(P(k.label), 1)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  _: 1
                }, 8, ["show", "cmd", "tooltip", "dropdownOptions"])
              ]),
              _: 1
            }),
            e(y, null, {
              default: m(() => [
                e(t(ye), {
                  active: r.value === "left",
                  disabled: !l.value,
                  onClick: u[1] || (u[1] = (k) => c("left")),
                  "icon-name": "Ribbon_word_align_left_16__clip_cell",
                  tooltip: s.$t("toolbar.start.horizontalAlignLeft"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(t(ye), {
                  active: r.value === "center",
                  disabled: !l.value,
                  onClick: u[2] || (u[2] = (k) => c("center")),
                  "icon-name": "Ribbon_word_center_16__clip_cell",
                  tooltip: s.$t("toolbar.start.horizontalAlignCenter"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(t(ye), {
                  active: r.value === "right",
                  disabled: !l.value,
                  onClick: u[3] || (u[3] = (k) => c("right")),
                  "icon-name": "Ribbon_word_align_right_16__clip_cell",
                  tooltip: s.$t("toolbar.start.horizontalAlignRight"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(t(ye), {
                  active: r.value === "justify",
                  disabled: !l.value,
                  onClick: u[4] || (u[4] = (k) => c("justify")),
                  "icon-name": "Ribbon_word_justify_16__clip_cell",
                  tooltip: s.$t("toolbar.start.horizontalAlignJustify"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(t(ye), {
                  active: r.value === "distribute",
                  disabled: !l.value,
                  onClick: u[5] || (u[5] = (k) => c("distribute")),
                  "icon-name": "Ribbon_word_distributed_16__clip_cell",
                  tooltip: s.$t("toolbar.start.horizontalAlignDistribute"),
                  class: "global-small-icon-button"
                }, null, 8, ["active", "disabled", "tooltip"]),
                e(Ne, {
                  cmd: t(b).LineSpace,
                  "icon-name": "Ribbon_word_line_spacing_16__clip_cell",
                  isActiveOption: !0,
                  tooltip: s.$t("toolbar.start.lineSpace"),
                  menuItems: d.value,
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
}), Kl = /* @__PURE__ */ j(Yl, [["__scopeId", "data-v-b38f4578"]]), ql = { style: { display: "flex", height: "100%" } }, Xl = { class: "setting-group" }, Jl = /* @__PURE__ */ B({
  __name: "SettingGroup",
  props: /* @__PURE__ */ De({
    cmd: {},
    tooltip: {},
    command: {},
    defaultValue: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(i) {
    const a = L(), o = Ue(i, "modelValue"), l = E(V), r = i;
    ce(() => o.value, (c) => {
      c && n();
    }, { immediate: !0 });
    function n() {
      if (!l.isReadOnly())
        switch (r.command) {
          case Re.Font:
            a.dispatch("panel/openPanel", ke.FontSettings);
            break;
          case Re.Paragraph:
            a.dispatch("panel/openPanel", ke.ParagraphSettings);
            break;
          case Re.Shape:
            a.commit("panel/setLayoutSettingsPanelParams", {
              tab: qt.SIZE,
              preset: null
            }), a.dispatch("panel/openPanel", ke.LayoutPanel);
            break;
          case Re.HeaderFooter:
            a.commit("panel/setPageSettingsPanelParams", { tab: "layout" }), a.dispatch("panel/openPanel", ke.PageSettings);
            break;
        }
    }
    return (c, p) => {
      const d = H("n-button");
      return _(), x("div", ql, [
        Be(c.$slots, "default", {}, void 0, !0),
        C("div", Xl, [
          e(t(_e), null, {
            trigger: m(() => [
              e(d, {
                class: "setting-group-icon",
                disabled: t(a).state.command.readOnly,
                onClick: n,
                style: { border: "none", padding: "0", outline: "none", height: "auto" }
              }, {
                default: m(() => [
                  e(t(X), {
                    name: "arrow",
                    size: 8,
                    source: t(G).image,
                    imageWidth: t(G).width
                  }, null, 8, ["source", "imageWidth"])
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: m(() => [
              ae(" " + P(i.tooltip), 1)
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
}), Ge = /* @__PURE__ */ j(Jl, [["__scopeId", "data-v-3778f256"]]), Ql = { class: "toolbar-group" }, Zl = /* @__PURE__ */ B({
  __name: "ParaStyleGroup",
  setup(i) {
    var p, d;
    const a = L(), { t: o } = K(), l = f(() => a == null ? void 0 : a.getters["command/enabledList"](b.ParagraphBorder)), r = {
      bottom: {
        label: `${o("toolbar.start.border.type.bottom")}`,
        key: "bottom",
        disabled: !1,
        icon: Z(-768, -56),
        noTrigger: !1
      },
      top: {
        label: `${o("toolbar.start.border.type.top")}`,
        key: "top",
        disabled: !1,
        icon: Z(-752, -56),
        noTrigger: !1
      },
      left: {
        label: `${o("toolbar.start.border.type.left")}`,
        key: "left",
        disabled: !1,
        icon: Z(-800, -56),
        noTrigger: !1
      },
      right: {
        label: `${o("toolbar.start.border.type.right")}`,
        key: "right",
        disabled: !1,
        icon: Z(-784, -56),
        noTrigger: !1
      },
      divider1: {
        type: "divider",
        key: "divider1"
      },
      none: {
        label: `${o("toolbar.start.border.type.no")}`,
        key: "none",
        disabled: !1,
        icon: Z(-720, -56),
        noTrigger: !1
      },
      all: {
        label: `${o("toolbar.start.border.type.all")}`,
        key: "all",
        disabled: !1,
        icon: Z(-656, -56),
        noTrigger: !1
      },
      outer: {
        label: `${o("toolbar.start.border.type.outside")}`,
        key: "outer",
        disabled: !1,
        icon: Z(-672, -56),
        noTrigger: !1
      },
      inner: {
        label: `${o("toolbar.start.border.type.inside")}`,
        key: "inner",
        disabled: !1,
        icon: Z(-640, -56),
        noTrigger: !1
      },
      divider2: {
        type: "divider",
        key: "divider2"
      },
      horizontalInner: {
        label: `${o("toolbar.start.border.type.insideHorizontal")}`,
        key: "horizontalInner",
        disabled: !1,
        icon: Z(-736, -56),
        noTrigger: !1
      },
      verticalInner: {
        label: `${o("toolbar.start.border.type.insideVertical")}`,
        key: "verticalInner",
        disabled: !1,
        icon: Z(-816, -56),
        noTrigger: !1
      },
      diagonalDown: {
        label: `${o("toolbar.start.border.type.diagonalDown")}`,
        key: "diagonalDown",
        disabled: !((p = l.value) != null && p.diagonalDown),
        icon: Z(-704, -56),
        noTrigger: !1
      },
      diagonalUp: {
        label: `${o("toolbar.start.border.type.diagonalUp")}`,
        key: "diagonalUp",
        disabled: !((d = l.value) != null && d.diagonalUp),
        icon: Z(-688, -56),
        noTrigger: !1
      }
    }, n = F(Object.values(r));
    ce(l, (h) => {
      for (let v in h) {
        let g = v;
        c(r[g]) && (r[g].disabled = !h[v]);
      }
      n.value = Object.values(r);
    }, { immediate: !0 });
    function c(h) {
      return h.disabled !== void 0;
    }
    return (h, v) => {
      const g = H("n-space");
      return _(), x("div", Ql, [
        e(Ge, {
          command: t(Re).Paragraph,
          tooltip: h.$t("panels.paragraphSettings.title")
        }, {
          default: m(() => [
            e(g, { align: "center" }, {
              default: m(() => [
                e(Kl, {
                  cmd: t(b).ParaAlignHorizontal
                }, null, 8, ["cmd"]),
                e(g, { vertical: "" }, {
                  default: m(() => [
                    e(pt, {
                      cmd: t(b).ParagraphShading,
                      "icon-name": "fillColor_16",
                      noColorIconName: "noFill_16",
                      tooltip: h.$t("toolbar.start.paragraphShading"),
                      "show-fill": !0,
                      class: "global-small-icon-dropdown-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Ne, {
                      cmd: t(b).ParagraphBorder,
                      "icon-name": "Ribbon_word_line_border_16__clip_cell",
                      tooltip: h.$t("toolbar.start.border.title"),
                      menuItems: n.value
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
}), ea = /* @__PURE__ */ j(Zl, [["__scopeId", "data-v-3d3e4eb7"]]), ta = { class: "menu-item" }, oa = { class: "menu-item-label" }, la = /* @__PURE__ */ B({
  __name: "CommandColorPaletteMenuText",
  props: {
    cmd: {},
    text: {},
    val: {},
    space: {},
    iconName: {},
    x: {},
    y: {},
    defaultColor: {}
  },
  emits: ["select", "show"],
  setup(i, { emit: a }) {
    const o = L(), { standardColors: l, themeColors: r, ensureLoaded: n } = at(), c = i;
    c.cmd ? f(() => o == null ? void 0 : o.getters["command/can"](c.cmd)) : F(!0);
    const p = c.cmd ? f(() => o == null ? void 0 : o.getters["command/getVal"](c.cmd)) : f(() => c.defaultColor || ""), d = f(() => Ve(p.value)), h = f(() => o == null ? void 0 : o.getters["file/recentColors"](c.cmd)), v = f(
      () => so(p.value) ?? void 0
    ), g = F(c.val), s = a;
    function u(y) {
      typeof y != "string" && y.hex ? g.value = ro(y.hex) : g.value = y, s("select", y);
    }
    function w(y) {
      s("show", y), y && n();
    }
    return (y, k) => {
      const T = H("n-icon");
      return _(), z(t(nt), {
        val: d.value,
        "standard-colors": t(l),
        "theme-colors": t(r),
        "recent-colors": h.value,
        placement: "right",
        onSelect: u,
        onShow: w,
        "selected-color-pos": v.value
      }, {
        default: m(() => [
          C("div", ta, [
            C("span", oa, P(i.text), 1),
            e(T, { size: "12" }, {
              default: m(() => [
                e(t(vt))
              ]),
              _: 1
            })
          ])
        ]),
        _: 1
      }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "selected-color-pos"]);
    };
  }
}), aa = /* @__PURE__ */ j(la, [["__scopeId", "data-v-b7efb982"]]), na = ["onClick"], ia = {
  key: 0,
  class: "border-style-sample"
}, ra = { key: 1 }, sa = ["onClick"], ca = /* @__PURE__ */ B({
  __name: "UnderlineDropdownMenu",
  emits: ["select"],
  setup(i, { emit: a }) {
    const o = E(V), { t: l } = K(), r = L(), n = F(!1);
    let c;
    const p = f(() => r == null ? void 0 : r.getters["command/getVal"](b.Underline)), d = [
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
        label: l("panels.fontSettings.alltext.underlineType.dash"),
        value: "dash",
        imgX: -800,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dotDash"),
        value: "dotDash",
        imgX: -2080,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.dotdotDash"),
        value: "dotDotDash",
        imgX: -2400,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.underlineType.wavy"),
        value: "wave",
        imgX: -1600,
        imgY: -193
      },
      {
        label: l("panels.fontSettings.alltext.none"),
        value: "none"
      }
    ], h = f(() => {
      for (var T = 0; T < d.length - 1; T++)
        if (p.value === d[T].value)
          return !0;
      return !1;
    });
    function v(T) {
      if ("" + n.value, c !== void 0 && (window.clearTimeout(c), c = void 0), !n.value) {
        T();
        return;
      }
      c = window.setTimeout(() => {
        c = void 0, n.value || T();
      }, 0);
    }
    function g() {
      "" + p.value;
    }
    function s(T, $, O) {
      "" + T.value, o.api.setUnderline(T.value), O && O();
    }
    function u(T) {
      r.dispatch("panel/openPanel", ke.FontSettings), T && T();
    }
    function w(T) {
      o.api.setUnderlineColor(T);
    }
    function y(T) {
      n.value = T;
    }
    uo(() => {
      c !== void 0 && window.clearTimeout(c);
    });
    function k(T, $) {
      return {
        backgroundRepeat: "no-repeat",
        display: "inline-block",
        backgroundImage: `url("${G.image}")`,
        backgroundPosition: `${T * 2}px ${$ * 2}px`,
        backgroundSize: `${G.width}px auto`,
        transform: "scale(1, 0.5)",
        transformOrigin: "top left",
        width: "160px",
        height: "8px"
      };
    }
    return (T, $) => (_(), z(zt, {
      cmd: t(b).Underline,
      class: ee(["btn", ["btn", { selected: h.value }]]),
      "icon-name": "Ribbon_word_underline_16__clip_cell",
      tooltip: T.$t("toolbar.start.underline.title"),
      onOpen: g,
      onClickoutside: v
    }, {
      popover: m(({ runCommand: O, close: I }) => [
        (_(), x(re, null, se(d, (S) => C("div", {
          key: S.value,
          class: ee(["global-menu-list-item menu-text", { active: S.value === p.value }]),
          onClick: (M) => s(S, O, I)
        }, [
          S.imgY ? (_(), x("div", ia, [
            C("span", {
              style: le(k(S.imgX, S.imgY))
            }, null, 4)
          ])) : (_(), x("span", ra, P(S.label), 1))
        ], 10, na)), 64)),
        e(t(Y), { margin: "8px 0" }),
        C("div", {
          onClick: (S) => u(I),
          class: "global-menu-list-item menu-text"
        }, [
          C("span", null, P(T.$t("toolbar.start.underline.moreUnderlines")), 1)
        ], 8, sa),
        e(aa, {
          text: T.$t("panels.fontSettings.alltext.underlineColor"),
          onSelect: w,
          cmd: t(b).UnderlineColor,
          onShow: y,
          class: "global-menu-list-item menu-text",
          space: 23,
          "icon-name": "Ribbon_excle_no_fill_color_16__clip_cell"
        }, null, 8, ["text", "cmd"])
      ]),
      _: 1
    }, 8, ["cmd", "class", "tooltip"]));
  }
}), Lt = /* @__PURE__ */ j(ca, [["__scopeId", "data-v-1c13cc54"]]), da = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAOVJREFUeAHtljEOgyAUhh+Nl+jQBM7A0rE9uR3bAa5Qtl6iCYXBlCAY8D1Y5E9M1IDf90AFgJGjh8U3pJQW8DFKKbFcfG5X/mV29ueX+SXChidoEGv/NSxwVylPtZ1yD3EVMEAmhDslM1l2j9s0GYEc/Px4GughUApvIlADJxfYgruv6+2PuM8ERCmonKf6kYxA7bCTCmDgaAEsHCVAAd8tQAXfJUAJrxaghlcJtIAXC7SC+6z+hG4tN73gSQGttegF98lOQQ94VqAXPCnQE+6zege21nPILKmYJKcgVXm40x0ZocwPaUT2rDPmQ6sAAAAASUVORK5CYII=", ua = { class: "text-highlight-color-panel-selector" }, ma = { class: "global-basic-display-text action-text" }, pa = { class: "standard-row" }, ba = ["onClick"], va = /* @__PURE__ */ B({
  __name: "TextHighlightColorPalette",
  props: {
    customColors: { default: () => [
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
  setup(i, { emit: a }) {
    const { t: o, te: l } = K(), r = i, n = a, c = F(r.val || "");
    function p(y) {
      let k = {
        background: y.hex ? y.hex : y
      };
      return y === c.value && (k.border = "1px solid white", k.outline = "1px solid red", k.width = "12px", k.height = "12px"), k;
    }
    function d(y) {
      if (typeof y == "string") {
        if (y === c.value) {
          n("select", "noFill");
          return;
        }
        y = ut[y];
      }
      n("select", typeof y == "string" ? w(y) : y);
    }
    function h() {
      n("select", "noFill");
    }
    function v(y) {
      const k = "toolbar.start.textHighlight." + ut[y];
      return l(k) === !1 ? o("colorPalette.defaultToolTip") : o(k);
    }
    function g(y) {
      const k = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(y);
      return k ? {
        r: parseInt(k[1], 16),
        g: parseInt(k[2], 16),
        b: parseInt(k[3], 16)
      } : null;
    }
    function s(y, k, T) {
      const $ = (O) => O.toString(16).padStart(2, "0");
      return `#${$(y)}${$(k)}${$(T)}`.toUpperCase();
    }
    function u(y) {
      const k = y.match(/\d+/g);
      return !k || k.length < 3 ? null : {
        r: Number(k[0]),
        g: Number(k[1]),
        b: Number(k[2])
      };
    }
    function w(y) {
      const k = g(y) || u(y);
      return k ? s(k.r, k.g, k.b) : y;
    }
    return (y, k) => {
      const T = H("n-space");
      return _(), x("div", null, [
        C("div", ua, [
          C("div", {
            class: ee(["none-fill", ["none-fill", { selected: c.value == "" }]]),
            onClick: h
          }, [
            e(T, { horizontal: "" }, {
              default: m(() => [
                C("div", {
                  class: "button-icon",
                  style: le({ backgroundImage: `url(${t(da)})` })
                }, null, 4),
                C("div", ma, P(y.$t("toolbar.start.textHighlight.none")), 1)
              ]),
              _: 1
            })
          ], 2),
          C("div", pa, [
            (_(!0), x(re, null, se(i.customColors, ($) => (_(), x("div", { key: $ }, [
              e(t(_e), null, {
                trigger: m(() => [
                  C("span", {
                    class: "color-cell",
                    style: le(p($)),
                    onClick: (O) => d($)
                  }, null, 12, ba)
                ]),
                default: m(() => [
                  ae(" " + P(v($.hex ? $.hex : $)), 1)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ])
        ])
      ]);
    };
  }
}), ga = /* @__PURE__ */ j(va, [["__scopeId", "data-v-0682a87f"]]), ha = /* @__PURE__ */ B({
  __name: "TextHighlightColorPickerTrigger",
  props: {
    val: {},
    placement: { default: "bottom-start" },
    space: {},
    trigger: { default: "click" },
    to: { type: [Boolean, String], default: "body" }
  },
  emits: ["select", "show"],
  setup(i, { emit: a }) {
    const o = a, l = F(!1);
    function r(c) {
      o("show", !1), l.value = !1, o("select", c);
    }
    function n(c) {
      o("show", c);
    }
    return (c, p) => (_(), x("div", null, [
      e(t(Ae), {
        trigger: i.trigger,
        placement: i.placement,
        show: l.value,
        "onUpdate:show": [
          p[0] || (p[0] = (d) => l.value = d),
          n
        ],
        "show-arrow": !1,
        space: i.space,
        to: i.to
      }, {
        trigger: m(() => [
          Be(c.$slots, "default")
        ]),
        default: m(() => [
          e(ga, {
            val: i.val,
            onSelect: r
          }, null, 8, ["val"])
        ]),
        _: 3
      }, 8, ["trigger", "placement", "show", "space", "to"])
    ]));
  }
}), Vt = /* @__PURE__ */ B({
  __name: "CommandTextHighlightSmallButton",
  props: {
    cmd: {},
    tooltip: {},
    iconName: {},
    noColorIconName: {},
    to: { type: [Boolean, String] }
  },
  setup(i) {
    const a = L(), o = E(V), l = F(!1), r = i, n = f(() => a == null ? void 0 : a.getters["command/can"](r.cmd)), c = f(() => a == null ? void 0 : a.getters["command/getVal"](r.cmd)), p = f(() => {
      for (let [g, s] of Object.entries(ut))
        if (s === c.value)
          return g;
      return "";
    }), d = f(() => p.value ? r.iconName : r.noColorIconName ?? r.iconName);
    function h(g) {
      const s = { value: g };
      o.run(r.cmd, s);
    }
    function v(g) {
      l.value = g;
    }
    return (g, s) => (_(), z(ha, {
      val: p.value,
      to: i.to,
      onSelect: h,
      onShow: v
    }, {
      default: m(() => [
        e(t(bt), {
          disabled: !n.value,
          tooltip: i.tooltip,
          "sub-showing": l.value,
          "show-color-cube": !0,
          iconColor: p.value,
          "icon-name": d.value,
          onClick: s[0] || (s[0] = xe(() => {
          }, ["stop"]))
        }, null, 8, ["disabled", "tooltip", "sub-showing", "iconColor", "icon-name"])
      ]),
      _: 1
    }, 8, ["val", "to"]));
  }
}), fa = { class: "toolbar-group" }, _a = /* @__PURE__ */ B({
  __name: "TextStyleGroup",
  setup(i) {
    const a = F([]), o = Pt("docx", It), { t: l } = K(), r = F([
      {
        label: `${l("toolbar.start.changeCase.Sentence")}`,
        key: "sentenceCase",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.changeCase.Lowercase")}`,
        key: "lowercase",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.changeCase.Uppercase")}`,
        key: "uppercase",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.changeCase.CapitalizeEachWord")}`,
        key: "capitalizeEachWord",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.changeCase.Toggle")}`,
        key: "toggleCase",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.changeCase.HalfWidth")}`,
        key: "halfWidth",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.changeCase.FullWidth")}`,
        key: "fullWidth",
        disabled: !1
      }
    ]);
    async function n() {
      (Ie == null || Ie.length == 0) && await Ft(), Ie && Ie.length !== a.value.length && (a.value = Ie.map(({ fullName: c }) => ({
        label: c,
        value: c
      })));
    }
    return (c, p) => {
      const d = H("n-space");
      return _(), x("div", fa, [
        e(Ge, {
          command: t(Re).Font,
          tooltip: c.$t("panels.fontSettings.title")
        }, {
          default: m(() => [
            e(d, { vertical: "" }, {
              default: m(() => [
                e(d, null, {
                  default: m(() => [
                    C("span", { onClick: n }, [
                      e(Xe, {
                        cmd: t(b).FontName,
                        options: a.value,
                        width: 140,
                        type: "font"
                      }, null, 8, ["cmd", "options"])
                    ]),
                    e(Xe, {
                      cmd: t(b).FontSize,
                      options: t(o),
                      width: 70,
                      menuWidth: 40,
                      "validate-input": t(At)
                    }, null, 8, ["cmd", "options", "validate-input"]),
                    e(pe, {
                      cmd: t(b).IncreaseFontSize,
                      "icon-name": "Ribbon_word_text_add_16__clip_cell",
                      tooltip: c.$t("toolbar.start.increaseFontSize"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pe, {
                      cmd: t(b).DecreaseFontSize,
                      "icon-name": "Ribbon_word_text_jian_16__clip_cell",
                      tooltip: c.$t("toolbar.start.decreaseFontSize"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Ne, {
                      cmd: t(b).ChangeCase,
                      "icon-name": "Ribbon_word_text_a_16__clip_cell",
                      isActiveOption: !0,
                      tooltip: c.$t("toolbar.start.changeCase.title"),
                      menuItems: r.value,
                      isActive: !0
                    }, null, 8, ["cmd", "tooltip", "menuItems"]),
                    e(pe, {
                      cmd: t(b).ClearFormatting,
                      "icon-name": "Ribbon_word_clear_16__clip_cell",
                      tooltip: c.$t("toolbar.start.clearFormatting"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pe, {
                      cmd: t(b).CharacterBorder,
                      "icon-name": "Ribbon_word_border_16__clip_cell",
                      tooltip: c.$t("toolbar.start.characterBorder"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"])
                  ]),
                  _: 1
                }),
                e(d, null, {
                  default: m(() => [
                    e(pe, {
                      cmd: t(b).Bold,
                      "icon-name": "Ribbon_word_bold_16__clip_cell",
                      tooltip: c.$t("toolbar.start.bold"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pe, {
                      cmd: t(b).Italic,
                      "icon-name": "Ribbon_word_Italic_16__clip_cell",
                      tooltip: c.$t("toolbar.start.italic"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Lt),
                    e(pe, {
                      cmd: t(b).StrikeThrough,
                      "icon-name": "Ribbon_word_strikethrough_16__clip_cell",
                      tooltip: c.$t("toolbar.start.strikeThrough"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pe, {
                      cmd: t(b).Superscript,
                      "icon-name": "Ribbon_word_up2_16__clip_cell",
                      tooltip: c.$t("toolbar.start.superscript"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pe, {
                      cmd: t(b).Subscript,
                      "icon-name": "Ribbon_word_down2_16__clip_cell",
                      tooltip: c.$t("toolbar.start.subscript"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Vt, {
                      cmd: t(b).TextHighlight,
                      "icon-name": "textHighlightFill_16",
                      noColorIconName: "textHighlightNoFill_16",
                      tooltip: c.$t("toolbar.start.textHighlight.title"),
                      "show-fill": !0,
                      class: "global-small-icon-dropdown-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pt, {
                      cmd: t(b).FontColor,
                      "show-auto": !0,
                      "icon-name": "fontColor_16",
                      tooltip: c.$t("toolbar.start.fontClolor"),
                      class: "global-small-icon-dropdown-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pe, {
                      cmd: t(b).CharacterShading,
                      "icon-name": "Ribbon_word_Character_Shading_16__clip_cell",
                      tooltip: c.$t("toolbar.start.characterShading"),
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
}), ya = /* @__PURE__ */ j(_a, [["__scopeId", "data-v-913f81a4"]]), wa = { style: { display: "flex", gap: "8px" } }, Ut = /* @__PURE__ */ B({
  __name: "InsertShape",
  setup(i) {
    const a = E(V), o = F(!1);
    return ce(() => o.value, (l) => {
      l && a.run(b.GetShapeTypeList, void 0);
    }), (l, r) => (_(), x("div", wa, [
      e(it, {
        cmd: t(b).InsertShape,
        label: l.$t("toolbar.insert.shapes.name"),
        "icon-name": "shapes_24",
        placement: "bottom-start",
        show: o.value,
        "onUpdate:show": r[1] || (r[1] = (n) => o.value = n)
      }, {
        popover: m(() => [
          e(Xt, {
            show: o.value,
            "onUpdate:show": r[0] || (r[0] = (n) => o.value = n),
            cmd: t(b).InsertShape,
            title: l.$t("toolbar.insert.shapes.title")
          }, null, 8, ["show", "cmd", "title"])
        ]),
        _: 1
      }, 8, ["cmd", "label", "show"])
    ]));
  }
}), Gt = /* @__PURE__ */ B({
  __name: "InsertTextBox",
  setup(i) {
    const { t: a } = K(), o = E(V), l = F([
      {
        label: `${a("toolbar.insert.textBox.horizontal")}`,
        key: "text",
        disabled: !1,
        icon: Z("horizontalTextBox_16")
      },
      {
        label: `${a("toolbar.insert.textBox.vertical")}`,
        key: "vertText",
        disabled: !1,
        icon: Z("verticalTextBox_16")
      },
      {
        label: `${a("toolbar.insert.textBox.multiline")}`,
        key: "multilineText",
        disabled: !1,
        icon: Z("insert_multilineText_16")
      }
    ]);
    function r(n) {
      o.run(b.InsertTextBox, { value: n.value });
    }
    return (n, c) => (_(), z(we, {
      cmd: t(b).InsertTextBox,
      label: n.$t("toolbar.insert.textBox.name"),
      "icon-name": "insert_textbox",
      dropdownOptions: l.value,
      "command-handler": r
    }, null, 8, ["cmd", "label", "dropdownOptions"]));
  }
}), Ca = { style: { display: "flex", gap: "8px" } }, ka = /* @__PURE__ */ B({
  __name: "InsertSeparatorGroup",
  setup(i) {
    return (a, o) => (_(), x("div", Ca, [
      e(we, {
        cmd: t(b).InsertSeparator,
        label: a.$t("toolbar.insert.separator"),
        "icon-name": "Ribbon_Word_insert_page_break_24__clip_cell",
        "dropdown-options": [
          { key: "pageSeparator", label: a.$t("toolbar.insert.insertPageSeparator") },
          {
            key: "sectionSeparator",
            label: a.$t("toolbar.insert.insertSectionSeparator"),
            children: [
              {
                label: a.$t("toolbar.insert.nextPage"),
                key: "nextPage"
              },
              {
                label: a.$t("toolbar.insert.continuousPage"),
                key: "continuousPage"
              },
              {
                label: a.$t("toolbar.insert.evenPage"),
                key: "evenPage"
              },
              {
                label: a.$t("toolbar.insert.oddPage"),
                key: "oddPage"
              }
            ]
          }
        ]
      }, null, 8, ["cmd", "label", "dropdown-options"])
    ]));
  }
}), $a = { class: "custom-panel" }, Sa = { class: "custom-row" }, xa = { class: "global-basic-display-text text" }, Ta = { class: "custom-row" }, Ia = { class: "global-basic-display-text text" }, Pa = /* @__PURE__ */ B({
  __name: "InsertTableDialog",
  setup(i, { expose: a }) {
    const o = F(!1), l = F(!1), r = F(""), n = F(1), c = F(32767), p = F(!1), d = F(""), h = F(1), v = F(63), g = F(0), s = F(0);
    let u = null;
    function w(I) {
      k(I, n.value, c.value) ? (l.value = !1, r.value = "") : (l.value = !0, r.value = "error");
    }
    function y(I) {
      k(I, h.value, v.value) ? (p.value = !1, d.value = "") : (p.value = !0, d.value = "error");
    }
    function k(I, S, M) {
      const D = Number(I);
      return I === "" || !isNaN(D) && D >= S && D <= M;
    }
    function T(I, S) {
      I && (g.value = I.row, s.value = I.column), l.value = !1, r.value = "", p.value = !1, d.value = "", u = S, o.value = !0;
    }
    function $() {
      g.value < n.value || g.value > c.value || s.value < h.value || s.value > v.value || (u && u({
        rows: g.value,
        cols: s.value
      }), o.value = !1);
    }
    function O() {
      o.value = !1;
    }
    return a({
      openPopover: T
    }), (I, S) => (_(), x("div", null, [
      e(t(Rt), {
        show: o.value,
        "onUpdate:show": S[2] || (S[2] = (M) => o.value = M),
        title: I.$t("dialogs.insertTable.title"),
        width: 240
      }, {
        action: m(() => [
          e(t(Ze), {
            label: I.$t("common.cancel"),
            onClickButton: O,
            type: "standard"
          }, null, 8, ["label"]),
          e(t(Ze), {
            label: I.$t("common.confirm"),
            onClickButton: $
          }, null, 8, ["label"])
        ]),
        default: m(() => [
          C("div", $a, [
            C("div", Sa, [
              C("span", xa, P(I.$t("dialogs.insertTable.row")), 1),
              e(t(Je), {
                "validation-status": r.value,
                feedback: l.value ? I.$t("dialogs.insertTable.rowErrorMessage") : ""
              }, {
                default: m(() => [
                  e(t(Qe), {
                    value: g.value,
                    "onUpdate:value": S[0] || (S[0] = (M) => g.value = M),
                    class: "custom-input-num",
                    "show-step-button": !0,
                    precision: 0,
                    min: n.value,
                    max: c.value,
                    onKeydown: et($, ["enter"]),
                    onInput: w
                  }, null, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["validation-status", "feedback"])
            ]),
            C("div", Ta, [
              C("span", Ia, P(I.$t("dialogs.insertTable.column")), 1),
              e(t(Je), {
                "validation-status": d.value,
                feedback: p.value ? I.$t("dialogs.insertTable.columnErrorMessage") : ""
              }, {
                default: m(() => [
                  e(t(Qe), {
                    value: s.value,
                    "onUpdate:value": S[1] || (S[1] = (M) => s.value = M),
                    class: "custom-input-num",
                    "show-step-button": !0,
                    precision: 0,
                    min: h.value,
                    max: v.value,
                    onKeydown: et($, ["enter"]),
                    onInput: y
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
}), Aa = /* @__PURE__ */ j(Pa, [["__scopeId", "data-v-0cfe1802"]]), Fa = { style: { display: "flex", gap: "8px" } }, Ra = { class: "insert-table-popover" }, Oa = { class: "global-basic-display-text grid-label" }, Na = { key: 0 }, Ba = { key: 1 }, Ha = ["onMouseenter", "onClick"], Ma = 10, Ea = 10, Da = /* @__PURE__ */ B({
  __name: "InsertTableButton",
  setup(i) {
    const a = F(!1), o = F(null), l = F(0), r = F(0);
    function n(d, h, v) {
      "" + d + h + a.value, a.value === !0 && v({ rows: d, cols: h }), a.value = !1;
    }
    function c(d) {
      var h;
      a.value = !1, (h = o == null ? void 0 : o.value) == null || h.openPopover(
        {
          row: 3,
          column: 4
        },
        (v) => {
          d(v);
        }
      );
    }
    function p() {
      l.value = 0, r.value = 0;
    }
    return (d, h) => {
      const v = H("n-icon"), g = H("n-button");
      return _(), x("div", Fa, [
        e(it, {
          cmd: t(b).InsertTable,
          label: d.$t("toolbar.insert.table"),
          x: -216,
          y: -30,
          show: a.value,
          "onUpdate:show": h[0] || (h[0] = (s) => a.value = s)
        }, {
          popover: m(({ runCommand: s }) => [
            C("div", Ra, [
              C("div", Oa, [
                l.value + r.value != 0 ? (_(), x("span", Na, P(l.value + d.$t("toolbar.insert.row")) + " × " + P(r.value + d.$t("toolbar.insert.column")) + " " + P(d.$t("toolbar.insert.tabletip")), 1)) : (_(), x("span", Ba, P(d.$t("toolbar.insert.insertTable")), 1))
              ]),
              C("div", {
                class: "table-grid",
                onMouseleave: p
              }, [
                (_(), x(re, null, se(Ma, (u) => C("div", {
                  key: "row-" + u,
                  class: "grid-row"
                }, [
                  (_(), x(re, null, se(Ea, (w) => C("div", {
                    key: "col-" + w,
                    class: ee(["grid-cell", { selected: u <= l.value && w <= r.value }]),
                    onMouseenter: (y) => {
                      l.value = u, r.value = w;
                    },
                    onClick: (y) => n(u, w, s)
                  }, null, 42, Ha)), 64))
                ])), 64))
              ], 32),
              e(g, {
                text: "",
                onClick: (u) => c(s),
                class: "global-basic-display-text action-text more-button",
                "icon-placement": "right",
                color: "#131313"
              }, {
                icon: m(() => [
                  e(v, { size: "12" }, {
                    default: m(() => [
                      e(t(vt))
                    ]),
                    _: 1
                  })
                ]),
                default: m(() => [
                  ae(" " + P(d.$t("toolbar.insert.insertTable")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ]),
          _: 1
        }, 8, ["cmd", "label", "show"]),
        e(Aa, {
          ref_key: "InsertTableDialogRef",
          ref: o
        }, null, 512)
      ]);
    };
  }
}), za = /* @__PURE__ */ j(Da, [["__scopeId", "data-v-6136a7f8"]]), La = { style: { display: "flex", gap: "8px" } }, Va = /* @__PURE__ */ B({
  __name: "SearchWordButton",
  setup(i) {
    return (a, o) => (_(), x("div", La, [
      e(te, {
        cmd: t(b).SearchReplaceWord,
        label: a.$t("toolbar.start.search"),
        x: -120,
        y: -30
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), Ua = { class: "custom-panel" }, Ga = { class: "custom-row" }, Wa = { class: "global-basic-display-text text" }, ja = { class: "custom-row" }, Ya = { class: "global-basic-display-text text" }, Ka = /* @__PURE__ */ B({
  __name: "PaperSizeSettingDialog",
  setup(i, { expose: a }) {
    const o = F(!1), l = F(!1), r = F(""), n = F(!1), c = F(""), p = F(0.26), d = F(55.87), h = F(0), v = F(0);
    let g = null;
    function s($) {
      w($, p.value, d.value) ? (l.value = !1, r.value = "") : (l.value = !0, r.value = "error");
    }
    function u($) {
      w($, p.value, d.value) ? (n.value = !1, c.value = "") : (n.value = !0, c.value = "error");
    }
    function w($, O, I) {
      const S = Number($);
      return $ === "" || !isNaN(S) && S >= O && S <= I;
    }
    function y($, O) {
      $ && (h.value = $.width, v.value = $.height), l.value = !1, r.value = "", n.value = !1, c.value = "", g = O, o.value = !0;
    }
    function k() {
      h.value < p.value || h.value > d.value || v.value < p.value || v.value > d.value || (g && g({
        width: h.value,
        height: v.value
      }), o.value = !1);
    }
    function T() {
      o.value = !1;
    }
    return a({
      openPopover: y
    }), ($, O) => (_(), x("div", null, [
      e(t(Rt), {
        show: o.value,
        "onUpdate:show": O[2] || (O[2] = (I) => o.value = I),
        title: $.$t("dialogs.paperSizeSet.title"),
        width: 260
      }, {
        action: m(() => [
          e(t(Ze), {
            label: $.$t("common.cancel"),
            onClickButton: T,
            type: "standard"
          }, null, 8, ["label"]),
          e(t(Ze), {
            label: $.$t("common.confirm"),
            onClickButton: k
          }, null, 8, ["label"])
        ]),
        default: m(() => [
          C("div", Ua, [
            C("div", Ga, [
              C("span", Wa, P($.$t("dialogs.paperSizeSet.width")), 1),
              e(t(Je), {
                "validation-status": r.value,
                feedback: l.value ? $.$t("dialogs.paperSizeSet.errorMessage") : "",
                class: "custom-input-num"
              }, {
                default: m(() => [
                  e(t(Qe), {
                    value: h.value,
                    "onUpdate:value": O[0] || (O[0] = (I) => h.value = I),
                    min: p.value,
                    max: d.value,
                    onKeydown: et(k, ["enter"]),
                    onInput: s
                  }, {
                    suffix: m(() => [
                      ae(P($.$t("common.unit.CM")), 1)
                    ]),
                    _: 1
                  }, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["validation-status", "feedback"])
            ]),
            C("div", ja, [
              C("span", Ya, P($.$t("dialogs.paperSizeSet.height")), 1),
              e(t(Je), {
                "validation-status": c.value,
                feedback: n.value ? $.$t("dialogs.paperSizeSet.errorMessage") : "",
                class: "custom-input-num"
              }, {
                default: m(() => [
                  e(t(Qe), {
                    value: v.value,
                    "onUpdate:value": O[1] || (O[1] = (I) => v.value = I),
                    min: p.value,
                    max: d.value,
                    onKeydown: et(k, ["enter"]),
                    onInput: u
                  }, {
                    suffix: m(() => [
                      ae(P($.$t("common.unit.CM")), 1)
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
}), qa = /* @__PURE__ */ j(Ka, [["__scopeId", "data-v-0a6617dd"]]), Xa = /* @__PURE__ */ B({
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
  setup(i, { emit: a }) {
    const o = L(), l = i, r = a, n = f(() => o == null ? void 0 : o.getters["command/can"](l.cmd)), c = f(() => o == null ? void 0 : o.getters["command/active"](l.cmd)), p = E(V);
    function d(g) {
      h(g);
    }
    function h(g) {
      const s = { value: g };
      p.run(l.cmd, s);
    }
    function v(g) {
      r("update:show", g);
    }
    return (g, s) => (_(), x("div", null, [
      e(t(Ht), {
        show: i.show,
        options: i.dropdownOptions,
        disabled: !n.value,
        onSelect: d,
        "onUpdate:show": v
      }, {
        option: m(({ item: u, checked: w }) => [
          Be(g.$slots, "option", {
            item: u,
            checked: w
          })
        ]),
        footer: m(() => [
          Be(g.$slots, "footer", { runCommand: h })
        ]),
        default: m(() => [
          C("span", null, [
            e(t(He), {
              label: i.label,
              "resource-image": t(G).image,
              disabled: !n.value,
              active: c.value,
              showArrow: !0,
              x: i.x,
              y: i.y,
              "image-width": t(G).width,
              "icon-name": i.iconName
            }, null, 8, ["label", "resource-image", "disabled", "active", "x", "y", "image-width", "icon-name"])
          ])
        ]),
        _: 3
      }, 8, ["show", "options", "disabled"])
    ]));
  }
}), Ja = { style: { display: "flex", gap: "8px" } }, Qa = { class: "paper-size-option" }, Za = { style: { padding: "0px 5px" } }, en = /* @__PURE__ */ B({
  __name: "PageSettingGroup",
  setup(i) {
    const a = E(V), o = L(), { t: l } = K(), r = F(!1), n = F(!1), c = f(() => o == null ? void 0 : o.getters["command/getVal"](b.PaperSize)), p = f(() => {
      let s = o == null ? void 0 : o.getters["command/getVal"](b.PaperOrientation);
      return s === "portrait" ? "paperVertical" : s === "landscape" ? "paperHorizontal" : "";
    }), d = f(() => {
      var w, y;
      const s = Number((w = c.value) == null ? void 0 : w.width) / 10, u = Number((y = c.value) == null ? void 0 : y.height) / 10;
      return Jt.map((k) => ({
        ...k,
        checked: Number.isFinite(s) && Number.isFinite(u) && Math.abs(s - k.width) < 0.01 && Math.abs(u - k.height) < 0.01
      }));
    }), h = F([
      {
        value: "paperHorizontal",
        key: "paperHorizontal",
        label: l("toolbar.layout.paperHorizontal"),
        icon: q("landscape_16")
      },
      {
        value: "paperVertical",
        key: "paperVertical",
        label: l("toolbar.layout.paperVertical"),
        icon: q("portrait_16")
      }
    ]);
    function v(s) {
      n.value = !1, o.commit("panel/setPageSettingsPanelParams", {
        tab: Tt.PAPER,
        preset: null
      }), o.dispatch("panel/openPanel", ke.PageSettings);
    }
    function g(s) {
      a.run(b.PaperOrientation, s);
    }
    return (s, u) => {
      const w = H("n-icon"), y = H("n-button");
      return _(), x("div", Ja, [
        e(we, {
          show: r.value,
          "onUpdate:show": u[0] || (u[0] = (k) => r.value = k),
          cmd: t(b).PaperOrientation,
          isActiveOption: !0,
          label: s.$t("toolbar.layout.paperOrientation"),
          "icon-name": "Ribbon_Word_paper_orientation_24__clip_cell",
          "active-value": p.value,
          "dropdown-options": h.value,
          commandHandler: g
        }, null, 8, ["show", "cmd", "label", "active-value", "dropdown-options"]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(Xa, {
          cmd: t(b).PaperSize,
          label: s.$t("toolbar.layout.paperSize"),
          "icon-name": "Ribbon_Word_paper_size_24__clip_cell",
          "dropdown-options": d.value,
          show: n.value,
          "onUpdate:show": u[1] || (u[1] = (k) => n.value = k)
        }, {
          option: m(({ item: k, checked: T }) => [
            C("div", Qa, [
              C("div", {
                class: "global-basic-display-text paper-label",
                style: le(T ? { color: "white" } : {})
              }, P(s.$t("toolbar.layout.paperSizeLabel." + k.value)), 5),
              C("div", {
                class: "global-basic-display-text paper-desp",
                style: le(T ? { color: "white" } : {})
              }, P(k.width + s.$t("common.unit.CM")) + " x " + P(k.height + s.$t("common.unit.CM")), 5)
            ])
          ]),
          footer: m(({ runCommand: k }) => [
            e(t(Y), { margin: 5 }),
            C("div", Za, [
              e(y, {
                text: "",
                class: "global-basic-display-text action-text paper-setting-button",
                "icon-placement": "right",
                onClick: (T) => v(k),
                color: "#131313"
              }, {
                icon: m(() => [
                  e(w, { size: "12" }, {
                    default: m(() => [
                      e(t(vt))
                    ]),
                    _: 1
                  })
                ]),
                default: m(() => [
                  ae(" " + P(s.$t("toolbar.layout.paperSetting")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ]),
          _: 1
        }, 8, ["cmd", "label", "dropdown-options", "show"]),
        e(qa, { ref: "PaperSizeSettingDialogRef" }, null, 512)
      ]);
    };
  }
}), tn = /* @__PURE__ */ j(en, [["__scopeId", "data-v-5e745573"]]), on = { class: "style-group" }, ln = { class: "style-strip" }, an = ["disabled", "title", "onClick"], nn = ["src", "alt"], rn = { class: "style-name" }, sn = { class: "style-gallery" }, cn = { class: "gallery-scroll" }, dn = { class: "gallery-grid" }, un = ["title", "onClick"], mn = ["src", "alt"], pn = { class: "style-name" }, bn = { class: "group-label" }, vn = /* @__PURE__ */ B({
  __name: "StyleGroup",
  setup(i) {
    const { locale: a, t: o, te: l } = K(), r = [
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
    ], n = L(), c = E(V), p = F(r), d = F(!1), h = f(
      () => n.getters["command/can"](b.ApplyStyle)
    ), v = f(
      () => n.getters["file/paraStyleId"]
    ), g = f(() => n.state.file.isReady), s = f(() => {
      const S = p.value, M = v.value, D = S.slice(0, 4), R = S.find((Q) => Q.id === M);
      return !R || D.some((Q) => Q.id === M) || (D[3] = R), D;
    });
    ce(
      g,
      (S) => {
        S && k();
      },
      { immediate: !0 }
    );
    const u = (S) => a.value !== "zh-CN" ? S.name : S.name.trim().split(/\s+/).map((R) => {
      const A = `toolbar.start.style.${R}`;
      return l(A) ? o(A) : R;
    }).join("") || S.name;
    function w(S) {
      if (S === "Normal") return 0;
      const M = S.match(/^heading (\d+)$/i);
      return M ? Number(M[1]) : 999;
    }
    function y(S) {
      const M = S.map((A, Q) => ({
        id: String(A.id ?? Q),
        name: String(A.name ?? ""),
        image: A.texture || ""
      })).filter((A) => A.name), D = M.filter((A) => w(A.name) < 999), R = M.filter((A) => w(A.name) === 999);
      return D.sort((A, Q) => w(A.name) - w(Q.name)), [...D, ...R];
    }
    function k() {
      try {
        const R = c.api.getStyles(78, 27, "AaBbCc"), A = Array.isArray(R) ? y(R) : [];
        A.length && (p.value = A);
      } catch {
        p.value = r;
      }
    }
    function T(S) {
      d.value = S, S && k();
    }
    function $(S) {
      return {
        color: S.color || "var(--primary-text)",
        fontFamily: S.fontFamily,
        fontSize: `${Math.min(S.fontSize || 20, 28)}px`,
        fontWeight: S.fontWeight,
        fontStyle: S.fontStyle
      };
    }
    function O(S) {
      c.run(b.ApplyStyle, { value: S }), n.commit("command/setState", {
        cmd: b.ApplyStyle,
        ui: { value: S }
      }), d.value = !1;
    }
    function I() {
      c.api.clearStyle(), d.value = !1;
    }
    return (S, M) => {
      const D = H("n-icon"), R = H("n-button");
      return _(), x("div", on, [
        C("div", ln, [
          (_(!0), x(re, null, se(s.value, (A) => (_(), x("button", {
            key: A.id,
            type: "button",
            class: ee(["style-tile", { active: v.value === A.id }]),
            disabled: !h.value,
            title: u(A),
            onClick: (Q) => O(A.id)
          }, [
            A.image ? (_(), x("img", {
              key: 0,
              src: A.image,
              alt: A.name,
              class: "style-image"
            }, null, 8, nn)) : (_(), x("span", {
              key: 1,
              class: "style-preview",
              style: le($(A))
            }, P(A.previewText), 5)),
            C("span", rn, P(u(A)), 1)
          ], 10, an))), 128)),
          e(t(Ae), {
            show: d.value,
            trigger: "click",
            placement: "bottom-end",
            space: 4,
            "onUpdate:show": T,
            onClickoutside: M[2] || (M[2] = (A) => d.value = !1)
          }, {
            trigger: m(() => [
              e(R, {
                class: "gallery-trigger",
                disabled: !h.value,
                title: S.$t("toolbar.start.styleGallery")
              }, {
                icon: m(() => [
                  e(D, { size: "14" }, {
                    default: m(() => [
                      e(t(ue))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["disabled", "title"])
            ]),
            default: m(() => [
              C("div", sn, [
                C("div", cn, [
                  C("div", dn, [
                    (_(!0), x(re, null, se(p.value, (A) => (_(), x("button", {
                      key: A.id,
                      type: "button",
                      class: ee(["style-tile gallery-tile", { active: v.value === A.id }]),
                      title: u(A),
                      onMousedown: M[0] || (M[0] = xe(() => {
                      }, ["prevent"])),
                      onClick: (Q) => O(A.id)
                    }, [
                      A.image ? (_(), x("img", {
                        key: 0,
                        src: A.image,
                        alt: A.name,
                        class: "style-image"
                      }, null, 8, mn)) : (_(), x("span", {
                        key: 1,
                        class: "style-preview",
                        style: le($(A))
                      }, P(A.previewText), 5)),
                      C("span", pn, P(u(A)), 1)
                    ], 42, un))), 128))
                  ]),
                  C("button", {
                    type: "button",
                    class: "clear-formatting",
                    onMousedown: M[1] || (M[1] = xe(() => {
                    }, ["prevent"])),
                    onClick: I
                  }, [
                    e(D, { size: "16" }, {
                      default: m(() => [
                        e(t(ho))
                      ]),
                      _: 1
                    }),
                    C("span", null, P(S.$t("toolbar.start.clearFormattingFromStyles")), 1)
                  ], 32)
                ])
              ])
            ]),
            _: 1
          }, 8, ["show"])
        ]),
        C("div", bn, P(S.$t("toolbar.start.styles")), 1)
      ]);
    };
  }
}), gn = /* @__PURE__ */ j(vn, [["__scopeId", "data-v-17ed6535"]]), hn = { class: "global-basic-display-text label-text" }, fn = { class: "global-basic-display-text label-text" }, _n = /* @__PURE__ */ B({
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
  setup(i) {
    const a = i, o = f(
      () => a.iconName ? { name: a.iconName } : {
        x: a.x,
        y: a.y,
        source: a.resourceImage,
        imageWidth: a.imageWidth
      }
    ), l = {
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
    }, r = {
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
    }, n = f(() => a.active ? r : l);
    return (c, p) => {
      const d = H("n-icon"), h = H("n-button"), v = H("n-config-provider");
      return _(), z(v, { "theme-overrides": n.value }, {
        default: m(() => [
          i.tooltip ? (_(), z(t(_e), { key: 0 }, {
            trigger: m(() => [
              e(h, {
                class: "small-icon-btn button-content",
                disabled: i.disabled,
                style: le({ width: "max-content", minWidth: i.buttonWidth + "px", height: i.buttonHeight + "px", display: "flex" })
              }, {
                default: m(() => [
                  e(t(X), Te(o.value, {
                    size: 16,
                    style: { "margin-right": "5px" }
                  }), null, 16),
                  C("span", hn, P(i.label), 1),
                  i.showArrow ? (_(), z(d, {
                    key: 0,
                    size: "12",
                    style: { "margin-left": "2px" },
                    class: ee(i.show ? "rotate-180" : "")
                  }, {
                    default: m(() => [
                      e(t(ue))
                    ]),
                    _: 1
                  }, 8, ["class"])) : ge("", !0)
                ]),
                _: 1
              }, 8, ["disabled", "style"])
            ]),
            default: m(() => [
              ae(" " + P(i.tooltip), 1)
            ]),
            _: 1
          })) : (_(), z(h, {
            key: 1,
            class: "small-icon-btn button-content",
            disabled: i.disabled,
            title: i.label,
            style: le({ width: "max-content", minWidth: i.buttonWidth + "px", height: i.buttonHeight + "px" })
          }, {
            default: m(() => [
              e(t(X), Te(o.value, {
                size: 16,
                style: { "margin-right": "5px" }
              }), null, 16),
              C("span", fn, P(i.label), 1),
              i.showArrow ? (_(), z(d, {
                key: 0,
                size: "12",
                style: { "margin-left": "2px" },
                class: ee(i.show ? "rotate-180" : "")
              }, {
                default: m(() => [
                  e(t(ue))
                ]),
                _: 1
              }, 8, ["class"])) : ge("", !0)
            ]),
            _: 1
          }, 8, ["disabled", "title", "style"]))
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), Wt = /* @__PURE__ */ j(_n, [["__scopeId", "data-v-5a208d6f"]]), yn = /* @__PURE__ */ B({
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
  setup(i) {
    const a = i, o = L(), l = f(() => o == null ? void 0 : o.getters["command/can"](a.cmd)), r = E(V);
    function n() {
      if (a.commandHandler) {
        a.commandHandler(a.cmd);
        return;
      }
      r.run(a.cmd, void 0);
    }
    return (c, p) => (_(), x("div", null, [
      e(Wt, {
        label: i.label,
        "resource-image": t(G).image,
        "button-height": 24,
        "button-width": i.buttonWidth,
        "icon-name": i.iconName,
        disabled: i.useDisabled ? i.disabled : !l.value,
        showArrow: i.showArrow,
        x: i.x,
        y: i.y,
        tooltip: i.tooltip,
        show: i.show,
        padding: i.padding,
        "image-width": t(G).width,
        onClick: n
      }, null, 8, ["label", "resource-image", "button-width", "icon-name", "disabled", "showArrow", "x", "y", "tooltip", "show", "padding", "image-width"])
    ]));
  }
}), Le = /* @__PURE__ */ j(yn, [["__scopeId", "data-v-7bc92675"]]), wn = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, Cn = {
  key: 0,
  style: { margin: "0 4px" }
}, kn = /* @__PURE__ */ B({
  __name: "CommitDeleteButton",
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
  setup(i, { emit: a }) {
    const o = L(), l = i, r = f(
      () => l.iconName ? { name: l.iconName } : {
        x: l.x,
        y: l.y,
        source: G.image,
        imageWidth: G.width
      }
    ), n = F(!1), c = F("default"), p = f(() => o == null ? void 0 : o.getters["command/can"](l.cmd)), d = f(() => l.btnDisabled !== void 0 ? l.btnDisabled : !p.value), h = E(V), v = f(() => o == null ? void 0 : o.getters["command/getVal"](l.cmd)), g = ot(f(() => l.menuItems), n, v), s = f(() => l.isActiveOption ? lt(l.menuItems, v, l.isActiveOption) : ({ node: I, option: S }) => I);
    ce(d, (I) => {
      I && (n.value = !1, c.value = "default");
    });
    const u = {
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
    }, w = {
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
    }, y = {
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
    }, k = f(() => n.value ? y : c.value === "hover" ? w : u);
    function T(I, S) {
      if (d.value || S != null && S.noTrigger)
        return;
      const M = { value: I };
      h.run(l.cmd, M);
    }
    function $(I) {
      if (d.value) {
        n.value = !1;
        return;
      }
      n.value = I;
    }
    const O = f(() => {
      if (d.value)
        return {};
      let I = {};
      return n.value ? (I = {
        backgroundColor: "var(--active-bg)"
      }, I) : (c.value === "hover" && (I = {
        backgroundColor: "var(--hover-bg)"
      }), I);
    });
    return (I, S) => {
      const M = H("n-button"), D = H("n-icon"), R = H("n-button-group"), A = H("n-dropdown"), Q = H("n-config-provider");
      return _(), z(Q, { "theme-overrides": k.value }, {
        default: m(() => [
          e(A, {
            trigger: "click",
            size: "small",
            show: n.value,
            options: t(g),
            onSelect: T,
            "render-option": s.value,
            "on-update:show": $
          }, {
            default: m(() => [
              i.tooltip ? (_(), z(t(_e), { key: 0 }, {
                trigger: m(() => [
                  e(R, {
                    onMouseup: S[0] || (S[0] = (N) => c.value = "hover"),
                    onMouseleave: S[1] || (S[1] = (N) => c.value = "default")
                  }, {
                    default: m(() => [
                      e(M, {
                        class: "small-icon-btn",
                        disabled: d.value,
                        style: le({ width: i.label ? "auto" : "22px" })
                      }, {
                        default: m(() => [
                          e(t(X), Te(r.value, { size: 16 }), null, 16),
                          i.label ? (_(), x("span", wn, P(i.label), 1)) : ge("", !0)
                        ]),
                        _: 1
                      }, 8, ["disabled", "style"]),
                      e(M, {
                        class: "small-icon-btn-arrow",
                        disabled: d.value,
                        style: le(O.value)
                      }, {
                        icon: m(() => [
                          e(D, { size: "12" }, {
                            default: m(() => [
                              be(e(t(Oe), null, null, 512), [
                                [ve, n.value]
                              ]),
                              be(e(t(ue), null, null, 512), [
                                [ve, !n.value]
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
                default: m(() => [
                  ae(" " + P(i.tooltip), 1)
                ]),
                _: 1
              })) : (_(), z(R, {
                key: 1,
                onMouseup: S[2] || (S[2] = (N) => c.value = "hover"),
                onMouseleave: S[3] || (S[3] = (N) => c.value = "default")
              }, {
                default: m(() => [
                  e(M, {
                    class: "small-icon-btn",
                    disabled: d.value,
                    style: le({ width: i.label ? "auto" : "22px" })
                  }, {
                    default: m(() => [
                      e(t(X), Te(r.value, { size: 16 }), null, 16),
                      i.label ? (_(), x("span", Cn, P(i.label), 1)) : ge("", !0)
                    ]),
                    _: 1
                  }, 8, ["disabled", "style"]),
                  e(M, {
                    class: "small-icon-btn-arrow",
                    disabled: d.value,
                    style: le(O.value)
                  }, {
                    icon: m(() => [
                      e(D, { size: "12" }, {
                        default: m(() => [
                          be(e(t(Oe), null, null, 512), [
                            [ve, n.value]
                          ]),
                          be(e(t(ue), null, null, 512), [
                            [ve, !n.value]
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
          }, 8, ["show", "options", "render-option"])
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), $n = /* @__PURE__ */ j(kn, [["__scopeId", "data-v-f6f2bcec"]]), Sn = { class: "global-basic-display-text label-text" }, xn = { class: "global-basic-display-text label-text" }, Tn = /* @__PURE__ */ B({
  __name: "ShowCommentBigButton",
  props: /* @__PURE__ */ De({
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
  emits: /* @__PURE__ */ De(["changeActive"], ["update:modelValue"]),
  setup(i, { emit: a }) {
    const { t: o } = K(), l = E(Pe, null), r = L(), n = Ue(i, "modelValue"), c = i, p = f(() => r == null ? void 0 : r.getters["command/can"](c.cmd)), d = f(() => r == null ? void 0 : r.getters["command/getVal"](c.cmd)), h = f(() => r == null ? void 0 : r.getters["file/paraFlag"]), v = f(() => (h.value & Se.TextBoxEditing) == Se.TextBoxEditing), g = f(() => d.value === "contextual" || d.value === "list"), s = f(() => c.isActiveOption ? lt(c.dropdownOptions, d, c.isActiveOption) : ({ node: M, option: D }) => M), u = E(V), w = c.isActiveOption ? ot(f(() => c.dropdownOptions), n, d) : f(() => c.dropdownOptions), y = f(() => r.getters["panel/editCommentContent"]), k = f(
      () => c.iconName ? { name: c.iconName } : {
        x: c.x,
        y: c.y,
        source: G.image,
        imageWidth: G.width
      }
    ), T = {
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
    function $(M) {
      const D = (l == null ? void 0 : l.eventTarget) ?? window;
      let R = new Event("Warning");
      R.title = o("panels.comment.dialogTitle"), R.warningContent = o("panels.comment.dialogDesc"), R.confirmName = o("panels.comment.dialogConfirm"), R.cancelName = o("panels.comment.dialogCancel"), R.cancelCallback = M, D.dispatchEvent(R);
    }
    function O(M) {
      y.value === "" || d.value !== "list" ? u.run(c.cmd, { value: M }) : $(() => {
        r.commit("panel/setEditCommentContent", ""), r.commit("panel/closePanel", ke.CommentPanel), I(M);
      });
    }
    function I(M) {
      const D = { type: dt.SET, value: M };
      c.commandHandler ? c.commandHandler(D, c.cmd) : u.run(c.cmd, D);
    }
    function S() {
      "" + d.value;
      let M = r.getters["command/getVal"](c.cmd), D = M === "contextual" || M === "list" ? "hide" : "contextual";
      M === "list" && y.value !== "" ? $(() => {
        r.commit("panel/setEditCommentContent", ""), r.commit("panel/closePanel", ke.CommentPanel), I(D);
      }) : u.run(c.cmd, { value: D });
    }
    return (M, D) => {
      const R = H("n-button"), A = H("n-icon"), Q = H("n-button-group"), N = H("n-config-provider");
      return _(), z(N, { "theme-overrides": T }, {
        default: m(() => [
          i.tooltip ? (_(), z(t(_e), { key: 0 }, {
            trigger: m(() => [
              e(Q, {
                vertical: "",
                disabled: !p.value || v.value,
                size: "small"
              }, {
                default: m(() => [
                  e(R, {
                    onClick: S,
                    style: le([{ width: "100%" }, { backgroundColor: g.value ? "var(--active-bg)" : "transparent" }]),
                    disabled: !p.value || v.value
                  }, {
                    default: m(() => [
                      e(t(X), Te(k.value, {
                        size: i.iconSize || 24
                      }), null, 16, ["size"])
                    ]),
                    _: 1
                  }, 8, ["disabled", "style"]),
                  e(t(mt), {
                    placement: "bottom-start",
                    options: t(w),
                    onSelect: O,
                    show: n.value,
                    "render-option": s.value,
                    "onUpdate:show": D[1] || (D[1] = (U) => n.value = U),
                    disabled: !p.value || v.value
                  }, {
                    default: m(() => [
                      e(R, {
                        "icon-placement": "right",
                        onClick: D[0] || (D[0] = (U) => n.value = !n.value),
                        class: "show-button",
                        disabled: !p.value || v.value
                      }, {
                        icon: m(() => [
                          e(A, { size: "12" }, {
                            default: m(() => [
                              be(e(t(Oe), null, null, 512), [
                                [ve, n.value]
                              ]),
                              be(e(t(ue), null, null, 512), [
                                [ve, !n.value]
                              ])
                            ]),
                            _: 1
                          })
                        ]),
                        default: m(() => [
                          C("span", Sn, P(i.label), 1)
                        ]),
                        _: 1
                      }, 8, ["disabled"])
                    ]),
                    _: 1
                  }, 8, ["options", "show", "render-option", "disabled"])
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: m(() => [
              ae(" " + P(i.tooltip), 1)
            ]),
            _: 1
          })) : ge("", !0),
          e(Q, {
            vertical: "",
            disabled: !p.value || v.value,
            size: "small"
          }, {
            default: m(() => [
              e(R, {
                onClick: S,
                style: le([{ width: "100%" }, { backgroundColor: g.value ? "var(--active-bg)" : "transparent" }]),
                disabled: !p.value || v.value
              }, {
                default: m(() => [
                  e(t(X), Te(k.value, {
                    size: i.iconSize || 24
                  }), null, 16, ["size"])
                ]),
                _: 1
              }, 8, ["disabled", "style"]),
              e(t(mt), {
                placement: "bottom-start",
                options: t(w),
                onSelect: O,
                show: n.value,
                "render-option": s.value,
                "onUpdate:show": D[3] || (D[3] = (U) => n.value = U),
                disabled: !p.value || v.value
              }, {
                default: m(() => [
                  e(R, {
                    "icon-placement": "right",
                    onClick: D[2] || (D[2] = (U) => n.value = !n.value),
                    class: "show-button",
                    disabled: !p.value || v.value
                  }, {
                    icon: m(() => [
                      e(A, { size: "12" }, {
                        default: m(() => [
                          be(e(t(Oe), null, null, 512), [
                            [ve, n.value]
                          ]),
                          be(e(t(ue), null, null, 512), [
                            [ve, !n.value]
                          ])
                        ]),
                        _: 1
                      })
                    ]),
                    default: m(() => [
                      C("span", xn, P(i.label), 1)
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ]),
                _: 1
              }, 8, ["options", "show", "render-option", "disabled"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _: 1
      });
    };
  }
}), In = /* @__PURE__ */ B({
  __name: "CommentGroup",
  setup(i) {
    const { t: a } = K(), o = L(), l = E(V), r = f(() => o.getters["command/getVal"](b.ShowHideComment)), n = f(() => o == null ? void 0 : o.getters["command/getVal"](b.UpdateComment)), c = f(() => {
      var u;
      return ((u = n.value) == null ? void 0 : u.list) || [];
    }), p = F(!1), d = f(() => o.getters["panel/selectedCommentId"]);
    Bt(() => {
      let u = o.getters["panel/userInfo"];
      (!u || u.id === "") && o.commit("panel/setUserInfo", l.api.getCurrentUser());
    });
    const h = f(() => ({
      delete: {
        label: `${a("toolbar.review.comment.delete")}`,
        key: "delete",
        disabled: d.value === void 0,
        icon: Z(-960, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            l.run(b.DeleteComment, { value: d.value }), l.store.commit("panel/setSelectedCommentId", ""), l.store.commit("panel/setEditCommentContent", "");
          }
        }
      },
      deleteAllInDocument: {
        label: `${a("toolbar.review.comment.deleteAllInDocument")}`,
        key: "deleteAllInDocument",
        disabled: c.value.length === 0,
        icon: Z(-976, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            l.api.deleteAllInDocument(), l.store.commit("panel/setSelectedCommentId", ""), l.store.commit("panel/setChangedCommentId", ""), l.store.commit("panel/setInputingReplyId", ""), l.store.commit("panel/setInputingText", ""), l.store.commit("panel/setShowInputErrMsg", !1), l.store.commit("panel/setEditCommentContent", "");
          }
        }
      }
    })), v = F(Object.values(h.value));
    ce(d, (u) => {
      let w = !1;
      (u == null || u === "") && (w = !0);
      let k = "delete";
      g(h.value[k]) && (h.value[k].disabled = w), v.value = Object.values(h.value);
    }, { immediate: !0 });
    function g(u) {
      return u.disabled !== void 0;
    }
    const s = [
      {
        label: `${a("toolbar.review.comment.contextual")}`,
        key: "contextual",
        disabled: !1,
        checked: r.value === "contextual"
      },
      {
        label: `${a("toolbar.review.comment.commentPanel")}`,
        key: "list",
        disabled: !1,
        checked: r.value === "list"
      }
    ];
    return (u, w) => {
      const y = H("n-space");
      return _(), x("div", null, [
        e(y, null, {
          default: m(() => [
            e(y, {
              vertical: "",
              justify: "center"
            }, {
              default: m(() => [
                e(Le, {
                  cmd: t(b).InsertComment,
                  label: u.$t("toolbar.review.comment.insert"),
                  iconName: "insertComment_24",
                  "button-width": 80,
                  tooltip: u.$t("toolbar.review.comment.insert")
                }, null, 8, ["cmd", "label", "tooltip"]),
                e($n, {
                  cmd: t(b).DeleteComment,
                  x: -960,
                  y: -56,
                  tooltip: u.$t("toolbar.review.comment.delete"),
                  btnDisabled: d.value == null && c.value.length === 0 || t(l).isReadOnly(),
                  menuItems: v.value,
                  label: u.$t("toolbar.review.comment.delete")
                }, null, 8, ["cmd", "tooltip", "btnDisabled", "menuItems", "label"])
              ]),
              _: 1
            }),
            e(y, {
              vertical: "",
              justify: "center"
            }, {
              default: m(() => {
                var k, T, $, O;
                return [
                  e(pe, {
                    cmd: t(b).PreviousComment,
                    x: -992,
                    y: -56,
                    disabled: ((T = (k = n.value) == null ? void 0 : k.list) == null ? void 0 : T.length) === 0,
                    "only-disabled": !0,
                    tooltip: u.$t("toolbar.review.comment.previous"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "disabled", "tooltip"]),
                  e(pe, {
                    cmd: t(b).NextComment,
                    x: -1008,
                    y: -56,
                    "only-disabled": !0,
                    disabled: ((O = ($ = n.value) == null ? void 0 : $.list) == null ? void 0 : O.length) === 0,
                    tooltip: u.$t("toolbar.review.comment.next"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "disabled", "tooltip"])
                ];
              }),
              _: 1
            }),
            e(Tn, {
              cmd: t(b).ShowHideComment,
              label: u.$t("toolbar.review.comment.showHideComment"),
              x: -312,
              y: -32,
              dropdownOptions: s,
              isActiveOption: !0,
              modelValue: p.value,
              "onUpdate:modelValue": w[0] || (w[0] = (k) => p.value = k),
              style: { "margin-left": "5px" }
            }, null, 8, ["cmd", "label", "modelValue"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Pn = /* @__PURE__ */ j(In, [["__scopeId", "data-v-b99fd0f0"]]), An = { class: "global-basic-display-text label-text" }, Fn = { class: "global-basic-display-text label-text" }, Rn = /* @__PURE__ */ B({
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
  setup(i, { emit: a }) {
    const o = i, l = f(() => {
      var w;
      return (w = o.iconName) != null && w.trim() ? Ee : X;
    }), r = f(() => {
      var y;
      const w = (y = o.iconName) == null ? void 0 : y.trim();
      return w ? {
        name: w,
        size: 16,
        color: o.iconColor
      } : {
        x: o.x,
        y: o.y,
        source: o.resourceImage,
        imageWidth: o.imageWidth,
        iconColor: o.iconColor,
        size: 16,
        showColorCube: o.showColorCube,
        color: o.color
      };
    }), n = a, c = F(o.tooltip);
    function p(w) {
      o.split && w.stopPropagation(), o.disabled || n("main-click", w);
    }
    const d = f(() => o.subShowing ? u : v.value === "hover" ? s : g), h = f(() => {
      let w = {};
      return o.subShowing ? (w = {
        backgroundColor: "var(--active-bg)"
      }, w) : (v.value === "hover" && (w = {
        backgroundColor: "var(--hover-bg)"
      }), w);
    }), v = F("default"), g = {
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
    }, s = {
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
    }, u = {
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
    return (w, y) => {
      const k = H("n-button"), T = H("n-icon"), $ = H("n-button-group"), O = H("n-config-provider");
      return _(), z(O, { "theme-overrides": d.value }, {
        default: m(() => [
          i.tooltip ? (_(), z(t(_e), { key: 0 }, {
            trigger: m(() => [
              e($, {
                onMouseup: y[0] || (y[0] = (I) => v.value = "hover"),
                onMouseleave: y[1] || (y[1] = (I) => v.value = "default"),
                onMouseenter: y[2] || (y[2] = (I) => v.value = "hover")
              }, {
                default: m(() => [
                  e(k, {
                    class: "small-icon-btn",
                    disabled: i.disabled,
                    onClick: p
                  }, {
                    default: m(() => [
                      (_(), z(Ct(l.value), kt($t(r.value)), null, 16)),
                      C("span", An, P(i.label), 1)
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  e(k, {
                    class: "small-icon-btn-arrow",
                    disabled: i.disabled,
                    style: le(h.value)
                  }, {
                    icon: m(() => [
                      e(T, { size: "12" }, {
                        default: m(() => [
                          be(e(t(Oe), null, null, 512), [
                            [ve, i.subShowing]
                          ]),
                          be(e(t(ue), null, null, 512), [
                            [ve, !i.subShowing]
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
            default: m(() => [
              ae(" " + P(c.value), 1)
            ]),
            _: 1
          })) : (_(), z($, {
            key: 1,
            onMouseup: y[3] || (y[3] = (I) => v.value = "hover"),
            onMouseleave: y[4] || (y[4] = (I) => v.value = "default"),
            onMouseenter: y[5] || (y[5] = (I) => v.value = "hover")
          }, {
            default: m(() => [
              e(k, {
                class: "small-icon-btn",
                disabled: i.disabled,
                onClick: p
              }, {
                default: m(() => [
                  (_(), z(Ct(l.value), kt($t(r.value)), null, 16)),
                  C("span", Fn, P(i.label), 1)
                ]),
                _: 1
              }, 8, ["disabled"]),
              e(k, {
                class: "small-icon-btn-arrow",
                disabled: i.disabled,
                style: le(h.value)
              }, {
                icon: m(() => [
                  e(T, { size: "12" }, {
                    default: m(() => [
                      be(e(t(Oe), null, null, 512), [
                        [ve, i.subShowing]
                      ]),
                      be(e(t(ue), null, null, 512), [
                        [ve, !i.subShowing]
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
}), On = /* @__PURE__ */ j(Rn, [["__scopeId", "data-v-906c6175"]]), Nn = { class: "trigger-wrapper" }, Bn = /* @__PURE__ */ B({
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
  setup(i, { emit: a }) {
    const o = L(), l = i, r = f(() => o == null ? void 0 : o.getters["command/can"](l.cmd)), n = E(V), c = F(!1), p = F(!1), d = a;
    ce(c, (s) => {
      p.value = s, d(s ? "open" : "close", v);
    });
    function h() {
      d("clickoutside", g);
    }
    function v(s) {
      const u = { value: s };
      n.run(l.cmd, u);
    }
    function g() {
      c.value = !1;
    }
    return (s, u) => (_(), x("div", null, [
      e(t(Ae), {
        trigger: "manual",
        show: c.value,
        "onUpdate:show": u[1] || (u[1] = (w) => c.value = w),
        onClickoutside: h
      }, {
        trigger: m(() => [
          C("div", Nn, [
            e(On, {
              label: i.label,
              "resource-image": t(G).image,
              disabled: !r.value,
              x: i.x,
              y: i.y,
              "image-width": t(G).width,
              tooltip: i.tooltip,
              "sub-showing": p.value,
              "icon-name": i.iconName,
              onClick: u[0] || (u[0] = (w) => c.value = !c.value)
            }, null, 8, ["label", "resource-image", "disabled", "x", "y", "image-width", "tooltip", "sub-showing", "icon-name"])
          ])
        ]),
        default: m(() => [
          Be(s.$slots, "popover", {
            runCommand: v,
            close: g
          }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show"])
    ]));
  }
}), Hn = /* @__PURE__ */ j(Bn, [["__scopeId", "data-v-77249f53"]]), Mn = { class: "global-menu-list-item menu-text" }, En = { class: "custom-label" }, Dn = { class: "filter-panel" }, zn = { class: "filter-section-title" }, Ln = { class: "filter-chips" }, Vn = { class: "filter-section-title" }, Un = /* @__PURE__ */ B({
  __name: "ReviewFilterPopover",
  emits: ["update:reviewer"],
  setup(i, { emit: a }) {
    const o = L(), l = E(V), r = F(!1), n = f(() => o == null ? void 0 : o.getters["command/getVal"](b.UpdateComment)), c = f(() => {
      var s;
      return ((s = n.value) == null ? void 0 : s.users) || [];
    }), p = f(() => {
      var s;
      return ((s = n.value) == null ? void 0 : s.filterData) ?? { tags: void 0, time: void 0 };
    });
    function d(s) {
      r.value = s;
    }
    function h(s) {
      l.run(b.UpdateComment, { value: { type: st.FILTER_COMMENT, filterData: { tags: s } } });
    }
    function v(s) {
      typeof s == "number" ? s = [s, s] : s === null && (s = []), s = s.map((u) => new Date(u).toLocaleDateString().split("/").map((w) => w.padStart(2, "0")).join("-")), l.run(b.UpdateComment, { value: { type: st.FILTER_COMMENT, filterData: { time: s } } });
    }
    function g() {
      l.run(b.UpdateComment, { value: { type: st.FILTER_COMMENT, filterData: { time: [] } } });
    }
    return (s, u) => {
      const w = H("n-icon"), y = H("n-checkbox"), k = H("n-space"), T = H("n-checkbox-group"), $ = H("n-date-picker"), O = H("n-config-provider"), I = H("n-popover");
      return _(), z(I, {
        show: r.value,
        trigger: "click",
        placement: "right",
        "show-arrow": !1,
        raw: "",
        "onUpdate:show": d
      }, {
        trigger: m(() => [
          C("div", Mn, [
            e(w, { size: "16" }, {
              default: m(() => [
                ge("", !0)
              ]),
              _: 1
            }),
            C("span", En, P(s.$t("toolbar.review.showMarkUpType.filter.title")), 1)
          ])
        ]),
        default: m(() => [
          C("div", Dn, [
            C("div", zn, P(s.$t("toolbar.review.showMarkUpType.filter.reviewer")), 1),
            C("div", Ln, [
              e(T, {
                "onUpdate:value": h,
                value: p.value.tags
              }, {
                default: m(() => [
                  e(k, { vertical: "" }, {
                    default: m(() => [
                      (_(!0), x(re, null, se(c.value, (S) => (_(), z(y, {
                        value: S.name,
                        label: S.name,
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
            C("div", Vn, P(s.$t("toolbar.review.showMarkUpType.filter.reviewTime")), 1),
            e(O, {
              locale: t(_t)(),
              "date-locale": t(_t)() === t(lo) ? t(ao) : t(no)
            }, {
              default: m(() => [
                e($, {
                  value: p.value.time,
                  "onUpdate:value": u[0] || (u[0] = (S) => p.value.time = S),
                  type: "daterange",
                  format: "yyyy-MM-dd",
                  clearable: "",
                  "start-placeholder": s.$t("toolbar.review.showMarkUpType.filter.selectPlaceholder"),
                  "end-placeholder": s.$t("toolbar.review.showMarkUpType.filter.selectPlaceholder"),
                  "on-confirm": v,
                  "on-clear": g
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
}), Gn = /* @__PURE__ */ j(Un, [["__scopeId", "data-v-d779bafb"]]), Wn = ["onClick"], jn = { class: "custom-label" }, Yn = /* @__PURE__ */ B({
  __name: "ShowMarkUpTypeButton",
  emits: ["select"],
  setup(i, { emit: a }) {
    const o = E(V), { t: l } = K(), r = F(!1), n = E(Pe, null), c = L(), p = f(() => c == null ? void 0 : c.getters["command/getVal"](b.ShowHideComment)), d = f(() => c.getters["panel/editCommentContent"]), h = f(() => p.value === "contextual" || p.value === "list"), v = F(!1), g = F(!1), s = F(!1), u = F(!1), w = F([]);
    function y() {
      v.value = o.api.getRevisionShowIns(), g.value = o.api.getRevisionShowDel(), s.value = o.api.getRevisionShowFormat(), u.value = o.api.getRevisionShowInBallon(), w.value = [
        {
          label: `${l("toolbar.review.showMarkUpType.Annotation")}`,
          key: "Annotation",
          disabled: !1,
          checked: h.value
        },
        {
          label: `${l("toolbar.review.showMarkUpType.Insert")}`,
          key: "Insert",
          disabled: !1,
          checked: v.value
        },
        {
          label: `${l("toolbar.review.showMarkUpType.Delete")}`,
          key: "Delete",
          disabled: !1,
          checked: g.value
        },
        {
          label: `${l("toolbar.review.showMarkUpType.Formatting")}`,
          key: "Formatting",
          disabled: !1,
          checked: s.value
        },
        // {
        //   label: `${t('toolbar.review.showMarkUpType.showRevisonsInBallons')}`,
        //   key: "showRevisonsInBallons",
        //   disabled: false,
        //   checked: showRevisonsInBallonsRef.value,
        // },
        {
          label: `${l("toolbar.review.showMarkUpType.showAllRevisonsInline")}`,
          key: "showAllRevisonsInline",
          disabled: !1,
          checked: !u.value
        }
      ];
    }
    function k($, O, I) {
      switch ("" + $.key + $.checked, $.key) {
        case "Annotation":
          if (h.value === !0) {
            if (d.value === "" || p.value !== "list") {
              o.run(b.ShowHideComment, { value: "hide" }), I && I();
              return;
            }
            const S = (n == null ? void 0 : n.eventTarget) ?? window;
            let M = new Event("Warning");
            M.title = l("panels.comment.dialogTitle"), M.warningContent = l("panels.comment.dialogDesc"), M.confirmName = l("panels.comment.dialogConfirm"), M.cancelName = l("panels.comment.dialogCancel"), M.cancelCallback = () => {
              o.run(b.ShowHideComment, { value: "hide" });
            }, S.dispatchEvent(M);
          } else
            o.run(b.ShowHideComment, { value: "contextual" });
          o.api.setShowCommentsHighlight(h.value);
          break;
        case "Insert":
          o.api.setRevisionShowIns(!v.value), v.value = o.api.getRevisionShowIns(), "" + v.value;
          break;
        case "Delete":
          o.api.setRevisionShowDel(!g.value), g.value = o.api.getRevisionShowDel(), "" + g.value;
          break;
        case "Formatting":
          o.api.setRevisionShowFormat(!s.value), s.value = o.api.getRevisionShowFormat(), "" + s.value;
          break;
        case "showRevisonsInBallons":
          o.api.setRevisionShowInBallon(!0), u.value = o.api.getRevisionShowInBallon(), "" + u.value;
          break;
        case "showAllRevisonsInline":
          "" + !u.value, o.api.setRevisionShowInBallon(!u.value), u.value = o.api.getRevisionShowInBallon(), "" + u.value;
          break;
      }
      I && I();
    }
    function T($) {
      "" + r.value, r.value === !1 && $ && $(), setTimeout(() => {
        $ && $();
      }, 200);
    }
    return ($, O) => {
      const I = H("n-icon");
      return _(), z(Hn, {
        cmd: t(b).ShowMarkUpType,
        class: "btn",
        x: -1024,
        y: -56,
        label: $.$t("toolbar.review.showMarkUpType.title"),
        onOpen: y,
        onClickoutside: T
      }, {
        popover: m(({ runCommand: S, close: M }) => [
          (_(!0), x(re, null, se(w.value, (D) => (_(), x("div", {
            key: D.key,
            class: "global-menu-list-item menu-text",
            onClick: (R) => k(D, S, M)
          }, [
            e(I, { size: "16" }, {
              default: m(() => [
                D.checked ? (_(), z(t(bo), { key: 0 })) : ge("", !0)
              ]),
              _: 2
            }, 1024),
            C("span", jn, P(D.label), 1)
          ], 8, Wn))), 128)),
          e(Gn, {
            class: "global-menu-list-item menu-text",
            space: 23
          })
        ]),
        _: 1
      }, 8, ["cmd", "label"]);
    };
  }
}), Kn = /* @__PURE__ */ j(Yn, [["__scopeId", "data-v-5cb54823"]]), qn = { style: { display: "flex", gap: "8px" } }, Xn = /* @__PURE__ */ B({
  __name: "ReviewMiddleGroup",
  setup(i) {
    const a = E(V), { t: o } = K(), l = L(), r = f(() => l == null ? void 0 : l.getters["command/getVal"](b.RevisionDisplayMode)), n = f(() => l == null ? void 0 : l.getters["command/active"](b.TrackChange)), c = [
      { label: `${o("toolbar.review.markUpStatus.finalAndMarks")}`, value: "finalAndMarks" },
      { label: `${o("toolbar.review.markUpStatus.final")}`, value: "final" },
      { label: `${o("toolbar.review.markUpStatus.originalAndMarks")}`, value: "originalAndMarks" },
      { label: `${o("toolbar.review.markUpStatus.original")}`, value: "original" }
    ], p = F([
      {
        label: `${o("toolbar.review.AcceptChange.AcceptAndMoveToNext")}`,
        key: "AcceptAndMoveToNext",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.AcceptChange.AcceptThisChange")}`,
        key: "AcceptThisChange",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.AcceptChange.AcceptAllChangesShown")}`,
        key: "AcceptAllChangesShown",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.AcceptChange.AcceptAllChanges")}`,
        key: "AcceptAllChanges",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.AcceptChange.AcceptAllChangesAndStopTracking")}`,
        key: "AcceptAllChangesAndStopTracking",
        disabled: !1
      }
    ]), d = F([
      {
        label: `${o("toolbar.review.RejectChange.RejectAndMoveToNext")}`,
        key: "RejectAndMoveToNext",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.RejectChange.RejectThisChange")}`,
        key: "RejectThisChange",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.RejectChange.RejectAllChangesShown")}`,
        key: "RejectAllChangesShown",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.RejectChange.RejectAllChanges")}`,
        key: "RejectAllChanges",
        disabled: !1
      },
      {
        label: `${o("toolbar.review.RejectChange.RejectAllChangesAndStopTracking")}`,
        key: "RejectAllChangesAndStopTracking",
        disabled: !1
      }
    ]);
    function h(s) {
      a.run(b.RevisionDisplayMode, { value: s }), l.commit("command/setState", {
        cmd: b.RevisionDisplayMode,
        ui: {
          value: a.api.getRevisionDisplayMode()
        }
      });
    }
    function v() {
      a.api.previousChange();
    }
    function g() {
      a.api.nextChange();
    }
    return (s, u) => {
      const w = H("n-select"), y = H("n-space");
      return _(), x("div", qn, [
        e(y, {
          vertical: "",
          justify: "center"
        }, {
          default: m(() => [
            e(w, {
              value: r.value,
              "onUpdate:value": [
                u[0] || (u[0] = (k) => r.value = k),
                h
              ],
              options: c,
              style: { width: "170px" },
              size: "tiny"
            }, null, 8, ["value"]),
            e(Kn)
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(te, {
          cmd: t(b).TrackChange,
          label: s.$t("toolbar.review.trackChanges.title"),
          x: -312,
          y: -30,
          active: n.value
        }, null, 8, ["cmd", "label", "active"]),
        e(y, {
          vertical: "",
          justify: "center"
        }, {
          default: m(() => [
            e(Ne, {
              cmd: t(b).AcceptChange,
              x: -1040,
              y: -56,
              tooltip: s.$t("toolbar.review.AcceptChange.title"),
              menuItems: p.value,
              label: s.$t("toolbar.review.AcceptChange.title")
            }, null, 8, ["cmd", "tooltip", "menuItems", "label"]),
            e(Ne, {
              cmd: t(b).RejectChange,
              x: -1056,
              y: -56,
              tooltip: s.$t("toolbar.review.RejectChange.title"),
              menuItems: d.value,
              label: s.$t("toolbar.review.RejectChange.title")
            }, null, 8, ["cmd", "tooltip", "menuItems", "label"])
          ]),
          _: 1
        }),
        e(y, {
          vertical: "",
          justify: "center"
        }, {
          default: m(() => [
            e(t(ye), {
              disabled: !1,
              onClick: v,
              "resource-image": t(G).image,
              x: -1072,
              y: -56,
              tooltip: s.$t("toolbar.review.trackChanges.previous"),
              "image-width": t(G).width,
              class: "global-small-icon-button"
            }, null, 8, ["resource-image", "tooltip", "image-width"]),
            e(t(ye), {
              disabled: !1,
              onClick: g,
              "resource-image": t(G).image,
              x: -1088,
              y: -56,
              tooltip: s.$t("toolbar.review.trackChanges.next"),
              "image-width": t(G).width,
              class: "global-small-icon-button"
            }, null, 8, ["resource-image", "tooltip", "image-width"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Jn = { style: { display: "flex", gap: "8px" } }, Jr = /* @__PURE__ */ B({
  __name: "ReviewGroup",
  setup(i) {
    return (a, o) => (_(), x("div", Jn, [
      e(Pn),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(Xn)
    ]));
  }
}), Qn = { style: { display: "flex", gap: "8px", "align-items": "center", height: "100%" } }, Zn = { class: "view-option-tooltip" }, ei = { class: "view-option-tooltip-title" }, ti = { class: "view-option-tooltip" }, oi = { class: "view-option-tooltip-title" }, li = { class: "view-option-tooltip" }, ai = { class: "view-option-tooltip-title" }, ni = { class: "view-option-tooltip" }, ii = { class: "view-option-tooltip-title" }, ri = { class: "view-option-tooltip" }, si = { class: "view-option-tooltip-title" }, ci = /* @__PURE__ */ B({
  __name: "NavigationGroup",
  setup(i) {
    const { t: a } = K(), o = L(), l = E(V), r = f(() => Number(o == null ? void 0 : o.getters["command/getVal"](b.ViewOptions)) || 0), n = E(Pe, null);
    function c(g, s) {
      const u = s ? r.value | g : r.value & ~g;
      if (s && g === he.MARKS && !l.api.hasRevision()) {
        let y = new Event("Warning");
        y.warningContent = a("toolbar.view.marksErrorTooltip"), ((n == null ? void 0 : n.eventTarget) ?? window).dispatchEvent(y);
      }
      o.commit("command/setState", {
        cmd: b.ViewOptions,
        ui: { value: u }
      }), l.run(b.ViewOptions, { value: u });
    }
    function p(g, s) {
      l.run(b.Zoom, { value: 100 });
    }
    function d(g, s) {
      l.run(b.PageViewSwitch, { value: "single" });
    }
    function h(g, s) {
      l.run(b.PageViewSwitch, { value: "multi" });
    }
    function v(g, s) {
      l.run(b.PageViewSwitch, { value: "wide" });
    }
    return (g, s) => {
      const u = H("n-checkbox"), w = H("n-tooltip"), y = H("n-space");
      return _(), x("div", Qn, [
        e(y, { vertical: "" }, {
          default: m(() => [
            e(y, { style: { gap: "4px" } }, {
              default: m(() => [
                e(w, { placement: "bottom" }, {
                  trigger: m(() => [
                    e(u, {
                      checked: (r.value & t(he).RULER) === t(he).RULER,
                      "on-update:checked": (k) => c(t(he).RULER, k),
                      label: g.$t("toolbar.view.ruler")
                    }, null, 8, ["checked", "on-update:checked", "label"])
                  ]),
                  default: m(() => [
                    C("div", Zn, [
                      C("div", ei, P(g.$t("toolbar.view.rulerTooltipTitle")), 1),
                      C("div", null, P(g.$t("toolbar.view.rulerTooltip")), 1)
                    ])
                  ]),
                  _: 1
                }),
                e(w, { placement: "bottom" }, {
                  trigger: m(() => [
                    e(u, {
                      checked: (r.value & t(he).TABLE_GRIDLINES) === t(he).TABLE_GRIDLINES,
                      "on-update:checked": (k) => c(t(he).TABLE_GRIDLINES, k),
                      label: g.$t("toolbar.view.tableGridlines")
                    }, null, 8, ["checked", "on-update:checked", "label"])
                  ]),
                  default: m(() => [
                    C("div", ti, [
                      C("div", oi, P(g.$t("toolbar.view.tableGridlinesTooltipTitle")), 1),
                      C("div", null, P(g.$t("toolbar.view.tableGridlinesTooltip")), 1)
                    ])
                  ]),
                  _: 1
                }),
                e(w, { placement: "bottom" }, {
                  trigger: m(() => [
                    e(u, {
                      checked: (r.value & t(he).GRIDLINES) === t(he).GRIDLINES,
                      "on-update:checked": (k) => c(t(he).GRIDLINES, k),
                      label: g.$t("toolbar.view.gridlines")
                    }, null, 8, ["checked", "on-update:checked", "label"])
                  ]),
                  default: m(() => [
                    C("div", li, [
                      C("div", ai, P(g.$t("toolbar.view.gridlinesTooltipTitle")), 1),
                      C("div", null, P(g.$t("toolbar.view.gridlinesTooltip")), 1)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }),
            e(y, { style: { gap: "4px" } }, {
              default: m(() => [
                e(w, { placement: "bottom" }, {
                  trigger: m(() => [
                    e(u, {
                      checked: (r.value & t(he).MARKS) === t(he).MARKS,
                      "on-update:checked": (k) => c(t(he).MARKS, k),
                      label: g.$t("toolbar.view.marks")
                    }, null, 8, ["checked", "on-update:checked", "label"])
                  ]),
                  default: m(() => [
                    C("div", ni, [
                      C("div", ii, P(g.$t("toolbar.view.marksTooltipTitle")), 1),
                      C("div", null, P(g.$t("toolbar.view.marksTooltip")), 1)
                    ])
                  ]),
                  _: 1
                }),
                e(w, { placement: "bottom" }, {
                  trigger: m(() => [
                    e(u, {
                      checked: (r.value & t(he).NAVIGATION_PANEL) === t(he).NAVIGATION_PANEL,
                      "on-update:checked": (k) => c(t(he).NAVIGATION_PANEL, k),
                      label: g.$t("toolbar.view.navigationPane")
                    }, null, 8, ["checked", "on-update:checked", "label"])
                  ]),
                  default: m(() => [
                    C("div", ri, [
                      C("div", si, P(g.$t("toolbar.view.navigationPaneTooltipTitle")), 1),
                      C("div", null, P(g.$t("toolbar.view.navigationPaneTooltip")), 1)
                    ])
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(te, {
          cmd: t(b).Zoom,
          label: g.$t("100%"),
          "icon-name": "zoom100_24",
          commandHandler: p
        }, null, 8, ["cmd", "label"]),
        e(te, {
          size: "small",
          cmd: t(b).PageViewSwitch,
          label: g.$t("statusBar.pageViewSingle"),
          "icon-name": "onePage_24",
          commandHandler: d,
          tooltip: g.$t("statusBar.pageViewSingle")
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(te, {
          size: "small",
          cmd: t(b).PageViewSwitch,
          label: g.$t("statusBar.pageViewMulti"),
          "icon-name": "multiplePages_24",
          commandHandler: h,
          tooltip: g.$t("statusBar.pageViewMulti")
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(te, {
          size: "small",
          cmd: t(b).PageViewSwitch,
          label: g.$t("statusBar.pageViewPageWidth"),
          "icon-name": "pageWidth_24",
          commandHandler: v,
          tooltip: g.$t("statusBar.pageViewPageWidth")
        }, null, 8, ["cmd", "label", "tooltip"])
      ]);
    };
  }
}), di = /* @__PURE__ */ j(ci, [["__scopeId", "data-v-80b5b1fe"]]), ui = { style: { display: "flex", gap: "8px" } }, Qr = /* @__PURE__ */ B({
  __name: "ViewGroup",
  setup(i) {
    return (a, o) => (_(), x("div", ui, [
      e(di),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      })
    ]));
  }
}), mi = { class: "btn-vertical-group" }, pi = { class: "global-basic-display-text label-text" }, bi = /* @__PURE__ */ B({
  __name: "TableStyleBorderAndShading",
  setup(i) {
    const { t: a } = K(), o = L(), l = E(V), { standardColors: r, themeColors: n, ensureLoaded: c } = at(), p = f(() => o.getters["command/can"](b.TableShading)), d = f(() => Ve(o.getters["command/getVal"](b.TableShading))), h = f(() => d.value ? "fillColor_16" : "noFill_16");
    function v($) {
      const O = { value: $ };
      l.run(b.TableShading, O);
    }
    function g($) {
      $ && c();
    }
    function s() {
      l.run(b.TableShading, { value: null });
    }
    function u($, O) {
      return () => ie(X, { size: 16, x: $, y: O, source: G.image, imageWidth: G.width });
    }
    const w = {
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
    }, y = [
      {
        key: "left",
        label: a("toolbar.table.borderLeft"),
        icon: u(-800, -56),
        props: { onClick: () => T("left") }
      },
      {
        key: "right",
        label: a("toolbar.table.borderRight"),
        icon: u(-784, -56),
        props: { onClick: () => T("right") }
      },
      {
        key: "top",
        label: a("toolbar.table.borderTop"),
        icon: u(-752, -56),
        props: { onClick: () => T("top") }
      },
      {
        key: "bottom",
        label: a("toolbar.table.borderBottom"),
        icon: u(-768, -56),
        props: { onClick: () => T("bottom") }
      },
      {
        key: "all",
        label: a("toolbar.table.borderAll"),
        icon: u(-656, -56),
        props: { onClick: () => T("all") }
      },
      {
        key: "none",
        label: a("toolbar.table.borderNone"),
        icon: u(-720, -56),
        props: { onClick: () => T("none") }
      },
      {
        key: "outside",
        label: a("toolbar.table.borderOutside"),
        icon: u(-672, -56),
        props: { onClick: () => T("outside") }
      },
      {
        key: "inside",
        label: a("toolbar.table.borderInside"),
        icon: u(-640, -56),
        props: { onClick: () => T("inside") }
      },
      {
        key: "insideH",
        label: a("toolbar.table.borderInsideHorizontal"),
        icon: u(-736, -56),
        props: { onClick: () => T("insideH") }
      },
      {
        key: "insideV",
        label: a("toolbar.table.borderInsideVertical"),
        icon: u(-816, -56),
        props: { onClick: () => T("insideV") }
      },
      {
        key: "DiagonalUp",
        label: a("toolbar.table.borderDiagonalUp"),
        icon: u(-688, -56),
        props: { onClick: () => T("DiagonalUp") }
      },
      {
        key: "DiagonalDown",
        label: a("toolbar.table.borderDiagonalDown"),
        icon: u(-704, -56),
        props: { onClick: () => T("DiagonalDown") }
      }
    ], k = F(y);
    function T($) {
      l.run(b.TableBorder, { value: $ });
    }
    return ($, O) => {
      const I = H("n-icon"), S = H("n-button"), M = H("n-config-provider");
      return _(), x("div", mi, [
        e(t(nt), {
          "standard-colors": t(r),
          "theme-colors": t(n),
          showFill: !0,
          onSelect: v,
          onShow: g,
          onClearFill: s,
          val: d.value
        }, {
          default: m(() => [
            e(M, { "theme-overrides": w }, {
              default: m(() => [
                e(S, {
                  class: "small-icon-btn button-content",
                  disabled: !p.value,
                  style: { width: "100%", height: "25px", padding: "0px" }
                }, {
                  default: m(() => [
                    e(t(X), {
                      iconColor: d.value,
                      name: h.value,
                      size: 16,
                      style: { marginRight: "5px" }
                    }, null, 8, ["iconColor", "name"]),
                    C("span", pi, P($.$t("toolbar.table.shading")), 1),
                    e(I, {
                      size: "12",
                      style: { "margin-left": "2px" }
                    }, {
                      default: m(() => [
                        e(t(ue))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["disabled"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["standard-colors", "theme-colors", "val"]),
        e(Ne, {
          cmd: t(b).SplitTable,
          "icon-name": "Ribbon_word_line_border_16__clip_cell",
          tooltip: $.$t("toolbar.table.border"),
          menuItems: k.value,
          label: $.$t("toolbar.table.border")
        }, null, 8, ["cmd", "tooltip", "menuItems", "label"])
      ]);
    };
  }
}), vi = /* @__PURE__ */ j(bi, [["__scopeId", "data-v-a7ade340"]]), gi = { class: "table-style-check-group" }, hi = /* @__PURE__ */ B({
  __name: "TableStyleCheckbox",
  setup(i) {
    const a = L(), o = E(V), l = f(() => a == null ? void 0 : a.getters["command/can"]("clearTableStyle")), r = gt({
      headerRow: !1,
      firstCol: !1,
      totalRow: !1,
      lastCol: !1,
      bandedRow: !1,
      bandedCol: !1
    });
    function n() {
      const d = o.api.getTableStyleCheckStatus();
      Object.assign(r, d);
    }
    Bt(() => {
      n();
    });
    const c = f(
      () => a.getters["file/refreshTableStylePanel"]
    );
    ce(
      c,
      (d) => {
        d && n();
      }
    );
    const p = (d, h) => {
      o.api.setTableStyleCheckStatus({
        [d]: h
      }), Qt(a);
    };
    return (d, h) => {
      const v = H("n-checkbox");
      return _(), x("div", gi, [
        e(v, {
          checked: r.headerRow,
          "onUpdate:checked": [
            h[0] || (h[0] = (g) => r.headerRow = g),
            h[1] || (h[1] = (g) => p("headerRow", g))
          ],
          label: d.$t("toolbar.table.headerRow"),
          disabled: !l.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: r.firstCol,
          "onUpdate:checked": [
            h[2] || (h[2] = (g) => r.firstCol = g),
            h[3] || (h[3] = (g) => p("firstCol", g))
          ],
          label: d.$t("toolbar.table.firstColumn"),
          disabled: !l.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: r.totalRow,
          "onUpdate:checked": [
            h[4] || (h[4] = (g) => r.totalRow = g),
            h[5] || (h[5] = (g) => p("totalRow", g))
          ],
          label: d.$t("toolbar.table.totalRow"),
          disabled: !l.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: r.lastCol,
          "onUpdate:checked": [
            h[6] || (h[6] = (g) => r.lastCol = g),
            h[7] || (h[7] = (g) => p("lastCol", g))
          ],
          label: d.$t("toolbar.table.lastColumn"),
          disabled: !l.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: r.bandedRow,
          "onUpdate:checked": [
            h[8] || (h[8] = (g) => r.bandedRow = g),
            h[9] || (h[9] = (g) => p("bandedRow", g))
          ],
          label: d.$t("toolbar.table.bandedRow"),
          disabled: !l.value
        }, null, 8, ["checked", "label", "disabled"]),
        e(v, {
          checked: r.bandedCol,
          "onUpdate:checked": [
            h[10] || (h[10] = (g) => r.bandedCol = g),
            h[11] || (h[11] = (g) => p("bandedCol", g))
          ],
          label: d.$t("toolbar.table.bandedColumn"),
          disabled: !l.value
        }, null, 8, ["checked", "label", "disabled"])
      ]);
    };
  }
}), fi = /* @__PURE__ */ j(hi, [["__scopeId", "data-v-6a7c031d"]]), _i = { class: "table-style-group" }, yi = { class: "table-style-strip" }, wi = ["disabled", "title", "onClick"], Ci = ["src", "alt"], ki = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, $i = { class: "table-style-name" }, Si = { class: "table-gallery-scroll" }, xi = { class: "table-gallery-section" }, Ti = { class: "table-section-title" }, Ii = { class: "table-gallery-grid" }, Pi = ["title", "onClick"], Ai = ["src", "alt"], Fi = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, Ri = { class: "table-style-name" }, Oi = { class: "table-gallery-section" }, Ni = { class: "table-section-title" }, Bi = { class: "table-gallery-grid" }, Hi = ["title", "onClick"], Mi = ["src", "alt"], Ei = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, Di = { class: "table-style-name" }, zi = { class: "table-gallery-section" }, Li = { class: "table-section-title" }, Vi = { class: "table-gallery-grid" }, Ui = ["title", "onClick"], Gi = ["src", "alt"], Wi = {
  key: 1,
  class: "table-style-preview table-preview-grid"
}, ji = { class: "table-style-name" }, Yi = /* @__PURE__ */ B({
  __name: "TableStyleGroup",
  setup(i) {
    const { locale: a, t: o, te: l } = K(), r = (N) => {
      if (a.value !== "zh-CN")
        return N.name;
      const U = N.name.trim(), J = `toolbar.table.style.${U}`;
      if (l(J))
        return o(J);
      const de = U.split(/\s+/).filter(Boolean), W = [];
      let ne = 0;
      for (; ne < de.length; ) {
        const oe = de[ne];
        if (/^\d+$/.test(oe)) {
          W.push(oe), ne++;
          continue;
        }
        let Fe = !1;
        for (let Me = de.length - 1; Me >= ne; Me--) {
          const We = `toolbar.table.style.${de.slice(ne, Me + 1).map((rt) => rt.charAt(0).toUpperCase() + rt.slice(1).toLowerCase()).join(" ")}`;
          if (l(We)) {
            W.push(o(We)), ne = Me + 1, Fe = !0;
            break;
          }
        }
        Fe || (W.push(oe), ne++);
      }
      return W.join("") || U;
    }, n = L(), c = E(V), p = F([]), d = F(!1);
    let h = [], v = !1, g = !1, s = !1;
    const u = f(
      () => n.getters["command/can"](b.ApplyTableStyle)
    ), w = f(
      () => n.getters["file/tableStyleId"]
    ), y = f(() => n.state.file.isReady), k = f(
      () => n.getters["file/refreshTableStylePanel"]
    ), T = f(
      () => p.value.filter((N) => N.category === "plain")
    ), $ = f(
      () => p.value.filter((N) => N.category === "grid")
    ), O = f(
      () => p.value.filter((N) => N.category === "list")
    ), I = f(() => {
      const N = T.value, U = w.value, J = N.findIndex((ne) => ne.id === U);
      if (J >= 0 && J < 4)
        return N.slice(0, 4);
      const de = N.slice(0, 3), W = p.value.find((ne) => ne.id === U);
      if (W)
        de.push(W);
      else
        return N.slice(0, 4);
      return de;
    });
    ce(
      y,
      (N) => {
        N && M();
      },
      { immediate: !0 }
    ), ce(
      k,
      (N) => {
        N && (s = !0, M());
      }
    );
    function S(N, U = "grid") {
      const J = /* @__PURE__ */ new Map(), de = N.map((oe, Fe) => ({
        id: String(oe.id ?? Fe),
        name: String(oe.name ?? ""),
        image: oe.texture || "",
        category: U
      })).filter((oe) => oe.name && oe.id);
      for (const oe of de) {
        const Fe = J.get(oe.name) ?? 0;
        J.set(oe.name, Fe + 1);
      }
      const W = [], ne = /* @__PURE__ */ new Map();
      for (const oe of de) {
        if (J.get(oe.name) <= 1) {
          W.push(oe);
          continue;
        }
        const Ce = (ne.get(oe.name) ?? 0) + 1;
        ne.set(oe.name, Ce), W.push({
          ...oe,
          name: `${oe.name} ${Ce}`
        });
      }
      return W;
    }
    function M() {
      if (p.value = h, v) {
        g = !0;
        return;
      }
      v = !0, setTimeout(() => {
        try {
          const J = c.api.getTableStyles(78, 38), de = Array.isArray(J == null ? void 0 : J.plain) ? J.plain : [], W = Array.isArray(J == null ? void 0 : J.grid) ? J.grid : [], ne = Array.isArray(J == null ? void 0 : J.list) ? J.list : [], oe = [
            ...S(de, "plain"),
            ...S(W, "grid"),
            ...S(ne, "list")
          ];
          oe.length && (p.value.splice(0, p.value.length, ...oe), h = [...oe]);
        } catch {
        } finally {
          v = !1, g && (g = !1, M());
        }
      }, 200);
    }
    function D(N) {
      d.value = N, N && mo(() => M());
    }
    function R(N) {
      c.run(b.ApplyTableStyle, { value: N }), n.commit("command/setState", {
        cmd: b.ApplyTableStyle,
        ui: { value: N }
      }), d.value = !1;
    }
    function A() {
      c.run(b.ClearTableStyle, void 0), d.value = !1;
    }
    function Q(N) {
      s = !1, setTimeout(() => {
        s || (d.value = !1);
      }, 200);
    }
    return (N, U) => {
      const J = H("n-icon"), de = H("n-button");
      return _(), x("div", _i, [
        C("div", yi, [
          (_(!0), x(re, null, se(I.value, (W) => (_(), x("button", {
            key: W.id,
            type: "button",
            class: ee(["table-style-tile", { active: w.value === W.id }]),
            disabled: !u.value,
            title: r(W),
            onClick: (ne) => R(W.id)
          }, [
            W.image ? (_(), x("img", {
              key: 0,
              src: W.image,
              alt: W.name,
              class: "table-style-image"
            }, null, 8, Ci)) : (_(), x("div", ki)),
            C("span", $i, P(r(W)), 1)
          ], 10, wi))), 128)),
          e(t(Ae), {
            show: d.value,
            trigger: "manual",
            placement: "bottom-end",
            space: 4,
            "onUpdate:show": D,
            onClickoutside: Q
          }, {
            trigger: m(() => [
              e(de, {
                class: "table-gallery-trigger",
                disabled: !u.value,
                title: N.$t("toolbar.table.tableStyleGallery"),
                onClick: U[0] || (U[0] = (W) => d.value = !d.value)
              }, {
                icon: m(() => [
                  e(J, { size: "14" }, {
                    default: m(() => [
                      e(t(ue))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["disabled", "title"])
            ]),
            default: m(() => [
              C("div", {
                class: "table-style-gallery",
                onClick: U[1] || (U[1] = xe(() => {
                }, ["stop"]))
              }, [
                C("div", Si, [
                  C("div", xi, [
                    C("h4", Ti, P(N.$t("toolbar.table.plainTables")), 1),
                    C("div", Ii, [
                      (_(!0), x(re, null, se(T.value, (W) => (_(), x("button", {
                        key: W.id,
                        type: "button",
                        class: ee(["table-style-tile table-gallery-tile", { active: w.value === W.id }]),
                        title: r(W),
                        onClick: (ne) => R(W.id)
                      }, [
                        W.image ? (_(), x("img", {
                          key: 0,
                          src: W.image,
                          alt: W.name,
                          class: "table-style-image"
                        }, null, 8, Ai)) : (_(), x("div", Fi)),
                        C("span", Ri, P(r(W)), 1)
                      ], 10, Pi))), 128))
                    ])
                  ]),
                  C("div", Oi, [
                    C("h4", Ni, P(N.$t("toolbar.table.gridTables")), 1),
                    C("div", Bi, [
                      (_(!0), x(re, null, se($.value, (W) => (_(), x("button", {
                        key: W.id,
                        type: "button",
                        class: ee(["table-style-tile table-gallery-tile", { active: w.value === W.id }]),
                        title: r(W),
                        onClick: (ne) => R(W.id)
                      }, [
                        W.image ? (_(), x("img", {
                          key: 0,
                          src: W.image,
                          alt: W.name,
                          class: "table-style-image"
                        }, null, 8, Mi)) : (_(), x("div", Ei)),
                        C("span", Di, P(r(W)), 1)
                      ], 10, Hi))), 128))
                    ])
                  ]),
                  C("div", zi, [
                    C("h4", Li, P(N.$t("toolbar.table.listTables")), 1),
                    C("div", Vi, [
                      (_(!0), x(re, null, se(O.value, (W) => (_(), x("button", {
                        key: W.id,
                        type: "button",
                        class: ee(["table-style-tile table-gallery-tile", { active: w.value === W.id }]),
                        title: r(W),
                        onClick: (ne) => R(W.id)
                      }, [
                        W.image ? (_(), x("img", {
                          key: 0,
                          src: W.image,
                          alt: W.name,
                          class: "table-style-image"
                        }, null, 8, Gi)) : (_(), x("div", Wi)),
                        C("span", ji, P(r(W)), 1)
                      ], 10, Ui))), 128))
                    ])
                  ])
                ]),
                C("button", {
                  type: "button",
                  class: "clear-table-style",
                  onClick: A
                }, [
                  e(J, { size: "16" }, {
                    default: m(() => [
                      e(t(_o))
                    ]),
                    _: 1
                  }),
                  C("span", null, P(N.$t("toolbar.table.clearTableStyle")), 1)
                ])
              ])
            ]),
            _: 1
          }, 8, ["show"])
        ])
      ]);
    };
  }
}), Ki = /* @__PURE__ */ j(Yi, [["__scopeId", "data-v-73000da2"]]), qi = { style: { display: "flex", gap: "8px" } }, Xi = /* @__PURE__ */ B({
  __name: "TableClearStyleBtn",
  setup(i) {
    return (a, o) => (_(), x("div", qi, [
      e(te, {
        cmd: t(b).ClearTableStyle,
        label: a.$t("toolbar.table.clearTableStyle"),
        "icon-name": "Ribbon_Word_form_clear_24__clip_cell"
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), Ji = { style: { display: "flex", gap: "8px" } }, Zr = /* @__PURE__ */ B({
  __name: "TableStyleBarGroup",
  setup(i) {
    return (a, o) => (_(), x("div", Ji, [
      e(fi),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(Ki),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(vi),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(Xi),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      })
    ]));
  }
}), Qi = /* @__PURE__ */ B({
  __name: "TableDeleteButton",
  setup(i) {
    const a = E(Pe, null), o = E(V);
    L();
    const { t: l } = K();
    function r(p, d) {
      return () => ie(X, { size: 16, x: p, y: d, source: G.image, imageWidth: G.width });
    }
    const n = {
      cell: {
        label: `${l("toolbar.table.delete.cell")}`,
        key: "cell",
        icon: r(-1168, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            var p = new Event(b.TableDeleteOperations);
            ((a == null ? void 0 : a.eventTarget) ?? window).dispatchEvent(p);
          }
        }
      },
      column: {
        label: `${l("toolbar.table.delete.column")}`,
        key: "column",
        icon: r(-1360, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            o.run(b.TableDeleteOperations, { value: { cmd: "deleteColumns" } });
          }
        }
      },
      row: {
        label: `${l("toolbar.table.delete.row")}`,
        key: "row",
        icon: r(-1376, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            o.run(b.TableDeleteOperations, { value: { cmd: "deleteRows" } });
          }
        }
      },
      table: {
        label: `${l("toolbar.table.delete.table")}`,
        key: "table",
        icon: r(-1184, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            o.run(b.TableDeleteOperations, { value: { cmd: "deleteTable" } });
          }
        }
      }
    }, c = F(Object.values(n));
    return (p, d) => (_(), z(Ne, {
      cmd: t(b).TableDeleteOperations,
      x: -1184,
      y: -56,
      tooltip: p.$t("toolbar.table.delete.title"),
      menuItems: c.value,
      label: p.$t("toolbar.table.delete.title")
    }, null, 8, ["cmd", "tooltip", "menuItems", "label"]));
  }
}), Zi = /* @__PURE__ */ j(Qi, [["__scopeId", "data-v-9292fcb7"]]), er = /* @__PURE__ */ B({
  __name: "TableInsertButton",
  setup(i) {
    const a = E(Pe, null), o = E(V);
    L();
    const { t: l } = K();
    function r(p, d) {
      return () => ie(X, { size: 16, x: p, y: d, source: G.image, imageWidth: G.width });
    }
    const n = {
      above: {
        label: `${l("toolbar.table.insert.above")}`,
        key: "row",
        icon: r(-1440, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            o.run(b.TableInsertOperations, { value: { cmd: "above" } });
          }
        }
      },
      below: {
        label: `${l("toolbar.table.insert.below")}`,
        key: "row",
        icon: r(-1456, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            o.run(b.TableInsertOperations, { value: { cmd: "below" } });
          }
        }
      },
      left: {
        label: `${l("toolbar.table.insert.left")}`,
        key: "row",
        icon: r(-1392, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            o.run(b.TableInsertOperations, { value: { cmd: "left" } });
          }
        }
      },
      right: {
        label: `${l("toolbar.table.insert.right")}`,
        key: "row",
        icon: r(-1408, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            o.run(b.TableInsertOperations, { value: { cmd: "right" } });
          }
        }
      },
      insertCells: {
        label: `${l("toolbar.table.insert.insertCells")}`,
        key: "row",
        icon: r(-1424, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            var p = new Event(b.TableInsertOperations);
            ((a == null ? void 0 : a.eventTarget) ?? window).dispatchEvent(p);
          }
        }
      }
    }, c = F(Object.values(n));
    return (p, d) => (_(), z(Ne, {
      cmd: t(b).TableInsertOperations,
      x: -1200,
      y: -56,
      tooltip: p.$t("toolbar.table.insert.title"),
      menuItems: c.value,
      label: p.$t("toolbar.table.insert.title")
    }, null, 8, ["cmd", "tooltip", "menuItems", "label"]));
  }
}), tr = /* @__PURE__ */ j(er, [["__scopeId", "data-v-256b074b"]]), or = /* @__PURE__ */ B({
  __name: "SplitTableButton",
  setup(i) {
    var h, v;
    const a = E(V), o = L(), { t: l } = K(), r = f(() => o == null ? void 0 : o.getters["command/enabledList"](b.SplitTable));
    function n(g, s) {
      return () => ie(X, { size: 16, x: g, y: s, source: G.image, imageWidth: G.width });
    }
    const c = {
      splitTableWithRow: {
        label: `${l("toolbar.table.splitTable.row")}`,
        key: "row",
        disabled: !((h = r.value) != null && h.splitTableWithRow),
        icon: n(-1216, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            a.run(b.SplitTable, { value: "row" });
          }
        }
      },
      splitTableWithCol: {
        label: `${l("toolbar.table.splitTable.col")}`,
        key: "col",
        disabled: !((v = r.value) != null && v.splitTableWithCol),
        icon: n(-1232, -56),
        noTrigger: !0,
        props: {
          onClick: () => {
            a.run(b.SplitTable, { value: "col" });
          }
        }
      }
    }, p = F(Object.values(c));
    ce(r, (g) => {
      for (let s in g) {
        let u = s;
        d(c[u]) && (c[u].disabled = !g[s]);
      }
      p.value = Object.values(c);
    }, { immediate: !0 });
    function d(g) {
      return g.disabled !== void 0;
    }
    return (g, s) => (_(), z(Ne, {
      cmd: t(b).SplitTable,
      x: -1216,
      y: -56,
      tooltip: g.$t("toolbar.table.splitTable.title"),
      menuItems: p.value,
      label: g.$t("toolbar.table.splitTable.title")
    }, null, 8, ["cmd", "tooltip", "menuItems", "label"]));
  }
}), lr = /* @__PURE__ */ j(or, [["__scopeId", "data-v-80b0e79f"]]), ar = /* @__PURE__ */ B({
  __name: "SplitCellsButton",
  setup(i) {
    const a = L(), o = E(Pe, null), l = E(V), r = f(() => a == null ? void 0 : a.getters["command/can"](b.SplitCells));
    function n() {
      var c = new Event(b.SplitCells);
      ((o == null ? void 0 : o.eventTarget) ?? window).dispatchEvent(c), l.api.focusEditor();
    }
    return (c, p) => (_(), x("div", null, [
      e(Wt, {
        label: c.$t("toolbar.table.splitCells"),
        "resource-image": t(G).image,
        "button-height": 24,
        "button-width": 90,
        showArrow: !1,
        x: -1248,
        y: -56,
        tooltip: c.$t("toolbar.table.splitCells"),
        show: !0,
        disabled: !r.value,
        cmd: t(b).SplitCells,
        "image-width": t(G).width,
        onClick: p[0] || (p[0] = (d) => n())
      }, null, 8, ["label", "resource-image", "tooltip", "disabled", "cmd", "image-width"])
    ]));
  }
}), nr = { style: { display: "flex", gap: "8px" } }, ir = /* @__PURE__ */ B({
  __name: "AutoFitButton",
  setup(i) {
    L();
    const { t: a } = K();
    function o(r, n) {
      return () => ie(X, { size: 16, x: r, y: n, source: G.image, imageWidth: G.width });
    }
    const l = F([
      {
        label: `${a("toolbar.table.autoFit.windows")}`,
        key: "windows",
        disabled: !1,
        icon: o(-1552, -56)
      },
      {
        label: `${a("toolbar.table.autoFit.contents")}`,
        key: "contents",
        disabled: !1,
        icon: o(-1568, -56)
      },
      {
        label: `${a("toolbar.table.autoFit.fixedColumnWidth")}`,
        key: "fixedColumnWidth",
        disabled: !1,
        icon: o(-1584, -56)
      },
      {
        label: `${a("toolbar.table.autoFit.distributeRows")}`,
        key: "distributeRows",
        disabled: !1,
        icon: o(-1600, -56)
      },
      {
        label: `${a("toolbar.table.autoFit.distributeCols")}`,
        key: "distributeCols",
        disabled: !1,
        icon: o(-1616, -56)
      }
    ]);
    return (r, n) => (_(), x("div", nr, [
      e(we, {
        cmd: t(b).AutoFit,
        label: r.$t("toolbar.table.autoFit.title"),
        "icon-name": "Ribbon_Word_form_autofit_24__clip_cell",
        "dropdown-options": l.value
      }, null, 8, ["cmd", "label", "dropdown-options"])
    ]));
  }
}), rr = { class: "icon-input-number" }, sr = /* @__PURE__ */ B({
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
  setup(i) {
    const { t: a } = K(), o = E(V), l = L(), r = i, n = f(() => l == null ? void 0 : l.getters["command/getVal"](r.cmd)), c = F(n.value), p = F(0);
    ce(() => n.value, (v) => {
      v != c.value && (p.value++, c.value = v);
    });
    function d() {
      h();
    }
    function h() {
      if (r.isInputCommand || c.value === null) {
        c.value === null && (c.value = n.value, p.value++);
        return;
      }
      o.run(r.cmd, { value: c.value });
    }
    return (v, g) => (_(), x("div", rr, [
      e(t(X), {
        name: i.iconName,
        size: i.iconSize,
        class: ee(["icon", { "icon-disabled": i.disabled }])
      }, null, 8, ["name", "size", "class"]),
      (_(), z(qe, {
        disabled: i.disabled,
        max: i.max,
        unit: v.$t("unit.cm"),
        precision: 2,
        step: 0.01,
        min: 0,
        modelValue: c.value,
        "onUpdate:modelValue": g[0] || (g[0] = (s) => c.value = s),
        key: p.value,
        onBlur: d
      }, null, 8, ["disabled", "max", "unit", "modelValue"]))
    ]));
  }
}), tt = /* @__PURE__ */ j(sr, [["__scopeId", "data-v-5f707cf6"]]), cr = { style: { display: "flex", gap: "8px" } }, dr = /* @__PURE__ */ B({
  __name: "TableLayoutLeftGroup",
  setup(i) {
    const a = L(), o = f(() => a == null ? void 0 : a.getters["command/active"](b.ShowTableDashedGrid)), l = f(() => a == null ? void 0 : a.getters["command/can"](b.CellHeight)), r = f(() => a == null ? void 0 : a.getters["command/can"](b.CellWidth));
    return (n, c) => {
      const p = H("n-space");
      return _(), x("div", cr, [
        e(te, {
          cmd: t(b).ShowTableDashedGrid,
          label: n.$t("toolbar.table.showTableDashedGrid"),
          active: o.value,
          "icon-name": "Ribbon_Word_form_Show_Grid_Guides_24__clip_cell"
        }, null, 8, ["cmd", "label", "active"]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(p, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: m(() => [
            e(Zi),
            e(tr)
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(te, {
          cmd: t(b).MergeCells,
          label: n.$t("toolbar.table.mergeCells"),
          "icon-name": "Ribbon_Word_form_Merge_Cells_24__clip_cell"
        }, null, 8, ["cmd", "label"]),
        e(p, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: m(() => [
            e(lr),
            e(ar)
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ir),
        e(p, {
          vertical: "",
          style: { gap: "4px", "margin-top": "5px" }
        }, {
          default: m(() => [
            e(tt, {
              cmd: t(b).CellHeight,
              "icon-name": "high_16",
              "is-input-command": !1,
              max: 55.88,
              disabled: !l.value
            }, null, 8, ["cmd", "disabled"]),
            e(tt, {
              cmd: t(b).CellWidth,
              "icon-name": "width_16",
              "is-input-command": !1,
              max: 55.88,
              disabled: !r.value
            }, null, 8, ["cmd", "disabled"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), ur = { class: "toolbar-group" }, mr = /* @__PURE__ */ B({
  __name: "TableTextStyleGroup",
  setup(i) {
    const a = F([]), o = Pt("docx", It);
    E(V);
    const { t: l } = K();
    async function r() {
      (Ie == null || Ie.length == 0) && await Ft(), Ie && Ie.length !== a.value.length && (a.value = Ie.map(({ fullName: n }) => ({
        label: n,
        value: n
      })));
    }
    return (n, c) => {
      const p = H("n-space");
      return _(), x("div", ur, [
        e(Ge, {
          command: t(Re).Font,
          tooltip: n.$t("panels.fontSettings.title")
        }, {
          default: m(() => [
            e(p, { vertical: "" }, {
              default: m(() => [
                e(p, null, {
                  default: m(() => [
                    C("span", { onClick: r }, [
                      e(Xe, {
                        cmd: t(b).FontName,
                        options: a.value,
                        width: 140,
                        type: "font"
                      }, null, 8, ["cmd", "options"])
                    ]),
                    e(Xe, {
                      cmd: t(b).FontSize,
                      options: t(o),
                      width: 70,
                      menuWidth: 40,
                      "validate-input": t(At)
                    }, null, 8, ["cmd", "options", "validate-input"])
                  ]),
                  _: 1
                }),
                e(p, null, {
                  default: m(() => [
                    e(pe, {
                      cmd: t(b).Bold,
                      "icon-name": "Ribbon_word_bold_16__clip_cell",
                      tooltip: n.$t("toolbar.start.bold"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pe, {
                      cmd: t(b).Italic,
                      "icon-name": "Ribbon_word_Italic_16__clip_cell",
                      tooltip: n.$t("toolbar.start.italic"),
                      class: "global-small-icon-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(Lt),
                    e(Vt, {
                      cmd: t(b).TextHighlight,
                      "icon-name": "textHighlightFill_16",
                      noColorIconName: "textHighlightNoFill_16",
                      tooltip: n.$t("toolbar.start.textHighlight.title"),
                      "show-fill": !0,
                      class: "global-small-icon-dropdown-button"
                    }, null, 8, ["cmd", "tooltip"]),
                    e(pt, {
                      cmd: t(b).FontColor,
                      "show-auto": !0,
                      "icon-name": "fontColor_16",
                      tooltip: n.$t("toolbar.start.fontClolor"),
                      class: "global-small-icon-dropdown-button"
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
}), pr = /* @__PURE__ */ j(mr, [["__scopeId", "data-v-f67f1231"]]), br = /* @__PURE__ */ B({
  __name: "CellAlignVerticalGroup",
  props: {
    cmd: {}
  },
  setup(i) {
    const a = L(), o = i, l = f(() => a == null ? void 0 : a.getters["command/can"](o.cmd)), r = f(() => a == null ? void 0 : a.getters["command/getVal"](o.cmd)), n = E(V);
    function c(p) {
      const d = { value: p };
      n.run(o.cmd, d);
    }
    return (p, d) => {
      const h = H("n-space");
      return _(), z(h, null, {
        default: m(() => [
          e(t(ye), {
            active: r.value === "top",
            disabled: !l.value,
            onClick: d[0] || (d[0] = (v) => c("top")),
            "resource-image": t(G).image,
            x: -1296,
            y: -56,
            tooltip: p.$t("toolbar.table.align.top"),
            "image-width": t(G).width,
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "resource-image", "tooltip", "image-width"]),
          e(t(ye), {
            active: r.value === "center",
            disabled: !l.value,
            onClick: d[1] || (d[1] = (v) => c("center")),
            "resource-image": t(G).image,
            x: -1312,
            y: -56,
            tooltip: p.$t("toolbar.table.align.center"),
            "image-width": t(G).width,
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "resource-image", "tooltip", "image-width"]),
          e(t(ye), {
            active: r.value === "bottom",
            disabled: !l.value,
            onClick: d[2] || (d[2] = (v) => c("bottom")),
            "resource-image": t(G).image,
            x: -1328,
            y: -56,
            tooltip: p.$t("toolbar.table.align.bottom"),
            "image-width": t(G).width,
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "resource-image", "tooltip", "image-width"])
        ]),
        _: 1
      });
    };
  }
}), vr = /* @__PURE__ */ B({
  __name: "CellAlignHorizontalGroup",
  props: {
    cmd: {},
    type: {}
  },
  setup(i) {
    const a = L(), o = i, l = f(() => a == null ? void 0 : a.getters["command/can"](o.cmd)), r = f(() => a == null ? void 0 : a.getters["command/getVal"](o.cmd)), n = E(V);
    function c(p) {
      const d = { value: p, type: o.type };
      n.run(o.cmd, d);
    }
    return (p, d) => {
      const h = H("n-space");
      return _(), z(h, null, {
        default: m(() => [
          e(t(ye), {
            active: r.value === "left" || r.value === "justify",
            disabled: !l.value,
            onClick: d[0] || (d[0] = (v) => c("left")),
            "icon-name": "Ribbon_word_align_left_16__clip_cell",
            tooltip: p.$t("toolbar.start.horizontalAlignLeft"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(t(ye), {
            active: r.value === "center",
            disabled: !l.value,
            onClick: d[1] || (d[1] = (v) => c("center")),
            "icon-name": "Ribbon_word_center_16__clip_cell",
            tooltip: p.$t("toolbar.start.horizontalAlignCenter"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(t(ye), {
            active: r.value === "right",
            disabled: !l.value,
            onClick: d[2] || (d[2] = (v) => c("right")),
            "icon-name": "Ribbon_word_align_right_16__clip_cell",
            tooltip: p.$t("toolbar.start.horizontalAlignRight"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])
        ]),
        _: 1
      });
    };
  }
}), gr = { style: { display: "flex", gap: "8px" } }, hr = /* @__PURE__ */ B({
  __name: "TableSelectButton",
  setup(i) {
    L();
    const { t: a } = K();
    function o(r, n) {
      return () => ie(X, { size: 16, x: r, y: n, source: G.image, imageWidth: G.width });
    }
    const l = F([
      {
        label: `${a("toolbar.table.select.cell")}`,
        key: "cell",
        disabled: !1,
        icon: o(-1472, -56)
      },
      {
        label: `${a("toolbar.table.select.column")}`,
        key: "column",
        disabled: !1,
        icon: o(-1488, -56)
      },
      {
        label: `${a("toolbar.table.select.row")}`,
        key: "row",
        disabled: !1,
        icon: o(-1504, -56)
      },
      {
        label: `${a("toolbar.table.select.table")}`,
        key: "table",
        disabled: !1,
        icon: o(-1520, -56)
      }
    ]);
    return (r, n) => (_(), x("div", gr, [
      e(we, {
        cmd: t(b).TableSelect,
        label: r.$t("toolbar.table.select.title"),
        "icon-name": "Ribbon_Word_form_selected_24__clip_cell",
        "dropdown-options": l.value
      }, null, 8, ["cmd", "label", "dropdown-options"])
    ]));
  }
}), fr = { style: { display: "flex", gap: "8px" } }, es = /* @__PURE__ */ B({
  __name: "TableLayoutBarGroup",
  setup(i) {
    const { t: a } = K();
    return (o, l) => {
      const r = H("n-space");
      return _(), x("div", fr, [
        e(dr),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(pr),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(r, { vertical: "" }, {
          default: m(() => [
            e(br, {
              cmd: t(b).CellAlignVertical
            }, null, 8, ["cmd"]),
            e(vr, {
              cmd: t(b).ParaAlignHorizontal,
              type: "table"
            }, null, 8, ["cmd"])
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(te, {
          cmd: t(b).OpenCellMarginsSettingsPanel,
          label: o.$t("toolbar.table.cellMarginsSettings"),
          "icon-name": "Ribbon_Word_form_Cell_Margins_24__clip_cell"
        }, null, 8, ["cmd", "label"]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(hr)
      ]);
    };
  }
}), _r = /* @__PURE__ */ B({
  __name: "EditShape",
  setup(i) {
    const a = L(), o = E(V), { t: l } = K(), r = f(() => a == null ? void 0 : a.getters["command/shapeList"]), n = F(!1);
    ce(n, (g) => {
      g && o.run(b.GetShapeTypeList, void 0);
    });
    const c = F([
      {
        label: `${l("toolbar.shapeToolbar.editShape.changeShape")}`,
        key: "changeShape",
        disabled: !1,
        icon: Z("editPoints_16"),
        children: [
          {
            key: "insertShape",
            type: "render",
            render: d
          }
        ]
      }
      // {
      //     label: `${t('toolbar.shapeToolbar.editShape.editVertex')}`,
      //     key: "editVertex",
      //     disabled: false,
      //     icon: renderIcon("ppt_drawing_tools_edit_dian_16__clip_cell")
      // },
    ]);
    function p(g) {
      o.run(b.ShapeEditVertex, void 0), n.value = !1;
    }
    function d() {
      return ie("div", { class: "shape-panel-title", style: "width:400px;font-size:12px;" }, [
        ie(io, { maxHeight: 400 }, {
          default: () => [
            ie("div", { class: "global-basic-display-text panel-title shape-panel-title preset-title" }, l("toolbar.insert.shapes.title")),
            r.value.filter((g) => {
              var s;
              return ((s = g.elements) == null ? void 0 : s.length) > 0 && g.group !== yt.Lines && g.group !== yt.Action;
            }).map((g) => ie("div", { class: "shape-lines-container", style: "margin:2px 0px" }, [
              ie("div", { style: "display:flex;align-items:center;margin:2px 0px" }, [
                ie("span", {}, g.UIName),
                ie(Y, { vertical: !1, style: "flex-grow: 1", margin: "0px 8px" })
              ]),
              ie("div", { style: "display:flex;flex-wrap: wrap;gap: 2px;" }, g.elements.filter((s) => s.presetType !== "text" && s.presetType !== "vertText").map((s) => ie(_e, {}, {
                trigger: () => ie(
                  "div",
                  { class: "icon-style" },
                  ie(X, { scope: "common", name: h(s, g), size: 16, onClick: () => v(s) })
                ),
                default: () => s.UIName
              })))
            ]))
          ]
        })
      ]);
    }
    function h(g, s) {
      var w;
      let u = s.group;
      return u = ((w = u.match(/\S+/g)) == null ? void 0 : w.map((y) => y[0].toUpperCase() + y.slice(1)).join("")) + "", u = u[0].toLowerCase() + u.slice(1), u + "--" + g.id;
    }
    function v(g) {
      o.run(b.ShapeEditShape, { value: JSON.parse(JSON.stringify({ ...g })) }), n.value = !1;
    }
    return (g, s) => (_(), z(we, {
      cmd: t(b).ShapeEditShape,
      label: g.$t("toolbar.shapeToolbar.editShape.name"),
      "icon-name": "editShape_24",
      "command-handler": p,
      dropdownOptions: c.value,
      modelValue: n.value,
      "onUpdate:modelValue": s[0] || (s[0] = (u) => n.value = u)
    }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]));
  }
}), yr = {
  key: 0,
  class: "global-basic-display-text label-text"
}, wr = { class: "global-basic-display-text label-text" }, Cr = /* @__PURE__ */ B({
  __name: "SmallIconDropDown",
  props: /* @__PURE__ */ De({
    cmd: {},
    label: {},
    iconName: {},
    tooltip: {},
    showArrow: { type: Boolean, default: !0 },
    buttonHeight: { default: 25 },
    padding: { default: 0 },
    menuItems: {},
    disabled: { type: Boolean },
    useDisabled: { type: Boolean, default: !1 },
    isActiveOption: { type: Boolean },
    getValueCommand: {},
    marginRight: { default: 5 },
    paramBool: { type: Boolean, default: !0 }
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ De(["update:show"], ["update:modelValue"]),
  setup(i, { emit: a }) {
    const o = L(), l = Ue(i, "modelValue"), r = f(() => o == null ? void 0 : o.getters["command/can"](n.cmd)), n = i, c = f(() => ({ name: n.iconName })), p = {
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
    }, d = E(V), h = f(() => o == null ? void 0 : o.getters["command/getVal"](n.cmd)), v = Zt(f(() => n.menuItems), l, h), g = f(() => n.isActiveOption ? eo(n.menuItems, h, n.isActiveOption) : ({ node: w, option: y }) => w);
    ce(() => l.value, (w) => {
      !n.isActiveOption || !n.getValueCommand || w && d.run(n.getValueCommand, { value: void 0 });
    });
    function s(w, y) {
      if (y.noTrigger) return;
      const k = n.paramBool ? { value: { value: w, ...y.param ?? {} } } : { value: w };
      d.run(n.cmd, k);
    }
    function u(w) {
      l.value = w;
    }
    return (w, y) => {
      const k = H("n-icon"), T = H("n-button"), $ = H("n-dropdown"), O = H("n-config-provider");
      return _(), z(O, { "theme-overrides": p }, {
        default: m(() => [
          i.tooltip ? (_(), z(t(_e), { key: 0 }, {
            trigger: m(() => [
              C("div", null, [
                e($, {
                  trigger: "click",
                  size: "small",
                  options: t(v),
                  onSelect: s,
                  "render-option": g.value,
                  "on-update:show": u
                }, {
                  default: m(() => [
                    e(T, {
                      class: "small-icon-btn button-content",
                      disabled: i.useDisabled ? i.disabled : !r.value,
                      style: le({ width: "100%", height: i.buttonHeight + "px", padding: i.padding + "px" })
                    }, {
                      default: m(() => [
                        e(t(X), Te(c.value, {
                          size: 16,
                          style: { marginRight: i.marginRight + "px" }
                        }), null, 16, ["style"]),
                        i.label ? (_(), x("span", yr, P(i.label), 1)) : ge("", !0),
                        i.showArrow ? (_(), z(k, {
                          key: 1,
                          size: "12",
                          style: { "margin-left": "2px" },
                          class: ee(l.value ? "rotate-180" : "")
                        }, {
                          default: m(() => [
                            e(t(ue))
                          ]),
                          _: 1
                        }, 8, ["class"])) : ge("", !0)
                      ]),
                      _: 1
                    }, 8, ["disabled", "style"])
                  ]),
                  _: 1
                }, 8, ["options", "render-option"])
              ])
            ]),
            default: m(() => [
              ae(" " + P(i.tooltip), 1)
            ]),
            _: 1
          })) : (_(), z($, {
            key: 1,
            trigger: "click",
            size: "small",
            options: t(v),
            onSelect: s,
            "render-option": g.value,
            "on-update:show": u
          }, {
            default: m(() => [
              e(T, {
                class: "small-icon-btn button-content",
                disabled: i.useDisabled ? i.disabled : !r.value,
                style: le({ width: "100%", height: i.buttonHeight + "px", padding: i.padding + "px" })
              }, {
                default: m(() => [
                  e(t(X), Te(c.value, {
                    size: 16,
                    style: { "margin-right": "5px" }
                  }), null, 16),
                  C("span", wr, P(i.label), 1),
                  i.showArrow ? (_(), z(k, {
                    key: 0,
                    size: "12",
                    style: { "margin-left": "2px" },
                    class: ee(l.value ? "rotate-180" : "")
                  }, {
                    default: m(() => [
                      e(t(ue))
                    ]),
                    _: 1
                  }, 8, ["class"])) : ge("", !0)
                ]),
                _: 1
              }, 8, ["disabled", "style"])
            ]),
            _: 1
          }, 8, ["options", "render-option"]))
        ]),
        _: 1
      });
    };
  }
}), Ke = /* @__PURE__ */ j(Cr, [["__scopeId", "data-v-52267700"]]), kr = /* @__PURE__ */ B({
  __name: "CommandBigFillColor",
  props: {
    cmd: {},
    label: {},
    tooltip: {},
    showFill: { type: Boolean },
    defaultColor: {},
    iconName: {},
    noFillIconName: {},
    noneColorTitle: {},
    showAuto: { type: Boolean }
  },
  setup(i) {
    const a = L(), o = E(V), { standardColors: l, themeColors: r, ensureLoaded: n } = at(), c = F(!1), p = f(() => a == null ? void 0 : a.getters["command/can"](h.cmd)), d = F(!1), h = i, v = f(() => a == null ? void 0 : a.getters["file/recentColors"](h.cmd)), g = h.cmd ? f(() => a == null ? void 0 : a.getters["command/getVal"](h.cmd)) : f(() => h.defaultColor || ""), s = f(() => Ve(g.value)), u = F(void 0), w = f(() => {
      let $ = s.value || void 0;
      return h.showFill && $ == null ? d.value = !0 : d.value = !1, $ || "#000";
    });
    function y($) {
      const O = { value: $ };
      o.run(h.cmd, O), a.commit("file/addRecentColors", { cmd: h.cmd, recentColor: $ });
    }
    function k($) {
      c.value = $, g.value && g.value.args.length > 0 ? u.value = {
        colorType: g.value.type,
        args: g.value.args
      } : h.showAuto ? u.value = { colorType: Ot.AUTO, args: [] } : u.value = void 0, $ && n();
    }
    function T() {
      o.run(h.cmd, { value: "noFill" }), d.value = !0;
    }
    return ($, O) => (_(), z(t(nt), {
      val: s.value,
      "standard-colors": t(l),
      "theme-colors": t(r),
      "recent-colors": v.value,
      showFill: i.showFill,
      onSelect: y,
      onShow: k,
      noneColorTitle: i.noneColorTitle,
      onClearFill: T,
      "show-auto": i.showAuto,
      "selected-color-pos": u.value
    }, {
      default: m(() => [
        e(Dt, {
          "icon-name": i.iconName,
          label: i.label,
          color: i.showFill ? w.value || "" : w.value || "rgb(0, 0, 0)",
          "no-fill-icon-name": i.noFillIconName,
          tooltip: i.tooltip,
          showArrow: !0,
          onClick: O[0] || (O[0] = xe(() => {
          }, ["stop"])),
          disabled: !p.value,
          noFill: d.value
        }, null, 8, ["icon-name", "label", "color", "no-fill-icon-name", "tooltip", "disabled", "noFill"])
      ]),
      _: 1
    }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "showFill", "noneColorTitle", "show-auto", "selected-color-pos"]));
  }
}), ct = /* @__PURE__ */ j(kr, [["__scopeId", "data-v-f774b06f"]]), $r = /* @__PURE__ */ B({
  __name: "WarpSetting",
  setup(i) {
    const { t: a } = K(), o = L(), l = E(V), r = f(
      () => {
        var d;
        return (d = o.getters["command/shapeLayoutData"]) == null ? void 0 : d.wrapping.wrapType;
      }
    );
    function n(d) {
      return {
        style: {
          backgroundColor: r.value === d ? "#E6E9F0" : ""
        }
      };
    }
    const c = f(() => [
      {
        label: a("rightPanel.warpType.inline"),
        key: me.Inline,
        icon: Z("inLineWithText_16"),
        props: n(me.Inline)
      },
      {
        type: "divider",
        key: "inline-divider"
      },
      {
        label: a("rightPanel.warpType.square"),
        key: me.Square,
        icon: Z("squareWrap_16"),
        props: n(me.Square)
      },
      {
        label: a("rightPanel.warpType.tight"),
        key: me.Tight,
        icon: Z("tightWrap_16"),
        props: n(me.Tight)
      },
      {
        label: a("rightPanel.warpType.through"),
        key: me.Through,
        icon: Z("throughWrap_16"),
        props: n(me.Through)
      },
      {
        label: a("rightPanel.warpType.topAndBottom"),
        key: me.TopAndBottom,
        icon: Z("topAndBottomWrap_16"),
        props: n(me.TopAndBottom)
      },
      {
        type: "divider",
        key: "floating-divider"
      },
      {
        label: a("rightPanel.warpType.behindText"),
        key: me.BehindText,
        icon: Z("behindText_16"),
        props: n(me.BehindText)
      },
      {
        label: a("rightPanel.warpType.inFrontOfText"),
        key: me.InFrontOfText,
        icon: Z("inFrontOfText_16"),
        props: n(me.InFrontOfText)
      }
    ]);
    function p(d) {
      d != null && d.value && l.run(b.RightShapeSetWrapping, {
        value: {
          wrapType: d.value
        }
      });
    }
    return (d, h) => (_(), z(we, {
      cmd: t(b).RightShapeSetWrapping,
      label: d.$t("rightPanel.wrapText"),
      "icon-name": "textWrapping_24",
      "dropdown-options": c.value,
      "command-handler": p
    }, null, 8, ["cmd", "label", "dropdown-options"]));
  }
}), Sr = { style: { display: "flex" } }, xr = { class: "toolbar-group" }, Tr = /* @__PURE__ */ B({
  __name: "ShapeToolGroup",
  setup(i) {
    const a = L(), o = E(V), l = f(() => a == null ? void 0 : a.getters["command/groupState"]), r = f(() => a == null ? void 0 : a.getters["command/shapeAlign"]), n = f(() => a == null ? void 0 : a.getters["command/alignTarget"]), c = F(null), p = f(() => a.getters["command/active"](b.FormatPainter)), d = f(() => a == null ? void 0 : a.getters["command/can"](b.ShapeRotate)), h = f(() => a.getters["command/formatPaintEndabled"]), { t: v } = K();
    to(c);
    const g = f(() => [
      {
        label: `${v("toolbar.shapeToolbar.group.group")}`,
        key: "group",
        disabled: !(l.value === je.GROUP || l.value === je.GROUP_OR_UNGROUP),
        icon: q("group_16")
      },
      {
        label: `${v("toolbar.shapeToolbar.group.ungroup")}`,
        key: "ungroup",
        disabled: !(l.value === je.UNGROUP || l.value === je.GROUP_OR_UNGROUP),
        icon: q("ungroup_16")
      }
    ]), s = F([
      {
        label: `${v("toolbar.shapeToolbar.rotate.rotateLeft90")}`,
        key: "270",
        disabled: !1,
        icon: q("rotateLeft90_16")
      },
      {
        label: `${v("toolbar.shapeToolbar.rotate.rotateRight90")}`,
        key: "90",
        disabled: !1,
        icon: q("rotateRight90_16")
      },
      {
        label: `${v("toolbar.shapeToolbar.rotate.horizontal")}`,
        key: "flipH",
        disabled: !1,
        icon: q("flipHorizontal_16", 16)
      },
      {
        label: `${v("toolbar.shapeToolbar.rotate.vertical")}`,
        key: "flipV",
        disabled: !1,
        icon: q("flipVertical_16", 16)
      }
    ]), u = F([
      {
        label: `${v("toolbar.shapeToolbar.bringToFront.bringForward")}`,
        key: "up",
        disabled: !1,
        icon: q("bringForward_16")
      },
      {
        label: `${v("toolbar.shapeToolbar.bringToFront.bringToFront")}`,
        key: "front",
        disabled: !1,
        icon: q("bringToFront_16")
      },
      {
        label: `${v("rightPanel.warpType.inFrontOfText")}`,
        key: "inFrontOfText",
        disabled: !1,
        icon: q("inFrontOfText_16"),
        noTrigger: !0,
        props: {
          onClick: () => y(me.InFrontOfText)
        }
      }
    ]), w = F([
      {
        label: `${v("toolbar.shapeToolbar.sendBackward.sendBackward")}`,
        key: "down",
        disabled: !1,
        icon: q("sendBackward_16")
      },
      {
        label: `${v("toolbar.shapeToolbar.sendBackward.sendToBack")}`,
        key: "behind",
        disabled: !1,
        icon: q("sendToBack_16")
      },
      {
        label: `${v("rightPanel.warpType.behindText")}`,
        key: "behindText",
        disabled: !1,
        icon: q("behindText_16"),
        noTrigger: !0,
        props: {
          onClick: () => y(me.BehindText)
        }
      }
    ]);
    function y(A) {
      o.run(b.RightShapeSetWrapping, {
        value: {
          wrapType: A
        }
      });
    }
    const k = f(
      () => n.value === "alignSlide" ? "page" : n.value
    );
    function T(A) {
      return {
        style: {
          backgroundColor: k.value === A ? "#E6E9F0" : ""
        },
        onClick: () => I(A)
      };
    }
    const $ = f(() => [
      {
        label: `${v("toolbar.shapeToolbar.align.objectGroup")}`,
        key: "objectGroup",
        icon: q("relativeToObjectGroup_16"),
        noTrigger: !0,
        props: T("objectGroup")
      },
      {
        label: `${v("toolbar.shapeToolbar.align.page")}`,
        key: "page",
        icon: q("relativeToSlide_16"),
        noTrigger: !0,
        props: T("page")
      },
      {
        label: `${v("toolbar.shapeToolbar.align.nextObject")}`,
        key: "nextObject",
        icon: q("relativeToLastSelectedObject_16"),
        noTrigger: !0,
        props: T("nextObject")
      }
    ]), O = f(
      () => $.value.find((A) => A.key === k.value) ?? $.value[1]
    );
    function I(A) {
      a.commit("command/setAlignTarget", A), a.commit("command/setChangeAlignTarget", !0);
    }
    const S = f(() => [
      {
        label: O.value.label,
        key: "alignTarget",
        icon: O.value.icon,
        children: $.value,
        props: {
          style: {
            backgroundColor: "#E6E9F0"
          }
        }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.left")}`,
        key: "left",
        disabled: r.value === $e.SINGLE && n.value !== "page",
        icon: q("alignLeft_16"),
        noIcon: !1,
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.center")}`,
        key: "center",
        disabled: r.value === $e.SINGLE && n.value !== "page",
        noIcon: !1,
        icon: q("alignCenter_16"),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.right")}`,
        key: "right",
        disabled: r.value === $e.SINGLE && n.value !== "page",
        noIcon: !1,
        icon: q("alignRight_16"),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.top")}`,
        key: "top",
        disabled: r.value === $e.SINGLE && n.value !== "page",
        noIcon: !1,
        icon: q("alignTop_16", 16),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.middle")}`,
        key: "middle",
        disabled: r.value === $e.SINGLE && n.value !== "page",
        noIcon: !1,
        icon: q("alignMiddle_16", 16),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.bottom")}`,
        key: "bottom",
        disabled: r.value === $e.SINGLE && n.value !== "page",
        noIcon: !1,
        icon: q("alignBottom_16", 16),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.horizontal")}`,
        key: "horizontal",
        noIcon: !1,
        disabled: r.value !== $e.MULTIPLE && n.value !== "page",
        icon: q("distributeHorizontally_16", 16),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.vertical")}`,
        key: "vertical",
        noIcon: !1,
        disabled: r.value !== $e.MULTIPLE && n.value !== "page",
        icon: q("distributeVertically_16", 16),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.equalHeight")}`,
        key: "equalHeight",
        noIcon: !1,
        disabled: r.value === $e.SINGLE,
        icon: q("sameHeight_16", 16),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.equalWidth")}`,
        key: "equalWidth",
        noIcon: !1,
        disabled: r.value === $e.SINGLE,
        icon: q("sameWidth_16", 16),
        param: { target: n.value }
      },
      {
        label: `${v("toolbar.shapeToolbar.align.equalSize")}`,
        key: "equalSize",
        noIcon: !1,
        disabled: r.value === $e.SINGLE,
        icon: q("sameSize_16", 16),
        param: { target: n.value }
      }
    ]);
    function M(A, Q) {
      Q && A && o.run(Q, { value: A.value });
    }
    function D() {
      let A = p.value;
      o.run(b.FormatPainter, { value: { isLock: !1, isActive: !A } }), a.commit("command/setState", { cmd: b.FormatPainter, ui: { value: !A } });
    }
    function R() {
      a.commit("command/setState", { cmd: b.FormatPainter, ui: { value: !0 } }), o.run(b.FormatPainter, { value: { isLock: !0, isActive: !0 } });
    }
    return (A, Q) => {
      const N = H("n-space"), U = H("n-form");
      return _(), x("div", Sr, [
        e(te, {
          cmd: t(b).FormatPainter,
          label: A.$t("toolbar.shapeToolbar.formatPainter"),
          "icon-name": "formatPainter_24",
          disabled: !h.value,
          tooltip: A.$t("toolbar.shapeToolbar.formatPainter"),
          commandHandler: D,
          onDblclick: R
        }, null, 8, ["cmd", "label", "disabled", "tooltip"]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(Gt),
        e(Ut),
        e(_r),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(ct, {
          cmd: t(b).ShapeFill,
          "icon-name": "fill_24",
          label: A.$t("toolbar.shapeToolbar.fill.name"),
          tooltip: A.$t("toolbar.shapeToolbar.fill.name"),
          "no-fill-icon-name": "noFill_24",
          showFill: !0
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(ct, {
          cmd: t(b).ShapeStroke,
          "icon-name": "outlineFill_24",
          label: A.$t("toolbar.shapeToolbar.stroke"),
          tooltip: A.$t("toolbar.shapeToolbar.stroke"),
          showFill: !0,
          "no-fill-icon-name": "outlineNoFill_24",
          noneColorTitle: "colorPalette.noneBorderColor"
        }, null, 8, ["cmd", "label", "tooltip"]),
        e($r),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(we, {
          cmd: t(b).ShapeGroup,
          label: A.$t("toolbar.shapeToolbar.group.name"),
          "icon-name": "group_24",
          "command-handler": M,
          dropdownOptions: g.value,
          style: { "margin-right": "4px" }
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(N, {
          vertical: "",
          style: { gap: "4px" }
        }, {
          default: m(() => [
            e(Ke, {
              cmd: t(b).ShapeRotate,
              label: A.$t("toolbar.shapeToolbar.rotate.name"),
              "icon-name": "rotateRight90_16",
              "menu-items": s.value,
              disabled: !d.value,
              "use-disabled": !0
            }, null, 8, ["cmd", "label", "menu-items", "disabled"]),
            e(Ke, {
              cmd: t(b).ShapeAlign,
              label: A.$t("toolbar.shapeToolbar.align.name"),
              "icon-name": "alignLeft_16",
              "menu-items": S.value
            }, null, 8, ["cmd", "label", "menu-items"])
          ]),
          _: 1
        }),
        e(N, {
          vertical: "",
          style: { gap: "4px", "margin-left": "8px" }
        }, {
          default: m(() => [
            e(Ke, {
              cmd: t(b).ShapeBringToFront,
              label: A.$t("toolbar.shapeToolbar.bringToFront.name"),
              "icon-name": "bringForward_16",
              "menu-items": u.value
            }, null, 8, ["cmd", "label", "menu-items"]),
            e(Ke, {
              cmd: t(b).ShapeSendToBack,
              label: A.$t("toolbar.shapeToolbar.sendBackward.name"),
              "icon-name": "sendBackward_16",
              "menu-items": w.value
            }, null, 8, ["cmd", "label", "menu-items"])
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        C("div", xr, [
          e(Ge, {
            command: t(Re).Shape,
            tooltip: A.$t("rightPanel.title")
          }, {
            default: m(() => [
              e(N, {
                vertical: "",
                style: { gap: "8px 0px" }
              }, {
                default: m(() => [
                  e(U, {
                    ref_key: "panelRoot",
                    ref: c
                  }, {
                    default: m(() => [
                      e(tt, {
                        disabled: t(o).isReadOnly(),
                        cmd: t(b).ShapeSetHeight,
                        "icon-name": "high_16",
                        "is-input-command": !1,
                        max: 5963.92
                      }, null, 8, ["disabled", "cmd"]),
                      e(tt, {
                        disabled: t(o).isReadOnly(),
                        cmd: t(b).ShapeSetWidth,
                        "icon-name": "width_16",
                        "is-input-command": !1,
                        max: 5963.92,
                        style: { "margin-top": "8px" }
                      }, null, 8, ["disabled", "cmd"])
                    ]),
                    _: 1
                  }, 512)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["command", "tooltip"])
        ]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(ct, {
          "show-auto": !0,
          cmd: t(b).FontColorFill,
          "icon-name": "fontColorFill_24",
          label: A.$t("toolbar.shapeToolbar.fontColorFill"),
          tooltip: A.$t("toolbar.shapeToolbar.fontColorFill"),
          "no-fill-icon-name": "ppt_drawing_tools_fontColorNoFill_24",
          showFill: !1
        }, null, 8, ["cmd", "label", "tooltip"])
      ]);
    };
  }
}), ts = /* @__PURE__ */ j(Tr, [["__scopeId", "data-v-a40d7690"]]), Ir = /* @__PURE__ */ B({
  __name: "CloseViewButton",
  setup(i) {
    const a = E(V);
    function o() {
      a.run(b.HeaderFooter, { value: { type: "", setting: "exit" } });
    }
    return (l, r) => (_(), z(te, {
      cmd: t(b).Close,
      label: l.$t("toolbar.close"),
      "icon-name": "close_24",
      commandHandler: o
    }, null, 8, ["cmd", "label"]));
  }
}), Pr = { class: "header-footer-group" }, Ar = { style: { height: "65px", width: "140px" } }, Fr = { class: "compact-actions" }, Rr = { class: "option-grid" }, Or = /* @__PURE__ */ B({
  __name: "HeaderFooterGroup",
  setup(i) {
    const { t: a } = K(), o = L(), l = E(V), r = f(() => {
      var R;
      return ((R = o == null ? void 0 : o.getters) == null ? void 0 : R["command/getVal"](b.HeaderFooterOptions)) || 0;
    }), n = f(() => {
      var R;
      return ((R = o == null ? void 0 : o.getters) == null ? void 0 : R["command/getVal"](b.HeaderFooterMargin)) || { top: 0, bottom: 0 };
    }), c = F($(n.value.top)), p = F($(n.value.bottom)), d = f(() => {
      var R;
      return (R = o == null ? void 0 : o.getters) == null ? void 0 : R["command/headerFooterMenu"];
    }), h = f(() => {
      var R;
      return ((R = d.value) == null ? void 0 : R.isFirstSection) ?? !1;
    }), v = f(() => {
      var R;
      return (R = d.value) != null && R.isHeader ? (r.value & fe.LINK_HEADER_TO_PREVIOUS) == fe.LINK_HEADER_TO_PREVIOUS : (r.value & fe.LINK_FOOTER_TO_PREVIOUS) == fe.LINK_FOOTER_TO_PREVIOUS;
    }), g = f(() => [
      {
        label: a("toolbar.headerFooter.editHeader"),
        key: "edit",
        icon: q("editHeader_16")
      },
      {
        label: a("toolbar.headerFooter.deleteHeader"),
        key: "delete",
        icon: q("deleteHeader_16")
      }
    ]), s = f(() => [
      {
        label: a("toolbar.headerFooter.editFooter"),
        key: "edit",
        icon: q("editFooter_16")
      },
      {
        label: a("toolbar.headerFooter.deleteFooter"),
        key: "delete",
        icon: q("deleteFooter_16")
      }
    ]);
    ce(() => n.value, (R) => {
      c.value = $(R.top), p.value = $(R.bottom);
    }, { immediate: !0, deep: !0 });
    function u(R) {
      l.run(b.HeaderFooter, { value: { type: "header", setting: R.value } });
    }
    function w(R) {
      l.run(b.HeaderFooter, { value: { type: "footer", setting: R.value } });
    }
    function y() {
      l.run(b.HeaderFooterMove, { value: "previous" });
    }
    function k() {
      l.run(b.HeaderFooterMove, { value: "next" });
    }
    function T(R, A) {
      A ? r.value | R : r.value & ~R, l.run(b.HeaderFooterOptions, { value: { type: R, checked: A } });
    }
    function $(R) {
      const A = Number(R);
      return Number.isFinite(A) ? Number((A / 10).toFixed(2)) : 0;
    }
    function O(R) {
      const A = Number(R);
      return Number.isFinite(A) ? Number((A * 10).toFixed(2)) : 0;
    }
    function I(R) {
      o.commit("command/setState", {
        cmd: b.HeaderFooterMargin,
        ui: { value: R }
      }), l.run(b.HeaderFooterMargin, { value: R });
    }
    function S() {
      var R;
      l.run(b.LinkToPrevious, { value: { bool: !v.value, isHeader: ((R = d.value) == null ? void 0 : R.isHeader) ?? !0 } });
    }
    function M() {
      I({
        top: O(c.value),
        bottom: Number(n.value.bottom) || 0
      });
    }
    function D() {
      I({
        top: Number(n.value.top) || 0,
        bottom: O(p.value)
      });
    }
    return (R, A) => {
      const Q = H("n-checkbox"), N = H("n-space");
      return _(), x("div", Pr, [
        C("div", Ar, [
          e(Ge, {
            command: t(Re).HeaderFooter,
            tooltip: R.$t("rightPanel.title")
          }, {
            default: m(() => [
              e(we, {
                cmd: t(b).HeaderFooter,
                label: R.$t("toolbar.headerFooter.header"),
                "icon-name": "header_24",
                "dropdown-options": g.value,
                "command-handler": u
              }, null, 8, ["cmd", "label", "dropdown-options"]),
              e(we, {
                cmd: t(b).HeaderFooter,
                label: R.$t("toolbar.headerFooter.footer"),
                "icon-name": "Footer_24",
                "dropdown-options": s.value,
                "command-handler": w
              }, null, 8, ["cmd", "label", "dropdown-options"]),
              e(ht, { type: "big" })
            ]),
            _: 1
          }, 8, ["command", "tooltip"])
        ]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(te, {
          cmd: t(b).HeaderFooterExchange,
          label: R.$t("toolbar.headerFooter.switch"),
          "icon-name": "SwitchHeaderFooter_24"
        }, null, 8, ["cmd", "label"]),
        C("div", Fr, [
          C("button", {
            type: "button",
            class: "compact-button",
            onClick: y
          }, [
            e(t(X), {
              name: "previous_16",
              size: 16
            }),
            C("span", null, P(R.$t("toolbar.headerFooter.previousItem")), 1)
          ]),
          C("button", {
            type: "button",
            class: "compact-button",
            onClick: k
          }, [
            e(t(X), {
              name: "next_16",
              size: 16
            }),
            C("span", null, P(R.$t("toolbar.headerFooter.nextItem")), 1)
          ])
        ]),
        e(te, {
          id: "prev",
          cmd: t(b).LinkToPrevious,
          label: R.$t("toolbar.headerFooter.sameAsPrevious"),
          "icon-name": "LinkToPrevious_24",
          disabled: h.value,
          active: v.value,
          "command-handler": S
        }, null, 8, ["cmd", "label", "disabled", "active"]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        C("div", Rr, [
          e(Q, {
            checked: (r.value & t(fe).FIRST_PAGE_DIFFER) == t(fe).FIRST_PAGE_DIFFER,
            "onUpdate:checked": A[0] || (A[0] = (U) => T(t(fe).FIRST_PAGE_DIFFER, U))
          }, {
            default: m(() => [
              ae(P(R.$t("toolbar.headerFooter.differentFirstPage")), 1)
            ]),
            _: 1
          }, 8, ["checked"]),
          e(Q, {
            disabled: h.value,
            checked: (r.value & t(fe).LINK_HEADER_TO_PREVIOUS) == t(fe).LINK_HEADER_TO_PREVIOUS,
            "onUpdate:checked": A[1] || (A[1] = (U) => T(t(fe).LINK_HEADER_TO_PREVIOUS, U))
          }, {
            default: m(() => [
              ae(P(R.$t("toolbar.headerFooter.headerSameAsPrevious")), 1)
            ]),
            _: 1
          }, 8, ["disabled", "checked"]),
          e(Q, {
            checked: (r.value & t(fe).ODD_EVEN_PAGES_DIFFER) == t(fe).ODD_EVEN_PAGES_DIFFER,
            "onUpdate:checked": A[2] || (A[2] = (U) => T(t(fe).ODD_EVEN_PAGES_DIFFER, U))
          }, {
            default: m(() => [
              ae(P(R.$t("toolbar.headerFooter.differentOddEven")), 1)
            ]),
            _: 1
          }, 8, ["checked"]),
          e(Q, {
            disabled: h.value,
            checked: (r.value & t(fe).LINK_FOOTER_TO_PREVIOUS) == t(fe).LINK_FOOTER_TO_PREVIOUS,
            "onUpdate:checked": A[3] || (A[3] = (U) => T(t(fe).LINK_FOOTER_TO_PREVIOUS, U))
          }, {
            default: m(() => [
              ae(P(R.$t("toolbar.headerFooter.footerSameAsPrevious")), 1)
            ]),
            _: 1
          }, 8, ["disabled", "checked"])
        ]),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(N, {
          vertical: "",
          style: { "font-size": "12px" }
        }, {
          default: m(() => [
            e(N, { horizontal: "" }, {
              default: m(() => [
                e(t(X), {
                  name: "headerTopMargin_16",
                  size: 16
                }),
                C("span", null, P(R.$t("toolbar.headerFooter.headerMargin")), 1),
                e(qe, {
                  modelValue: c.value,
                  "onUpdate:modelValue": A[4] || (A[4] = (U) => c.value = U),
                  unit: R.$t("common.unit.CM"),
                  width: 104,
                  min: 0,
                  step: 0.1,
                  precision: 2,
                  onBlur: M
                }, null, 8, ["modelValue", "unit"])
              ]),
              _: 1
            }),
            e(N, { horizontal: "" }, {
              default: m(() => [
                e(t(X), {
                  name: "footerTopMargin_16",
                  size: 16
                }),
                C("span", null, P(R.$t("toolbar.headerFooter.footerMargin")), 1),
                e(qe, {
                  modelValue: p.value,
                  "onUpdate:modelValue": A[5] || (A[5] = (U) => p.value = U),
                  unit: R.$t("common.unit.CM"),
                  width: 104,
                  min: 0,
                  step: 0.1,
                  precision: 2,
                  onBlur: D
                }, null, 8, ["modelValue", "unit"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        e(t(Y), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(Ir)
      ]);
    };
  }
}), os = /* @__PURE__ */ j(Or, [["__scopeId", "data-v-dafca2e9"]]), Nr = /* @__PURE__ */ B({
  __name: "TableOfContentsButton",
  emits: ["select", "remove"],
  setup(i, { emit: a }) {
    const o = L(), l = F(!1), r = f(() => !o.getters["command/can"](b.SetTableOfContents)), n = a;
    function c(d) {
      n("select", d), l.value = !1;
    }
    function p() {
      n("remove"), l.value = !1;
    }
    return (d, h) => (_(), z(t(Ae), {
      show: l.value,
      trigger: "click",
      placement: "bottom-start",
      "onUpdate:show": h[0] || (h[0] = (v) => l.value = v)
    }, {
      trigger: m(() => [
        e(t(He), {
          label: d.$t("toolbar.references.tableOfContents"),
          "icon-name": "tableOfContents_24",
          "show-arrow": !0,
          active: l.value,
          disabled: r.value
        }, null, 8, ["label", "active", "disabled"])
      ]),
      default: m(() => [
        e(oo, {
          onSelect: c,
          onRemove: p
        })
      ]),
      _: 1
    }, 8, ["show"]));
  }
}), Br = /* @__PURE__ */ B({
  __name: "TocGroup",
  setup(i) {
    const { t: a } = K(), o = L(), l = E(Pe, null), r = E(V), n = f(() => o.getters["command/hasToc"] ?? !1), c = f(() => {
      var s;
      return (s = o == null ? void 0 : o.getters) == null ? void 0 : s["command/getVal"](b.TableOfContentsLevel);
    }), p = f(() => [
      ...Array.from({ length: 9 }, (s, u) => {
        const w = u;
        return {
          value: `heading-${w}`,
          key: w,
          label: `${a("toolbar.references.headingLevel", { level: w + 1 })}`,
          props: {
            style: {
              backgroundColor: (c == null ? void 0 : c.value) === w ? "#d8dbe5" : ""
            }
          }
        };
      }),
      {
        value: "normal-text",
        key: -1,
        label: `${a("toolbar.references.normalText")}`,
        props: {
          style: {
            backgroundColor: (c == null ? void 0 : c.value) == -1 ? "#d8dbe5" : ""
          }
        }
      }
    ]);
    function d(s) {
      if (!n.value) {
        r.run(b.SetTableOfContents, {
          value: { type: "set", value: s, setType: "insert" }
        });
        return;
      }
      let u = new Event("TocWarning");
      u.replace = () => {
        r.run(b.SetTableOfContents, {
          value: { type: "set", value: s, setType: "replace" }
        });
      }, u.preserve = () => {
        r.run(b.SetTableOfContents, {
          value: { type: "set", value: s, setType: "preserve" }
        });
      }, ((l == null ? void 0 : l.eventTarget) ?? window).dispatchEvent(u);
    }
    function h(s) {
      r.run(b.TableOfContentsLevel, { value: s.value });
    }
    function v() {
      var s = new Event("TOCUpdate");
      ((l == null ? void 0 : l.eventTarget) ?? window).dispatchEvent(s);
    }
    function g() {
      r.run(b.SetTableOfContents, { value: { type: "remove", setType: "remove" } });
    }
    return (s, u) => {
      const w = H("n-space");
      return _(), z(w, { style: { gap: "4px" } }, {
        default: m(() => [
          e(Nr, {
            onSelect: d,
            onRemove: g
          }),
          e(te, {
            cmd: t(b).UpdateTableOfContents,
            label: s.$t("toolbar.references.updateTable"),
            "icon-name": "updateTableOfContents_24",
            "command-handler": v,
            disabled: !n.value
          }, null, 8, ["cmd", "label", "disabled"]),
          e(we, {
            cmd: t(b).TableOfContentsLevel,
            label: s.$t("toolbar.references.tableLevel"),
            "icon-name": "tableOfContentsLevel_24",
            "dropdown-options": p.value,
            "command-handler": h
          }, null, 8, ["cmd", "label", "dropdown-options"])
        ]),
        _: 1
      });
    };
  }
}), Hr = /* @__PURE__ */ B({
  __name: "FootNoteAndEndNote",
  setup(i) {
    const a = L(), o = f(() => a.getters["command/active"](b.FootNoteAndEndNoteDivider)), l = E(V);
    function r() {
      l.run(b.FootNoteAndEndNoteDivider, { value: !o.value });
    }
    return (n, c) => {
      const p = H("n-space");
      return _(), z(p, null, {
        default: m(() => [
          e(te, {
            cmd: t(b).InsertFootnote,
            label: n.$t("toolbar.references.insertFootnote"),
            "icon-name": "insertFootnote_24"
          }, null, 8, ["cmd", "label"]),
          e(p, {
            vertical: "",
            style: { gap: "4px", "justify-content": "center", height: "100%" }
          }, {
            default: m(() => [
              e(Le, {
                disabled: !1,
                "icon-name": "previousFootnote_16",
                cmd: t(b).PreviousFootnote,
                tooltip: n.$t("toolbar.references.previousFootnote"),
                label: n.$t("toolbar.references.previousFootnote")
              }, null, 8, ["cmd", "tooltip", "label"]),
              e(Le, {
                disabled: !1,
                "icon-name": "nextFootnote_16",
                cmd: t(b).NextFootnote,
                tooltip: n.$t("toolbar.references.nextFootnote"),
                label: n.$t("toolbar.references.nextFootnote")
              }, null, 8, ["cmd", "tooltip", "label"])
            ]),
            _: 1
          }),
          e(te, {
            cmd: t(b).InsertEndnote,
            label: n.$t("toolbar.references.insertEndnote"),
            "icon-name": "insertEndnote_24"
          }, null, 8, ["cmd", "label"]),
          e(p, {
            vertical: "",
            style: { gap: "4px", "justify-content": "center", height: "100%" }
          }, {
            default: m(() => [
              e(Le, {
                disabled: !1,
                "icon-name": "previousEndnote_16",
                cmd: t(b).PreviousEndnote,
                tooltip: n.$t("toolbar.references.previousEndnote"),
                label: n.$t("toolbar.references.previousEndnote")
              }, null, 8, ["cmd", "tooltip", "label"]),
              e(Le, {
                disabled: !1,
                "icon-name": "nextEndnote_16",
                cmd: t(b).NextEndnote,
                tooltip: n.$t("toolbar.references.nextEndnote"),
                label: n.$t("toolbar.references.nextEndnote")
              }, null, 8, ["cmd", "tooltip", "label"])
            ]),
            _: 1
          }),
          e(te, {
            active: o.value,
            cmd: t(b).FootNoteAndEndNoteDivider,
            label: n.$t("toolbar.references.footnoteEndnoteSeparator"),
            "icon-name": "footnoteEndnoteSeparator_24",
            commandHandler: r
          }, null, 8, ["active", "cmd", "label"])
        ]),
        _: 1
      });
    };
  }
}), Mr = { class: "references-group" }, Er = /* @__PURE__ */ B({
  __name: "ReferencesGroup",
  setup(i) {
    const { t: a } = K();
    return L(), E(Pe, null), E(V), (o, l) => (_(), x("div", Mr, [
      e(Br),
      e(t(Y), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(Hr)
    ]));
  }
}), ls = /* @__PURE__ */ j(Er, [["__scopeId", "data-v-25d198c8"]]);
export {
  wo as ClipboardGroup,
  Yr as FileGroup,
  os as HeaderFooterGroup,
  qr as InsertGroup,
  ka as InsertSeparatorGroup,
  Ut as InsertShape,
  za as InsertTableButton,
  Gt as InsertTextBox,
  Xr as LayoutGroup,
  is as MenuNavTab,
  tn as PageSettingGroup,
  ea as ParaStyleGroup,
  rs as PrintPreviewGroup,
  ls as ReferencesGroup,
  Jr as ReviewGroup,
  Va as SearchWordButton,
  Xt as ShapePopupContent,
  ts as ShapeToolGroup,
  Kr as StartBarGroup,
  gn as StyleGroup,
  Xi as TableClearStyleBtn,
  es as TableLayoutBarGroup,
  Zr as TableStyleBarGroup,
  vi as TableStyleBorderAndShading,
  fi as TableStyleCheckbox,
  Ki as TableStyleGroup,
  ya as TextStyleGroup,
  Qr as ViewGroup
};
