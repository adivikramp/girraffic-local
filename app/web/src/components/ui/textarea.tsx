import { cn } from "@utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";

const textareaVariants = cva(
  "field-sizing-content w-full text-base outline-none transition-[color,box-shadow,background-color,transform] placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40",
  {
    variants: {
      variant: {
        default:
          "rounded-2xl border border-transparent bg-input/50 px-3 py-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        outline:
          "rounded-2xl border-2 border-black bg-background px-3 py-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30",
        shadow:
          "border-2 border-black bg-white px-3 py-2 font-medium shadow-[3px_3px_0px_0px_#000] transition-all focus-visible:translate-x-0.75 focus-visible:translate-y-0.75 focus-visible:shadow-none",
      },
      size: {
        sm: "min-h-12",
        default: "min-h-16",
        lg: "min-h-24",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Textarea = ({
  className,
  variant = "default",
  size = "default",
  ...props
}: Omit<React.ComponentProps<"textarea">, "size"> &
  VariantProps<typeof textareaVariants>) => {
  return (
    <textarea
      data-slot="textarea"
      data-variant={variant}
      data-size={size}
      className={cn(textareaVariants({ variant, size, className }))}
      {...props}
    />
  );
};

export { Textarea, textareaVariants };
