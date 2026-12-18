import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

export const AdminProblemsPage = () => {
  const { problems, addProblem, deleteProblem } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Arrays & Hashing');
  const [difficulty, setDifficulty] = useState('Easy');
  const [description, setDescription] = useState('');
  const [pythonCode, setPythonCode] = useState(
    'def solution(nums):\n    # Write your solution here\n    return 0'
  );

  const handleCreateProblem = e => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    addProblem({
      title: title.trim(),
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      category,
      difficulty,
      description: description.trim(),
      examples: [
        {
          input: 'nums = [1, 2, 3]',
          output: '0',
          explanation: 'Standard sample test execution.',
        },
      ],
      constraints: ['1 <= nums.length <= 10^5'],
      starterCode: {
        python: pythonCode,
        javascript:
          'function solution(nums) {\n  // Write your code here\n  return 0;\n}',
        cpp: 'class Solution {\npublic:\n  int solve(vector<int>& nums) {\n    return 0;\n  }\n};',
      },
    });

    setTitle('');
    setDescription('');
    setIsModalOpen(false);
  };

  return (
    <div>
      <div
        className="page-header"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div>
          <h1 className="page-title">Manage Problems</h1>
          <p className="page-subtitle">
            Author coding challenges, configure test criteria, and monitor
            difficulty distributions.
          </p>
        </div>

        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          + Add New Problem
        </Button>
      </div>

      <div className="problems-table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Problem Title</th>
              <th>Category</th>
              <th>Difficulty</th>
              <th>Supported Languages</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {problems.map(prob => {
              const badgeVariant =
                prob.difficulty === 'Easy'
                  ? 'easy'
                  : prob.difficulty === 'Medium'
                    ? 'medium'
                    : 'hard';

              return (
                <tr key={prob._id}>
                  <td>
                    <div style={{ fontWeight: 600, color: '#0F172A' }}>
                      {prob.title}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748B' }}>
                      Slug: {prob.slug}
                    </div>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.85rem', color: '#475569' }}>
                      {prob.category}
                    </span>
                  </td>
                  <td>
                    <Badge variant={badgeVariant}>{prob.difficulty}</Badge>
                  </td>
                  <td>
                    <span style={{ fontSize: '0.8rem', color: '#64748B' }}>
                      Python · JS · C++
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => deleteProblem(prob._id)}
                      title="Delete this problem"
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add New Problem Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div
            className="modal-card"
            style={{ maxWidth: '600px' }}
            onClick={e => e.stopPropagation()}
          >
            <form onSubmit={handleCreateProblem}>
              <div className="modal-header">
                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#0F172A',
                  }}
                >
                  Add New Problem
                </h3>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  style={{
                    fontSize: '1.25rem',
                    color: '#64748B',
                    cursor: 'pointer',
                  }}
                >
                  ✕
                </button>
              </div>

              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label" htmlFor="probTitle">
                    Problem Title
                  </label>
                  <input
                    id="probTitle"
                    type="text"
                    className="form-input"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="e.g. Invert Binary Tree"
                    required
                  />
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '16px',
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" htmlFor="probCat">
                      Category
                    </label>
                    <input
                      id="probCat"
                      type="text"
                      className="form-input"
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      placeholder="e.g. Trees, Dynamic Programming"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label" htmlFor="probDiff">
                      Difficulty
                    </label>
                    <select
                      id="probDiff"
                      className="form-select"
                      value={difficulty}
                      onChange={e => setDifficulty(e.target.value)}
                    >
                      <option value="Easy">Easy</option>
                      <option value="Medium">Medium</option>
                      <option value="Hard">Hard</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="probDesc">
                    Description & Invariants
                  </label>
                  <textarea
                    id="probDesc"
                    className="form-textarea"
                    rows={4}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Describe the algorithmic specification, input constraints, and return expectations..."
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="probStarter">
                    Python Starter Code
                  </label>
                  <textarea
                    id="probStarter"
                    className="form-textarea"
                    rows={3}
                    style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}
                    value={pythonCode}
                    onChange={e => setPythonCode(e.target.value)}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Publish Problem
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
