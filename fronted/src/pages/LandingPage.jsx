import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

export const LandingPage = () => {
  return (
    <div className="content-wrapper">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-pill">
          <span>AI-Powered Teaching Assistant for CS Students</span>
        </div>
        <h1 className="hero-title">
          Master Programming & DSA with Your Personal AI Tutor
        </h1>
        <p className="hero-desc">
          Structured lessons, interactive algorithmic problem solving,
          step-by-step hints, and personalized feedback engineered to build deep
          computer science fundamentals.
        </p>
        <div className="hero-actions">
          <Link to="/register">
            <Button variant="primary" size="lg">
              Start Learning Free
            </Button>
          </Link>
          <Link to="/problems/prob-1">
            <Button variant="outline" size="lg">
              View Demo Problem
            </Button>
          </Link>
        </div>
      </section>

      {/* Four Feature Cards */}
      <section aria-labelledby="features-heading" style={{ marginTop: '24px' }}>
        <h2
          id="features-heading"
          className="section-title"
          style={{ textAlign: 'center', marginBottom: '24px' }}
        >
          Four Pillars of Socratic Computer Science Learning
        </h2>
        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2a8 8 0 0 0-8 8c0 3.36 2.06 6.24 5 7.42V20a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2.58c2.94-1.18 5-4.06 5-7.42a8 8 0 0 0-8-8z"></path>
                <line x1="9" y1="13" x2="15" y2="13"></line>
              </svg>
            </div>
            <h3>AI Guidance</h3>
            <p>
              Get progressive hints, conceptual breakdowns, and Socratic
              feedback without having the final solution spoiled.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="16 18 22 12 16 6"></polyline>
                <polyline points="8 6 2 12 8 18"></polyline>
              </svg>
            </div>
            <h3>Code Practice</h3>
            <p>
              Write real code in Python, JavaScript, or C++ with built-in test
              runners, sample executions, and asymptotic analysis.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>
              </svg>
            </div>
            <h3>Progress Tracking</h3>
            <p>
              Monitor completed lessons, solved algorithmic challenges, and
              mastery across foundational topics with clear metrics.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon-wrapper" aria-hidden="true">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </div>
            <h3>Personalized Learning</h3>
            <p>
              Follow an adaptive roadmap that evolves based on your individual
              strengths, diagnostic performance, and learning pace.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
