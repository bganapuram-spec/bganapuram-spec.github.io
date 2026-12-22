import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import SafeCanvas from "./SafeCanvas";
import * as random from "maath/random/dist/maath-random.esm";

const StarField = (props) => {
  const ref = useRef();
  // 1667 points (length must be a multiple of 3) inside a sphere; guard against any NaN from the generator.
  const [sphere] = useState(() => {
    const arr = random.inSphere(new Float32Array(5001), { radius: 1.2 });
    for (let i = 0; i < arr.length; i++) if (Number.isNaN(arr[i])) arr[i] = 0;
    return arr;
  });

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x -= delta / 12;
    ref.current.rotation.y -= delta / 18;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color="#ffe9d2"
          size={0.0025}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

// Fixed, full-screen animated starfield behind the whole page.
// `fixed` keeps the canvas one screen tall; a page-tall canvas crashes phones.
const Stars = () => (
  <div className="fixed inset-0 z-[-1] pointer-events-none">
    <SafeCanvas camera={{ position: [0, 0, 1] }}>
      <StarField />
    </SafeCanvas>
  </div>
);

export default Stars;
