import React, { useState } from 'react';
import { Code2, Cpu, Sigma } from 'lucide-react';
import { PORTFOLIO_CONFIG, SkillGroup } from '../portfolioConfig';

type FilterId = 'all' | SkillGroup['id'];

const GROUP_ICONS: Record<SkillGroup['id'], React.FC<{ className?: string }>> = {
  mathematics: Sigma,
  programming: Code2,
  technology: Cpu,
};

export const SkillsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? PORTFOLIO_CONFIG.skillGroups
      : PORTFOLIO_CONFIG.skillGroups.filter((g) => g.id === activeFilter);

  return (
    <section id="skills" className="relative border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
              Technical Skills
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Mathematical Rigor & Technical Stack
            </h2>
            <p className="text-sm sm:text-base text-slate-300">
              Core competencies across pure mathematics, programming languages,
              and modern computing domains. Skill descriptors are editable in{' '}
              <code className="font-mono text-xs text-[#00D9FF]">
                portfolioConfig.ts
              </code>
              .
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#101A35]/80 p-1.5 self-start"
          >
            {(
              [
                { id: 'all', label: 'All Domains' },
                { id: 'mathematics', label: 'Mathematics' },
                { id: 'programming', label: 'Programming' },
                { id: 'technology', label: 'Technology' },
              ] as { id: FilterId; label: string }[]
            ).map((tab) => {
              const selected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#00D9FF] ${
                    selected
                      ? 'bg-[#287BFF] text-white shadow-[0_0_16px_rgba(40,123,255,0.45)]'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-10">
          {visibleGroups.map((group) => {
            const Icon = GROUP_ICONS[group.id];
            return (
              <div key={group.id} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#101A35]"
                      style={{ color: group.accentHex }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        {group.title}
                      </h3>
                      <p className="text-xs text-slate-400">{group.subtitle}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {group.skills.length} disciplines
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {group.skills.map((skill) => (
                    <article
                      key={skill.name}
                      className="glass-panel glass-panel-hover perspective-card rounded-2xl p-5 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <h4 className="font-display text-base font-semibold text-white">
                            {skill.name}
                          </h4>
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full shrink-0"
                            style={{ backgroundColor: group.accentHex }}
                          />
                        </div>
                        <p className="text-xs leading-relaxed text-slate-300">
                          {skill.focusNote}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/10">
                        <p className="text-[11px] font-medium text-slate-400">
                          {skill.levelLabel}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
