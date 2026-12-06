import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import {
  FiArrowRight,
  FiCpu,
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMapPin,
  FiTerminal,
} from 'react-icons/fi';
import { FaInstagram, FaXTwitter } from 'react-icons/fa6';
import '../styles/Home.css';

const Home = () => {
  const [isWaving, setIsWaving] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSayHi = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsWaving(true);
    timerRef.current = setTimeout(() => {
      setIsWaving(false);
    }, 2000);
  };

  return (
    <section className="hero-section" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-grid">
        <Motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>System Architect @ Arm · Bengaluru</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">Bharath G P</span>
          </h1>

          <div className="hero-role">
            <FiTerminal className="hero-role-icon" aria-hidden="true" />
            <span>
              <Typewriter
                words={[
                  'System Architect',
                  'AI & Data Scientist',
                  'Agentic AI Engineer',
                  'Full-Stack & Android Dev',
                ]}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={65}
                deleteSpeed={40}
                delaySpeed={1400}
              />
            </span>
          </div>

          <p className="hero-description">
            Architecting scalable systems at <strong>Arm</strong>, building multi-agent AI
            workflows with <strong>LangGraph</strong>, and engineering high-impact web &amp;
            Android products from concept to production.
          </p>

          <div className="hero-ctas">
            <a href="#projects" className="btn-primary">
              Explore Projects <FiArrowRight />
            </a>
            <a href="/BHARATH-GP-Resume.pdf" download className="btn-secondary">
              <FiDownload /> Resume
            </a>
            <a href="#contact" className="btn-secondary">
              Let&apos;s Connect
            </a>
          </div>

          <div className="hero-meta-row">
            <div className="hero-socials">
              <a
                href="https://github.com/BharathGuddadar"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/bharathguddadar"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
              <a
                href="https://x.com/BharathGP21"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <FaXTwitter />
              </a>
              <a
                href="https://www.instagram.com/bharath_guddadar?"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
            <span className="hero-kbd-hint">
              Press <kbd>Ctrl</kbd> + <kbd>K</kbd> for quick actions
            </span>
          </div>
        </Motion.div>

        <Motion.div
          className="hero-card-wrap"
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.12 }}
        >
          <div className="hero-profile-card glass-card">
            <div className="profile-card-header">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="profile-file-label">
                {isWaving ? 'bharath.waving.webp' : 'BharathPhoto.jpg'}
              </span>
            </div>

            <div className="waving-avatar-stage">
              <div className="waving-avatar-halo" aria-hidden="true" />

              {isWaving && (
                <div className="ig-progress-track" aria-hidden="true">
                  <Motion.div
                    className="ig-progress-fill"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 2, ease: 'linear' }}
                  />
                </div>
              )}

              <button
                type="button"
                className={`ig-avatar-trigger ${isWaving ? 'is-waving' : ''}`}
                onClick={handleSayHi}
                aria-label="Click to say hi and see waving avatar"
              >
                <span className="ig-story-ring" aria-hidden="true" />
                <span className="ig-avatar-inner">
                  <AnimatePresence mode="wait">
                    {isWaving ? (
                      <Motion.img
                        key="avatar-gif"
                        src="/stickerGif.webp"
                        alt="Bharath waving hi"
                        className="stage-media stage-gif"
                        initial={{ opacity: 0, scale: 0.84, rotateY: -90 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        exit={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                        transition={{ duration: 0.25 }}
                      />
                    ) : (
                      <Motion.img
                        key="avatar-photo"
                        src="/BharathPhoto.jpg"
                        alt="Bharath G P"
                        className="stage-media stage-photo"
                        initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                        transition={{ duration: 0.25 }}
                      />
                    )}
                  </AnimatePresence>
                </span>
              </button>

              <button
                type="button"
                className={`say-hi-pill ${isWaving ? 'active' : ''}`}
                onClick={handleSayHi}
              >
                {isWaving ? 'Hii! 👋' : 'Click to say Hi 👋'}
              </button>

              {/* Preload gif cleanly for instant swap */}
              <img src="/stickerGif.webp" alt="" className="preload-hidden" aria-hidden="true" />
            </div>

            <div className="profile-identity">
              <div>
                <h2>Bharath G P</h2>
                <p className="profile-org">
                  <FiCpu aria-hidden="true" /> System Architect · Arm
                </p>
                <p className="profile-loc">
                  <FiMapPin aria-hidden="true" /> Bengaluru, India
                </p>
              </div>
            </div>

            <div className="profile-tags">
              <span className="tag">LangGraph / RAG</span>
              <span className="tag">FastAPI / Python</span>
              <span className="tag">PyTorch / TensorFlow</span>
              <span className="tag">React / Next.js</span>
              <span className="tag">Docker / K8s</span>
            </div>
          </div>
        </Motion.div>
      </div>
    </section>
  );
};

export default Home;
