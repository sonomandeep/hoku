import { Main } from "@renderer/components/layout";
import { createDevice } from "@renderer/lib/services/system.service";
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

      window.api.device.getDeviceInfo().then(async (device) => {
        const deviceResponse = await createDevice({
          ...device,
          userId: data.session.user.id,
        });

        console.log({ deviceResponse });

        if (deviceResponse.data === null && deviceResponse.error === null) {
          navigate("/entries");
        }

        // TODO: handle createDevice error
        throw new Error("Handle createDevice error.");
      });
    });
  }, [navigate]);

  return (
    <Main>
      <LoaderCircleIcon className="size-3.5 animate-spin" />
    </Main>
  );
}
