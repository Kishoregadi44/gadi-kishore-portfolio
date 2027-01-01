import { Shape, Vector2 } from "three";
import { black, cream, orange } from "./parts";

// Local origin is the center of the four-way pad. The two halves share a
// mirrored waist and meet the circular right lobe tangentially.
const padCenter = [-204, -240, 0] as const;
const pitch = 93;
const resumeX = 402;
const surroundTop = 16;
const keys = [
  ["North", 0, pitch],
  ["East", pitch, 0],
  ["South", 0, -pitch],
  ["West", -pitch, 0],
] as const;

const surround = new Shape();
surround.moveTo(0, 171);
surround.bezierCurveTo(36, 171, 59, 151, 71, 127);
surround.bezierCurveTo(86, 97, 113, 78, 147, 78);
surround.lineTo(213, 78);
surround.bezierCurveTo(241, 78, 262, 91, 282, 112);
surround.absarc(resumeX, 0, Math.hypot(120, 112), Math.atan2(112, -120), Math.atan2(-112, -120), true);
surround.bezierCurveTo(262, -91, 241, -78, 213, -78);
surround.lineTo(147, -78);
surround.bezierCurveTo(113, -78, 86, -97, 71, -127);
surround.bezierCurveTo(59, -151, 36, -171, 0, -171);
surround.bezierCurveTo(-39, -171, -70, -145, -77, -110);
surround.bezierCurveTo(-81, -91, -91, -81, -110, -77);
surround.bezierCurveTo(-145, -70, -170, -39, -170, 0);
surround.bezierCurveTo(-170, 39, -145, 70, -110, 77);
surround.bezierCurveTo(-91, 81, -81, 91, -77, 110);
surround.bezierCurveTo(-70, 145, -39, 171, 0, 171);

const trim = { depth: 6, bevelSize: 5, bevelThickness: 5, bevelSegments: 8, curveSegments: 40 };

// Radius and height from the seating plane, ordered from skirt to center.
function profile(...points: [number, number][]) {
  return points.map(([radius, height]) => new Vector2(radius, height));
}

const keyCap = profile(
  [45, 0], [49, 3], [50, 7], [50, 20], [49.6, 23], [48, 26],
  [45, 28], [42, 28.5], [39, 28], [36, 26.5], [32, 25], [24, 24], [0, 23],
);
const resumeCap = profile(
  [138, 0], [143, 4], [145, 10], [145, 21], [144, 25], [142, 28],
  [139, 29], [136, 28], [134, 25], [133, 20], [131, 20],
  [130, 25], [127, 27], [122, 28], [106, 28], [94, 27], [85, 25], [74, 24], [0, 24],
);

function ButtonSeat({ radius }: { radius: number }) {
  return (
    <mesh position={[0, -3, 0.4]}>
      <circleGeometry args={[radius + 6, 96]} />
      <meshBasicMaterial color="#060606" />
    </mesh>
  );
}

// Each glyph is a set of beveled digital strokes in a 24 x 40 grid.
// The M and R use dedicated diagonal strokes to keep the word unambiguous.
const segments = {
  a: [0, 20, 24, 20], b: [24, 20, 24, 0], c: [24, 0, 24, -20],
  d: [0, -20, 24, -20], e: [0, 0, 0, -20], f: [0, 20, 0, 0],
  g: [0, 0, 24, 0], r: [9, 0, 25, -20],
  l: [0, 20, 12, -1], m: [12, -1, 24, 20],
};

const lettering: Shape[] = [];
const advance = 39;
["abefgr", "adefg", "acdfg", "bcdef", "bceflm", "adefg"].forEach((glyph, i) => {
  for (const id of glyph) {
    const [x, y, endX, endY] = segments[id as keyof typeof segments];
    const length = Math.hypot(endX - x, endY - y);
    const angle = Math.atan2(endY - y, endX - x);
    const stroke = [[0.6, 0], [3, 4], [length - 3, 4], [length - 0.6, 0], [length - 3, -4], [3, -4]];
    lettering.push(new Shape(stroke.map(([along, across]) =>
      new Vector2(along, across)
        .rotateAround(new Vector2(), angle)
        .add(new Vector2((i - 2.5) * advance - 12 + x, y)),
    )));
  }
});

function ResumeButton() {
  return (
    <group name="ResumeButton">
      <mesh rotation-x={Math.PI / 2}>
        <latheGeometry args={[resumeCap, 128]} />
        <meshStandardMaterial color={orange} roughness={0.4} />
      </mesh>
      <mesh position-z={20.5}>
        <ringGeometry args={[131, 133, 128]} />
        <meshBasicMaterial color="#9a320b" />
      </mesh>
      <mesh position={[82, 67, 28.4]}>
        <circleGeometry args={[15, 48]} />
        <meshStandardMaterial color="#df4811" />
      </mesh>
      <mesh position={[82, 67, 28.5]}>
        <torusGeometry args={[15, 1.7, 8, 48]} />
        <meshStandardMaterial color={orange} />
      </mesh>
      <mesh position={[0, -3, 28.4]}>
        <shapeGeometry args={[lettering]} />
        <meshBasicMaterial color="#af320b" />
      </mesh>
      <mesh name="ResumeLabel" position-z={29}>
        <shapeGeometry args={[lettering]} />
        <meshBasicMaterial color={cream} />
      </mesh>
    </group>
  );
}

export function Controls() {
  return (
    <group name="ControlSurround" position={padCenter}>
      <mesh position-z={5}>
        <extrudeGeometry args={[surround, trim]} />
        <meshStandardMaterial color={black} roughness={0.68} />
      </mesh>
      {keys.map(([name, x, y]) => (
        <group key={name} position={[x, y, surroundTop]}>
          <ButtonSeat radius={50} />
          <group name={`SmallButton${name}`}>
            <mesh rotation-x={Math.PI / 2}>
              <latheGeometry args={[keyCap, 72]} />
              <meshStandardMaterial color={orange} roughness={0.38} />
            </mesh>
          </group>
        </group>
      ))}
      <group position={[resumeX, 0, surroundTop]}>
        <ButtonSeat radius={145} />
        <ResumeButton />
      </group>
    </group>
  );
}
