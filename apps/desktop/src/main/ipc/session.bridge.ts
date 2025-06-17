import { BrowserWindow, ipcMain } from "electron";

export function registerSessionBridge({
  tray,
  hidden,
}: {
  tray: BrowserWindow;
  hidden: BrowserWindow;
}) {
  ipcMain.on("request-session", () => {
    hidden?.webContents.send("get-session");
  });

  ipcMain.on("return-session", (_event, session) => {
    tray?.webContents.send("session-data", session);
  });
}
