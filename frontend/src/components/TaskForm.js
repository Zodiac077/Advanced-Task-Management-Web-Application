import React, { useState } from 'react';
import { tasksAPI } from '../services/api';

function TaskForm({ onTaskAdded }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!title.trim()) {
      setError('❌ Title is required');
      return;
    }

    try {
      setLoading(true);
      const response = await tasksAPI.create(title, description, priority, dueDate);
      onTaskAdded(response.data.task);
      setTitle('');
      setDescription('');
      setPriority('medium');
      setDueDate('');
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || '❌ Failed to create task');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!showForm && (
        <button
          className="primary"
          onClick={() => setShowForm(true)}
          style={{
            width: '100%',
            padding: '16px',
            fontSize: '1.1rem',
            marginBottom: '30px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}
        >
          ➕ Create New Task
        </button>
      )}

      {showForm && (
        <div className="card">
          <h3>✏️ Create New Task</h3>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>📝 Task Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                required
              />
            </div>
            <div className="form-group">
              <label>📄 Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add more details about your task..."
                rows="3"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
              <div className="form-group">
                <label>🎯 Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  <option value="low">📍 Low</option>
                  <option value="medium">🔸 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>
              <div className="form-group">
                <label>📅 Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" className="primary" disabled={loading} style={{flex: 1}}>
                {loading ? '⏳ Creating...' : '✨ Create Task'}
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                style={{
                  flex: 1,
                  background: 'linear-gradient(135deg, #a0aec0 0%, #cbd5e0 100%)',
                  color: 'white'
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

export default TaskForm;
