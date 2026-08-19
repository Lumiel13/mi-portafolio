import Navbar from "./sections/navbar";
import Hero from "./sections/hero";
import Me from "./sections/me";
import Projects from "./sections/projects";
import Skills from "./sections/skills";
import Contact from "./sections/contact";



export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Me />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}
