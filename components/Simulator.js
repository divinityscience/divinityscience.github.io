"use client";

import { useState, useEffect, useRef } from "react";

const STREAMS = [
  {
    id: "fatigue-recovery",
    tag: "Sleep & Circadian",
    text: "Circadian sleep disruption and elevated ambient noise index observed",
    initialScores: { physical: 82, emotional: 79, intellectual: 75, environmental: 80, social: 85, spiritual: 78, financial: 90, occupational: 82 },
    finalScores: { physical: 72, emotional: 74, intellectual: 72, environmental: 65, social: 82, spiritual: 76, financial: 90, occupational: 80 },
    messages: [
      { sender: "system", text: "Circadian sensor sync completed. Analyzing recovery metrics..." },
      { sender: "companion", text: "Good morning! It looks like your sleep was interrupted last night by ambient environmental noise. How are you feeling today?" },
      { sender: "user", text: "I'm feeling pretty groggy and having trouble focusing." },
      { sender: "companion", text: "That makes sense. Your physical recovery score is down to 72%. I suggest we schedule a 10-minute quiet breathing session this afternoon to help reset your focus." }
    ]
  },
  {
    id: "stagnation-rebound",
    tag: "Environmental Stagnation",
    text: "Extended indoor sedentary behavior and low natural light exposure observed",
    initialScores: { physical: 78, emotional: 80, intellectual: 76, environmental: 78, social: 85, spiritual: 80, financial: 90, occupational: 82 },
    finalScores: { physical: 74, emotional: 78, intellectual: 73, environmental: 68, social: 82, spiritual: 80, financial: 90, occupational: 74 },
    messages: [
      { sender: "system", text: "Environmental parameter check. Stationary time: 150 minutes." },
      { sender: "companion", text: "I noticed you've been sitting in low natural light for over two hours. How is your energy level?" },
      { sender: "user", text: "A bit sluggish, honestly. Just trying to power through work." },
      { sender: "companion", text: "Let's take a quick 5-minute step outside. A brief exposure to natural light and some movement will help recalibrate your focus and clear the sluggishness." }
    ]
  },
  {
    id: "stress-support",
    tag: "Emotional Check-in",
    text: "User check-in: 'Feeling overwhelmed with responsibilities'",
    initialScores: { physical: 76, emotional: 84, intellectual: 80, environmental: 78, social: 82, spiritual: 78, financial: 90, occupational: 78 },
    finalScores: { physical: 74, emotional: 68, intellectual: 68, environmental: 76, social: 78, spiritual: 73, financial: 90, occupational: 70 },
    messages: [
      { sender: "system", text: "Analyzing cognitive text check-in..." },
      { sender: "user", text: "I'm feeling really overwhelmed with all my tasks today." },
      { sender: "companion", text: "I hear you. Let's break that down. When things pile up, it can feel like a heavy weight. Would you like to organize your priorities together, or just take a minute to pause?" },
      { sender: "user", text: "Let's organize. What should I do first?" },
      { sender: "companion", text: "Let's isolate the single most important task. Once we write that down, we'll outline a simple path. We've got this." }
    ]
  }
];

function useAnimatedScores(targetScores) {
  const [displayScores, setDisplayScores] = useState(targetScores);
  const prevScores = useRef(targetScores);

  useEffect(() => {
    const from = { ...prevScores.current };
    const to = { ...targetScores };
    prevScores.current = targetScores;

    let start = null;
    const duration = 800;

    const animate = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      const interpolated = {};
      for (const key in to) {
        interpolated[key] = Math.round(from[key] + (to[key] - from[key]) * eased);
      }
      setDisplayScores(interpolated);

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [targetScores]);

  return displayScores;
}

export default function Simulator() {
  const [activeStreamId, setActiveStreamId] = useState("fatigue-recovery");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [visibleMessages, setVisibleMessages] = useState([]);
  const [currentScores, setCurrentScores] = useState({
    physical: 82,
    emotional: 79,
    intellectual: 75,
    environmental: 80,
    social: 85,
    spiritual: 78,
    financial: 90,
    occupational: 82
  });

  const displayScores = useAnimatedScores(currentScores);
  const chatEndRef = useRef(null);

  // Initialize scores and start message on stream change (before analysis)
  useEffect(() => {
    const stream = STREAMS.find(s => s.id === activeStreamId);
    if (stream) {
      setCurrentScores(prev => ({
        ...prev,
        ...stream.initialScores
      }));
      setVisibleMessages([{ sender: "system", text: "Select a wellness pattern and click 'Run Check-in' to observe companion interactions." }]);
    }
  }, [activeStreamId]);

  // Scroll to bottom of chat (scoped to container only, not the page)
  useEffect(() => {
    if (chatEndRef.current) {
      const container = chatEndRef.current.parentElement;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }
  }, [visibleMessages]);

  const runSimulation = () => {
    if (isAnalyzing) return;
    setIsAnalyzing(true);
    setVisibleMessages([]);

    const stream = STREAMS.find(s => s.id === activeStreamId);
    if (!stream) return;

    let msgIndex = 0;
    const interval = setInterval(() => {
      if (msgIndex < stream.messages.length) {
        setVisibleMessages(prev => [...prev, stream.messages[msgIndex]]);
        msgIndex++;
      } else {
        clearInterval(interval);
        setIsAnalyzing(false);
        // Animate scores to their final state
        setCurrentScores(prev => ({
          ...prev,
          ...stream.finalScores
        }));
      }
    }, 1200);
  };

  return (
    <section id="companion" className="section" style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border-default)" }}>
      <div className="container">
        <div className="section-header reveal-on-scroll">
          <div className="hero-badge">
            <div className="hero-badge-dot"></div>
            <span>Interactive Simulator</span>
          </div>
          <h2 className="serif-title">Your Empathetic Wellness Companion</h2>
          <p style={{ marginTop: "16px" }}>
            Divinity Science provides active and passive wellness checking, calculating personal balance across the dimensions and suggesting simple, restorative practices.
          </p>
        </div>

        <div className="simulator-wrapper reveal-on-scroll">
          {/* Stream Selector Sidebar */}
          <div className="simulator-sidebar">
            <h3>Wellness Patterns</h3>
            <p>Select a scenario to see how the health companion guides wellness in real-time.</p>
            
            <div className="stream-list">
              {STREAMS.map((stream) => (
                <button
                  key={stream.id}
                  disabled={isAnalyzing}
                  className={`stream-item ${activeStreamId === stream.id ? "stream-item-active" : ""}`}
                  onClick={() => setActiveStreamId(stream.id)}
                >
                  <span className="stream-tag">{stream.tag}</span>
                  <span className="stream-text">{stream.text}</span>
                </button>
              ))}
            </div>

            <button
              onClick={runSimulation}
              disabled={isAnalyzing}
              className="btn btn-primary"
              style={{ width: "100%", marginTop: "24px" }}
            >
              {isAnalyzing ? "Running Check-in..." : "Run Check-in"}
            </button>
          </div>

          {/* Interactive Browser Console Simulator */}
          <div className="simulator-console">
            <div className="browser-mockup" style={{ boxShadow: "none", border: "none" }}>
              {/* Browser Header */}
              <div className="browser-header" style={{ padding: "0 12px", background: "var(--bg-app)" }}>
                <div className="browser-dots">
                  <div className="browser-dot browser-dot-red"></div>
                  <div className="browser-dot browser-dot-yellow"></div>
                  <div className="browser-dot browser-dot-green"></div>
                </div>
                <div className="browser-tabs">
                  <div className="browser-tab" style={{ background: "var(--bg-card)" }}>
                    <span>Companion AI Console</span>
                  </div>
                </div>
              </div>

              {/* Browser Workspace */}
              <div className="browser-content" style={{ padding: "20px 0 0 0" }}>
                <div className="console-header" style={{ paddingBottom: "12px", marginBottom: "16px" }}>
                  <div className="console-title">
                    <div 
                      className="console-dot" 
                      style={{ background: isAnalyzing ? "var(--accent-orange)" : "var(--accent-forest)" }}
                    ></div>
                    <span>Companion AI</span>
                  </div>
                  <span style={{ fontSize: "0.7rem", color: "var(--text-tertiary)", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.03em" }}>
                    {isAnalyzing ? "ACTIVE" : "STANDBY"}
                  </span>
                </div>

                {/* Scoreboard inside phone */}
                <div className="console-metrics" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginBottom: "16px" }}>
                  <div className="metric-box">
                    <div className="metric-label">Phys</div>
                    <div className="metric-val">{displayScores.physical}%</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Emot</div>
                    <div className="metric-val">{displayScores.emotional}%</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Intel</div>
                    <div className="metric-val">{displayScores.intellectual}%</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Envi</div>
                    <div className="metric-val">{displayScores.environmental}%</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Soc</div>
                    <div className="metric-val">{displayScores.social}%</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Spir</div>
                    <div className="metric-val">{displayScores.spiritual}%</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Fin</div>
                    <div className="metric-val">{displayScores.financial}%</div>
                  </div>
                  <div className="metric-box">
                    <div className="metric-label">Occu</div>
                    <div className="metric-val">{displayScores.occupational}%</div>
                  </div>
                </div>

                {/* Conversational Chat Output */}
                <div className="console-output">
                  {visibleMessages.map((msg, index) => {
                    if (msg.sender === "system") {
                      return (
                        <div key={index} className="chat-bubble chat-bubble-system">
                          {msg.text}
                        </div>
                      );
                    }
                    
                    const bubbleClass = msg.sender === "user" ? "chat-bubble-user" : "chat-bubble-companion";
                    return (
                      <div key={index} className={`chat-bubble ${bubbleClass}`}>
                        <div style={{ fontSize: "0.6rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "0.03em", color: "var(--text-tertiary)", marginBottom: "2px" }}>
                          {msg.sender === "user" ? "You" : "Companion"}
                        </div>
                        {msg.text}
                      </div>
                    );
                  })}
                  <div ref={chatEndRef} />
                </div>

                {/* Smartphone Chat Input Bar */}
                <div style={{ borderTop: "1px solid var(--border-default)", paddingTop: "14px", display: "flex", gap: "8px", alignItems: "center" }}>
                  <div style={{ flex: 1, height: "38px", background: "var(--bg-app)", borderRadius: "99px", padding: "0 16px", display: "flex", alignItems: "center", fontSize: "0.8rem", color: "var(--text-tertiary)", fontWeight: "500", border: "1px solid var(--border-default)" }}>
                    Message companion...
                  </div>
                  <button 
                    disabled={isAnalyzing} 
                    className="btn btn-primary" 
                    style={{ width: "38px", height: "38px", borderRadius: "50%", padding: 0, display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    ↑
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
