import { VerifyCard } from "@auth/components/verify-card/verify-card";
import type { Metadata } from "next";
import { Suspense } from "react";

const metadata: Metadata = {
  title: "Verifying",
  robots: { index: false, follow: false },
};

const VerifyPage = () => (
  <Suspense>
    <VerifyCard />
  </Suspense>
);

export { metadata };
export default VerifyPage;
