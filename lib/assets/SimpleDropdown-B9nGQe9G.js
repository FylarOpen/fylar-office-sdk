import { d as v, aC as l, _ as n, ap as r, a8 as u, ah as m, a1 as f, n as C, a3 as y } from "../ApiBase.js?t=1794389610292";
const S = /* @__PURE__ */ v({
  __name: "SimpleDropdown",
  props: {
    show: { type: Boolean },
    trigger: { default: "click" },
    placement: { default: "bottom-start" },
    options: {},
    x: {},
    y: {},
    renderOption: { type: Function, default: ({ node: e, option: i }) => e }
  },
  emits: ["update:show", "select", "clickoutside"],
  setup(e, { emit: i }) {
    const t = i, x = e;
    function a(o, d) {
      t("select", o, d);
    }
    function c(o) {
      t("update:show", o);
    }
    function g() {
      t("clickoutside");
    }
    const p = C(
      () => x.trigger === "manual" ? { onClickoutside: g } : {}
    ), h = {
      Dropdown: {
        fontSizeMedium: "12px",
        optionHeightMedium: "28px",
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
    };
    return (o, d) => {
      const s = l("n-dropdown"), w = l("n-config-provider");
      return n(), r(w, { "theme-overrides": h }, {
        default: u(() => [
          o.$slots.default ? (n(), r(s, m({
            key: 1,
            trigger: e.trigger,
            placement: e.placement,
            options: e.options,
            show: e.show,
            onSelect: a,
            "onUpdate:show": c
          }, p.value, { "render-option": e.renderOption }), {
            default: u(() => [
              f(o.$slots, "default", {}, void 0, !0)
            ]),
            _: 3
          }, 16, ["trigger", "placement", "options", "show", "render-option"])) : (n(), r(s, m({
            key: 0,
            show: e.show,
            trigger: e.trigger,
            placement: e.placement,
            options: e.options,
            onSelect: a,
            "onUpdate:show": c
          }, p.value, {
            "render-option": e.renderOption,
            x: e.x,
            y: e.y
          }), null, 16, ["show", "trigger", "placement", "options", "render-option", "x", "y"]))
        ]),
        _: 3
      });
    };
  }
}), b = /* @__PURE__ */ y(S, [["__scopeId", "data-v-22950ee8"]]);
export {
  b as S
};
