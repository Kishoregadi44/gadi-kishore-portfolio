import { useLayoutEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CubicBezierCurve3, Group, MathUtils, Vector2, Vector3 } from "three";
import { body, cream, rounded } from "./parts";

export type ChargerPhase = "idle" | "connecting" | "charging" | "disconnecting";
export const travelMs = 650;

const socket = rounded(84, 41, 10);
socket.holes.push(rounded(56, 23, 8));
const connector = rounded(49, 16, 5);
const shoulder = rounded(65, 32, 7);
const casing = rounded(85, 44, 8);
const bevel = { bevelThickness: 2, bevelSize: 2, bevelSegments: 5, curveSegments: 10 };
const relief = [
  [8, -159], [12, -158], [13, -155], [13, -149], [12, -148],
  [13, -146], [14, -139], [13, -138], [14, -136], [16, -123],
].map(([radius, y]) => new Vector2(radius, y));
const wire = new CubicBezierCurve3(
  new Vector3(0, -155, 0), new Vector3(0, -280, 0),
  new Vector3(85, -337, 20), new Vector3(42, -570, 28),
);

export function Charger({ phase, reduced }: { phase: ChargerPhase; reduced: boolean }) {
  const plug = useRef<Group>(null);
  const start = useRef(0);
  const invalidate = useThree(state => state.invalidate);
  useLayoutEffect(() => {
    start.current = performance.now();
    invalidate();
  }, [phase, reduced, invalidate]);

  useFrame(() => {
    if (!plug.current || phase === "idle") return;
    const elapsed = performance.now() - start.current;
    const t = reduced || phase === "charging" ? 1 : MathUtils.smoothstep(elapsed, 0, travelMs);
    const distance = phase === "disconnecting" ? t : 1 - t;
    // Finish aligning the tip before it enters the socket.
    const bend = MathUtils.smoothstep(distance, 0.13, 1);
    plug.current.position.set(38 * bend, -400 * distance, 0);
    plug.current.rotation.z = -0.12 * bend;
    if (t < 1) invalidate();
  });

  return (
    <group name="Charger" position={[0, -body.height / 2, -80]}>
      <mesh name="Port" rotation-x={Math.PI / 2}>
        <extrudeGeometry args={[socket, { ...bevel, depth: 8 }]} />
        <meshStandardMaterial color="#c8b89e" roughness={0.48} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position-y={-1}>
        <shapeGeometry args={[rounded(60, 27, 9)]} />
        <meshStandardMaterial color="#251f19" />
      </mesh>
      <group ref={plug} name="Plug" visible={phase !== "idle"}>
        <mesh rotation-x={Math.PI / 2}>
          <extrudeGeometry args={[connector, { ...bevel, depth: 15 }]} />
          <meshStandardMaterial color="#b7afa1" metalness={0.55} roughness={0.3} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position-y={-13}>
          <extrudeGeometry args={[shoulder, { ...bevel, depth: 17 }]} />
          <meshStandardMaterial color="#dbceb9" roughness={0.45} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position-y={-32}>
          <extrudeGeometry args={[casing, { ...bevel, depth: 89, bevelThickness: 6, bevelSize: 6 }]} />
          <meshStandardMaterial color={cream} roughness={0.4} />
        </mesh>
        <mesh name="StrainRelief">
          <latheGeometry args={[relief, 32]} />
          <meshStandardMaterial color={cream} roughness={0.55} />
        </mesh>
        <mesh name="Cable">
          <tubeGeometry args={[wire, 38, 7, 16, false]} />
          <meshStandardMaterial color={cream} roughness={0.58} />
        </mesh>
      </group>
    </group>
  );
}
