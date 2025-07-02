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
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL as string}/auth/success`,
    },
  });

  console.log({ data, error });

  return { email };
}
