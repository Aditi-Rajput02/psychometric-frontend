import React, { useState, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';

const AdminTests = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState([{ text: '', options: [{ text: '', value: 1 }] }]);
  const [loading, setLoading] = useState(false);
  const { token, user } = useContext(AuthContext);

  if (user?.role !== 'admin') {
    return <div className="container"><p>Access Denied. Admin only.</p></div>;
  }

  const handleQuestionChange = (idx, text) => {
    const newQuestions = [...questions];
    newQuestions[idx].text = text;
    setQuestions(newQuestions);
  };

  const handleOptionChange = (qIdx, oIdx, field, value) => {
    const newQuestions = [...questions];
    newQuestions[qIdx].options[oIdx][field] = field === 'value' ? parseInt(value) : value;
    setQuestions(newQuestions);
  };

  const addQuestion = () => {
    setQuestions([...questions, { text: '', options: [{ text: '', value: 1 }] }]);
  };

  const addOption = (qIdx) => {
    const newQuestions = [...questions];
    newQuestions[qIdx].options.push({ text: '', value: newQuestions[qIdx].options.length + 1 });
    setQuestions(newQuestions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post(
        '/tests',
        { title, description, questions },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Test created successfully!');
      setTitle('');
      setDescription('');
      setQuestions([{ text: '', options: [{ text: '', value: 1 }] }]);
    } catch (err) {
      alert('Failed to create test');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Create New Assessment</h2>
      <form onSubmit={handleSubmit} className="auth-card" style={{ maxWidth: '800px' }}>
        <div className="form-group">
          <label>Test Title</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g., Multiple Intelligence Test"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <input
            className="form-input"
            type="text"
            placeholder="brief description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <h3>Questions</h3>
        {questions.map((q, qIdx) => (
          <div key={qIdx} style={{ marginBottom: '18px', padding: '12px', background: '#f8fafc', borderRadius: '8px' }}>
            <label>Question {qIdx + 1}</label>
            <input
              className="form-input"
              type="text"
              placeholder="Enter question"
              value={q.text}
              onChange={(e) => handleQuestionChange(qIdx, e.target.value)}
              required
            />
            <label>Options</label>
            {q.options.map((opt, oIdx) => (
              <div key={oIdx} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                <input className="form-input" style={{ flex: 1 }} type="text" placeholder="Option text" value={opt.text} onChange={(e) => handleOptionChange(qIdx, oIdx, 'text', e.target.value)} required />
                <input className="form-input" style={{ width: '80px' }} type="number" placeholder="Value" value={opt.value} onChange={(e) => handleOptionChange(qIdx, oIdx, 'value', e.target.value)} required />
              </div>
            ))}
            <button type="button" className="btn-primary" style={{ background: '#06b6d4', marginTop: '8px' }} onClick={() => addOption(qIdx)}>
              + Add Option
            </button>
          </div>
        ))}

        <button type="button" className="btn-primary" style={{ background: '#10b981', marginBottom: '12px' }} onClick={addQuestion}>
          + Add Question
        </button>

        <button className="btn-primary" type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Test'}
        </button>
      </form>
    </div>
  );
};

export default AdminTests;
