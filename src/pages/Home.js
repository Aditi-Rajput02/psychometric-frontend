import React from 'react';
import { Link } from 'react-router-dom';
import { features, assessments, reviews } from '../constant/HomeConstant';

const Home = () => {
  return (
    <div className="container">
      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-card">
            <h1 style={{fontSize:'32px'}}>Discover your strengths and career fit</h1>
            <p> Take curated psychometric assessments to find careers that match your personality,
              interests, and skills. Helping you make better decisions in your career,
              relationships, and personal growth.
            </p>

            <div style={{display:'flex', gap:10}}>
              <Link to="/register" className="btn-primary"> Get Started</Link>
              <Link to="/assessment" className='btn-outline'> Comprehensive Assessment</Link>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="card" style={{ background:'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',color:'white', textAlign:'center', padding:'28px',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center'}}>
            <div style={{fontSize:'80px', marginBottom:'12px'}}>🎯</div>
            <h3 style={{margin:0}}>Find Your Path</h3>
            <p style={{marginBottom:0, color:"white"}}>
              Personalized career recommendations
            </p>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{marginTop:40}}>
        <h2 style={{marginBottom:12, textAlign:'center'}}>Why Take Our Assessments?</h2>
        <div className="card-grid">
          {features.map((f,i)=>(
            <div key={i} className="card" style={{textAlign:'center'}}>
              <div style={{fontSize:'48px', marginBottom:'12px'}}>{f.icon} </div>
              <h3>{f.title}</h3>
              <div className="meta">{f.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ASSESSMENTS */}
      <section style={{marginTop:40}}>
        <h2 style={{marginBottom:12, textAlign:'center'}}>Our Assessments</h2>
        <div className="dashboard-card">
          {assessments.map((a,i)=>(
            <div key={i} className="card" style={{borderLeft:`4px solid ${a.color}`}}>
              <div style={{fontSize:'32px', marginBottom:'8px'}}>{a.icon}</div>
              <h3>{a.title}</h3>
              <div className="meta">{a.text}</div>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section style={{marginTop:40}}>
        <h2 style={{marginBottom:12, textAlign:'center'}}>What Users Say</h2>
        <p style={{textAlign:'center', color:'#666', marginBottom:30}}>Join thousands of users who have transformed their careers </p>
        <div className="reviews-grid">
          {reviews.map((r,i)=>(
            <div key={i} className="review-card">
              <p className="review-text"> "{r.text}"</p>
              <div className="reviewer-info">
                <div className="reviewer-avatar"> {r.avatar}</div>
                <div>
                  <div className="reviewer-name">{r.name}</div>
                  <div className="reviewer-title">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{marginTop:40, marginBottom:40}}>
        <div className="hero-card" style={{background:'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',color:'white',textAlign:'center' }} >
          <h2 style={{marginTop:0}}> Ready to Discover Yourself?</h2>
          <p> Join thousands of students finding their perfect career path.
          </p>

          <Link to="/register" className="btn-primary" style={{ background:'white',color:'#667eea',display:'inline-block',marginTop:'12px' }} >
            Start Your Journey Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;