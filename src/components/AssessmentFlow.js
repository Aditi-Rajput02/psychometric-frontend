import React, { useState, useEffect } from 'react';
import { assessmentAPI } from '../api';
import StudentProfile from './StudentProfile';
import Assessment from './Assessment';
import CareerDashboard from './CareerDashboard';
import '../styles/AssessmentFlow.css';

const STEPS = {
  PROFILE: 'profile',
  ASSESSMENT: 'assessment',
  DASHBOARD: 'dashboard'
};

const AssessmentFlow = () => {
  const [currentStep, setCurrentStep] = useState(STEPS.PROFILE);
  const [progress, setProgress] = useState({ completed: 0, total: 6 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkProgress();
  }, []);

  const checkProgress = async () => {
    try {
      const response = await assessmentAPI.getProgress();
      const userProgress = response.data.progress;

      if (!response.data.profile || Object.keys(response.data.profile).length === 0) {
        setCurrentStep(STEPS.PROFILE);
      } else if (userProgress.totalCompleted < 6) {
        setCurrentStep(STEPS.ASSESSMENT);
      } else {
        setCurrentStep(STEPS.DASHBOARD);
      }

      setProgress(userProgress);
    } catch (error) {
      console.error('Error checking progress:', error);
      setCurrentStep(STEPS.PROFILE);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileComplete = () => {
    setCurrentStep(STEPS.ASSESSMENT);
  };

  const handleAssessmentComplete = async () => {
    setLoading(true);
    try {
      await assessmentAPI.generateRecommendations();
      setCurrentStep(STEPS.DASHBOARD);
    } catch (error) {
      console.error('Error generating recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBackToProfile = () => {
    setCurrentStep(STEPS.PROFILE);
  };

  const handleBackToAssessment = () => {
    setCurrentStep(STEPS.ASSESSMENT);
  };

  if (loading) {
    return (
      <div className="flow-loading">
        <div className="spinner"></div>
        <p>Loading your assessment progress...</p>
      </div>
    );
  }

  return (
    <div className="assessment-flow">
      <div className="flow-header">
        <h1>Career Assessment Journey</h1>
        <div className="flow-progress">
          <div className="progress-steps">
            <div className={`step ${currentStep === STEPS.PROFILE ? 'active' : ''} ${progress.totalCompleted >= 0 ? 'completed' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-label">Profile</div>
            </div>
            <div className="step-connector"></div>
            <div className={`step ${currentStep === STEPS.ASSESSMENT ? 'active' : ''} ${progress.totalCompleted >= 6 ? 'completed' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-label">Assessment</div>
            </div>
            <div className="step-connector"></div>
            <div className={`step ${currentStep === STEPS.DASHBOARD ? 'active' : ''}`}>
              <div className="step-number">3</div>
              <div className="step-label">Results</div>
            </div>
          </div>
          <div className="progress-text">
            Step {currentStep === STEPS.PROFILE ? '1' : currentStep === STEPS.ASSESSMENT ? '2' : '3'} of 3
          </div>
        </div>
      </div>

      <div className="flow-navigation">
        {currentStep !== STEPS.PROFILE && (
          <button className="nav-btn back-btn" onClick={handleBackToProfile}>
            ← Back to Profile
          </button>
        )}
        {currentStep === STEPS.DASHBOARD && (
          <button className="nav-btn back-btn" onClick={handleBackToAssessment}>
            ← Back to Assessment
          </button>
        )}
      </div>

      <div className="flow-content">
        {currentStep === STEPS.PROFILE && (<StudentProfile onComplete={handleProfileComplete} />)}
        {currentStep === STEPS.ASSESSMENT && (<Assessment onComplete={handleAssessmentComplete} />)}
        {currentStep === STEPS.DASHBOARD && (<CareerDashboard /> )}
      </div>

      <div className="flow-info">
        {currentStep === STEPS.PROFILE && (
          <div className="info-card">
            <h3>Why Student Profile Matters</h3>
            <p>Your profile information helps us provide personalized career recommendations based on your background, interests, and academic performance.</p>
          </div>
        )}

        {currentStep === STEPS.ASSESSMENT && (
          <div className="info-card">
            <h3>About the Assessment</h3>
            <p>This comprehensive assessment evaluates you across 6 dimensions: Interest, Aptitude, Personality, Values, Academic Strength, and Future Scope. Each assessment takes about 5-10 minutes.</p>
          </div>
        )}

        {currentStep === STEPS.DASHBOARD && (
          <div className="info-card">
            <h3>Your Career Insights</h3>
            <p>Explore your personalized career recommendations, action plans, and development roadmap. Use this information to make informed decisions about your future.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AssessmentFlow;