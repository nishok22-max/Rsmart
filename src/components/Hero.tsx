import React, { useRef } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.fromTo('.hero-title-line span', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.12 })
      .fromTo('.hero-tagline', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, '-=0.6')
      .fromTo('.btn-apply-hero', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 }, '-=0.6')
      .fromTo('.hero-floating-card', { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: 1 }, '-=0.6');

    gsap.to('.hero-bg-image', { scale: 1.05, scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero-overlay', { opacity: 0.8, scrollTrigger: { trigger: heroRef.current, start: 'top top', end: 'bottom top', scrub: true } });
  }, { scope: heroRef });

  return (
    <section className="hero-section" ref={heroRef}>
      <div className="hero-bg-image hero-bg-video-wrapper">
        <video
          src="/rsmart.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="hero-bg-video"
        />
      </div>
      <div className="hero-overlay" />
      <div className="container hero-content-wrapper">
        <div className="hero-text-content">
          <h1 className="hero-title-main">
            <span className="hero-title-line"><span>DON’T JUST</span></span>
            <span className="hero-title-line"><span>STUDY TECH.</span></span>
            <span className="hero-title-line"><span>BUILD IT.</span></span>
          </h1>
          <p className="hero-tagline">
            Raise Smart School of Technology is a premier tech-first upskilling and knowledge partner located inside the Rathinam IT and Technology Park in Coimbatore.
          </p>
          <a href="#admissions" className="btn-apply-hero">
            <span className="plus-circle"><Plus size={16} strokeWidth={3} /></span>
            Apply Now
          </a>
        </div>
        
        <div className="hero-floating-card">
          <div className="card-image-box">
             <img src="/r-placement.jpeg" alt="Campus" />
          </div>
          <div className="card-content-box">
             <h3>Admissions Open via RSTNAT</h3>
             <p>Admission and scholarships are determined by the Raise Smart National Aptitude Test. Earn up to a 100% full fee waiver based on your All India Rank.</p>
             <div className="card-nav">
                <button aria-label="Previous"><ChevronLeft size={16}/></button>
                <button aria-label="Next"><ChevronRight size={16}/></button>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;