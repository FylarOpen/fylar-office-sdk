/**
 * OMath → LaTeX 与 LaTeX → SVG 的 ES Module 门面。
 * 对外只暴露 ESM 接口；内部按需注入 SaxonJS / MathJax 的普通脚本，
 * 再加载混淆后的转换模块。SaxonJS 依赖非严格模式的隐式全局，
 * 不能直接作为 ES Module 导入，因此保留 script 加载方式。
 */
const defaults = {
  saxonJS: "/vendor/SaxonJS2.rt.js",
  mathjaxConfig: "/mathjax-config.js",
  bundle: new URL("./omath-svg.bundle.js", import.meta.url).href,
};

let sources = { ...defaults };
// SaxonJS 与 MathJax 配置分开加载：纯 LaTeX → SVG 不需要 XSLT 引擎。
let saxonPromise;
let mathJaxPromise;
let apiPromise;
// 已加载的转换模块；同步接口 latexToSvg 只能从这里取。
let loadedApi = null;

const assertUrl = (name, value) => {
  if (typeof value !== "string" || !value.trim())
    throw new Error(`${name} 必须是非空地址`);
  return value;
};

/** 覆盖默认资源地址；应在第一次调用前设置。 */
export function configure(options = {}) {
  const next = {
    saxonJS: options.saxonJS ?? sources.saxonJS,
    mathjaxConfig: options.mathjaxConfig ?? sources.mathjaxConfig,
    bundle: options.bundle ?? sources.bundle,
  };
  for (const [name, value] of Object.entries(next)) assertUrl(name, value);
  if (next.bundle !== sources.bundle) {
    apiPromise = undefined;
    loadedApi = null;
  }
  if (next.saxonJS !== sources.saxonJS) saxonPromise = undefined;
  if (next.mathjaxConfig !== sources.mathjaxConfig) mathJaxPromise = undefined;
  sources = next;
  return { ...sources };
}

const loadScript = (src) => {
  if (typeof document === "undefined")
    throw new Error("当前环境没有 document，无法加载运行时脚本");
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`无法加载 ${src}`));
    document.head.append(script);
  });
};

/** 只加载 SaxonJS；XSLT 转换需要。失败后允许重试。 */
function ensureSaxon() {
  saxonPromise ??= (async () => {
    if (!globalThis.SaxonJS) await loadScript(sources.saxonJS);
  })().catch((error) => {
    saxonPromise = undefined;
    throw error;
  });
  return saxonPromise;
}

/** 只加载 MathJax 配置；LaTeX → SVG 需要。失败后允许重试。 */
function ensureMathJax() {
  mathJaxPromise ??= (async () => {
    if (!globalThis.MathJax) await loadScript(sources.mathjaxConfig);
  })().catch((error) => {
    mathJaxPromise = undefined;
    throw error;
  });
  return mathJaxPromise;
}

/** 确保 SaxonJS 与 MathJax 配置都已就绪；失败后允许重试。 */
export function ensureRuntime() {
  return Promise.all([ensureSaxon(), ensureMathJax()]).then(() => undefined);
}

const loadApi = () => {
  apiPromise ??= import(sources.bundle)
    .then((module) => {
      loadedApi = module;
      return module;
    })
    .catch((error) => {
      apiPromise = undefined;
      loadedApi = null;
      throw error;
    });
  return apiPromise;
};

/** 公式 XML → 模块输入，不需要转换运行时。 */
export async function xmlToJson(xml) {
  return (await loadApi()).xmlToJson(xml);
}

/** 解析 DOCX/PPTX 并抽取公式，不需要转换运行时。 */
export async function readOfficeFile(file, options) {
  return (await loadApi()).readOfficeFile(file, options);
}

/** OMath → LaTeX，返回 LaTeX 字符串。 */
export async function omath2Latex(formula) {
  await ensureRuntime();
  return (await loadApi()).omath2Latex(formula);
}

/**
 * 预热 MathJax 渲染链；传入 LaTeX 公式时会一并加载这些公式所需的字形分块。
 * 只加载 MathJax，不加载 SaxonJS 与 SEF，供纯 LaTeX → SVG 使用。
 */
export async function preloadMathJax(latexes) {
  await ensureMathJax();
  return (await loadApi()).preloadMathJax(latexes);
}

/** 异步加载指定 LaTeX 需要的字形分块，参数与 latexToSvg 相同；同样只用 MathJax。 */
export async function prepareLatex(latex, options) {
  await ensureMathJax();
  return (await loadApi()).prepareLatex(latex, options);
}

/**
 * 同步 LaTeX → SVG。尺寸参数均为 px：
 * fontSize、maxWidth、width、height、ascent、descent。
 * 必须先 await preloadMathJax()。
 * 返回 { svg, meta: { w, h, ascent, descent } }，meta 均为 px。
 */
export function latexToSvg(latex, options) {
  if (!loadedApi)
    throw new Error("latexToSvg 是同步接口，请先 await preloadMathJax()");
  return loadedApi.latexToSvg(latex, options);
}

/** LaTeX → OMath，返回 OMML JSON（{ t, ns, cs, as }）；默认只含 m:oMath。 */
export async function latexToOMath(latex, options) {
  await ensureRuntime();
  return (await loadApi()).latexToOMath(latex, options);
}

/** LaTeX → Word 目标的 OMath，返回 OMML JSON；默认 m:oMath，可传 oMathPara。 */
export async function latexToDocxMath(latex, options) {
  await ensureRuntime();
  return (await loadApi()).latexToDocxMath(latex, options);
}

/** LaTeX → PowerPoint 目标的 OMath，返回 OMML JSON；固定为 m:oMath。 */
export async function latexToPptxMath(latex) {
  await ensureRuntime();
  return (await loadApi()).latexToPptxMath(latex);
}

/** OMath 内部数据 → XML。 */
export async function jsonToXml(data) {
  return (await loadApi()).jsonToXml(data);
}

/** OMath XML → DOCX 字节。 */
export async function createFormulaDocx(items) {
  return (await loadApi()).createFormulaDocx(items);
}

/** 基于 PPTX 模板生成只含公式的 PPTX 字节。 */
export async function createFormulaPptx(template, items) {
  return (await loadApi()).createFormulaPptx(template, items);
}
