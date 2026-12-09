import { profile } from '@/content/profile';
import { Chip } from '@/components/ui/Chip';
import { Section } from '@/components/ui/Section';

export function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Skills" intro="Tools I use, grouped by what they're for." tone="raised">
      <dl className="border-t border-line">
        {profile.skills.map((group) => (
          <div key={group.label} className="grid gap-3 border-b border-line py-5 md:grid-cols-12 md:gap-6">
            <dt className="text-base font-semibold text-muted md:col-span-3">{group.label}</dt>
            <dd className="md:col-span-9">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
