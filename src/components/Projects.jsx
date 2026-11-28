import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Layers, X, CheckCircle2, ArrowLeftRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

export default function Projects({ projects, activeProject, setActiveProject }) {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [viewMode, setViewMode] = useState("after");
  const filters = ["All", "Apple", "Gap Inc.", "DBS Bank", "TCS", "Independent"];

  const filtered =
    selectedFilter === "All"
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag">04 // CASE STUDIES</span>
          <h2>Enterprise &amp; Architecture Builds</h2>
        </div>

        <div className="filter-bar" role="tablist">
          {filters.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                role="tab"
                aria-selected={isActive}
                className={`filter-chip ${isActive ? "active" : ""}`}
                onClick={() => setSelectedFilter(filter)}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeFilterPill"
                    className="filter-pill-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="filter-label">{filter}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-bento">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <SpotlightCard delay={idx * 0.05} spotlightColor={`${project.accent}24`} className="proj-card">
                  <div className="proj-cover-wrap">
                    <img src={project.cover} alt={`${project.title} architecture`} className="proj-cover-img" />
                  </div>

                  <div className="proj-top">
                    <div className="proj-brand-row">
                      <img src={project.logo} alt={project.company} className="proj-brand-logo" />
                      <span className="proj-num" style={{ color: project.accent }}>
                        {project.number} // {project.company}
                      </span>
                    </div>
                    <code className="proj-period">{project.period}</code>
                  </div>

                  <h3 className="proj-title">{project.title}</h3>
                  <p className="proj-desc">{project.summary}</p>

                  <div className="proj-arch">
                    <Layers size={15} style={{ color: project.accent, flexShrink: 0 }} />
                    <span>{project.architectureNote}</span>
                  </div>

                  <div className="tag-cloud compact">
                    {project.tech.map((t) => (
                      <span key={t} className="code-pill">
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    className="proj-inspect-btn"
                    onClick={() => {
                      setViewMode("after");
                      setActiveProject(project);
                    }}
                  >
                    <span>Inspect Before/After &amp; Scope</span>
                    <ArrowUpRight size={16} />
                  </button>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
          >
            <motion.div
              className="modal-dialog"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-cover-wrap">
                <img src={activeProject.cover} alt={activeProject.title} />
              </div>

              <div className="modal-head">
                <div className="proj-brand-row">
                  <img src={activeProject.logo} alt={activeProject.company} className="modal-brand-logo" />
                  <div>
                    <span className="section-tag">
                      {activeProject.company} // {activeProject.period}
                    </span>
                    <h3>{activeProject.title}</h3>
                  </div>
                </div>
                <button className="icon-btn" onClick={() => setActiveProject(null)} aria-label="Close modal">
                  <X size={18} />
                </button>
              </div>

              {/* Interactive Before vs After Transformation Toggle */}
              {activeProject.beforeAfter && (
                <div className="ba-switcher-box">
                  <div className="ba-header">
                    <span className="ba-label">
                      <ArrowLeftRight size={14} /> Architecture Transformation
                    </span>
                    <div className="ba-pills">
                      <button
                        className={viewMode === "before" ? "active" : ""}
                        onClick={() => setViewMode("before")}
                      >
                        Before
                      </button>
                      <button
                        className={viewMode === "after" ? "active" : ""}
                        onClick={() => setViewMode("after")}
                      >
                        After (Shipped)
                      </button>
                    </div>
                  </div>
                  <p className="ba-content">
                    {viewMode === "before"
                      ? activeProject.beforeAfter.before
                      : activeProject.beforeAfter.after}
                  </p>
                </div>
              )}

              <h4>Roles &amp; Responsibilities</h4>
              <ul className="modal-bullets">
                {activeProject.responsibilities.map((r, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} className="check-accent" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              <h4>Technologies</h4>
              <div className="tag-cloud">
                {activeProject.tech.map((t) => (
                  <span key={t} className="tech-pill">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
