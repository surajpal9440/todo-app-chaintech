import { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error('Failed to fetch tasks');
      const data = await res.json();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTask = async (taskData) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(taskData)
      });
      if (!res.ok) throw new Error('Failed to create task');
      const newTask = await res.json();
      setTasks([newTask, ...tasks]);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const markCompleted = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}/complete`, { method: 'PUT' });
      if (!res.ok) throw new Error('Failed to update task');
      const updatedTask = await res.json();
      setTasks(tasks.map(t => t._id === id ? updatedTask : t));
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteTask = async (id) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete task');
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Task Master</h1>
        <p>Your beautiful, productive workspace</p>
      </header>
      
      {error && <div className="error-message">Error communicating with server: {error}</div>}

      <div className="glass-card">
        <TaskForm onAdd={addTask} />
      </div>

      <div className="glass-card">
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <TaskList 
            tasks={tasks} 
            onComplete={markCompleted} 
            onDelete={deleteTask} 
          />
        )}
      </div>
    </div>
  );
}

export default App;
