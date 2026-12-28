import React from 'react';
import experiences from '../../../data/experience';
import './Experience.css';

const mainRoles = experiences.filter((exp) => !exp.secondary);
const otherRoles = experiences.filter((exp) => exp.secondary);

const Role = ({ exp }) => (
  <article className={`role ${/present/i.test(exp.dates) ? 'role-current' : ''}`}>
    <header>
      <h3>{exp.title}</h3>
      <p className="role-company">{exp.company}</p>
      <p className="role-meta">{exp.dates}</p>
      <p className="role-meta">{exp.location.replace(' · ', ', ')}</p>
    </header>
    <div>
      <ul>
        {exp.description.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <p className="role-meta role-tags">{exp.tags.join(', ')}</p>
    </div>
  </article>
);

const Experience = () => (
  <section id="experience" className="band">
    <h2 className="band-title">Experience</h2>
    <div>
      {mainRoles.map((exp) => <Role key={exp.id} exp={exp} />)}
      <details className="other-roles">
        <summary>Other roles: campus store and Android internship</summary>
        {otherRoles.map((exp) => <Role key={exp.id} exp={exp} />)}
      </details>
    </div>
  </section>
);

export default Experience;
