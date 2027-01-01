import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { Group, MathUtils, Vector3 } from "three";
import { resumePath } from "../ResumeDownload";
import { DeviceShell, ScreenBezel } from "./Device";
import { FrontPanel } from "./FrontPanel";
import { Charger } from "./Charger";
import { useBattery } from "./useBattery";
import { Controls } from "./Controls";
import type { Expression } from "./Display";

const buttons = [
  ["SmallButtonNorth", "Happy", "happy"],
  ["SmallButtonWest", "Wink", "wink"],
  ["SmallButtonEast", "Surprised", "surprised"],
  ["SmallButtonSouth", "Sleepy", "sleepy"],
  ["ResumeButton", "Download resume", "loading"],
  ["SideSwitch", "Playful mode", "happy"],
] as const;

type Action = typeof buttons[number];
type Props = {
  layer: RefObject<HTMLDivElement>;
  expression: Expression;
  playful: boolean;
  reduced: boolean;
  pressed: string;
  percent: number;
  cable: ReturnType<typeof useBattery>["cable"];
};

function Gadget({ layer, expression, playful, reduced, pressed, percent, cable }: Props) {
  const model = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const gaze = useRef({ x: 0, y: 0 });
  const point = useMemo(() => new Vector3(), []);
  const width = useThree(state => state.size.width);
  const height = useThree(state => state.size.height);
  const offset = (height - width * 1.2) / 2;
  const invalidate = useThree(state => state.invalidate);

  useEffect(() => {
    const area = layer.current;
    const hero = area.closest("section");
    function center() {
      target.current = { x: 0, y: 0 };
      invalidate();
    }
    function track(event: PointerEvent) {
      if (event.pointerType === "touch") return;
      const rect = area.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = 0.32 - (event.clientY - rect.top) / rect.height;
      target.current = { x: Math.tanh(x * 2.8), y: Math.tanh(y * 3) };
      invalidate();
    }
    center();
    if (reduced) return;
    hero.addEventListener("pointermove", track);
    hero.addEventListener("pointerleave", center);
    window.addEventListener("blur", center);
    return () => {
      hero.removeEventListener("pointermove", track);
      hero.removeEventListener("pointerleave", center);
      window.removeEventListener("blur", center);
    };
  }, [invalidate, layer, reduced]);

  useEffect(() => invalidate(), [invalidate, pressed, playful]);

  // Update before the display samples gaze. Stop requesting frames once settled.
  useFrame(({ camera }, delta) => {
    const root = model.current;
    if (!root || !layer.current) return;
    function approach(value: number, goal: number, rate: number) {
      if (reduced || Math.abs(value - goal) < 0.001) return goal;
      invalidate();
      return MathUtils.damp(value, goal, rate, Math.min(delta, 0.05));
    }
    const eye = gaze.current;
    for (const axis of ["x", "y"] as const) {
      eye[axis] = approach(eye[axis], target.current[axis], playful ? 15 : 9);
    }
    root.rotation.set(0.065 - eye.y * 0.055, -0.24 + eye.x * 0.085, -0.018);
    // Project each physical cap into the same orthographic viewport as the canvas.
    const targets = layer.current.querySelectorAll("button");
    buttons.forEach(([name], index) => {
      const part = root.getObjectByName(name);
      const button = targets[index];
      if (!part || !button) return;
      const side = name === "SideSwitch";
      if (side) {
        part.position.y = approach(part.position.y, playful ? 234 : 290, 18);
      } else {
        part.position.z = approach(part.position.z, pressed === name ? -16 : 0, 28);
        const edge = 1 + part.position.z * 0.003;
        part.scale.set(edge, edge, 1);
      }
      part.localToWorld(point.set(0, 0, side ? 26 : 28)).project(camera);
      button.style.transform = `translate3d(${point.x * width / 2}px, ${offset - point.y * height / 2}px, 0)`;
      button.style.visibility = "visible";
    });

    // In this orthographic view one world unit is one CSS pixel. Mirror the
    // screen axes in CSS, reversing Y for the browser coordinate system.
    if (expression === "empty") {
      const prompt = root.getObjectByName("ChargePrompt");
      const hit = layer.current.querySelector<HTMLButtonElement>("[data-charge]");
      if (prompt && hit) {
        prompt.getWorldPosition(point);
        const m = prompt.matrixWorld.elements;
        const scale = width / 988;
        hit.style.transform = `matrix(${m[0]/scale},${-m[1]/scale},${-m[4]/scale},${m[5]/scale},${point.x},${offset - point.y})`;
        hit.style.visibility = "visible";
      }
    }
  }, -1);

  return (
    <group ref={model} name="Gadget" position-y={offset} position-x={-width * 0.027} scale={width / 988}>
      <DeviceShell />
      <Charger phase={cable} reduced={reduced} />
      <ScreenBezel {...{ gaze, expression, playful, reduced, percent }} />
      <FrontPanel />
      <Controls />
    </group>
  );
}

export default function Scene({ fallback }: { fallback: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  const reduced = !!useReducedMotion();
  const battery = useBattery(reduced);
  const { phase, percent, cable } = battery;
  const [lost, setLost] = useState(false);
  const [playful, setPlayful] = useState(false);
  const [expression, setExpression] = useState<Expression>("neutral");
  const [pressed, setPressed] = useState("");
  const timers = useRef<number[]>([]);
  const cancel = useCallback(() => {
    timers.current.forEach(id => window.clearTimeout(id));
    timers.current = [];
  }, []);
  useEffect(() => cancel, [cancel]);

  function activate([name, , next]: Action) {
    if (name.startsWith("SmallButton")) {
      if (!battery.available) return;
      battery.spend();
    }
    cancel();
    if (name === "ResumeButton") {
      const link = document.createElement("a");
      link.href = resumePath;
      link.download = "Gadi_Kishore_Resume.pdf";
      link.click();
      timers.current.push(window.setTimeout(() => setExpression("ready"), 900));
    }
    if (name === "SideSwitch") setPlayful(!playful);
    setPressed(name);
    setExpression(name === "SideSwitch" && playful ? "neutral" : next);
    timers.current.push(window.setTimeout(() => setPressed(""), 175));
    if (next !== "sleepy") {
      timers.current.push(window.setTimeout(() => setExpression("neutral"), next === "loading" ? 2500 : 1800));
    }
  }

  // Check the actual canvas before Fiber initializes its async renderer.
  const checkCanvas = useCallback((canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    const unavailable = () => setLost(true);
    if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) {
      unavailable();
      return;
    }
    canvas.addEventListener("webglcontextlost", unavailable);
    return () => canvas.removeEventListener("webglcontextlost", unavailable);
  }, []);
  if (lost) return fallback;
  const depleted = phase === "empty" || phase === "connecting";
  const face = depleted ? "empty" : phase === "charging" ? "sleepy" :
    phase === "waking" ? "neutral" : phase === "disconnecting" || phase === "happy" ? "happy" :
    expression === "neutral" && percent <= 20 ? "tired" : expression;
  const message = phase === "empty" ? "Battery empty. Charge gadget." :
    phase === "connecting" || phase === "charging" ? "Charging" :
    phase === "waking" ? "Fully charged" : "";

  return (
    <div ref={layer} role="group" aria-label="Interactive gadget" data-expression={face} data-battery={percent} data-phase={phase}
      className="relative size-full [overflow-anchor:none]"
      onPointerEnter={event => {
        if (event.pointerType !== "touch" && expression === "sleepy") setExpression("neutral");
      }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[118%]"
        style={{ maskImage: "linear-gradient(black 94%, transparent)" }}>
        <Canvas ref={checkCanvas} orthographic resize={{ offsetSize: true }} flat frameloop="demand" dpr={[1.5, 2]}
          camera={{ position: [0, 0, 1000], near: 1, far: 2000 }}
          gl={{ alpha: true, antialias: true }}>
          <hemisphereLight args={["#fff6e2", "#d8b992", 1.43]} />
          <directionalLight position={[-4, 6, 6]} color="#fff0d5" intensity={2.85} />
          <directionalLight position={[5, 2, -3]} color="#fff6ed" intensity={1.65} />
          <Gadget {...{ layer, expression: face, playful, reduced, pressed, percent, cable }} />
        </Canvas>
      </div>
      {buttons.map(action => {
        const [name, label] = action;
        return (
          <button key={name} type="button" title={label} aria-label={label}
            aria-disabled={name.startsWith("SmallButton") && !battery.available || undefined}
            aria-pressed={name === "SideSwitch" ? playful : undefined}
            onClick={() => activate(action)}
            className="absolute left-1/2 top-1/2 invisible aspect-square -translate-1/2 touch-manipulation cursor-pointer rounded-full hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            style={{ width: name === "ResumeButton" ? "29%" : name === "SideSwitch" ? "max(40px, 9%)" : "max(36px, 11%)" }}
          />
        );
      })}
      {phase === "empty" && (
        <button type="button" data-charge aria-label="Charge gadget"
          onClick={() => {
            cancel();
            setPressed("");
            setExpression("neutral");
            // On short viewports the screen can be visible while the plug is below the fold.
            const bounds = layer.current.getBoundingClientRect();
            const hidden = bounds.bottom + bounds.height * 0.18 - window.innerHeight;
            if (hidden > 0 && bounds.top > 90) {
              window.scrollBy({ top: Math.min(hidden, bounds.top - 90), behavior: reduced ? "instant" : "smooth" });
            }
            battery.charge();
            layer.current.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
          }}
          className="absolute invisible left-1/2 top-1/2 -translate-1/2 min-h-11 cursor-pointer touch-manipulation rounded-lg focus-visible:outline-2 focus-visible:outline-white"
          style={{ width: "29.76%", height: "7.25%" }}
        />
      )}
      <span role="status" className="sr-only">
        {expression === "loading" ? "Starting download" : expression === "ready" ? "Resume ready" : message || (expression === "neutral" ? "" : expression)}
      </span>
    </div>
  );
}
