// src/app/page.tsx
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';
import { Resume } from '@/components/sections/Resume';

export default function HomePage() {
  return (
    <>
      {/* Pre-redesign sections; each is replaced by a later Phase 2 task. */}
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Resume />
    </>
  );
}
