import { createEntry } from "@renderer/lib/services/entries.service";
import useClipboardStore from "@renderer/lib/store/clipboard.store";
import { supabase } from "@renderer/lib/supabase";

import { useEffect } from "react";

export default function EntriesHandler() {
  const saveEntry = useClipboardStore((state) => state.saveEntry);

  useEffect(() => {
    window.clipboard.onNewClipboardEntry(async (entry) => {
      const user = await supabase.auth.getUser();

      if (!user.data || user.error) {
        throw new Error("error fetching user");
      }

      const { data, error } = await createEntry({
        content: entry.content,
        deviceId: 1,
      });

      if (error || !data || !data.at(0)) {
        throw new Error(error?.message || "Error saving entry");
      }

      saveEntry(data.at(0)!);
    });
  }, []);

  return null;
}
