import React from 'react';
import { BookOpen, Cpu, Sigma } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../portfolioConfig';

const CARD_ICONS = [BookOpen, Sigma, Cpu];

export const AboutSection: React.FC = () => {
  const { about, personal } = PORTFOLIO_CONFIG;

  return (
    <section
      id="about"
      className="relative border-b border-white/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
              About Me
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {about.heading}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              {about.lead}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {about.cards.map((card, index) => {
            const Icon = CARD_ICONS[index % CARD_ICONS.length];
            return (
              <article
                key={card.title}
                className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#287BFF]/25 to-[#8B5CF6]/25 border border-[#287BFF]/35 text-[#00D9FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white mb-3">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {card.detail}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
                  <span>{personal.university}</span>
                  <span className="text-[#00D9FF]">{personal.location}</span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
