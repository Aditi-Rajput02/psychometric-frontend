import React, { useState, useEffect, useCallback } from "react";
import { assessmentAPI } from "../api";
import "../styles/StudentProfile.css";

const SUBJECTS = ["math", "science", "english", "socialStudies", "languages", "arts"];
const GRADES = [ "8th", "9th", "10th", "11th", "12th", "undergraduate", "postgraduate"];
const STREAMS = ["science", "commerce", "arts", "vocational"];

const initialProfile = {
  age: "",
  grade: "",
  currentStream: "",
  academicPerformance: { math: "",science: "", english: "", socialStudies: "", languages: "", arts: ""},
  interests: [],
  extracurricular: [],
  careerGoals: "",
  familyBackground: ""
};

const StudentProfile = ({ onComplete }) => {
  const [profile, setProfile] = useState(initialProfile);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadExistingProfile();
  }, []);

  const loadExistingProfile = async () => {
    try {
      const { data } = await assessmentAPI.getProgress();
      if (data?.profile) setProfile(data.profile);
    } catch (error) {
      console.error("Error loading profile:", error);
    }
  };

  const updateField = useCallback((field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  }, []);

  const updateAcademic = useCallback((subject, value) => {
    setProfile(prev => ({ ...prev, academicPerformance: {...prev.academicPerformance,[subject]: value } }));
  }, []);

  const updateArray = useCallback((field, value) => {
    const items = value.split(",").map(i => i.trim()).filter(Boolean);
    setProfile(prev => ({ ...prev, [field]: items }));
  }, []);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);

    try {
      await assessmentAPI.updateProfile(profile);
      onComplete();
    } catch (error) {
      console.error("Error saving profile:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="student-profile">
      <h2>Student Profile</h2>
      <p>Please provide your information to get personalized career recommendations.</p>

      <form onSubmit={handleSubmit} className="profile-form">
        <section className="form-section">
          <h3>Basic Information</h3>
          <div className="form-row">
            <div className="form-group">
              <label>Age</label>
              <input  type="number" value={profile.age} onChange={e => updateField("age", e.target.value)}placeholder="Enter your age"/>
            </div>

            <div className="form-group">
              <label>Current Grade/Class</label>
              <select value={profile.grade} onChange={e => updateField("grade", e.target.value)}>
                <option value="">Select Grade</option>
                {GRADES.map(g => ( <option key={g} value={g}>{g}</option> ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Current Stream</label>
            <select value={profile.currentStream} onChange={e => updateField("currentStream", e.target.value)} >
              <option value="">Select Stream</option>
              {STREAMS.map(s => ( <option key={s} value={s}>{s}</option> ))}
            </select>
          </div>
        </section>

        <section className="form-section">
          <h3>Academic Performance (Out of 100)</h3>
          <div className="academic-grid">
            {SUBJECTS.map(subject => (
              <div key={subject} className="form-group">
                <label> {subject.charAt(0).toUpperCase() + subject.slice(1)} </label>
                <input type="number" min="0" max="100"
                  value={profile.academicPerformance[subject]}
                  onChange={e => updateAcademic(subject, e.target.value)}
                  placeholder="Marks"
                />
              </div>
            ))}
          </div>
        </section>

        {/* INTERESTS */}
        <section className="form-section">
          <h3>Interests & Activities</h3>
          <div className="form-group">
            <label>Interests</label>
            <input type="text" value={profile.interests.join(", ")}
              onChange={e => updateArray("interests", e.target.value)}
              placeholder="reading, sports, music, technology"
            />
          </div>

          <div className="form-group">
            <label>Extracurricular Activities</label>
            <input type="text" value={profile.extracurricular.join(", ")}
              onChange={e => updateArray("extracurricular", e.target.value)}
              placeholder="debate club, basketball, coding club"
            />
          </div>
        </section>

        {/* CAREER */}
        <section className="form-section">
          <h3>Career Goals & Background</h3>
          <div className="form-group">
            <label>Career Goals</label>
            <textarea
              rows="3"
              value={profile.careerGoals}
              onChange={e => updateField("careerGoals", e.target.value)}
              placeholder="What career are you interested in?"
            />
          </div>

          <div className="form-group">
            <label>Family Background / Expectations</label>
            <textarea
              rows="3"
              value={profile.familyBackground}
              onChange={e => updateField("familyBackground", e.target.value)}
              placeholder="Family expectations that influence your career"
            />
          </div>
        </section>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Saving..." : "Save Profile & Continue"}
        </button>

      </form>
    </div>
  );
};

export default StudentProfile;