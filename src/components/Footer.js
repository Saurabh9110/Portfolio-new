import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Footer.css';

const links = [
  { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/saurabh-raj00', label: 'LinkedIn' },
  { icon: <FaGithub />, href: 'https://github.com/Saurabh9110', label: 'GitHub' },
  { icon: <FaEnvelope />, href: 'mailto:saurabhraj847211@gmail.com', label: 'Email' },
  { icon: <FaPhone />, href: 'tel:+916206975659', label: 'Phone' },
];

const Footer = () => (
  <footer id="footer" className="footer-section">
    <div className="footer-glow" />
    <div className="container">
      <motion.div
        className="footer-inner"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="footer-cta">
          <p className="footer-tag section-tag">{'// let\'s connect'}</p>
          <h2 className="footer-heading">
            Have a project in mind?<br />
            <span className="gradient-text">Let's talk.</span>
          </h2>
          <a href="mailto:saurabhraj847211@gmail.com" className="btn-primary footer-btn">
            Send an Email
          </a>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-name">
            <span className="gradient-text">Saurabh Raj</span>
            <span className="footer-copy"> &nbsp;·&nbsp; B.Tech CSE @ LPU &nbsp;·&nbsp; 2023–Present</span>
          </p>

          <div className="footer-links">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
                aria-label={l.label}
                title={l.label}
              >
                {l.icon}
              </a>
            ))}
          </div>
        </div>

        <p className="footer-made">Made with ❤️ using React &nbsp;·&nbsp; © 2025 Saurabh Raj</p>
      </motion.div>
    </div>
  </footer>
);

export default Footer;
