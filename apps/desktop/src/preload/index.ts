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
};

const auth = {
  isAuthenticated: (): Promise<{ isAuthenticated: boolean }> =>
    ipcRenderer.invoke("auth:is-authenticated"),
  onSessionCheckRequest: (
    callback: () => Promise<{ isAuthenticated: boolean }>,
  ) => {
    ipcRenderer.on("get-auth-session", async (_, responseChannel: string) => {
      const isAuthenticated = await callback();
      ipcRenderer.send(responseChannel, isAuthenticated);
    });
  },
};

const clipboard = {
  getEntries: async () => {
    return ipcRenderer.invoke("clipboard:get-entries");
  },
  onNewClipboardEntry: (
    callback: (entry: { content: string; timestamp: number }) => void,
  ) => {
    ipcRenderer.on("clipboard:new-entry", (_, entry) => callback(entry));
  },
};

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI);
    contextBridge.exposeInMainWorld("api", api);
    contextBridge.exposeInMainWorld("auth", auth);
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
