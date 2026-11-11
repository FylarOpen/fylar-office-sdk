import { d as b, ae as p, _ as I, $ as v, af as h, a2 as r, a5 as c, a6 as n, ar as d, n as x } from "../ApiBase.js?t=1794389610292";
import { I as m, b as _, o as g, a as B, i as S } from "./ImageEditorHost-hI317o7W.js?t=1794389610292";
const E = /* @__PURE__ */ b({
  __name: "ImageEditor",
  props: {
    commandService: {},
    cmd: { default: "insertPicture" },
    screenshotIcon: { default: "common-icon-insert--xlsx--screenshot_24" },
    doodleIcon: { default: "common-icon-insert--xlsx--doodle_24" }
  },
  setup(a) {
    const s = a, { t: i } = p(), o = x(() => {
      var e, t;
      return !!((t = (e = s.commandService.store.getters)["command/can"]) != null && t.call(e, s.cmd));
    });
    async function l(e) {
      S(s.commandService.api, await e);
    }
    function u() {
      o.value && l(g());
    }
    function f() {
      o.value && l(B());
    }
    return (e, t) => (I(), v(h, null, [
      r("div", {
        onClick: d(u, ["stop"])
      }, [
        c(n(m), {
          label: n(i)("toolbar.insert.screenshot"),
          "icon-name": a.screenshotIcon,
          "icon-size": 24,
          disabled: !o.value
        }, null, 8, ["label", "icon-name", "disabled"])
      ]),
      r("div", {
        onClick: d(f, ["stop"])
      }, [
        c(n(m), {
          label: n(i)("toolbar.insert.doodle"),
          "icon-name": a.doodleIcon,
          "icon-size": 24,
          disabled: !o.value
        }, null, 8, ["label", "icon-name", "disabled"])
      ]),
      c(_)
    ], 64));
  }
});
export {
  E as _
};
