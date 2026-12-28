import React from 'react';
import './ProjectArt.css';

// Line drawings: strokes inherit the text colour, "hot" marks what the model finds.
const docLines = [84, 70, 88, 62, 80, 88, 58];
const wave = [10, 24, 44, 20, 62, 88, 50, 76, 34, 54, 22, 12];

const art = {
  // A long document reduced to a few lines
  1: (
    <>
      <path d="M70 34h92l22 22v132H70zM162 34v22h22" />
      {docLines.map((w, i) => (
        <path key={i} className={i === 1 || i === 4 ? 'hot' : 'dim'} d={`M86 ${72 + i * 17}h${w * 0.92}`} />
      ))}
      <path className="dim" d="M196 89c34 0 24 14 56 14M196 140c34 0 24-16 56-16" />
      <path d="M262 82h84v60h-84z" />
      <path className="hot" d="M276 103h56M276 122h40" />
    </>
  ),
  // Speech becoming a picture
  2: (
    <>
      {wave.map((h, i) => <path key={i} className={i === 5 ? 'hot' : ''} d={`M${54 + i * 13} ${110 - h / 2}v${h}`} />)}
      <path className="dim" d="M212 110h26m-8-8 8 8-8 8" />
      <path d="M254 58h104v104H254z" />
      <path d="M254 142l32-38 24 28 16-16 32 32" />
      <circle className="hot" cx="330" cy="84" r="11" />
    </>
  ),
  // Page, summary, voice, video
  3: (
    <>
      <path className="dim" d="M96 110h42M190 110h38M280 110h30" />
      <path d="M44 74h52v72H44zM56 90h28M56 104h28M56 118h18" />
      <circle cx="164" cy="110" r="26" /><path d="M152 104h24M152 116h14" />
      <circle cx="254" cy="110" r="26" /><path d="M254 95a6 6 0 0 1 6 6v8a6 6 0 0 1-12 0v-8a6 6 0 0 1 6-6zM242 110a12 12 0 0 0 24 0M254 122v6" />
      <path d="M310 82h56v56h-56z" /><path className="hot" d="M330 97v26l20-13z" />
    </>
  ),
  // A street seen by the camera, with the vehicle picked out
  4: (
    <>
      <path className="dim" d="M20 96h360M182 96 40 210M218 96l142 114" />
      <path d="M200 104v10M200 126v16M200 158v26" />
      <path d="M44 96V46h44v50M88 96V64h34v32M300 96V38h48v58M270 96V70h30" />
      <path className="hot solid" d="M236 176v-24q0-8 8-8l10-22h48l10 22q8 0 8 8v24zM254 144h48M244 176v10h14v-10M298 176v10h14v-10" />
      <path className="hot" strokeDasharray="5 6" d="M222 108h112v92H222z" />
    </>
  ),
  // Rib cage with a finding
  5: (
    <>
      <path className="dim" d="M200 30v164" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M194 ${62 + i * 21}c-30-14-60-4-${68 + i * 2} ${22 + i}M206 ${62 + i * 21}c30-14 60-4 ${68 + i * 2} ${22 + i}`}
        />
      ))}
      <path d="M192 46c-24-14-46-10-66 2M208 46c24-14 46-10 66 2" />
      <circle className="hot" cx="162" cy="140" r="19" /><circle className="hot" cx="162" cy="140" r="6" />
    </>
  ),
  // Words pushing a prediction either way
  6: (
    <>
      <path d="M64 52h54v20H64zM194 52h48v20h-48zM64 82h72v20H64zM146 82h40v20h-40zM302 82h38v20h-38z" />
      <path className="hot" d="M128 52h56v20h-56zM196 82h96v20h-96z" />
      <path className="dim" d="M200 120v78" />
      <path className="hot" d="M200 128h112v14H200zM200 151h74v14h-74z" />
      <path d="M200 174h-52v14h52z" />
    </>
  ),
  // Satellite with one component masked
  7: (
    <>
      <path className="dim" d="M20 196q180-54 360 0" />
      <g transform="rotate(-12 200 100)">
        <path d="M60 76h70v48H60zM83 76v48M107 76v48M60 100h70M270 76h70v48h-70zM293 76v48M317 76v48M270 100h70M130 100h36M234 100h36M200 66V44" />
        <circle cx="200" cy="39" r="5" />
        <path className="hot" d="M166 66h68v68h-68z" />
        <path className="hot" strokeDasharray="5 6" d="M154 54h92v92h-92z" />
      </g>
    </>
  )
};

/** Decorative drawing of what each project does. Projects without one get no picture. */
const ProjectArt = ({ id }) =>
  art[id] ? (
    <svg className="project-art" viewBox="0 0 400 220" aria-hidden="true">{art[id]}</svg>
  ) : null;

export default ProjectArt;
