"use server";

import { Resend } from "resend";
import { EmailTemplate } from "./emails/email-template";

const resend = new Resend(process.env.RESEND_API_KEY);
const AUDIENCE_ID = "a2cab7e1-1ce5-4429-8885-cfef995b08d4";

export async function joinWaitlist({ email }: { email: string }) {
  const create = await resend.contacts.create({
    email,
    unsubscribed: false,
    audienceId: AUDIENCE_ID,
  });

  if (create.error) {
    console.error("Error while creating contact", create);
    return { error: create.error };
  }

  const send = await resend.emails.send({
    from: "Mando <mando@updates.tryhoku.com>",
    to: [email],
    subject: "Hello world",
    text: "Hello World!",
    react: await EmailTemplate({ firstName: email }),
  });

  if (send.error) {
    console.error("Error while sending welcome email", send);
    return { error: send.error };
  }

  return { error: null };
}
