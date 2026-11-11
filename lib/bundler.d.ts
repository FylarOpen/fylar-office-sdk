export * from "./UI.js";

export interface OfficeSdkBundlerOptions {
  runtimeBaseUrl?: string;
}

export declare function configure(options?: OfficeSdkBundlerOptions): void;
export declare const createWidget: typeof import("./UI.js").createWidget;
export declare const openfile: typeof import("./UI.js").openfile;
export declare const createfile: typeof import("./UI.js").createfile;
export declare const getFileList: typeof import("./UI.js").getFileList;

declare const OfficeSdk: {
  configure: typeof configure;
  createWidget: typeof createWidget;
  openfile: typeof openfile;
  createfile: typeof createfile;
  getFileList: typeof getFileList;
};

export default OfficeSdk;
