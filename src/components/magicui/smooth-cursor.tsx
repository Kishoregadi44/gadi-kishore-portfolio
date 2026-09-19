import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { cn } from "@/src/lib/utils";

interface SmoothCursorProps {
  className?: string;
  springConfig?: { damping: number; stiffness: number; mass: number };
}

export function SmoothCursor({
  className,
  springConfig = { damping: 28, stiffness: 350, mass: 0.5 },
}: SmoothCursorProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for cursor follow
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  // Slightly lazier spring for the outer accent ring
  const trailX = useSpring(mouseX, { damping: 20, stiffness: 220, mass: 0.8 });
  const trailY = useSpring(mouseY, { damping: 20, stiffness: 220, mass: 0.8 });

  useEffect(() => {
    // Check for touch / mobile
    if (window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window) {
      setIsTouchDevice(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Check if hovering over clickable or interactive element
      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive =
          target.closest("a, button, input, textarea, [role='button'], .project-card-row, .hackathon-card-big, .cert-card-clean, .accordion-row") !== null;
        setIsHovered(interactive);
      }
    };

    const handleMouseDown = () => setIsPressed(true);
    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-9999 overflow-hidden">
      {/* Outer Spring Ring */}
      <motion.div
        className={cn(
          "fixed top-0 left-0 rounded-full border border-[#121212] transition-colors duration-200 pointer-events-none",
          isHovered ? "border-[#FF5A1F] bg-[#FF5A1F]/10" : "bg-transparent",
          className
        )}
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 48 : isPressed ? 28 : 34,
          height: isHovered ? 48 : isPressed ? 28 : 34,
          opacity: isVisible ? 0.75 : 0,
        }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      />

      {/* Center Precise Dot */}
      <motion.div
        className={cn(
          "fixed top-0 left-0 rounded-full bg-[#121212] pointer-events-none",
          isHovered && "bg-[#FF5A1F]"
        )}
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovered ? 6 : isPressed ? 3 : 5,
          height: isHovered ? 6 : isPressed ? 3 : 5,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 600, damping: 30 }}
      />
    </div>
  );
}
