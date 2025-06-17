import { useEffect } from "react";

export default function SignIn() {
  useEffect(() => {
    window.api.requestSession();
  }, []);

  return (
    <main className="h-screen w-full flex flex-col items-center justify-center bg-neutral-100/50 dark:bg-neutral-900/50 text-neutral-900 dark:text-neutral-100">
      <h2>Sign in to continue</h2>

      <button
        onClick={() => {
          window.api.openExternal(import.meta.env.VITE_AUTH_URL);
        }}
      >
        Sign In
      </button>
    </main>
  );
}
