import React, { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorDotRef = useRef(null);
  const cursorRingRef = useRef(null);

  useEffect(() => {
    // Only run on desktop/pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isHovered = false;
    let rafId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target;
      if (target) {
        isHovered = Boolean(
          target.closest('button') ||
          target.closest('a') ||
          target.closest('.cursor-pointer') ||
          target.closest('.group') ||
          target.tagName === 'INPUT'
        );
      }
    };

    const render = () => {
      // Lerp ring position for smooth lag effect
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0) scale(${isHovered ? 1.5 : 1})`;
      }

      if (cursorRingRef.current) {
        const size = isHovered ? 48 : 32;
        const offset = size / 2;
        cursorRingRef.current.style.transform = `translate3d(${ringX - offset}px, ${ringY - offset}px, 0)`;
        cursorRingRef.current.style.width = `${size}px`;
        cursorRingRef.current.style.height = `${size}px`;
        if (isHovered) {
          cursorRingRef.current.classList.add('border-[#C8A96A]', 'bg-[#C8A96A]/15');
          cursorRingRef.current.classList.remove('border-[#C8A96A]/60');
        } else {
          cursorRingRef.current.classList.remove('border-[#C8A96A]', 'bg-[#C8A96A]/15');
          cursorRingRef.current.classList.add('border-[#C8A96A]/60');
        }
      }

      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {/* Outer Follower Ring */}
      <div
        ref={cursorRingRef}
        className="fixed top-0 left-0 rounded-full border border-[#C8A96A]/60 bg-transparent transition-colors duration-200 will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)', width: '32px', height: '32px' }}
      />
      {/* Inner Precision Dot */}
      <div
        ref={cursorDotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#C8A96A] shadow-luxury-gold will-change-transform"
        style={{ transform: 'translate3d(-100px, -100px, 0)' }}
      />
    </div>
  );
};

export default CustomCursor;

