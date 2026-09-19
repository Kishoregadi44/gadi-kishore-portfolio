import { useEffect, useRef, useState, type ElementType } from "react";
import { motion, type MotionProps } from "motion/react";
import { cn } from "@/src/lib/utils";

const ALPHABETS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890_#[]*<>";

interface HyperTextProps extends MotionProps {
  children: string;
  className?: string;
  duration?: number;
  delay?: number;
  as?: ElementType;
  startOnView?: boolean;
  animateOnHover?: boolean;
}

export function HyperText({
  children,
  className,
  duration = 800,
  delay = 0,
  as: Component = "span",
  startOnView = false,
  animateOnHover = true,
  ...props
}: HyperTextProps) {
  const [displayText, setDisplayText] = useState(children.split(""));
  const [isAnimating, setIsAnimating] = useState(false);
  const iterations = useRef(0);
  const elementRef = useRef<HTMLSpanElement>(null);

  const triggerAnimation = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    iterations.current = 0;

    const intervalTime = duration / (children.length * 5);
    const interval = setInterval(() => {
      iterations.current += 1;

      setDisplayText(
        children.split("").map((letter, i) => {
          if (letter === " ") return " ";
          if (iterations.current / 3 > i) {
            return letter;
          }
          return ALPHABETS[Math.floor(Math.random() * ALPHABETS.length)];
        })
      );

      if (iterations.current > children.length * 3 + 4) {
        clearInterval(interval);
        setDisplayText(children.split(""));
        setIsAnimating(false);
      }
    }, Math.max(25, intervalTime));

    return () => clearInterval(interval);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      triggerAnimation();
    }, delay);
    return () => clearTimeout(timer);
  }, [children, delay]);

  const MotionComponent = motion(Component as any);

  return (
    <MotionComponent
      ref={elementRef}
      className={cn("inline-flex overflow-hidden font-display cursor-default select-none", className)}
      onMouseEnter={() => {
        if (animateOnHover && !isAnimating) {
          triggerAnimation();
        }
      }}
      {...props}
    >
      {displayText.map((letter, index) => (
        <motion.span
          key={index}
          className="inline-block"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.1 }}
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </MotionComponent>
  );
}
