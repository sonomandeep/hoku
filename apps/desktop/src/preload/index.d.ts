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
      requestSession: () => void;
      onSessionRequested: (callback: () => void) => void;
      sendSession: (tokens: {
        access_token: string;
        refresh_token: string;
      }) => void;
    };
  }
}
