import AuthContextProvider from "@renderer/lib/contexts/auth.context";
import { getEntries } from "@renderer/lib/services/entires.service";
import { supabase } from "@renderer/lib/supabase";
import { useEffect, useState } from "react";

export default function Hidden() {
  const [entries, setEntries] = useState<Array<any>>([]);

  useEffect(() => {
    getEntries().then((data) => {
      console.log(data);
      setEntries([...data]);
    });

    window.auth.onSessionCheckRequest(async () => {
      const { data, error } = await supabase.auth.getSession();
      const isAuthenticated = !!data.session?.user && !error;

      return { isAuthenticated };
    });

    window.electron.ipcRenderer.on(
      "clipboard:get-all",
      async (_event, responseChannel) => {
        window.electron.ipcRenderer.send(responseChannel, entries);
      },
    );

    window.clipboard.onNewClipboardEntry(async (entry) => {
      const user = await supabase.auth.getUser();

      if (!user.data || user.error) {
        throw new Error("error fetching user");
      }

      const { data, error } = await supabase.from("clipboard_entries").insert([
        {
          content: entry.content,
          user_id: user.data.user.id,
          device_id: 1, // make dynamic
        },
      ]);

      // console.log(data, error);
    });

    return () => {
      console.log("unmounted");
    };
  }, []);

  useEffect(() => {
    console.log("entries updated", entries);
  }, [entries]);

  return (
    <AuthContextProvider>
      <div>hidden window</div>
    </AuthContextProvider>
  );
}
