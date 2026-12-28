import React, { useState } from 'react';
import { projectsData } from '../../../data/projects';
import ProjectArt from '../../common/ProjectArt/ProjectArt';
import Icon from '../../common/Icon/Icon';
import './Projects.css';

const LEAD_ID = 4; // Autonomous Driving Vision, closest to the current role
const filters = ['All', 'Vision', 'Language', 'Generative'];
const ordered = [...projectsData].sort((a, b) => (b.id === LEAD_ID) - (a.id === LEAD_ID));

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const visible = ordered.filter((p) => filter === 'All' || p.area === filter);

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

      <div className="projects-grid">
        {visible.map((project) => (
          <article key={project.id} className={`project ${project.id === LEAD_ID ? 'project-lead' : ''}`}>
            <ProjectArt id={project.id} />
            <div className="project-text">
              <h3>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{project.title}</a>
                <Icon name="external" />
              </h3>
              <p>{project.description}</p>
              <p className="project-tech">{project.technologies.join(', ')}</p>
              {project.liveUrl && project.liveUrl !== '#' && (
                <a className="project-live" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Live demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
