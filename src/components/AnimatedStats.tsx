import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AnimatedStats.css';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 50, suffix: '+', text: 'INDUSTRY PARTNERS', prefix: '', light: false },
  { value: 3, suffix: ' Cr+', text: 'HIGHEST PACKAGE', prefix: '₹', light: false },
  { value: 58, suffix: ' LPA', text: 'AVG TOP PLACEMENT', prefix: '₹', light: true },
  { value: 100, suffix: '%', text: 'SCHOLARSHIPS VIA RSTNAT', prefix: '', light: false },
];

const AnimatedStats: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => { return;
    // Initial entry
    gsap.fromTo('.stat-box', { opacity: 0, scale: 0.8 }, {
      opacity: 1, scale: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.7)",
      scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' }
    });

    // Scrubbing numbers
    stats.forEach((stat, index) => {
      const obj = { value: 0 };
      const el = document.getElementById(`stat-val-${index}`);
      if (el) {
        gsap.to(obj, {
          value: stat.value, 
          ease: "none",
          scrollTrigger: { 
            trigger: el, 
            start: 'top 95%', 
            end: 'top 40%',
            scrub: 1 // smooth scrubbing
          },
          onUpdate: () => {
            const formatted = stat.value >= 1000 ? Math.floor(obj.value).toLocaleString() : Math.floor(obj.value).toString();
            el.innerText = `${stat.prefix}${formatted}${stat.suffix}`;
          }
        });
      }
    });

    // Continuous floating effect after entry
    gsap.to('.stat-box', {
      y: -8,
      duration: 2.5,
      ease: "sine.inOut",
      yoyo: true,
      repeat: -1,
      stagger: {
        each: 0.3,
        from: "random"
      },
      delay: 1 // start after entry animation
    });

  }, { scope: sectionRef });

  return (
    <section className="transformative-section section-padding" ref={sectionRef}>
      <div className="container">
        <div className="transformative-content">
          <div className="transformative-text">
            <h2>BE TRANSFORMATIVE.<br />DISCOVER EXCELLENCE.</h2>
          </div>
          <div className="transformative-stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className={`stat-box ${stat.light ? 'stat-box-light' : ''}`}>
                <div className="stat-number" id={`stat-val-${index}`}>{stat.prefix}0{stat.suffix}</div>
                <div className="stat-text">{stat.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnimatedStats;
