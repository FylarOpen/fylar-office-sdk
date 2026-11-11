import { d as w, _ as n, $ as r, a2 as k, aC as h, a5 as i, a8 as s, a6 as c, bv as y, a0 as B, aG as S, af as $, ag as M, ar as z, aE as L, ap as m, aF as f, a1 as d } from "./ApiBase.js?t=1794389610292";
const N = {
  xmlns: "http://www.w3.org/2000/svg",
  "xmlns:xlink": "http://www.w3.org/1999/xlink",
  viewBox: "0 0 512 512"
}, V = w({
  name: "Checkmark",
  render: function(u, o) {
    return n(), r(
      "svg",
      N,
      o[0] || (o[0] = [
        k(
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
}), W = ["onMousedown"], P = /* @__PURE__ */ w({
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
  setup(e, { emit: u }) {
    const o = e, l = u, g = {
      Scrollbar: {
        scrollbarColor: "var(--active-bg)"
      }
    };
    function p(t) {
      o.disabled || l("update:show", t);
    }
    function v() {
      o.disabled || l("clickoutside");
    }
    function b(t) {
      o.disabled || (l("select", t.value), l("update:show", !1));
    }
    return (t, E) => {
      const x = h("n-icon"), C = h("n-config-provider");
      return n(), r("div", null, [
        i(C, { "theme-overrides": g }, {
          default: s(() => [
            i(c(y), {
              show: e.show && !e.disabled,
              trigger: e.trigger,
              placement: e.placement,
              "show-arrow": !1,
              style: B({ maxWidth: e.maxWidth + "px" }),
              "onUpdate:show": p,
              onClickoutside: v,
              to: e.to,
              space: e.space
            }, {
              trigger: s(() => [
                d(t.$slots, "default")
              ]),
              default: s(() => [
                i(c(S), { "max-height": e.maxHeight }, {
                  default: s(() => [
                    (n(!0), r($, null, M(e.options, (a) => (n(), r("div", {
                      key: a.value,
                      class: L(["global-basic-display-text global-menu-list-item", { active: a.checked && !a.multiCheck }]),
                      onMousedown: z((F) => b(a), ["prevent"])
                    }, [
                      e.showChecked ? (n(), m(x, {
                        key: 0,
                        size: "16"
                      }, {
                        default: s(() => [
                          a.checked ? (n(), m(c(V), { key: 0 })) : f("", !0)
                        ]),
                        _: 2
                      }, 1024)) : f("", !0),
                      k("span", null, [
                        d(t.$slots, "option", {
                          item: a,
                          checked: a.checked
                        })
                      ])
                    ], 42, W))), 128))
                  ]),
                  _: 3
                }, 8, ["max-height"]),
                d(t.$slots, "footer")
              ]),
              _: 3
            }, 8, ["show", "trigger", "placement", "style", "to", "space"])
          ]),
          _: 3
        })
      ]);
    };
  }
});
export {
  V as C,
  P as _
};
