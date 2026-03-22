import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaHeart } from 'react-icons/fa';
import './Achievements.css';

const achievements = [
  {
    icon: <FaTrophy />,
    color: '#f59e0b',
    colorDim: 'rgba(245, 158, 11, 0.12)',
    title: 'Hackathon: Concoction 2024',
    subtitle: 'Intra-University Tech Fusion – Collaborated with upGrad Campus',
    date: 'April 2024',
    description: 'Secured 5th position in the Intra-University Tech Fusion competition, competing against talented peers in a challenging multi-domain hackathon. The event was conducted in collaboration with upGrad Campus.',
    badge: '5th Place 🏅',
  },
  {
    icon: <FaHeart />,
    color: '#ef4444',
    colorDim: 'rgba(239, 68, 68, 0.12)',
    title: 'Volunteered at NGO',
    subtitle: 'Communication & Public Speaking Experience',
    date: 'July 2024',
    description: 'Contributed to community development by organizing events, assisting in Blood donation camps, teaching underprivileged students, and supporting community groups — enhancing leadership, empathy and teamwork skills.',
    badge: 'Community Impact 💛',
  },
];

const Achievements = () => (
  <section id="achievements">
    <div className="container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-tag">{'// milestones'}</p>
        <h2 className="section-title">Achievements</h2>
        <div className="section-divider" />
      </motion.div>

      <div className="achievements-grid">
        {achievements.map((item, i) => (
          <motion.div
            key={item.title}
            className="achievement-card card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
          >
            <div className="achievement-top">
              <div
                className="achievement-icon"
                style={{ color: item.color, background: item.colorDim }}
              >
                {item.icon}
              </div>
              <span
                className="achievement-badge"
                style={{ color: item.color, borderColor: item.color + '55', background: item.colorDim }}
              >
                {item.badge}
              </span>
            </div>

            <h3 className="achievement-title">{item.title}</h3>
            <p className="achievement-subtitle">{item.subtitle}</p>
            <span className="achievement-date">{item.date}</span>
            <p className="achievement-desc">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Achievements;
