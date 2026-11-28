import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ArrowUpRight, Mail, Briefcase, FolderGit2, Code2, User, Sun, Moon, X } from "lucide-react";

export default function CommandPalette({ isOpen, onClose, profile, projects, onSelectProject, theme, toggleTheme }) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) setQuery("");
  }, [isOpen]);

  const actions = [
    { id: "nav-about", group: "Navigation", label: "Jump to Visual Execution Workflow", icon: User, run: () => { document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "nav-skills", group: "Navigation", label: "Jump to Technical Matrix & Stack", icon: Code2, run: () => { document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "nav-exp", group: "Navigation", label: "Jump to Career Impact Timeline", icon: Briefcase, run: () => { document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "nav-proj", group: "Navigation", label: "Jump to Case Studies", icon: FolderGit2, run: () => { document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); onClose(); } },
    { id: "act-email", group: "Quick Actions", label: copied ? "Copied Email Address!" : `Copy Email (${profile.email})`, icon: Mail, run: () => { navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => { setCopied(false); onClose(); }, 900); } },
    { id: "act-linkedin", group: "Quick Actions", label: "Open LinkedIn Profile", icon: ArrowUpRight, run: () => { window.open(profile.linkedin, "_blank", "noopener,noreferrer"); onClose(); } },
    { id: "act-theme", group: "Quick Actions", label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Theme`, icon: theme === "dark" ? Sun : Moon, run: () => { toggleTheme(); onClose(); } },
    ...projects.map((p) => ({ id: `proj-${p.id}`, group: "Case Studies", label: `${p.company} — ${p.title}`, icon: FolderGit2, run: () => { onSelectProject(p); onClose(); } }))
  ];

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div className="cmd-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div className="cmd-box" initial={{ opacity: 0, scale: 0.95, y: -12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: -8 }} transition={{ duration: 0.2 }} onClick={(e) => e.stopPropagation()}>
            <div className="cmd-input-row">
              <Search size={17} className="cmd-search-icon" />
              <input type="text" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Type a command, company, or case study..." />
              <button className="icon-btn" onClick={onClose} aria-label="Close palette"><X size={15} /></button>
            </div>
            <div className="cmd-results">
              {filtered.length === 0 ? (
                <div className="cmd-empty">No matching commands found.</div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button key={item.id} className="cmd-item" onClick={item.run}>
                      <div className="cmd-item-left">
                        <Icon size={15} className="cmd-item-icon" />
                        <span>{item.label}</span>
                      </div>
                      <span className="cmd-group-tag">{item.group}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
