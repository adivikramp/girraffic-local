import { PASSWORD_MIN } from "@auth/auth.constants";
import { z } from "zod";

const loginFormSchema = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(PASSWORD_MIN, `At least ${PASSWORD_MIN} characters`),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export { loginFormSchema };
export type { LoginFormValues };
