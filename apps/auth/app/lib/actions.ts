"use server";

import supabase from "./supabase";

export type SignInActionState = {
  email: string;
  error?: string;
};

export async function signUp(
  _prevState: SignInActionState,
  form: FormData,
): Promise<SignInActionState> {
  const email = form.get("email") as string;

  const { data, error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: "http://localhost:3000?status=success",
    },
  });

  console.log({ data, error });

  return { email };
}
