import { useEffect, useRef } from 'react';

const useIntersectionObserver = (options = { threshold: 0.1, triggerOnce: true }) => {
  const elementRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        if (options.triggerOnce) {
          observer.unobserve(entry.target);
        }
      } else if (!options.triggerOnce) {
        // Optional: remove class if we want animations to trigger multiple times
        entry.target.classList.remove('in-view');
      }
    }, options);

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [options.threshold, options.triggerOnce]);

  return elementRef;
};

export default useIntersectionObserver;
