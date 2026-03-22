import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaAward } from 'react-icons/fa';
import './Training.css';

const Training = () => (
  <section id="training" className="training-section">
    <div className="container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-tag">{'// hands-on learning'}</p>
        <h2 className="section-title">Training</h2>
        <div className="section-divider" />
      </motion.div>

      <motion.div
        className="training-card card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <div className="training-top">
          <div className="training-icon">
            <FaCode />
          </div>
          <div className="training-info">
            <h3 className="training-title">Data Structure and Algorithm</h3>
            <p className="training-org">
              <span className="org-name">CSE Pathsala</span>
              <a
                href="#training"
                className="cert-badge"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaAward /> Certificate
              </a>
            </p>
            <span className="training-date">May 2025 – June 2025</span>
          </div>
        </div>

        <ul className="training-bullets">
          <li>
            <span className="bullet-accent">▹</span>
            Gained strong proficiency in core Data Structures including
            <strong> Arrays, Linked Lists, Stacks, Queues, Trees, Graphs, </strong>
            and <strong>Heaps</strong>, improving problem-solving efficiency by
            <span className="highlight-stat"> 30%</span>.
          </li>
          <li>
            <span className="bullet-accent">▹</span>
            Implemented and analyzed key algorithms including
            <strong> Sorting, Searching, Greedy Algorithms, Divide &amp; Conquer, Dynamic Programming, </strong>
            and <strong>Backtracking</strong>, achieving optimized solutions with reduced time complexity.
          </li>
        </ul>

        <div className="training-topics">
          {['Arrays', 'Linked Lists', 'Stacks', 'Queues', 'Trees', 'Graphs', 'Heaps',
            'Sorting', 'Greedy', 'Dynamic Programming', 'Backtracking'].map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

export default Training;
