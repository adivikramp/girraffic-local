"use client";

import { cn } from "@utils/cn";
import { cva, type VariantProps } from "class-variance-authority";
import { Label as LabelPrimitive } from "radix-ui";
import type * as React from "react";

const labelVariants = cva(
  "flex select-none items-center gap-2 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50",
  {
    variants: {
      variant: {
        default: "font-medium text-sm",
        muted: "font-medium text-muted-foreground text-sm",
        caps: "font-semibold text-muted-foreground text-xs uppercase tracking-wider",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

const Label = ({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root> &
  VariantProps<typeof labelVariants>) => {
  return (
    <LabelPrimitive.Root
      data-slot="label"
      data-variant={variant}
      className={cn(labelVariants({ variant, className }))}
      {...props}
    />
  );
};

export { Label, labelVariants };
