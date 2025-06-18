import { supabase } from "@renderer/lib/supabase";

import { useEffect } from "react";

export default function EntriesHandler() {
  useEffect(() => {
    window.clipboard.onNewClipboardEntry(async (entry) => {
      const user = await supabase.auth.getUser();

      if (!user.data || user.error) {
        throw new Error("error fetching user");
      }

      await supabase.from("clipboard_entries").insert([
        {
          content: entry.content,
          user_id: user.data.user.id,
          device_id: 1, // make dynamic
        },
      ]);
    });
  }, []);

  return null;
}
