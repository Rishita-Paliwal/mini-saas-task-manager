import React from 'react';

const TaskItem = ({ task }) => {
  const isCompleted = task.status === "Completed";

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '15px',
      marginBottom: '10px',
      backgroundColor: '#fff',
      borderLeft: isCompleted ? '5px solid #28a745' : '5px solid #ffc107'
    }}>
      <h3 style={{ margin: '0 0 5px 0' }}>{task.title}</h3>
      <span style={{ 
        fontSize: '0.8rem', 
        padding: '2px 8px', 
        borderRadius: '10px',
        backgroundColor: isCompleted ? '#d4edda' : '#fff3cd' 
      }}>
        {task.status}
      </span>
    </div>
  );
};

export default TaskItem;