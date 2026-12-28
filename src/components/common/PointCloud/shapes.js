import { KIND, RANGE, STRIDE } from './engine';

const { FILL, EDGE, LAMP, TRACE, DRIFT, FOUND, SOLID } = KIND;

const createRandom = (seed) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const pack = (points) => {
  const buffer = new ArrayBuffer(points.length * STRIDE);
  const view = new DataView(buffer);
  points.forEach(([x, y, z, nx, ny, nz, brightness, kind], i) => {
    const at = i * STRIDE;
    [x, y, z].forEach((v, k) => view.setInt16(at + k * 2, (v / RANGE) * 32767, true));
    [nx, ny, nz, brightness].forEach((v, k) => view.setInt8(at + 6 + k, v * 127));
    view.setUint8(at + 10, kind);
  });
  return buffer;
};

/** Small drawing kit: every call scatters points along a line or over a surface. */
const createSketch = (seed) => {
  const random = createRandom(seed);
  const points = [];
  const flat = [0, 0, 0]; // no normal: visible from both sides
  const add = (p, kind, brightness = 1, n = flat) => points.push([...p, ...n, brightness, kind]);
  const line = (a, b, kind = EDGE, brightness = 1, spacing = 0.011, n) => {
    const length = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const steps = Math.max(1, Math.round(length / spacing));
    for (let i = 0; i <= steps; i += 1) add(a.map((v, k) => v + ((b[k] - v) * i) / steps), kind, brightness, n);
  };
  const loop = (corners, ...rest) => corners.forEach((c, i) => line(c, corners[(i + 1) % corners.length], ...rest));
  // parallelogram from corner o along u and v
  const face = (o, u, v, count, kind = FILL, brightness = 0.5, n) => {
    for (let i = 0; i < count; i += 1) {
      const s = random();
      const t = random();
      add(o.map((c, k) => c + u[k] * s + v[k] * t), kind, brightness, n);
    }
  };
  const box = ([x, y, z], [w, h, d], count, kind, edgeKind = EDGE, brightness = 0.5) => {
    const area = w * h + w * d + h * d;
    const part = (a) => Math.round((count * a) / area / 2);
    [0, 1].forEach((s) => {
      const sign = s * 2 - 1;
      face([x, y, z + d * s], [w, 0, 0], [0, h, 0], part(w * h), kind, brightness, [0, 0, sign]);
      face([x, y + h * s, z], [w, 0, 0], [0, 0, d], part(w * d), kind, brightness, [0, sign, 0]);
      face([x + w * s, y, z], [0, h, 0], [0, 0, d], part(h * d), kind, brightness, [sign, 0, 0]);
      loop([[x, y, z + d * s], [x + w, y, z + d * s], [x + w, y + h, z + d * s], [x, y + h, z + d * s]], edgeKind, 0.9, 0.012, [0, 0.2, sign]);
      [0, 1].forEach((r) => line([x + w * s, y + h * r, z], [x + w * s, y + h * r, z + d], edgeKind, 0.9, 0.012, [sign, 0.2, 0]));
    });
  };
  return { random, points, add, line, loop, face, box };
};

let vehicle = [];

/** Takes the F-150's own points so that the street scene can park a few of them. */
export const setVehicle = (buffer) => {
  if (vehicle.length) return;
  const view = new DataView(buffer);
  for (let at = 0; at < buffer.byteLength; at += STRIDE) {
    const kind = view.getUint8(at + 10);
    if (kind <= KIND.TAIL) {
      vehicle.push([
        ...[0, 2, 4].map((o) => (view.getInt16(at + o, true) / 32767) * RANGE),
        ...[6, 7, 8, 9].map((o) => view.getInt8(at + o) / 127), kind
      ]);
    }
  }
};

const street = (k) => {
  const floor = -0.4;
  // road surface, lane marks, curbs and sidewalks
  k.face([-0.6, floor, -1.2], [1.2, 0, 0], [0, 0, 2.4], 2600, FILL, 0.5, [0, 1, 0]);
  [-0.6, 0.6].forEach((x) => [0, 0.03].forEach((h) => k.line([x, floor + h, -1.2], [x, floor + h, 1.2], EDGE, 0.8, 0.012)));
  for (let z = -1.12; z < 1.15; z += 0.32) k.face([-0.016, floor + 0.002, z], [0.032, 0, 0], [0, 0, 0.17], 85, EDGE, 0.95);
  k.face([-0.84, floor + 0.03, -1.2], [0.24, 0, 0], [0, 0, 2.4], 700, SOLID, 0.35, [0, 1, 0]);
  // buildings on the far side, with lit window rows
  [[-1.2, 0.66, 0.78], [-0.5, 0.92, 0.6], [0.14, 0.58, 0.52], [0.7, 0.8, 0.5]].forEach(([z, h, d], b) => {
    k.box([-1.12, floor + 0.03, z], [0.28, h, d], 1200, FILL, EDGE, 0.5);
    for (let y = 0.12; y < h - 0.07; y += 0.115) {
      for (let w = 0.07; w < d - 0.08; w += 0.105) {
        if ((Math.round(y * 100) + Math.round(w * 100) * 3 + b) % 5) k.face([-0.836, floor + y, z + w], [0, 0.055, 0], [0, 0, 0.05], 12, SOLID, 0.8, [1, 0, 0.1]);
      }
    }
  });
  // the vehicles, picked out
  [[0.3, 0.42, -1], [-0.3, 0.02, 1], [0.3, -0.78, -1]].forEach(([x, z, way]) => {
    vehicle.forEach(([px, py, pz, nx, ny, nz, brightness, kind]) => {
      if (k.random() > (kind === FILL ? 0.17 : 0.72)) return;
      const size = 0.5;
      k.add([x + pz * size * way, floor + (py + 0.322) * size, z - px * size * way], kind === FILL ? FOUND : LAMP, kind === FILL ? 0.85 : brightness, [nz * way, ny, -nx * way]);
    });
  });
};

/** A run of short word-length strokes. */
const words = (k, [x, y, z], width, kind, brightness, rows = 2) => {
  let at = 0;
  while (at < width - 0.02) {
    const length = Math.min(width - at, 0.05 + k.random() * 0.11);
    for (let r = 0; r < rows; r += 1) k.line([x + at, y + r * 0.009, z], [x + at + length, y + r * 0.009, z], kind, brightness, 0.008);
    at += length + 0.026;
  }
};

const pages = (k) => {
  const [w, h] = [1.04, 1.44];
  for (let i = 0; i < 9; i += 1) {
    // the stack, seen from its edges
    const z = -0.02 - i * 0.03;
    const slip = Math.sin(i * 2.4) * 0.012;
    k.loop([[-0.78 + slip, -0.7, z], [-0.78 + w + slip, -0.7, z], [-0.78 + w + slip, -0.7 + h, z], [-0.78 + slip, -0.7 + h, z]], EDGE, i ? 0.34 : 1, 0.011);
  }
  k.face([-0.78, -0.7, 0], [w, 0, 0], [0, h, 0], 3000, SOLID, 0.3, [0, 0, 1]);
  words(k, [-0.68, 0.6, 0.01], 0.5, EDGE, 1, 4);
  for (let row = 0; row < 19; row += 1) {
    const y = 0.48 - row * 0.057;
    const kept = [3, 9, 15].includes(row);
    if (kept) k.face([-0.7, y - 0.014, 0.012], [0.86, 0, 0], [0, 0.038, 0], 420, FOUND, 0.9, [0, 0.3, 0.95]);
    else words(k, [-0.68, y, 0.01], row % 6 === 5 ? 0.42 : 0.84, FILL, 1);
  }
  // the summary: only the lines that matter
  k.box([0.3, -0.84, 0.3], [0.8, 0.58, 0.02], 2300, SOLID, EDGE, 0.42);
  [0.4, 0.28, 0.16].forEach((dy, i) => k.face([0.38, -0.84 + dy, 0.33], [i === 2 ? 0.4 : 0.64, 0, 0], [0, 0.046, 0], 480, FOUND, 1, [0, 0.3, 0.95]));
};

const speech = (k) => {
  for (let i = 0; i < 17; i += 1) {
    const envelope = Math.sin(((i + 0.6) / 17) * Math.PI) ** 0.7;
    const h = 0.06 + 0.5 * envelope * Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.63) * 0.4);
    k.box([-1.14 + i * 0.062, -h, -0.02], [0.034, h * 2, 0.04], 130 + h * 900, SOLID, SOLID, 0.95);
  }
  const [x, y, w, h] = [0.06, -0.52, 1.08, 1.04];
  // frame: four bars with depth
  [[x - 0.05, y - 0.05, w + 0.1, 0.05], [x - 0.05, y + h, w + 0.1, 0.05], [x - 0.05, y, 0.05, h], [x + w, y, 0.05, h]].forEach(([bx, by, bw, bh]) => {
    k.box([bx, by, -0.05], [bw, bh, 0.1], 900, SOLID, EDGE, 0.6);
  });
  const ridges = [
    { z: -0.14, top: (s) => 0.44 + 0.2 * Math.abs(Math.sin(s * 4.1 + 0.6)) + 0.03 * Math.sin(s * 23), b: 0.45 },
    { z: -0.08, top: (s) => 0.3 + 0.13 * Math.abs(Math.sin(s * 5.6 + 2.2)) + 0.02 * Math.sin(s * 31), b: 0.65 },
    { z: -0.02, top: (s) => 0.17 + 0.05 * Math.sin(s * 5 + 2), b: 0.95 }
  ];
  ridges.forEach(({ z, top, b }) => {
    for (let i = 0; i <= 200; i += 1) k.add([x + (i / 200) * w, y + top(i / 200) * h, z], EDGE, 0.5 + b * 0.5);
    for (let i = 0; i < 2300; i += 1) {
      const s = k.random();
      k.add([x + s * w, y + top(s) * h * Math.sqrt(k.random()), z], FILL, b);
    }
  });
  for (let i = 0; i < 1500; i += 1) {
    // sun, shaded as a ball
    const t = k.random() * Math.PI * 2;
    const r = Math.sqrt(k.random());
    k.add([x + 0.72 * w + 0.13 * r * Math.cos(t), y + 0.8 * h + 0.13 * r * Math.sin(t), -0.16], FOUND, 1, [r * Math.cos(t) * 0.7, r * Math.sin(t) * 0.7, Math.sqrt(1 - r * r * 0.5)]);
  }
};

const newscast = (k) => {
  [-0.44, -0.24].forEach((z, i) => {
    const s = 0.82 + i * 0.09;
    const y = 0.28 - i * 0.05;
    k.loop([[-s, y - s * 0.56, z], [s, y - s * 0.56, z], [s, y + s * 0.56, z], [-s, y + s * 0.56, z]], EDGE, 0.4 + i * 0.25, 0.01);
  });
  k.box([-1.02, -0.4, -0.05], [2.04, 1.16, 0.08], 5200, FILL, EDGE, 0.5);
  for (let i = 0; i < 2600; i += 1) {
    // play mark, front face
    let a = k.random();
    let b = k.random();
    if (a + b > 1) { a = 1 - a; b = 1 - b; }
    k.add([-0.18 + a * 0.46, 0.48 - a * 0.26 - b * 0.52, 0.07], FOUND, 1, [0.1, 0.3, 0.9]);
  }
  k.loop([[-0.18, 0.48, 0.07], [0.28, 0.22, 0.07], [-0.18, -0.04, 0.07]], LAMP, 1, 0.008);
  k.face([-0.92, -0.3, 0.035], [0.86, 0, 0], [0, 0.11, 0], 900, SOLID, 0.95, [0, 0.2, 1]);
  k.face([-0.92, -0.17, 0.035], [0.4, 0, 0], [0, 0.05, 0], 300, FOUND, 1, [0, 0.2, 1]);
  for (let i = 0; i < 34; i += 1) {
    // narration track
    const h = 0.025 + 0.12 * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 0.4));
    const kind = i < 14 ? FOUND : SOLID;
    k.box([-1 + i * 0.0595, -0.68 - h, -0.015], [0.03, h * 2, 0.03], 60 + h * 700, kind, kind, 0.95);
  }
};

/** Points over a bent rod: `path(t)` gives its centre, for t from 0 to 1. */
const rod = (k, path, radius, count, kind, brightness) => {
  for (let i = 0; i < count; i += 1) {
    const t = k.random();
    const c = path(t);
    const d = path(Math.min(1, t + 0.01)).map((v, j) => v - path(Math.max(0, t - 0.01))[j]);
    const n = [k.random() - 0.5, k.random() - 0.5, k.random() - 0.5];
    const along = (n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1);
    const out = n.map((v, j) => v - d[j] * along);
    const size = Math.hypot(...out) || 1;
    k.add(c.map((v, j) => v + (out[j] / size) * radius), kind, brightness, out.map((v) => v / size));
  }
};

const ribcage = (k) => {
  for (let i = 0; i < 13; i += 1) {
    const y = 0.84 - i * 0.135;
    rod(k, (t) => [0.075 * Math.cos(t * 6.28), y, -0.36 + 0.06 * Math.sin(t * 6.28)], 0.036, 260, SOLID, 0.75);
  }
  for (let i = 0; i < 10; i += 1) {
    const f = i / 9;
    const y = 0.8 - f * 1.06;
    const rx = 0.34 + 0.38 * Math.sin((0.16 + f * 0.62) * Math.PI);
    const rz = 0.24 + 0.17 * Math.sin((0.16 + f * 0.6) * Math.PI);
    const reach = (i < 7 ? 0.93 : 0.93 - (i - 6) * 0.13) * Math.PI;
    [-1, 1].forEach((s) => rod(k, (t) => [
      s * (0.05 + rx * Math.sin(t * reach)), y - 0.3 * Math.sin(t * reach * 0.62), -0.34 + rz * (1 - Math.cos(t * reach))
    ], 0.023, 720, SOLID, 1));
  }
  [-1, 1].forEach((s) => rod(k, (t) => [s * (0.05 + t * 0.62), 0.8 + 0.07 * Math.sin(t * 5), 0.16 - t * 0.28], 0.026, 420, SOLID, 1));
  rod(k, (t) => [0, 0.72 - t * 0.66, 0.42], 0.045, 800, SOLID, 0.9);
  for (let i = 0; i < 1700; i += 1) {
    // the finding
    const r = 0.17 * k.random() ** 0.6;
    const t = k.random() * Math.PI * 2;
    const p = Math.acos(2 * k.random() - 1);
    k.add([0.36 + r * Math.sin(p) * Math.cos(t), -0.02 + r * Math.cos(p), 0.1 + r * Math.sin(p) * Math.sin(t)], LAMP, 0.95);
  }
};

const evidence = (k) => {
  // SHAP plot: each word pushes the verdict one way or the other
  const weights = [0.95, -0.72, 0.6, 0.46, -0.4, 0.32, -0.24, 0.17, -0.12];
  weights.forEach((w, i) => {
    const y = 0.74 - i * 0.185;
    k.box([Math.min(0, w), y - 0.06, -0.09], [Math.abs(w), 0.12, 0.18], 500 + Math.abs(w) * 3600, w > 0 ? FOUND : FILL, w > 0 ? LAMP : EDGE, 0.95);
  });
  [-0.004, 0.004].forEach((x) => k.line([x, -0.94, 0.1], [x, 0.9, 0.1], EDGE, 1, 0.008));
  k.line([-1.08, -0.94, 0.1], [1.08, -0.94, 0.1], EDGE, 0.8, 0.009);
  for (let x = -1; x <= 1; x += 0.25) k.line([x, -0.94, 0.1], [x, -0.9, 0.1], EDGE, 0.9, 0.008);
};

const satellite = (k) => {
  k.box([-0.18, -0.26, -0.18], [0.36, 0.52, 0.36], 4600, SOLID, EDGE, 0.85);
  k.box([-0.1, -0.16, 0.18], [0.2, 0.2, 0.05], 600, FILL, EDGE, 0.9);
  [-1, 1].forEach((s) => {
    rod(k, (t) => [s * (0.18 + t * 0.12), 0, 0], 0.018, 160, SOLID, 1);
    for (let i = 0; i < 6; i += 1) {
      for (let j = 0; j < 3; j += 1) {
        const x = s > 0 ? 0.305 + i * 0.142 : -0.305 - 0.13 - i * 0.142;
        k.face([x, -0.215 + j * 0.146, 0], [0.13, 0, 0], [0, 0.134, 0], 150, FOUND, 0.9, [0, 0.35, 0.93]);
      }
    }
    k.loop([[s * 0.3, -0.222, 0], [s * 1.15, -0.222, 0], [s * 1.15, 0.222, 0], [s * 0.3, 0.222, 0]], LAMP, 1, 0.009);
  });
  for (let i = 0; i < 2600; i += 1) {
    // dish
    const r = i % 7 === 0 ? 0.27 : 0.27 * Math.sqrt(k.random());
    const t = k.random() * Math.PI * 2;
    k.add([r * Math.cos(t), 0.42 + r * r * 2, r * Math.sin(t)], i % 7 === 0 ? EDGE : SOLID, 0.9, i % 7 === 0 ? undefined : [-r * 2 * Math.cos(t), 0.75, 0.35 - r * 2 * Math.sin(t)]);
  }
  rod(k, (t) => [0, 0.26 + t * 0.44, 0], 0.012, 260, SOLID, 1);
  rod(k, (t) => [0, -0.26 - t * 0.34, 0], 0.01, 180, SOLID, 1);
};

const PROJECT_POINTS = 32000;

/** One shape per project id, with the angle it reads best from. */
export const projectShapes = {
  1: { draw: pages, yaw: -0.5, pitch: 0.12 },
  2: { draw: speech, yaw: 0.32, pitch: 0.08 },
  3: { draw: newscast, yaw: 0.48, pitch: 0.16 },
  4: { draw: street, yaw: -0.62, pitch: 0.33 },
  5: { draw: ribcage, yaw: 0.35, pitch: 0.05 },
  6: { draw: evidence, yaw: -0.45, pitch: 0.2 },
  7: { draw: satellite, yaw: 0.6, pitch: 0.32 }
};

const cache = {};
export const projectPoints = (id) => {
  if (!cache[id]) {
    const sketch = createSketch(id);
    projectShapes[id].draw(sketch);
    const { points, random } = sketch;
    // every shape needs the same number of points so that one can turn into the next
    for (let i = points.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      [points[i], points[j]] = [points[j], points[i]];
    }
    cache[id] = pack(Array.from({ length: PROJECT_POINTS }, (_, i) => points[i % points.length]));
  }
  return cache[id];
};

const TRACES = 15;
const DRIFTING = 9;

/** Vehicle signals as horizontal lines filling -1..1 both ways. One of them drifts. */
export const signalPoints = (count) => {
  const random = createRandom(3);
  const heights = Array.from({ length: TRACES }, () => 0.018 + random() * 0.03);
  return pack(Array.from({ length: count }, (_, i) => {
    const row = i % TRACES;
    const drift = row === DRIFTING;
    return [
      random() * 2 - 1, 0.92 - (row / (TRACES - 1)) * 1.84, 0,
      (row + 1) / 20, drift ? 0.075 : heights[row], 0,
      drift ? 1 : 0.3 + random() * 0.35, drift ? DRIFT : TRACE
    ];
  }));
};
