import React from 'react';
import { educationData, publicationsData } from '../../../data/education';
import './Education.css';

const Education = () => (
  <section id="education" className="band education">
    <h2 className="band-title">Education</h2>
    <div className="degrees">
      {educationData.map((item) => (
        <article key={item.id}>
          <p className="degree-year">{item.year}</p>
          <h3 className="degree-title">{item.degree}</h3>
          <p className="degree-school">{item.school}</p>
          <ul>
            {item.details.map((detail) => <li key={detail}>{detail}</li>)}
          </ul>
        </article>
      ))}
    </div>

    {publicationsData.map((pub) => (
      <article key={pub.id} className="publication">
        <div>
          <p className="publication-venue">{pub.venue}</p>
          <p>{pub.date}</p>
        </div>
        <div>
          <h3>{pub.title}</h3>
          {pub.description.map((line) => <p key={line}>{line}</p>)}
        </div>
      </article>
    ))}
  </section>
);

export default Education;
