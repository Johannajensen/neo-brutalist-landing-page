import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Card3D } from './Card3D';
import { SpecModal, type HardwareSpecDetail } from './HardwareModal';
import { ArrowRight, ShieldCheck, Box, Music, Cpu, Grid } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ModeDetail {
  id: string;
  title: string;
  category: string;
  description: string;
  month: string;
  date: string;
  variant: 'classic' | 'acid';
  tech: string[];
  detail: HardwareSpecDetail;
}

const HARDWARE_MODES: ModeDetail[] = [
  {
    id: '01',
    title: '3D SPATIAL DOCK',
    category: 'CAD & VISION DOCK',
    description:
      'Step through Blender, Unreal, and Rhino viewports with 0.1-degree precision and tactile electromagnetic detent snaps.',
    month: 'MODE',
    date: '01',
    variant: 'classic',
    tech: ['CAD MAPPING', '0.1° STEP'],
    detail: {
      code: 'MODE 01 // 3D SPATIAL DOCK',
      subtitle: 'CAD & REALTIME VIEWPORT ENGINE',
      title: '3D SPATIAL DOCK PROFILE',
      description:
        'Native axis mapping for Blender, Unreal Engine 5, Rhino, and Fusion 360 with physical torque locking and micro-scrubbing.',
      specs: [
        { label: 'SUPPORTED APPS', value: 'Blender / UE5 / Rhino' },
        { label: 'ANGULAR STEP', value: '0.1° Fine Scrub' },
        { label: 'PROTOCOL', value: 'HID + SpaceMouse Emul' },
        { label: 'MACRO LAYERS', value: '8 Context Profiles' },
      ],
      highlights: ['Camera Orbit Lock', 'Brush Radius Dial', 'Timeline Frame Snap'],
    },
  },
  {
    id: '02',
    title: 'BEAT & SYNTH DOCK',
    category: 'PORTABLE AUDIO SYNTH',
    description:
      'Plug-and-play USB-C MIDI 2.0 instrument. Sweep analog-emulated filter cutoffs and trigger 8-step tactile grooves live.',
    month: 'MODE',
    date: '02',
    variant: 'acid',
    tech: ['MIDI USB-C', '16-STEP PAD'],
    detail: {
      code: 'MODE 02 // BEAT & SYNTH DOCK',
      subtitle: 'PORTABLE HARDWARE SEQUENCER',
      title: 'BEAT & SYNTH PROFILE',
      description:
        'Zero-friction analog potentiometer dial curve paired with hot-swap tactile pads for live drum and filter performance.',
      specs: [
        { label: 'MIDI SPEC', value: 'USB-C MIDI 2.0 High-Res' },
        { label: 'DAW PLUGINS', value: 'Ableton / Logic / FL' },
        { label: 'JITTER FLOOR', value: '< 0.05 ms Clock Sync' },
        { label: 'KNOB TORQUE', value: 'Smooth Analog Glide' },
      ],
      highlights: ['16-Step Visual Sync', 'Resonance Filter Sweep', 'Custom CC Mapping'],
    },
  },
  {
    id: '03',
    title: 'AI PUSH-TO-ACT',
    category: 'LOCAL AGENT CONSOLE',
    description:
      'Wake the onboard 32 TOPS offline neural engine with a single detent. Tune reasoning depth physically with zero cloud leakage.',
    month: 'MODE',
    date: '03',
    variant: 'classic',
    tech: ['32 TOPS NPU', 'LOCAL WHISPER'],
    detail: {
      code: 'MODE 03 // AI PUSH-TO-ACT',
      subtitle: 'AIR-GAPPED LOCAL AGENT',
      title: 'AI PUSH-TO-ACT PROFILE',
      description:
        'Hold-to-speak offline Whisper transcription and local macro orchestration protected by a physical hardware kill switch.',
      specs: [
        { label: 'INFERENCE CORE', value: '32 TOPS Edge NPU' },
        { label: 'VOICE ENGINE', value: 'Local Whisper Turbo' },
        { label: 'PRIVACY GUARANTEE', value: 'Zero Network Required' },
        { label: 'TRIGGERS', value: 'Shell / Git / IDE Macros' },
      ],
      highlights: ['Physical Mic Cut-Off', 'Instant Code Snippet', 'Zero Cloud Latency'],
    },
  },
  {
    id: '04',
    title: 'TACTILE MACRO DECK',
    category: 'DEV & STREAM CONSOLE',
    description:
      'Shuttle timelines, trigger batch Git pipelines, and remap multi-layer QMK/VIA key matrices with automatic active-app switching.',
    month: 'MODE',
    date: '04',
    variant: 'acid',
    tech: ['QMK / VIA', 'HOT-SWAP KEYS'],
    detail: {
      code: 'MODE 04 // TACTILE MACRO DECK',
      subtitle: 'PROGRAMMABLE DEV CONSOLE',
      title: 'TACTILE MACRO PROFILE',
      description:
        'Open-source C++ and Python SDK with 32MB onboard profile flash storing 16 instant-recall workstation layers.',
      specs: [
        { label: 'FIRMWARE STACK', value: 'Open QMK / VIA / C++' },
        { label: 'SWITCH SOCKET', value: 'Kailh Low-Profile HotSwap' },
        { label: 'AUTO-SWITCH', value: 'Active Window Detection' },
        { label: 'ONBOARD FLASH', value: '32MB Profile Storage' },
      ],
      highlights: ['Timeline Jog Shuttle', 'Git Pipeline Triggers', 'Open Python SDK'],
    },
  },
];

const MACRO_LABELS = ['GIT', 'BUILD', 'DIFF', 'SNAP'];
const TRACK_TICKS = Array.from({ length: 96 }, (_, i) => i);

export const HorizontalShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const rulerTrackRef = useRef<HTMLDivElement>(null);
  const activeModeLabelRef = useRef<HTMLSpanElement>(null);

  const [selectedSpec, setSelectedSpec] = useState<HardwareSpecDetail | null>(null);
  const [beatPads, setBeatPads] = useState<boolean[]>([
    true, false, true, false, true, true, false, true,
  ]);
  const [activeMacro, setActiveMacro] = useState<number>(0);

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      if (!containerRef.current || !triggerRef.current) return;

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const getScrollDistance = () => {
          if (!containerRef.current) return 0;
          return Math.max(0, containerRef.current.scrollWidth - window.innerWidth);
        };

        const scrollTween = gsap.fromTo(
          containerRef.current,
          { x: 0 },
          {
            x: () => -getScrollDistance(),
            ease: 'none',
            scrollTrigger: {
              trigger: triggerRef.current,
              start: 'top top',
              end: () => `+=${Math.max(1850, getScrollDistance() * 1.2)}`,
              scrub: 0.65,
              pin: true,
              invalidateOnRefresh: true,
              anticipatePin: 1,
              onUpdate: (self) => {
                const p = self.progress;
                if (progressBarRef.current) {
                  progressBarRef.current.style.transform = `scaleX(${p})`;
                }
                if (bgTextRef.current) {
                  gsap.set(bgTextRef.current, {
                    x: -p * (window.innerWidth > 1024 ? 760 : 280),
                  });
                }
                if (rulerTrackRef.current) {
                  gsap.set(rulerTrackRef.current, {
                    x: -p * 480,
                  });
                }
                if (activeModeLabelRef.current) {
                  const idx = p < 0.28 ? 1 : p < 0.52 ? 2 : p < 0.76 ? 3 : 4;
                  activeModeLabelRef.current.innerText = `ACTIVE MODE 0${idx} / 04`;
                }
              },
            },
          }
        );

        // Bidirectional 3D carousel crest synced to horizontal travel
        const cards = gsap.utils.toArray<HTMLElement>('.showcase-card');
        cards.forEach((card) => {
          gsap.set(card, { y: 22, scale: 0.9, rotateY: 12, transformPerspective: 1400 });
          gsap.to(card, {
            keyframes: [
              { y: -12, scale: 1.05, rotateY: 0, duration: 0.5, ease: 'power1.out' },
              { y: 22, scale: 0.9, rotateY: -12, duration: 0.5, ease: 'power1.in' },
            ],
            scrollTrigger: {
              trigger: card,
              containerAnimation: scrollTween,
              start: 'left 100%',
              end: 'right 0%',
              scrub: true,
            },
          });
        });
      });
    }, triggerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const toggleBeatPad = (index: number) => {
    setBeatPads((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  const renderInteractiveStrip = (id: string) => {
    switch (id) {
      case '01':
        return (
          <div className="mt-4 p-3 bg-[#1a1a1a] border border-[#2c2c2c] font-mono text-xs flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#8ed500] font-bold">
              <Box className="w-4 h-4" />
              GIMBAL AXIS
            </span>
            <span className="text-[#d4d4d4] tabular-nums">RX 24.0° / RY -18.5°</span>
          </div>
        );

      case '02':
        return (
          <div className="mt-4 p-3 bg-[#1a1a1a] border border-[#2c2c2c] font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-[#a3a3a3]">
              <span className="flex items-center gap-2 text-[#8ed500] font-bold">
                <Music className="w-4 h-4" />
                8-STEP SEQUENCER
              </span>
              <span>124 BPM</span>
            </div>
            <div className="grid grid-cols-8 gap-1.5">
              {beatPads.map((active, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Toggle beat step ${i + 1}`}
                  onClick={() => toggleBeatPad(i)}
                  className={`h-5 transition-colors cursor-pointer ${
                    active ? 'bg-[#8ed500]' : 'bg-[#2c2c2c] hover:bg-[#444]'
                  }`}
                />
              ))}
            </div>
          </div>
        );

      case '03':
        return (
          <div className="mt-4 p-3 bg-[#1a1a1a] border border-[#2c2c2c] font-mono text-xs flex items-center justify-between">
            <span className="flex items-center gap-2 text-[#8ed500] font-bold">
              <Cpu className="w-4 h-4" />
              WHISPER NPU
            </span>
            <span className="text-[#d4d4d4] tabular-nums">11ms / AIR-GAPPED</span>
          </div>
        );

      case '04':
      default:
        return (
          <div className="mt-4 p-3 bg-[#1a1a1a] border border-[#2c2c2c] font-mono text-xs space-y-2">
            <div className="flex items-center justify-between text-[#a3a3a3]">
              <span className="flex items-center gap-2 text-[#8ed500] font-bold">
                <Grid className="w-4 h-4" />
                QMK LAYER
              </span>
              <span>{MACRO_LABELS[activeMacro]}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {MACRO_LABELS.map((lbl, idx) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => setActiveMacro(idx)}
                  className={`py-1.5 text-[11px] font-bold transition-colors cursor-pointer ${
                    activeMacro === idx
                      ? 'bg-[#8ed500] text-[#141414]'
                      : 'bg-[#2a2a2a] text-[#d4d4d4] hover:bg-[#3a3a3a]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <section id="showcase" className="relative bg-[#141414] overflow-hidden border-t border-[#262626]">
        <div
          ref={triggerRef}
          className="min-h-[100dvh] h-[100dvh] w-full flex flex-col justify-between overflow-hidden relative"
        >
          {/* Giant Counter-Scrolling Watermark */}
          <div
            ref={bgTextRef}
            aria-hidden="true"
            className="absolute top-1/3 left-0 whitespace-nowrap font-mono font-black text-[22vw] sm:text-[17vw] text-white opacity-[0.03] select-none pointer-events-none will-change-transform"
          >
            01 // 02 // 03 // 04 OPERATING MODES
          </div>

          {/* Header & Track Progress */}
          <div className="pt-20 sm:pt-24 px-4 sm:px-8 2xl:px-14 max-w-[1680px] mx-auto w-full z-20 flex-shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-3 sm:pb-4 border-b border-[#262626]">
              <div>
                <h2 className="text-2xl sm:text-5xl font-black uppercase text-white tracking-tight">
                  OPERATING <span className="text-[#8ed500]">MODES</span>
                </h2>
              </div>

              <div className="mt-2 sm:mt-0 flex items-center gap-4">
                <span
                  ref={activeModeLabelRef}
                  className="font-mono text-[11px] text-[#8ed500] font-bold tabular-nums"
                >
                  ACTIVE MODE 01 / 04
                </span>
                <div className="w-28 sm:w-44 h-2 bg-[#222] border border-[#333] overflow-hidden">
                  <div
                    ref={progressBarRef}
                    className="h-full w-full bg-[#8ed500] origin-left will-change-transform"
                    style={{ transform: 'scaleX(0)' }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Scroll Track with Enlarged 3D Cards */}
          <div className="flex-1 min-h-0 flex items-center py-2 perspective-1500">
            <div
              ref={containerRef}
              className="flex items-center gap-8 sm:gap-14 lg:gap-16 2xl:gap-20 pl-4 sm:pl-16 lg:pl-[6vw] pr-8 sm:pr-16 lg:pr-[6vw] will-change-transform"
              style={{ width: 'fit-content' }}
            >
              {/* Intro Manifesto Card */}
              <div className="w-[300px] sm:w-[380px] lg:w-[420px] 2xl:w-[460px] flex-shrink-0 p-7 sm:p-9 bg-[#181818] border-2 border-[#333] shadow-brutal-acid flex flex-col justify-between will-change-transform">
                <div>
                  <span className="font-mono text-[11px] text-[#8ed500] font-bold uppercase tracking-wider">
                    ONE INSTRUMENT / FOUR REALMS
                  </span>
                  <h3 className="text-2xl sm:text-4xl font-black uppercase text-white mt-3 leading-tight">
                    MODULAR FIELD WORKFLOWS
                  </h3>
                  <p className="text-xs sm:text-sm text-[#cccccc] leading-relaxed mt-4">
                    Hover any 3D module card to inspect multi-plane Z-depth elevation, interact with live hardware decks below each card, or click to pull its full engineering datasheet.
                  </p>
                </div>
                <div className="pt-8 flex items-center gap-2 font-mono text-xs text-[#8ed500] font-bold">
                  <span>SCROLL DOWN TO PAN TRACK</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>

              {/* 4 Enlarged Classic Card3D Showcases */}
              {HARDWARE_MODES.map((item) => (
                <div
                  key={item.id}
                  className="showcase-card w-[310px] sm:w-[400px] lg:w-[440px] 2xl:w-[490px] flex-shrink-0 will-change-transform"
                >
                  <div className="mb-2.5 flex items-center justify-between font-mono text-xs text-[#a3a3a3]">
                    <span className="text-[#8ed500] font-black">SYS // {item.id}</span>
                    <span className="truncate ml-2">{item.category}</span>
                  </div>

                  <Card3D
                    title={item.title}
                    content={item.description}
                    month={item.month}
                    date={item.date}
                    tag={item.category}
                    ctaText="INSPECT PROFILE"
                    variant={item.variant}
                    size="lg"
                    enableMouseTilt={true}
                    onClick={() => setSelectedSpec(item.detail)}
                  />

                  {renderInteractiveStrip(item.id)}
                </div>
              ))}

              {/* Outro Open SDK Panel */}
              <div className="w-[290px] sm:w-[360px] lg:w-[400px] 2xl:w-[440px] flex-shrink-0 p-8 sm:p-10 border-2 border-dashed border-[#8ed500]/50 flex flex-col items-center justify-center text-center will-change-transform">
                <ShieldCheck className="w-11 h-11 text-[#8ed500] mb-4" />
                <div className="font-mono text-base sm:text-lg font-black text-white uppercase">
                  OPEN FIRMWARE SDK
                </div>
                <p className="font-mono text-xs sm:text-sm text-[#c4c4c4] mt-3 leading-relaxed">
                  FULLY PROGRAMMABLE VIA PYTHON & C++ WITH ZERO PROPRIETARY CLOUD LOCK-IN.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Parallax Tick Ruler */}
          <div className="pb-4 sm:pb-6 px-4 sm:px-8 2xl:px-14 max-w-[1680px] mx-auto w-full flex-shrink-0 space-y-2">
            <div aria-hidden="true" className="w-full overflow-hidden h-3 flex items-end opacity-60">
              <div ref={rulerTrackRef} className="flex items-end gap-6 will-change-transform">
                {TRACK_TICKS.map((t) => (
                  <span
                    key={t}
                    className={`w-[1px] flex-shrink-0 ${
                      t % 4 === 0 ? 'h-3 bg-[#8ed500]' : 'h-1.5 bg-[#555]'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between font-mono text-[11px] text-[#a3a3a3]">
              <span>HORIZONTAL PARALLAX TRACK // 3D ELEVATION</span>
              <span className="text-[#8ed500]">JJ HARDWARE LAB</span>
            </div>
          </div>
        </div>
      </section>

      <SpecModal spec={selectedSpec} onClose={() => setSelectedSpec(null)} />
    </>
  );
};
