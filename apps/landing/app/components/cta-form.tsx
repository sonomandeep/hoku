"use client";

import { ArrowRightIcon, LoaderCircleIcon } from "lucide-react";
import { Button } from "./button";
import { useState } from "react";

export function CTAForm() {
  const [isPending, setPending] = useState(false);

  return (
    <div className="inline-flex items-center bg-neutral-900 border border-neutral-800 rounded-full p-1 sm:p-1.5">
      <input
        placeholder="Your email"
        type="email"
        name="email"
        className="placeholder:text-neutral-500 font-normal px-4 outline-none text-neutral-100 w-full"
      />

      <Button className="gap-2.5" disabled={isPending}>
        <span>Join Waitlist</span>
        {isPending ? (
          <LoaderCircleIcon className="size-3.5 animate-spin" />
        ) : (
          <ArrowRightIcon className="size-3.5" />
        )}
      </Button>
    </div>
  );
}
