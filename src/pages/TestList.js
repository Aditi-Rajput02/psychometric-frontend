import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const TestList = () => {
  const [tests, setTests] = useState([]);
  const [userResults, setUserResults] = useState({});
  const [loading, setLoading] = useState(true);
  const { token } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [testsRes, resultsRes] = await Promise.all([
          api.get('/tests', { headers: { Authorization: `Bearer ${token}` } }),
          api.get('/results', { headers: { Authorization: `Bearer ${token}` } })
        ]);
        setTests(testsRes.data);

        // Create a map of test IDs to results for quick lookup
        const resultMap = {};
        resultsRes.data.forEach((result) => {resultMap[result.test._id] = result;});
        setUserResults(resultMap);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  if (loading) return <div className="container">Loading assessments...</div>;

  return (
    <div className="container">
      <h2>Available Assessments</h2>
      <div className="card-grid">
        {tests.map((t) => {
          const completed = userResults[t._id];
          return (
            <div className="card" key={t._id} style={{ opacity: completed ? 0.8 : 1 , display:"flex",justifyContent:'space-between',flexDirection:'column',minHeight:200}}>
              <h3>{t.title}</h3>
              <div className="meta">{t.description}</div>
              {completed ? (
                <div style={{ marginTop: 12 }}>
                  <div style={{ color: '#10b981', fontWeight: 600, marginBottom: 8 }}>✓ Completed</div>
                  <div className="meta">Score: {completed.score}</div>
                  <div className="meta" style={{ fontSize: '12px', marginTop: 4 }}>Taken: {new Date(completed.completedAt).toLocaleDateString()}</div>
                  <button style={{ marginTop: 12, padding: '8px 12px',background: '#e5e7eb', border: 0, borderRadius: 8,cursor: 'not-allowed',color: '#6b7280' }} disabled>Locked (Retake not allowed) </button>
                </div>
              ) : (
                <div style={{ marginTop: 12 }}>
                  <Link to={`/tests/${t._id}`} className="btn-primary"> Start Assessment</Link>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TestList;
