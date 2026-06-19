"use client";

import { useEffect, useState } from "react";

export default function Hero() {
  const [pulse, setPulse] = useState(true);

  // Simple state toggle to make the heartbeat and biometrics feel active/live
  useEffect(() => {
    const interval = setInterval(() => {
      setPulse((p) => !p);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header id="home" className="section hero">
      <div className="container">
        <div className="hero-layout">
          {/* Left Text & Feature Column */}
          <div className="hero-content">
            <div className="hero-badge hero-stagger" style={{'--i': 0}}>
              <div className="hero-badge-dot"></div>
              <span>Empathetic Science / Preventive Health</span>
            </div>
            
            <h1 className="serif-title hero-stagger" style={{'--i': 1}}>
              Calibrating human wellness through biological physics.
            </h1>
            
            <p className="hero-subtitle hero-stagger" style={{'--i': 2}}>
              Divinity Science is a premium, AI-native health intelligence platform. We translate passive biometric telemetry into quantifiable recovery patterns across eight core dimensions of total wellness.
            </p>
            
            <div className="hero-actions hero-stagger" style={{'--i': 3}}>
              <a href="#science" className="btn btn-primary">
                Request Access
              </a>
              <a href="#dimensions" className="btn btn-secondary">
                Explore Dimensions
              </a>
            </div>

            {/* Hybrid Feature Grid */}
            <div className="hero-features-grid hero-stagger" style={{'--i': 4}}>
              <div className="hero-feature-item">
                <div className="hero-feature-title">
                  <div className="hero-feature-dot"></div>
                  <span>Passive Telemetry Sync</span>
                </div>
                <p className="hero-feature-text">
                  Seamlessly aggregate heart rate variability, circadian sleep cycles, and daily activity.
                </p>
              </div>
              
              <div className="hero-feature-item">
                <div className="hero-feature-title">
                  <div className="hero-feature-dot"></div>
                  <span>8D Wellness Modeling</span>
                </div>
                <p className="hero-feature-text">
                  Grounded in peer-reviewed neuroscience to map balance across physical and social domains.
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Asset Column: Harvey-Style Browser Sizzle */}
          <div className="hero-visual hero-stagger" style={{'--i': 5}}>
            <div className="browser-mockup">
              {/* Browser Chromes */}
              <div className="browser-header">
                <div className="browser-dots">
                  <div className="browser-dot browser-dot-red"></div>
                  <div className="browser-dot browser-dot-yellow"></div>
                  <div className="browser-dot browser-dot-green"></div>
                </div>
                <div className="browser-tabs">
                  <div className="browser-tab">
                    <span>Clinical Console</span>
                  </div>
                </div>
              </div>
              
              {/* Browser Inner Workspace */}
              <div className="browser-content">
                {/* Active Roster List */}
                <div className="biometrics-list">
                  <div className="biometric-row">
                    <div className="biometric-user">
                      <div className="biometric-avatar">JD</div>
                      <div className="biometric-details">
                        <span className="biometric-name">John D.</span>
                        <span className="biometric-id">CLIENT_ID: #1004</span>
                      </div>
                    </div>
                    <div className="biometric-status">
                      <div className="status-dot status-dot-active"></div>
                      <span style={{ color: "var(--text-secondary)" }}>ACTIVE</span>
                    </div>
                    <div className="biometric-value">
                      <div className="biometric-value-title">HRV (rms)</div>
                      <div className="biometric-value-num">
                        {pulse ? "74" : "75"} ms
                      </div>
                    </div>
                    <div className="biometric-value">
                      <div className="biometric-value-title">Sleep Score</div>
                      <div className="biometric-value-num" style={{ color: "var(--accent-forest)" }}>88% ↑</div>
                    </div>
                  </div>

                  <div className="biometric-row">
                    <div className="biometric-user">
                      <div className="biometric-avatar">SK</div>
                      <div className="biometric-details">
                        <span className="biometric-name">Sarah K.</span>
                        <span className="biometric-id">CLIENT_ID: #1019</span>
                      </div>
                    </div>
                    <div className="biometric-status">
                      <div className="status-dot status-dot-offline"></div>
                      <span style={{ color: "var(--text-tertiary)" }}>STANDBY</span>
                    </div>
                    <div className="biometric-value">
                      <div className="biometric-value-title">HRV (rms)</div>
                      <div className="biometric-value-num">68 ms</div>
                    </div>
                    <div className="biometric-value">
                      <div className="biometric-value-title">Sleep Score</div>
                      <div className="biometric-value-num" style={{ color: "var(--accent-forest)" }}>92% •</div>
                    </div>
                  </div>

                  <div className="biometric-row">
                    <div className="biometric-user">
                      <div className="biometric-avatar">MR</div>
                      <div className="biometric-details">
                        <span className="biometric-name">Mike R.</span>
                        <span className="biometric-id">CLIENT_ID: #1031</span>
                      </div>
                    </div>
                    <div className="biometric-status">
                      <div className="status-dot status-dot-active"></div>
                      <span style={{ color: "var(--text-secondary)" }}>ACTIVE</span>
                    </div>
                    <div className="biometric-value">
                      <div className="biometric-value-title">HRV (rms)</div>
                      <div className="biometric-value-num">
                        {pulse ? "71" : "70"} ms
                      </div>
                    </div>
                    <div className="biometric-value">
                      <div className="biometric-value-title">Sleep Score</div>
                      <div className="biometric-value-num" style={{ color: "var(--accent-orange)" }}>85% ↓</div>
                    </div>
                  </div>
                </div>

                {/* Animated Sleep Recovery Wave Chart */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", borderTop: "1px solid var(--border-default)", paddingTop: "16px" }}>
                  <span style={{ fontSize: "0.65rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-tertiary)" }}>
                    Telemetry Stream: Circadian Sleep Wave
                  </span>
                  <svg viewBox="0 0 400 120" className="sleep-wave-chart">
                    {/* Grid Lines */}
                    <line x1="0" y1="20" x2="400" y2="20" className="sleep-wave-grid" />
                    <line x1="0" y1="60" x2="400" y2="60" className="sleep-wave-grid" />
                    <line x1="0" y1="100" x2="400" y2="100" className="sleep-wave-grid" />
                    
                    {/* Slower secondary wave for layered depth */}
                    <path
                      d="M 0 60 C 60 25, 120 25, 180 60 C 240 95, 300 95, 360 60 C 420 25, 480 25, 540 60"
                      className="sleep-wave-path sleep-wave-secondary"
                    />

                    {/* Animated Sine Path */}
                    <path
                      d="M 0 60 C 50 10, 100 10, 150 60 C 200 110, 250 110, 300 60 C 350 10, 400 10, 450 60"
                      className="sleep-wave-path"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
