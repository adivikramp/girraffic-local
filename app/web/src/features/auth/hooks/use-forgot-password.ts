import { forgotPassword } from "@auth/api/forgot-password";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const useForgotPasswordMutation = () =>
  useMutation({
    mutationFn: forgotPassword,
    onSuccess: () => {
      toast.success("Check your email for a reset link.");
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

export { useForgotPasswordMutation };
