import { Main } from "@renderer/components/layout";
import useSystemStore from "@renderer/lib/store/system.store";
import { supabase } from "@renderer/lib/supabase";
import { LoaderCircleIcon } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export default function PreFlight() {
  const navigate = useNavigate();
  const deviceData = useSystemStore((state) => state.deviceData);
  const setDeviceData = useSystemStore((state) => state.setDeviceData);

  useEffect(() => {
    if (deviceData) {
      navigate("/entries");
    }
  }, [navigate, deviceData]);

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data, error }) => {
      if (!data.session || error) {
        if (error) console.error("Error fetching session", error);
        return navigate("/auth/sign-in");
      }

      if (!deviceData) {
        setDeviceData();
      }
    });
  }, [navigate, setDeviceData, deviceData]);

  return (
    <Main>
      <LoaderCircleIcon className="size-3.5 animate-spin" />
    </Main>
  );
}
