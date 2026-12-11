import React, { useState, useEffect } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ShoppingBag, Mail, Copy, Check, Menu, X } from 'lucide-react';
import { copyToClipboard, formatLocalTimeWithOffset, scrollToSection } from '../utils/scroll';

const NAV_ITEMS = [
  { id: 'hero', href: '#hero', label: '[01] // OVERVIEW', mobileLabel: '[01] // OVERVIEW & CINEMA' },
  { id: 'features', href: '#features', label: '[02] // TEARDOWN', mobileLabel: '[02] // 4-LAYER TEARDOWN' },
  { id: 'showcase', href: '#showcase', label: '[03] // USE MODES', mobileLabel: '[03] // OPERATING MODES' },
  { id: 'playground', href: '#playground', label: '[04] // CAD LAB', mobileLabel: '[04] // 3D CAD LAB' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState(() => formatLocalTimeWithOffset());
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const authorEmail = 'Johannajensen1@gmail.com';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const cinemaTrigger = ScrollTrigger.getById('one-take-cinema');
      if (cinemaTrigger && cinemaTrigger.isActive) {
        setActiveSection(
          cinemaTrigger.progress >= 0.16 && cinemaTrigger.progress < 0.85 ? 'features' : 'hero'
        );
        return;
      }

      const probeY = window.innerHeight * 0.35;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const id = NAV_ITEMS[i].id;
        if (id === 'features') continue;
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const timer = setInterval(() => {
      setCurrentTime(formatLocalTimeWithOffset());
    }, 1000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(authorEmail);
    if (ok) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center transition-colors duration-300 border-b ${
          scrolled
            ? 'bg-[#141414]/95 backdrop-blur-md border-[#8ed500]/40 shadow-lg'
            : 'bg-[#141414] border-[#262626]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-4">
          {/* LOGO & Author Tag */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2 group whitespace-nowrap"
            >
              <div className="w-8 h-8 bg-[#8ed500] border-2 border-[#141414] flex items-center justify-center font-black text-[#141414] text-lg transform group-hover:rotate-12 transition-transform duration-300">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-mono font-black text-sm tracking-wider text-[#f3f3f3] group-hover:text-[#8ed500] transition-colors leading-tight">
                  KINETIC<span className="text-[#8ed500]">-01</span>
                </span>
                <span className="text-[11px] font-mono text-[#8ed500] tracking-wider uppercase font-bold leading-none mt-0.5">
                  BY JJ
                </span>
              </div>
            </a>

            {/* Author Contact Pill (Wide Desktop Only) */}
            <div className="hidden xl:flex items-center gap-2 pl-4 border-l border-[#333]">
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Click to copy author email"
                className="group flex items-center gap-1.5 px-2.5 py-1 bg-[#1a1a1a] hover:bg-[#8ed500] hover:text-[#141414] border border-[#333] hover:border-[#8ed500] text-[11px] font-mono text-[#c4c4c4] transition-all cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-[#8ed500] group-hover:text-[#141414] transition-colors" />
                <span>{copiedEmail ? 'COPIED EMAIL' : authorEmail}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#8ed500] group-hover:text-[#141414] transition-colors" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#999] group-hover:text-[#141414] transition-colors" />
                )}
              </button>
            </div>
          </div>

          {/* Center Nav Links (Desktop >= 1024px) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 font-mono text-xs font-bold uppercase tracking-wider"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`whitespace-nowrap transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#8ed500] after:transition-all ${
                    isActive
                      ? 'text-[#8ed500] after:w-full'
                      : 'text-[#a3a3a3] hover:text-[#8ed500] after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTA & Mobile/Tablet Hamburger Button */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="hidden xl:block text-right font-mono text-[11px] text-[#a3a3a3] whitespace-nowrap leading-tight">
              <div className="tabular-nums">{currentTime}</div>
              <div className="text-[#8ed500]">NODE // ONLINE</div>
            </div>

            <a
              href="#preorder"
              onClick={(e) => handleNavClick(e, '#preorder')}
              className="hidden sm:inline-flex group relative items-center gap-1.5 px-3 sm:px-4 py-2 bg-[#8ed500] text-[#141414] font-black text-xs font-mono uppercase border-2 border-[#8ed500] shadow-[3px_3px_0px_#f3f3f3] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all duration-200 whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>PRE-ORDER</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:rotate-45 transition-transform" />
            </a>

            {/* Mobile & Tablet Hamburger Toggle Button (< 1024px) */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 bg-[#1a1a1a] border border-[#333] text-[#8ed500] hover:bg-[#8ed500] hover:text-[#141414] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile & Tablet Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 bg-[#141414]/98 backdrop-blur-xl border-t border-[#333] flex flex-col justify-between p-6 overflow-y-auto lg:hidden">
          <nav aria-label="Mobile navigation" className="space-y-3 pt-2 font-mono text-base font-black uppercase tracking-wider">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block p-3.5 border transition-colors ${
                    isActive
                      ? 'border-[#8ed500] bg-[#8ed500]/10 text-[#8ed500]'
                      : 'border-[#2a2a2a] hover:border-[#8ed500] bg-[#1a1a1a] text-white hover:text-[#8ed500]'
                  }`}
                >
                  {item.mobileLabel}
                </a>
              );
            })}
          </nav>

          <div className="space-y-3 pt-6 border-t border-[#2a2a2a]">
            <a
              href="#preorder"
              onClick={(e) => handleNavClick(e, '#preorder')}
              className="w-full py-3.5 bg-[#8ed500] text-[#141414] font-black font-mono text-center text-sm uppercase border-2 border-[#141414] shadow-brutal-white flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>PRE-ORDER BATCH 001 ($299)</span>
            </a>

            <div className="p-3 bg-[#181818] border border-[#2a2a2a] flex items-center justify-between text-xs font-mono text-[#c4c4c4]">
              <span>ARCHITECT: Johannajensen</span>
              <a href={`mailto:${authorEmail}`} className="text-[#8ed500] underline">
                EMAIL ME
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
