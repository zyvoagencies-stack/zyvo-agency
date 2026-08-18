import Nav from '@/components/Nav';
import Hero from '@/components/sections/Hero';
import Marquee from '@/components/Marquee';
import Services from '@/components/sections/Services';
import Stats from '@/components/sections/Stats';
import Process from '@/components/sections/Process';
import System from '@/components/sections/System';
import Audience from '@/components/sections/Audience';
import Pricing from '@/components/sections/Pricing';
import Comparison from '@/components/sections/Comparison';
import Team from '@/components/sections/Team';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/Footer';
import { useScrollProgress, useScrollReveal } from '@/hooks/useScroll';

function App() {
  const { barRef, scrolled } = useScrollProgress();
  useScrollReveal();

  return (
    <>
      <div ref={barRef} className="progress-bar" />
      <Nav scrolled={scrolled} />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Stats />
        <Process />
        <System />
        <Audience />
        <Pricing />
        <Comparison />
        <Team />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
