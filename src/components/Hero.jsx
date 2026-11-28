import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Layers, ShieldCheck, Cpu, Terminal } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Hero({ profile, marqueeItems }) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleCardMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rotateX: -y * 11, rotateY: x * 13 });
  };

  return (
    <section id="top" className="hero-section">
      <div className="aurora-orb orb-1" aria-hidden="true" />
      <div className="aurora-orb orb-2" aria-hidden="true" />
      <div className="cyber-grid" aria-hidden="true" />

      <div className="container hero-layout">
        <div className="hero-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="hero-pill"
          >
            <span className="live-dot" />
            <img src="/assets/logo-apple.svg" alt="Apple" className="pill-logo" />
            <span>{profile.role}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="hero-eyebrow"
          >
            {profile.eyebrow}
          </motion.p>

          <h1 className="hero-display">
            {profile.headlineLines.map((line, idx) => (
              <span key={idx} className="line-mask">
                <motion.span
                  className={`line-inner ${idx === 1 ? "gradient-text" : ""}`}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.14 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.45 }}
            className="hero-lead"
          >
            {profile.subheadline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55 }}
            className="hero-actions"
          >
            <MagneticButton href="#projects" className="btn-glow">
              <span>Explore Case Studies</span>
              <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass"
            >
              <span>LinkedIn Profile</span>
              <ArrowUpRight size={16} />
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hero-right"
        >
          <motion.div
            className="blueprint-card"
            onMouseMove={handleCardMove}
            onMouseLeave={() => setTilt({ rotateX: 0, rotateY: 0 })}
            animate={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="bp-top">
              <div className="bp-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="bp-file">
                <Terminal size={12} /> architect.runtime.ts
              </span>
            </div>

            <div className="bp-profile">
              <div className="bp-avatar">
                <img
                  src="/profilePhoto.jpg"
                  alt={profile.name}
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <span className="bp-initials">{profile.initials}</span>
              </div>
              <div>
                <h2>{profile.name}</h2>
                <p className="bp-role">{profile.role}</p>
                <span className="bp-loc">{profile.location}</span>
              </div>
            </div>

            <div className="bp-pillars">
              <div className="bp-pillar">
                <div className="bp-icon cyan">
                  <Layers size={16} />
                </div>
                <div>
                  <strong>Full-Stack &amp; Micro-Frontends</strong>
                  <span>React, TypeScript, RTK Query, Java, Spring, Node.js</span>
                </div>
              </div>

              <div className="bp-pillar">
                <div className="bp-icon purple">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <strong>Identity &amp; Security Architecture</strong>
                  <span>OAuth 2.0, OIDC, IAM Workflows, Zero-Trust Gateways</span>
                </div>
              </div>

              <div className="bp-pillar">
                <div className="bp-icon emerald">
                  <Cpu size={16} />
                </div>
                <div>
                  <strong>Distributed Batch &amp; Agentic AI</strong>
                  <span>Python, High-Throughput Pipelines, MCP Servers</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              <span className="marquee-diamond">◆</span> {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
