import { z } from "zod";

const profileFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(80, "Name is too long"),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

export { profileFormSchema };
export type { ProfileFormValues };
