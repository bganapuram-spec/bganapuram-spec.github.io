import { experiences, education } from "../constants";

// One timeline row: dot on the rail, card beside it.
const Entry = ({ heading, sub, date, points }) => (
  <li className="relative pl-8 sm:pl-10">
    <span className="absolute left-0 top-2 w-3.5 h-3.5 -translate-x-1/2 rounded-full bg-accent ring-4 ring-primary" />
    <div className="rounded-2xl bg-tertiary p-5 sm:p-6">
      <h3 className="text-white font-bold text-[19px] sm:text-[22px]">{heading}</h3>
      <p className="text-secondary font-semibold text-[15px]">{sub}</p>
      <p className="mt-1 text-accent-2 text-[13px]">{date}</p>
      {points.length > 0 && (
        <ul className="mt-4 list-disc ml-5 space-y-2">
          {points.map((pt) => (
            <li key={pt} className="text-white-100/90 text-[14px] leading-relaxed">
              {pt}
            </li>
          ))}
        </ul>
      )}
    </div>
  </li>
);

const Timeline = ({ children }) => (
  <ol className="mt-10 ml-2 border-l-2 border-accent/40 space-y-8">{children}</ol>
);

const Experience = () => (
  <section id="experience" className="section-padding max-w-5xl mx-auto">
    <p className="section-subtext">What I have done so far</p>
    <h2 className="section-heading text-white">Experience</h2>
    <Timeline>
      {experiences.map((e) => (
        <Entry key={e.title + e.company} heading={e.title} sub={e.company} date={e.date} points={e.points} />
      ))}
    </Timeline>

    <h2 className="section-heading text-white mt-20">Education</h2>
    <Timeline>
      {education.map((e) => (
        <Entry key={e.school} heading={e.school} sub={e.degree} date={e.date} points={e.points} />
      ))}
    </Timeline>
  </section>
);

export default Experience;
