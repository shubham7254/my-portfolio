import React from 'react';
import './ProjectArt.css';

const line = (x, y, w, fill, h = 7) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />;

const legalLines = [118, 104, 122, 96, 116, 122, 88, 110, 120, 70];
const wave = [14, 30, 52, 26, 70, 96, 58, 84, 40, 62, 28, 44, 16];
const tokens = [
  // x, y, width, SHAP-style push: positive, negative or neutral
  [40, 52, 62, 0], [110, 52, 96, 0.9], [214, 52, 54, 0], [276, 52, 84, -0.5],
  [40, 88, 84, -0.35], [132, 88, 48, 0], [188, 88, 112, 0.65], [308, 88, 52, 0]
];

const art = {
  // Legal documents: a long page condensed to three lines
  1: (
    <>
      <rect width="400" height="240" fill="#e9dfc9" />
      <path d="M50 26h132l24 24v190H50z" fill="#fff" />
      <path d="M182 26l24 24h-24z" fill="#cbbd9c" />
      {legalLines.map((w, i) => line(68, 62 + i * 18, w, [2, 5, 8].includes(i) ? '#ffcb05' : '#cfd4dc'))}
      {[[98 + 18, 118], [170 - 18, 146], [206, 174]].map(([y, to]) => (
        <path key={y} d={`M196 ${y - 14}C236 ${y - 14} 226 ${to - 26} 254 ${to - 26}`} fill="none" stroke="#20242b" strokeWidth="2.5" />
      ))}
      <rect x="254" y="70" width="112" height="100" rx="8" fill="#20242b" />
      {line(270, 90, 80, '#ffcb05', 8)}
      {line(270, 116, 66, '#ffcb05', 8)}
      {line(270, 142, 74, '#ffcb05', 8)}
    </>
  ),
  // Speech to image: a waveform turning into a picture
  2: (
    <>
      <rect width="400" height="240" fill="#1f5fae" />
      {wave.map((h, i) => <rect key={i} x={26 + i * 13} y={120 - h / 2} width="7" height={h} rx="3.5" fill="#fff" />)}
      <rect x="212" y="42" width="156" height="156" rx="10" fill="#fff" />
      <svg x="222" y="52" width="136" height="136" viewBox="0 0 136 136">
        <rect width="136" height="136" fill="#ffb27a" />
        <circle cx="92" cy="50" r="20" fill="#fff0c2" />
        <path d="M0 96 38 48l28 34 20-20 50 44v30H0z" fill="#8a4f7d" />
        <path d="M0 96 38 48l8 48-20 40H0z" fill="#6d3b66" />
        <path d="M0 112q34-14 68 0t68 0v24H0z" fill="#2c3f6b" />
      </svg>
    </>
  ),
  // News agents: scrape, summarise, voice, video
  3: (
    <>
      <rect width="400" height="240" fill="#ffcb05" />
      <path d="M66 120h268" stroke="#20242b" strokeWidth="4" strokeDasharray="10 8" />
      <rect x="24" y="76" width="84" height="88" rx="8" fill="#fff" />
      <rect x="36" y="88" width="60" height="22" fill="#20242b" />
      {line(36, 120, 60, '#b9c0cb', 6)}{line(36, 133, 60, '#b9c0cb', 6)}{line(36, 146, 40, '#b9c0cb', 6)}
      <circle cx="164" cy="120" r="34" fill="#20242b" />
      {line(146, 108, 36, '#ffcb05', 6)}{line(146, 121, 22, '#ffcb05', 6)}
      <circle cx="248" cy="120" r="34" fill="#20242b" />
      <rect x="241" y="100" width="14" height="24" rx="7" fill="#fff" />
      <path d="M234 116a14 14 0 0 0 28 0M248 130v8" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
      <rect x="298" y="84" width="80" height="72" rx="10" fill="#b3261e" />
      <path d="M328 104v32l26-16z" fill="#fff" />
    </>
  ),
  // Chest X-ray with an attention region
  5: (
    <>
      <rect width="400" height="240" fill="#10151d" />
      <path d="M118 240c-6-90 0-150 34-186 18-14 78-14 96 0 34 36 40 96 34 186z" fill="#2b3644" />
      <path d="M186 66c-34 4-56 60-54 134 16 10 40 6 52-6 4-40 6-90 2-128zM214 66c34 4 56 60 54 134-16 10-40 6-50-8-4-40-8-88-4-126z" fill="#0b0f15" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M194 ${76 + i * 24}C164 ${64 + i * 24} 138 ${80 + i * 24} ${132 - i} ${104 + i * 22}M206 ${76 + i * 24}C236 ${64 + i * 24} 262 ${80 + i * 24} ${268 + i} ${104 + i * 22}`}
          fill="none" stroke="#8fa1b5" strokeWidth="6" opacity=".55"
        />
      ))}
      <path d="M130 58q34-14 64 6M270 58q-34-14-64 6" fill="none" stroke="#a9b8c9" strokeWidth="8" strokeLinecap="round" />
      <path d="M200 30v200" stroke="#a9b8c9" strokeWidth="13" strokeDasharray="13 5" />
      <path d="M204 130c28-6 46 26 34 64-12 6-26 4-34 0z" fill="#8fa1b5" opacity=".75" />
      <circle cx="158" cy="160" r="30" fill="#ff7a4d" opacity=".35" />
      <circle cx="158" cy="160" r="17" fill="#ffcb05" opacity=".7" />
    </>
  ),
  // Fake news: words pushing the prediction either way
  6: (
    <>
      <rect width="400" height="240" fill="#dfe5ec" />
      {tokens.map(([x, y, w, push]) => (
        <rect
          key={`${x}-${y}`} x={x} y={y} width={w} height="24" rx="5"
          fill={push > 0 ? '#e2574c' : push < 0 ? '#1f5fae' : '#fff'}
          fillOpacity={push ? 0.35 + Math.abs(push) * 0.7 : 1}
        />
      ))}
      <path d="M200 134v84" stroke="#20242b" strokeWidth="2.5" />
      <rect x="200" y="140" width="132" height="18" fill="#e2574c" />
      <rect x="200" y="166" width="92" height="18" fill="#e2574c" />
      <rect x="132" y="192" width="68" height="18" fill="#1f5fae" />
    </>
  ),
  // Satellite parts under hand-drawn masks
  7: (
    <>
      <rect width="400" height="240" fill="#141a2e" />
      <path d="M0 240V196q200-62 400 0v44z" fill="#4c9be0" />
      <path d="M0 240v-28q200-56 400 0v28z" fill="#1f5fae" />
      {[[40, 40], [92, 150], [330, 34], [372, 110], [250, 22], [20, 104]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="#fff" />)}
      <g transform="rotate(-14 200 106)">
        <path d="M108 102h184v8H108z" fill="#c9ced8" />
        {[[44, 0], [292, 0]].map(([x]) => (
          <g key={x}>
            <rect x={x} y="78" width="66" height="56" fill="#ffcb05" />
            <path d={`M${x + 22} 78v56M${x + 44} 78v56M${x} 106h66`} stroke="#141a2e" strokeWidth="2.5" />
          </g>
        ))}
        <rect x="166" y="72" width="70" height="68" rx="5" fill="#e2574c" />
        <path d="M236 72v68h-16V72z" fill="#b8423a" />
        <path d="M178 60h46l-14 14h-18z" fill="#87c6f7" />
        <path d="M201 60V40" stroke="#fff" strokeWidth="4" />
        <circle cx="201" cy="38" r="5" fill="#fff" />
        <path d="M156 62h90v88h-90z" fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="7 6" />
      </g>
    </>
  )
};

/** Decorative drawing of what each project does. Projects without one get no picture. */
const ProjectArt = ({ id }) =>
  art[id] ? (
    <svg className="project-art" viewBox="0 0 400 240" aria-hidden="true">{art[id]}</svg>
  ) : null;

export default ProjectArt;
