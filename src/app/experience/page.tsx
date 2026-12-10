import type { Metadata, ResolvingMetadata } from 'next';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, GraduationCap, Trophy } from 'lucide-react';
import { profile } from '@/content/profile';
import { careerRows, experienceIntro, roleDates, roleScope } from '@/content/selectors';
import { GitHubIcon } from '@/components/icons';
import { ProjectTile } from '@/components/experience/ProjectTile';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { absoluteUrl } from '@/lib/site';
import { cn } from '@/lib/utils';

const TITLE = `Experience — ${profile.name}`;
const DESCRIPTION = `${profile.name}'s full career: every role and project with what was built, the results and the stack, plus education, certifications, hackathon wins and technical skills.`;

export async function generateMetadata(_props: unknown, parent: ResolvingMetadata): Promise<Metadata> {
  const url = absoluteUrl('/experience');
  // A page-level openGraph/twitter object replaces the root one, so carry the shared card over explicitly.
  const { openGraph, twitter } = await parent;
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: url },
    openGraph: { type: 'profile', url, title: TITLE, description: DESCRIPTION, siteName: profile.name, images: openGraph?.images },
    twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: twitter?.images },
  };
}

const label = 'font-mono text-xs font-medium uppercase tracking-[0.08em] text-accent sm:text-[13px]';
const h2Class = 'font-display text-[30px] font-extrabold leading-[1.05] tracking-[-0.03em] text-fg sm:text-[36px]';
const navLink = cn('block rounded-lg px-2 py-1.5 hover:bg-white/[0.06] hover:text-fg', colorTransition, focusRing);

/** A block after the roles: mono label over an h2, then its tiles. */
function Block({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="reveal scroll-mt-24 pt-10 md:pt-14">
      <p className={label}>{eyebrow}</p>
      <h2 id={`${id}-title`} className={cn(h2Class, 'mt-3')}>
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** Desktop only: a sticky list of the page's anchors (roles and their projects, then the other blocks). */
function PageNav() {
  return (
    <nav aria-label="On this page" className="tile sticky top-24 hidden max-h-[calc(100vh-7rem)] overflow-y-auto p-5 lg:block">
      <p className={label}>On this page</p>
      <ul role="list" className="mt-3 space-y-3 text-sm">
        {profile.roles.map((role) => (
          <li key={role.id}>
            <a href={`#${role.id}`} className={cn(navLink, 'font-display text-base font-bold text-fg')}>
              {role.company}
            </a>
            <ul role="list" className="ml-2 mt-1 border-l border-white/15 pl-2 text-muted">
              {role.projects.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className={navLink}>
                    {p.shortName ?? p.name}
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
        <li className="border-t border-white/10 pt-3 text-muted">
          <ul role="list">
            {[
              ['education', 'Education'],
              ['certifications', 'Certifications & wins'],
              ['skills', 'Technical skills'],
              ['open-source', 'Open source'],
            ].map(([id, text]) => (
              <li key={id}>
                <a href={`#${id}`} className={navLink}>
                  {text}
                </a>
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </nav>
  );
}

/**
 * The full career, designed: a header tile, then per role a header tile and one tile per project (every resume
 * bullet, numbers, stack), then education (its own block: education is not experience), certifications and
 * the hackathon wins, skills, open source and a closing call to action. A sticky page nav on desktop.
 */
export default function ExperiencePage() {
  const years = careerRows();
  return (
    <Container wide className="pt-4 md:pt-6">
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="tile flex flex-col justify-center p-6 sm:p-8 lg:col-span-8 lg:p-10 xl:px-12">
          <p className={label}>{`${profile.headline} · ${profile.yearsOfExperience} years`}</p>
          <h1 className="mt-4 font-display text-[48px] font-extrabold leading-none tracking-[-0.04em] text-fg sm:text-[64px] lg:text-[76px]">
            Experience
          </h1>
          <p className="mt-5 max-w-[46ch] text-pretty text-lg leading-snug text-muted sm:text-xl">{experienceIntro()}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg">
              Download résumé
              <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
            </Button>
            <Button href="/#contact" variant="secondary" size="lg">
              Say hello
              <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
            </Button>
          </div>
        </div>

        <div className="tile flex flex-col justify-center p-6 sm:p-8 lg:col-span-4">
          <p className={label}>Career</p>
          <ul role="list" className="mt-4 space-y-5">
            {profile.roles.map((role, i) => (
              <li key={role.id}>
                <a href={`#${role.id}`} className={cn('group -mx-2 block rounded-2xl px-2 py-1 hover:bg-white/[0.06]', colorTransition, focusRing)}>
                  <span className="flex flex-wrap items-baseline gap-x-3">
                    <span className={cn('font-display text-[26px] font-extrabold tracking-[-0.02em]', i === 0 ? 'text-fg' : 'text-muted')}>
                      {role.company}
                    </span>
                    <span className="text-base text-muted">{years[i].years}</span>
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">{role.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <PageNav />
        </div>

        <div className="min-w-0">
          <div id="roles" className="space-y-4">
            {profile.roles.map((role, i) => {
              const scope = roleScope(role);
              return (
                <section key={role.id} id={role.id} aria-labelledby={`${role.id}-title`} className="scroll-mt-24 space-y-4">
                  <div className="tile overflow-hidden p-6 sm:p-8 lg:px-10">
                    <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-[#F472B6] to-[#A78BFA]" />
                    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                      <div>
                        <p className={label}>{`${role.end === 'Present' ? 'Current role' : 'Earlier role'} · ${role.projects.length} projects`}</p>
                        <h2 id={`${role.id}-title`} className="mt-3 font-display text-[36px] font-extrabold leading-none tracking-[-0.03em] text-fg sm:text-[48px]">
                          {role.company}
                        </h2>
                        <p className="mt-3 text-base text-fg sm:text-lg">
                          {role.title} <span aria-hidden="true" className="text-muted">·</span>{' '}
                          <span className="whitespace-nowrap text-muted">{roleDates(role)}</span>
                        </p>
                      </div>
                      <div className="md:max-w-[22rem] md:text-right">
                        <p className="sr-only">Scope:</p>
                        <ul role="list" className="flex flex-wrap gap-2 md:justify-end">
                          {scope.pillars.map((p) => (
                            <li key={p} className="rounded-full bg-white/[0.1] px-3 py-1 text-[13px] font-semibold text-fg">
                              {p}
                            </li>
                          ))}
                        </ul>
                        <p className="mt-2 text-sm text-muted">{scope.tools.join(' · ')}</p>
                      </div>
                    </div>
                  </div>
                  {role.projects.map((project) => (
                    <ProjectTile key={project.id} project={project} />
                  ))}
                  {i < profile.roles.length - 1 ? <div aria-hidden="true" className="h-4" /> : null}
                </section>
              );
            })}
          </div>

          <Block id="education" eyebrow="Background" title="Education">
            <div data-education className="tile flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
              <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#A78BFA] to-[#F472B6] text-accent-ink">
                <GraduationCap className="h-6 w-6" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-bold leading-snug text-fg sm:text-2xl">{profile.education.degree}</h3>
                <p className="mt-1 text-base text-muted">{profile.education.institution}</p>
              </div>
              <p className="whitespace-nowrap font-mono text-sm text-muted">{`${profile.education.start} – ${profile.education.end}`}</p>
            </div>
          </Block>

          <Block id="certifications" eyebrow="Recognition" title="Certifications & wins">
            <div className="grid gap-4 xl:grid-cols-12">
              <div className="tile-warm flex flex-col p-6 sm:p-8 xl:col-span-5">
                <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] sm:text-[13px]">
                  <Trophy aria-hidden="true" className="h-4 w-4" strokeWidth={2.25} />
                  Hackathon wins
                </h3>
                <ul role="list" className="mt-4 space-y-4">
                  {profile.awards.map((a) => (
                    <li key={a.title} className="font-display text-xl font-extrabold leading-tight tracking-[-0.01em] sm:text-2xl">
                      {a.title}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="tile p-6 sm:p-8 xl:col-span-7">
                <h3 className={label}>{`Certifications (${profile.certifications.length})`}</h3>
                <ul role="list" className="mt-4 grid gap-x-6 gap-y-3 md:grid-cols-2">
                  {profile.certifications.map((c) => (
                    <li key={c} className="flex gap-3 text-[15px] leading-snug text-fg">
                      <BadgeCheck aria-hidden="true" className="mt-px h-5 w-5 shrink-0 text-accent" strokeWidth={2} />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Block>

          <Block id="skills" eyebrow="Toolbox" title="Technical skills">
            <dl className="tile grid gap-x-8 gap-y-4 p-6 sm:p-8 md:grid-cols-[minmax(0,15rem)_1fr]">
              {profile.skills.map((group) => (
                <div key={group.label} className="contents">
                  <dt className={cn(label, 'md:pt-0.5')}>{group.label}</dt>
                  <dd className="-mt-2 text-[15px] leading-relaxed text-muted md:mt-0">{group.items.join(' · ')}</dd>
                </div>
              ))}
            </dl>
          </Block>

          <Block id="open-source" eyebrow="Open source" title="Side projects on GitHub">
            <ul role="list" className="grid gap-4 md:grid-cols-3">
              {profile.openSource.map((repo) => (
                <li key={repo.href} className="tile flex flex-col p-6">
                  <GitHubIcon className="h-6 w-6 text-accent" />
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'mt-4 inline-flex items-center gap-1 self-start rounded-sm font-display text-lg font-bold text-fg underline-offset-4 hover:text-accent hover:underline',
                      colorTransition,
                      focusRing,
                    )}
                  >
                    {repo.name}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-accent" />
                    <span className="sr-only"> on GitHub (opens in a new tab)</span>
                  </a>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{repo.description}</p>
                  <p className="mt-auto pt-4 font-mono text-xs text-muted">{repo.tech.join(' · ')}</p>
                </li>
              ))}
            </ul>
          </Block>

          <section aria-labelledby="exp-cta-title" className="reveal tile mt-10 flex flex-col gap-6 p-6 sm:p-8 md:mt-14 lg:flex-row lg:items-center lg:justify-between lg:p-10">
            <div>
              <p className={label}>Next step</p>
              <h2 id="exp-cta-title" className={cn(h2Class, 'mt-3')}>
                Like the work? <span className="text-rainbow">Say hello.</span>
              </h2>
              <p className="mt-3 max-w-[48ch] text-base text-muted">The résumé has all of this on one page, or send a message directly.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
              <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg">
                Download résumé
                <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
              </Button>
              <Button href="/#contact" variant="secondary" size="lg">
                Say hello
                <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
              </Button>
            </div>
          </section>
        </div>
      </div>
    </Container>
  );
}
