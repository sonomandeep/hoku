import useSocketStore from "@renderer/lib/store/socket.store";
import { supabase } from "@renderer/lib/supabase";
import { useEffect, useState } from "react";
import useWebSocket from "react-use-websocket";

export default function SocketHandler() {
  const socketStore = useSocketStore((state) => state);
  const [socketUrl, setSocketUrl] = useState<string | null>(null);

  useEffect(() => {
    const getTokenAndConnect = async () => {
      const { data, error } = await supabase.auth.getSession();
      const token = data?.session?.access_token;

      if (token) {
        setSocketUrl(`ws://localhost:8080/ws?token=${token}`);
      }
    };

    getTokenAndConnect();

    const { data: listener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        // Quando Supabase refresha la sessione, aggiorna l’URL con nuovo token
        if (session?.access_token) {
          setSocketUrl(`ws://localhost:8080/ws?token=${session.access_token}`);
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
