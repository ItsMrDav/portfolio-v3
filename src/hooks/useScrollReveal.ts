'use client';

import { useRef, useState, useEffect, RefObject } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

interface UseScrollRevealResult<T extends HTMLElement> {
  ref: RefObject<T | null>;
  isVisible: boolean;
}

/**
 * Custom hook for scroll-triggered reveal animations
 * Uses IntersectionObserver to detect when elements enter the viewport
 * 
 * @param options - Configuration options
 * @param options.threshold - Percentage of element visible before triggering (0-1)
 * @param options.rootMargin - Margin around the root element
 * @param options.triggerOnce - If true, only triggers once (stays visible after reveal)
 * @returns Object containing ref to attach and visibility state
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>({
  threshold = 0.1,
  rootMargin = '0px 0px -50px 0px',
  triggerOnce = true,
}: UseScrollRevealOptions = {}): UseScrollRevealResult<T> {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const hasTriggered = useRef(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Skip if already triggered and triggerOnce is true
    if (triggerOnce && hasTriggered.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          hasTriggered.current = true;
          
          // Disconnect if we only need to trigger once
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { 
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isVisible };
}

/**
 * Hook for staggered reveal animations on multiple children
 * 
 * @param itemCount - Number of items to animate
 * @param options - Configuration options
 * @returns Object containing parent ref, visibility state, and delay calculator
 */
export function useStaggeredReveal(
  itemCount: number,
  options: UseScrollRevealOptions = {}
) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>(options);
  
  const getDelay = (index: number): string => {
    return `${index * 0.1}s`;
  };

  return { ref, isVisible, getDelay, itemCount };
}
