import React from 'react';
import ScrambleText from './ScrambleText';
import { SKILL_CATEGORIES } from '../data/resume';

const MARQUEE_LOGOS = [
  {
    name: 'Python',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'JavaScript',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'Dart',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
  },
  {
    name: 'React.js',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'Node.js',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'Django',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg',
  },
  {
    name: 'Flutter',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
  },
  {
    name: 'PostgreSQL',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'MongoDB',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'AWS',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg',
  },
  {
    name: 'Azure',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
  },
  {
    name: 'Tailwind CSS',
    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  },
];

const Journal: React.FC = () => {
  return (
    <section id="journal" data-theme="light" className="bg-white text-black py-16 md:py-28 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 md:mb-12 gap-4">
          <div>
            <div className="label text-black/60 mb-3">// TECHNICAL SKILLS</div>
            <h2 className="page-title">
              <ScrambleText text="TECH STACK" />
            </h2>
          </div>
          <p className="body-text opacity-70 max-w-md">
            Full-stack engineering, multi-agent orchestration, workflow automation, and cloud
            deployment across production systems.
          </p>
        </div>
      </div>

      {/* Infinite Tech Marquee */}
      <div className="logo-loop-container w-full py-7 md:py-10 border-y border-black/10 bg-[#ecebe7]/50 group touch-pan-y">
        <style>{`
          @keyframes logoLoop {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .logo-track {
            display: flex;
            align-items: center;
            gap: 36px;
            animation: logoLoop 28s linear infinite;
            width: max-content;
          }
          @media (min-width: 768px) {
            .logo-track {
              gap: 56px;
            }
          }
          .logo-loop-container:hover .logo-track {
            animation-play-state: paused;
          }
        `}</style>
        <div className="logo-track">
          {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((logo, idx) => (
            <div key={`${logo.name}-${idx}`} className="flex items-center gap-2.5 md:gap-3 px-2">
              <img
                src={logo.src}
                className="w-8 h-8 md:w-10 md:h-10 object-contain"
                alt={logo.name}
                loading="lazy"
              />
              <span className="font-mono text-[11px] md:text-xs uppercase tracking-wider text-black/75">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Categorized Skills Grid */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-16 mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {SKILL_CATEGORIES.map((category) => (
          <div
            key={category.id}
            className="border border-black/15 p-5 sm:p-6 bg-[#ecebe7]/35 hover:border-black transition-colors"
          >
            <div className="label text-black/65 mb-3.5 sm:mb-4">{category.label}</div>
            <div className="flex flex-wrap gap-2">
              {category.items.map((skill) => (
                <span
                  key={skill}
                  className="px-2.5 sm:px-3 py-1 sm:py-1.5 border border-black/20 bg-white font-mono text-[11px] sm:text-xs text-black hover:bg-[#CCFF00] hover:border-black transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Journal;
