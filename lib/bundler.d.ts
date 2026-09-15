export * from "./UI.js";

export interface OfficeSdkBundlerOptions {
  runtimeBaseUrl?: string;
}

export declare function configure(options?: OfficeSdkBundlerOptions): void;
export declare const openfile: typeof import("./UI.js").openfile;
export declare const createfile: typeof import("./UI.js").createfile;

declare const OfficeSdk: {
  configure: typeof configure;
  openfile: typeof openfile;
  createfile: typeof createfile;
};

export default OfficeSdk;
