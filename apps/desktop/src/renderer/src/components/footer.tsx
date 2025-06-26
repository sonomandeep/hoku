import { supabase } from "@renderer/lib/supabase";
import {
  ArrowBigUpIcon,
  CornerDownLeft,
  CornerDownLeftIcon,
} from "lucide-react";

export default function Footer() {
  return (
    <section className="w-full inline-flex justify-between items-center px-4 py-2 border-t border-t-neutral-100/5">
      <div
        onClick={() => {
          supabase.auth.signOut();
        }}
        className="size-8 cursor-pointer rounded-full bg-neutral-800/60 flex items-center justify-center text-xs font-medium"
      >
        BH
      </div>

      <div className="inline-flex items-center gap-3">
        <HotKey>
          <span>Copy</span>

          <Keys>
            <Kbd>
              <CornerDownLeft className="size-3" />
            </Kbd>
          </Keys>
        </HotKey>

        <div className="w-px h-3.5 bg-neutral-800" />

        <HotKey>
          <span>Details</span>

          <Keys>
            <Kbd>
              <ArrowBigUpIcon className="size-3.5" />
            </Kbd>

            <Kbd>
              <CornerDownLeftIcon className="size-3" />
            </Kbd>
          </Keys>
        </HotKey>
      </div>
    </section>
  );
}

function HotKey({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-neutral-400 inline-flex items-center gap-2 text-sm">
      {children}
    </div>
  );
}

function Keys({ children }: { children: React.ReactNode }) {
  return <div className="inline-flex gap-1">{children}</div>;
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="flex items-center justify-center bg-neutral-800/60 min-w-6 h-6 px-1.5 text-xs rounded-md">
      {children}
    </kbd>
  );
}
