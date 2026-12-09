/**
 * useInView Hook - Intersection Observer wrapper for scroll-triggered animations
 *
 * Detects when an element enters the viewport and triggers CSS animations.
 * Used for Kamezí-style reveal effects (text fade-in, image opacity transitions).
 *
 * @example
 * const { ref, isInView } = useInView({ threshold: 0.2 });
 * <div ref={ref} className={isInView ? 'motion-safe:animate-in fade-in' : ''}>
 */
"use client";

import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  /** Percentage of element visible before triggering (0-1) */
  threshold?: number;
  /** Margin around root element, CSS-style (e.g., "-100px") */
  rootMargin?: string;
  /** Only trigger once, then disconnect observer */
  triggerOnce?: boolean;
}

interface UseInViewReturn<T extends HTMLElement> {
  /** Ref to attach to the target element */
  ref: React.RefObject<T | null>;
  /** Whether the element is currently in view */
  isInView: boolean;
}

export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.1,
  rootMargin = "0px",
  triggerOnce = false,
}: UseInViewOptions = {}): UseInViewReturn<T> {
  const ref = useRef<T | null>(null);
  const hasTriggered = useRef(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver !== "function") return;

    // Skip if already triggered and triggerOnce is true
    if (hasTriggered.current && triggerOnce) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
          hasTriggered.current = true;
          setIsInView(true);
          // Disconnect after first trigger if triggerOnce
          if (triggerOnce) {
            observer.disconnect();
          }
        } else if (!entry.isIntersecting && !triggerOnce) {
          setIsInView(false);
        }
      },
      { threshold: [0, threshold], rootMargin },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return { ref, isInView };
}
