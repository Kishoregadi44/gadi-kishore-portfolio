import createGlobe, { type Marker, type Arc } from "cobe";
import { useEffect, useRef } from "react";
import { useSpring } from "motion/react";
import { cn } from "@/src/lib/utils";

interface GlobeProps {
  className?: string;
  markers?: Marker[];
  arcs?: Arc[];
}

export function Globe({
  className,
  markers = [
    // Visakhapatnam, Andhra Pradesh, India (Kishore's base)
    { location: [17.6868, 83.2185], size: 0.12, color: [0.88, 0.02, 0.0] },
    // Global tech hubs & racing circuits
    { location: [37.7749, -122.4194], size: 0.07 }, // San Francisco
    { location: [51.5074, -0.1278], size: 0.07 }, // Silverstone / London
    { location: [25.2048, 55.2708], size: 0.06 }, // Yas Marina / Dubai
    { location: [1.3521, 103.8198], size: 0.06 }, // Singapore
    { location: [35.6762, 139.6503], size: 0.07 }, // Suzuka / Tokyo
  ],
  arcs = [
    { from: [17.6868, 83.2185], to: [37.7749, -122.4194], color: [0.88, 0.02, 0.0] },
    { from: [17.6868, 83.2185], to: [51.5074, -0.1278], color: [0.2, 0.2, 0.2] },
    { from: [17.6868, 83.2185], to: [35.6762, 139.6503], color: [0.88, 0.02, 0.0] },
  ],
}: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const r = useSpring(0, {
    stiffness: 280,
    damping: 40,
    mass: 1,
  });

  useEffect(() => {
    let phi = 0;
    let width = 0;
    let globeInstance: any = null;
    let animationFrameId: number;

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth;
      }
    };
    window.addEventListener("resize", onResize);
    onResize();

    if (canvasRef.current) {
      globeInstance = createGlobe(canvasRef.current, {
        devicePixelRatio: 2,
        width: width * 2,
        height: width * 2,
        phi: 0,
        theta: 0.28,
        dark: 0,
        diffuse: 1.15,
        mapSamples: 16000,
        mapBrightness: 3.5,
        baseColor: [0.92, 0.92, 0.9],
        markerColor: [0.88, 0.02, 0.0], // F1 Racing Red
        glowColor: [0.8, 0.8, 0.8],
        markers,
        arcs,
      });

      const animate = () => {
        if (!pointerInteracting.current) {
          phi += 0.004;
        }
        if (globeInstance) {
          globeInstance.update({
            phi: phi + r.get(),
            width: width * 2,
            height: width * 2,
          });
        }
        animationFrameId = requestAnimationFrame(animate);
      };
      animate();

      // Smoothly reveal canvas
      setTimeout(() => {
        if (canvasRef.current) {
          canvasRef.current.style.opacity = "1";
        }
      }, 100);
    }

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(animationFrameId);
      if (globeInstance) {
        globeInstance.destroy();
      }
    };
  }, [markers, arcs, r]);

  return (
    <div
      className={cn(
        "relative mx-auto flex w-full max-w-[540px] items-center justify-center aspect-square select-none",
        className
      )}
    >
      <canvas
        ref={canvasRef}
        className="size-full opacity-0 transition-opacity duration-700 cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          pointerInteracting.current =
            e.clientX - pointerInteractionMovement.current;
          canvasRef.current?.classList.add("cursor-grabbing");
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          canvasRef.current?.classList.remove("cursor-grabbing");
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          canvasRef.current?.classList.remove("cursor-grabbing");
        }}
        onMouseMove={(e) => {
          if (pointerInteracting.current !== null) {
            const delta = e.clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta;
            r.set(delta / 120);
          }
        }}
        onTouchMove={(e) => {
          if (pointerInteracting.current !== null && e.touches[0]) {
            const delta = e.touches[0].clientX - pointerInteracting.current;
            pointerInteractionMovement.current = delta;
            r.set(delta / 120);
          }
        }}
      />
    </div>
  );
}
