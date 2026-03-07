import React, { useState, useEffect, useCallback } from 'react';
import { assessmentAPI } from '../api';
import '../styles/Assessment.css';
import { ASSESSMENT_TYPES } from '../constant/HomeConstant';

const TOTAL_ASSESSMENTS = ASSESSMENT_TYPES.length;

const Assessment = ({ onComplete }) => {
  const [currentAssessment, setCurrentAssessment] = useState(0);
  const [assessment, setAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [progress, setProgress] = useState({ completed: 0, total: TOTAL_ASSESSMENTS, completedAssessments: [] });
  const [loading, setLoading] = useState(false);

  const loadProgress = useCallback(async () => {
    try {
      const { data } = await assessmentAPI.getProgress();
      setProgress(data.progress);
    } catch (err) {
      console.error('Error loading progress:', err);
    }
  }, []);

  useEffect(() => {
    loadProgress();
  }, [loadProgress]);

  /* ---------------- Check Completed ---------------- */

  const isCompleted = useCallback(
    (index) => progress.completedAssessments?.includes(ASSESSMENT_TYPES[index].key),
    [progress]
  );

  const loadAssessment = useCallback(async (type) => {
    try {
      setLoading(true);
      setAnswers({});
      const { data } = await assessmentAPI.getAssessment(type);
      setAssessment(data);
    } catch (err) {
      console.error('Error loading assessment:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  /* ---------------- Load Current Assessment ---------------- */

  useEffect(() => {
    if (isCompleted(currentAssessment)) {
      handleNext();
      return;
    }

    loadAssessment(ASSESSMENT_TYPES[currentAssessment].key);
  }, [currentAssessment, isCompleted, loadAssessment]);

  const handleAnswerSelect = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async () => {
    if (!assessment) return;

    const formattedAnswers = Object.entries(answers).map(([questionId, selected]) => ({questionId,selected}));

    try {
      setLoading(true);

      await assessmentAPI.submitResult(assessment.assessmentType,formattedAnswers);

      await loadProgress();
      handleNext();

    } catch (err) {
      console.error('Error submitting assessment:', err);
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- Next Assessment ---------------- */

  const handleNext = () => {
    let next = currentAssessment + 1;

    while (next < TOTAL_ASSESSMENTS && isCompleted(next)) {next++;}

    if (next >= TOTAL_ASSESSMENTS) {onComplete();} 
    else { setCurrentAssessment(next);}
  };

  const renderQuestion = (question, index) => {
    const selectedAnswer = answers[question._id];

    return (
      <div key={question._id} className="question-card">
        <h4>Question {index + 1}</h4>
        <p className="question-text">{question.text}</p>
        <div className="question-category">
          Category: {question.category || 'General'}
        </div>
        <div className="options">
          {question.options.map((option, i) => (
            <label key={i} className="option">
              <input type="radio" name={`question-${question._id}`}
                checked={selectedAnswer === option.value}
                onChange={() => handleAnswerSelect(question._id, option.value) } />
              <span>{option.text}</span>
            </label>
          ))}
        </div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="assessment-loading">
        <div className="spinner"></div>
        <p>Loading assessment...</p>
      </div>
    );
  }

  return (
    <div className="assessment">
      <div className="assessment-header">
        <h2>Career Assessment</h2>
        <div className="progress-bar">
          <div className="progress-fill" style={{width: `${(progress.completed / TOTAL_ASSESSMENTS) * 100}%` }}/>
        </div>

        <p className="progress-text"> {progress.completed} of {TOTAL_ASSESSMENTS} assessments completed</p>
      </div>
      <div className="assessment-navigation">
        {ASSESSMENT_TYPES.map((type, index) => (
          <div key={type.key}
            className={`assessment-step 
              ${index === currentAssessment ? 'active' : ''} 
              ${isCompleted(index) ? 'completed' : ''}`}
          >
            <div className="step-number">{index + 1}</div>
            <div className="step-info">
              <h4>{type.title}</h4>
              <p>{type.description}</p>
            </div>

            {isCompleted(index) && <div className="completed-check">✓</div>}
          </div>
        ))}
      </div>

      {assessment && !isCompleted(currentAssessment) && (
        <div className="assessment-content">

          <div className="assessment-info">
            <h3>{assessment.title}</h3>
            <p>{assessment.description}</p>

            <div className="assessment-meta">
              <strong>Assessment Type:</strong> {assessment.assessmentType}
              <br />
              <strong>Questions:</strong> {assessment.questions.length}
            </div>
          </div>

          <div className="questions-container"> {assessment.questions.map(renderQuestion)}</div>

          <div className="assessment-actions">
            <button className="submit-btn" onClick={handleSubmit}
              disabled={Object.keys(answers).length !== assessment.questions.length} >
              Submit Assessment
            </button>
          </div>

        </div>
      )}

      {isCompleted(currentAssessment) && (
        <div className="assessment-completed">
          <h3>✓ Assessment Completed</h3>

          <button onClick={handleNext}>
            {currentAssessment < TOTAL_ASSESSMENTS - 1 ? 'Next Assessment' : 'Generate Recommendations'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Assessment;