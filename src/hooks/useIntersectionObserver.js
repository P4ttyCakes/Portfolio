import { useState, useEffect, useRef } from 'react';

export const useIntersectionObserver = (options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const targetRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) {
        setIsVisible(true);
        setHasAnimated(true);
        
        // If we only want to animate once, disconnect after first intersection
        if (options.once !== false) {
          observer.disconnect();
        }
      } else if (!options.once) {
        setIsVisible(entry.isIntersecting);
      }
    }, {
      threshold: options.threshold || 0.1,
      rootMargin: options.rootMargin || '0px',
      ...options
    });

    const current = targetRef.current;
    if (current) observer.observe(current);

    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin, options.once, hasAnimated]);

  return [targetRef, isVisible];
};
