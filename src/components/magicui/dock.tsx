import React, { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { cn } from "@/src/lib/utils";

export interface DockProps {
  className?: string;
  magnification?: number;
  distance?: number;
  children: React.ReactNode;
}

export const DockContext = React.createContext<{
  mouseX: MotionValue<number>;
  magnification: number;
  distance: number;
}>({
  mouseX: null as any,
  magnification: 64,
  distance: 140,
});

export function Dock({
  className,
  magnification = 58,
  distance = 120,
  children,
}: DockProps) {
  const mouseX = useMotionValue(Infinity);

  return (
    <DockContext.Provider value={{ mouseX, magnification, distance }}>
      <motion.div
        onMouseMove={(e) => mouseX.set(e.pageX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className={cn(
          "mx-auto flex h-14 items-center gap-2.5 rounded-2xl border border-[rgba(18,18,18,0.18)] bg-[#F4F4F2] dark:bg-[#1B1B1B] dark:border-white/15 px-3 backdrop-blur-xl shadow-xl shadow-black/10 transition-all",
          className
        )}
      >
        {children}
      </motion.div>
    </DockContext.Provider>
  );
}

export interface DockIconProps {
  size?: number;
  magnification?: number;
  distance?: number;
  className?: string;
  children?: React.ReactNode;
  label?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
}

export function DockIcon({
  size = 40,
  className,
  children,
  label,
  onClick,
  href,
  target,
}: DockIconProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { mouseX, magnification, distance } = React.useContext(DockContext);
  const [isHovered, setIsHovered] = useState(false);

  const distanceCalc = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(
    distanceCalc,
    [-distance, 0, distance],
    [size, magnification, size]
  );

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  const content = (
    <motion.div
      ref={ref}
      style={{ width, height: width }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "relative flex aspect-square cursor-pointer items-center justify-center rounded-xl bg-white text-[#121212] dark:bg-[#2C2C2C] dark:text-white transition-colors hover:bg-white hover:text-black shadow-sm border border-black/10 dark:border-white/10",
        className
      )}
      onClick={onClick}
    >
      {/* Tooltip */}
      {label && isHovered && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none absolute -top-9 rounded-md bg-[#121212] px-2.5 py-1 text-[11px] font-mono tracking-wider uppercase text-white shadow-lg whitespace-nowrap z-50"
        >
          {label}
        </motion.div>
      )}
      <div className="flex items-center justify-center size-full">{children}</div>
    </motion.div>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={target === "_blank" ? "noreferrer" : undefined} className="inline-block">
        {content}
      </a>
    );
  }

  return content;
}

export function DockSeparator() {
  return <div className="h-6 w-[1px] bg-black/15 mx-1" />;
}
