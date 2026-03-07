import React, { useState, useEffect, useMemo } from "react";
import { assessmentAPI } from "../api";
import "../styles/CareerDashboard.css";

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "careers", label: "Career Matches" },
  { id: "action-plan", label: "Action Plan" },
  { id: "skills", label: "Skills & Development" }
];

const CareerDashboard = () => {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const { data } = await assessmentAPI.getResults();
      setResults(data);
    } catch (error) {
      console.error("Error loading results:", error);
    } finally {
      setLoading(false);
    }
  };

  const recommendations = useMemo(() => results?.careerRecommendations || [], [results] );

  const topMatches = useMemo(() => results?.topMatches || [],[results]);

  const mainRec = recommendations[0];
  const readiness = results?.overallAssessment?.careerReadiness || 0;

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Generating your personalized career recommendations...</p>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="no-results">
        <h2>No Results Found</h2>
        <p>Please complete all assessments to view your career recommendations.</p>
      </div>
    );
  }

  return (
    <div className="career-dashboard">
      <div className="dashboard-header">
        <h1>Your Career Assessment Results</h1>
        <p>Based on your comprehensive evaluation across 6 dimensions</p>
      </div>

      <div className="dashboard-tabs">
        {tabs.map(tab => (<button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`tab-btn ${activeTab === tab.id ? "active" : ""}`} >
            {tab.label}</button>))}
      </div>

      <div className="dashboard-content">
        {activeTab === "overview" && (
          <div className="overview-section">
            <div className="overview-cards">
              <div className="overview-card">
                <h3>Career Readiness</h3>
                <div className="score-circle" style={{ background: `conic-gradient(#2ecc71 ${readiness}%, #ecf0f1 0%)`}}>
                  <div className="score-text">{readiness}%</div>
                </div>
                <p>Your overall career readiness score</p>
              </div>
              <div className="overview-card">
                <h3>Recommended Stream</h3>
                <h4>{results.subjectStreamRecommendation}</h4>
              </div>

              <div className="overview-card">
                <h3>Top Career Match</h3>
                <h4>{topMatches[0]?.career || "N/A"}</h4>
                <div className="fit-percentage">
                  {topMatches[0]?.fitPercentage || 0}% Fit
                </div>
              </div>
            </div>

            <div className="strengths-improvements">
              <div className="strengths">
                <h3>Your Strengths</h3>
                <ul> {results.overallAssessment?.strengths?.map((s, i) => (<li key={i}>{s}</li>)) || <li>No strengths identified</li>} </ul>
              </div>

              <div className="improvements">
                <h3>Areas for Improvement</h3>
                <ul> {results.overallAssessment?.areasForImprovement?.map((s, i) => (<li key={i}>{s}</li>)) || <li>No improvements identified</li>} </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === "careers" && (
          <div className="careers-section">
            <h2>Top Career Matches</h2>
            <div className="career-matches">
              {recommendations.map((rec, index) => (
                <div key={index} className="career-card">
                  <div className="career-header">
                    <h3>{rec.careerRole}</h3>
                    <div className="fit-badge"
                      style={{ backgroundColor: rec.fitPercentage > 80 ? "#2ecc71" : rec.fitPercentage > 60 ? "#f39c12" : "#e74c3c" }} >
                      {rec.fitPercentage}% Match
                    </div>
                  </div>

                  <div className="career-content">
                    <h4>Why This Career Matches You</h4>
                    <ul>{rec.whyMatch?.map((r, i) => ( <li key={i}>{r}</li> ))}</ul>
                    <h4>Recommended Courses</h4>
                    <ul>
                      {rec.recommendedCourses?.map((course, i) => (
                        <li key={i}>
                          <strong>{course.name}</strong> - {course.duration}
                          {course.institutions && (<div>  Available at: {course.institutions.join(", ")} </div>)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "action-plan" && (
          <div className="action-plan-section">
            <h2>5-Year Action Plan</h2>
            {mainRec?.actionPlan ? (
              Object.entries(mainRec.actionPlan).map(([year, actions]) => (
                <div key={year} className="timeline-item">
                  <h4>{year.replace("year", "Year ")}</h4>
                  <ul>{actions.map((a, i) => (<li key={i}>{a}</li> ))} </ul>
                </div>
              ))
            ) : ( <p>No action plan available</p> )}
          </div>
        )}

        {activeTab === "skills" && (
          <div className="skills-section">
            <h2>Skills to Develop</h2>
            {mainRec?.skillsToDevelop ? (
              <div className="skills-grid">
                {mainRec.skillsToDevelop.map((skill, i) => ( <div key={i} className="skill-item"> 🎯 {skill}</div> ))}
              </div>
            ) : ( <p>No specific skills recommended</p> )}

          </div>
        )}
      </div>
    </div>
  );
};

export default CareerDashboard;