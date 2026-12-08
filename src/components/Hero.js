import React, { useState, useEffect } from "react";
import { portfolioData } from "../data/portfolioData";
import {
  DownloadIcon,
  ArrowRightIcon,
  LinkedinIcon,
  GithubIcon,
  MailIcon,
} from "./Icons";
import "../styles/Hero.css";

// Automatically loads src/assets/images/profile.jpg (or .png/.webp) if present
let profileImageSrc = null;
try {
  const imagesContext = require.context(
    "../assets/images",
    false,
    /profile\.(png|jpe?g|webp)$/i
  );
  const keys = imagesContext.keys();
  if (keys.length > 0) {
    profileImageSrc = imagesContext(keys[0]);
  }
} catch (err) {
  profileImageSrc = null;
}

const Hero = () => {
  const { personal } = portfolioData;
  const roles = personal.typingRoles;

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [photoError, setPhotoError] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplayedText(roles[0]);
      return;
    }

    const currentFullText = roles[roleIndex];
    const typingSpeed = isDeleting ? 42 : 78;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentFullText.length) {
        setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentFullText.length) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentFullText.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, roles]);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const section = document.getElementById("projects");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        {/* Left Column */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="status-dot" />
            <span>Open to Software &amp; Python Full Stack Roles</span>
          </div>

          <p className="hero-greeting">Hello, I&apos;m</p>
          <h1 className="hero-name">{personal.name}</h1>

          <div className="hero-typing-wrapper" aria-live="polite">
            <span className="typing-prefix">&gt; </span>
            <span className="typing-text">{displayedText}</span>
            <span className="typing-cursor" aria-hidden="true">|</span>
          </div>

          <p className="hero-description">{personal.heroIntro}</p>

          <div className="hero-cta-group">
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="btn btn-primary"
            >
              <span>View Projects</span>
              <ArrowRightIcon size={17} />
            </a>

            <a
              href={personal.resumePath}
              download={personal.resumeFileName}
              className="btn btn-secondary"
            >
              <DownloadIcon size={17} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-pill"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon size={18} />
              <span>LinkedIn</span>
            </a>

            <a
              href={personal.github.profileUrl || "#github"}
              target={personal.github.profileUrl ? "_blank" : undefined}
              rel={personal.github.profileUrl ? "noopener noreferrer" : undefined}
              className="social-pill"
              aria-label="GitHub Profile"
            >
              <GithubIcon size={18} />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${personal.email}`}
              className="social-pill"
              aria-label="Send Email"
            >
              <MailIcon size={18} />
              <span>{personal.email}</span>
            </a>
          </div>
        </div>

        {/* Right Column: Photograph Frame */}
        <div className="hero-visual">
          <div className="photo-glass-frame glass-card">
            <div className="photo-glow-ring" />
            {profileImageSrc && !photoError ? (
              <img
                src={profileImageSrc}
                alt="Koosa Bhanu Prasad — Python Full Stack Developer"
                className="hero-photo"
                onError={() => setPhotoError(true)}
              />
            ) : (
              <div
                className="hero-photo-placeholder"
                role="img"
                aria-label="Koosa Bhanu Prasad portrait placeholder"
              >
                <span className="initials-badge">KBP</span>
                <p className="placeholder-title">{personal.role}</p>
                <p className="placeholder-hint">
                  Add your photo at <code>src/assets/images/profile.jpg</code>
                </p>
              </div>
            )}
            <div className="photo-caption-bar">
              <span className="caption-stack">
                Python • Django • REST API • React.js
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
