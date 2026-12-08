import React from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import "../styles/About.css";

const About = () => {
  const { about } = portfolioData;
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "is-visible" : ""}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">01. About Me</span>
          <h2 className="section-title">Engineering Foundation &amp; Approach</h2>
        </div>

        <div className="about-grid">
          <div className="glass-card about-summary-card">
            {about.summary.map((paragraph, index) => (
              <p key={index} className="about-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about-pillars">
            {about.highlights.map((item, idx) => (
              <div key={idx} className="glass-card pillar-card">
                <span className="pillar-index">0{idx + 1}</span>
                <div>
                  <h3 className="pillar-title">{item.title}</h3>
                  <p className="pillar-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
