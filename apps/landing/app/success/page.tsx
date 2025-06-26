import Image from "next/image";

export default function Page() {
  return (
    <main className="min-h-screen h-full w-full bg-neutral-950 flex flex-col items-center gap-8 justify-center overflow-hidden text-neutral-100 p-4 text-center text-sm sm:text-base">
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
          <h1 className="text-neutral-100 font-medium text-4xl sm:text-4xl">
            You&apos;re on the list! 🔥
          </h1>

          <p className="text-neutral-400">
            You just saved yourself from the endless loop of
            <br className="hidden sm:block" />
            copy-email-paste.&nbsp;
            <span className="font-medium text-neutral-100">
              Hoku will take it from here.
            </span>
          </p>
        </div>
      </div>
    </main>
  );
}
