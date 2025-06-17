import AuthContextProvider from "@renderer/lib/contexts/auth.context";
import { supabase } from "@renderer/lib/supabase";
import { useEffect } from "react";

export default function Hidden() {
  useEffect(() => {
    window.auth.onSessionCheckRequest(async () => {
      const { data, error } = await supabase.auth.getSession();
      const isAuthenticated = !!data.session?.user && !error;

      return { isAuthenticated };
    });
  }, []);

  return (
    <AuthContextProvider>
      <div>hidden window</div>
    </AuthContextProvider>
  );
}
