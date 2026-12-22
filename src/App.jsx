import { Navbar, Hero, About, Experience, Projects, Skills, Contact } from "./components";
import { Stars } from "./components/canvas";

function App() {
  return (
    <div className="relative z-0">
      {/* Global animated starfield behind everything */}
      <Stars />

      <Navbar />
      <Hero />
      <About />
      <Experience />

      <Projects />
      <Skills />
      <Contact />
    </div>
  );
}

export default App;
