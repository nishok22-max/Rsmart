import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrainCircuit, Code, Shield, Cpu, Palette, MonitorPlay, Shirt, PieChart, TrendingUp, Landmark, LineChart } from 'lucide-react';
import './AcademicWings.css';

gsap.registerPlugin(ScrollTrigger);

const interests = [
  { id: '1', title: 'Artificial Intelligence & Data Science (AIDS)', icon: <BrainCircuit size={24} />, bg: '#DDF0F7' },
  { id: '2', title: 'Computer Science Engineering (CSE)', icon: <Code size={24} />, bg: '#F8F5E9' },
  { id: '3', title: 'CSE with AI/ML', icon: <Cpu size={24} />, bg: '#EAF4E8' },
  { id: '4', title: 'CSE with Cyber Security', icon: <Shield size={24} />, bg: '#EEF2EC' },
  
  { id: '5', title: 'BSc Computer Science (AI Certification by INTEL)', icon: <MonitorPlay size={24} />, bg: '#DBEDF9' },
  { id: '6', title: 'BSc IT with Data Science', icon: <LineChart size={24} />, bg: '#F6EBEB' },
  { id: '7', title: 'BSc Visual Communication (AI ready & VFX)', icon: <Palette size={24} />, bg: '#F4ECE6' },
  { id: '8', title: 'BSc Costume Design and Fashion', icon: <Shirt size={24} />, bg: '#FCF3D7' },

  { id: '9', title: 'MBA Business Analytics & AI', icon: <PieChart size={24} />, bg: '#8FBDF0' },
  { id: '10', title: 'MBA Digital Marketing', icon: <TrendingUp size={24} />, bg: '#E4F1FA' },
  { id: '11', title: 'MBA FinTech', icon: <Landmark size={24} />, bg: '#EEF0EB' },
  { id: '12', title: 'MBA AI Product Management', icon: <BrainCircuit size={24} />, bg: '#E4CCEA' }
];

const AcademicWings: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => { return;
    let mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      // Desktop animations
      gsap.fromTo('.interest-header', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: containerRef.current, start: 'top 80%' } });
      
      // Batch stagger for grid items
      ScrollTrigger.batch(".interest-card", {
        interval: 0.1, // time window (in seconds) for batching
        batchMax: 4,   // maximum batch size (matches CSS columns)
        onEnter: batch => gsap.fromTo(batch, {opacity: 0, y: 30, scale: 0.95}, {opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", overwrite: true}),
        start: "top 85%"
      });
    });

    mm.add("(max-width: 768px)", () => {
      // Mobile animations (simpler, one by one)
      gsap.fromTo('.interest-header', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: containerRef.current, start: 'top 85%' } });
      
      gsap.utils.toArray('.interest-card').forEach((card: any) => {
        gsap.fromTo(card, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out", scrollTrigger: { trigger: card, start: 'top 90%' } });
      });
    });

    return () => mm.revert();
  }, { scope: containerRef });

  return (
    <section className="interest-section section-padding" id="programs" ref={containerRef}>
      <div className="container">
        <div className="interest-header">
          <h2 className="interest-title">WHAT'S YOUR INTEREST?</h2>
          <div className="interest-actions">
            <button className="btn btn-outline">Search For Programs</button>
            <button className="btn btn-light-gray">Apply Now</button>
          </div>
        </div>
        
        <div className="interest-grid">
          {interests.map(item => (
            <div key={item.id} className="interest-card">
              <div className="interest-icon-box" style={{ backgroundColor: item.bg }}>
                {item.icon}
              </div>
              <span className="interest-name">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AcademicWings;
