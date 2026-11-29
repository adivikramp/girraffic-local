import { getMe } from "@auth/api/get-me";
import { ME_QUERY_KEY } from "@auth/auth.query-keys";
import { useQuery } from "@tanstack/react-query";

const useMe = () =>
  useQuery({
    queryKey: ME_QUERY_KEY,
    queryFn: getMe,
    retry: false,
    staleTime: 5 * 60 * 1000,
  });

export { useMe };
