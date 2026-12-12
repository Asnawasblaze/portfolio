import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { RESUME_PROFILE } from '../data/resume';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const avatarGroupRef = useRef<HTMLDivElement>(null);
  const sideImageRef = useRef<HTMLImageElement>(null);
  const frontImageRef = useRef<HTMLImageElement>(null);
  const leftLinksRef = useRef<HTMLDivElement>(null);
  const rightInfoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 60, scale: 0.96 },
        { duration: 1.2, opacity: 1, y: 0, scale: 1, ease: 'power4.out' }
      );

      tl.fromTo(
        avatarGroupRef.current,
        { opacity: 0, y: 80, scale: 1.04 },
        { duration: 1.4, opacity: 1, y: 0, scale: 1, ease: 'power3.out' },
        '-=0.9'
      );

      tl.fromTo(
        [leftLinksRef.current, rightInfoRef.current],
        { opacity: 0, y: 18 },
        { duration: 0.9, opacity: 1, y: 0, ease: 'power2.out', stagger: 0.12 },
        '-=0.7'
      );

      // Scroll-triggered turn: side-profile doll faces forward as user scrolls down
      if (containerRef.current && sideImageRef.current && frontImageRef.current) {
        gsap.set(frontImageRef.current, { opacity: 0, rotateY: -22, scale: 0.98 });
        gsap.set(sideImageRef.current, { opacity: 1, rotateY: 0, scale: 1 });

        const scrollTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top top',
            end: '45% top',
            scrub: 0.5,
          },
        });

        scrollTl
          .to(sideImageRef.current, { opacity: 0, rotateY: 22, scale: 0.98, ease: 'none' }, 0)
          .to(frontImageRef.current, { opacity: 1, rotateY: 0, scale: 1, ease: 'none' }, 0);
      }
    }, containerRef);

    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !isFinePointer) return;

      const { width, height } = containerRef.current.getBoundingClientRect();
      const mouseX = (e.clientX - width / 2) / (width / 2);
      const mouseY = (e.clientY - height / 2) / (height / 2);

      gsap.to(titleRef.current, {
        x: mouseX * -20,
        y: mouseY * -20,
        duration: 0.8,
        ease: 'power2.out',
      });

      gsap.to(avatarGroupRef.current, {
        x: mouseX * 15,
        y: mouseY * 15,
        duration: 0.8,
        ease: 'power2.out',
      });
    };

    const container = containerRef.current;
    if (container && isFinePointer) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      ctx.revert();
      if (container && isFinePointer) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section
      id="hero"
      data-theme="light"
      ref={containerRef}
      className="w-full min-h-[100svh] h-[100dvh] relative flex items-center justify-center overflow-hidden bg-[#ecebe7] text-black select-none"
    >
      {/* Background Avatar (turns to face forward on scroll) */}
      <div
        ref={avatarGroupRef}
        className="absolute inset-0 z-10 flex justify-center items-end pointer-events-none pb-24 md:pb-0"
        style={{ perspective: '1200px' }}
      >
        <div className="relative h-[60dvh] sm:h-[74dvh] md:h-[90vh] lg:h-[95vh] xl:h-[100vh] flex items-end justify-center">
          <img
            ref={sideImageRef}
            src="/avatar.png"
            alt={RESUME_PROFILE.name}
            className="h-full w-auto object-contain object-bottom pointer-events-none"
          />
          <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
            <img
              ref={frontImageRef}
              src="/avatar_front.png"
              alt={`${RESUME_PROFILE.name} facing forward`}
              className="h-full w-auto max-w-none object-contain object-bottom pointer-events-none opacity-0"
            />
          </div>
        </div>
      </div>

      {/* Big Bold Headline Behind Subject */}
      <div
        ref={titleRef}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none px-4 pb-28 md:pb-0"
      >
        <h1 className="hero-title text-center text-black uppercase flex flex-col items-center leading-[0.86]">
          <span>ASNAWAS</span>
          <span>PORTFOLIO</span>
        </h1>
      </div>

      {/* Bottom Bar: Stacked cleanly on mobile, left/right split on md+ */}
      <div className="absolute inset-x-0 bottom-0 md:bottom-14 md:inset-x-12 z-20 flex flex-col-reverse md:flex-row md:items-end md:justify-between gap-3.5 px-5 pt-10 pb-[max(1.2rem,env(safe-area-inset-bottom))] md:p-0 bg-gradient-to-t from-[#ecebe7] via-[#ecebe7]/95 to-transparent md:bg-none">
        {/* Left Links - Verified Contact & Freelance */}
        <div
          ref={leftLinksRef}
          className="flex flex-row flex-wrap md:flex-col items-center md:items-start gap-x-4 gap-y-2 md:gap-2.5 label text-black"
        >
          <span className="flex items-center gap-1.5 text-black/65">
            <i className="fa-solid fa-location-dot text-xs"></i> {RESUME_PROFILE.location}
          </span>
          <a
            href={RESUME_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-black hover:opacity-50 transition-opacity duration-300 py-1 md:py-0"
          >
            <i className="fa-brands fa-linkedin text-sm"></i> LinkedIn
          </a>
          <a
            href={`mailto:${RESUME_PROFILE.email}`}
            className="flex items-center gap-1.5 text-black hover:opacity-50 transition-opacity duration-300 py-1 md:py-0"
          >
            <i className="fa-solid fa-envelope text-sm"></i> Email
          </a>
          <div className="flex items-center gap-2 pt-0.5">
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
          className="text-left md:text-right text-black md:text-white md:mix-blend-difference"
        >
          <p className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[1.08] text-lg sm:text-xl md:text-2xl lg:text-[1.85rem]">
            {RESUME_PROFILE.headlineTop}
          </p>
          <p className="font-display font-extrabold uppercase tracking-[-0.02em] leading-[1.08] text-lg sm:text-xl md:text-2xl lg:text-[1.85rem]">
            {RESUME_PROFILE.headlineBottom}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
