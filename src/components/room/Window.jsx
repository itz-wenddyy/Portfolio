const PARTICLES = Array.from({ length: 10 }, (_, i) => ({
  left: (i * 37) % 100,
  delay: (i * 1.3) % 9,
  dur: 7 + (i % 4) * 1.6,
  size: 0.8 + (i % 3) * 0.35,
}));

const STARS = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 53) % 96 + 2,
  top: (i * 29) % 45 + 3,
  delay: (i % 5) * 0.7,
}));

function Outside({ season }) {
  const tree = season === 'fall' ? ['#e9a46a', '#f2c27b', '#d98b6a'] : ['#f6c6d6', '#fbd9e3', '#e9b3c9'];
  return (
    <svg className="outside" viewBox="0 0 200 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path d="M0 110 Q50 80 100 100 T200 92 V160 H0Z" fill="var(--hill-back)" />
      <path d="M0 130 Q60 108 120 124 T200 118 V160 H0Z" fill="var(--hill-front)" />
      {[
        [30, 112, 15, 0],
        [62, 120, 11, 1],
        [148, 110, 17, 2],
        [176, 122, 10, 0],
      ].map(([x, y, r, c], i) => (
        <g key={i}>
          <rect x={x - 1.5} y={y} width="3" height={r * 1.1} fill="#8b6b55" />
          <circle cx={x} cy={y - r * 0.2} r={r} fill={tree[c]} />
          <circle cx={x + r * 0.5} cy={y + r * 0.2} r={r * 0.6} fill={tree[(c + 1) % 3]} />
        </g>
      ))}
    </svg>
  );
}

export default function Window({ season, night, onToggleSeason }) {
  return (
    <div className={`window-wrap room-item ${season} ${night ? 'night' : ''}`}>
      <div className="curtain left" aria-hidden="true" />
      <div className="window-frame">
        <div className="sky">
          {night && (
            <>
              <span className="moon" />
              {STARS.map((s, i) => (
                <span
                  key={i}
                  className="star"
                  style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }}
                />
              ))}
            </>
          )}
          {!night && <span className="sun" />}
          <Outside season={season} />
          <div className="particles" aria-hidden="true">
            {PARTICLES.map((p, i) => (
              <span
                key={i}
                className="particle"
                style={{
                  left: `${p.left}%`,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.dur}s`,
                  '--s': p.size,
                }}
              />
            ))}
          </div>
        </div>
        <span className="pane-v" aria-hidden="true" />
        <span className="pane-h" aria-hidden="true" />
      </div>
      <div className="curtain right" aria-hidden="true" />
      <div className="sill" />
      <button type="button" className="season-tag" onClick={onToggleSeason}>
        {season === 'fall' ? '🍂 fall' : '🌸 spring'}
        <span className="season-swap">swap</span>
      </button>
    </div>
  );
}
