import { createReadStream } from "node:fs";
import { access, cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DEFAULT_RUNTIME_BASE_URL = "/fylar-office-sdk/";
const integrationRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const mimeTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".gif", "image/gif"],
  [".html", "text/html; charset=utf-8"],
  [".jpeg", "image/jpeg"],
  [".jpg", "image/jpeg"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".mjs", "text/javascript; charset=utf-8"],
  [".png", "image/png"],
  [".svg", "image/svg+xml"],
  [".ttf", "font/ttf"],
  [".wasm", "application/wasm"],
  [".webp", "image/webp"],
  [".woff", "font/woff"],
  [".woff2", "font/woff2"],
  [".zip", "application/zip"]
]);

async function exists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function resolveRuntimeRoot() {
  const candidates = [path.join(integrationRoot, "lib"), integrationRoot];

  for (const candidate of candidates) {
    if (
      await exists(path.join(candidate, "manifest.json")) &&
      await exists(path.join(candidate, "UI.js"))
    ) {
      return candidate;
    }
  }

  throw new Error(
    `Cannot find the Office Runtime next to @fylar/office-sdk/vite (${candidates.join(", ")})`
  );
}

function normalizeRuntimeBaseUrl(value) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new TypeError("officeSdkVite({ runtimeBaseUrl }) requires a non-empty string");
  }

  const baseUrl = value.trim();
  if (!baseUrl.startsWith("/") || baseUrl.startsWith("//") || baseUrl.includes("?") || baseUrl.includes("#")) {
    throw new Error("officeSdkVite runtimeBaseUrl must be a same-origin absolute path such as /fylar-office-sdk/");
  }

  const normalized = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  const segments = normalized.split("/").filter(Boolean);
  if (segments.some((segment) => segment === "." || segment === "..")) {
    throw new Error("officeSdkVite runtimeBaseUrl cannot contain . or .. path segments");
  }

  return normalized;
}

function normalizeManifestPath(relativePath) {
  if (typeof relativePath !== "string" || !relativePath.startsWith("./")) {
    throw new Error(`Invalid Office Runtime manifest path: ${String(relativePath)}`);
  }

  const normalized = path.posix.normalize(relativePath.slice(2));
  if (
    !normalized ||
    normalized === "." ||
    normalized === ".." ||
    normalized.startsWith("../") ||
    path.posix.isAbsolute(normalized)
  ) {
    throw new Error(`Unsafe Office Runtime manifest path: ${relativePath}`);
  }

  return normalized;
}

async function loadRuntimeLayout(runtimeRoot) {
  const manifestPath = path.join(runtimeRoot, "manifest.json");
  const manifest = JSON.parse(await readFile(manifestPath, "utf8"));

  if (!Array.isArray(manifest.runtimeFiles) || !Array.isArray(manifest.runtimeDirectories)) {
    throw new Error("Office Runtime manifest must define runtimeFiles and runtimeDirectories");
  }

  return {
    files: manifest.runtimeFiles.map(normalizeManifestPath),
    directories: manifest.runtimeDirectories.map(normalizeManifestPath)
  };
}

function resolveRuntimeFile(runtimeRoot, relativePath) {
  const resolved = path.resolve(runtimeRoot, relativePath);
  if (resolved !== runtimeRoot && !resolved.startsWith(`${runtimeRoot}${path.sep}`)) {
    throw new Error(`Office Runtime path escapes its package root: ${relativePath}`);
  }
  return resolved;
}

async function copyRuntime(runtimeRoot, destinationRoot) {
  const layout = await loadRuntimeLayout(runtimeRoot);

  await rm(destinationRoot, { recursive: true, force: true });
  await mkdir(destinationRoot, { recursive: true });

  for (const relativePath of new Set(layout.files)) {
    const source = resolveRuntimeFile(runtimeRoot, relativePath);
    const destination = path.join(destinationRoot, relativePath);
    await mkdir(path.dirname(destination), { recursive: true });
    await cp(source, destination);
  }

  for (const relativePath of new Set(layout.directories)) {
    const source = resolveRuntimeFile(runtimeRoot, relativePath);
    const destination = path.join(destinationRoot, relativePath);
    await cp(source, destination, { recursive: true });
  }
}

function getRequestRuntimePath(requestUrl, runtimeBaseUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(requestUrl, "http://office-sdk.local").pathname);
  } catch {
    return null;
  }

  if (!pathname.startsWith(runtimeBaseUrl)) {
    return null;
  }

  const relativePath = pathname.slice(runtimeBaseUrl.length);
  if (!relativePath || relativePath.endsWith("/")) {
    return null;
  }

  return normalizeManifestPath(`./${relativePath}`);
}

function serveRuntime(runtimeRoot, runtimeBaseUrl) {
  return async function officeSdkRuntimeMiddleware(request, response, next) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      next();
      return;
    }

    let relativePath;
    try {
      relativePath = getRequestRuntimePath(request.url ?? "/", runtimeBaseUrl);
    } catch {
      response.statusCode = 400;
      response.end("Bad Request");
      return;
    }

    if (!relativePath) {
      next();
      return;
    }

    const filePath = resolveRuntimeFile(runtimeRoot, relativePath);

    try {
      const fileStat = await stat(filePath);
      if (!fileStat.isFile()) {
        next();
        return;
      }

      response.statusCode = 200;
      response.setHeader("Content-Length", String(fileStat.size));
      response.setHeader("Content-Type", mimeTypes.get(path.extname(filePath).toLowerCase()) ?? "application/octet-stream");
      response.setHeader("Cache-Control", "no-cache");

      if (request.method === "HEAD") {
        response.end();
        return;
      }

      createReadStream(filePath).on("error", next).pipe(response);
    } catch (error) {
      if (error?.code === "ENOENT" || error?.code === "ENOTDIR") {
        next();
        return;
      }
      next(error);
    }
  };
}

export default function officeSdkVite(options = {}) {
  const runtimeBaseUrl = normalizeRuntimeBaseUrl(
    options.runtimeBaseUrl ?? DEFAULT_RUNTIME_BASE_URL
  );
  let resolvedConfig;
  let runtimeRootPromise;
  const copiedOutputRoots = new Set();

  const getRuntimeRoot = () => {
    runtimeRootPromise ??= resolveRuntimeRoot();
    return runtimeRootPromise;
  };

  return {
    name: "fylar-office-sdk-runtime",
    enforce: "pre",
    configResolved(config) {
      resolvedConfig = config;
    },
    async configureServer(server) {
      const runtimeRoot = await getRuntimeRoot();
      server.middlewares.use(serveRuntime(runtimeRoot, runtimeBaseUrl));
    },
    async writeBundle(outputOptions) {
      const configuredOutDir = outputOptions.dir ?? resolvedConfig?.build?.outDir;
      if (!configuredOutDir) {
        throw new Error("officeSdkVite could not determine the Vite output directory");
      }

      const outputRoot = path.resolve(resolvedConfig?.root ?? process.cwd(), configuredOutDir);
      if (copiedOutputRoots.has(outputRoot)) {
        return;
      }
      copiedOutputRoots.add(outputRoot);

      const viteBaseUrl = resolvedConfig?.base;
      const outputRelativePath =
        typeof viteBaseUrl === "string" &&
        viteBaseUrl !== "/" &&
        viteBaseUrl.startsWith("/") &&
        runtimeBaseUrl.startsWith(viteBaseUrl)
          ? runtimeBaseUrl.slice(viteBaseUrl.length, -1)
          : runtimeBaseUrl.slice(1, -1);
      const destinationRoot = path.join(outputRoot, outputRelativePath);
      if (destinationRoot === outputRoot) {
        throw new Error("officeSdkVite refuses to replace the Vite output root");
      }

      await copyRuntime(await getRuntimeRoot(), destinationRoot);
    }
  };
}
