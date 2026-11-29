import type { AccountSectionProps } from "@account/account.types";

const AccountSection = ({
  title,
  description,
  children,
}: AccountSectionProps) => (
  <section>
    <div className="flex flex-col">
      <h2 className="font-bold font-heading text-foreground text-xl">
        {title}
      </h2>
      <p className="text-body text-sm">{description}</p>
    </div>
    <div className="py-4">{children}</div>
  </section>
);

export { AccountSection };
