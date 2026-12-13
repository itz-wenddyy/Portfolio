import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Panel({ onClose, accent, children, label }) {
  const cardRef = useRef(null);
  const backRef = useRef(null);

  useEffect(() => {
    const prevFocus = document.activeElement;
    cardRef.current?.focus();

    const tl = gsap.timeline();
    tl.fromTo(backRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 });
    tl.fromTo(
      cardRef.current,
      { y: 30, rotate: -4, scale: 0.94, opacity: 0 },
      { y: 0, rotate: -1, scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' },
      '<0.05'
    );

    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      tl.kill();
      prevFocus?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="panel-backdrop" ref={backRef} onClick={onClose}>
      <div
        className="panel-card"
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        style={{ '--accent': accent }}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="tape" aria-hidden="true" />
        <button type="button" className="panel-close" onClick={onClose} aria-label="close">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}

export function Blank({ children = 'nothing here yet' }) {
  return <span className="blank">{children}</span>;
}
