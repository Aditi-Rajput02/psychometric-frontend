import React, { useState, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', { name, email, password, role });
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      alert('Registration failed');
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2 style={{marginTop:0}}>Create your account</h2>
        <p style={{color:'var(--muted)'}}>Join and start assessments tailored for your role</p>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input className="form-input" type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <input className="form-input" type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <input className="form-input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="form-group">
            <label style={{display:'block',marginBottom:'6px',fontSize:'14px',color:'var(--muted)'}}>Account Type</label>
            <select className="form-input" value={role} onChange={(e) => setRole(e.target.value)} style={{appearance:'auto'}}>
              <option value="student">Student</option>
              <option value="admin">Admin / Educator</option>
            </select>
          </div>
          <div className="form-actions">
            <button className="btn-primary" type="submit">Register</button>
            <a href="/login" style={{color:'var(--muted)'}}>Already have an account?</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
