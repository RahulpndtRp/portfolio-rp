import Image from 'next/image';
import { Download, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { currentRole } from '@/content/selectors';
import { GitHubIcon, LinkedInIcon } from '@/components/icons';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { colorTransition, focusRing } from '@/components/ui/styles';
import { cn } from '@/lib/utils';

// Condensed from the first sentence of profile.summary (resume Professional Summary);
// "5+ years" is left to the proof points below.
const SUMMARY =
  'Building Generative AI, Agentic AI and RAG systems, with strong foundations in Machine Learning, Deep Learning and Advanced NLP.';

const iconLink = cn(
  'inline-flex h-10 w-10 items-center justify-center rounded-md text-muted hover:text-fg',
  colorTransition,
  focusRing,
);

/** Server-rendered, no motion: the first screen must be fully visible in the HTML. */
export function Hero() {
  const role = currentRole();
  const proofPoints = [
    `${profile.yearsOfExperience} years`,
    ...profile.awards.map((a) => `${a.event} Winner ${a.year}`),
  ];

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-20 py-10 md:py-24">
      <Container>
        <div className="grid gap-10 md:grid-cols-12 md:items-center md:gap-8">
          <div className="md:col-span-7 md:col-start-1 md:row-start-1">
            <h1 id="hero-title" className="text-5xl font-semibold tracking-tight text-fg md:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl font-medium text-fg md:text-2xl">{profile.title}</p>
            <p className="mt-3 text-base text-muted md:text-lg">
              <span className="text-fg">{role.title}</span>{' '}
              <span className="whitespace-nowrap">at {role.company}</span>
            </p>

            <p className="mt-6 max-w-[70ch] text-base text-muted md:text-lg">{SUMMARY}</p>

            <ul className="mt-8 flex flex-col gap-2.5 text-sm text-fg md:text-base">
              {proofPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 tabular-nums">
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent" />
                  {point}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex flex-wrap gap-3">
                <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg">
                  <Download aria-hidden="true" className="h-4 w-4" />
                  Download Resume
                </Button>
                <Button href="#contact" variant="secondary" size="lg">
                  Contact me
                </Button>
              </div>
              <ul className="-ml-2 flex items-center gap-1 sm:ml-0">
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

          {/* Above the text on mobile; columns 9–12 on md+. */}
          <div className="order-first md:order-none md:col-span-4 md:col-start-9 md:row-start-1">
            <Image
              src="/images/rahul-photo.jpg"
              alt="Portrait of Rahul Pandey"
              width={816}
              height={960}
              preload
              sizes="(min-width: 768px) 360px, 70vw"
              className="h-auto w-[70vw] max-w-[240px] rounded-2xl border border-line md:w-full md:max-w-none"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
