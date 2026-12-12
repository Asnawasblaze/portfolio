import React from 'react';
import ScrambleText from './ScrambleText';
import { PROJECTS, RESUME_PROFILE } from '../data/resume';

const CARD_GRADIENTS = [
  'from-[#667eea] to-[#764ba2]',
  'from-[#4facfe] to-[#00f2fe]',
  'from-[#7f5af0] to-[#2cb67d]',
  'from-[#43e97b] to-[#38f9d7]',
  'from-[#f093fb] to-[#f5576c]',
  'from-[#fa709a] to-[#fee140]',
];

const Protocol: React.FC = () => {
  const trackItems = [...PROJECTS, ...PROJECTS];

  return (
    <section
      id="protocol"
      data-theme="dark"
      className="bg-black text-white py-16 md:py-32 overflow-hidden"
    >
      <style>{`
        @keyframes projectsMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .projects-marquee-track {
          display: flex;
          align-items: stretch;
          gap: 1.25rem;
          padding-right: 1.25rem;
          width: max-content;
          animation: projectsMarquee 36s linear infinite;
          will-change: transform;
        }
        @media (min-width: 768px) {
          .projects-marquee-track {
            gap: 2rem;
            padding-right: 2rem;
          }
        }
        .projects-marquee-wrapper:hover .projects-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16 mb-8 md:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <h2 className="page-title">
          <ScrambleText text="PROJECTS" />
        </h2>
        <span className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-white/50">
          AUTO-SCROLL // TAP OR HOVER TO PAUSE
        </span>
      </div>

      <div className="projects-marquee-wrapper w-full overflow-hidden py-3 md:py-4 touch-pan-y">
        <div className="projects-marquee-track">
          {trackItems.map((project, idx) => {
            const originalIdx = idx % PROJECTS.length;
            const gradient = CARD_GRADIENTS[originalIdx % CARD_GRADIENTS.length];

            return (
              <article
                key={`${project.id}-${idx}`}
                className="w-[82vw] max-w-[350px] sm:w-[380px] sm:max-w-none md:w-[420px] shrink-0 bg-[#1a1a1a] rounded-lg overflow-hidden hover:-translate-y-2 transition-transform duration-300 flex flex-col"
              >
                <div
                  className={`w-full h-[195px] sm:h-[250px] bg-gradient-to-br ${gradient} relative p-5 sm:p-6 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] sm:text-[11px] tracking-widest uppercase px-2.5 py-1 rounded bg-black/30 text-white backdrop-blur-sm truncate">
                      0{originalIdx + 1} // {project.org}
                    </span>
                    <span className="font-mono text-[9px] sm:text-[10px] tracking-wider uppercase text-white/90 bg-black/25 px-2 sm:px-2.5 py-1 rounded backdrop-blur-sm shrink-0 whitespace-nowrap">
                      {project.period}
                    </span>
                  </div>

                  <div className="font-mono text-[10px] sm:text-[11px] tracking-widest uppercase text-white/90 leading-relaxed">
                    {project.stack.join(' · ')}
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="mb-2 text-white">{project.title}</h3>
                    <p className="body-text text-sm sm:text-base opacity-80">{project.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10">
                    <a
                      href={project.link ?? RESUME_PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-1 font-mono text-xs tracking-wider text-[#CCFF00] hover:underline"
                    >
                      VIEW PROJECT ↗
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Protocol;
