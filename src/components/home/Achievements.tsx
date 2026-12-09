import { BadgeCheck, Trophy } from 'lucide-react';
import { profile } from '@/content/profile';
import { awardDetail } from '@/content/selectors';
import { Section } from '@/components/ui/Section';

/** Two amber award cards (the only use of `award` outside the hero), then a compact certifications grid. */
export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements" intro="Hackathon wins and certifications.">
      <ul role="list" className="grid gap-5 md:grid-cols-2 md:gap-6">
        {profile.awards.map((award) => {
          const detail = awardDetail(award);
          return (
            <li key={award.title} className="flex">
              <div className="flex w-full flex-col rounded-2xl border border-award/25 bg-surface p-6 md:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-line bg-surface-2">
                    <Trophy aria-hidden="true" size={20} strokeWidth={1.5} className="text-award" />
                  </span>
                  <span className="inline-flex items-center rounded-full border border-award/35 bg-award/[0.08] px-3 py-1 text-xs font-semibold text-award">
                    {`Winner · ${award.year}`}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold leading-snug tracking-tight text-fg md:text-[22px]">{award.event}</h3>
                {detail ? <p className="mt-1.5 text-[15px] text-muted">{detail}</p> : null}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-14 md:mt-16">
        <h3 id="certifications-title" className="font-display text-xl font-semibold tracking-tight text-fg md:text-[22px]">
          Certifications
        </h3>
        <ul role="list" aria-labelledby="certifications-title" className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {profile.certifications.map((cert) => (
            <li key={cert} className="flex gap-3 rounded-lg border border-line bg-surface px-4 py-3.5 text-[15px] leading-snug text-fg">
              <BadgeCheck aria-hidden="true" size={20} strokeWidth={1.5} className="mt-px shrink-0 text-accent" />
              <span>{cert}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
