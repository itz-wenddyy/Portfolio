// A potted phalaenopsis (moth orchid): leaves at the base, an arching stem tied
// to a little stake, and a row of flowers getting smaller toward a bud at the tip.

function Flower({ x, y, s = 1, petal, lip }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* three narrow sepals */}
      <ellipse cx="0" cy="-8" rx="3.6" ry="8.5" fill={petal} />
      <ellipse cx="0" cy="-8" rx="3.6" ry="8.5" fill={petal} transform="rotate(125)" />
      <ellipse cx="0" cy="-8" rx="3.6" ry="8.5" fill={petal} transform="rotate(-125)" />
      {/* two wide petals */}
      <ellipse cx="-7" cy="-2" rx="7.2" ry="6.6" fill={petal} />
      <ellipse cx="7" cy="-2" rx="7.2" ry="6.6" fill={petal} />
      <ellipse cx="-7" cy="-2" rx="7.2" ry="6.6" fill="#fff" opacity="0.25" />
      {/* lip + center */}
      <ellipse cx="0" cy="3.6" rx="3.2" ry="3.8" fill={lip} />
      <circle cx="0" cy="-1" r="1.7" fill="#f6d77a" />
    </g>
  );
}

export default function Orchid({ petal = '#f6c9dc', lip = '#d97aa6', pot = '#dfe9f5', className = '' }) {
  return (
    <svg className={className} viewBox="0 0 100 140" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      {/* stake + stem */}
      <line x1="50" y1="110" x2="50" y2="40" stroke="#c4ab86" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M49 108 C48 74 50 48 58 34 C66 22 80 20 88 30" stroke="#6f9a78" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="62" r="1.4" fill="#e9b8c4" />

      <Flower x={51} y={52} s={1.05} petal={petal} lip={lip} />
      <Flower x={59} y={34} s={1} petal={petal} lip={lip} />
      <Flower x={73} y={22} s={0.92} petal={petal} lip={lip} />
      <Flower x={86} y={30} s={0.72} petal={petal} lip={lip} />
      <ellipse cx="90" cy="38" rx="3" ry="4" fill={petal} />

      {/* leaves */}
      <ellipse cx="34" cy="106" rx="20" ry="7" fill="#7fae8c" transform="rotate(-22 34 106)" />
      <ellipse cx="67" cy="105" rx="21" ry="7.5" fill="#8fbb9b" transform="rotate(20 67 105)" />
      <ellipse cx="50" cy="108" rx="16" ry="6" fill="#9cc7a6" />

      {/* pot */}
      <path d="M30 112 H70 L65 138 H35 Z" fill={pot} />
      <rect x="27" y="108" width="46" height="7" rx="3" fill={pot} />
      <rect x="27" y="108" width="46" height="7" rx="3" fill="#fff" opacity="0.35" />
    </svg>
  );
}
