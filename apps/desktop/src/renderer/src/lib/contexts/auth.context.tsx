/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router";

export type AuthState = {
  user: unknown | null;
  loading: boolean;
};

const defaultState: AuthState = {
  user: null,
  loading: true,
};

export const AuthContext = createContext<AuthState>(defaultState);

export default function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<unknown | null>(defaultState.user);
  const [loading, setLoading] = useState(defaultState.loading);
  const navigate = useNavigate();

  useEffect(() => {
    window.api.onSignIn(async ({ access_token, refresh_token }) => {
      const { data, error } = await supabase.auth.setSession({
        access_token,
        refresh_token,
      });

      if (error) {
        console.error("Error occured while saving session:", error);
      } else {
        console.log("Session successfully saved.", data);
      }
    });

    window.api.onSessionRequested(async () => {
      console.log(await supabase.auth.getSession());
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      navigate("/");
    }
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuthContext = () => useContext(AuthContext);
