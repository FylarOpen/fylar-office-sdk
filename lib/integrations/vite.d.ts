import type { Plugin } from "vite";

export interface OfficeSdkViteOptions {
  runtimeBaseUrl?: string;
}

export default function officeSdkVite(options?: OfficeSdkViteOptions): Plugin;
