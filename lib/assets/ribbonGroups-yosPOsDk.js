import { C as U, V as Be, a as n, T as Mt, S as De, b as ne, g as vt, c as gt, r as y, d as Oe, e as ke, f as X, L as Dt, h as zt, R as ze, i as Te, j as Ve, k as Le, _ as re, l as je, m as st, n as ft, o as We, U as Vt, p as Ot, q as Gt, s as K, t as we, u as ye, v as at, P as Ut, H as Re, N as he, w as Nt } from "../mountPptxApp.js?t=1798598428276";
import { M as Uo, x as Wo } from "../mountPptxApp.js?t=1798598428276";
import { g as q, _ as le, j as ae, l as W, ap as Qe, D as Wt, av as Rt, aw as It, A as Bt, aM as qt, W as Ye, T as Ee, I as pe, y as Ce, au as Pe, F as nt, s as ht, v as yt, t as be, w as _t, p as Lt, r as jt, k as St, z as Kt } from "./sprite-BDZZXC06.js?t=1798598428276";
import { C as Yt, g as Jt } from "../ApiBase.js?t=1798598428276";
import "./fileType-BLk4DvK0.js?t=1798598428276";
import { d as D, i as V, O as _, P, a8 as de, a7 as _e, V as e, W as o, k as v, r as E, o as Tt, a3 as Xe, H as ce, Y as f, Q as A, a4 as Ke, T as wt, a6 as M, _ as Z, Z as Ze, $ as H, a0 as ie, a1 as se, a5 as ve, h as ue, S as te, ad as ge, a2 as Pt, ar as Ae, as as He, af as Zt } from "../UI.runtime.js?t=1798598428276";
import { I as dt, F as Qt } from "../DropdownPopoverList.js?t=1798598428276";
import { S as Xt } from "./SimpleDropdown-DgaXEmZj.js?t=1798598428276";
import { _ as el } from "./ImageEditor.vue_vue_type_script_setup_true_lang-hMlwvJlL.js?t=1798598428276";
const tl = /* @__PURE__ */ D({
  __name: "ViewBigIconTextButton",
  props: {
    cmd: {},
    label: {},
    showArrow: { type: Boolean },
    iconName: {},
    tooltip: {},
    clickHandler: { type: Function }
  },
  setup(r) {
    const t = q(), a = r, l = v(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), d = V(U), s = v(() => t == null ? void 0 : t.getters["command/active"](a.cmd));
    function b() {
      a.clickHandler && a.clickHandler(a.cmd), d.run(a.cmd, { value: !0 });
    }
    return (c, h) => (_(), P("div", {
      onClick: _e(b, ["stop"]),
      class: de({ active: s.value })
    }, [
      e(o(dt), {
        label: r.label,
        disabled: !l.value,
        showArrow: r.showArrow,
        tooltip: r.tooltip,
        "icon-name": r.iconName
      }, null, 8, ["label", "disabled", "showArrow", "tooltip", "icon-name"])
    ], 2));
  }
}), qe = /* @__PURE__ */ le(tl, [["__scopeId", "data-v-c40c6ac4"]]), ll = { style: { display: "flex", gap: "8px" } }, Ro = /* @__PURE__ */ D({
  __name: "ViewGroup",
  setup(r) {
    const { t } = ae(), a = q(), l = V(U), d = v(() => a == null ? void 0 : a.getters["menu/activeTab"]);
    E([
      { label: `${t("toolbar.view.gridlines")}`, key: Be.GRID_LINE, value: Be.GRID_LINE },
      { label: `${t("toolbar.view.taskWindow")}`, key: Be.TASK_WINDOW, value: Be.TASK_WINDOW },
      { label: `${t("toolbar.view.ruler")}`, key: Be.RULER_LINE, value: Be.RULER_LINE },
      { label: `${t("toolbar.view.guides")}`, key: Be.GUIDES_LINE, value: Be.GUIDES_LINE }
    ]), Tt(() => {
      l.run(n.SetViewSetting, { type: ne.GET, value: 0 });
    });
    function s(c) {
      a.commit("menu/setTempTabs", { [c]: Mt[c] }), Promise.resolve().then(() => {
        switch (a.commit("menu/setActiveTab", c), c) {
          case n.SlideMaster:
            a.commit("file/setShowType", De.SlideMaster);
            break;
          case n.HandoutMaster:
            a.commit("file/setShowType", De.Handout);
            break;
          case n.NotesMaster:
            a.commit("file/setShowType", De.NotesMaster);
            break;
          default:
            a.commit("file/setShowType", De.Slides);
            break;
        }
      });
    }
    function b(c) {
      a.commit("menu/setTempTabs", {}), Promise.resolve().then(() => {
        a.commit("menu/setActiveTab", d.value), c === n.NotesPage ? a.commit("file/setShowType", De.Notes) : a.commit("file/setShowType", De.Slides);
      });
    }
    return (c, h) => (_(), P("div", ll, [
      e(qe, {
        cmd: o(n).NormalView,
        label: c.$t("toolbar.view.normal"),
        "icon-name": "normal_24",
        clickHandler: b
      }, null, 8, ["cmd", "label"]),
      e(qe, {
        cmd: o(n).SlideSorter,
        label: c.$t("toolbar.view.slideSorter"),
        "icon-name": "slideSorter_24",
        clickHandler: b
      }, null, 8, ["cmd", "label"]),
      e(qe, {
        cmd: o(n).NotesPage,
        label: c.$t("toolbar.view.notesPage"),
        "icon-name": "notesPage_24",
        clickHandler: b
      }, null, 8, ["cmd", "label"]),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(qe, {
        cmd: o(n).SlideMaster,
        label: c.$t("toolbar.view.slideMaster"),
        "icon-name": "slideMaster_24",
        clickHandler: s
      }, null, 8, ["cmd", "label"]),
      e(qe, {
        cmd: o(n).NotesMaster,
        label: c.$t("toolbar.view.notesMaster"),
        "icon-name": "notesMaster_24",
        clickHandler: s
      }, null, 8, ["cmd", "label"]),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 8px"
      }),
      e(qe, {
        cmd: o(n).AutoZoom,
        label: c.$t("toolbar.view.fit"),
        "icon-name": "fitToWindow_24"
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), me = /* @__PURE__ */ D({
  __name: "CommandBigIconDropDownButton",
  props: /* @__PURE__ */ Ke({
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
  setup(r) {
    const t = q(), a = Xe(r, "modelValue"), l = r, d = v(() => t == null ? void 0 : t.getters["command/can"](l.cmd)), s = v(() => t == null ? void 0 : t.getters["command/active"](l.cmd)), b = v(() => t == null ? void 0 : t.getters["command/getVal"](l.cmd)), c = v(() => l.isActiveOption ? gt(l.dropdownOptions, b, l.isActiveOption) : ({ node: p, option: i }) => p), h = V(U), u = vt(v(() => l.dropdownOptions), a, b);
    function w(p, i) {
      S(p, i);
    }
    ce(() => a.value, (p) => {
      l.isActiveOption && h.run(l.cmd, { type: ne.GET, value: null });
    });
    function S(p, i) {
      i != null && i.param && (p = { value: p, ...i.param });
      const T = { type: ne.SET, value: p };
      l.commandHandler ? l.commandHandler(T, l.cmd) : h.run(l.cmd, T);
    }
    return (p, i) => (_(), P("div", null, [
      e(o(Xt), {
        trigger: "click",
        placement: "bottom-start",
        options: o(u),
        onSelect: w,
        show: a.value,
        "render-option": c.value,
        "onUpdate:show": i[0] || (i[0] = (T) => a.value = T)
      }, {
        default: f(() => [
          A("span", null, [
            e(o(dt), {
              label: r.label,
              disabled: !d.value,
              active: s.value,
              showArrow: !0,
              show: a.value,
              "icon-name": r.iconName
            }, null, 8, ["label", "disabled", "active", "show", "icon-name"])
          ])
        ]),
        _: 1
      }, 8, ["options", "show", "render-option"])
    ]));
  }
}), ee = /* @__PURE__ */ D({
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
  setup(r, { emit: t }) {
    const a = q(), l = r, d = t, s = v(() => a == null ? void 0 : a.getters["command/can"](l.cmd)), b = V(U), c = v(() => l.active || (a == null ? void 0 : a.getters["command/active"](l.cmd)));
    function h() {
      if (l.commandHandler) {
        l.commandHandler();
        return;
      }
      l.clickHandler && l.clickHandler(l.cmd), b.run(l.cmd, { value: !0 });
    }
    return (u, w) => (_(), P("div", {
      onClick: _e(h, ["stop"]),
      onDblclick: w[0] || (w[0] = _e((S) => d("dblclick", l.cmd), ["stop"]))
    }, [
      e(o(dt), {
        label: r.label,
        disabled: r.disabled === void 0 ? !s.value : r.disabled,
        showArrow: r.showArrow,
        active: r.isActive && c.value,
        tooltip: r.tooltip,
        "icon-name": r.iconName
      }, null, 8, ["label", "disabled", "showArrow", "active", "tooltip", "icon-name"])
    ], 32));
  }
}), al = { style: { display: "flex" } }, ol = /* @__PURE__ */ D({
  __name: "StartBarGroup",
  setup(r) {
    const t = q(), a = v(() => t == null ? void 0 : t.getters["command/groupState"]), l = v(() => t == null ? void 0 : t.getters["command/alignTarget"]), d = v(() => t == null ? void 0 : t.getters["command/shapeAlign"]), s = V(U), b = v(() => t == null ? void 0 : t.getters["command/can"](n.ShapeRotate)), c = v(() => l.value === "alignSlide" ? !1 : d.value !== X.MULTIPLE), h = v(() => t == null ? void 0 : t.getters["command/can"](n.ShapeBringToFront)), u = v(() => t == null ? void 0 : t.getters["command/can"](n.ShapeSendToBack)), w = v(() => t == null ? void 0 : t.getters["command/selectType"]), S = v(() => (w.value & ke.Table) !== 0 && (w.value & ke.Shape) !== 0), p = E(!1), { t: i } = ae(), T = v(() => [
      {
        label: `${i("toolbar.shapeToolbar.align.left")}`,
        key: "left",
        disabled: !1,
        icon: y("alignLeft_16"),
        noIcon: !1,
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.center")}`,
        key: "center",
        disabled: !1,
        noIcon: !1,
        icon: y("alignCenter_16"),
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.right")}`,
        key: "right",
        disabled: !1,
        noIcon: !1,
        icon: y("alignRight_16"),
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.top")}`,
        key: "top",
        disabled: !1,
        noIcon: !1,
        icon: y("alignTop_16"),
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.middle")}`,
        key: "middle",
        disabled: !1,
        noIcon: !1,
        icon: y("alignMiddle_16"),
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.bottom")}`,
        key: "bottom",
        disabled: !1,
        noIcon: !1,
        icon: y("alignBottom_16"),
        param: { target: l.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${i("toolbar.shapeToolbar.align.horizontal")}`,
        key: "horizontal",
        noIcon: !1,
        disabled: c.value && (w.value & ke.Table) == 0,
        icon: y("distributeVertically_16"),
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.vertical")}`,
        key: "vertical",
        noIcon: !1,
        disabled: c.value && (w.value & ke.Table) == 0,
        icon: y("distributeHorizontally_16"),
        param: { target: l.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${i("toolbar.shapeToolbar.align.equalWidth")}`,
        key: "equalWidth",
        noIcon: !1,
        disabled: !(d.value === X.BETWEEN_RELATIVE || d.value === X.MULTIPLE) || S.value,
        icon: y("sameWidth_16"),
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.equalHeight")}`,
        key: "equalHeight",
        noIcon: !1,
        disabled: !(d.value === X.BETWEEN_RELATIVE || d.value === X.MULTIPLE) || S.value,
        icon: y("sameHeight_16"),
        param: { target: l.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.equalSize")}`,
        key: "equalSize",
        noIcon: !1,
        disabled: !(d.value === X.BETWEEN_RELATIVE || d.value === X.MULTIPLE) || S.value,
        icon: y("sameSize_16"),
        param: { target: l.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${i("toolbar.shapeToolbar.align.alignSlide")}`,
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
        label: `${i("toolbar.shapeToolbar.align.alignSelectedObject")}`,
        key: "alignSelectedObject",
        disabled: d.value === X.SINGLE,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSelectedObject"), t.commit("command/setChangeAlignTarget", !1);
          },
          style: {}
        }
      }
    ]), C = v(() => {
      let I = vt(T, E(!0), l);
      return I.value.forEach((x) => {
        x.key === l.value ? x.props && (x.props.style = { backgroundColor: "var(--active-bg)" }) : x.props && (x.props.style = {});
      }), I.value;
    }), R = E([]);
    function m(I, x) {
      /^front$|^up$/.test(I.value) ? s.run(n.ShapeBringToFront, { value: I }) : /^behind$|^down$/.test(I.value) ? s.run(n.ShapeSendToBack, { value: I }) : /^group$|^ungroup$/.test(I.value) ? s.run(n.ShapeGroup, I) : /^90$|^270$|^flipH$|^flipV$/.test(I.value) ? s.run(n.ShapeRotate, { value: I }) : s.run(n.ShapeAlign, I);
    }
    function $() {
      t.commit("file/setShowFindDialog", !0);
    }
    return ce(() => p.value, (I) => {
      I && (R.value = [
        {
          label: `${i("toolbar.shapeToolbar.bringToFront.bringToFront")}`,
          key: "front",
          disabled: !h.value,
          icon: y("bringToFront_16")
        },
        {
          label: `${i("toolbar.shapeToolbar.sendBackward.sendToBack")}`,
          key: "behind",
          disabled: !u.value,
          icon: y("sendToBack_16")
        },
        {
          label: `${i("toolbar.shapeToolbar.bringToFront.bringForward")}`,
          key: "up",
          disabled: !h.value,
          icon: y("bringForward_16")
        },
        {
          label: `${i("toolbar.shapeToolbar.sendBackward.sendBackward")}`,
          key: "down",
          disabled: !u.value,
          icon: y("sendBackward_16")
        },
        {
          type: "divider",
          key: "divider1"
        },
        {
          label: `${i("toolbar.shapeToolbar.group.group")}`,
          key: "group",
          disabled: v(() => !(a.value === Oe.GROUP || a.value === Oe.GROUP_OR_UNGROUP)),
          icon: y("group_16")
        },
        {
          label: `${i("toolbar.shapeToolbar.group.ungroup")}`,
          key: "ungroup",
          disabled: v(() => !(a.value === Oe.UNGROUP || a.value === Oe.GROUP_OR_UNGROUP)),
          icon: y("ungroup_16")
        },
        {
          type: "divider",
          key: "divider1"
        },
        {
          label: `${i("toolbar.shapeToolbar.align.name")}`,
          key: "align",
          disabled: v(() => !t.getters["command/can"](n.ShapeAlign)),
          icon: y("alignLeft_16"),
          children: v(() => C.value)
        },
        {
          label: `${i("toolbar.shapeToolbar.rotate.name")}`,
          key: "rotate",
          disabled: v(() => !b.value),
          icon: y("rotateRight90_16"),
          children: [
            {
              label: `${i("toolbar.shapeToolbar.rotate.rotateRight90")}`,
              key: "90",
              disabled: !1,
              icon: y("rotateRight90_16")
            },
            {
              label: `${i("toolbar.shapeToolbar.rotate.rotateLeft90")}`,
              key: "270",
              disabled: !1,
              icon: y("rotateLeft90_16")
            },
            {
              label: `${i("toolbar.shapeToolbar.rotate.horizontal")}`,
              key: "flipH",
              disabled: !1,
              icon: y("flipHorizontal_16")
            },
            {
              label: `${i("toolbar.shapeToolbar.rotate.vertical")}`,
              key: "flipV",
              disabled: !1,
              icon: y("flipVertical_16")
            }
          ]
        }
      ]);
    }), (I, x) => (_(), P("div", al, [
      e(o(ia)),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 12px"
      }),
      e(o(na)),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 12px"
      }),
      e(o(ea)),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 0px"
      }),
      e(o(Yl)),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 0px"
      }),
      e(me, {
        cmd: o(n).ArrangeGroupMenu,
        label: I.$t("toolbar.shapeToolbar.arrange"),
        "icon-name": "arrange_24",
        isActiveOption: !1,
        "command-handler": m,
        dropdownOptions: R.value,
        style: { "margin-left": "10px" },
        modelValue: p.value,
        "onUpdate:modelValue": x[0] || (x[0] = (F) => p.value = F)
      }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]),
      e(ee, {
        cmd: o(n).SearchReplaceWord,
        label: I.$t("dialogs.search.name"),
        "icon-name": "search_24",
        commandHandler: $
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), Io = /* @__PURE__ */ le(ol, [["__scopeId", "data-v-dd923ed7"]]), nl = { class: "trigger-wrapper" }, rl = /* @__PURE__ */ D({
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
  setup(r, { emit: t }) {
    const a = q(), l = r, d = v(() => a == null ? void 0 : a.getters["command/can"](l.cmd)), s = v(() => a == null ? void 0 : a.getters["command/active"](l.cmd)), b = V(U), c = t;
    function h(w) {
      const S = { value: w };
      b.run(l.cmd, S);
    }
    function u(w) {
      c("update:show", w);
    }
    return (w, S) => (_(), P("div", null, [
      e(o(Qe), {
        show: r.show,
        trigger: "click",
        placement: r.placement,
        "onUpdate:show": u
      }, {
        trigger: f(() => [
          A("div", nl, [
            e(o(dt), {
              label: r.label,
              disabled: !d.value,
              active: s.value,
              showArrow: !0,
              show: r.show,
              "icon-name": r.iconName
            }, null, 8, ["label", "disabled", "active", "show", "icon-name"])
          ])
        ]),
        default: f(() => [
          wt(w.$slots, "popover", { runCommand: h }, void 0, !0)
        ]),
        _: 3
      }, 8, ["show", "placement"])
    ]));
  }
}), kt = /* @__PURE__ */ le(rl, [["__scopeId", "data-v-ddd1692b"]]), il = /* @__PURE__ */ D({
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
  setup(r) {
    const t = V(U), a = E(!1);
    return ce(() => a.value, (l) => {
      l && t.run(n.GetLayoutList, { value: !1 });
    }), (l, d) => (_(), P("div", null, [
      e(kt, {
        cmd: r.cmd,
        label: r.label,
        x: r.x,
        y: r.y,
        tooltip: r.tooltip,
        "icon-name": r.iconName,
        placement: "bottom-start",
        show: a.value,
        "onUpdate:show": d[1] || (d[1] = (s) => a.value = s)
      }, {
        popover: f(() => [
          e(Dt, {
            title: r.title,
            cmd: r.cmd,
            "onUpdate:show": d[0] || (d[0] = (s) => a.value = !1)
          }, null, 8, ["title", "cmd"])
        ]),
        _: 1
      }, 8, ["cmd", "label", "x", "y", "tooltip", "icon-name", "show"])
    ]));
  }
}), bt = /* @__PURE__ */ le(il, [["__scopeId", "data-v-a2427a87"]]), sl = { style: { display: "flex", gap: "8px" } }, At = /* @__PURE__ */ D({
  __name: "InsertShape",
  setup(r) {
    const t = V(U), a = E(!1);
    return ce(() => a.value, (l) => {
      l && t.run(n.GetShapeTypeList, void 0);
    }), (l, d) => (_(), P("div", sl, [
      e(kt, {
        cmd: o(n).InsertShape,
        label: l.$t("toolbar.insert.shapes.name"),
        "icon-name": "shapes_24",
        placement: "bottom-start",
        show: a.value,
        "onUpdate:show": d[1] || (d[1] = (s) => a.value = s)
      }, {
        popover: f(() => [
          e(zt, {
            show: a.value,
            "onUpdate:show": d[0] || (d[0] = (s) => a.value = s),
            cmd: o(n).InsertShape,
            title: l.$t("toolbar.insert.shapes.title")
          }, null, 8, ["show", "cmd", "title"])
        ]),
        _: 1
      }, 8, ["cmd", "label", "show"])
    ]));
  }
}), Ht = /* @__PURE__ */ D({
  __name: "InsertTextBox",
  setup(r) {
    const { t } = ae(), a = V(U), l = E([
      {
        label: `${t("toolbar.insert.textBox.horizontal")}`,
        key: "text",
        disabled: !1,
        icon: y("pptHorizontalTextBox_16")
      },
      {
        label: `${t("toolbar.insert.textBox.vertical")}`,
        key: "vertText",
        disabled: !1,
        icon: y("pptVerticalTextBox_16")
      }
    ]);
    function d(s) {
      a.run(n.InsertTextBox, { value: s.value });
    }
    return (s, b) => (_(), M(me, {
      cmd: o(n).InsertTextBox,
      label: s.$t("toolbar.insert.textBox.name"),
      "icon-name": "textBox_24",
      "command-handler": d,
      dropdownOptions: l.value
    }, null, 8, ["cmd", "label", "dropdownOptions"]));
  }
}), dl = { class: "custom-panel" }, cl = { class: "custom-row" }, ul = { class: "global-basic-display-text text" }, ml = { class: "custom-row" }, bl = { class: "global-basic-display-text text" }, pl = /* @__PURE__ */ D({
  __name: "InsertTableDialog",
  setup(r, { expose: t }) {
    const a = E(!1), l = E(!1), d = E(""), s = E(1), b = E(75), c = E(!1), h = E(""), u = E(1), w = E(75), S = E(0), p = E(0);
    let i;
    function T(x) {
      R(x, s.value, b.value) ? (l.value = !1, d.value = "") : (l.value = !0, d.value = "error");
    }
    function C(x) {
      R(x, u.value, w.value) ? (c.value = !1, h.value = "") : (c.value = !0, h.value = "error");
    }
    function R(x, F, z) {
      const G = Number(x);
      return x === "" || !isNaN(G) && G >= F && G <= z;
    }
    function m(x, F) {
      x && (S.value = x.row, p.value = x.column), l.value = !1, d.value = "", c.value = !1, h.value = "", i = F, a.value = !0;
    }
    function $() {
      S.value, p.value, !(S.value < s.value || S.value > b.value) && (p.value < u.value || p.value > w.value || (i && i({
        rows: S.value,
        cols: p.value
      }), a.value = !1));
    }
    function I() {
      a.value = !1;
    }
    return t({
      openPopover: m
    }), (x, F) => (_(), P("div", null, [
      e(o(Wt), {
        show: a.value,
        "onUpdate:show": F[2] || (F[2] = (z) => a.value = z),
        title: x.$t("dialogs.insertTable.title"),
        width: 240,
        draggable: !0
      }, {
        action: f(() => [
          e(o(Bt), {
            label: x.$t("common.cancel"),
            onClickButton: I,
            type: "standard"
          }, null, 8, ["label"]),
          e(o(Bt), {
            label: x.$t("common.confirm"),
            onClickButton: $
          }, null, 8, ["label"])
        ]),
        default: f(() => [
          A("div", dl, [
            A("div", cl, [
              A("span", ul, Z(x.$t("dialogs.insertTable.row")), 1),
              e(o(Rt), {
                "input-validation-status": d.value,
                "validation-status": d.value,
                feedback: l.value ? x.$t("dialogs.insertTable.rowErrorMessage") : ""
              }, {
                default: f(() => [
                  e(o(It), {
                    value: S.value,
                    "onUpdate:value": F[0] || (F[0] = (z) => S.value = z),
                    step: 1,
                    class: "custom-input-num",
                    "show-step-button": !0,
                    precision: 0,
                    min: s.value,
                    max: b.value,
                    onKeydown: Ze($, ["enter"]),
                    onInput: T
                  }, null, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["input-validation-status", "validation-status", "feedback"])
            ]),
            A("div", ml, [
              A("span", bl, Z(x.$t("dialogs.insertTable.column")), 1),
              e(o(Rt), {
                "input-validation-status": h.value,
                "validation-status": h.value,
                feedback: c.value ? x.$t("dialogs.insertTable.columnErrorMessage") : ""
              }, {
                default: f(() => [
                  e(o(It), {
                    step: 1,
                    value: p.value,
                    "onUpdate:value": F[1] || (F[1] = (z) => p.value = z),
                    class: "custom-input-num",
                    "show-step-button": !0,
                    precision: 0,
                    min: u.value,
                    max: w.value,
                    onKeydown: Ze($, ["enter"]),
                    onInput: C
                  }, null, 8, ["value", "min", "max"])
                ]),
                _: 1
              }, 8, ["input-validation-status", "validation-status", "feedback"])
            ])
          ])
        ]),
        _: 1
      }, 8, ["show", "title"])
    ]));
  }
}), vl = /* @__PURE__ */ le(pl, [["__scopeId", "data-v-88c2c44d"]]), gl = { style: { display: "flex" } }, fl = { class: "insert-table-popover" }, hl = { class: "global-basic-display-text grid-label" }, yl = { key: 0 }, _l = { key: 1 }, Sl = ["onMouseenter", "onClick"], Tl = 10, wl = 10, kl = /* @__PURE__ */ D({
  __name: "InsertNewTable",
  setup(r) {
    const t = E(!1), a = E(null), l = E(0), d = E(0);
    function s(c) {
      var h;
      t.value = !1, (h = a == null ? void 0 : a.value) == null || h.openPopover(
        {
          row: 3,
          column: 4
        },
        (u) => {
          c(u);
        }
      );
    }
    function b() {
      l.value = 0, d.value = 0;
    }
    return (c, h) => {
      const u = H("n-icon"), w = H("n-button");
      return _(), P("div", gl, [
        e(kt, {
          cmd: o(n).InsertTable,
          label: c.$t("toolbar.insert.table.name"),
          "icon-name": "table_24",
          show: t.value,
          "onUpdate:show": h[0] || (h[0] = (S) => t.value = S)
        }, {
          popover: f(({ runCommand: S }) => [
            A("div", fl, [
              A("div", hl, [
                l.value + d.value != 0 ? (_(), P("span", yl, Z(l.value + c.$t("toolbar.insert.table.row")) + " * " + Z(d.value + c.$t("toolbar.insert.table.column")), 1)) : (_(), P("span", _l, Z(c.$t("toolbar.insert.table.optionName")), 1))
              ]),
              A("div", {
                class: "table-grid",
                onMouseleave: b
              }, [
                (_(), P(ie, null, se(Tl, (p) => A("div", {
                  key: "row-" + p,
                  class: "grid-row"
                }, [
                  (_(), P(ie, null, se(wl, (i) => A("div", {
                    key: "col-" + i,
                    class: de(["grid-cell", { selected: p <= l.value && i <= d.value }]),
                    onMouseenter: (T) => {
                      l.value = p, d.value = i;
                    },
                    onClick: () => {
                      S({ rows: p, cols: i }), t.value = !1;
                    }
                  }, null, 42, Sl)), 64))
                ])), 64))
              ], 32),
              e(w, {
                text: "",
                onClick: (p) => s(S),
                class: "global-basic-display-text action-text more-button",
                "icon-placement": "right",
                color: "#131313"
              }, {
                icon: f(() => [
                  e(u, { size: "12" }, {
                    default: f(() => [
                      e(o(qt))
                    ]),
                    _: 1
                  })
                ]),
                default: f(() => [
                  ve(" " + Z(c.$t("toolbar.insert.table.moreRowColumn")), 1)
                ]),
                _: 1
              }, 8, ["onClick"])
            ])
          ]),
          _: 1
        }, 8, ["cmd", "label", "show"]),
        e(vl, {
          ref_key: "InsertTableDialogRef",
          ref: a
        }, null, 512)
      ]);
    };
  }
}), $l = /* @__PURE__ */ le(kl, [["__scopeId", "data-v-5788864b"]]), ot = 9, Cl = /* @__PURE__ */ D({
  __name: "InsertSymbol",
  setup(r) {
    const t = q(), a = V(U), { t: l } = ae(), d = E(!1), s = v(() => (t == null ? void 0 : t.getters["file/recentSymbols"]) || []), b = v(() => {
      const i = p(w(), ot), T = p(S(), ot);
      let C = [
        {
          key: "recentTitle",
          type: "render",
          render: () => ue("div", { class: "symbol-title" }, `${l("toolbar.insert.symbol.recent")}`)
        },
        {
          key: "recentPanel",
          type: "render",
          render: () => c(i, !1)
        }
      ], R = [
        {
          key: "allTitle",
          type: "render",
          render: () => ue("div", { class: "symbol-title" }, `${l("toolbar.insert.symbol.all")}`)
        },
        {
          key: "allPanel",
          type: "render",
          render: () => c(T, !0)
        }
      ];
      return i.length > 0 ? [...C, ...R] : [...R];
    });
    function c(i, T) {
      return ue(
        "div",
        {
          style: {
            padding: "2px 8px 8px"
          }
        },
        i.map(
          (C) => ue(
            "div",
            {
              style: {
                display: "grid",
                gridTemplateColumns: `repeat(${ot}, 25px)`,
                gap: "2px"
              }
            },
            C.map(
              (R) => ue(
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
                  onClick: (m) => {
                    d.value = !1, m.stopPropagation(), u(R, T);
                  }
                },
                String.fromCodePoint(R)
              )
            )
          )
        )
      );
    }
    function h(i) {
      a.run(n.InsertSymbol, { value: i.value });
    }
    function u(i, T = !0) {
      T && t.commit("file/addRecentSymbols", i), a.run(n.InsertSymbol, { value: String(i) });
    }
    function w() {
      const i = [], T = [...s.value, ...i], C = [];
      for (const R of T)
        C.includes(R) || C.push(R);
      return C.slice(0, ot);
    }
    function S() {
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
    function p(i, T = 6) {
      const C = [];
      for (let R = 0; R < i.length; R += T)
        C.push(i.slice(R, R + T));
      return C;
    }
    return (i, T) => (_(), M(me, {
      cmd: o(n).InsertSymbol,
      label: i.$t("toolbar.insert.symbol.name"),
      "icon-name": "symbol_24",
      "command-handler": h,
      dropdownOptions: b.value,
      modelValue: d.value,
      "onUpdate:modelValue": T[0] || (T[0] = (C) => d.value = C)
    }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]));
  }
}), xl = /* @__PURE__ */ le(Cl, [["__scopeId", "data-v-e72de050"]]), El = { style: { display: "flex", gap: "8px" } }, Bo = /* @__PURE__ */ D({
  __name: "InsertGroup",
  setup(r) {
    const t = V(Ye, null), a = q(), l = V(U), { t: d } = ae(), s = E(!1), b = v(() => a.getters["command/can"](n.InsertFormula));
    E([
      {
        label: `${d("toolbar.insert.audio.device")}`,
        key: "device",
        disabled: !1,
        icon: y("embedAudio_16")
      },
      {
        label: `${d("toolbar.insert.audio.link")}`,
        key: "link",
        disabled: !1,
        icon: y("linkToAudio_16")
      },
      {
        label: `${d("toolbar.insert.audio.deviceBg")}`,
        key: "deviceBg",
        disabled: !1,
        icon: y("embedBackgroundMusic_16")
      },
      {
        label: `${d("toolbar.insert.audio.linkBg")}`,
        key: "linkBg",
        disabled: !1,
        icon: y("linkBackgroundMusic_16")
      }
    ]), E([
      {
        label: `${d("toolbar.insert.video.device")}`,
        key: "device",
        disabled: !1,
        icon: y("embedVideo_16")
      },
      {
        label: `${d("toolbar.insert.video.link")}`,
        key: "link",
        disabled: !1,
        icon: y("linkToVideo_16")
      }
    ]);
    function c() {
      ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(new Event("HeaderFooter"));
    }
    function h() {
      a.commit("panel/openPanel", ze.CommentPanel), a.commit("panel/setShowHideComment", !0), l.run(n.ShowHideComment, { type: ne.SET, value: !0 }), a.commit("command/setAddCommentComposing", !0);
    }
    function u() {
      ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(new Event("LinkSetting"));
    }
    function w() {
      l.run(n.InsertPicture, void 0);
    }
    function S(p) {
      l.run(n.InsertFormula, { value: p.latex });
    }
    return (p, i) => (_(), P("div", El, [
      e(bt, {
        title: p.$t("toolbar.start.newFromLayout"),
        cmd: o(n).NewSlide,
        label: p.$t("toolbar.start.new"),
        "icon-name": "addNewPpt_24",
        tooltip: p.$t("toolbar.start.new")
      }, null, 8, ["title", "cmd", "label", "tooltip"]),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e($l),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(ee, {
        cmd: o(n).InsertPicture,
        label: p.$t("toolbar.insert.picture.name"),
        "icon-name": "picture_24",
        active: !1,
        tooltip: p.$t("toolbar.insert.picture.title"),
        commandHandler: w
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(o(el), {
        "command-service": o(l),
        cmd: o(n).InsertPicture,
        "screenshot-icon": "common-icon-insert--pptx--screenshot_24",
        "doodle-icon": "common-icon-insert--pptx--doodle_24"
      }, null, 8, ["command-service", "cmd"]),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(At),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(Ht),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(xl),
      e(o(Qt), {
        disabled: !b.value,
        onSelect: S,
        modelValue: s.value,
        "onUpdate:modelValue": i[0] || (i[0] = (T) => s.value = T)
      }, null, 8, ["disabled", "modelValue"]),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(ee, {
        cmd: o(n).InsertComment,
        label: p.$t("toolbar.insert.comment.name"),
        "icon-name": "comment_24",
        active: !1,
        tooltip: p.$t("toolbar.insert.comment.title"),
        commandHandler: h
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(ee, {
        cmd: o(n).InsertHeaderFooter,
        label: p.$t("toolbar.insert.headerAndFooter.name"),
        "icon-name": "headerFooter_24",
        tooltip: p.$t("toolbar.insert.headerAndFooter.title"),
        active: !1,
        commandHandler: c
      }, null, 8, ["cmd", "label", "tooltip"]),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px"
      }),
      e(ee, {
        cmd: o(n).InsertLink,
        label: p.$t("toolbar.insert.link.name"),
        "icon-name": "hyperlink_24",
        tooltip: p.$t("toolbar.insert.link.title"),
        active: !1,
        commandHandler: u
      }, null, 8, ["cmd", "label", "tooltip"])
    ]));
  }
}), Nl = { class: "global-basic-display-text label-text" }, Rl = { class: "global-basic-display-text label-text" }, Il = /* @__PURE__ */ D({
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
  setup(r) {
    const t = r, a = v(() => ({ name: t.iconName })), l = {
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
    }, d = {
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
    }, s = v(() => t.active ? d : l);
    return (b, c) => {
      const h = H("n-icon"), u = H("n-button"), w = H("n-config-provider");
      return _(), M(w, { "theme-overrides": s.value }, {
        default: f(() => [
          r.tooltip ? (_(), M(o(Ee), { key: 0 }, {
            trigger: f(() => [
              e(u, {
                class: "small-icon-btn button-content",
                disabled: r.disabled,
                style: te({ width: "max-content", height: r.buttonHeight + "px", display: "flex", padding: r.padding + "px" })
              }, {
                default: f(() => [
                  e(o(pe), {
                    name: a.value.name,
                    size: 16,
                    style: { "margin-right": "5px" }
                  }, null, 8, ["name"]),
                  A("span", Nl, Z(r.label), 1),
                  r.showArrow ? (_(), M(h, {
                    key: 0,
                    size: "12",
                    style: { "margin-left": "2px" },
                    class: de(r.show ? "rotate-180" : "")
                  }, {
                    default: f(() => [
                      e(o(Ce))
                    ]),
                    _: 1
                  }, 8, ["class"])) : ge("", !0)
                ]),
                _: 1
              }, 8, ["disabled", "style"])
            ]),
            default: f(() => [
              ve(" " + Z(r.tooltip), 1)
            ]),
            _: 1
          })) : (_(), M(u, {
            key: 1,
            class: "small-icon-btn button-content",
            disabled: r.disabled,
            title: r.label,
            style: te({ width: "max-content", height: r.buttonHeight + "px", padding: r.padding + "px" })
          }, {
            default: f(() => [
              e(o(pe), {
                name: a.value.name,
                size: 16,
                style: { "margin-right": "5px" }
              }, null, 8, ["name"]),
              A("span", Rl, Z(r.label), 1),
              r.showArrow ? (_(), M(h, {
                key: 0,
                size: "12",
                style: { "margin-left": "2px" },
                class: de(r.show ? "rotate-180" : "")
              }, {
                default: f(() => [
                  e(o(Ce))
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
}), Bl = /* @__PURE__ */ le(Il, [["__scopeId", "data-v-d39eecaa"]]), Pl = /* @__PURE__ */ D({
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
  setup(r) {
    const t = r, a = q(), l = v(() => a == null ? void 0 : a.getters["command/can"](t.cmd)), d = V(U);
    function s() {
      if (t.commandHandler) {
        t.commandHandler(t.cmd);
        return;
      }
      d.run(t.cmd, void 0);
    }
    return (b, c) => (_(), P("div", null, [
      e(Bl, {
        label: r.label,
        "button-height": 24,
        "icon-name": r.iconName,
        disabled: r.useDisabled ? r.disabled : !l.value,
        showArrow: r.showArrow,
        tooltip: r.tooltip,
        show: r.show,
        padding: r.padding,
        onClick: s
      }, null, 8, ["label", "icon-name", "disabled", "showArrow", "tooltip", "show", "padding"])
    ]));
  }
}), xe = /* @__PURE__ */ le(Pl, [["__scopeId", "data-v-d4ed452d"]]), Ol = {
  key: 0,
  class: "global-basic-display-text label-text"
}, Ll = { class: "global-basic-display-text label-text" }, Al = /* @__PURE__ */ D({
  __name: "SmallIconDropDown",
  props: /* @__PURE__ */ Ke({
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
  emits: /* @__PURE__ */ Ke(["update:show"], ["update:modelValue"]),
  setup(r, { emit: t }) {
    const a = q(), l = Xe(r, "modelValue"), d = v(() => a == null ? void 0 : a.getters["command/can"](s.cmd)), s = r, b = v(() => ({ name: s.iconName })), c = {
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
    }, h = V(U), u = v(() => a == null ? void 0 : a.getters["command/getVal"](s.cmd)), w = vt(v(() => s.menuItems), l, u), S = v(() => s.isActiveOption ? gt(s.menuItems, u, s.isActiveOption) : ({ node: T, option: C }) => T);
    ce(() => l.value, (T) => {
      !s.isActiveOption || !s.getValueCommand || T && h.run(s.getValueCommand, { value: void 0 });
    });
    function p(T, C) {
      if (C.noTrigger) return;
      const R = s.paramBool ? { value: { value: T, ...C.param ?? {} } } : { value: T };
      h.run(s.cmd, R);
    }
    function i(T) {
      l.value = T;
    }
    return (T, C) => {
      const R = H("n-icon"), m = H("n-button"), $ = H("n-dropdown"), I = H("n-config-provider");
      return _(), M(I, { "theme-overrides": c }, {
        default: f(() => [
          r.tooltip ? (_(), M(o(Ee), { key: 0 }, {
            trigger: f(() => [
              A("div", null, [
                e($, {
                  trigger: "click",
                  placement: "bottom-start",
                  size: "small",
                  options: o(w),
                  onSelect: p,
                  "render-option": S.value,
                  "on-update:show": i
                }, {
                  default: f(() => [
                    e(m, {
                      class: "small-icon-btn button-content",
                      disabled: r.useDisabled ? r.disabled : !d.value,
                      style: te({ width: "100%", height: r.buttonHeight + "px", padding: r.padding + "px" })
                    }, {
                      default: f(() => [
                        e(o(pe), Pt(b.value, {
                          size: 16,
                          style: { marginRight: r.marginRight + "px" }
                        }), null, 16, ["style"]),
                        r.label ? (_(), P("span", Ol, Z(r.label), 1)) : ge("", !0),
                        r.showArrow ? (_(), M(R, {
                          key: 1,
                          size: "12",
                          style: { "margin-left": "2px" },
                          class: de(l.value ? "rotate-180" : "")
                        }, {
                          default: f(() => [
                            e(o(Ce))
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
            default: f(() => [
              ve(" " + Z(r.tooltip), 1)
            ]),
            _: 1
          })) : (_(), M($, {
            key: 1,
            trigger: "click",
            placement: "bottom-start",
            size: "small",
            options: o(w),
            onSelect: p,
            "render-option": S.value,
            "on-update:show": i
          }, {
            default: f(() => [
              e(m, {
                class: "small-icon-btn button-content",
                disabled: r.useDisabled ? r.disabled : !d.value,
                style: te({ width: "100%", height: r.buttonHeight + "px", padding: r.padding + "px" })
              }, {
                default: f(() => [
                  e(o(pe), Pt(b.value, {
                    size: 16,
                    style: { "margin-right": "5px" }
                  }), null, 16),
                  A("span", Ll, Z(r.label), 1),
                  r.showArrow ? (_(), M(R, {
                    key: 0,
                    size: "12",
                    style: { "margin-left": "2px" },
                    class: de(l.value ? "rotate-180" : "")
                  }, {
                    default: f(() => [
                      e(o(Ce))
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
}), Se = /* @__PURE__ */ le(Al, [["__scopeId", "data-v-2ada3439"]]), Hl = { style: { display: "flex", gap: "8px" } }, Po = /* @__PURE__ */ D({
  __name: "ReviewGroup",
  setup(r) {
    const { t } = ae(), a = q(), l = v(() => a.getters["command/getVal"](n.DeleteComment)), d = V(U), s = E(!1), b = v(() => a.getters["panel/showHideComment"]), c = v(() => a.getters["panel/showCommentAdvanced"]), h = v(() => a.getters["command/can"](n.ShowHideComment)), u = v(() => d.isReadOnly() || !a.getters["command/can"](n.CommentUpdate)), w = v(() => [
      {
        label: `${t("toolbar.review.deleteCurrentComment")}`,
        key: Te.DELETE_CURRENT_COMMENT,
        disabled: (l.value & Te.DELETE_CURRENT_COMMENT) !== Te.DELETE_CURRENT_COMMENT,
        icon: y("deleteComment_16"),
        noIcon: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            p({ type: ne.SET, value: Te.DELETE_CURRENT_COMMENT });
          }
        }
      },
      {
        label: `${t("toolbar.review.deleteCurrentSlide")}`,
        key: Te.DELETE_CURRENT_SLIDE,
        disabled: (l.value & Te.DELETE_CURRENT_SLIDE) !== Te.DELETE_CURRENT_SLIDE,
        icon: y("clearSlideMarkup_16"),
        noIcon: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            p({ type: ne.SET, value: Te.DELETE_CURRENT_SLIDE });
          }
        }
      },
      {
        label: `${t("toolbar.review.deleteAllComments")}`,
        key: Te.DELETE_ALL_COMMENTS,
        disabled: (l.value & Te.DELETE_ALL_COMMENTS) !== Te.DELETE_ALL_COMMENTS,
        icon: y("clearPresentationMarkup_16"),
        noIcon: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            p({ type: ne.SET, value: Te.DELETE_ALL_COMMENTS });
          }
        }
      }
    ]);
    ce(() => s.value, (m) => {
      m && d.run(n.DeleteComment, { type: ne.GET, value: 0 });
    });
    function S() {
      a.commit("panel/openPanel", ze.CommentPanel), a.commit("panel/setShowHideComment", !0), d.run(n.ShowHideComment, { type: ne.SET, value: !0 }), a.commit("command/setAddCommentComposing", !0);
    }
    function p(m) {
      d.run(n.DeleteComment, m);
    }
    function i() {
      T(!b.value);
    }
    function T(m) {
      a.commit("panel/setShowHideComment", m), m ? a.commit("panel/openPanel", ze.CommentPanel) : a.commit("panel/closePanel", ze.CommentPanel), d.run(n.ShowHideComment, { type: ne.SET, value: m });
    }
    function C() {
      const m = !c.value;
      a.commit("panel/setShowCommentAdvanced", m), d.run(n.ShowHideCommentFlag, { type: ne.SET, value: m });
    }
    function R(m) {
      b.value || i(), d.run(m, void 0);
    }
    return (m, $) => {
      const I = H("n-space");
      return _(), P("div", Hl, [
        e(I, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: f(() => [
            e(xe, {
              cmd: o(n).InsertComment,
              label: m.$t("toolbar.review.insertComment"),
              "icon-name": "insertComment_16",
              tooltip: m.$t("toolbar.review.insertComment"),
              "command-handler": S,
              disabled: u.value,
              useDisabled: !0
            }, null, 8, ["cmd", "label", "tooltip", "disabled"]),
            e(Se, {
              cmd: o(n).DeleteComment,
              label: m.$t("toolbar.review.deleteComment"),
              "icon-name": "deleteComment_16",
              "menu-items": w.value,
              "button-width": 100,
              modelValue: s.value,
              "onUpdate:modelValue": $[0] || ($[0] = (x) => s.value = x),
              disabled: u.value
            }, null, 8, ["cmd", "label", "menu-items", "modelValue", "disabled"])
          ]),
          _: 1
        }),
        e(I, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: f(() => [
            e(xe, {
              cmd: o(n).PreviousComment,
              label: "",
              "icon-name": "previousComment_16",
              "button-width": 30,
              tooltip: m.$t("toolbar.review.previousComment"),
              padding: 8,
              commandHandler: (x) => R(x)
            }, null, 8, ["cmd", "tooltip", "commandHandler"]),
            e(xe, {
              cmd: o(n).NextComment,
              label: "",
              "icon-name": "nextComment_16",
              "button-width": 30,
              tooltip: m.$t("toolbar.review.nextComment"),
              padding: 8,
              commandHandler: (x) => R(x)
            }, null, 8, ["cmd", "tooltip", "commandHandler"])
          ]),
          _: 1
        }),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(ee, {
          cmd: o(n).ShowHideCommentFlag,
          label: m.$t(c.value ? "toolbar.review.hideComment" : "toolbar.review.showComment"),
          "icon-name": c.value ? "hideComments_24" : "showComments_24",
          "is-active": !1,
          disabled: b.value || u.value,
          commandHandler: C
        }, null, 8, ["cmd", "label", "icon-name", "disabled"]),
        e(ee, {
          cmd: o(n).ShowHideComment,
          label: m.$t("toolbar.review.commentList"),
          "icon-name": "commentList_24",
          active: b.value,
          tooltip: m.$t("toolbar.review.commentList"),
          disabled: !h.value,
          commandHandler: i,
          "is-active": !0
        }, null, 8, ["cmd", "label", "active", "tooltip", "disabled"])
      ]);
    };
  }
}), Fl = { style: { display: "flex", gap: "8px" } }, Oo = /* @__PURE__ */ D({
  __name: "SlideShowGroup",
  setup(r) {
    const t = q(), a = V(U), l = v(() => t == null ? void 0 : t.getters["command/active"](n.ShowHideSlide));
    function d(b) {
      a.run(n.Play, { value: b });
    }
    function s() {
      a.run(n.ShowHideSlide, { value: !l.value });
    }
    return (b, c) => (_(), P("div", Fl, [
      e(ee, {
        cmd: o(n).Play,
        label: b.$t("toolbar.slideShow.playFromStart"),
        "icon-name": "startFromBeginning_24",
        active: !1,
        tooltip: b.$t("toolbar.slideShow.playFromStart"),
        commandHandler: () => d("playFromStart")
      }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
      e(ee, {
        cmd: o(n).Play,
        label: b.$t("toolbar.slideShow.playFromCurrent"),
        "icon-name": "playFromCurrentSlide_24",
        active: !1,
        tooltip: b.$t("toolbar.slideShow.playFromCurrent"),
        commandHandler: () => d("playFromCurrent")
      }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
      e(ee, {
        cmd: o(n).ShowHideSlide,
        label: b.$t(l.value ? "toolbar.slideShow.showSlide" : "toolbar.slideShow.hideSlide"),
        "icon-name": l.value ? "showSlide" : "hideSlide",
        "is-active": !1,
        tooltip: b.$t(l.value ? "toolbar.slideShow.showSlide" : "toolbar.slideShow.hideSlide"),
        commandHandler: s
      }, null, 8, ["cmd", "label", "icon-name", "tooltip"])
    ]));
  }
}), Ft = /* @__PURE__ */ D({
  __name: "AlignHorizontalGroup",
  props: {
    cmd: {},
    showJustify: { type: Boolean, default: !0 },
    showDistribute: { type: Boolean, default: !0 }
  },
  setup(r) {
    const t = q(), a = r, l = v(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), d = v(() => t == null ? void 0 : t.getters["command/getVal"](a.cmd)), s = V(U), b = {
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
    function c(h) {
      const u = { value: h };
      s.run(a.cmd, u);
    }
    return (h, u) => {
      const w = H("n-space");
      return _(), M(w, null, {
        default: f(() => [
          e(o(Pe), {
            active: d.value === "left",
            disabled: !l.value,
            onClick: u[0] || (u[0] = (S) => c(b.Left)),
            "icon-name": "ribbonAlignLeft_16",
            tooltip: h.$t("toolbar.start.horizontalAlignLeft"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(o(Pe), {
            active: d.value === "center",
            disabled: !l.value,
            onClick: u[1] || (u[1] = (S) => c(b.Center)),
            "icon-name": "ribbonAlignCenter_16",
            tooltip: h.$t("toolbar.start.horizontalAlignCenter"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(o(Pe), {
            active: d.value === "right",
            disabled: !l.value,
            onClick: u[2] || (u[2] = (S) => c(b.Right)),
            "icon-name": "ribbonAlignRight_16",
            tooltip: h.$t("toolbar.start.horizontalAlignRight"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          r.showJustify ? (_(), M(o(Pe), {
            key: 0,
            active: d.value === "justify",
            disabled: !l.value,
            onClick: u[3] || (u[3] = (S) => c(b.Justify)),
            "icon-name": "justify_16",
            tooltip: h.$t("toolbar.start.horizontalAlignJustify"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])) : ge("", !0),
          r.showDistribute ? (_(), M(o(Pe), {
            key: 1,
            active: d.value === "distribute",
            disabled: !l.value,
            onClick: u[4] || (u[4] = (S) => c(b.Distribute)),
            "icon-name": "distributedAlignment_16",
            tooltip: h.$t("toolbar.start.horizontalAlignDistribute"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])) : ge("", !0)
        ]),
        _: 1
      });
    };
  }
}), Ml = {
  key: 1,
  class: "list-item"
}, Dl = /* @__PURE__ */ D({
  __name: "ListSmallIconWithArrow",
  props: {
    cmd: {},
    iconName: {},
    space: { default: 0 },
    placement: { default: "bottom-start" },
    tooltip: {},
    customLabel: {}
  },
  setup(r) {
    const t = r, a = v(() => ({ name: t.iconName })), l = q(), d = E(!1), s = E("default"), b = V(U), c = v(() => l == null ? void 0 : l.getters["command/can"](t.cmd)), h = v(() => l == null ? void 0 : l.getters["command/bullet"](t.cmd)), u = {
      [n.Bullet]: { getCmd: n.GetBulletList, listName: "bulletList" },
      [n.Numbering]: { getCmd: n.GetNumberingList, listName: "numberingList" }
    }, w = v(() => l == null ? void 0 : l.getters["command/" + u[t.cmd].listName]);
    function S(G) {
      return h.value && w.value[G].tag == h.value.tag && (w.value[G].char == h.value.char || w.value[G].char == h.value.type) ? "active list-item" : "list-item";
    }
    function p(G) {
      return {
        fontFamily: G.typeface,
        display: "flex",
        width: t.cmd == n.Bullet ? "" : "25px",
        height: "25px",
        justifyContent: "flex-end",
        alignItems: "center"
      };
    }
    const i = v(() => {
      let G = {};
      return d.value ? (G = {
        backgroundColor: "var(--active-bg)"
      }, G) : (s.value === "hover" && (G = {
        backgroundColor: "var(--hover-bg)"
      }), G);
    });
    ce(d, (G) => {
      G && b.run(u[t.cmd].getCmd, void 0);
    }), ce(c, (G) => {
      G && b.run(u[t.cmd].getCmd, void 0);
    });
    const T = {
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
    }, C = {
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
    }, R = {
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
    }, m = {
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
    }, $ = v(() => h.value ? m : d.value ? R : s.value === "hover" ? C : T);
    function I(G) {
      d.value = G;
    }
    function x(G) {
      G || (G = { type: 0, typeface: "", tag: "", charlist: [], char: "", index: 0 }), d.value = !1, b.run(t.cmd, { value: G });
    }
    function F(G) {
    }
    function z() {
      let G = null;
      h.value ? (G = { type: 0, typeface: "", tag: "", charlist: [], char: "", index: 0 }, b.run(t.cmd, { value: G })) : (G = w.value[0], b.run(t.cmd, { value: G }));
    }
    return (G, oe) => {
      const Ne = H("n-button"), Fe = H("n-icon"), Ge = H("n-grid-item"), Me = H("n-grid"), et = H("n-space"), Ie = H("n-button-group"), ut = H("n-config-provider");
      return _(), P("div", null, [
        e(ut, { "theme-overrides": $.value }, {
          default: f(() => [
            e(o(Ee), null, {
              trigger: f(() => [
                e(Ie, {
                  onMouseup: oe[2] || (oe[2] = (fe) => s.value = "hover"),
                  onMouseleave: oe[3] || (oe[3] = (fe) => s.value = "default"),
                  onMouseenter: oe[4] || (oe[4] = (fe) => s.value = "hover")
                }, {
                  default: f(() => [
                    e(Ne, {
                      class: "small-icon-btn",
                      disabled: !c.value
                    }, {
                      default: f(() => [
                        e(o(pe), {
                          name: a.value.name,
                          size: 16,
                          onClick: z
                        }, null, 8, ["name"])
                      ]),
                      _: 1
                    }, 8, ["disabled"]),
                    e(o(Qe), {
                      trigger: "click",
                      placement: r.placement,
                      show: d.value,
                      "onUpdate:show": [
                        oe[1] || (oe[1] = (fe) => d.value = fe),
                        I
                      ],
                      "show-arrow": !1,
                      space: r.space
                    }, {
                      trigger: f(() => [
                        e(Ne, {
                          class: "small-icon-btn-arrow",
                          disabled: !c.value,
                          style: te(i.value)
                        }, {
                          icon: f(() => [
                            e(Fe, { size: "12" }, {
                              default: f(() => [
                                Ae(e(o(nt), null, null, 512), [
                                  [He, d.value]
                                ]),
                                Ae(e(o(Ce), null, null, 512), [
                                  [He, !d.value]
                                ])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["disabled", "style"])
                      ]),
                      default: f(() => [
                        A("div", null, [
                          e(Me, {
                            "x-gap": 12,
                            "y-gap": 8,
                            cols: 3
                          }, {
                            default: f(() => [
                              e(Ge, null, {
                                default: f(() => [
                                  e(o(Ee), null, {
                                    trigger: f(() => [
                                      A("div", {
                                        class: "list-item",
                                        onClick: oe[0] || (oe[0] = (fe) => x(null))
                                      }, Z(G.$t(`toolbar.start.${r.cmd}.none`)), 1)
                                    ]),
                                    default: f(() => [
                                      ve(" " + Z(G.$t(`toolbar.start.${r.cmd}.none`)), 1)
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }),
                              (_(!0), P(ie, null, se(w.value, (fe, Je) => (_(), M(Ge, {
                                key: Je.toString(),
                                onClick: (tt) => x(fe)
                              }, {
                                default: f(() => [
                                  e(o(Ee), null, {
                                    trigger: f(() => [
                                      fe.type === 1 ? (_(), P("div", {
                                        key: 0,
                                        class: de(S(Number(Je)))
                                      }, [
                                        (_(!0), P(ie, null, se(fe.charlist, (tt, mt) => (_(), P("div", {
                                          style: { display: "flex", "align-items": "center" },
                                          key: mt.toString()
                                        }, [
                                          A("span", {
                                            style: te(p(fe))
                                          }, Z(tt), 5),
                                          oe[5] || (oe[5] = A("div", { style: { width: "25px", height: "1px", border: "none", "border-top": "1px solid #000", margin: "0px 5px" } }, null, -1))
                                        ]))), 128))
                                      ], 2)) : (_(), P("div", Ml))
                                    ]),
                                    default: f(() => [
                                      ve(" " + Z(G.$t(`toolbar.start.${r.cmd}.${fe.title}`)), 1)
                                    ]),
                                    _: 2
                                  }, 1024)
                                ]),
                                _: 2
                              }, 1032, ["onClick"]))), 128))
                            ]),
                            _: 1
                          }),
                          r.customLabel ? (_(), M(o(W), {
                            key: 0,
                            horizontal: ""
                          })) : ge("", !0),
                          r.customLabel ? (_(), M(et, {
                            key: 1,
                            class: "custom-label",
                            onClick: F
                          }, {
                            default: f(() => [
                              ve(Z(r.customLabel), 1)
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
              default: f(() => [
                ve(" " + Z(r.tooltip), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["theme-overrides"])
      ]);
    };
  }
}), rt = /* @__PURE__ */ le(Dl, [["__scopeId", "data-v-83335db9"]]), zl = { style: { display: "flex", height: "100%" } }, Vl = { class: "setting-group" }, Gl = /* @__PURE__ */ D({
  __name: "SettingGroup",
  props: /* @__PURE__ */ Ke({
    command: {},
    disabled: {},
    defaultValue: {},
    label: {}
  }, {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(r) {
    const t = V(Ye, null), a = q(), l = Xe(r, "modelValue"), d = r;
    ce(() => l.value, (b) => {
      b && s();
    }, { immediate: !0 });
    function s() {
      switch (d.command) {
        case Ve.Font:
        case Ve.Paragraph:
          var b = new Event(d.command);
          b.defaultValue = d.defaultValue, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(b);
          break;
        case Ve.Shape:
          a.commit("panel/openPanel", ze.SetShapeAndTextPanel);
          break;
      }
    }
    return (b, c) => {
      const h = H("n-button");
      return _(), P("div", zl, [
        wt(b.$slots, "default", {}, void 0, !0),
        A("div", Vl, [
          e(o(Ee), null, {
            trigger: f(() => [
              e(h, {
                class: "setting-group-icon",
                disabled: r.disabled,
                onClick: s,
                style: { border: "none", padding: "0", outline: "none", height: "auto" }
              }, {
                default: f(() => [
                  e(o(pe), {
                    size: 8,
                    name: "arrowDownRight"
                  })
                ]),
                _: 1
              }, 8, ["disabled"])
            ]),
            default: f(() => [
              ve(" " + Z(r.label), 1)
            ]),
            _: 1
          })
        ])
      ]);
    };
  }
}), ct = /* @__PURE__ */ le(Gl, [["__scopeId", "data-v-ac156d63"]]), Ul = { class: "toolbar-group" }, Wl = { style: { display: "flex", gap: "8px" } }, ql = { style: { display: "flex" } }, jl = { style: { display: "flex", gap: "8px" } }, Kl = /* @__PURE__ */ D({
  __name: "ParaStyleGroup",
  props: {
    modelValue: { type: Boolean, default: !1 },
    modelModifiers: {}
  },
  emits: ["update:modelValue"],
  setup(r) {
    const t = V(U), a = q(), { t: l } = ae(), d = v(() => a == null ? void 0 : a.getters["command/can"](n.ParagraphSetting)), s = v(() => a == null ? void 0 : a.getters["command/paragraphData"]), b = Xe(r, "modelValue"), c = v(() => {
      let i = "";
      s.value.spaceLineRule === null ? i = null : s.value.spaceLineRule === 2 ? i = "fixed" : [1, 1.5, 2].includes(s.value.spaceLine) ? i = { 1: "single", 1.5: "oneHalf", 2: "double" }[s.value.spaceLine] || "" : s.value.spaceLine >= 0 && (i = "multiple");
      let T = "none";
      return s.value.indFirstLine == null ? T = null : s.value.indFirstLine === 0 ? T = "none" : Number(s.value.indFirstLine) > 0 ? T = "firstLine" : T = "hang", {
        alignment: s.value.algn,
        indentBeforeText: s.value.indLeft,
        special: T,
        by: s.value.indFirstLine == null ? null : Math.abs(Number(s.value.indFirstLine)),
        spaceBefore: s.value.spaceBefore,
        spaceAfter: s.value.spaceAfter,
        lineSpace: i,
        at: i === null ? null : /fixed|multiple/.test(i) ? s.value.spaceLine : 0
      };
    }), h = E([
      {
        label: `${l("toolbar.start.lineSpacing.one")}`,
        key: "one",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.lineSpacing.oneHalf")}`,
        key: "oneHalf",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.lineSpacing.two")}`,
        key: "two",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.lineSpacing.twoHalf")}`,
        key: "twoHalf",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.lineSpacing.three")}`,
        key: "three",
        disabled: !1
      },
      {
        label: `${l("toolbar.start.lineSpacing.option")}`,
        key: "option",
        disabled: !1,
        noTrigger: !0,
        props: {
          onClick: () => {
            b.value = !0;
          }
        }
      }
    ]), u = E([
      {
        label: `${l("toolbar.start.textDirection.horizontal")}`,
        key: Le.HORIZONTAL,
        disabled: !1,
        icon: y("horizontal_16")
      },
      {
        label: `${l("toolbar.start.textDirection.vertical")}`,
        key: Le.VERTICAL,
        disabled: !1,
        icon: y("vertical_16")
      },
      {
        label: `${l("toolbar.start.textDirection.rotate90")}`,
        key: Le.ROTATE_90,
        disabled: !1,
        icon: y("textRotateAllText90_16")
      },
      {
        label: `${l("toolbar.start.textDirection.rotate270")}`,
        key: Le.ROTATE_270,
        disabled: !1,
        icon: y("textRotateAllText270_16")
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
    ]), w = v(() => [
      {
        label: `${l("toolbar.start.alignText.top")}`,
        key: 0,
        disabled: !1,
        icon: y("alignTextTop_16")
      },
      {
        label: `${l("toolbar.start.alignText.middle")}`,
        key: 1,
        disabled: !1,
        icon: y("alignTextCenter_16")
      },
      {
        label: `${l("toolbar.start.alignText.bottom")}`,
        key: 2,
        disabled: !1,
        icon: y("alignTextBottom_16")
      }
    ]);
    function S() {
      t.run(n.DecreaseListLevel, { value: "decrease" });
    }
    function p() {
      t.run(n.IncreaseListLevel, { value: "increase" });
    }
    return (i, T) => {
      const C = H("n-space");
      return _(), P("div", Ul, [
        e(ct, {
          command: o(Ve).Paragraph,
          disabled: !d.value || o(t).isReadOnly(),
          defaultValue: c.value,
          label: i.$t("toolbar.start.paragraph"),
          modelValue: b.value,
          "onUpdate:modelValue": T[0] || (T[0] = (R) => b.value = R)
        }, {
          default: f(() => [
            e(C, { vertical: "" }, {
              default: f(() => [
                A("div", Wl, [
                  e(rt, {
                    cmd: o(n).Bullet,
                    "icon-name": "bullets_16",
                    tooltip: i.$t("toolbar.start.bullet.title"),
                    enabled: !1,
                    showArrow: !0
                  }, null, 8, ["cmd", "tooltip"]),
                  e(rt, {
                    cmd: o(n).Numbering,
                    "icon-name": "numbering_16",
                    tooltip: i.$t("toolbar.start.numbering.title"),
                    enabled: !1,
                    showArrow: !0
                  }, null, 8, ["cmd", "tooltip"]),
                  e(o(W), {
                    vertical: !0,
                    height: 25,
                    style: { margin: "0px" }
                  }),
                  e(re, {
                    cmd: o(n).DecreaseListLevel,
                    "icon-name": "decreaseIndent_16",
                    tooltip: i.$t("toolbar.start.decreaseListLevel"),
                    class: "global-small-icon-button",
                    commandHandler: S
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).IncreaseListLevel,
                    "icon-name": "increaseIndent_16",
                    tooltip: i.$t("toolbar.start.increaseListLevel"),
                    class: "global-small-icon-button",
                    commandHandler: p
                  }, null, 8, ["cmd", "tooltip"]),
                  e(o(W), {
                    vertical: !0,
                    height: 25,
                    style: { margin: "0px" }
                  }),
                  A("div", ql, [
                    e(Se, {
                      cmd: o(n).AlignText,
                      tooltip: i.$t("toolbar.start.alignText.title"),
                      "icon-name": "alignText_16",
                      "menu-items": w.value,
                      "button-width": 40,
                      isActiveOption: !0,
                      isActive: !0,
                      "margin-right": 1,
                      paramBool: !1
                    }, null, 8, ["cmd", "tooltip", "menu-items"]),
                    e(Se, {
                      cmd: o(n).TextDirection,
                      tooltip: i.$t("toolbar.start.textDirection.title"),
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
                A("div", jl, [
                  e(Ft, {
                    cmd: o(n).AlignHorizontal
                  }, null, 8, ["cmd"]),
                  e(Se, {
                    cmd: o(n).LineSpacing,
                    tooltip: i.$t("toolbar.start.lineSpacing.title"),
                    "icon-name": "lineSpacing_16",
                    "menu-items": h.value,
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
}), Yl = /* @__PURE__ */ le(Kl, [["__scopeId", "data-v-2206d565"]]), Jl = { class: "toolbar-group" }, Zl = { style: { display: "flex", gap: "8px" } }, Ql = { style: { display: "flex", gap: "8px", "justify-content": "space-around" } }, Xl = /* @__PURE__ */ D({
  __name: "TextStyleGroup",
  setup(r) {
    const t = q(), a = E([]), l = V(U), d = ht("pptx", ft), s = v(() => t == null ? void 0 : t.getters["command/can"](n.FontSetting)), b = v(() => t == null ? void 0 : t.getters["command/textPropertyData"]);
    async function c() {
      (be == null || be.length == 0) && await _t(), be && be.length !== a.value.length && (a.value = be.map(({ fullName: u }) => ({
        label: u,
        value: u
      })));
    }
    const h = v(() => ({
      latinFontName: b.value.latinFontName,
      fontStyle: b.value.fontStyle,
      size: b.value.fontSize || null,
      asianFontName: b.value.easianFontName,
      fontColor: b.value.fontColor,
      underline: b.value.underline,
      underlineColor: b.value.underlineColor,
      effect: {
        strikethrough: b.value.strike,
        smallCaps: b.value.smallCaps,
        allCaps: b.value.allCaps,
        equalize: !1
      },
      offset: b.value.offset,
      spacing: b.value.textSpace > 0 ? "expanded" : b.value.textSpace < 0 ? "condensed" : "normal",
      by: b.value.textSpace,
      kerning: !0,
      kerningValue: 12
    }));
    return (u, w) => {
      const S = H("n-space");
      return _(), P("div", Jl, [
        e(ct, {
          command: o(Ve).Font,
          disabled: !s.value || o(l).isReadOnly(),
          defaultValue: h.value,
          label: u.$t("toolbar.start.font")
        }, {
          default: f(() => [
            e(S, { vertical: "" }, {
              default: f(() => [
                A("div", Zl, [
                  A("span", { onClick: c }, [
                    e(je, {
                      cmd: o(n).FontName,
                      options: a.value,
                      width: 140,
                      type: "font"
                    }, null, 8, ["cmd", "options"])
                  ]),
                  e(je, {
                    cmd: o(n).FontSize,
                    options: o(d),
                    width: 70,
                    "validate-input": o(yt)
                  }, null, 8, ["cmd", "options", "validate-input"]),
                  e(re, {
                    cmd: o(n).IncreaseFontSize,
                    "icon-name": "increaseFontSize_16",
                    tooltip: u.$t("toolbar.start.increaseFontSize"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).DecreaseFontSize,
                    "icon-name": "decreaseFontSize_16",
                    tooltip: u.$t("toolbar.start.decreaseFontSize"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"])
                ]),
                A("div", Ql, [
                  e(re, {
                    cmd: o(n).Bold,
                    "icon-name": "bold_16",
                    tooltip: u.$t("toolbar.start.bold"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).Italic,
                    "icon-name": "italic_16",
                    tooltip: u.$t("toolbar.start.italic"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).Underline,
                    "icon-name": "underline_16",
                    tooltip: u.$t("toolbar.start.underline"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).Strikeout,
                    "icon-name": "strikethrough_16",
                    tooltip: u.$t("toolbar.start.strikeout"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).Superscript,
                    "icon-name": "superscript_16",
                    tooltip: u.$t("toolbar.start.superscript"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).Subscript,
                    "icon-name": "subscript_16",
                    tooltip: u.$t("toolbar.start.subscript"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(st, {
                    "icon-name": "fontColor_16",
                    tooltip: u.$t("toolbar.start.fontClolor"),
                    class: "global-small-icon-dropdown-button",
                    cmd: o(n).FontColor,
                    to: "body"
                  }, null, 8, ["tooltip", "cmd"]),
                  e(re, {
                    cmd: o(n).ClearAllFormatting,
                    "icon-name": "clearFormatting_16",
                    tooltip: u.$t("toolbar.start.clearAllFormatting"),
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
}), ea = /* @__PURE__ */ le(Xl, [["__scopeId", "data-v-316dafbe"]]), ta = { style: { display: "flex", gap: "8px" } }, Lo = /* @__PURE__ */ D({
  __name: "UndoRedoGroup",
  setup(r) {
    return (t, a) => (_(), P("div", ta, [
      e(ee, {
        cmd: o(n).Undo,
        label: t.$t("toolbar.start.undo"),
        "icon-name": "Ribbon_Word_undo_24__clip_cell"
      }, null, 8, ["cmd", "label"]),
      e(ee, {
        cmd: o(n).Redo,
        label: t.$t("toolbar.start.redo"),
        "icon-name": "Ribbon_Word_redo_24__clip_cell"
      }, null, 8, ["cmd", "label"])
    ]));
  }
}), la = /* @__PURE__ */ D({
  __name: "Section",
  setup(r) {
    var S, p, i, T, C, R;
    const t = V(Ye, null), a = V(U), l = q(), { t: d } = ae(), s = v(() => l == null ? void 0 : l.getters["command/enabledList"](n.Section)), b = v(() => {
      var m;
      return ((m = l == null ? void 0 : l.getters["command/sectionInfo"]) == null ? void 0 : m.sectionName) || d("dialogs.section.defaultName");
    }), c = {
      add: {
        label: `${d("toolbar.start.section.add")}`,
        key: "add",
        disabled: !((S = s.value) != null && S.add),
        icon: y("addSection_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var I;
            if (!((I = s.value) != null && I.add)) return;
            var m = new Event("Rename");
            m.callback = (x) => {
              a.run(n.Section, { value: { name: x, cmd: "add" } });
            }, m.options = { title: d("dialogs.section.add"), name: d("dialogs.section.name"), defaultValue: d("dialogs.section.defaultName"), confirmName: d("common.confirm") }, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(m);
          }
        }
      },
      rename: {
        label: `${d("toolbar.start.section.rename")}`,
        key: "rename",
        disabled: !((p = s.value) != null && p.rename),
        icon: y("renameSection_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var I;
            if (!((I = s.value) != null && I.rename)) return;
            var m = new Event("Rename");
            m.callback = (x) => {
              a.run(n.Section, { value: { name: x, cmd: "rename" } });
            }, m.options = { title: d("dialogs.section.title"), name: d("dialogs.section.name"), defaultValue: b.value, confirmName: d("dialogs.rename") }, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(m);
          }
        }
      },
      divider1: {
        type: "divider",
        key: "divider1"
      },
      remove: {
        label: `${d("toolbar.start.section.remove")}`,
        key: "remove",
        disabled: !((i = s.value) != null && i.remove),
        icon: y("deleteSection_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var m;
            (m = s.value) != null && m.remove && a.run(n.Section, { value: { cmd: "remove" } });
          }
        }
      },
      removeAll: {
        label: `${d("toolbar.start.section.removeAll")}`,
        key: "removeAll",
        disabled: !((T = s.value) != null && T.removeAll),
        icon: y("deleteAllSections_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var m;
            (m = s.value) != null && m.removeAll && a.run(n.Section, { value: { cmd: "deleteAll" } });
          }
        }
      },
      divider2: {
        type: "divider",
        key: "divider2"
      },
      collapse: {
        label: `${d("toolbar.start.section.collapse")}`,
        key: "collapse",
        disabled: !((C = s.value) != null && C.collapse),
        icon: y("collapseAll_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var m;
            (m = s.value) != null && m.collapse && a.run(n.Section, { value: { cmd: "collapse" } });
          }
        }
      },
      expand: {
        label: `${d("toolbar.start.section.expand")}`,
        key: "expand",
        disabled: !((R = s.value) != null && R.expand),
        icon: y("expandAll_16"),
        noTrigger: !0,
        props: {
          onClick: () => {
            var m;
            (m = s.value) != null && m.expand && a.run(n.Section, { value: { cmd: "expand" } });
          }
        }
      }
    }, h = E(Object.values(c));
    ce(() => s.value, (m) => {
      for (let $ in m)
        u($) && w(c[$]) && (c[$].disabled = !m[$]);
      h.value = Object.values(c);
    }, { immediate: !0 });
    function u(m) {
      return !!c[m];
    }
    function w(m) {
      return m.disabled !== void 0;
    }
    return (m, $) => (_(), M(Se, {
      cmd: o(n).Section,
      label: m.$t("toolbar.start.section.title"),
      "icon-name": "section_16",
      "menu-items": h.value,
      paramBool: !1
    }, null, 8, ["cmd", "label", "menu-items"]));
  }
}), aa = /* @__PURE__ */ le(la, [["__scopeId", "data-v-431ac262"]]), oa = { style: { display: "flex", gap: "8px" } }, na = /* @__PURE__ */ D({
  __name: "SlidesGroup",
  setup(r) {
    const t = q(), { t: a } = ae(), l = V(U), d = V(Ye, null), s = E([
      {
        label: `${a("toolbar.notesMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: y("standardSlideSize_16")
      },
      {
        label: `${a("toolbar.notesMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: y("widescreenSlideSize_16")
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${a("toolbar.notesMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
            var h;
            var c = new Event("PageSetting");
            c.cmd = n.SetNotesSlideSizeOption, (h = d == null ? void 0 : d.eventTarget) == null || h.dispatchEvent(c);
          }
        }
      }
    ]);
    function b(c, h) {
      if (!c || !h) return;
      const u = t == null ? void 0 : t.getters["command/viewName"];
      if (c.value !== "custom") return l.run(h, { type: ne.SET, value: c.value, viewName: u });
    }
    return (c, h) => {
      const u = H("n-space");
      return _(), P("div", oa, [
        e(bt, {
          title: c.$t("toolbar.start.newFromLayout"),
          cmd: o(n).NewSlide,
          label: c.$t("toolbar.start.new"),
          "icon-name": "addNewPpt_24",
          tooltip: c.$t("toolbar.start.new")
        }, null, 8, ["title", "cmd", "label", "tooltip"]),
        e(bt, {
          title: c.$t("toolbar.start.layout"),
          cmd: o(n).InsertLayout,
          label: c.$t("toolbar.start.layout"),
          "icon-name": "layout_24",
          tooltip: c.$t("toolbar.start.layout")
        }, null, 8, ["title", "cmd", "label", "tooltip"]),
        e(me, {
          cmd: o(n).NotesSlideSize,
          label: c.$t("toolbar.notesMaster.slideSize.name"),
          "icon-name": "ribbonSlideSize_24",
          dropdownOptions: s.value,
          commandHandler: b,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(u, {
          vertical: "",
          style: { gap: "8px", "margin-top": "5px" }
        }, {
          default: f(() => [
            e(xe, {
              cmd: o(n).ResetSlide,
              label: c.$t("toolbar.start.reset"),
              "icon-name": "reset_16",
              "button-width": 52,
              tooltip: c.$t("toolbar.start.reset")
            }, null, 8, ["cmd", "label", "tooltip"]),
            e(aa)
          ]),
          _: 1
        })
      ]);
    };
  }
}), ra = {
  class: "toolbar-group",
  style: { display: "flex", gap: "8px" }
}, ia = /* @__PURE__ */ D({
  __name: "ClipboardGroup",
  setup(r) {
    const t = V(U), a = q(), l = v(() => a.getters["command/formatPaintEndabled"]), d = v(() => a.getters["command/active"](n.FormatPaint));
    function s() {
      let c = d.value;
      t.run(n.FormatPaint, { value: { isLock: !1, isActive: !c } }), a.commit("command/setState", { cmd: n.FormatPaint, ui: { value: !c } });
    }
    function b() {
      a.commit("command/setState", { cmd: n.FormatPaint, ui: { value: !0 } }), t.run(n.FormatPaint, { value: { isLock: !0, isActive: !0 } });
    }
    return (c, h) => {
      const u = H("n-space");
      return _(), P("div", ra, [
        e(ee, {
          cmd: o(n).FormatPaint,
          label: c.$t("toolbar.start.formatPainter"),
          "icon-name": "formatPainter_24",
          disabled: !l.value,
          commandHandler: s,
          onDblclick: b
        }, null, 8, ["cmd", "label", "disabled"]),
        e(ee, {
          cmd: o(n).Paste,
          label: c.$t("toolbar.start.paste.title"),
          "icon-name": "ribbonPaste_24"
        }, null, 8, ["cmd", "label"]),
        e(u, {
          vertical: "",
          style: { gap: "4px", "margin-top": "5px" }
        }, {
          default: f(() => [
            e(re, {
              cmd: o(n).Cut,
              label: c.$t("toolbar.start.cut"),
              "icon-name": "cut_16",
              tooltip: c.$t("toolbar.start.cut")
            }, null, 8, ["cmd", "label", "tooltip"]),
            e(re, {
              cmd: o(n).Copy,
              label: c.$t("toolbar.start.copy.title"),
              "icon-name": "copy_16",
              tooltip: c.$t("toolbar.start.copy.title")
            }, null, 8, ["cmd", "label", "tooltip"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), sa = { style: { display: "flex", gap: "8px" } }, da = /* @__PURE__ */ D({
  __name: "TableInsertAndDelete",
  setup(r) {
    const t = q(), { t: a } = ae(), l = V(U), d = v(() => t.getters["command/getVal"](n.TableDelete)), s = v(() => [
      {
        label: `${a("toolbar.tableTools.deleteRow")}`,
        key: We.DELETE_ROW,
        disabled: (d.value & We.DELETE_ROW) !== We.DELETE_ROW,
        icon: y("deleteRows_16"),
        noIcon: !1
      },
      {
        label: `${a("toolbar.tableTools.deleteColumn")}`,
        key: We.DELETE_COLUMN,
        disabled: (d.value & We.DELETE_COLUMN) !== We.DELETE_COLUMN,
        icon: y("deleteColumns_16"),
        noIcon: !1
      }
    ]);
    function b(u) {
      l.run(n.TableDelete, { type: ne.SET, value: u.value });
    }
    function c(u, w) {
      l.run(u, { value: w });
    }
    function h(u, w) {
      l.run(u, { value: w });
    }
    return (u, w) => {
      const S = H("n-space");
      return _(), P("div", sa, [
        e(me, {
          cmd: o(n).TableDelete,
          label: u.$t("toolbar.tableTools.delete"),
          "icon-name": "deleteTable_24",
          "command-handler": b,
          dropdownOptions: s.value,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(S, {
          vertical: "",
          style: { "justify-content": "center" }
        }, {
          default: f(() => [
            e(xe, {
              cmd: o(n).InsertRow,
              label: u.$t("toolbar.tableTools.insertRowByTop"),
              "icon-name": "insertRowAbove_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertRowByTop"),
              commandHandler: (p) => c(p, "top")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
            e(xe, {
              cmd: o(n).InsertRow,
              label: u.$t("toolbar.tableTools.insertRowByBottom"),
              "icon-name": "insertRowBelow_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertRowByBottom"),
              commandHandler: (p) => c(p, "bottom")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"])
          ]),
          _: 1
        }),
        e(S, {
          vertical: "",
          style: { "justify-content": "center" }
        }, {
          default: f(() => [
            e(xe, {
              cmd: o(n).InsertColumn,
              label: u.$t("toolbar.tableTools.insertColumnByLeft"),
              "icon-name": "insertColumnLeft_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertColumnByLeft"),
              commandHandler: (p) => h(p, "left")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"]),
            e(xe, {
              cmd: o(n).InsertColumn,
              label: u.$t("toolbar.tableTools.insertColumnByRight"),
              "icon-name": "insertColumnRight_16",
              "button-width": 100,
              tooltip: u.$t("toolbar.tableTools.insertColumnByRight"),
              commandHandler: (p) => h(p, "right")
            }, null, 8, ["cmd", "label", "tooltip", "commandHandler"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), ca = { class: "toolbar-group" }, ua = { style: { display: "flex", gap: "8px" } }, ma = { style: { display: "flex", gap: "8px" } }, ba = /* @__PURE__ */ D({
  __name: "TableFontStyle",
  setup(r) {
    const t = q(), a = E([]), l = ht("pptx", ft), d = v(() => t == null ? void 0 : t.getters["command/can"](n.FontSetting)), s = V(U), b = v(() => t == null ? void 0 : t.getters["command/textPropertyData"]);
    async function c() {
      (be == null || be.length == 0) && await _t(), be && be.length !== a.value.length && (a.value = be.map(({ fullName: u }) => ({
        label: u,
        value: u
      })));
    }
    const h = v(() => ({
      latinFontName: b.value.latinFontName,
      fontStyle: b.value.fontStyle,
      size: b.value.fontSize || null,
      asianFontName: b.value.easianFontName,
      fontColor: b.value.fontColor,
      underline: b.value.underline,
      underlineColor: b.value.underlineColor,
      effect: {
        strikethrough: b.value.strike,
        smallCaps: b.value.smallCaps,
        allCaps: b.value.allCaps,
        equalize: !1
      },
      offset: b.value.offset,
      spacing: b.value.textSpace > 0 ? "expanded" : b.value.textSpace < 0 ? "condensed" : "normal",
      by: b.value.textSpace,
      kerning: !0,
      kerningValue: 12
    }));
    return (u, w) => {
      const S = H("n-space");
      return _(), P("div", ca, [
        e(ct, {
          label: u.$t("dialogs.font.font.name"),
          command: o(Ve).Font,
          disabled: !d.value || o(s).isReadOnly(),
          defaultValue: h.value
        }, {
          default: f(() => [
            e(S, {
              vertical: "",
              style: { "align-items": "center" }
            }, {
              default: f(() => [
                A("div", ua, [
                  A("span", { onClick: c }, [
                    e(je, {
                      cmd: o(n).FontName,
                      options: a.value,
                      width: 140,
                      type: "font"
                    }, null, 8, ["cmd", "options"])
                  ]),
                  e(je, {
                    cmd: o(n).FontSize,
                    options: o(l),
                    width: 70,
                    "validate-input": o(yt)
                  }, null, 8, ["cmd", "options", "validate-input"])
                ]),
                A("div", ma, [
                  e(re, {
                    cmd: o(n).Bold,
                    "icon-name": "bold_16",
                    tooltip: u.$t("toolbar.start.bold"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).Italic,
                    "icon-name": "italic_16",
                    tooltip: u.$t("toolbar.start.italic"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(re, {
                    cmd: o(n).Underline,
                    "icon-name": "underline_16",
                    tooltip: u.$t("toolbar.start.underline"),
                    class: "global-small-icon-button"
                  }, null, 8, ["cmd", "tooltip"]),
                  e(o(W), {
                    vertical: !0,
                    height: 25,
                    margin: "0px 12px"
                  }),
                  e(st, {
                    "icon-name": "fontColor_16",
                    tooltip: u.$t("toolbar.start.fontClolor"),
                    class: "global-small-icon-dropdown-button",
                    cmd: o(n).FontColor,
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
}), pa = /* @__PURE__ */ le(ba, [["__scopeId", "data-v-6011afc4"]]), va = /* @__PURE__ */ D({
  __name: "AlignVerticalGroup",
  props: {
    cmd: {}
  },
  setup(r) {
    const t = q(), a = r, l = v(() => t == null ? void 0 : t.getters["command/can"](a.cmd)), d = v(() => t == null ? void 0 : t.getters["command/getVal"](a.cmd)), s = V(U), b = {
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
    function c(h) {
      const u = { value: h };
      s.run(a.cmd, u);
    }
    return (h, u) => {
      const w = H("n-space");
      return _(), M(w, null, {
        default: f(() => [
          e(o(Pe), {
            active: d.value == 0,
            disabled: !l.value,
            onClick: u[0] || (u[0] = (S) => c(b.Top)),
            "icon-name": "alignTextTop_16",
            tooltip: h.$t("toolbar.start.verticalAlignTop"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(o(Pe), {
            active: d.value == 1,
            disabled: !l.value,
            onClick: u[1] || (u[1] = (S) => c(b.Center)),
            "icon-name": "alignTextCenter_16",
            tooltip: h.$t("toolbar.start.verticalAlignCenter"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"]),
          e(o(Pe), {
            active: d.value == 2,
            disabled: !l.value,
            onClick: u[2] || (u[2] = (S) => c(b.Bottom)),
            "icon-name": "alignTextBottom_16",
            tooltip: h.$t("toolbar.start.verticalAlignBottom"),
            class: "global-small-icon-button"
          }, null, 8, ["active", "disabled", "tooltip"])
        ]),
        _: 1
      });
    };
  }
}), ga = /* @__PURE__ */ D({
  __name: "TableParaStyle",
  setup(r) {
    const t = q(), a = V(U), { t: l } = ae(), d = E([
      {
        label: `${l("toolbar.start.textDirection.horizontal")}`,
        key: Le.HORIZONTAL,
        disabled: !1,
        icon: y("horizontal_16")
      },
      {
        label: `${l("toolbar.start.textDirection.vertical")}`,
        key: Le.VERTICAL,
        disabled: !1,
        icon: y("textDirection_16")
      },
      {
        label: `${l("toolbar.start.textDirection.rotate90")}`,
        key: Le.ROTATE_90,
        disabled: !1,
        icon: y("textRotateAllText90_16")
      },
      {
        label: `${l("toolbar.start.textDirection.rotate270")}`,
        key: Le.ROTATE_270,
        disabled: !1,
        icon: y("textRotateAllText270_16")
      },
      // {
      //   label: `${t('toolbar.start.textDirection.stacked')}`,
      //   key: TEXT_BOX_TEXT_DIRECTION_STATE.STACKED,
      //   disabled: false,
      //   icon: renderIcon("textStacked_16"),
      // },
      {
        label: `${l("toolbar.start.textDirection.option")}`,
        key: "option",
        disabled: !1,
        noTrigger: !0
      }
    ]);
    function s(c, h) {
      if (c) {
        if (c.value === "option") {
          t.commit("panel/setShapeTextPanelTab", "textBox"), t.commit("panel/openPanel", ze.SetShapeAndTextPanel);
          return;
        }
        h === n.TextDirection && a.run(n.TextDirection, { value: c.value });
      }
    }
    const b = E([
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
            t.commit("panel/openPanel", ze.SetShapeAndTextPanel);
          }
        }
      }
    ]);
    return (c, h) => {
      const u = H("n-space");
      return _(), M(u, null, {
        default: f(() => [
          e(u, { vertical: "" }, {
            default: f(() => [
              e(u, null, {
                default: f(() => [
                  e(Ft, {
                    cmd: o(n).AlignHorizontal,
                    showJustify: !1,
                    showDistribute: !1
                  }, null, 8, ["cmd"])
                ]),
                _: 1
              }),
              e(u, null, {
                default: f(() => [
                  e(va, {
                    cmd: o(n).AlignText
                  }, null, 8, ["cmd"])
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          e(me, {
            cmd: o(n).TextDirection,
            "icon-name": "textDirection_16",
            tooltip: c.$t("toolbar.tableTools.textDirection"),
            dropdownOptions: d.value,
            "is-active-option": !0,
            label: c.$t("toolbar.tableTools.textDirection"),
            "command-handler": s
          }, null, 8, ["cmd", "tooltip", "dropdownOptions", "label"]),
          e(me, {
            cmd: o(n).CellMargin,
            "icon-name": "cellMargins_24",
            tooltip: c.$t("toolbar.tableTools.cellMargin"),
            dropdownOptions: b.value,
            "is-active-option": !0,
            label: c.$t("toolbar.tableTools.cellMargin")
          }, null, 8, ["cmd", "tooltip", "dropdownOptions", "label"])
        ]),
        _: 1
      });
    };
  }
}), fa = { class: "icon-input-number" }, ha = /* @__PURE__ */ D({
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
  setup(r) {
    const { t } = ae(), a = V(U), l = q(), d = r, s = v(() => l == null ? void 0 : l.getters["command/getVal"](d.cmd)), b = v(() => d.disabled || !l.getters["command/can"](d.cmd)), c = E(s.value), h = E(0);
    ce(() => s.value, (w) => {
      w != c.value && (h.value++, c.value = w);
    });
    function u() {
      if (!b.value) {
        if (d.isInputCommand || c.value === null) {
          c.value === null && (c.value = s.value, h.value++);
          return;
        }
        a.run(d.cmd, { value: c.value });
      }
    }
    return (w, S) => (_(), P("div", fa, [
      e(o(pe), {
        name: r.iconName,
        size: r.iconSize,
        class: "icon",
        "icon-color": b.value ? "var(--disable-button-text)" : void 0
      }, null, 8, ["name", "size", "icon-color"]),
      (_(), M(Vt, {
        max: r.max,
        unit: w.$t("unit.cm"),
        step: 0.1,
        min: 0,
        modelValue: c.value,
        "onUpdate:modelValue": S[0] || (S[0] = (p) => c.value = p),
        key: h.value,
        disabled: b.value,
        onFocusout: u,
        onKeyup: Ze(u, ["enter"]),
        onBlur: u
      }, null, 8, ["max", "unit", "modelValue", "disabled"]))
    ]));
  }
}), it = /* @__PURE__ */ le(ha, [["__scopeId", "data-v-47db253b"]]), ya = /* @__PURE__ */ D({
  __name: "TableSizeGroup",
  setup(r) {
    const t = E(null);
    q();
    const { t: a } = ae();
    return V(U), Ot(t), (l, d) => {
      const s = H("n-space"), b = H("n-form");
      return _(), M(b, {
        ref_key: "panelRoot",
        ref: t,
        style: { display: "flex", gap: "8px" }
      }, {
        default: f(() => [
          e(s, {
            vertical: "",
            style: { "margin-top": "-2px", "margin-right": "5px" }
          }, {
            default: f(() => [
              e(xe, {
                cmd: o(n).EqualRowHeight,
                label: l.$t("toolbar.tableTools.equalRowHeight"),
                "icon-name": "sameHeight_16",
                "button-width": 70,
                tooltip: l.$t("toolbar.tableTools.equalRowHeight")
              }, null, 8, ["cmd", "label", "tooltip"]),
              e(xe, {
                cmd: o(n).EqualColumnWidth,
                label: l.$t("toolbar.tableTools.equalColumnWidth"),
                "icon-name": "pptSameWidth_16",
                "button-width": 70,
                tooltip: l.$t("toolbar.tableTools.equalColumnWidth")
              }, null, 8, ["cmd", "label", "tooltip"])
            ]),
            _: 1
          }),
          e(s, {
            vertical: "",
            style: { gap: "0px 12px" }
          }, {
            default: f(() => [
              e(it, {
                cmd: o(n).RowHeight,
                "icon-name": "high_16",
                "is-input-command": !1,
                max: 5963.92
              }, null, 8, ["cmd"]),
              e(it, {
                cmd: o(n).ColWidth,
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
}), _a = { style: { display: "flex", gap: "8px" } }, Sa = /* @__PURE__ */ D({
  __name: "TableArrangeGroup",
  setup(r) {
    const t = q();
    V(U);
    const a = v(() => t == null ? void 0 : t.getters["command/shapeAlign"]), l = v(() => t == null ? void 0 : t.getters["command/alignTarget"]), d = v(() => t == null ? void 0 : t.getters["command/selectType"]), s = v(() => l.value === "alignSlide" ? !1 : a.value !== X.MULTIPLE), b = v(() => (d.value & ke.Table) !== 0 && (d.value & ke.Shape) !== 0), { t: c } = ae(), h = E([
      {
        label: `${c("toolbar.tableTools.selectTable")}`,
        key: 0,
        disabled: !1,
        icon: y("selectTable_16")
      },
      {
        label: `${c("toolbar.tableTools.selectColumn")}`,
        key: 1,
        disabled: !1,
        icon: y("selectColumn_16")
      },
      {
        label: `${c("toolbar.tableTools.selectRow")}`,
        key: 2,
        disabled: !1,
        icon: y("selectRow_16")
      }
    ]), u = E([
      {
        label: `${c("toolbar.shapeToolbar.bringToFront.bringForward")}`,
        key: "up",
        disabled: !1,
        icon: y("bringForward_16")
      },
      {
        label: `${c("toolbar.shapeToolbar.bringToFront.bringToFront")}`,
        key: "front",
        disabled: !1,
        icon: y("bringToFront_16")
      }
    ]), w = E([
      {
        label: `${c("toolbar.shapeToolbar.sendBackward.sendBackward")}`,
        key: "down",
        disabled: !1,
        icon: y("sendBackward_16")
      },
      {
        label: `${c("toolbar.shapeToolbar.sendBackward.sendToBack")}`,
        key: "behind",
        disabled: !1,
        icon: y("pptSendToBack_16")
      }
    ]), S = v(() => [
      {
        label: `${c("toolbar.shapeToolbar.align.left")}`,
        key: "left",
        disabled: !1,
        icon: y("alignLeft_16"),
        noIcon: !1,
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.center")}`,
        key: "center",
        disabled: !1,
        noIcon: !1,
        icon: y("pptAlignCenter_16"),
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.right")}`,
        key: "right",
        disabled: !1,
        noIcon: !1,
        icon: y("alignRight_16"),
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.top")}`,
        key: "top",
        disabled: !1,
        noIcon: !1,
        icon: y("alignTop_16"),
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.middle")}`,
        key: "middle",
        disabled: !1,
        noIcon: !1,
        icon: y("alignMiddle_16"),
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.bottom")}`,
        key: "bottom",
        disabled: !1,
        noIcon: !1,
        icon: y("alignBottom_16"),
        param: { target: l.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${c("toolbar.shapeToolbar.align.horizontal")}`,
        key: "horizontal",
        noIcon: !1,
        disabled: s.value && (d.value & ke.Table) == 0,
        icon: y("distributeHorizontally_16"),
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.vertical")}`,
        key: "vertical",
        noIcon: !1,
        disabled: s.value && (d.value & ke.Table) == 0,
        icon: y("distributeVertically_16"),
        param: { target: l.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${c("toolbar.shapeToolbar.align.equalWidth")}`,
        key: "equalWidth",
        noIcon: !1,
        disabled: !(a.value === X.BETWEEN_RELATIVE || a.value === X.MULTIPLE) || b.value,
        icon: y("sameWidth_16"),
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.equalHeight")}`,
        key: "equalHeight",
        noIcon: !1,
        disabled: !(a.value === X.BETWEEN_RELATIVE || a.value === X.MULTIPLE) || b.value,
        icon: y("sameHeight_16"),
        param: { target: l.value }
      },
      {
        label: `${c("toolbar.shapeToolbar.align.equalSize")}`,
        key: "equalSize",
        noIcon: !1,
        disabled: !(a.value === X.BETWEEN_RELATIVE || a.value === X.MULTIPLE) || b.value,
        icon: y("sameSize_16"),
        param: { target: l.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${c("toolbar.shapeToolbar.align.alignSlide")}`,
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
        label: `${c("toolbar.shapeToolbar.align.alignSelectedObject")}`,
        key: "alignSelectedObject",
        disabled: a.value === X.SINGLE,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSelectedObject"), t.commit("command/setChangeAlignTarget", !1);
          }
        }
      }
    ]);
    return (p, i) => {
      const T = H("n-space");
      return _(), P("div", _a, [
        e(T, { vertical: "" }, {
          default: f(() => [
            e(Se, {
              cmd: o(n).TableSelect,
              label: p.$t("toolbar.tableTools.select"),
              "icon-name": "selected_16",
              "menu-items": h.value
            }, null, 8, ["cmd", "label", "menu-items"]),
            e(Se, {
              cmd: o(n).ShapeAlign,
              label: p.$t("toolbar.shapeToolbar.align.name"),
              "icon-name": "alignLeft_16",
              "menu-items": S.value,
              "is-active-option": !0,
              "get-value-command": o(n).GetShapeAlign
            }, null, 8, ["cmd", "label", "menu-items", "get-value-command"])
          ]),
          _: 1
        }),
        e(T, { vertical: "" }, {
          default: f(() => [
            e(Se, {
              cmd: o(n).ShapeBringToFront,
              label: p.$t("toolbar.shapeToolbar.bringToFront.name"),
              "icon-name": "bringForward_16",
              "menu-items": u.value
            }, null, 8, ["cmd", "label", "menu-items"]),
            e(Se, {
              cmd: o(n).ShapeSendToBack,
              label: p.$t("toolbar.shapeToolbar.sendBackward.name"),
              "icon-name": "sendBackward_16",
              "menu-items": w.value
            }, null, 8, ["cmd", "label", "menu-items"])
          ]),
          _: 1
        })
      ]);
    };
  }
}), Ta = { style: { display: "flex", gap: "0px" } }, Ao = /* @__PURE__ */ D({
  __name: "TableToolGroup",
  setup(r) {
    const t = E(null);
    function a() {
      var l;
      (l = t.value) == null || l.open();
    }
    return (l, d) => (_(), P("div", Ta, [
      e(da),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 5px"
      }),
      e(pa),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 5px 0px 0px"
      }),
      e(ga),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 5px"
      }),
      e(ee, {
        cmd: o(n).MergeCells,
        label: l.$t("toolbar.tableTools.mergeCells"),
        "icon-name": "mergeCells_24"
      }, null, 8, ["cmd", "label"]),
      e(ee, {
        cmd: o(n).SplitCells,
        label: l.$t("toolbar.tableTools.splitCells"),
        "icon-name": "splitCells_24",
        "command-handler": a
      }, null, 8, ["cmd", "label"]),
      e(Gt, {
        ref_key: "splitCellsDialogRef",
        ref: t
      }, null, 512),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 10px"
      }),
      e(ya),
      e(o(W), {
        vertical: !0,
        height: 65,
        margin: "0px 10px"
      }),
      e(Sa)
    ]));
  }
}), wa = { class: "button-content" }, ka = { class: "icon-label" }, $a = { class: "label-area" }, Ca = { class: "global-basic-display-text label-text" }, xa = { class: "button-content" }, Ea = { class: "icon-label" }, Na = { class: "label-area" }, Ra = { class: "global-basic-display-text label-text" }, Ia = /* @__PURE__ */ D({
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
  setup(r) {
    const t = r, a = {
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
    }, d = v(() => t.active ? l : a);
    return (s, b) => {
      const c = H("n-icon"), h = H("n-button"), u = H("n-config-provider");
      return _(), M(u, { "theme-overrides": d.value }, {
        default: f(() => [
          r.tooltip ? (_(), M(o(Ee), { key: 0 }, {
            trigger: f(() => [
              e(h, {
                class: "big-icon-text-btn",
                disabled: r.disabled
              }, {
                default: f(() => [
                  A("div", wa, [
                    A("div", ka, [
                      r.noFill ? (_(), M(o(pe), {
                        key: 1,
                        name: r.noFillIconName,
                        size: 24
                      }, null, 8, ["name"])) : (_(), M(o(pe), {
                        key: 0,
                        name: r.iconName,
                        size: 24,
                        iconColor: r.color
                      }, null, 8, ["name", "iconColor"])),
                      A("div", $a, [
                        A("span", Ca, Z(r.label), 1),
                        r.showArrow ? (_(), M(c, {
                          key: 0,
                          size: "12",
                          style: { "margin-left": "2px" },
                          class: de(r.show ? "rotate-180" : "")
                        }, {
                          default: f(() => [
                            e(o(Ce))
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
            default: f(() => [
              ve(" " + Z(r.tooltip), 1)
            ]),
            _: 1
          })) : (_(), M(h, {
            key: 1,
            class: "big-icon-text-btn",
            disabled: r.disabled
          }, {
            default: f(() => [
              A("div", xa, [
                A("div", Ea, [
                  r.noFill ? (_(), M(o(pe), {
                    key: 1,
                    name: r.noFillIconName,
                    size: 24
                  }, null, 8, ["name"])) : (_(), M(o(pe), {
                    key: 0,
                    name: r.iconName,
                    size: 24,
                    iconColor: r.color
                  }, null, 8, ["name", "iconColor"])),
                  A("div", Na, [
                    A("span", Ra, Z(r.label), 1),
                    r.showArrow ? (_(), M(c, {
                      key: 0,
                      size: "12",
                      style: { "margin-left": "2px" },
                      class: de(r.show ? "rotate-180" : "")
                    }, {
                      default: f(() => [
                        e(o(Ce))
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
}), Ba = /* @__PURE__ */ le(Ia, [["__scopeId", "data-v-32fd2dba"]]), pt = /* @__PURE__ */ D({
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
  setup(r) {
    const t = q(), a = V(U), { standardColors: l, themeColors: d, ensureLoaded: s } = Lt(), b = E(!1), c = v(() => t == null ? void 0 : t.getters["command/can"](u.cmd)), h = E(!1), u = r, w = v(() => t == null ? void 0 : t.getters["file/recentColors"](u.cmd)), S = u.cmd ? v(() => t == null ? void 0 : t.getters["command/getVal"](u.cmd)) : v(() => u.defaultColor || ""), p = v(() => Jt(S.value)), i = E(void 0), T = v(() => {
      let $ = p.value || void 0;
      return u.showFill && $ == null ? h.value = !0 : h.value = !1, $ || "#000";
    });
    function C($) {
      const I = { value: $ };
      a.run(u.cmd, I), t.commit("file/addRecentColors", { cmd: u.cmd, recentColor: $ });
    }
    function R($) {
      var I, x;
      b.value = $, ((x = (I = S.value) == null ? void 0 : I.args) == null ? void 0 : x.length) > 0 ? i.value = {
        colorType: S.value.type,
        args: S.value.args
      } : u.showAuto ? i.value = { colorType: Yt.AUTO, args: [] } : i.value = void 0, $ && s();
    }
    function m() {
      a.run(u.cmd, { value: "noFill" }), h.value = !0;
    }
    return ($, I) => (_(), M(o(jt), {
      val: p.value,
      "standard-colors": o(l),
      "theme-colors": o(d),
      "recent-colors": w.value,
      showFill: r.showFill,
      onSelect: C,
      onShow: R,
      noneColorTitle: r.noneColorTitle,
      onClearFill: m,
      "selected-color-pos": i.value,
      "show-auto": r.showAuto
    }, {
      default: f(() => [
        e(Ba, {
          "icon-name": r.iconName,
          label: r.label,
          color: r.showFill ? T.value || "" : T.value || "rgb(0, 0, 0)",
          "no-fill-icon-name": r.noFillIconName,
          tooltip: r.tooltip,
          showArrow: !0,
          onClick: I[0] || (I[0] = _e(() => {
          }, ["stop"])),
          disabled: !c.value,
          noFill: h.value
        }, null, 8, ["icon-name", "label", "color", "no-fill-icon-name", "tooltip", "disabled", "noFill"])
      ]),
      _: 1
    }, 8, ["val", "standard-colors", "theme-colors", "recent-colors", "showFill", "noneColorTitle", "selected-color-pos", "show-auto"]));
  }
}), Pa = { style: { display: "flex", "font-size": "12px" } }, Oa = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, La = {
  key: 0,
  style: { margin: "0 4px", "font-size": "12px" }
}, Aa = /* @__PURE__ */ D({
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
  setup(r, { emit: t }) {
    const a = q(), l = r, d = v(() => ({ name: w.value.iconName })), s = E(!1), b = E("default"), c = v(() => a == null ? void 0 : a.getters["command/can"](l.cmd));
    ce(c, (F) => {
      F || (s.value = !1);
    });
    const h = V(U), u = v(() => a == null ? void 0 : a.getters["command/getVal"](l.cmd)), w = E(l.menuItems[1]), S = v(() => w.value && w.value.key && (u.value.active & w.value.key) === w.value.key), p = v(() => l.isActiveOption ? gt(l.menuItems, u, l.isActiveOption, (F) => F.key && (u.value.active & F.key) === F.key || !1) : ({ node: F, option: z }) => F), i = {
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
    }, T = {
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
    }, C = {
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
    }, R = v(() => s.value ? C : b.value === "hover" ? T : i);
    function m(F, z) {
      c.value && (z.noTrigger || (w.value = z, h.run(l.cmd, { value: { value: z.key, active: !0 } })));
    }
    function $(F) {
      s.value = F;
    }
    const I = v(() => {
      let F = {};
      return s.value ? (F = {
        backgroundColor: "var(--active-bg)"
      }, F) : (b.value === "hover" && (F = {
        backgroundColor: "var(--hover-bg)"
      }), F);
    });
    function x() {
      c.value && h.run(l.cmd, { value: { value: w.value.key, active: !S.value } });
    }
    return (F, z) => {
      const G = H("n-button"), oe = H("n-icon"), Ne = H("n-button-group"), Fe = H("n-dropdown"), Ge = H("n-config-provider");
      return _(), M(Ge, { "theme-overrides": R.value }, {
        default: f(() => [
          A("div", Pa, [
            A("span", {
              style: te([{ "margin-right": "4px" }, { color: c.value ? "" : "var(--disable-button-text)" }])
            }, Z(F.$t("toolbar.tableStyle.applyTo")), 5),
            e(Fe, {
              trigger: "manual",
              size: "small",
              options: r.menuItems,
              onSelect: m,
              show: s.value,
              "render-option": p.value,
              "on-update:show": $,
              "on-clickoutside": () => s.value = !1
            }, {
              default: f(() => [
                r.tooltip ? (_(), M(o(Ee), { key: 0 }, {
                  trigger: f(() => [
                    e(Ne, {
                      onMouseup: z[1] || (z[1] = (Me) => b.value = "hover"),
                      onMouseleave: z[2] || (z[2] = (Me) => b.value = "default")
                    }, {
                      default: f(() => [
                        e(G, {
                          class: de(["small-icon-btn", { active: S.value }]),
                          disabled: !c.value,
                          style: te({ width: r.label ? "auto" : "22px" }),
                          onClick: x
                        }, {
                          default: f(() => [
                            e(o(pe), {
                              name: d.value.name,
                              size: 16,
                              style: te({ marginLeft: r.label ? "4px" : "0px" })
                            }, null, 8, ["name", "style"]),
                            r.label ? (_(), P("span", Oa, Z(r.label), 1)) : ge("", !0)
                          ]),
                          _: 1
                        }, 8, ["disabled", "class", "style"]),
                        e(G, {
                          class: "small-icon-btn-arrow",
                          disabled: !c.value,
                          style: te(I.value),
                          onClick: z[0] || (z[0] = () => s.value = !s.value)
                        }, {
                          icon: f(() => [
                            e(oe, { size: "12" }, {
                              default: f(() => [
                                Ae(e(o(nt), null, null, 512), [
                                  [He, s.value]
                                ]),
                                Ae(e(o(Ce), null, null, 512), [
                                  [He, !s.value]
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
                  default: f(() => [
                    ve(" " + Z(r.tooltip), 1)
                  ]),
                  _: 1
                })) : (_(), M(Ne, {
                  key: 1,
                  onMouseup: z[4] || (z[4] = (Me) => b.value = "hover"),
                  onMouseleave: z[5] || (z[5] = (Me) => b.value = "default")
                }, {
                  default: f(() => [
                    e(G, {
                      class: de(["small-icon-btn", { active: S.value }]),
                      disabled: !c.value,
                      style: te({ width: r.label ? "auto" : "22px" }),
                      onClick: x
                    }, {
                      default: f(() => [
                        e(o(pe), {
                          name: d.value.name,
                          size: 16,
                          style: te({ marginLeft: r.label ? "4px" : "0px" })
                        }, null, 8, ["name", "style"]),
                        r.label ? (_(), P("span", La, Z(r.label), 1)) : ge("", !0)
                      ]),
                      _: 1
                    }, 8, ["disabled", "style", "class"]),
                    e(G, {
                      class: "small-icon-btn-arrow",
                      disabled: !c.value,
                      style: te(I.value),
                      onClick: z[3] || (z[3] = () => s.value = !s.value)
                    }, {
                      icon: f(() => [
                        e(oe, { size: "12" }, {
                          default: f(() => [
                            Ae(e(o(nt), null, null, 512), [
                              [He, s.value]
                            ]),
                            Ae(e(o(Ce), null, null, 512), [
                              [He, !s.value]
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
}), Ha = /* @__PURE__ */ le(Aa, [["__scopeId", "data-v-cadb6ef3"]]), Fa = {
  key: 0,
  class: "pen-style-trigger-no-line"
}, Ma = ["href"], Da = ["aria-selected", "aria-label", "title", "onMousedown"], za = {
  key: 1,
  class: "pen-style-option-preview"
}, Va = {
  viewBox: "0 0 160 4",
  preserveAspectRatio: "none",
  "aria-hidden": "true"
}, Ga = ["href"], Ua = /* @__PURE__ */ D({
  __name: "TablePenStyleDropDown",
  props: {
    options: {},
    modelValue: {},
    disabled: { type: Boolean, default: !1 },
    width: { default: 200 },
    maxWidth: { default: 220 },
    maxHeight: { default: 320 }
  },
  emits: ["update:modelValue", "change"],
  setup(r, { emit: t }) {
    const a = r, l = t, d = E(!1), s = E("default"), b = v(
      () => a.options.find((i) => i.value === a.modelValue) ?? a.options[0]
    );
    ce(
      () => a.disabled,
      (i) => {
        i && (d.value = !1);
      }
    );
    const c = {
      Button: {
        color: "transparent",
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        borderFocus: "1px solid var(--button-border)",
        textColorFocus: "",
        colorFocus: "transparent",
        colorHover: "transparent",
        textColorHover: "",
        borderHover: "1px solid var(--button-border)",
        rippleColor: "transparent",
        colorPressed: "transparent",
        textColorPressed: "",
        borderPressed: "1px solid var(--button-border)",
        borderDisabled: "1px solid var(--disable-button-border)",
        textColorDisabled: "var(--disable-button-text)"
      },
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    }, h = {
      Button: {
        color: "var(--primary-bg)",
        border: "1px solid var(--button-border)",
        borderRadiusMedium: "4px",
        borderFocus: "1px solid var(--button-border)",
        textColorFocus: "",
        colorFocus: "var(--primary-bg)",
        colorHover: "var(--primary-bg)",
        textColorHover: "",
        borderHover: "1px solid var(--button-border)",
        rippleColor: "var(--primary-bg)",
        colorPressed: "var(--primary-bg)",
        textColorPressed: "",
        borderPressed: "1px solid var(--button-border)",
        borderDisabled: "1px solid var(--disable-button-border)",
        textColorDisabled: "var(--disable-button-text)"
      },
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    }, u = v(() => d.value || s.value === "hover" ? h : c), w = v(() => d.value ? { backgroundColor: "var(--active-bg)" } : s.value === "hover" ? { backgroundColor: "var(--hover-bg)" } : {});
    function S() {
      !a.disabled && a.options.length > 0 && (d.value = !d.value);
    }
    function p(i) {
      a.disabled || (l("update:modelValue", i.value), l("change", i.value), d.value = !1);
    }
    return (i, T) => {
      const C = H("n-button"), R = H("n-icon"), m = H("n-button-group"), $ = H("n-ellipsis"), I = H("n-config-provider");
      return _(), M(I, { "theme-overrides": u.value }, {
        default: f(() => [
          e(o(Qe), {
            class: "pen-style-dropdown",
            show: d.value,
            trigger: "manual",
            placement: "bottom-start",
            "show-arrow": !1,
            to: "body",
            disabled: r.disabled || r.options.length === 0,
            style: te({ maxWidth: `${r.maxWidth}px` }),
            "onUpdate:show": T[2] || (T[2] = (x) => d.value = x),
            onClickoutside: T[3] || (T[3] = (x) => d.value = !1)
          }, {
            trigger: f(() => [
              e(m, {
                class: "pen-style-button-group",
                style: te({ width: `${r.width}px` }),
                onMouseup: T[0] || (T[0] = (x) => s.value = "hover"),
                onMouseleave: T[1] || (T[1] = (x) => s.value = "default")
              }, {
                default: f(() => {
                  var x;
                  return [
                    e(C, {
                      class: "small-icon-btn",
                      disabled: r.disabled || r.options.length === 0,
                      "aria-label": (x = b.value) == null ? void 0 : x.label,
                      onClick: _e(S, ["stop"])
                    }, {
                      default: f(() => {
                        var F;
                        return [
                          (F = b.value) != null && F.iconName ? (_(), P("svg", {
                            key: 1,
                            class: "pen-style-trigger-preview",
                            style: te(r.disabled ? { opacity: 0.45 } : void 0),
                            viewBox: "0 0 160 4",
                            preserveAspectRatio: "none",
                            "aria-hidden": "true"
                          }, [
                            A("use", {
                              href: `#pptx-icon-${b.value.iconName}`
                            }, null, 8, Ma)
                          ], 4)) : (_(), P("span", Fa))
                        ];
                      }),
                      _: 1
                    }, 8, ["disabled", "aria-label"]),
                    e(C, {
                      class: "small-icon-btn-arrow",
                      disabled: r.disabled || r.options.length === 0,
                      style: te(w.value),
                      "aria-label": "Toggle pen style options",
                      onClick: _e(S, ["stop"])
                    }, {
                      icon: f(() => [
                        e(R, { size: "12" }, {
                          default: f(() => [
                            Ae(e(o(nt), null, null, 512), [
                              [He, d.value]
                            ]),
                            Ae(e(o(Ce), null, null, 512), [
                              [He, !d.value]
                            ])
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["disabled", "style"])
                  ];
                }),
                _: 1
              }, 8, ["style"])
            ]),
            default: f(() => [
              e(o(St), { "max-height": r.maxHeight }, {
                default: f(() => [
                  (_(!0), P(ie, null, se(r.options, (x) => (_(), P("div", {
                    key: x.value,
                    class: de(["global-basic-display-text global-menu-list-item pen-style-option", { active: x.value === r.modelValue }]),
                    role: "option",
                    "aria-selected": x.value === r.modelValue,
                    "aria-label": x.label,
                    title: x.label,
                    onMousedown: _e((F) => p(x), ["prevent"])
                  }, [
                    x.iconName ? (_(), P("div", za, [
                      (_(), P("svg", Va, [
                        A("use", {
                          href: `#pptx-icon-${x.iconName}`
                        }, null, 8, Ga)
                      ]))
                    ])) : (_(), M($, {
                      key: 0,
                      class: "pen-style-option-label"
                    }, {
                      default: f(() => [
                        ve(Z(x.label), 1)
                      ]),
                      _: 2
                    }, 1024))
                  ], 42, Da))), 128))
                ]),
                _: 1
              }, 8, ["max-height"])
            ]),
            _: 1
          }, 8, ["show", "disabled", "style"])
        ]),
        _: 1
      }, 8, ["theme-overrides"]);
    };
  }
}), Wa = /* @__PURE__ */ le(Ua, [["__scopeId", "data-v-825048f1"]]), qa = ["aria-disabled", "aria-expanded", "tabindex", "onKeydown"], ja = {
  class: "select-dropdown-arrow-wrap",
  "aria-hidden": "true"
}, Ka = ["onMousedown"], Ya = /* @__PURE__ */ D({
  __name: "SelectDropDown",
  props: /* @__PURE__ */ Ke({
    options: {},
    maxWidth: { default: 200 },
    maxHeight: { default: 200 },
    width: { default: 200 },
    menuWidth: {},
    highlightSelected: { type: Boolean, default: !0 },
    disabled: { type: Boolean, default: !1 },
    showToolTips: { type: Boolean, default: !1 },
    otherWidth: { default: 0 }
  }, {
    modelValue: {},
    modelModifiers: {}
  }),
  emits: /* @__PURE__ */ Ke(["change"], ["update:modelValue"]),
  setup(r, { emit: t }) {
    const a = r, l = Xe(r, "modelValue"), d = t, s = E(!1), b = E(null), c = E(null), h = v(() => ({
      display: "flex",
      border: a.disabled ? "1px solid var(--disable-button-border)" : "1px solid var(--button-border)",
      borderRadius: "4px",
      boxSizing: "border-box",
      height: "24px",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "var(--input-bg)",
      color: a.disabled ? "var(--disable-button-text)" : "var(--button-text-standard)",
      cursor: a.disabled ? "not-allowed" : "pointer",
      width: a.width ? typeof a.width == "number" ? `${a.width}px` : a.width : "auto"
    }));
    ce(
      () => s.value,
      (i, T) => {
        i && setTimeout(() => {
          b && b.value && c.value && b.value.scrollIntoView({ block: "nearest" });
        }, 100);
      }
    ), ce(
      () => a.disabled,
      (i) => {
        i && (s.value = !1);
      }
    );
    const u = {
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    }, w = v(() => a.options.length === 0 ? !1 : s.value);
    function S() {
      a.disabled || (s.value ? s.value = !1 : s.value = !0);
    }
    function p(i) {
      a.disabled || (l.value = i.value, d("change", i.value), s.value = !1);
    }
    return (i, T) => {
      const C = H("n-ellipsis"), R = H("n-config-provider");
      return _(), P("div", null, [
        e(R, { "theme-overrides": u }, {
          default: f(() => [
            e(o(Qe), {
              show: w.value,
              trigger: "manual",
              placement: "bottom-start",
              "show-arrow": !1,
              to: "body",
              style: te(r.menuWidth ? { width: `${r.menuWidth}px`, maxWidth: `${r.menuWidth}px` } : { maxWidth: `${r.maxWidth}px` }),
              onClickoutside: T[0] || (T[0] = (m) => s.value = !1)
            }, {
              trigger: f(() => [
                A("div", {
                  ref: "rootRef",
                  class: "select-dropdown-trigger",
                  style: te(h.value),
                  "aria-disabled": r.disabled,
                  "aria-expanded": w.value,
                  tabindex: r.disabled ? -1 : 0,
                  role: "button",
                  onClick: _e(S, ["stop"]),
                  onKeydown: [
                    Ze(_e(S, ["prevent"]), ["enter"]),
                    Ze(_e(S, ["prevent"]), ["space"])
                  ]
                }, [
                  e(C, { class: "select-dropdown-value" }, {
                    default: f(() => {
                      var m;
                      return [
                        ve(Z((m = r.options.find(($) => $.value === l.value)) == null ? void 0 : m.label), 1)
                      ];
                    }),
                    _: 1
                  }),
                  A("span", ja, [
                    A("span", {
                      class: de(["select-dropdown-arrow", { open: w.value }])
                    }, null, 2)
                  ])
                ], 44, qa)
              ]),
              default: f(() => [
                e(o(St), {
                  ref_key: "scrollbarRef",
                  ref: c,
                  "max-height": r.maxHeight
                }, {
                  default: f(() => [
                    (_(!0), P(ie, null, se(r.options, (m) => (_(), P("div", {
                      key: m.value,
                      class: de(["global-basic-display-text global-menu-list-item item", { active: r.highlightSelected && m.value === l.value }]),
                      style: te(r.menuWidth ? { width: `${r.menuWidth}px`, height: "32px", boxSizing: "border-box" } : void 0),
                      onMousedown: _e(($) => p(m), ["prevent"]),
                      ref_for: !0,
                      ref: ($) => {
                        m.value === l.value && (b.value = $);
                      }
                    }, [
                      m.iconName == null ? (_(), M(C, {
                        key: 0,
                        style: te({
                          width: `${r.menuWidth ? r.menuWidth - r.otherWidth - 24 : (r.width || 60) - r.otherWidth}px`,
                          height: r.menuWidth ? "32px" : "18px",
                          margin: r.menuWidth ? "0px 12px" : "0px 8px",
                          fontSize: r.menuWidth ? "14px" : "12px",
                          lineHeight: r.menuWidth ? "32px" : "18px",
                          maxWidth: r.maxWidth + "px"
                        })
                      }, {
                        default: f(() => [
                          ve(Z(m.label), 1)
                        ]),
                        _: 2
                      }, 1032, ["style"])) : (_(), P(ie, { key: 1 }, [
                        r.showToolTips ? (_(), M(o(Ee), { key: 0 }, {
                          trigger: f(() => [...T[1] || (T[1] = [])]),
                          default: f(() => [
                            ve(" " + Z(m.label), 1)
                          ]),
                          _: 2
                        }, 1024)) : ge("", !0)
                      ], 64)),
                      wt(i.$slots, "other", {
                        item: m,
                        previewWidth: r.otherWidth
                      }, void 0, !0)
                    ], 46, Ka))), 128))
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
}), Ja = /* @__PURE__ */ le(Ya, [["__scopeId", "data-v-c7dc2ab9"]]), Za = /* @__PURE__ */ D({
  __name: "TableBorderGroup",
  setup(r) {
    const t = q(), a = V(U), { t: l } = ae(), d = E(t.getters["command/getVal"](n.TableBorderStroke)), s = v(() => t.getters["command/can"](n.TableBorderStroke)), b = v(() => t.getters["command/can"](n.TableBorderSize)), c = v(() => t == null ? void 0 : t.getters["command/getVal"](n.TableBorderSize)), h = E(c.value), u = v(() => (t == null ? void 0 : t.getters["command/getVal"](n.TableBorderType)) || { disabled: 0, active: 0 }), w = E([
      {
        label: l("toolbar.tableStyle.noBorder"),
        value: "none"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.single"),
        value: "solid",
        iconName: "single"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dash"),
        value: "sysDash",
        iconName: "dash"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dotted"),
        value: "sysDot",
        iconName: "dotted"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dotDash"),
        value: "sysDashDot",
        iconName: "dotDash"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dotdotDash"),
        value: "sysDashDotDot",
        iconName: "dotDotDash"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dottedHeavy"),
        value: "dot",
        iconName: "dottedHeavy"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dashHeavy"),
        value: "dash",
        iconName: "dashHeavy"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dashLong"),
        value: "lgDash",
        iconName: "dashLong"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dotDashHeavy"),
        value: "dashDot",
        iconName: "dotDashHeavy"
      },
      {
        label: l("dialogs.font.font.alltext.underlineType.dotdotDashHeavy"),
        value: "lgDashDot",
        iconName: "dotdotDashHeavy"
      }
    ]), S = E([
      {
        label: 0.25 + l("unit.pt"),
        value: 0.25
      },
      {
        label: 0.5 + l("unit.pt"),
        value: 0.5
      },
      {
        label: 0.75 + l("unit.pt"),
        value: 0.75
      },
      {
        label: 1 + l("unit.pt"),
        value: 1
      },
      {
        label: 1.5 + l("unit.pt"),
        value: 1.5
      },
      {
        label: 2.25 + l("unit.pt"),
        value: 2.25
      },
      {
        label: 3 + l("unit.pt"),
        value: 3
      },
      {
        label: 4.5 + l("unit.pt"),
        value: 4.5
      },
      {
        label: 6 + l("unit.pt"),
        value: 6
      }
    ]), p = v(() => [
      {
        label: `${l("toolbar.tableStyle.noBorder")}`,
        key: K.NO_BORDER,
        disabled: (u.value.disabled & K.NO_BORDER) !== K.NO_BORDER,
        icon: we("noBorder_16"),
        iconName: "noBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.allBorder")}`,
        key: K.ALL_BORDER,
        disabled: (u.value.disabled & K.ALL_BORDER) !== K.ALL_BORDER,
        icon: we("allBorders_16"),
        iconName: "allBorders_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.outerBorder")}`,
        key: K.OUTER_BORDER,
        disabled: (u.value.disabled & K.OUTER_BORDER) !== K.OUTER_BORDER,
        icon: we("outsideBorders_16"),
        iconName: "outsideBorders_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.innerBorder")}`,
        key: K.INNER_BORDER,
        disabled: (u.value.disabled & K.INNER_BORDER) !== K.INNER_BORDER,
        icon: we("insideBorders_16"),
        iconName: "insideBorders_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.topBorder")}`,
        key: K.TOP_BORDER,
        disabled: (u.value.disabled & K.TOP_BORDER) !== K.TOP_BORDER,
        icon: we("topBorder_16"),
        iconName: "topBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.bottomBorder")}`,
        key: K.BOTTOM_BORDER,
        disabled: (u.value.disabled & K.BOTTOM_BORDER) !== K.BOTTOM_BORDER,
        icon: we("bottomBorder_16"),
        iconName: "bottomBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.leftBorder")}`,
        key: K.LEFT_BORDER,
        disabled: (u.value.disabled & K.LEFT_BORDER) !== K.LEFT_BORDER,
        icon: we("leftBorder_16"),
        iconName: "leftBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.rightBorder")}`,
        key: K.RIGHT_BORDER,
        disabled: (u.value.disabled & K.RIGHT_BORDER) !== K.RIGHT_BORDER,
        icon: we("rightBorder_16"),
        iconName: "rightBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.innerHorizontalBorder")}`,
        key: K.INNER_HORIZONTAL_BORDER,
        disabled: (u.value.disabled & K.INNER_HORIZONTAL_BORDER) !== K.INNER_HORIZONTAL_BORDER,
        icon: we("insideHorizontalBorder_16"),
        iconName: "insideHorizontalBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.innerVerticalBorder")}`,
        key: K.INNER_VERTICAL_BORDER,
        disabled: (u.value.disabled & K.INNER_VERTICAL_BORDER) !== K.INNER_VERTICAL_BORDER,
        icon: we("insideVerticalBorder_16"),
        iconName: "insideVerticalBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.declineBorder")}`,
        key: K.DECLINE_BORDER,
        disabled: (u.value.disabled & K.DECLINE_BORDER) !== K.DECLINE_BORDER,
        icon: we("diagonalDownBorder_16"),
        iconName: "diagonalDownBorder_16",
        activeIcon: !0
      },
      {
        label: `${l("toolbar.tableStyle.increaseBorder")}`,
        key: K.INCREASE_BORDER,
        disabled: (u.value.disabled & K.INCREASE_BORDER) !== K.INCREASE_BORDER,
        icon: we("diagonalUpBorder_16"),
        iconName: "diagonalUpBorder_16",
        activeIcon: !0
      }
    ]);
    ce(() => c.value, (R) => {
      R !== h.value && (h.value = R);
    });
    function i(R) {
      s.value && (d.value = String(R), t.commit("command/setState", { cmd: n.TableBorderStroke, ui: { value: d.value } }), a.run(n.TableBorderStroke, { value: String(R) }));
    }
    function T(R) {
      a.run(n.TableStrokeColor, { value: R });
    }
    function C(R) {
      if (!b.value) return;
      const m = Number(R);
      h.value = m, t.commit("command/setState", { cmd: n.TableBorderSize, ui: { value: m } }), a.run(n.TableBorderSize, { value: m });
    }
    return (R, m) => {
      const $ = H("n-space");
      return _(), M($, {
        vertical: "",
        class: "table-border-group"
      }, {
        default: f(() => [
          e($, { class: "table-border-row" }, {
            default: f(() => [
              e(Wa, {
                modelValue: d.value,
                "onUpdate:modelValue": m[0] || (m[0] = (I) => d.value = I),
                options: w.value,
                width: 200,
                "max-width": 220,
                "max-height": 320,
                disabled: !s.value,
                onChange: i
              }, null, 8, ["modelValue", "options", "disabled"]),
              e(st, {
                cmd: o(n).TableStrokeColor,
                "icon-name": "outlineFill_16",
                tooltip: R.$t("toolbar.tableStyle.strokeColor"),
                class: "global-small-icon-dropdown-button",
                "is-select-event": !0,
                onSelect: T
              }, null, 8, ["cmd", "tooltip"])
            ]),
            _: 1
          }),
          e($, { class: "table-border-row" }, {
            default: f(() => [
              e(Ja, {
                modelValue: h.value,
                "onUpdate:modelValue": m[1] || (m[1] = (I) => h.value = I),
                options: S.value,
                width: 125,
                size: "tiny",
                disabled: !b.value,
                class: "table-border-size-select global-basic-display-text",
                otherWidth: 70,
                onChange: C
              }, {
                other: f(({ item: I }) => [
                  A("div", {
                    style: te({
                      width: "70px",
                      height: "1px",
                      borderTop: `${o(a).api.getUnitValue(Number(I.value), "pt", "px")}px solid #000`
                    })
                  }, null, 4)
                ]),
                _: 1
              }, 8, ["modelValue", "options", "disabled"]),
              e(Ha, {
                cmd: o(n).TableBorderType,
                menuItems: p.value,
                label: R.$t("toolbar.tableStyle.border"),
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
}), Qa = /* @__PURE__ */ le(Za, [["__scopeId", "data-v-2391a8c4"]]), Xa = { class: "table-style-gallery-group" }, eo = { class: "table-style-strip" }, to = ["disabled", "title", "onClick"], lo = ["disabled", "title", "aria-label"], ao = { class: "table-style-scroll" }, oo = { class: "table-style-grid" }, no = ["disabled", "title", "onClick"], ro = ["disabled"], io = /* @__PURE__ */ D({
  __name: "TableStyleGallery",
  setup(r) {
    const { t } = ae(), a = Zt(), l = q(), d = V(U), { themeColors: s, ensureLoaded: b } = Lt(), c = v(() => l.getters["command/loadEnd"]), h = v(() => l.getters["command/can"](n.ApplyTableStyle)), u = v(() => l.getters["command/can"](n.ClearTableStyle)), w = v(() => l.getters["command/getVal"](n.ApplyTableStyle) ?? ""), S = v(() => l.getters["command/getVal"](n.TableFill)), p = (g) => v(() => typeof S.value == "number" && (S.value & g) !== 0), i = p(ye.FIRST_ROW_FILL), T = p(ye.LAST_ROW_FILL), C = p(ye.FIRST_COLUMN_FILL), R = p(ye.LAST_COLUMN_FILL), m = p(ye.INTERLEAVING_ROW_FILL), $ = p(ye.INTERLEAVING_COLUMN_FILL), I = E([]), x = E(!1), F = v(() => ({
      bestMatch: I.value.filter((g) => g.category === "bestMatch"),
      light: I.value.filter((g) => g.category === "light"),
      medium: I.value.filter((g) => g.category === "medium"),
      dark: I.value.filter((g) => g.category === "dark")
    })), z = v(() => {
      const g = I.value.find((N) => N.id === w.value), j = g ? oe(g) : void 0, k = g ? I.value.filter(
        (N) => N.category === g.category && oe(N) === j
      ) : F.value.medium.filter((N) => N.familyNumber === 1);
      return (k.length > 0 ? k : F.value.medium.length > 0 ? F.value.medium : I.value).slice(0, 7);
    }), G = v(() => Math.max(0, 7 - z.value.length));
    function oe(g) {
      return g.category === "bestMatch" && g.familyNumber === 0 ? g.previewKind === "noGrid" ? 1 : 2 : g.familyNumber;
    }
    const Ne = v(
      () => [
        {
          category: "bestMatch",
          label: "toolbar.tableStyle.bestMatchStyles",
          styles: F.value.bestMatch
        },
        {
          category: "light",
          label: "toolbar.tableStyle.lightStyles",
          styles: F.value.light
        },
        {
          category: "medium",
          label: "toolbar.tableStyle.mediumStyles",
          styles: F.value.medium
        },
        {
          category: "dark",
          label: "toolbar.tableStyle.darkStyles",
          styles: F.value.dark
        }
      ].filter((g) => g.styles.length > 0)
    ), Fe = v(
      () => Array.from(
        { length: 6 },
        (g, j) => {
          var k;
          return ((k = s.value.find((O) => O.main.theme === j + 4)) == null ? void 0 : k.main.hex) ?? "#808080";
        }
      )
    );
    function Ge(g) {
      if (/^NoStyleNoGrid$/i.test(g))
        return {
          name: g,
          category: "bestMatch",
          familyNumber: 0,
          accentNumber: 0,
          previewKind: "noGrid",
          order: 0
        };
      if (/^NoStyleTableGrid$/i.test(g))
        return {
          name: g,
          category: "bestMatch",
          familyNumber: 0,
          accentNumber: 0,
          previewKind: "tableGrid",
          order: 7
        };
      const j = /^ThemedStyle([12])Accent([1-6])$/i.exec(g);
      if (j) {
        const L = Number(j[1]), J = Number(j[2]);
        return {
          name: g,
          category: "bestMatch",
          familyNumber: L,
          accentNumber: J,
          previewKind: L === 1 ? "themed" : "themedGradient",
          order: L === 1 ? J : 7 + J
        };
      }
      const k = /^DarkStyle([12])(?:Accent([1-6])(?:Accent([1-6]))?)?$/i.exec(g);
      if (k) {
        const L = Number(k[1]), J = Number(k[2] ?? 0), Ue = k[3] ? Number(k[3]) : void 0;
        return L === 1 && Ue !== void 0 || L === 2 && J > 0 && (Ue !== J + 1 || J % 2 !== 1) ? void 0 : {
          name: g,
          category: "dark",
          familyNumber: L,
          accentNumber: J,
          ...Ue === void 0 ? {} : { secondaryAccentNumber: Ue },
          previewKind: L === 1 ? "darkStyle1" : Ue === void 0 ? "darkStyle2" : "darkStyle2Pair",
          order: L === 1 ? J : Ue === void 0 ? 7 : 7 + (J + 1) / 2
        };
      }
      const O = /^(Light|Medium|Dark)Style(\d+)(?:Accent([1-6]))?$/i.exec(g);
      if (!O) return;
      const N = O[1].toLowerCase(), Y = Number(O[2]), B = Number(O[3] ?? 0);
      if (!(Y < 1))
        return {
          name: g,
          category: N,
          familyNumber: Y,
          accentNumber: B,
          previewKind: "regular",
          order: (Y - 1) * 7 + B
        };
    }
    function Me(g) {
      if (typeof g != "object" || g === null || Array.isArray(g))
        throw new TypeError("getTableStyleList must return a name-to-id mapping");
      const j = Object.entries(g).flatMap(([O, N]) => {
        const Y = Ge(O);
        if (!Y) return [];
        if (typeof N != "string" || !N.trim())
          throw new TypeError(`getTableStyleList.${O} must contain a style id`);
        return [{ ...Y, id: N }];
      });
      if (!j.length)
        throw new TypeError("getTableStyleList returned no supported table styles");
      const k = ["bestMatch", "light", "medium", "dark"];
      return j.sort((O, N) => {
        const Y = k.indexOf(O.category) - k.indexOf(N.category);
        return Y !== 0 ? Y : O.order - N.order;
      });
    }
    let et = !1, Ie = null;
    function ut() {
      return Ie || (Ie = (async () => {
        try {
          const [g, j] = await Promise.all([
            d.api.getTableStyleList(),
            d.api.getTableStyleId()
          ]), k = Me(g);
          if (j !== null && typeof j != "string")
            throw new TypeError("getTableStyleId must return a style id or null");
          if (typeof j == "string" && !k.some((O) => O.id === j))
            throw new TypeError("getTableStyleId returned an unknown table style id");
          I.value = k, l.commit("command/setState", {
            cmd: n.ApplyTableStyle,
            ui: { value: j ?? "" }
          }), et = !0;
        } catch (g) {
          console.error("[TableStyleGallery] Failed to load table styles", g), a.error(t("toolbar.tableStyle.loadFailed"));
        } finally {
          Ie = null;
        }
      })(), Ie);
    }
    async function fe() {
      try {
        await d.run(n.ClearTableStyle, void 0), x.value = !1;
      } catch (g) {
        console.error("[TableStyleGallery] Failed to clear table style", g), a.error(t("toolbar.tableStyle.clearFailed"));
      }
    }
    async function Je(g) {
      try {
        await d.run(n.ApplyTableStyle, { value: g.id }), l.commit("command/setState", {
          cmd: n.ApplyTableStyle,
          ui: { value: g.id }
        }), x.value = !1;
      } catch (j) {
        console.error("[TableStyleGallery] Failed to apply table style", j), a.error(t("toolbar.tableStyle.applyFailed"));
      }
    }
    function tt(g) {
      return Fe.value[g.accentNumber - 1] ?? (g.category === "dark" ? "#333333" : "#666666");
    }
    function mt(g) {
      return g.accentNumber > 0 ? Fe.value[g.accentNumber - 1] ?? "var(--preview-black)" : "var(--preview-black)";
    }
    function Ct(g) {
      return {
        "preview-no-grid": g.previewKind === "noGrid",
        "preview-table-grid": g.previewKind === "tableGrid",
        "preview-themed-gradient": g.previewKind === "themedGradient",
        "preview-dark-style1": g.previewKind === "darkStyle1",
        "preview-dark-style2": g.previewKind === "darkStyle2",
        "preview-dark-style2-pair": g.previewKind === "darkStyle2Pair",
        "preview-light-style1": g.category === "light" && g.familyNumber === 1,
        "preview-light-style2": g.category === "light" && g.familyNumber === 2,
        "preview-light-style3": g.category === "light" && g.familyNumber === 3,
        "preview-first-row-fill": i.value,
        "preview-last-row-fill": T.value,
        "preview-first-col-fill": C.value,
        "preview-last-col-fill": R.value,
        "preview-medium-style1": g.category === "medium" && g.familyNumber === 1,
        "preview-medium-style2": g.category === "medium" && g.familyNumber === 2,
        "preview-medium-style3": g.category === "medium" && g.familyNumber === 3,
        "preview-medium-style4": g.category === "medium" && g.familyNumber === 4
      };
    }
    function xt(g) {
      if (g.previewKind === "noGrid")
        return t("toolbar.tableStyle.noStyleNoGridTooltip");
      if (g.previewKind === "tableGrid")
        return t("toolbar.tableStyle.noStyleTableGridTooltip");
      if (g.category === "bestMatch")
        return `${t("toolbar.tableStyle.themedStyleTooltip")} ${g.familyNumber} - ${t(
          "toolbar.tableStyle.accentTooltip"
        )} ${g.accentNumber}`;
      const k = `${t(`toolbar.tableStyle.${g.category}StyleTooltip`)} ${g.familyNumber}`;
      return g.secondaryAccentNumber !== void 0 ? `${k} - ${t("toolbar.tableStyle.accentTooltip")} ${g.accentNumber}/${t(
        "toolbar.tableStyle.accentTooltip"
      )} ${g.secondaryAccentNumber}` : g.accentNumber === 0 ? k : `${k} - ${t("toolbar.tableStyle.accentTooltip")} ${g.accentNumber}`;
    }
    function Et(g, j) {
      const k = Math.floor((j - 1) / 5), O = (j - 1) % 5;
      if (g.previewKind === "noGrid")
        return {};
      if (g.previewKind === "tableGrid")
        return { border: "1px solid var(--preview-black)" };
      const N = tt(g), Y = mt(g);
      if (g.category === "bestMatch") {
        if (g.familyNumber === 1) {
          const B = {
            border: `1px solid ${Y}`
          }, J = ([0, 0.28, 0.45, 0, 0.25, 0.4][k] ?? 0) * (1 - O / 4 * 0.45);
          return B.backgroundColor = Q(N, J), m.value && k % 2 === (i.value ? 1 : 0) && (B.backgroundColor = N), $.value && O % 2 === (C.value ? 1 : 0) && (B.backgroundColor = N), C.value && O === 0 && (B.borderRight = "1px solid var(--preview-white)", B.backgroundColor = Q(N, J)), R.value && O === 4 && (B.borderLeft = "1px solid var(--preview-white)", B.backgroundColor = Q(N, J)), T.value && k === 4 && (B.backgroundColor = Q(N, J)), i.value && k === 0 && (B.backgroundColor = Q(N, J), B.borderBottom = "1px solid var(--preview-white)"), B;
        }
        if (g.familyNumber === 2) {
          const B = {}, L = [0.04, 0.12, 0.2, 0.28, 0.36][k];
          return L !== void 0 && (B.backgroundColor = lt(Q(N, L), $e(N, 0.2), O / 4)), m.value && k % 2 === (i.value ? 1 : 0) && (B.backgroundColor = Q(N, 0.7)), $.value && O % 2 === (C.value ? 1 : 0) && (B.backgroundColor = Q(N, 0.7)), R.value && O === 4 && L !== void 0 && (B.backgroundColor = lt(Q(N, L), $e(N, 0.2), O / 4)), T.value && k === 4 && (B.borderTop = "1px solid var(--preview-white)", L !== void 0 && (B.backgroundColor = lt(Q(N, L), $e(N, 0.2), O / 4))), i.value && k === 0 && (B.borderBottom = "1px solid var(--preview-white)", L !== void 0 && (B.backgroundColor = lt(Q(N, L), $e(N, 0.2), O / 4))), B;
        }
      }
      if (g.category === "light") {
        if (g.familyNumber === 1) {
          const B = {};
          return k === 0 && (B.borderTop = `1px solid ${Y}`), k === 4 && (B.borderBottom = `1px solid ${Y}`), m.value && k % 2 === (i.value ? 1 : 0) && (B.backgroundColor = Q(N, 0.8)), $.value && O % 2 === (C.value ? 1 : 0) && (B.backgroundColor = Q(N, 0.8)), T.value && k === 4 && (B.backgroundColor = "var(--preview-white)", B.borderTop = `1px solid ${Y}`), i.value && k === 0 && (B.backgroundColor = "var(--preview-white)", B.borderBottom = `1px solid ${Y}`), B;
        }
        if (g.familyNumber === 2) {
          const B = {};
          return k === 0 && (B.borderTop = `1px solid ${Y}`), k === 4 && (B.borderBottom = `1px solid ${Y}`), O === 0 && (B.borderLeft = `1px solid ${Y}`), O === 4 && (B.borderRight = `1px solid ${Y}`), m.value && (B.borderTop = `1px solid ${Y}`, B.borderBottom = `1px solid ${Y}`), $.value && O % 2 === 1 && (B.borderLeft = `1px solid ${Y}`, B.borderRight = `1px solid ${Y}`), T.value && k === 4 && (B.borderTop = `1px solid ${Y}`), i.value && k === 0 && (B.backgroundColor = N), B;
        }
        if (g.familyNumber === 3) {
          const B = {
            border: `1px solid ${Y}`
          };
          return m.value && k % 2 === (i.value ? 1 : 0) && (B.backgroundColor = Q(N, 0.8)), $.value && O % 2 === (C.value ? 1 : 0) && (B.backgroundColor = Q(N, 0.8)), T.value && k === 4 && (B.backgroundColor = "var(--preview-white)"), i.value && k === 0 && (B.backgroundColor = "var(--preview-white)"), B;
        }
        return {};
      }
      if (g.category === "medium") {
        const B = g.accentNumber === 0 ? "var(--preview-black)" : N;
        if (g.familyNumber === 1) {
          const L = {};
          return O === 0 && (L.borderLeft = `1px solid ${Y}`), O === 4 && (L.borderRight = `1px solid ${Y}`), L.borderTop = `1px solid ${Y}`, L.borderBottom = `1px solid ${Y}`, m.value && k % 2 === (i.value ? 1 : 0) && (L.backgroundColor = Q(N, 0.7)), $.value && O % 2 === (C.value ? 1 : 0) && (L.backgroundColor = Q(N, 0.7)), i.value && k === 0 && (L.backgroundColor = B), L;
        }
        if (g.familyNumber === 2) {
          const J = {
            backgroundColor: g.accentNumber === 0 ? "var(--preview-light-gray)" : Q(N, 0.85),
            border: "1px solid var(--preview-white)"
          };
          return m.value && k % 2 === (i.value ? 1 : 0) && (J.backgroundColor = g.accentNumber === 0 ? "var(--preview-stripe-gray)" : Q(N, 0.7)), $.value && O % 2 === (C.value ? 1 : 0) && (J.backgroundColor = g.accentNumber === 0 ? "var(--preview-stripe-gray)" : Q(N, 0.7)), C.value && O === 0 && (J.backgroundColor = B), R.value && O === 4 && (J.backgroundColor = B), T.value && k === 4 && (J.backgroundColor = B), i.value && k === 0 && (J.backgroundColor = B), J;
        }
        if (g.familyNumber === 3) {
          const L = {};
          return k === 0 && (L.borderTop = "1px solid var(--preview-black)"), k === 4 && (L.borderBottom = "1px solid var(--preview-black)"), m.value && k % 2 === (i.value ? 1 : 0) && (L.backgroundColor = "var(--preview-light-gray)"), $.value && O % 2 === (C.value ? 1 : 0) && (L.backgroundColor = "var(--preview-light-gray)"), C.value && O === 0 && (L.backgroundColor = B), R.value && O === 4 && (L.backgroundColor = B), T.value && k === 4 && (L.backgroundColor = "var(--preview-white)", L.borderTop = "1px solid var(--preview-black)"), i.value && k === 0 && (L.backgroundColor = B, L.borderBottom = "1px solid var(--preview-black)"), L;
        }
        if (g.familyNumber === 4) {
          const L = {
            backgroundColor: Q(N, 0.85),
            border: `1px solid ${Y}`
          };
          return m.value && k % 2 === (i.value ? 1 : 0) && (L.backgroundColor = Q(N, 0.7)), $.value && O % 2 === (C.value ? 1 : 0) && (L.backgroundColor = Q(N, 0.7)), T.value && k === 4 && (L.backgroundColor = Q(N, 0.85)), i.value && k === 0 && (L.backgroundColor = Q(N, 0.85)), L;
        }
      }
      if (g.category === "dark") {
        if (g.familyNumber === 1) {
          const B = g.accentNumber === 0 ? "var(--preview-light-gray)" : N;
          g.accentNumber === 0 ? $e(B, 0.2) : $e(N, 0.2);
          const L = { backgroundColor: B };
          return m.value && k % 2 === (i.value ? 1 : 0) && (L.backgroundColor = g.accentNumber === 0 ? "var(--preview-stripe-gray)" : $e(N, 0.2)), $.value && O % 2 === (C.value ? 1 : 0) && (L.backgroundColor = g.accentNumber === 0 ? "var(--preview-stripe-gray)" : $e(N, 0.2)), C.value && O === 0 && (L.backgroundColor = g.accentNumber === 0 ? "var(--preview-summary-gray)" : $e(N, 0.4)), R.value && O === 4 && (L.backgroundColor = g.accentNumber === 0 ? "var(--preview-summary-gray)" : $e(N, 0.4)), T.value && k === 4 && (L.backgroundColor = g.accentNumber === 0 ? "var(--preview-summary-gray)" : $e(N, 0.4)), i.value && k === 0 && (L.backgroundColor = "var(--preview-black)"), L;
        }
        if (g.familyNumber === 2) {
          const B = g.accentNumber === 0 ? "var(--preview-light-gray)" : Q(N, 0.85), L = g.accentNumber === 0 ? "var(--preview-black)" : Fe.value[(g.secondaryAccentNumber ?? g.accentNumber + 1) - 1] ?? N, J = { backgroundColor: B };
          return m.value && k % 2 === (i.value ? 1 : 0) && (J.backgroundColor = g.accentNumber === 0 ? "var(--preview-stripe-gray)" : Q(N, 0.7)), $.value && O % 2 === 0 && (J.backgroundColor = g.accentNumber === 0 ? "var(--preview-stripe-gray)" : Q(N, 0.7)), T.value && k === 4 && (J.borderTop = "1px solid var(--preview-black)", J.backgroundColor = B), i.value && k === 0 && (J.backgroundColor = L), J;
        }
      }
      return {};
    }
    function Q(g, j) {
      var O;
      const k = (O = g.match(/[A-Fa-f0-9]{2}/g)) == null ? void 0 : O.map((N) => parseInt(N, 16));
      return !k || k.length !== 3 ? g : `#${k.map(
        (N) => Math.round(N + (255 - N) * j).toString(16).padStart(2, "0")
      ).join("")}`;
    }
    function $e(g, j) {
      var O;
      const k = (O = g.match(/[A-Fa-f0-9]{2}/g)) == null ? void 0 : O.map((N) => parseInt(N, 16));
      return !k || k.length !== 3 ? g : `#${k.map(
        (N) => Math.round(N * (1 - j)).toString(16).padStart(2, "0")
      ).join("")}`;
    }
    function lt(g, j, k) {
      var Y, B;
      const O = (Y = g.match(/[A-Fa-f0-9]{2}/g)) == null ? void 0 : Y.map((L) => parseInt(L, 16)), N = (B = j.match(/[A-Fa-f0-9]{2}/g)) == null ? void 0 : B.map((L) => parseInt(L, 16));
      return !O || !N || O.length !== 3 || N.length !== 3 ? g : `#${O.map(
        (L, J) => Math.round(L + (N[J] - L) * k).toString(16).padStart(2, "0")
      ).join("")}`;
    }
    return ce(
      [c, x],
      ([g]) => {
        g && (b(), !et && !Ie && ut());
      },
      { immediate: !0 }
    ), (g, j) => (_(), P("div", Xa, [
      e(o(Qe), {
        show: x.value,
        trigger: "manual",
        placement: "bottom-start",
        space: 4,
        "onUpdate:show": j[2] || (j[2] = (k) => x.value = k),
        onClickoutside: j[3] || (j[3] = (k) => x.value = !1)
      }, {
        trigger: f(() => [
          A("div", eo, [
            (_(!0), P(ie, null, se(z.value, (k) => (_(), P("button", {
              key: k.id,
              type: "button",
              class: de(["table-style-tile", { active: w.value === k.id }]),
              disabled: !h.value,
              title: xt(k),
              onClick: (O) => Je(k)
            }, [
              A("div", {
                class: de(["table-style-preview", Ct(k)])
              }, [
                (_(), P(ie, null, se(25, (O) => A("span", {
                  key: O,
                  style: te(Et(k, O))
                }, null, 4)), 64))
              ], 2)
            ], 10, to))), 128)),
            (_(!0), P(ie, null, se(G.value, (k) => (_(), P("div", {
              key: `empty-${k}`,
              class: "table-style-tile table-style-tile-placeholder",
              "aria-hidden": "true"
            }))), 128)),
            A("button", {
              type: "button",
              class: "table-style-more",
              disabled: !h.value,
              title: o(t)("toolbar.tableStyle.moreStyles"),
              "aria-label": o(t)("toolbar.tableStyle.moreStyles"),
              onClick: j[0] || (j[0] = _e((k) => x.value = !x.value, ["stop"]))
            }, [
              e(o(Ce))
            ], 8, lo)
          ])
        ]),
        default: f(() => [
          A("div", {
            class: "table-style-popover",
            onClick: j[1] || (j[1] = _e(() => {
            }, ["stop"]))
          }, [
            A("div", ao, [
              (_(!0), P(ie, null, se(Ne.value, (k) => (_(), P("section", {
                key: k.category,
                class: "table-style-section"
              }, [
                A("h4", null, Z(o(t)(k.label)), 1),
                A("div", oo, [
                  (_(!0), P(ie, null, se(k.styles, (O) => (_(), P("button", {
                    key: O.id,
                    type: "button",
                    class: de(["table-style-tile table-style-popover-tile", { active: w.value === O.id }]),
                    disabled: !h.value,
                    title: xt(O),
                    onClick: (N) => Je(O)
                  }, [
                    A("div", {
                      class: de(["table-style-preview", Ct(O)])
                    }, [
                      (_(), P(ie, null, se(25, (N) => A("span", {
                        key: N,
                        style: te(Et(O, N))
                      }, null, 4)), 64))
                    ], 2)
                  ], 10, no))), 128))
                ])
              ]))), 128))
            ]),
            A("button", {
              type: "button",
              class: "table-style-clear",
              disabled: !u.value,
              onClick: fe
            }, [
              e(o(Kt), {
                name: "tableStylesClearTableStyle_24",
                size: 18
              }),
              A("span", null, Z(o(t)("toolbar.tableStyle.clearTableStyle")), 1)
            ], 8, ro)
          ])
        ]),
        _: 1
      }, 8, ["show"])
    ]));
  }
}), so = /* @__PURE__ */ le(io, [["__scopeId", "data-v-1f80b17c"]]), co = { style: { display: "flex", gap: "8px" } }, Ho = /* @__PURE__ */ D({
  __name: "TableStyleGroup",
  setup(r) {
    const { t } = ae(), a = q(), l = V(U), d = v(() => a == null ? void 0 : a.getters["command/getVal"](n.TableFill)), s = v(() => !a.getters["command/can"](n.TableFill)), b = E([
      {
        title: t("toolbar.tableStyle.firstRowFill"),
        value: ye.FIRST_ROW_FILL
      },
      {
        title: t("toolbar.tableStyle.interleavingRowFill"),
        value: ye.INTERLEAVING_ROW_FILL
      },
      {
        title: t("toolbar.tableStyle.firstColumnFill"),
        value: ye.FIRST_COLUMN_FILL
      },
      {
        title: t("toolbar.tableStyle.lastRowFill"),
        value: ye.LAST_ROW_FILL
      },
      {
        title: t("toolbar.tableStyle.interleavingColumnFill"),
        value: ye.INTERLEAVING_COLUMN_FILL
      },
      {
        title: t("toolbar.tableStyle.lastColumnFill"),
        value: ye.LAST_COLUMN_FILL
      }
    ]), c = v(() => b.value.filter((S) => !!(d.value & S.value)).map((S) => S.value));
    function h(S = []) {
      if (s.value) return;
      let p = ye.NONE;
      p = S.reduce((i, T) => i | T, p), a.commit("command/setState", { ui: { value: p }, cmd: n.TableFill }), l.run(n.TableFill, { value: p });
    }
    function u(S) {
      a.commit("command/setState", {
        cmd: n.TableFillColor,
        ui: { value: S }
      });
    }
    function w() {
      u("noFill");
    }
    return (S, p) => {
      const i = H("n-checkbox"), T = H("n-gi"), C = H("n-grid"), R = H("n-checkbox-group");
      return _(), P("div", co, [
        e(R, {
          "onUpdate:value": h,
          value: c.value
        }, {
          default: f(() => [
            e(C, {
              "y-gap": 8,
              cols: 3
            }, {
              default: f(() => [
                (_(!0), P(ie, null, se(b.value, (m) => (_(), M(T, {
                  key: m.value
                }, {
                  default: f(() => [
                    (_(), M(i, {
                      label: m.title,
                      value: m.value,
                      key: m.value,
                      disabled: s.value,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["label", "value", "disabled"]))
                  ]),
                  _: 2
                }, 1024))), 128))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["value"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(so),
        e(pt, {
          cmd: o(n).TableFillColor,
          "icon-name": "fill_24",
          label: S.$t("toolbar.shapeToolbar.fill.name"),
          tooltip: S.$t("toolbar.shapeToolbar.fill.name"),
          "no-fill-icon-name": "noFill_24",
          showFill: !0,
          onSelect: u,
          onClearFill: w
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(Qa),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 10px"
        }),
        e(ee, {
          cmd: o(n).ClearTableStyle,
          label: S.$t("toolbar.tableStyle.clearTableStyle"),
          "icon-name": "tableStylesClearTableStyle_24"
        }, null, 8, ["cmd", "label"])
      ]);
    };
  }
}), $t = /* @__PURE__ */ D({
  __name: "CloseViewButton",
  setup(r) {
    const t = q(), a = V(U), l = {
      [at.NormalView]: n.NormalView,
      [at.NotesPage]: n.NotesPage,
      [at.SlideSorter]: n.SlideSorter,
      [at.ReadingView]: n.ReadingView
    };
    function d() {
      t.commit("menu/setTempTabs", {}), Promise.resolve().then(() => {
        t.commit("menu/setActiveTab", Ut.View);
        const s = t.getters["command/prevView"];
        a.run(l[s], { value: !0 }), t.commit("file/setShowType", De.Slides);
      });
    }
    return (s, b) => (_(), M(ee, {
      cmd: o(n).Close,
      label: s.$t("toolbar.slideMaster.close"),
      "icon-name": "close_24",
      commandHandler: d
    }, null, 8, ["cmd", "label"]));
  }
}), uo = { style: { display: "flex", gap: "8px" } }, Fo = /* @__PURE__ */ D({
  __name: "HandoutMasterGroup",
  setup(r) {
    const t = q(), { t: a } = ae(), l = V(U), d = v(() => t == null ? void 0 : t.getters["command/getVal"](n.HandoutMasterSlidePlaceholder)), s = v(() => u.value.filter((i) => !!(d.value & i.value)).map((i) => i.value));
    Tt(() => {
      l.run(n.HandoutMasterSlidePlaceholder, { type: ne.GET, value: 0 });
    });
    const b = E([
      {
        label: `${a("toolbar.handoutMaster.orientation.portrait")}`,
        key: "portrait",
        disabled: !1,
        icon: y("portrait_16")
      },
      {
        label: `${a("toolbar.handoutMaster.orientation.landscape")}`,
        key: "landscape",
        disabled: !1,
        icon: y("landscape_16")
      }
    ]), c = E([
      {
        label: `${a("toolbar.handoutMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: y("standardSlideSize_16")
      },
      {
        label: `${a("toolbar.handoutMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: y("widescreenSlideSize_16")
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${a("toolbar.handoutMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
          }
        }
      }
    ]), h = E([
      {
        label: `${a("toolbar.handoutMaster.slidePerPage.onePer")}`,
        key: "onePer",
        disabled: !1,
        icon: y("oneSlidesPerPage_16")
      },
      {
        label: `${a("toolbar.handoutMaster.slidePerPage.twoPer")}`,
        key: "twoPer",
        disabled: !1,
        icon: y("twoSlidesPerPage_16")
      },
      {
        label: `${a("toolbar.handoutMaster.slidePerPage.threePer")}`,
        key: "threePer",
        disabled: !1,
        icon: y("threeSlidesPerPage_16")
      },
      {
        label: `${a("toolbar.handoutMaster.slidePerPage.fourPer")}`,
        key: "fourPer",
        disabled: !1,
        icon: y("fourSlidesPerPage_16")
      },
      {
        label: `${a("toolbar.handoutMaster.slidePerPage.sixPer")}`,
        key: "sixPer",
        disabled: !1,
        icon: y("sixSlidesPerPage_16")
      },
      {
        label: `${a("toolbar.handoutMaster.slidePerPage.ninePer")}`,
        key: "ninePer",
        disabled: !1,
        icon: y("nineSlidesPerPage_16")
      },
      {
        label: `${a("toolbar.handoutMaster.slidePerPage.slideOutline")}`,
        key: "slideOutline",
        disabled: !1,
        icon: y("slideOutline_16")
      }
    ]), u = E([
      { label: `${a("toolbar.handoutMaster.header")}`, key: Re.HEADER, value: Re.HEADER },
      { label: `${a("toolbar.handoutMaster.footer")}`, key: Re.FOOTER, value: Re.FOOTER },
      { label: `${a("toolbar.handoutMaster.date")}`, key: Re.DATE, value: Re.DATE },
      { label: `${a("toolbar.handoutMaster.pageNumber")}`, key: Re.PAGE_NUMBER, value: Re.PAGE_NUMBER }
    ]);
    function w(i, T) {
      if (!(!i || !T) && i.value !== "custom")
        return l.run(T, i);
    }
    function S(i, T) {
      if (!(!i || !T) && i.value !== "slideOutline")
        return l.run(T, i);
    }
    function p(i, T) {
      let C = i.reduce((R, m) => R | m, Re.NONE);
      t.commit("command/setState", { ui: { value: C }, cmd: n.HandoutMasterSlidePlaceholder }), l.run(n.HandoutMasterSlidePlaceholder, { type: ne.SET, value: C });
    }
    return (i, T) => {
      const C = H("n-checkbox"), R = H("n-space"), m = H("n-checkbox-group");
      return _(), P("div", uo, [
        e(me, {
          cmd: o(n).HandoutMasterPageDirection,
          label: i.$t("toolbar.handoutMaster.orientation.name"),
          "icon-name": "handoutOrientation_24",
          dropdownOptions: b.value
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(me, {
          cmd: o(n).HandoutMasterSlideSize,
          label: i.$t("toolbar.handoutMaster.slideSize.name"),
          "icon-name": "slideSize_24",
          dropdownOptions: c.value,
          commandHandler: w
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(me, {
          cmd: o(n).HandoutSlidePerPage,
          label: i.$t("toolbar.handoutMaster.slidePerPage.name"),
          "icon-name": "slidesPerPage_24",
          dropdownOptions: h.value,
          commandHandler: S
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(m, {
          "onUpdate:value": p,
          value: s.value
        }, {
          default: f(() => [
            e(R, { horizontal: "" }, {
              default: f(() => [
                e(R, { vertical: "" }, {
                  default: f(() => [
                    (_(!0), P(ie, null, se(u.value.slice(0, 2), ($) => (_(), M(C, {
                      key: $.key,
                      value: $.value,
                      label: $.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                }),
                e(R, { vertical: "" }, {
                  default: f(() => [
                    (_(!0), P(ie, null, se(u.value.slice(2, 4), ($) => (_(), M(C, {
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
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e($t)
      ]);
    };
  }
}), mo = { style: { display: "flex", gap: "8px" } }, Mo = /* @__PURE__ */ D({
  __name: "NotesMasterGroup",
  setup(r) {
    const t = q(), { t: a } = ae(), l = V(U), d = v(() => t == null ? void 0 : t.getters["command/getVal"](n.NotesSlidePlaceholder)), s = V(Ye, null);
    Tt(() => {
      if (l.isReadOnly()) {
        const p = l.api.getNotesSlidePlaceholder();
        t.commit("command/setState", {
          cmd: n.NotesSlidePlaceholder,
          ui: { value: p }
        });
        return;
      }
      l.run(n.NotesSlidePlaceholder, { type: ne.GET, value: 0 });
    });
    const b = v(() => u.value.filter((p) => !!(d.value & p.value)).map((p) => p.value)), c = E([
      {
        label: `${a("toolbar.notesMaster.orientation.portrait")}`,
        key: "portrait",
        disabled: !1,
        icon: y("portrait_16", 16)
      },
      {
        label: `${a("toolbar.notesMaster.orientation.landscape")}`,
        key: "landscape",
        disabled: !1,
        icon: y("landscape_16", 16)
      }
    ]), h = E([
      {
        label: `${a("toolbar.notesMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: y("standardSlideSize_16", 16)
      },
      {
        label: `${a("toolbar.notesMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: y("widescreenSlideSize_16", 16)
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${a("toolbar.notesMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
            var i;
            var p = new Event("PageSetting");
            p.cmd = n.SetNotesSlideSizeOption, (i = s == null ? void 0 : s.eventTarget) == null || i.dispatchEvent(p);
          }
        }
      }
    ]), u = E([
      { label: `${a("toolbar.notesMaster.header")}`, key: he.HEADER, value: he.HEADER },
      { label: `${a("toolbar.notesMaster.slideImage")}`, key: he.SLIDE_IMAGE, value: he.SLIDE_IMAGE },
      { label: `${a("toolbar.notesMaster.footer")}`, key: he.FOOTER, value: he.FOOTER },
      { label: `${a("toolbar.notesMaster.date")}`, key: he.DATE, value: he.DATE },
      { label: `${a("toolbar.notesMaster.body")}`, key: he.BODY, value: he.BODY },
      { label: `${a("toolbar.notesMaster.pageNumber")}`, key: he.PAGE_NUMBER, value: he.PAGE_NUMBER }
    ]);
    function w(p, i) {
      if (!p || !i) return;
      const T = t == null ? void 0 : t.getters["command/viewName"];
      if (p.value !== "custom") return l.run(i, { type: ne.SET, value: p.value, viewName: T });
    }
    function S(p = []) {
      let i = he.NONE;
      i = p.reduce((T, C) => T | C, i), t.commit("command/setState", { ui: { value: i }, cmd: n.NotesSlidePlaceholder }), l.run(n.NotesSlidePlaceholder, { type: ne.SET, value: i });
    }
    return (p, i) => {
      const T = H("n-checkbox"), C = H("n-space"), R = H("n-checkbox-group");
      return _(), P("div", mo, [
        e(me, {
          cmd: o(n).NotesPageDirection,
          label: p.$t("toolbar.notesMaster.orientation.name"),
          "icon-name": "notesPageOrientation_24",
          dropdownOptions: c.value,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(me, {
          cmd: o(n).NotesSlideSize,
          label: p.$t("toolbar.notesMaster.slideSize.name"),
          "icon-name": "slideSize_24",
          dropdownOptions: h.value,
          commandHandler: w,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(R, {
          "onUpdate:value": S,
          disabled: o(l).isReadOnly(),
          value: b.value
        }, {
          default: f(() => [
            e(C, { horizontal: "" }, {
              default: f(() => [
                e(C, { vertical: "" }, {
                  default: f(() => [
                    (_(!0), P(ie, null, se(u.value.slice(0, 2), (m) => (_(), M(T, {
                      key: m.key,
                      value: m.value,
                      label: m.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                }),
                e(C, { vertical: "" }, {
                  default: f(() => [
                    (_(!0), P(ie, null, se(u.value.slice(2, 4), (m) => (_(), M(T, {
                      key: m.key,
                      value: m.value,
                      label: m.label,
                      style: { "font-size": "12px" },
                      size: "small"
                    }, null, 8, ["value", "label"]))), 128))
                  ]),
                  _: 1
                }),
                e(C, { vertical: "" }, {
                  default: f(() => [
                    (_(!0), P(ie, null, se(u.value.slice(4, 6), (m) => (_(), M(T, {
                      key: m.key,
                      value: m.value,
                      label: m.label,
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
        }, 8, ["disabled", "value"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e($t)
      ]);
    };
  }
}), bo = /* @__PURE__ */ D({
  __name: "EditShape",
  setup(r) {
    const t = q(), a = V(U), { t: l } = ae(), d = v(() => t == null ? void 0 : t.getters["command/shapeList"]), s = E(!1);
    ce(s, (S) => {
      S && a.run(n.GetShapeTypeList, void 0);
    });
    const b = E([
      {
        label: `${l("toolbar.shapeToolbar.editShape.changeShape")}`,
        key: "changeShape",
        disabled: !1,
        icon: y("editShape_16"),
        children: [
          {
            key: "insertShape",
            type: "render",
            render: h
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
    function c(S) {
      a.run(n.ShapeEditVertex, void 0), s.value = !1;
    }
    function h() {
      return ue("div", { class: "shape-panel-title", style: "width:400px;font-size:12px;" }, [
        ue(St, { maxHeight: 400 }, {
          default: () => [
            ue("div", { class: "global-basic-display-text panel-title shape-panel-title preset-title" }, l("toolbar.insert.shapes.title")),
            d.value.filter((S) => {
              var p;
              return ((p = S.elements) == null ? void 0 : p.length) > 0 && S.group !== Nt.Lines && S.group !== Nt.Action;
            }).map((S) => ue("div", { class: "shape-lines-container", style: "margin:2px 0px" }, [
              ue("div", { style: "display:flex;align-items:center;margin:2px 0px" }, [
                ue("span", {}, S.UIName),
                ue(W, { vertical: !1, style: "flex-grow: 1", margin: "0px 8px" })
              ]),
              ue("div", { style: "display:flex;flex-wrap: wrap;gap: 2px;" }, S.elements.filter((p) => p.presetType !== "text" && p.presetType !== "vertText").map((p) => ue(Ee, {}, {
                trigger: () => ue(
                  "div",
                  { class: "icon-style" },
                  ue(pe, { scope: "common", name: u(p, S), size: 16, onClick: () => w(p) })
                ),
                default: () => p.UIName
              })))
            ]))
          ]
        })
      ]);
    }
    function u(S, p) {
      var T;
      let i = p.group;
      return i = ((T = i.match(/\S+/g)) == null ? void 0 : T.map((C) => C[0].toUpperCase() + C.slice(1)).join("")) + "", i = i[0].toLowerCase() + i.slice(1), i + "--" + S.id;
    }
    function w(S) {
      a.run(n.ShapeEditShape, { value: JSON.parse(JSON.stringify({ ...S })) }), s.value = !1;
    }
    return (S, p) => (_(), M(me, {
      cmd: o(n).ShapeEditShape,
      label: S.$t("toolbar.shapeToolbar.editShape.name"),
      "icon-name": "editShape_24",
      "command-handler": c,
      dropdownOptions: b.value,
      modelValue: s.value,
      "onUpdate:modelValue": p[0] || (p[0] = (i) => s.value = i)
    }, null, 8, ["cmd", "label", "dropdownOptions", "modelValue"]));
  }
}), po = { style: { display: "flex" } }, vo = { class: "toolbar-group" }, go = /* @__PURE__ */ D({
  __name: "ShapeToolGroup",
  setup(r) {
    const t = q(), a = V(U), l = v(() => t == null ? void 0 : t.getters["command/groupState"]), d = v(() => t == null ? void 0 : t.getters["command/shapeAlign"]), s = v(() => t == null ? void 0 : t.getters["command/alignTarget"]), b = E(null), c = v(() => t.getters["command/active"](n.FormatPaint)), h = v(() => t == null ? void 0 : t.getters["command/can"](n.ShapeRotate)), u = v(() => s.value === "alignSlide" ? !1 : d.value !== X.MULTIPLE), w = v(() => t.getters["command/formatPaintEndabled"]), S = v(() => t == null ? void 0 : t.getters["command/selectType"]), p = v(() => (S.value & ke.Table) !== 0 && (S.value & ke.Shape) !== 0), { t: i } = ae();
    Ot(b);
    const T = v(() => [
      {
        label: `${i("toolbar.shapeToolbar.group.group")}`,
        key: "group",
        disabled: !(l.value === Oe.GROUP || l.value === Oe.GROUP_OR_UNGROUP),
        icon: y("group_16")
      },
      {
        label: `${i("toolbar.shapeToolbar.group.ungroup")}`,
        key: "ungroup",
        disabled: !(l.value === Oe.UNGROUP || l.value === Oe.GROUP_OR_UNGROUP),
        icon: y("ungroup_16")
      }
    ]), C = E([
      {
        label: `${i("toolbar.shapeToolbar.rotate.rotateLeft90")}`,
        key: "270",
        disabled: !1,
        icon: y("rotateLeft90_16")
      },
      {
        label: `${i("toolbar.shapeToolbar.rotate.rotateRight90")}`,
        key: "90",
        disabled: !1,
        icon: y("rotateRight90_16")
      },
      {
        label: `${i("toolbar.shapeToolbar.rotate.horizontal")}`,
        key: "flipH",
        disabled: !1,
        icon: y("flipHorizontal_16", 16)
      },
      {
        label: `${i("toolbar.shapeToolbar.rotate.vertical")}`,
        key: "flipV",
        disabled: !1,
        icon: y("flipVertical_16", 16)
      }
    ]), R = E([
      {
        label: `${i("toolbar.shapeToolbar.bringToFront.bringForward")}`,
        key: "up",
        disabled: !1,
        icon: y("bringForward_16")
      },
      {
        label: `${i("toolbar.shapeToolbar.bringToFront.bringToFront")}`,
        key: "front",
        disabled: !1,
        icon: y("bringToFront_16")
      }
    ]), m = E([
      {
        label: `${i("toolbar.shapeToolbar.sendBackward.sendBackward")}`,
        key: "down",
        disabled: !1,
        icon: y("sendBackward_16")
      },
      {
        label: `${i("toolbar.shapeToolbar.sendBackward.sendToBack")}`,
        key: "behind",
        disabled: !1,
        icon: y("pptSendToBack_16")
      }
    ]), $ = v(() => [
      {
        label: `${i("toolbar.shapeToolbar.align.left")}`,
        key: "left",
        disabled: !1,
        icon: y("alignLeft_16"),
        noIcon: !1,
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.center")}`,
        key: "center",
        disabled: !1,
        noIcon: !1,
        icon: y("alignCenter_16"),
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.right")}`,
        key: "right",
        disabled: !1,
        noIcon: !1,
        icon: y("alignRight_16"),
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.top")}`,
        key: "top",
        disabled: !1,
        noIcon: !1,
        icon: y("alignTop_16", 16),
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.middle")}`,
        key: "middle",
        disabled: !1,
        noIcon: !1,
        icon: y("alignMiddle_16", 16),
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.bottom")}`,
        key: "bottom",
        disabled: !1,
        noIcon: !1,
        icon: y("alignBottom_16", 16),
        param: { target: s.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${i("toolbar.shapeToolbar.align.horizontal")}`,
        key: "horizontal",
        noIcon: !1,
        disabled: u.value && (S.value & ke.Table) == 0,
        icon: y("distributeHorizontally_16", 16),
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.vertical")}`,
        key: "vertical",
        noIcon: !1,
        disabled: u.value && (S.value & ke.Table) == 0,
        icon: y("distributeVertically_16", 16),
        param: { target: s.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${i("toolbar.shapeToolbar.align.equalWidth")}`,
        key: "equalWidth",
        noIcon: !1,
        disabled: !(d.value === X.BETWEEN_RELATIVE || d.value === X.MULTIPLE) || p.value,
        icon: y("sameWidth_16", 16),
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.equalHeight")}`,
        key: "equalHeight",
        noIcon: !1,
        disabled: !(d.value === X.BETWEEN_RELATIVE || d.value === X.MULTIPLE) || p.value,
        icon: y("sameHeight_16", 16),
        param: { target: s.value }
      },
      {
        label: `${i("toolbar.shapeToolbar.align.equalSize")}`,
        key: "equalSize",
        noIcon: !1,
        disabled: !(d.value === X.BETWEEN_RELATIVE || d.value === X.MULTIPLE) || p.value,
        icon: y("sameSize_16", 16),
        param: { target: s.value }
      },
      {
        type: "divider",
        key: "divider1"
      },
      {
        label: `${i("toolbar.shapeToolbar.align.alignSlide")}`,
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
        label: `${i("toolbar.shapeToolbar.align.alignSelectedObject")}`,
        key: "alignSelectedObject",
        disabled: d.value === X.SINGLE || d.value === X.NONE,
        noTrigger: !0,
        noIcon: !0,
        props: {
          onClick: () => {
            t.commit("command/setAlignTarget", "alignSelectedObject"), t.commit("command/setChangeAlignTarget", !1);
          }
        }
      }
    ]);
    function I(z, G) {
      G && z && a.run(G, { value: z.value });
    }
    function x() {
      let z = c.value;
      a.run(n.FormatPaint, { value: { isLock: !1, isActive: !z } }), t.commit("command/setState", { cmd: n.FormatPaint, ui: { value: !z } });
    }
    function F() {
      t.commit("command/setState", { cmd: n.FormatPaint, ui: { value: !0 } }), a.run(n.FormatPaint, { value: { isLock: !0, isActive: !0 } });
    }
    return (z, G) => {
      const oe = H("n-space"), Ne = H("n-form");
      return _(), P("div", po, [
        e(ee, {
          cmd: o(n).FormatPaint,
          label: z.$t("toolbar.shapeToolbar.formatPainter"),
          "icon-name": "formatPainter_24",
          disabled: !w.value,
          tooltip: z.$t("toolbar.shapeToolbar.formatPainter"),
          commandHandler: x,
          onDblclick: F
        }, null, 8, ["cmd", "label", "disabled", "tooltip"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(Ht),
        e(At),
        e(bo),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(pt, {
          cmd: o(n).ShapeFill,
          "icon-name": "fill_24",
          label: z.$t("toolbar.shapeToolbar.fill.name"),
          tooltip: z.$t("toolbar.shapeToolbar.fill.name"),
          "no-fill-icon-name": "noFill_24",
          showFill: !0
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(pt, {
          cmd: o(n).ShapeStroke,
          "icon-name": "outlineFill_24",
          label: z.$t("toolbar.shapeToolbar.stroke"),
          tooltip: z.$t("toolbar.shapeToolbar.stroke"),
          showFill: !0,
          "no-fill-icon-name": "outlineFillNoFill_24",
          noneColorTitle: "colorPalette.noneBorderColor"
        }, null, 8, ["cmd", "label", "tooltip"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        e(me, {
          cmd: o(n).ShapeGroup,
          label: z.$t("toolbar.shapeToolbar.group.name"),
          "icon-name": "group_24",
          "command-handler": I,
          dropdownOptions: T.value,
          style: { "margin-right": "4px" }
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(oe, {
          vertical: "",
          style: { gap: "4px" }
        }, {
          default: f(() => [
            e(Se, {
              cmd: o(n).ShapeRotate,
              label: z.$t("toolbar.shapeToolbar.rotate.name"),
              "icon-name": "rotateRight90_16",
              "menu-items": C.value,
              disabled: !h.value,
              "use-disabled": !0
            }, null, 8, ["cmd", "label", "menu-items", "disabled"]),
            e(Se, {
              cmd: o(n).ShapeAlign,
              label: z.$t("toolbar.shapeToolbar.align.name"),
              "icon-name": "alignLeft_16",
              "menu-items": $.value,
              "is-active-option": !0,
              "get-value-command": o(n).GetShapeAlign
            }, null, 8, ["cmd", "label", "menu-items", "get-value-command"])
          ]),
          _: 1
        }),
        e(oe, {
          vertical: "",
          style: { gap: "4px", "margin-left": "8px" }
        }, {
          default: f(() => [
            e(Se, {
              cmd: o(n).ShapeBringToFront,
              label: z.$t("toolbar.shapeToolbar.bringToFront.name"),
              "icon-name": "bringForward_16",
              "menu-items": R.value
            }, null, 8, ["cmd", "label", "menu-items"]),
            e(Se, {
              cmd: o(n).ShapeSendToBack,
              label: z.$t("toolbar.shapeToolbar.sendBackward.name"),
              "icon-name": "sendBackward_16",
              "menu-items": m.value
            }, null, 8, ["cmd", "label", "menu-items"])
          ]),
          _: 1
        }),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px 8px"
        }),
        A("div", vo, [
          e(ct, {
            command: o(Ve).Shape,
            disabled: o(a).isReadOnly(),
            defaultValue: {},
            label: z.$t("rightPanel.title")
          }, {
            default: f(() => [
              e(oe, {
                vertical: "",
                style: { gap: "8px 0px" }
              }, {
                default: f(() => [
                  e(Ne, {
                    ref_key: "panelRoot",
                    ref: b
                  }, {
                    default: f(() => [
                      e(it, {
                        cmd: o(n).ShapeSetHeight,
                        "icon-name": "high_16",
                        "is-input-command": !1,
                        max: 5963.92
                      }, null, 8, ["cmd"]),
                      e(it, {
                        cmd: o(n).ShapeSetWidth,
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
          }, 8, ["command", "disabled", "label"])
        ])
      ]);
    };
  }
}), Do = /* @__PURE__ */ le(go, [["__scopeId", "data-v-3636ddc6"]]), fo = /* @__PURE__ */ D({
  __name: "InsertPlaceHolder",
  setup(r) {
    const t = V(U), { t: a } = ae(), l = E([
      {
        label: `${a("toolbar.slideMaster.placeHolder.content")}`,
        key: "content",
        disabled: !1,
        icon: y("slideMasterContent_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.contentVertical")}`,
        key: "vertical",
        disabled: !1,
        icon: y("slideMasterVerticalContent_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.text")}`,
        key: "text",
        disabled: !1,
        icon: y("slideMasterText_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.textVertical")}`,
        key: "textVertical",
        disabled: !1,
        icon: y("slideMasterVerticalText_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.pictureFill")}`,
        key: "pictureFill",
        disabled: !1,
        icon: y("slideMasterPicture_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.chart")}`,
        key: "chart",
        disabled: !1,
        icon: y("slideMasterChart_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.table")}`,
        key: "table",
        disabled: !1,
        icon: y("slideMasterTable_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.video")}`,
        key: "video",
        disabled: !1,
        icon: y("slideMasterMedia_16")
      },
      {
        label: `${a("toolbar.slideMaster.placeHolder.smartArt")}`,
        key: "smartArt",
        disabled: !1,
        icon: y("slideMasterSmartArt_16")
      }
    ]);
    function d(s) {
      t.run(n.SlideMasterInsertPlaceHolder, { value: s.value });
    }
    return (s, b) => (_(), M(me, {
      cmd: o(n).SlideMasterInsertPlaceHolder,
      label: s.$t("toolbar.slideMaster.placeHolder.name"),
      "icon-name": "insertPlaceholder_24",
      "command-handler": d,
      dropdownOptions: l.value
    }, null, 8, ["cmd", "label", "dropdownOptions"]));
  }
}), ho = { style: { display: "flex", gap: "8px" } }, yo = { class: "toolbar-group" }, _o = { style: { display: "flex", gap: "8px" } }, So = { style: { display: "flex", gap: "8px" } }, zo = /* @__PURE__ */ D({
  __name: "SlideMasterGroup",
  setup(r) {
    const t = V(Ye, null), { t: a } = ae(), l = q(), d = E([]), s = ht("pptx", ft), b = V(U), c = v(() => l == null ? void 0 : l.getters["command/getVal"](n.SlideMasterRename)), h = v(() => l == null ? void 0 : l.getters["command/getVal"](n.SlideMasterPreserve)), u = v(() => {
      var m;
      return (m = h.value) == null ? void 0 : m.isPreserve;
    }), w = v(() => {
      var m;
      return (m = h.value) == null ? void 0 : m.isReference;
    }), S = E([
      {
        label: `${a("toolbar.notesMaster.slideSize.standard")}`,
        key: "standard",
        disabled: !1,
        icon: y("standardSlideSize_16")
      },
      {
        label: `${a("toolbar.notesMaster.slideSize.widescreen")}`,
        key: "widescreen",
        disabled: !1,
        icon: y("widescreenSlideSize_16")
      },
      {
        type: "divider",
        key: "d1"
      },
      {
        label: `${a("toolbar.notesMaster.slideSize.custom")}`,
        key: "custom",
        disabled: !1,
        props: {
          onClick: () => {
            var $;
            var m = new Event("PageSetting");
            m.cmd = n.SetNotesSlideSizeOption, ($ = t == null ? void 0 : t.eventTarget) == null || $.dispatchEvent(m);
          }
        }
      }
    ]);
    function p() {
      b.run(n.SlideMasterRename, { value: { name: "", cmd: "" }, type: ne.GET });
      var m = new Event("Rename");
      m.callback = (I) => {
        if (I === c.value.currentName) return !1;
        if (c.value.list.includes(I)) {
          const x = (t == null ? void 0 : t.eventTarget) ?? window;
          let F = new Event("Warning");
          return F.title = a("common.warning"), F.warningContent = a("dialogs.layoutRename.warningText").replaceAll("$", I), F.confirmName = a("common.confirm"), x.dispatchEvent(F), !0;
        }
        return b.run(n.SlideMasterRename, { value: { name: I, cmd: "rename" }, type: ne.SET }), !1;
      }, m.options = { title: a("dialogs.layoutRename.title"), name: a("dialogs.layoutRename.name"), defaultValue: c.value.currentName, confirmName: a("common.confirm") }, ((t == null ? void 0 : t.eventTarget) ?? window).dispatchEvent(m);
    }
    function i() {
      const m = (t == null ? void 0 : t.eventTarget) ?? window, $ = new Event("LayoutPlaceHolder");
      $.cmd = n.SlideMasterLayout, m.dispatchEvent($);
    }
    async function T() {
      (be == null || be.length == 0) && await _t(), be && be.length !== d.value.length && (d.value = be.map(({ fullName: m }) => ({
        label: m,
        value: m
      })));
    }
    function C() {
      if (w.value || !u.value)
        b.run(n.SlideMasterPreserve, { value: { isPreserve: !u.value, isDelete: !1 } });
      else {
        const m = (t == null ? void 0 : t.eventTarget) ?? window, $ = new Event("MasterPreserve");
        $.callback = (I) => {
          b.run(n.SlideMasterPreserve, { value: { isPreserve: !u.value, isDelete: I } });
        }, m.dispatchEvent($);
      }
    }
    function R(m, $) {
      if (!m || !$) return;
      const I = l == null ? void 0 : l.getters["command/viewName"];
      if (m.value !== "custom") return b.run($, { type: ne.SET, value: m.value, viewName: I });
    }
    return (m, $) => {
      const I = H("n-space");
      return _(), P("div", ho, [
        e(ee, {
          cmd: o(n).SlideMasterInsert,
          label: m.$t("toolbar.slideMaster.insert"),
          "icon-name": "insertSlideMaster_24",
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(ee, {
          cmd: o(n).SlideMasterInsertLayout,
          label: m.$t("toolbar.slideMaster.insertLayout"),
          "icon-name": "insertLayout_24",
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(fo),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(ee, {
          cmd: o(n).SlideMasterDelete,
          label: m.$t("toolbar.slideMaster.delete"),
          "icon-name": "deleteSlideMaster_24",
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(ee, {
          cmd: o(n).SlideMasterPreserve,
          label: m.$t("toolbar.slideMaster.preserve"),
          "icon-name": "protectSlideMaster_24",
          commandHandler: C,
          active: u.value
        }, null, 8, ["cmd", "label", "active"]),
        e(ee, {
          cmd: o(n).SlideMasterRename,
          label: m.$t("toolbar.slideMaster.rename"),
          "icon-name": "renameSlideMaster_24",
          commandHandler: p,
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(ee, {
          cmd: o(n).SlideMasterLayout,
          label: m.$t("toolbar.slideMaster.masterLayout"),
          "icon-name": "masterLayout_24",
          commandHandler: i,
          "is-active": !1
        }, null, 8, ["cmd", "label"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        A("div", yo, [
          e(I, { vertical: "" }, {
            default: f(() => [
              A("div", _o, [
                A("span", { onClick: T }, [
                  e(je, {
                    cmd: o(n).FontName,
                    options: d.value,
                    width: 140,
                    type: "font"
                  }, null, 8, ["cmd", "options"])
                ]),
                e(je, {
                  cmd: o(n).FontSize,
                  options: o(s),
                  width: 70,
                  "validate-input": o(yt)
                }, null, 8, ["cmd", "options", "validate-input"])
              ]),
              A("div", So, [
                e(re, {
                  cmd: o(n).Bold,
                  "icon-name": "bold_16",
                  tooltip: m.$t("toolbar.start.bold"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(re, {
                  cmd: o(n).Italic,
                  "icon-name": "italic_16",
                  tooltip: m.$t("toolbar.start.italic"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(re, {
                  cmd: o(n).Underline,
                  "icon-name": "underline_16",
                  tooltip: m.$t("toolbar.start.underline"),
                  class: "global-small-icon-button"
                }, null, 8, ["cmd", "tooltip"]),
                e(st, {
                  "icon-name": "fontColor_16",
                  tooltip: m.$t("toolbar.start.fontClolor"),
                  class: "global-small-icon-dropdown-button",
                  cmd: o(n).FontColor,
                  to: "body"
                }, null, 8, ["tooltip", "cmd"]),
                e(rt, {
                  cmd: o(n).Bullet,
                  "icon-name": "bullets_16",
                  tooltip: m.$t("toolbar.start.bullet.title"),
                  enabled: !1,
                  showArrow: !0,
                  customLabel: m.$t("toolbar.start.bullet.option")
                }, null, 8, ["cmd", "tooltip", "customLabel"]),
                e(rt, {
                  cmd: o(n).Numbering,
                  "icon-name": "numbering_16",
                  tooltip: m.$t("toolbar.start.numbering.title"),
                  enabled: !1,
                  showArrow: !0,
                  customLabel: m.$t("toolbar.start.numbering.option")
                }, null, 8, ["cmd", "tooltip", "customLabel"])
              ])
            ]),
            _: 1
          })
        ]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e(me, {
          cmd: o(n).NotesSlideSize,
          label: m.$t("toolbar.notesMaster.slideSize.name"),
          "icon-name": "ribbonSlideSize_24",
          dropdownOptions: S.value,
          commandHandler: R,
          isActiveOption: !0
        }, null, 8, ["cmd", "label", "dropdownOptions"]),
        e(o(W), {
          vertical: !0,
          height: 65,
          margin: "0px"
        }),
        e($t)
      ]);
    };
  }
});
export {
  ia as ClipboardGroup,
  xe as CommandSmallIconTextButton,
  Fo as HandoutMasterGroup,
  Bo as InsertGroup,
  Uo as MenuNavTab,
  Mo as NotesMasterGroup,
  Yl as ParaStyleGroup,
  Wo as PrintPreviewGroup,
  Po as ReviewGroup,
  Do as ShapeToolGroup,
  zo as SlideMasterGroup,
  Oo as SlideShowGroup,
  na as SlidesGroup,
  Io as StartBarGroup,
  Ho as TableStyleGroup,
  Ao as TableToolGroup,
  ea as TextStyleGroup,
  Lo as UndoRedoGroup,
  Ro as ViewGroup
};
