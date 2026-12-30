import { globalScripts } from "./vendor-urls.js?t=1798598428276";
import { ensureGlobalScripts } from "./vendor-loader.js?t=1798598428276";
import { appendBuildTimestamp } from "./manifestLoader.js?t=1798598428276";

await ensureGlobalScripts(globalScripts.map((script) => ({
  ...script, url: appendBuildTimestamp(script.url)
})));
