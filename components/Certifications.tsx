import React, { useState, useEffect } from 'react';
import ScrambleText from './ScrambleText';
import { CERTIFICATIONS, CertificationItem } from '../data/resume';

interface CertificationsProps {
  onOpenCv: () => void;
}

const Certifications: React.FC<CertificationsProps> = ({ onOpenCv }) => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const trackItems = [...CERTIFICATIONS, ...CERTIFICATIONS];

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  return (
    <section
      id="certifications"
      data-theme="dark"
      className="bg-[#08060E] text-white py-28 overflow-hidden"
    >
      <style>{`
        @keyframes certsMarquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .certs-marquee-track {
          display: flex;
          align-items: stretch;
          gap: 1.5rem;
          padding-right: 1.5rem;
          width: max-content;
          animation: certsMarquee 34s linear infinite;
          will-change: transform;
        }
        .certs-marquee-wrapper:hover .certs-marquee-track {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-[1400px] mx-auto px-6 md:px-16 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="label text-[#CCFF00] mb-3">
              // CERTIFICATIONS &amp; PROFESSIONAL DEVELOPMENT
            </div>
            <h2 className="page-title">
              <ScrambleText text="CREDENTIALS" />
            </h2>
          </div>
          <div className="flex flex-col md:items-end gap-2">
            <p className="body-text opacity-60 max-w-md md:text-right">
              Verified technical training across backend engineering, cloud DevOps, networking,
              Python, prompt engineering, and SQL.
            </p>
            <span className="font-mono text-[11px] tracking-widest uppercase text-white/45">
              AUTO-SCROLL // HOVER TO PAUSE
            </span>
          </div>
        </div>
      </div>

      <div className="certs-marquee-wrapper w-full overflow-hidden py-4">
        <div className="certs-marquee-track">
          {trackItems.map((cert, idx) => (
            <article
              key={`${cert.id}-${idx}`}
              className="w-[320px] sm:w-[370px] md:w-[400px] shrink-0 rounded-2xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.05] hover:-translate-y-1.5 hover:border-[#CCFF00]/70 transition-all duration-300 p-7 flex flex-col justify-between group"
            >
              <div>
                {/* Top Row: Icon + Pill Badge */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <div className="w-11 h-11 rounded-xl border border-white/15 bg-white/[0.05] flex items-center justify-center text-[#CCFF00] text-lg shrink-0">
                    <i className={cert.iconClass}></i>
                  </div>

                  <span className="px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.04] font-mono text-[10px] tracking-widest uppercase text-white/80 whitespace-nowrap">
                    LISTED ON RESUME · {cert.period}
                  </span>
                </div>

                {/* Title & Issuer */}
                <h3 className="text-xl font-bold text-white leading-snug group-hover:text-[#CCFF00] transition-colors">
                  {cert.title}
                </h3>
                <div className="mt-1.5 font-mono text-xs tracking-wider uppercase text-white/55">
                  {cert.issuer}
                </div>

                {/* Description */}
                <p className="mt-4 body-text text-white/75 text-sm leading-relaxed">
                  {cert.description}
                </p>
              </div>

              {/* Bottom Divider + Action */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest uppercase text-white/85 hover:text-[#CCFF00] transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-[#0bff60] shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12Z"
                    />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>VIEW CREDENTIAL INFO</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Credential Info Modal */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[1050] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-white/20 bg-[#0d0b14] text-white p-7 md:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl border border-white/15 bg-white/[0.05] flex items-center justify-center text-[#CCFF00] text-lg">
                  <i className={selectedCert.iconClass}></i>
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-widest uppercase text-[#0bff60]">
                    {selectedCert.period}
                  </span>
                  <div className="font-mono text-xs uppercase tracking-wider text-white/60">
                    {selectedCert.issuer}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close credential info"
                className="px-3 py-1.5 border border-white/20 font-mono text-xs hover:border-[#CCFF00] hover:text-[#CCFF00]"
              >
                ✕
              </button>
            </div>

            <h3 className="text-2xl font-bold text-white mb-3">{selectedCert.title}</h3>
            <p className="body-text text-white/80 text-sm leading-relaxed mb-5">
              {selectedCert.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {selectedCert.topics.map((topic) => (
                <span
                  key={topic}
                  className="px-3 py-1 rounded-md border border-white/15 bg-white/[0.04] font-mono text-xs text-white/90"
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedCert(null);
                  onOpenCv();
                }}
                className="px-4 py-2 bg-[#CCFF00] text-black font-mono text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
              >
                OPEN FULL RESUME ↗
              </button>
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="px-4 py-2 border border-white/20 text-white font-mono text-xs uppercase tracking-wider hover:border-white"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
