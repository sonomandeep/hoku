import { ArrowRightIcon } from "lucide-react";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen h-full w-full bg-neutral-950 flex flex-col items-center gap-8 justify-center overflow-hidden p-4 text-center text-sm sm:text-base">
      <div className="flex flex-col items-center gap-6 sm:max-w-md">
        <Image
          width={40}
          height={40}
          src="/logo_dark.svg"
          alt="Hoku Logo"
          className="sm:hidden"
        />

        <Image
          width={48}
          height={48}
          src="/logo_dark.svg"
          alt="Hoku Logo"
          className="hidden sm:block"
        />

        <div className="flex flex-col gap-2 sm:gap-3.5">
          <h1 className="text-neutral-100 font-medium text-4xl sm:text-5xl">
            Copy here.
            <br />
            Paste anywhere.
          </h1>

          <p className="text-neutral-400">
            Keep your clipboard in sync across Mac, Windows,
            <br className="hidden sm:block" />
            Linux and mobile — in real time, with zero setup.
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:gap-3 w-full sm:max-w-md">
        <div className="inline-flex items-center bg-neutral-900 border border-neutral-800 rounded-full p-1 sm:p-1.5">
          <input
            placeholder="Your email"
            type="email"
            name="email"
            className="placeholder:text-neutral-500 font-normal px-4 outline-none text-neutral-100 w-full"
          />

          <div className="flex flex-col gap-4">
            <button className="inline-flex items-center gap-2 text-nowrap bg-neutral-100 text-neutral-900 py-2 px-4 rounded-full text-sm sm:text-base font-medium">
              Join Waitlist <ArrowRightIcon className="size-3.5" />
            </button>
          </div>
        </div>

        <span className="text-neutral-500 text-xs sm:text-sm">
          If you’ve ever emailed yourself a link — this is for you.
        </span>
      </div>
    </main>
  );
}
