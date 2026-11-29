import type { AuthUser, AuthUserResponse } from "@auth/auth.types";
import { throwApiError } from "@lib/api/http";
import { APP } from "@/config/app";

const getMe = async (): Promise<AuthUser | null> => {
  const res = await fetch(`${APP.apiBase}/auth/me`, {
    credentials: "include",
  });

  if (res.status === 401) return null;
  if (!res.ok) await throwApiError(res, "Failed to load session");

  const data: AuthUserResponse = await res.json();
  return data.user;
};

export { getMe };
