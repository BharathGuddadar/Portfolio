import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGitBranch,
  FiLayers,
  FiMessageSquare,
  FiMonitor,
  FiTerminal,
} from 'react-icons/fi';
import { FaAws, FaCss3Alt, FaJava } from 'react-icons/fa6';
import {
  SiAndroid,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiGnubash,
  SiGooglecloud,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiRedux,
  SiScikitlearn,
  SiTensorflow,
  SiTypescript,
} from 'react-icons/si';
import { TbApi, TbBrain, TbSql, TbVectorTriangle } from 'react-icons/tb';
import '../styles/SkillSpheres.css';

const skillsData = [
  {
    id: 'ai',
    icon: FiCpu,
    title: 'AI / Machine Learning',
    skills: [
      { name: 'Agentic AI', icon: TbBrain, color: '#c084fc' },
      { name: 'NLP', icon: FiMessageSquare, color: '#38bdf8' },
      { name: 'LLMs', icon: SiHuggingface, color: '#FFD21E' },
      { name: 'RAG', icon: FiLayers, color: '#a5b4fc' },
      { name: 'ML', icon: TbVectorTriangle, color: '#34d399' },
      { name: 'TensorFlow', icon: SiTensorflow, color: '#FF6F00' },
      { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
      { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
      { name: 'LangChain', icon: SiLangchain, color: '#4ade80' },
      { name: 'LangGraph', icon: FiGitBranch, color: '#a855f7' },
    ],
  },
  {
    id: 'programming',
    icon: FiCode,
    title: 'Programming',
    skills: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Java', icon: FaJava, color: '#f89820' },
      { name: 'SQL', icon: TbSql, color: '#38bdf8' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
    ],
  },
  {
    id: 'backend',
    icon: FiLayers,
    title: 'Backend & APIs',
    skills: [
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'Flask', icon: SiFlask, color: '#e2e8f0' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', icon: SiExpress, color: '#e2e8f0' },
      { name: 'REST APIs', icon: TbApi, color: '#928cff' },
    ],
  },
  {
    id: 'databases',
    icon: FiDatabase,
    title: 'Databases & Vector Stores',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'Redis', icon: SiRedis, color: '#FF4438' },
      { name: 'FAISS', icon: FiCpu, color: '#38bdf8' },
      { name: 'Pinecone', icon: FiDatabase, color: '#34d399' },
    ],
  },
  {
    id: 'cloud',
    icon: FiCloud,
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'GCP', icon: SiGooglecloud, color: '#4285F4' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
      { name: 'CI/CD', icon: SiGithubactions, color: '#2088FF' },
    ],
  },
  {
    id: 'frontend',
    icon: FiMonitor,
    title: 'Frontend & Mobile',
    skills: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#f8fafc' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC' },
      { name: 'Android', icon: SiAndroid, color: '#3DDC84' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6' },
    ],
  },
  {
    id: 'tools',
    icon: FiTerminal,
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#f8fafc' },
      { name: 'Linux', icon: SiLinux, color: '#FCC624' },
      { name: 'Bash', icon: SiGnubash, color: '#4EAA25' },
    ],
  },
];

const SkillSphere = () => {
  const [activeId, setActiveId] = useState('all');

  const visibleCategories =
    activeId === 'all'
      ? skillsData
      : skillsData.filter((category) => category.id === activeId);

  return (
    <section className="section skills-section" id="skills">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Tech Stack</span>
        <h2 className="section-title">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p className="section-subtitle">Technologies and tools I work with</p>
      </Motion.div>

      <div className="skills-filter-bar" role="tablist" aria-label="Skill categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeId === 'all'}
          className={`filter-pill ${activeId === 'all' ? 'active' : ''}`}
          onClick={() => setActiveId('all')}
        >
          All Skills
        </button>
        {skillsData.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeId === cat.id}
              className={`filter-pill ${activeId === cat.id ? 'active' : ''}`}
              onClick={() => setActiveId(cat.id)}
            >
              <Icon aria-hidden="true" />
              <span>{cat.title}</span>
            </button>
          );
        })}
      </div>

      <div className="skills-grid">
        {visibleCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <Motion.div
              key={category.id}
              className={`skill-card glass-card ${
                category.id === 'ai' && activeId === 'all' ? 'skill-card-featured' : ''
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
            >
              <div className="skill-card-top">
                <div className="skill-icon-wrapper">
                  <Icon aria-hidden="true" />
                </div>
                <div>
                  <h3>{category.title}</h3>
                  <span className="skill-count">{category.skills.length} technologies</span>
                </div>
              </div>

              <div className="skill-tags">
                {category.skills.map((skill) => {
                  const SkillLogo = skill.icon;
                  return (
                    <span key={skill.name} className="tag skill-tag">
                      <SkillLogo
                        className="skill-logo"
                        style={{ color: skill.color }}
                        aria-hidden="true"
                      />
                      <span>{skill.name}</span>
                    </span>
                  );
                })}
              </div>
            </Motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default SkillSphere;
