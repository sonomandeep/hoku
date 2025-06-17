import { contextBridge, ipcRenderer, shell } from "electron";
import { electronAPI } from "@electron-toolkit/preload";

// Custom APIs for renderer
const api = {
  openExternal: (url: string) => shell.openExternal(url),
  onSignIn: (
    callback: (tokens: { access_token: string; refresh_token: string }) => void,
  ) => {
    ipcRenderer.on("auth:session", (_, data) => callback(data));
  },
  hideTrayWindow: () => ipcRenderer.send("hide-tray"),
  requestSession: () => {
    ipcRenderer.send("request-session");
  },
  onSessionRequested: (callback: () => void) => {
    ipcRenderer.on("get-session", () => callback());
  },
  sendSession: (session: { access_token: string; refresh_token: string }) => {
    ipcRenderer.send("return-session", session);
  },
};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI);
    contextBridge.exposeInMainWorld("api", api);
  } catch (error) {
    console.error(error);
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI;
  // @ts-ignore (define in dts)
  window.api = api;
}
