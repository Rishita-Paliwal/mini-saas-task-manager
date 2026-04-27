import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ token }) => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("All");

  const config = {
    headers: { Authorization: `Bearer ${token}` }
  };

  useEffect(() => {
    axios.get('http://localhost:5000/api/tasks', config)
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, []);

  const addTask = async () => {
    if (!input) return;
    try {
      const res = await axios.post('http://localhost:5000/api/tasks', { title: input }, config);
      setTasks([res.data, ...tasks]);
      setInput("");
    } catch (err) { console.log(err); }
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    try {
      await axios.patch(`http://localhost:5000/api/tasks/${id}`, { status: newStatus }, config);
      setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
    } catch (err) { console.log(err); }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Delete this task?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`, config);
      setTasks(tasks.filter(t => t.id !== id));
    } catch (err) { console.log(err); }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "All") return true;
    return task.status === filter;
  });

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>My Space</h1>
          <p style={styles.subtitle}>{tasks.filter(t => t.status === 'Pending').length} tasks remaining</p>
        </header>
        
        <div style={styles.inputGroup}>
          <input 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Plan something new..." 
            style={styles.input}
          />
          <button onClick={addTask} style={styles.addBtn}>Add Task</button>
        </div>

        <div style={styles.filterBar}>
          {["All", "Pending", "Completed"].map(type => (
            <button 
              key={type}
              onClick={() => setFilter(type)}
              style={{
                ...styles.filterBtn,
                backgroundColor: filter === type ? '#3b82f6' : 'transparent',
                color: filter === type ? '#fff' : '#94a3b8',
                border: filter === type ? '1px solid #3b82f6' : '1px solid #334155'
              }}
            >
              {type}
            </button>
          ))}
        </div>

        <div style={styles.list}>
          {filteredTasks.length > 0 ? (
            filteredTasks.map(task => (
              <div key={task.id} style={styles.listItem}>
                <div style={styles.taskContent}>
                  <div 
                    onClick={() => toggleStatus(task.id, task.status)}
                    style={{
                      ...styles.checkbox,
                      backgroundColor: task.status === 'Completed' ? '#10b981' : 'transparent',
                      borderColor: task.status === 'Completed' ? '#10b981' : '#475569'
                    }}
                  >
                    {task.status === 'Completed' && '✓'}
                  </div>
                  <span style={{ 
                    ...styles.taskText,
                    textDecoration: task.status === 'Completed' ? 'line-through' : 'none', 
                    color: task.status === 'Completed' ? '#64748b' : '#f1f5f9',
                  }}>
                    {task.title}
                  </span>
                </div>
                <button onClick={() => deleteTask(task.id)} style={styles.deleteBtn}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
              </div>  
            ))
          ) : (
            <div style={styles.emptyState}>
              <p>No tasks Yet!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  pageWrapper: {
    minHeight: '100vh',
    backgroundColor: '#0f172a',
    padding: '40px 20px',
    fontFamily: "'Inter', sans-serif"
  },
  container: {
    maxWidth: '550px',
    margin: '0 auto',
  },
  header: {
    marginBottom: '30px',
    textAlign: 'left'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#f8fafc',
    margin: '0'
  },
  subtitle: {
    color: '#94a3b8',
    fontSize: '14px',
    marginTop: '5px'
  },
  inputGroup: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
    backgroundColor: '#1e293b',
    padding: '8px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
  },
  input: {
    flex: 1,
    padding: '12px 16px',
    backgroundColor: 'transparent',
    border: 'none',
    color: '#f1f5f9',
    fontSize: '16px',
    outline: 'none'
  },
  addBtn: {
    padding: '0 20px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    transition: 'all 0.2s'
  },
  filterBar: {
    display: 'flex',
    gap: '8px',
    marginBottom: '24px'
  },
  filterBtn: {
    padding: '6px 16px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: '500',
    transition: '0.2s'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  listItem: {
    backgroundColor: '#1e293b',
    padding: '16px',
    borderRadius: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    transition: 'transform 0.2s, box-shadow 0.2s',
    border: '1px solid #334155'
  },
  taskContent: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1
  },
  checkbox: {
    width: '20px',
    height: '20px',
    borderRadius: '6px',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '12px',
    color: 'white',
    transition: '0.2s'
  },
  taskText: {
    fontSize: '16px',
    fontWeight: '400',
    cursor: 'pointer'
  },
  deleteBtn: {
    background: 'transparent',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    padding: '5px',
    borderRadius: '6px',
    transition: 'color 0.2s'
  },
  emptyState: {
    textAlign: 'center',
    padding: '40px',
    color: '#475569',
    border: '2px dashed #334155',
    borderRadius: '16px'
  }
};

export default Dashboard;