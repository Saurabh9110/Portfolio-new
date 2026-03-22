import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt } from 'react-icons/fa';
import './Certificates.css';

const certs = [
  {
    title: 'Networking and Security',
    org: 'NPTEL',
    date: 'May 2024',
    color: '#f59e0b',
    colorDim: 'rgba(245,158,11,0.1)',
    link: '#',
  },
  {
    title: 'Data Structure and Algorithm',
    org: 'CSE Pathshala',
    date: 'April 2024',
    color: '#00d4ff',
    colorDim: 'rgba(0,212,255,0.1)',
    link: '#',
  },
];

const Certificates = () => (
  <section id="certificates" className="certificates-section">
    <div className="container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-tag">{'// credentialed'}</p>
        <h2 className="section-title">Certificates</h2>
        <div className="section-divider" />
      </motion.div>

      <div className="certs-grid">
        {certs.map((cert, i) => (
          <motion.div
            key={cert.title}
            className="cert-card card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <div
              className="cert-icon-wrap"
              style={{ color: cert.color, background: cert.colorDim }}
            >
              <FaCertificate />
            </div>

            <div className="cert-info">
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-org">{cert.org}</p>
              <span className="cert-date">{cert.date}</span>
            </div>

            <a
              href={cert.link}
              className="cert-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View certificate"
            >
              <FaExternalLinkAlt />
            </a>

            <div
              className="cert-glow"
              style={{ background: cert.color }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Certificates;
