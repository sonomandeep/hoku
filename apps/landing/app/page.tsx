import Image from "next/image";
import { CTAForm } from "./components";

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
        <CTAForm />

        <span className="text-neutral-500 text-xs sm:text-sm">
          If you’ve ever emailed yourself a link — this is for you.
        </span>
      </div>
    </main>
  );
}
