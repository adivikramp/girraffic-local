import { Button } from "@ui/button";
import type { WaitlistSuccessProps } from "@waitlist/waitlist.types";
import { Check } from "lucide-react";
import { motion } from "motion/react";

const WaitlistSuccess = ({ onClose }: WaitlistSuccessProps) => (
  <motion.div
    key="success"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className="flex max-h-[85vh] flex-col items-center gap-4 overflow-y-auto overscroll-contain p-8 text-center sm:p-10"
  >
    <div className="relative">
      <div className="absolute inset-0 translate-x-1 translate-y-1 rounded-2xl bg-black" />
      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-black bg-primary">
        <Check size={28} stroke="white" strokeWidth={3} />
      </div>
    </div>
    <h2 className="font-bold font-heading text-2xl text-foreground">
      You&apos;re on the list!
    </h2>
    <p className="text-body text-sm leading-relaxed">
      We&apos;ll reach out as soon as Girraffic is ready. Keep an eye on your
      inbox.
    </p>
    <Button
      size="lg"
      variant="shadow"
      onClick={onClose}
      className="mt-2 bg-background text-foreground hover:bg-muted"
    >
      Close
    </Button>
  </motion.div>
);

export { WaitlistSuccess };
