import { MailCheck } from "lucide-react";
import type * as React from "react";

interface CheckEmailCardProps {
  message: React.ReactNode;
  variant?: "page" | "inline"; // "page" = centered block in an AuthShell; "inline" = compact row in a section.
  children?: React.ReactNode;
}

const CheckEmailCard = ({
  message,
  variant = "page",
  children,
}: CheckEmailCardProps) => {
  if (variant === "inline") {
    return (
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border-2 border-black bg-primary shadow-[3px_3px_0px_0px_#000]">
          <MailCheck size={20} stroke="white" strokeWidth={2.5} />
        </span>
        <p className="text-body text-sm">{message}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 py-2 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl border-2 border-black bg-primary shadow-[3px_3px_0px_0px_#000]">
        <MailCheck size={26} stroke="white" strokeWidth={2.5} />
      </span>
      <p className="text-body text-sm">{message}</p>
      {children}
    </div>
  );
};

export { CheckEmailCard };
