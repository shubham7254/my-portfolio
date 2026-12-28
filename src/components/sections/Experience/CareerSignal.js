import React, { useEffect, useRef, useState } from 'react';

const STEP = 3;

/**
 * The amber signal from the statement, run down the work history. It is unsteady at the earliest
 * role and settles into a straight line at the current one. Scrolling lights it up.
 */
const CareerSignal = ({ listRef }) => {
  const svgRef = useRef(null);
  const [line, setLine] = useState(null);

  useEffect(() => {
    const list = listRef.current;
    const measure = () => {
      const width = svgRef.current.clientWidth;
      const height = list.clientHeight;
      const top = list.getBoundingClientRect().top;
      const stops = [...list.querySelectorAll(':scope > .role h3')].map((title) => {
        const box = title.getBoundingClientRect();
        return box.top - top + Math.min(box.height, parseFloat(getComputedStyle(title).lineHeight)) / 2;
      });
      const [first, last] = [stops[0], stops[stops.length - 1]];
      const xAt = (y) => {
        const past = Math.max(0, (y - first) / Math.max(1, last - first));
        const reach = Math.min(1, past) ** 1.3 * width * 0.4;
        return width / 2 + reach * (Math.sin(y * 0.115) * 0.7 + Math.sin(y * 0.047 + 1) * 0.3);
      };
      let path = '';
      for (let y = first; y <= height; y += STEP) path += `${path ? 'L' : 'M'}${xAt(y).toFixed(1)} ${y.toFixed(1)}`;
      setLine({ width, height, path, stops: stops.map((y) => [xAt(y), y]) });
    };
    const light = () => {
      const { top } = list.getBoundingClientRect();
      svgRef.current.style.setProperty('--lit', `${Math.max(0, window.innerHeight * 0.55 - top)}px`);
    };
    const size = new ResizeObserver(() => { measure(); light(); });
    size.observe(list);
    window.addEventListener('scroll', light, { passive: true });
    return () => {
      size.disconnect();
      window.removeEventListener('scroll', light);
    };
  }, [listRef]);

  return (
    <svg ref={svgRef} className="career-signal" aria-hidden="true">
      {line && (
        <>
          <path className="signal-dim" d={line.path} />
          <g className="signal-lit">
            <path d={line.path} />
            {line.stops.map(([x, y], i) => <circle key={y} cx={x} cy={y} r={i ? 5 : 8} />)}
          </g>
        </>
      )}
    </svg>
  );
};

export default CareerSignal;
