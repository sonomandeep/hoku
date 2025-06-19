import { supabase } from "@renderer/lib/supabase";

export default function Footer() {
  return (
    <section className="w-full inline-flex justify-between items-center px-4 py-2 border-t border-t-neutral-100/5">
      <div
        onClick={() => {
          supabase.auth.signOut();
        }}
        className="size-8 cursor-pointer rounded-full bg-neutral-600 flex items-center justify-center text-xs font-medium"
      >
        BH
      </div>

      <span className="text-neutral-400">Quit Hoku</span>
    </section>
  );
}
