import { profile } from "../constants";

const link =
  "px-6 py-3 rounded-xl border border-secondary/40 text-white font-semibold hover:border-accent hover:text-accent transition-colors";

const Contact = () => (
  <>
    <section id="contact" className="section-padding max-w-3xl mx-auto text-center">
      <p className="section-subtext">Get in touch</p>
      <h2 className="section-heading text-white">Contact</h2>
      <p className="mt-4 text-secondary text-[16px]">
        I'm graduating in June 2027 and would love to hear about software engineering roles. Email is the fastest way to reach me.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href={`mailto:${profile.email}`}
          className="px-6 py-3 rounded-xl bg-accent text-primary font-bold hover:bg-accent-2 transition-colors break-all"
        >
          {profile.email}
        </a>
        <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className={link}>
          LinkedIn
        </a>
        <a href={profile.socials.github} target="_blank" rel="noreferrer" className={link}>
          GitHub
        </a>
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className={link}>
          Resume
        </a>
      </div>
    </section>
    <footer className="py-8 text-center text-secondary text-[13px]">© 2026 {profile.name}</footer>
  </>
);

export default Contact;
