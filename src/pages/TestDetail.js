import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';

const TestDetail = () => {
  const { id } = useParams();
  const [test, setTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [alreadyCompleted, setAlreadyCompleted] = useState(null);
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTestAndCheck = async () => {
      try {
        // Fetch test details
        const testRes = await api.get(`/tests/${id}`, { headers: { Authorization: `Bearer ${token}` }});
        setTest(testRes.data);

        // Check if user has already taken this test
        const resultsRes = await api.get('/results', {headers: { Authorization: `Bearer ${token}` } });
        const userResult = resultsRes.data.find((r) => r.test._id === id);
        if (userResult) setAlreadyCompleted(userResult);
      } catch (err) {
        console.error(err);
      }
    };
    fetchTestAndCheck();
  }, [id, token]);

  const handleChange = (qId, value) => {
    setAnswers({ ...answers, [qId]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    // basic score calculation placeholder
    let score = Object.values(answers).reduce((a, b) => a + b, 0);
    try {
      await api.post(
        '/results',
        { test: id, answers: Object.entries(answers).map(([questionId, selected]) => ({ questionId, selected })), score },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate('/results');
    } catch (err) {
      console.error(err);
      setSubmitted(false);
    }
  };

  if (!test) return <div className="container">Loading...</div>;

  if (alreadyCompleted) {
    return (
      <div className="container">
        <div className="hero-card" style={{ textAlign: 'center', background: '#fef3c7', border: '1px solid #fcd34d' }}>
          <h2 style={{ marginTop: 0, color: '#92400e' }}>Assessment Already Completed</h2>
          <p style={{ color: '#92400e' }}>You have already taken this assessment and cannot retake it.</p>
          <div style={{ marginTop: 12, color: '#92400e' }}>
            <strong>Your Score: {alreadyCompleted.score}</strong>
            <div className="meta">Taken: {new Date(alreadyCompleted.createdAt).toLocaleDateString()}</div>
          </div>
          <button className="btn-primary" onClick={() => navigate('/tests')} style={{ marginTop: 12, background: '#92400e' }} >
            Back to Assessments
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="hero-card">
        <h2 style={{ marginTop: 0 }}>{test.title}</h2>
        <p className="meta">{test.description}</p>
      </div>

      <form onSubmit={handleSubmit} style={{ marginTop: 16 }}>
        {test.questions.map((q, i) => (
          <div className="question" key={q._id}>
            <strong> {i + 1}. {q.text} </strong>
            <div className="options">
              {q.options.map((opt, idx) => (
                <label key={idx}>
                  <input type="radio" name={q._id} value={opt.value} onChange={() => handleChange(q._id, opt.value)} required />
                  {opt.text}
                </label>
              ))}
            </div>
          </div>
        ))}
        <div style={{ marginTop: 12 }}>
          <button className="btn-primary" type="submit" disabled={submitted}>
            {submitted ? 'Submitting...' : 'Submit Assessment'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TestDetail;
