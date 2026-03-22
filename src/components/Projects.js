import React from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaCloud, FaBrain } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    title: 'AI Legal Document Analyser',
    date: 'May 2024',
    icon: <FaBrain />,
    color: '#7c3aed',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.15), rgba(0,212,255,0.05))',
    link: '#',
    tags: ['Python', 'HTML', 'ML', 'Next.js', 'Predictive Analysis'],
    bullets: [
      'Automated web application that replaces the laborious process of manually analysing legal documents, saving hours of review time.',
      'Leveraged cutting-edge technologies including Next.js and machine learning models to extract relevant information and identify potential risks from legal documents.',
      'Integrated ML Predictive Analysis to flag high-risk clauses and summarize document intent for non-legal users.',
    ],
  },
  {
    title: 'Real Time Monitoring & Alerting System',
    date: 'May 2025',
    icon: <FaCloud />,
    color: '#FF9900',
    gradient: 'linear-gradient(135deg, rgba(255,153,0,0.12), rgba(0,212,255,0.05))',
    link: '#',
    tags: ['AWS EC2', 'CloudWatch', 'S3', 'Python', 'Terraform', 'JSON', 'SNS'],
    bullets: [
      'Designed and deployed a CloudWatch-based real-time monitoring system; configured EC2 to push logs to CloudWatch with custom metrics and alarms for error detection.',
      'Automated notifications through SNS to instantly alert on application issues, reducing detection-to-response time significantly.',
      'Implemented a fully automated monitoring pipeline with CloudWatch Dashboards for system health visualization, enabling quick detection, analysis, and response to application issues.',
    ],
  },
];

const Projects = () => (
  <section id="projects" className="projects-section">
    <div className="projects-bg" />
    <div className="container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-tag">{'// what I\'ve built'}</p>
        <h2 className="section-title">Projects</h2>
        <div className="section-divider" />
      </motion.div>

      <div className="projects-list">
        {projects.map((project, i) => (
          <motion.div
            key={project.title}
            className="project-card card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <div className="project-header" style={{ background: project.gradient }}>
              <div className="project-icon" style={{ color: project.color, background: `${project.color}22` }}>
                {project.icon}
              </div>
              <div className="project-meta">
                <span className="project-number">0{i + 1}</span>
                <h3 className="project-title">{project.title}</h3>
                <span className="project-date">{project.date}</span>
              </div>
              <a
                href={project.link}
                className="project-link-btn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View project"
              >
                <FaExternalLinkAlt />
              </a>
            </div>

            <div className="project-body">
              <ul className="project-bullets">
                {project.bullets.map((b, idx) => (
                  <li key={idx} className="project-bullet">
                    <span className="bullet-dot" />
                    {b}
                  </li>
                ))}
              </ul>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
