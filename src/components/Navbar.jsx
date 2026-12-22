import { useEffect, useState } from "react";
import { navLinks, profile } from "../constants";
import Ward13Toggle from "./Ward13Toggle";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Initials logo
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <nav
      className={`w-full flex items-center py-4 fixed top-0 z-20 transition-colors duration-300 ${
        scrolled ? "bg-primary/90 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-6">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2"
          onClick={() => {
            setActive("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-to-br from-accent to-accent-2 text-primary font-bold text-sm">
            {initials}
          </span>
          <span className="text-white text-[16px] font-bold hidden sm:block">
            {profile.name.split(" ")[0]}
            <span className="text-secondary"> | dev</span>
          </span>
        </a>

        <div className="flex items-center gap-5 sm:gap-8">
        <Ward13Toggle />
        {/* Desktop links */}
        <ul className="list-none hidden sm:flex flex-row gap-8">
          {navLinks.map((link) => (
            <li
              key={link.id}
              className={`text-[16px] font-medium cursor-pointer transition-colors hover:text-white ${
                active === link.title ? "text-white" : "text-secondary"
              }`}
              onClick={() => setActive(link.title)}
            >
              <a href={`#${link.id}`}>{link.title}</a>
            </li>
          ))}
          <li>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[15px] font-semibold px-4 py-1.5 rounded-full bg-accent/20 text-white border border-accent/40 hover:bg-accent/40 transition-colors"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          className="sm:hidden flex flex-col gap-1.5 w-7"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className={`h-0.5 bg-white transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`h-0.5 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`h-0.5 bg-white transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden absolute top-full right-4 mt-2 p-5 rounded-2xl bg-tertiary min-w-[160px] shadow-xl">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className="text-secondary hover:text-white font-medium"
                onClick={() => {
                  setActive(link.title);
                  setMenuOpen(false);
                }}
              >
                <a href={`#${link.id}`}>{link.title}</a>
              </li>
            ))}
            <li>
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="text-accent font-semibold">
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
