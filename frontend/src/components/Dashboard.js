import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { tasksAPI } from '../services/api';
import TaskForm from './TaskForm';
import TaskList from './TaskList';

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [filter, setFilter] = useState({ status: '', priority: '', search: '' });
  const [loadingTasks, setLoadingTasks] = useState(true);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
      fetchTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  useEffect(() => {
    if (user) {
      fetchTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const fetchTasks = async () => {
    try {
      setLoadingTasks(true);
      const response = await tasksAPI.getAll(filter.status, filter.priority, filter.search);
      setTasks(response.data.tasks);
    } catch (err) {
      setError('Failed to fetch tasks');
    } finally {
      setLoadingTasks(false);
    }
  };

  const handleAddTask = (newTask) => {
    setTasks([newTask, ...tasks]);
    setSuccessMessage('✨ Task created successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks(tasks.map(t => t._id === updatedTask._id ? updatedTask : t));
    setSuccessMessage('✅ Task updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter(t => t._id !== taskId));
    setSuccessMessage('🗑️ Task deleted successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const taskStats = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length
  };

  return (
    <div>
      <div className="header">
        <div className="container">
          <div className="header-content">
            <div>
              <h1>✨ Task Manager</h1>
              <p>Welcome back, <strong>{user?.name}!</strong></p>
            </div>
            <div className="nav-buttons">
              <button className="primary" onClick={handleLogout}>Sign Out</button>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        {error && <div className="error-message">⚠️ {error}</div>}
        {successMessage && <div className="success-message">{successMessage}</div>}

        {/* Task Statistics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>📋</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#667eea' }}>{taskStats.total}</div>
            <div style={{ color: '#718096', fontWeight: '600' }}>Total Tasks</div>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⏳</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#f5576c' }}>{taskStats.pending}</div>
            <div style={{ color: '#718096', fontWeight: '600' }}>Pending</div>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⚡</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#00f2fe' }}>{taskStats.inProgress}</div>
            <div style={{ color: '#718096', fontWeight: '600' }}>In Progress</div>
          </div>
          <div className="card" style={{ textAlign: 'center', padding: '20px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '10px' }}>✅</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#43e97b' }}>{taskStats.completed}</div>
            <div style={{ color: '#718096', fontWeight: '600' }}>Completed</div>
          </div>
        </div>

        <TaskForm onTaskAdded={handleAddTask} />

        <div style={{ marginBottom: '30px' }}>
          <div className="filters">
            <h3>🔍 Filter Tasks</h3>
            <input
              type="text"
              placeholder="Search tasks by title or description..."
              value={filter.search}
              onChange={(e) => handleFilterChange({ ...filter, search: e.target.value })}
            />
            <select
              value={filter.status}
              onChange={(e) => handleFilterChange({ ...filter, status: e.target.value })}
            >
              <option value="">All Status</option>
              <option value="pending">⏳ Pending</option>
              <option value="in-progress">⚡ In Progress</option>
              <option value="completed">✅ Completed</option>
            </select>
            <select
              value={filter.priority}
              onChange={(e) => handleFilterChange({ ...filter, priority: e.target.value })}
            >
              <option value="">All Priority</option>
              <option value="low">📍 Low</option>
              <option value="medium">🔸 Medium</option>
              <option value="high">🔴 High</option>
            </select>
          </div>
        </div>

        {loadingTasks ? (
          <div style={{
            textAlign: 'center',
            fontSize: '1.2rem',
            color: '#718096',
            padding: '40px',
            fontWeight: '600'
          }}>
            <span style={{ animation: 'fadeInUp 0.6s ease' }}>Loading your amazing tasks...</span>
          </div>
        ) : (
          <TaskList
            tasks={tasks}
            onTaskUpdated={handleUpdateTask}
            onTaskDeleted={handleDeleteTask}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;
