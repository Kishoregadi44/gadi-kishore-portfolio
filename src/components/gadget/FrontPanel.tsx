import { useLayoutEffect, useRef } from "react";
import { Color, InstancedMesh, Matrix4, Shape, Vector2 } from "three";
import { black, cream, rounded } from "./parts";

const panelWidth = 790;
const panelHeight = 466;
const corner = 117;
const splitX = -207;
const splitY = 39;
const rim = rounded(panelWidth + 4, panelHeight + 4, corner + 2);
const badge = rounded(135, 28, 12);
const badgeSocket = rounded(154, 69, 17);

// Each plate has one large outside corner and three small tooling radii.
function plate(left: number, bottom: number, right: number, top: number, outside: number) {
  const shape = new Shape();
  const corners = [[right, top], [left, top], [left, bottom], [right, bottom]];
  corners.forEach(([x, y], index) => {
    const r = index === outside ? corner - 6 : 6;
    const cx = x + (x === right ? -r : r);
    const cy = y + (y === top ? -r : r);
    shape.absarc(cx, cy, r, index * Math.PI / 2, (index + 1) * Math.PI / 2, false);
  });
  return shape;
}

const xEdge = panelWidth / 2 - 5;
const yEdge = panelHeight / 2 - 5;
const plates = [
  plate(splitX + 5, splitY + 5, xEdge, yEdge, 0),
  plate(-xEdge, 5, splitX - 5, yEdge, 1),
  plate(-xEdge, -yEdge, splitX - 5, -5, 2),
  plate(splitX + 5, -yEdge, xEdge, splitY - 5, 3),
];
const bevel = { depth: 1, bevelThickness: 2, bevelSize: 3.5, bevelSegments: 4 };
const screws = [[328, 198], [-332, -172], [320, -172]];
const vents: [number, number][] = [];

// Staggered rows, clipped inside the two perforated plates and clear of fasteners.
for (let row = 0; row < 42; row++) {
  const y = 220 - row * 10.75;
  for (let x = -384 + (row % 2) * 8; x < 386; x += 16) {
    if (!(x < splitX - 10 && y > 10 || x > splitX + 10 && y < splitY - 10)) continue;
    if (Math.abs(x + 20) < 86 && y < -153) continue;
    const dx = Math.max(0, Math.abs(x) - (panelWidth / 2 - corner));
    const dy = Math.max(0, Math.abs(y) - (panelHeight / 2 - corner));
    if (Math.hypot(dx, dy) > corner - 10) continue;
    if (screws.some(([sx, sy]) => Math.hypot(x - sx, y - sy) < 23)) continue;
    vents.push([x, y]);
  }
}

const lip = [new Vector2(1, 0), new Vector2(0.86, 1), new Vector2(0.62, 0)];

// Simulate the shaded inner wall at this scale without cutting hundreds of holes.
const segments = 12;
const holeColors = new Float32Array((segments + 2) * 3);
new Color("#4e3825").toArray(holeColors);
for (let i = 0; i <= segments; i++) {
  const light = (1 - Math.sin(i * 2 * Math.PI / segments)) / 2;
  new Color("#9e866d").lerp(new Color("#ebd6b9"), light).toArray(holeColors, 3 * (i + 1));
}

function SpeakerGrille() {
  const holes = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const matrix = new Matrix4();
    vents.forEach(([x, y], i) => holes.current.setMatrixAt(i, matrix.makeTranslation(x, y, 0.35)));
    holes.current.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh name="SpeakerGrille" ref={holes} args={[undefined, undefined, vents.length]}>
      <circleGeometry args={[3.2, segments]}>
        <bufferAttribute attach="attributes-color" args={[holeColors, 3]} />
      </circleGeometry>
      <meshBasicMaterial vertexColors />
    </instancedMesh>
  );
}

export function FrontPanel() {
  return (
    <group name="FrontPanel" position={[0, -245, 0]}>
      <mesh position-z={-5.5}>
        <shapeGeometry args={[rim, 24]} />
        <meshStandardMaterial color="#998770" />
      </mesh>
      <mesh position-z={-3}>
        <extrudeGeometry args={[plates, bevel]} />
        <meshStandardMaterial color={cream} roughness={0.6} />
      </mesh>
      <SpeakerGrille />
      {screws.map(([x, y]) => (
        <group key={x} position={[x, y, 0.4]}>
          <mesh rotation-x={Math.PI / 2} scale={[17, 2, 17]}>
            <latheGeometry args={[lip, 40]} />
            <meshStandardMaterial color="#baa992" />
          </mesh>
          <mesh>
            <circleGeometry args={[11, 40]} />
            <meshStandardMaterial color={black} />
          </mesh>
        </group>
      ))}
      <group name="Badge" position={[-20, -186, 0.4]}>
        <mesh position-y={-12}>
          <shapeGeometry args={[badgeSocket]} />
          <meshStandardMaterial color="#c6b49c" />
        </mesh>
        <mesh position-y={-12} position-z={0.4} scale={[0.96, 0.93, 1]}>
          <shapeGeometry args={[badgeSocket]} />
          <meshStandardMaterial color={cream} />
        </mesh>
        <mesh position-z={2}>
          <extrudeGeometry args={[badge, bevel]} />
          <meshStandardMaterial color={cream} />
        </mesh>
      </group>
    </group>
  );
}
