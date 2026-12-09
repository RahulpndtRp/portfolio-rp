// src/app/page.tsx
import { Hero } from '@/components/home/Hero';
import { AtAGlance } from '@/components/home/AtAGlance';
import { Capabilities } from '@/components/home/Capabilities';
import { Experience } from '@/components/home/Experience';
import { SelectedWork } from '@/components/home/SelectedWork';
import { Skills } from '@/components/home/Skills';
import { Achievements } from '@/components/home/Achievements';
import { Contact } from '@/components/home/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <AtAGlance />
      <Capabilities />
      <Experience />
      <SelectedWork />
      <Skills />
      <Achievements />
      <Contact />
    </>
  );
}
