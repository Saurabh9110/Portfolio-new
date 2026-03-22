import React from 'react';
import { motion } from 'framer-motion';
import {
  SiCplusplus, SiPython, SiC, SiLinux,
  SiMysql, SiDocker, SiKubernetes, SiJenkins,
} from 'react-icons/si';
import { FaCloud, FaJava, FaAws } from 'react-icons/fa';
import './Skills.css';

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay, ease: 'easeOut' } },
});

const languages = [
  { name: 'C++', icon: <SiCplusplus />, color: '#00599C' },
  { name: 'Python', icon: <SiPython />, color: '#3776AB' },
  { name: 'C', icon: <SiC />, color: '#A8B9CC' },
  { name: 'Java', icon: <FaJava />, color: '#ED8B00' },
  { name: 'Linux', icon: <SiLinux />, color: '#FCC624' },
];

const tools = [
  { name: 'MySQL', icon: <SiMysql />, color: '#4479A1' },
  { name: 'Apache CloudStack', icon: <FaCloud />, color: '#00b4d8' },
  { name: 'AWS', icon: <FaAws />, color: '#FF9900' },
  { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
  { name: 'Kubernetes', icon: <SiKubernetes />, color: '#326CE5' },
  { name: 'Jenkins', icon: <SiJenkins />, color: '#D33833' },
];

const softSkills = [
  { name: 'Problem-Solving', emoji: '🧩' },
  { name: 'Teamwork', emoji: '🤝' },
  { name: 'Adaptability', emoji: '🔄' },
  { name: 'Analytical Thinking', emoji: '🔍' },
];

const SkillGroup = ({ title, items, type, delay }) => (
  <motion.div
    className="skill-group card"
    variants={fadeUp(delay)}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, amount: 0.2 }}
  >
    <h3 className="skill-group-title">{title}</h3>
    <div className={`skill-items ${type === 'soft' ? 'soft-grid' : 'tech-grid'}`}>
      {items.map((item) => (
        <div key={item.name} className={`skill-chip ${type === 'soft' ? 'chip-soft' : 'chip-tech'}`}>
          {item.icon && (
            <span className="chip-icon" style={{ color: item.color }}>
              {item.icon}
            </span>
          )}
          {item.emoji && <span className="chip-emoji">{item.emoji}</span>}
          <span className="chip-label">{item.name}</span>
        </div>
      ))}
    </div>
  </motion.div>
);

const Skills = () => (
  <section id="skills">
    <div className="container">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <p className="section-tag">{'//' + ' what I know'}</p>
        <h2 className="section-title">Technical Skills</h2>
        <div className="section-divider" />
      </motion.div>

      <div className="skills-grid">
        <SkillGroup title="Languages" items={languages} type="tech" delay={0.1} />
        <SkillGroup title="Tools & Platforms" items={tools} type="tech" delay={0.2} />
        <SkillGroup title="Soft Skills" items={softSkills} type="soft" delay={0.3} />
      </div>
    </div>
  </section>
);

export default Skills;
