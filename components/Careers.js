"use client";

import { useState, useEffect } from "react";

export default function Careers() {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <section id="careers" className="section" style={{ background: "var(--bg-card)", borderTop: "1px solid var(--border-default)" }}>
        <div className="container">
          <div className="careers-box scroll-reveal reveal-on-scroll" style={{ borderTop: '3px solid var(--accent-gold)' }}>
            <h2>Join the Wellness Movement</h2>
            <p>
              We are looking for mission-driven builders, clinical researchers, and counseling graduates who want to make a difference in human health. Join us to help shape the future of personalized wellness.
            </p>
            <button onClick={() => setIsOpen(true)} className="btn btn-primary">
              View Openings
            </button>
          </div>
        </div>
      </section>

      {/* Side-Drawer Modal Overlay */}
      <div 
        className={`modal-overlay ${isOpen ? "modal-overlay-open" : ""}`}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className="modal-drawer"
          onClick={(e) => e.stopPropagation()} // Prevent closing when clicking drawer content
        >
          <button onClick={() => setIsOpen(false)} className="modal-close-btn">
            <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transform: "rotate(180deg)" }}>
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
            <span>Close Details</span>
          </button>

          <div className="job-posting">
            <h3 className="careers-stagger" style={{'--i': 0}}>Mission-Driven Generalist</h3>
            <div className="job-meta careers-stagger" style={{'--i': 1}}>
              <span>Remote / Hybrid</span>
              <span>•</span>
              <span>Internship and Volunteer</span>
              <span>•</span>
              <span>Open Roles</span>
            </div>

            <div className="job-section careers-stagger" style={{'--i': 2}}>
              <h4>Who We Are</h4>
              <p>
                Divinity Science is building the world's first AI-native health companion platform. We are pioneering an ecosystem where real-time conversational agents work alongside clinical research to support human life across eight wellness dimensions. We do not just build simple tools: we engineer secure systems that respect privacy and solve complex behavioral obstacles.
              </p>
            </div>

            <div className="job-section careers-stagger" style={{'--i': 3}}>
              <h4>Our Culture</h4>
              <p>
                We value high agency, radical transparency, and rapid iteration. We believe that velocity requires a collaborative environment where team members feel comfortable experimenting with custom wellness solutions. Because the health and AI landscapes evolve daily, we look for individuals who thrive in ambiguity and view positive change as a constant force.
              </p>
            </div>

            <div className="job-section careers-stagger" style={{'--i': 4}}>
              <h4>What You Will Do</h4>
              <ul>
                <li>Research and define metric models for specific wellness dimensions (Physical, Emotional, Intellectual, etc.).</li>
                <li>Collaborate on UI/UX designs, information architecture, and wellness companion dynamics to enhance user engagement.</li>
                <li>Contribute to clinical integration projects, writing scripts for language models, sensor integrations, or internal automation.</li>
                <li>Support operations, documentation, and the onboarding of new cohorts.</li>
              </ul>
            </div>

            <div className="job-section careers-stagger" style={{'--i': 5}}>
              <h4>About You</h4>
              <ul>
                <li>Deeply aligned with our mission to heal humanity from the inside out.</li>
                <li>Highly curious, self-motivated, and comfortable working in a remote-first startup.</li>
                <li>Background in data science, computer science, human-centered design, counseling, or health coaching.</li>
                <li>No strict requirement for specific technical experience: we value hunger, capacity to learn, and mission fit above all.</li>
              </ul>
            </div>

            <div className="job-section careers-stagger" style={{ '--i': 6, marginTop: "40px", borderTop: "1px solid var(--border-subtle)", paddingTop: "24px" }}>
              <h4>How to Apply</h4>
              <p>
                If you are excited to build something you can be proud of, drop a line to our team. Please share your background and tell us which of the 8 wellness dimensions you are most passionate about optimizing.
              </p>
              <a 
                href="mailto:team@divinityscience.com" 
                className="btn btn-primary" 
                style={{ marginTop: "20px", display: "inline-flex", width: "100%" }}
              >
                Submit Profile
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
