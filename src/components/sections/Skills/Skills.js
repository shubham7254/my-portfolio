import React from 'react';
import { skillsData } from '../../../data/skills';
import './Skills.css';

const Skills = () => (
  <section id="skills" className="band skills">
    <h2 className="band-title">Skills</h2>
    <div className="skills-grid">
      {skillsData.map((group) => (
        <div key={group.id}>
          <h3>{group.category}</h3>
          <ul>
            {[...group.skills]
              .sort((a, b) => b.level - a.level)
              .map((skill) => <li key={skill.name}>{skill.name}</li>)}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
