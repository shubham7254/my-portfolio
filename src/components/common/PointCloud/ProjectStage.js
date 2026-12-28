import React, { useCallback, useEffect, useRef } from 'react';
import { dragToTurn, prefersStill, usePointCloud } from './engine';
import { projectPoints, projectShapes } from './shapes';
import './PointCloud.css';

/** Draws the active project; when it changes, the same points rearrange into the next one. */
const ProjectStage = ({ projectId, label }) => {
  const canvasRef = useRef(null);
  const wanted = useRef(projectId);

  useEffect(() => { wanted.current = projectId; }, [projectId]);

  const setup = useCallback((renderer) => {
    const canvas = canvasRef.current;
    const still = prefersStill();
    const drag = dragToTurn(canvas);
    let from = wanted.current;
    let to = from;
    let blend = 1;
    let sway = 0;
    renderer.setPoints('A', projectPoints(from));
    renderer.setPoints('B', projectPoints(to));

    return (dt) => {
      if (blend < 1) blend = still ? 1 : Math.min(1, blend + dt / 1.1);
      if (blend === 1 && wanted.current !== to) {
        from = to;
        to = wanted.current;
        renderer.setPoints('A', projectPoints(from));
        renderer.setPoints('B', projectPoints(to));
        blend = still ? 1 : 0;
      }
      if (!still && !drag.held) sway += dt * 0.45;
      const { clientWidth: w, clientHeight: h } = canvas;
      const zoom = Math.min(w / 2.35, h / 1.9);
      const view = (id) => ({
        frame: [w / 2, h / 2, zoom, zoom],
        yaw: projectShapes[id].yaw + Math.sin(sway) * 0.22 + drag.yaw,
        pitch: projectShapes[id].pitch + drag.pitch
      });
      renderer.render({ a: view(from), b: view(to), blend, scatter: zoom * 0.3 });
    };
  }, []);

  usePointCloud(canvasRef, setup);

  return <canvas ref={canvasRef} className="project-canvas" role="img" aria-label={label} />;
};

export default ProjectStage;
