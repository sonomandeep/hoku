import useClipboardStore from "@renderer/lib/store/clipboard.store";
import useSocketStore from "@renderer/lib/store/socket.store";
import { supabase } from "@renderer/lib/supabase";
import { useEffect, useState } from "react";
import useWebSocket from "react-use-websocket";

export default function SocketHandler() {
  const socketStore = useSocketStore((state) => state);
  const [socketUrl, setSocketUrl] = useState<string | null>(null);
  const saveEntry = useClipboardStore((state) => state.saveEntry);

  useEffect(() => {
    const getTokenAndConnect = async () => {
      const { data, error } = await supabase.auth.getSession();
      const token = data?.session?.access_token;

      if (error) {
        console.error(error);
      }

      if (token) {
        setSocketUrl(`${window.env.SYNC_ENGINE_URL}?token=${token}`);
      }
    };

    getTokenAndConnect();

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.access_token) {
          setSocketUrl(
            `${window.env.SYNC_ENGINE_URL}?token=${session.access_token}`,
          );
        }
      },
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const { sendJsonMessage } = useWebSocket(socketUrl, {
    share: true,
    onOpen: () => {
      console.log({ message: "connection opened" });
    },
    onMessage: (event) => {
      const entry = JSON.parse(event.data);
      saveEntry(entry);
    },
    onError: () => {
      console.log("Error");
    },
    onClose: () => {
      console.log({ message: "connection closed" });
    },
  });

  useEffect(() => {
    if (socketStore && sendJsonMessage) {
      socketStore.setSendJsonMessage(sendJsonMessage);
    }
  }, [sendJsonMessage]);

  return null;
}
