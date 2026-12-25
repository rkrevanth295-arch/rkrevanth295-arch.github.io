import { Award, BadgeCheck, ExternalLink, GraduationCap, MapPin, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS, EDUCATION } from '../../data/credentials';
import { MotionSection, SectionHeader } from '../ui/MotionSection';

export function Credentials() {
  return (
    <MotionSection id="achievements" className="border-b border-white/[0.06]">
      <SectionHeader
        eyebrow="Achievements, Certifications & Education"
        title="Recognition, credentials & academic foundation."
      />

      {/* Achievements */}
      <div>
        <h3 className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
          <Trophy className="h-4 w-4 text-blue-400" />
          Honors &amp; Hackathons
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              className="surface-card rounded-2xl p-6"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-xs font-medium text-blue-300">
                <Award className="h-3.5 w-3.5" />
                {item.placement}
              </span>
              <h4 className="mt-4 text-lg font-semibold tracking-tight text-zinc-100">
                {item.event}
              </h4>
              {item.organization ? (
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  {item.organization}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      {/* Certifications & Education Split */}
      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        {/* Certifications */}
        <div className="lg:col-span-7">
          <h3 className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
            <BadgeCheck className="h-4 w-4 text-violet-400" />
            Certifications
          </h3>
          <div className="grid gap-4">
            {CERTIFICATIONS.map((cert) => (
              <article
                key={cert.id}
                className="surface-card flex flex-col justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center"
              >
                <div>
                  <h4 className="text-base font-semibold text-zinc-100">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-sm text-zinc-400">{cert.issuer}</p>
                  {cert.credentialDetail ? (
                    <p className="mt-2 inline-block rounded-md border border-violet-500/25 bg-violet-500/10 px-2.5 py-0.5 font-mono text-xs text-violet-200">
                      {cert.credentialDetail}
                    </p>
                  ) : null}
                </div>

                {cert.verificationUrl ? (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 self-start rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs font-medium text-blue-200 transition-colors hover:bg-blue-500/20 hover:text-white sm:self-center"
                  >
                    View Certificate
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="lg:col-span-5">
          <h3 className="mb-5 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.16em] text-zinc-400 uppercase">
            <GraduationCap className="h-4 w-4 text-blue-400" />
            Education
          </h3>
          <article className="surface-card flex h-[calc(100%-2.25rem)] flex-col justify-between rounded-2xl p-6">
            <div>
              <span className="inline-block rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-300">
                {EDUCATION.period}
              </span>
              <h4 className="mt-4 text-lg font-semibold tracking-tight text-zinc-100">
                {EDUCATION.degree}
              </h4>
              <p className="mt-2 text-sm text-zinc-300">
                {EDUCATION.institution}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4 font-mono text-xs text-zinc-400">
              <span className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-blue-200">
                CGPA: {EDUCATION.cgpa}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {EDUCATION.location}
              </span>
            </div>
          </article>
        </div>
      </div>
    </MotionSection>
  );
}
