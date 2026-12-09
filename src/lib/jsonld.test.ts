import { describe, expect, it } from 'vitest';
import { personJsonLd } from './jsonld';
import { profile } from '@/content/profile';

describe('personJsonLd', () => {
  const ld = personJsonLd();

  it('describes the Person from profile.ts', () => {
    expect(ld['@context']).toBe('https://schema.org');
    expect(ld['@type']).toBe('Person');
    expect(ld.name).toBe('Rahul Pandey');
    expect(ld.jobTitle).toBe('Data Scientist');
    expect(ld.worksFor).toEqual({ '@type': 'Organization', name: 'Accenture' });
    expect(ld.url).toBe('https://www.rahulpandey.xyz');
    expect(ld.sameAs).toEqual([profile.links.linkedin, profile.links.github]);
    expect(ld.alumniOf).toEqual({ '@type': 'CollegeOrUniversity', name: 'IMS Engineering College' });
  });

  it('lists exactly the two hackathon wins as awards', () => {
    expect(ld.award).toEqual([
      'Winner of NVIDIA AI NIM Hackathon at NVIDIA AI Summit 2024',
      'Winner of India GSI Open Hackathon 2025',
    ]);
  });

  it('lists the four capability pillars as knowsAbout', () => {
    expect(ld.knowsAbout).toEqual(profile.pillars.map((p) => p.title));
    expect(ld.knowsAbout).toHaveLength(4);
  });

  it('never carries a telephone', () => {
    expect(JSON.stringify(ld)).not.toMatch(/telephone/i);
  });

  it('is safe to inline in a <script> tag', () => {
    expect(JSON.stringify(ld)).not.toMatch(/<\/script/i);
  });
});
