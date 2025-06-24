import { joinWaitlist } from "./service";

export async function joinWaitlistAction(_prev: unknown, form: FormData) {
  const email = form.get("email") as string;

  if (!email) {
    return { data: { email }, error: { email: "Invalid email." } };
  }

  await joinWaitlist();

  return { data: { email }, error: null };
}
