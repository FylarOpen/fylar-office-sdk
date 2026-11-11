const DEFAULT_RUNTIME_BASE_URL = "/fylar-office-sdk/";

let runtimePromise = null;
let config = {
  runtimeBaseUrl: DEFAULT_RUNTIME_BASE_URL
};

function normalizeBaseUrl(baseUrl) {
  return baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
}

function getDocumentBaseUrl() {
  if (typeof document !== "undefined" && document.baseURI) {
    return document.baseURI;
  }

  if (typeof location !== "undefined" && location.href) {
    return location.href;
  }

  throw new Error("@fylar/office-sdk/bundler can only load the Office Runtime in a browser");
}

function getRuntimeUrl() {
  const baseUrl = new URL(normalizeBaseUrl(config.runtimeBaseUrl), getDocumentBaseUrl());
  return new URL("UI.js", baseUrl).href;
}

function getRuntimeMethod(runtime, methodName) {
  const method = runtime[methodName] ?? runtime.default?.[methodName];
  if (typeof method !== "function") {
    throw new Error(`Office Runtime does not export ${methodName}()`);
  }
  return method;
}

async function loadRuntime() {
  if (!runtimePromise) {
    const runtimeUrl = getRuntimeUrl();
    runtimePromise = import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      runtimeUrl
    ).catch((error) => {
      runtimePromise = null;
      throw error;
    });
  }

  return runtimePromise;
}

export function configure(options = {}) {
  if (!options || typeof options !== "object" || Array.isArray(options)) {
    throw new TypeError("OfficeSdk.configure(options) requires an options object");
  }

  if (options.runtimeBaseUrl !== undefined) {
    if (typeof options.runtimeBaseUrl !== "string" || options.runtimeBaseUrl.trim() === "") {
      throw new TypeError("OfficeSdk.configure({ runtimeBaseUrl }) requires a non-empty string");
    }

    const runtimeBaseUrl = normalizeBaseUrl(options.runtimeBaseUrl.trim());
    if (runtimePromise && runtimeBaseUrl !== config.runtimeBaseUrl) {
      throw new Error("OfficeSdk runtimeBaseUrl cannot be changed after the Runtime starts loading");
    }

    config = {
      ...config,
      runtimeBaseUrl
    };
  }
}

export async function createWidget(...args) {
  const runtime = await loadRuntime();
  return getRuntimeMethod(runtime, "createWidget")(...args);
}

export async function openfile(...args) {
  const runtime = await loadRuntime();
  return getRuntimeMethod(runtime, "openfile")(...args);
}

export async function createfile(...args) {
  const runtime = await loadRuntime();
  return getRuntimeMethod(runtime, "createfile")(...args);
}

export async function getFileList(...args) {
  const runtime = await loadRuntime();
  return getRuntimeMethod(runtime, "getFileList")(...args);
}

const OfficeSdk = {
  configure,
  createWidget,
  openfile,
  createfile,
  getFileList
};

export default OfficeSdk;
