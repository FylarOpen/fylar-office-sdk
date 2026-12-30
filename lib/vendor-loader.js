const scriptLoads = new Map();

function installClassicScript(url) {
  if (scriptLoads.has(url)) {
    return scriptLoads.get(url);
  }

  const existing = Array.from(document.scripts).find(
    (script) => script.dataset.officeSdkVendorSrc === url
  );
  if (existing?.dataset.officeSdkVendorLoaded === "true") {
    return Promise.resolve();
  }

  const script = existing ?? document.createElement("script");
  const task = new Promise((resolve, reject) => {
    script.addEventListener("load", () => {
      script.dataset.officeSdkVendorLoaded = "true";
      resolve();
    }, { once: true });
    script.addEventListener("error", () => {
      reject(new Error(`failed to load vendor script: ${url}`));
    }, { once: true });

    if (!existing) {
      script.src = url;
      script.async = false;
      script.dataset.officeSdkVendorSrc = url;
      document.head.appendChild(script);
    }
  }).catch((error) => {
    scriptLoads.delete(url);
    script.remove();
    throw error;
  });

  scriptLoads.set(url, task);
  return task;
}

export async function ensureGlobalScripts(scripts) {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return;
  }

  for (const { global: globalName, url } of scripts) {
    if (typeof globalThis[globalName] === "undefined") {
      await installClassicScript(url);
      if (typeof globalThis[globalName] === "undefined") {
        scriptLoads.delete(url);
        Array.from(document.scripts).find((script) => script.dataset.officeSdkVendorSrc === url)?.remove();
        throw new Error(`vendor script did not expose global ${globalName}: ${url}`);
      }
    }
  }

  globalThis.jQuery ??= globalThis.$;
}
