import React from 'react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../portfolioConfig';

export const EducationSection: React.FC = () => {
  return (
    <section
      id="education"
      className="relative border-b border-white/10 py-16 sm:py-24 bg-[#101A35]/20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
            Education
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Academic Journey & Qualifications
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Academic records and dates are cleanly parameterized in{' '}
            <code className="font-mono text-xs text-[#00D9FF]">
              portfolioConfig.ts
            </code>{' '}
            so university years, grades, and coursework can be updated anytime.
          </p>
        </div>

        <div className="relative space-y-8 pl-6 sm:pl-10">
          {/* Vertical glowing timeline axis */}
          <div
            aria-hidden="true"
            className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px bg-gradient-to-b from-[#00D9FF] via-[#287BFF] to-[#8B5CF6]/30"
          />

          {PORTFOLIO_CONFIG.education.map((edu, index) => (
            <div key={edu.id} className="relative">
              {/* Timeline node */}
              <div
                aria-hidden="true"
                className="absolute -left-[22px] sm:-left-[34px] top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#00D9FF] bg-[#080B16] shadow-[0_0_16px_rgba(0,217,255,0.55)]"
              >
                <span className="h-2 w-2 rounded-full bg-[#287BFF]" />
              </div>

              <article className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between mb-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#00D9FF]">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <GraduationCap className="h-4 w-4" />
                        Stage 0{index + 1}
                      </span>
                      <span aria-hidden="true" className="text-slate-500">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-300">
                        <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {edu.location}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {edu.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-[#287BFF]">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex flex-col items-start md:items-end gap-1 text-xs font-mono">
                    <span className="inline-flex items-center gap-1.5 text-slate-200 tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-[#00D9FF]" />
                      {edu.period}
                    </span>
                    <span className="text-slate-400 tabular-nums">
                      {edu.gradeOrStatus}
                    </span>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-300 mb-5">
                  {edu.summary}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-300">
                  {edu.highlights.map((item, idx) => (
                    <React.Fragment key={item}>
                      <span>{item}</span>
                      {idx < edu.highlights.length - 1 && (
                        <span aria-hidden="true" className="text-[#287BFF]">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
