import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';
import { ProgressBar } from '../components/common/ProgressBar';
import { getTopicProgress } from '../utils/dsaLogic';

export const TopicDetailPage = () => {
  const { topicId } = useParams();
  const { topics, completedLessonIds } = useApp();

  const topic = topics.find(t => t._id === topicId);

  if (!topic) {
    return (
      <div
        className="content-wrapper"
        style={{ textAlign: 'center', padding: '60px 20px' }}
      >
        <h2>Topic not found</h2>
        <p style={{ color: '#64748B', marginTop: '8px', marginBottom: '24px' }}>
          The requested curriculum topic does not exist or has been removed.
        </p>
        <Link to="/topics">
          <Button variant="primary">Back to Topics</Button>
        </Link>
      </div>
    );
  }

  const progress = getTopicProgress(topic, completedLessonIds);

  return (
    <div className="content-wrapper">
      {/* Back link */}
      <div style={{ marginBottom: '16px' }}>
        <Link
          to="/topics"
          style={{ color: '#2563EB', fontWeight: 500, fontSize: '0.875rem' }}
        >
          ← Back to Curriculum
        </Link>
      </div>

      {/* Topic Header Card */}
      <div className="card card-padding" style={{ marginBottom: '32px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.8rem',
                color: '#64748B',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.04em',
                marginBottom: '4px',
              }}
            >
              {topic.category} · {topic.level} Level
            </div>
            <h1 className="page-title">{topic.title}</h1>
            <p className="page-subtitle">{topic.description}</p>
          </div>

          <div
            style={{
              width: '220px',
              background: '#F8FAFC',
              padding: '16px',
              borderRadius: '8px',
              border: '1px solid #E2E8F0',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.85rem',
                marginBottom: '6px',
              }}
            >
              <span style={{ color: '#64748B' }}>Topic Completion</span>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>
                {progress}%
              </span>
            </div>
            <ProgressBar value={progress} height={6} />
          </div>
        </div>
      </div>

      {/* Lessons List */}
      <section aria-labelledby="lessons-heading">
        <h2 id="lessons-heading" className="section-title">
          Lessons in this Topic ({topic.lessons.length})
        </h2>
        <div className="lessons-list">
          {topic.lessons.map((lesson, idx) => {
            const isCompleted = completedLessonIds.includes(lesson._id);

            return (
              <div key={lesson._id} className="lesson-item">
                <div className="lesson-item-left">
                  <div
                    className={`lesson-number ${isCompleted ? 'completed' : ''}`}
                  >
                    {isCompleted ? (
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                    ) : (
                      idx + 1
                    )}
                  </div>
                  <div className="lesson-info">
                    <h4>{lesson.title}</h4>
                    <p>
                      {lesson.durationMinutes} min read · {lesson.summary}
                    </p>
                  </div>
                </div>

                <div
                  style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                  {isCompleted ? (
                    <span
                      style={{
                        fontSize: '0.8rem',
                        color: '#059669',
                        fontWeight: 600,
                      }}
                    >
                      Completed
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                      Not Started
                    </span>
                  )}
                  <Link to={`/topics/${topic._id}/lessons/${lesson._id}`}>
                    <Button
                      variant={isCompleted ? 'outline' : 'primary'}
                      size="sm"
                    >
                      {isCompleted ? 'Review Lesson' : 'Start Lesson'}
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
