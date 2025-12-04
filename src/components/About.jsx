import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page">
      <h2 className="page-title">About Me</h2>
      
      <div className="container">
        <div className="about-content">
          <div className="profile-section">
            <div className="profile-image">
              <div className="image-container">
                <img 
                  src="https://w0.peakpx.com/wallpaper/162/65/HD-wallpaper-barbie-birtay-face-barbie.jpg" 
                  alt="Barbie Profile" 
                  className="profile-photo"
                />
                <div className="profile-status online"></div>      
              </div>
            </div>
            <div className="profile-info">
              <h3>Shrin Fathima T</h3>
              <p className="profile-title">Student & Developer</p>
              <div className="social-links">
              </div>
            </div>
          </div>
          
          <div className="about-text">
            <h4>My Journey</h4>
            <p>
              Hello! I'm a passionate student currently pursuing my degree in Information Technology. 
              I have a strong interest in web development, artificial intelligence, and data science.
            </p>
            
            <h4>Education & Achievements</h4>
            <ul className="achievements-list">
              <li>🎯 Scored 90% in high school examinations</li>
              <li>🏆 Runner of Game Forge Technical Event in 2025</li>
              <li>📈 Member of ITA Club and CSI Club</li>
            </ul>
            
            <h4>Skills & Interests</h4>
            <div className="skills-container">
              <span className="skill-tag">React</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">Django & Flask</span>
            </div>
            
            <h4>Future Goals</h4>
            <p>
              My goal is to become a full-stack developer and contribute to open-source projects. 
              I'm always eager to learn new technologies and take on challenging projects that 
              help me grow both personally and professionally.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;