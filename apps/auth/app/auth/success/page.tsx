"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Page() {
  const router = useRouter();

  useEffect(() => {
    router.push(
      `hoku-clipboard://auth/sign-in#${window.location.hash.substring(1)}`,
    );
  }, [router]);

  return (
    <main className="h-screen w-full flex items-center justify-center">
      Sign in successful.
    </main>
  );
}
