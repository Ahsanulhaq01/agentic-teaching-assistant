import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ProgressBar } from '../components/common/ProgressBar';
import { Button } from '../components/common/Button';
import { getTopicProgress } from '../utils/dsaLogic';

export const TopicsPage = () => {
  const { topics, completedLessonIds } = useApp();

  const programmingTopics = topics.filter(t => t.category === 'Programming');
  const dsaTopics = topics.filter(t => t.category === 'DSA');

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <h1 className="page-title">Curriculum Topics</h1>
        <p className="page-subtitle">
          Master computer science foundations through rigorous conceptual
          lessons in Programming and Data Structures & Algorithms.
        </p>
      </div>

      {/* Programming Section */}
      <section className="topics-section" aria-labelledby="prog-heading">
        <h2 id="prog-heading" className="section-title">
          Programming Topics
        </h2>
        <div className="topics-grid">
          {programmingTopics.map(topic => {
            const progress = getTopicProgress(topic, completedLessonIds);
            const isCompleted = progress === 100;

            return (
              <div key={topic.id} className="topic-card">
                <div className="topic-card-top">
                  <div className="topic-meta">
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: '#64748B',
                        fontWeight: 500,
                      }}
                    >
                      {topic.lessons?.length} Lessons · {topic.level}
                    </span>
                    {isCompleted && (
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: '#059669',
                          fontWeight: 600,
                        }}
                      >
                        Completed
                      </span>
                    )}
                  </div>
                  <h3 className="topic-title">{topic.title}</h3>
                  <p className="topic-desc">{topic.description}</p>
                </div>

                <div className="topic-progress-wrap">
                  <div className="topic-progress-header">
                    <span>Progress</span>
                    <span style={{ fontWeight: 600, color: '#0F172A' }}>
                      {progress}%
                    </span>
                  </div>
                  <ProgressBar value={progress} height={6} />
                  <div style={{ marginTop: '14px' }}>
                    <Link to={`/topics/${topic.id}`}>
                      <Button
                        variant={progress > 0 ? 'secondary' : 'primary'}
                        style={{ width: '100%' }}
                      >
                        {progress > 0 ? 'Continue Topic →' : 'Start Learning →'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* DSA Topics Section */}
      <section className="topics-section" aria-labelledby="dsa-heading">
        <h2 id="dsa-heading" className="section-title">
          Data Structures & Algorithms (DSA)
        </h2>
        <div className="topics-grid">
          {dsaTopics.map(topic => {
            const progress = getTopicProgress(topic, completedLessonIds);
            const isCompleted = progress === 100;

            return (
              <div key={topic.id} className="topic-card">
                <div className="topic-card-top">
                  <div className="topic-meta">
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: '#64748B',
                        fontWeight: 500,
                      }}
                    >
                      {topic.lessons.length} Lessons · {topic.level}
                    </span>
                    {isCompleted && (
                      <span
                        style={{
                          fontSize: '0.75rem',
                          color: '#059669',
                          fontWeight: 600,
                        }}
                      >
                        Completed
                      </span>
                    )}
                  </div>
                  <h3 className="topic-title">{topic.title}</h3>
                  <p className="topic-desc">{topic.description}</p>
                </div>

                <div className="topic-progress-wrap">
                  <div className="topic-progress-header">
                    <span>Progress</span>
                    <span style={{ fontWeight: 600, color: '#0F172A' }}>
                      {progress}%
                    </span>
                  </div>
                  <ProgressBar value={progress} height={6} />
                  <div style={{ marginTop: '14px' }}>
                    <Link to={`/topics/${topic.id}`}>
                      <Button
                        variant={progress > 0 ? 'secondary' : 'primary'}
                        style={{ width: '100%' }}
                      >
                        {progress > 0 ? 'Continue Topic →' : 'Start Learning →'}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
