import { Button } from "@ui/button";
import { FormControl, FormItem, FormLabel, FormMessage } from "@ui/form";
import type { ChipGroupProps } from "@waitlist/waitlist.types";

const ChipGroup = (props: ChipGroupProps) => {
  const { label, options, value, onChange, multi } = props;

  return (
    <FormItem>
      <FormLabel className="font-semibold text-xs uppercase tracking-wider">
        {label}
      </FormLabel>
      <FormControl>
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => {
            const selected = multi
              ? (value as string[]).includes(opt)
              : value === opt;
            return (
              <Button
                key={opt}
                size="sm"
                variant={selected ? "chip-active" : "chip"}
                onClick={() => {
                  if (multi) {
                    const arr = value as string[];
                    (onChange as (v: string[]) => void)(
                      selected ? arr.filter((v) => v !== opt) : [...arr, opt],
                    );
                  } else {
                    (onChange as (v: string) => void)(opt);
                  }
                }}
              >
                {opt}
              </Button>
            );
          })}
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  );
};

export { ChipGroup };
