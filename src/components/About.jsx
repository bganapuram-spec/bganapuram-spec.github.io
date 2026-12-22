import { useState } from "react";
import { about, accomplishments } from "../constants";

// A sticky note on my own site. Tap to flip.
const Note = () => {
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      className={`mt-10 block w-64 min-h-40 p-5 text-left text-[#3a2e00] bg-[#ffe66d] shadow-card cursor-pointer transition-transform duration-300 ${flipped ? "rotate-2" : "-rotate-3"}`}
    >
      <span className="block font-bold text-[17px] leading-snug">
        {flipped
          ? "I once built a full horror game in one hour, and it won. Hit \"Lights off\" in the menu to see how that felt."
          : "Yes, I put a sticky note on my own website."}
      </span>
      <span className="block mt-3 text-[12px] underline">{flipped ? "Tap to flip back" : "Tap to flip"}</span>
    </button>
  );
};

const About = () => (
  <section id="about" className="section-padding max-w-7xl mx-auto">
    <p className="section-subtext">Introduction</p>
    <h2 className="section-heading text-white">About</h2>
    <p className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]">{about.blurb}</p>

    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {about.highlights.map((h) => (
        <div key={h.title} className="rounded-2xl bg-tertiary p-5 border border-accent/20">
          <h3 className="text-white font-bold text-[18px]">{h.title}</h3>
          <p className="mt-2 text-secondary text-[14px]">{h.desc}</p>
        </div>
      ))}
    </div>

    <ul className="mt-10 space-y-3 max-w-3xl">
      {accomplishments.map((a) => (
        <li key={a} className="flex gap-3 text-white-100/90 text-[15px]">
          <span className="mt-2 w-2 h-2 shrink-0 rounded-full bg-accent-2" />
          {a}
        </li>
      ))}
    </ul>

    <Note />
  </section>
);

export default About;
