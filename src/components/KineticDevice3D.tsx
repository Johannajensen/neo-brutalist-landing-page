import React from 'react';

export interface KineticDeviceLayerRefs {
  root?: React.RefObject<HTMLDivElement | null>;
  base?: React.RefObject<HTMLDivElement | null>;
  pcb?: React.RefObject<HTMLDivElement | null>;
  shroud?: React.RefObject<HTMLDivElement | null>;
  dial?: React.RefObject<HTMLDivElement | null>;
  knobRing?: React.RefObject<HTMLDivElement | null>;
  callout1?: React.RefObject<HTMLDivElement | null>;
  callout2?: React.RefObject<HTMLDivElement | null>;
  callout3?: React.RefObject<HTMLDivElement | null>;
  callout4?: React.RefObject<HTMLDivElement | null>;
}

export interface KineticDevice3DProps {
  edition?: 'stealth' | 'acid';
  perspective?: number;
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  zBase?: number;
  zPcb?: number;
  zShroud?: number;
  zDial?: number;
  dialAngle?: number;
  detentLabel?: string;
  calloutOpacity?: number;
  onDialInteract?: () => void;
  className?: string;
  layerRefs?: KineticDeviceLayerRefs;
}

export const KineticDevice3D: React.FC<KineticDevice3DProps> = ({
  edition = 'stealth',
  perspective = 1100,
  rotateX = 20,
  rotateY = -18,
  rotateZ = 3,
  scale = 1,
  zBase = 0,
  zPcb = 0,
  zShroud = 0,
  zDial = 0,
  dialAngle = 0,
  detentLabel = '60',
  calloutOpacity = 0,
  onDialInteract,
  className = '',
  layerRefs,
}) => {
  const isAcid = edition === 'acid';

  return (
    <div
      className={`relative select-none flex items-center justify-center ${className}`}
      style={{ perspective: `${perspective}px` }}
    >
      {/* 三维硬件舞台根节点 */}
      <div
        ref={layerRefs?.root}
        className="relative w-[250px] h-[315px] sm:w-[296px] sm:h-[372px] preserve-3d will-change-transform"
        style={{
          transformStyle: 'preserve-3d',
          transform: `scale(${scale}) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
        }}
      >
        {/* 底部环境阴影层 */}
        <div
          aria-hidden="true"
          className="absolute inset-4 bg-[#8ed500]/15 blur-2xl pointer-events-none"
          style={{
            transform: 'translate3d(0px, 24px, -48px)',
          }}
        />

        {/* ============================================================
            LAYER 01: GRADE-5 CNC TITANIUM UNIBODY + BACKPLATE
            ============================================================ */}
        <div
          ref={layerRefs?.base}
          className="absolute inset-0 preserve-3d will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translate3d(0px, 0px, ${zBase}px)`,
          }}
        >
          {/* 钛合金主体正面（物理丝印层标 aria-hidden 区分页面 UI 文案） */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#181818] border-[3px] border-[#141414] flex flex-col justify-between p-4"
            style={{
              backfaceVisibility: 'hidden',
              boxShadow:
                'inset 0 0 0 1px rgba(255,255,255,0.08), 0 22px 45px rgba(0,0,0,0.8)',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="w-2.5 h-2.5 bg-[#0e0e0e] flex items-center justify-center">
                <span className="w-1 h-1 bg-[#8ed500]" />
              </span>
              <span className="font-mono text-[11px] tracking-widest text-[#a3a3a3] uppercase">
                TI-6AL-4V // UNIBODY
              </span>
              <span className="w-2.5 h-2.5 bg-[#0e0e0e] flex items-center justify-center">
                <span className="w-1 h-1 bg-[#8ed500]" />
              </span>
            </div>

            <div className="my-auto flex flex-col items-center gap-3">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#333] bg-[#111] flex items-center justify-center relative">
                <div className="w-16 h-16 rounded-full border border-[#8ed500]/45 bg-[#171717] flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full bg-[#8ed500]/25 border border-[#8ed500]" />
                </div>
                <span className="absolute -bottom-2.5 px-2 py-0.5 bg-[#141414] font-mono text-[11px] text-[#b4b4b4]">
                  ABEC-7
                </span>
              </div>

              <div className="w-full pt-2">
                <div className="grid grid-cols-4 gap-1.5">
                  {['K1', 'K2', 'K3', 'K4', 'K5', 'K6', 'K7', 'K8'].map((k, idx) => (
                    <div
                      key={k}
                      className={`h-8 sm:h-9 flex flex-col items-center justify-center font-mono text-[11px] font-bold ${
                        idx === 0 || idx === 7
                          ? 'bg-[#8ed500] text-[#141414]'
                          : 'bg-[#262626] text-[#d4d4d4]'
                      }`}
                    >
                      <span>{k}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-[#262626]">
              <span className="w-2.5 h-2.5 bg-[#0e0e0e]" />
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#b4b4b4]">
                <span className="px-1.5 bg-[#222] text-[#8ed500]">USB-C PD</span>
                <span className="px-1.5 bg-[#222] text-[#e5e5e5]">KILL-SW</span>
              </div>
              <span className="w-2.5 h-2.5 bg-[#0e0e0e]" />
            </div>
          </div>

          {/* 底座三维侧边墙体 */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 bottom-0 h-[18px] bg-[#2a2a2a] border-x-[3px] border-b-[3px] border-[#141414] origin-bottom"
            style={{ transform: 'rotateX(-90deg)' }}
          />
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 right-0 w-[18px] bg-[#222] border-y-[3px] border-r-[3px] border-[#141414] origin-right"
            style={{ transform: 'rotateY(90deg)' }}
          />
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-0 w-[18px] bg-[#1b1b1b] border-y-[3px] border-l-[3px] border-[#141414] origin-left"
            style={{ transform: 'rotateY(-90deg)' }}
          />

          {/* 底座背面：180° 翻转可见 Johannajensen 专属蚀刻背板 */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#121212] border-[3px] border-[#8ed500] p-4 sm:p-5 flex flex-col justify-between font-mono"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg) translateZ(18px)',
            }}
          >
            <div className="flex items-center justify-between border-b border-[#2b2b2b] pb-2">
              <span className="text-[11px] text-[#8ed500] font-black tracking-wider">
                LASER BACKPLATE
              </span>
              <span className="text-[11px] text-[#a3a3a3]">SN 001-500</span>
            </div>

            <div className="space-y-3 my-auto">
              <div className="p-3 bg-[#191919] space-y-1">
                <div className="text-[11px] text-[#a3a3a3] uppercase">ARCHITECT</div>
                <div className="text-base sm:text-lg font-black text-[#8ed500] tracking-tight">
                  JOHANNAJENSEN
                </div>
                <div className="text-[11px] text-[#d4d4d4]">Johannajensen1@gmail.com</div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2 bg-[#171717]">
                  <div className="text-[#a3a3a3]">AIR-GAP</div>
                  <div className="text-[#8ed500] font-bold mt-0.5">KILL-SW</div>
                </div>
                <div className="p-2 bg-[#171717]">
                  <div className="text-[#a3a3a3]">BUS</div>
                  <div className="text-white font-bold mt-0.5">16-PIN GPIO</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#a3a3a3] pt-2 border-t border-[#262626]">
              <span>FCC / CE / ROHS</span>
              <span className="text-[#8ed500]">TI-6AL-4V</span>
            </div>
          </div>
        </div>

        {/* ============================================================
            LAYER 02: 32 TOPS EDGE NPU PCB SUBSTRATE
            ============================================================ */}
        <div
          ref={layerRefs?.pcb}
          aria-hidden="true"
          className="absolute inset-3 bg-[#10140e] border-2 border-[#8ed500]/80 preserve-3d will-change-transform p-3.5 flex flex-col justify-between"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translate3d(0px, 0px, ${zPcb}px)`,
            boxShadow: '0 10px 30px rgba(0,0,0,0.55)',
          }}
        >
          <svg
            viewBox="0 0 240 300"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-45"
          >
            <path
              d="M24 30 H80 L105 55 H190 M24 260 H70 L95 235 H210 M120 15 V95 M120 195 V285 M15 145 H65 M175 145 H225"
              stroke="#8ed500"
              strokeWidth="1.2"
              fill="none"
            />
            <circle cx="80" cy="30" r="2.5" fill="#8ed500" />
            <circle cx="190" cy="55" r="2.5" fill="#8ed500" />
            <circle cx="95" cy="235" r="2.5" fill="#8ed500" />
            <circle cx="65" cy="145" r="2.5" fill="#8ed500" />
            <circle cx="175" cy="145" r="2.5" fill="#8ed500" />
          </svg>

          <div className="relative flex items-center justify-between font-mono text-[11px]">
            <span className="px-1.5 py-0.5 bg-[#8ed500] text-[#141414] font-black">
              PCB 4.2
            </span>
            <span className="text-[#8ed500] font-bold">16GB LPDDR5X</span>
          </div>

          <div className="relative my-auto mx-auto w-32 h-24 bg-[#161a14] border-2 border-[#8ed500] flex flex-col items-center justify-center p-2 shadow-[0_0_20px_rgba(142,213,0,0.18)]">
            <div className="text-[11px] font-mono text-[#8ed500]">EDGE NPU</div>
            <div className="text-base font-black font-mono text-white mt-0.5">32 TOPS</div>
          </div>

          <div className="relative flex items-center justify-between font-mono text-[11px] text-[#8ed500]">
            <span>0.02MS IRQ</span>
            <span>OPTICAL BUS</span>
          </div>
        </div>

        {/* ============================================================
            LAYER 03: ACID POLYCARBONATE / STEALTH HAZARD SHROUD
            ============================================================ */}
        <div
          ref={layerRefs?.shroud}
          className={`absolute inset-0 border-[3px] border-[#141414] preserve-3d will-change-transform flex flex-col justify-between overflow-hidden ${
            isAcid ? 'pattern-hazard-acid' : 'pattern-hazard-original'
          }`}
          style={{
            transformStyle: 'preserve-3d',
            transform: `translate3d(0px, 0px, ${zShroud}px)`,
          }}
        >
          <div className="p-3.5 sm:p-4 flex items-start justify-between">
            <span className="px-2 py-0.5 bg-[#141414] font-mono text-[11px] font-black text-[#8ed500] uppercase">
              {isAcid ? 'ACID VOLT' : 'BATCH 001'}
            </span>
            <div className="px-2 py-1 bg-[#141414] text-center font-mono">
              <div className="text-[11px] font-black text-[#8ed500] leading-none">K-01</div>
            </div>
          </div>

          <div className="mt-auto bg-[#8ed500] border-t-[3px] border-[#141414] p-4 sm:p-5 text-[#141414]">
            <div className="flex items-center justify-between font-mono text-[11px] font-black uppercase">
              <span>TACTILE TERMINAL</span>
              <span>JJ LAB</span>
            </div>
            <div className="mt-1.5 text-xl sm:text-2xl font-black tracking-tight leading-none">
              TACTILE CORE
            </div>
            <p className="mt-2 text-xs font-bold leading-snug text-[#141414]">
              CNC titanium chassis, 60-step magnetic dial and local 32 TOPS NPU.
            </p>
          </div>
        </div>

        {/* ============================================================
            LAYER 04: 60-STEP MAGNETIC HAPTIC DIAL (INTERACTIVE KNOB)
            ============================================================ */}
        <div
          ref={layerRefs?.dial}
          className="absolute inset-0 pointer-events-none preserve-3d flex items-center justify-center will-change-transform"
          style={{
            transformStyle: 'preserve-3d',
            transform: `translate3d(0px, -32px, ${zDial + 26}px)`,
          }}
        >
          <button
            type="button"
            onClick={onDialInteract}
            title="Click to step magnetic haptic dial"
            aria-label="Rotate magnetic haptic dial"
            className="pointer-events-auto group relative w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#141414] border-[3px] border-[#8ed500] shadow-[0_14px_28px_rgba(0,0,0,0.65)] flex items-center justify-center cursor-pointer transition-transform duration-150 active:scale-95"
          >
            <div
              ref={layerRefs?.knobRing}
              className="absolute inset-1.5 rounded-full border border-dashed border-[#8ed500]/80 transition-transform duration-200 ease-out"
              style={{ transform: `rotate(${dialAngle}deg)` }}
            >
              <span className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-4 bg-[#8ed500]" />
            </div>

            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1e1e1e] border-2 border-[#404040] group-hover:border-[#8ed500] flex flex-col items-center justify-center transition-colors">
              <span className="font-mono text-xs font-black text-[#8ed500] leading-none tabular-nums">
                {detentLabel}
              </span>
              <span className="font-mono text-[11px] text-[#b4b4b4] leading-none mt-1">
                STEP
              </span>
            </div>
          </button>
        </div>

        {/* ============================================================
            EXPLODED VIEW ENGINEERING CALLOUTS
            ============================================================ */}
        <div
          ref={layerRefs?.callout1}
          aria-hidden="true"
          className="hidden md:flex items-center gap-2 font-mono text-[11px] absolute -right-44 top-10 pointer-events-none will-change-[transform,opacity]"
          style={{
            opacity: calloutOpacity,
            transform: `translate3d(0px, 0px, ${zDial + 28}px)`,
          }}
        >
          <span className="w-10 h-[1px] bg-[#8ed500]" />
          <span className="px-2 py-0.5 bg-[#141414] border border-[#8ed500] text-[#8ed500] font-bold whitespace-nowrap">
            L4 / 60-STEP DIAL
          </span>
        </div>

        <div
          ref={layerRefs?.callout2}
          aria-hidden="true"
          className="hidden md:flex items-center gap-2 font-mono text-[11px] absolute -left-44 top-28 pointer-events-none will-change-[transform,opacity]"
          style={{
            opacity: calloutOpacity,
            transform: `translate3d(0px, 0px, ${zShroud}px)`,
          }}
        >
          <span className="px-2 py-0.5 bg-[#141414] border border-[#f3f3f3] text-[#f3f3f3] font-bold whitespace-nowrap">
            L3 / ACID SHROUD
          </span>
          <span className="w-10 h-[1px] bg-[#f3f3f3]" />
        </div>

        <div
          ref={layerRefs?.callout3}
          aria-hidden="true"
          className="hidden md:flex items-center gap-2 font-mono text-[11px] absolute -right-44 bottom-28 pointer-events-none will-change-[transform,opacity]"
          style={{
            opacity: calloutOpacity,
            transform: `translate3d(0px, 0px, ${zPcb}px)`,
          }}
        >
          <span className="w-10 h-[1px] bg-[#8ed500]" />
          <span className="px-2 py-0.5 bg-[#141414] border border-[#8ed500] text-[#8ed500] font-bold whitespace-nowrap">
            L2 / 32T NPU PCB
          </span>
        </div>

        <div
          ref={layerRefs?.callout4}
          aria-hidden="true"
          className="hidden md:flex items-center gap-2 font-mono text-[11px] absolute -left-44 bottom-12 pointer-events-none will-change-[transform,opacity]"
          style={{
            opacity: calloutOpacity,
            transform: `translate3d(0px, 0px, ${zBase}px)`,
          }}
        >
          <span className="px-2 py-0.5 bg-[#141414] border border-[#a3a3a3] text-[#e5e5e5] font-bold whitespace-nowrap">
            L1 / TI-6AL-4V BASE
          </span>
          <span className="w-10 h-[1px] bg-[#a3a3a3]" />
        </div>
      </div>
    </div>
  );
};
