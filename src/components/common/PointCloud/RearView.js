import React, { useCallback, useRef, useState } from 'react';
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
    let sway = 0;

    return (dt, moving) => {
      if (!still) {
        age += dt;
        sway += moving;
      }
      const { clientWidth: w, clientHeight: h } = canvasRef.current;
      const zoom = Math.min(w / 2.25, h / 1.2);
      renderer.render({
        a: { frame: [w * 0.5, h * 0.5, zoom, zoom], yaw: 0.98 + Math.sin(sway * 0.3) * 0.12, pitch: 0.2 },
        gather: Math.min(1, age / 2)
      });
    };
  }, []);

  const [state, setState] = useState('');
  usePointCloud(canvasRef, setup, setState);

  return <canvas ref={canvasRef} className="rear-view" hidden={state === 'failed'} aria-hidden="true" />;
};

export default RearView;
