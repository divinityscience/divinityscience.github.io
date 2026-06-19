"use client";

import { useRef } from "react";

const DIMENSIONS_DATA = [
  {
    dimension: "physical",
    title: "Physical Wellness",
    number: "01",
    description: "Balance physiological energy, sleep architecture, and metabolic states to optimize physical capacity and vitality.",
    physics: "Thermodynamics and Energy Balance",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v8H2z" />
        <line x1="6" y1="1" x2="6" y2="23" />
      </svg>
    )
  },
  {
    dimension: "emotional",
    title: "Emotional Wellness",
    number: "02",
    description: "Identify and smooth emotional turbulence, enabling self-healing, resilience, and daily mindfulness.",
    physics: "Resilience and Balance",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    )
  },
  {
    dimension: "intellectual",
    title: "Intellectual Wellness",
    number: "03",
    description: "Foster cognitive clarity, cultivate curiosity, and schedule regular mental restoration moments.",
    physics: "Cognitive Harmony",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </svg>
    )
  },
  {
    dimension: "social",
    title: "Social Wellness",
    number: "04",
    description: "Build supportive communities and nurture deep, meaningful relationships that enrich your life.",
    physics: "Community Synergy",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    )
  },
  {
    dimension: "spiritual",
    title: "Spiritual Wellness",
    number: "05",
    description: "Align core values and mindfulness practices to construct a centered foundation for daily living.",
    physics: "Core Alignment",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        <path d="M2 12h20" />
      </svg>
    )
  },
  {
    dimension: "environmental",
    title: "Environmental Wellness",
    number: "06",
    description: "Cultivate spaces that support focus, sleep, and restorative energy by optimizing light and noise cycles.",
    physics: "Ambient Integration",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    )
  },
  {
    dimension: "financial",
    title: "Financial Wellness",
    number: "07",
    description: "Model resource security and minimize economic stress to foster stability and peace of mind.",
    physics: "Resource Security",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    )
  },
  {
    dimension: "occupational",
    title: "Occupational Wellness",
    number: "08",
    description: "Align daily activities and work objectives with your core strengths to experience fulfillment and peak flow.",
    physics: "Flow Dynamics",
    icon: (
      <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    )
  }
];

function DimensionCard({ dimension, title, number, description, physics, icon }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty("--x", `${x}px`);
    cardRef.current.style.setProperty("--y", `${y}px`);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="dim-card reveal-on-scroll"
      data-dimension={dimension}
    >
      {/* Watermark number */}
      <span className="dim-card-number">{number}</span>

      {/* Icon */}
      <div className="dim-card-icon">
        {icon}
      </div>

      {/* Content */}
      <h3 className="dim-card-title">{title}</h3>
      <p className="dim-card-desc">{description}</p>

      {/* Science tag */}
      <div className="dim-card-tag">
        <div className="dim-card-tag-dot"></div>
        <span>Science: <strong>{physics}</strong></span>
      </div>
    </div>
  );
}

export default function Dimensions() {
  return (
    <section id="dimensions" className="section dim-section">
      <div className="container">

        {/* Centered Header */}
        <div className="dim-header reveal-on-scroll">
          <div className="hero-badge">
            <div className="hero-badge-dot"></div>
            <span>8 Dimensions of Wellness</span>
          </div>
          <h2 className="serif-title dim-headline">
            The Architecture of Human Wellness
          </h2>
          <p className="dim-subtitle">
            Human health is a multi-dimensional system. We calibrate and support your wellness across eight core vectors using proven science.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="dim-grid">
          {DIMENSIONS_DATA.map((data) => (
            <DimensionCard key={data.dimension} {...data} />
          ))}
        </div>

      </div>
    </section>
  );
}
