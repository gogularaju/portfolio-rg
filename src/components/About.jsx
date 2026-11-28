import React from "react";
import { GraduationCap, Award, Compass } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import AnimatedCounter from "./AnimatedCounter";

export default function About({ profile, education, awards }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag">01 // OVERVIEW</span>
          <h2>Engineering Philosophy &amp; Impact</h2>
        </div>

        <div className="bento-metrics">
          {profile.bentoStats.map((stat, idx) => (
            <SpotlightCard key={stat.id} delay={idx * 0.08} spotlightColor={`${stat.accent}28`}>
              <span className="bento-num" style={{ color: stat.accent }}>
                <AnimatedCounter target={stat.numeric} prefix={stat.prefix || ""} suffix={stat.suffix || ""} display={stat.display} />
              </span>
              <strong className="bento-label">{stat.label}</strong>
              <span className="bento-sub">{stat.sub}</span>
            </SpotlightCard>
          ))}
        </div>

        <div className="bento-about-grid">
          <SpotlightCard className="bento-narrative" delay={0.1}>
            <div className="card-kicker">
              <Compass size={16} />
              <span>How I Build Software</span>
            </div>
            {profile.about.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </SpotlightCard>

          <div className="bento-side-stack">
            <SpotlightCard delay={0.18}>
              <div className="card-kicker">
                <GraduationCap size={16} />
                <span>Education</span>
              </div>
              <h3 className="cred-title">{education.degree}</h3>
              <p className="cred-sub">{education.institution}</p>
              <span className="code-pill">Graduated {education.year}</span>
            </SpotlightCard>

            <SpotlightCard delay={0.25}>
              <div className="card-kicker">
                <Award size={16} />
                <span>Honors &amp; Certifications</span>
              </div>
              <ul className="award-bullets">
                {awards.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
}
