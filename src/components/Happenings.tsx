import React, { useRef } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Happenings.css';

gsap.registerPlugin(ScrollTrigger);

const events = [
  {
    id: 1,
    title: 'CRAFT Hackathons & Innovation Challenges',
    date: '12 AUG',
    location: 'Rathinam IT Park',
    image: 'https://rsmart2.rankuhigher.com/wp-content/uploads/2026/03/Hand-on-Project-1.jpg',
    description: 'Technical competence and career readiness challenges driven by the S4S (Students for Students) CRAFT wing.'
  },
  {
    id: 2,
    title: 'TALKONAUTS Leadership Summit',
    date: '05 SEP',
    location: 'Peer Power Hive',
    image: 'https://rsmart2.rankuhigher.com/wp-content/uploads/2026/03/Industry-Exposure-1.jpg',
    description: 'Focusing on communication, public speaking, and leadership development with peer-to-peer mentoring.'
  },
  {
    id: 3,
    title: 'Pro Power Talks & AITED Explore',
    date: '20 SEP',
    location: 'Dell & Intel AI Skills Lab',
    image: 'https://rsmart2.rankuhigher.com/wp-content/uploads/2026/03/Media-1-2.jpg-1024x682.jpeg',
    description: 'Biweekly sessions where industry professionals share real-world insights, paired with AI tools exploration.'
  }
];

const Happenings: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => { return;
    gsap.fromTo('.happenings-header', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: containerRef.current, start: 'top 80%' } });
    gsap.fromTo('.event-card', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out", scrollTrigger: { trigger: '.happenings-grid', start: 'top 85%' } });
  }, { scope: containerRef });

  return (
    <section className="happenings-section section-padding" id="s4s" ref={containerRef}>
      <div className="container">
        <div className="happenings-header">
          <h2 className="section-title">S4S COMMUNITY HAPPENINGS</h2>
          <a href="#all-events" className="btn btn-outline btn-view-all">
            View All Activities <ArrowRight size={16} />
          </a>
        </div>
        
        <div className="happenings-grid">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-image-wrapper">
                <img src={event.image} alt={event.title} className="event-image" />
                <div className="event-date-badge">
                  {event.date.split(' ').map((part, i) => (
                    <span key={i} className={i === 0 ? 'date-day' : 'date-month'}>{part}</span>
                  ))}
                </div>
              </div>
              <div className="event-content">
                <div className="event-location">
                  <MapPin size={14} /> {event.location}
                </div>
                <h3 className="event-title">{event.title}</h3>
                <p className="event-desc">{event.description}</p>
                <button className="btn-read-more">Read More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Happenings;
