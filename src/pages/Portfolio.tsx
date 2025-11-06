import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import ProjectsGrid from "../components/ProjectsGrid";
import CertsGrid from "../components/CertsGrid";
import Contact from "../components/Contact";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />
      <Hero />
      <Skills />
      <ProjectsGrid />
      <CertsGrid />
      <Contact />
    </div>
  );
}
