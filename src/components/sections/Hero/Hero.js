import React, { useEffect, useRef, useState } from 'react';
import Icon from '../../common/Icon/Icon';
import PointCloud from '../../common/PointCloud/PointCloud';
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../../../data/links';
import './Hero.css';

const views = {
  brain: {
    label: 'Brain',
    caption: 'NIH-funded research on early Alzheimer\'s detection',
    alt: 'Brain made of points, with the hippocampus highlighted'
  },
  vehicle: {
    label: 'Vehicle',
    caption: 'Vehicle prognostics at Ford, on connected-vehicle data',
    alt: 'Car made of points, with one front wheel highlighted'
  }
};

const Hero = () => {
  const [shape, setShape] = useState('brain');
  const introTimer = useRef(null);

  // Opens on the research, then moves to the current job, unless the visitor picks first
  useEffect(() => {
    introTimer.current = setTimeout(() => setShape('vehicle'), 2600);
    return () => clearTimeout(introTimer.current);
  }, []);

  const chooseShape = (key) => {
    clearTimeout(introTimer.current);
    setShape(key);
  };

  return (
    <section id="home" className="hero">
      <div className="hero-visual">
        <PointCloud shape={shape} label={views[shape].alt} />
      </div>

      <div className="hero-text">
        <h1>Shubham<br />Jagtap</h1>
        <p className="hero-role">Data Scientist @ Ford</p>
        <p className="hero-summary">
          Building machine learning for vehicle prognostics, with a background in Healthcare AI, NLP, and
          Computer Vision.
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
        </ul>
        <div className="hero-switch">
          <p>{views[shape].caption}</p>
          <div role="group" aria-label="Choose the shape">
            {Object.entries(views).map(([key, view]) => (
              <button key={key} type="button" aria-pressed={shape === key} onClick={() => chooseShape(key)}>
                {view.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
