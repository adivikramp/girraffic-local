import { TemplateGallery } from "@templates/components/template-gallery/template-gallery";
import type { Metadata } from "next";
import { Suspense } from "react";

const metadata: Metadata = {
  title: "Templates",
  description:
    "Browse ready-to-edit social media templates - sale banners, job posts, quote cards and more. Customize and download in seconds with Girraffic.",
  alternates: { canonical: "/templates" },
};

const TemplatesGalleryPage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-muted-foreground text-sm">
          Loading…
        </div>
      }
    >
      <TemplateGallery />
    </Suspense>
  );
};

export { metadata };
export default TemplatesGalleryPage;
