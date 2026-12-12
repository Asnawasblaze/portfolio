import React, { useState, useEffect } from 'react';
import ScrambleText from './ScrambleText';
import BatAnimation from './BatAnimation';

interface HeaderProps {
  onMenuClick: () => void;
  onOpenCv: () => void;
}

const NAV_ITEMS = [
  { label: 'SUMMARY', href: '#story' },
  { label: 'EXPERIENCE', href: '#career' },
  { label: 'PROJECTS', href: '#protocol' },
  { label: 'SKILLS', href: '#journal' },
  { label: 'CERTIFICATES', href: '#certifications' },
];

const Header: React.FC<HeaderProps> = ({ onMenuClick, onOpenCv }) => {
  const [isDarkBg, setIsDarkBg] = useState(false);

  useEffect(() => {
    const updateThemeFromScroll = () => {
      const probeY = 48;
      const sections = document.querySelectorAll<HTMLElement>('section[data-theme]');
      let matchedTheme: string | null = null;

      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          matchedTheme = sec.dataset.theme ?? null;
        }
      });

      if (matchedTheme) {
        setIsDarkBg(matchedTheme === 'dark');
      }
    };

    updateThemeFromScroll();
    window.addEventListener('scroll', updateThemeFromScroll, { passive: true });
    window.addEventListener('resize', updateThemeFromScroll);
    return () => {
      window.removeEventListener('scroll', updateThemeFromScroll);
      window.removeEventListener('resize', updateThemeFromScroll);
    };
  }, []);

  const textColorClass = isDarkBg ? 'text-white' : 'text-black';
  const btnClasses = isDarkBg
    ? 'bg-white text-black hover:bg-[#CCFF00] hover:text-black'
    : 'bg-black text-white hover:bg-[#CCFF00] hover:text-black';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 md:px-12 pt-[max(0.8rem,env(safe-area-inset-top))] pb-3.5 md:py-5 flex justify-between items-center transition-colors duration-300 backdrop-blur-md ${
        isDarkBg ? 'bg-black/55 border-b border-white/10' : 'bg-[#ecebe7]/65 border-b border-black/10'
      }`}
    >
      <div className="flex-1 flex items-center">
        <a href="#hero" aria-label="Scroll to top" className="inline-flex items-center min-h-[40px]">
          <BatAnimation />
        </a>
      </div>

      <div className="hidden lg:flex flex-1 justify-center">
        <nav aria-label="Primary navigation">
          <ul className={`flex gap-8 list-none text-xs tracking-wider nav-item ${textColorClass}`}>
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>
                  <ScrambleText text={item.label} variant="decrypt-mask" autoPlay />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex-1 flex justify-end items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onOpenCv}
          className={`${btnClasses} min-h-[40px] px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap`}
        >
          <ScrambleText text="Download CV" variant="decrypt-mask" autoPlay />
        </button>
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className={`bg-transparent border-none text-xl cursor-pointer min-w-[40px] min-h-[40px] p-2 flex items-center justify-center gap-2 ${textColorClass}`}
        >
          <span className="text-xs font-normal tracking-widest">☰☰</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
