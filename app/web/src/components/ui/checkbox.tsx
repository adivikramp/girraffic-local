"use client";

import { cn } from "@utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { Check } from "lucide-react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";
import type * as React from "react";

const checkboxVariants = cva(
  "peer flex shrink-0 cursor-pointer items-center justify-center outline-none transition-all focus-visible:ring-3 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-white",
  {
    variants: {
      variant: {
        default:
          "rounded-md border border-input bg-input/50 data-[state=checked]:border-primary",
        outline: "rounded-md border-2 border-black bg-white",
        shadow:
          "rounded-md border-2 border-black bg-white shadow-[2px_2px_0px_0px_#000] transition-all data-[state=checked]:translate-x-[2px] data-[state=checked]:translate-y-[2px] data-[state=checked]:shadow-none",
      },
      size: {
        sm: "size-4 [&_svg]:size-3",
        default: "size-5 [&_svg]:size-3.5",
        lg: "size-6 [&_svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const Checkbox = ({
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root> &
  VariantProps<typeof checkboxVariants>) => {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      data-variant={variant}
      data-size={size}
      className={cn(checkboxVariants({ variant, size, className }))}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center text-current">
        <Check strokeWidth={3} />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
};

export { Checkbox, checkboxVariants };
