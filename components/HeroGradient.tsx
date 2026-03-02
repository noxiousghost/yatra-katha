'use client';

import { useEffect, useRef } from 'react';

export default function HeroGradient() {
  const dotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!dotsRef.current) return;
      const x = e.clientX / globalThis.innerWidth;
      const y = e.clientY / globalThis.innerHeight;
      dotsRef.current.style.transform = `translate(${(x - 0.5) * 20}px, ${(y - 0.5) * 20}px)`;
    };
    globalThis.addEventListener('mousemove', handleMove as EventListener, {
      passive: true,
    });
    return () =>
      globalThis.removeEventListener('mousemove', handleMove as EventListener);
  }, []);

  return (
    <>
      {/* Subtle grid lines like Mivon .lines */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          borderLeft: '1px solid rgba(255,255,255,0.04)',
          borderRight: '1px solid rgba(255,255,255,0.04)',
          left: '5%',
          right: '5%',
        }}
      >
        <div
          className="absolute inset-y-0"
          style={{
            left: '33%',
            borderLeft: '1px solid rgba(255,255,255,0.04)',
            borderRight: '1px solid rgba(255,255,255,0.04)',
            width: '34%',
          }}
        />
      </div>

      {/* Floating accent blobs — parallax via mousemove */}
      <div
        ref={dotsRef}
        className="fixed inset-0 pointer-events-none z-0 transition-transform duration-[600ms] ease-out"
      >
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-[0.06] blur-[120px]"
          style={{
            background: '#DDF160',
            top: '-120px',
            left: '-100px',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-[0.05] blur-[100px]"
          style={{
            background: '#9F8BE7',
            bottom: '0px',
            right: '-80px',
          }}
        />
      </div>
    </>
  );
}
