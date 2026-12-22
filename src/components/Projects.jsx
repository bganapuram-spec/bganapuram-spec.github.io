import { useState } from "react";
import { projects } from "../constants";
import Galaxy, { COLORS } from "./canvas/Galaxy";

const Projects = () => {
  const [active, setActive] = useState(0);
  const p = projects[active];

  return (
    <section id="projects" className="section-padding max-w-7xl mx-auto">
      <p className="section-subtext">My work</p>
      <h2 className="section-heading text-white">Projects</h2>
      <p className="mt-3 text-secondary text-[15px]">Every planet is a project. Tap one to explore it.</p>

      <div className="h-[380px] sm:h-[520px] mt-4">
        <Galaxy projects={projects} active={active} onSelect={setActive} />
      </div>

      {/* Same navigation as plain buttons: works with keyboard and without 3D */}
      <div className="flex flex-wrap gap-2 justify-center">
        {projects.map((x, i) => (
          <button
            key={x.name}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
              i === active ? "bg-accent/30 border-accent text-white" : "border-secondary/30 text-secondary hover:text-white"
            }`}
          >
            <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
            {x.name}
          </button>
        ))}
      </div>

      <article className="mt-8 max-w-3xl mx-auto rounded-2xl bg-tertiary p-6 sm:p-8 border border-accent/20" aria-live="polite">
        <h3 className="text-white font-bold text-[24px]">{p.name}</h3>
        <p className="text-accent-2 font-semibold text-[15px]">{p.subtitle}</p>
        <p className="mt-4 text-white-100/90 text-[15px] leading-relaxed">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="px-2.5 py-1 rounded-md bg-black-100 text-secondary text-[12px]">
              {t}
            </li>
          ))}
        </ul>
        <a
          href={p.source}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-6 px-5 py-2.5 rounded-xl bg-accent text-primary font-bold hover:bg-accent-2 transition-colors"
        >
          View on GitHub
        </a>
      </article>
    </section>
  );
};

export default Projects;
