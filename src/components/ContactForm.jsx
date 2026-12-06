import React, { useState } from 'react';
import { motion as Motion } from 'framer-motion';
import {
  FiCheckCircle,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
  FiSend,
} from 'react-icons/fi';
import { FaInstagram, FaXTwitter } from 'react-icons/fa6';
import Earth from './Earth';
import '../styles/ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');

    try {
      const response = await fetch('https://getform.io/f/apjnymja', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <Motion.div
        className="section-header"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-eyebrow">Get In Touch</span>
        <h2 className="section-title">
          Let&apos;s <span className="gradient-text">Connect</span>
        </h2>
        <p className="section-subtitle">
          Open to discussing system architecture, AI engineering, or exciting collaborations.
        </p>
      </Motion.div>

      <div className="contact-grid">
        <Motion.div
          className="contact-visual-card glass-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
        >
          <Earth />
          <div className="contact-visual-info">
            <p className="contact-loc">
              <FiMapPin /> Bengaluru, Karnataka, India (IST · UTC+5:30)
            </p>
            <div className="contact-social-row">
              <a
                href="https://github.com/BharathGuddadar"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FiGithub /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/bharathguddadar"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin /> LinkedIn
              </a>
              <a
                href="https://x.com/BharathGP21"
                target="_blank"
                rel="noreferrer"
                aria-label="X"
              >
                <FaXTwitter /> X
              </a>
              <a
                href="https://www.instagram.com/bharath_guddadar?"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram /> Instagram
              </a>
            </div>
          </div>
        </Motion.div>

        <Motion.div
          className="contact-form-container glass-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="form-header">
            <FiMail className="form-header-icon" />
            <h3>Send a Message</h3>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="form-field">
              <span>Name</span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </label>

            <label className="form-field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or idea..."
                rows="5"
                required
              />
            </label>

            <button
              type="submit"
              className="btn-primary submit-btn"
              disabled={status === 'submitting'}
            >
              <FiSend />
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p className="form-feedback success" role="status">
                <FiCheckCircle /> Thanks! Your message has been sent.
              </p>
            )}
            {status === 'error' && (
              <p className="form-feedback error" role="alert">
                Something went wrong. Please try again or reach out on LinkedIn.
              </p>
            )}
          </form>
        </Motion.div>
      </div>
    </section>
  );
};

export default ContactForm;
