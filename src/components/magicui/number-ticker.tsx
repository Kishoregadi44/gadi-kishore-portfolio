import { useEffect, useRef, useState } from "react";
import { cn } from "@/src/lib/utils";

interface NumberTickerProps {
  value: number;
  startValue?: number;
  direction?: "up" | "down";
  delay?: number;
  className?: string;
  duration?: number; // in milliseconds
  onComplete?: () => void;
}

export function NumberTicker({
  value,
  startValue = 0,
  direction = "up",
  delay = 0,
  className,
  duration = 2000,
  onComplete,
}: NumberTickerProps) {
  const [displayValue, setDisplayValue] = useState(startValue);
  const startTimeRef = useRef<number | null>(null);
  const onCompleteCalled = useRef(false);

  useEffect(() => {
    let animationFrameId: number;
    let timeoutId: ReturnType<typeof setTimeout>;

    timeoutId = setTimeout(() => {
      const step = (timestamp: number) => {
        if (!startTimeRef.current) startTimeRef.current = timestamp;
        const progress = Math.min((timestamp - startTimeRef.current) / duration, 1);
        // Ease-out cubic for realistic, satisfying acceleration & decel
        const easeProgress = 1 - Math.pow(1 - progress, 3);

        const current =
          direction === "down"
            ? value + (startValue - value) * (1 - easeProgress)
            : startValue + (value - startValue) * easeProgress;

        setDisplayValue(Math.round(current));

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(step);
        } else {
          setDisplayValue(value);
          if (onComplete && !onCompleteCalled.current) {
            onCompleteCalled.current = true;
            onComplete();
          }
        }
      };

      animationFrameId = requestAnimationFrame(step);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      cancelAnimationFrame(animationFrameId);
    };
  }, [value, startValue, direction, delay, duration, onComplete]);

  return (
    <span className={cn("inline-block tabular-nums tracking-tighter", className)}>
      {displayValue}
    </span>
  );
}
