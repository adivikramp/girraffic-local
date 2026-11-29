import { PASSWORD_MIN } from "@auth/auth.constants";
import { z } from "zod";

const resetPasswordFormSchema = z.object({
  password: z
    .string()
    .min(PASSWORD_MIN, `At least ${PASSWORD_MIN} characters`)
    .regex(/[a-z]/, "Include a lowercase letter")
    .regex(/[A-Z]/, "Include an uppercase letter")
    .regex(/[0-9]/, "Include a number"),
});

type ResetPasswordFormValues = z.infer<typeof resetPasswordFormSchema>;

export { resetPasswordFormSchema };
export type { ResetPasswordFormValues };
