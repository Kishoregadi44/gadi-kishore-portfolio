import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { Group, MathUtils, Vector3 } from "three";
import { resumePath } from "../ResumeDownload";
import { DeviceShell, ScreenBezel } from "./Device";
import { FrontPanel } from "./FrontPanel";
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
};

function Gadget({ layer, expression, playful, reduced, pressed }: Props) {
  const model = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const gaze = useRef({ x: 0, y: 0 });
  const point = useMemo(() => new Vector3(), []);
  const width = useThree(state => state.size.width);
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
      button.style.transform = `translate3d(${point.x * width / 2}px, ${-point.y * width * 0.6}px, 0)`;
      button.style.visibility = "visible";
    });
  }, -1);

  return (
    <group ref={model} name="Gadget" position-x={-width * 0.027} scale={width / 988}>
      <DeviceShell />
      <ScreenBezel {...{ gaze, expression, playful, reduced }} />
      <FrontPanel />
      <Controls />
    </group>
  );
}

export default function Scene({ fallback }: { fallback: ReactNode }) {
  const layer = useRef<HTMLDivElement>(null);
  const reduced = !!useReducedMotion();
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
  return (
    <div ref={layer} role="group" aria-label="Interactive gadget" data-expression={expression}
      className="relative size-full [overflow-anchor:none]"
      onPointerEnter={event => {
        if (event.pointerType !== "touch" && expression === "sleepy") setExpression("neutral");
      }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Canvas ref={checkCanvas} orthographic resize={{ offsetSize: true }} flat frameloop="demand" dpr={[1.5, 2]}
          camera={{ position: [0, 0, 1000], near: 1, far: 2000 }}
          gl={{ alpha: true, antialias: true }}>
          <hemisphereLight args={["#fff6e2", "#d8b992", 1.43]} />
          <directionalLight position={[-4, 6, 6]} color="#fff0d5" intensity={2.85} />
          <directionalLight position={[5, 2, -3]} color="#fff6ed" intensity={1.65} />
          <Gadget {...{ layer, expression, playful, reduced, pressed }} />
        </Canvas>
      </div>
      {buttons.map(action => {
        const [name, label] = action;
        return (
          <button key={name} type="button" title={label} aria-label={label}
            aria-pressed={name === "SideSwitch" ? playful : undefined}
            onClick={() => activate(action)}
            className="absolute left-1/2 top-1/2 invisible aspect-square -translate-1/2 touch-manipulation cursor-pointer rounded-full hover:bg-white/10 focus-visible:ring-3 focus-visible:ring-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
            style={{ width: name === "ResumeButton" ? "29%" : name === "SideSwitch" ? "max(40px, 9%)" : "max(36px, 11%)" }}
          />
        );
      })}
      <span role="status" className="sr-only">
        {expression === "neutral" ? "" : expression === "loading" ? "Starting download" : expression === "ready" ? "Resume ready" : expression}
      </span>
    </div>
  );
}
