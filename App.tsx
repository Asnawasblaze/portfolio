import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import WhoIsHe from './components/WhoIsHe';
import Experience from './components/Experience';
import Protocol from './components/Protocol';
import Journal from './components/Journal';
import Keepers from './components/Keepers';
import Certifications from './components/Certifications';
import Footer from './components/Footer';
import ScrambleText from './components/ScrambleText';
import ResumeModal from './components/ResumeModal';
import {
  RESUME_PROFILE,
  EDUCATION,
  LEADERSHIP_ITEMS,
} from './data/resume';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="font-sans antialiased relative">
      <Header
        onMenuClick={() => setSidebarOpen(true)}
        onOpenCv={() => setCvModalOpen(true)}
      />
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onOpenCv={() => setCvModalOpen(true)}
      />

      <main>
        <Hero />
        <WhoIsHe />

        {/* SUMMARY & EDUCATION */}
        <section id="story" data-theme="light" className="bg-white text-black py-16 md:py-28 px-5 sm:px-8 md:px-16">
          <div className="max-w-[1400px] mx-auto">
            <div className="label text-black/60 mb-3">// PROFESSIONAL SUMMARY</div>
            <h2 className="page-title mb-8 md:mb-10">
              <ScrambleText text="SUMMARY" />
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-lg sm:text-xl md:text-2xl leading-relaxed font-normal text-black/90">
                  {RESUME_PROFILE.summary}
                </p>

                <div className="mt-8 md:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setCvModalOpen(true)}
                    className="px-5 sm:px-6 py-3.5 sm:py-3 bg-black text-white font-mono text-xs tracking-widest uppercase hover:bg-[#CCFF00] hover:text-black transition-colors text-center"
                  >
                    VIEW / PRINT RESUME ↗
                  </button>
                  <a
                    href={RESUME_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 sm:px-6 py-3.5 sm:py-3 border border-black text-black font-mono text-xs tracking-widest uppercase hover:bg-black hover:text-white transition-colors text-center"
                  >
                    LINKEDIN ↗
                  </a>
                  <a
                    href={`mailto:${RESUME_PROFILE.email}`}
                    className="px-5 sm:px-6 py-3.5 sm:py-3 border border-black/30 text-black font-mono text-xs tracking-wider uppercase hover:border-black transition-colors text-center break-all"
                  >
                    {RESUME_PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 border border-black/15 bg-[#ecebe7]/50 p-5 sm:p-6 md:p-8 space-y-5 sm:space-y-6">
                <div className="label text-black/60">// EDUCATION</div>
                {EDUCATION.map((edu) => (
                  <div key={edu.id} className="pb-5 border-b border-black/10 last:border-b-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-bold uppercase tracking-wider text-black">
                        {edu.institution}
                      </span>
                      <span className="font-mono text-[11px] text-black/60">{edu.period}</span>
                    </div>
                    <div className="text-base font-semibold text-black/90">{edu.degree}</div>
                    <div className="mt-2 inline-block px-2.5 py-0.5 bg-[#CCFF00] text-black font-mono text-xs font-bold">
                      CGPA: {edu.cgpa}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROFESSIONAL EXPERIENCE */}
        <Experience />

        {/* TECHNICAL STACK & SKILLS */}
        <Journal />

        {/* FEATURED PROJECTS & SYSTEMS */}
        <Protocol />

        {/* TECHNICAL LEADERSHIP & FREELANCE */}
        <section
          id="leadership"
          data-theme="light"
          className="bg-white text-black py-16 md:py-28 px-5 sm:px-8 md:px-16"
        >
          <div className="max-w-[1400px] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-4">
              <div>
                <div className="label text-black/60 mb-3">// LEADERSHIP &amp; FREELANCE</div>
                <h2 className="page-title">
                  <ScrambleText text="INITIATIVES" />
                </h2>
              </div>
              <p className="body-text opacity-70 max-w-md">
                Ongoing freelance Agentic AI &amp; software development alongside university AI
                workshops and departmental leadership.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {LEADERSHIP_ITEMS.map((item) => (
                <article
                  key={item.id}
                  className="border border-black/15 bg-[#ecebe7]/40 p-5 sm:p-7 md:p-8 flex flex-col justify-between hover:border-black transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-2.5 py-1 bg-black text-[#CCFF00] font-mono text-[10px] tracking-widest uppercase">
                        {item.tag}
                      </span>
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs font-bold underline hover:text-black/60"
                        >
                          {item.subtitle} ↗
                        </a>
                      )}
                    </div>
                    <h3 className="h3 text-black mb-1">{item.role}</h3>
                    <div className="font-mono text-xs uppercase tracking-wider text-black/65 mb-4">
                      {item.organization}
                    </div>
                  </div>
                  <p className="body-text text-black/85">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATIONS & PROFESSIONAL DEVELOPMENT */}
        <Certifications onOpenCv={() => setCvModalOpen(true)} />

        <Keepers />
      </main>

      <Footer onOpenCv={() => setCvModalOpen(true)} />
      <ResumeModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
};

export default App;
