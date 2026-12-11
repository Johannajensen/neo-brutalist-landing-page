import React, { useEffect, useState } from 'react';
import { X, Cpu, Check, ShoppingBag, ArrowRight, Terminal } from 'lucide-react';
import { scrollToSection } from '../utils/scroll';

export interface HardwareSpecDetail {
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: { label: string; value: string }[];
  highlights: string[];
}

interface SpecModalProps {
  spec: HardwareSpecDetail | null;
  onClose: () => void;
}

export const SpecModal: React.FC<SpecModalProps> = ({ spec, onClose }) => {
  useEffect(() => {
    if (!spec) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [spec, onClose]);

  if (!spec) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="spec-modal-title"
    >
      <div
        className="w-full max-w-xl bg-[#141414] border-[3px] border-[#8ed500] shadow-[8px_8px_0px_#8ed500] text-[#f3f3f3] font-mono overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#8ed500] text-[#141414] px-4 py-3 flex items-center justify-between border-b-[3px] border-[#141414]">
          <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wider">
            <Terminal className="w-4 h-4" />
            <span>{spec.code} // TECHNICAL SPEC SHEET</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specification modal"
            className="p-1 bg-[#141414] text-[#8ed500] hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <div>
            <div className="text-[11px] text-[#8ed500] uppercase tracking-widest mb-1">
              {spec.subtitle}
            </div>
            <h3 id="spec-modal-title" className="text-2xl sm:text-3xl font-black uppercase text-white">
              {spec.title}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#c4c4c4] font-sans leading-relaxed">
              {spec.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {spec.specs.map((item, idx) => (
              <div key={idx} className="p-3 bg-[#1a1a1a]">
                <div className="text-[11px] text-[#a3a3a3] uppercase">{item.label}</div>
                <div className="text-xs sm:text-sm font-black text-[#8ed500] mt-0.5">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2">
            <div className="text-[11px] text-[#a3a3a3] uppercase tracking-wider">
              ENGINEERING HIGHLIGHTS
            </div>
            <div className="flex flex-wrap gap-2">
              {spec.highlights.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 bg-[#1b1b1b] text-[11px] text-[#f3f3f3] uppercase"
                >
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-[#262626] flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                scrollToSection('#playground');
              }}
              className="flex-1 py-3 px-4 bg-[#1a1a1a] hover:bg-[#242424] border-2 border-[#8ed500] text-[#8ed500] text-xs font-black uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Cpu className="w-4 h-4" />
              <span>INSPECT IN 3D CAD LAB</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                scrollToSection('#preorder');
              }}
              className="flex-1 py-3 px-4 bg-[#8ed500] hover:bg-[#a4f200] text-[#141414] border-2 border-[#141414] text-xs font-black uppercase flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <span>RESERVE BATCH 001</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PreOrderModalProps {
  open: boolean;
  onClose: () => void;
  authorEmail: string;
}

export const PreOrderModal: React.FC<PreOrderModalProps> = ({ open, onClose, authorEmail }) => {
  const [edition, setEdition] = useState<'STEALTH' | 'ACID'>('STEALTH');
  const [email, setEmail] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg('Please enter a valid dispatch email address');
      return;
    }
    setErrorMsg('');
    const serial = `K01-${edition === 'STEALTH' ? 'ST' : 'AC'}-${String(
      Math.floor(100 + Math.random() * 400)
    )}`;
    setSubmittedCode(serial);
  };

  const resetAndClose = () => {
    setSubmittedCode(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={resetAndClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="preorder-modal-title"
    >
      <div
        className="w-full max-w-lg bg-[#141414] border-[3px] border-[#8ed500] shadow-[8px_8px_0px_#8ed500] text-[#f3f3f3] font-mono overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#8ed500] text-[#141414] px-4 py-3 flex items-center justify-between border-b-[3px] border-[#141414]">
          <div className="flex items-center gap-2 font-black text-xs uppercase tracking-wider">
            <ShoppingBag className="w-4 h-4" />
            <span>KINETIC-01 // BATCH 001 RESERVATION</span>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close reservation modal"
            className="p-1 bg-[#141414] text-[#8ed500] hover:bg-white hover:text-[#141414] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submittedCode ? (
          <div className="p-6 space-y-5">
            <div className="p-4 bg-[#8ed500]/10 border-2 border-[#8ed500] space-y-2">
              <div className="flex items-center gap-2 text-[#8ed500] font-black text-sm">
                <Check className="w-5 h-5" />
                <span>RESERVATION SLOT LOCKED</span>
              </div>
              <p className="text-xs text-[#d4d4d4] font-sans leading-relaxed">
                Your Batch 001 priority allocation is registered. Confirmation and machining telemetry updates will be dispatched to <strong className="text-white">{email}</strong>.
              </p>
              <div className="pt-2 border-t border-[#8ed500]/30 flex items-center justify-between text-xs">
                <span className="text-[#a3a3a3]">SERIAL ALLOCATION:</span>
                <span className="text-[#8ed500] font-black">{submittedCode}</span>
              </div>
            </div>

            <div className="text-[11px] text-[#a3a3a3] flex flex-wrap items-center justify-between gap-2">
              <span>ARCHITECT CONTACT:</span>
              <a href={`mailto:${authorEmail}`} className="text-[#8ed500] underline">
                {authorEmail}
              </a>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full py-3 bg-[#8ed500] text-[#141414] font-black text-xs uppercase border-2 border-[#141414] cursor-pointer hover:bg-[#a4f200] transition-colors"
            >
              DONE // RETURN TO TERMINAL
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-5">
            <div>
              <h3 id="preorder-modal-title" className="text-xl font-black uppercase text-white">
                ALLOCATE BATCH 001 UNIT ($299)
              </h3>
              <p className="mt-1 text-xs text-[#b4b4b4] font-sans leading-relaxed">
                Limited global run of 500 laser-numbered instruments, including three machined dial caps and lifetime open firmware OTA.
              </p>
            </div>

            <div>
              <label className="block text-[11px] text-[#8ed500] font-bold uppercase mb-2">
                SELECT CHASSIS EDITION
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setEdition('STEALTH')}
                  className={`p-3 text-left transition-colors cursor-pointer ${
                    edition === 'STEALTH'
                      ? 'bg-[#8ed500] text-[#141414] font-black'
                      : 'bg-[#1a1a1a] text-[#d4d4d4] hover:bg-[#222]'
                  }`}
                >
                  <div className="text-xs font-black">TITANIUM STEALTH</div>
                  <div className={`text-[11px] mt-0.5 ${edition === 'STEALTH' ? 'text-[#141414]' : 'text-[#a3a3a3]'}`}>
                    Anodized Obsidian + White
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setEdition('ACID')}
                  className={`p-3 text-left transition-colors cursor-pointer ${
                    edition === 'ACID'
                      ? 'bg-[#8ed500] text-[#141414] font-black'
                      : 'bg-[#1a1a1a] text-[#d4d4d4] hover:bg-[#222]'
                  }`}
                >
                  <div className="text-xs font-black">ACID VOLT DROP</div>
                  <div className={`text-[11px] mt-0.5 ${edition === 'ACID' ? 'text-[#141414]' : 'text-[#a3a3a3]'}`}>
                    Translucent Polycarbonate
                  </div>
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="preorder-email" className="block text-[11px] text-[#8ed500] font-bold uppercase mb-2">
                YOUR DISPATCH EMAIL
              </label>
              <input
                id="preorder-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="architect@domain.com"
                className="w-full px-3 py-2.5 bg-[#1a1a1a] border-2 border-[#333] focus:border-[#8ed500] outline-none text-base sm:text-sm text-white placeholder:text-[#888]"
                required
              />
              {errorMsg && <p className="mt-1.5 text-[11px] text-red-400">{errorMsg}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#8ed500] hover:bg-[#a4f200] text-[#141414] font-black text-xs uppercase border-2 border-[#141414] shadow-[4px_4px_0px_#f3f3f3] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all cursor-pointer"
            >
              CONFIRM RESERVATION / $299 USD
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
