import { createEntry } from "@renderer/lib/services/entries.service";
import { supabase } from "@renderer/lib/supabase";

import { useEffect } from "react";

export default function EntriesHandler() {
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

      console.log({ data, error });
    });
  }, []);

  return null;
}
