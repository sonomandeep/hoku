"use client";

import { useEffect } from "react";

export default function Page() {
  useEffect(() => {
    // handle navigation to client
    // pass data from window.location.hash.substring(1)
  }, []);

  return (
    <main className="h-screen w-full flex items-center justify-center">
      Sign in successful.
    </main>
  );
}
