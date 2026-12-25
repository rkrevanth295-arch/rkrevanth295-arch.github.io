import { useState } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Credentials } from './components/sections/Credentials';
import { Experience } from './components/sections/Experience';
import { GitHubSection } from './components/sections/GitHubSection';
import { Hero } from './components/sections/Hero';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { PortfolioAI } from './components/ui/PortfolioAI';

export function App() {
  const [aiOpen, setAiOpen] = useState(false);
  const [aiMode, setAiMode] = useState<'ai' | 'command'>('ai');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const openAiAssistant = () => {
    setAiMode('ai');
    setAiOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090C] text-zinc-100">
        {/* Top Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed top-0 right-0 left-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-blue-500 via-violet-500 to-blue-400"
        />

        {/* Skip link for keyboard & screen-reader accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        {/* Subtle Architectural Grid & Noise Backdrop */}
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none fixed inset-0 -z-20 opacity-75 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_85%)]"
        />
        <div
          aria-hidden="true"
          className="bg-noise-subtle pointer-events-none fixed inset-0 -z-10"
        />

        <Navbar onOpenAi={openAiAssistant} />

        <main id="main-content">
          <Hero onOpenAi={openAiAssistant} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Credentials />
          <GitHubSection />
          <Contact />
        </main>

        <Footer />

        <PortfolioAI
          open={aiOpen}
          initialMode={aiMode}
          onOpenChange={setAiOpen}
          onSelectMode={setAiMode}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
