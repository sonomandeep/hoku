import { supabase } from "../supabase";

export async function getEntries() {
  const { data, error } = await supabase
    .from("clipboard_entries")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(20);

  if (error) {
    console.error({ message: "Error fetching entries from supabase", error });

    return [];
  }

  return data;
}
