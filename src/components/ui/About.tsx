'use client';

import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { useScrollReveal } from '@/hooks/useScrollReveal';

// Dynamic import for Three.js scene - creates a separate chunk (~500KB)
// Only loads when the component is actually rendered
const AboutScene = dynamic(() => import('@/components/three/AboutScene'), {
  ssr: false,
  loading: () => (
    <div className="about__visual-loader skeleton-shimmer">
      <div className="loading-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    </div>
  ),
});

export default function About() {
  const [showVisual, setShowVisual] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  // Scroll reveal for content
  const { ref: contentRef, isVisible: contentVisible } = useScrollReveal<HTMLDivElement>({
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px',
  });
  
  // Check screen size - only show 3D on larger screens
  useEffect(() => {
    const checkScreenSize = () => {
      setShowVisual(window.innerWidth > 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // IntersectionObserver for visibility-based lazy loading
  // Only load Three.js when section is approaching viewport
  useEffect(() => {
    if (!showVisual) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasLoaded(true); // Once loaded, keep it loaded
          observer.disconnect(); // Stop observing after first intersection
        }
      },
      {
        rootMargin: '200px 0px', // Start loading 200px before section enters viewport
        threshold: 0,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [showVisual]);
  
  return (
    <section id="about" className="about about--minimal" ref={sectionRef}>
      <div className="about__container">
        
        <div className={`about__grid ${!showVisual ? 'about__grid--single' : ''}`}>
          {/* Text Content Side */}
          <div 
            ref={contentRef}
            className={`about__content-side scroll-reveal scroll-reveal--fade-up ${contentVisible ? 'visible' : ''}`}
          >
             <div className="about__header-group">
                <span className="about__pill">WHO I AM</span>
             </div>
             
             <div className="about__body-text">
                <p>
                  I come from a multidisciplinary background in Business Management and International Trade, shaped by exposure to global markets, commercial strategy, and cross-functional decision-making. This foundation influences how I think about problems, value creation, and long-term impact.
                </p>
                <p>
                  My unconventional path into tech began with Amazon eCommerce, where I became fascinated by digital infrastructure. I&apos;ve since built comprehensive full-stack expertise spanning frontend architecture to cloud-native backends with microservices and containerization.
                </p>
                <p>
                  What sets me apart is bridging technical execution with commercial viability. I approach development with an analytical, product-minded perspective—understanding not just how to build, but why and for whom.
                </p>
                <p>
                  I&apos;m seeking opportunities as a Developer or Cloud Engineer where I can solve complex technical challenges and contribute to impactful products.
                </p>
             </div>
          </div>

          {/* 3D Visual Side - Only shown on screens > 1024px */}
          {/* Lazy-loaded: Three.js bundle only downloads when section is visible */}
          {showVisual && (
            <div className={`about__visual-side scroll-reveal scroll-reveal--scale ${contentVisible ? 'visible' : ''}`}>
              {(isVisible || hasLoaded) && <AboutScene />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
