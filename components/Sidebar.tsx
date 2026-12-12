import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrambleText from './ScrambleText';
import BatAnimation from './BatAnimation';
import { RESUME_PROFILE } from '../data/resume';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenCv: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onOpenCv }) => {
  const sidebarRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const playlist = ['/music/timeless-instrumental.wav'];

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack] = useState(() => Math.floor(Math.random() * playlist.length));
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>('story');

  useEffect(() => {
    const attemptPlay = async () => {
      if (audioRef.current) {
        try {
          audioRef.current.volume = 0.4;
          await audioRef.current.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
    };

    const timer = setTimeout(attemptPlay, 1000);
    return () => clearTimeout(timer);
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const prevTrack = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      if (isPlaying) audioRef.current.play();
    }
  };

  const nextTrack = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      if (isPlaying) audioRef.current.play();
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      gsap.to(sidebarRef.current, {
        x: 0,
        duration: 0.5,
        ease: 'power3.out',
        display: 'flex',
        opacity: 1,
      });
      gsap.to(overlayRef.current, {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 0.3,
      });
    } else {
      document.body.style.overflow = '';
      gsap.to(sidebarRef.current, {
        x: '-100%',
        duration: 0.5,
        ease: 'power3.in',
        opacity: 0,
        onComplete: () => {
          if (sidebarRef.current) sidebarRef.current.style.display = 'none';
        },
      });
      gsap.to(overlayRef.current, {
        opacity: 0,
        pointerEvents: 'none',
        duration: 0.3,
      });
    }
  }, [isOpen]);

  useEffect(() => {
    const sections = ['story', 'career', 'journal', 'protocol', 'leadership', 'certifications'];
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const menuItems = [
    { label: 'SUMMARY', section: 'story', page: '001' },
    { label: 'EXPERIENCE', section: 'career', page: '002' },
    { label: 'SKILLS', section: 'journal', page: '003' },
    { label: 'PROJECTS', section: 'protocol', page: '004' },
    { label: 'LEADERSHIP', section: 'leadership', page: '005' },
    { label: 'CREDENTIALS', section: 'certifications', page: '006' },
  ];

  const connectLinks = [
    { label: 'LINKEDIN', href: RESUME_PROFILE.linkedinUrl, external: true },
    { label: 'EMAIL', href: `mailto:${RESUME_PROFILE.email}`, external: false },
    { label: 'PHONE', href: `tel:${RESUME_PROFILE.phone.replace(/\s+/g, '')}`, external: false },
    { label: 'AKVORIX.COM', href: 'https://akvorix.com', external: true },
    { label: 'CRIZA.DEV', href: 'https://criza.dev', external: true },
  ];

  const handleLinkClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      onClose();
    }
  };

  return (
    <>
      <style>{`
        @keyframes visualizer-bar-1 {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
        @keyframes visualizer-bar-2 {
          0%, 100% { height: 16px; }
          50% { height: 8px; }
        }
        @keyframes visualizer-bar-3 {
          0%, 100% { height: 8px; }
          50% { height: 20px; }
        }
        @keyframes visualizer-bar-4 {
          0%, 100% { height: 20px; }
          50% { height: 6px; }
        }
        .animate-visualizer-1 { animation: visualizer-bar-1 0.8s ease-in-out infinite; }
        .animate-visualizer-2 { animation: visualizer-bar-2 0.7s ease-in-out infinite; }
        .animate-visualizer-3 { animation: visualizer-bar-3 0.9s ease-in-out infinite; }
        .animate-visualizer-4 { animation: visualizer-bar-4 0.6s ease-in-out infinite; }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div
        ref={overlayRef}
        className="fixed inset-0 bg-black/70 z-[998] opacity-0 pointer-events-none transition-opacity"
        onClick={onClose}
      />

      <aside
        ref={sidebarRef}
        className="fixed left-0 top-0 h-[100dvh] w-full max-w-[700px] bg-black z-[999] text-white transform -translate-x-full hidden flex-row border-r border-[#1c1c1c]"
      >
        <div className="flex-1 flex flex-col justify-between h-full overflow-y-auto no-scrollbar pb-[env(safe-area-inset-bottom)]">
          {/* DISCOVER SECTION */}
          <div className="flex flex-col sm:flex-row border-b border-[#1c1c1c] pt-[max(3.5rem,env(safe-area-inset-top))] sm:pt-20 pb-6 sm:pb-8 px-5 sm:px-8 flex-1 min-h-0 gap-3 sm:gap-0">
            <div className="sm:w-[120px] shrink-0 font-mono text-[10px] tracking-[0.2em] text-zinc-400 flex items-start sm:pt-[14px]">
              <span className="inline-block w-1.5 h-1.5 bg-zinc-400 mr-2 mt-[3px]"></span>
              <ScrambleText text="DISCOVER" />
            </div>

            <div className="flex-1 flex flex-col justify-start pt-1">
              <ul className="flex flex-col gap-1 sm:gap-1.5">
                {menuItems.map((item, idx) => {
                  const isHighlighted =
                    hoveredIdx !== null ? hoveredIdx === idx : activeSection === item.section;

                  return (
                    <li key={item.section} className="relative flex items-center">
                      <div className="flex items-start gap-4">
                        <button
                          type="button"
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          onClick={() => handleLinkClick(item.section)}
                          className={`group relative text-left transition-all duration-150 select-none ${
                            isHighlighted
                              ? 'bg-[#CCFF00] text-black pl-3 sm:pl-4 pr-5 sm:pr-6 py-1 font-black'
                              : 'text-white hover:text-[#CCFF00] font-bold py-1'
                          }`}
                          style={
                            isHighlighted
                              ? {
                                  clipPath:
                                    'polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%)',
                                }
                              : undefined
                          }
                        >
                          <span className="text-[1.95rem] sm:text-[3.1rem] md:text-[3.7rem] leading-[0.9] tracking-tighter uppercase font-display font-black block !bg-transparent !text-inherit">
                            <ScrambleText text={item.label} className="!bg-transparent !text-inherit" />
                          </span>
                        </button>

                        {isHighlighted && (
                          <div className="hidden sm:flex flex-col font-mono text-[9px] leading-tight text-[#CCFF00] tracking-wider font-bold mt-1.5">
                            <span>PAGE</span>
                            <span>{item.page}</span>
                          </div>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* CONNECT SECTION */}
          <div className="flex flex-col sm:flex-row border-b border-[#1c1c1c] py-5 sm:py-6 px-5 sm:px-8 shrink-0 gap-3 sm:gap-0">
            <div className="sm:w-[120px] shrink-0 font-mono text-[10px] tracking-[0.2em] text-zinc-400 flex items-start sm:pt-1">
              <span className="inline-block w-1.5 h-1.5 bg-zinc-400 mr-2 mt-[3px]"></span>
              <ScrambleText text="CONNECT" />
            </div>

            <div className="flex-1 flex flex-wrap sm:flex-col gap-x-5 gap-y-2.5 sm:gap-2">
              {connectLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="font-mono text-xs font-bold tracking-widest text-zinc-300 hover:text-[#CCFF00] transition-colors w-fit py-0.5"
                >
                  <ScrambleText text={link.label} className="!bg-transparent !text-inherit" />
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCv();
                }}
                className="font-mono text-xs font-bold tracking-widest text-[#CCFF00] hover:underline text-left w-fit mt-0.5 sm:mt-1 py-0.5"
              >
                <ScrambleText text="VIEW / DOWNLOAD CV ↗" className="!bg-transparent !text-inherit" />
              </button>
            </div>
          </div>

          {/* PLAYLIST SECTION */}
          <div className="flex items-center sm:items-start border-b border-[#1c1c1c] py-5 sm:py-6 px-5 sm:px-8 shrink-0">
            <div className="w-[95px] sm:w-[120px] shrink-0 font-mono text-[10px] tracking-[0.2em] text-zinc-400 flex items-start sm:pt-1.5">
              <span className="inline-block w-1.5 h-1.5 bg-zinc-400 mr-2 mt-[3px]"></span>
              <ScrambleText text="PLAYLIST" />
            </div>

            <div className="flex-1 flex items-center gap-4">
              <button
                type="button"
                onClick={prevTrack}
                className="text-zinc-300 hover:text-[#CCFF00] transition-colors p-2"
                title="Previous Track"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
                </svg>
              </button>

              <button
                type="button"
                onClick={togglePlay}
                className="text-zinc-300 hover:text-[#CCFF00] transition-colors p-2"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <button
                type="button"
                onClick={nextTrack}
                className="text-zinc-300 hover:text-[#CCFF00] transition-colors p-2"
                title="Next Track"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z" />
                </svg>
              </button>
            </div>
          </div>

          {/* FOOTER SECTION */}
          <div className="flex py-4 sm:py-5 px-5 sm:px-8 shrink-0 items-center justify-between sm:justify-start">
            <div className="sm:w-[120px] shrink-0 font-mono text-[10px] tracking-wider text-zinc-400">
              <ScrambleText text="TRICHY · IN" />
            </div>

            <div className="sm:flex-1 font-mono text-[10px] text-zinc-500">
              <ScrambleText text="ASNAWAS A © 2026" />
            </div>
          </div>
        </div>

        {/* Thin Right Strip */}
        <div className="w-[50px] sm:w-[60px] shrink-0 border-l border-[#1c1c1c] flex flex-col items-center justify-between h-full relative bg-black">
          <div className="w-full h-[60px] border-b border-[#1c1c1c] flex items-center justify-center">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="text-white hover:text-[#CCFF00] transition-colors p-2 flex items-center justify-center"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center scale-[0.8] origin-center text-white">
            <BatAnimation />
          </div>

          <div className="w-full h-[60px] border-t border-[#1c1c1c] flex items-center justify-center mt-auto">
            <audio ref={audioRef} src={playlist[currentTrack]} loop />
            <button
              type="button"
              onClick={togglePlay}
              className="flex items-end gap-[3px] h-5 w-6 hover:opacity-80 transition-opacity"
              title={isPlaying ? 'Pause Music' : 'Play Music'}
            >
              <span
                className={`w-[3px] bg-white rounded-t-sm transition-all duration-300 ${
                  isPlaying ? 'h-4 animate-visualizer-1' : 'h-1'
                }`}
              />
              <span
                className={`w-[3px] bg-white rounded-t-sm transition-all duration-300 ${
                  isPlaying ? 'h-4 animate-visualizer-2' : 'h-3'
                }`}
              />
              <span
                className={`w-[3px] bg-white rounded-t-sm transition-all duration-300 ${
                  isPlaying ? 'h-4 animate-visualizer-3' : 'h-2'
                }`}
              />
              <span
                className={`w-[3px] bg-white rounded-t-sm transition-all duration-300 ${
                  isPlaying ? 'h-4 animate-visualizer-4' : 'h-4'
                }`}
              />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
