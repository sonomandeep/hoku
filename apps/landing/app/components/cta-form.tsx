"use client";

import { ArrowRightIcon, LoaderCircleIcon } from "lucide-react";
import { Button } from "./button";
import { useActionState, useEffect } from "react";
import { joinWaitlistAction } from "../lib/actions";
import { useRouter } from "next/navigation";

export function CTAForm() {
  const router = useRouter();
  const [state, action, isPending] = useActionState(joinWaitlistAction, {
    data: { email: "" },
    error: null,
  });

  useEffect(() => {
    if (!!state.data.email && state.error === null) {
      router.push("/success");
    }
  }, [state]);

  return (
    <form action={action}>
      <div className="inline-flex items-center bg-neutral-900 border border-neutral-800 rounded-full p-1 sm:p-1.5">
        <input
          placeholder="Your email"
          defaultValue={state.data.email || ""}
          type="email"
          name="email"
          className="placeholder:text-neutral-500 font-normal px-4 outline-none text-neutral-100 w-full"
        />

        <Button className="gap-2.5" disabled={isPending} type="submit">
          <span>Join Waitlist</span>
          {isPending ? (
            <LoaderCircleIcon className="size-3.5 animate-spin" />
          ) : (
            <ArrowRightIcon className="size-3.5" />
          )}
        </Button>
      </div>

      {state.error?.email && (
        <div className="px-5 sm:mx-1 pt-2">
          <span className="text-red-500 text-left">{state.error.email}</span>
        </div>
      )}
    </form>
  );
}
