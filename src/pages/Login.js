import React, { useState, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2 style={{marginTop:0}}>Welcome back</h2>
        <p style={{color:'var(--muted)'}}>Log in to access your assessments and results</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input className="form-input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <input className="form-input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="form-actions">
            <button className="btn-primary" type="submit">Login</button>
            <a href="/register" style={{color:'var(--muted)'}}>Create account</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
