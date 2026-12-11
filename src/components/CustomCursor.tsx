import React, { useEffect, useRef } from 'react';

export const CustomCursor: React.FC = () => {
  const outerRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointerQuery.matches) return;

    let isVisible = false;
    let isPointer = false;

    const setPointerState = (nextPointer: boolean) => {
      if (nextPointer === isPointer || !boxRef.current) return;
      isPointer = nextPointer;
      if (isPointer) {
        boxRef.current.style.transform = 'translate(-50%, -50%) scale(1.4) rotate(45deg)';
        boxRef.current.style.backgroundColor = 'rgba(142, 213, 0, 0.2)';
      } else {
        boxRef.current.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';
        boxRef.current.style.backgroundColor = 'transparent';
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!outerRef.current) return;
      outerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;

      if (!isVisible) {
        isVisible = true;
        outerRef.current.style.opacity = '1';
      }

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target &&
          (target.tagName === 'BUTTON' ||
            target.tagName === 'A' ||
            target.tagName === 'INPUT' ||
            target.closest('button') ||
            target.closest('a') ||
            target.closest('[role="button"]') ||
            target.classList.contains('cursor-pointer'))
      );
      setPointerState(interactive);
    };

    const onMouseLeave = () => {
      isVisible = false;
      if (outerRef.current) {
        outerRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block will-change-transform transition-opacity duration-150"
      style={{
        opacity: 0,
        transform: 'translate3d(-100px, -100px, 0)',
      }}
    >
      <div
        ref={boxRef}
        className="w-5 h-5 border-2 border-[#8ed500] flex items-center justify-center transition-transform duration-150 ease-out"
        style={{
          transform: 'translate(-50%, -50%) scale(1) rotate(0deg)',
        }}
      >
        <div className="w-1 h-1 bg-[#8ed500]" />
      </div>
    </div>
  );
};
