import { useEffect, useRef } from 'react';

const CARDS = '.project, .skill-group, .job, .contact, .stats';

// Soft light and a trailing ring that follow the mouse. Touch devices and
// people who prefer reduced motion never get any of this.
export default function Cursor() {
  const glow = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!allowed.matches) return;

    const target = { x: innerWidth / 2, y: innerHeight / 2 };
    const slow = { ...target };
    const quick = { ...target };
    const vectors = [...document.querySelectorAll('[data-drift]')];
    const codeCard = document.querySelector('.code-card');
    let raf = 0;

    const draw = () => {
      slow.x += (target.x - slow.x) * 0.09;
      slow.y += (target.y - slow.y) * 0.09;
      quick.x += (target.x - quick.x) * 0.22;
      quick.y += (target.y - quick.y) * 0.22;
      const nx = slow.x / innerWidth - 0.5;
      const ny = slow.y / innerHeight - 0.5;

      glow.current.style.transform = `translate3d(${slow.x}px, ${slow.y}px, 0)`;
      ring.current.style.translate = `${quick.x}px ${quick.y}px`;
      vectors.forEach((v) => {
        v.style.transform = `translate3d(${nx * -v.dataset.drift}px, ${ny * -v.dataset.drift}px, 0)`;
      });
      codeCard?.style.setProperty('--tilt-x', `${ny * -7}deg`);
      codeCard?.style.setProperty('--tilt-y', `${nx * 9}deg`);

      // Stop the loop once everything has caught up with the mouse
      const settled = Math.abs(target.x - slow.x) + Math.abs(target.y - slow.y) < 0.3;
      raf = settled ? 0 : requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      document.documentElement.classList.add('has-cursor');
      ring.current.classList.toggle('is-link', !!e.target.closest?.('a, button'));
      const card = e.target.closest?.(CARDS);
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--cx', `${e.clientX - box.left}px`);
        card.style.setProperty('--cy', `${e.clientY - box.top}px`);
      }
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const onLeave = () => document.documentElement.classList.remove('has-cursor');

    addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      onLeave();
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div className="cursor-glow" ref={glow} />
      <div className="cursor-ring" ref={ring} />
    </div>
  );
}
