import { useEffect, useRef } from "react";
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid";
import { HotKey, Kbd, Keys } from "./core";
import { CommandIcon } from "lucide-react";

export default function Header() {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      ref.current?.focus();
    }, 100);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="w-full relative inline-flex items-center border-b border-b-neutral-100/5 px-4">
      <MagnifyingGlassIcon className="absolute left-4 size-4 text-neutral-400" />
      <input
        ref={ref}
        placeholder="Search your clipboard..."
        className="w-full px-4 py-3 pl-6 placeholder:text-neutral-400 outline-none ring-0"
      />

      <div>
        <HotKey>
          <Keys>
            <Kbd>
              <CommandIcon className="size-3.5" />
            </Kbd>

            <Kbd>
              <span>K</span>
            </Kbd>
          </Keys>
        </HotKey>
      </div>
    </section>
  );
}
