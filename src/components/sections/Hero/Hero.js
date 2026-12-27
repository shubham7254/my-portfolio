import React from 'react';
import Icon from '../../common/Icon/Icon';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../../../data/links';
import './Hero.css';

const Hero = () => (
  <section id="home" className="hero">
    <h1 className="hero-name">Shubham Jagtap</h1>

    <div className="hero-intro">
      <p className="hero-role">Data Scientist @ Ford</p>
      <p className="hero-summary">
        Building machine learning for vehicle prognostics, with a background in Healthcare AI, NLP, and
        Computer Vision.
      </p>
      <div className="hero-actions">
        <a href="#projects" className="btn btn-solid">View projects <Icon name="arrow" size={18} /></a>
        <a href="#contact" className="btn btn-outline">Get in touch</a>
      </div>
      <ul className="hero-links">
        <li>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
        </li>
        <li>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a>
        </li>
        <li>
          <a href={`mailto:${EMAIL}`}><Icon name="mail" /> Email</a>
        </li>
      </ul>
    </div>

    <img
      className="hero-photo"
      src="/images/profile-image.jpg"
      width="1067"
      height="1437"
      alt="Shubham Jagtap standing outdoors in a cream jacket under a wide blue evening sky"
      fetchpriority="high"
    />
  </section>
);

export default Hero;
