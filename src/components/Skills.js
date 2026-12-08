import React from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import "../styles/Skills.css";

const Skills = () => {
  const { skills } = portfolioData;
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "is-visible" : ""}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">02. Technical Skills</span>
          <h2 className="section-title">Tools, Frameworks &amp; Core Stack</h2>
          <p className="section-subtitle">
            Technologies and software engineering practices applied across my full-stack and machine learning projects.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((group) => (
            <div key={group.category} className="glass-card skill-category-card">
              <h3 className="skill-category-title">{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((skill) => (
                  <span key={skill} className="skill-tag">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
