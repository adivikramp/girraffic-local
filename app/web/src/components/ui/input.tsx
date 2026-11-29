import { cn } from "@utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

const inputVariants = cva(
  "w-full min-w-0 bg-clip-padding text-base outline-none transition-[color,box-shadow,background-color,transform] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:font-medium file:text-foreground file:text-sm placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        default:
          "rounded-3xl border border-transparent bg-input/50 px-3 py-1 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        outline:
          "rounded-2xl border-2 border-black bg-background px-3 py-1 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        shadow:
          "rounded-2xl border-2 border-black bg-white px-3 py-1 font-medium shadow-[3px_3px_0px_0px_#000] transition-all focus-visible:translate-x-0.75 focus-visible:translate-y-0.75 focus-visible:shadow-none",
      },
      size: {
        sm: "h-8",
        default: "h-9",
        lg: "h-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Input = ({
  className,
  type,
  variant = "default",
  size = "default",
  ...props
}: Omit<React.ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>) => {
  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      data-size={size}
      className={cn(inputVariants({ variant, size, className }))}
      {...props}
    />
  );
};

export { Input, inputVariants };
