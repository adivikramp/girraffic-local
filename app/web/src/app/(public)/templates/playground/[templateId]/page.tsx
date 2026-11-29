import { TemplateEditor } from "@templates/components/template-editor/template-editor";
import { GALLERY_TEMPLATES } from "@templates/templates.constants";
import type { Metadata } from "next";
import { Suspense } from "react";

const generateMetadata = async ({
  params,
}: {
  params: Promise<{ templateId: string }>;
}): Promise<Metadata> => {
  const { templateId } = await params;
  const template = GALLERY_TEMPLATES.find((t) => t.id === templateId);

  if (!template) {
    return {
      title: "Template Editor",
      description: "Customize and download a Girraffic social media template.",
    };
  }

  return {
    title: `${template.name} Template`,
    description: `${template.description}. Customize the ${template.name} and download it in seconds with Girraffic.`,
    alternates: { canonical: `/templates/playground/${template.id}` },
    openGraph: {
      title: `${template.name} · Girraffic`,
      description: template.description,
    },
  };
};

const TemplatePage = () => {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-muted-foreground text-sm">
          Loading…
        </div>
      }
    >
      <TemplateEditor />
    </Suspense>
  );
};

export { generateMetadata };
export default TemplatePage;
