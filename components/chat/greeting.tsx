import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "../ui/button";

export const Greeting = () => {
  return (
    <div className="flex flex-col items-center px-4" key="overview">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="text-center font-semibold text-2xl tracking-tight text-foreground md:text-3xl"
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Start a reflection
      </motion.div>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 text-center text-muted-foreground/80 text-sm"
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Capture what happened today, or keep a quiet note for yourself.
      </motion.div>
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="mt-5 flex flex-wrap items-center justify-center gap-3"
        initial={{ opacity: 0, y: 10 }}
        transition={{ delay: 0.6, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <Button
          onClick={() => {
            document
              .querySelector<HTMLTextAreaElement>("[data-testid='multimodal-input']")
              ?.focus();
          }}
          size="sm"
          type="button"
        >
          Start reflection
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link href="/journal/new">Write manually</Link>
        </Button>
      </motion.div>
    </div>
  );
};
