import React from 'react';
import { Award, Compass } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../portfolioConfig';

const ACCENT_CLASSES = {
  blue: 'from-[#287BFF]/25 to-[#287BFF]/5 border-[#287BFF]/35 text-[#287BFF]',
  purple: 'from-[#8B5CF6]/25 to-[#8B5CF6]/5 border-[#8B5CF6]/35 text-[#8B5CF6]',
  cyan: 'from-[#00D9FF]/25 to-[#00D9FF]/5 border-[#00D9FF]/35 text-[#00D9FF]',
};

const InterestVisualSvg: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'real-analysis':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <path
            d="M8 44C18 44 20 18 32 18C44 18 46 34 56 20"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="8"
            y1="26"
            x2="56"
            y2="26"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeDasharray="3 3"
          />
          <circle cx="32" cy="18" r="3.5" fill="currentColor" />
        </svg>
      );
    case 'artificial-intelligence':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <polygon
            points="32,8 52,20 52,44 32,56 12,44 12,20"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="2" />
          <line x1="32" y1="8" x2="32" y2="26" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="52" y1="44" x2="37" y2="35" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="12" y1="44" x2="27" y2="35" stroke="currentColor" strokeOpacity="0.5" />
        </svg>
      );
    case 'machine-learning':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <circle cx="14" cy="20" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="14" cy="44" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="14" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="50" r="4" stroke="currentColor" strokeWidth="2" />
          <circle cx="50" cy="32" r="5" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
          <path
            d="M18 20L28 14M18 20L28 32M18 44L28 32M18 44L28 50M36 14L45 30M36 32H45M36 50L45 34"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'mathematical-modeling':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <path
            d="M10 48L24 34L36 40L54 14"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="10"
            y="10"
            width="44"
            height="44"
            rx="6"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'database-systems':
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <ellipse cx="32" cy="16" rx="18" ry="6" stroke="currentColor" strokeWidth="2" />
          <path
            d="M14 16V48C14 51.3 22 54 32 54C42 54 50 51.3 50 48V16"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M14 32C14 35.3 22 38 32 38C42 38 50 35.3 50 32"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="2"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
          <rect x="10" y="14" width="44" height="36" rx="5" stroke="currentColor" strokeWidth="2" />
          <path d="M24 28L18 33L24 38M40 28L46 33L40 38M35 25L29 41" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
};

export const InterestsAndAchievements: React.FC = () => {
  return (
    <>
      {/* Academic Interests */}
      <section
        id="interests"
        className="relative border-b border-white/10 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
              Academic Interests
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Core Domains of Exploration
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Six interconnected mathematical and technological disciplines
              guiding my undergraduate research and software projects.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CONFIG.interests.map((item) => (
              <article
                key={item.id}
                className="glass-panel glass-panel-hover perspective-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-gradient-to-br ${
                        ACCENT_CLASSES[item.accent]
                      }`}
                    >
                      <InterestVisualSvg id={item.id} />
                    </div>
                    <span className="font-mono text-xs text-slate-400">
                      {item.formulaHint}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center gap-2 text-xs text-slate-400">
                  <Compass className="h-3.5 w-3.5 text-[#00D9FF]" />
                  <span>Active Academic Focus</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements & Certificates */}
      <section
        id="achievements"
        className="relative border-b border-white/10 py-16 sm:py-24 bg-[#101A35]/20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
                Achievements & Certificates
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              >
                Credentials, Workshops & Academic Honors
              </h2>
              <p className="text-sm sm:text-base text-slate-300">
                Structured sections for Academic Certificates, Workshops,
                Training Programs, University Achievements, and Competitions—ready
                to populate with verified records in{' '}
                <code className="font-mono text-xs text-[#00D9FF]">
                  portfolioConfig.ts
                </code>
                .
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PORTFOLIO_CONFIG.achievements.map((ach) => (
              <article
                key={ach.id}
                className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-semibold text-[#00D9FF]">
                      {ach.category}
                    </span>
                    <span className="font-mono text-slate-400 tabular-nums">
                      {ach.year}
                    </span>
                  </div>

                  <div className="flex items-start gap-3 mb-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 text-[#8B5CF6]">
                      <Award className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        {ach.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {ach.issuer}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-300">
                    {ach.details}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 text-xs text-slate-400">
                  Status: <span className="text-slate-200">{ach.credentialStatus}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
