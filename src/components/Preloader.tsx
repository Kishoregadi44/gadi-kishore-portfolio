import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

const PORTFOLIO_LETTERS = ["P", "O", "R", "T", "F", "O", "L", "I", "O"] as const;
const NAME_CHARS = [
  "G",
  "A",
  "D",
  "I",
  " ",
  "K",
  "I",
  "S",
  "H",
  "O",
  "R",
  "E",
] as const;

const PORTFOLIO_DURATION = 0.7;
const PORTFOLIO_STAGGER = 0.08;
const PORTFOLIO_END =
  (PORTFOLIO_LETTERS.length - 1) * PORTFOLIO_STAGGER + PORTFOLIO_DURATION; // 1.34s

const NAME_DURATION = 0.45;
const NAME_STAGGER = 0.045;
const NAME_VISIBLE_COUNT = NAME_CHARS.filter((c) => c !== " ").length;
const NAME_END =
  PORTFOLIO_END + (NAME_VISIBLE_COUNT - 1) * NAME_STAGGER + NAME_DURATION; // 2.24s

const HOLD_MS = 350;
const TOTAL_DELAY_MS = Math.round(NAME_END * 1000) + HOLD_MS; // 2590ms

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const delay = prefersReducedMotion ? 300 : TOTAL_DELAY_MS;
    const timer = window.setTimeout(() => {
      onComplete();
    }, delay);

    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  let nameLetterIndex = 0;

  return (
    <motion.div
      initial={{ y: 0, opacity: 1 }}
      exit={
        prefersReducedMotion
          ? { opacity: 0, transition: { duration: 0.25 } }
          : {
              y: "-100%",
              transition: {
                duration: 0.75,
                ease: [0.83, 0, 0.17, 1],
              },
            }
      }
      className="fixed inset-0 z-100 flex items-center justify-center bg-[#121212] overflow-hidden select-none px-4 sm:px-6"
      aria-label="PORTFOLIO — GADI KISHORE"
      role="status"
    >
      <div className="w-full max-w-[1440px] flex flex-col items-center justify-center gap-8 sm:gap-12 lg:gap-14">
        {/* Static layout wrapper for tall, narrow condensed proportions */}
        <div
          className="w-full flex justify-center origin-center"
          style={{ transform: "scaleY(1.22)" }}
          aria-hidden="true"
        >
          <div
            className="flex items-end justify-center font-display uppercase whitespace-nowrap"
            style={{
              fontSize: "clamp(3rem, 27vw, 28rem)",
              letterSpacing: "-0.02em",
              lineHeight: 0.84,
            }}
          >
            {PORTFOLIO_LETTERS.map((char, index) => (
              <span
                key={`portfolio-${char}-${index}`}
                className="inline-block overflow-hidden pt-[0.04em]"
              >
                <motion.span
                  className="inline-block"
                  initial={
                    prefersReducedMotion
                      ? { y: 0, opacity: 1 }
                      : { y: "115%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : PORTFOLIO_DURATION,
                    delay: prefersReducedMotion ? 0 : index * PORTFOLIO_STAGGER,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{
                    backgroundImage:
                      "linear-gradient(to bottom, #FF5A1F 0%, #FF5A1F 18%, rgba(255, 90, 31, 0.56) 62%, rgba(255, 90, 31, 0.05) 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {char}
                </motion.span>
              </span>
            ))}
          </div>
        </div>

        {/* GADI KISHORE — staggered character-by-character masked reveal */}
        <div
          className="flex items-end justify-center font-display uppercase text-[#EFEFED] whitespace-nowrap pl-[0.22em]"
          style={{
            fontSize: "clamp(0.95rem, 3.6vw, 3.6rem)",
            letterSpacing: "0.22em",
            lineHeight: 1,
          }}
          aria-hidden="true"
        >
          {NAME_CHARS.map((char, index) => {
            if (char === " ") {
              return (
                <span
                  key={`name-space-${index}`}
                  className="inline-block w-[0.36em]"
                />
              );
            }

            const staggerIdx = nameLetterIndex++;
            return (
              <span
                key={`name-${char}-${index}`}
                className="inline-block overflow-hidden pt-[0.04em]"
              >
                <motion.span
                  className="inline-block"
                  initial={
                    prefersReducedMotion
                      ? { y: 0, opacity: 1 }
                      : { y: "100%", opacity: 0 }
                  }
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : NAME_DURATION,
                    delay: prefersReducedMotion
                      ? 0
                      : PORTFOLIO_END + staggerIdx * NAME_STAGGER,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
