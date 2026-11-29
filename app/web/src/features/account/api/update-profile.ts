import type { AuthUser, AuthUserResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const updateProfile = async (name: string): Promise<AuthUser> => {
  const res = await apiFetch<AuthUserResponse>("/account/profile", {
    method: "PATCH",
    json: { name },
    fallbackError: "Could not update profile",
  });

  return res.user;
};

export { updateProfile };
