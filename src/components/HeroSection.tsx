import React, { useState } from 'react';
import {
  ArrowDownRight,
  Download,
  FileText,
  Mail,
  MapPin,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../portfolioConfig';
import { HeroBackground3D } from './HeroBackground3D';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
}

const FLOATING_FORMULAS = [
  {
    id: 'euler',
    tex: 'e^{iπ} + 1 = 0',
    label: 'Euler Identity',
    className: 'hidden sm:block -top-5 -left-6 lg:-left-10',
  },
  {
    id: 'gradient',
    tex: 'θ ← θ − α∇J(θ)',
    label: 'Gradient Descent',
    className: 'hidden sm:block -bottom-4 -right-4 lg:-right-8',
  },
  {
    id: 'integral',
    tex: '∫ e^(−x²) dx = √π',
    label: 'Gaussian Integral',
    className: 'hidden lg:block top-1/2 -left-16 -translate-y-1/2',
  },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const { personal } = PORTFOLIO_CONFIG;

  const handleCvClick = () => {
    if (personal.cvUrl) {
      const link = document.createElement('a');
      link.href = personal.cvUrl;
      link.download = 'Muhammad_Akram_CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setCvModalOpen(true);
    }
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100vh-65px)] items-center overflow-hidden border-b border-white/10 py-14 sm:py-20 lg:py-24"
    >
      <HeroBackground3D />

      {/* Subtle radial readability scrim behind left text column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#080B16]/40 via-[#080B16]/35 to-[#080B16]"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Academic Typography & Actions */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#00D9FF]">
              <span>{personal.degree}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-slate-200">{personal.university}</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                {personal.location}
              </span>
            </div>

            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]"
            >
              {personal.heroGreeting}
            </h1>

            <p className="font-display text-lg sm:text-xl font-semibold tracking-wide bg-gradient-to-r from-[#00D9FF] via-[#287BFF] to-[#8B5CF6] bg-clip-text text-transparent">
              {personal.professionalTitle}
            </p>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
              {personal.heroDescription}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#287BFF] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_10px_30px_rgba(40,123,255,0.38)] transition-all duration-200 hover:bg-[#1e68e6] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#00D9FF]/40 bg-[#101A35]/80 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#00D9FF] hover:bg-[#101A35] hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
              >
                <Mail className="h-4 w-4 text-[#00D9FF]" />
                Contact Me
              </button>

              <button
                type="button"
                onClick={handleCvClick}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#8B5CF6]/60 hover:text-white hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00D9FF]"
              >
                <Download className="h-4 w-4 text-[#8B5CF6]" />
                Download CV
              </button>
            </div>

            {/* Clean Unboxed Focus Areas Row */}
            <div className="pt-4 border-t border-white/10">
              <p className="text-xs font-medium text-slate-400 mb-2">
                Academic & Technical Focus
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-slate-200">
                {PORTFOLIO_CONFIG.interestsSummary.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    {idx < PORTFOLIO_CONFIG.interestsSummary.length - 1 && (
                      <span aria-hidden="true" className="text-[#287BFF]">
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Original Profile Photograph inside 3D Glassmorphism Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative flex items-center justify-center p-4 sm:p-6">
              {/* Rotating Orbital Ring Accent */}
              <div
                aria-hidden="true"
                className="animate-orbit-slow pointer-events-none absolute inset-0 rounded-full border border-dashed border-[#287BFF]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#287BFF]/25 via-[#8B5CF6]/20 to-[#00D9FF]/25 blur-2xl"
              />

              {/* 3D Floating Glassmorphism Portrait Frame */}
              <div className="animate-float-gentle relative rounded-full p-[3px] bg-gradient-to-br from-[#287BFF] via-[#00D9FF] to-[#8B5CF6] shadow-[0_20px_65px_rgba(40,123,255,0.35),0_0_45px_rgba(139,92,246,0.28)]">
                <div className="rounded-full bg-[#080B16]/90 p-2 sm:p-2.5">
                  <div className="relative h-64 w-64 sm:h-80 sm:w-80 overflow-hidden rounded-full border border-white/15 bg-[#101A35]">
                    <img
                      src={personal.profilePhotoUrl}
                      alt={personal.profilePhotoAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Animated Mathematical Formula Overlays */}
              {FLOATING_FORMULAS.map((formula) => (
                <div
                  key={formula.id}
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${formula.className} rounded-xl border border-white/15 bg-[#101A35]/90 px-3.5 py-2 shadow-lg`}
                >
                  <div className="font-mono text-xs sm:text-sm font-medium text-[#00D9FF] whitespace-nowrap">
                    {formula.tex}
                  </div>
                  <div className="text-[11px] text-slate-400 whitespace-nowrap">
                    {formula.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Configurable CV Modal (No Fake Download) */}
      {cvModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setCvModalOpen(false)}
        >
          <div
            className="glass-panel relative w-full max-w-md rounded-2xl p-6 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCvModalOpen(false)}
              aria-label="Close CV dialog"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#287BFF]/20 border border-[#287BFF]/40 text-[#00D9FF]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h2
                  id="cv-modal-title"
                  className="font-display text-lg font-semibold text-white"
                >
                  CV Download Configuration
                </h2>
                <p className="text-xs text-slate-400">
                  {personal.fullName} · {personal.degree}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-300 mb-4">
              No placeholder or generated CV file is attached yet. To enable a
              real PDF download for visitors, place your CV file inside{' '}
              <code className="font-mono text-xs text-[#00D9FF] bg-[#080B16] px-1.5 py-0.5 rounded">
                /public/assets/
              </code>{' '}
              and set{' '}
              <code className="font-mono text-xs text-[#00D9FF] bg-[#080B16] px-1.5 py-0.5 rounded">
                personal.cvUrl
              </code>{' '}
              in{' '}
              <code className="font-mono text-xs text-slate-200">
                src/portfolioConfig.ts
              </code>
              .
            </p>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <a
                href={`mailto:${personal.email}?subject=${encodeURIComponent(
                  'Request for Academic CV — Muhammad Akram'
                )}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#287BFF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e68e6]"
              >
                <Mail className="h-3.5 w-3.5" />
                Request CV via Email
              </a>
              <button
                type="button"
                onClick={() => setCvModalOpen(false)}
                className="inline-flex min-h-[40px] items-center rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-white/5"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
