import { APP } from "@/config/app";

type ApiFetchOptions = {
  method?: string;
  json?: unknown;
  fallbackError?: string;
};

const throwApiError = async (
  res: Response,
  fallbackError?: string,
): Promise<never> => {
  const data = (await res.json().catch(() => null)) as {
    error?: string;
  } | null;
  throw new Error(data?.error ?? fallbackError ?? "Something went wrong");
};

const apiFetch = async <T>(
  path: string,
  { method = "GET", json, fallbackError }: ApiFetchOptions = {},
): Promise<T> => {
  const res = await fetch(`${APP.apiBase}${path}`, {
    method,
    credentials: "include",
    headers:
      json !== undefined ? { "Content-Type": "application/json" } : undefined,
    body: json !== undefined ? JSON.stringify(json) : undefined,
  });

  if (!res.ok) await throwApiError(res, fallbackError);

  return res.json() as Promise<T>;
};

export { apiFetch, throwApiError };
