import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { assessmentAPI, legacyAPI } from '../api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [results, setResults] = useState([]);
  const [assessmentProgress, setAssessmentProgress] = useState({ completed: 0, total: 6 });
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const legacyRes = await legacyAPI.getResults();
        if (legacyRes.data) {
          setResults(legacyRes.data);
        }
        const progressRes = await assessmentAPI.getProgress();
        setAssessmentProgress(progressRes.data.progress);
      } catch (err) {
        setAssessmentProgress({ completed: 0, total: 6 });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  // Prepare data for charts
  const chartData = results.filter(r => r && r.score !== undefined).map((r) => ({
    name: (r.test?.title || r.assessmentType || 'Unknown Test').substring(0, 15),
    score: r.score,
    fullTitle: r.test?.title || r.assessmentType || 'Unknown Test'
  }));

  const scoreDistribution = results.length > 0 ? [
    { name: 'Completed Tests', value: results.filter(r => r && r.score !== undefined).length },
    { name: 'Pending Tests', value: Math.max(0, 7 - results.filter(r => r && r.score !== undefined).length) }
  ] : [];

  const COLORS = ['#4f46e5', '#06b6d4'];

  return (
    <div className="container">
      <div className="hero-card">
        <h2 style={{ marginTop: 0 }}>Welcome, {user?.name}</h2>
        <p className="meta">Track your progress and explore your assessment results.</p>
        <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/assessment" className="btn-primary" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none' }}> Comprehensive Assessment</Link>
            <Link to="/tests" className="btn-primary" style={{ marginRight: 8 }}>
              Quick Tests
            </Link>
            <Link to="/results" style={{ color: 'var(--muted)' }}>
              View Results
            </Link>
          </div>
          <button onClick={logout} className="btn-primary" style={{ background: '#ef4444' }}>
            Logout
          </button>
        </div>
      </div>

      {/* Comprehensive Assessment Progress */}
      <div className="card" style={{ marginTop: 20, background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white' }}>
        <h3 style={{ marginBottom: 10, color: 'white' }}>Career Assessment Progress</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '200px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>Assessments Completed</span>
              <span>{assessmentProgress.completed || 0}/{assessmentProgress.total || 6}</span>
            </div>
            <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.3)', borderRadius: '5px', overflow: 'hidden' }}>
              <div style={{ width: `${assessmentProgress.total > 0 ? (assessmentProgress.completed / assessmentProgress.total) * 100 : 0}%`,
                  height: '100%',
                  background: 'white',
                  transition: 'width 0.3s ease' }} ></div>
            </div>
          </div>
          {(assessmentProgress.completed || 0) === (assessmentProgress.total || 6) && (
            <Link to="/assessment" style={{ color: 'white', textDecoration: 'underline', fontWeight: 'bold' }}>
              View Career Recommendations →
            </Link>
          )}
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '20px', color: 'var(--muted)' }}>Loading your results...</div>
      ) : (
        <>
          {/* Stats Cards */}
          <div className="card-grid" style={{ marginTop: 20 }}>
            <div className="card">
              <h3 style={{ marginBottom: 4 }}>Quick Tests Completed</h3>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>{results.filter(r => r && r.score !== undefined).length}</div>
              <div className="meta">out of 7 assessments</div>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 4 }}>Average Score</h3>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>
                {results.length > 0 ? Math.round(results.filter(r => r && r.score !== undefined).reduce((a, b) => a + (b.score || 0), 0) / results.filter(r => r && r.score !== undefined).length) : 0}
              </div>
              <div className="meta">across all tests</div>
            </div>
            <div className="card">
              <h3 style={{ marginBottom: 4 }}>Highest Score</h3>
              <div style={{ fontSize: '32px', fontWeight: 700, color: 'var(--primary)' }}>
                {results.length > 0 ? Math.max(...results.filter(r => r && r.score !== undefined).map((r) => r.score || 0)) : 0}
              </div>
              <div className="meta">best performance</div>
            </div>
          </div>

          {/* Charts */}
          {results.filter(r => r && r.score !== undefined).length > 0 && (
            <div style={{ marginTop: 28 }}>
              <h3>Your Quick Assessment Scores</h3>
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
          {results.filter(r => r && r.score !== undefined).length === 0 && (assessmentProgress.completed || 0) === 0 && (
            <div style={{ marginTop: 20, textAlign: 'center', padding: '20px', background: '#f8fafc', borderRadius: '12px' }}>
              <p style={{ color: 'var(--muted)' }}>No assessments completed yet.</p>
              <p style={{ color: 'var(--muted)', marginBottom: '20px' }}>Start with our comprehensive career assessment or try quick tests.</p>
              <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/assessment" className="btn-primary" style={{ background: 'linear-gradient(135deg, #667eea, #764ba2)', border: 'none' }}>
                  Start Comprehensive Assessment
                </Link>
                <Link to="/tests" className="btn-primary">
                  Try Quick Tests
                </Link>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
