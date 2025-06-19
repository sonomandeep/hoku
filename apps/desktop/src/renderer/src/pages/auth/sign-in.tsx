import { CornerDownLeftIcon } from "lucide-react";
import logo from "../../assets/logo.png";

export default function SignIn() {
  return (
    <main className="h-screen w-full flex flex-col gap-8 items-center justify-center bg-neutral-100/50 dark:bg-neutral-950/80 text-neutral-900 dark:text-neutral-100">
      <div className="inline-flex items-center gap-2">
        <img alt="Hoku Logo" src={logo} className="h-8" />

        <h1 className="text-2xl font-font">Hoku</h1>
      </div>

      <div className="flex flex-col justify-center gap-4">
        <p className="text-center">
          Welcome back 👋
          <br />
          Sign in to sync your clipboard.
        </p>

        <div className="flex items-center justify-center text-neutral-400">
          <button
            onClick={() => {
              window.api.openExternal(import.meta.env.VITE_AUTH_URL);
            }}
            className="inline-flex items-center gap-2.5 bg-neutral-800 hover:bg-neutral-700 outline-none ring-none cursor-pointer transition-colors px-3.5 py-1.5 focus-within:text-neutral-100 rounded-lg"
          >
            Sign In <CornerDownLeftIcon className="size-3.5" />
          </button>
        </div>
      </div>
    </main>
  );
}
