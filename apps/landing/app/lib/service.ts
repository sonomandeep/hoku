"use server";

import { Resend } from "resend";
import { EmailTemplate } from "./emails/email-template";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function joinWaitlist(): Promise<unknown> {
  const { data, error } = await resend.emails.send({
    from: "Acme <mando@updates.tryhoku.com>",
    to: ["delivered@resend.dev"],
    subject: "Hello world",
    text: "Hello World!",
    react: await EmailTemplate({ firstName: "John" }),
  });

  console.log(data, error);

  return null;
}
