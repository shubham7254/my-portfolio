import React from 'react';
import experiences from '../../../data/experience';
import './Experience.css';

const mainRoles = experiences.filter((exp) => !exp.secondary);
const otherRoles = experiences.filter((exp) => exp.secondary);

const Role = ({ exp }) => (
  <>
    <div className="role-head">
      <p className="role-dates">{exp.dates}</p>
      <h3 className="role-title">{exp.title}</h3>
      <p className="role-company">{exp.company}</p>
      <p className="role-location">{exp.location.replace(' · ', ', ')}</p>
    </div>
    <div className="role-body">
      <ul className="role-points">
        {exp.description.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <p className="role-tags">{exp.tags.join(', ')}</p>
    </div>
  </>
);

const Experience = () => (
  <section id="experience" className="band experience">
    <h2 className="band-title">Experience</h2>

    <ol className="roles">
      {mainRoles.map((exp) => (
        <li key={exp.id} className={`role ${/present/i.test(exp.dates) ? 'role-current' : ''}`}>
          <Role exp={exp} />
        </li>
      ))}
    </ol>

    <h3 className="other-title">Other roles</h3>
    <ul className="other">
      {otherRoles.map((exp) => (
        <li key={exp.id}><Role exp={exp} /></li>
      ))}
    </ul>
  </section>
);

export default Experience;
