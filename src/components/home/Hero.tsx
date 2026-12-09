import Image from 'next/image';
import { BadgeCheck, Download, Mail, Trophy } from 'lucide-react';
import { profile } from '@/content/profile';
import { currentRole } from '@/content/selectors';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

// Condensed from the first sentence of profile.summary (resume Professional Summary), keeping its
// "5+ years" so the experience is on the first screen (spec §2). One string: no <!-- --> split in the HTML.
const SUMMARY = `${profile.yearsOfExperience} years building Generative AI, Agentic AI and RAG systems, with strong foundations in Machine Learning, Deep Learning and Advanced NLP.`;

const iconLink = cn(
  'inline-flex h-11 w-11 items-center justify-center rounded-md text-muted hover:text-fg',
  colorTransition,
  focusRing,
);

const chip = 'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] leading-5 text-fg';

/** Server-rendered, no motion: the first screen must be fully visible in the HTML. */
export function Hero() {
  const role = currentRole();
  const [firstName, ...rest] = profile.name.split(' ');
  const surname = rest.join(' ');
  // Display title "Data Scientist — Generative & Agentic AI", set as a "·"-separated eyebrow.
  const eyebrow = profile.title.replace(' — ', ' · ');
  const nvidia = profile.awards.find((a) => a.event.startsWith('NVIDIA'));
  const claudeCert = profile.certifications
    .find((c) => c.startsWith('Claude Certified Architect'))
    ?.replace(/ Certification$/, '');

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-20 overflow-x-clip pb-16 pt-10 md:pb-24 md:pt-20">
      <Container>
        <div className="grid gap-12 md:grid-cols-12 md:items-center md:gap-8">
          <div className="text-center md:col-span-7 md:col-start-1 md:row-start-1 md:text-left">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-accent-2">{eyebrow}</p>
            <h1
              id="hero-title"
              className="mt-4 font-display text-[44px] font-bold leading-[1.05] tracking-[-0.02em] text-fg md:text-[64px]"
            >
              {`${firstName} `}
              <span className="text-gradient">{surname}</span>
            </h1>
            <p className="mt-4 text-balance text-lg font-medium text-fg md:text-xl">
              {`${role.title} `}
              <span className="text-muted">·</span> <span className="whitespace-nowrap">{role.company}</span>
            </p>

            <p className="mx-auto mt-5 max-w-[56ch] text-base leading-relaxed text-muted md:mx-0 md:text-[17px]">{SUMMARY}</p>

            <ul role="list" aria-label="Highlights" className="mt-8 flex flex-col items-center gap-2.5 md:flex-row md:flex-wrap md:items-start">
              {profile.awards.map((award) => (
                <li key={award.title} className={cn(chip, 'border-award/35 bg-award/[0.06]')}>
                  <Trophy aria-hidden="true" strokeWidth={1.75} className="h-4 w-4 shrink-0 text-award" />
                  {`${award.event} Winner ${award.year}`}
                </li>
              ))}
              {claudeCert ? (
                <li className={cn(chip, 'border-line-strong/60 bg-surface')}>
                  <BadgeCheck aria-hidden="true" strokeWidth={1.75} className="h-4 w-4 shrink-0 text-accent" />
                  {claudeCert}
                </li>
              ) : null}
            </ul>

            <div className="mt-10 flex flex-col items-stretch gap-5 sm:flex-row sm:items-center sm:justify-center sm:gap-6 md:justify-start">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg" className="w-full sm:w-auto">
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Download Resume
                </Button>
                <Button href="#contact" variant="secondary" size="lg" className="w-full sm:w-auto">
                  Contact me
                </Button>
              </div>
              <ul role="list" className="flex items-center justify-center gap-1 sm:-ml-2">
                <li>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn (opens in a new tab)"
                    className={iconLink}
                  >
                    <LinkedInIcon className="h-5 w-5" />
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub (opens in a new tab)"
                    className={iconLink}
                  >
                    <GitHubIcon className="h-5 w-5" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className={iconLink}>
                    <Mail aria-hidden="true" className="h-5 w-5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Above the text on mobile; columns 8–12 on md+ (260px photo at md, 320px from lg). */}
          <div className="order-first flex justify-center md:order-none md:col-span-5 md:col-start-8 md:row-start-1">
            <div className="relative">
              <div aria-hidden="true" className="glow-accent absolute -inset-16 rounded-full" />
              <div className="ring-gradient relative rounded-full">
                <div className="relative h-[200px] w-[200px] overflow-hidden rounded-full bg-surface md:h-[260px] md:w-[260px] lg:h-[320px] lg:w-[320px]">
                  {/* Zoomed about a point below the face so the circle frames head and shoulders. */}
                  <Image
                    src="/images/rahul-photo.jpg"
                    alt="Portrait of Rahul Pandey"
                    fill
                    preload
                    sizes="(min-width: 1024px) 440px, (min-width: 768px) 360px, 280px"
                    className="origin-[50%_66%] scale-[1.35] object-cover object-[50%_0%]"
                  />
                </div>
              </div>
              {/* Decorative: the proof chips already state this award. */}
              {nvidia ? (
                <p
                  aria-hidden="true"
                  className="absolute -right-10 bottom-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-award px-3 py-1.5 text-xs font-semibold text-accent-ink ring-4 ring-bg md:-right-6 md:bottom-3 md:px-3.5 md:text-sm lg:bottom-5"
                >
                  <Trophy strokeWidth={2} className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" />
                  {`${nvidia.event.replace(/ Hackathon$/, '')} Winner ${nvidia.year}`}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
