import { supabase } from "../supabase";

const SUPABASE_DUPLICATE_ERROR = "23505";

export async function createDevice({
  deviceId,
  userId,
  systemName,
}: {
  deviceId: string;
  userId: string;
  systemName: string;
}) {
  const { data, error } = await supabase
    .from("devices")
    .insert({ device_id: deviceId, system_name: systemName, user_id: userId })
    .select();

  if (error?.code && error.code === SUPABASE_DUPLICATE_ERROR) {
    return { data: null, error: null };
  }

  if (error) {
    console.error(error);
    return { data, error };
  }

  return { data: null, error: null };
}
