import React, { useState, useEffect, useRef } from 'react';
import { UtopiaSection } from './components/sections/UtopiaSection';
import { PromiseSection } from './components/sections/PromiseSection';
import { CrackSection } from './components/sections/CrackSection';
import { AttackSection } from './components/sections/AttackSection';
import { AftermathSection } from './components/sections/AftermathSection';
import { SolutionSection } from './components/sections/SolutionSection';
import { ConclusionSection } from './components/sections/ConclusionSection';

export default function App() {
  const [isHacked, setIsHacked] = useState(false);
  const [showScrollHint, setShowScrollHint] = useState(true);
  const appRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScrollHint(false);
      } else {
        setShowScrollHint(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={appRef} className={`transition-all duration-500 ${isHacked ? 'hacked-glow' : ''}`}>
      <main className="w-full">
        <UtopiaSection showScrollHint={showScrollHint} />
        <PromiseSection />
        <CrackSection />
        <AttackSection setHacked={setIsHacked} />
        <AftermathSection />
        <SolutionSection />
        <ConclusionSection />
      </main>
    </div>
  );
}