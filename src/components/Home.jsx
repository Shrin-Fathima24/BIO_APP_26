import React from 'react';
import './Home.css';

function Home({ bioData }) {
  return (
    <div className="home-page">
      <h2 className="page-title">Personal Information</h2>
      
      <div className="container">
        <div className="bio-header">
          <h3>Bio Data</h3>
          <div className="status-badge">Active</div>
        </div>
        
        <div className="bio-grid">
          <div className="bio-card">
            <div className="bio-icon">👤</div>
            <h4>Name</h4>
            <p>{bioData.name}</p>
          </div>
          
          <div className="bio-card">
            <div className="bio-icon">🏫</div>
            <h4>Class</h4>
            <p>{bioData.class}</p>
          </div>
          
          <div className="bio-card">
            <div className="bio-icon">🎓</div>
            <h4>Degree</h4>
            <p>{bioData.degree}</p>
          </div>
          
          <div className="bio-card">
            <div className="bio-icon">📚</div>
            <h4>Schooling</h4>
            <p>{bioData.schooling}</p>
          </div>
          
          <div className="bio-card">
            <div className="bio-icon">📊</div>
            <h4>Marks</h4>
            <p>{bioData.marks}</p>
          </div>
          
          <div className="bio-card">
            <div className="bio-icon">📧</div>
            <h4>Email</h4>
            <p>{bioData.email}</p>
          </div>
          
          <div className="bio-card">
            <div className="bio-icon">📍</div>
            <h4>Address</h4>
            <p>{bioData.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;