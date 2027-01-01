import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const delay = prefersReducedMotion ? 250 : 1850;
    const timer = window.setTimeout(() => {
      onComplete();
    }, delay);

    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: "-100%",
        transition: {
          duration: prefersReducedMotion ? 0.15 : 0.85,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      className="fixed inset-0 z-100 flex items-center justify-center bg-[#121212] overflow-hidden select-none px-4 sm:px-6"
      aria-label="Loading portfolio"
      role="status"
    >
      <div className="w-full max-w-[1440px] flex flex-col items-center justify-center gap-4 sm:gap-5">
        {/* PORTFOLIO wordmark — masked upward reveal */}
        <div className="w-full overflow-hidden flex justify-center">
          <motion.span
            initial={
              prefersReducedMotion
                ? { y: 0, opacity: 1 }
                : { y: "105%", opacity: 0 }
            }
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="block font-display uppercase text-center text-[#FF5A1F] whitespace-nowrap pt-[0.04em]"
            style={{
              fontSize: "clamp(3rem, 26.5vw, 27rem)",
              letterSpacing: "-0.02em",
              lineHeight: 0.84,
            }}
          >
            PORTFOLIO
          </motion.span>
        </div>

        {/* GADI KISHORE — staggered masked upward reveal */}
        <div className="overflow-hidden flex justify-center">
          <motion.span
            initial={
              prefersReducedMotion
                ? { y: 0, opacity: 1 }
                : { y: "105%", opacity: 0 }
            }
            animate={{ y: "0%", opacity: 1 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.75,
              delay: prefersReducedMotion ? 0 : 0.22,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="block font-display uppercase text-center text-[#EFEFED] whitespace-nowrap"
            style={{
              fontSize: "clamp(1.25rem, 2.8vw, 2.75rem)",
              letterSpacing: "0.28em",
              lineHeight: 1,
            }}
          >
            GADI KISHORE
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}
