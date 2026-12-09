// src/app/page.tsx — v3 "Aurora bento": one grid of tiles, little text; detail lives on /experience and /work/*.
import { Container } from '@/components/ui/Container';
import { Hero } from '@/components/home/Hero';
import { Numbers } from '@/components/home/Numbers';
import { Expertise } from '@/components/home/Expertise';
import { Proof } from '@/components/home/Proof';
import { Contact } from '@/components/home/Contact';

export default function HomePage() {
  return (
    <Container wide className="space-y-4 pt-4 md:pt-6">
      <Hero />
      <Numbers />
      <Expertise />
      <Proof />
      <Contact />
    </Container>
  );
}
