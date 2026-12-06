import React from 'react';
import { motion as Motion } from 'framer-motion';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import '../styles/WorkExperience.css';

const experiences = [
  {
    role: 'System Architect (Exiger Technologies)',
    company: 'Arm',
    period: 'Sep 2026 – Present · 4 mos',
    current: true,
    points: [],
  },
  {
    role: 'AI - Data Scientist',
    company: 'Target',
    employmentType: 'Apprenticeship',
    period: 'Aug 2026 – Sep 2026 · 2 mos',
    location: 'Hybrid',
    current: false,
    points: [],
  },
  {
    role: 'Artificial Intelligence & Data Engineering Intern',
    company: 'Frugality',
    period: 'Jan 2026 – May 2026 · 5 mos',
    current: false,
    skills: ['Artificial Intelligence (AI)', 'Agentic AI Development', '+1 skill'],
    points: [
      'Architected a multi-agent AI system using LangGraph to orchestrate LLM workflows',
      'Improved task routing efficiency and reduced manual intervention',
      'Designed structured pipelines for data processing and integrated SQL-based analytics',
    ],
  },
  {
    role: 'Team Lead · Core Team · Web Developer',
    company: 'TechHub :: Community',
    period: 'Jan 2024 – May 2026 · 2 yrs 5 mos',
    location: 'Bengaluru, Karnataka, India',
    current: false,
    skills: ['JavaScript', 'Back-End Web Development', '+2 skills'],
    points: [
      'Team Lead — Jun 2025 – May 2026 · 1 yr',
      'Core Team — Aug 2024 – May 2026 · 1 yr 10 mos',
      'Web Developer — Jan 2024 – May 2026 · 2 yrs 5 mos',
    ],
  },
  {
    role: 'Android Developer',
    company: 'MindMatrixEd',
    employmentType: 'Internship',
    period: 'Feb 2026 – Apr 2026 · 3 mos',
    current: false,
    points: [],
  },
  {
    role: 'Full-stack Developer',
    company: 'MentxTV',
    employmentType: 'Internship',
    period: 'Jul 2025 – Sep 2025 · 3 mos',
    current: false,
    points: [
      'Built and deployed a full-stack news management portal using React, Node.js, Express, and MongoDB',
      'Implemented role-based access control, secure authentication, and Cloudinary image uploads',
      'Responsive UI deployed on Vercel',
    ],
  },
  {
    role: 'Intern',
    company: 'Bharat Intern',
    employmentType: 'Internship',
    period: 'Aug 2024 – Jan 2025 · 6 mos',
    location: 'Bengaluru, Karnataka, India',
    current: false,
    skills: ['Full-Stack Development', 'Machine Learning', '+3 skills'],
    points: [],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45 },
  },
};

const WorkExperience = () => {
  return (
    <section id="experience" className="experience section">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Career Path</span>
        <h2 className="section-title">
          Work <span className="gradient-text">Experience</span>
        </h2>
        <p className="section-subtitle">My professional journey</p>
      </Motion.div>

      <Motion.div
        className="timeline"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
      >
        {experiences.map((exp, index) => (
          <Motion.div
            key={`${exp.company}-${exp.role}`}
            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
            variants={itemVariants}
          >
            <div className={`timeline-dot ${exp.current ? 'active' : ''}`} />
            <div className="timeline-card glass-card">
              <div className="timeline-card-top">
                <div>
                  <h3>{exp.role}</h3>
                  <p className="timeline-company">
                    {exp.company}
                    {exp.employmentType && <span> · {exp.employmentType}</span>}
                  </p>
                </div>
                {exp.current && <span className="timeline-current">Current</span>}
              </div>

              <div className="timeline-meta">
                <p className="timeline-date">
                  <FiCalendar aria-hidden="true" /> {exp.period}
                </p>
                {exp.location && (
                  <p className="timeline-location">
                    <FiMapPin aria-hidden="true" /> {exp.location}
                  </p>
                )}
              </div>

              {exp.points.length > 0 && (
                <ul className="timeline-points">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              )}

              {exp.skills && (
                <div className="timeline-skills">
                  {exp.skills.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Motion.div>
        ))}
      </Motion.div>
    </section>
  );
};

export default WorkExperience;
