import React from 'react';
import './About.css';

const About = () => (
  <section id="about">
    <div className="statement">
      <h2>I turn messy real-world data into AI for the vehicles people rely on every day.</h2>
      <div className="signal-field" role="img" aria-label="Fifteen vehicle signals. Fourteen stay steady and one drifts out of pattern.">
        <span aria-hidden="true">Drifting signal</span>
      </div>
      <p>Prognostics means spotting the signal that starts to drift before the part fails.</p>
    </div>

    <div className="about">
      <img
        src={`${process.env.PUBLIC_URL}/images/portrait.jpg`}
        width="640"
        height="781"
        loading="lazy"
        alt="Shubham Jagtap smiling, in a cream jacket and black shirt"
      />
      <div className="about-text">
        <p>
          I'm a Data Scientist at Ford Motor Company on the Prognostics team, where I build machine learning
          models and data pipelines on connected-vehicle data to make vehicles more reliable.
        </p>
        <p>
          I earned my Master of Science in Artificial Intelligence from the University of Michigan-Dearborn in
          April 2026, where I also worked as a Graduate Research Assistant. Before that, I shipped production
          computer vision systems as a Machine Learning Engineer.
        </p>
      </div>
    </div>
  </section>
);

export default About;
