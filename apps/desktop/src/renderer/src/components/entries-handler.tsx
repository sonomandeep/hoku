import { createEntry } from "@renderer/lib/services/entries.service";
import useClipboardStore from "@renderer/lib/store/clipboard.store";
import useSystemStore from "@renderer/lib/store/system.store";

import { useEffect } from "react";

export default function EntriesHandler() {
  const deviceData = useSystemStore((state) => state.deviceData);
  const entries = useClipboardStore((state) => state.entries);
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

      const { data, error } = await createEntry({
        content: entry.content,
        deviceId: deviceData.id,
      });

      if (error || !data || !data.at(0)) {
        console.error(error);
        throw new Error(error?.message || "Error saving entry");
      }

      saveEntry(data.at(0)!);
    });
  }, []);

  return null;
}
