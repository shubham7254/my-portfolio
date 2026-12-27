import React, { useState } from 'react';
import { projectsData } from '../../../data/projects';
import ProjectArt from '../../common/ProjectArt/ProjectArt';
import DrivingScene from '../../common/ProjectArt/DrivingScene';
import Icon from '../../common/Icon/Icon';
import './Projects.css';

const LEAD_ID = 4; // Autonomous Driving Vision, closest to the current role
const filters = ['All', 'Vision', 'Language', 'Generative'];

const ProjectText = ({ project }) => (
  <div className="project-text">
    <h3>
      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
        {project.title} <Icon name="external" size={20} />
      </a>
    </h3>
    <p>{project.description}</p>
    <p className="project-tech">{project.technologies.join(', ')}</p>
    {project.liveUrl && project.liveUrl !== '#' && (
      <a className="project-live" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
        Live demo
      </a>
    )}
  </div>
);

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const visible = projectsData.filter((p) => filter === 'All' || p.area === filter);
  const lead = visible.find((p) => p.id === LEAD_ID);
  const rest = visible.filter((p) => p.id !== LEAD_ID);

  return (
    <section id="projects" className="band projects">
      <div className="projects-head">
        <h2 className="band-title">Projects</h2>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((name) => (
            <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
              {name}
            </button>
          ))}
        </div>
      </div>

      {lead && (
        <article className="project-lead">
          <figure>
            <DrivingScene />
            <figcaption>Drag to compare. This is a drawing of the idea, not model output.</figcaption>
          </figure>
          <ProjectText project={lead} />
        </article>
      )}

      <div className="projects-grid">
        {rest.map((project) => (
          <article key={project.id} className="project">
            <ProjectArt id={project.id} />
            <ProjectText project={project} />
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
