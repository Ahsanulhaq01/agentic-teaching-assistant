import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/common/Button';

export const LessonPage = () => {
  const { topicId, lessonId } = useParams();
  const navigate = useNavigate();
  const { topics, completedLessonIds, markLessonComplete } = useApp();

  const topic = topics.find(t => t.id === topicId);
  const lesson = topic?.lessons.find(l => l.id === lessonId);

  if (!topic || !lesson) {
    return (
      <div
        className="content-wrapper"
        style={{ textAlign: 'center', padding: '60px 20px' }}
      >
        <h2>Lesson not found</h2>
        <p style={{ color: '#64748B', marginTop: '8px', marginBottom: '24px' }}>
          This lesson could not be loaded.
        </p>
        <Link to="/topics">
          <Button variant="primary">Return to Topics</Button>
        </Link>
      </div>
    );
  }

  const isCompleted = completedLessonIds.includes(lesson.id);
  const currentIdx = topic.lessons.findIndex(l => l.id === lesson.id);
  const nextLesson = topic.lessons[currentIdx + 1];

  const handleMarkComplete = () => {
    markLessonComplete(lesson.id);
  };

  return (
    <div className="content-wrapper lesson-page-container">
      {/* Breadcrumb */}
      <div className="lesson-breadcrumb">
        <Link to="/topics">Topics</Link>
        <span>/</span>
        <Link to={`/topics/${topic.id}`}>{topic.title}</Link>
        <span>/</span>
        <span style={{ color: '#0F172A', fontWeight: 600 }}>
          Lesson {currentIdx + 1}
        </span>
      </div>

      {/* Lesson Content Card */}
      <article className="lesson-content-card">
        <header className="lesson-header">
          <h1>{lesson.title}</h1>
          <div className="lesson-meta-bar">
            <span>Estimated reading: {lesson.durationMinutes} minutes</span>
            <span>·</span>
            <span>Topic: {topic.title}</span>
            <span>·</span>
            <span>Level: {topic.level}</span>
          </div>
        </header>

        <div className="lesson-body">
          {lesson.content.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}

          {lesson.codeSample && (
            <div style={{ marginTop: '12px' }}>
              <div
                style={{
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: '#64748B',
                  marginBottom: '6px',
                }}
              >
                CODE DEMONSTRATION:
              </div>
              <pre className="lesson-code-block">
                <code>{lesson.codeSample}</code>
              </pre>
            </div>
          )}

          {lesson.keyTakeaways && lesson.keyTakeaways.length > 0 && (
            <div className="lesson-takeaways">
              <h4>Key Conceptual Invariants</h4>
              <ul>
                {lesson.keyTakeaways.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="lesson-footer-actions">
          <div>
            <Link to={`/topics/${topic.id}`}>
              <Button variant="outline" size="sm">
                ← Back to Topic
              </Button>
            </Link>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Button
              variant={isCompleted ? 'secondary' : 'primary'}
              onClick={handleMarkComplete}
            >
              {isCompleted ? 'Completed' : 'Mark as Complete'}
            </Button>

            {nextLesson ? (
              <Button
                variant="outline"
                onClick={() => {
                  markLessonComplete(lesson.id);
                  navigate(`/topics/${topic.id}/lessons/${nextLesson.id}`);
                }}
              >
                Next Lesson →
              </Button>
            ) : (
              <Link to="/problems">
                <Button variant="primary">Practice DSA Problems →</Button>
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
};
