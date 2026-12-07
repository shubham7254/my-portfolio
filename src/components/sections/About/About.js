import React from 'react';
import FadeInSection from '../../common/FadeInSection/FadeInSection';
import './About.css';

const About = () => {
  const stats = [
    { number: "7+", label: "AI/ML Projects" },
    { number: "3+", label: "Years Experience" },
    { number: "5+", label: "Technologies" }
  ];

  return (
    <FadeInSection>
      <section id="about" className="section">
        <h2 className="section-title">About</h2>
        <p className="section-subtitle">A bit about my journey in AI</p>
        
        <div className="about-content">
          <div className="about-image-container">
            <img 
              src="/images/profile-image.jpg"
              alt="Shubham Jagtap" 
              className="about-image"
            />
          </div>
          <div className="about-text">
            <p>
              I'm a Data Scientist at Ford Motor Company on the Prognostics team, where I build machine learning
              models and data pipelines on connected-vehicle data to make vehicles more reliable.
            </p>
            <p>
              I earned my Master of Science in Artificial Intelligence from the University of Michigan-Dearborn in
              May 2026, where I worked as a Graduate Research Assistant on NIH-funded AI research for early
              Alzheimer's detection. Before that, I shipped production computer vision systems as a Machine
              Learning Engineer.
            </p>
            <p>
              <strong>What drives me:</strong> Turning messy real-world data into AI solutions that have a
              meaningful impact, from healthcare to the vehicles people rely on every day.
            </p>
          </div>
        </div>
        
        <div className="about-stats">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>
    </FadeInSection>
  );
};

export default About;
