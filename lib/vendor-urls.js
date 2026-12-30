// Generated from vendor/manifest.json. Do not edit.
const moduleUrl = import.meta.url;
export const vendorBaseUrl = new URL("./vendor/", moduleUrl).href;
export const globalScripts = [
  { "file": "zepto.min.js", "global": "$", url: new URL("zepto.min.js", vendorBaseUrl).href },
  { "file": "xregexp-all-min.js", "global": "XRegExp", url: new URL("xregexp-all-min.js", vendorBaseUrl).href }
];
