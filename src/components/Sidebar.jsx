import React from 'react';

const Sidebar = () => {
  return (
    <div className="sidebar-content">
      <div className="profile-image-container">
        <img 
          src="hero" 
          alt="Vasu Vigneshwaran P" 
          className="profile-photo"
        />
      </div>
      <h1 className="name">Vasu Vigneshwaran P</h1>
      <h2 className="role">Software Engineering Student</h2>
      <h3 className="sub-role">Java Full Stack Developer</h3>
      
      <div className="education-box">
        <h4>Education</h4>
        <p className="degree">B.Tech in Information Technology</p>
        <p className="college">Saveetha Engineering College, Chennai</p>
        <p className="cgpa">CGPA: <span>8.19</span></p>
      </div>
    </div>
  );
};

export default Sidebar;
