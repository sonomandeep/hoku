import { ElectronAPI } from "@electron-toolkit/preload";

declare global {
  interface Window {
    electron: ElectronAPI;
    env: {
      SYNC_ENGINE_URL: string;
    };
    api: {
      openExternal: (url: string) => void;
      onSignIn: (
        callback: (tokens: {
          access_token: string;
          refresh_token: string;
        }) => void,
      ) => void;
      hideTrayWindow: () => void;
      device: {
        getDeviceInfo: () => Promise<{ deviceId: string; systemName: string }>;
      };
    };
    clipboard: {
      onNewClipboardEntry: (
        callback: (entry: { content: string; timestamp: number }) => void,
      ) => void;
    };
  }
}
