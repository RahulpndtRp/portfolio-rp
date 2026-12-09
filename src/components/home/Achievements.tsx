import { BadgeCheck, Trophy } from 'lucide-react';
import { profile } from '@/content/profile';
import { Card } from '@/components/ui/Card';
import { Section } from '@/components/ui/Section';

export function Achievements() {
  return (
    <Section id="achievements" eyebrow="Recognition" title="Achievements" intro="Hackathon wins and certifications." tone="raised">
      <ul className="grid gap-6 md:grid-cols-2">
        {profile.awards.map((award) => (
          <li key={award.title}>
            <Card className="h-full bg-surface-2">
              <Trophy aria-hidden="true" className="h-6 w-6 text-accent" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight text-fg md:text-xl">{award.title}</h3>
              <p className="mt-1.5 text-sm text-muted md:text-base">
                {award.event} <span aria-hidden="true">·</span> {award.year}
              </p>
            </Card>
          </li>
        ))}
      </ul>

      <div className="mt-16 md:mt-20">
        <h3 id="certifications-title" className="text-xl font-semibold tracking-tight text-fg">
          Certifications
        </h3>
        <ul aria-labelledby="certifications-title" className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
          {profile.certifications.map((cert) => (
            <li key={cert} className="flex gap-3 text-base text-fg">
              <BadgeCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span>{cert}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
