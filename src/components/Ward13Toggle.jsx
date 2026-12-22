import { useEffect, useState } from "react";

// "Lights off" switch, a nod to Ward 13 (the horror game built in 1 hour).
// Adds .ward13 to <html>; index.css does the rest. The flashlight follows the pointer.
const Ward13Toggle = () => {
  const [off, setOff] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("ward13", off);
    if (!off) return;
    const move = (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [off]);

  return (
    <button
      onClick={() => setOff((o) => !o)}
      aria-pressed={off}
      title="I built a horror game in one hour. This is its light switch."
      className="text-[13px] font-semibold px-3 py-1.5 rounded-full border border-secondary/40 text-secondary hover:text-white hover:border-accent transition-colors cursor-pointer whitespace-nowrap"
    >
      {off ? "Lights on" : "Lights off"}
    </button>
  );
};

export default Ward13Toggle;
