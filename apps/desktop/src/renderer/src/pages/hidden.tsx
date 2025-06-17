import AuthContextProvider from "@renderer/lib/contexts/auth.context";
import { supabase } from "@renderer/lib/supabase";
import { useEffect } from "react";

export default function Hidden() {
  useEffect(() => {
    window.electron.ipcRenderer.on(
      "get-auth-session",
      async (_event, responseChannel) => {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error(error);
          window.electron.ipcRenderer.send(responseChannel, {
            isAuthenticated: false,
          });
        }

        window.electron.ipcRenderer.send(responseChannel, {
          isAuthenticated: !!data.session?.user,
        });
      },
    );
  }, []);

  return (
    <AuthContextProvider>
      <div>hidden window</div>
    </AuthContextProvider>
  );
}
