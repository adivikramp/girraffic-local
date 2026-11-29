"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast:
            "!border-2 !border-black !bg-white !text-black !shadow-[6px_6px_0px_0px_#000]",
          title: "!font-bold !text-black",
          description: "!text-black/70 !text-sm",
          actionButton:
            "!border-2 !border-black !bg-primary !font-bold !text-black !shadow-[3px_3px_0px_0px_#000]",
          cancelButton:
            "!border-2 !border-black !bg-white !font-bold !text-black",
          closeButton: "!border-2 !border-black !bg-white !text-black",
          icon: "!text-black",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
