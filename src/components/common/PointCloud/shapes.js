import { KIND, RANGE, STRIDE } from './engine';

const { FILL, EDGE, LAMP, TRACE, DRIFT } = KIND;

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

/** Side profile of a car pulled out to its width, resting on y = 0 and facing +z. */
const car = (k, x, z, kind, edgeKind) => {
  const profile = [[-0.4, 0.05], [-0.4, 0.17], [-0.27, 0.19], [-0.15, 0.31], [0.08, 0.31], [0.2, 0.19], [0.39, 0.15], [0.4, 0.05]];
  const half = 0.17;
  profile.forEach((a, i) => {
    const b = profile[(i + 1) % profile.length];
    const n = [0, b[0] - a[0], -(b[1] - a[1])];
    const length = Math.hypot(n[1], n[2]);
    const normal = n.map((v) => v / length);
    k.face([x - half, a[1], z + a[0]], [half * 2, 0, 0], [0, b[1] - a[1], b[0] - a[0]], Math.round(length * 420), kind, 0.6, normal);
    [-1, 1].forEach((s) => k.line([x + half * s, a[1], z + a[0]], [x + half * s, b[1], z + b[0]], edgeKind, 1, 0.009, [s * 0.9, 0.3, 0]));
    if (a[1] > 0.1) k.line([x - half, a[1], z + a[0]], [x + half, a[1], z + a[0]], edgeKind, 0.9, 0.01, [0, 0.9, normal[2] * 0.4]);
  });
  [-1, 1].forEach((s) => {
    k.face([x + half * s, 0.05, z - 0.35], [0, 0, 0.7], [0, 0.12, 0], 300, kind, 0.6, [s, 0, 0]);
    [-0.22, 0.22].forEach((w) => {
      for (let i = 0; i < 44; i += 1) {
        const t = (i / 44) * Math.PI * 2;
        k.add([x + half * s * 1.02, 0.055 + 0.055 * Math.sin(t), z + w + 0.055 * Math.cos(t)], edgeKind, 1, [s, 0, 0]);
      }
    });
  });
};

const street = (k) => {
  const floor = -0.42;
  const lift = { ...k, add: ([x, y, z], ...r) => k.add([x, y + floor, z], ...r) };
  lift.line = (a, b, ...r) => k.line([a[0], a[1] + floor, a[2]], [b[0], b[1] + floor, b[2]], ...r);
  lift.face = (o, ...r) => k.face([o[0], o[1] + floor, o[2]], ...r);
  lift.face([-0.62, 0, -1.25], [1.24, 0, 0], [0, 0, 2.5], 1500, FILL, 0.42);
  [-0.62, 0.62].forEach((x) => lift.line([x, 0, -1.25], [x, 0, 1.25], EDGE, 0.8));
  for (let z = -1.15; z < 1.2; z += 0.34) {
    [-0.02, 0.02].forEach((x) => lift.line([x, 0, z], [x, 0, z + 0.17], EDGE, 1, 0.012));
  }
  car(lift, 0.31, 0.55, LAMP, LAMP);
  car(lift, -0.31, 0.05, LAMP, LAMP);
  car(lift, 0.31, -0.62, LAMP, LAMP);
  // city blocks, left out where they would hide the cars
  [[-1.1, -1.25, 0.62], [0.8, -1.1, 0.5], [0.8, -0.35, 0.84], [0.8, 0.4, 0.4]].forEach(([x, z, h]) => {
    k.box([x, floor, z], [0.32, h, 0.6], 420, FILL, EDGE, 0.42);
  });
};

const pages = (k) => {
  [-0.3, -0.15, 0].forEach((z, i) => {
    const x = -0.72 + i * 0.07;
    const y = -0.78 - i * 0.03 + 0.06;
    k.loop([[x, y, z], [x + 1.02, y, z], [x + 1.02, y + 1.42, z], [x, y + 1.42, z]], EDGE, i === 2 ? 1 : 0.55);
    if (i < 2) return;
    k.face([x, y, z], [1.02, 0, 0], [0, 1.42, 0], 700, FILL, 0.35);
    for (let row = 0; row < 17; row += 1) {
      const kept = [3, 8, 13].includes(row);
      const end = row % 5 === 4 ? 0.5 : 0.8 + 0.08 * Math.sin(row * 7);
      const at = y + 1.3 - row * 0.073;
      const thickness = kept ? [0, 0.012, 0.024] : [0];
      thickness.forEach((t) => k.line([x + 0.09, at + t, z], [x + end, at + t, z], kept ? LAMP : FILL, 1, 0.009));
    }
  });
  // the summary: only the lines that matter
  const [x, y, z] = [0.36, -0.74, 0.34];
  k.loop([[x, y, z], [x + 0.62, y, z], [x + 0.62, y + 0.46, z], [x, y + 0.46, z]], EDGE, 1, 0.009);
  [0.33, 0.22, 0.11].forEach((dy, i) => [0, 0.012, 0.024].forEach((t) => {
    k.line([x + 0.08, y + dy + t, z], [x + (i === 2 ? 0.36 : 0.54), y + dy + t, z], LAMP, 1, 0.009);
  }));
};

const speech = (k) => {
  for (let i = 0; i < 25; i += 1) {
    const x = -1.12 + i * 0.041;
    const envelope = Math.sin((i / 24) * Math.PI) ** 0.7;
    const h = 0.05 + 0.5 * envelope * Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.63) * 0.4);
    [-0.006, 0.006].forEach((dx) => k.line([x + dx, -h, 0], [x + dx, h, 0], EDGE, 0.95, 0.011));
  }
  const [x, y, w, h] = [0.08, -0.5, 1.06, 1];
  [0, 0.03].forEach((inset) => k.loop([
    [x + inset, y + inset, 0], [x + w - inset, y + inset, 0], [x + w - inset, y + h - inset, 0], [x + inset, y + h - inset, 0]
  ], EDGE, 1, 0.009));
  const ridge = (s) => 0.3 + 0.2 * Math.abs(Math.sin(s * 4.2 + 0.5)) + 0.07 * Math.sin(s * 11);
  const near = (s) => 0.2 + 0.08 * Math.sin(s * 5 + 2);
  for (let i = 0; i <= 160; i += 1) {
    const s = 0.04 + (i / 160) * 0.92;
    k.add([x + s * w, y + ridge(s) * h, 0], EDGE, 1);
    k.add([x + s * w, y + near(s) * h, 0.02], EDGE, 0.8);
  }
  for (let i = 0; i < 2600; i += 1) {
    const s = 0.04 + k.random() * 0.92;
    const top = ridge(s);
    k.add([x + s * w, y + (0.04 + Math.sqrt(k.random()) * (top - 0.04)) * h, 0], FILL, 0.6);
  }
  for (let i = 0; i < 800; i += 1) {
    const r = 0.115 * Math.sqrt(k.random());
    const t = k.random() * Math.PI * 2;
    k.add([x + 0.72 * w + r * Math.cos(t), y + 0.76 * h + r * Math.sin(t), 0], LAMP, 1);
  }
};

const newscast = (k) => {
  [-0.4, -0.2, 0].forEach((z, i) => {
    const s = 0.86 + i * 0.07;
    const lift = 0.16 + (2 - i) * 0.12;
    const corners = [[-s, lift - s * 0.56, z], [s, lift - s * 0.56, z], [s, lift + s * 0.56, z], [-s, lift + s * 0.56, z]];
    k.loop(corners, EDGE, 0.45 + i * 0.27, 0.01);
  });
  k.face([-1, -0.4, 0], [2, 0, 0], [0, 1.12, 0], 1500, FILL, 0.4);
  for (let i = 0; i < 1300; i += 1) {
    // play mark
    let a = k.random();
    let b = k.random();
    if (a + b > 1) { a = 1 - a; b = 1 - b; }
    k.add([-0.17 + a * 0.44, 0.44 - a * 0.25 - b * 0.5, 0.03], LAMP, 1);
  }
  [[-0.88, -0.2, 0.62], [-0.88, -0.29, 0.38]].forEach(([x, y, w]) => [0, 0.013].forEach((t) => k.line([x, y + t, 0.01], [x + w, y + t, 0.01], EDGE, 1, 0.01)));
  for (let i = 0; i < 48; i += 1) {
    // narration track
    const x = -0.98 + i * 0.0417;
    const h = 0.02 + 0.1 * Math.abs(Math.sin(i * 0.9) * Math.sin(i * 0.23 + 0.4));
    k.line([x, -0.66 - h, 0], [x, -0.66 + h, 0], i < 19 ? LAMP : EDGE, 0.9, 0.009);
  }
};

const ribcage = (k) => {
  for (let i = 0; i < 13; i += 1) {
    // spine
    const y = 0.86 - i * 0.135;
    for (let j = 0; j < 70; j += 1) {
      const t = (j / 35) * Math.PI;
      k.add([0.062 * Math.cos(t), y + (j % 2 ? 0.036 : -0.036), -0.36 + 0.05 * Math.sin(t)], EDGE, 0.7, [Math.cos(t), 0, Math.sin(t) || 0.1]);
    }
  }
  for (let i = 0; i < 10; i += 1) {
    const f = i / 9;
    const y = 0.8 - f * 1.06;
    const rx = 0.34 + 0.38 * Math.sin((0.16 + f * 0.62) * Math.PI);
    const rz = 0.24 + 0.17 * Math.sin((0.16 + f * 0.6) * Math.PI);
    const reach = i < 7 ? 0.93 : 0.93 - (i - 6) * 0.13;
    [-1, 1].forEach((s) => {
      for (let j = 0; j < 460; j += 1) {
        const t = (j / 460) * reach * Math.PI;
        const around = k.random() * Math.PI * 2;
        const r = 0.021;
        k.add([
          s * (0.05 + rx * Math.sin(t)) + r * Math.cos(around) * 0.4,
          y - 0.3 * Math.sin(t * 0.62) + r * Math.sin(around),
          -0.34 + rz * (1 - Math.cos(t)) + r * Math.cos(around)
        ], EDGE, 1, [s * Math.sin(t) * 0.9, 0.1, -Math.cos(t) * 0.9]);
      }
    });
  }
  k.face([-0.05, -0.02, 0.44], [0.1, 0, 0], [0, 0.6, 0], 260, EDGE, 0.7);
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 500; i += 1) {
      // lungs
      const [a, b, c] = [k.random() * 2 - 1, k.random() * 2 - 1, k.random() * 2 - 1];
      if (a * a + b * b + c * c <= 1) k.add([s * 0.33 + a * 0.23, 0.18 + b * 0.5, 0.02 + c * 0.22], FILL, 0.6);
    }
  });
  for (let i = 0; i < 700; i += 1) {
    // the finding
    const r = 0.17 * k.random() ** 0.7;
    const t = k.random() * Math.PI * 2;
    const p = Math.acos(2 * k.random() - 1);
    k.add([0.36 + r * Math.sin(p) * Math.cos(t), -0.02 + r * Math.cos(p), 0.1 + r * Math.sin(p) * Math.sin(t)], LAMP, 0.95);
  }
};

const evidence = (k) => {
  // SHAP plot: each word pushes the verdict one way or the other
  const weights = [0.92, -0.7, 0.58, 0.46, -0.38, 0.3, -0.22, 0.15, -0.1];
  weights.forEach((w, i) => {
    const y = 0.7 - i * 0.18;
    const kind = w > 0 ? LAMP : FILL;
    k.box([Math.min(0, w), y - 0.05, -0.08], [Math.abs(w), 0.1, 0.16], 160 + Math.abs(w) * 900, kind, w > 0 ? LAMP : EDGE, 0.7);
  });
  k.line([0, -0.92, 0.09], [0, 0.9, 0.09], EDGE, 1, 0.009);
  k.line([-1.05, -0.92, 0.09], [1.05, -0.92, 0.09], EDGE, 0.6);
  for (let x = -1; x <= 1; x += 0.25) k.line([x, -0.92, 0.09], [x, -0.88, 0.09], EDGE, 0.8, 0.009);
};

const satellite = (k) => {
  k.box([-0.17, -0.24, -0.17], [0.34, 0.48, 0.34], 1100, FILL, EDGE, 0.7);
  [-1, 1].forEach((s) => {
    k.line([s * 0.17, 0, 0], [s * 0.3, 0, 0], EDGE, 1, 0.008);
    k.face([s * 0.3, -0.21, 0], [s * 0.84, 0, 0], [0, 0.42, 0], 900, LAMP, 0.55);
    for (let i = 0; i <= 6; i += 1) k.line([s * (0.3 + i * 0.14), -0.21, 0], [s * (0.3 + i * 0.14), 0.21, 0], LAMP, 1);
    for (let i = 0; i <= 3; i += 1) k.line([s * 0.3, -0.21 + i * 0.14, 0], [s * 1.14, -0.21 + i * 0.14, 0], LAMP, 1);
  });
  for (let i = 0; i < 1100; i += 1) {
    // dish
    const r = i % 5 === 0 ? 0.24 : 0.24 * Math.sqrt(k.random());
    const t = k.random() * Math.PI * 2;
    k.add([r * Math.cos(t), 0.42 + r * r * 2.2, r * Math.sin(t)], i % 5 === 0 ? EDGE : FILL, 0.85);
  }
  k.line([0, 0.24, 0], [0, 0.72, 0], EDGE, 1, 0.008);
  k.line([0, -0.24, 0], [0, -0.6, 0], EDGE, 1, 0.008);
};

const PROJECT_POINTS = 11000;

/** One shape per project id, with the angle it reads best from. */
export const projectShapes = {
  1: { draw: pages, yaw: -0.5, pitch: 0.12 },
  2: { draw: speech, yaw: 0.32, pitch: 0.08 },
  3: { draw: newscast, yaw: 0.48, pitch: 0.16 },
  4: { draw: street, yaw: 0.62, pitch: 0.5 },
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
