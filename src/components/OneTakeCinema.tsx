import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  KineticDevice3D,
  type KineticDeviceLayerRefs,
} from './KineticDevice3D';
import { SpecModal, type HardwareSpecDetail } from './HardwareModal';
import {
  Cpu,
  CornerDownRight,
  Mail,
  Copy,
  Check,
  SkipForward,
  ShieldCheck,
  Layers,
  Crosshair,
} from 'lucide-react';
import { copyToClipboard, scrollToSection } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

const TEARDOWN_STEPS = [
  {
    id: 1,
    code: 'L4 // TOP',
    title: '60-STEP MAGNETIC DIAL',
    desc: 'Brushless hollow-core electromagnetic detent ring with 14-bit Hall sensor switching 12, 24, or 60 physical detents on the fly.',
    metric: '0.02ms IRQ',
  },
  {
    id: 2,
    code: 'L3 // SHROUD',
    title: 'ACID POLYCARBONATE',
    desc: 'Optical-grade polycarbonate shield featuring 45-degree hazard louver vents and tool-free N52 neodymium magnetic snap mounts.',
    metric: 'N52 MAG-LOCK',
  },
  {
    id: 3,
    code: 'L2 // SILICON',
    title: '32 TOPS EDGE NPU',
    desc: 'On-device tensor core paired with 16GB LPDDR5X unified memory for sub-15ms offline inference with zero cloud telemetry.',
    metric: '32 TOPS INT8',
  },
  {
    id: 4,
    code: 'L1 // BASE',
    title: 'CNC TI-6AL-4V CHASSIS',
    desc: 'Five-axis milled aerospace Grade-5 titanium unibody housing eight hot-swap low-profile mechanical switches.',
    metric: '±0.01MM TOL',
  },
];

const DEVICE_FULL_SPEC: HardwareSpecDetail = {
  code: 'KINETIC-01 // COMPLETE ARCHITECTURE',
  subtitle: 'BATCH 001 HARDWARE SPEC SHEET',
  title: 'K-01 TACTILE SPATIAL TERMINAL',
  description:
    'Conceived and engineered by Johannajensen. A monolithic 5-axis CNC titanium workstation pairing a programmable magnetic detent flywheel with a 32 TOPS air-gapped neural engine.',
  specs: [
    { label: 'CHASSIS ALLOY', value: 'Grade-5 Ti-6Al-4V CNC' },
    { label: 'DIAL ENCODER', value: '16,384 PPR Optical-Mag' },
    { label: 'EDGE COMPUTE', value: '32 TOPS NPU / 16GB RAM' },
    { label: 'ENDURANCE', value: '48 HRS / USB-C PD' },
  ],
  highlights: [
    '60-Step Dynamic Detent',
    'Acid #8ED500 Translucent Cover',
    'Physical Air-Gap Kill Switch',
    'Open QMK / VIA / Python SDK',
  ],
};

const RULER_TICKS = Array.from({ length: 17 }, (_, i) => i);

export const OneTakeCinema: React.FC = () => {
  const triggerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bgWordRef = useRef<HTMLDivElement>(null);
  const deviceStageRef = useRef<HTMLDivElement>(null);
  const deviceFooterRef = useRef<HTMLDivElement>(null);
  const orbitalRingRef = useRef<HTMLDivElement>(null);

  const hazardTopRightRef = useRef<HTMLDivElement>(null);
  const hazardBottomLeftRef = useRef<HTMLDivElement>(null);
  const hazardTopLeftRef = useRef<HTMLDivElement>(null);
  const crosshairLeftRef = useRef<HTMLDivElement>(null);
  const crosshairRightRef = useRef<HTMLDivElement>(null);

  const heroOverlayRef = useRef<HTMLDivElement>(null);
  const shot2PanelRef = useRef<HTMLDivElement>(null);
  const shot3PanelRef = useRef<HTMLDivElement>(null);
  const shutterTopRef = useRef<HTMLDivElement>(null);
  const shutterBottomRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const telemetryPctRef = useRef<HTMLSpanElement>(null);
  const telemetryPitchRef = useRef<HTMLSpanElement>(null);
  const telemetryGapRef = useRef<HTMLSpanElement>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const pcbRef = useRef<HTMLDivElement>(null);
  const shroudRef = useRef<HTMLDivElement>(null);
  const dialRef = useRef<HTMLDivElement>(null);
  const knobRingRef = useRef<HTMLDivElement>(null);
  const callout1Ref = useRef<HTMLDivElement>(null);
  const callout2Ref = useRef<HTMLDivElement>(null);
  const callout3Ref = useRef<HTMLDivElement>(null);
  const callout4Ref = useRef<HTMLDivElement>(null);

  const layerRefs: KineticDeviceLayerRefs = {
    root: rootRef,
    base: baseRef,
    pcb: pcbRef,
    shroud: shroudRef,
    dial: dialRef,
    knobRing: knobRingRef,
    callout1: callout1Ref,
    callout2: callout2Ref,
    callout3: callout3Ref,
    callout4: callout4Ref,
  };

  const [shotIndex, setShotIndex] = useState(0);
  const [activeLayer, setActiveLayer] = useState(1);
  const [dialStep, setDialStep] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [specOpen, setSpecOpen] = useState(false);

  const authorEmail = 'Johannajensen1@gmail.com';

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(authorEmail);
    if (ok) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleDialClick = () => {
    setDialStep((prev) => (prev + 6) % 60);
  };

  const jumpToShotProgress = (progressRatio: number) => {
    const st = ScrollTrigger.getById('one-take-cinema');
    if (!st) return;
    const targetY = st.start + (st.end - st.start) * progressRatio;
    window.scrollTo({ top: Math.round(targetY), behavior: 'smooth' });
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set(
          [heroOverlayRef.current, shot2PanelRef.current, shot3PanelRef.current],
          { opacity: 1, y: 0, clearProps: 'transform' }
        );
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const isDesktop = window.innerWidth >= 1024;
        const scrollSpan = isDesktop
          ? Math.max(2600, window.innerHeight * 3.1)
          : Math.max(2000, window.innerHeight * 2.5);

        gsap.from('.cinema-hero-enter', {
          y: 20,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        });

        gsap.set(deviceStageRef.current, {
          x: isDesktop ? 210 : 0,
          y: isDesktop ? 4 : -156,
          scale: isDesktop ? 1 : 0.62,
        });
        gsap.set(rootRef.current, {
          rotationX: 16,
          rotationY: -22,
          rotationZ: 3,
          scale: 1,
        });
        gsap.set([shot2PanelRef.current, shot3PanelRef.current], {
          opacity: 0,
          y: 24,
          pointerEvents: 'none',
        });
        gsap.set(
          [callout1Ref.current, callout2Ref.current, callout3Ref.current, callout4Ref.current],
          { opacity: 0 }
        );
        gsap.set(shutterTopRef.current, { xPercent: -55, yPercent: -55 });
        gsap.set(shutterBottomRef.current, { xPercent: 55, yPercent: 55 });

        const tl = gsap.timeline({
          scrollTrigger: {
            id: 'one-take-cinema',
            trigger: triggerRef.current,
            start: 'top top',
            end: () => `+=${scrollSpan}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const p = self.progress;

              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${p})`;
              }

              if (telemetryPctRef.current) {
                telemetryPctRef.current.innerText = `${String(Math.round(p * 100)).padStart(3, '0')}%`;
              }
              if (telemetryPitchRef.current) {
                const pitchVal =
                  p < 0.2
                    ? Math.round(16 + (p / 0.2) * 38)
                    : p < 0.6
                    ? 54
                    : p < 0.82
                    ? Math.round(54 - ((p - 0.6) / 0.22) * 46)
                    : Math.round(8 - ((p - 0.82) / 0.18) * 8);
                telemetryPitchRef.current.innerText = `${pitchVal}°`;
              }
              if (telemetryGapRef.current) {
                const gapVal =
                  p < 0.19
                    ? 0
                    : p < 0.48
                    ? Math.round(((p - 0.19) / 0.29) * 205)
                    : p < 0.58
                    ? 205
                    : p < 0.68
                    ? Math.round(205 * (1 - (p - 0.58) / 0.1))
                    : 0;
                telemetryGapRef.current.innerText = `+${gapVal}MM`;
              }

              if (p < 0.16) setShotIndex(0);
              else if (p < 0.58) setShotIndex(1);
              else if (p < 0.84) setShotIndex(2);
              else setShotIndex(3);

              if (p >= 0.16 && p < 0.28) setActiveLayer(1);
              else if (p >= 0.28 && p < 0.39) setActiveLayer(2);
              else if (p >= 0.39 && p < 0.49) setActiveLayer(3);
              else if (p >= 0.49) setActiveLayer(4);
            },
          },
        });

        tl.to(
          hazardTopRightRef.current,
          { y: -110, x: 50, rotation: 18, duration: 10, ease: 'none' },
          0
        )
          .to(
            hazardBottomLeftRef.current,
            { y: 90, x: -40, rotation: -24, duration: 10, ease: 'none' },
            0
          )
          .to(
            hazardTopLeftRef.current,
            { y: 120, rotation: 15, duration: 10, ease: 'none' },
            0
          )
          .to(
            crosshairLeftRef.current,
            { y: -140, rotation: 180, duration: 10, ease: 'none' },
            0
          )
          .to(
            crosshairRightRef.current,
            { y: 140, rotation: -180, duration: 10, ease: 'none' },
            0
          )
          .to(
            orbitalRingRef.current,
            { rotation: 135, scale: 1.08, duration: 10, ease: 'none' },
            0
          );

        tl.to(
          heroOverlayRef.current,
          {
            opacity: 0,
            y: -36,
            pointerEvents: 'none',
            duration: 1.0,
            ease: 'power2.in',
          },
          0
        )
          .to(
            deviceFooterRef.current,
            { opacity: 0, y: 10, pointerEvents: 'none', duration: 0.6 },
            0.2
          )
          .to(
            bgWordRef.current,
            { scale: 1.24, opacity: 0.02, duration: 1.6, ease: 'none' },
            0
          )
          .to(
            deviceStageRef.current,
            {
              x: isDesktop ? -210 : 0,
              y: isDesktop ? 4 : -148,
              scale: isDesktop ? 0.94 : 0.6,
              duration: 1.8,
              ease: 'power2.inOut',
            },
            0.2
          )
          .to(
            rootRef.current,
            {
              rotationX: 54,
              rotationY: -36,
              rotationZ: -16,
              duration: 1.8,
              ease: 'power2.inOut',
            },
            0.2
          );

        tl.to(
          shot2PanelRef.current,
          {
            opacity: 1,
            y: 0,
            pointerEvents: 'auto',
            duration: 0.6,
            ease: 'power2.out',
          },
          1.7
        )
          .to(
            dialRef.current,
            {
              z: isDesktop ? 170 : 122,
              x: isDesktop ? -22 : -14,
              y: isDesktop ? -44 : -40,
              duration: 1.2,
              ease: 'power2.out',
            },
            1.9
          )
          .to(
            knobRingRef.current,
            { rotation: '+=180', duration: 1.4, ease: 'none' },
            1.9
          )
          .to(
            shroudRef.current,
            {
              z: isDesktop ? 82 : 58,
              x: isDesktop ? -10 : -6,
              y: isDesktop ? -6 : -4,
              duration: 1.2,
              ease: 'power2.out',
            },
            2.0
          )
          .to(
            pcbRef.current,
            {
              z: isDesktop ? 18 : 12,
              x: isDesktop ? 8 : 5,
              y: isDesktop ? 6 : 4,
              duration: 1.2,
              ease: 'power2.out',
            },
            2.1
          )
          .to(
            baseRef.current,
            {
              z: isDesktop ? -36 : -24,
              x: isDesktop ? 22 : 14,
              y: isDesktop ? 16 : 10,
              duration: 1.2,
              ease: 'power2.out',
            },
            2.1
          )
          .to(
            [callout1Ref.current, callout2Ref.current],
            { opacity: 1, duration: 0.4 },
            2.6
          )
          .to(
            rootRef.current,
            { rotationY: -30, duration: 0.7, ease: 'none' },
            3.1
          )
          .to(
            dialRef.current,
            {
              z: isDesktop ? 205 : 142,
              x: isDesktop ? -30 : -18,
              y: isDesktop ? -48 : -42,
              duration: 1.0,
              ease: 'power2.out',
            },
            3.8
          )
          .to(
            knobRingRef.current,
            { rotation: '+=120', duration: 1.0, ease: 'none' },
            3.8
          )
          .to(
            shroudRef.current,
            {
              z: isDesktop ? 112 : 76,
              x: isDesktop ? -16 : -10,
              y: isDesktop ? -10 : -6,
              duration: 1.0,
              ease: 'power2.out',
            },
            3.8
          )
          .to(
            pcbRef.current,
            {
              z: isDesktop ? 34 : 24,
              x: isDesktop ? 12 : 7,
              y: isDesktop ? 10 : 6,
              duration: 1.0,
              ease: 'power2.out',
            },
            3.8
          )
          .to(
            baseRef.current,
            {
              z: isDesktop ? -56 : -38,
              x: isDesktop ? 30 : 18,
              y: isDesktop ? 22 : 14,
              duration: 1.0,
              ease: 'power2.out',
            },
            3.8
          )
          .to(
            [callout3Ref.current, callout4Ref.current],
            { opacity: 1, duration: 0.4 },
            4.3
          )
          .to(
            rootRef.current,
            { rotationY: -24, duration: 0.9, ease: 'none' },
            4.8
          );

        tl.to(
          [
            shot2PanelRef.current,
            callout1Ref.current,
            callout2Ref.current,
            callout3Ref.current,
            callout4Ref.current,
          ],
          {
            opacity: 0,
            pointerEvents: 'none',
            duration: 0.45,
            ease: 'power2.in',
          },
          5.7
        )
          .to(
            [baseRef.current, pcbRef.current, shroudRef.current],
            { z: 0, x: 0, y: 0, duration: 0.9, ease: 'power3.inOut' },
            5.8
          )
          .to(
            dialRef.current,
            { z: 26, x: 0, y: -32, duration: 0.9, ease: 'power3.inOut' },
            5.8
          )
          .to(
            deviceStageRef.current,
            {
              x: isDesktop ? 210 : 0,
              y: isDesktop ? 4 : -148,
              scale: isDesktop ? 1.04 : 0.62,
              duration: 1.1,
              ease: 'power2.inOut',
            },
            5.9
          )
          .to(
            rootRef.current,
            {
              rotationX: 8,
              rotationY: 164,
              rotationZ: -2,
              duration: 1.1,
              ease: 'power2.inOut',
            },
            5.9
          )
          .to(
            shot3PanelRef.current,
            {
              opacity: 1,
              y: 0,
              pointerEvents: 'auto',
              duration: 0.55,
              ease: 'power2.out',
            },
            6.7
          )
          .to(
            rootRef.current,
            { rotationY: 178, duration: 1.1, ease: 'none' },
            7.0
          );

        tl.to(
          shot3PanelRef.current,
          {
            opacity: 0,
            y: -24,
            pointerEvents: 'none',
            duration: 0.45,
            ease: 'power2.in',
          },
          8.1
        )
          .to(
            deviceStageRef.current,
            {
              x: 0,
              y: 0,
              scale: isDesktop ? 0.86 : 0.64,
              duration: 0.9,
              ease: 'power2.inOut',
            },
            8.2
          )
          .to(
            rootRef.current,
            {
              rotationX: 0,
              rotationY: 360,
              rotationZ: 0,
              duration: 0.9,
              ease: 'power2.inOut',
            },
            8.2
          )
          .to(
            shutterTopRef.current,
            { xPercent: 0, yPercent: 0, duration: 1.0, ease: 'power2.inOut' },
            8.7
          )
          .to(
            shutterBottomRef.current,
            { xPercent: 0, yPercent: 0, duration: 1.0, ease: 'power2.inOut' },
            8.7
          );
      });
    }, triggerRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  return (
    <>
      <section
        id="hero"
        ref={triggerRef}
        className="relative bg-[#141414] overflow-hidden"
      >
        <div id="features" className="sr-only" aria-hidden="true" />

        <div
          ref={stageRef}
          className="relative min-h-[100dvh] h-[100dvh] w-full pt-16 overflow-hidden bg-grid-tech flex items-center justify-center"
        >
          {/* Peripheral Depth & Parallax Field */}
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            <div
              ref={bgWordRef}
              className="absolute inset-x-0 top-1/2 -translate-y-1/2 select-none opacity-[0.06] will-change-transform"
            >
              <span className="font-mono font-black text-[22vw] leading-none text-white whitespace-nowrap block text-center tracking-tighter">
                KINETIC-01
              </span>
            </div>

            <div className="hidden lg:block absolute inset-y-24 left-1/2 w-[1px] bg-gradient-to-b from-transparent via-[#8ed500]/15 to-transparent" />
            <div className="hidden lg:block absolute inset-x-16 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-[#8ed500]/15 to-transparent" />

            <div
              ref={hazardTopRightRef}
              className="hidden md:block absolute top-28 right-[16%] w-36 h-36 pattern-hazard-original border border-[#8ed500]/30 opacity-25 will-change-transform"
            />
            <div
              ref={hazardBottomLeftRef}
              className="hidden md:block absolute bottom-14 left-[4%] w-40 h-40 pattern-hazard-acid border border-[#141414] opacity-25 will-change-transform"
            />
            <div
              ref={hazardTopLeftRef}
              className="hidden xl:block absolute top-28 left-[10%] w-24 h-24 pattern-hazard-original opacity-20 will-change-transform"
            />

            <div
              ref={crosshairLeftRef}
              className="hidden md:block absolute top-[18%] left-[20%] text-[#8ed500]/30 will-change-transform"
            >
              <Crosshair className="w-12 h-12 stroke-1" />
            </div>
            <div
              ref={crosshairRightRef}
              className="hidden md:block absolute bottom-[28%] right-[10%] text-[#8ed500]/30 will-change-transform"
            >
              <Crosshair className="w-14 h-14 stroke-1" />
            </div>

            <div className="hidden sm:block absolute top-20 left-4 sm:left-6 w-5 h-5 border-t-2 border-l-2 border-[#8ed500]/50" />
            <div className="hidden sm:block absolute top-20 right-4 sm:right-6 w-5 h-5 border-t-2 border-r-2 border-[#8ed500]/50" />
            <div className="hidden sm:block absolute bottom-12 left-4 sm:left-6 w-5 h-5 border-b-2 border-l-2 border-[#8ed500]/50" />
            <div className="hidden sm:block absolute bottom-12 right-4 sm:right-6 w-5 h-5 border-b-2 border-r-2 border-[#8ed500]/50" />
          </div>

          {/* Left Edge Calibration Telemetry */}
          <aside
            aria-hidden="true"
            className="hidden xl:flex flex-col justify-between items-start absolute left-6 top-28 bottom-16 z-10 pointer-events-none font-mono text-[11px] text-[#a3a3a3]"
          >
            <div className="space-y-1">
              <div className="text-[#8ed500] font-bold">CAM // 0{shotIndex + 1}</div>
              <div>FOV 1150MM</div>
            </div>

            <div className="flex flex-col gap-2.5 my-auto py-4">
              {RULER_TICKS.map((tick) => {
                const isMajor = tick % 4 === 0;
                const activeTick = Math.round((shotIndex / 3) * 16);
                const isLit = Math.abs(tick - activeTick) <= 1;
                return (
                  <div key={tick} className="flex items-center gap-2">
                    <span
                      className={`h-[1px] transition-all ${
                        isLit
                          ? 'w-6 bg-[#8ed500]'
                          : isMajor
                          ? 'w-4 bg-[#737373]'
                          : 'w-2 bg-[#444]'
                      }`}
                    />
                    {isMajor && (
                      <span className={isLit ? 'text-[#8ed500] font-bold' : 'text-[#a3a3a3]'}>
                        {String(tick * 25).padStart(3, '0')}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="space-y-1 tabular-nums">
              <div>
                PITCH <span ref={telemetryPitchRef} className="text-[#8ed500] font-bold">16°</span>
              </div>
              <div>
                Z-GAP <span ref={telemetryGapRef} className="text-white font-bold">+0MM</span>
              </div>
            </div>
          </aside>

          {/* Right Edge Signal & Batch Spine */}
          <aside
            aria-hidden="true"
            className="hidden xl:flex flex-col justify-between items-end absolute right-6 top-28 bottom-16 z-10 pointer-events-none font-mono text-[11px] text-[#a3a3a3]"
          >
            <div className="text-right space-y-1">
              <div className="text-[#8ed500] font-bold">AXIS // 3D</div>
              <div>TI-6AL-4V</div>
            </div>

            <div className="flex flex-col items-end gap-3 my-auto">
              <span
                className="uppercase tracking-[0.2em] text-[#a3a3a3]"
                style={{ writingMode: 'vertical-rl' }}
              >
                JOHANNAJENSEN // FIELD INSTRUMENT
              </span>
              <div className="flex flex-col gap-2 pt-2">
                {[0, 1, 2, 3].map((idx) => (
                  <span
                    key={idx}
                    className={`w-1.5 transition-all ${
                      shotIndex === idx ? 'h-6 bg-[#8ed500]' : 'h-2 bg-[#333]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="text-right space-y-1 tabular-nums">
              <div className="text-[#8ed500] font-bold">BATCH 001</div>
              <div>500 UNITS</div>
            </div>
          </aside>

          {/* Top Shot Switcher & Skip Escape */}
          <div className="absolute top-[74px] inset-x-0 z-30 px-4 sm:px-6 lg:px-10 pointer-events-none">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
              <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 bg-[#161616]/95 px-2 py-1 font-mono text-[11px] min-w-0">
                {[
                  { short: '01 INTRO', full: '01 INTRO', p: 0 },
                  { short: '02 STACK', full: '02 TEARDOWN', p: 0.36 },
                  { short: '03 REAR', full: '03 BACKPLATE', p: 0.72 },
                  { short: '04 WIPE', full: '04 MODES', p: 0.95 },
                ].map((s, idx) => (
                  <button
                    key={s.full}
                    type="button"
                    onClick={() => jumpToShotProgress(s.p)}
                    className={`px-1.5 sm:px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                      shotIndex === idx
                        ? 'bg-[#8ed500] text-[#141414] font-black'
                        : 'text-[#b4b4b4] hover:text-white'
                    }`}
                  >
                    <span className="sm:hidden">{s.short}</span>
                    <span className="hidden sm:inline">{s.full}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToSection('#showcase')}
                className="pointer-events-auto inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#161616]/95 hover:bg-[#8ed500] text-[#d4d4d4] hover:text-[#141414] font-mono text-[11px] font-bold uppercase transition-colors cursor-pointer flex-shrink-0 whitespace-nowrap"
              >
                <span className="hidden sm:inline">SKIP SEQUENCE</span>
                <span className="sm:hidden">SKIP</span>
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Bottom Telemetry Rail */}
          <div className="hidden lg:flex items-center justify-between absolute bottom-4 inset-x-6 z-20 pointer-events-none font-mono text-[11px] text-[#b4b4b4]">
            <div className="flex items-center gap-6">
              <div className="border-l-2 border-[#8ed500] pl-2.5">
                <span className="text-white font-black">0.02MS</span>{' '}
                <span className="text-[#a3a3a3]">DIAL LATENCY</span>
              </div>
              <div className="border-l-2 border-[#8ed500] pl-2.5">
                <span className="text-[#8ed500] font-black">32 TOPS</span>{' '}
                <span className="text-[#a3a3a3]">EDGE NPU</span>
              </div>
              <div className="border-l-2 border-[#8ed500] pl-2.5">
                <span className="text-white font-black">48 HRS</span>{' '}
                <span className="text-[#a3a3a3]">BATTERY LIFE</span>
              </div>
            </div>

            <div className="flex items-center gap-4 tabular-nums">
              <span className="text-[#a3a3a3]">ACTIVE LAYER L{5 - activeLayer}</span>
              <span className="text-[#8ed500] font-black">
                TIMELINE <span ref={telemetryPctRef}>000%</span>
              </span>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 h-[3px] bg-[#222] z-30"
          >
            <div
              ref={progressBarRef}
              className="h-full w-full bg-[#8ed500] origin-left will-change-transform"
              style={{ transform: 'scaleX(0)' }}
            />
          </div>

          {/* Primary Protagonist: KINETIC-01 Hardware Terminal */}
          <div
            ref={deviceStageRef}
            className="relative z-10 flex flex-col items-center justify-center will-change-transform"
          >
            <div
              ref={orbitalRingRef}
              aria-hidden="true"
              className="hidden md:flex items-center justify-center absolute w-[430px] h-[430px] rounded-full border border-dashed border-[#8ed500]/20 pointer-events-none will-change-transform"
            >
              <div className="w-[340px] h-[340px] rounded-full border border-[#ffffff]/[0.06]" />
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 border border-[#8ed500]/60 bg-[#141414]" />
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 border border-[#8ed500]/60 bg-[#141414]" />
            </div>

            <KineticDevice3D
              edition="stealth"
              perspective={1150}
              dialAngle={dialStep * 6}
              detentLabel={String(dialStep).padStart(2, '0')}
              onDialInteract={handleDialClick}
              layerRefs={layerRefs}
            />

            <div
              ref={deviceFooterRef}
              className="mt-5 hidden lg:flex items-center gap-3 font-mono text-[11px] text-[#b4b4b4]"
            >
              <button
                type="button"
                onClick={() => setSpecOpen(true)}
                className="px-3 py-1 bg-[#181818] border border-[#3a3a3a] hover:border-[#8ed500] text-[#8ed500] transition-colors cursor-pointer"
              >
                INSPECT SPEC SHEET
              </button>
              <span>CLICK DIAL TO STEP ({String(dialStep).padStart(2, '0')}/60)</span>
            </div>
          </div>

          {/* SHOT 01 OVERLAY */}
          <div
            ref={heroOverlayRef}
            className="absolute inset-x-0 bottom-5 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 px-4 sm:px-6 lg:px-10 pointer-events-none"
          >
            <div className="max-w-7xl mx-auto">
              <div className="lg:max-w-[540px] pointer-events-auto space-y-3.5 sm:space-y-5 bg-[#141414]/92 lg:bg-transparent p-4 sm:p-0">
                <span className="cinema-hero-enter inline-block px-2.5 py-1 bg-[#8ed500] text-[#141414] font-mono font-black text-[11px] tracking-[0.14em] uppercase">
                  KINETIC-01 / FIELD WORKSTATION
                </span>

                <h1 className="cinema-hero-enter text-3xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tight leading-[1.04] text-[#f3f3f3]">
                  TACTILE AI
                  <span className="block text-[#8ed500]">HARDWARE TERMINAL</span>
                </h1>

                <p className="cinema-hero-enter text-sm sm:text-base text-[#cccccc] leading-relaxed max-w-[46ch]">
                  Engineered by <strong className="text-white">Johannajensen</strong>. Grade-5 CNC titanium unibody, 60-step magnetic detent dial, and an air-gapped 32 TOPS local neural core.
                </p>

                <div className="cinema-hero-enter flex flex-wrap items-center gap-3">
                  <a
                    href="#preorder"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#preorder');
                    }}
                    className="px-5 py-3.5 bg-[#8ed500] text-[#141414] font-black font-mono text-xs uppercase border-2 border-[#141414] shadow-brutal-white hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <Cpu className="w-4 h-4" />
                    <span>PRE-ORDER BATCH 001</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => jumpToShotProgress(0.36)}
                    className="px-5 py-3.5 bg-[#1a1a1a] text-[#f3f3f3] font-black font-mono text-xs uppercase border-2 border-[#3a3a3a] hover:border-[#8ed500] hover:text-[#8ed500] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>EXPLODE ARCHITECTURE</span>
                    <CornerDownRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="cinema-hero-enter pt-0.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="group inline-flex items-center gap-2 font-mono text-xs text-[#b4b4b4] hover:text-[#8ed500] transition-colors cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#8ed500]" />
                    <span>{copiedEmail ? 'EMAIL COPIED TO CLIPBOARD' : authorEmail}</span>
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5 text-[#8ed500]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-[#a3a3a3] group-hover:text-[#8ed500]" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SHOT 02 OVERLAY */}
          <div
            ref={shot2PanelRef}
            className="absolute inset-x-0 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 px-4 sm:px-6 lg:px-10 pointer-events-none"
          >
            <div className="max-w-7xl mx-auto flex justify-end">
              <div className="w-full lg:w-[460px] bg-[#161616]/96 border-2 border-[#333] shadow-brutal-acid p-4 sm:p-6 space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#2b2b2b]">
                  <span className="font-mono text-xs font-black text-[#8ed500] flex items-center gap-1.5">
                    <Layers className="w-4 h-4" />
                    4-LAYER EXPLODED STACK
                  </span>
                  <span className="font-mono text-[11px] px-2 py-0.5 bg-[#8ed500] text-[#141414] font-black tabular-nums">
                    L{5 - activeLayer} FOCUS
                  </span>
                </div>

                <div className="space-y-1.5">
                  {TEARDOWN_STEPS.map((step) => {
                    const isActive = activeLayer === step.id;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => jumpToShotProgress(0.2 + (step.id - 1) * 0.1)}
                        className={`w-full text-left p-2.5 sm:p-3 transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#8ed500] text-[#141414]'
                            : 'bg-[#121212] text-[#c4c4c4] hover:bg-[#1e1e1e] hover:text-white'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] font-black">
                          <span>
                            {step.code} / {step.title}
                          </span>
                          <span className={isActive ? 'text-[#141414]' : 'text-[#8ed500]'}>
                            {step.metric}
                          </span>
                        </div>
                        {isActive && (
                          <p className="mt-1.5 text-xs font-semibold leading-relaxed">
                            {step.desc}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* SHOT 03 OVERLAY */}
          <div
            ref={shot3PanelRef}
            className="absolute inset-x-0 bottom-4 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 z-20 px-4 sm:px-6 lg:px-10 pointer-events-none"
          >
            <div className="max-w-7xl mx-auto">
              <div className="w-full lg:w-[460px] bg-[#161616]/96 border-2 border-[#8ed500] shadow-brutal-white p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between pb-2.5 border-b border-[#2c2c2c] font-mono text-xs">
                  <span className="text-[#8ed500] font-black flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    RE-ASSEMBLED BACKPLATE
                  </span>
                  <span className="text-[#b4b4b4]">180° REAR VIEW</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black uppercase text-white">
                  LASER-ETCHED TITANIUM & HARD AIR-GAP
                </h2>

                <p className="text-xs sm:text-sm text-[#cccccc] leading-relaxed">
                  All four assemblies lock seamlessly into a monolithic frame. Each Batch 001 rear chassis is serialized and laser-signed by{' '}
                  <strong className="text-[#8ed500]">Johannajensen</strong> alongside a dedicated physical kill switch that severs wireless and mic circuits at the board level.
                </p>

                <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                  <div className="p-3 bg-[#121212]">
                    <div className="text-[#a3a3a3] text-[11px]">PRIVACY SWITCH</div>
                    <div className="text-[#8ed500] font-black mt-0.5">HARD AIR-GAP</div>
                  </div>
                  <div className="p-3 bg-[#121212]">
                    <div className="text-[#a3a3a3] text-[11px]">SERIAL EDITION</div>
                    <div className="text-white font-black mt-0.5">001 TO 500</div>
                  </div>
                </div>

                <div className="pt-1 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setSpecOpen(true)}
                    className="px-4 py-2.5 bg-[#8ed500] text-[#141414] font-mono text-xs font-black uppercase cursor-pointer hover:bg-[#a4f200] transition-colors"
                  >
                    VIEW FULL SPEC SHEET
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollToSection('#playground')}
                    className="px-4 py-2.5 bg-[#121212] border border-[#3a3a3a] hover:border-[#8ed500] text-white font-mono text-xs font-bold uppercase cursor-pointer transition-colors"
                  >
                    OPEN CAD LAB
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* SHOT 04 TRANSITION */}
          <div
            ref={shutterTopRef}
            aria-hidden="true"
            className="absolute inset-0 z-40 pointer-events-none bg-[#8ed500] will-change-transform"
            style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
          />
          <div
            ref={shutterBottomRef}
            aria-hidden="true"
            className="absolute inset-0 z-40 pointer-events-none pattern-hazard-acid will-change-transform"
            style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 100%)' }}
          />
        </div>
      </section>

      <SpecModal spec={specOpen ? DEVICE_FULL_SPEC : null} onClose={() => setSpecOpen(false)} />
    </>
  );
};
