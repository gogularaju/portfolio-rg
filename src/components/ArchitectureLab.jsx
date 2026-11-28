import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, ArrowRight, Cpu, ShieldCheck, Layers, Bot, Sparkles, Terminal } from "lucide-react";

const NODE_ICONS = [Layers, ShieldCheck, Cpu];

export default function ArchitectureLab({ simulation, mcpPrompts }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedPrompt, setSelectedPrompt] = useState(mcpPrompts[0]);
  const current = simulation.modes[activeIndex];

  return (
    <section className="section arch-lab-section">
      <div className="container">
        <div className="section-head-split">
          <div>
            <span className="section-tag">INTERACTIVE SANDBOX // LIVE TOPOLOGY &amp; MCP</span>
            <h2>System Architecture &amp; AI Playground</h2>
          </div>
          <div className="lab-tabs" role="tablist">
            {simulation.modes.map((mode, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={mode.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`lab-tab ${active ? "active" : ""}`}
                >
                  {active && (
                    <motion.span
                      layoutId="labTabPill"
                      className="lab-tab-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                    />
                  )}
                  <span className="lab-tab-text">{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lab-stage">
          <div className="lab-telemetry-bar">
            <div className="telemetry-left">
              <Activity size={15} />
              <span>PIPELINE TELEMETRY</span>
            </div>
            <div className="telemetry-metrics">
              <span>LATENCY: <strong>{current.latency}</strong></span>
              <span>PROFILE: <strong>{current.throughput}</strong></span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="topology-flow"
            >
              {current.nodes.map((node, i) => {
                const Icon = NODE_ICONS[i % NODE_ICONS.length];
                return (
                  <React.Fragment key={node.id}>
                    <div className="topo-node">
                      <div className="topo-node-top">
                        <span
                          className="topo-icon"
                          style={{ color: node.color, background: `${node.color}1f`, borderColor: `${node.color}44` }}
                        >
                          <Icon size={17} />
                        </span>
                        <span className="topo-status" style={{ color: node.color, borderColor: `${node.color}44` }}>
                          {node.status}
                        </span>
                      </div>
                      <h4>{node.title}</h4>
                      <p>{node.sub}</p>
                    </div>

                    {i < current.nodes.length - 1 && (
                      <div className="topo-connector" aria-hidden="true">
                        <span className="packet-track">
                          <motion.span
                            className="packet-dot"
                            animate={{ x: [0, 34, 0] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                          />
                        </span>
                        <ArrowRight size={15} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Interactive Two-Tier MCP Architecture Assistant Demo */}
          <div className="mcp-widget">
            <div className="mcp-widget-head">
              <div className="mcp-title">
                <Bot size={16} className="accent-icon" />
                <span>Ask Architecture Assistant (Two-Tier MCP Demo)</span>
              </div>
              <span className="mcp-savings-badge">
                <Sparkles size={12} /> {selectedPrompt.tokensSaved}
              </span>
            </div>

            <div className="mcp-prompt-pills">
              {mcpPrompts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPrompt(p)}
                  className={`mcp-pill ${selectedPrompt.id === p.id ? "active" : ""}`}
                >
                  {p.question}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPrompt.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="mcp-response-box"
              >
                <div className="mcp-tool-trace">
                  <Terminal size={13} />
                  <code>{selectedPrompt.toolCall}</code>
                </div>
                <p>{selectedPrompt.answer}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
