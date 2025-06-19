import { Main } from "@renderer/components/layout";
import { supabase } from "@renderer/lib/supabase";
import { LoaderCircleIcon } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function PreFlight() {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      if (!data.session || error) {
        if (error) console.error("Error fetching session", error);
        return navigate("/auth/sign-in");
      }

      return navigate("/entries");
    });
  }, [navigate]);

  return (
    <Main>
      <LoaderCircleIcon className="size-3.5 animate-spin" />
    </Main>
  );
}
