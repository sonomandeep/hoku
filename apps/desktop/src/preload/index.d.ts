import { ElectronAPI } from "@electron-toolkit/preload";

declare global {
  interface Window {
    electron: ElectronAPI;
    api: {
      openExternal: (url: string) => void;
      onSignIn: (
        callback: (tokens: {
          access_token: string;
          refresh_token: string;
        }) => void,
      ) => void;
      hideTrayWindow: () => void;
    };
    auth: {
      isAuthenticated: () => Promise<{ isAuthenticated: boolean }>;
      onSessionCheckRequest: (
        callback: () => Promise<{ isAuthenticated: boolean }>,
      ) => void;
    };

    clipboard: {
      getEntries: () => Promise<any>;
      onNewClipboardEntry: (
        callback: (entry: { content: string; timestamp: number }) => void,
      ) => void;
    };
  }
}
