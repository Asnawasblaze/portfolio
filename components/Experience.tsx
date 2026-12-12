import React from 'react';
import ScrambleText from './ScrambleText';
import { EXPERIENCES } from '../data/resume';

const Experience: React.FC = () => {
  return (
    <section
      id="career"
      data-theme="dark"
      className="bg-[#08060E] text-white py-16 md:py-28 px-4 sm:px-8 md:px-16"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-16 gap-4">
          <div>
            <div className="label text-[#8b6eff] mb-3">// PROFESSIONAL EXPERIENCE</div>
            <h2 className="page-title">
              <ScrambleText text="EXPERIENCE" />
            </h2>
          </div>
          <p className="body-text opacity-60 max-w-md">
            Progressed from internship roles to Product Engineering and Associate Product &amp;
            Technology Lead across product teams.
          </p>
        </div>

        <div className="relative flex flex-col">
          {EXPERIENCES.map((exp, idx) => {
            const isLast = idx === EXPERIENCES.length - 1;

            return (
              <div key={exp.id} className="relative flex items-stretch gap-3.5 sm:gap-6 md:gap-8">
                {/* Timeline Rail & Year Circle */}
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#7c5cff] text-white font-mono text-[11px] sm:text-xs md:text-sm font-bold flex items-center justify-center shadow-[0_0_20px_rgba(124,92,255,0.45)] z-10">
                    {exp.year}
                  </div>
                  {!isLast && (
                    <div className="w-[2px] flex-1 bg-gradient-to-b from-[#7c5cff] to-[#7c5cff]/35 my-1" />
                  )}
                </div>

                {/* Experience Card */}
                <article
                  className={`flex-1 min-w-0 rounded-2xl border border-white/15 bg-white/[0.03] hover:border-[#7c5cff]/80 transition-all duration-300 p-5 sm:p-6 md:p-8 group ${
                    isLast ? '' : 'mb-6 md:mb-8'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                        {exp.role}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs sm:text-sm text-[#8b6eff]">
                        <span>at {exp.company}</span>
                        <span className="text-white/30">•</span>
                        <span className="text-white/60">{exp.period}</span>
                      </div>
                    </div>

                    {exp.promotionNote && (
                      <span className="px-2.5 sm:px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[9px] sm:text-[10px] uppercase tracking-wider text-white/75">
                        {exp.promotionNote}
                      </span>
                    )}
                  </div>

                  <ul className="mt-4 sm:mt-5 space-y-2.5">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2.5 sm:gap-3 body-text text-sm sm:text-base text-white/80">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#7c5cff] shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.techStack && exp.techStack.length > 0 && (
                    <div className="mt-5 sm:mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="label text-white/45 mr-1 sm:mr-2">ENV:</span>
                      {exp.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 sm:px-3 py-1 rounded-md bg-white/5 border border-white/15 font-mono text-[10px] sm:text-[11px] text-white/90"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
