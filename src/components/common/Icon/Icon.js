import React from 'react';

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
};

const icons = {
  arrow: <path {...stroke} d="M4 12h16M13 5l7 7-7 7" />,
  external: <path {...stroke} d="M7 17 17 7M8 7h9v9" />,
  download: <path {...stroke} d="M12 3v12m0 0-5-5m5 5 5-5M4 20h16" />,
  mail: <path {...stroke} d="M3 6h18v13H3zM3 7l9 7 9-7" />,
  menu: <path {...stroke} d="M3 7h18M3 17h18" />,
  close: <path {...stroke} d="M5 5l14 14M19 5 5 19" />,
  chat: <path {...stroke} d="M4 5h16v11H11l-5 4v-4H4z" />,
  send: <path {...stroke} d="M12 20V5M5 11l7-7 7 7" />,
  github: (
    <path
      fill="currentColor"
      d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2 0 1.9 1.2 1.9 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8 0 3.2.9.8 1.3 1.9 1.3 3.2 0 4.6-2.8 5.6-5.5 5.9.5.4.9 1 .9 2.2v3.3c0 .3.1.7.8.6A12 12 0 0 0 12 .5Z"
    />
  ),
  linkedin: (
    <path
      fill="currentColor"
      d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-1 1.83-1.95 3.75-1.95 4 0 4.75 2.5 4.75 5.9V21h-4v-5.1c0-1.25 0-2.85-1.8-2.85s-2.05 1.35-2.05 2.75V21h-4z"
    />
  )
};

const Icon = ({ name, size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    {icons[name]}
  </svg>
);

export default Icon;
