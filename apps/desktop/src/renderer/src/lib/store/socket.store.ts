import type { SendJsonMessage } from "react-use-websocket/dist/lib/types";
import { create } from "zustand";

type SocketState = {
  sendJsonMessage: SendJsonMessage | null;
  setSendJsonMessage: (sendJsonMessage: SendJsonMessage | null) => void;
};

const useSocketStore = create<SocketState>((set) => ({
  sendJsonMessage: null,
  setSendJsonMessage: (sendJsonMessage) => set({ sendJsonMessage }),
}));

export default useSocketStore;
