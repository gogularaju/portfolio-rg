import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap, Award, ArrowRight, CheckCircle2 } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import AnimatedCounter from "./AnimatedCounter";

export default function About({ profile, education, awards }) {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = profile.workflowSteps[activeStep];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head">
          <span className="section-tag">01 // HOW I ENGINEER</span>
          <h2>Visual Execution Workflow</h2>
        </div>

        {/* Bento Metrics */}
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

        {/* Interactive Scrollytelling Stepper + Visual Canvas */}
        <div className="workflow-bento">
          <div className="workflow-steps">
            {profile.workflowSteps.map((item, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveStep(idx)}
                  className={`workflow-step-btn ${isSelected ? "active" : ""}`}
                >
                  <div className="wf-step-top">
                    <span className="wf-num" style={{ color: item.accent }}>{item.step}</span>
                    <strong>{item.title}</strong>
                  </div>
                  <p>{item.caption}</p>
                </button>
              );
            })}
          </div>

          <SpotlightCard className="workflow-canvas" spotlightColor={`${currentStep.accent}28`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="wf-visual-inner"
              >
                <div className="wf-badge" style={{ color: currentStep.accent, borderColor: `${currentStep.accent}44` }}>
                  <CheckCircle2 size={14} />
                  <span>{currentStep.metric}</span>
                </div>

                <div className="wf-diagram-chain">
                  {currentStep.visualNodes.map((nodeLabel, i) => (
                    <React.Fragment key={nodeLabel}>
                      <div className="wf-node-box" style={{ borderColor: `${currentStep.accent}55` }}>
                        <span>{nodeLabel}</span>
                      </div>
                      {i < currentStep.visualNodes.length - 1 && (
                        <ArrowRight size={16} style={{ color: currentStep.accent }} />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>

        {/* Compact Education & Awards Strip */}
        <div className="credentials-row">
          <SpotlightCard delay={0.1}>
            <div className="card-kicker">
              <GraduationCap size={16} />
              <span>Education • Class of {education.year}</span>
            </div>
            <h3 className="cred-title">{education.degree}</h3>
            <p className="cred-sub">{education.institution}</p>
          </SpotlightCard>

          <SpotlightCard delay={0.18}>
            <div className="card-kicker">
              <Award size={16} />
              <span>Honors &amp; Security Credentials</span>
            </div>
            <div className="award-pills">
              {awards.map((item, idx) => (
                <span key={idx} className="code-pill">{item}</span>
              ))}
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
