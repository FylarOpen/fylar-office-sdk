import { d as p, H as f, O as h, P as b, a0 as v, V as t, W as c, Q as S, a7 as I, k as x, r as _ } from "../UI.runtime.js?t=1798598428276";
import { j as B } from "./sprite-BDZZXC06.js?t=1798598428276";
import { s as k, S as C, I as g, b as w, o as H, i as V, a as y } from "../DropdownPopoverList.js?t=1798598428276";
const E = /* @__PURE__ */ p({
  __name: "ImageEditor",
  props: {
    commandService: {},
    cmd: { default: "insertPicture" },
    screenshotIcon: { default: "common-icon-insert--xlsx--screenshot_24" },
    doodleIcon: { default: "common-icon-insert--xlsx--doodle_24" }
  },
  setup(a) {
    const o = a, { t: i } = B(), n = x(() => {
      var e, s;
      return !!((s = (e = o.commandService.store.getters)["command/can"]) != null && s.call(e, o.cmd));
    }), r = _(!1);
    let d = !1;
    f(
      n,
      async (e) => {
        !e || d || (d = !0, r.value = await k(o.commandService.api));
      },
      { immediate: !0 }
    );
    async function l(e) {
      V(o.commandService.api, await e);
    }
    function m(e) {
      n.value && l(H(o.commandService.api, e));
    }
    function u() {
      n.value && l(y());
    }
    return (e, s) => (h(), b(v, null, [
      t(C, {
        label: c(i)("toolbar.insert.screenshot"),
        "icon-name": a.screenshotIcon,
        "icon-size": 24,
        disabled: !n.value,
        "support-hidden-app": r.value,
        onCapture: m
      }, null, 8, ["label", "icon-name", "disabled", "support-hidden-app"]),
      S("div", {
        onClick: I(u, ["stop"])
      }, [
        t(c(g), {
          label: c(i)("toolbar.insert.doodle"),
          "icon-name": a.doodleIcon,
          "icon-size": 24,
          disabled: !n.value
        }, null, 8, ["label", "icon-name", "disabled"])
      ]),
      t(w)
    ], 64));
  }
});
export {
  E as _
};
