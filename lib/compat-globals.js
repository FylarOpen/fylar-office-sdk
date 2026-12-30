import { globalScripts } from "./vendor-urls.js?t=1798614660075";
import { ensureGlobalScripts } from "./vendor-loader.js?t=1798614660075";
import { appendBuildTimestamp } from "./manifestLoader.js?t=1798614660075";

await ensureGlobalScripts(globalScripts.map((script) => ({
  ...script, url: appendBuildTimestamp(script.url)
})));
