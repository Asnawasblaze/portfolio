import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { RESUME_PROFILE } from '../data/resume';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const leftLinksRef = useRef<HTMLDivElement>(null);
  const rightInfoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 80, scale: 0.95 },
      { duration: 1.4, opacity: 1, y: 0, scale: 1, ease: 'power4.out' }
    );

    tl.fromTo(
      imageRef.current,
      { opacity: 0, y: 100, scale: 1.05 },
      { duration: 1.6, opacity: 1, y: 0, scale: 1, ease: 'power3.out' },
      '-=1.0'
    );

    tl.fromTo(
      [leftLinksRef.current, rightInfoRef.current],
      { opacity: 0, y: 20 },
      { duration: 1.0, opacity: 1, y: 0, ease: 'power2.out', stagger: 0.15 },
      '-=0.8'
    );

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const { width, height } = containerRef.current.getBoundingClientRect();
      const mouseX = (e.clientX - width / 2) / (width / 2);
      const mouseY = (e.clientY - height / 2) / (height / 2);

      gsap.to(titleRef.current, {
        x: mouseX * -20,
        y: mouseY * -20,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.to(imageRef.current, {
        x: mouseX * 15,
        y: mouseY * 15,
        duration: 0.8,
        ease: 'power2.out',
      });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      data-theme="light"
      ref={containerRef}
      className="w-full h-screen relative flex items-center justify-center overflow-hidden bg-[#ecebe7] text-black select-none"
    >
      {/* Background Avatar */}
      <div className="absolute inset-0 z-10 flex justify-center items-end pointer-events-none">
        <img
          ref={imageRef}
          src="/avatar.png"
          alt={RESUME_PROFILE.name}
          className="h-[78vh] sm:h-[85vh] md:h-[90vh] lg:h-[95vh] xl:h-[100vh] w-auto object-contain object-bottom pointer-events-none"
        />
      </div>

      {/* Big Bold Headline Behind Subject */}
      <div
        ref={titleRef}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none px-4"
      >
        <h1 className="hero-title text-center text-black uppercase flex flex-col items-center leading-[0.86]">
          <span>ASNAWAS</span>
          <span>PORTFOLIO</span>
        </h1>
      </div>

      {/* Left Links - Verified Contact & Freelance */}
      <div
        ref={leftLinksRef}
        className="absolute bottom-8 left-6 md:bottom-14 md:left-12 z-20 flex flex-col gap-2.5 label text-black"
      >
        <span className="flex items-center gap-2 text-black/60">
          <i className="fa-solid fa-location-dot text-xs"></i> {RESUME_PROFILE.location}
        </span>
        <a
          href={RESUME_PROFILE.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-black hover:opacity-50 transition-opacity duration-300"
        >
          <i className="fa-brands fa-linkedin text-sm"></i> LinkedIn
        </a>
        <a
          href={`mailto:${RESUME_PROFILE.email}`}
          className="flex items-center gap-2 text-black hover:opacity-50 transition-opacity duration-300"
        >
          <i className="fa-solid fa-envelope text-sm"></i> Email
        </a>
        <div className="flex items-center gap-3 pt-1">
          {RESUME_PROFILE.freelanceLinks.map((fl) => (
            <a
              key={fl.label}
              href={fl.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 border border-black/40 rounded-full text-[10px] text-black hover:bg-black hover:text-white transition-colors"
            >
              {fl.label} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Right Info - Role */}
      <div
        ref={rightInfoRef}
        className="absolute bottom-8 right-6 md:bottom-14 md:right-12 z-20 text-right text-white mix-blend-difference"
      >
        <p className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[1.1] text-base sm:text-xl md:text-2xl lg:text-[1.85rem]">
          {RESUME_PROFILE.headlineTop}
        </p>
        <p className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[1.1] text-base sm:text-xl md:text-2xl lg:text-[1.85rem]">
          {RESUME_PROFILE.headlineBottom}
        </p>
      </div>
    </section>
  );
};

export default Hero;
