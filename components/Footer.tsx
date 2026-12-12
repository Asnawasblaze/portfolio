import React from 'react';
import ScrambleText from './ScrambleText';
import BatAnimation from './BatAnimation';
import { RESUME_PROFILE } from '../data/resume';

interface FooterProps {
  onOpenCv: () => void;
}

const DISCOVER_LINKS = [
  { label: 'SUMMARY', href: '#story' },
  { label: 'EXPERIENCE', href: '#career' },
  { label: 'TECH STACK', href: '#journal' },
  { label: 'PROJECTS', href: '#protocol' },
  { label: 'LEADERSHIP', href: '#leadership' },
  { label: 'CREDENTIALS', href: '#certifications' },
];

const CONNECT_LINKS = [
  { label: 'LINKEDIN', href: RESUME_PROFILE.linkedinUrl, external: true },
  { label: 'AKVORIX.COM', href: 'https://akvorix.com', external: true },
  { label: 'CRIZA.DEV', href: 'https://criza.dev', external: true },
  { label: 'CALL +91 9025884881', href: `tel:${RESUME_PROFILE.phone.replace(/\s+/g, '')}`, external: false },
];

const Footer: React.FC<FooterProps> = ({ onOpenCv }) => {
  return (
    <>
      <section
        data-theme="dark"
        className="w-full bg-black text-white py-28 px-6 md:px-16 min-h-[50vh] flex flex-col justify-between"
      >
        <div>
          <BatAnimation className="scale-[2.2] md:scale-[2.5] origin-top-left" />
        </div>
        <div className="hero-title mt-16">
          <p>
            ASNAWAS <span className="text-[5vw]">©</span> 2026
          </p>
        </div>
      </section>

      <footer className="w-full bg-black text-white border-t border-[#333]">
        <div className="grid grid-cols-1 md:grid-cols-4 border-t border-[#333]">
          {/* Console Column */}
          <div className="p-8 border-b md:border-b-0 md:border-r border-[#333] font-mono text-white/70 leading-loose">
            <div className="label text-[#CCFF00]">// TELEMETRY</div>
            <div className="label">ASNAWAS A — PORTFOLIO</div>
            <div className="my-4"></div>
            <div className="label">LOC: TRICHY, INDIA</div>
            <div className="label">ROLE: PRODUCT &amp; TECH LEAD</div>
            <div className="label">EDU: MCA @ REVA (8.21)</div>
            <div className="my-4"></div>
            <div className="label animate-pulse text-[#0bff60]">
              READY FOR PRODUCT &amp; AI ROLES...
            </div>
          </div>

          {/* Discover More */}
          <div className="p-8 border-b md:border-b-0 md:border-r border-[#333] font-mono">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 bg-white"></div>
              <span className="label">DISCOVER MORE</span>
            </div>
            <ul className="space-y-2 nav-item text-lg">
              {DISCOVER_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="hover:text-[#CCFF00] transition-colors">
                    <ScrambleText text={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div className="p-8 border-b md:border-b-0 md:border-r border-[#333] font-mono">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 bg-white"></div>
              <span className="label">CONNECT</span>
            </div>
            <ul className="space-y-3 text-white/80">
              {CONNECT_LINKS.map((item) => (
                <li key={item.label} className="hover:text-[#CCFF00] transition-colors">
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                  >
                    <ScrambleText text={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Details */}
          <div className="p-8 font-mono">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-2 h-2 bg-white"></div>
              <span className="label">DIRECT CONTACT</span>
            </div>
            <div className="label text-white/80 mb-2">EMAIL</div>
            <a
              href={`mailto:${RESUME_PROFILE.email}`}
              className="label block mb-6 text-white hover:text-[#0bff60] transition-colors break-all"
            >
              {RESUME_PROFILE.email}
            </a>
            <div className="label text-white/80 mb-2">PHONE</div>
            <a
              href={`tel:${RESUME_PROFILE.phone.replace(/\s+/g, '')}`}
              className="label block mb-8 text-white hover:text-[#0bff60] transition-colors"
            >
              {RESUME_PROFILE.phone}
            </a>
            <button
              type="button"
              onClick={onOpenCv}
              className="border border-white bg-transparent text-white px-6 py-4 label hover:bg-[#CCFF00] hover:text-black hover:border-[#CCFF00] transition-all w-full flex items-center justify-center gap-2"
            >
              <span>↓</span>
              <span>VIEW / DOWNLOAD CV</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
