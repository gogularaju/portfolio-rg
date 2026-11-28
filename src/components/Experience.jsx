import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import SpotlightCard from "./SpotlightCard";

export default function Experience({ items }) {
  const [expandedId, setExpandedId] = useState("apple");

  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag">03 // EXPERIENCE</span>
          <h2>Career Impact Timeline</h2>
        </div>

        <div className="timeline-track">
          {items.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <div key={exp.id} className="timeline-row">
                <div className="timeline-rail" aria-hidden="true">
                  <motion.span
                    className="timeline-node"
                    style={{ borderColor: exp.accent, boxShadow: `0 0 16px ${exp.accent}66` }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                  />
                  {idx !== items.length - 1 && <span className="timeline-line" />}
                </div>

                <SpotlightCard delay={idx * 0.08} spotlightColor={`${exp.accent}22`} className="exp-card">
                  <div className="exp-header-row">
                    <div className="exp-id">
                      <div className="company-logo-box" style={{ borderColor: `${exp.accent}55` }}>
                        <img src={exp.logo} alt={exp.company} />
                      </div>
                      <div>
                        <h3>{exp.role}</h3>
                        <p className="exp-company">
                          {exp.company} <span>•</span> <code>{exp.period}</code>
                        </p>
                      </div>
                    </div>

                    <button
                      className="expand-toggle-btn"
                      onClick={() => setExpandedId(isOpen ? null : exp.id)}
                    >
                      <span>{isOpen ? "Compact" : "Details"}</span>
                      {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                    </button>
                  </div>

                  {/* Metric-First Impact Badges */}
                  <div className="impact-badge-row">
                    {exp.impactChips.map((chip) => (
                      <span
                        key={chip}
                        className="impact-badge"
                        style={{ borderColor: `${exp.accent}44`, color: exp.accent }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>

                  <p className="exp-lead">{exp.summary}</p>

                  {isOpen && (
                    <ul className="exp-bullets">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}

                  <div className="tag-cloud compact">
                    {exp.stack.map((tech) => (
                      <span key={tech} className="code-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
