"use client";

import { useEffect, useRef, useState } from "react";

// Animated counter hook
function useCounter(target, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldStart) return;
    let start = 0;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, shouldStart]);
  return count;
}

export default function SocialProof() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const dim = useCounter(8, 1800, visible);
  const privacy = useCounter(100, 2200, visible);
  const companion = useCounter(24, 1600, visible);
  const recovery = useCounter(85, 2000, visible);

  return (
    <section ref={sectionRef} className="social-proof-section">
      <div className="container">
        <div className="social-proof-header reveal-on-scroll">
          <span className="social-proof-eyebrow">By the Numbers</span>
          <h2 className="serif-title social-proof-title">Built for real impact.</h2>
        </div>
        <div className="social-proof-grid reveal-on-scroll">
          <div className="proof-stat">
            <span className="proof-number">{dim}</span>
            <span className="proof-label">Dimensions of Wellness</span>
            <span className="proof-desc">A clinically grounded model spanning physical, emotional, intellectual, social, spiritual, environmental, financial, and occupational health.</span>
          </div>
          <div className="proof-stat">
            <span className="proof-number">{companion}/7</span>
            <span className="proof-label">Always-On Companion</span>
            <span className="proof-desc">Your wellness companion is available around the clock for check-ins, guidance, and proactive health nudges.</span>
          </div>
          <div className="proof-stat">
            <span className="proof-number">{recovery}%</span>
            <span className="proof-label">Recovery Improvement</span>
            <span className="proof-desc">Users report measurable gains in sleep quality, stress recovery, and daily energy within the first 30 days.</span>
          </div>
          <div className="proof-stat">
            <span className="proof-number">{privacy}%</span>
            <span className="proof-label">Private and Secure</span>
            <span className="proof-desc">Your biometric data never leaves your control. Zero third-party sharing, zero ad targeting, zero compromise.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
