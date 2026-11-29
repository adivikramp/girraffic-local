import { EXPLORE_TEMPLATES } from "@home/home.constants";
import { PlatformCard } from "./platform-card";

const ExploreSection = () => {
  return (
    <div className="columns-1 sm:columns-2 sm:gap-6 md:columns-3 lg:columns-4">
      {EXPLORE_TEMPLATES.map((card, i) => (
        <div
          key={`${card.id}-${i}`}
          className={`group hover:-translate-y-1 mb-6 break-inside-avoid overflow-hidden rounded-xl border-2 border-foreground p-2 transition-transform duration-200 ${i < 6 ? "block" : "hidden md:block"}`}
          style={{
            boxShadow: `6px 6px 0 0 ${card.color}, 6px 6px 0 2px #000, 12px 12px 0 0 ${card.color}, 12px 12px 0 2px #000`,
          }}
        >
          <PlatformCard
            platform={card.platform}
            label={card.name}
            tag={card.tag}
            template={card.id}
            accent={card.color}
          />
        </div>
      ))}
    </div>
  );
};

export { ExploreSection };
