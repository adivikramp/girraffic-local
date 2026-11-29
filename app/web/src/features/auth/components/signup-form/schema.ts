import { z } from "zod";

const signupFormSchema = z.object({
  email: z.email("Invalid email address"),
});

type SignupFormValues = z.infer<typeof signupFormSchema>;

export { signupFormSchema };
export type { SignupFormValues };
