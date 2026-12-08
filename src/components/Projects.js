import React, { useState, useEffect } from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  CodeIcon,
  ExternalLinkIcon,
  CheckCircleIcon,
  CloseIcon,
} from "./Icons";
import "../styles/Projects.css";

const Projects = () => {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);
  const [ref, isVisible] = useScrollReveal();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "is-visible" : ""}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">03. Featured Projects</span>
          <h2 className="section-title">Full-Stack &amp; Machine Learning Builds</h2>
          <p className="section-subtitle">
            End-to-end applications built with Python, Flask, Django, relational databases, and machine learning models.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article key={project.id} className="glass-card project-card">
              {/* Architectural Visual Header */}
              <div className={`project-banner banner-${project.accentType}`}>
                <div className="banner-grid-overlay" />
                <span className="project-period">{project.period}</span>
                <div className="project-metrics-strip">
                  {project.metrics.map((metric) => (
                    <span key={metric} className="metric-chip">
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-desc">{project.shortDescription}</p>

                <ul className="project-feature-list">
                  {project.features.slice(0, 2).map((feat, i) => (
                    <li key={i}>
                      <CheckCircleIcon size={15} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="project-tech-row">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedProject(project)}
                  >
                    View Details
                  </button>

                  <div className="project-links">
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        <CodeIcon size={15} />
                        <span>Code</span>
                      </a>
                    ) : (
                      <span
                        className="repo-status-badge"
                        title="Repository link will be added once published"
                      >
                        {project.statusLabel}
                      </span>
                    )}

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        <ExternalLinkIcon size={15} />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="glass-card modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <span className="section-eyebrow">{selectedProject.period}</span>
                <h3 id="modal-project-title" className="modal-title">
                  {selectedProject.title}
                </h3>
                <p className="modal-subtitle">{selectedProject.subtitle}</p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <p className="modal-desc">{selectedProject.shortDescription}</p>

            <h4 className="modal-section-label">Key Implementation Highlights</h4>
            <ul className="modal-features">
              {selectedProject.features.map((feat, index) => (
                <li key={index}>
                  <CheckCircleIcon size={16} />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <h4 className="modal-section-label">Technology Stack</h4>
            <div className="project-tech-row">
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="modal-actions">
              {selectedProject.repoUrl ? (
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <CodeIcon size={17} />
                  <span>View Source Code</span>
                </a>
              ) : (
                <span className="repo-status-badge">
                  Source Code Unavailable — Publishing to GitHub Soon
                </span>
              )}

              {selectedProject.demoUrl ? (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <ExternalLinkIcon size={17} />
                  <span>Live Demo</span>
                </a>
              ) : (
                <span className="repo-status-badge">Deployment Coming Soon</span>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
