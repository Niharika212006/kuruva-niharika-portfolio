import {
  Award,
  BookOpen,
  Code2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useState } from 'react';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';
import { BrowserMockup } from '../components/BrowserMockup';
import { GitHubProfileCard } from '../components/GitHubProfileCard';
import { Reveal } from '../components/Reveal';
import { GitHubIcon } from '../components/SocialIcons';
import { portfolioData, type ProjectItem } from '../data/portfolio';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onOpenCertificate: (certId: string) => void;
}

export function ProjectsSection({
  onSelectProject,
  onOpenCertificate,
}: ProjectsSectionProps) {
  const [careAiArchTab, setCareAiArchTab] = useState<'system' | 'rag'>('system');

  const careAi = portfolioData.projects[0];
  const resumeAnalyzer = portfolioData.projects[1];
  const collegeEvents = portfolioData.projects[2];
  const realEstateChain = portfolioData.projects[3];

  return (
    <section id="projects" className="border-b border-[#243044]/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
            Featured Engineering Work
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {portfolioData.projectsSection.heading}
          </h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#94A3B8]">
            {portfolioData.projectsSection.supportingText}
          </p>
        </Reveal>

        <div className="mt-12 space-y-8">
          {/* PROJECT 01 — CAREAI (Primary Featured Flagship Card) */}
          <Reveal>
            <article className="relative overflow-hidden rounded-2xl border border-[#60A5FA]/35 bg-gradient-to-b from-[#111827] to-[#0D1322] p-6 shadow-2xl shadow-black/40 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    'radial-gradient(360px circle at 92% 8%, rgba(96, 165, 250, 0.11), transparent 70%)',
                }}
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-[#243044] pb-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#60A5FA] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#080C16]">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    PRIMARY FEATURED · 01
                  </span>
                  <span className="rounded-md border border-[#A78BFA]/35 bg-[#A78BFA]/10 px-2.5 py-1 font-['JetBrains_Mono'] text-xs text-[#E9D5FF]">
                    Collaborative Academic Project
                  </span>
                </div>
                <span className="font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                  {careAi.category}
                </span>
              </div>

              <div className="relative mt-6 grid items-start gap-8 lg:grid-cols-12">
                {/* Left details */}
                <div className="min-w-0 lg:col-span-5">
                  <h3 className="font-['Space_Grotesk'] text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
                    {careAi.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {careAi.description}
                  </p>

                  {/* 5 Roles */}
                  {careAi.userRoles && (
                    <div className="mt-5">
                      <p className="font-['JetBrains_Mono'] text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                        Five Role-Scoped Portals
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-1.5">
                        {careAi.userRoles.map((role) => (
                          <li
                            key={role}
                            className="rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 text-xs font-medium text-[#E2E8F0]"
                          >
                            {role}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Highlights */}
                  <ul className="mt-5 space-y-2">
                    {careAi.candidateContributions.slice(0, 3).map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#94A3B8] sm:text-sm"
                      >
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {careAi.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[#243044] bg-[#080C16] px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-[#CBD5E1]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Buttons */}
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {careAi.links.liveDemo && (
                      <a
                        href={careAi.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#60A5FA] px-4 py-2 text-xs font-semibold text-[#080C16] transition-colors hover:bg-[#93C5FD] sm:text-sm"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>View Live Demo</span>
                      </a>
                    )}
                    {careAi.links.github && (
                      <a
                        href={careAi.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] bg-[#0B1120] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA] sm:text-sm"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>View Source Code</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(careAi)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#A78BFA]/45 bg-[#A78BFA]/10 px-4 py-2 text-xs font-semibold text-[#E9D5FF] transition-colors hover:bg-[#A78BFA]/20 sm:text-sm"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Explore Case Study</span>
                    </button>
                  </div>
                </div>

                {/* Right: Real Screenshot Gallery */}
                <div className="min-w-0 lg:col-span-7">
                  <BrowserMockup
                    screenshots={careAi.screenshots}
                    urlLabel="care-ai-beryl.vercel.app"
                  />
                </div>
              </div>

              {/* Interactive System vs RAG Architecture Diagram */}
              <div className="relative mt-8 border-t border-[#243044] pt-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h4 className="font-['Space_Grotesk'] text-sm font-semibold text-[#F8FAFC]">
                      Architecture &amp; Permission-Scoped RAG Pipeline
                    </h4>
                    <p className="text-xs text-[#94A3B8]">
                      Switch views to inspect the full-stack request lifecycle or role-scoped retrieval workflow.
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="CareAI architecture view"
                    className="inline-flex rounded-lg border border-[#243044] bg-[#080C16] p-1"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={careAiArchTab === 'system'}
                      onClick={() => setCareAiArchTab('system')}
                      className={`rounded-md px-3 py-1.5 font-['JetBrains_Mono'] text-xs transition-colors ${
                        careAiArchTab === 'system'
                          ? 'bg-[#60A5FA] font-semibold text-[#080C16]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      System Architecture
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={careAiArchTab === 'rag'}
                      onClick={() => setCareAiArchTab('rag')}
                      className={`rounded-md px-3 py-1.5 font-['JetBrains_Mono'] text-xs transition-colors ${
                        careAiArchTab === 'rag'
                          ? 'bg-[#A78BFA] font-semibold text-[#080C16]'
                          : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                      }`}
                    >
                      Role-Scoped RAG Flow
                    </button>
                  </div>
                </div>

                {careAiArchTab === 'system' ? (
                  <ArchitectureDiagram
                    title="CareAI System Architecture"
                    subtitle="React Frontend → FastAPI REST API → Authentication & RBAC → Application Services → PostgreSQL / Role-Scoped RAG → Google Gemini → Structured Response Validation → UI"
                    layers={careAi.systemArchitecture}
                    compact
                  />
                ) : (
                  <ArchitectureDiagram
                    title={careAi.secondaryArchitectureTitle}
                    subtitle={careAi.secondaryArchitectureNote}
                    layers={careAi.secondaryArchitecture ?? []}
                    compact
                  />
                )}

                <p className="mt-3 text-xs text-[#94A3B8]">
                  {careAi.disclaimer}
                </p>
              </div>
            </article>
          </Reveal>

          {/* PROJECT 02 — AI-POWERED RESUME ANALYZER */}
          <Reveal>
            <article className="overflow-hidden rounded-2xl border border-[#243044] bg-[#111827] p-6 transition-colors hover:border-[#60A5FA]/40 sm:p-8">
              <div className="grid items-center gap-8 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-6">
                  <BrowserMockup
                    screenshots={resumeAnalyzer.screenshots}
                    urlLabel="ai-resume-analyzer-seven-amber-32.vercel.app"
                  />
                </div>

                <div className="min-w-0 lg:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md border border-[#60A5FA]/35 bg-[#60A5FA]/10 px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#60A5FA]">
                      PROJECT {resumeAnalyzer.number}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                      {resumeAnalyzer.category}
                    </span>
                  </div>

                  <h3 className="mt-3 font-['Space_Grotesk'] text-2xl font-bold text-[#F8FAFC]">
                    {resumeAnalyzer.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {resumeAnalyzer.description}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {resumeAnalyzer.keyFeatures.slice(0, 6).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#94A3B8]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]"
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {resumeAnalyzer.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-[#E2E8F0]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 rounded-lg border border-[#243044] bg-[#0B1120] px-3.5 py-2 text-xs leading-relaxed text-[#94A3B8]">
                    {resumeAnalyzer.disclaimer}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {resumeAnalyzer.links.liveDemo && (
                      <a
                        href={resumeAnalyzer.links.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#60A5FA] px-4 py-2 text-xs font-semibold text-[#080C16] transition-colors hover:bg-[#93C5FD] sm:text-sm"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        <span>View Live Demo</span>
                      </a>
                    )}
                    {resumeAnalyzer.links.github && (
                      <a
                        href={resumeAnalyzer.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] bg-[#0B1120] px-4 py-2 text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA] sm:text-sm"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>View Source Code</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(resumeAnalyzer)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#A78BFA]/45 bg-[#A78BFA]/10 px-4 py-2 text-xs font-semibold text-[#E9D5FF] transition-colors hover:bg-[#A78BFA]/20 sm:text-sm"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Explore Case Study</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-7 border-t border-[#243044] pt-6">
                <ArchitectureDiagram
                  title="Resume Evaluation Pipeline"
                  subtitle="Resume Upload → Document Parsing → Structured Information Extraction → Job Description Analysis → Groq LLM Evaluation → Personalized Feedback → PDF Report"
                  layers={resumeAnalyzer.systemArchitecture}
                  compact
                />
              </div>
            </article>
          </Reveal>

          {/* PROJECTS 03 & 04 — Asymmetric Two-Column Bento Row */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* PROJECT 03 — COLLEGE EVENT MANAGEMENT SYSTEM */}
            <Reveal>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#243044] bg-[#111827] p-6 transition-colors hover:border-[#60A5FA]/45 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#60A5FA]">
                      <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                      PROJECT {collegeEvents.number}
                    </span>
                    <span className="rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                      Verified Repo Scaffold
                    </span>
                  </div>

                  <h3 className="mt-4 font-['Space_Grotesk'] text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                    {collegeEvents.title}
                  </h3>
                  <p className="mt-1 font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                    {collegeEvents.category}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {collegeEvents.description}
                  </p>

                  {collegeEvents.repoVerificationNote && (
                    <p className="mt-4 rounded-xl border border-[#243044] bg-[#0B1120] p-3.5 text-xs leading-relaxed text-[#94A3B8]">
                      {collegeEvents.repoVerificationNote}
                    </p>
                  )}

                  <div className="mt-4">
                    <ArchitectureDiagram
                      title="Observed Repository Setup"
                      layers={collegeEvents.systemArchitecture}
                      compact
                    />
                  </div>
                </div>

                <div className="mt-6 border-t border-[#243044] pt-5">
                  <ul className="mb-4 flex flex-wrap gap-1.5">
                    {collegeEvents.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-[#E2E8F0]"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2.5">
                    {collegeEvents.links.github && (
                      <a
                        href={collegeEvents.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] bg-[#0B1120] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA] sm:text-sm"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>View Source Code</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(collegeEvents)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] px-4 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#60A5FA]/60 hover:text-[#F8FAFC] sm:text-sm"
                    >
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      <span>Technical Details</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* PROJECT 04 — REALESTATECHAIN */}
            <Reveal delay={0.06}>
              <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#A78BFA]/35 bg-gradient-to-br from-[#111827] to-[#131129] p-6 transition-colors hover:border-[#A78BFA]/60 sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#E9D5FF]">
                      <Award className="h-3.5 w-3.5" aria-hidden="true" />
                      5TH PLACE FINALIST · PROJECT {realEstateChain.number}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#C4B5FD]">
                      Innovergence XXV
                    </span>
                  </div>

                  <h3 className="mt-4 font-['Space_Grotesk'] text-xl font-bold text-[#F8FAFC] sm:text-2xl">
                    {realEstateChain.title}
                  </h3>
                  <p className="mt-1 font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                    {realEstateChain.category}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {realEstateChain.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {realEstateChain.keyFeatures.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#CBD5E1] sm:text-sm"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <ArchitectureDiagram
                      title="Hackathon Concept Flow"
                      layers={realEstateChain.systemArchitecture}
                      compact
                    />
                  </div>
                </div>

                <div className="mt-6 border-t border-[#243044] pt-5">
                  <div className="flex flex-wrap gap-2.5">
                    {realEstateChain.links.github && (
                      <a
                        href={realEstateChain.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] bg-[#0B1120] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#A78BFA]/60 hover:text-[#E9D5FF] sm:text-sm"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>View Source Code</span>
                      </a>
                    )}
                    {realEstateChain.links.certificateId && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenCertificate(realEstateChain.links.certificateId!)
                        }
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#A78BFA] px-4 py-2 text-xs font-semibold text-[#080C16] transition-colors hover:bg-[#C4B5FD] sm:text-sm"
                      >
                        <Award className="h-4 w-4" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onSelectProject(realEstateChain)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] px-4 py-2 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#A78BFA]/60 hover:text-[#F8FAFC] sm:text-sm"
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      <span>Case Study</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>

        {/* Optional graceful GitHub integration */}
        <GitHubProfileCard />
      </div>
    </section>
  );
}
