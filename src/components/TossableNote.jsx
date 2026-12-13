import { useRef, useState } from 'react';

export default function TossableNote({
  children,
  initialX = 0,
  initialY = 0,
  baseRotate = 0,
  className = '',
}) {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const [tilt, setTilt] = useState(baseRotate);
  const [dragging, setDragging] = useState(false);

  const startRef = useRef({ x: 0, y: 0 });
  const lastRef = useRef({ x: initialX, y: initialY });

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startRef.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    };
    lastRef.current = { x: pos.x, y: pos.y };
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const nextX = e.clientX - startRef.current.x;
    const nextY = e.clientY - startRef.current.y;
    const vx = nextX - lastRef.current.x;
    lastRef.current = { x: nextX, y: nextY };

    const dynamicTilt = Math.max(-16, Math.min(16, baseRotate + vx * 0.85));
    setPos({ x: nextX, y: nextY });
    setTilt(dynamicTilt);
  };

  const handlePointerUp = (e) => {
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
    setTilt(baseRotate);
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${tilt}deg) scale(${dragging ? 1.07 : 1})`,
        cursor: dragging ? 'grabbing' : 'grab',
      }}
      className={`toss-note ${dragging ? 'is-dragging' : ''} ${className}`}
    >
      {children}
    </div>
  );
}