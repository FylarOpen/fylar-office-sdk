import { a as p, q as u, w as f, d as g, h as i, a2 as v, n as C, D as T, F as l, E as R, M as b, k as o } from "../UI.runtime.js?t=1798614660075";
function w(e) {
  const {
    cubicBezierEaseInOut: t
  } = e;
  return {
    bezier: t
  };
}
const x = {
  common: p,
  self: w
}, E = u("collapse-transition", {
  width: "100%"
}, [f()]), P = Object.assign(Object.assign({}, l.props), {
  show: {
    type: Boolean,
    default: !0
  },
  appear: Boolean,
  // The collapsed is implemented with mistake, collapsed=true would make it show
  // However there's no possibility to change so I just let it deprecated and use
  // `show` prop instead.
  /** @deprecated */
  collapsed: {
    type: Boolean,
    default: void 0
  }
}), y = g({
  name: "CollapseTransition",
  props: P,
  inheritAttrs: !1,
  setup(e) {
    const {
      mergedClsPrefixRef: t,
      inlineThemeDisabled: n,
      mergedRtlRef: r
    } = T(e), d = l("CollapseTransition", "-collapse-transition", E, x, e, t), c = R("CollapseTransition", r, t), h = o(() => e.collapsed !== void 0 ? e.collapsed : e.show), a = o(() => {
      const {
        self: {
          bezier: m
        }
      } = d.value;
      return {
        "--n-bezier": m
      };
    }), s = n ? b("collapse-transition", void 0, a, e) : void 0;
    return {
      rtlEnabled: c,
      mergedShow: h,
      mergedClsPrefix: t,
      cssVars: n ? void 0 : a,
      themeClass: s == null ? void 0 : s.themeClass,
      onRender: s == null ? void 0 : s.onRender
    };
  },
  render() {
    return i(C, {
      appear: this.appear
    }, {
      default: () => {
        var e;
        if (this.mergedShow)
          return (e = this.onRender) === null || e === void 0 || e.call(this), i(
            "div",
            // Don't use jsx since it would cause useless spread in each rendering
            v({
              class: [`${this.mergedClsPrefix}-collapse-transition`, this.rtlEnabled && `${this.mergedClsPrefix}-collapse-transition--rtl`, this.themeClass],
              style: this.cssVars
            }, this.$attrs),
            this.$slots
          );
      }
    });
  }
});
export {
  y as N
};
