import React, { useRef } from 'react';
import experiences from '../../../data/experience';
import CareerSignal from './CareerSignal';
import './Experience.css';

const mainRoles = experiences.filter((exp) => !exp.secondary);
const otherRoles = experiences.filter((exp) => exp.secondary);

const Role = ({ exp }) => (
  <article className={`role ${exp.lead ? 'role-lead' : ''}`}>
    <h3>{exp.title}</h3>
    <p className="role-company">{exp.company}</p>
    <p className="role-meta">{exp.dates}, {exp.location.replace(' · ', ', ')}</p>
    <ul>
      {exp.description.map((point) => <li key={point}>{point}</li>)}
    </ul>
  </article>
);

const Experience = () => {
  const listRef = useRef(null);

  return (
    <section id="experience" className="band">
      <h2 className="band-title">Experience</h2>
      <div className="roles" ref={listRef}>
        <CareerSignal listRef={listRef} />
        {mainRoles.map((exp) => <Role key={exp.id} exp={exp} />)}
        <details className="other-roles">
          <summary>Other roles: campus store and Android internship</summary>
          {otherRoles.map((exp) => <Role key={exp.id} exp={exp} />)}
        </details>
      </div>
    </section>
  );
};

export default Experience;
