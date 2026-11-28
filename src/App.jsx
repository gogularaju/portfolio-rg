import React, { useState, useEffect } from "react";
import { portfolioData } from "./data/portfolioData";
import AmbientCanvas from "./components/AmbientCanvas";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ArchitectureLab from "./components/ArchitectureLab";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import CommandPalette from "./components/CommandPalette";

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <div className="app-wrapper">
      <AmbientCanvas theme={theme} />

      <Navbar theme={theme} toggleTheme={toggleTheme} profile={portfolioData.profile} onOpenCmd={() => setCmdOpen(true)} />

      <main>
        <Hero profile={portfolioData.profile} marqueeItems={portfolioData.marqueeItems} />

        <section className="brand-strip" aria-label="Organizations">
          <div className="container brand-strip-inner">
            <span className="brand-strip-label">ENGINEERING IMPACT ACROSS</span>
            <div className="brand-logos-row">
              <div className="brand-logo-item">
                <img src="/assets/logo-apple.svg" alt="Apple" />
                <span>Apple</span>
              </div>
              <div className="brand-logo-item">
                <img src="/assets/logo-gap.svg" alt="Gap Inc." />
                <span>Gap Inc.</span>
              </div>
              <div className="brand-logo-item">
                <img src="/assets/logo-dbs.svg" alt="DBS Bank" />
                <span>DBS Bank</span>
              </div>
              <div className="brand-logo-item">
                <img src="/assets/logo-tcs.svg" alt="Tata Consultancy Services" />
                <span>TCS</span>
              </div>
            </div>
          </div>
        </section>

        <ArchitectureLab
          simulation={portfolioData.architectureSimulation}
          mcpPrompts={portfolioData.mcpAssistantPrompts}
        />
        <About profile={portfolioData.profile} education={portfolioData.education} awards={portfolioData.awards} />
        <Skills categories={portfolioData.skillCategories} />
        <Experience items={portfolioData.experience} />
        <Projects projects={portfolioData.projects} activeProject={activeProject} setActiveProject={setActiveProject} />
        <Contact profile={portfolioData.profile} />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} {portfolioData.profile.name}</span>
          <span>Press ⌘K / Ctrl+K for Command Palette • {portfolioData.profile.location}</span>
        </div>
      </footer>

      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        profile={portfolioData.profile}
        projects={portfolioData.projects}
        onSelectProject={setActiveProject}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    </div>
  );
}
