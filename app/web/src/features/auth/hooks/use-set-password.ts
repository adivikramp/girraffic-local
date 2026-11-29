import { setPassword } from "@auth/api/set-password";
import { ME_QUERY_KEY } from "@auth/auth.query-keys";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const useSetPasswordMutation = () => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: setPassword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ME_QUERY_KEY });
      toast.success("Password set successfully.");
      router.push("/account");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });
};

export { useSetPasswordMutation };
