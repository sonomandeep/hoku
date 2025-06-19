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

export async function createEntry({
  content,
  deviceId,
}: {
  content: string;
  deviceId: number;
}) {
  const session = await supabase.auth.getSession();
  if (session.error || !session.data.session?.user) {
    return {
      data: null,
      error:
        session.error || new Error("An error occured while reading session."),
    };
  }

  const { data, error } = await supabase
    .from("clipboard_entries")
    .insert({
      content: content,
      user_id: session.data.session.user.id,
      device_id: deviceId,
    })
    .select();

  return { data, error };
}
