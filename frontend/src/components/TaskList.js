import React, { useState } from 'react';
import { tasksAPI } from '../services/api';

function TaskList({ tasks, onTaskUpdated, onTaskDeleted }) {
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState(null);

  const handleEditClick = (task) => {
    setEditingId(task._id);
    setEditData({ ...task });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditData(null);
  };

  const handleSaveEdit = async (taskId) => {
    try {
      const response = await tasksAPI.update(taskId, editData);
      onTaskUpdated(response.data.task);
      setEditingId(null);
      setEditData(null);
    } catch (err) {
      console.error('Failed to update task:', err);
    }
  };

  const handleDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
      try {
        await tasksAPI.delete(taskId);
        onTaskDeleted(taskId);
      } catch (err) {
        console.error('Failed to delete task:', err);
      }
    }
  };

  if (tasks.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '60px 20px',
        color: '#718096'
      }}>
        <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🎉</div>
        <p style={{ fontSize: '1.2rem', fontWeight: '600' }}>No tasks found!</p>
        <p style={{ fontSize: '1rem', marginTop: '10px' }}>Create your first task to get started or adjust your filters</p>
      </div>
    );
  }

  return (
    <div className="tasks-grid">
      {tasks.map((task) => (
        <div key={task._id} className="task-item">
          {editingId === task._id ? (
            <div>
              <input
                type="text"
                value={editData.title}
                onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                style={{ marginBottom: '10px', width: '100%' }}
              />
              <textarea
                value={editData.description}
                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                rows="3"
                style={{ marginBottom: '10px', width: '100%' }}
              />
              <select
                value={editData.status}
                onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                style={{ marginBottom: '10px', width: '100%' }}
              >
                <option value="pending">⏳ Pending</option>
                <option value="in-progress">⚡ In Progress</option>
                <option value="completed">✅ Completed</option>
              </select>
              <select
                value={editData.priority}
                onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
                style={{ marginBottom: '10px', width: '100%' }}
              >
                <option value="low">📍 Low</option>
                <option value="medium">🔸 Medium</option>
                <option value="high">🔴 High</option>
              </select>
              <div className="task-actions">
                <button className="primary" onClick={() => handleSaveEdit(task._id)}>💾 Save</button>
                <button onClick={handleCancelEdit} style={{ background: 'linear-gradient(135deg, #a0aec0 0%, #cbd5e0 100%)', color: 'white' }}>❌ Cancel</button>
              </div>
            </div>
          ) : (
            <>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <div>
                <span className={`task-status status-${task.status}`}>{task.status}</span>
                <span className={`task-priority priority-${task.priority}`}>{task.priority}</span>
              </div>
              {task.dueDate && (
                <p><small>📅 Due: {new Date(task.dueDate).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</small></p>
              )}
              <div className="task-actions">
                <button className="primary" onClick={() => handleEditClick(task)}>✏️ Edit</button>
                <button className="danger" onClick={() => handleDelete(task._id)}>🗑️ Delete</button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default TaskList;
