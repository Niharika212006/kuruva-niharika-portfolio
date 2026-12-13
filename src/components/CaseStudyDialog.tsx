import { Award, CheckCircle2, ExternalLink, ShieldAlert, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../data/portfolio';
import { useDialogLightDismiss } from '../utils/dialogLightDismiss';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { BrowserMockup } from './BrowserMockup';
import { GitHubIcon } from './SocialIcons';

interface CaseStudyDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
  onOpenCertificate?: (certId: string) => void;
}

export function CaseStudyDialog({
  project,
  onClose,
  onOpenCertificate,
}: CaseStudyDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useDialogLightDismiss(dialogRef, onClose);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby={project ? `case-study-title-${project.id}` : undefined}
      className="portfolio-modal"
    >
      {project && (
        <div className="flex max-h-[calc(100svh-2rem)] flex-col">
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#243044] bg-[#101827]/95 px-5 py-4 backdrop-blur-md sm:px-7">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md border border-[#60A5FA]/35 bg-[#60A5FA]/10 px-2 py-0.5 font-['JetBrains_Mono'] text-[11px] font-medium text-[#60A5FA]">
                  PROJECT {project.number}
                </span>
                <span className="font-['JetBrains_Mono'] text-xs text-[#94A3B8]">
                  {project.category}
                </span>
              </div>
              <h1
                id={`case-study-title-${project.id}`}
                className="mt-1.5 font-['Space_Grotesk'] text-xl font-bold text-[#F8FAFC] sm:text-2xl"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#243044] bg-[#0B1120] text-[#94A3B8] transition-colors hover:border-[#60A5FA]/60 hover:text-[#F8FAFC]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="space-y-6 overflow-y-auto px-5 py-6 sm:px-7">
            {/* Collaboration / Scope / Disclaimer Notices */}
            {(project.collaborationNote || project.disclaimer || project.repoVerificationNote) && (
              <div className="space-y-2.5">
                {project.collaborationNote && (
                  <p className="rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-4 py-2.5 text-xs leading-relaxed text-[#E9D5FF]">
                    {project.collaborationNote}
                  </p>
                )}
                {project.repoVerificationNote && (
                  <p className="rounded-lg border border-[#60A5FA]/30 bg-[#60A5FA]/10 px-4 py-2.5 text-xs leading-relaxed text-[#DBEAFE]">
                    {project.repoVerificationNote}
                  </p>
                )}
                {project.disclaimer && (
                  <div className="flex items-start gap-2.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 text-xs leading-relaxed text-amber-200">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
                    <span>{project.disclaimer}</span>
                  </div>
                )}
              </div>
            )}

            {/* Problem & Solution */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#243044] bg-[#0B1120] p-4 sm:p-5">
                <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                  Problem Statement
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-xl border border-[#243044] bg-[#0B1120] p-4 sm:p-5">
                <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                  Proposed Solution
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {project.proposedSolution}
                </p>
              </div>
            </div>

            {/* Screenshots if verified */}
            {project.screenshots.length > 0 && (
              <div>
                <h2 className="mb-3 font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Application Interface
                </h2>
                <BrowserMockup
                  screenshots={project.screenshots}
                  urlLabel={project.links.liveDemo ?? project.shortTitle}
                />
              </div>
            )}

            {/* System Architecture */}
            <div>
              <ArchitectureDiagram
                title="System Architecture"
                subtitle="End-to-end engineering flow"
                layers={project.systemArchitecture}
              />
            </div>

            {/* Secondary Architecture (e.g. Role-Scoped RAG) */}
            {project.secondaryArchitecture && (
              <div>
                <ArchitectureDiagram
                  title={project.secondaryArchitectureTitle ?? 'Workflow Architecture'}
                  subtitle={project.secondaryArchitectureNote}
                  layers={project.secondaryArchitecture}
                />
              </div>
            )}

            {/* User Roles if applicable */}
            {project.userRoles && project.userRoles.length > 0 && (
              <div className="rounded-xl border border-[#243044] bg-[#0B1120] p-4 sm:p-5">
                <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                  Supported User Roles ({project.userRoles.length})
                </h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.userRoles.map((role) => (
                    <li
                      key={role}
                      className="rounded-lg border border-[#243044] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#F8FAFC]"
                    >
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Candidate Contributions & Key Features */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-[#243044] bg-[#0B1120] p-4 sm:p-5">
                <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#60A5FA]">
                  Candidate&apos;s Contributions
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {project.candidateContributions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#243044] bg-[#0B1120] p-4 sm:p-5">
                <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                  Key Technical Features
                </h2>
                <ul className="mt-3 space-y-2">
                  {project.keyFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A78BFA]" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Tech stack */}
            <div>
              <h2 className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                Technology Stack
              </h2>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-[#243044] bg-[#111827] px-2.5 py-1 font-['JetBrains_Mono'] text-xs text-[#E2E8F0]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#243044] bg-[#0D1322] px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.links.liveDemo && (
                <a
                  href={project.links.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#60A5FA] px-4 py-2 text-sm font-semibold text-[#080C16] transition-colors hover:bg-[#93C5FD]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>View Live Demo</span>
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#243044] bg-[#111827] px-4 py-2 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
                >
                  <GitHubIcon className="h-4 w-4" />
                  <span>View Source Code</span>
                </a>
              )}
              {project.links.certificateId && onOpenCertificate && (
                <button
                  type="button"
                  onClick={() => {
                    const certId = project.links.certificateId;
                    dialogRef.current?.close();
                    if (certId) onOpenCertificate(certId);
                  }}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#A78BFA]/45 bg-[#A78BFA]/10 px-4 py-2 text-sm font-medium text-[#E9D5FF] transition-colors hover:bg-[#A78BFA]/20"
                >
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>View Hackathon Certificate</span>
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="inline-flex min-h-10 items-center rounded-lg border border-[#243044] px-4 py-2 text-sm font-medium text-[#94A3B8] hover:text-[#F8FAFC]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
