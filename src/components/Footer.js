import React from "react";
import { portfolioData } from "../data/portfolioData";
import "../styles/Footer.css";

const Footer = () => {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {year} <strong>{personal.name}</strong>. Built with React.js.
        </p>
        <p className="footer-location">{personal.location}</p>
      </div>
    </footer>
  );
};

export default Footer;
