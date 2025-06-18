import { supabase } from "../supabase";

export async function getEntries() {
  const { data, error } = await supabase.from("clipboard_entries").select("*");

  if (error) {
    console.error({ message: "Error fetching entries from supabase", error });

    return [];
  }

  return data;
}
