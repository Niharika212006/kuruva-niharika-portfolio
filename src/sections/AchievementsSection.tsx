import { Award, BadgeCheck, ExternalLink, Eye, FileText, Trophy } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { portfolioData, type AchievementCert } from '../data/portfolio';

interface AchievementsSectionProps {
  onPreviewCertificate: (cert: AchievementCert) => void;
}

export function AchievementsSection({ onPreviewCertificate }: AchievementsSectionProps) {
  const hackathon = portfolioData.achievements.items.find(
    (item) => item.kind === 'hackathon'
  );
  const achievements = portfolioData.achievements.items.filter(
    (item) => item.kind === 'achievement'
  );
  const certifications = portfolioData.achievements.items.filter(
    (item) => item.kind === 'certification'
  );

  return (
    <section
      id="achievements"
      className="border-b border-[#243044]/70 bg-[#0B101D]/70 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="font-['JetBrains_Mono'] text-xs font-semibold uppercase tracking-[0.2em] text-[#A78BFA]">
            Achievements &amp; Certifications
          </p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            {portfolioData.achievements.heading}
          </h2>
        </Reveal>

        {/* Hackathon Spotlight */}
        {hackathon && (
          <Reveal className="mt-10">
            <article className="relative overflow-hidden rounded-2xl border border-[#A78BFA]/40 bg-gradient-to-r from-[#131129] via-[#111827] to-[#0D1426] p-6 sm:p-8">
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#A78BFA] px-3 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#080C16]">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      {hackathon.highlight}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-xs text-[#E9D5FF]">
                      {hackathon.date}
                    </span>
                    {hackathon.projectRef && (
                      <span className="rounded-md border border-[#243044] bg-[#080C16] px-2.5 py-1 font-['JetBrains_Mono'] text-xs text-[#CBD5E1]">
                        {hackathon.projectRef}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-['Space_Grotesk'] text-2xl font-bold text-[#F8FAFC]">
                    {hackathon.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#C4B5FD]">
                    {hackathon.issuer}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#CBD5E1]">
                    {hackathon.summary}
                  </p>

                  {hackathon.fileUrl && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(hackathon)}
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#A78BFA]/50 bg-[#A78BFA]/12 px-4 py-2 text-xs font-semibold text-[#E9D5FF] transition-colors hover:bg-[#A78BFA]/22 sm:text-sm"
                      >
                        <Eye className="h-4 w-4" aria-hidden="true" />
                        <span>Preview Hackathon Certificate</span>
                      </button>
                    </div>
                  )}
                </div>

                {hackathon.fileUrl && (
                  <div className="min-w-0 lg:col-span-4">
                    <button
                      type="button"
                      onClick={() => onPreviewCertificate(hackathon)}
                      aria-label={`Open full preview of ${hackathon.title} certificate`}
                      className="group relative block w-full overflow-hidden rounded-xl border border-[#243044] bg-[#080C16] p-1.5 text-left transition-colors hover:border-[#A78BFA]/70"
                    >
                      <img
                        src={hackathon.fileUrl}
                        alt={`${hackathon.title} certificate`}
                        loading="lazy"
                        className="aspect-[4/3] w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </button>
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        )}

        {/* Achievement Highlights */}
        {achievements.length > 0 && (
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement.id} delay={index * 0.04}>
                <article className="h-full rounded-2xl border border-[#A78BFA]/25 bg-gradient-to-br from-[#15112A] to-[#111827] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-[#A78BFA]/15 px-2.5 py-1 font-['JetBrains_Mono'] text-xs font-semibold text-[#E9D5FF]">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      {achievement.highlight}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                      {achievement.date}
                    </span>
                  </div>
                  <h3 className="mt-4 font-['Space_Grotesk'] text-lg font-semibold text-[#F8FAFC]">
                    {achievement.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#C4B5FD]">
                    {achievement.issuer}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-[#94A3B8]">
                    {achievement.summary}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        )}

        {/* Certifications Grid */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {certifications.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 0.04}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#243044] bg-[#111827] p-5 transition-colors hover:border-[#60A5FA]/50">
                <div>
                  {cert.fileUrl && cert.fileType === 'image' ? (
                    <button
                      type="button"
                      onClick={() => onPreviewCertificate(cert)}
                      aria-label={`Preview ${cert.title} certificate from ${cert.issuer}`}
                      className="group mb-4 block w-full overflow-hidden rounded-xl border border-[#243044] bg-[#080C16]"
                    >
                      <img
                        src={cert.fileUrl}
                        alt={`${cert.title} certificate issued by ${cert.issuer}`}
                        loading="lazy"
                        className="aspect-[16/11] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                  ) : cert.fileUrl && cert.fileType === 'pdf' ? (
                    <button
                      type="button"
                      onClick={() => onPreviewCertificate(cert)}
                      className="group mb-4 flex aspect-[16/11] w-full flex-col items-center justify-center rounded-xl border border-[#243044] bg-gradient-to-br from-[#0B1120] to-[#131C31] p-4 text-center transition-colors hover:border-[#60A5FA]/60"
                    >
                      <FileText
                        className="h-8 w-8 text-[#60A5FA] transition-transform group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="mt-2 font-['JetBrains_Mono'] text-xs font-medium text-[#E2E8F0]">
                        Preview {cert.title} PDF Certificate
                      </span>
                      <span className="mt-0.5 font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                        Click to inspect
                      </span>
                    </button>
                  ) : null}

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-['JetBrains_Mono'] text-[11px] font-medium text-[#60A5FA]">
                      <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      {cert.issuer}
                    </span>
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#94A3B8]">
                      {cert.date}
                    </span>
                  </div>

                  <h3 className="mt-2 font-['Space_Grotesk'] text-lg font-semibold leading-snug text-[#F8FAFC]">
                    {cert.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {cert.summary}
                  </p>

                  {cert.credentialId && (
                    <p className="mt-3 truncate rounded-md border border-[#243044] bg-[#0B1120] px-2.5 py-1 font-['JetBrains_Mono'] text-[11px] text-[#CBD5E1]">
                      ID: {cert.credentialId}
                    </p>
                  )}
                </div>

                {(cert.fileUrl || cert.verifyUrl) && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#243044] pt-4">
                    {cert.fileUrl && (
                      <button
                        type="button"
                        onClick={() => onPreviewCertificate(cert)}
                        className="inline-flex min-h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#243044] bg-[#0B1120] px-3 py-1.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#60A5FA]/60 hover:text-[#60A5FA]"
                      >
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Verify ${cert.title} on ${cert.issuer}`}
                        className="inline-flex min-h-9 items-center justify-center gap-1 rounded-lg border border-[#243044] px-2.5 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#60A5FA]/60 hover:text-[#F8FAFC]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
