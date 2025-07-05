import { contextBridge, ipcRenderer, shell } from "electron";
import { electronAPI } from "@electron-toolkit/preload";

const env = {
  // @ts-ignore fix this
  SYNC_ENGINE_URL: import.meta.env.VITE_SYNC_ENGINE_URL,
};

// Custom APIs for renderer
const api = {
  openExternal: (url: string) => shell.openExternal(url),
  onSignIn: (
    callback: (tokens: { access_token: string; refresh_token: string }) => void,
  ) => {
    ipcRenderer.on("auth:session", (_, data) => callback(data));
  },
  hideTrayWindow: () => ipcRenderer.send("hide-tray"),
  device: {
    getDeviceInfo: async () => {
      return ipcRenderer.invoke("device:get-info");
    },
  },
};

let clipboardListener:
  | ((_event: unknown, entry: { content: string; timestamp: number }) => void)
  | null = null;

const clipboard = {
  onNewClipboardEntry: (
    callback: (entry: { content: string; timestamp: number }) => void,
  ) => {
    if (clipboardListener) {
      ipcRenderer.removeListener("clipboard:new-entry", clipboardListener);
    }

    clipboardListener = (_event, entry) => callback(entry);
    ipcRenderer.on("clipboard:new-entry", clipboardListener);
  },
};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI);
    contextBridge.exposeInMainWorld("env", env);
    contextBridge.exposeInMainWorld("api", api);
    contextBridge.exposeInMainWorld("clipboard", clipboard);
  } catch (error) {
    console.error(error);
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI;
  // @ts-ignore (define in dts)
  window.api = api;
}
