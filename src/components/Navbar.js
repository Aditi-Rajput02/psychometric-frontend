import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  return (
    <header className="site-header container">
      <Link className="brand" to="/">
        <div className="logo">CA</div>
        <div>
          <div style={{fontWeight:700}}>CareerApp</div>
          <div style={{fontSize:12,color:'var(--muted)'}}>Psychometric Assessments</div>
        </div>
      </Link>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/tests">Assessments</Link>
        <Link to="/faq">FAQ</Link>
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <button onClick={logout} className="btn-link">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
