'use client';

import { useState, useEffect, useRef } from 'react';
import { themes, setTheme, getStoredTheme } from '@/lib/themes';
import gsap from 'gsap';

// --- LOGO COMPONENT ---
// --- LOGO COMPONENT ---
const Logo = () => {
  const [displayText, setDisplayText] = useState("DavutSimsek");
  const symbolRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const TARGET_TEXT = "DavutSimsek";
  const CYCLES_PER_LETTER = 2;
  const SHUFFLE_TIME = 30;
  
  const CHARS = "!@#$%^&*():{};|,.<>/?";

  const scramble = () => {
    let pos = 0;

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      const scrambled = TARGET_TEXT.split("")
        .map((char, index) => {
          if (index < pos) {
            return TARGET_TEXT[index];
          }
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      setDisplayText(scrambled);
      pos += 1 / CYCLES_PER_LETTER;

      if (pos > TARGET_TEXT.length) {
        if (intervalRef.current) clearInterval(intervalRef.current);
      }
    }, SHUFFLE_TIME);
  };

  const stopScramble = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setDisplayText(TARGET_TEXT);
  };

  const handleMouseEnter = () => {
    // Scramble Text
    scramble();

    // Symbol Animation: Rotate and Glow
    if (symbolRef.current) {
        gsap.to(symbolRef.current, {
            rotate: 225, 
            scale: 1.1,
            boxShadow: '0 0 20px var(--primary)',
            duration: 0.6,
            ease: "back.out(1.7)"
        });
    }
  };

  const handleMouseLeave = () => {
    // Reset Text
    stopScramble();

    // Reset Symbol
    if (symbolRef.current) {
        gsap.to(symbolRef.current, {
            rotate: 45,
            scale: 1,
            boxShadow: '0 0 10px var(--primary)',
            duration: 0.6,
            ease: "power2.out"
        });
    }
  };

  return (
    <a 
      href="#" 
      className="nav__logo logo-link"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div 
        ref={symbolRef}
        className="logo-symbol"
      >
        <span className="logo-symbol__text">DS</span>
      </div>
      
      <span className="logo-text">
        {displayText}
      </span>
    </a>
  );
};

// --- TECH BRACKET LINK COMPONENT ---
interface NavLinkProps {
    href: string;
    label: string;
    onClick: (e: React.MouseEvent) => void;
    isActive: boolean;
}

const NavLink = ({ href, label, onClick, isActive }: NavLinkProps) => {
    const linkRef = useRef<HTMLAnchorElement>(null);
    const leftBracketRef = useRef<HTMLSpanElement>(null);
    const rightBracketRef = useRef<HTMLSpanElement>(null);
    const textRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const tl = gsap.timeline();
        
        if (isActive) {
             // Active State: Brackets Visible + Glow
             tl.to(leftBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" })
               .to(rightBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, "<")
               .to(textRef.current, { color: 'var(--primary)', textShadow: '0 0 8px var(--primary-glow)', duration: 0.3 }, "<");
        } else {
             // Inactive State: Reset
             gsap.to(leftBracketRef.current, { opacity: 0, x: -5, duration: 0.3 });
             gsap.to(rightBracketRef.current, { opacity: 0, x: 5, duration: 0.3 });
             gsap.to(textRef.current, { color: 'var(--text-secondary)', textShadow: 'none', duration: 0.3 });
        }
    }, [isActive]);

    const handleMouseEnter = () => {
        if (!isActive) {
            // Hover: Show Brackets distinct from Active
            gsap.to(leftBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: "back.out(2)" });
            gsap.to(rightBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: "back.out(2)" });
            gsap.to(textRef.current, { color: 'var(--primary)', duration: 0.3 });
        }
    };

    const handleMouseLeave = () => {
        if (!isActive) {
            gsap.to(leftBracketRef.current, { opacity: 0, x: -10, duration: 0.3 });
            gsap.to(rightBracketRef.current, { opacity: 0, x: 10, duration: 0.3 });
            gsap.to(textRef.current, { color: 'var(--text-secondary)', duration: 0.3 });
        }
    };

    return (
        <a
            href={href}
            ref={linkRef}
            onClick={onClick}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="nav-link"
        >
            {/* Left Bracket */}
            <span 
                ref={leftBracketRef}
                className="nav-link__bracket nav-link__bracket--left"
            >
                {'<'}
            </span>

            {/* Link Text */}
            <span 
                ref={textRef}
                className="nav-link__text"
            >
                {label}
            </span>

            {/* Right Bracket */}
            <span 
                ref={rightBracketRef}
                className="nav-link__bracket nav-link__bracket--right"
            >
                {'>'}
            </span>
        </a>
    );
};

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  
  useEffect(() => {
    // Theme: apply the persisted theme to the document (external system)
    setTheme(getStoredTheme());
    
    // Scroll
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- BODY SCROLL LOCK & ESCAPE KEY ---
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setMobileMenuOpen(false);
      };
      window.addEventListener('keydown', handleEscape);
      
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleEscape);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  // --- INTERSECTION OBSERVER ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-40% 0px -40% 0px', 
        threshold: 0
      }
    );

    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
  
  const cycleTheme = () => {
    const themeKeys = themes.map(t => t.key);
    const currentIndex = themeKeys.indexOf(getStoredTheme());
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    
    setTheme(themeKeys[nextIndex]);
  };
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: id === 'about' ? 'center' : 'start' 
      });
    }
    setMobileMenuOpen(false);
    setActiveSection(id);
  };
  
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="nav__container">
        <Logo />
        
        {/* LINKS */}
        <div 
          className={`nav__links ${mobileMenuOpen ? 'open' : ''}`} 
          role="menubar"
          aria-hidden={!mobileMenuOpen}
        >
             <NavLink 
                href="#about" 
                label="About" 
                isActive={activeSection === 'about'} 
                onClick={(e) => { e.preventDefault(); scrollToSection('about'); }} 
             />
             <NavLink 
                href="#projects" 
                label="Projects" 
                isActive={activeSection === 'projects'} 
                onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }} 
             />
             <NavLink 
                href="#skills" 
                label="Skills" 
                isActive={activeSection === 'skills'} 
                onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }} 
             />
             <NavLink 
                href="#contact" 
                label="Contact" 
                isActive={activeSection === 'contact'} 
                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }} 
             />
        </div>
        
        <div className="nav__actions">
          <button 
            className="nav__try-me"
            onClick={cycleTheme}
            aria-label="Try Me - Switch Theme"
          >
            <span className="nav__try-me-content">
              <span>Try Me</span>
            </span>
            <div className="nav__try-me-border"></div>
            <div className="nav__try-me-glow"></div>
          </button>
          
          <button 
            className={`nav__mobile-toggle ${mobileMenuOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="nav-links"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
