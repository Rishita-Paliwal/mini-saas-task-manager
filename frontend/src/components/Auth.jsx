import React, { useState } from 'react';
import axios from 'axios';

const Auth = ({ setToken }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? 'login' : 'register';
    try {
      const res = await axios.post(`http://localhost:5000/api/auth/${endpoint}`, { email, password });
      if (isLogin) {
        setToken(res.data.token); 
        localStorage.setItem('token', res.data.token); 
      } else {
        alert("Registered! Now please log in.");
        setIsLogin(true);
      }
    } catch (err) {
  
  alert("Error: " + (err.response?.data?.error || "Connection failed"));
}
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', color: 'white' }}>
      <h2>{isLogin ? "Login" : "Register"}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'inline-block', textAlign: 'left' }}>
        <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)} required style={inputStyle} /><br/>
        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} required style={inputStyle} /><br/>
        <button type="submit" style={btnStyle}>{isLogin ? "Login" : "Sign Up"}</button>
      </form>
      <p onClick={() => setIsLogin(!isLogin)} style={{ cursor: 'pointer', marginTop: '10px' }}>
        {isLogin ? "Need an account? Register" : "Have an account? Login"}
      </p>
    </div>
  );
};

const inputStyle = { padding: '10px', margin: '10px 0', width: '250px', borderRadius: '4px' };
const btnStyle = { width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' };

export default Auth;