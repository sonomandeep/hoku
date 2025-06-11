import { cn } from "@/lib/utils";
import { Input as HeadlessInput } from "@headlessui/react";
import { cva, type VariantProps } from "class-variance-authority";

const inputVariants = cva(
  "border border-neutral-800 bg-neutral-900/0 rounded-lg w-full px-4 py-2 font-normal outline-none ring-0",
  {
    variants: {
      variant: {
        default: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Input({ className, variant, children, ...props }: InputProps) {
  return (
    <HeadlessInput
      className={cn(inputVariants({ variant, className }))}
      {...props}
    />
  );
}
