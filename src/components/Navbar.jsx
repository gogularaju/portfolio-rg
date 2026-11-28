import React, { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Sun, Moon, Command, Menu, X } from "lucide-react";

export default function Navbar({ theme, toggleTheme, profile, onOpenCmd }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 });

  const links = [
    { label: "Workflow", href: "#about" },
    { label: "Stack", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <header className="dock-header">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} />
      <div className="container">
        <div className="glass-dock">
          <a href="#top" className="dock-brand" onClick={() => setMobileOpen(false)}>
            <span className="brand-badge">{profile.initials}</span>
            <span className="brand-text">{profile.name}</span>
          </a>

          <nav className={`dock-links ${mobileOpen ? "open" : ""}`}>
            {links.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="dock-actions">
            <button className="cmd-trigger" onClick={onOpenCmd} title="Open Command Palette (Cmd+K)">
              <span className="new-beacon" />
              <Command size={13} />
              <span>K</span>
            </button>
            <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button className="icon-btn mobile-only" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
