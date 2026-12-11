import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const METRIC_ITEMS = [
  { label: 'CNC PRECISION', target: 0.01, suffix: 'MM', decimals: 2, caption: 'Titanium Milled Tolerance', accent: false },
  { label: 'HAPTIC DETENTS', target: 60, suffix: ' STEPS', decimals: 0, caption: 'Magnetic Stepper Feedback', accent: false },
  { label: 'QC STANDARDS', target: 99.8, suffix: '%', decimals: 1, caption: 'Anodized Shield Yield Rate', accent: true },
  { label: 'EDGE INFERENCE', target: 32, suffix: ' TOPS', decimals: 0, caption: 'On-Device Tensor Silicon', accent: false },
];

export const MetricsCounter: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: reduce)', () => {
        METRIC_ITEMS.forEach((item, idx) => {
          const el = numRefs.current[idx];
          if (el) {
            el.innerText = item.target.toFixed(item.decimals) + item.suffix;
          }
        });
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.metric-cell', {
          y: 18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
          onEnter: () => {
            METRIC_ITEMS.forEach((item, idx) => {
              const el = numRefs.current[idx];
              if (!el) return;
              const obj = { val: 0 };
              gsap.to(obj, {
                val: item.target,
                duration: 1.2 + idx * 0.12,
                ease: 'power3.out',
                onUpdate: () => {
                  el.innerText = obj.val.toFixed(item.decimals) + item.suffix;
                },
              });
            });
          },
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#101010] border-b-2 border-[#262626]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 border border-[#262626] divide-x divide-y md:divide-y-0 divide-[#262626] bg-[#141414]">
          {METRIC_ITEMS.map((item, idx) => (
            <div
              key={item.label}
              className="metric-cell p-5 sm:p-8 hover:bg-[#191919] transition-colors group"
            >
              <div className="font-mono text-[11px] text-[#8ed500] uppercase mb-2 tracking-wider">
                {item.label}
              </div>
              <div
                className={`font-mono text-2xl sm:text-4xl lg:text-5xl font-black whitespace-nowrap tabular-nums transition-colors ${
                  item.accent ? 'text-[#8ed500]' : 'text-white group-hover:text-[#8ed500]'
                }`}
              >
                <span
                  ref={(el) => {
                    numRefs.current[idx] = el;
                  }}
                >
                  {(0).toFixed(item.decimals) + item.suffix}
                </span>
              </div>
              <div className="mt-2.5 text-[11px] sm:text-xs font-mono text-[#a3a3a3] uppercase tracking-wider">
                {item.caption}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
