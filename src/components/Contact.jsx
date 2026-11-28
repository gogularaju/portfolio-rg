import React, { useState } from "react";
import { Mail, Check, ArrowUpRight, Sparkles } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import MagneticButton from "./MagneticButton";

export default function Contact({ profile }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SpotlightCard className="cta-card" spotlightColor="rgba(56, 189, 248, 0.22)">
          <div className="cta-badge">
            <Sparkles size={14} />
            <span>{profile.availability}</span>
          </div>

          <h2>Let’s architect something remarkable.</h2>
          <p>
            Open to conversations with engineering leaders and peers around distributed
            systems, full-stack architecture, and large-scale web platforms.
          </p>

          <div className="cta-actions">
            <MagneticButton className="btn-glow" onClick={copyEmail}>
              {copied ? <Check size={16} /> : <Mail size={16} />}
              <span>{copied ? "Email Copied!" : profile.email}</span>
            </MagneticButton>
            <MagneticButton href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-glass">
              <span>LinkedIn Profile</span>
              <ArrowUpRight size={16} />
            </MagneticButton>
            <MagneticButton href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-glass">
              <span>GitHub</span>
              <ArrowUpRight size={16} />
            </MagneticButton>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
