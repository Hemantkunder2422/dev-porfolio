import React from 'react';
import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { BentoSkills } from '@/components/sections/BentoSkills';
import { InteractiveTerminal } from '@/components/sections/InteractiveTerminal';
import { SystemArchitectureDemo } from '@/components/sections/SystemArchitectureDemo';
import { CareerTimeline } from '@/components/sections/CareerTimeline';
import { ContactModal } from '@/components/sections/ContactModal';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#030712] text-white selection:bg-cyan-500/30">
      <Navbar />
      <Hero />
      <BentoSkills />
      <InteractiveTerminal />
      <SystemArchitectureDemo />
      <CareerTimeline />
      <ContactModal />
      <Footer />
    </main>
  );
}
