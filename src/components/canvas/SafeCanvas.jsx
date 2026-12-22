import { Component, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";

// Decided once: no 3D if the visitor asked for reduced motion or WebGL is missing.
const can3D = (() => {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
})();

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Every 3D scene goes through this: it renders `fallback` when 3D can't run or
// crashes, stops rendering while scrolled off screen, and caps pixel density
// so phones don't run out of GPU memory.
const SafeCanvas = ({ fallback = null, children, ...props }) => {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);
  const [lost, setLost] = useState(false);

  useEffect(() => {
    if (!wrap.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  if (!can3D || lost) return fallback;

  return (
    <div ref={wrap} className="w-full h-full">
      <Boundary fallback={fallback}>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={visible ? "always" : "never"}
          onCreated={({ gl }) =>
            gl.domElement.addEventListener("webglcontextlost", () => setLost(true))
          }
          {...props}
        >
          {children}
        </Canvas>
      </Boundary>
    </div>
  );
};

export default SafeCanvas;
