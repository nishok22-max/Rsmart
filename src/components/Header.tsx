import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Search, MoreVertical, Plus } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Header.css';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => { return;
    gsap.fromTo('.navbar-pill', { y: -30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power4.out", delay: 0.2 });
  }, { scope: headerRef });

  return (
    <header className={`main-header ${isScrolled ? 'header-scrolled' : ''}`} ref={headerRef}>
      <div className="navbar-pill">
        <a href="/" className="nav-left logo-box">
          <img src="/rsmart-logo-transparent.png" alt="Raise Smart School of Technology Logo" className="rsmart-logo-img" />
        </a>

        <nav className={`nav-center ${mobileMenuOpen ? 'nav-mobile-open' : ''}`}>
          <button className="nav-close-btn" onClick={() => setMobileMenuOpen(false)} aria-label="Close">
            <X size={20} />
          </button>
          <ul className="nav-list">
            <li><a href="#programs" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Academics</a></li>
            <li><a href="#s4s" className="nav-link" onClick={() => setMobileMenuOpen(false)}>S4S Community</a></li>
            <li><a href="#placements" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Placements</a></li>
            <li><a href="#rstnat" className="nav-link" onClick={() => setMobileMenuOpen(false)}>RSTNAT</a></li>
            <li><a href="#contact" className="nav-link" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>

        <div className="nav-right">
          <button className="icon-btn hide-mobile" aria-label="More options">
            <MoreVertical size={20} />
          </button>

          <a href="#admissions" className="btn-admissions">
            <span className="plus-circle"><Plus size={16} strokeWidth={3} /></span>
            Admissions
          </a>

          <button className="icon-btn circle-btn" aria-label="Search">
            <Search size={20} />
          </button>

          <button className="icon-btn circle-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)} />}
    </header>
  );
};

export default Header;