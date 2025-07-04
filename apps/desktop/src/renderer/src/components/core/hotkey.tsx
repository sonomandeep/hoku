export function HotKey({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-neutral-400 inline-flex items-center gap-2 text-sm">
      {children}
    </div>
  );
}

export function Keys({ children }: { children: React.ReactNode }) {
  return <div className="inline-flex gap-1">{children}</div>;
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="flex items-center justify-center bg-neutral-800/60 min-w-6 h-6 px-1.5 text-xs rounded-md">
      {children}
    </kbd>
  );
}
