'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import { themes, setTheme, getStoredTheme } from '@/lib/themes';
import gsap from 'gsap';

const NAV_ITEMS = [
  { id: 'about', index: '01', label: 'About' },
  { id: 'projects', index: '02', label: 'Projects' },
  { id: 'skills', index: '03', label: 'Skills' },
  { id: 'contact', index: '04', label: 'Contact' },
] as const;

const MOBILE_MEDIA_QUERY = '(max-width: 1024px)';

const subscribeMobileViewport = (callback: () => void) => {
  const mq = window.matchMedia(MOBILE_MEDIA_QUERY);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
};
const getMobileViewportSnapshot = () => window.matchMedia(MOBILE_MEDIA_QUERY).matches;
const getServerFalse = () => false;

const subscribeScrolled = (callback: () => void) => {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
};
const getScrolledSnapshot = () => window.scrollY > 50;

// --- LOGO COMPONENT ---
const Logo = ({ onClick }: { onClick: (e: React.MouseEvent) => void }) => {
  const [displayText, setDisplayText] = useState('DavutSimsek');
  const symbolRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const TARGET_TEXT = 'DavutSimsek';
  const CYCLES_PER_LETTER = 2;
  const SHUFFLE_TIME = 30;
  const CHARS = '!@#$%^&*():{};|,.<>/?';

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const scramble = () => {
    let pos = 0;

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      const scrambled = TARGET_TEXT.split('')
        .map((char, index) => {
          if (index < pos) {
            return TARGET_TEXT[index];
          }
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join('');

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
    if (window.matchMedia('(hover: none)').matches) return;
    scramble();

    if (symbolRef.current) {
      gsap.to(symbolRef.current, {
        rotate: 225,
        scale: 1.1,
        boxShadow: '0 0 20px var(--primary)',
        duration: 0.6,
        ease: 'back.out(1.7)',
      });
    }
  };

  const handleMouseLeave = () => {
    if (window.matchMedia('(hover: none)').matches) return;
    stopScramble();

    if (symbolRef.current) {
      gsap.to(symbolRef.current, {
        rotate: 45,
        scale: 1,
        boxShadow: '0 0 10px var(--primary)',
        duration: 0.6,
        ease: 'power2.out',
      });
    }
  };

  return (
    <a
      href="#home"
      className="nav__logo logo-link"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      aria-label="Davut Simsek - Back to top"
    >
      <div ref={symbolRef} className="logo-symbol" aria-hidden="true">
        <span className="logo-symbol__text">DS</span>
      </div>

      <span className="logo-text">{displayText}</span>
    </a>
  );
};

// --- TECH BRACKET LINK COMPONENT ---
interface NavLinkProps {
  href: string;
  index: string;
  label: string;
  onClick: (e: React.MouseEvent) => void;
  isActive: boolean;
}

const NavLink = ({ href, index, label, onClick, isActive }: NavLinkProps) => {
  const leftBracketRef = useRef<HTMLSpanElement>(null);
  const rightBracketRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    if (isActive) {
      tl.to(leftBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' })
        .to(rightBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: 'power2.out' }, '<')
        .to(textRef.current, { color: 'var(--primary-start)', textShadow: '0 0 10px var(--primary)', duration: 0.3 }, '<');
    } else {
      gsap.to(leftBracketRef.current, { opacity: 0, x: -5, duration: 0.3 });
      gsap.to(rightBracketRef.current, { opacity: 0, x: 5, duration: 0.3 });
      gsap.to(textRef.current, { color: 'var(--text-secondary)', textShadow: 'none', duration: 0.3 });
    }
  }, [isActive]);

  const handleMouseEnter = () => {
    if (window.matchMedia('(hover: none)').matches) return;
    if (!isActive) {
      gsap.to(leftBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: 'back.out(2)' });
      gsap.to(rightBracketRef.current, { opacity: 1, x: 0, duration: 0.3, ease: 'back.out(2)' });
      gsap.to(textRef.current, { color: 'var(--primary-start)', duration: 0.3 });
    }
  };

  const handleMouseLeave = () => {
    if (window.matchMedia('(hover: none)').matches) return;
    if (!isActive) {
      gsap.to(leftBracketRef.current, { opacity: 0, x: -10, duration: 0.3 });
      gsap.to(rightBracketRef.current, { opacity: 0, x: 10, duration: 0.3 });
      gsap.to(textRef.current, { color: 'var(--text-secondary)', duration: 0.3 });
    }
  };

  return (
    <a
      href={href}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`nav-link ${isActive ? 'active' : ''}`}
      aria-current={isActive ? 'page' : undefined}
    >
      <span className="nav-link__index" aria-hidden="true">
        {index}
      </span>

      <span className="nav-link__inner">
        {/* Left Bracket */}
        <span
          ref={leftBracketRef}
          className="nav-link__bracket nav-link__bracket--left"
          aria-hidden="true"
        >
          {'<'}
        </span>

        {/* Link Text */}
        <span ref={textRef} className="nav-link__text">
          {label}
        </span>

        {/* Right Bracket */}
        <span
          ref={rightBracketRef}
          className="nav-link__bracket nav-link__bracket--right"
          aria-hidden="true"
        >
          {'>'}
        </span>
      </span>
    </a>
  );
};

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const linksRef = useRef<HTMLDivElement>(null);

  const isMobileViewport = useSyncExternalStore(
    subscribeMobileViewport,
    getMobileViewportSnapshot,
    getServerFalse
  );
  const scrolled = useSyncExternalStore(
    subscribeScrolled,
    getScrolledSnapshot,
    getServerFalse
  );

  // Automatically closes drawer if viewport widens past mobile breakpoint
  const isDrawerOpen = isMobileViewport && mobileMenuOpen;

  // Apply persisted theme on mount
  useEffect(() => {
    setTheme(getStoredTheme());
  }, []);

  // Prevent focus & a11y warnings on closed mobile drawer while keeping desktop links fully accessible
  useEffect(() => {
    if (!linksRef.current) return;
    linksRef.current.inert = isMobileViewport && !isDrawerOpen;
  }, [isMobileViewport, isDrawerOpen]);

  // Body scroll lock & Escape key when mobile drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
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
  }, [isDrawerOpen]);

  // Intersection Observer for active section tracking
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
        threshold: 0,
      }
    );

    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const cycleTheme = () => {
    const themeKeys = themes.map((t) => t.key);
    const currentIndex = themeKeys.indexOf(getStoredTheme());
    const nextIndex = (currentIndex + 1) % themeKeys.length;

    setTheme(themeKeys[nextIndex]);
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: id === 'about' ? 'center' : 'start',
      });
    }
    setMobileMenuOpen(false);
    setActiveSection(id);
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      className={`nav ${scrolled ? 'scrolled' : ''} ${isDrawerOpen ? 'menu-open' : ''}`}
      aria-label="Main navigation"
    >
      <div className="nav__container">
        <Logo onClick={handleLogoClick} />

        {/* LINKS (Centered on desktop, full-screen glass drawer on <= 1024px) */}
        <div
          id="nav-links"
          ref={linksRef}
          className={`nav__links ${isDrawerOpen ? 'open' : ''}`}
          onClick={(e) => {
            if (e.target === e.currentTarget && isDrawerOpen) {
              setMobileMenuOpen(false);
            }
          }}
        >
          <div className="nav__links-list">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.id}
                href={`#${item.id}`}
                index={item.index}
                label={item.label}
                isActive={activeSection === item.id}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
              />
            ))}
          </div>

          <div className="nav__drawer-footer">
            <button
              type="button"
              className="nav__drawer-theme-btn"
              onClick={cycleTheme}
            >
              Switch Theme
            </button>
          </div>
        </div>

        <div className="nav__actions">
          <button
            type="button"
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
            type="button"
            className={`nav__mobile-toggle ${isDrawerOpen ? 'open' : ''}`}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={isDrawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isDrawerOpen}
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
