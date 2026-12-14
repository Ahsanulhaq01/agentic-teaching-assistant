import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';

export const AdminTopicsPage = () => {
  const { topics, lessons, addTopic, deleteTopic } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('DSA');
  const [level, setLevel] = useState('Beginner');

  const getLessonCount = topic => {
    return lessons.filter(lesson => {
      const lessonTopicId =
        typeof lesson.topicId === 'object'
          ? lesson.topicId?._id
          : lesson.topicId;

      return String(lessonTopicId) === String(topic._id || topic.id);
    }).length;
  };
  const handleCreateTopic = e => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    addTopic({
      title: title.trim(),
      description: description.trim(),
      category,
      level,
      icon: 'code',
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
          <h1 className="page-title">Manage Topics</h1>
          <p className="page-subtitle">
            Configure learning paths, create syllabus modules, and view lesson
            counts.
          </p>
        </div>

        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          + Add New Topic
        </Button>
      </div>

      <div className="problems-table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Topic Title</th>
              <th>Category</th>
              <th>Difficulty Level</th>
              <th>Lessons</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {topics.map(topic => (
              <tr key={topic._id || topic.id}>
                <td>
                  <div style={{ fontWeight: 600, color: '#0F172A' }}>
                    {topic.title}
                  </div>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: '#64748B',
                      maxWidth: '380px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {topic.description}
                  </div>
                </td>
                <td>
                  <Badge
                    variant={
                      topic.category === 'Programming' ? 'primary' : 'neutral'
                    }
                  >
                    {topic.category}
                  </Badge>
                </td>
                <td>
                  <span style={{ fontSize: '0.85rem', color: '#475569' }}>
                    {topic.level}
                  </span>
                </td>
                <td>
                  <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                    {getLessonCount(topic)}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => deleteTopic(topic._id || topic.id)}
                    title="Delete this topic"
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add New Topic Modal */}
      {isModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <form onSubmit={handleCreateTopic}>
              <div className="modal-header">
                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#0F172A',
                  }}
                >
                  Add New Topic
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
                  <label className="form-label" htmlFor="topicTitle">
                    Topic Title
                  </label>
                  <input
                    id="topicTitle"
                    type="text"
                    className="form-input"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    placeholder="e.g. Graph Algorithms & Shortest Path"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="topicCategory">
                    Category
                  </label>
                  <select
                    id="topicCategory"
                    className="form-select"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                  >
                    <option value="Programming">Programming</option>
                    <option value="DSA">
                      Data Structures & Algorithms (DSA)
                    </option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="topicLevel">
                    Level
                  </label>
                  <select
                    id="topicLevel"
                    className="form-select"
                    value={level}
                    onChange={e => setLevel(e.target.value)}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="topicDesc">
                    Description
                  </label>
                  <textarea
                    id="topicDesc"
                    className="form-textarea"
                    rows={3}
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Provide a concise educational overview for this curriculum module..."
                    required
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
                  Create Topic
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
