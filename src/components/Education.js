import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaMapMarkerAlt } from 'react-icons/fa';
import './Education.css';

const education = [
  {
    degree: 'B.Tech – Computer Science & Engineering',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    period: 'Aug 2023 – Present',
    score: 'CGPA: 6.54',
    scoreLabel: 'CGPA',
    current: true,
  },
  {
    degree: 'Intermediate – PCM',
    institution: 'Regional Secondary School',
    location: 'Madhubani, Bihar',
    period: 'Mar 2022 – May 2023',
    score: '67%',
    scoreLabel: 'Percentage',
    current: false,
  },
  {
    degree: 'Matriculation',
    institution: 'Regional Secondary School',
    location: 'Madhubani, Bihar',
    period: 'Mar 2019 – May 2020',
    score: '71%',
    scoreLabel: 'Percentage',
    current: false,
  },
];

const Education = () => (
  <section id="education">
    <div className="container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-tag">{'// academic journey'}</p>
        <h2 className="section-title">Education</h2>
        <div className="section-divider" />
      </motion.div>

      <div className="edu-timeline">
        {education.map((edu, i) => (
          <motion.div
            key={edu.degree}
            className={`edu-item ${edu.current ? 'edu-current' : ''}`}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.12 }}
          >
            <div className="edu-dot">
              <FaGraduationCap />
            </div>
            <div className="edu-line" />

            <div className="edu-card card">
              {edu.current && (
                <span className="current-badge">
                  <span className="current-dot" />
                  Current
                </span>
              )}

              <h3 className="edu-degree">{edu.degree}</h3>
              <p className="edu-institution">{edu.institution}</p>

              <div className="edu-meta">
                <span className="edu-location">
                  <FaMapMarkerAlt /> {edu.location}
                </span>
                <span className="edu-period">{edu.period}</span>
              </div>

              <div className="edu-score-wrap">
                <span className="edu-score-label">{edu.scoreLabel}</span>
                <span className="edu-score gradient-text">{edu.score}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
