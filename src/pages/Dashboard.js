import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import api from '../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await api.get('/results', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setResults(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [token]);

  // Prepare data for charts
  const chartData = results.map((r) => ({
    name: r.test.title.substring(0, 15),
    score: r.score,
    fullTitle: r.test.title
  }));

  const scoreDistribution = results.length > 0 ? [
    { name: 'Completed Tests', value: results.length },
    { name: 'Pending Tests', value: Math.max(0, 7 - results.length) }
  ] : [];

  const COLORS = ['#4f46e5', '#06b6d4'];

  return (
    <div className="container">
      <div className="hero-card">
        <h2 style={{ marginTop: 0 }}>Welcome, {user?.name}</h2>
        <p className="meta">Track your progress and explore your assessment results.</p>
        <div style={{ marginTop: 14 ,display:'flex' , justifyContent:'space-between',alignItems:'center'}}>
          <div>
          <Link to="/tests" className="btn-primary" style={{ marginRight: 8 }}>
            Take Tests
          </Link>
          <Link to="/results" style={{ color: 'var(--muted)' }}>
            View Results
          </Link>
          </div>
          <button onClick={logout} className="btn-primary" style={{ background: '#ef4444' }}>
            Logout
          </button>
        </div>
        <div style={{ marginTop: 12 }}>
          
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '20px', color: 'var(--muted)' }}>Loading your results...</div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="card-grid" style={{ marginTop: 20 }}>
            <div className="card">
              <h3 style={{ marginBottom: 4 }}>Tests Completed</h3>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>{results.length}</div>
              <div className="meta">out of 7 assessments</div>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 4 }}>Average Score</h3>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>
                {results.length > 0 ? Math.round(results.reduce((a, b) => a + b.score, 0) / results.length) : 0}
              </div>
              <div className="meta">across all tests</div>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 4 }}>Highest Score</h3>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>
                {results.length > 0 ? Math.max(...results.map((r) => r.score)) : 0}
              </div>
              <div className="meta">best performance</div>
            </div>
          </div>

          {/* Charts */}
          {results.length > 0 && (
            <div style={{ marginTop: 28 }}>
              <h3>Your Assessment Scores</h3>
              <div style={{ background: 'white', padding: '12px', borderRadius: '12px', boxShadow: 'var(--shadow)' }}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#4f46e5" />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <h3 style={{ marginTop: 20 }}>Completion Status</h3>
              <div style={{ background: 'white', padding: '12px', borderRadius: '12px', boxShadow: 'var(--shadow)', display: 'flex', justifyContent: 'center' }}>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={scoreDistribution} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                      {COLORS.map((color, index) => (
                        <Cell key={`cell-${index}`} fill={color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Empty State */}
          {results.length === 0 && (
            <div style={{ marginTop: 20, textAlign: 'center', padding: '20px', background: '#f8fafc', borderRadius: '12px' }}>
              <p style={{ color: 'var(--muted)' }}>No assessments completed yet.</p>
              <p style={{ color: 'var(--muted)' }}>Start taking tests to see your progress here.</p>
              <Link to="/tests" className="btn-primary" style={{ marginTop: 12, display: 'inline-block' }}>
                Explore Assessments
              </Link>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
