import { supabase } from "../supabase";

export async function getUserId() {
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    console.error({ message: "Error getting user.", error });

    return { data: null, error };
  }

  return { data: data.user.id, error: null };
}
