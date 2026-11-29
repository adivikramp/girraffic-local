import { TemplateThumb } from "@home/components/sections/shared/template-thumb";
import { HERO_SPLIT_SOURCE } from "@home/home.constants";
import { useTranslations } from "next-intl";

const SourceCard = () => {
  const t = useTranslations("home.hero");

  return (
    <div className="h-full max-h-full shrink-0 rounded-lg border-2 border-black bg-white p-1 shadow-[3px_3px_0px_0px_#000]">
      <TemplateThumb
        template={HERO_SPLIT_SOURCE}
        label={t("sourceLabel")}
        aspect="square"
        className="h-full w-auto"
        priority
      />
    </div>
  );
};

export { SourceCard };
