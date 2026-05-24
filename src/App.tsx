import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AcademicWings from './components/AcademicWings';
import AnimatedStats from './components/AnimatedStats';
import Happenings from './components/Happenings';
import InnovationImpact from './components/InnovationImpact';
import WhyRaiseSmart from './components/WhyRaiseSmart';
import Comparison from './components/Comparison';
import Placements from './components/Placements';
import S4S from './components/S4S';
import Infrastructures from './components/Infrastructures';
import Footer from './components/Footer';
import CompanyMarquee from './components/CompanyMarquee';
import AdmissionsSection from './components/AdmissionsSection';
import { motion, useScroll } from 'framer-motion';

const App: React.FC = () => {
  const { scrollYProgress } = useScroll();

  return (
    <div className="app-container">
      <motion.div 
        className="scroll-progress" 
        style={{ scaleX: scrollYProgress, transformOrigin: "0%", position: "fixed", top: 0, left: 0, right: 0, height: "4px", backgroundColor: "var(--color-primary)", zIndex: 1000 }} 
      />
      <Header />
      <main>
        <Hero />
        <AcademicWings />
        <AnimatedStats />
        <Happenings />
        <InnovationImpact />
        {/* Existing components below - might need restyling in future tasks to match */}
        <WhyRaiseSmart />
        <CompanyMarquee />
        <Comparison />
        <Placements />
        <S4S />
        <Infrastructures />
        <AdmissionsSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
