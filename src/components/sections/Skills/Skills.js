import React from 'react';
import { skillsData } from '../../../data/skills';
import './Skills.css';

const Skills = () => (
  <section id="skills" className="band">
    <h2 className="band-title">Skills</h2>
    <dl className="skills">
      {skillsData.map(({ category, skills }) => (
        <div key={category}>
          <dt>{category}</dt>
          <dd>{skills.join(', ')}</dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
