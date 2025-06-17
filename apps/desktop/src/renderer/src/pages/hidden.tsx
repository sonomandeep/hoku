import AuthContextProvider from "@renderer/lib/contexts/auth.context";
import { supabase } from "@renderer/lib/supabase";
import { useEffect } from "react";

export default function Hidden() {
  useEffect(() => {
    window.electron.ipcRenderer.on(
      "get-auth-session",
      async (event, responseChannel) => {
        const session = await supabase.auth.getClaims();
        window.electron.ipcRenderer.send(responseChannel, session);
      },
    );
  }, []);

  return (
    <AuthContextProvider>
      <div>hidden window</div>
    </AuthContextProvider>
  );
}
