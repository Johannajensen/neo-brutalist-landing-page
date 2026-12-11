import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HARDWARE_SPECS = [
  'CNC TITANIUM UNIBODY',
  'MAGNETIC HAPTIC DIAL',
  'ACID POLYCARBONATE #8ED500',
  'ON-DEVICE NPU 32TOPS',
  'HAZARD HEAT-SINK 45°',
  'HOT-SWAP TACTILE KEYS',
  'USB-C 0.02MS LATENCY',
  '48H BATTERY CELL',
];

export const MarqueeTicker: React.FC = () => {
  const tickerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!trackRef.current || !tickerRef.current) return;

    const ctx = gsap.context(() => {
      const loopTween = gsap.to(trackRef.current, {
        xPercent: -50,
        duration: 24,
        ease: 'none',
        repeat: -1,
      });

      let decayTween: gsap.core.Tween | null = null;

      ScrollTrigger.create({
        trigger: tickerRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity();
          const boost = 1 + Math.min(Math.abs(velocity) / 400, 4.5);
          loopTween.timeScale(velocity < 0 ? -boost : boost);

          if (decayTween) decayTween.kill();
          decayTween = gsap.to(loopTween, {
            timeScale: 1,
            duration: 0.7,
            ease: 'power2.out',
          });
        },
      });
    }, tickerRef);

    return () => ctx.revert();
  }, []);

  const renderSpecGroup = (prefix: string) => (
    <div className="flex items-center gap-8 pr-8 flex-shrink-0">
      {HARDWARE_SPECS.map((text, idx) => (
        <div key={`${prefix}-${idx}`} className="flex items-center gap-8">
          <span className="font-mono text-sm sm:text-base font-black tracking-widest text-[#141414] uppercase">
            {text}
          </span>
          <span className="inline-block w-2.5 h-2.5 bg-[#141414] transform rotate-45" />
        </div>
      ))}
    </div>
  );

  return (
    <div
      ref={tickerRef}
      className="relative w-full overflow-hidden border-y-[3px] border-[#141414] bg-[#8ed500] py-3.5 select-none z-20 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
    >
      <div
        ref={trackRef}
        className="flex whitespace-nowrap items-center will-change-transform"
        style={{ width: 'max-content' }}
      >
        {renderSpecGroup('a')}
        {renderSpecGroup('b')}
      </div>
    </div>
  );
};
