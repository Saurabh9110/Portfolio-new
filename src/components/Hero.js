import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone, FaDownload } from 'react-icons/fa';
import { Link } from 'react-scroll';
import profileImg from '../assets/profile.png';
import saurabhCV from '../assets/saurabh cv.pdf';
import './Hero.css';

const socialLinks = [
  {
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/saurabh-raj00',
    color: '#0a66c2',
  },
  {
    icon: <FaGithub />,
    label: 'GitHub',
    href: 'https://github.com/Saurabh9110',
    color: '#e5e7eb',
  },
  {
    icon: <FaEnvelope />,
    label: 'Email',
    href: 'mailto:saurabhraj847211@gmail.com',
    color: '#ea4335',
  },
  {
    icon: <FaPhone />,
    label: '+91 6206975659',
    href: 'tel:+916206975659',
    color: '#22c55e',
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-bg-grid" />
      <div className="container">
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={fadeUp}>
            <span className="badge-dot" />
            Available for Opportunities
          </motion.div>

          <motion.h1 className="hero-name" variants={fadeUp}>
            Saurabh<br />
            <span className="gradient-text">Raj</span>
          </motion.h1>

          <motion.p className="hero-title" variants={fadeUp}>
            B.Tech CSE Student &nbsp;·&nbsp; Cloud & AI Enthusiast &nbsp;·&nbsp; Problem Solver
          </motion.p>

          <motion.p className="hero-desc" variants={fadeUp}>
            Passionate computer science student at Lovely Professional University, building
            impactful solutions with cloud technologies, AI/ML, and modern web frameworks.
          </motion.p>

          <motion.div className="hero-social" variants={fadeUp}>
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label={s.label}
              >
                <span className="social-icon" style={{ color: s.color }}>
                  {s.icon}
                </span>
                <span className="social-label">{s.label}</span>
              </a>
            ))}
          </motion.div>

          <motion.div className="hero-cta" variants={fadeUp}>
            <Link to="projects" smooth duration={600} offset={-80} className="btn-primary">
              View Projects
            </Link>
            <a 
              href={saurabhCV} 
              download="Saurabh_Raj_CV.pdf" 
              className="btn-cv"
            >
              <FaDownload /> Download CV
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-avatar"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          <div className="avatar-ring" />
          <div className="avatar-circle">
            <img src={profileImg} alt="Saurabh Raj" className="hero-profile-img" />
          </div>
          <div className="avatar-orbit" />
          <div className="tech-float tech-1">AWS</div>
          <div className="tech-float tech-2">Python</div>
          <div className="tech-float tech-3">Docker</div>
          <div className="tech-float tech-4">C++</div>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
};

export default Hero;
