import React, { useCallback, useRef } from 'react';
import { loadTruck, prefersStill, usePointCloud } from './engine';
import './PointCloud.css';

/** The same truck from behind, tail lamps on, to close the page. */
const RearView = () => {
  const canvasRef = useRef(null);

  const setup = useCallback(async (renderer) => {
    const truck = await loadTruck();
    renderer.setPoints('A', truck);
    renderer.setPoints('B', truck);
    const still = prefersStill();
    let age = still ? 9 : 0;

    return (dt) => {
      if (!still) age += dt;
      const { clientWidth: w, clientHeight: h } = canvasRef.current;
      const zoom = Math.min(w / 2.25, h / 1.2);
      renderer.render({
        a: { frame: [w * 0.5, h * 0.5, zoom, zoom], yaw: 0.98 + (still ? 0 : Math.sin(age * 0.3) * 0.12), pitch: 0.2 },
        gather: Math.min(1, age / 2)
      });
    };
  }, []);

  usePointCloud(canvasRef, setup);

  return <canvas ref={canvasRef} className="rear-view" aria-hidden="true" />;
};

export default RearView;
