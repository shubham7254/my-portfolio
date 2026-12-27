import React from 'react';
import './About.css';

const About = () => (
  <section id="about" className="band about">
    <h2 className="about-lead">
      I turn messy real-world data into AI that has a meaningful impact, from healthcare to the vehicles
      people rely on every day.
    </h2>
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
    </div>
  </section>
);

export default About;
