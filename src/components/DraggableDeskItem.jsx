import { useRef, useState } from 'react';

export default function DraggableDeskItem({
  children,
  initialX = 0,
  initialY = 0,
  rotate = 0,
  onSelect,
  isSelected = false,
  className = '',
}) {
  const [pos, setPos] = useState({ x: initialX, y: initialY });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const movedRef = useRef(false);

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    movedRef.current = false;
    dragStart.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragging) return;
    const nextX = e.clientX - dragStart.current.x;
    const nextY = e.clientY - dragStart.current.y;
    if (Math.hypot(nextX - pos.x, nextY - pos.y) > 3) {
      movedRef.current = true;
    }
    setPos({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e) => {
    e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
    if (!movedRef.current && onSelect) {
      onSelect();
    }
  };

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${dragging ? 0 : rotate}deg) scale(${dragging ? 1.06 : 1})`,
        cursor: dragging ? 'grabbing' : 'grab',
      }}
      className={`desk-item ${isSelected ? 'selected' : ''} ${dragging ? 'dragging' : ''} ${className}`}
    >
      {children}
    </div>
  );
}