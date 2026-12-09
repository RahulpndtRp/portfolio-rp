import Image from 'next/image';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { profile } from '@/content/profile';
import { currentRole } from '@/content/selectors';
import { Button } from '@/components/ui/Button';

/**
 * Hero tile + photo tile. Server-rendered, no entry motion: the first screen is fully visible in the HTML.
 * The h1 starts with the name for assistive tech and search (visually it is in the header).
 */
export function Hero() {
  const role = currentRole();
  return (
    <section id="top" aria-labelledby="hero-title" className="grid scroll-mt-24 gap-4 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:grid-cols-12">
      <div className="tile flex flex-col justify-center p-5 sm:p-8 lg:col-span-8 lg:p-10 xl:px-12">
        {/* Sentence case in the markup, uppercased in CSS, so screen readers read words. */}
        <p className="flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-accent sm:text-[13px] sm:tracking-[0.08em]">
          <span aria-hidden="true" className="dot-pulse inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
          {`${profile.headline} @ ${role.company} · ${profile.yearsOfExperience} years`}
        </p>
        <h1
          id="hero-title"
          className="mt-5 font-display text-[clamp(34px,10.4vw,44px)] font-extrabold leading-[0.98] tracking-[-0.04em] text-fg sm:text-[60px] md:text-[44px] lg:text-[76px] xl:text-[88px]"
        >
          <span className="sr-only">{`${profile.name}, `}</span>
          <span className="block">Data Scientist.</span>{' '}
          <span className="text-rainbow block pb-[0.08em]">Full stack of AI.</span>
        </h1>
        <p className="mt-5 max-w-[46ch] text-pretty text-lg leading-snug text-muted sm:text-xl lg:text-[21px]">{profile.heroLine}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href={profile.resumeUrl} download={profile.resumeFileName} size="lg" className="sm:w-auto">
            Download résumé
            <ArrowDown aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
          </Button>
          <Button href="#contact" variant="secondary" size="lg" className="sm:w-auto">
            Say hello
            <ArrowRight aria-hidden="true" className="h-4 w-4" strokeWidth={2.5} />
          </Button>
        </div>
      </div>

      <div className="tile relative min-h-[360px] overflow-hidden p-0 sm:min-h-[440px] lg:col-span-4 lg:min-h-0">
        <Image
          src="/images/rahul-photo.jpg"
          alt={`Portrait of ${profile.name}`}
          fill
          preload
          sizes="(min-width: 1024px) 460px, (min-width: 768px) 300px, 100vw"
          className="object-cover object-[50%_18%]"
        />
      </div>
    </section>
  );
}
