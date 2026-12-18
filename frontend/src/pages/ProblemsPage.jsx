import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { filterProblems } from '../utils/dsaLogic';

export const ProblemsPage = () => {
  const { problems, solvedProblemIds } = useApp();
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique categories
  const categories = [
    'All',
    ...Array.from(new Set(problems.map(p => p.category))),
  ];

  const filtered = filterProblems(problems, {
    difficulty: difficultyFilter,
    category: categoryFilter,
    search: searchQuery,
  });

  return (
    <div className="content-wrapper">
      <div className="page-header">
        <h1 className="page-title">Algorithmic Problem Set</h1>
        <p className="page-subtitle">
          Solve curated programming challenges with the Socratic AI Teaching
          Assistant guiding you when you encounter roadblocks.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <div className="filter-group">
            <label htmlFor="diff-filter" className="filter-label">
              Difficulty:
            </label>
            <select
              id="diff-filter"
              className="filter-select"
              value={difficultyFilter}
              onChange={e => setDifficultyFilter(e.target.value)}
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="cat-filter" className="filter-label">
              Category:
            </label>
            <select
              id="cat-filter"
              className="filter-select"
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
            >
              {categories.map(c => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ minWidth: '240px' }}>
          <input
            type="text"
            className="form-input"
            style={{ padding: '6px 12px', fontSize: '0.875rem' }}
            placeholder="Search problems by name..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Problems Table */}
      <div className="problems-table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '80px' }}>Status</th>
              <th>Title</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  style={{
                    textAlign: 'center',
                    padding: '36px',
                    color: '#64748B',
                  }}
                >
                  No problems match the selected filters.
                </td>
              </tr>
            ) : (
              filtered.map(problem => {
                const isSolved = solvedProblemIds.includes(problem._id);
                const badgeVariant =
                  problem.difficulty === 'Easy'
                    ? 'easy'
                    : problem.difficulty === 'Medium'
                      ? 'medium'
                      : 'hard';

                return (
                  <tr key={problem._id}>
                    <td>
                      {isSolved ? (
                        <span
                          style={{
                            color: '#059669',
                            fontWeight: 600,
                            fontSize: '0.85rem',
                          }}
                          title="Solved"
                        >
                          ✓ Solved
                        </span>
                      ) : (
                        <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>
                          ○ Open
                        </span>
                      )}
                    </td>
                    <td>
                      <Link
                        to={`/problems/${problem._id}`}
                        style={{
                          fontWeight: 600,
                          color: '#0F172A',
                          transition: 'color 0.15s ease',
                        }}
                        onMouseEnter={e =>
                          (e.currentTarget.style.color = '#2563EB')
                        }
                        onMouseLeave={e =>
                          (e.currentTarget.style.color = '#0F172A')
                        }
                      >
                        {problem.title}
                      </Link>
                    </td>
                    <td>
                      <span style={{ color: '#475569', fontSize: '0.85rem' }}>
                        {problem.category}
                      </span>
                    </td>
                    <td>
                      <Badge variant={badgeVariant}>{problem.difficulty}</Badge>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <Link to={`/problems/${problem._id}`}>
                        <Button
                          variant={isSolved ? 'outline' : 'primary'}
                          size="sm"
                        >
                          {isSolved ? 'Review' : 'Solve'}
                        </Button>
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
