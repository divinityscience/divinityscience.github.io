"use client";

import { useState } from "react";

const DIMENSIONS = [
  {
    id: "physical",
    name: "Physical",
    metrics: "HRV, Circadian Sleep, Restoring Activity",
    description: "Nourish your biological body through optimized recovery phases, heart rate variability stabilization, and natural light alignment.",
    x: 50,
    y: 10,
  },
  {
    id: "intellectual",
    name: "Intellectual",
    metrics: "Cognitive Load, Neuro-Agility, Flow States",
    description: "Foster cognitive clarity, neural resilience, and creative engagement by balancing deep work periods with neural down-regulation.",
    x: 78.3,
    y: 21.7,
  },
  {
    id: "emotional",
    name: "Emotional",
    metrics: "Adrenaline Fluctuations, Heart Coherence",
    description: "Cultivate emotional balance, self-awareness, and stress recovery through guided heart-coherence breathing and mindful checks.",
    x: 90,
    y: 50,
  },
  {
    id: "spiritual",
    name: "Spiritual",
    metrics: "Mindful Presence, Inner Alignment",
    description: "Align everyday habits with core personal values, creating a sense of meaning, deep gratitude, and inner tranquility.",
    x: 78.3,
    y: 78.3,
  },
  {
    id: "social",
    name: "Social",
    metrics: "Relational Quality, Support Integration",
    description: "Strengthen relational wellness, community connections, and empathetic support lines to build a robust emotional safety net.",
    x: 50,
    y: 90,
  },
  {
    id: "environmental",
    name: "Environmental",
    metrics: "Ambient Sound Levels, Light Exposure",
    description: "Harmonize your surroundings by reducing noise pollution, optimizing indoor biophilic elements, and seeking outdoor exposure.",
    x: 21.7,
    y: 78.3,
  },
  {
    id: "financial",
    name: "Financial",
    metrics: "Resource Stability, Security Comfort",
    description: "Manage financial wellness with stress-free planning, aligned spending habits, and secure baseline resource allocations.",
    x: 10,
    y: 50,
  },
  {
    id: "occupational",
    name: "Occupational",
    metrics: "Vocational Alignment, Creative Output",
    description: "Achieve workplace fulfillment by aligning occupational tasks with personal strengths and creative growth opportunities.",
    x: 21.7,
    y: 21.7,
  }
];

export default function B2BPlatform() {
  const [activeId, setActiveId] = useState("physical");

  const activeDim = DIMENSIONS.find((d) => d.id === activeId) || DIMENSIONS[0];

  return (
    <section id="science" className="section dimensions-section">
      <div className="container">
        <div className="dimensions-layout reveal-on-scroll">
          {/* Left Column: Descriptive Cards & State Panel */}
          <div>
            <div className="hero-badge">
              <div className="hero-badge-dot"></div>
              <span>8 Dimensions of Wellness</span>
            </div>
            
            <h2 className="serif-title" style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", marginBottom: "20px", color: "var(--text-primary)" }}>
              The Octagram Wellness Model
            </h2>
            
            <p style={{ color: "var(--text-secondary)", marginBottom: "32px", fontSize: "1rem", lineHeight: "1.6" }}>
              Divinity Science calculates wellness by tracking balance across eight dimensions. Select any node in the model to observe its metrics, indicators, and recommended practices.
            </p>

            {/* Dynamic Details Card */}
            <div style={{ background: "var(--bg-app)", border: "1px solid var(--border-default)", borderRadius: "20px", padding: "28px", minHeight: "220px", display: "flex", flexDirection: "column", gap: "16px", transition: "all var(--transition-base)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h3 className="serif-title" style={{ fontSize: "1.4rem", color: "var(--accent-forest)" }}>
                  {activeDim.name} Wellness
                </h3>
                <span style={{ fontSize: "0.7rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--accent-gold)", background: "rgba(197, 160, 89, 0.08)", padding: "4px 10px", borderRadius: "12px" }}>
                  Active Node
                </span>
              </div>

              <p style={{ fontSize: "0.9375rem", color: "var(--text-secondary)", lineHeight: "1.6" }}>
                {activeDim.description}
              </p>

              <div style={{ borderTop: "1px solid var(--border-default)", paddingTop: "14px", marginTop: "auto" }}>
                <span style={{ fontSize: "0.65rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-tertiary)" }}>
                  Key Telemetry Metrics
                </span>
                <p style={{ fontSize: "0.85rem", fontWeight: "600", color: "var(--text-primary)", marginTop: "4px" }}>
                  {activeDim.metrics}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Gold Octagram SVG Graph */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
            <div className="octagram-outer">
              <svg className="octagram-svg" viewBox="0 0 100 100">
                {/* Draw connecting lines between all pairs of nodes (Web Structure) */}
                {DIMENSIONS.map((d1, i) =>
                  DIMENSIONS.slice(i + 1).map((d2, j) => {
                    const isActiveLine = d1.id === activeId || d2.id === activeId;
                    return (
                      <line
                        key={`${d1.id}-${d2.id}`}
                        x1={d1.x}
                        y1={d1.y}
                        x2={d2.x}
                        y2={d2.y}
                        className={`octagram-line ${isActiveLine ? "octagram-line-active" : ""}`}
                      />
                    );
                  })
                )}
              </svg>

              {/* Draw Nodes */}
              {DIMENSIONS.map((dim) => {
                const isActive = dim.id === activeId;
                return (
                  <div
                    key={dim.id}
                    className={`octagram-node ${isActive ? "octagram-node-active" : ""}`}
                    style={{ left: `${dim.x}%`, top: `${dim.y}%` }}
                    onClick={() => setActiveId(dim.id)}
                    onMouseEnter={() => setActiveId(dim.id)}
                  >
                    {/* Node labels positioned relative to node placement */}
                    <span
                      className={`octagram-node-label ${isActive ? "octagram-node-label-active" : ""}`}
                      style={{
                        top: dim.y < 30 ? "-18px" : dim.y > 70 ? "26px" : "4px",
                        left: dim.x < 30 ? "-48px" : dim.x > 70 ? "48px" : "0px",
                      }}
                    >
                      {dim.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
