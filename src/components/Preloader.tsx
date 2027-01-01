import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

const portfolioLetters = ["P", "O", "R", "T", "F", "O", "L", "I", "O"];
const nameLetters = ["G", "A", "D", "I", " ", "K", "I", "S", "H", "O", "R", "E"];

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const delay = prefersReducedMotion ? 250 : 2350;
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
      aria-label="PORTFOLIO — GADI KISHORE"
      role="status"
    >
      <div className="w-full max-w-[1440px] flex flex-col items-center justify-center gap-4 sm:gap-5">
        {/* Phase 2: PORTFOLIO character-by-character masked reveal */}
        <div
          className="w-full flex items-end justify-center font-display uppercase text-[#FF5A1F] whitespace-nowrap"
          style={{
            fontSize: "clamp(3rem, 26.5vw, 27rem)",
            letterSpacing: "-0.02em",
            lineHeight: 0.84,
          }}
          aria-hidden="true"
        >
          {portfolioLetters.map((char, index) => (
            <span
              key={`p-${index}`}
              className="inline-block overflow-hidden pt-[0.04em]"
            >
              <motion.span
                className="inline-block"
                initial={
                  prefersReducedMotion
                    ? { y: 0, opacity: 1 }
                    : { y: "110%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.12 : 0.72,
                  delay: prefersReducedMotion ? 0 : 0.14 + index * 0.065,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {char}
              </motion.span>
            </span>
          ))}
        </div>

        {/* Phase 3: GADI KISHORE character-by-character masked reveal */}
        <div
          className="w-full flex items-end justify-center font-display uppercase text-[#EFEFED] whitespace-nowrap"
          style={{
            fontSize: "clamp(1.35rem, 11vw, 11rem)",
            letterSpacing: "0.14em",
            lineHeight: 0.9,
          }}
          aria-hidden="true"
        >
          {nameLetters.map((char, index) =>
            char === " " ? (
              <span
                key={`n-space-${index}`}
                className="inline-block w-[0.3em]"
              />
            ) : (
              <span
                key={`n-${index}`}
                className="inline-block overflow-hidden pt-[0.04em]"
              >
                <motion.span
                  className="inline-block"
                  initial={
                    prefersReducedMotion
                      ? { y: 0, opacity: 1 }
                      : { y: "110%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0.12 : 0.65,
                    delay: prefersReducedMotion ? 0 : 0.82 + index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              </span>
            )
          )}
        </div>
      </div>
    </motion.div>
  );
}
