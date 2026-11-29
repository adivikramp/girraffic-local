/*
Waitlist Form
*/
type ChipGroupProps =
  | {
      multi: true;
      label: string;
      options: readonly string[];
      value: string[];
      onChange: (v: string[]) => void;
    }
  | {
      multi?: false;
      label: string;
      options: readonly string[];
      value: string;
      onChange: (v: string) => void;
    };

/*
Waitlist Store
*/
interface WaitlistStore {
  isOpen: boolean;
  openWaitlist: () => void;
  closeWaitlist: () => void;
}

/*
Waitlist Success
*/
type WaitlistSuccessProps = { onClose: () => void };

export type { ChipGroupProps, WaitlistStore, WaitlistSuccessProps };
