import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  ExternalLink,
  Eye,
  FolderGit2,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_CONFIG, ProjectItem } from '../portfolioConfig';

interface ProjectsSectionProps {
  onOpenMathLab?: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenMathLab,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [aiMlExpanded, setAiMlExpanded] = useState<boolean>(true);
  const [cardNotice, setCardNotice] = useState<Record<string, string>>({});
  const [modalNotice, setModalNotice] = useState<string | null>(null);

  const showUnavailableNotice = (
    projectId: string,
    linkType: 'demo' | 'github',
    inModal = false
  ) => {
    const message =
      linkType === 'demo'
        ? 'Live Demo Coming Soon'
        : 'Source Code Coming Soon';

    if (inModal) {
      setModalNotice(message);
    } else {
      setCardNotice((prev) => ({
        ...prev,
        [projectId]: message,
      }));
    }
  };

  return (
    <section
      id="projects"
      className="relative border-b border-white/10 py-16 sm:py-24 bg-[#101A35]/15"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12 space-y-3">
          <p className="text-xs font-semibold tracking-wider text-[#00D9FF]">
            Featured Academic Projects
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Applied Mathematics &amp; Software Systems
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Academic software architectures and mathematical applications
            transforming relational database theory, abstract algebra, and real
            analysis into interactive tools.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.projects.map((project) => {
            const notice = cardNotice[project.id];
            const liveUrl = project.liveDemoUrl?.trim();
            const studioUrl = project.aiStudioUrl?.trim();
            const repoUrl = project.githubUrl?.trim();

            return (
              <article
                key={project.id}
                className="glass-panel glass-panel-hover perspective-card rounded-2xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Project Visual Header */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#101A35]">
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B16]/85 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-3 left-4 right-4 text-xs font-medium text-[#00D9FF]">
                      {project.category}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    <h3 className="font-display text-xl font-bold text-white">
                      {project.title}
                    </h3>

                    <p className="text-sm leading-relaxed text-slate-300">
                      {project.shortDescription}
                    </p>

                    {/* Technologies */}
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-slate-400">
                        Technologies
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-[#00D9FF]">
                        {project.technologies.map((tech, idx) => (
                          <React.Fragment key={tech}>
                            <span>{tech}</span>
                            {idx < project.technologies.length - 1 && (
                              <span aria-hidden="true" className="text-slate-600">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="space-y-2 pt-2 border-t border-white/10">
                      <p className="text-xs font-semibold text-slate-400">
                        Key Features
                      </p>
                      <ul className="grid grid-cols-1 gap-1.5 text-xs text-slate-200">
                        {project.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#287BFF] shrink-0"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Expandable AI & ML Academic Modules */}
                    {project.isExpandableAiMl && project.aiMlModules && (
                      <div className="pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => setAiMlExpanded((prev) => !prev)}
                          aria-expanded={aiMlExpanded}
                          className="flex w-full min-h-[40px] items-center justify-between rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#8B5CF6]/20"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Layers className="h-4 w-4 text-[#8B5CF6]" />
                            Academic AI &amp; ML Modules (
                            {project.aiMlModules.length})
                          </span>
                          {aiMlExpanded ? (
                            <ChevronUp className="h-4 w-4 text-slate-300" />
                          ) : (
                            <ChevronDown className="h-4 w-4 text-slate-300" />
                          )}
                        </button>

                        {aiMlExpanded && (
                          <div className="mt-3 space-y-2.5">
                            {project.aiMlModules.map((mod) => (
                              <div
                                key={mod.title}
                                className="rounded-xl border border-white/10 bg-[#080B16]/70 p-3 space-y-1"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <h4 className="text-xs font-semibold text-white">
                                    {mod.title}
                                  </h4>
                                  <span className="text-[11px] text-[#00D9FF] whitespace-nowrap">
                                    {mod.focus}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-300 leading-relaxed">
                                  {mod.description}
                                </p>
                                <p className="font-mono text-[11px] text-[#8B5CF6]">
                                  {mod.mathBasis}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="border-t border-white/10 bg-[#080B16]/50 p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setModalNotice(null);
                        setSelectedProject(project);
                      }}
                      className="inline-flex min-h-[44px] sm:min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#287BFF] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1e68e6] focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View Details
                    </button>

                    {liveUrl ? (
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#00D9FF]/45 bg-[#00D9FF]/10 px-3 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#00D9FF] hover:bg-[#00D9FF]/20 focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-[#00D9FF]" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => showUnavailableNotice(project.id, 'demo')}
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#00D9FF]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 text-[#00D9FF]" />
                        Live Demo
                      </button>
                    )}

                    {studioUrl && (
                      <a
                        href={studioUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-3 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/25 focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        Google AI Studio
                      </a>
                    )}

                    {(repoUrl || !studioUrl) &&
                      (repoUrl ? (
                        <a
                          href={repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#8B5CF6]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          GitHub Repo
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            showUnavailableNotice(project.id, 'github')
                          }
                          className="inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#8B5CF6]/50 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00D9FF]"
                        >
                          <FolderGit2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          GitHub Repo
                        </button>
                      ))}
                  </div>

                  {notice && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex items-center justify-between gap-2 rounded-lg border border-[#00D9FF]/25 bg-[#101A35]/80 px-3 py-2 text-xs text-[#00D9FF]"
                    >
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        {notice}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCardNotice((prev) => {
                            const next = { ...prev };
                            delete next[project.id];
                            return next;
                          })
                        }
                        aria-label="Dismiss status message"
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 overflow-y-auto"
          onClick={() => {
            setModalNotice(null);
            setSelectedProject(null);
          }}
        >
          <div
            className="glass-panel relative my-8 w-full max-w-2xl rounded-2xl overflow-hidden text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => {
                setModalNotice(null);
                setSelectedProject(null);
              }}
              aria-label="Close project details"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#080B16]/85 border border-white/15 text-slate-200 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#101A35]">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div>
                <p className="text-xs font-medium text-[#00D9FF] mb-1">
                  {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                {selectedProject.fullOverview}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-white/10">
                <div>
                  <h4 className="text-xs font-semibold text-slate-400 mb-2">
                    Core Features
                  </h4>
                  <ul className="space-y-1.5 text-sm text-slate-200">
                    {selectedProject.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-slate-400 mb-2">
                    Technology Stack
                  </h4>
                  <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-200">
                    {selectedProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-lg border border-white/10 bg-[#080B16]/75 px-2.5 py-1"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  {selectedProject.id === 'mepco-bill-estimator' &&
                    onOpenMathLab && (
                      <button
                        type="button"
                        onClick={() => {
                          setModalNotice(null);
                          setSelectedProject(null);
                          onOpenMathLab();
                        }}
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-2 rounded-lg border border-[#00D9FF]/40 bg-[#00D9FF]/10 px-4 py-2 text-xs font-semibold text-[#00D9FF] hover:bg-[#00D9FF]/20"
                      >
                        Explore Curves in 3D Math Lab
                      </button>
                    )}

                  <div className="flex flex-wrap items-center gap-2 ml-auto">
                    {selectedProject.liveDemoUrl?.trim() ? (
                      <a
                        href={selectedProject.liveDemoUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg bg-[#287BFF] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1e68e6]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          showUnavailableNotice(selectedProject.id, 'demo', true)
                        }
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg bg-[#287BFF] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#1e68e6]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </button>
                    )}

                    {selectedProject.aiStudioUrl?.trim() && (
                      <a
                        href={selectedProject.aiStudioUrl.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-4 py-2 text-xs font-semibold text-white whitespace-nowrap hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/25"
                      >
                        <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        Google AI Studio
                      </a>
                    )}

                    {(selectedProject.githubUrl?.trim() ||
                      !selectedProject.aiStudioUrl?.trim()) &&
                      (selectedProject.githubUrl?.trim() ? (
                        <a
                          href={selectedProject.githubUrl.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap hover:border-[#8B5CF6]/50 hover:text-white"
                        >
                          <Code2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          GitHub Repository
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            showUnavailableNotice(
                              selectedProject.id,
                              'github',
                              true
                            )
                          }
                          className="inline-flex min-h-[44px] sm:min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap hover:border-[#8B5CF6]/50 hover:text-white"
                        >
                          <Code2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                          GitHub Repository
                        </button>
                      ))}
                  </div>
                </div>

                {modalNotice && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex items-center justify-between gap-2 rounded-lg border border-[#00D9FF]/25 bg-[#101A35]/80 px-3.5 py-2.5 text-xs text-[#00D9FF]"
                  >
                    <span className="inline-flex items-center gap-2 font-medium">
                      <Clock className="h-3.5 w-3.5 shrink-0" />
                      {modalNotice}
                    </span>
                    <button
                      type="button"
                      onClick={() => setModalNotice(null)}
                      aria-label="Dismiss status message"
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
