import React from "react";
import { useActiveSection } from "./hooks/useScrollReveal";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Github from "./components/Github";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./styles/global.css";

const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "github",
  "contact",
];

function App() {
  const activeSection = useActiveSection(SECTION_IDS);

  return (
    <div className="app-shell">
      {/* Subtle Ambient Background Lighting */}
      <div className="ambient-orb orb-blue" aria-hidden="true" />
      <div className="ambient-orb orb-purple" aria-hidden="true" />

      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Github />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
