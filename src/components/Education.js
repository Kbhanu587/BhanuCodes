import React from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { GraduationCapIcon } from "./Icons";
import "../styles/Education.css";

const Education = () => {
  const { education } = portfolioData;
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "is-visible" : ""}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">04. Education</span>
          <h2 className="section-title">Academic Background</h2>
        </div>

        <div className="education-timeline">
          {education.map((edu, index) => (
            <div key={index} className="timeline-item">
              <div className="timeline-marker">
                <GraduationCapIcon size={18} />
              </div>

              <div className="glass-card education-card">
                <div className="education-top">
                  <div>
                    <h3 className="education-degree">{edu.degree}</h3>
                    <p className="education-institution">
                      {edu.institution} • <span>{edu.location}</span>
                    </p>
                  </div>
                  <span className="education-period">{edu.period}</span>
                </div>

                <div className="education-score-badge">{edu.score}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
