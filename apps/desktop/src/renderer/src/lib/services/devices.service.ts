import { supabase } from "../supabase";

export async function getDevices() {
  const { data, error } = await supabase.from("devices").select("*");

  if (error) {
    console.error({ message: "Error fetching devices from supabase", error });

    return [];
  }

  return data;
}
