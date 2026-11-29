import { z } from "zod";

const forgotPasswordFormSchema = z.object({
  email: z.email("Invalid email address"),
});

type ForgotPasswordFormValues = z.infer<typeof forgotPasswordFormSchema>;

export { forgotPasswordFormSchema };
export type { ForgotPasswordFormValues };
