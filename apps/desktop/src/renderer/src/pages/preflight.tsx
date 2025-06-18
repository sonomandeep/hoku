import { supabase } from "@renderer/lib/supabase";
import { LoaderCircleIcon } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function PreFlight() {
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data, error }) => {
      console.log(data);
      if (!data.session || error) {
        if (error) console.error("Error fetching session", error);
        return navigate("/auth/sign-in");
      }

      return navigate("/entries");
    });
  }, [navigate]);

  return (
    <main className="h-screen w-full flex flex-col items-center justify-center bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <LoaderCircleIcon className="size-3.5 animate-spin" />
    </main>
  );
}
