import React, { useEffect, useMemo, useState } from 'react';
import {
  FiArrowRight,
  FiBriefcase,
  FiCode,
  FiDownload,
  FiExternalLink,
  FiFolder,
  FiHome,
  FiMail,
  FiSearch,
  FiUser,
} from 'react-icons/fi';
import '../styles/CommandPalette.css';

const CommandPalette = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return undefined;
    }

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo(
    () => [
      { id: 'home', label: 'Go to Home', group: 'Navigate', href: '#home', icon: <FiHome /> },
      { id: 'about', label: 'Go to About & Highlights', group: 'Navigate', href: '#about', icon: <FiUser /> },
      { id: 'skills', label: 'Go to Skills & Tech Stack', group: 'Navigate', href: '#skills', icon: <FiCode /> },
      { id: 'projects', label: 'Go to Featured Projects', group: 'Navigate', href: '#projects', icon: <FiFolder /> },
      { id: 'experience', label: 'Go to Work Experience', group: 'Navigate', href: '#experience', icon: <FiBriefcase /> },
      { id: 'contact', label: 'Go to Contact Form', group: 'Navigate', href: '#contact', icon: <FiMail /> },
      {
        id: 'resume',
        label: 'Download Resume (PDF)',
        group: 'Actions',
        href: '/BHARATH-GP-Resume.pdf',
        download: true,
        icon: <FiDownload />,
      },
      {
        id: 'github',
        label: 'Open GitHub Profile',
        group: 'External',
        href: 'https://github.com/BharathGuddadar',
        external: true,
        icon: <FiExternalLink />,
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn Profile',
        group: 'External',
        href: 'https://www.linkedin.com/in/bharathguddadar',
        external: true,
        icon: <FiExternalLink />,
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  if (!isOpen) return null;

  return (
    <div className="cmd-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Quick navigation">
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <FiSearch className="cmd-search-icon" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a section or action..."
            aria-label="Search commands"
          />
          <button type="button" className="cmd-esc" onClick={onClose}>
            ESC
          </button>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <p className="cmd-empty">No matching commands found.</p>
          ) : (
            filtered.map((item) => (
              <a
                key={item.id}
                href={item.href}
                download={item.download ? true : undefined}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="cmd-item"
                onClick={onClose}
              >
                <span className="cmd-item-left">
                  <span className="cmd-item-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </span>
                <span className="cmd-item-right">
                  <span className="cmd-group">{item.group}</span>
                  <FiArrowRight />
                </span>
              </a>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;
