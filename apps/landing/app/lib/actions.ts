import { joinWaitlist } from "./service";

export async function joinWaitlistAction(_prev: unknown, form: FormData) {
  const email = form.get("email") as string;

  if (!email) {
    return { data: { email }, error: { email: "Invalid email." } };
  }

  const { error } = await joinWaitlist({ email });

  if (error) {
    console.error(error);
    return {
      data: { email },
      error: { email: "An error occured, please try again later." },
    };
  }

  return { data: { email }, error: null };
}
