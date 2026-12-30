import { A as m, D as N, _ as B } from "./sprite-BDZZXC06.js?t=1798598428276";
import { d as b, O as d, a6 as v, Y as f, Q as k, _ as D, V, W as s, ad as W, r as n } from "../UI.runtime.js?t=1798598428276";
const x = { class: "content" }, y = /* @__PURE__ */ b({
  __name: "WarningDialog",
  emits: ["close"],
  setup(A, { expose: _, emit: p }) {
    const g = p, o = n(!1), r = n(), i = n(""), u = n(), l = n();
    let a, t;
    function h(e) {
      r.value = e.title, i.value = e.warningContent, u.value = e.confirmName, l.value = e.cancelName, a = e.callback, t = e.cancelCallback, o.value = !0;
    }
    function c() {
      o.value = !1, a = void 0, t = void 0, g("close");
    }
    function w() {
      a == null || a(), c();
    }
    function C() {
      t == null || t(), c();
    }
    return _({ openPopover: h }), (e, P) => (d(), v(s(N), {
      show: o.value,
      title: r.value ?? e.$t("common.warning"),
      width: 350,
      draggable: "",
      "onUpdate:show": c
    }, {
      action: f(() => [
        V(s(m), {
          label: u.value ?? e.$t("common.confirm"),
          onClickButton: w
        }, null, 8, ["label"]),
        l.value ? (d(), v(s(m), {
          key: 0,
          type: "standard",
          label: l.value,
          onClickButton: C
        }, null, 8, ["label"])) : W("", !0)
      ]),
      default: f(() => [
        k("div", x, D(i.value), 1)
      ]),
      _: 1
    }, 8, ["show", "title"]));
  }
}), M = /* @__PURE__ */ B(y, [["__scopeId", "data-v-36563849"]]);
export {
  M as W
};
