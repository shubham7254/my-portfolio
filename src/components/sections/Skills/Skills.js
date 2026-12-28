import React from 'react';
import { skillsData } from '../../../data/skills';
import './Skills.css';

const Skills = () => (
  <section id="skills" className="band">
    <h2 className="band-title">Skills</h2>
    <dl className="skills">
      {skillsData.map((group) => (
        <div key={group.id}>
          <dt>{group.category}</dt>
          <dd>
            <ul>
              {[...group.skills]
                .sort((a, b) => b.level - a.level)
                .map((skill) => <li key={skill.name}>{skill.name}</li>)}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default Skills;
