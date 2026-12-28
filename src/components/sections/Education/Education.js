import React from 'react';
import { educationData, publicationsData } from '../../../data/education';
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
          <h3>{pub.title}</h3>
          <p>{pub.venue}. {pub.date}</p>
          {pub.description.map((line) => <p key={line} className="education-soft">{line}</p>)}
        </article>
      ))}
    </div>
  </section>
);

export default Education;
