import { electronApp, is, optimizer } from "@electron-toolkit/utils";
import {
  BrowserWindow,
  Tray,
  app,
  globalShortcut,
  ipcMain,
  nativeImage,
  shell,
  screen,
} from "electron";
import { clipboard } from "electron/common";
import os from "node:os";
import { join, resolve } from "path";
import icon from "../../resources/icon.png?asset";
import trayIcon from "../../resources/tray.png?asset";
import { getDeviceData } from "./services/system.service";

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

function handleDeepLink(url: string) {
  const rawHash = new URL(url).hash; // es. "#access_token=..."
  const params = new URLSearchParams(rawHash.slice(1)); // rimuove il #

  const access_token = params.get("access_token");
  const refresh_token = params.get("refresh_token");

  if (access_token && refresh_token) {
    mainWindow?.webContents.send("auth:session", {
      access_token,
      refresh_token,
    });
  }
}

app.on("open-url", (_event, url) => {
  handleDeepLink(url);
});

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on("second-instance", (event, commands, workingDir) => {
    handleDeepLink(commands.pop() as string);
  });
}

let lastContent = clipboard.readText();

setInterval(() => {
  const currentContent = clipboard.readText();

  if (currentContent && currentContent !== lastContent) {
    lastContent = currentContent;

    mainWindow?.webContents.send("clipboard:new-entry", {
      content: currentContent,
      timestamp: Date.now(),
    });
  }
}, 250);

let tray: Tray | null = null;
let mainWindow: BrowserWindow | null = null;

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

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  // Set app user model id for windows
  electronApp.setAppUserModelId("com.electron");

  app.dock?.hide();

  // Handle device data
  const data = getDeviceData();
  ipcMain.handle("device:get-info", async () => {
    return { deviceId: data.id, systemName: os.hostname() };
  });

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

  createWindow();
  mainWindow?.setVisibleOnAllWorkspaces(true);

  if (is.dev) {
    mainWindow?.webContents.openDevTools({ mode: "detach" });
  }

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
  if (mainWindow?.isVisible()) {
    mainWindow.hide();
  } else {
    mainWindow?.show();
  }

  positionAndShowTrayWindow();
}

function positionAndShowTrayWindow() {
  if (!mainWindow || !tray) return;

  const trayBounds = tray.getBounds();
  const windowBounds = mainWindow.getBounds();
  const primaryDisplay = screen.getPrimaryDisplay();
  const taskbarPosition = getTaskbarPosition(trayBounds, primaryDisplay);

  const x = Math.round(
    trayBounds.x + trayBounds.width / 2 - windowBounds.width / 2,
  );

  let y;
  switch (taskbarPosition) {
    case "bottom":
      y = Math.round(trayBounds.y - windowBounds.height - 4);
      break;
    case "top":
      y = Math.round(trayBounds.y + trayBounds.height + 4);
      break;
    case "left":
    case "right":
      y = Math.round(
        trayBounds.y + trayBounds.height / 2 - windowBounds.height / 2,
      );
      break;
    default:
      y = Math.round(trayBounds.y - windowBounds.height - 4);
  }

  mainWindow.setPosition(x, y, false);
  mainWindow.show();
  mainWindow.focus();
}

function getTaskbarPosition(
  trayBounds: Electron.Rectangle,
  display: Electron.Display,
) {
  const { width, height } = display.workAreaSize;

  if (trayBounds.y >= height - trayBounds.height) return "bottom";
  if (trayBounds.y <= 0) return "top";
  if (trayBounds.x <= 0) return "left";
  if (trayBounds.x >= width - trayBounds.width) return "right";

  return "bottom"; // fallback
}
