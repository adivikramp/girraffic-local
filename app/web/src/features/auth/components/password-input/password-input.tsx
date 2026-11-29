"use client";

import type { PasswordInputProps } from "@auth/auth.types";
import { Button } from "@ui/button";
import { Input } from "@ui/input";
import { cn } from "@utils/cn";
import { Eye, EyeOff } from "lucide-react";
import { useTranslations } from "next-intl";

const PasswordInput = ({
  show,
  onToggle,
  className,
  ...props
}: PasswordInputProps) => {
  const t = useTranslations("auth.shared");

  return (
    <div className="relative">
      <Input
        {...props}
        type={show ? "text" : "password"}
        variant="outline"
        className={cn("pr-11 focus-visible:ring-primary", className)}
      />
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={onToggle}
        aria-label={show ? t("hidePassword") : t("showPassword")}
        className="-translate-y-1/2 absolute top-1/2 right-1.5 rounded-lg text-muted-foreground hover:bg-transparent hover:text-foreground"
      >
        {show ? <EyeOff /> : <Eye />}
      </Button>
    </div>
  );
};

export { PasswordInput };
