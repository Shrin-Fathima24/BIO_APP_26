import React, { useState } from 'react';
import './Form.css';

function Form({ bioData, setBioData }) {
  const [formData, setFormData] = useState(bioData);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setBioData(formData);
      setIsSubmitting(false);
      setSuccessMessage('Profile updated successfully!');
   
      setTimeout(() => {
        setSuccessMessage('');
      }, 3000);
    }, 1000);
  };

  const handleReset = () => {
    setFormData(bioData);
  };

  return (
    <div className="form-page">
      <h2 className="page-title">Edit Profile Information</h2>
      
      <div className="container">
        {successMessage && (
          <div className="success-message">
            ✅ {successMessage}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="bio-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="name">
                <span className="label-icon">👤</span>
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="class">
                <span className="label-icon">🏫</span>
                Class
              </label>
              <input
                type="text"
                id="class"
                name="class"
                value={formData.class}
                onChange={handleChange}
                required
                placeholder="e.g., 12th Grade"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="degree">
                <span className="label-icon">🎓</span>
                Degree
              </label>
              <input
                type="text"
                id="degree"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                required
                placeholder="e.g., Computer Science"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="schooling">
                <span className="label-icon">📚</span>
                Schooling
              </label>
              <input
                type="text"
                id="schooling"
                name="schooling"
                value={formData.schooling}
                onChange={handleChange}
                required
                placeholder="Your school name"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="marks">
                <span className="label-icon">📊</span>
                Marks
              </label>
              <input
                type="number"
                id="marks"
                name="marks"
                value={formData.marks}
                onChange={handleChange}
                required
                placeholder="e.g., 95% or GPA 8"
              />        
            </div>
            
            <div className="form-group">
              <label htmlFor="email">
                <span className="label-icon">📧</span>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>
            
            <div className="form-group full-width">
              <label htmlFor="address">
                <span className="label-icon">📍</span>
                Address
              </label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                placeholder="Enter your address"
                rows="3"
              />
            </div>
          </div>
          
          <div className="form-actions">
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Reset
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <span className="spinner"></span>
                  Updating...
                </>
              ) : (
                'Update Profile'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;