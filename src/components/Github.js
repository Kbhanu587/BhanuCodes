import React, { useState, useEffect } from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import { GithubIcon, ExternalLinkIcon } from "./Icons";
import "../styles/Github.css";

const Github = () => {
  const { github } = portfolioData.personal;
  const [profileData, setProfileData] = useState(null);
  const [repos, setRepos] = useState([]);
  const [apiError, setApiError] = useState(false);
  const [ref, isVisible] = useScrollReveal();

  useEffect(() => {
    if (!github.enableLiveApiFetch || !github.username) return;

    let isMounted = true;
    const fetchGithubInfo = async () => {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${github.username}`),
          fetch(
            `https://api.github.com/users/${github.username}/repos?sort=updated&per_page=3`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error("GitHub API rate limit or username not found");
        }

        const userJson = await userRes.json();
        const reposJson = await reposRes.json();

        if (isMounted) {
          setProfileData(userJson);
          setRepos(Array.isArray(reposJson) ? reposJson : []);
        }
      } catch (err) {
        if (isMounted) setApiError(true);
      }
    };

    fetchGithubInfo();
    return () => {
      isMounted = false;
    };
  }, [github.enableLiveApiFetch, github.username]);

  const hasConfiguredProfile = Boolean(github.profileUrl);

  return (
    <section id="github" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "is-visible" : ""}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">05. Open Source &amp; Code</span>
          <h2 className="section-title">GitHub Profile &amp; Repositories</h2>
        </div>

        <div className="glass-card github-showcase-card">
          <div className="github-profile-row">
            <div className="github-identity">
              <div className="github-icon-box">
                <GithubIcon size={28} />
              </div>
              <div>
                <h3 className="github-heading">
                  {github.username
                    ? `@${github.username}`
                    : "GitHub Repositories — Publishing Soon"}
                </h3>
                <p className="github-subtext">
                  {profileData?.bio ||
                    "Source code repositories for CareerForge AI, ReUseTrack, and the Agriculture Land Recommendation System are currently being prepared for public release."}
                </p>
              </div>
            </div>

            {hasConfiguredProfile ? (
              <a
                href={github.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Visit GitHub Profile</span>
                <ExternalLinkIcon size={16} />
              </a>
            ) : (
              <span className="repo-status-badge">
                Configure <code>github.profileUrl</code> in <code>portfolioData.js</code>
              </span>
            )}
          </div>

          {/* Live Repository Cards (shown only when real GitHub API data is fetched) */}
          {repos.length > 0 && !apiError && (
            <div className="github-repos-grid">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="repo-mini-card"
                >
                  <div className="repo-mini-top">
                    <span className="repo-name">{repo.name}</span>
                    <ExternalLinkIcon size={14} />
                  </div>
                  <p className="repo-desc">
                    {repo.description || "Repository source code and documentation."}
                  </p>
                  {repo.language && (
                    <span className="tech-pill">{repo.language}</span>
                  )}
                </a>
              ))}
            </div>
          )}

          {/* Honest Status Note when repositories are not yet published */}
          {repos.length === 0 && (
            <div className="github-roadmap-strip">
              <div className="roadmap-item">
                <span className="roadmap-dot" />
                <span>CareerForge AI — Code cleanup &amp; README documentation</span>
              </div>
              <div className="roadmap-item">
                <span className="roadmap-dot" />
                <span>ReUseTrack — Django setup &amp; environment guide</span>
              </div>
              <div className="roadmap-item">
                <span className="roadmap-dot" />
                <span>Agriculture ML System — Model weights &amp; Flask runner</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Github;
