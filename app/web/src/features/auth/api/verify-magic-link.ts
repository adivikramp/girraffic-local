import type { AuthUser, AuthUserResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const verifyMagicLink = async (token: string): Promise<AuthUser> => {
  const res = await apiFetch<AuthUserResponse>("/auth/magic-link/verify", {
    method: "POST",
    json: { token },
    fallbackError: "Invalid or expired magic link",
  });

  return res.user;
};

export { verifyMagicLink };
