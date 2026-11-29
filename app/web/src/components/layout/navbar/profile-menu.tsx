"use client";

import type { AuthUser } from "@auth/auth.types";
import { useLogoutMutation } from "@auth/hooks/use-logout";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ui/dropdown-menu";
import { LogOut, User } from "lucide-react";
import Link from "next/link";

const ProfileMenu = ({ user }: { user: AuthUser }) => {
  const { mutate: logout, isPending } = useLogoutMutation();
  const initial = (user.name ?? user.email).charAt(0).toUpperCase();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label="Account menu"
          className="flex size-10 items-center justify-center rounded-full border-2 border-black bg-primary font-bold font-heading text-lg text-white shadow-[2px_2px_0px_0px_#000] outline-none transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none focus-visible:ring-3 focus-visible:ring-ring/30 aria-expanded:translate-x-0.5 aria-expanded:translate-y-0.5 aria-expanded:shadow-none"
        >
          {initial}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <p className="truncate font-bold text-foreground text-sm">
            {user.name ?? "Account"}
          </p>
          <p className="truncate text-body text-xs">{user.email}</p>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href="/account">
            <User />
            Profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem
          disabled={isPending}
          onSelect={(e) => {
            e.preventDefault();
            logout();
          }}
          className="text-destructive focus:bg-destructive/10"
        >
          <LogOut />
          {isPending ? "Logging out..." : "Log out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export { ProfileMenu };
