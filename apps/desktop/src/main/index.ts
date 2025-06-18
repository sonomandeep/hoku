import { electronApp, is, optimizer } from "@electron-toolkit/utils";
import {
  BrowserWindow,
  Tray,
  app,
  globalShortcut,
  ipcMain,
  nativeImage,
  shell,
} from "electron";
import { join, resolve } from "path";
import icon from "../../resources/icon.png?asset";
import trayIcon from "../../resources/tray.png?asset";
import { clipboard } from "electron/common";
import { registerAuthHandlers } from "./ipc/auth";

// Setup deeplinks
if (process.defaultApp) {
  if (process.argv.length >= 2) {
    app.setAsDefaultProtocolClient("hoku-clipboard", process.execPath, [
      resolve(process.argv[1]),
    ]);
  }
} else {
  app.setAsDefaultProtocolClient("hoku-clipboard");
}

let lastContent = clipboard.readText();

setInterval(() => {
  const currentContent = clipboard.readText();

  if (currentContent && currentContent !== lastContent) {
    lastContent = currentContent;

    hiddenWindow?.webContents.send("clipboard:new-entry", {
      content: currentContent,
      timestamp: Date.now(),
    });
  }
}, 250);

let tray: Tray | null = null;
let mainWindow: BrowserWindow | null = null;
let hiddenWindow: BrowserWindow | null = null;

function createWindow(): void {
  // Create the browser window.
  mainWindow = new BrowserWindow({
    width: 360,
    height: 0,
    show: false,
    frame: false,
    resizable: false,
    transparent: true,
    skipTaskbar: true,
    alwaysOnTop: true,
    vibrancy: "fullscreen-ui",
    ...(process.platform === "linux" ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      sandbox: false,
    },
  });

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url);
    return { action: "deny" };
  });

  // HMR for renderer base on electron-vite cli.
  // Load the remote URL for development or the local html file for production.
  if (is.dev && process.env["ELECTRON_RENDERER_URL"]) {
    mainWindow.loadURL(process.env["ELECTRON_RENDERER_URL"]);
  } else {
    mainWindow.loadFile(join(__dirname, "../renderer/index.html"));
  }

  mainWindow.on("blur", () => {
    mainWindow?.hide();
  });

  mainWindow.once("ready-to-show", () => {
    mainWindow?.setSize(360, 456);
  });
}

function createHiddenWindow() {
  hiddenWindow = new BrowserWindow({
    show: false,
    width: 0,
    height: 0,
    webPreferences: {
      preload: join(__dirname, "../preload/index.js"),
      sandbox: false,
    },
  });

  if (is.dev && process.env["ELECTRON_RENDERER_URL"]) {
    hiddenWindow.loadURL(`${process.env["ELECTRON_RENDERER_URL"]}/#/hidden`);
  } else {
    hiddenWindow.loadFile(join(__dirname, "../renderer/index.html"), {
      hash: "hidden",
    });
  }

  registerAuthHandlers(hiddenWindow);
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId("com.electron");

  app.dock?.hide();

  // Default open or close DevTools by F12 in development
  // and ignore CommandOrControl + R in production.
  // see https://github.com/alex8088/electron-toolkit/tree/master/packages/utils
  app.on("browser-window-created", (_, window) => {
    optimizer.watchWindowShortcuts(window);
  });

  globalShortcut.register("CommandOrControl+Shift+V", () => {
    toggleTrayWindow();
  });

  ipcMain.on("hide-tray", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.hide();
    }
  });

  createHiddenWindow();
  createWindow();

  if (is.dev) {
    // mainWindow?.webContents.openDevTools({ mode: "detach" });
    hiddenWindow?.webContents.openDevTools({ mode: "detach" });
  }

  ipcMain.handle("clipboard:get-entries", async () => {
    const responseChannel = `clipboard:response-${Date.now()}`;

    return new Promise((resolve) => {
      ipcMain.once(responseChannel, (_event, entries) => {
        resolve(entries);
      });

      hiddenWindow?.webContents.send("clipboard:get-all", responseChannel);
    });
  });

  const icon = nativeImage.createFromPath(trayIcon);
  tray = new Tray(icon);
  tray.setToolTip("Hoku Clipboard");
  tray.on("click", toggleTrayWindow);

  app.on("activate", function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("open-url", (event, url) => {
  const rawHash = new URL(url).hash; // es. "#access_token=..."
  const params = new URLSearchParams(rawHash.slice(1)); // rimuove il #

  const access_token = params.get("access_token");
  const refresh_token = params.get("refresh_token");

  if (access_token && refresh_token) {
    hiddenWindow?.webContents.send("auth:session", {
      access_token,
      refresh_token,
    });
  }
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});

app.on("will-quit", () => {
  globalShortcut.unregisterAll();
});

// In this file you can include the rest of your app's specific main process
// code. You can also put them in separate files and require them here.

function toggleTrayWindow(): void {
  if (mainWindow) {
    mainWindow.close();
    mainWindow = null;
  }

  createWindow();
  positionAndShowTrayWindow();
}

function positionAndShowTrayWindow(): void {
  if (!mainWindow || !tray) return;

  const trayBounds = tray.getBounds();
  const windowBounds = mainWindow.getBounds();

  const x = Math.round(
    trayBounds.x + trayBounds.width / 2 - windowBounds.width / 2,
  );
  const y = Math.round(trayBounds.y + trayBounds.height + 4);

  mainWindow.setPosition(x, y, false);
  mainWindow.show();
  mainWindow.focus();
}
