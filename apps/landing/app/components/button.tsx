import { cn } from "@hoku/ui";

export type Props = {} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className, ...props }: Props) {
  return (
    <button
      className={cn(
        "inline-flex items-center gap-2 text-nowrap bg-neutral-100 text-neutral-900 py-2 px-4 rounded-full text-sm sm:text-base font-medium transition-colors cursor-pointer active:bg-neutral-200 hover:bg-neutral-300 disabled:bg-neutral-300 disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}
