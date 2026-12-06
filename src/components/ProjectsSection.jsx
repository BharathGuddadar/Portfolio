import React, { useEffect, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiCpu,
  FiExternalLink,
  FiGithub,
  FiMail,
  FiMaximize2,
  FiShield,
  FiX,
} from 'react-icons/fi';
import '../styles/ProjectsSection.css';

const projects = [
  {
    title: 'Deepfake Detection System',
    category: 'AI & Research',
    type: '🔬 Research Paper',
    image: '/Deepfake.png',
    description:
      'Developed a deepfake detection system for video and audio using frame extraction with face detection and a CNN-BiLSTM hybrid model for synthetic speech detection. Achieved 90%+ extraction accuracy with robust preprocessing pipelines.',
    tech: ['TensorFlow', 'Keras', 'OpenCV', 'MTCNN', 'Librosa', 'ResNet50', 'CNN-BiLSTM'],
    github: 'https://github.com/BharathGuddadar/DeepFake_Detection',
    live: null,
    icon: FiShield,
  },
  {
    title: 'Medical Research Assistant',
    category: 'AI & Research',
    type: '🤖 AI / RAG',
    description:
      'Built a production-style RAG system using LangChain, OpenAI embeddings, and FAISS/Pinecone for context-aware medical Q&A. Designed FastAPI backend with Next.js frontend for real-time responses.',
    tech: ['LangChain', 'FAISS', 'Pinecone', 'FastAPI', 'Next.js', 'OpenAI', 'RAG'],
    github: null,
    live: null,
    icon: FiCpu,
  },
  {
    title: 'AI Gmail Summarizer Agent',
    category: 'AI & Research',
    type: '⚡ Automation',
    image: '/GmailAgent.png',
    description:
      'Designed and deployed Python-based workflow automation integrating Gmail API and OpenAI API with event-driven logic, REST APIs, OAuth2 authentication, and JSON-based configurations.',
    tech: ['LangChain', 'OpenAI API', 'Gmail API', 'Python', 'OAuth2'],
    github: 'https://github.com/BharathGuddadar/Gmail-Summarizer-Agent',
    live: null,
    icon: FiMail,
  },
  {
    title: 'Event Management',
    category: 'Full Stack',
    type: '🌐 Full Stack',
    image: '/Event.png',
    description: 'An event management platform built with React, TypeScript, and Express.',
    tech: ['React', 'TypeScript', 'Express'],
    github: 'https://github.com/techhub-community/event-management-techhub/pull/1',
    live: null,
  },
  {
    title: 'GitHub User Finder',
    category: 'Web Apps',
    type: '🔎 Web App',
    image: '/GitHub.png',
    description:
      "A responsive app to search GitHub users and view their profiles and repositories using GitHub's public API.",
    tech: ['React', 'Redux', 'GitHub API'],
    github: 'https://github.com/BharathGuddadar/GitHub-User-Finder',
    live: 'https://github-user-finder-lovat-five.vercel.app/',
  },
  {
    title: "Blogger's Corner",
    category: 'Web Apps',
    type: '✍️ Web App',
    image: '/BloggersCorner.png',
    description:
      'A responsive blogging platform where developers, tech writers, and creatives can share insights, stories, and tutorials with the world.',
    tech: ['Next.js', 'TypeScript'],
    github: 'https://github.com/BharathGuddadar/The-Blogger-s-Corner-',
    live: 'https://the-bloggers-corner.vercel.app/',
  },
  {
    title: 'Take a Note',
    category: 'Full Stack',
    type: '📝 Full Stack',
    image: '/NoteApp.png',
    description:
      'A full-stack note-taking app with user authentication, CRUD features, and a clean UI for productivity.',
    tech: ['React', 'MongoDB', 'CRUD'],
    github: 'https://github.com/BharathGuddadar/TakeANote-MERN-',
    live: null,
  },
  {
    title: 'Carbon Footprint Tracker',
    category: 'Web Apps',
    type: '🌱 Web App',
    image: '/carbon.png',
    description:
      'A web app that calculates and tracks daily carbon emissions based on lifestyle choices.',
    tech: ['JavaScript'],
    github: 'https://github.com/BharathGuddadar/Carbon-Footprint',
    live: 'https://bharathguddadar.github.io/Carbon-Footprint/',
  },
  {
    title: 'Amazon Clone',
    category: 'Frontend',
    type: '🛍️ Frontend',
    image: '/amazon.png',
    description: 'A responsive Amazon homepage clone with product listings.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/BharathGuddadar/amazon-clone',
    live: 'https://bharathguddadar.github.io/amazon-clone/',
  },
  {
    title: 'Netflix Clone',
    category: 'Frontend',
    type: '🎬 Frontend',
    image: '/Netflix.png',
    description: 'A responsive Netflix homepage clone with product listings.',
    tech: ['JavaScript', 'CSS'],
    github: 'https://github.com/BharathGuddadar/Netflix-clone',
    live: 'https://netflix-clone-cnh5vbuex-bharath-g-ps-projects.vercel.app/',
  },
];

const categories = ['All', 'AI & Research', 'Full Stack', 'Web Apps', 'Frontend'];

const ProjectsSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section className="section projects-section" id="projects">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Selected Work</span>
        <h2 className="section-title">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle">Some things I&apos;ve built</p>
      </Motion.div>

      <div className="project-filters" role="tablist" aria-label="Project categories">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={selectedCategory === cat}
            className={`filter-pill ${selectedCategory === cat ? 'active' : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project, index) => {
          const BannerIcon = project.icon;
          return (
            <Motion.article
              key={project.title}
              className="project-card glass-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
            >
              <div className="project-media" onClick={() => setActiveProject(project)}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-img"
                    loading="lazy"
                  />
                ) : (
                  <div className="project-arch-banner">
                    <div className="project-arch-icon">
                      {BannerIcon && <BannerIcon aria-hidden="true" />}
                    </div>
                    <span>{project.type}</span>
                  </div>
                )}
                <span className="project-badge">{project.type}</span>
                <button
                  type="button"
                  className="project-expand-btn"
                  aria-label={`View details for ${project.title}`}
                >
                  <FiMaximize2 />
                </button>
              </div>

              <div className="project-body">
                <h3>{project.title}</h3>
                <p className="project-desc">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="tag">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-footer">
                  <button
                    type="button"
                    className="project-detail-trigger"
                    onClick={() => setActiveProject(project)}
                  >
                    Details
                  </button>
                  {(project.github || project.live) && (
                    <div className="project-links">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} source code`}
                        >
                          <FiGithub /> Code
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="live-link"
                          aria-label={`${project.title} live demo`}
                        >
                          <FiExternalLink /> Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </Motion.article>
          );
        })}
      </div>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
        >
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="project-modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project modal"
            >
              <FiX />
            </button>

            {activeProject.image && (
              <img
                src={activeProject.image}
                alt={activeProject.title}
                className="project-modal-img"
              />
            )}

            <div className="project-modal-body">
              <span className="tag">{activeProject.type}</span>
              <h3>{activeProject.title}</h3>
              <p>{activeProject.description}</p>

              <div className="project-tech">
                {activeProject.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>

              {(activeProject.live || activeProject.github) && (
                <div className="project-modal-actions">
                  {activeProject.live && (
                    <a
                      href={activeProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      <FiExternalLink /> Live Demo
                    </a>
                  )}
                  {activeProject.github && (
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary"
                    >
                      <FiGithub /> Code
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
