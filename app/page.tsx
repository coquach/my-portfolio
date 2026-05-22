import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Beyond } from '@/components/sections/Beyond';
import { Footer } from '@/components/sections/Footer';

export default function Page() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] selection:bg-indigo-500/30">
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Beyond />
      <Footer />
    </main>
  );
}
