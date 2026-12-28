import React, { useCallback, useEffect, useRef } from 'react';
import { dragToTurn, loadTruck, prefersStill, usePointCloud } from './engine';
import { projectPoints, projectShapes, setVehicle } from './shapes';
import './PointCloud.css';

/** Draws the active project; when it changes, the same points rearrange into the next one. */
const ProjectStage = ({ projectId, label, onState }) => {
  const canvasRef = useRef(null);
  const wanted = useRef(projectId);

  useEffect(() => { wanted.current = projectId; }, [projectId]);

  const setup = useCallback(async (renderer) => {
    setVehicle(await loadTruck()); // stands in for the vehicles in the street scene
    const canvas = canvasRef.current;
    const still = prefersStill();
    const drag = dragToTurn(canvas);
    let from = wanted.current;
    let to = from;
    let blend = 1;
    let sway = 0;
    renderer.setPoints('A', projectPoints(from));
    renderer.setPoints('B', projectPoints(to));

    return (dt, moving) => {
      if (blend < 1) blend = still ? 1 : Math.min(1, blend + dt / 1.1);
      if (blend === 1 && wanted.current !== to) {
        from = to;
        to = wanted.current;
        renderer.setPoints('A', projectPoints(from));
        renderer.setPoints('B', projectPoints(to));
        blend = still ? 1 : 0;
      }
      if (!still && !drag.held) sway += moving * 0.45;
      const { clientWidth: w, clientHeight: h } = canvas;
      const zoom = Math.min(w / 2.3, h / 1.95);
      const view = (id) => ({
        frame: [w / 2, h / 2, zoom, zoom],
        yaw: projectShapes[id].yaw + Math.sin(sway) * 0.22 + drag.yaw,
        pitch: projectShapes[id].pitch + drag.pitch
      });
      renderer.render({ a: view(from), b: view(to), blend, scatter: zoom * 0.3, grain: 1.3 });
    };
  }, []);

  usePointCloud(canvasRef, setup, onState);

  return <canvas ref={canvasRef} className="project-canvas" role="img" aria-label={label} />;
};

export default ProjectStage;
