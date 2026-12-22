import { useEffect, useState } from "react";
import { profile } from "../constants";

const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Types each phrase, pauses, deletes it, moves to the next.
const Typed = ({ phrases }) => {
  const [i, setI] = useState(0);
  const [n, setN] = useState(still ? phrases[0].length : 0);
  const [deleting, setDeleting] = useState(false);
  const phrase = phrases[i];

  useEffect(() => {
    if (still) return;
    const atEnd = !deleting && n === phrase.length;
    const t = setTimeout(
      () => {
        if (atEnd) setDeleting(true);
        else if (deleting && n === 0) {
          setDeleting(false);
          setI((i + 1) % phrases.length);
        } else setN(n + (deleting ? -1 : 1));
      },
      atEnd ? 1600 : deleting ? 25 : 55
    );
    return () => clearTimeout(t);
  }, [n, deleting, i, phrase, phrases.length]);

  return (
    <>
      {/* screen readers get the full list once instead of letter-by-letter noise */}
      <span className="sr-only">{phrases.join(", ")}</span>
      <span aria-hidden="true" className="text-accent-2">
        {phrase.slice(0, n)}
        <span className="caret">|</span>
      </span>
    </>
  );
};

const Hero = () => (
  <section className="relative w-full min-h-svh overflow-hidden flex items-center">
    {/* sunrise seen from orbit: a huge disc the colour of the page, lit along its rim */}
    <div aria-hidden="true" className="horizon" />

    <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 pb-40 grid gap-12 lg:grid-cols-[1.4fr_1fr] items-center">
      <div className="min-w-0">
        <p className="section-subtext rise">Hi, I'm</p>
        <h1 className="rise font-black text-white text-[44px] sm:text-[64px] lg:text-[76px] leading-[1.05] mt-2" style={{ animationDelay: "0.1s" }}>
          {profile.name.split(" ")[0]}{" "}
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            {profile.name.split(" ").slice(1).join(" ")}
          </span>
        </h1>
        <p className="rise mt-4 text-secondary text-[17px] sm:text-[21px] font-medium" style={{ animationDelay: "0.2s" }}>
          {profile.role}
        </p>
        <p className="rise mt-7 text-white font-extrabold text-[24px] sm:text-[34px] leading-tight max-w-2xl" style={{ animationDelay: "0.3s" }}>
          {profile.motto}
        </p>
        <p className="rise mt-5 text-white-100/90 text-[17px] sm:text-[21px] min-h-[3.2em] sm:min-h-[1.6em]" style={{ animationDelay: "0.4s" }}>
          I build <Typed phrases={profile.builds} />
        </p>
        <div className="rise mt-6 flex flex-wrap gap-4" style={{ animationDelay: "0.5s" }}>
          <a href="#projects" className="px-6 py-3 rounded-xl bg-accent text-primary font-bold hover:bg-accent-2 transition-colors">
            View My Work
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl border border-secondary/40 text-white font-semibold hover:border-accent hover:text-accent transition-colors"
          >
            Get In Touch
          </a>
        </div>
      </div>

      {/* quick facts, drifting like satellites */}
      <ul className="grid grid-cols-2 gap-4 max-w-md lg:justify-self-end w-full">
        {profile.facts.map((f, i) => (
          <li
            key={f.label}
            className="drift rounded-2xl bg-tertiary/80 backdrop-blur-sm border border-accent/25 p-4 sm:p-5"
            style={{ animationDelay: `${i * -1.7}s` }}
          >
            <p className="text-white font-black text-[26px] sm:text-[32px] leading-none">{f.value}</p>
            <p className="mt-2 text-secondary text-[13px]">{f.label}</p>
          </li>
        ))}
      </ul>
    </div>

    <a href="#about" aria-label="Scroll to about" className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
      <div className="w-[30px] h-[52px] rounded-3xl border-[3px] border-secondary flex justify-center items-start p-2">
        <div className="scroll-dot w-2 h-2 rounded-full bg-secondary" />
      </div>
    </a>
  </section>
);

export default Hero;
