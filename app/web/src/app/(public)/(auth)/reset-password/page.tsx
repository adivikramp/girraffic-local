import { ResetPasswordForm } from "@auth/components/reset-password-form/reset-password-form";
import type { Metadata } from "next";
import { Suspense } from "react";

const metadata: Metadata = {
  title: "Reset Password",
  robots: { index: false, follow: false },
};

const ResetPasswordPage = () => (
  <Suspense>
    <ResetPasswordForm />
  </Suspense>
);

export { metadata };
export default ResetPasswordPage;
