import { createEntry } from "@renderer/lib/services/entries.service";
import useClipboardStore from "@renderer/lib/store/clipboard.store";
import useSocketStore from "@renderer/lib/store/socket.store";
import useSystemStore from "@renderer/lib/store/system.store";
import { supabase } from "@renderer/lib/supabase";

import { useEffect } from "react";

export default function EntriesHandler() {
  const deviceData = useSystemStore((state) => state.deviceData);
  const entries = useClipboardStore((state) => state.entries);
  const socketStore = useSocketStore((state) => state);
  const saveEntry = useClipboardStore((state) => state.saveEntry);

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

      socketStore.sendJsonMessage(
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

  return null;
}
