import { LoginForm } from "@auth/components/login-form/login-form";
import type { Metadata } from "next";

const metadata: Metadata = {
  title: "Log In",
  description:
    "Log in to Girraffic to manage your templates and generate on-brand social media content.",
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

const LoginPage = () => <LoginForm />;

export { metadata };
export default LoginPage;
