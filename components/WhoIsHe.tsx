import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const WhoIsHe: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!sectionRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('.who-block');
      const offsetX = window.innerWidth < 768 ? 24 : 110;

      blocks.forEach((block) => {
        gsap.fromTo(
          block,
          {
            x: offsetX,
            opacity: 0,
          },
          {
            x: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: block,
              start: 'top 88%',
              end: 'top 62%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      if (pathRef.current) {
        const pathLength = pathRef.current.getTotalLength();

        gsap.set(pathRef.current, {
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength,
        });

        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: 1,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="who-is-he"
      data-theme="light"
      ref={sectionRef}
      className="relative bg-[#ecebe7] text-black overflow-x-clip"
    >
      <div className="absolute inset-0 opacity-30 [background:radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] [background-size:3px_3px] pointer-events-none" />

      <svg
        className="hidden lg:block absolute top-0 left-[45%] h-full w-[55%] -translate-x-1/2 pointer-events-none z-10"
        viewBox="0 0 760 2200"
        preserveAspectRatio="none"
      >
        <path
          ref={pathRef}
          d="M0 120 C430 360 430 1840 0 2080"
          fill="none"
          stroke="rgba(0,0,0,0.85)"
          strokeWidth="3"
        />
      </svg>

      <div className="relative z-20 flex flex-col lg:flex-row">
        <div className="w-full lg:w-[45%] lg:border-r border-black/15">
          <div className="lg:sticky lg:top-0 h-[44svh] sm:h-[52svh] lg:h-screen flex items-end justify-center px-5 sm:px-6 md:px-10 pb-0 pt-6 lg:pt-0">
            <img
              src="/avatar_front.png"
              alt="Asnawas A portrait facing forward"
              className="h-full lg:h-[92vh] w-auto object-contain object-bottom drop-shadow-[0_30px_45px_rgba(0,0,0,0.3)]"
            />
          </div>
        </div>

        <div className="w-full lg:w-[55%] px-5 sm:px-8 md:pl-20 md:pr-12 py-12 md:py-16 lg:py-20 flex flex-col gap-12 md:gap-16 lg:gap-20">
          <article className="who-block lg:ml-8 max-w-[460px]">
            <p className="caption text-black/60">01. who is he</p>
            <h3 className="mt-3 md:mt-4 h3">A. Product &amp; Tech Lead</h3>
            <p className="mt-4 md:mt-5 body-text opacity-85">
              Full-stack product builder and Agentic AI systems architect based in Trichy, leading
              software architecture, technical team coordination, and end-to-end delivery.
            </p>
          </article>

          <article className="who-block lg:ml-20 max-w-[540px] rounded-[24px] sm:rounded-[32px] border-2 border-black p-5 sm:px-7 sm:py-6 bg-white/75 backdrop-blur-sm">
            <p className="caption text-black/60">02. trajectory</p>
            <h3 className="mt-2.5 sm:mt-3 h3">B. Intern to Lead across two orgs</h3>
            <p className="mt-3 sm:mt-4 body-text opacity-85">
              Promoted at both CropNow (Associate Product &amp; Technology Lead) and Infipost
              Private Limited (Product Engineer), while shipping freelance AI agent systems.
            </p>
            <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 rounded-[18px] sm:rounded-[20px] border border-black/20 bg-[#d7d5cf] p-3.5 sm:p-5">
              <div className="bg-white/80 rounded-xl p-3 sm:p-4 border border-black/10">
                <div className="font-display text-lg sm:text-2xl font-extrabold">2 ORGS</div>
                <div className="label text-black/70 mt-1">Promoted from Intern</div>
              </div>
              <div className="bg-white/80 rounded-xl p-3 sm:p-4 border border-black/10">
                <div className="font-display text-lg sm:text-2xl font-extrabold">60+</div>
                <div className="label text-black/70 mt-1">Web Projects Built</div>
              </div>
              <div className="bg-white/80 rounded-xl p-3 sm:p-4 border border-black/10">
                <div className="font-display text-lg sm:text-2xl font-extrabold">5+</div>
                <div className="label text-black/70 mt-1">AI Coding Workshops</div>
              </div>
              <div className="bg-white/80 rounded-xl p-3 sm:p-4 border border-black/10">
                <div className="font-display text-lg sm:text-2xl font-extrabold">8.21</div>
                <div className="label text-black/70 mt-1">MCA CGPA @ REVA</div>
              </div>
            </div>
          </article>

          <article className="who-block lg:ml-10 max-w-[500px]">
            <p className="caption text-black/60">03. what he builds</p>
            <h3 className="mt-3 h3">C. Architecture + Agentic AI</h3>
            <p className="mt-4 body-text opacity-85">
              From rover provisioning dashboards and Flutter mobile prototypes to multi-LLM
              task engines powered by RAG, MCP, LangGraph, and n8n automation.
            </p>
            <div className="mt-6 sm:mt-8 rounded-[22px] sm:rounded-[28px] border border-black/25 bg-[#111] text-white p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <span className="label text-[#CCFF00]">ACTIVE STACK // 2026</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#0bff60]"></span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'Python',
                  'Django',
                  'React.js',
                  'Node.js',
                  'Flutter',
                  'PostgreSQL',
                  'AWS',
                  'LangGraph',
                  'MCP',
                  'RAG',
                  'n8n',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 sm:px-3 py-1 rounded-full border border-white/20 font-mono text-[11px] sm:text-xs text-white/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="who-block lg:ml-24 max-w-[520px]">
            <p className="caption text-black/60">04. core domains</p>
            <div className="mt-4 sm:mt-5 flex flex-wrap gap-2.5 sm:gap-3">
              {[
                'agentic ai',
                'full-stack engineering',
                'software architecture',
                'workflow automation',
                'flutter & mobile',
                'technical leadership',
              ].map((topic) => (
                <span
                  key={topic}
                  className="px-3.5 sm:px-4 py-1.5 sm:py-2 border border-black rounded-full label text-black bg-white/50"
                >
                  {topic}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default WhoIsHe;
