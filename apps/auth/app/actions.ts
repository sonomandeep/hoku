"use server";

export type SignInActionState = {
  email: string;
  error?: string;
};

export async function signUp(
  _prevState: SignInActionState,
  form: FormData,
): Promise<SignInActionState> {
  const email = form.get("email") as string;

  return { email };
}
