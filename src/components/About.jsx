import React from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiCpu,
  FiDownload,
  FiLayers,
  FiMapPin,
  FiSmartphone,
  FiZap,
} from 'react-icons/fi';
import '../styles/About.css';

const highlights = [
  { value: 'Arm', label: 'System Architect (Exiger Tech)' },
  { value: '7+', label: 'Industry & Community Roles' },
  { value: '2.4 yrs', label: 'TechHub :: Community Lead' },
  { value: '300+', label: 'Hack-Nocturne Participants' },
];

const domains = [
  {
    icon: <FiCpu />,
    title: 'Agentic AI & Data Science',
    desc: 'Multi-agent LLM orchestration with LangGraph, data pipelines, SQL analytics, and applied ML.',
  },
  {
    icon: <FiLayers />,
    title: 'System Architecture & Full-Stack',
    desc: 'End-to-end architecture across React, Next.js, TypeScript, Node.js, Express, and MongoDB.',
  },
  {
    icon: <FiSmartphone />,
    title: 'Android & Product Engineering',
    desc: 'Building responsive mobile and web interfaces with clean authentication, RBAC, and cloud media.',
  },
];

const About = () => {
  return (
    <section className="section about-section" id="about">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Overview</span>
        <h2 className="section-title">
          Engineering <span className="gradient-text">at Scale &amp; Intelligence</span>
        </h2>
        <p className="section-subtitle">
          Bridging systems architecture, agentic AI workflows, and production full-stack software.
        </p>
      </Motion.div>

      <div className="bento-grid">
        <Motion.article
          className="bento-card bento-story glass-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="bento-card-top">
            <span className="bento-badge">
              <FiZap /> About Me
            </span>
            <span className="bento-loc">
              <FiMapPin /> Bengaluru, India
            </span>
          </div>

          <h3>Turning complex systems and AI ideas into reliable reality.</h3>
          <p>
            I&apos;m currently working as a <strong>System Architect (Exiger Technologies) at Arm</strong>,
            following hands-on roles in <strong>AI &amp; Data Science at Target</strong> and{' '}
            <strong>AI &amp; Data Engineering at Frugality</strong>, where I architected LangGraph
            multi-agent LLM workflows and SQL-backed data pipelines.
          </p>
          <p>
            Alongside industry engineering across full-stack web (MentxTV) and Android development
            (MindMatrixEd), I spent over two years leading engineering initiatives and mentoring
            developers at <strong>TechHub :: Community</strong>, including organizing Hack-Nocturne
            for 300+ builders.
          </p>

          <div className="bento-actions">
            <a href="/BHARATH-GP-Resume.pdf" download className="btn-primary">
              <FiDownload /> Download Resume
            </a>
            <a href="#experience" className="btn-secondary">
              View Experience Timeline
            </a>
          </div>
        </Motion.article>

        <Motion.div
          className="bento-card bento-stats glass-card"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <span className="bento-badge">Snapshot</span>
          <div className="stats-grid">
            {highlights.map((item) => (
              <div key={item.label} className="stat-box">
                <span className="stat-value gradient-text">{item.value}</span>
                <span className="stat-label">{item.label}</span>
              </div>
            ))}
          </div>
        </Motion.div>

        {domains.map((domain, idx) => (
          <Motion.article
            key={domain.title}
            className="bento-card bento-domain glass-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, delay: 0.08 * (idx + 1) }}
          >
            <div className="domain-icon">{domain.icon}</div>
            <h4>{domain.title}</h4>
            <p>{domain.desc}</p>
          </Motion.article>
        ))}
      </div>
    </section>
  );
};

export default About;
