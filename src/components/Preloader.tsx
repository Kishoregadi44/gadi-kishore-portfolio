import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NumberTicker } from "./magicui/number-ticker";
import { HyperText } from "./magicui/hyper-text";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progressComplete, setProgressComplete] = useState(false);
  const [phaseText, setPhaseText] = useState("INITIALIZING KERNEL");

  const handleTickerComplete = () => {
    setProgressComplete(true);
    setPhaseText("SYSTEM READY — ENTERING");
    setTimeout(() => {
      onComplete();
    }, 450);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        y: "-100%",
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
      }}
      className="fixed inset-0 z-100 flex flex-col justify-between bg-[#0F0F0F] text-[#F4F4F2] p-8 md:p-14 select-none"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-5">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#E10600] animate-pulse" />
          <span className="font-mono text-xs tracking-widest text-white/60 uppercase">
            PORTFOLIO OS // 2026.1
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-white/40">
          <span>LAT 17.68° N</span>
          <span>•</span>
          <span>LON 83.21° E</span>
        </div>
      </div>

      {/* Center Showcase */}
      <div className="my-auto max-w-4xl mx-auto w-full text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-3 inline-block"
        >
          <span className="font-mono text-xs md:text-sm tracking-[0.25em] text-[#E10600] uppercase font-semibold">
            ENGINEERING & INTELLIGENT SYSTEMS
          </span>
        </motion.div>

        {/* HyperText for the Name */}
        <div className="my-4">
          <HyperText
            className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white uppercase font-display"
            duration={1000}
            animateOnHover={false}
          >
            GADI KISHORE
          </HyperText>
        </div>

        <p className="font-mono text-xs md:text-sm text-white/50 tracking-wider uppercase max-w-xl mx-auto mb-10">
          Aspiring AI Engineer • Python • AI Agents & Automation
        </p>

        {/* Number Ticker & Progress Bar */}
        <div className="max-w-md mx-auto">
          <div className="flex items-baseline justify-between mb-3 font-mono">
            <span className="text-xs text-white/60 tracking-wider">
              {phaseText}
            </span>
            <div className="text-3xl sm:text-4xl font-mono font-bold text-white flex items-baseline">
              <NumberTicker
                value={100}
                duration={2200}
                onComplete={handleTickerComplete}
              />
              <span className="text-sm text-[#E10600] ml-1">%</span>
            </div>
          </div>

          {/* Progress track */}
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-linear-to-r from-[#E10600] via-[#ff4b4b] to-[#ffffff]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.2, ease: [0.25, 1, 0.5, 1] }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between border-t border-white/10 pt-5 font-mono text-xs text-white/50">
        <div className="flex items-center gap-4">
          <span>VIIT • BATCH 2024–2028</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">AI ENGINEERING PORTFOLIO</span>
        </div>
        <div>
          {progressComplete ? (
            <span className="text-[#E10600] font-semibold tracking-wider animate-pulse">
              LAUNCHING...
            </span>
          ) : (
            <span className="tracking-widest">LOADING MODULES...</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
