import { useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import SafeCanvas from "./SafeCanvas";

const COLORS = ["#ff7a59", "#00cea8", "#ff7eb6", "#ffb347", "#5ec8ff", "#c4f36b", "#ff6b6b", "#b39dff", "#4de3c1", "#ffd166"];
const RINGS = [2.2, 3.4, 4.6];

// Spread planets over the rings, inner ring first (3 / 3 / rest).
const place = (count) =>
  Array.from({ length: count }, (_, i) => {
    const ring = i < 3 ? 0 : i < 6 ? 1 : 2;
    const first = [0, 3, 6][ring];
    const inRing = ring === 2 ? count - 6 : 3;
    return { ring, angle: ((i - first) / inRing) * Math.PI * 2 + ring };
  });

const Planet = ({ name, color, radius, angle, active, showLabel, onSelect, hover }) => (
  <group position={[radius * Math.cos(angle), 0, radius * Math.sin(angle)]}>
    <mesh scale={active ? 1.5 : 1}>
      <sphereGeometry args={[0.32, 24, 24]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={active ? 0.9 : 0.35} roughness={0.4} />
    </mesh>
    {/* invisible, larger tap target so planets are easy to hit on a phone */}
    <mesh
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      onPointerOver={() => hover(true)}
      onPointerOut={() => hover(false)}
    >
      <sphereGeometry args={[0.75, 8, 8]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
    {(showLabel || active) && (
      <Html center position={[0, -0.75, 0]} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
        <span className={`whitespace-nowrap text-[11px] sm:text-[12px] font-semibold ${active ? "text-white" : "text-secondary"}`}>
          {name}
        </span>
      </Html>
    )}
  </group>
);

const System = ({ projects, active, onSelect }) => {
  const rings = useRef([]);
  const paused = useRef(false);
  const width = useThree((s) => s.size.width);
  const scale = Math.min(1, width / 500); // shrink to fit narrow screens
  const [spots] = useState(() => place(projects.length));

  useFrame((_, dt) => {
    if (paused.current) return;
    rings.current.forEach((g, i) => g && (g.rotation.y += dt * (0.22 - i * 0.06)));
  });

  const hover = (on) => {
    paused.current = on;
    document.body.style.cursor = on ? "pointer" : "";
  };

  return (
    <group rotation={[0.55, 0, 0]} position={[0, 0.5, 0]} scale={scale}>
      <mesh>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial color="#ffd9a0" />
      </mesh>
      <pointLight intensity={60} color="#fff2dd" />
      {RINGS.map((r, ri) => (
        <group key={r} ref={(g) => (rings.current[ri] = g)}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[r, 0.01, 8, 96]} />
            <meshBasicMaterial color="#ff7a59" transparent opacity={0.35} />
          </mesh>
          {projects.map(
            (p, i) =>
              spots[i].ring === ri && (
                <Planet
                  key={p.name}
                  name={p.name}
                  color={COLORS[i % COLORS.length]}
                  radius={r}
                  angle={spots[i].angle}
                  active={i === active}
                  showLabel={width >= 640}
                  onSelect={() => onSelect(i)}
                  hover={hover}
                />
              )
          )}
        </group>
      ))}
    </group>
  );
};

// Each project is a planet; tap one to select it. No drag controls on purpose:
// they would trap touch scrolling on phones.
const Galaxy = (props) => (
  <SafeCanvas camera={{ position: [0, 0, 11], fov: 45 }}>
    <ambientLight intensity={0.6} />
    <System {...props} />
  </SafeCanvas>
);

export { COLORS };
export default Galaxy;
