import { C as L, V as he, a as r, b as Y, T as ht, S as $e, g as Ve, c as Ue, r as h, d as _e, e as z, L as yt, f as _t, R as Re, h as re, i as Ce, j as Se, _ as j, k as Qe, l as Be, m as Ge, n as Ee, o as Je, U as St, p as st, q as Tt, s as D, t as ie, u as xe, v as Fe, P as wt, H as fe, N as ae, w as rt } from "../mountPptxApp.js?t=1794389610292";
import { M as jo } from "../mountPptxApp.js?t=1794389610292";
import { d as B, a4 as F, i as I, _ as y, $ as R, aE as ue, ar as ke, a5 as e, a6 as a, n as f, a3 as J, ae as q, r as k, p as Ze, bM as O, bA as Oe, P as oe, a8 as p, a2 as P, bC as He, bv as We, a1 as qe, ap as A, h as X, aA as Pe, aC as E, bw as ce, aD as le, ab as V, a0 as W, ai as Q, by as me, aF as Z, ah as it, bJ as ye, af as pe, ag as ge, bt as se, bu as de, bx as Ie, az as et, aw as tt, ax as ee, ay as lt, aq as xt, aa as $t, ao as Ct, as as kt, at as Et, aG as dt } from "../ApiBase.js?t=1794389610292";
import { I as je } from "./ImageEditorHost-hI317o7W.js?t=1794389610292";
import { S as At } from "./SimpleDropdown-B9nGQe9G.js?t=1794389610292";
import { _ as Rt } from "./ImageEditor.vue_vue_type_script_setup_true_lang-BLTCEzB3.js?t=1794389610292";
const Bt = /* @__PURE__ */ B({
  __name: "ViewBigIconTextButton",
  props: {
    cmd: {},
    label: {},
    showArrow: { type: Boolean },
    iconName: {},
    tooltip: {},
    clickHandler: { type: Function }
  },
  setup(i) {
    const t = F(), l = i, o = f(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), s = I(L), n = f(() => t == null ? void 0 : t.getters["command/active"](l.cmd));
    function c() {
      l.clickHandler && l.clickHandler(l.cmd), s.run(l.cmd, { value: !0 });
    }
    return (d, b) => (y(), R("div", {
      onClick: ke(c, ["stop"]),
      class: ue({ active: n.value })
    }, [
      e(a(je), {
        label: i.label,
        disabled: !o.value,
        showArrow: i.showArrow,
        tooltip: i.tooltip,
        "icon-name": i.iconName
      }, null, 8, ["label", "disabled", "showArrow", "tooltip", "icon-name"])
    ], 2));
  }
}), Ae = /* @__PURE__ */ J(Bt, [["__scopeId", "data-v-d4765336"]]), Ht = { style: { display: "flex", gap: "8px" } }, Io = /* @__PURE__ */ B({
  __name: "ViewGroup",
  setup(i) {
    const { t } = q(), l = F(), o = I(L), s = f(() => l == null ? void 0 : l.getters["menu/activeTab"]);
    k([
      { label: `${t("toolbar.view.gridlines")}`, key: he.GRID_LINE, value: he.GRID_LINE },
      { label: `${t("toolbar.view.taskWindow")}`, key: he.TASK_WINDOW, value: he.TASK_WINDOW },
      { label: `${t("toolbar.view.ruler")}`, key: he.RULER_LINE, value: he.RULER_LINE },
      { label: `${t("toolbar.view.guides")}`, key: he.GUIDES_LINE, value: he.GUIDES_LINE }
    ]), Ze(() => {
      o.run(r.SetViewSetting, { type: Y.GET, value: 0 });
    });
    function n(d) {
      l.commit("menu/setTempTabs", { [d]: ht[d] }), Promise.resolve().then(() => {
        switch (l.commit("menu/setActiveTab", d), d) {
          case r.SlideMaster:
            l.commit("file/setShowType", $e.SlideMaster);
            break;
          case r.HandoutMaster:
            l.commit("file/setShowType", $e.Handout);
            break;
          case r.NotesMaster:
            l.commit("file/setShowType", $e.NotesMaster);
            break;
          default:
            l.commit("file/setShowType", $e.Slides);
            break;
        }
      });
    }
    function c(d) {
      l.commit("menu/setTempTabs", {}), Promise.resolve().then(() => {
        l.commit("menu/setActiveTab", s.value), d === r.NotesPage ? l.commit("file/setShowType", $e.Notes) : l.commit("file/setShowType", $e.Slides);
      });
    }
    return (d, b) => (y(), R("div", Ht, [
      e(Ae, {
        cmd: a(r).NormalView,
        label: d.$t("toolbar.view.normal"),
        "icon-name": "normal_24",
        clickHandler: c
      }, null, 8, ["cmd", "label"]),
      e(Ae, {
        cmd: a(r).SlideSorter,
        label: d.$t("toolbar.view.slideSorter"),
        "icon-name": "slideSorter_24",
        clickHandler: c
      }, null, 8, ["cmd", "label"]),
      e(Ae, {
        cmd: a(r).NotesPage,
        label: d.$t("toolbar.view.notesPage"),
        "icon-name": "notesPage_24",
        clickHandler: c
      }, null, 8, ["cmd", "label"]),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(Ae, {
        cmd: a(r).SlideMaster,
        label: d.$t("toolbar.view.slideMaster"),
        "icon-name": "slideMaster_24",
        clickHandler: n
      }, null, 8, ["cmd", "label"]),
      e(Ae, {
        cmd: a(r).NotesMaster,
        label: d.$t("toolbar.view.notesMaster"),
        "icon-name": "notesMaster_24",
        clickHandler: n
      }, null, 8, ["cmd", "label"]),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(Ae, {
        cmd: a(r).AutoZoom,
        label: d.$t("toolbar.view.fit"),
        "icon-name": "fitToWindow_24"
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), te = /* @__PURE__ */ B({
  __name: "CommandBigIconDropDownButton",
  props: /* @__PURE__ */ He({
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
  setup(i) {
    const t = F(), l = Oe(i, "modelValue"), o = i, s = f(() => t == null ? void 0 : t.getters["command/can"](o.cmd)), n = f(() => t == null ? void 0 : t.getters["command/active"](o.cmd)), c = f(() => t == null ? void 0 : t.getters["command/getVal"](o.cmd)), d = f(() => o.isActiveOption ? Ve(o.dropdownOptions, c, o.isActiveOption) : ({ node: T, option: g }) => T), b = I(L), u = Ue(f(() => o.dropdownOptions), l, c);
    function x(T, g) {
      m(T, g);
    }
    oe(() => l.value, (T) => {
      o.isActiveOption && b.run(o.cmd, { type: Y.GET, value: null });
    });
    function m(T, g) {
      g != null && g.param && (T = { value: T, ...g.param });
      const S = { type: Y.SET, value: T };
      o.commandHandler ? o.commandHandler(S, o.cmd) : b.run(o.cmd, S);
    }
    return (T, g) => (y(), R("div", null, [
      e(a(At), {
        trigger: "click",
        placement: "bottom-start",
        options: a(u),
        onSelect: x,
        show: l.value,
        "render-option": d.value,
        "onUpdate:show": g[0] || (g[0] = (S) => l.value = S)
      }, {
        default: p(() => [
          P("span", null, [
            e(a(je), {
              label: i.label,
              disabled: !s.value,
              active: n.value,
              showArrow: !0,
              show: l.value,
              "icon-name": i.iconName
            }, null, 8, ["label", "disabled", "active", "show", "icon-name"])
          ])
        ]),
        _: 1
      }, 8, ["options", "show", "render-option"])
    ]));
  }
}), G = /* @__PURE__ */ B({
  __name: "CommandBigIconTextButton",
  props: {
    cmd: {},
    label: {},
    showArrow: { type: Boolean },
    iconName: {},
    active: { type: Boolean },
    tooltip: {},
    isActive: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: void 0 },
    commandHandler: {},
    clickHandler: {},
    dblClickHandler: {}
  },
  emits: ["dblclick"],
  setup(i, { emit: t }) {
    const l = F(), o = i, s = t, n = f(() => l == null ? void 0 : l.getters["command/can"](o.cmd)), c = I(L), d = f(() => o.active || (l == null ? void 0 : l.getters["command/active"](o.cmd)));
    function b() {
      if (o.commandHandler) {
        o.commandHandler();
        return;
      }
      o.clickHandler && o.clickHandler(o.cmd), c.run(o.cmd, { value: !0 });
    }
    return (u, x) => (y(), R("div", {
      onClick: ke(b, ["stop"]),
      onDblclick: x[0] || (x[0] = ke((m) => s("dblclick", o.cmd), ["stop"]))
    }, [
      e(a(je), {
        label: i.label,
        disabled: i.disabled === void 0 ? !n.value : i.disabled,
        showArrow: i.showArrow,
        active: i.isActive && d.value,
        tooltip: i.tooltip,
        "icon-name": i.iconName
      }, null, 8, ["label", "disabled", "showArrow", "active", "tooltip", "icon-name"])
    ], 32));
  }
}), It = { style: { display: "flex" } }, Pt = /* @__PURE__ */ B({
  __name: "StartBarGroup",
  setup(i) {
    const t = F(), l = f(() => t == null ? void 0 : t.getters["command/groupState"]), o = f(() => t == null ? void 0 : t.getters["command/alignTarget"]), s = f(() => t == null ? void 0 : t.getters["command/shapeAlign"]), n = I(L), c = f(() => t == null ? void 0 : t.getters["command/can"](r.ShapeRotate)), d = f(() => o.value === "alignSlide" ? !1 : s.value !== z.MULTIPLE), b = f(() => t == null ? void 0 : t.getters["command/can"](r.ShapeBringToFront)), u = f(() => t == null ? void 0 : t.getters["command/can"](r.ShapeSendToBack)), x = k(!1), { t: m } = q(), T = f(() => [
      {
        label: `${m("toolbar.shapeToolbar.align.left")}`,
        key: "left",
        disabled: !1,
        icon: h("alignLeft_16"),
        noIcon: !1,
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.center")}`,
        key: "center",
        disabled: !1,
        noIcon: !1,
        icon: h("alignCenter_16"),
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.right")}`,
        key: "right",
        disabled: !1,
        noIcon: !1,
        icon: h("alignRight_16"),
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.top")}`,
        key: "top",
        disabled: !1,
        noIcon: !1,
        icon: h("alignTop_16"),
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.middle")}`,
        key: "middle",
        disabled: !1,
        noIcon: !1,
        icon: h("alignMiddle_16"),
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.bottom")}`,
        key: "bottom",
        disabled: !1,
        noIcon: !1,
        icon: h("alignBottom_16"),
        param: { target: o.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${m("toolbar.shapeToolbar.align.horizontal")}`,
        key: "horizontal",
        noIcon: !1,
        disabled: d.value,
        icon: h("distributeVertically_16"),
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.vertical")}`,
        key: "vertical",
        noIcon: !1,
        disabled: d.value,
        icon: h("distributeHorizontally_16"),
        param: { target: o.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${m("toolbar.shapeToolbar.align.equalWidth")}`,
        key: "equalWidth",
        noIcon: !1,
        disabled: !(s.value === z.BETWEEN_RELATIVE || s.value === z.MULTIPLE),
        icon: h("sameWidth_16"),
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.equalHeight")}`,
        key: "equalHeight",
        noIcon: !1,
        disabled: !(s.value === z.BETWEEN_RELATIVE || s.value === z.MULTIPLE),
        icon: h("sameHeight_16"),
        param: { target: o.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.equalSize")}`,
        key: "equalSize",
        noIcon: !1,
        disabled: !(s.value === z.BETWEEN_RELATIVE || s.value === z.MULTIPLE),
        icon: h("sameSize_16"),
        param: { target: o.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${m("toolbar.shapeToolbar.align.alignSlide")}`,
        key: "alignSlide",
        disabled: !1,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSlide"), t.commit("command/setChangeAlignTarget", !0);
          },
          style: {}
        }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.alignSelectedObject")}`,
        key: "alignSelectedObject",
        disabled: s.value === z.SINGLE,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSelectedObject"), t.commit("command/setChangeAlignTarget", !1);
          },
          style: {}
        }
      }
    ]), g = f(() => {
      let v = Ue(T, k(!0), o);
      return v.value.forEach(($) => {
        $.key === o.value ? $.props && ($.props.style = { backgroundColor: "var(--active-bg)" }) : $.props && ($.props.style = {});
      }), v.value;
    }), S = k([]);
    function w(v, $) {
      /^front$|^up$/.test(v.value) ? n.run(r.ShapeBringToFront, { value: v }) : /^behind$|^down$/.test(v.value) ? n.run(r.ShapeSendToBack, { value: v }) : /^group$|^ungroup$/.test(v.value) ? n.run(r.ShapeGroup, v) : /^90$|^270$|^flipH$|^flipV$/.test(v.value) ? n.run(r.ShapeRotate, { value: v }) : n.run(r.ShapeAlign, v);
    }
    function _() {
      t.commit("file/setShowFindDialog", !0);
    }
    return oe(() => x.value, (v) => {
      v && (S.value = [
        {
          label: `${m("toolbar.shapeToolbar.bringToFront.bringToFront")}`,
          key: "front",
          disabled: !b.value,
          icon: h("bringToFront_16")
        },
        {
          label: `${m("toolbar.shapeToolbar.sendBackward.sendToBack")}`,
          key: "behind",
          disabled: !u.value,
          icon: h("sendToBack_16")
        },
        {
          label: `${m("toolbar.shapeToolbar.bringToFront.bringForward")}`,
          key: "up",
          disabled: !b.value,
          icon: h("bringForward_16")
        },
        {
          label: `${m("toolbar.shapeToolbar.sendBackward.sendBackward")}`,
          key: "down",
          disabled: !u.value,
          icon: h("sendBackward_16")
        },
        {
          type: "divider",
          key: "divider1"
        },
        {
          label: `${m("toolbar.shapeToolbar.group.group")}`,
          key: "group",
          disabled: f(() => !(l.value === _e.GROUP || l.value === _e.GROUP_OR_UNGROUP)),
          icon: h("group_16")
        },
        {
          label: `${m("toolbar.shapeToolbar.group.ungroup")}`,
          key: "ungroup",
          disabled: f(() => !(l.value === _e.UNGROUP || l.value === _e.GROUP_OR_UNGROUP)),
          icon: h("ungroup_16")
        },
        {
          type: "divider",
          key: "divider1"
        },
        {
          label: `${m("toolbar.shapeToolbar.align.name")}`,
          key: "align",
          disabled: f(() => !t.getters["command/can"](r.ShapeAlign)),
          icon: h("alignLeft_16"),
          children: f(() => g.value)
        },
        {
          label: `${m("toolbar.shapeToolbar.rotate.name")}`,
          key: "rotate",
          disabled: f(() => !c.value),
          icon: h("rotateRight90_16"),
          children: [
            {
              label: `${m("toolbar.shapeToolbar.rotate.rotateRight90")}`,
              key: "90",
              disabled: !1,
              icon: h("rotateRight90_16")
            },
            {
              label: `${m("toolbar.shapeToolbar.rotate.rotateLeft90")}`,
              key: "270",
              disabled: !1,
              icon: h("rotateLeft90_16")
            },
            {
              label: `${m("toolbar.shapeToolbar.rotate.horizontal")}`,
              key: "flipH",
              disabled: !1,
              icon: h("flipHorizontal_16")
            },
            {
              label: `${m("toolbar.shapeToolbar.rotate.vertical")}`,
              key: "flipV",
              disabled: !1,
              icon: h("flipVertical_16")
            }
          ]
        }
      ]);
    }), (v, $) => (y(), R("div", It, [
      e(a(_l)),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 12px"
      }),
      e(a(hl)),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 12px"
      }),
      e(a(bl)),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 0px"
      }),
      e(a(sl)),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 0px"
      }),
      e(te, {
        cmd: a(r).ArrangeGroupMenu,
        label: v.$t("toolbar.shapeToolbar.arrange"),
        "icon-name": "arrange_24",
        isActiveOption: !1,
        "command-handler": w,
        dropdownOptions: S.value,
        style: { "margin-left": "10px" },
        modelValue: x.value,
        "onUpdate:modelValue": $[0] || ($[0] = (C) => x.value = C)
      }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]),
      e(G, {
        cmd: a(r).SearchReplaceWord,
        label: v.$t("dialogs.search.name"),
        "icon-name": "search_24",
        commandHandler: _
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), Po = /* @__PURE__ */ J(Pt, [["__scopeId", "data-v-8e65a311"]]), Nt = { class: "trigger-wrapper" }, Ot = /* @__PURE__ */ B({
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
  setup(i, { emit: t }) {
    const l = F(), o = i, s = f(() => l == null ? void 0 : l.getters["command/can"](o.cmd)), n = f(() => l == null ? void 0 : l.getters["command/active"](o.cmd)), c = I(L), d = t;
    function b(x) {
      const m = { value: x };
      c.run(o.cmd, m);
    }
    function u(x) {
      d("update:show", x);
    }
    return (x, m) => (y(), R("div", null, [
      e(a(We), {
        show: i.show,
        trigger: "click",
        placement: i.placement,
        "onUpdate:show": u
      }, {
        trigger: p(() => [
          P("div", Nt, [
            e(a(je), {
              label: i.label,
              disabled: !s.value,
              active: n.value,
              showArrow: !0,
              show: i.show,
              "icon-name": i.iconName
            }, null, 8, ["label", "disabled", "active", "show", "icon-name"])
          ])
        ]),
        default: p(() => [
          qe(x.$slots, "popover", { runCommand: b }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show", "placement"])
    ]));
  }
}), ct = /* @__PURE__ */ J(Ot, [["__scopeId", "data-v-869c4d69"]]), Lt = /* @__PURE__ */ B({
  __name: "CommandBigIconNewSlidePopover",
  props: {
    cmd: {},
    label: {},
    iconName: {},
    x: {},
    y: {},
    tooltip: {},
    title: {}
  },
  setup(i) {
    const t = I(L), l = k(!1);
    return oe(() => l.value, (o) => {
      o && t.run(r.GetLayoutList, { value: !1 });
    }), (o, s) => (y(), R("div", null, [
      e(ct, {
        cmd: i.cmd,
        label: i.label,
        x: i.x,
        y: i.y,
        tooltip: i.tooltip,
        "icon-name": i.iconName,
        placement: "bottom-start",
        show: l.value,
        "onUpdate:show": s[1] || (s[1] = (n) => l.value = n)
      }, {
        popover: p(() => [
          e(yt, {
            title: i.title,
            cmd: i.cmd,
            "onUpdate:show": s[0] || (s[0] = (n) => l.value = !1)
          }, null, 8, ["title", "cmd"])
        ]),
        _: 1
      }, 8, ["cmd", "label", "x", "y", "tooltip", "icon-name", "show"])
    ]));
  }
}), Ke = /* @__PURE__ */ J(Lt, [["__scopeId", "data-v-b1436eab"]]), Ft = { style: { display: "flex", gap: "8px" } }, ut = /* @__PURE__ */ B({
  __name: "InsertShape",
  setup(i) {
    const t = I(L), l = k(!1);
    return oe(() => l.value, (o) => {
      o && t.run(r.GetShapeTypeList, void 0);
    }), (o, s) => (y(), R("div", Ft, [
      e(ct, {
        cmd: a(r).InsertShape,
        label: o.$t("toolbar.insert.shapes.name"),
        "icon-name": "shapes_24",
        placement: "bottom-start",
        show: l.value,
        "onUpdate:show": s[1] || (s[1] = (n) => l.value = n)
      }, {
        popover: p(() => [
          e(_t, {
            show: l.value,
            "onUpdate:show": s[0] || (s[0] = (n) => l.value = n),
            cmd: a(r).InsertShape,
            title: o.$t("toolbar.insert.shapes.title")
          }, null, 8, ["show", "cmd", "title"])
        ]),
        _: 1
      }, 8, ["cmd", "label", "show"])
    ]));
  }
}), mt = /* @__PURE__ */ B({
  __name: "InsertTextBox",
  setup(i) {
    const { t } = q(), l = I(L), o = k([
      {
        label: `${t("toolbar.insert.textBox.horizontal")}`,
        key: "text",
        disabled: !1,
        icon: h("pptHorizontalTextBox_16")
      },
      {
        label: `${t("toolbar.insert.textBox.vertical")}`,
        key: "vertText",
        disabled: !1,
        icon: h("pptVerticalTextBox_16")
      }
    ]);
    function s(n) {
      l.run(r.InsertTextBox, { value: n.value });
    }
    return (n, c) => (y(), A(te, {
      cmd: a(r).InsertTextBox,
      label: n.$t("toolbar.insert.textBox.name"),
      "icon-name": "textBox_24",
      "command-handler": s,
      dropdownOptions: o.value
    }, null, 8, ["cmd", "label", "dropdownOptions"]));
  }
}), De = 9, Dt = /* @__PURE__ */ B({
  __name: "InsertSymbol",
  setup(i) {
    const t = F(), l = I(L), { t: o } = q(), s = k(!1), n = f(() => (t == null ? void 0 : t.getters["file/recentSymbols"]) || []), c = f(() => {
      const g = T(x(), De), S = T(m(), De);
      let w = [
        {
          key: "recentTitle",
          type: "render",
          render: () => X("div", { class: "symbol-title" }, `${o("toolbar.insert.symbol.recent")}`)
        },
        {
          key: "recentPanel",
          type: "render",
          render: () => d(g, !1)
        }
      ], _ = [
        {
          key: "allTitle",
          type: "render",
          render: () => X("div", { class: "symbol-title" }, `${o("toolbar.insert.symbol.all")}`)
        },
        {
          key: "allPanel",
          type: "render",
          render: () => d(S, !0)
        }
      ];
      return g.length > 0 ? [...w, ..._] : [..._];
    });
    function d(g, S) {
      return X(
        "div",
        {
          style: {
            padding: "2px 8px 8px"
          }
        },
        g.map(
          (w) => X(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: `repeat(${De}, 25px)`,
                gap: "2px"
              }
            },
            w.map(
              (_) => X(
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
                  onClick: (v) => {
                    s.value = !1, v.stopPropagation(), u(_, S);
                  }
                },
                String.fromCodePoint(_)
              )
            )
          )
        )
      );
    }
    function b(g) {
      l.run(r.InsertSymbol, { value: g.value });
    }
    function u(g, S = !0) {
      S && t.commit("file/addRecentSymbols", g), l.run(r.InsertSymbol, { value: String(g) });
    }
    function x() {
      const g = [], S = [...n.value, ...g], w = [];
      for (const _ of S)
        w.includes(_) || w.push(_);
      return w.slice(0, De);
    }
    function m() {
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
    function T(g, S = 6) {
      const w = [];
      for (let _ = 0; _ < g.length; _ += S)
        w.push(g.slice(_, _ + S));
      return w;
    }
    return (g, S) => (y(), A(te, {
      cmd: a(r).InsertSymbol,
      label: g.$t("toolbar.insert.symbol.name"),
      "icon-name": "symbol_24",
      "command-handler": b,
      dropdownOptions: c.value,
      modelValue: s.value,
      "onUpdate:modelValue": S[0] || (S[0] = (w) => s.value = w)
    }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]));
  }
}), Mt = /* @__PURE__ */ J(Dt, [["__scopeId", "data-v-5db2dd6d"]]), zt = { style: { display: "flex", gap: "8px" } }, No = /* @__PURE__ */ B({
  __name: "InsertGroup",
  setup(i) {
    const t = I(Pe, null), l = F(), o = I(L), { t: s } = q();
    k([
      {
        label: `${s("toolbar.insert.audio.device")}`,
        key: "device",
        disabled: !1,
        icon: h("embedAudio_16")
      },
      {
        label: `${s("toolbar.insert.audio.link")}`,
        key: "link",
        disabled: !1,
        icon: h("linkToAudio_16")
      },
      {
        label: `${s("toolbar.insert.audio.deviceBg")}`,
        key: "deviceBg",
        disabled: !1,
        icon: h("embedBackgroundMusic_16")
      },
      {
        label: `${s("toolbar.insert.audio.linkBg")}`,
        key: "linkBg",
        disabled: !1,
        icon: h("linkBackgroundMusic_16")
      }
    ]), k([
      {
        label: `${s("toolbar.insert.video.device")}`,
        key: "device",
        disabled: !1,
        icon: h("embedVideo_16")
      },
      {
        label: `${s("toolbar.insert.video.link")}`,
        key: "link",
        disabled: !1,
        icon: h("linkToVideo_16")
      }
    ]);
    function n() {
      ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(new Event("HeaderFooter"));
    }
    function c() {
      l.commit("panel/openPanel", Re.CommentPanel), l.commit("panel/setShowHideComment", !0), o.run(r.ShowHideComment, { type: Y.SET, value: !0 }), l.commit("command/setAddCommentComposing", !0);
    }
    function d() {
      ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(new Event("LinkSetting"));
    }
    function b() {
      o.run(r.InsertPicture, void 0);
    }
    return (u, x) => (y(), R("div", zt, [
      e(Ke, {
        title: u.$t("toolbar.start.newFromLayout"),
        cmd: a(r).NewSlide,
        label: u.$t("toolbar.start.new"),
        "icon-name": "addNewPpt_24",
        tooltip: u.$t("toolbar.start.new")
      }, null, 8, ["title", "cmd", "label", "tooltip"]),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(G, {
        cmd: a(r).InsertPicture,
        label: u.$t("toolbar.insert.picture.name"),
        "icon-name": "picture_24",
        active: !1,
        tooltip: u.$t("toolbar.insert.picture.title"),
        commandHandler: b
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(a(Rt), {
        "command-service": a(o),
        cmd: a(r).InsertPicture,
        "screenshot-icon": "common-icon-insert--pptx--screenshot_24",
        "doodle-icon": "common-icon-insert--pptx--doodle_24"
      }, null, 8, ["command-service", "cmd"]),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(ut),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(mt),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(Mt),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(G, {
        cmd: a(r).InsertComment,
        label: u.$t("toolbar.insert.comment.name"),
        "icon-name": "comment_24",
        active: !1,
        tooltip: u.$t("toolbar.insert.comment.title"),
        commandHandler: c
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(G, {
        cmd: a(r).InsertHeaderFooter,
        label: u.$t("toolbar.insert.headerAndFooter.name"),
        "icon-name": "headerFooter_24",
        tooltip: u.$t("toolbar.insert.headerAndFooter.title"),
        active: !1,
        commandHandler: n
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(G, {
        cmd: a(r).InsertLink,
        label: u.$t("toolbar.insert.link.name"),
        "icon-name": "hyperlink_24",
        tooltip: u.$t("toolbar.insert.link.title"),
        active: !1,
        commandHandler: d
      }, null, 8, ["cmd", "label", "tooltip"])
    ]));
  }
}), Vt = { class: "global-basic-display-text label-text" }, Ut = { class: "global-basic-display-text label-text" }, Gt = /* @__PURE__ */ B({
  __name: "SmallIconTextButton",
  props: {
    label: {},
    tooltip: {},
    disabled: { type: Boolean },
    iconName: {},
    showArrow: { type: Boolean },
    active: { type: Boolean },
    buttonWidth: {},
    buttonHeight: { default: 20 },
    show: { type: Boolean },
    padding: { default: 0 }
  },
  setup(i) {
    const t = i, l = f(() => ({ name: t.iconName })), o = {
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
    }, s = {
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
    }, n = f(() => t.active ? s : o);
    return (c, d) => {
      const b = E("n-icon"), u = E("n-button"), x = E("n-config-provider");
      return y(), A(x, { "theme-overrides": n.value }, {
        default: p(() => [
          i.tooltip ? (y(), A(a(ce), { key: 0 }, {
            trigger: p(() => [
              e(u, {
                class: "small-icon-btn button-content",
                disabled: i.disabled,
                style: W({ width: "max-content", height: i.buttonHeight + "px", display: "flex", padding: i.padding + "px" })
              }, {
                default: p(() => [
                  e(a(Q), {
                    name: l.value.name,
                    size: 16,
                    style: { "margin-right": "5px" }
                  }, null, 8, ["name"]),
                  P("span", Vt, V(i.label), 1),
                  i.showArrow ? (y(), A(b, {
                    key: 0,
                    size: "12",
                    style: { "margin-left": "2px" },
                    class: ue(i.show ? "rotate-180" : "")
                  }, {
                    default: p(() => [
                      e(a(me))
                    ]),
                    _: 1
                  }, 8, ["class"])) : Z("", !0)
                ]),
                _: 1
              }, 8, ["disabled", "style"])
            ]),
            default: p(() => [
              le(" " + V(i.tooltip), 1)
            ]),
            _: 1
          })) : (y(), A(u, {
            key: 1,
            class: "small-icon-btn button-content",
            disabled: i.disabled,
            title: i.label,
            style: W({ width: "max-content", height: i.buttonHeight + "px", padding: i.padding + "px" })
          }, {
            default: p(() => [
              e(a(Q), {
                name: l.value.name,
                size: 16,
                style: { "margin-right": "5px" }
              }, null, 8, ["name"]),
              P("span", Ut, V(i.label), 1),
              i.showArrow ? (y(), A(b, {
                key: 0,
                size: "12",
                style: { "margin-left": "2px" },
                class: ue(i.show ? "rotate-180" : "")
              }, {
                default: p(() => [
                  e(a(me))
                ]),
                _: 1
              }, 8, ["class"])) : Z("", !0)
            ]),
            _: 1
          }, 8, ["disabled", "title", "style"]))
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), Wt = /* @__PURE__ */ J(Gt, [["__scopeId", "data-v-1a6ce8e6"]]), qt = /* @__PURE__ */ B({
  __name: "CommandSmallIconTextButton",
  props: {
    cmd: {},
    label: {},
    iconName: {},
    tooltip: {},
    showArrow: { type: Boolean },
    show: { type: Boolean },
    disabled: { type: Boolean },
    useDisabled: { type: Boolean, default: !1 },
    padding: {},
    commandHandler: {}
  },
  setup(i) {
    const t = i, l = F(), o = f(() => l == null ? void 0 : l.getters["command/can"](t.cmd)), s = I(L);
    function n() {
      if (t.commandHandler) {
        t.commandHandler(t.cmd);
        return;
      }
      s.run(t.cmd, void 0);
    }
    return (c, d) => (y(), R("div", null, [
      e(Wt, {
        label: i.label,
        "button-height": 24,
        "icon-name": i.iconName,
        disabled: i.useDisabled ? i.disabled : !o.value,
        showArrow: i.showArrow,
        tooltip: i.tooltip,
        show: i.show,
        padding: i.padding,
        onClick: n
      }, null, 8, ["label", "icon-name", "disabled", "showArrow", "tooltip", "show", "padding"])
    ]));
  }
}), ve = /* @__PURE__ */ J(qt, [["__scopeId", "data-v-f8cbe21d"]]), jt = {
  key: 0,
  class: "global-basic-display-text label-text"
}, Yt = { class: "global-basic-display-text label-text" }, Jt = /* @__PURE__ */ B({
  __name: "SmallIconDropDown",
  props: /* @__PURE__ */ He({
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
  emits: /* @__PURE__ */ He(["update:show"], ["update:modelValue"]),
  setup(i, { emit: t }) {
    const l = F(), o = Oe(i, "modelValue"), s = f(() => l == null ? void 0 : l.getters["command/can"](n.cmd)), n = i, c = f(() => ({ name: n.iconName })), d = {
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
    }, b = I(L), u = f(() => l == null ? void 0 : l.getters["command/getVal"](n.cmd)), x = Ue(f(() => n.menuItems), o, u), m = f(() => n.isActiveOption ? Ve(n.menuItems, u, n.isActiveOption) : ({ node: S, option: w }) => S);
    oe(() => o.value, (S) => {
      !n.isActiveOption || !n.getValueCommand || S && b.run(n.getValueCommand, { value: void 0 });
    });
    function T(S, w) {
      if (w.noTrigger) return;
      const _ = n.paramBool ? { value: { value: S, ...w.param ?? {} } } : { value: S };
      b.run(n.cmd, _);
    }
    function g(S) {
      o.value = S;
    }
    return (S, w) => {
      const _ = E("n-icon"), v = E("n-button"), $ = E("n-dropdown"), C = E("n-config-provider");
      return y(), A(C, { "theme-overrides": d }, {
        default: p(() => [
          i.tooltip ? (y(), A(a(ce), { key: 0 }, {
            trigger: p(() => [
              P("div", null, [
                e($, {
                  trigger: "click",
                  size: "small",
                  options: a(x),
                  onSelect: T,
                  "render-option": m.value,
                  "on-update:show": g
                }, {
                  default: p(() => [
                    e(v, {
                      class: "small-icon-btn button-content",
                      disabled: i.useDisabled ? i.disabled : !s.value,
                      style: W({ width: "100%", height: i.buttonHeight + "px", padding: i.padding + "px" })
                    }, {
                      default: p(() => [
                        e(a(Q), it(c.value, {
                          size: 16,
                          style: { marginRight: i.marginRight + "px" }
                        }), null, 16, ["style"]),
                        i.label ? (y(), R("span", jt, V(i.label), 1)) : Z("", !0),
                        i.showArrow ? (y(), A(_, {
                          key: 1,
                          size: "12",
                          style: { "margin-left": "2px" },
                          class: ue(o.value ? "rotate-180" : "")
                        }, {
                          default: p(() => [
                            e(a(me))
                          ]),
                          _: 1
                        }, 8, ["class"])) : Z("", !0)
                      ]),
                      _: 1
                    }, 8, ["disabled", "style"])
                  ]),
                  _: 1
                }, 8, ["options", "render-option"])
              ])
            ]),
            default: p(() => [
              le(" " + V(i.tooltip), 1)
            ]),
            _: 1
          })) : (y(), A($, {
            key: 1,
            trigger: "click",
            size: "small",
            options: a(x),
            onSelect: T,
            "render-option": m.value,
            "on-update:show": g
          }, {
            default: p(() => [
              e(v, {
                class: "small-icon-btn button-content",
                disabled: i.useDisabled ? i.disabled : !s.value,
                style: W({ width: "100%", height: i.buttonHeight + "px", padding: i.padding + "px" })
              }, {
                default: p(() => [
                  e(a(Q), it(c.value, {
                    size: 16,
                    style: { "margin-right": "5px" }
                  }), null, 16),
                  P("span", Yt, V(i.label), 1),
                  i.showArrow ? (y(), A(_, {
                    key: 0,
                    size: "12",
                    style: { "margin-left": "2px" },
                    class: ue(o.value ? "rotate-180" : "")
                  }, {
                    default: p(() => [
                      e(a(me))
                    ]),
                    _: 1
                  }, 8, ["class"])) : Z("", !0)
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
}), ne = /* @__PURE__ */ J(Jt, [["__scopeId", "data-v-1d4a1d02"]]), Kt = { style: { display: "flex", gap: "8px" } }, Oo = /* @__PURE__ */ B({
  __name: "ReviewGroup",
  setup(i) {
    const { t } = q(), l = F(), o = f(() => l.getters["command/getVal"](r.DeleteComment)), s = I(L), n = k(!1), c = f(() => l.getters["panel/showHideComment"]), d = f(() => l.getters["panel/showCommentAdvanced"]), b = f(() => l.getters["command/can"](r.ShowHideComment)), u = f(() => [
      {
        label: `${t("toolbar.review.deleteCurrentComment")}`,
        key: re.DELETE_CURRENT_COMMENT,
        disabled: (o.value & re.DELETE_CURRENT_COMMENT) !== re.DELETE_CURRENT_COMMENT,
        icon: h("deleteComment_16"),
        noIcon: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            m({ type: Y.SET, value: re.DELETE_CURRENT_COMMENT });
          }
        }
      },
      {
        label: `${t("toolbar.review.deleteCurrentSlide")}`,
        key: re.DELETE_CURRENT_SLIDE,
        disabled: (o.value & re.DELETE_CURRENT_SLIDE) !== re.DELETE_CURRENT_SLIDE,
        icon: h("clearSlideMarkup_16"),
        noIcon: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            m({ type: Y.SET, value: re.DELETE_CURRENT_SLIDE });
          }
        }
      },
      {
        label: `${t("toolbar.review.deleteAllComments")}`,
        key: re.DELETE_ALL_COMMENTS,
        disabled: (o.value & re.DELETE_ALL_COMMENTS) !== re.DELETE_ALL_COMMENTS,
        icon: h("clearPresentationMarkup_16"),
        noIcon: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            m({ type: Y.SET, value: re.DELETE_ALL_COMMENTS });
          }
        }
      }
    ]);
    oe(() => n.value, (_) => {
      _ && s.run(r.DeleteComment, { type: Y.GET, value: 0 });
    });
    function x() {
      l.commit("panel/openPanel", Re.CommentPanel), l.commit("panel/setShowHideComment", !0), s.run(r.ShowHideComment, { type: Y.SET, value: !0 }), l.commit("command/setAddCommentComposing", !0);
    }
    function m(_) {
      s.run(r.DeleteComment, _);
    }
    function T() {
      g(!c.value);
    }
    function g(_) {
      l.commit("panel/setShowHideComment", _), _ ? l.commit("panel/openPanel", Re.CommentPanel) : l.commit("panel/closePanel", Re.CommentPanel), s.run(r.ShowHideComment, { type: Y.SET, value: _ });
    }
    function S() {
      const _ = !d.value;
      l.commit("panel/setShowCommentAdvanced", _), s.run(r.ShowHideCommentFlag, { type: Y.SET, value: _ });
    }
    function w(_) {
      c.value || T(), s.run(_, void 0);
    }
    return (_, v) => {
      const $ = E("n-space");
      return y(), R("div", Kt, [
        e($, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: p(() => [
            e(ve, {
              cmd: a(r).InsertComment,
              label: _.$t("toolbar.review.insertComment"),
              "icon-name": "insertComment_16",
              tooltip: _.$t("toolbar.review.insertComment"),
              "command-handler": x,
              disabled: a(s).isReadOnly(),
              useDisabled: !0
            }, null, 8, ["cmd", "label", "tooltip", "disabled"]),
            e(ne, {
              cmd: a(r).DeleteComment,
              label: _.$t("toolbar.review.deleteComment"),
              "icon-name": "deleteComment_16",
              "menu-items": u.value,
              "button-width": 100,
              modelValue: n.value,
              "onUpdate:modelValue": v[0] || (v[0] = (C) => n.value = C),
              disabled: a(s).isReadOnly()
            }, null, 8, ["cmd", "label", "menu-items", "modelValue", "disabled"])
          ]),
          _: 1
        }),
        e($, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: p(() => [
            e(ve, {
              cmd: a(r).PreviousComment,
              label: "",
              "icon-name": "previousComment_16",
              "button-width": 30,
              tooltip: _.$t("toolbar.review.previousComment"),
              padding: 8,
              commandHandler: (C) => w(C)
            }, null, 8, ["cmd", "tooltip", "commandHandler"]),
            e(ve, {
              cmd: a(r).NextComment,
              label: "",
              "icon-name": "nextComment_16",
              "button-width": 30,
              tooltip: _.$t("toolbar.review.nextComment"),
              padding: 8,
              commandHandler: (C) => w(C)
            }, null, 8, ["cmd", "tooltip", "commandHandler"])
          ]),
          _: 1
        }),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(G, {
          cmd: a(r).ShowHideCommentFlag,
          label: _.$t(d.value ? "toolbar.review.hideComment" : "toolbar.review.showComment"),
          "icon-name": d.value ? "hideComments_24" : "showComments_24",
          "is-active": !1,
          disabled: c.value,
          commandHandler: S
        }, null, 8, ["cmd", "label", "icon-name", "disabled"]),
        e(G, {
          cmd: a(r).ShowHideComment,
          label: _.$t("toolbar.review.commentList"),
          "icon-name": "commentList_24",
          active: c.value,
          tooltip: _.$t("toolbar.review.commentList"),
          disabled: !b.value,
          commandHandler: T,
          "is-active": !0
        }, null, 8, ["cmd", "label", "active", "tooltip", "disabled"])
      ]);
    };
  }
}), Xt = { style: { display: "flex", gap: "8px" } }, Lo = /* @__PURE__ */ B({
  __name: "SlideShowGroup",
  setup(i) {
    const t = F(), l = I(L), o = f(() => t == null ? void 0 : t.getters["command/active"](r.ShowHideSlide));
    function s(c) {
      l.run(r.Play, { value: c });
    }
    function n() {
      l.run(r.ShowHideSlide, { value: !o.value });
    }
    return (c, d) => (y(), R("div", Xt, [
      e(G, {
        cmd: a(r).Play,
        label: c.$t("toolbar.slideShow.playFromStart"),
        "icon-name": "startFromBeginning_24",
        active: !1,
        tooltip: c.$t("toolbar.slideShow.playFromStart"),
        commandHandler: () => s("playFromStart")
      }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
      e(G, {
        cmd: a(r).Play,
        label: c.$t("toolbar.slideShow.playFromCurrent"),
        "icon-name": "playFromCurrentSlide_24",
        active: !1,
        tooltip: c.$t("toolbar.slideShow.playFromCurrent"),
        commandHandler: () => s("playFromCurrent")
      }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
      e(G, {
        cmd: a(r).ShowHideSlide,
        label: c.$t(o.value ? "toolbar.slideShow.showSlide" : "toolbar.slideShow.hideSlide"),
        "icon-name": o.value ? "showSlide" : "hideSlide",
        "is-active": !1,
        tooltip: c.$t("toolbar.slideShow.hideSlide"),
        commandHandler: n
      }, null, 8, ["cmd", "label", "icon-name", "tooltip"])
    ]));
  }
}), bt = /* @__PURE__ */ B({
  __name: "AlignHorizontalGroup",
  props: {
    cmd: {},
    showJustify: { type: Boolean, default: !0 },
    showDistribute: { type: Boolean, default: !0 }
  },
  setup(i) {
    const t = F(), l = i, o = f(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), s = f(() => t == null ? void 0 : t.getters["command/getVal"](l.cmd)), n = I(L), c = {
      Right: 0,
      // 右对齐
      Left: 1,
      // 左对齐
      Center: 2,
      // 居中
      Justify: 3,
      // 两端对齐
      Distribute: 4
      // 分散对齐
    };
    function d(b) {
      const u = { value: b };
      n.run(l.cmd, u);
    }
    return (b, u) => {
      const x = E("n-space");
      return y(), A(x, null, {
        default: p(() => [
          e(a(ye), {
            active: s.value === "left",
            disabled: !o.value,
            onClick: u[0] || (u[0] = (m) => d(c.Left)),
            "icon-name": "ribbonAlignLeft_16",
            tooltip: b.$t("toolbar.start.horizontalAlignLeft"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(a(ye), {
            active: s.value === "center",
            disabled: !o.value,
            onClick: u[1] || (u[1] = (m) => d(c.Center)),
            "icon-name": "ribbonAlignCenter_16",
            tooltip: b.$t("toolbar.start.horizontalAlignCenter"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(a(ye), {
            active: s.value === "right",
            disabled: !o.value,
            onClick: u[2] || (u[2] = (m) => d(c.Right)),
            "icon-name": "ribbonAlignRight_16",
            tooltip: b.$t("toolbar.start.horizontalAlignRight"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          i.showJustify ? (y(), A(a(ye), {
            key: 0,
            active: s.value === "justify",
            disabled: !o.value,
            onClick: u[3] || (u[3] = (m) => d(c.Justify)),
            "icon-name": "justify_16",
            tooltip: b.$t("toolbar.start.horizontalAlignJustify"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])) : Z("", !0),
          i.showDistribute ? (y(), A(a(ye), {
            key: 1,
            active: s.value === "distribute",
            disabled: !o.value,
            onClick: u[4] || (u[4] = (m) => d(c.Distribute)),
            "icon-name": "distributedAlignment_16",
            tooltip: b.$t("toolbar.start.horizontalAlignDistribute"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])) : Z("", !0)
        ]),
        _: 1
      });
    };
  }
}), Qt = {
  key: 1,
  class: "list-item"
}, Zt = /* @__PURE__ */ B({
  __name: "ListSmallIconWithArrow",
  props: {
    cmd: {},
    iconName: {},
    space: { default: 0 },
    placement: { default: "bottom-start" },
    tooltip: {},
    customLabel: {}
  },
  setup(i) {
    const t = i, l = f(() => ({ name: t.iconName })), o = F(), s = k(!1), n = k("default"), c = I(L), d = f(() => o == null ? void 0 : o.getters["command/can"](t.cmd)), b = f(() => o == null ? void 0 : o.getters["command/bullet"](t.cmd)), u = {
      [r.Bullet]: { getCmd: r.GetBulletList, listName: "bulletList" },
      [r.Numbering]: { getCmd: r.GetNumberingList, listName: "numberingList" }
    }, x = f(() => o == null ? void 0 : o.getters["command/" + u[t.cmd].listName]);
    function m(N) {
      return b.value && x.value[N].tag == b.value.tag && (x.value[N].char == b.value.char || x.value[N].char == b.value.type) ? "active list-item" : "list-item";
    }
    function T(N) {
      return {
        fontFamily: N.typeface,
        display: "flex",
        width: t.cmd == r.Bullet ? "" : "25px",
        height: "25px",
        justifyContent: "flex-end",
        alignItems: "center"
      };
    }
    const g = f(() => {
      let N = {};
      return s.value ? (N = {
        backgroundColor: "var(--active-bg)"
      }, N) : (n.value === "hover" && (N = {
        backgroundColor: "var(--hover-bg)"
      }), N);
    });
    oe(s, (N) => {
      N && c.run(u[t.cmd].getCmd, void 0);
    }), oe(d, (N) => {
      N && c.run(u[t.cmd].getCmd, void 0);
    });
    const S = {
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
      }
    }, _ = {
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
    }, v = {
      Button: {
        // default
        color: "var(--active-bg)",
        border: "transparent",
        borderRadiusMedium: "4px",
        // focus
        borderFocus: "transparent",
        colorFocus: "transparent",
        // hover
        colorHover: "var(--hover-bg)",
        borderHover: "transparent",
        rippleColor: "var(--hover-bg)",
        // active / pressed
        colorPressed: "var(--active-bg)",
        borderPressed: "transparent",
        // disabled
        borderDisabled: "transparent"
      }
    }, $ = f(() => b.value ? v : s.value ? _ : n.value === "hover" ? w : S);
    function C(N) {
      s.value = N;
    }
    function H(N) {
      N || (N = { type: 0, typeface: "", tag: "", charlist: [], char: "", index: 0 }), s.value = !1, c.run(t.cmd, { value: N });
    }
    function M(N) {
    }
    function U() {
      let N = null;
      b.value ? (N = { type: 0, typeface: "", tag: "", charlist: [], char: "", index: 0 }, c.run(t.cmd, { value: N })) : (N = x.value[0], c.run(t.cmd, { value: N }));
    }
    return (N, K) => {
      const Te = E("n-button"), we = E("n-icon"), Le = E("n-grid-item"), Ne = E("n-grid"), pt = E("n-space"), vt = E("n-button-group"), gt = E("n-config-provider");
      return y(), R("div", null, [
        e(gt, { "theme-overrides": $.value }, {
          default: p(() => [
            e(a(ce), null, {
              trigger: p(() => [
                e(vt, {
                  onMouseup: K[2] || (K[2] = (be) => n.value = "hover"),
                  onMouseleave: K[3] || (K[3] = (be) => n.value = "default"),
                  onMouseenter: K[4] || (K[4] = (be) => n.value = "hover")
                }, {
                  default: p(() => [
                    e(Te, {
                      class: "small-icon-btn",
                      disabled: !d.value
                    }, {
                      default: p(() => [
                        e(a(Q), {
                          name: l.value.name,
                          size: 16,
                          onClick: U
                        }, null, 8, ["name"])
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    e(a(We), {
                      trigger: "click",
                      placement: i.placement,
                      show: s.value,
                      "onUpdate:show": [
                        K[1] || (K[1] = (be) => s.value = be),
                        C
                      ],
                      "show-arrow": !1,
                      space: i.space
                    }, {
                      trigger: p(() => [
                        e(Te, {
                          class: "small-icon-btn-arrow",
                          disabled: !d.value,
                          style: W(g.value)
                        }, {
                          icon: p(() => [
                            e(we, { size: "12" }, {
                              default: p(() => [
                                se(e(a(Ie), null, null, 512), [
                                  [de, s.value]
                                ]),
                                se(e(a(me), null, null, 512), [
                                  [de, !s.value]
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["disabled", "style"])
                      ]),
                      default: p(() => [
                        P("div", null, [
                          e(Ne, {
                            "x-gap": 12,
                            "y-gap": 8,
                            cols: 3
                          }, {
                            default: p(() => [
                              e(Le, null, {
                                default: p(() => [
                                  e(a(ce), null, {
                                    trigger: p(() => [
                                      P("div", {
                                        class: "list-item",
                                        onClick: K[0] || (K[0] = (be) => H(null))
                                      }, V(N.$t(`toolbar.start.${i.cmd}.none`)), 1)
                                    ]),
                                    default: p(() => [
                                      le(" " + V(N.$t(`toolbar.start.${i.cmd}.none`)), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }),
                              (y(!0), R(pe, null, ge(x.value, (be, at) => (y(), A(Le, {
                                key: at.toString(),
                                onClick: (nt) => H(be)
                              }, {
                                default: p(() => [
                                  e(a(ce), null, {
                                    trigger: p(() => [
                                      be.type === 1 ? (y(), R("div", {
                                        key: 0,
                                        class: ue(m(Number(at)))
                                      }, [
                                        (y(!0), R(pe, null, ge(be.charlist, (nt, ft) => (y(), R("div", {
                                          style: { display: "flex", "align-items": "center" },
                                          key: ft.toString()
                                        }, [
                                          P("span", {
                                            style: W(T(be))
                                          }, V(nt), 5),
                                          K[5] || (K[5] = P("div", { style: { width: "25px", height: "1px", border: "none", "border-top": "1px solid #000", margin: "0px 5px" } }, null, -1))
                                        ]))), 128))
                                      ], 2)) : (y(), R("div", Qt))
                                    ]),
                                    default: p(() => [
                                      le(" " + V(N.$t(`toolbar.start.${i.cmd}.${be.title}`)), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]))), 128))
                            ]),
                            _: 1
                          }),
                          i.customLabel ? (y(), A(a(O), {
                            key: 0,
                            horizontal: ""
                          })) : Z("", !0),
                          i.customLabel ? (y(), A(pt, {
                            key: 1,
                            class: "custom-label",
                            onClick: M
                          }, {
                            default: p(() => [
                              le(V(i.customLabel), 1)
                            ]),
                            _: 1
                          })) : Z("", !0)
                        ])
                      ]),
                      _: 1
                    }, 8, ["placement", "show", "space"])
                  ]),
                  _: 1
                })
              ]),
              default: p(() => [
                le(" " + V(i.tooltip), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["theme-overrides"])
      ]);
    };
  }
}), Me = /* @__PURE__ */ J(Zt, [["__scopeId", "data-v-4e50ba61"]]), el = { style: { display: "flex", height: "100%" } }, tl = { class: "setting-group" }, ll = /* @__PURE__ */ B({
  __name: "SettingGroup",
  props: /* @__PURE__ */ He({
    command: {},
    disabled: {},
    defaultValue: {},
    label: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(i) {
    const t = I(Pe, null), l = F(), o = Oe(i, "modelValue"), s = i;
    oe(() => o.value, (c) => {
      c && n();
    }, { immediate: !0 });
    function n() {
      switch (s.command) {
        case Ce.Font:
        case Ce.Paragraph:
          var c = new Event(s.command);
          c.defaultValue = s.defaultValue, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(c);
          break;
        case Ce.Shape:
          l.commit("panel/openPanel", Re.SetShapeAndTextPanel);
          break;
      }
    }
    return (c, d) => {
      const b = E("n-button");
      return y(), R("div", el, [
        qe(c.$slots, "default", {}, void 0, !0),
        P("div", tl, [
          e(a(ce), null, {
            trigger: p(() => [
              e(b, {
                class: "setting-group-icon",
                disabled: i.disabled,
                onClick: n,
                style: { border: "none", padding: "0", outline: "none", height: "auto" }
              }, {
                default: p(() => [
                  e(a(Q), {
                    size: 8,
                    name: "arrowDownRight"
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: p(() => [
              le(" " + V(i.label), 1)
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
}), Ye = /* @__PURE__ */ J(ll, [["__scopeId", "data-v-725d0a61"]]), ol = { class: "toolbar-group" }, al = { style: { display: "flex", gap: "8px" } }, nl = { style: { display: "flex" } }, rl = { style: { display: "flex", gap: "8px" } }, il = /* @__PURE__ */ B({
  __name: "ParaStyleGroup",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(i) {
    const t = I(L), l = F(), { t: o } = q(), s = f(() => l == null ? void 0 : l.getters["command/can"](r.ParagraphSetting)), n = f(() => l == null ? void 0 : l.getters["command/paragraphData"]), c = Oe(i, "modelValue"), d = f(() => {
      let g = "";
      n.value.spaceLineRule === null ? g = null : n.value.spaceLineRule === 2 ? g = "fixed" : [1, 1.5, 2].includes(n.value.spaceLine) ? g = { 1: "single", 1.5: "oneHalf", 2: "double" }[n.value.spaceLine] || "" : n.value.spaceLine >= 0 && (g = "multiple");
      let S = "none";
      return n.value.indFirstLine == null ? S = null : n.value.indFirstLine === 0 ? S = "none" : Number(n.value.indFirstLine) > 0 ? S = "firstLine" : S = "hang", {
        alignment: n.value.algn,
        indentBeforeText: n.value.indLeft,
        special: S,
        by: n.value.indFirstLine == null ? null : Math.abs(Number(n.value.indFirstLine)),
        spaceBefore: n.value.spaceBefore,
        spaceAfter: n.value.spaceAfter,
        lineSpace: g,
        at: g === null ? null : /fixed|multiple/.test(g) ? n.value.spaceLine : 0
      };
    }), b = k([
      {
        label: `${o("toolbar.start.lineSpacing.one")}`,
        key: "one",
        disabled: !1
      },
      {
        label: `${o("toolbar.start.lineSpacing.oneHalf")}`,
        key: "oneHalf",
        disabled: !1
      },
      {
        label: `${o("toolbar.start.lineSpacing.two")}`,
        key: "two",
        disabled: !1
      },
      {
        label: `${o("toolbar.start.lineSpacing.twoHalf")}`,
        key: "twoHalf",
        disabled: !1
      },
      {
        label: `${o("toolbar.start.lineSpacing.three")}`,
        key: "three",
        disabled: !1
      },
      {
        label: `${o("toolbar.start.lineSpacing.option")}`,
        key: "option",
        disabled: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            c.value = !0;
          }
        }
      }
    ]), u = k([
      {
        label: `${o("toolbar.start.textDirection.horizontal")}`,
        key: Se.HORIZONTAL,
        disabled: !1,
        icon: h("horizontal_16")
      },
      {
        label: `${o("toolbar.start.textDirection.vertical")}`,
        key: Se.VERTICAL,
        disabled: !1,
        icon: h("vertical_16")
      },
      {
        label: `${o("toolbar.start.textDirection.rotate90")}`,
        key: Se.ROTATE_90,
        disabled: !1,
        icon: h("textRotateAllText90_16")
      },
      {
        label: `${o("toolbar.start.textDirection.rotate270")}`,
        key: Se.ROTATE_270,
        disabled: !1,
        icon: h("textRotateAllText270_16")
      }
      // {
      //   label: `${t('toolbar.start.textDirection.stacked')}`,
      //   key: "stacked",
      //   disabled: false,
      //   icon: renderIcon("ppt_text_stacked_16__clip_cell"),
      // },
      // {
      //   type: 'divider',
      //   key: 'divider2'
      // },
      // {
      //   label: `${t('toolbar.start.textDirection.option')}`,
      //   key: "option",
      //   disabled: false,
      //   noTrigger: true,
      //   props: {
      //     onClick: () => {
      //       //  弹出菜单
      //     }
      //   }
      // },
    ]), x = f(() => [
      {
        label: `${o("toolbar.start.alignText.top")}`,
        key: 0,
        disabled: !1,
        icon: h("alignTextTop_16")
      },
      {
        label: `${o("toolbar.start.alignText.middle")}`,
        key: 1,
        disabled: !1,
        icon: h("alignTextCenter_16")
      },
      {
        label: `${o("toolbar.start.alignText.bottom")}`,
        key: 2,
        disabled: !1,
        icon: h("alignTextBottom_16")
      }
    ]);
    function m() {
      t.run(r.DecreaseListLevel, { value: "decrease" });
    }
    function T() {
      t.run(r.IncreaseListLevel, { value: "increase" });
    }
    return (g, S) => {
      const w = E("n-space");
      return y(), R("div", ol, [
        e(Ye, {
          command: a(Ce).Paragraph,
          disabled: !s.value,
          defaultValue: d.value,
          label: g.$t("toolbar.start.paragraph"),
          modelValue: c.value,
          "onUpdate:modelValue": S[0] || (S[0] = (_) => c.value = _)
        }, {
          default: p(() => [
            e(w, { vertical: "" }, {
              default: p(() => [
                P("div", al, [
                  e(Me, {
                    cmd: a(r).Bullet,
                    "icon-name": "bullets_16",
                    tooltip: g.$t("toolbar.start.bullet.title"),
                    enabled: !1,
                    showArrow: !0
                  }, null, 8, ["cmd", "tooltip"]),
                  e(Me, {
                    cmd: a(r).Numbering,
                    "icon-name": "numbering_16",
                    tooltip: g.$t("toolbar.start.numbering.title"),
                    enabled: !1,
                    showArrow: !0
                  }, null, 8, ["cmd", "tooltip"]),
                  e(a(O), {
                    vertical: !0,
                    height: 25,
                    style: { margin: "0px" }
                  }),
                  e(j, {
                    cmd: a(r).DecreaseListLevel,
                    "icon-name": "decreaseIndent_16",
                    tooltip: g.$t("toolbar.start.decreaseListLevel"),
                    class: "global-small-icon-button",
                    commandHandler: m
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).IncreaseListLevel,
                    "icon-name": "increaseIndent_16",
                    tooltip: g.$t("toolbar.start.increaseListLevel"),
                    class: "global-small-icon-button",
                    commandHandler: T
                  }, null, 8, ["cmd", "tooltip"]),
                  e(a(O), {
                    vertical: !0,
                    height: 25,
                    style: { margin: "0px" }
                  }),
                  P("div", nl, [
                    e(ne, {
                      cmd: a(r).AlignText,
                      tooltip: g.$t("toolbar.start.alignText.title"),
                      "icon-name": "alignText_16",
                      "menu-items": x.value,
                      "button-width": 40,
                      isActiveOption: !0,
                      isActive: !0,
                      "margin-right": 1,
                      paramBool: !1
                    }, null, 8, ["cmd", "tooltip", "menu-items"]),
                    e(ne, {
                      cmd: a(r).TextDirection,
                      tooltip: g.$t("toolbar.start.textDirection.title"),
                      "icon-name": "textDirection_16",
                      "menu-items": u.value,
                      "button-width": 40,
                      isActiveOption: !0,
                      isActive: !0,
                      "margin-right": 1,
                      paramBool: !1
                    }, null, 8, ["cmd", "tooltip", "menu-items"])
                  ])
                ]),
                P("div", rl, [
                  e(bt, {
                    cmd: a(r).AlignHorizontal
                  }, null, 8, ["cmd"]),
                  e(ne, {
                    cmd: a(r).LineSpacing,
                    tooltip: g.$t("toolbar.start.lineSpacing.title"),
                    "icon-name": "lineSpacing_16",
                    "menu-items": b.value,
                    "button-width": 40,
                    isActiveOption: !0,
                    isActive: !0,
                    "margin-right": 1,
                    paramBool: !1
                  }, null, 8, ["cmd", "tooltip", "menu-items"])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["command", "disabled", "defaultValue", "label", "modelValue"])
      ]);
    };
  }
}), sl = /* @__PURE__ */ J(il, [["__scopeId", "data-v-5a605e70"]]), dl = { class: "toolbar-group" }, cl = { style: { display: "flex", gap: "8px" } }, ul = { style: { display: "flex", gap: "8px", "justify-content": "space-around" } }, ml = /* @__PURE__ */ B({
  __name: "TextStyleGroup",
  setup(i) {
    const t = F(), l = k([]), o = et("pptx", Qe), s = f(() => t == null ? void 0 : t.getters["command/can"](r.FontSetting)), n = f(() => t == null ? void 0 : t.getters["command/textPropertyData"]);
    async function c() {
      (ee == null || ee.length == 0) && await lt(), ee && ee.length !== l.value.length && (l.value = ee.map(({ fullName: b }) => ({
        label: b,
        value: b
      })));
    }
    const d = f(() => ({
      latinFontName: n.value.latinFontName,
      fontStyle: n.value.fontStyle,
      size: n.value.fontSize || null,
      asianFontName: n.value.easianFontName,
      fontColor: n.value.fontColor,
      underline: n.value.underline,
      underlineColor: n.value.underlineColor,
      effect: {
        strikethrough: n.value.strike,
        smallCaps: n.value.smallCaps,
        allCaps: n.value.allCaps,
        equalize: !1
      },
      offset: n.value.offset,
      spacing: n.value.textSpace > 0 ? "expanded" : n.value.textSpace < 0 ? "condensed" : "normal",
      by: n.value.textSpace,
      kerning: !0,
      kerningValue: 12
    }));
    return (b, u) => {
      const x = E("n-space");
      return y(), R("div", dl, [
        e(Ye, {
          command: a(Ce).Font,
          disabled: !s.value,
          defaultValue: d.value,
          label: b.$t("toolbar.start.font")
        }, {
          default: p(() => [
            e(x, { vertical: "" }, {
              default: p(() => [
                P("div", cl, [
                  P("span", { onClick: c }, [
                    e(Be, {
                      cmd: a(r).FontName,
                      options: l.value,
                      width: 140,
                      type: "font"
                    }, null, 8, ["cmd", "options"])
                  ]),
                  e(Be, {
                    cmd: a(r).FontSize,
                    options: a(o),
                    width: 70,
                    "validate-input": a(tt)
                  }, null, 8, ["cmd", "options", "validate-input"]),
                  e(j, {
                    cmd: a(r).IncreaseFontSize,
                    "icon-name": "increaseFontSize_16",
                    tooltip: b.$t("toolbar.start.increaseFontSize"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).DecreaseFontSize,
                    "icon-name": "decreaseFontSize_16",
                    tooltip: b.$t("toolbar.start.decreaseFontSize"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"])
                ]),
                P("div", ul, [
                  e(j, {
                    cmd: a(r).Bold,
                    "icon-name": "bold_16",
                    tooltip: b.$t("toolbar.start.bold"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).Italic,
                    "icon-name": "italic_16",
                    tooltip: b.$t("toolbar.start.italic"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).Underline,
                    "icon-name": "underline_16",
                    tooltip: b.$t("toolbar.start.underline"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).Strikeout,
                    "icon-name": "strikethrough_16",
                    tooltip: b.$t("toolbar.start.strikeout"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).Superscript,
                    "icon-name": "superscript_16",
                    tooltip: b.$t("toolbar.start.superscript"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).Subscript,
                    "icon-name": "subscript_16",
                    tooltip: b.$t("toolbar.start.subscript"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(Ge, {
                    "icon-name": "fontColor_16",
                    tooltip: b.$t("toolbar.start.fontClolor"),
                    class: "global-small-icon-dropdown-button",
                    cmd: a(r).FontColor,
                    to: "body"
                  }, null, 8, ["tooltip", "cmd"]),
                  e(j, {
                    cmd: a(r).ClearAllFormatting,
                    "icon-name": "clearFormatting_16",
                    tooltip: b.$t("toolbar.start.clearAllFormatting"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["command", "disabled", "defaultValue", "label"])
      ]);
    };
  }
}), bl = /* @__PURE__ */ J(ml, [["__scopeId", "data-v-575e7ccf"]]), pl = { style: { display: "flex", gap: "8px" } }, Fo = /* @__PURE__ */ B({
  __name: "UndoRedoGroup",
  setup(i) {
    return (t, l) => (y(), R("div", pl, [
      e(G, {
        cmd: a(r).Undo,
        label: t.$t("toolbar.start.undo"),
        "icon-name": "Ribbon_Word_undo_24__clip_cell"
      }, null, 8, ["cmd", "label"]),
      e(G, {
        cmd: a(r).Redo,
        label: t.$t("toolbar.start.redo"),
        "icon-name": "Ribbon_Word_redo_24__clip_cell"
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), vl = /* @__PURE__ */ B({
  __name: "Section",
  setup(i) {
    var m, T, g, S, w, _;
    const t = I(Pe, null), l = I(L), o = F(), { t: s } = q(), n = f(() => o == null ? void 0 : o.getters["command/enabledList"](r.Section)), c = f(() => {
      var v;
      return ((v = o == null ? void 0 : o.getters["command/sectionInfo"]) == null ? void 0 : v.sectionName) || s("dialogs.section.defaultName");
    }), d = {
      add: {
        label: `${s("toolbar.start.section.add")}`,
        key: "add",
        disabled: !((m = n.value) != null && m.add),
        icon: h("addSection_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var C;
            if (!((C = n.value) != null && C.add)) return;
            var v = new Event("Rename");
            v.callback = (H) => {
              l.run(r.Section, { value: { name: H, cmd: "add" } });
            }, v.options = { title: s("dialogs.section.add"), name: s("dialogs.section.name"), defaultValue: s("dialogs.section.defaultName"), confirmName: s("common.confirm") }, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(v);
          }
        }
      },
      rename: {
        label: `${s("toolbar.start.section.rename")}`,
        key: "rename",
        disabled: !((T = n.value) != null && T.rename),
        icon: h("renameSection_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var C;
            if (!((C = n.value) != null && C.rename)) return;
            var v = new Event("Rename");
            v.callback = (H) => {
              l.run(r.Section, { value: { name: H, cmd: "rename" } });
            }, v.options = { title: s("dialogs.section.title"), name: s("dialogs.section.name"), defaultValue: c.value, confirmName: s("dialogs.rename") }, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(v);
          }
        }
      },
      divider1: {
        type: "divider",
        key: "divider1"
      },
      remove: {
        label: `${s("toolbar.start.section.remove")}`,
        key: "remove",
        disabled: !((g = n.value) != null && g.remove),
        icon: h("deleteSection_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var v;
            (v = n.value) != null && v.remove && l.run(r.Section, { value: { cmd: "remove" } });
          }
        }
      },
      removeAll: {
        label: `${s("toolbar.start.section.removeAll")}`,
        key: "removeAll",
        disabled: !((S = n.value) != null && S.removeAll),
        icon: h("deleteAllSections_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var v;
            (v = n.value) != null && v.removeAll && l.run(r.Section, { value: { cmd: "deleteAll" } });
          }
        }
      },
      divider2: {
        type: "divider",
        key: "divider2"
      },
      collapse: {
        label: `${s("toolbar.start.section.collapse")}`,
        key: "collapse",
        disabled: !((w = n.value) != null && w.collapse),
        icon: h("collapseAll_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var v;
            (v = n.value) != null && v.collapse && l.run(r.Section, { value: { cmd: "collapse" } });
          }
        }
      },
      expand: {
        label: `${s("toolbar.start.section.expand")}`,
        key: "expand",
        disabled: !((_ = n.value) != null && _.expand),
        icon: h("expandAll_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var v;
            (v = n.value) != null && v.expand && l.run(r.Section, { value: { cmd: "expand" } });
          }
        }
      }
    }, b = k(Object.values(d));
    oe(() => n.value, (v) => {
      for (let $ in v)
        u($) && x(d[$]) && (d[$].disabled = !v[$]);
      b.value = Object.values(d);
    }, { immediate: !0 });
    function u(v) {
      return !!d[v];
    }
    function x(v) {
      return v.disabled !== void 0;
    }
    return (v, $) => (y(), A(ne, {
      cmd: a(r).Section,
      label: v.$t("toolbar.start.section.title"),
      "icon-name": "section_16",
      "menu-items": b.value,
      paramBool: !1
    }, null, 8, ["cmd", "label", "menu-items"]));
  }
}), gl = /* @__PURE__ */ J(vl, [["__scopeId", "data-v-f9c3d331"]]), fl = { style: { display: "flex", gap: "8px" } }, hl = /* @__PURE__ */ B({
  __name: "SlidesGroup",
  setup(i) {
    const t = F(), { t: l } = q(), o = I(L), s = I(Pe, null), n = k([
      {
        label: `${l("toolbar.notesMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: h("standardSlideSize_16")
      },
      {
        label: `${l("toolbar.notesMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: h("widescreenSlideSize_16")
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${l("toolbar.notesMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
            var b;
            var d = new Event("PageSetting");
            d.cmd = r.SetNotesSlideSizeOption, (b = s == null ? void 0 : s.eventTarget) == null || b.dispatchEvent(d);
          }
        }
      }
    ]);
    function c(d, b) {
      if (!d || !b) return;
      const u = t == null ? void 0 : t.getters["command/viewName"];
      if (d.value !== "custom") return o.run(b, { type: Y.SET, value: d.value, viewName: u });
    }
    return (d, b) => {
      const u = E("n-space");
      return y(), R("div", fl, [
        e(Ke, {
          title: d.$t("toolbar.start.newFromLayout"),
          cmd: a(r).NewSlide,
          label: d.$t("toolbar.start.new"),
          "icon-name": "addNewPpt_24",
          tooltip: d.$t("toolbar.start.new")
        }, null, 8, ["title", "cmd", "label", "tooltip"]),
        e(Ke, {
          title: d.$t("toolbar.start.layout"),
          cmd: a(r).InsertLayout,
          label: d.$t("toolbar.start.layout"),
          "icon-name": "layout_24",
          tooltip: d.$t("toolbar.start.layout")
        }, null, 8, ["title", "cmd", "label", "tooltip"]),
        e(te, {
          cmd: a(r).NotesSlideSize,
          label: d.$t("toolbar.notesMaster.slideSize.name"),
          "icon-name": "ribbonSlideSize_24",
          dropdownOptions: n.value,
          commandHandler: c,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(u, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: p(() => [
            e(ve, {
              cmd: a(r).ResetSlide,
              label: d.$t("toolbar.start.reset"),
              "icon-name": "reset_16",
              "button-width": 52,
              tooltip: d.$t("toolbar.start.reset")
            }, null, 8, ["cmd", "label", "tooltip"]),
            e(gl)
          ]),
          _: 1
        })
      ]);
    };
  }
}), yl = {
  class: "toolbar-group",
  style: { display: "flex", gap: "8px" }
}, _l = /* @__PURE__ */ B({
  __name: "ClipboardGroup",
  setup(i) {
    const t = I(L), l = F(), o = f(() => l.getters["command/formatPaintEndabled"]), s = f(() => l.getters["command/active"](r.FormatPaint));
    function n() {
      let d = s.value;
      t.run(r.FormatPaint, { value: { isLock: !1, isActive: !d } }), l.commit("command/setState", { cmd: r.FormatPaint, ui: { value: !d } });
    }
    function c() {
      l.commit("command/setState", { cmd: r.FormatPaint, ui: { value: !0 } }), t.run(r.FormatPaint, { value: { isLock: !0, isActive: !0 } });
    }
    return (d, b) => {
      const u = E("n-space");
      return y(), R("div", yl, [
        e(G, {
          cmd: a(r).FormatPaint,
          label: d.$t("toolbar.start.formatPainter"),
          "icon-name": "formatPainter_24",
          disabled: !o.value,
          commandHandler: n,
          onDblclick: c
        }, null, 8, ["cmd", "label", "disabled"]),
        e(G, {
          cmd: a(r).Paste,
          label: d.$t("toolbar.start.paste.title"),
          "icon-name": "ribbonPaste_24"
        }, null, 8, ["cmd", "label"]),
        e(u, {
          vertical: "",
          style: { gap: "4px", "margin-top": "5px" }
        }, {
          default: p(() => [
            e(j, {
              cmd: a(r).Cut,
              label: d.$t("toolbar.start.cut"),
              "icon-name": "cut_16",
              tooltip: d.$t("toolbar.start.cut")
            }, null, 8, ["cmd", "label", "tooltip"]),
            e(j, {
              cmd: a(r).Copy,
              label: d.$t("toolbar.start.copy.title"),
              "icon-name": "copy_16",
              tooltip: d.$t("toolbar.start.copy.title")
            }, null, 8, ["cmd", "label", "tooltip"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Sl = { style: { display: "flex", gap: "8px" } }, Tl = /* @__PURE__ */ B({
  __name: "TableInsertAndDelete",
  setup(i) {
    const t = F(), { t: l } = q(), o = I(L), s = f(() => t.getters["command/getVal"](r.TableDelete)), n = f(() => [
      {
        label: `${l("toolbar.tableTools.deleteRow")}`,
        key: Ee.DELETE_ROW,
        disabled: (s.value & Ee.DELETE_ROW) !== Ee.DELETE_ROW,
        icon: h("deleteRows_16"),
        noIcon: !1
      },
      {
        label: `${l("toolbar.tableTools.deleteColumn")}`,
        key: Ee.DELETE_COLUMN,
        disabled: (s.value & Ee.DELETE_COLUMN) !== Ee.DELETE_COLUMN,
        icon: h("deleteColumns_16"),
        noIcon: !1
      }
    ]);
    function c(u) {
      o.run(r.TableDelete, { type: Y.SET, value: u.value });
    }
    function d(u, x) {
      o.run(u, { value: x });
    }
    function b(u, x) {
      o.run(u, { value: x });
    }
    return (u, x) => {
      const m = E("n-space");
      return y(), R("div", Sl, [
        e(te, {
          cmd: a(r).TableDelete,
          label: u.$t("toolbar.tableTools.delete"),
          "icon-name": "deleteTable_24",
          "command-handler": c,
          dropdownOptions: n.value,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(m, {
          vertical: "",
          style: { "justify-content": "center" }
        }, {
          default: p(() => [
            e(ve, {
              cmd: a(r).InsertRow,
              label: u.$t("toolbar.tableTools.insertRowByTop"),
              "icon-name": "insertRowAbove_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertRowByTop"),
              commandHandler: (T) => d(T, "top")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
            e(ve, {
              cmd: a(r).InsertRow,
              label: u.$t("toolbar.tableTools.insertRowByBottom"),
              "icon-name": "insertRowBelow_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertRowByBottom"),
              commandHandler: (T) => d(T, "bottom")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"])
          ]),
          _: 1
        }),
        e(m, {
          vertical: "",
          style: { "justify-content": "center" }
        }, {
          default: p(() => [
            e(ve, {
              cmd: a(r).InsertColumn,
              label: u.$t("toolbar.tableTools.insertColumnByLeft"),
              "icon-name": "insertColumnLeft_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertColumnByLeft"),
              commandHandler: (T) => b(T, "left")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
            e(ve, {
              cmd: a(r).InsertColumn,
              label: u.$t("toolbar.tableTools.insertColumnByRight"),
              "icon-name": "insertColumnRight_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertColumnByRight"),
              commandHandler: (T) => b(T, "right")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), wl = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAAAOVJREFUeAHtljEOgyAUhh+Nl+jQBM7A0rE9uR3bAa5Qtl6iCYXBlCAY8D1Y5E9M1IDf90AFgJGjh8U3pJQW8DFKKbFcfG5X/mV29ueX+SXChidoEGv/NSxwVylPtZ1yD3EVMEAmhDslM1l2j9s0GYEc/Px4GughUApvIlADJxfYgruv6+2PuM8ERCmonKf6kYxA7bCTCmDgaAEsHCVAAd8tQAXfJUAJrxaghlcJtIAXC7SC+6z+hG4tN73gSQGttegF98lOQQ94VqAXPCnQE+6zege21nPILKmYJKcgVXm40x0ZocwPaUT2rDPmQ6sAAAAASUVORK5CYII=", xl = { class: "text-highlight-color-panel-selector" }, $l = { class: "global-basic-display-text action-text" }, Cl = { class: "standard-row" }, kl = ["onClick"], El = /* @__PURE__ */ B({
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
  setup(i, { emit: t }) {
    const { t: l, te: o } = q(), s = i, n = t, c = k(s.val || "");
    function d(w) {
      let _ = {
        background: w.hex ? w.hex : w
      };
      return w === c.value && (_.border = "1px solid white", _.outline = "1px solid red", _.width = "12px", _.height = "12px"), _;
    }
    function b(w) {
      if (typeof w == "string") {
        if (w === c.value) {
          n("select", "noFill");
          return;
        }
        w = Je[w];
      }
      n("select", typeof w == "string" ? S(w) : w);
    }
    function u() {
      n("select", "noFill");
    }
    function x(w) {
      const _ = "toolbar.start.textHighlight." + Je[w];
      return o(_) === !1 ? l("colorPalette.defaultToolTip") : l(_);
    }
    function m(w) {
      const _ = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(w);
      return _ ? {
        r: parseInt(_[1], 16),
        g: parseInt(_[2], 16),
        b: parseInt(_[3], 16)
      } : null;
    }
    function T(w, _, v) {
      const $ = (C) => C.toString(16).padStart(2, "0");
      return `#${$(w)}${$(_)}${$(v)}`.toUpperCase();
    }
    function g(w) {
      const _ = w.match(/\d+/g);
      return !_ || _.length < 3 ? null : {
        r: Number(_[0]),
        g: Number(_[1]),
        b: Number(_[2])
      };
    }
    function S(w) {
      const _ = m(w) || g(w);
      return _ ? T(_.r, _.g, _.b) : w;
    }
    return (w, _) => {
      const v = E("n-space");
      return y(), R("div", null, [
        P("div", xl, [
          P("div", {
            class: ue(["none-fill", ["none-fill", { selected: c.value == "" }]]),
            onClick: u
          }, [
            e(v, { horizontal: "" }, {
              default: p(() => [
                P("div", {
                  class: "button-icon",
                  style: W({ backgroundImage: `url(${a(wl)})` })
                }, null, 4),
                P("div", $l, V(w.$t("toolbar.start.textHighlightNone")), 1)
              ]),
              _: 1
            })
          ], 2),
          P("div", Cl, [
            (y(!0), R(pe, null, ge(i.customColors, ($) => (y(), R("div", { key: $ }, [
              e(a(ce), null, {
                trigger: p(() => [
                  P("span", {
                    class: "color-cell",
                    style: W(d($)),
                    onClick: (C) => b($)
                  }, null, 12, kl)
                ]),
                default: p(() => [
                  le(" " + V(x($.hex ? $.hex : $)), 1)
                ]),
                _: 2
              }, 1024)
            ]))), 128))
          ])
        ])
      ]);
    };
  }
}), Al = /* @__PURE__ */ J(El, [["__scopeId", "data-v-6a708950"]]), Rl = /* @__PURE__ */ B({
  __name: "TextHighlightColorPickerTrigger",
  props: {
    val: {},
    placement: { default: "bottom-start" },
    space: {},
    trigger: { default: "click" },
    to: { type: [Boolean, String], default: "body" }
  },
  emits: ["select", "show"],
  setup(i, { emit: t }) {
    const l = t, o = k(!1);
    function s(c) {
      l("show", !1), o.value = !1, l("select", c);
    }
    function n(c) {
      l("show", c);
    }
    return (c, d) => (y(), R("div", null, [
      e(a(We), {
        trigger: i.trigger,
        placement: i.placement,
        show: o.value,
        "onUpdate:show": [
          d[0] || (d[0] = (b) => o.value = b),
          n
        ],
        "show-arrow": !1,
        space: i.space,
        to: i.to
      }, {
        trigger: p(() => [
          qe(c.$slots, "default")
        ]),
        default: p(() => [
          e(Al, {
            val: i.val,
            onSelect: s
          }, null, 8, ["val"])
        ]),
        _: 3
      }, 8, ["trigger", "placement", "show", "space", "to"])
    ]));
  }
}), Bl = /* @__PURE__ */ B({
  __name: "CommandTextHighlightSmallButton",
  props: {
    cmd: {},
    tooltip: {},
    iconName: {},
    showFill: { type: Boolean },
    showAuto: { type: Boolean },
    defaultColor: {},
    recentColors: {},
    showTheme: { type: Boolean },
    showMoreColor: { type: Boolean },
    isSelectEvent: { type: Boolean },
    to: { type: [Boolean, String] }
  },
  setup(i) {
    const t = F(), l = I(L), o = k(!1), s = i, n = f(() => t == null ? void 0 : t.getters["command/can"](s.cmd)), c = f(() => t == null ? void 0 : t.getters["command/getVal"](s.cmd));
    function d(m, T) {
      return Object.keys(m).find((g) => m[g] === T);
    }
    const b = f(() => d(Je, c.value));
    function u(m) {
      const T = { value: m };
      l.run(s.cmd, T);
    }
    function x(m) {
      o.value = m;
    }
    return (m, T) => (y(), A(Rl, {
      val: b.value,
      to: i.to,
      onSelect: u,
      onShow: x
    }, {
      default: p(() => [
        e(a(xt), {
          "icon-name": i.iconName,
          disabled: !n.value,
          tooltip: i.tooltip,
          "sub-showing": o.value,
          "show-color-cube": !0,
          "icon-color": i.showFill ? b.value : b.value || "rgb(0, 0, 0)",
          onClick: T[0] || (T[0] = ke(() => {
          }, ["stop"]))
        }, null, 8, ["icon-name", "disabled", "tooltip", "sub-showing", "icon-color"])
      ]),
      _: 1
    }, 8, ["val", "to"]));
  }
}), Hl = { class: "toolbar-group" }, Il = { style: { display: "flex", gap: "8px" } }, Pl = { style: { display: "flex", gap: "8px" } }, Nl = /* @__PURE__ */ B({
  __name: "TableFontStyle",
  setup(i) {
    const t = F(), l = k([]), o = et("pptx", Qe), s = f(() => t == null ? void 0 : t.getters["command/can"](r.FontSetting)), n = f(() => t == null ? void 0 : t.getters["command/textPropertyData"]);
    async function c() {
      (ee == null || ee.length == 0) && await lt(), ee && ee.length !== l.value.length && (l.value = ee.map(({ fullName: b }) => ({
        label: b,
        value: b
      })));
    }
    const d = f(() => ({
      latinFontName: n.value.latinFontName,
      fontStyle: n.value.fontStyle,
      size: n.value.fontSize || null,
      asianFontName: n.value.easianFontName,
      fontColor: n.value.fontColor,
      underline: n.value.underline,
      underlineColor: n.value.underlineColor,
      effect: {
        strikethrough: n.value.strike,
        smallCaps: n.value.smallCaps,
        allCaps: n.value.allCaps,
        equalize: !1
      },
      offset: n.value.offset,
      spacing: n.value.textSpace > 0 ? "expanded" : n.value.textSpace < 0 ? "condensed" : "normal",
      by: n.value.textSpace,
      kerning: !0,
      kerningValue: 12
    }));
    return (b, u) => {
      const x = E("n-space");
      return y(), R("div", Hl, [
        e(Ye, {
          label: b.$t("toolbar.tableTools.fontStyle"),
          command: a(Ce).Font,
          disabled: !s.value,
          defaultValue: d.value
        }, {
          default: p(() => [
            e(x, {
              vertical: "",
              style: { "align-items": "center" }
            }, {
              default: p(() => [
                P("div", Il, [
                  P("span", { onClick: c }, [
                    e(Be, {
                      cmd: a(r).FontName,
                      options: l.value,
                      width: 140,
                      type: "font"
                    }, null, 8, ["cmd", "options"])
                  ]),
                  e(Be, {
                    cmd: a(r).FontSize,
                    options: a(o),
                    width: 70,
                    "validate-input": a(tt)
                  }, null, 8, ["cmd", "options", "validate-input"])
                ]),
                P("div", Pl, [
                  e(j, {
                    cmd: a(r).Bold,
                    "icon-name": "bold_16",
                    tooltip: b.$t("toolbar.start.bold"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).Italic,
                    "icon-name": "italic_16",
                    tooltip: b.$t("toolbar.start.italic"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).Underline,
                    "icon-name": "underline_16",
                    tooltip: b.$t("toolbar.start.underline"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(a(O), {
                    vertical: !0,
                    height: 25,
                    margin: "0px 12px"
                  }),
                  e(Bl, {
                    cmd: a(r).HeightLightColor,
                    "icon-name": "textHighlightNoFill_16",
                    tooltip: b.$t("toolbar.start.highlightColor"),
                    class: "global-small-icon-dropdown-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(Ge, {
                    "icon-name": "fontColor_16",
                    tooltip: b.$t("toolbar.start.fontClolor"),
                    class: "global-small-icon-dropdown-button",
                    cmd: a(r).FontColor,
                    to: "body"
                  }, null, 8, ["tooltip", "cmd"])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["label", "command", "disabled", "defaultValue"])
      ]);
    };
  }
}), Ol = /* @__PURE__ */ J(Nl, [["__scopeId", "data-v-633430fc"]]), Ll = /* @__PURE__ */ B({
  __name: "AlignVerticalGroup",
  props: {
    cmd: {}
  },
  setup(i) {
    const t = F(), l = i, o = f(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), s = f(() => t == null ? void 0 : t.getters["command/getVal"](l.cmd)), n = I(L), c = {
      Top: 0,
      //0
      Center: 1,
      //1
      Bottom: 2,
      //2
      Justified: 3,
      //3
      Distributed: 4
      //4
    };
    function d(b) {
      const u = { value: b };
      n.run(l.cmd, u);
    }
    return (b, u) => {
      const x = E("n-space");
      return y(), A(x, null, {
        default: p(() => [
          e(a(ye), {
            active: s.value == 0,
            disabled: !o.value,
            onClick: u[0] || (u[0] = (m) => d(c.Top)),
            "icon-name": "alignTextTop_16",
            tooltip: b.$t("toolbar.start.verticalAlignTop"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(a(ye), {
            active: s.value == 1,
            disabled: !o.value,
            onClick: u[1] || (u[1] = (m) => d(c.Center)),
            "icon-name": "alignTextCenter_16",
            tooltip: b.$t("toolbar.start.verticalAlignCenter"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(a(ye), {
            active: s.value == 2,
            disabled: !o.value,
            onClick: u[2] || (u[2] = (m) => d(c.Bottom)),
            "icon-name": "alignTextBottom_16",
            tooltip: b.$t("toolbar.start.verticalAlignBottom"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])
        ]),
        _: 1
      });
    };
  }
}), Fl = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, Dl = {
  key: 0,
  style: { margin: "0 4px" }
}, Ml = /* @__PURE__ */ B({
  __name: "CommandSmallDropDown",
  props: {
    cmd: {},
    iconName: {},
    tooltip: {},
    showArrow: { type: Boolean, default: !0 },
    buttonWidth: { default: 50 },
    buttonHeight: { default: 25 },
    menuItems: {},
    label: {},
    isActive: { type: Boolean, default: !1 },
    isActiveOption: { type: Boolean }
  },
  emits: ["update:show"],
  setup(i, { emit: t }) {
    const l = F(), o = i, s = f(() => ({ name: o.iconName })), n = k(!1), c = k("default"), d = f(() => l == null ? void 0 : l.getters["command/can"](o.cmd)), b = I(L), u = f(() => l == null ? void 0 : l.getters["command/getVal"](o.cmd)), x = Ue(f(() => o.menuItems), n, u), m = f(() => o.isActiveOption ? Ve(o.menuItems, u, o.isActiveOption) : ({ node: C, option: H }) => C), T = {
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
    }, g = {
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
    }, S = {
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
    }, w = f(() => n.value ? S : c.value === "hover" ? g : T);
    function _(C, H) {
      if (H.noTrigger)
        return;
      const M = { value: C };
      b.run(o.cmd, M);
    }
    function v(C) {
      n.value = C;
    }
    const $ = f(() => {
      let C = {};
      return n.value ? (C = {
        backgroundColor: "var(--active-bg)"
      }, C) : (c.value === "hover" && (C = {
        backgroundColor: "var(--hover-bg)"
      }), C);
    });
    return (C, H) => {
      const M = E("n-button"), U = E("n-icon"), N = E("n-button-group"), K = E("n-dropdown"), Te = E("n-config-provider");
      return y(), A(Te, { "theme-overrides": w.value }, {
        default: p(() => [
          e(K, {
            trigger: "click",
            size: "small",
            options: a(x),
            onSelect: _,
            "render-option": m.value,
            "on-update:show": v
          }, {
            default: p(() => [
              i.tooltip ? (y(), A(a(ce), { key: 0 }, {
                trigger: p(() => [
                  e(N, {
                    onMouseup: H[0] || (H[0] = (we) => c.value = "hover"),
                    onMouseleave: H[1] || (H[1] = (we) => c.value = "default")
                  }, {
                    default: p(() => [
                      e(M, {
                        class: "small-icon-btn",
                        disabled: !d.value,
                        style: W({ width: i.label ? "auto" : "22px" })
                      }, {
                        default: p(() => [
                          e(a(Q), {
                            name: s.value.name,
                            size: 16
                          }, null, 8, ["name"]),
                          i.label ? (y(), R("span", Fl, V(i.label), 1)) : Z("", !0)
                        ]),
                        _: 1
                      }, 8, ["disabled", "style"]),
                      e(M, {
                        class: "small-icon-btn-arrow",
                        disabled: !d.value,
                        style: W($.value)
                      }, {
                        icon: p(() => [
                          e(U, { size: "12" }, {
                            default: p(() => [
                              se(e(a(Ie), null, null, 512), [
                                [de, n.value]
                              ]),
                              se(e(a(me), null, null, 512), [
                                [de, !n.value]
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
                default: p(() => [
                  le(" " + V(i.tooltip), 1)
                ]),
                _: 1
              })) : (y(), A(N, {
                key: 1,
                onMouseup: H[2] || (H[2] = (we) => c.value = "hover"),
                onMouseleave: H[3] || (H[3] = (we) => c.value = "default")
              }, {
                default: p(() => [
                  e(M, {
                    class: "small-icon-btn",
                    disabled: !d.value,
                    style: W({ width: i.label ? "auto" : "22px" })
                  }, {
                    default: p(() => [
                      e(a(Q), {
                        name: s.value.name,
                        size: 16
                      }, null, 8, ["name"]),
                      i.label ? (y(), R("span", Dl, V(i.label), 1)) : Z("", !0)
                    ]),
                    _: 1
                  }, 8, ["disabled", "style"]),
                  e(M, {
                    class: "small-icon-btn-arrow",
                    disabled: !d.value,
                    style: W($.value)
                  }, {
                    icon: p(() => [
                      e(U, { size: "12" }, {
                        default: p(() => [
                          se(e(a(Ie), null, null, 512), [
                            [de, n.value]
                          ]),
                          se(e(a(me), null, null, 512), [
                            [de, !n.value]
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
}), zl = /* @__PURE__ */ J(Ml, [["__scopeId", "data-v-eb2f6b7b"]]), Vl = /* @__PURE__ */ B({
  __name: "TableParaStyle",
  setup(i) {
    const t = F(), { t: l } = q(), o = k([
      {
        label: `${l("toolbar.start.textDirection.horizontal")}`,
        key: Se.HORIZONTAL,
        disabled: !1,
        icon: h("horizontal_16")
      },
      {
        label: `${l("toolbar.start.textDirection.vertical")}`,
        key: Se.VERTICAL,
        disabled: !1,
        icon: h("textDirection_16")
      },
      {
        label: `${l("toolbar.start.textDirection.rotate90")}`,
        key: Se.ROTATE_90,
        disabled: !1,
        icon: h("textRotateAllText90_16")
      },
      {
        label: `${l("toolbar.start.textDirection.rotate270")}`,
        key: Se.ROTATE_270,
        disabled: !1,
        icon: h("textRotateAllText270_16")
      }
      // {
      //   label: `${t('toolbar.start.textDirection.stacked')}`,
      //   key: "stacked",
      //   disabled: false,
      //   icon: renderIcon("textStacked_16"),
      // },
      // {
      //   type: 'divider',
      //   key: 'divider2'
      // },
      // {
      //   label: `${t('toolbar.start.textDirection.option')}`,
      //   key: "option",
      //   disabled: false,
      //   noTrigger: true,
      //   props: {
      //     onClick: () => {
      //       //  弹出菜单
      //     }
      //   }
      // },
    ]), s = k([
      {
        label: `${l("toolbar.tableTools.normal")}`,
        key: 0,
        disabled: !1,
        noIcon: !0
      },
      {
        label: `${l("toolbar.tableTools.noMargin")}`,
        key: 1,
        disabled: !1,
        noIcon: !0
      },
      {
        label: `${l("toolbar.tableTools.thinMargin")}`,
        key: 2,
        disabled: !1,
        noIcon: !0
      },
      {
        label: `${l("toolbar.tableTools.thickMargin")}`,
        key: 3,
        disabled: !1,
        noIcon: !0
      },
      {
        label: `${l("toolbar.tableTools.customMargin")}`,
        key: 4,
        disabled: !1,
        noIcon: !0,
        noTrigger: !0,
        props: {
          onClick: () => {
            t.commit("panel/openPanel", Re.SetShapeAndTextPanel);
          }
        }
      }
    ]);
    return (n, c) => {
      const d = E("n-space");
      return y(), A(d, null, {
        default: p(() => [
          e(d, { vertical: "" }, {
            default: p(() => [
              e(d, null, {
                default: p(() => [
                  e(bt, {
                    cmd: a(r).AlignHorizontal,
                    showJustify: !1,
                    showDistribute: !1
                  }, null, 8, ["cmd"]),
                  e(a(O), {
                    vertical: !0,
                    height: 25,
                    margin: "0px 2px"
                  }),
                  e(j, {
                    cmd: a(r).IncreaseLineSpacing,
                    "icon-name": "increaseLineSpacing_16",
                    tooltip: n.$t("toolbar.start.increaseLineSpacing")
                  }, null, 8, ["cmd", "tooltip"]),
                  e(j, {
                    cmd: a(r).ReduceLineSpacing,
                    "icon-name": "decreaseLineSpacing_16",
                    tooltip: n.$t("toolbar.start.reduceLineSpacing")
                  }, null, 8, ["cmd", "tooltip"])
                ]),
                _: 1
              }),
              e(d, null, {
                default: p(() => [
                  e(Ll, {
                    cmd: a(r).AlignText
                  }, null, 8, ["cmd"]),
                  e(a(O), {
                    vertical: !0,
                    height: 25,
                    margin: "0px 2px"
                  }),
                  e(zl, {
                    cmd: a(r).TextDirection,
                    "icon-name": "textDirection_16",
                    isActiveOption: !0,
                    tooltip: n.$t("toolbar.start.textDirection.title"),
                    menuItems: o.value,
                    isActive: !0
                  }, null, 8, ["cmd", "tooltip", "menuItems"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          e(te, {
            cmd: a(r).CellMargin,
            "icon-name": "cellMargins_24",
            tooltip: n.$t("toolbar.tableTools.cellMargin"),
            dropdownOptions: s.value,
            "is-active-option": !0,
            label: n.$t("toolbar.tableTools.cellMargin")
          }, null, 8, ["cmd", "tooltip", "dropdownOptions", "label"])
        ]),
        _: 1
      });
    };
  }
}), Ul = { class: "icon-input-number" }, Gl = /* @__PURE__ */ B({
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
    const { t } = q(), l = I(L), o = F(), s = i, n = f(() => o == null ? void 0 : o.getters["command/getVal"](s.cmd)), c = k(n.value), d = k(0);
    oe(() => n.value, (u) => {
      u != c.value && (d.value++, c.value = u);
    });
    function b() {
      if (s.isInputCommand || c.value === null) {
        c.value === null && (c.value = n.value, d.value++);
        return;
      }
      l.run(s.cmd, { value: c.value });
    }
    return (u, x) => (y(), R("div", Ul, [
      e(a(Q), {
        name: i.iconName,
        size: i.iconSize,
        class: "icon"
      }, null, 8, ["name", "size"]),
      (y(), A(St, {
        max: i.max,
        unit: u.$t("unit.cm"),
        step: 0.1,
        min: 0,
        modelValue: c.value,
        "onUpdate:modelValue": x[0] || (x[0] = (m) => c.value = m),
        key: d.value,
        onFocusout: b,
        onKeyup: $t(b, ["enter"]),
        onBlur: b
      }, null, 8, ["max", "unit", "modelValue"]))
    ]));
  }
}), ze = /* @__PURE__ */ J(Gl, [["__scopeId", "data-v-98b35ff0"]]), Wl = /* @__PURE__ */ B({
  __name: "TableSizeGroup",
  setup(i) {
    const t = k(null);
    F();
    const { t: l } = q();
    return I(L), st(t), (o, s) => {
      const n = E("n-space"), c = E("n-form");
      return y(), A(c, {
        ref_key: "panelRoot",
        ref: t,
        style: { display: "flex", gap: "8px" }
      }, {
        default: p(() => [
          e(n, {
            vertical: "",
            style: { "margin-top": "-2px", "margin-right": "5px" }
          }, {
            default: p(() => [
              e(ve, {
                cmd: a(r).EqualRowHeight,
                label: o.$t("toolbar.tableTools.equalRowHeight"),
                "icon-name": "sameHeight_16",
                "button-width": 70,
                tooltip: o.$t("toolbar.tableTools.equalRowHeight")
              }, null, 8, ["cmd", "label", "tooltip"]),
              e(ve, {
                cmd: a(r).EqualColumnWidth,
                label: o.$t("toolbar.tableTools.equalColumnWidth"),
                "icon-name": "pptSameWidth_16",
                "button-width": 70,
                tooltip: o.$t("toolbar.tableTools.equalColumnWidth")
              }, null, 8, ["cmd", "label", "tooltip"])
            ]),
            _: 1
          }),
          e(n, {
            vertical: "",
            style: { gap: "0px 12px" }
          }, {
            default: p(() => [
              e(ze, {
                cmd: a(r).RowHeight,
                "icon-name": "high_16",
                "is-input-command": !1,
                max: 5963.92
              }, null, 8, ["cmd"]),
              e(ze, {
                cmd: a(r).ColWidth,
                "icon-name": "width_16",
                "is-input-command": !1,
                max: 5963.92,
                style: { "margin-top": "8px" }
              }, null, 8, ["cmd"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 512);
    };
  }
}), ql = { style: { display: "flex", gap: "8px" } }, jl = /* @__PURE__ */ B({
  __name: "TableArrangeGroup",
  setup(i) {
    const t = F();
    I(L);
    const l = f(() => t == null ? void 0 : t.getters["command/shapeAlign"]), o = f(() => t == null ? void 0 : t.getters["command/alignTarget"]), { t: s } = q(), n = k([
      {
        label: `${s("toolbar.tableTools.selectTable")}`,
        key: 0,
        disabled: !1,
        icon: h("selectTable_16")
      },
      {
        label: `${s("toolbar.tableTools.selectColumn")}`,
        key: 1,
        disabled: !1,
        icon: h("selectColumn_16")
      },
      {
        label: `${s("toolbar.tableTools.selectRow")}`,
        key: 2,
        disabled: !1,
        icon: h("selectRow_16")
      }
    ]), c = k([
      {
        label: `${s("toolbar.shapeToolbar.bringToFront.bringForward")}`,
        key: "up",
        disabled: !1,
        icon: h("bringForward_16")
      },
      {
        label: `${s("toolbar.shapeToolbar.bringToFront.bringToFront")}`,
        key: "front",
        disabled: !1,
        icon: h("bringToFront_16")
      }
    ]), d = k([
      {
        label: `${s("toolbar.shapeToolbar.sendBackward.sendBackward")}`,
        key: "down",
        disabled: !1,
        icon: h("sendBackward_16")
      },
      {
        label: `${s("toolbar.shapeToolbar.sendBackward.sendToBack")}`,
        key: "behind",
        disabled: !1,
        icon: h("pptSendToBack_16")
      }
    ]), b = f(() => [
      {
        label: `${s("toolbar.shapeToolbar.align.left")}`,
        key: "left",
        disabled: !1,
        icon: h("alignLeft_16"),
        noIcon: !1,
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.center")}`,
        key: "center",
        disabled: !1,
        noIcon: !1,
        icon: h("pptAlignCenter_16"),
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.right")}`,
        key: "right",
        disabled: !1,
        noIcon: !1,
        icon: h("alignRight_16"),
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.top")}`,
        key: "top",
        disabled: !1,
        noIcon: !1,
        icon: h("alignTop_16"),
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.middle")}`,
        key: "middle",
        disabled: !1,
        noIcon: !1,
        icon: h("alignMiddle_16"),
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.bottom")}`,
        key: "bottom",
        disabled: !1,
        noIcon: !1,
        icon: h("alignBottom_16"),
        param: { target: o.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${s("toolbar.shapeToolbar.align.horizontal")}`,
        key: "horizontal",
        noIcon: !1,
        disabled: !(l.value === z.SINGLE || l.value === z.MULTIPLE),
        icon: h("distributeHorizontally_16"),
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.vertical")}`,
        key: "vertical",
        noIcon: !1,
        disabled: !(l.value === z.SINGLE || l.value === z.MULTIPLE),
        icon: h("distributeVertically_16"),
        param: { target: o.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${s("toolbar.shapeToolbar.align.equalWidth")}`,
        key: "equalWidth",
        noIcon: !1,
        disabled: !(l.value === z.BETWEEN_RELATIVE || l.value === z.MULTIPLE),
        icon: h("sameWidth_16"),
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.equalHeight")}`,
        key: "equalHeight",
        noIcon: !1,
        disabled: !(l.value === z.BETWEEN_RELATIVE || l.value === z.MULTIPLE),
        icon: h("sameHeight_16"),
        param: { target: o.value }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.equalSize")}`,
        key: "equalSize",
        noIcon: !1,
        disabled: !(l.value === z.BETWEEN_RELATIVE || l.value === z.MULTIPLE),
        icon: h("sameSize_16"),
        param: { target: o.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${s("toolbar.shapeToolbar.align.alignSlide")}`,
        key: "alignSlide",
        disabled: !1,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSlide"), t.commit("command/setChangeAlignTarget", !0);
          }
        }
      },
      {
        label: `${s("toolbar.shapeToolbar.align.alignSelectedObject")}`,
        key: "alignSelectedObject",
        disabled: l.value === z.SINGLE,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSelectedObject"), t.commit("command/setChangeAlignTarget", !1);
          }
        }
      }
    ]);
    return (u, x) => {
      const m = E("n-space");
      return y(), R("div", ql, [
        e(m, { vertical: "" }, {
          default: p(() => [
            e(ne, {
              cmd: a(r).TableSelect,
              label: u.$t("toolbar.tableTools.select"),
              "icon-name": "selected_16",
              "menu-items": n.value
            }, null, 8, ["cmd", "label", "menu-items"]),
            e(ne, {
              cmd: a(r).ShapeAlign,
              label: u.$t("toolbar.shapeToolbar.align.name"),
              "icon-name": "alignLeft_16",
              "menu-items": b.value,
              "is-active-option": !0,
              "get-value-command": a(r).GetShapeAlign
            }, null, 8, ["cmd", "label", "menu-items", "get-value-command"])
          ]),
          _: 1
        }),
        e(m, { vertical: "" }, {
          default: p(() => [
            e(ne, {
              cmd: a(r).ShapeBringToFront,
              label: u.$t("toolbar.shapeToolbar.bringToFront.name"),
              "icon-name": "bringForward_16",
              "menu-items": c.value
            }, null, 8, ["cmd", "label", "menu-items"]),
            e(ne, {
              cmd: a(r).ShapeSendToBack,
              label: u.$t("toolbar.shapeToolbar.sendBackward.name"),
              "icon-name": "sendBackward_16",
              "menu-items": d.value
            }, null, 8, ["cmd", "label", "menu-items"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Yl = { style: { display: "flex", gap: "0px" } }, Do = /* @__PURE__ */ B({
  __name: "TableToolGroup",
  setup(i) {
    return (t, l) => (y(), R("div", Yl, [
      e(Tl),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 5px"
      }),
      e(Ol),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 5px 0px 0px"
      }),
      e(Vl),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 5px"
      }),
      e(G, {
        cmd: a(r).MergeCells,
        label: t.$t("toolbar.tableTools.mergeCells"),
        "icon-name": "mergeCells_24"
      }, null, 8, ["cmd", "label"]),
      e(G, {
        cmd: a(r).SplitCells,
        label: t.$t("toolbar.tableTools.splitCells"),
        "icon-name": "splitCells_24"
      }, null, 8, ["cmd", "label"]),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 10px"
      }),
      e(Wl),
      e(a(O), {
        vertical: !0,
        height: 65,
        margin: "0px 10px"
      }),
      e(jl)
    ]));
  }
}), Jl = { class: "button-content" }, Kl = { class: "icon-label" }, Xl = { class: "label-area" }, Ql = { class: "global-basic-display-text label-text" }, Zl = { class: "button-content" }, eo = { class: "icon-label" }, to = { class: "label-area" }, lo = { class: "global-basic-display-text label-text" }, oo = /* @__PURE__ */ B({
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
    const t = i, l = {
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
    }, o = {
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
    }, s = f(() => t.active ? o : l);
    return (n, c) => {
      const d = E("n-icon"), b = E("n-button"), u = E("n-config-provider");
      return y(), A(u, { "theme-overrides": s.value }, {
        default: p(() => [
          i.tooltip ? (y(), A(a(ce), { key: 0 }, {
            trigger: p(() => [
              e(b, {
                class: "big-icon-text-btn",
                disabled: i.disabled
              }, {
                default: p(() => [
                  P("div", Jl, [
                    P("div", Kl, [
                      i.noFill ? (y(), A(a(Q), {
                        key: 1,
                        name: i.noFillIconName,
                        size: 24
                      }, null, 8, ["name"])) : (y(), A(a(Q), {
                        key: 0,
                        name: i.iconName,
                        size: 24,
                        iconColor: i.color
                      }, null, 8, ["name", "iconColor"])),
                      P("div", Xl, [
                        P("span", Ql, V(i.label), 1),
                        i.showArrow ? (y(), A(d, {
                          key: 0,
                          size: "12",
                          style: { "margin-left": "2px" },
                          class: ue(i.show ? "rotate-180" : "")
                        }, {
                          default: p(() => [
                            e(a(me))
                          ]),
                          _: 1
                        }, 8, ["class"])) : Z("", !0)
                      ])
                    ])
                  ])
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: p(() => [
              le(" " + V(i.tooltip), 1)
            ]),
            _: 1
          })) : (y(), A(b, {
            key: 1,
            class: "big-icon-text-btn",
            disabled: i.disabled
          }, {
            default: p(() => [
              P("div", Zl, [
                P("div", eo, [
                  i.noFill ? (y(), A(a(Q), {
                    key: 1,
                    name: i.noFillIconName,
                    size: 24
                  }, null, 8, ["name"])) : (y(), A(a(Q), {
                    key: 0,
                    name: i.iconName,
                    size: 24,
                    iconColor: i.color
                  }, null, 8, ["name", "iconColor"])),
                  P("div", to, [
                    P("span", lo, V(i.label), 1),
                    i.showArrow ? (y(), A(d, {
                      key: 0,
                      size: "12",
                      style: { "margin-left": "2px" },
                      class: ue(i.show ? "rotate-180" : "")
                    }, {
                      default: p(() => [
                        e(a(me))
                      ]),
                      _: 1
                    }, 8, ["class"])) : Z("", !0)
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
}), ao = /* @__PURE__ */ J(oo, [["__scopeId", "data-v-eaab02e2"]]), Xe = /* @__PURE__ */ B({
  __name: "CommandBigFillColor",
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
    const t = F(), l = I(L), { standardColors: o, themeColors: s, ensureLoaded: n } = Ct(), c = k(!1), d = f(() => t == null ? void 0 : t.getters["command/can"](u.cmd)), b = k(!1), u = i, x = f(() => t == null ? void 0 : t.getters["file/recentColors"](u.cmd)), m = u.cmd ? f(() => t == null ? void 0 : t.getters["command/getVal"](u.cmd)) : f(() => u.defaultColor || ""), T = f(() => Et(m.value)), g = k(void 0), S = f(() => {
      let $ = T.value || void 0;
      return u.showFill && $ == null ? b.value = !0 : b.value = !1, $ || "#000";
    });
    function w($) {
      const C = { value: $ };
      l.run(u.cmd, C), t.commit("file/addRecentColors", { cmd: u.cmd, recentColor: $ });
    }
    function _($) {
      c.value = $, m.value && m.value.args.length > 0 ? g.value = {
        colorType: m.value.type,
        args: m.value.args
      } : g.value = void 0, $ && n();
    }
    function v() {
      l.run(u.cmd, { value: "noFill" }), b.value = !0;
    }
    return ($, C) => (y(), A(a(kt), {
      val: T.value,
      "standard-colors": a(o),
      "theme-colors": a(s),
      "recent-colors": x.value,
      showFill: i.showFill,
      onSelect: w,
      onShow: _,
      noneColorTitle: i.noneColorTitle,
      onClearFill: v,
      "selected-color-pos": g.value
    }, {
      default: p(() => [
        e(ao, {
          "icon-name": i.iconName,
          label: i.label,
          color: i.showFill ? S.value || "" : S.value || "rgb(0, 0, 0)",
          "no-fill-icon-name": i.noFillIconName,
          tooltip: i.tooltip,
          showArrow: !0,
          onClick: C[0] || (C[0] = ke(() => {
          }, ["stop"])),
          disabled: !d.value,
          noFill: b.value
        }, null, 8, ["icon-name", "label", "color", "no-fill-icon-name", "tooltip", "disabled", "noFill"])
      ]),
      _: 1
    }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "showFill", "noneColorTitle", "selected-color-pos"]));
  }
}), no = { style: { display: "flex", "font-size": "12px" } }, ro = { style: { "margin-right": "4px" } }, io = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, so = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, co = /* @__PURE__ */ B({
  __name: "TableBorderTypeDropDown",
  props: {
    cmd: {},
    iconName: {},
    tooltip: {},
    showArrow: { type: Boolean, default: !0 },
    buttonWidth: { default: 50 },
    buttonHeight: { default: 25 },
    menuItems: {},
    label: {},
    isActive: { type: Boolean, default: !1 },
    isActiveOption: { type: Boolean }
  },
  emits: ["update:show"],
  setup(i, { emit: t }) {
    const l = F(), o = i, s = f(() => ({ name: x.value.iconName })), n = k(!1), c = k("default"), d = f(() => l == null ? void 0 : l.getters["command/can"](o.cmd)), b = I(L), u = f(() => l == null ? void 0 : l.getters["command/getVal"](o.cmd)), x = k(o.menuItems[1]), m = f(() => x.value && x.value.key && (u.value.active & x.value.key) === x.value.key), T = f(() => o.isActiveOption ? Ve(o.menuItems, u, o.isActiveOption, (M) => M.key && (u.value.active & M.key) === M.key || !1) : ({ node: M, option: U }) => M), g = {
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
    }, S = {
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
    }, _ = f(() => n.value ? w : c.value === "hover" ? S : g);
    function v(M, U) {
      U.noTrigger || (x.value = U, b.run(o.cmd, { value: { value: U.key, active: !0 } }));
    }
    function $(M) {
      n.value = M;
    }
    const C = f(() => {
      let M = {};
      return n.value ? (M = {
        backgroundColor: "var(--active-bg)"
      }, M) : (c.value === "hover" && (M = {
        backgroundColor: "var(--hover-bg)"
      }), M);
    });
    function H() {
      b.run(o.cmd, { value: { value: x.value.key, active: !m.value } });
    }
    return (M, U) => {
      const N = E("n-button"), K = E("n-icon"), Te = E("n-button-group"), we = E("n-dropdown"), Le = E("n-config-provider");
      return y(), A(Le, { "theme-overrides": _.value }, {
        default: p(() => [
          P("div", no, [
            P("span", ro, V(M.$t("toolbar.tableStyle.applyTo")), 1),
            e(we, {
              trigger: "manual",
              size: "small",
              options: i.menuItems,
              onSelect: v,
              show: n.value,
              "render-option": T.value,
              "on-update:show": $,
              "on-clickoutside": () => n.value = !1
            }, {
              default: p(() => [
                i.tooltip ? (y(), A(a(ce), { key: 0 }, {
                  trigger: p(() => [
                    e(Te, {
                      onMouseup: U[1] || (U[1] = (Ne) => c.value = "hover"),
                      onMouseleave: U[2] || (U[2] = (Ne) => c.value = "default")
                    }, {
                      default: p(() => [
                        e(N, {
                          class: ue(["small-icon-btn", { active: m.value }]),
                          disabled: !d.value,
                          style: W({ width: i.label ? "auto" : "22px" }),
                          onClick: H
                        }, {
                          default: p(() => [
                            e(a(Q), {
                              name: s.value.name,
                              size: 16,
                              style: W({ marginLeft: i.label ? "4px" : "0px" })
                            }, null, 8, ["name", "style"]),
                            i.label ? (y(), R("span", io, V(i.label), 1)) : Z("", !0)
                          ]),
                          _: 1
                        }, 8, ["disabled", "class", "style"]),
                        e(N, {
                          class: "small-icon-btn-arrow",
                          disabled: !d.value,
                          style: W(C.value),
                          onClick: U[0] || (U[0] = () => n.value = !n.value)
                        }, {
                          icon: p(() => [
                            e(K, { size: "12" }, {
                              default: p(() => [
                                se(e(a(Ie), null, null, 512), [
                                  [de, n.value]
                                ]),
                                se(e(a(me), null, null, 512), [
                                  [de, !n.value]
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
                  default: p(() => [
                    le(" " + V(i.tooltip), 1)
                  ]),
                  _: 1
                })) : (y(), A(Te, {
                  key: 1,
                  onMouseup: U[4] || (U[4] = (Ne) => c.value = "hover"),
                  onMouseleave: U[5] || (U[5] = (Ne) => c.value = "default")
                }, {
                  default: p(() => [
                    e(N, {
                      class: ue(["small-icon-btn", { active: m.value }]),
                      disabled: !d.value,
                      style: W({ width: i.label ? "auto" : "22px" }),
                      onClick: H
                    }, {
                      default: p(() => [
                        e(a(Q), {
                          name: s.value.name,
                          size: 16,
                          style: W({ marginLeft: i.label ? "4px" : "0px" })
                        }, null, 8, ["name", "style"]),
                        i.label ? (y(), R("span", so, V(i.label), 1)) : Z("", !0)
                      ]),
                      _: 1
                    }, 8, ["disabled", "style", "class"]),
                    e(N, {
                      class: "small-icon-btn-arrow",
                      disabled: !d.value,
                      style: W(C.value),
                      onClick: U[3] || (U[3] = () => n.value = !n.value)
                    }, {
                      icon: p(() => [
                        e(K, { size: "12" }, {
                          default: p(() => [
                            se(e(a(Ie), null, null, 512), [
                              [de, n.value]
                            ]),
                            se(e(a(me), null, null, 512), [
                              [de, !n.value]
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
            }, 8, ["options", "show", "render-option", "on-clickoutside"])
          ])
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), uo = /* @__PURE__ */ J(co, [["__scopeId", "data-v-1de6f6bc"]]), mo = ["onMousedown"], bo = /* @__PURE__ */ B({
  __name: "SelectDropDown",
  props: /* @__PURE__ */ He({
    options: {},
    maxWidth: { default: 200 },
    maxHeight: { default: 200 },
    width: { default: 200 },
    disabled: { type: Boolean, default: !1 },
    showToolTips: { type: Boolean, default: !1 },
    otherWidth: { default: 0 }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ He(["change"], ["update:modelValue"]),
  setup(i, { emit: t }) {
    const l = i, o = Oe(i, "modelValue"), s = t, n = k(!1), c = k(null), d = k(null), b = f(() => ({
      display: "flex",
      border: "1px solid var(--button-border)",
      borderRadius: "4px",
      alignItems: "center",
      justifyContent: "space-between",
      width: l.width ? typeof l.width == "number" ? `${l.width}px` : l.width : "auto"
    }));
    oe(
      () => n.value,
      (S, w) => {
        S && setTimeout(() => {
          c && c.value && d.value && c.value.scrollIntoView({ block: "nearest" });
        }, 100);
      }
    );
    const u = {
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    }, x = f(() => l.options.length === 0 ? !1 : n.value), m = f(() => x.value == !0 ? {
      backgroundColor: "var(--disable-button-border)"
    } : {
      backgroundColor: "transparent"
    });
    function T() {
      l.disabled || (n.value ? n.value = !1 : n.value = !0);
    }
    function g(S) {
      o.value = S.value, s("change", S.value), n.value = !1;
    }
    return (S, w) => {
      const _ = E("n-ellipsis"), v = E("n-icon"), $ = E("n-config-provider");
      return y(), R("div", null, [
        e($, { "theme-overrides": u }, {
          default: p(() => [
            e(a(We), {
              show: x.value,
              trigger: "manual",
              placement: "bottom-start",
              "show-arrow": !1,
              to: "body",
              style: W({ maxWidth: i.maxWidth + "px" }),
              onClickoutside: w[0] || (w[0] = (C) => n.value = !1)
            }, {
              trigger: p(() => [
                P("div", {
                  ref: "rootRef",
                  style: W(b.value)
                }, [
                  e(_, { style: { width: "calc(100% - 24px)", textAlign: "center", display: "block", fontSize: "12px" } }, {
                    default: p(() => {
                      var C;
                      return [
                        le(V((C = i.options.find((H) => H.value === o.value)) == null ? void 0 : C.label), 1)
                      ];
                    }),
                    _: 1
                  }),
                  e(v, {
                    class: "arrow",
                    onMousedown: ke(T, ["prevent"]),
                    size: "12",
                    style: W(m.value)
                  }, {
                    default: p(() => [
                      se(e(a(Ie), null, null, 512), [
                        [de, x.value]
                      ]),
                      se(e(a(me), null, null, 512), [
                        [de, !x.value]
                      ])
                    ]),
                    _: 1
                  }, 8, ["style"])
                ], 4)
              ]),
              default: p(() => [
                e(a(dt), {
                  ref_key: "scrollbarRef",
                  ref: d,
                  "max-height": i.maxHeight
                }, {
                  default: p(() => [
                    (y(!0), R(pe, null, ge(i.options, (C) => (y(), R("div", {
                      key: C.value,
                      class: ue(["global-basic-display-text global-menu-list-item item", { active: C.value === o.value }]),
                      onMousedown: ke((H) => g(C), ["prevent"]),
                      ref_for: !0,
                      ref: (H) => {
                        C.value === o.value && (c.value = H);
                      }
                    }, [
                      C.iconName == null ? (y(), A(_, {
                        key: 0,
                        style: W([{ "margin-left": "10px" }, {
                          width: `${(i.width || 60) - i.otherWidth}px`,
                          height: "18px",
                          margin: "0px 8px",
                          fontSize: "12px",
                          lineHeight: "18px",
                          maxWidth: i.maxWidth + "px"
                        }])
                      }, {
                        default: p(() => [
                          le(V(C.label), 1)
                        ]),
                        _: 2
                      }, 1032, ["style"])) : (y(), R(pe, { key: 1 }, [
                        i.showToolTips ? (y(), A(a(ce), { key: 0 }, {
                          trigger: p(() => [...w[1] || (w[1] = [])]),
                          default: p(() => [
                            le(" " + V(C.label), 1)
                          ]),
                          _: 2
                        }, 1024)) : Z("", !0)
                      ], 64)),
                      qe(S.$slots, "other", { item: C }, void 0, !0)
                    ], 42, mo))), 128))
                  ]),
                  _: 3
                }, 8, ["max-height"])
              ]),
              _: 3
            }, 8, ["show", "style"])
          ]),
          _: 3
        })
      ]);
    };
  }
}), po = /* @__PURE__ */ J(bo, [["__scopeId", "data-v-41148e0a"]]), vo = /* @__PURE__ */ B({
  __name: "TableBorderGroup",
  setup(i) {
    const t = F(), l = I(L), { t: o } = q(), s = k("none"), n = f(() => (t == null ? void 0 : t.getters["command/getVal"](r.TableBorderSize)) || 0.25), c = k(n.value), d = f(() => (t == null ? void 0 : t.getters["command/getVal"](r.TableBorderType)) || { disabled: 0, active: 0 }), b = k([
      {
        label: o("dialogs.font.font.alltext.underlineType.none"),
        value: "none"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.single"),
        value: "sng",
        iconName: "single"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.double"),
        value: "dbl",
        iconName: "double"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.heavy"),
        value: "heavy",
        iconName: "heavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dotted"),
        value: "dotted",
        iconName: "dotted"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dottedHeavy"),
        value: "dottedHeavy",
        iconName: "dottedHeavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dash"),
        value: "dash",
        iconName: "dash"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dashHeavy"),
        value: "dashHeavy",
        iconName: "dashHeavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dashLong"),
        value: "dashLong",
        iconName: "dashLong"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dashLongHeavy"),
        value: "dashLongHeavy",
        iconName: "dashLongHeavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dotDash"),
        value: "dotDash",
        iconName: "dotDash"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dotDashHeavy"),
        value: "dotDashHeavy",
        iconName: "dotDashHeavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dotdotDash"),
        value: "dotDotDash",
        iconName: "dotDotDash"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.dotdotDashHeavy"),
        value: "dotDotDashHeavy",
        iconName: "dotdotDashHeavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.wavy"),
        value: "wavy",
        iconName: "wavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.wavyHeavy"),
        value: "wavyHeavy",
        iconName: "wavyHeavy"
      },
      {
        label: o("dialogs.font.font.alltext.underlineType.wavyDouble"),
        value: "wavyDbl",
        iconName: "wavyDouble"
      }
    ]), u = k([
      {
        label: 0.25 + o("unit.pt"),
        value: 0.25
      },
      {
        label: 0.5 + o("unit.pt"),
        value: 0.5
      },
      {
        label: 0.75 + o("unit.pt"),
        value: 0.75
      },
      {
        label: 1 + o("unit.pt"),
        value: 1
      },
      {
        label: 1.5 + o("unit.pt"),
        value: 1.5
      },
      {
        label: 2.25 + o("unit.pt"),
        value: 2.25
      },
      {
        label: 3 + o("unit.pt"),
        value: 3
      },
      {
        label: 4.5 + o("unit.pt"),
        value: 4.5
      },
      {
        label: 6 + o("unit.pt"),
        value: 6
      }
    ]), x = f(() => [
      {
        label: `${o("toolbar.tableStyle.noBorder")}`,
        key: D.NO_BORDER,
        disabled: (d.value.disabled & D.NO_BORDER) !== D.NO_BORDER,
        icon: ie("noBorder_16"),
        iconName: "noBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.allBorder")}`,
        key: D.ALL_BORDER,
        disabled: (d.value.disabled & D.ALL_BORDER) !== D.ALL_BORDER,
        icon: ie("allBorders_16"),
        iconName: "allBorders_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.outerBorder")}`,
        key: D.OUTER_BORDER,
        disabled: (d.value.disabled & D.OUTER_BORDER) !== D.OUTER_BORDER,
        icon: ie("outsideBorders_16"),
        iconName: "outsideBorders_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.innerBorder")}`,
        key: D.INNER_BORDER,
        disabled: (d.value.disabled & D.INNER_BORDER) !== D.INNER_BORDER,
        icon: ie("insideBorders_16"),
        iconName: "insideBorders_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.topBorder")}`,
        key: D.TOP_BORDER,
        disabled: (d.value.disabled & D.TOP_BORDER) !== D.TOP_BORDER,
        icon: ie("topBorder_16"),
        iconName: "topBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.bottomBorder")}`,
        key: D.BOTTOM_BORDER,
        disabled: (d.value.disabled & D.BOTTOM_BORDER) !== D.BOTTOM_BORDER,
        icon: ie("bottomBorder_16"),
        iconName: "bottomBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.leftBorder")}`,
        key: D.LEFT_BORDER,
        disabled: (d.value.disabled & D.LEFT_BORDER) !== D.LEFT_BORDER,
        icon: ie("leftBorder_16"),
        iconName: "leftBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.rightBorder")}`,
        key: D.RIGHT_BORDER,
        disabled: (d.value.disabled & D.RIGHT_BORDER) !== D.RIGHT_BORDER,
        icon: ie("rightBorder_16"),
        iconName: "rightBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.innerHorizontalBorder")}`,
        key: D.INNER_HORIZONTAL_BORDER,
        disabled: (d.value.disabled & D.INNER_HORIZONTAL_BORDER) !== D.INNER_HORIZONTAL_BORDER,
        icon: ie("insideHorizontalBorder_16"),
        iconName: "insideHorizontalBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.innerVerticalBorder")}`,
        key: D.INNER_VERTICAL_BORDER,
        disabled: (d.value.disabled & D.INNER_VERTICAL_BORDER) !== D.INNER_VERTICAL_BORDER,
        icon: ie("insideVerticalBorder_16"),
        iconName: "insideVerticalBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.declineBorder")}`,
        key: D.DECLINE_BORDER,
        disabled: (d.value.disabled & D.DECLINE_BORDER) !== D.DECLINE_BORDER,
        icon: ie("diagonalDownBorder_16"),
        iconName: "diagonalDownBorder_16",
        activeIcon: !0
      },
      {
        label: `${o("toolbar.tableStyle.increaseBorder")}`,
        key: D.INCREASE_BORDER,
        disabled: (d.value.disabled & D.INCREASE_BORDER) !== D.INCREASE_BORDER,
        icon: ie("diagonalUpBorder_16"),
        iconName: "diagonalUpBorder_16",
        activeIcon: !0
      }
    ]);
    oe(() => n.value, (g) => {
      g !== c.value && (c.value = g);
    });
    function m(g) {
      s.value = String(g), l.run(r.TableBorderStroke, { value: String(g) });
    }
    function T(g) {
      l.run(r.TableBorderSize, { value: Number(g) });
    }
    return (g, S) => {
      const w = E("n-space");
      return y(), A(w, { vertical: "" }, {
        default: p(() => [
          e(w, null, {
            default: p(() => [
              e(Tt, {
                modelValue: s.value,
                "onUpdate:modelValue": [
                  S[0] || (S[0] = (_) => s.value = _),
                  m
                ],
                options: b.value,
                width: 183,
                maxWidth: 183,
                type: "font",
                size: "tiny",
                maxHeight: 200,
                showToolTips: !0,
                showText: !1
              }, null, 8, ["modelValue", "options"]),
              e(Ge, {
                cmd: a(r).TableStrokeColor,
                "icon-name": "outlineFill_16",
                tooltip: g.$t("toolbar.tableStyle.strokeColor"),
                class: "global-small-icon-dropdown-button"
              }, null, 8, ["cmd", "tooltip"])
            ]),
            _: 1
          }),
          e(w, null, {
            default: p(() => [
              e(po, {
                modelValue: c.value,
                "onUpdate:modelValue": S[1] || (S[1] = (_) => c.value = _),
                options: u.value,
                width: 110,
                size: "tiny",
                otherWidth: 70,
                onChange: T
              }, {
                other: p(({ item: _ }) => [
                  P("div", {
                    style: W({
                      width: "70px",
                      height: "1px",
                      borderTop: `${a(l).api.getUnitValue(Number(_.value), "pt", "px")}px solid #000`
                    })
                  }, null, 4)
                ]),
                _: 1
              }, 8, ["modelValue", "options"]),
              e(uo, {
                cmd: a(r).TableBorderType,
                menuItems: x.value,
                label: g.$t("toolbar.tableStyle.border"),
                "is-active": !0,
                isActiveOption: !0
              }, null, 8, ["cmd", "menuItems", "label"])
            ]),
            _: 1
          })
        ]),
        _: 1
      });
    };
  }
}), go = { style: { display: "flex", gap: "8px" } }, Mo = /* @__PURE__ */ B({
  __name: "TableStyleGroup",
  setup(i) {
    const { t } = q(), l = F(), o = I(L), s = f(() => l == null ? void 0 : l.getters["command/getVal"](r.TableFill)), n = k([
      {
        title: t("toolbar.tableStyle.firstRowFill"),
        value: xe.FIRST_ROW_FILL
      },
      {
        title: t("toolbar.tableStyle.interleavingRowFill"),
        value: xe.INTERLEAVING_ROW_FILL
      },
      {
        title: t("toolbar.tableStyle.firstColumnFill"),
        value: xe.FIRST_COLUMN_FILL
      },
      {
        title: t("toolbar.tableStyle.lastRowFill"),
        value: xe.LAST_ROW_FILL
      },
      {
        title: t("toolbar.tableStyle.interleavingColumnFill"),
        value: xe.INTERLEAVING_COLUMN_FILL
      },
      {
        title: t("toolbar.tableStyle.lastColumnFill"),
        value: xe.LAST_COLUMN_FILL
      }
    ]), c = f(() => n.value.filter((b) => !!(s.value & b.value)).map((b) => b.value));
    function d(b = []) {
      let u = xe.NONE;
      u = b.reduce((x, m) => x | m, u), l.commit("command/setState", { ui: { value: u }, cmd: r.TableFill }), o.run(r.TableFill, { value: u });
    }
    return (b, u) => {
      const x = E("n-checkbox"), m = E("n-gi"), T = E("n-grid"), g = E("n-checkbox-group");
      return y(), R("div", go, [
        e(g, {
          "onUpdate:value": d,
          value: c.value
        }, {
          default: p(() => [
            e(T, {
              "y-gap": 8,
              cols: 3
            }, {
              default: p(() => [
                (y(!0), R(pe, null, ge(n.value, (S) => (y(), A(m, {
                  key: S.value
                }, {
                  default: p(() => [
                    (y(), A(x, {
                      label: S.title,
                      value: S.value,
                      key: S.value,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["label", "value"]))
                  ]),
                  _: 2
                }, 1024))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(Xe, {
          cmd: a(r).TableFillColor,
          "icon-name": "fill_24",
          label: b.$t("toolbar.shapeToolbar.fill.name"),
          tooltip: b.$t("toolbar.shapeToolbar.fill.name"),
          "no-fill-icon-name": "noFill_24",
          showFill: !0
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(vo),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(G, {
          cmd: a(r).ClearTableStyle,
          label: b.$t("toolbar.tableStyle.clearTableStyle"),
          "icon-name": "tableStylesClearTableStyle_24"
        }, null, 8, ["cmd", "label"])
      ]);
    };
  }
}), ot = /* @__PURE__ */ B({
  __name: "CloseViewButton",
  setup(i) {
    const t = F(), l = I(L), o = {
      [Fe.NormalView]: r.NormalView,
      [Fe.NotesPage]: r.NotesPage,
      [Fe.SlideSorter]: r.SlideSorter,
      [Fe.ReadingView]: r.ReadingView
    };
    function s() {
      t.commit("menu/setTempTabs", {}), Promise.resolve().then(() => {
        t.commit("menu/setActiveTab", wt.View);
        const n = t.getters["command/prevView"];
        l.run(o[n], { value: !0 }), t.commit("file/setShowType", $e.Slides);
      });
    }
    return (n, c) => (y(), A(G, {
      cmd: a(r).Close,
      label: n.$t("toolbar.slideMaster.close"),
      "icon-name": "close_24",
      commandHandler: s
    }, null, 8, ["cmd", "label"]));
  }
}), fo = { style: { display: "flex", gap: "8px" } }, zo = /* @__PURE__ */ B({
  __name: "HandoutMasterGroup",
  setup(i) {
    const t = F(), { t: l } = q(), o = I(L), s = f(() => t == null ? void 0 : t.getters["command/getVal"](r.HandoutMasterSlidePlaceholder)), n = f(() => u.value.filter((g) => !!(s.value & g.value)).map((g) => g.value));
    Ze(() => {
      o.run(r.HandoutMasterSlidePlaceholder, { type: Y.GET, value: 0 });
    });
    const c = k([
      {
        label: `${l("toolbar.handoutMaster.orientation.portrait")}`,
        key: "portrait",
        disabled: !1,
        icon: h("portrait_16")
      },
      {
        label: `${l("toolbar.handoutMaster.orientation.landscape")}`,
        key: "landscape",
        disabled: !1,
        icon: h("landscape_16")
      }
    ]), d = k([
      {
        label: `${l("toolbar.handoutMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: h("standardSlideSize_16")
      },
      {
        label: `${l("toolbar.handoutMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: h("widescreenSlideSize_16")
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${l("toolbar.handoutMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
          }
        }
      }
    ]), b = k([
      {
        label: `${l("toolbar.handoutMaster.slidePerPage.onePer")}`,
        key: "onePer",
        disabled: !1,
        icon: h("oneSlidesPerPage_16")
      },
      {
        label: `${l("toolbar.handoutMaster.slidePerPage.twoPer")}`,
        key: "twoPer",
        disabled: !1,
        icon: h("twoSlidesPerPage_16")
      },
      {
        label: `${l("toolbar.handoutMaster.slidePerPage.threePer")}`,
        key: "threePer",
        disabled: !1,
        icon: h("threeSlidesPerPage_16")
      },
      {
        label: `${l("toolbar.handoutMaster.slidePerPage.fourPer")}`,
        key: "fourPer",
        disabled: !1,
        icon: h("fourSlidesPerPage_16")
      },
      {
        label: `${l("toolbar.handoutMaster.slidePerPage.sixPer")}`,
        key: "sixPer",
        disabled: !1,
        icon: h("sixSlidesPerPage_16")
      },
      {
        label: `${l("toolbar.handoutMaster.slidePerPage.ninePer")}`,
        key: "ninePer",
        disabled: !1,
        icon: h("nineSlidesPerPage_16")
      },
      {
        label: `${l("toolbar.handoutMaster.slidePerPage.slideOutline")}`,
        key: "slideOutline",
        disabled: !1,
        icon: h("slideOutline_16")
      }
    ]), u = k([
      { label: `${l("toolbar.handoutMaster.header")}`, key: fe.HEADER, value: fe.HEADER },
      { label: `${l("toolbar.handoutMaster.footer")}`, key: fe.FOOTER, value: fe.FOOTER },
      { label: `${l("toolbar.handoutMaster.date")}`, key: fe.DATE, value: fe.DATE },
      { label: `${l("toolbar.handoutMaster.pageNumber")}`, key: fe.PAGE_NUMBER, value: fe.PAGE_NUMBER }
    ]);
    function x(g, S) {
      if (!(!g || !S) && g.value !== "custom")
        return o.run(S, g);
    }
    function m(g, S) {
      if (!(!g || !S) && g.value !== "slideOutline")
        return o.run(S, g);
    }
    function T(g, S) {
      let w = g.reduce((_, v) => _ | v, fe.NONE);
      t.commit("command/setState", { ui: { value: w }, cmd: r.HandoutMasterSlidePlaceholder }), o.run(r.HandoutMasterSlidePlaceholder, { type: Y.SET, value: w });
    }
    return (g, S) => {
      const w = E("n-checkbox"), _ = E("n-space"), v = E("n-checkbox-group");
      return y(), R("div", fo, [
        e(te, {
          cmd: a(r).HandoutMasterPageDirection,
          label: g.$t("toolbar.handoutMaster.orientation.name"),
          "icon-name": "handoutOrientation_24",
          dropdownOptions: c.value
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(te, {
          cmd: a(r).HandoutMasterSlideSize,
          label: g.$t("toolbar.handoutMaster.slideSize.name"),
          "icon-name": "slideSize_24",
          dropdownOptions: d.value,
          commandHandler: x
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(te, {
          cmd: a(r).HandoutSlidePerPage,
          label: g.$t("toolbar.handoutMaster.slidePerPage.name"),
          "icon-name": "slidesPerPage_24",
          dropdownOptions: b.value,
          commandHandler: m
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(v, {
          "onUpdate:value": T,
          value: n.value
        }, {
          default: p(() => [
            e(_, { horizontal: "" }, {
              default: p(() => [
                e(_, { vertical: "" }, {
                  default: p(() => [
                    (y(!0), R(pe, null, ge(u.value.slice(0, 2), ($) => (y(), A(w, {
                      key: $.key,
                      value: $.value,
                      label: $.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                }),
                e(_, { vertical: "" }, {
                  default: p(() => [
                    (y(!0), R(pe, null, ge(u.value.slice(2, 4), ($) => (y(), A(w, {
                      key: $.key,
                      value: $.value,
                      label: $.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ot)
      ]);
    };
  }
}), ho = { style: { display: "flex", gap: "8px" } }, Vo = /* @__PURE__ */ B({
  __name: "NotesMasterGroup",
  setup(i) {
    const t = F(), { t: l } = q(), o = I(L), s = f(() => t == null ? void 0 : t.getters["command/getVal"](r.NotesSlidePlaceholder)), n = I(Pe, null);
    Ze(() => {
      o.run(r.NotesSlidePlaceholder, { type: Y.GET, value: 0 });
    });
    const c = f(() => u.value.filter((T) => !!(s.value & T.value)).map((T) => T.value)), d = k([
      {
        label: `${l("toolbar.notesMaster.orientation.portrait")}`,
        key: "portrait",
        disabled: !1,
        icon: h("portrait_16", 16)
      },
      {
        label: `${l("toolbar.notesMaster.orientation.landscape")}`,
        key: "landscape",
        disabled: !1,
        icon: h("landscape_16", 16)
      }
    ]), b = k([
      {
        label: `${l("toolbar.notesMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: h("standardSlideSize_16", 16)
      },
      {
        label: `${l("toolbar.notesMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: h("widescreenSlideSize_16", 16)
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${l("toolbar.notesMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
            var g;
            var T = new Event("PageSetting");
            T.cmd = r.SetNotesSlideSizeOption, (g = n == null ? void 0 : n.eventTarget) == null || g.dispatchEvent(T);
          }
        }
      }
    ]), u = k([
      { label: `${l("toolbar.notesMaster.header")}`, key: ae.HEADER, value: ae.HEADER },
      { label: `${l("toolbar.notesMaster.slideImage")}`, key: ae.SLIDE_IMAGE, value: ae.SLIDE_IMAGE },
      { label: `${l("toolbar.notesMaster.footer")}`, key: ae.FOOTER, value: ae.FOOTER },
      { label: `${l("toolbar.notesMaster.date")}`, key: ae.DATE, value: ae.DATE },
      { label: `${l("toolbar.notesMaster.body")}`, key: ae.BODY, value: ae.BODY },
      { label: `${l("toolbar.notesMaster.pageNumber")}`, key: ae.PAGE_NUMBER, value: ae.PAGE_NUMBER }
    ]);
    function x(T, g) {
      if (!T || !g) return;
      const S = t == null ? void 0 : t.getters["command/viewName"];
      if (T.value !== "custom") return o.run(g, { type: Y.SET, value: T.value, viewName: S });
    }
    function m(T = []) {
      let g = ae.NONE;
      g = T.reduce((S, w) => S | w, g), t.commit("command/setState", { ui: { value: g }, cmd: r.NotesSlidePlaceholder }), o.run(r.NotesSlidePlaceholder, { type: Y.SET, value: g });
    }
    return (T, g) => {
      const S = E("n-checkbox"), w = E("n-space"), _ = E("n-checkbox-group");
      return y(), R("div", ho, [
        e(te, {
          cmd: a(r).NotesPageDirection,
          label: T.$t("toolbar.notesMaster.orientation.name"),
          "icon-name": "notesPageOrientation_24",
          dropdownOptions: d.value,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(te, {
          cmd: a(r).NotesSlideSize,
          label: T.$t("toolbar.notesMaster.slideSize.name"),
          "icon-name": "slideSize_24",
          dropdownOptions: b.value,
          commandHandler: x,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(_, {
          "onUpdate:value": m,
          value: c.value
        }, {
          default: p(() => [
            e(w, { horizontal: "" }, {
              default: p(() => [
                e(w, { vertical: "" }, {
                  default: p(() => [
                    (y(!0), R(pe, null, ge(u.value.slice(0, 2), (v) => (y(), A(S, {
                      key: v.key,
                      value: v.value,
                      label: v.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                }),
                e(w, { vertical: "" }, {
                  default: p(() => [
                    (y(!0), R(pe, null, ge(u.value.slice(2, 4), (v) => (y(), A(S, {
                      key: v.key,
                      value: v.value,
                      label: v.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                }),
                e(w, { vertical: "" }, {
                  default: p(() => [
                    (y(!0), R(pe, null, ge(u.value.slice(4, 6), (v) => (y(), A(S, {
                      key: v.key,
                      value: v.value,
                      label: v.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                })
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ot)
      ]);
    };
  }
}), yo = /* @__PURE__ */ B({
  __name: "EditShape",
  setup(i) {
    const t = F(), l = I(L), { t: o } = q(), s = f(() => t == null ? void 0 : t.getters["command/shapeList"]), n = k(!1);
    oe(n, (m) => {
      m && l.run(r.GetShapeTypeList, void 0);
    });
    const c = k([
      {
        label: `${o("toolbar.shapeToolbar.editShape.changeShape")}`,
        key: "changeShape",
        disabled: !1,
        icon: h("editShape_16"),
        children: [
          {
            key: "insertShape",
            type: "render",
            render: b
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
    function d(m) {
      l.run(r.ShapeEditVertex, void 0), n.value = !1;
    }
    function b() {
      return X("div", { class: "shape-panel-title", style: "width:400px;font-size:12px;" }, [
        X(dt, { maxHeight: 400 }, {
          default: () => [
            X("div", { class: "global-basic-display-text panel-title shape-panel-title preset-title" }, o("toolbar.insert.shapes.title")),
            s.value.filter((m) => {
              var T;
              return ((T = m.elements) == null ? void 0 : T.length) > 0 && m.group !== rt.Lines && m.group !== rt.Action;
            }).map((m) => X("div", { class: "shape-lines-container", style: "margin:2px 0px" }, [
              X("div", { style: "display:flex;align-items:center;margin:2px 0px" }, [
                X("span", {}, m.UIName),
                X(O, { vertical: !1, style: "flex-grow: 1", margin: "0px 8px" })
              ]),
              X("div", { style: "display:flex;flex-wrap: wrap;gap: 2px;" }, m.elements.filter((T) => T.presetType !== "text" && T.presetType !== "vertText").map((T) => X(ce, {}, {
                trigger: () => X(
                  "div",
                  { class: "icon-style" },
                  X(Q, { scope: "common", name: u(T, m), size: 16, onClick: () => x(T) })
                ),
                default: () => T.UIName
              })))
            ]))
          ]
        })
      ]);
    }
    function u(m, T) {
      var S;
      let g = T.group;
      return g = ((S = g.match(/\S+/g)) == null ? void 0 : S.map((w) => w[0].toUpperCase() + w.slice(1)).join("")) + "", g = g[0].toLowerCase() + g.slice(1), g + "--" + m.id;
    }
    function x(m) {
      l.run(r.ShapeEditShape, { value: JSON.parse(JSON.stringify({ ...m })) }), n.value = !1;
    }
    return (m, T) => (y(), A(te, {
      cmd: a(r).ShapeEditShape,
      label: m.$t("toolbar.shapeToolbar.editShape.name"),
      "icon-name": "editShape_24",
      "command-handler": d,
      dropdownOptions: c.value,
      modelValue: n.value,
      "onUpdate:modelValue": T[0] || (T[0] = (g) => n.value = g)
    }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]));
  }
}), _o = { style: { display: "flex" } }, So = { class: "toolbar-group" }, To = /* @__PURE__ */ B({
  __name: "ShapeToolGroup",
  setup(i) {
    const t = F(), l = I(L), o = f(() => t == null ? void 0 : t.getters["command/groupState"]), s = f(() => t == null ? void 0 : t.getters["command/shapeAlign"]), n = f(() => t == null ? void 0 : t.getters["command/alignTarget"]), c = k(null), d = f(() => t.getters["command/active"](r.FormatPaint)), b = f(() => t == null ? void 0 : t.getters["command/can"](r.ShapeRotate)), u = f(() => n.value === "alignSlide" ? !1 : s.value !== z.MULTIPLE), x = f(() => t.getters["command/formatPaintEndabled"]), { t: m } = q();
    st(c);
    const T = f(() => [
      {
        label: `${m("toolbar.shapeToolbar.group.group")}`,
        key: "group",
        disabled: !(o.value === _e.GROUP || o.value === _e.GROUP_OR_UNGROUP),
        icon: h("group_16")
      },
      {
        label: `${m("toolbar.shapeToolbar.group.ungroup")}`,
        key: "ungroup",
        disabled: !(o.value === _e.UNGROUP || o.value === _e.GROUP_OR_UNGROUP),
        icon: h("ungroup_16")
      }
    ]), g = k([
      {
        label: `${m("toolbar.shapeToolbar.rotate.rotateLeft90")}`,
        key: "270",
        disabled: !1,
        icon: h("rotateLeft90_16")
      },
      {
        label: `${m("toolbar.shapeToolbar.rotate.rotateRight90")}`,
        key: "90",
        disabled: !1,
        icon: h("rotateRight90_16")
      },
      {
        label: `${m("toolbar.shapeToolbar.rotate.horizontal")}`,
        key: "flipH",
        disabled: !1,
        icon: h("flipHorizontal_16", 16)
      },
      {
        label: `${m("toolbar.shapeToolbar.rotate.vertical")}`,
        key: "flipV",
        disabled: !1,
        icon: h("flipVertical_16", 16)
      }
    ]), S = k([
      {
        label: `${m("toolbar.shapeToolbar.bringToFront.bringForward")}`,
        key: "up",
        disabled: !1,
        icon: h("bringForward_16")
      },
      {
        label: `${m("toolbar.shapeToolbar.bringToFront.bringToFront")}`,
        key: "front",
        disabled: !1,
        icon: h("bringToFront_16")
      }
    ]), w = k([
      {
        label: `${m("toolbar.shapeToolbar.sendBackward.sendBackward")}`,
        key: "down",
        disabled: !1,
        icon: h("sendBackward_16")
      },
      {
        label: `${m("toolbar.shapeToolbar.sendBackward.sendToBack")}`,
        key: "behind",
        disabled: !1,
        icon: h("pptSendToBack_16")
      }
    ]), _ = f(() => [
      {
        label: `${m("toolbar.shapeToolbar.align.left")}`,
        key: "left",
        disabled: !1,
        icon: h("alignLeft_16"),
        noIcon: !1,
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.center")}`,
        key: "center",
        disabled: !1,
        noIcon: !1,
        icon: h("alignCenter_16"),
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.right")}`,
        key: "right",
        disabled: !1,
        noIcon: !1,
        icon: h("alignRight_16"),
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.top")}`,
        key: "top",
        disabled: !1,
        noIcon: !1,
        icon: h("alignTop_16", 16),
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.middle")}`,
        key: "middle",
        disabled: !1,
        noIcon: !1,
        icon: h("alignMiddle_16", 16),
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.bottom")}`,
        key: "bottom",
        disabled: !1,
        noIcon: !1,
        icon: h("alignBottom_16", 16),
        param: { target: n.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${m("toolbar.shapeToolbar.align.horizontal")}`,
        key: "horizontal",
        noIcon: !1,
        disabled: u.value,
        icon: h("distributeHorizontally_16", 16),
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.vertical")}`,
        key: "vertical",
        noIcon: !1,
        disabled: u.value,
        icon: h("distributeVertically_16", 16),
        param: { target: n.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${m("toolbar.shapeToolbar.align.equalWidth")}`,
        key: "equalWidth",
        noIcon: !1,
        disabled: !(s.value === z.BETWEEN_RELATIVE || s.value === z.MULTIPLE),
        icon: h("sameWidth_16", 16),
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.equalHeight")}`,
        key: "equalHeight",
        noIcon: !1,
        disabled: !(s.value === z.BETWEEN_RELATIVE || s.value === z.MULTIPLE),
        icon: h("sameHeight_16", 16),
        param: { target: n.value }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.equalSize")}`,
        key: "equalSize",
        noIcon: !1,
        disabled: !(s.value === z.BETWEEN_RELATIVE || s.value === z.MULTIPLE),
        icon: h("sameSize_16", 16),
        param: { target: n.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${m("toolbar.shapeToolbar.align.alignSlide")}`,
        key: "alignSlide",
        disabled: !1,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSlide"), t.commit("command/setChangeAlignTarget", !0);
          }
        }
      },
      {
        label: `${m("toolbar.shapeToolbar.align.alignSelectedObject")}`,
        key: "alignSelectedObject",
        disabled: s.value === z.SINGLE || s.value === z.NONE,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSelectedObject"), t.commit("command/setChangeAlignTarget", !1);
          }
        }
      }
    ]);
    function v(H, M) {
      M && H && l.run(M, { value: H.value });
    }
    function $() {
      let H = d.value;
      l.run(r.FormatPaint, { value: { isLock: !1, isActive: !H } }), t.commit("command/setState", { cmd: r.FormatPaint, ui: { value: !H } });
    }
    function C() {
      t.commit("command/setState", { cmd: r.FormatPaint, ui: { value: !0 } }), l.run(r.FormatPaint, { value: { isLock: !0, isActive: !0 } });
    }
    return (H, M) => {
      const U = E("n-space"), N = E("n-form");
      return y(), R("div", _o, [
        e(G, {
          cmd: a(r).FormatPaint,
          label: H.$t("toolbar.shapeToolbar.formatPainter"),
          "icon-name": "formatPainter_24",
          disabled: !x.value,
          tooltip: H.$t("toolbar.shapeToolbar.formatPainter"),
          commandHandler: $,
          onDblclick: C
        }, null, 8, ["cmd", "label", "disabled", "tooltip"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(mt),
        e(ut),
        e(yo),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(Xe, {
          cmd: a(r).ShapeFill,
          "icon-name": "fill_24",
          label: H.$t("toolbar.shapeToolbar.fill.name"),
          tooltip: H.$t("toolbar.shapeToolbar.fill.name"),
          "no-fill-icon-name": "noFill_24",
          showFill: !0
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(Xe, {
          cmd: a(r).ShapeStroke,
          "icon-name": "outlineFill_24",
          label: H.$t("toolbar.shapeToolbar.stroke"),
          tooltip: H.$t("toolbar.shapeToolbar.stroke"),
          showFill: !0,
          "no-fill-icon-name": "outlineFillNoFill_24",
          noneColorTitle: "colorPalette.noneBorderColor"
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(te, {
          cmd: a(r).ShapeGroup,
          label: H.$t("toolbar.shapeToolbar.group.name"),
          "icon-name": "group_24",
          "command-handler": v,
          dropdownOptions: T.value,
          style: { "margin-right": "4px" }
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(U, {
          vertical: "",
          style: { gap: "4px" }
        }, {
          default: p(() => [
            e(ne, {
              cmd: a(r).ShapeRotate,
              label: H.$t("toolbar.shapeToolbar.rotate.name"),
              "icon-name": "rotateRight90_16",
              "menu-items": g.value,
              disabled: !b.value,
              "use-disabled": !0
            }, null, 8, ["cmd", "label", "menu-items", "disabled"]),
            e(ne, {
              cmd: a(r).ShapeAlign,
              label: H.$t("toolbar.shapeToolbar.align.name"),
              "icon-name": "alignLeft_16",
              "menu-items": _.value,
              "is-active-option": !0,
              "get-value-command": a(r).GetShapeAlign
            }, null, 8, ["cmd", "label", "menu-items", "get-value-command"])
          ]),
          _: 1
        }),
        e(U, {
          vertical: "",
          style: { gap: "4px", "margin-left": "8px" }
        }, {
          default: p(() => [
            e(ne, {
              cmd: a(r).ShapeBringToFront,
              label: H.$t("toolbar.shapeToolbar.bringToFront.name"),
              "icon-name": "bringForward_16",
              "menu-items": S.value
            }, null, 8, ["cmd", "label", "menu-items"]),
            e(ne, {
              cmd: a(r).ShapeSendToBack,
              label: H.$t("toolbar.shapeToolbar.sendBackward.name"),
              "icon-name": "sendBackward_16",
              "menu-items": w.value
            }, null, 8, ["cmd", "label", "menu-items"])
          ]),
          _: 1
        }),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        P("div", So, [
          e(Ye, {
            command: a(Ce).Shape,
            disabled: !1,
            defaultValue: {},
            label: H.$t("rightPanel.title")
          }, {
            default: p(() => [
              e(U, {
                vertical: "",
                style: { gap: "8px 0px" }
              }, {
                default: p(() => [
                  e(N, {
                    ref_key: "panelRoot",
                    ref: c
                  }, {
                    default: p(() => [
                      e(ze, {
                        cmd: a(r).ShapeSetHeight,
                        "icon-name": "high_16",
                        "is-input-command": !1,
                        max: 5963.92
                      }, null, 8, ["cmd"]),
                      e(ze, {
                        cmd: a(r).ShapeSetWidth,
                        "icon-name": "width_16",
                        "is-input-command": !1,
                        max: 5963.92,
                        style: { "margin-top": "8px" }
                      }, null, 8, ["cmd"])
                    ]),
                    _: 1
                  }, 512)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["command", "label"])
        ])
      ]);
    };
  }
}), Uo = /* @__PURE__ */ J(To, [["__scopeId", "data-v-07cb443a"]]), wo = /* @__PURE__ */ B({
  __name: "InsertPlaceHolder",
  setup(i) {
    const t = I(L), { t: l } = q(), o = k([
      {
        label: `${l("toolbar.slideMaster.placeHolder.content")}`,
        key: "content",
        disabled: !1,
        icon: h("slideMasterContent_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.contentVertical")}`,
        key: "vertical",
        disabled: !1,
        icon: h("slideMasterVerticalContent_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.text")}`,
        key: "text",
        disabled: !1,
        icon: h("slideMasterText_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.textVertical")}`,
        key: "textVertical",
        disabled: !1,
        icon: h("slideMasterVerticalText_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.pictureFill")}`,
        key: "pictureFill",
        disabled: !1,
        icon: h("slideMasterPicture_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.chart")}`,
        key: "chart",
        disabled: !1,
        icon: h("slideMasterChart_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.table")}`,
        key: "table",
        disabled: !1,
        icon: h("slideMasterTable_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.video")}`,
        key: "video",
        disabled: !1,
        icon: h("slideMasterMedia_16")
      },
      {
        label: `${l("toolbar.slideMaster.placeHolder.smartArt")}`,
        key: "smartArt",
        disabled: !1,
        icon: h("slideMasterSmartArt_16")
      }
    ]);
    function s(n) {
      t.run(r.SlideMasterInsertPlaceHolder, { value: n.value });
    }
    return (n, c) => (y(), A(te, {
      cmd: a(r).SlideMasterInsertPlaceHolder,
      label: n.$t("toolbar.slideMaster.placeHolder.name"),
      "icon-name": "insertPlaceholder_24",
      "command-handler": s,
      dropdownOptions: o.value
    }, null, 8, ["cmd", "label", "dropdownOptions"]));
  }
}), xo = { style: { display: "flex", gap: "8px" } }, $o = { class: "toolbar-group" }, Co = { style: { display: "flex", gap: "8px" } }, ko = { style: { display: "flex", gap: "8px" } }, Go = /* @__PURE__ */ B({
  __name: "SlideMasterGroup",
  setup(i) {
    const t = I(Pe, null), { t: l } = q(), o = F(), s = k([]), n = et("pptx", Qe), c = I(L), d = f(() => o == null ? void 0 : o.getters["command/getVal"](r.SlideMasterRename)), b = f(() => o == null ? void 0 : o.getters["command/getVal"](r.SlideMasterPreserve)), u = f(() => {
      var v;
      return (v = b.value) == null ? void 0 : v.isPreserve;
    }), x = f(() => {
      var v;
      return (v = b.value) == null ? void 0 : v.isReference;
    }), m = k([
      {
        label: `${l("toolbar.notesMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: h("standardSlideSize_16")
      },
      {
        label: `${l("toolbar.notesMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: h("widescreenSlideSize_16")
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${l("toolbar.notesMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
            var $;
            var v = new Event("PageSetting");
            v.cmd = r.SetNotesSlideSizeOption, ($ = t == null ? void 0 : t.eventTarget) == null || $.dispatchEvent(v);
          }
        }
      }
    ]);
    function T() {
      c.run(r.SlideMasterRename, { value: { name: "", cmd: "" }, type: Y.GET });
      var v = new Event("Rename");
      v.callback = (C) => {
        if (C === d.value.currentName) return !1;
        if (d.value.list.includes(C)) {
          const H = (t == null ? void 0 : t.eventTarget) ?? window;
          let M = new Event("Warning");
          return M.title = l("common.warning"), M.warningContent = l("dialogs.layoutRename.warningText").replaceAll("$", C), M.confirmName = l("common.confirm"), H.dispatchEvent(M), !0;
        }
        return c.run(r.SlideMasterRename, { value: { name: C, cmd: "rename" }, type: Y.SET }), !1;
      }, v.options = { title: l("dialogs.layoutRename.title"), name: l("dialogs.layoutRename.name"), defaultValue: d.value.currentName, confirmName: l("common.confirm") }, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(v);
    }
    function g() {
      const v = (t == null ? void 0 : t.eventTarget) ?? window, $ = new Event("LayoutPlaceHolder");
      $.cmd = r.SlideMasterLayout, v.dispatchEvent($);
    }
    async function S() {
      (ee == null || ee.length == 0) && await lt(), ee && ee.length !== s.value.length && (s.value = ee.map(({ fullName: v }) => ({
        label: v,
        value: v
      })));
    }
    function w() {
      if (x.value || !u.value)
        c.run(r.SlideMasterPreserve, { value: { isPreserve: !u.value, isDelete: !1 } });
      else {
        const v = (t == null ? void 0 : t.eventTarget) ?? window, $ = new Event("MasterPreserve");
        $.callback = (C) => {
          c.run(r.SlideMasterPreserve, { value: { isPreserve: !u.value, isDelete: C } });
        }, v.dispatchEvent($);
      }
    }
    function _(v, $) {
      if (!v || !$) return;
      const C = o == null ? void 0 : o.getters["command/viewName"];
      if (v.value !== "custom") return c.run($, { type: Y.SET, value: v.value, viewName: C });
    }
    return (v, $) => {
      const C = E("n-space");
      return y(), R("div", xo, [
        e(G, {
          cmd: a(r).SlideMasterInsert,
          label: v.$t("toolbar.slideMaster.insert"),
          "icon-name": "insertSlideMaster_24",
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(G, {
          cmd: a(r).SlideMasterInsertLayout,
          label: v.$t("toolbar.slideMaster.insertLayout"),
          "icon-name": "insertLayout_24",
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(wo),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(G, {
          cmd: a(r).SlideMasterDelete,
          label: v.$t("toolbar.slideMaster.delete"),
          "icon-name": "deleteSlideMaster_24",
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(G, {
          cmd: a(r).SlideMasterPreserve,
          label: v.$t("toolbar.slideMaster.preserve"),
          "icon-name": "protectSlideMaster_24",
          commandHandler: w,
          active: u.value
        }, null, 8, ["cmd", "label", "active"]),
        e(G, {
          cmd: a(r).SlideMasterRename,
          label: v.$t("toolbar.slideMaster.rename"),
          "icon-name": "renameSlideMaster_24",
          commandHandler: T,
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(G, {
          cmd: a(r).SlideMasterLayout,
          label: v.$t("toolbar.slideMaster.masterLayout"),
          "icon-name": "masterLayout_24",
          commandHandler: g,
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        P("div", $o, [
          e(C, { vertical: "" }, {
            default: p(() => [
              P("div", Co, [
                P("span", { onClick: S }, [
                  e(Be, {
                    cmd: a(r).FontName,
                    options: s.value,
                    width: 140,
                    type: "font"
                  }, null, 8, ["cmd", "options"])
                ]),
                e(Be, {
                  cmd: a(r).FontSize,
                  options: a(n),
                  width: 70,
                  "validate-input": a(tt)
                }, null, 8, ["cmd", "options", "validate-input"])
              ]),
              P("div", ko, [
                e(j, {
                  cmd: a(r).Bold,
                  "icon-name": "bold_16",
                  tooltip: v.$t("toolbar.start.bold"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(j, {
                  cmd: a(r).Italic,
                  "icon-name": "italic_16",
                  tooltip: v.$t("toolbar.start.italic"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(j, {
                  cmd: a(r).Underline,
                  "icon-name": "underline_16",
                  tooltip: v.$t("toolbar.start.underline"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(Ge, {
                  "icon-name": "fontColor_16",
                  tooltip: v.$t("toolbar.start.fontClolor"),
                  class: "global-small-icon-dropdown-button",
                  cmd: a(r).FontColor,
                  to: "body"
                }, null, 8, ["tooltip", "cmd"]),
                e(Me, {
                  cmd: a(r).Bullet,
                  "icon-name": "bullets_16",
                  tooltip: v.$t("toolbar.start.bullet.title"),
                  enabled: !1,
                  showArrow: !0,
                  customLabel: v.$t("toolbar.start.bullet.option")
                }, null, 8, ["cmd", "tooltip", "customLabel"]),
                e(Me, {
                  cmd: a(r).Numbering,
                  "icon-name": "numbering_16",
                  tooltip: v.$t("toolbar.start.numbering.title"),
                  enabled: !1,
                  showArrow: !0,
                  customLabel: v.$t("toolbar.start.numbering.option")
                }, null, 8, ["cmd", "tooltip", "customLabel"])
              ])
            ]),
            _: 1
          })
        ]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(te, {
          cmd: a(r).NotesSlideSize,
          label: v.$t("toolbar.notesMaster.slideSize.name"),
          "icon-name": "ribbonSlideSize_24",
          dropdownOptions: m.value,
          commandHandler: _,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(a(O), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ot)
      ]);
    };
  }
});
export {
  _l as ClipboardGroup,
  ve as CommandSmallIconTextButton,
  zo as HandoutMasterGroup,
  No as InsertGroup,
  jo as MenuNavTab,
  Vo as NotesMasterGroup,
  sl as ParaStyleGroup,
  Oo as ReviewGroup,
  Uo as ShapeToolGroup,
  Go as SlideMasterGroup,
  Lo as SlideShowGroup,
  hl as SlidesGroup,
  Po as StartBarGroup,
  Mo as TableStyleGroup,
  Do as TableToolGroup,
  bl as TextStyleGroup,
  Fo as UndoRedoGroup,
  Io as ViewGroup
};
