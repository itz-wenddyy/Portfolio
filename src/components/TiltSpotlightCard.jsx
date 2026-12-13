import { useRef, useState } from 'react';

export default function TiltSpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(125, 211, 252, 0.34)',
}) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  });
  const [glow, setGlow] = useState({ x: 0, y: 0, opacity: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const normX = (x / rect.width - 0.5) * 2;
    const normY = (y / rect.height - 0.5) * 2;

    const rotateY = normX * 4.5;
    const rotateX = -normY * 4.5;

    setStyle({
      transform: `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.01, 1.01, 1.01)`,
    });
    setGlow({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    });
    setGlow((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`tilt-note ${className}`}
    >
      <div
        className="tilt-glow"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(380px circle at ${glow.x}px ${glow.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="tilt-content">{children}</div>
    </div>
  );
}