import { HeroSplit } from "@home/components/sections/hero/hero-split/hero-split";
import { BG_CARDS, GRID_SLOTS } from "@home/home.constants";

const HeroSection = () => {
  return (
    <>
      {/* Background card grid */}
      <div className="hero-grid">
        {Array.from({ length: GRID_SLOTS }).map((_, i) => {
          const card = BG_CARDS[i % BG_CARDS.length];
          const isLastRow = i >= GRID_SLOTS - 7;
          const isTall = !isLastRow && (i % 7 === 1 || i % 7 === 4);

          return (
            <div
              key={String(i)}
              className={`flex flex-col justify-between overflow-hidden rounded-lg p-2 sm:rounded-xl sm:p-2.5 md:p-3 ${isTall ? "row-span-2" : "row-span-1"}`}
              style={{ background: card.color }}
            >
              <span className="flex items-center gap-1 font-bold text-[10px] text-white/70 uppercase tracking-widest sm:gap-1.5 sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-white/50 sm:h-2 sm:w-2" />
                {card.platform}
              </span>
              <p className="font-bold font-heading text-white text-xs leading-tight sm:text-sm md:text-base">
                {card.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Light overlay */}
      <div className="absolute inset-0 bg-[#f9f9f7]/30" />

      {/* Center block */}
      <div className="relative inset-0 flex h-full items-center justify-center 3xl:p-20 px-6 md:p-8 md:px-0">
        <HeroSplit />
      </div>
    </>
  );
};

export { HeroSection };
