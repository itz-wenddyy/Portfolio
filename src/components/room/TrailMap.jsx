import { HIKES } from '../../data';

const W = 300;
const H = 340;

function trailPath(points) {
  if (!points.length) return '';
  const pts = points.map((p) => [(p.x / 100) * W, (p.y / 100) * H]);
  let d = `M ${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [px, py] = pts[i - 1];
    const [x, y] = pts[i];
    const mx = (px + x) / 2;
    d += ` Q ${mx} ${py + (i % 2 ? -28 : 28)} ${x} ${y}`;
  }
  return d;
}

export default function TrailMap({ onOpen }) {
  return (
    <div className="trail-map room-item">
      <span className="tape" aria-hidden="true" />
      <div className="map-paper">
        <p className="map-title">trails ✿</p>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          {/* contour lines */}
          {[60, 120, 190, 260].map((y, i) => (
            <path
              key={y}
              d={`M -10 ${y} C 60 ${y - 25 + i * 6}, 140 ${y + 30}, 310 ${y - 10}`}
              stroke="#d9cdb4"
              strokeWidth="1"
              fill="none"
            />
          ))}
          {/* lake + river */}
          <ellipse cx="236" cy="290" rx="38" ry="18" fill="#bcd6ee" />
          <path d="M 0 210 C 60 200, 90 260, 150 250 S 210 280, 236 290" stroke="#bcd6ee" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* mountains */}
          {[
            [70, 120, 46],
            [120, 104, 58],
            [176, 126, 40],
            [236, 96, 50],
          ].map(([x, base, h], i) => (
            <g key={i}>
              <path d={`M ${x - h * 0.8} ${base} L ${x} ${base - h} L ${x + h * 0.8} ${base} Z`} fill="#c8d8c4" />
              <path d={`M ${x - h * 0.22} ${base - h * 0.72} L ${x} ${base - h} L ${x + h * 0.22} ${base - h * 0.72} Z`} fill="#fbfaf4" />
            </g>
          ))}
          {/* little trees */}
          {[
            [30, 160], [44, 170], [36, 182], [210, 200], [224, 210], [196, 214],
            [110, 300], [124, 310], [96, 312], [262, 180], [150, 180],
          ].map(([x, y], i) => (
            <path key={i} d={`M ${x} ${y - 12} L ${x + 6} ${y} L ${x - 6} ${y} Z`} fill="#a9c6a8" />
          ))}
          {/* the trail */}
          <path d={trailPath(HIKES)} stroke="#c0846b" strokeWidth="2.2" strokeDasharray="5 6" fill="none" strokeLinecap="round" />
          {/* compass */}
          <g transform="translate(34 300)">
            <circle r="15" fill="none" stroke="#bfae8c" />
            <path d="M 0 -12 L 4 0 L 0 12 L -4 0 Z" fill="#bfae8c" />
            <text y="-18" textAnchor="middle" fontSize="9" fill="#a8977a">n</text>
          </g>
        </svg>

        {HIKES.map((hike, i) => (
          <button
            key={hike.id}
            type="button"
            className={`pin ${hike.next ? 'next' : ''}`}
            style={{ left: `${hike.x}%`, top: `${hike.y}%` }}
            onClick={() => onOpen(hike)}
            aria-label={hike.name || (hike.next ? 'next hike' : `hike ${i + 1}`)}
          >
            <span className="pin-head">{hike.next ? '?' : ''}</span>
            <span className="pin-label">{hike.name || (hike.next ? 'next?' : `hike ${i + 1}`)}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
