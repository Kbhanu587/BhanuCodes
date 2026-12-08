import React, { useState } from "react";
import { portfolioData } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";
import {
  MailIcon,
  LinkedinIcon,
  GithubIcon,
  MapPinIcon,
  SendIcon,
} from "./Icons";
import "../styles/Contact.css";

const Contact = () => {
  const { personal, contact } = portfolioData;
  const [ref, isVisible] = useScrollReveal();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your full name.";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!formData.subject.trim()) return "Please enter a subject.";
    if (formData.message.trim().length < 10) {
      return "Please write a message of at least 10 characters.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus({ type: "error", message: validationError });
      return;
    }

    // If Web3Forms key is configured, send directly via API
    if (contact.web3formsAccessKey) {
      setSubmitting(true);
      setStatus({ type: "idle", message: "" });

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: contact.web3formsAccessKey,
            name: formData.name,
            email: formData.email,
            subject: `[Portfolio] ${formData.subject}`,
            message: formData.message,
          }),
        });

        const result = await response.json();
        if (result.success) {
          setStatus({
            type: "success",
            message: "Thank you! Your message has been delivered to my inbox.",
          });
          setFormData({ name: "", email: "", subject: "", message: "" });
        } else {
          throw new Error(result.message || "Submission failed");
        }
      } catch (err) {
        setStatus({
          type: "error",
          message: `Could not send automatically. Please email me directly at ${personal.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Genuine fallback when no API key is configured: launch pre-filled email client
    const mailtoSubject = encodeURIComponent(formData.subject);
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${personal.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus({
      type: "info",
      message: `Opening your email client to send this message to ${personal.email}.`,
    });
  };

  return (
    <section id="contact" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? "is-visible" : ""}`}
      >
        <div className="section-header">
          <span className="section-eyebrow">06. Get In Touch</span>
          <h2 className="section-title">Contact &amp; Opportunities</h2>
          <p className="section-subtitle">
            Interested in discussing Python Full Stack roles, backend engineering, or software development opportunities? Reach out directly.
          </p>
        </div>

        <div className="contact-grid">
          {/* Contact Info Cards */}
          <div className="contact-info-list">
            <a href={`mailto:${personal.email}`} className="glass-card contact-item">
              <div className="contact-icon">
                <MailIcon size={20} />
              </div>
              <div>
                <span className="contact-label">Email</span>
                <p className="contact-value">{personal.email}</p>
              </div>
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card contact-item"
            >
              <div className="contact-icon">
                <LinkedinIcon size={20} />
              </div>
              <div>
                <span className="contact-label">LinkedIn</span>
                <p className="contact-value">linkedin.com/in/bhanu-prasad-8584b5259</p>
              </div>
            </a>

            <div className="glass-card contact-item">
              <div className="contact-icon">
                <GithubIcon size={20} />
              </div>
              <div>
                <span className="contact-label">GitHub</span>
                {personal.github.profileUrl ? (
                  <a
                    href={personal.github.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-value contact-link"
                  >
                    {personal.github.profileUrl}
                  </a>
                ) : (
                  <p className="contact-value muted">Profile URL configurable in data</p>
                )}
              </div>
            </div>

            <div className="glass-card contact-item">
              <div className="contact-icon">
                <MapPinIcon size={20} />
              </div>
              <div>
                <span className="contact-label">Location</span>
                <p className="contact-value">{personal.location}</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="glass-card contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Software Developer Opportunity / Project Inquiry"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
              />
            </div>

            {status.type !== "idle" && (
              <div
                className={`form-feedback feedback-${status.type}`}
                role="status"
              >
                {status.message}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary submit-btn"
              disabled={submitting}
            >
              <SendIcon size={17} />
              <span>{submitting ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
