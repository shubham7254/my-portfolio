import { useEffect } from 'react';

const REST_AFTER = 10; // seconds without scrolling or pointer movement before the motion settles

// A point is 12 bytes: position (3 x int16, full range = RANGE units, y up), normal (3 x int8),
// brightness (int8), kind (uint8) and one byte of padding.
export const STRIDE = 12;
export const RANGE = 2.4;

/** What a point stands for. The shader colors and sizes points by kind. */
export const KIND = {
  FILL: 0,
  EDGE: 1,
  LAMP: 2, // head lamps, and the highlighted part of a project shape
  TAIL: 3,
  FLOOR: 4,
  BEAM: 5,
  LAMP_GLOW: 6,
  TAIL_GLOW: 7,
  TRACE: 8, // moving signal lines; normal.x holds a seed, normal.y the height
  DRIFT: 9, // the one signal that is going wrong
  FOUND: 10, // a lit surface in the accent color: what a model picked out
  SOLID: 11 // a lit surface in the light color
};

const VERTEX = `
attribute vec3 positionA, positionB;
attribute vec4 surfaceA, surfaceB;
attribute float kindA, kindB, index;
uniform vec2 size;               // canvas, css px
uniform vec4 frameA, frameB;     // centre x, centre y, px per unit x, px per unit y
uniform vec2 viewA, viewB;       // yaw, pitch
uniform float blend, scatter, gather, lamps, time, grain, dpr;
varying vec4 color;
varying float soft;

float hash(float n) { return fract(sin(n) * 43758.5453); }

vec3 trace(vec3 p, vec4 surface, float kind) {
  float seed = surface.x * 40.;
  float x = p.x * 6. - time * (.5 + .25 * hash(seed));
  float wave = sin(x * (1. + hash(seed + 1.) * 2.) + seed) * .6
             + sin(x * (3. + hash(seed + 2.) * 4.) + seed) * .3;
  if (hash(seed + 3.) > .62) wave = smoothstep(-.12, .12, wave) * 1.4 - .7; // switch-like signals
  if (kind > 8.5) {
    float g = smoothstep(-.35, .75, p.x);
    wave = sin(x * 1.6) * .35 + g * g * sin(p.x * 46. - time * 3.) * 2.3;
  }
  p.y += wave * surface.y;
  return p;
}

void place(vec3 position, vec4 surface, float kind, vec4 frame, vec2 view, float lit,
           out vec2 at, out vec4 ink, out float px) {
  vec3 p = position * ${RANGE.toFixed(1)};
  bool line = kind > 7.5 && kind < 9.5;
  if (line) p = trace(p, surface, kind);
  float cy = cos(view.x), sy = sin(view.x), cp = cos(view.y), sp = sin(view.y);
  mat3 turn = mat3(1., 0., 0., 0., cp, sp, 0., -sp, cp) * mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy);
  vec3 q = turn * p;
  float near = 3.8 / (3.8 - q.z);
  at = frame.xy + vec2(q.x, -q.y) * frame.zw * near;

  vec3 n = turn * surface.xyz;
  bool plain = line || dot(surface.xyz, surface.xyz) < .1;
  float facing = plain ? 1. : smoothstep(-.08, .55, n.z);
  float light = plain ? .7 : max(0., dot(n, normalize(vec3(.35, .8, .55))));
  float zoom = clamp(frame.w / 330., .62, 1.35) * near;

  vec3 paint = vec3(.30, .47, .96), ice = vec3(.88, .93, 1.), warm = vec3(1., .74, .38), red = vec3(1., .22, .2);
  float a = surface.w;
  px = 2.1 * zoom;
  if (kind < .5) { ink = vec4(mix(paint, ice, light * light * .55), a * 1.7 * facing * (.3 + light)); px = 2. * zoom; }
  else if (kind < 1.5) ink = vec4(ice, a * mix(.05, .95, facing));
  else if (kind < 2.5) { ink = vec4(warm, a * mix(.04, 1., facing) * mix(.25, 1., lit)); px = 2.6 * zoom; }
  else if (kind < 3.5) { ink = vec4(red, a * mix(.03, 1., facing)); px = 2.6 * zoom; }
  else if (kind < 4.5) { ink = vec4(paint, a * .5); px = 1.8 * zoom; }
  else if (kind < 5.5) { ink = vec4(warm, a * .8 * lit); px = 2.1 * zoom; }
  else if (kind < 7.5) { ink = vec4(kind < 6.5 ? warm : red, .5 * smoothstep(.1, .8, n.z) * lit); px = 130. * zoom; }
  else if (kind < 8.5) { ink = vec4(mix(paint, ice, .25), a); px = 1.7; }
  else if (kind < 9.5) { ink = vec4(warm, a); px = 2.8; }
  else if (kind < 10.5) { ink = vec4(mix(warm * vec3(.62, .5, .45), mix(warm, ice, .25), light), a * facing * (.42 + light)); px = 2.1 * zoom; }
  else { ink = vec4(mix(paint, ice, .3 + .7 * light), a * facing * (.35 + light)); px = 2.1 * zoom; }
}

void main() {
  float seed = hash(index * 12.9898);
  vec3 loose = vec3(hash(index * 3.17), hash(index * 5.71), hash(index * 9.13)) * 2. - 1.;
  vec2 a, b; vec4 inkA, inkB; float pxA, pxB;
  place(positionA, surfaceA, kindA, frameA, viewA, lamps, a, inkA, pxA);
  place(positionB, surfaceB, kindB, frameB, viewB, lamps, b, inkB, pxB);

  // on load the points drift in from loose noise
  float g = smoothstep(0., 1., clamp(gather * 1.6 - seed * .6, 0., 1.));
  a = mix(frameA.xy + loose.xy * frameA.zw * vec2(1.3, .8), a, g);
  inkA.a *= mix(.35, 1., g);

  float t = smoothstep(0., 1., clamp(blend * 1.5 - seed * .5, 0., 1.));
  vec2 at = mix(a, b, t) + loose.xy * scatter * sin(3.14159 * t);
  color = mix(inkA, inkB, t);
  color.a *= 1. - .6 * sin(3.14159 * t); // stay quiet behind the text while in flight
  float px = mix(pxA, pxB, t);
  soft = step(20., px);
  gl_Position = vec4(at / size * vec2(2., -2.) + vec2(-1., 1.), 0., 1.);
  gl_PointSize = max(1., px * grain * dpr);
}`;

const FRAGMENT = `
precision mediump float;
varying vec4 color;
varying float soft;
void main() {
  float d = length(gl_PointCoord - .5) * 2.;
  float dotted = smoothstep(1., .55, d);
  float glow = pow(max(0., 1. - d), 3.);
  float a = min(1., color.a) * mix(dotted, glow, soft);
  gl_FragColor = vec4(color.rgb * a, a * (1. - soft)); // glows only add light
}`;

const UNIFORMS = ['size', 'frameA', 'frameB', 'viewA', 'viewB', 'blend', 'scatter', 'gather', 'lamps', 'time', 'grain', 'dpr'];

const createRenderer = (canvas) => {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error('Point cloud shader failed:', gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const u = Object.fromEntries(UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]));
  const attribute = (name, size, type, normalized, stride, offset) => {
    const location = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, size, type, normalized, stride, offset);
  };
  const buffers = { A: gl.createBuffer(), B: gl.createBuffer(), index: gl.createBuffer() };
  let count = 0;

  /** Loads points into slot A (where they come from) or B (where they go). */
  const setPoints = (slot, data) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[slot]);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    attribute(`position${slot}`, 3, gl.SHORT, true, STRIDE, 0);
    attribute(`surface${slot}`, 4, gl.BYTE, true, STRIDE, 6);
    attribute(`kind${slot}`, 1, gl.UNSIGNED_BYTE, false, STRIDE, 10);
    const points = data.byteLength / STRIDE;
    if (points !== count) {
      count = points;
      gl.bindBuffer(gl.ARRAY_BUFFER, buffers.index);
      gl.bufferData(gl.ARRAY_BUFFER, Float32Array.from({ length: count }, (_, i) => i), gl.STATIC_DRAW);
      attribute('index', 1, gl.FLOAT, false, 0, 0);
    }
  };

  const render = ({ a, b = a, blend = 0, scatter = 0, gather = 1, lamps = 1, time = 0, grain = 1 }) => {
    const { clientWidth: w, clientHeight: h } = canvas;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.size, w, h);
    gl.uniform4fv(u.frameA, a.frame);
    gl.uniform4fv(u.frameB, b.frame);
    gl.uniform2f(u.viewA, a.yaw, a.pitch);
    gl.uniform2f(u.viewB, b.yaw, b.pitch);
    Object.entries({ blend, scatter, gather, lamps, time, grain, dpr }).forEach(([name, value]) => gl.uniform1f(u[name], value));
    gl.drawArrays(gl.POINTS, 0, count);
  };

  return { setPoints, render };
};

let truck;
/** The F-150, fetched once and shared. */
export const loadTruck = () => {
  if (!truck) {
    truck = fetch(`${process.env.PUBLIC_URL}/truck.bin`).then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.arrayBuffer();
    });
    truck.catch(() => { truck = undefined; });
  }
  return truck;
};

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Runs `setup(renderer)` once the canvas is near the screen, then calls the frame function it
 * resolves to on every animation frame while the canvas is visible. The function gets the seconds
 * passed, and the same scaled down to 0 as the motion settles; drawing stops once it has.
 * `onState` hears 'live' after the first frame, or 'failed'.
 */
export const usePointCloud = (canvasRef, setup, onState) => {
  useEffect(() => {
    const canvas = canvasRef.current;
    let frame = 0;
    let last = 0;
    let onScreen = false;
    let started = false;
    let stopped = false;
    let draw = null;
    let idle = 0;
    let live = false;

    const tick = (now) => {
      frame = 0;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      idle += dt;
      draw(dt, dt * Math.max(0, Math.min(1, (REST_AFTER - idle) / 2)));
      if (!live) {
        live = true;
        if (onState) onState('live');
      }
      if (idle < REST_AFTER) wake();
    };
    const fail = (error) => {
      console.error('Point cloud failed to load:', error);
      if (onState) onState('failed');
    };
    const wake = () => {
      if (!frame && draw && onScreen && !stopped) frame = requestAnimationFrame(tick);
    };

    const stir = () => {
      idle = 0;
      wake();
    };
    const listening = new AbortController();
    ['scroll', 'pointermove', 'pointerdown', 'keydown', 'focusin', 'resize'].forEach((type) => {
      window.addEventListener(type, stir, { passive: true, signal: listening.signal });
    });

    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen && !started) {
        started = true;
        const renderer = createRenderer(canvas);
        if (renderer) {
          Promise.resolve(setup(renderer))
            .then((fn) => { draw = fn; wake(); })
            .catch(fail);
        } else fail(new Error('WebGL is not available'));
      }
      wake();
    }, { rootMargin: '200px' });
    visibility.observe(canvas);

    return () => {
      stopped = true;
      listening.abort();
      cancelAnimationFrame(frame);
      visibility.disconnect();
    };
  }, [canvasRef, setup, onState]);
};

/** Lets the person turn a shape by dragging across `element`. Returns the live angles. */
export const dragToTurn = (element) => {
  const angle = { yaw: 0, pitch: 0, held: false };
  let grab = null;
  element.addEventListener('pointerdown', (e) => {
    grab = { x: e.clientX, y: e.clientY, yaw: angle.yaw, pitch: angle.pitch };
    angle.held = true;
    element.setPointerCapture(e.pointerId);
  });
  element.addEventListener('pointermove', (e) => {
    if (!grab) return;
    angle.yaw = grab.yaw + (e.clientX - grab.x) * 0.008;
    if (e.pointerType === 'mouse') {
      angle.pitch = Math.max(-0.2, Math.min(0.9, grab.pitch + (e.clientY - grab.y) * 0.006));
    }
  });
  const release = () => { grab = null; angle.held = false; };
  element.addEventListener('pointerup', release);
  element.addEventListener('pointercancel', release);
  return angle;
};
