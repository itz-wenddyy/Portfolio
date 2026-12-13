import { useState } from 'react';

function Lamp({ night, onToggle }) {
  return (
    <button
      type="button"
      className={`lamp ${night ? 'on' : ''}`}
      onClick={onToggle}
      aria-label={night ? 'turn the lamp off' : 'turn the lamp on'}
      aria-pressed={night}
    >
      <span className="lamp-glow" aria-hidden="true" />
      <svg viewBox="0 0 80 260" aria-hidden="true">
        <rect x="38" y="38" width="4" height="204" rx="2" fill="#8a6a52" />
        <ellipse cx="40" cy="246" rx="24" ry="7" fill="#7a5c46" />
        <line x1="54" y1="40" x2="54" y2="66" stroke="#b79a6b" strokeWidth="1.2" />
        <circle cx="54" cy="68" r="2.6" fill="#d8b878" />
        <path d="M22 6 H58 L68 42 H12 Z" className="lamp-shade" />
        <path d="M17 26 H63" stroke="#e9cfa4" strokeWidth="3" />
      </svg>
    </button>
  );
}

function Armchair() {
  const [hearts, setHearts] = useState([]);

  const pet = () => {
    const id = Date.now();
    setHearts((h) => [...h, id]);
    setTimeout(() => setHearts((h) => h.filter((x) => x !== id)), 1400);
  };

  return (
    <div className="armchair">
      <svg viewBox="0 0 240 200" aria-hidden="true">
        {/* chair */}
        <rect x="40" y="18" width="160" height="112" rx="42" fill="#a9c2e3" />
        <path d="M70 40 Q120 30 170 40" stroke="#97b2d8" strokeWidth="2" fill="none" />
        {[80, 120, 160].map((x) => (
          <circle key={x} cx={x} cy="62" r="2.4" fill="#8eaad2" />
        ))}
        <rect x="22" y="138" width="196" height="28" rx="12" fill="#93afd6" />
        <rect x="46" y="108" width="148" height="38" rx="16" fill="#bfd3ed" />
        <rect x="12" y="78" width="48" height="84" rx="24" fill="#9ab6dc" />
        <rect x="180" y="78" width="48" height="84" rx="24" fill="#9ab6dc" />
        <rect x="38" y="164" width="9" height="22" rx="3" fill="#9c7353" />
        <rect x="193" y="164" width="9" height="22" rx="3" fill="#9c7353" />

        {/* knit blanket over the arm */}
        <path d="M184 70 h40 q8 0 8 10 v78 l-6 7 -6 -7 -6 7 -6 -7 -6 7 -6 -7 -6 7 -6 -7 V80 q0 -10 4 -10z" fill="#f4ead6" />
        {[88, 104, 120, 136].map((y) => (
          <path key={y} d={`M184 ${y} H232`} stroke="#e7c9b0" strokeWidth="3" />
        ))}
      </svg>

      {/* the cat gets its own layer so it can be clicked */}
      <button type="button" className="cat" onClick={pet} aria-label="pet the cat">
        <svg viewBox="0 0 240 200" aria-hidden="true">
          <path className="cat-tail" d="M154 108 q22 4 10 18 q-14 10 -54 4" stroke="#8c909b" strokeWidth="8" fill="none" strokeLinecap="round" />
          <ellipse cx="120" cy="106" rx="40" ry="18" fill="#8c909b" />
          <path d="M108 92 q4 -4 8 0 M122 90 q4 -4 8 0 M136 92 q4 -4 8 0" stroke="#767a85" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <circle cx="86" cy="102" r="15" fill="#8c909b" />
          <polygon points="74,94 77,80 87,90" fill="#8c909b" />
          <polygon points="88,89 96,79 99,93" fill="#8c909b" />
          <polygon points="77,91 78.5,84 83,89" fill="#e8b4bf" />
          <polygon points="91,89 95,84 96,91" fill="#e8b4bf" />
          <path d="M78 103 q3 3 6 0 M89 103 q3 3 6 0" stroke="#3f434b" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <path d="M85 107 l1.5 1.5 1.5 -1.5z" fill="#d99aa8" />
        </svg>
        <span className="zzz" aria-hidden="true">
          <span>z</span>
          <span>z</span>
          <span>z</span>
        </span>
        {hearts.map((id) => (
          <span key={id} className="heart" aria-hidden="true">♡</span>
        ))}
      </button>
    </div>
  );
}

function SideTable({ onOpenJournal }) {
  return (
    <div className="side-table">
      <div className="mug" aria-hidden="true">
        <span className="steam s1" />
        <span className="steam s2" />
      </div>
      <button type="button" className="journal-book" onClick={onOpenJournal} aria-label="open my journal">
        <span className="journal-label">journal</span>
        <span className="journal-band" aria-hidden="true" />
      </button>
      <div className="table-top" />
      <div className="table-leg" />
      <div className="table-foot" />
    </div>
  );
}

export default function Corner({ night, onToggleLamp, onOpenJournal }) {
  return (
    <div className="corner room-item">
      <div className="rug" aria-hidden="true" />
      <Lamp night={night} onToggle={onToggleLamp} />
      <Armchair />
      <SideTable onOpenJournal={onOpenJournal} />
    </div>
  );
}
