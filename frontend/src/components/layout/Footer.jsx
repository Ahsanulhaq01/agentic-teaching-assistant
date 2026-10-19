import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <strong style={{ color: '#0F172A' }}>Agentic TA</strong> — Specialized
          AI Teaching Assistant for Programming & Data Structures.
        </div>
        <div className="footer-links">
          <Link to="/topics">Curriculum</Link>
          <Link to="/problems">Problem Set</Link>
          <Link to="/chat">AI Tutor</Link>
          <Link to="/admin">Instructor Console</Link>
          <span style={{ color: '#94A3B8' }}>© 2026 Agentic TA</span>
        </div>
      </div>
    </footer>
  );
};
