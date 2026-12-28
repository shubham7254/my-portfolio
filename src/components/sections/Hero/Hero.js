import React from 'react';
import Icon from '../../common/Icon/Icon';
import { EMAIL, GITHUB_URL, LINKEDIN_URL, RESUME_URL } from '../../../data/links';
import './Hero.css';

const Hero = () => (
  <section id="home" className="hero">
    <div className="truck-spot" role="img" aria-label="Ford F-150 pickup drawn in points of light, head lamps on" />

    <div className="hero-text">
      <h1>Shubham<br />Jagtap</h1>
      <p className="hero-role">Data Scientist @ Ford</p>
      <p className="hero-summary">
        Building machine learning for vehicle prognostics, with a background in NLP and Computer
        Vision.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-solid">View projects <Icon name="arrow" size={18} /></a>
        <a href="#contact" className="btn btn-outline">Get in touch</a>
      </div>
    </div>

    <div className="hero-foot">
      <ul className="hero-links">
        <li><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a></li>
        <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a></li>
        <li><a href={`mailto:${EMAIL}`}><Icon name="mail" /> Email</a></li>
        <li className="hero-resume">
          <a href={RESUME_URL} download="Shubham_Jagtap_Resume.pdf"><Icon name="download" /> Resume</a>
        </li>
      </ul>
      <p>Drag to turn the truck</p>
    </div>
  </section>
);

export default Hero;
