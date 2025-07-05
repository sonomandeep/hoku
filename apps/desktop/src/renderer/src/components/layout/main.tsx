import { cn } from "@renderer/lib/utils";

type Props = {} & React.DialogHTMLAttributes<HTMLDivElement>;

export default function Main({ children, className, ...props }: Props) {
  return (
    <div
      className={cn(
        "h-screen w-full flex flex-col gap-8 items-center justify-center bg-neutral-100/50 dark:bg-neutral-950/60 text-neutral-900 dark:text-neutral-100",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
