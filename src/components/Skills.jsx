import { skills } from "../constants";

const Skills = () => (
  <section id="skills" className="section-padding max-w-7xl mx-auto">
    <p className="section-subtext">What I work with</p>
    <h2 className="section-heading text-white">Skills</h2>
    <div className="mt-10 grid gap-5 md:grid-cols-2">
      {Object.entries(skills).map(([group, items]) => (
        <div key={group} className="rounded-2xl bg-tertiary p-5 sm:p-6">
          <h3 className="text-white font-bold text-[17px]">{group}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {items.map((s) => (
              <li key={s} className="px-3 py-1 rounded-full border border-accent/30 text-white-100/90 text-[13px]">
                {s}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
