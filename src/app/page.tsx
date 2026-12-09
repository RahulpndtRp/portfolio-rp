// src/app/page.tsx
import { Hero } from '@/components/home/Hero';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { Resume } from '@/components/sections/Resume';

export default function HomePage() {
  return (
    <>
      {/* Phase 2 hero, then pre-redesign sections (each replaced by a later Phase 2 task). */}
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Resume />
    </>
  );
}
