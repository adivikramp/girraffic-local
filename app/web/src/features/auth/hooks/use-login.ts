import { login } from "@auth/api/login";
import { ME_QUERY_KEY } from "@auth/auth.query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const useLoginMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: login,
    onSuccess: (user) => {
      queryClient.setQueryData(ME_QUERY_KEY, user);
      toast.success("Welcome back!");
      router.push("/account");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export { useLoginMutation };
