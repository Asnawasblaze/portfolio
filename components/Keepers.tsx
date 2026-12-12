import React from 'react';
import ScrambleText from './ScrambleText';

const cards = [
  {
    title: 'CROPNOW // LEAD',
    tag: 'APR — DEC 2026',
    subtitle: 'Associate Product & Tech Lead',
    detail: 'SEED rover architecture, Nest Dashboard 2.0 redesign, Flutter prototype & 3-member team coordination.',
    image: '/highlights/cropnow-rover.jpg',
    width: 'w-[380px]',
    height: 'h-[470px]',
    top: 'top-0',
    left: 'left-0',
    href: '#career',
  },
  {
    title: 'INFIPOST // ENGINEER',
    tag: 'DEC 2025 — MAR 2026',
    subtitle: 'Product Engineer',
    detail: 'Human Task (React/Node) & AI Task multi-LLM workflow architecture with RAG, Vector DBs & MCP.',
    image: '/highlights/infipost-ai.jpg',
    width: 'w-[350px]',
    height: 'h-[430px]',
    top: 'top-[90px]',
    left: 'left-[350px]',
    href: '#career',
  },
  {
    title: 'AKVORIX // AGENTIC AI',
    tag: 'FREELANCE',
    subtitle: 'Agentic AI Developer',
    detail: 'Autonomous AI agents, intelligent workflow automation & Agentic AI solutions at akvorix.com.',
    image: '/highlights/akvorix-agents.jpg',
    width: 'w-[370px]',
    height: 'h-[390px]',
    top: 'top-[40px]',
    left: 'left-[740px]',
    href: 'https://akvorix.com',
    external: true,
  },
  {
    title: 'CRIZA // SOFTWARE & AI',
    tag: 'FREELANCE',
    subtitle: 'Software & AI Developer',
    detail: 'Custom software engineering, AI agent systems & automation solutions at criza.dev.',
    image: '/highlights/criza-software.jpg',
    width: 'w-[330px]',
    height: 'h-[450px]',
    top: 'top-[500px]',
    left: 'left-[80px]',
    href: 'https://criza.dev',
    external: true,
  },
  {
    title: 'REVA // AI CLUB',
    tag: '5+ WORKSHOPS',
    subtitle: 'Session Facilitator — MCA',
    detail: 'Hands-on coding sessions on n8n, Google AI Studio, Opal, Bonsai, OpenCode, Higgsfield, Antigravity & Claude.',
    image: '/highlights/reva-workshops.jpg',
    width: 'w-[390px]',
    height: 'h-[410px]',
    top: 'top-[540px]',
    left: 'left-[450px]',
    href: '#leadership',
  },
  {
    title: 'EDUCATION // MCA & BCA',
    tag: 'CGPA 8.21 / 7.68',
    subtitle: 'REVA University & JMC',
    detail: 'Master of Computer Applications (Dec 2024 – Aug 2026) & Bachelor of Computer Applications.',
    image: '/highlights/education-degree.jpg',
    width: 'w-[360px]',
    height: 'h-[440px]',
    top: 'top-[580px]',
    left: 'left-[880px]',
    href: '#story',
  },
];

const Keepers: React.FC = () => {
  return (
    <section id="highlights" data-theme="light" className="bg-white text-black w-full">
      <div className="py-16 lg:py-24 px-5 sm:px-8 md:px-16 max-w-[1400px] mx-auto relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 lg:mb-16 gap-4">
          <div>
            <div className="label text-black/60 mb-3">// KEY MILESTONES</div>
            <h2 className="page-title">
              <ScrambleText text="HIGHLIGHTS" />
            </h2>
          </div>
          <p className="body-text opacity-70 max-w-md">
            Snapshot across product leadership, Agentic AI engineering, community workshops, and
            academic milestones.
          </p>
        </div>

        <div className="relative min-h-[1020px] w-full hidden lg:block">
          {cards.map((card, idx) => (
            <a
              key={idx}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className={`absolute ${card.width} ${card.height} ${card.top} ${card.left} bg-[#08060E] text-white border border-black/15 overflow-hidden cursor-pointer hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 group flex flex-col justify-between p-7`}
            >
              <img
                src={card.image}
                alt={card.subtitle}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-black/90" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#0bff60]"></div>
                  <span className="label text-white/95">
                    <ScrambleText text={card.title} />
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#CCFF00] tracking-wider bg-black/50 px-2 py-0.5 rounded">
                  {card.tag}
                </span>
              </div>

              <div className="relative z-10 mt-auto">
                <h3 className="h3 text-white mb-3 group-hover:text-[#CCFF00] transition-colors">
                  {card.subtitle}
                </h3>
                <p className="body-text text-white/85 text-sm">{card.detail}</p>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile / Tablet Fallback Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {cards.map((card, idx) => (
            <a
              key={idx}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noopener noreferrer' : undefined}
              className="w-full min-h-[260px] sm:min-h-[300px] relative bg-[#08060E] text-white border border-black/15 overflow-hidden shadow-lg p-5 sm:p-6 flex flex-col justify-between group"
            >
              <img
                src={card.image}
                alt={card.subtitle}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-black/90" />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-[#0bff60]"></div>
                  <span className="label text-white/95">
                    <ScrambleText text={card.title} />
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[#CCFF00] bg-black/50 px-2 py-0.5 rounded">
                  {card.tag}
                </span>
              </div>
              <div className="relative z-10 mt-8">
                <h3 className="h3 text-white mb-2">{card.subtitle}</h3>
                <p className="body-text text-white/85 text-sm">{card.detail}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Keepers;
