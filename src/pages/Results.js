import React, { useState, useEffect, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';

const Results = () => {
  const [results, setResults] = useState([]);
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
      }
    };
    fetchResults();
  }, [token]);

  return (
    <div className="container">
      <h2>My Results</h2>
      <ul className="result-list">
        {results.map((r) => (
          <li key={r._id}>
            <strong>{r?.test?.title}</strong>
            <div className="meta">Score: {r.score} · Taken: {new Date(r.completedAt).toLocaleDateString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Results;
