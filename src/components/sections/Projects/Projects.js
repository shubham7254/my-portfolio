import React, { useEffect, useRef, useState } from 'react';
import { projectsData } from '../../../data/projects';
import ProjectStage from '../../common/PointCloud/ProjectStage';
import Icon from '../../common/Icon/Icon';
import './Projects.css';

const LEAD_ID = 4; // Autonomous Driving Vision, closest to the current role
const projects = [...projectsData].sort((a, b) => (b.id === LEAD_ID) - (a.id === LEAD_ID));

const Projects = () => {
  const [activeId, setActiveId] = useState(projects[0].id);
  const listRef = useRef(null);
  const stageRef = useRef(null);
  const active = projects.find((p) => p.id === activeId);

  // The project nearest the reading line is the one on stage
  useEffect(() => {
    let current = projects[0].id;
    const update = () => {
      const stage = stageRef.current.getBoundingClientRect();
      const stacked = stage.width > window.innerWidth * 0.6;
      const line = stacked ? (stage.bottom + window.innerHeight) / 2 : window.innerHeight * 0.5;
      const distance = (el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return Math.abs((top + bottom) / 2 - line);
      };
      const nearest = [...listRef.current.children].reduce((a, b) => (distance(b) < distance(a) ? b : a));
      const id = Number(nearest.dataset.id);
      if (id !== current) {
        current = id;
        setActiveId(id);
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section id="projects" className="projects">
      <h2 className="band-title">Projects</h2>

      <div className="project-stage" ref={stageRef}>
        <ProjectStage projectId={activeId} label={active.picture} />
      </div>

      <div className="project-list" ref={listRef}>
        {projects.map((project) => (
          <article
            key={project.id}
            data-id={project.id}
            className={`project ${project.id === activeId ? 'project-active' : ''}`}
            onFocus={() => setActiveId(project.id)}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.result && <p className="project-result">{project.result}</p>}
            <p className="project-tech">{project.technologies.join(', ')}</p>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
              View on GitHub <Icon name="external" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Projects;
