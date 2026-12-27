import React, { useId, useState } from 'react';
import './ProjectArt.css';

const camera = {
  sky: '#1b2740', far: '#26344f', building: '#121a2b', window: '#f3c969', verge: '#1d2a2a', road: '#2b303b',
  lane: '#c9ced8', car: '#8f2f35', carDark: '#5e1c22', glass: '#1a2233', light: '#ff5a4d', oncoming: '#39455c',
  headlight: '#fff3c4', pole: '#0c1220', tree: '#16282a'
};

// Flat class colours: sky, building, vegetation, road, vehicle, pole
const mask = {
  sky: '#87c6f7', far: '#8d95a3', building: '#8d95a3', window: '#8d95a3', verge: '#4f9d5d', road: '#7a4fa3',
  lane: '#ffffff', car: '#ffcb05', carDark: '#ffcb05', glass: '#ffcb05', light: '#ffcb05', oncoming: '#ffcb05',
  headlight: '#ffcb05', pole: '#e2574c', tree: '#4f9d5d'
};

const windows = [
  [28, 70], [58, 70], [28, 104], [88, 104], [58, 138], [168, 118], [168, 146], [196, 118],
  [640, 96], [670, 96], [640, 130], [716, 62], [746, 62], [746, 96], [716, 130], [570, 150]
];

const rain = Array.from({ length: 46 }, (_, i) => [(i * 173) % 820, (i * 97) % 420]);

const Scene = ({ c, real }) => (
  <>
    <rect width="800" height="420" fill={c.sky} />
    <path d="M230 205V150h50v-22h44v36h40v41zM440 205v-48h46v-26h40v74z" fill={c.far} />
    <path d="M0 215V40h122v52h26v-4h76v127zM800 215V30H700v38h-82v64h-62v83z" fill={c.building} />
    {windows.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="16" height="18" fill={c.window} />)}
    <path d="M0 205h800v215H0z" fill={c.verge} />
    <path d="M372 205h56L900 420H-100z" fill={c.road} />
    <path d="M398 214h4l2 18h-8zM394 246h12l4 34h-20zM386 300h28l8 52h-44zM374 378h52l8 42h-68z" fill={c.lane} />
    <path d="M250 205c-34 0-38-26-20-36-4-26 38-34 46-12 24-4 30 40 6 48z" fill={c.tree} />
    <path d="M600 40h7v190h-7zM556 40h51v6h-51z" fill={c.pole} />
    {real && <path d="M548 48h26l46 190H500z" fill="#f3c969" opacity=".1" />}
    {/* oncoming car */}
    <path d="M296 236l10-20h44l10 20v26h-64z" fill={c.oncoming} />
    <circle cx="306" cy="246" r="6" fill={c.headlight} />
    <circle cx="350" cy="246" r="6" fill={c.headlight} />
    {real && <path d="M300 254l-46 60h40l18-60zM344 254l-10 60h40l-18-60z" fill="#fff3c4" opacity=".14" />}
    {/* car ahead */}
    <path d="M452 352h22v18h-22zM586 352h22v18h-22z" fill={real ? '#0b0f18' : c.car} />
    <path d="M466 282l20-42q3-6 10-6h68q7 0 10 6l20 42z" fill={c.carDark} />
    <path d="M480 280l15-34h70l15 34z" fill={c.glass} />
    <path d="M446 296q0-16 16-16h136q16 0 16 16v60H446z" fill={c.car} />
    <path d="M452 300h34v14h-34zM574 300h34v14h-34z" fill={c.light} />
    <path d="M504 322h52v16h-52z" fill={real ? '#d8dde6' : c.car} />
    {real && <path d="M450 372h44l10 48h-60zM566 372h44l6 48h-60z" fill="#ff5a4d" opacity=".16" />}
    {real && rain.map(([x, y]) => (
      <path key={`${x}-${y}`} d={`M${x} ${y}l-8 26`} stroke="#b9cbe6" strokeWidth="1.6" opacity=".34" />
    ))}
  </>
);

/** A night street the visitor can wipe between "camera" and "segmented". */
const DrivingScene = () => {
  const [split, setSplit] = useState(52);
  const clipId = `split-${useId().replace(/:/g, '')}`;

  return (
    <div className="driving">
      <svg viewBox="0 0 800 420" role="img" aria-label="Drawing of a rainy night street, half shown as a camera sees it and half as coloured segmentation classes">
        <defs>
          <clipPath id={clipId}><rect x={split * 8} width={800 - split * 8} height="420" /></clipPath>
        </defs>
        <Scene c={camera} real />
        <g clipPath={`url(#${clipId})`}><Scene c={mask} /></g>
      </svg>
      <span className="driving-handle" style={{ left: `${split}%` }} aria-hidden="true" />
      <input
        type="range"
        min="0"
        max="100"
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Reveal the segmented view"
      />
    </div>
  );
};

export default DrivingScene;
