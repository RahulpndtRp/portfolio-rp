// src/app/page.tsx
import { Hero } from '@/components/home/Hero';
import { Experience } from '@/components/home/Experience';
import { SelectedWork } from '@/components/home/SelectedWork';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      {/* Phase 2 hero, experience and selected work, then pre-redesign sections (each replaced by a later Phase 2 task). */}
      <Hero />
      <Experience />
      <SelectedWork />
      <About />
      <Contact />
    </>
  );
}
