import { preloadManifest as m, appendBuildTimestamp as c } from "./manifestLoader.js?t=1798598428276";
import { globalScripts as p } from "./vendor-urls.js?t=1798598428276";
function o(e) {
  const r = import.meta.url;
  return new URL(e, r).href;
}
const h = [
  {
    fileName: "UI.js",
    href: o("./UI.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "UI.runtime.js",
    href: o("./UI.runtime.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "ApiBase.js",
    href: o("./ApiBase.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "index_browser.js",
    href: o("./index_browser.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "office.core.js",
    href: o("./office.core.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "office.locale.js",
    href: o("./office.locale.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "compat-globals.js",
    href: o("./compat-globals.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "locale-assets/locale.js",
    href: o("./locale-assets/locale.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "worker/index.js",
    href: o("./worker/index.js"),
    rel: "modulepreload"
  },
  {
    fileName: "worker/wasm/bootloader.js",
    href: o("./worker/wasm/bootloader.js"),
    rel: "modulepreload"
  },
  ...p.map((e) => ({
    fileName: `vendor/${e.file}`,
    href: e.url,
    rel: "preload",
    as: "script"
  })),
  {
    fileName: "style.css",
    href: o("./style.css?t=1798598428276"),
    rel: "preload",
    as: "style"
  }
], w = [
  {
    fileName: "mountDocxApp.js",
    href: o("./mountDocxApp.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "mountXlsxApp.js",
    href: o("./mountXlsxApp.js?t=1798598428276"),
    rel: "modulepreload"
  },
  {
    fileName: "mountPptxApp.js",
    href: o("./mountPptxApp.js?t=1798598428276"),
    rel: "modulepreload"
  }
], i = /* @__PURE__ */ new Map();
let t = null, s = null;
function d() {
  return typeof document < "u";
}
function j() {
  var r, a;
  return t ?? (d() ? (t = !!((a = (r = document.createElement("link").relList) == null ? void 0 : r.supports) != null && a.call(r, "modulepreload")), t) : (t = !1, t));
}
function k(e) {
  return Array.from(document.querySelectorAll("link")).some((r) => r.href !== e ? !1 : r.rel === "modulepreload" || r.rel === "preload" || r.rel === "stylesheet");
}
function y(e) {
  return Array.from(document.scripts).some((r) => r.src === e);
}
function N(e, r) {
  return !!(k(r) || e.as === "script" && y(r));
}
function A(e, r) {
  return N(e, r) ? Promise.resolve() : new Promise((a, n) => {
    const l = document.createElement("link");
    l.rel = e.rel, l.href = r, l.dataset.officeSdkPreload = e.fileName, e.as && (l.as = e.as), e.rel === "modulepreload" && (l.crossOrigin = "anonymous"), l.addEventListener("load", () => a(), { once: !0 }), l.addEventListener(
      "error",
      () => n(new Error(`failed to preload ${e.fileName}`)),
      { once: !0 }
    ), (document.head ?? document.documentElement).appendChild(l);
  });
}
async function f(e) {
  if (typeof fetch != "function")
    return;
  const r = await fetch(e, {
    mode: "cors",
    credentials: "same-origin"
  });
  if (!r.ok && r.status !== 0)
    throw new Error(`failed to preload ${e}: ${r.status}`);
}
function P(e) {
  const r = c(e.href), a = `${e.rel}:${r}`;
  if (i.has(a))
    return i.get(a);
  const n = (async () => {
    if (d()) {
      if (e.rel === "modulepreload" && !j()) {
        await f(r);
        return;
      }
      try {
        await A(e, r);
      } catch {
        await f(r);
      }
    }
  })().catch((l) => {
    `${e.fileName}`;
  });
  return i.set(a, n), n;
}
async function u(e) {
  await Promise.all(e.map((r) => P(r)));
}
function b(e) {
  return new Promise((r) => {
    if (typeof window < "u" && "requestIdleCallback" in window) {
      window.requestIdleCallback(
        () => {
          e().finally(r);
        },
        { timeout: 1200 }
      );
      return;
    }
    setTimeout(() => {
      e().finally(r);
    }, 150);
  });
}
function x() {
  return s || (s = (async () => {
    await m(), await u(h), d() && await b(() => u(w));
  })()), s;
}
const I = x();
export {
  I as default,
  x as preloadOfficeSdk,
  I as preloadTask
};
