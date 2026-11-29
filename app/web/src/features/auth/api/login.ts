import type { AuthUser, AuthUserResponse } from "@auth/auth.types";
import type { LoginFormValues } from "@auth/components/login-form/schema";
import { apiFetch } from "@lib/api/http";

const login = async (data: LoginFormValues): Promise<AuthUser> => {
  const res = await apiFetch<AuthUserResponse>("/auth/login", {
    method: "POST",
    json: data,
    fallbackError: "Invalid email or password",
  });

  return res.user;
};

export { login };
