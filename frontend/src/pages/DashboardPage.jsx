import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ProgressBar } from '../components/common/ProgressBar';
import { Button } from '../components/common/Button';
import {
  calculatePercentage,
  getNextRecommendedLesson,
} from '../utils/dsaLogic';

export const DashboardPage = () => {
  const { user, topics, problems, completedLessonIds, solvedProblemIds } =
    useApp();

  // Aggregate stats
  const totalLessons = topics.reduce((acc, t) => acc + t.lessons?.length, 0);
  const totalProblems = problems.length;
  const completedLessonsCount = completedLessonIds.length;
  const solvedProblemsCount = solvedProblemIds.length;

  const totalItems = totalLessons + totalProblems;
  const completedItems = completedLessonsCount + solvedProblemsCount;
  const overallProgress = calculatePercentage(completedItems, totalItems);

  // Next lesson to continue
  console.log(topics);
  const nextItem = getNextRecommendedLesson(topics, completedLessonIds) || {
    topic: topics[0],
    lessonTitle: topics[0]?.lessons[0]?.title,
    lessonId: topics[0]?.lessons[0]?._id,
  };

  return (
    <div className="content-wrapper">
      {/* Welcome Header */}
      <div className="page-header">
        <h1 className="page-title">Welcome back, {user.name}</h1>
        <p className="page-subtitle">
          Track your algorithmic problem solving, continue your lessons, and ask
          the AI Teaching Assistant for assistance.
        </p>
      </div>

      {/* Three Metric Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div>
            <div className="metric-label">Completed Lessons</div>
            <div className="metric-value">
              {completedLessonsCount}{' '}
              <span style={{ fontSize: '1.15rem', color: '#94A3B8' }}>
                / {totalLessons}
              </span>
            </div>
            <div className="metric-sub">
              {totalLessons - completedLessonsCount} lessons remaining
            </div>
          </div>
          <div className="metric-icon-box" aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
            </svg>
          </div>
        </div>

        <div className="metric-card">
          <div>
            <div className="metric-label">Solved Problems</div>
            <div className="metric-value">
              {solvedProblemsCount}{' '}
              <span style={{ fontSize: '1.15rem', color: '#94A3B8' }}>
                / {totalProblems}
              </span>
            </div>
            <div className="metric-sub">
              {totalProblems - solvedProblemsCount} algorithmic tasks open
            </div>
          </div>
          <div className="metric-icon-box" aria-hidden="true">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
        </div>

        <div className="metric-card">
          <div style={{ width: '100%' }}>
            <div className="metric-label">Overall Progress</div>
            <div className="metric-value">{overallProgress}%</div>
            <ProgressBar value={overallProgress} height={6} />
            <div className="metric-sub" style={{ marginTop: '8px' }}>
              Course completion milestone
            </div>
          </div>
        </div>
      </div>

      {/* Continue Learning Section */}
      <section
        style={{ marginBottom: '36px' }}
        aria-labelledby="continue-heading"
      >
        <h2 id="continue-heading" className="section-title">
          Continue Learning
        </h2>
        <div className="continue-card">
          <div className="continue-info">
            <div className="continue-badge">
              Current Module: {nextItem?.topic?.title}
            </div>
            <h3 className="continue-title">{nextItem.lessonTitle}</h3>
            <p className="continue-desc">
              Continue where you left off. Review conceptual invariants, analyze
              code examples, and practice standard patterns.
            </p>
            <ProgressBar
              value={calculatePercentage(
                nextItem.topic.lessons.filter(l =>
                  completedLessonIds.includes(l.id)
                ).length,
                nextItem.topic.lessons.length
              )}
              height={6}
            />
          </div>
          <div>
            <Link
              to={`/topics/${nextItem.topic.id}/lessons/${nextItem.lessonId}`}
            >
              <Button variant="primary">Resume Lesson →</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Simple Personalized Learning Path */}
      <section aria-labelledby="path-heading">
        <h2 id="path-heading" className="section-title">
          Personalized Learning Path
        </h2>
        <div className="learning-path">
          <div className="path-step">
            <div className="step-indicator done">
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
            </div>
            <div className="step-body">
              <div className="step-title">
                1. Programming Foundations & Memory Architecture
              </div>
              <p className="step-desc">
                Core variable bindings, call-by-reference semantics, and
                pointer/reference structures.
              </p>
            </div>
            <Link to="/topics/topic-py-fundamentals">
              <Button variant="ghost" size="sm">
                Review
              </Button>
            </Link>
          </div>

          <div className="path-step">
            <div className="step-indicator active">2</div>
            <div className="step-body">
              <div className="step-title">
                2. Linear Structures & Two-Pointer Invariants
              </div>
              <p className="step-desc">
                Contiguous arrays, sliding window substrings, and stack
                validation techniques.
              </p>
            </div>
            <Link to="/topics/topic-dsa-arrays">
              <Button variant="outline" size="sm">
                Continue
              </Button>
            </Link>
          </div>

          <div className="path-step">
            <div className="step-indicator upcoming">3</div>
            <div className="step-body">
              <div className="step-title">
                3. Hierarchical Structures: Binary Trees & BSTs
              </div>
              <p className="step-desc">
                Recursive boundary checking, in-order traversals, and BFS
                level-order queues.
              </p>
            </div>
            <Link to="/topics/topic-dsa-trees">
              <Button variant="ghost" size="sm">
                Preview
              </Button>
            </Link>
          </div>

          <div className="path-step">
            <div className="step-indicator upcoming">4</div>
            <div className="step-body">
              <div className="step-title">
                4. Dynamic Programming & State Optimization
              </div>
              <p className="step-desc">
                Subproblem formulation, memoization tables, and spatial
                compression from $O(N)$ to $O(1)$.
              </p>
            </div>
            <Link to="/topics/topic-dsa-dp">
              <Button variant="ghost" size="sm">
                Locked
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
