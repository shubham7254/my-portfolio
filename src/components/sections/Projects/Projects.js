import React, { useCallback, useEffect, useRef, useState } from 'react';
import { projectsData } from '../../../data/projects';
import ProjectStage from '../../common/PointCloud/ProjectStage';
import Icon from '../../common/Icon/Icon';
import './Projects.css';

const featured = projectsData.filter((p) => p.featured);
const others = projectsData.filter((p) => !p.featured);

const Projects = () => {
  const [activeId, setActiveId] = useState(featured[0].id);
  const [stageFailed, setStageFailed] = useState(false);
  const listRef = useRef(null);
  const stageRef = useRef(null);
  const active = projectsData.find((p) => p.id === activeId);
  const onStageState = useCallback((state) => setStageFailed(state === 'failed'), []);

  // The project nearest the reading line is the one on stage
  useEffect(() => {
    let current = featured[0].id;
    const update = () => {
      const stage = stageRef.current.getBoundingClientRect();
      const stacked = stage.width > window.innerWidth * 0.6;
      const line = stacked ? (stage.bottom + window.innerHeight) / 2 : window.innerHeight * 0.62;
      const distance = (el) => {
        const { top, bottom } = el.getBoundingClientRect();
        return Math.max(top - line, line - bottom);
      };
      const nearest = [...listRef.current.querySelectorAll('[data-id]')]
        .reduce((a, b) => (distance(b) < distance(a) ? b : a));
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

  const show = (id) => ({
    'data-id': id,
    onFocus: () => setActiveId(id),
    onMouseEnter: () => setActiveId(id)
  });

  return (
    <section id="projects" className={`projects ${stageFailed ? 'projects-plain' : ''}`}>
      <h2 className="band-title">Projects</h2>

      <div className="project-stage" ref={stageRef}>
        <ProjectStage projectId={activeId} label={active.picture} onState={onStageState} />
      </div>

      <div className="project-list" ref={listRef}>
        {featured.map((project) => (
          <article key={project.id} className={`project ${project.id === activeId ? 'project-active' : ''}`} {...show(project.id)}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.result && <p className="project-result">{project.result}</p>}
            <p className="project-tech">{project.technologies.join(', ')}</p>
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} on GitHub`}>
              View on GitHub <Icon name="external" />
            </a>
          </article>
        ))}

        <div className="more-projects">
          <h3>More projects</h3>
          <ul>
            {others.map((project) => (
              <li key={project.id} className={project.id === activeId ? 'project-active' : ''} {...show(project.id)}>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                  <span>{project.title}</span> <Icon name="external" />
                </a>
                <p>{project.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Projects;
