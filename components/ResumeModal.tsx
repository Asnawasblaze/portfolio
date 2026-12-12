import React, { useEffect } from 'react';
import {
  RESUME_PROFILE,
  EXPERIENCES,
  SKILL_CATEGORIES,
  LEADERSHIP_ITEMS,
  EDUCATION,
  CERTIFICATIONS,
} from '../data/resume';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const buildPlainTextResume = (): string => {
  const lines: string[] = [
    RESUME_PROFILE.name,
    `${RESUME_PROFILE.location} | ${RESUME_PROFILE.phone} | ${RESUME_PROFILE.linkedinLabel} | ${RESUME_PROFILE.email}`,
    '',
    'PROFESSIONAL SUMMARY',
    RESUME_PROFILE.summary,
    '',
    'PROFESSIONAL EXPERIENCE',
  ];

  EXPERIENCES.forEach((exp) => {
    lines.push(`${exp.company} (${exp.period})`);
    lines.push(`${exp.role}${exp.promotionNote ? ` (${exp.promotionNote})` : ''}`);
    exp.highlights.forEach((h) => lines.push(`• ${h}`));
    if (exp.techStack?.length) {
      lines.push(`Technology environment: ${exp.techStack.join(', ')}.`);
    }
    lines.push('');
  });

  lines.push('TECHNICAL SKILLS');
  SKILL_CATEGORIES.forEach((cat) => {
    const cleanLabel = cat.label.replace(/^\d+\s*\/\/\s*/, '');
    lines.push(`${cleanLabel}: ${cat.items.join(', ')}.`);
  });
  lines.push('');

  lines.push('TECHNICAL LEADERSHIP & INITIATIVES');
  LEADERSHIP_ITEMS.forEach((item) => {
    lines.push(
      `${item.role} | ${item.organization}${item.subtitle ? ` — ${item.subtitle}` : ''}`
    );
    lines.push(`• ${item.description}`);
  });
  lines.push('');

  lines.push('EDUCATION');
  EDUCATION.forEach((edu) => {
    lines.push(`${edu.institution} | ${edu.degree} (CGPA: ${edu.cgpa}) | ${edu.period}`);
  });
  lines.push('');

  lines.push('CERTIFICATIONS & PROFESSIONAL DEVELOPMENT');
  CERTIFICATIONS.forEach((cert) => {
    lines.push(`${cert.title} | ${cert.issuer} | ${cert.period}`);
  });

  return lines.join('\n');
};

const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([buildPlainTextResume()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Asnawas_A_Resume.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-[1100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-4 md:p-8 print:p-0 print:bg-white print:static"
      onClick={onClose}
    >
      <div
        className="bg-white text-black w-full max-w-[900px] max-h-[92dvh] overflow-y-auto rounded-lg shadow-2xl border border-black/15 print:max-h-none print:shadow-none print:border-none print:rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="sticky top-0 z-10 bg-[#08060E] text-white px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-white/10 print:hidden">
          <div className="font-mono text-[11px] sm:text-xs tracking-widest uppercase text-[#CCFF00]">
            RESUME // {RESUME_PROFILE.name}
          </div>
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="px-3 sm:px-4 py-2 bg-[#CCFF00] text-black font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors"
            >
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadTxt}
              className="px-3 sm:px-4 py-2 border border-white/30 text-white font-mono text-[11px] sm:text-xs uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
            >
              Download .TXT
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="px-3 py-2 border border-white/20 text-white font-mono text-xs hover:border-[#CCFF00] hover:text-[#CCFF00]"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Printable ATS Resume Body */}
        <div id="printable-cv" className="p-5 sm:p-8 md:p-12 font-sans text-black space-y-5 sm:space-y-6">
          <header className="text-center border-b border-black pb-4">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-black font-display">
              {RESUME_PROFILE.name}
            </h2>
            <p className="text-xs md:text-sm text-black/80 mt-2 break-words">
              {RESUME_PROFILE.location} | {RESUME_PROFILE.phone} |{' '}
              <a
                href={RESUME_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                {RESUME_PROFILE.linkedinLabel}
              </a>{' '}
              |{' '}
              <a href={`mailto:${RESUME_PROFILE.email}`} className="underline">
                {RESUME_PROFILE.email}
              </a>
            </p>
          </header>

          <section>
            <h3 className="text-xs font-bold tracking-widest uppercase border-b border-black/30 pb-1 mb-2">
              Professional Summary
            </h3>
            <p className="text-sm leading-relaxed text-black/90">{RESUME_PROFILE.summary}</p>
          </section>

          <section>
            <h3 className="text-xs font-bold tracking-widest uppercase border-b border-black/30 pb-1 mb-3">
              Professional Experience
            </h3>
            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id}>
                  <div className="flex flex-wrap justify-between items-baseline gap-2">
                    <span className="font-bold text-sm">{exp.company}</span>
                    <span className="text-xs text-black/70">{exp.period}</span>
                  </div>
                  <div className="text-sm font-semibold italic text-black/90">
                    {exp.role}
                    {exp.promotionNote ? ` (${exp.promotionNote})` : ''}
                  </div>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1 text-xs md:text-sm text-black/85">
                    {exp.highlights.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                  {exp.techStack && (
                    <p className="text-xs text-black/75 mt-1">
                      <span className="font-semibold">Technology environment:</span>{' '}
                      {exp.techStack.join(', ')}.
                    </p>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold tracking-widest uppercase border-b border-black/30 pb-1 mb-2">
              Technical Skills
            </h3>
            <div className="space-y-1.5 text-xs md:text-sm">
              {SKILL_CATEGORIES.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold">
                    {cat.label.replace(/^\d+\s*\/\/\s*/, '')}:
                  </span>{' '}
                  {cat.items.join(', ')}.
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold tracking-widest uppercase border-b border-black/30 pb-1 mb-2">
              Technical Leadership &amp; Initiatives
            </h3>
            <div className="space-y-2.5 text-xs md:text-sm">
              {LEADERSHIP_ITEMS.map((item) => (
                <div key={item.id}>
                  <div className="font-semibold">
                    {item.role} | {item.organization}
                    {item.subtitle ? ` — ${item.subtitle}` : ''}
                  </div>
                  <p className="text-black/85 pl-3">• {item.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold tracking-widest uppercase border-b border-black/30 pb-1 mb-2">
              Education
            </h3>
            <div className="space-y-1.5 text-xs md:text-sm">
              {EDUCATION.map((edu) => (
                <div key={edu.id} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <span className="font-semibold">{edu.institution}</span> | {edu.degree} (CGPA:{' '}
                    {edu.cgpa})
                  </span>
                  <span className="text-black/70">{edu.period}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-bold tracking-widest uppercase border-b border-black/30 pb-1 mb-2">
              Certifications &amp; Professional Development
            </h3>
            <div className="space-y-1 text-xs md:text-sm">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="flex flex-wrap justify-between gap-2">
                  <span>
                    <span className="font-semibold">{cert.title}</span> | {cert.issuer}
                  </span>
                  <span className="text-black/70">{cert.period}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
