import { HOW_IT_WORKS_STEPS, ICONS } from "@home/home.constants";

const HowItWorksSection = () => {
  return (
    <ol className="relative flex flex-col gap-6 border-black border-l-4 pl-6">
      {HOW_IT_WORKS_STEPS.map((s, i) => {
        const Icon = ICONS[i % ICONS.length];
        return (
          <li key={s.step} className="relative">
            <span className="absolute top-1 left-[-2.4rem] flex h-9 w-9 items-center justify-center rounded-full border-2 border-black bg-primary font-extrabold font-heading text-sm text-white shadow-[3px_3px_0px_0px_#000]">
              {s.step}
            </span>

            <div className="rounded-2xl border-2 border-black bg-white p-5 shadow-[6px_6px_0px_0px_#000] transition-transform duration-200 hover:translate-x-1 hover:translate-y-1 hover:shadow-none">
              <div className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-foreground" />
                <h3 className="font-bold font-heading text-foreground text-lg">
                  {s.title}
                </h3>
              </div>
              <p className="text-body text-sm leading-relaxed">{s.blurb}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export { HowItWorksSection };
