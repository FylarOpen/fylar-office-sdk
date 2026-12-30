// Explicitly preload supported extensions for both SVG rendering and tex2mmlPromise.
// physics includes bra/ket commands; do not also load the competing braket package.
const formulaTexExtensions = [
  "autoload",
  "mhchem",
  "physics",
  "mathtools",
  "amscd",
  "cancel",
  "bbox",
  "boldsymbol",
  "enclose",
  "extpfeil",
  "gensymb",
  "upgreek",
  "unicode",
  "textcomp",
  "textmacros",
  "cases",
  "empheq",
  "colortbl",
  "color",
  "centernot",
];
// 允许配置与 vendor/mathjax 一起部署到子目录：优先按配置脚本自身位置解析。
const mathjaxBase =
  typeof document !== "undefined" && document.currentScript?.src
    ? new URL("./vendor/mathjax", document.currentScript.src).href
    : "/vendor/mathjax";

window.MathJax = {
  loader: {
    paths: { mathjax: mathjaxBase, fonts: `${mathjaxBase}/fonts` },
    load: ["ui/safe", ...formulaTexExtensions.map((name) => "[tex]/" + name)],
  },
  startup: { typeset: false },
  options: {
    enableMenu: false,
    // 不使用语音/盲文朗读与语义增强：避免加载 sre 语音引擎及其 Web Worker。
    a11y: { speech: false, braille: false, enrich: false },
  },
  tex: {
    packages: {
      "[+]": formulaTexExtensions,
      "[-]": ["require", "noundefined"],
    },
    // 仅自动加载本站固定版本扩展；physics 已提供 bra/ket，避免 braket 覆盖。
    autoload: { braket: [], html: [] },
    require: {
      defaultAllow: false,
      allow: Object.fromEntries(
        [
          ...formulaTexExtensions,
          "action",
          "bussproofs",
          "verb",
          "newcommand",
        ].map((name) => [name, true]),
      ),
    },
    maxBuffer: 262144,
    formatError: (jax, error) => {
      throw error;
    },
  },
  svg: {
    fontCache: "none",
    // v4 的自动折行：超过容器宽度时按运算符断行，宽度由 containerWidth 或 100% 决定。
    displayOverflow: "linebreak",
    linebreaks: { inline: false, width: "100%", lineleading: 0.2 },
  },
};
