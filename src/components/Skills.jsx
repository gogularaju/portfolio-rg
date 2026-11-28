import React from "react";
import {
  Code2, Server, Shield, Atom, FileCode2, Braces, Workflow, Boxes,
  Palette, Coffee, Cpu, Terminal, Network, Database, Lock, KeyRound,
  ShieldCheck, Bot, Sparkles, CheckCircle2, Play
} from "lucide-react";
import SpotlightCard from "./SpotlightCard";

const CATEGORY_ICONS = { frontend: Code2, backend: Server, "identity-ai": Shield };

const SKILL_ICONS = {
  "React.js": Atom,
  "TypeScript": FileCode2,
  "JavaScript (ES6+)": Braces,
  "Redux / RTK Query": Workflow,
  "Redux-Saga": Workflow,
  "Micro-Frontends (MFE)": Boxes,
  "Styled Components": Palette,
  "HTML5 / CSS3": Code2,
  "Java": Coffee,
  "Spring Boot": Cpu,
  "Node.js": Server,
  "Python": Terminal,
  "RESTful Microservices": Network,
  "Distributed Batch Jobs": Database,
  "API Proxy & Hardening": Lock,
  "System Architecture": Boxes,
  "OAuth 2.0": KeyRound,
  "OpenID Connect (OIDC)": KeyRound,
  "IAM Architecture": ShieldCheck,
  "Model Context Protocol (MCP)": Bot,
  "Agentic AI Workflows": Sparkles,
  "Jest & React Testing Library": CheckCircle2,
  "Playwright": Play,
  "Sonar / Fortify CI": Shield
};

export default function Skills({ categories }) {
  return (
    <section id="skills" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag">02 // CAPABILITIES</span>
          <h2>Technical Architecture Matrix</h2>
        </div>

        <div className="skills-bento">
          {categories.map((cat, idx) => {
            const CatIcon = CATEGORY_ICONS[cat.id] || Code2;
            return (
              <SpotlightCard key={cat.id} delay={idx * 0.1} spotlightColor={cat.glow}>
                <div className="skill-top-row">
                  <div className="skill-icon-wrap">
                    <CatIcon size={20} />
                  </div>
                  <span className="skill-num">{cat.index}</span>
                </div>
                <h3 className="skill-cat-title">{cat.title}</h3>
                <p className="skill-cat-sub">{cat.subtitle}</p>
                <div className="tag-cloud">
                  {cat.skills.map((skill) => {
                    const SkillIcon = SKILL_ICONS[skill] || Code2;
                    return (
                      <span key={skill} className="tech-pill">
                        <SkillIcon size={13} className="tech-pill-icon" />
                        <span>{skill}</span>
                      </span>
                    );
                  })}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
