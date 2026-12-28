import React, { useEffect, useRef } from 'react';
import './PointCloud.css';

// public/truck.bin: 10 bytes per point (x forward, y up).
// Position (3 x int16, full range = 1.2 units), normal (3 x int8), brightness (int8).
// The first HIGHLIGHTED points are the front wheel hubs.
const STRIDE = 10;
const HIGHLIGHTED = 480;

const VERTEX = `
attribute vec3 position;
attribute vec4 surface;
attribute float index;
uniform float morph, yaw, pitch, aspect, scale, dpr;
varying float alpha;
varying float hot;
float hash(float n) { return fract(sin(n) * 43758.5453); }
void main() {
  float seed = hash(index * 12.9898);
  float t = smoothstep(0., 1., clamp(morph * 1.6 - seed * .6, 0., 1.));
  // points start as loose noise and settle into the truck
  vec3 noise = vec3(hash(index * 3.17), hash(index * 5.71), hash(index * 9.13)) * 2. - 1.;
  vec3 p = mix(noise * vec3(1., .55, .8), position * 1.2, t);
  float cy = cos(yaw), sy = sin(yaw), cp = cos(pitch), sp = sin(pitch);
  mat3 view = mat3(1., 0., 0., 0., cp, sp, 0., -sp, cp) * mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy);
  p = view * p;
  float facing = smoothstep(-.1, .75, (view * surface.xyz).z);
  float depth = 3.4 - p.z;
  gl_Position = vec4(p.x * scale * 3.4 / depth / aspect, p.y * scale * 3.4 / depth, 0., 1.);
  hot = step(index, ${HIGHLIGHTED}.5);
  alpha = mix(.3, mix(.07, 1., facing) * surface.w, t);
  gl_PointSize = dpr * scale * (hot > .5 ? 2.6 : 2.2) * 3.4 / depth;
}`;

const FRAGMENT = `
precision mediump float;
varying float alpha;
varying float hot;
uniform vec3 ink, accent;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = alpha * smoothstep(.5, .3, d);
  gl_FragColor = vec4(mix(ink, accent, hot) * a, a);
}`;

const createProgram = (gl) => {
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
};

/** Ford F-150 drawn as a point cloud: assembles on load, then sways and can be dragged round. */
const PointCloud = ({ label }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
    const program = gl && createProgram(gl);
    if (!program) return undefined;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const abort = new AbortController();
    const uniform = (name) => gl.getUniformLocation(program, name);
    const u = Object.fromEntries(
      ['morph', 'yaw', 'pitch', 'aspect', 'scale', 'dpr', 'ink', 'accent'].map((n) => [n, uniform(n)])
    );
    let count = 0;
    let frame = 0;
    let last = 0;
    let onScreen = true;
    let morph = still ? 1 : 0;
    let turn = 0;
    let dragYaw = 0;
    let pitch = 0.2;
    let grab = null;

    const draw = (now) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      morph = Math.min(1, morph + dt / 2);
      if (!grab) turn += dt * 0.32;

      const { clientWidth: w, clientHeight: h } = canvas;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(u.morph, morph);
      // sway around a three-quarter view instead of spinning, so the shape stays readable
      gl.uniform1f(u.yaw, -0.85 + (still ? 0 : Math.sin(turn) * 0.3) + dragYaw);
      gl.uniform1f(u.pitch, pitch);
      gl.uniform1f(u.aspect, w / h);
      gl.uniform1f(u.scale, Math.min(0.86 * (w / h), 1.02));
      gl.uniform1f(u.dpr, dpr * Math.max(0.95, Math.min(h, w) / 620));
      gl.drawArrays(gl.POINTS, 0, count);
      if (onScreen && !still) wake();
    };

    const wake = () => {
      if (!frame && count) frame = requestAnimationFrame(draw);
    };

    fetch(`${process.env.PUBLIC_URL}/truck.bin`, { signal: abort.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.arrayBuffer();
      })
      .then((buffer) => {
        count = Math.floor(buffer.byteLength / STRIDE);
        gl.useProgram(program);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, buffer, gl.STATIC_DRAW);
        [
          ['position', 3, gl.SHORT, 0],
          ['surface', 4, gl.BYTE, 6]
        ].forEach(([name, size, type, offset]) => {
          const location = gl.getAttribLocation(program, name);
          gl.enableVertexAttribArray(location);
          gl.vertexAttribPointer(location, size, type, true, STRIDE, offset);
        });
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count }, (_, i) => i), gl.STATIC_DRAW);
        const index = gl.getAttribLocation(program, 'index');
        gl.enableVertexAttribArray(index);
        gl.vertexAttribPointer(index, 1, gl.FLOAT, false, 0, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.uniform3f(u.ink, 0.93, 0.94, 0.96);
        gl.uniform3f(u.accent, 1, 0.42, 0.29);
        wake();
      })
      .catch((error) => {
        if (error.name !== 'AbortError') console.error('Point cloud failed to load:', error);
      });

    const onDown = (e) => {
      grab = { x: e.clientX, y: e.clientY, yaw: dragYaw, pitch };
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (!grab) return;
      dragYaw = grab.yaw + (e.clientX - grab.x) * 0.008;
      if (e.pointerType === 'mouse') {
        pitch = Math.max(-0.4, Math.min(1.1, grab.pitch + (e.clientY - grab.y) * 0.006));
      }
      wake();
    };
    const onUp = () => { grab = null; };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);

    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) wake();
    });
    visibility.observe(canvas);
    const resize = new ResizeObserver(wake);
    resize.observe(canvas);

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resize.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return <canvas ref={canvasRef} className="point-cloud" role="img" aria-label={label} />;
};

export default PointCloud;
