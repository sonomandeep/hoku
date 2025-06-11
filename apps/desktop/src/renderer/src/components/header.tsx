import { useEffect, useRef } from "react";

export default function Header() {
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timeout = setTimeout(() => {
      ref.current?.focus();
    }, 100); // Aggiungi un piccolo delay se necessario

    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="border-b border-b-neutral-100/5">
      <input
        ref={ref}
        placeholder="Search your clipboard..."
        className="w-full p-4 placeholder:text-neutral-400 outline-none ring-0"
      />
    </section>
  );
}
