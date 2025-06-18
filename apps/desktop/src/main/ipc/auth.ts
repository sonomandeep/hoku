import { is } from "@electron-toolkit/utils";
import { ipcMain, BrowserWindow } from "electron";

export function registerAuthHandlers(hiddenWindow: BrowserWindow) {
  ipcMain.handle("auth:is-authenticated", async (event) => {
    const senderURL = event.senderFrame?.url;
    const isTrusted =
      senderURL?.startsWith("file://") ||
      (is.dev && senderURL?.startsWith("http://localhost"));

    if (!isTrusted) {
      console.warn("Request from untrusted origin:", senderURL);
      return false;
    }

    if (!hiddenWindow || hiddenWindow.isDestroyed()) {
      console.warn("Hidden window is not available");
      return false;
    }

    const responseChannel = `auth:is-authenticated-response-${Date.now()}-${Math.random()}`;
    const timeoutMs = 3000;

    return new Promise((resolve) => {
      let resolved = false;

      const timeout = setTimeout(() => {
        if (!resolved) {
          resolved = true;
          resolve({ isAuthenticated: false }); // fallback sicuro
        }
      }, timeoutMs);

      ipcMain.once(responseChannel, (_, result) => {
        if (!resolved) {
          resolved = true;
          clearTimeout(timeout);
          resolve(result);
        }
      });

      hiddenWindow.webContents.send("get-auth-session", responseChannel);
    });
  });
}
