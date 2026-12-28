import React from 'react';
import { educationData, publicationsData } from '../../../data/education';
import Icon from '../../common/Icon/Icon';
import './Education.css';

const Education = () => (
  <section id="education" className="band">
    <h2 className="band-title">Education</h2>
    <div>
      <div className="degrees">
        {educationData.map((item) => (
          <article key={item.id}>
            <h3>{item.degree}</h3>
            <p>{item.school}</p>
            <p className="education-soft">{item.year}</p>
            <ul className="education-soft">
              {item.details.map((detail) => <li key={detail}>{detail}</li>)}
            </ul>
          </article>
        ))}
      </div>

      {publicationsData.map((pub) => (
        <article key={pub.id} className="publication">
          <h3>
            <a href={pub.url} target="_blank" rel="noopener noreferrer">{pub.title} <Icon name="external" /></a>
          </h3>
          <p>Published with {pub.venue}, {pub.date}</p>
          {pub.description.map((line) => <p key={line} className="education-soft">{line}</p>)}
        </article>
      ))}
    </div>
  </section>
);

export default Education;
