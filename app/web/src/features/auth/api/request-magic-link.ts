import type { MagicLinkResponse } from "@auth/auth.types";
import { apiFetch } from "@lib/api/http";

const requestMagicLink = async (email: string): Promise<MagicLinkResponse> =>
  apiFetch<MagicLinkResponse>("/auth/magic-link", {
    method: "POST",
    json: { email },
    fallbackError: "Could not send magic link",
  });

export { requestMagicLink };
