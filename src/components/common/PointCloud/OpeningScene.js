import React, { useCallback, useRef } from 'react';
import { dragToTurn, loadTruck, prefersStill, usePointCloud } from './engine';
import { signalPoints } from './shapes';
import './PointCloud.css';

// Three-quarter view with the front of the truck turned towards the name
const TRUCK_YAW = -2.32;
const TRUCK_PITCH = 0.17;

const middle = (rect) => [rect.left + rect.width / 2, rect.top + rect.height / 2];

/**
 * One canvas behind the hero and the statement below it. The truck stands over `.truck-spot`;
 * as the page scrolls, its points travel to `.signal-field` and become vehicle signals.
 */
const OpeningScene = ({ children }) => {
  const sceneRef = useRef(null);
  const canvasRef = useRef(null);

  const setup = useCallback(async (renderer) => {
    const truck = await loadTruck();
    renderer.setPoints('A', truck);
    renderer.setPoints('B', signalPoints(truck.byteLength / 12));

    const truckSpot = sceneRef.current.querySelector('.truck-spot');
    const signalField = sceneRef.current.querySelector('.signal-field');
    const still = prefersStill();
    const drag = dragToTurn(truckSpot);
    let time = still ? 3 : 0;
    let age = still ? 9 : 0;
    let sway = 0;

    return (dt, moving) => {
      const origin = canvasRef.current.getBoundingClientRect().top;
      const spot = truckSpot.getBoundingClientRect();
      const field = signalField.getBoundingClientRect();
      const view = canvasRef.current.clientHeight;
      if (!still) {
        time += moving;
        age += dt;
        if (!drag.held) sway += moving * 0.3;
      }
      const [tx, ty] = middle(spot);
      const [fx, fy] = middle(field);
      const zoom = Math.min(spot.width / 1.86, spot.height / 1.15);
      // starts once the page moves, done when the signal field is well into view
      const start = view * 0.12;
      const end = Math.max(start + 1, field.top + window.scrollY - view * 0.42);
      // the lamps flicker on when the truck has formed
      const lit = age - 1.9;
      const flicker = lit > 0.1 && lit < 0.18 ? 0.2 : 1;

      renderer.render({
        a: {
          frame: [tx + zoom * 0.05, ty - origin + zoom * 0.04, zoom, zoom],
          yaw: TRUCK_YAW + Math.sin(sway) * 0.16 + drag.yaw,
          pitch: TRUCK_PITCH + drag.pitch
        },
        b: { frame: [fx, fy - origin, field.width / 2, field.height / 2], yaw: 0, pitch: 0 },
        blend: Math.max(0, Math.min(1, (window.scrollY - start) / (end - start))),
        scatter: 70,
        gather: Math.min(1, age / 2),
        lamps: Math.max(0, Math.min(1, lit * 9)) * flicker,
        time
      });
    };
  }, []);

  // CSS shows still pictures if the canvas can't run
  const onState = useCallback((state) => { sceneRef.current.dataset.cloud = state; }, []);
  usePointCloud(canvasRef, setup, onState);

  return (
    <div className="opening" ref={sceneRef}>
      <canvas ref={canvasRef} className="opening-canvas" aria-hidden="true" />
      {children}
    </div>
  );
};

export default OpeningScene;
