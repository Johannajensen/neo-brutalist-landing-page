import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sliders, Copy, Check, RotateCcw, Lock, Unlock, Move, Layers, CreditCard } from 'lucide-react';
import { KineticDevice3D } from './KineticDevice3D';
import { copyToClipboard } from '../utils/scroll';

gsap.registerPlugin(ScrollTrigger);

export const InteractivePlayground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardViewerRef = useRef<HTMLDivElement>(null);
  const dragOriginRef = useRef<{ x: number; y: number; rotX: number; rotY: number } | null>(null);

  const [viewMode, setViewMode] = useState<'device' | 'card'>('device');
  const [perspective, setPerspective] = useState(1000);
  const [rotateX, setRotateX] = useState(28);
  const [rotateY, setRotateY] = useState(-22);
  const [zLayer4, setZLayer4] = useState(110);
  const [zLayer3, setZLayer3] = useState(65);
  const [zLayer2, setZLayer2] = useState(26);
  const [zLayer1, setZLayer1] = useState(-22);
  const [dialStep, setDialStep] = useState(12);
  const [edition, setEdition] = useState<'stealth' | 'acid'>('stealth');
  const [copied, setCopied] = useState(false);
  const [poseLocked, setPoseLocked] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardViewerRef.current, {
        scale: 0.94,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const resetParams = () => {
    setPoseLocked(false);
    setPerspective(1000);
    setRotateX(viewMode === 'device' ? 28 : 16);
    setRotateY(viewMode === 'device' ? -22 : 20);
    setZLayer4(110);
    setZLayer3(65);
    setZLayer2(26);
    setZLayer1(-22);
    setDialStep(12);
    setEdition('stealth');
  };

  const copyCAD = async () => {
    const configSnippet = `// KINETIC-01 CAD EXPLODED VIEW CONFIGURATION
// Architect: Johannajensen (Johannajensen1@gmail.com)
const k01Spec = {
  view_mode: "${viewMode}",
  perspective_field: "${perspective}px",
  pitch_angle: "${rotateX}deg",
  yaw_angle: "${rotateY}deg",
  explosion_layers: {
    layer_4_top: "${zLayer4}px",
    layer_3_shroud: "${zLayer3}px",
    layer_2_substrate: "${zLayer2}px",
    layer_1_chassis: "${zLayer1}px"
  },
  housing_edition: "${edition === 'stealth' ? 'STEALTH_TITANIUM' : 'ACID_VOLT_LIMITED'}"
};`;
    const ok = await copyToClipboard(configSnippet);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (poseLocked) return;
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragOriginRef.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rotateX,
      rotY: rotateY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOriginRef.current || poseLocked) return;
    const dx = e.clientX - dragOriginRef.current.x;
    const dy = e.clientY - dragOriginRef.current.y;
    const maxYaw = viewMode === 'device' ? 180 : 60;
    const nextY = Math.round(Math.max(-maxYaw, Math.min(maxYaw, dragOriginRef.current.rotY + dx * 0.45)));
    const nextX = Math.round(Math.max(-65, Math.min(65, dragOriginRef.current.rotX - dy * 0.45)));
    setRotateY(nextY);
    setRotateX(nextX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  return (
    <section
      id="playground"
      ref={containerRef}
      className="relative py-24 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#141414] border-b-2 border-[#262626] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header + View Switcher */}
        <div className="mb-12 sm:mb-16 pb-6 border-b-2 border-[#262626] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase text-white tracking-tight">
              HARDWARE <span className="text-[#8ed500]">CAD EXPLODER</span>
            </h2>
            <p className="font-mono text-sm text-[#c4c4c4] mt-3 max-w-[65ch] leading-relaxed">
              Toggle between the 4-layer CNC hardware assembly and the classic 3D module card. Drag directly on the stage to orbit or scrub Z-stack air gaps below.
            </p>
          </div>

          <div className="inline-flex bg-[#181818] p-1 border border-[#333] self-start lg:self-auto">
            <button
              type="button"
              onClick={() => {
                setViewMode('device');
                if (!poseLocked) {
                  setRotateX(28);
                  setRotateY(-22);
                }
              }}
              className={`px-3.5 py-2 font-mono text-xs font-black uppercase flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'device'
                  ? 'bg-[#8ed500] text-[#141414]'
                  : 'text-[#b4b4b4] hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>4-LAYER HARDWARE</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('card');
                if (!poseLocked) {
                  setRotateX(16);
                  setRotateY(20);
                }
              }}
              className={`px-3.5 py-2 font-mono text-xs font-black uppercase flex items-center gap-1.5 transition-colors cursor-pointer ${
                viewMode === 'card'
                  ? 'bg-[#8ed500] text-[#141414]'
                  : 'text-[#b4b4b4] hover:text-white'
              }`}
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>CLASSIC 3D CARD</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Calibration Matrix */}
          <div className="lg:col-span-5 p-5 sm:p-7 bg-[#181818] border-2 border-[#333] shadow-brutal-acid space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#2a2a2a]">
              <span className="font-mono text-xs font-black text-[#8ed500] flex items-center gap-2">
                <Sliders className="w-4 h-4" />
                CAD CALIBRATION MATRIX
              </span>
              <button
                type="button"
                onClick={resetParams}
                className="font-mono text-[11px] text-[#c4c4c4] hover:text-[#8ed500] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                RESET POSE
              </button>
            </div>

            <div>
              <span className="font-mono text-xs font-bold text-white block mb-2 uppercase">
                HOUSING EDITION
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setEdition('stealth')}
                  className={`py-2.5 px-2.5 sm:px-3 font-mono text-xs font-bold transition-colors cursor-pointer leading-snug ${
                    edition === 'stealth'
                      ? 'bg-[#8ed500] text-[#141414]'
                      : 'bg-[#121212] text-[#d4d4d4] hover:bg-[#222]'
                  }`}
                >
                  <span className="block">TITANIUM STEALTH</span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      edition === 'stealth' ? 'text-[#141414]' : 'text-[#a3a3a3]'
                    }`}
                  >
                    Machined Obsidian
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setEdition('acid')}
                  className={`py-2.5 px-2.5 sm:px-3 font-mono text-xs font-bold transition-colors cursor-pointer leading-snug ${
                    edition === 'acid'
                      ? 'bg-[#8ed500] text-[#141414]'
                      : 'bg-[#121212] text-[#d4d4d4] hover:bg-[#222]'
                  }`}
                >
                  <span className="block">ACID VOLT DROP</span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      edition === 'acid' ? 'text-[#141414]' : 'text-[#a3a3a3]'
                    }`}
                  >
                    Limited Polycarb
                  </span>
                </button>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-mono text-xs text-white mb-2">
                <span>CAMERA PERSPECTIVE</span>
                <span className="text-[#8ed500] font-bold tabular-nums">{perspective}px</span>
              </div>
              <input
                type="range"
                aria-label="Camera perspective distance"
                min="500"
                max="2000"
                step="50"
                disabled={poseLocked}
                value={perspective}
                onChange={(e) => setPerspective(Number(e.target.value))}
                className="brutal-range"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between font-mono text-xs text-white mb-2">
                  <span>PITCH X</span>
                  <span className="text-[#8ed500] font-bold tabular-nums">{rotateX}°</span>
                </div>
                <input
                  type="range"
                  aria-label="Pitch angle X"
                  min="-65"
                  max="65"
                  disabled={poseLocked}
                  value={rotateX}
                  onChange={(e) => setRotateX(Number(e.target.value))}
                  className="brutal-range"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono text-xs text-white mb-2">
                  <span>YAW Y</span>
                  <span className="text-[#8ed500] font-bold tabular-nums">{rotateY}°</span>
                </div>
                <input
                  type="range"
                  aria-label="Yaw angle Y"
                  min="-180"
                  max="180"
                  disabled={poseLocked}
                  value={rotateY}
                  onChange={(e) => setRotateY(Number(e.target.value))}
                  className="brutal-range"
                />
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#2a2a2a]">
              <span className="font-mono text-[11px] text-[#a3a3a3] block uppercase">
                EXPLODED Z-STACK CLEARANCE
              </span>

              <div>
                <div className="flex justify-between font-mono text-[11px] text-white mb-1.5">
                  <span>{viewMode === 'device' ? 'L4 / MAGNETIC DIAL' : 'Z-LAYER / DATE BADGE'}</span>
                  <span className="text-[#8ed500] font-bold tabular-nums">+{zLayer4}px</span>
                </div>
                <input
                  type="range"
                  aria-label="Layer 4 Z offset"
                  min="0"
                  max="160"
                  disabled={poseLocked}
                  value={zLayer4}
                  onChange={(e) => setZLayer4(Number(e.target.value))}
                  className="brutal-range"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono text-[11px] text-white mb-1.5">
                  <span>{viewMode === 'device' ? 'L3 / ACID SHROUD' : 'Z-LAYER / CARD TITLE'}</span>
                  <span className="text-[#8ed500] font-bold tabular-nums">+{zLayer3}px</span>
                </div>
                <input
                  type="range"
                  aria-label="Layer 3 Z offset"
                  min="0"
                  max="120"
                  disabled={poseLocked}
                  value={zLayer3}
                  onChange={(e) => setZLayer3(Number(e.target.value))}
                  className="brutal-range"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono text-[11px] text-white mb-1.5">
                  <span>{viewMode === 'device' ? 'L2 / 32T NPU PCB' : 'Z-LAYER / CARD COPY'}</span>
                  <span className="text-[#8ed500] font-bold tabular-nums">+{zLayer2}px</span>
                </div>
                <input
                  type="range"
                  aria-label="Layer 2 Z offset"
                  min="0"
                  max="80"
                  disabled={poseLocked}
                  value={zLayer2}
                  onChange={(e) => setZLayer2(Number(e.target.value))}
                  className="brutal-range"
                />
              </div>

              <div>
                <div className="flex justify-between font-mono text-[11px] text-white mb-1.5">
                  <span>{viewMode === 'device' ? 'L1 / TITANIUM CHASSIS' : 'Z-LAYER / CTA BUTTON'}</span>
                  <span className="text-[#8ed500] font-bold tabular-nums">{zLayer1}px</span>
                </div>
                <input
                  type="range"
                  aria-label="Layer 1 Z offset"
                  min="-60"
                  max="80"
                  disabled={poseLocked}
                  value={zLayer1}
                  onChange={(e) => setZLayer1(Number(e.target.value))}
                  className="brutal-range"
                />
              </div>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPoseLocked((prev) => !prev)}
                className={`py-3 font-mono text-xs font-black uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  poseLocked
                    ? 'bg-[#8ed500] text-[#141414]'
                    : 'bg-[#121212] text-white hover:bg-[#222]'
                }`}
              >
                {poseLocked ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                <span>{poseLocked ? 'UNLOCK POSE' : 'LOCK POSE'}</span>
              </button>

              <button
                type="button"
                onClick={copyCAD}
                className="py-3 bg-[#141414] hover:bg-[#8ed500] hover:text-[#141414] text-[#8ed500] font-mono text-xs font-black uppercase border-2 border-[#8ed500] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'COPIED SPEC' : 'EXPORT CAD'}</span>
              </button>
            </div>
          </div>

          {/* Right Live 3D Stage */}
          <div
            ref={cardViewerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`lg:col-span-7 flex flex-col items-center justify-between min-h-[500px] sm:min-h-[580px] p-5 sm:p-8 bg-[#101010] border-2 border-dashed ${
              poseLocked ? 'border-[#8ed500]' : 'border-[#333]'
            } relative will-change-transform overflow-hidden select-none ${
              poseLocked ? 'cursor-default' : isDragging ? 'cursor-grabbing' : 'cursor-grab'
            } touch-none`}
          >
            <div className="w-full flex items-center justify-between font-mono text-[11px] text-[#a3a3a3] z-10">
              <span>
                {viewMode === 'device'
                  ? 'LIVE HARDWARE CAD // 4-LAYER ASSEMBLY'
                  : 'CLASSIC 3D CARD // Z-AXIS EXPLOSION'}
              </span>
              <span className="flex items-center gap-1.5 text-[#8ed500]">
                {poseLocked ? <Lock className="w-3.5 h-3.5" /> : <Move className="w-3.5 h-3.5" />}
                {poseLocked ? 'POSE LOCKED' : 'DRAG TO ORBIT'}
              </span>
            </div>

            {viewMode === 'device' ? (
              <div className="my-auto py-10 sm:py-12 scale-[0.76] sm:scale-[0.82]">
                <KineticDevice3D
                  edition={edition}
                  perspective={perspective}
                  rotateX={rotateX}
                  rotateY={rotateY}
                  rotateZ={-4}
                  zBase={zLayer1}
                  zPcb={zLayer2}
                  zShroud={zLayer3}
                  zDial={zLayer4}
                  dialAngle={dialStep * 6}
                  detentLabel={String(dialStep).padStart(2, '0')}
                  calloutOpacity={zLayer4 > 55 ? 1 : 0}
                  onDialInteract={() => setDialStep((prev) => (prev + 6) % 60)}
                />
              </div>
            ) : (
              <div
                className="my-auto w-full max-w-[330px] sm:max-w-[380px] py-10 select-none"
                style={{ perspective: `${perspective}px` }}
              >
                <div
                  className={`w-full pt-[60px] border-[3px] border-[#141414] preserve-3d shadow-card-floating relative ${
                    edition === 'acid' ? 'pattern-hazard-acid' : 'pattern-hazard-original'
                  }`}
                  style={{
                    transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                    transformStyle: 'preserve-3d',
                    transition: isDragging ? 'none' : 'transform 160ms ease-out',
                  }}
                >
                  <div
                    className="absolute top-[28px] right-[26px] h-[64px] w-[64px] bg-[#141414] border border-[#8ed500] p-2 flex flex-col items-center justify-center shadow-[0px_17px_10px_-10px_rgba(100,100,111,0.2)] transition-transform duration-200"
                    style={{ transform: `translate3d(0px, 0px, ${zLayer4}px)` }}
                  >
                    <span className="block text-center text-[#8ed500] text-[11px] font-bold font-mono leading-none mb-1">
                      JUNE
                    </span>
                    <span className="block text-center text-[#8ed500] text-[22px] font-black font-mono leading-none">
                      29
                    </span>
                  </div>

                  <div
                    className="bg-[#8ed500] p-[52px_28px_28px_28px] preserve-3d"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      className="inline-block text-[#141414] text-[26px] sm:text-[28px] font-black tracking-tight transition-transform duration-200"
                      style={{ transform: `translate3d(0px, 0px, ${zLayer3}px)` }}
                    >
                      K-01 CORE
                    </div>

                    <p
                      className="mt-2.5 text-xs sm:text-sm font-bold text-[#141414] leading-relaxed transition-transform duration-200"
                      style={{ transform: `translate3d(0px, 0px, ${zLayer2}px)` }}
                    >
                      CNC Titanium chassis, magnetic haptic dial with 60 steps feedback & local 32TOPS AI neural engine.
                    </p>

                    <div className="mt-5">
                      <span
                        className="inline-block font-black text-[11px] uppercase text-[#8ed500] bg-[#141414] px-3.5 py-2 transition-transform duration-200"
                        style={{ transform: `translate3d(0px, 0px, ${Math.max(0, zLayer1)}px)` }}
                      >
                        FULL SPEC SHEET →
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="w-full flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#a3a3a3] z-10">
              <span>
                {viewMode === 'device'
                  ? 'TIP: ROTATE YAW TO ±180° TO INSPECT REAR LASER BACKPLATE'
                  : 'CLASSIC 3D CARD MULTI-Z LAYER EXPLODED PREVIEW'}
              </span>
              <span className="text-[#8ed500] tabular-nums">
                {viewMode === 'device'
                  ? `DETENT ${String(dialStep).padStart(2, '0')}/60`
                  : `Z-PEAK +${zLayer4}PX`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
