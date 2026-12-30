import { d as w, $ as l, O as n, a6 as r, Y as m, a2 as u, T as f, k as C } from "../UI.runtime.js?t=1798614660075";
import { _ as k } from "./sprite-BDZZXC06.js?t=1798614660075";
const y = /* @__PURE__ */ w({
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
        optionColorHover: "var(--hover-bg)",
        optionColorActive: "transparent",
        boxShadow: "0px 6px 26px 0px #00000024",
        borderRadius: "8px",
        padding: "10px"
      }
    };
    return (o, d) => {
      const s = l("n-dropdown"), v = l("n-config-provider");
      return n(), r(v, { "theme-overrides": h }, {
        default: m(() => [
          o.$slots.default ? (n(), r(s, u({
            key: 1,
            trigger: e.trigger,
            placement: e.placement,
            options: e.options,
            show: e.show,
            onSelect: a,
            "onUpdate:show": c
          }, p.value, { "render-option": e.renderOption }), {
            default: m(() => [
              f(o.$slots, "default", {}, void 0, !0)
            ]),
            _: 3
          }, 16, ["trigger", "placement", "options", "show", "render-option"])) : (n(), r(s, u({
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
}), O = /* @__PURE__ */ k(y, [["__scopeId", "data-v-147ec7b8"]]);
export {
  O as S
};
