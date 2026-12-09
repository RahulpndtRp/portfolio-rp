// src/app/page.tsx
import { Hero } from '@/components/home/Hero';
import { Experience } from '@/components/home/Experience';
import { SelectedWork } from '@/components/home/SelectedWork';
import { Skills } from '@/components/home/Skills';
import { Achievements } from '@/components/home/Achievements';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      {/* Phase 2 hero through achievements, then the pre-redesign Contact (replaced by a later Phase 2 task). */}
      <Hero />
      <Experience />
      <SelectedWork />
      <Skills />
      <Achievements />
      <Contact />
    </>
  );
}
