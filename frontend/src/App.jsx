import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import './App.css';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  return (
    <div className="App">
      <nav style={{ padding: '1rem', background: '#282c34', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
        <h2>TaskHub</h2>
        {token && <button onClick={logout} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px' }}>Logout</button>}
      </nav>
      <main>
        {token ? <Dashboard token={token} /> : <Auth setToken={setToken} />}
      </main>
    </div>
  );
}

export default App;