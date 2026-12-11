import React, { useRef, useState } from 'react';

interface Card3DProps {
  title?: string;
  content?: string;
  month?: string;
  date?: string | number;
  tag?: string;
  ctaText?: string;
  variant?: 'classic' | 'acid' | 'dark';
  size?: 'default' | 'lg';
  enableMouseTilt?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Card3D: React.FC<Card3DProps> = ({
  title = '3D Card',
  content = 'Precision machined hardware profile.',
  month = 'JUNE',
  date = '29',
  tag,
  ctaText = 'See More',
  variant = 'classic',
  size = 'default',
  enableMouseTilt = true,
  className = '',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isLarge = size === 'lg';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableMouseTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const deltaX = (x - centerX) / centerX;
    const deltaY = (y - centerY) / centerY;

    setRotateY(deltaX * 16);
    setRotateX(-deltaY * 16);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!enableMouseTilt || !cardRef.current || e.touches.length === 0) return;
    const touch = e.touches[0];
    const rect = cardRef.current.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const deltaX = Math.max(-1, Math.min(1, (x - centerX) / centerX));
    const deltaY = Math.max(-1, Math.min(1, (y - centerY) / centerY));

    setRotateY(deltaX * 14);
    setRotateX(-deltaY * 14);
  };

  const handleTouchStart = () => setIsHovered(true);

  const handleTouchEnd = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleMouseEnter = () => setIsHovered(true);

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  const getPatternClass = () => {
    switch (variant) {
      case 'acid':
        return 'pattern-hazard-acid';
      case 'dark':
        return 'bg-[#1a1a1a] border-[#333]';
      case 'classic':
      default:
        return 'pattern-hazard-original';
    }
  };

  const dynamicTransform =
    isHovered && enableMouseTilt
      ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
      : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';

  return (
    <div
      className={`group relative perspective-1000 select-none w-full ${
        isLarge ? 'max-w-[440px]' : 'max-w-[340px]'
      } mx-auto ${className}`}
      style={{ perspective: '1000px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div
        ref={cardRef}
        className={`relative w-full ${
          isLarge ? 'pt-[64px] sm:pt-[84px]' : 'pt-[48px] sm:pt-[52px]'
        } border-[3px] border-[#141414] preserve-3d shadow-card-floating cursor-pointer ${getPatternClass()}`}
        style={{
          transform: dynamicTransform,
          backgroundPosition: isHovered ? '-100px 100px, -100px 100px' : '0 0, 0 0',
          transition: isHovered
            ? 'transform 80ms linear, background-position 500ms ease-in-out'
            : 'transform 350ms ease-out, background-position 500ms ease-in-out',
        }}
      >
        {/* Top Tag */}
        {tag && (
          <div
            className="absolute top-3 left-3 sm:top-4 sm:left-5 max-w-[calc(100%-108px)] truncate px-2.5 py-0.5 bg-[#141414] border border-[#8ed500] text-[11px] font-mono tracking-wider text-[#8ed500] font-bold uppercase"
            style={{ transform: 'translate3d(0, 0, 60px)' }}
          >
            {tag}
          </div>
        )}

        {/* Top-Right Floating Badge Box */}
        <div
          className={`absolute ${
            isLarge
              ? 'top-[26px] right-[24px] sm:top-[34px] sm:right-[30px] h-[64px] w-[64px] sm:h-[72px] sm:w-[72px]'
              : 'top-[22px] right-[20px] sm:top-[28px] sm:right-[26px] h-[54px] w-[54px] sm:h-[60px] sm:w-[60px]'
          } bg-[#141414] border border-[#8ed500] p-2 flex flex-col items-center justify-center transition-transform duration-300 ease-out shadow-[0px_17px_10px_-10px_rgba(100,100,111,0.2)]`}
          style={{
            transform: isHovered
              ? 'translate3d(0px, 0px, 95px) scale(1.08)'
              : 'translate3d(0px, 0px, 80px)',
          }}
        >
          <span className="block text-center text-[#8ed500] text-[11px] font-bold font-mono tracking-wider leading-none mb-1">
            {month}
          </span>
          <span
            className={`block text-center text-[#8ed500] ${
              isLarge ? 'text-[22px] sm:text-[26px]' : 'text-[18px] sm:text-[20px]'
            } font-black font-mono leading-none`}
          >
            {date}
          </span>
        </div>

        {/* Acid Content Surface */}
        <div
          className={`bg-[#8ed500] ${
            isLarge ? 'p-[46px_24px_26px_24px] sm:p-[58px_30px_30px_30px]' : 'p-[40px_20px_20px_20px] sm:p-[48px_24px_24px_24px]'
          } transition-all duration-300 ease-out preserve-3d`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Card Title */}
          <div
            className={`inline-block text-[#141414] ${
              isLarge ? 'text-[24px] sm:text-[28px]' : 'text-[20px] sm:text-[22px]'
            } font-black tracking-tight transition-transform duration-300 ease-out`}
            style={{
              transform: isHovered
                ? 'translate3d(0px, 0px, 65px)'
                : 'translate3d(0px, 0px, 50px)',
            }}
          >
            {title}
          </div>

          {/* Card Content */}
          <p
            className={`mt-2.5 ${
              isLarge ? 'text-xs sm:text-sm' : 'text-xs'
            } font-bold text-[#141414] leading-relaxed transition-transform duration-300 ease-out`}
            style={{
              transform: isHovered
                ? 'translate3d(0px, 0px, 55px)'
                : 'translate3d(0px, 0px, 30px)',
            }}
          >
            {content}
          </p>

          {/* CTA Pill */}
          <div className={isLarge ? 'mt-5' : 'mt-4'}>
            <span
              className={`inline-block cursor-pointer font-black text-[11px] uppercase text-[#8ed500] bg-[#141414] ${
                isLarge ? 'px-3.5 py-2' : 'px-3 py-1.5'
              } transition-all duration-300 ease-out group-hover:bg-[#262626]`}
              style={{
                transform: isHovered
                  ? 'translate3d(0px, 0px, 70px)'
                  : 'translate3d(0px, 0px, 20px)',
              }}
            >
              {ctaText} →
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
