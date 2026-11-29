import Link from "next/link";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <main className="flex min-h-[calc(100vh-16rem)] items-center justify-center px-4 py-12 sm:px-6">
      <div className="mx-auto flex w-full max-w-md flex-col items-center gap-6 rounded-2xl border-2 border-foreground bg-card p-6 text-center shadow-[6px_6px_0px_0px_#000] sm:max-w-lg sm:gap-8 sm:p-10 md:p-12">
        <span className="font-bold font-heading text-7xl text-primary leading-none sm:text-8xl md:text-9xl">
          404
        </span>

        <div className="flex flex-col items-center gap-2">
          <h1 className="font-bold text-xl sm:text-2xl md:text-3xl">
            This page wandered off
          </h1>
          <p className="text-balance text-muted-foreground text-sm sm:text-base">
            The page you're looking for doesn't exist or may have moved. Let's
            get you back on track.
          </p>
        </div>

        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            asChild
            variant="shadow"
            className="w-full rounded-none sm:w-auto"
          >
            <Link href="/">Back to home</Link>
          </Button>
          <Button
            asChild
            variant="shadow-alt"
            className="w-full rounded-none sm:w-auto"
          >
            <Link href="/templates">Browse templates</Link>
          </Button>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
