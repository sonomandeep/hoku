"use client";

import { useActionState } from "react";
import { signUp } from "./lib/actions";

export default function Home() {
  const [state, action, isPending] = useActionState(signUp, {
    email: "",
  });

  return (
    <main className="h-screen w-full flex items-center justify-center">
      <div className="flex flex-col gap-4 bg-neutral-50 border border-neutral-100 p-8 rounded-xl">
        <h1 className="font-semibold text-xl">Sign Up/In</h1>

        <form action={action} className="flex flex-col gap-2.5">
          <input
            placeholder="example@email.com"
            name="email"
            type="email"
            defaultValue={state.email}
            className="py-2 px-4 border border-neutral-200 rounded-lg"
          />

          <button
            type="submit"
            className="bg-neutral-900 text-neutral-100 p-2 rounded-lg"
          >
            {isPending ? "Loading..." : "Continue with email"}
          </button>
        </form>
      </div>
    </main>
  );
}
