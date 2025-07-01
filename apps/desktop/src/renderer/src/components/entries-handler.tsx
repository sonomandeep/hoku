import { createEntry } from "@renderer/lib/services/entries.service";
import useClipboardStore from "@renderer/lib/store/clipboard.store";
import useSystemStore from "@renderer/lib/store/system.store";
import { supabase } from "@renderer/lib/supabase";

import { useEffect } from "react";
import useWebSocket from "react-use-websocket";

export default function EntriesHandler() {
  const deviceData = useSystemStore((state) => state.deviceData);
  const entries = useClipboardStore((state) => state.entries);
  const saveEntry = useClipboardStore((state) => state.saveEntry);
  const socket = useWebSocket("ws://localhost:8080/ws", {
    share: true,
    onClose: () => {
      console.log("disconnesso");
    },
  });

  useEffect(() => {
    window.clipboard.onNewClipboardEntry(async (entry) => {
      if (
        entry.content.trim() === "" ||
        entry.content === entries.at(0)?.content
      ) {
        return;
      }

      if (!deviceData) {
        console.error("Device data cannot be undefined", deviceData);
        throw new Error("deviceData cannot be undefined");
      }

      const { data } = await supabase.auth.getSession();

      socket.sendMessage(
        JSON.stringify({
          name: "new-entry",
          data: {
            device: deviceData,
            entry,
            session: data.session,
          },
        }),
      );
    });
  }, []);

  useEffect(() => {
    console.log(socket.lastMessage);
  }, [socket.lastMessage]);

  return null;
}
