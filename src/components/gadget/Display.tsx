import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Group, Shape, Vector2 } from "three";
import { rounded } from "./parts";

export type Expression = "neutral" | "happy" | "wink" | "surprised" | "sleepy" | "loading" | "ready";
export interface DisplayProps {
  expression: Expression;
  playful: boolean;
  reduced: boolean;
  gaze: { current: { x: number; y: number } };
}

const ink = "#fff1d5";
const eye = rounded(140, 110, 11);
const cap = rounded(104, 26, 6);
const pupil = rounded(54, 70, 8);
const glint = rounded(15, 15, 2);

// Each segment has chamfered ends. Coordinates are in display units.
function stroke(x: number, y: number, u: number, v: number, thickness: number) {
  const length = Math.hypot(u - x, v - y);
  const half = thickness / 2;
  const bevel = half * 0.6;
  const origin = new Vector2();
  const start = new Vector2(x, y);
  const angle = Math.atan2(v - y, u - x);
  return new Shape([[0, 0], [bevel, half], [length - bevel, half],
    [length, 0], [length - bevel, -half], [bevel, -half]].map(([a, b]) =>
    new Vector2(a, b).rotateAround(origin, angle).add(start)));
}

const smiles = [stroke(-69, -28, -22, 29, 30), stroke(-21, 29, 21, 29, 30), stroke(22, 29, 69, -28, 30)];
const wink = [stroke(-62, 34, 54, 0, 25), stroke(-62, -34, 54, 0, 25)];
const sleepy = [stroke(-68, 0, -39, -17, 20), stroke(-38, -17, 38, -17, 20), stroke(39, -17, 68, 0, 20)];

function Eye({ expression, playful, reduced, gaze, side }: DisplayProps & { side: number }) {
  const iris = useRef<Group>(null);
  const surprised = expression === "surprised";
  const closed = expression === "happy" ? smiles : expression === "sleepy" ? sleepy :
    expression === "wink" && side === -1 ? wink : null;

  useFrame(() => {
    if (!iris.current) return;
    // Pupil half extents are 27 × 35, inside the 70 × 55 half aperture.
    const bounded = (value: number) => reduced ? 0 : Math.min(1, Math.max(-1, value));
    iris.current.position.x = bounded(gaze.current.x) * (playful ? 34 : 25);
    iris.current.position.y = bounded(gaze.current.y) * (playful ? 15 : 11);
  });

  return (
    <group name={side < 0 ? "LeftEye" : "RightEye"} position-x={side * 128}
      scale={surprised ? [1.2, 1.32, 1] : 1}>
      {closed ? (
        <mesh>
          <shapeGeometry args={[closed]} />
          <meshBasicMaterial color={ink} />
        </mesh>
      ) : (
        <>
          <mesh>
            <shapeGeometry args={[eye]} />
            <meshBasicMaterial color={ink} />
          </mesh>
          {[-1, 1].map(dir => (
            <mesh key={dir} position-y={dir * 72}>
              <shapeGeometry args={[cap]} />
              <meshBasicMaterial color={ink} />
            </mesh>
          ))}
          <group ref={iris} position-z={0.3} scale={surprised ? 0.58 : 1}>
            <mesh>
              <shapeGeometry args={[pupil]} />
              <meshBasicMaterial color="#0c0c0d" />
            </mesh>
            <mesh position={[-12, 19, 0.3]}>
              <shapeGeometry args={[glint]} />
              <meshBasicMaterial color={ink} />
            </mesh>
          </group>
        </>
      )}
    </group>
  );
}

const segments: Record<string, [number, number, number, number]> = {
  a: [0, 40, 52, 40], b: [52, 40, 52, 0], c: [52, 0, 52, -40],
  d: [0, -40, 52, -40], e: [0, -40, 0, 0], f: [0, 0, 0, 40],
  g: [0, 0, 52, 0], r: [22, 0, 52, -40], l: [0, 40, 26, 0],
  m: [26, 0, 52, 40], y: [26, 0, 26, -40],
};

function lettering(letters: string[], baseline: number) {
  return letters.flatMap((glyph, i) => {
    const offset = (i - (letters.length - 1) / 2) * 80 - 26;
    return Array.from(glyph, key => {
      const [x, y, u, v] = segments[key];
      return stroke(x + offset, y + baseline, u + offset, v + baseline, 14);
    });
  });
}

const ready = [
  ...lettering(["abefgr", "adefg", "acdfg", "bcdef", "bceflm", "adefg"], 64),
  ...lettering(["abefgr", "adefg", "abcefg", "abcdef", "lmy"], -64),
];
const bars = Array.from({ length: 8 }, (_, i) => stroke(i * 48 - 168, -42, i * 48 - 168, 42, 32));

function Loading({ reduced }: { reduced: boolean }) {
  const [count, setCount] = useState(1);
  useEffect(() => {
    if (reduced || count >= bars.length) return;
    const timer = window.setTimeout(() => setCount(count + 1), 100);
    return () => window.clearTimeout(timer);
  }, [count, reduced]);
  return (
    <group>
      {bars.map((bar, i) => (
        <mesh key={i}>
          <shapeGeometry args={[bar]} />
          <meshBasicMaterial color={reduced || i < count ? ink : "#544e44"} />
        </mesh>
      ))}
    </group>
  );
}

export function Display(props: DisplayProps) {
  const { expression, playful, reduced } = props;
  const invalidate = useThree(state => state.invalidate);
  const eyes = useRef<Group>(null);
  const start = useRef(0);
  const blink = useRef(false);

  useLayoutEffect(() => {
    blink.current = false;
    start.current = performance.now();
    invalidate();
    if (reduced || expression !== "neutral") return;

    // Wake the demand renderer only when the next blink begins.
    let timer: number;
    function schedule() {
      timer = window.setTimeout(() => {
        blink.current = true;
        start.current = performance.now();
        invalidate();
        schedule();
      }, (playful ? 3400 : 6100) + Math.random() * 2900);
    }
    schedule();
    return () => window.clearTimeout(timer);
  }, [expression, playful, reduced, invalidate]);

  useFrame(() => {
    if (!eyes.current) return;
    const t = reduced ? 1 : Math.min(1, (performance.now() - start.current) / 195);
    eyes.current.scale.y = blink.current
      ? 1 - 0.94 * Math.sin(Math.PI * t)
      : 1 - 0.65 * (1 - t) ** 3;
    if (t < 1) invalidate();
  });

  const status = expression === "loading" || expression === "ready";
  return (
    <group position-z={17}>
      {status ? (
        <group name="ScreenStatus">
          {expression === "loading" ? <Loading reduced={reduced} /> : (
            <mesh>
              <shapeGeometry args={[ready]} />
              <meshBasicMaterial color={ink} />
            </mesh>
          )}
        </group>
      ) : (
        <group ref={eyes} name="DigitalEyes">
          <Eye {...props} side={-1} />
          <Eye {...props} side={1} />
        </group>
      )}
    </group>
  );
}
