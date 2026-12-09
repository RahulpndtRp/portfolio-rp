// src/app/page.tsx
import { Hero } from '@/components/home/Hero';
import { Experience } from '@/components/home/Experience';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      {/* Phase 2 hero and experience, then pre-redesign sections (each replaced by a later Phase 2 task). */}
      <Hero />
      <Experience />
      <About />
      <Projects />
      <Contact />
    </>
  );
}
