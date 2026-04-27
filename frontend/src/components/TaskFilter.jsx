import React from 'react';

const TaskFilter = ({ currentFilter, setFilter }) => {
  const options = ["All", "Pending", "Completed"];

  return (
    <div style={{ display: 'flex', gap: '10px' }}>
      {options.map(opt => (
        <button
          key={opt}
          onClick={() => setFilter(opt)}
          style={{
            padding: '8px 16px',
            cursor: 'pointer',
            backgroundColor: currentFilter === opt ? '#007bff' : '#f0f0f0',
            color: currentFilter === opt ? 'white' : 'black',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        >
          {opt}
        </button>
      ))}
    </div>
  );
};

export default TaskFilter;