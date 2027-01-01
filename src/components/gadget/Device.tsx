import { Display, type DisplayProps } from "./Display";
import { useMemo } from "react";
import { BufferGeometry, Color, Float32BufferAttribute, ShapeGeometry } from "three";
import { black, body, cream, display, orange, rounded } from "./parts";

// Sweep a rounded rectangle through a profile. Each station sets the
// perimeter offset, depth and tint (including occlusion inside seams).
type Station = [offset: number, z: number, color?: string];
type Outline = { width: number; height: number; radius: number };

function sweep({ width, height, radius }: Outline, profile: Station[]) {
  const vertices: number[] = [], colors: number[] = [], indices: number[] = [];
  const steps = 32;
  const count = 4 * (steps + 1);
  profile.forEach(([offset, z, tint = cream], row) => {
    const color = new Color(tint);
    for (let i = 0; i < count; i++) {
      const corner = Math.floor(i / (steps + 1));
      const a = (corner + (i % (steps + 1)) / steps) * Math.PI / 2;
      const x = (width / 2 - radius) * (corner === 0 || corner === 3 ? 1 : -1);
      const y = (height / 2 - radius) * (corner < 2 ? 1 : -1);
      vertices.push(x + (radius + offset) * Math.cos(a), y + (radius + offset) * Math.sin(a), z);
      colors.push(color.r, color.g, color.b);
      if (row) {
        const p = row * count + i, q = row * count + (i + 1) % count;
        indices.push(p - count, q - count, p, p, q - count, q);
      }
    }
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

const shell: Station[] = [
  [-40,-178], [-26,-176], [-14,-170], [-6,-162], [-1,-149], [0,-137],
  [0,-110], [-1,-108], [-4,-107,"#887968"], [-4,-105,"#766551"],
  [-1,-104], [0,-102], [0,-44], [-1,-34], [-4,-25], [-10,-17],
  [-17,-11], [-26,-7], [-36,body.front], [-40,body.front],
];
const bezel: Station[] = [
  [34,-5.8], [25,-5.6,"#e2dace"], [19,-5.3,"#c1b29f"], [14,-4,"#a29380"],
  [11,1,"#ccc1b0"], [10,14], [9,20], [7,24], [4,25], [1,24],
  [-1,21,"#ab9c87"], [-2,20,black], [-4,17,black], [-5,16,black],
];

function Sweep({ outline, profile }: { outline: Outline; profile: Station[] }) {
  const geometry = useMemo(() => sweep(outline, profile), [outline, profile]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors roughness={0.4} />
    </mesh>
  );
}

export function DeviceShell() {
  const face = useMemo(() => rounded(body.width - 80, body.height - 80, body.radius - 40), []);
  return (
    <group name="DeviceShell">
      <Sweep outline={body} profile={shell} />
      {[body.front, -178].map(z => (
        <mesh key={z} position-z={z} rotation-y={z === body.front ? 0 : Math.PI}>
          <shapeGeometry args={[face, 24]} />
          <meshStandardMaterial color={cream} roughness={0.46} />
        </mesh>
      ))}
      <group name="SideSwitch" position={[body.width / 2, 290, -62]} rotation-y={Math.PI / 2}>
        {[true, false].map(base => (
          <mesh key={String(base)} position-z={base ? -6 : 4}>
            <extrudeGeometry args={[rounded(base ? 65 : 42, base ? 42 : 28, 6),
              { depth: base ? 9 : 39, bevelThickness: 4, bevelSize: 4, bevelSegments: 6 }]} />
            <meshStandardMaterial color={orange} roughness={0.34} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export function ScreenBezel(props: DisplayProps) {
  const glass = useMemo(() => {
    const shape = rounded(display.width - 10, display.height - 10, display.radius - 5);
    const geometry = new ShapeGeometry(shape, 24);
    const positions = geometry.getAttribute("position");
    const colors: number[] = [];
    for (let i = 0; i < positions.count; i++) {
      const t = 0.5 + positions.getY(i) / 600 - positions.getX(i) / 2400;
      new Color("#0c0c0d").lerp(new Color("#242424"), t * t).toArray(colors, i * 3);
    }
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
    return geometry;
  }, []);
  return (
    <group name="ScreenBezel" position-y={display.y}>
      <Sweep outline={display} profile={bezel} />
      <mesh name="ScreenSurface" position-z={16} geometry={glass}>
        <meshBasicMaterial vertexColors />
      </mesh>
      <Display {...props} />
    </group>
  );
}
